"""Serve the study site on localhost with HTTP Range support, so videos can be scrubbed and skipped.

python tools/serve.py [port]   (default 8000; study.cmd runs it)

Python's http.server answers every request with the whole file, and browsers cannot seek in a video served that
way. This adds byte ranges (206 Partial Content). It also:
- listens on both loopbacks, 127.0.0.1 and ::1. Browsers try ::1 first for "localhost"; with only 127.0.0.1 bound,
  every new connection waited about 300 ms for that to fail, a second or two on every page load.
- serves a local clone of AI Engineering from Scratch under /course/ (E:/ai-engineering-from-scratch, pulled once
  at start), so there is no second server."""
import json, os, re, socket, subprocess, sys, threading, time
from urllib.parse import parse_qs, urlparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE = os.path.normpath(os.path.join(ROOT, "..", "..", "ai-engineering-from-scratch"))
BACKUP_DIR = os.path.join(ROOT, "private", "backup")
BACKUP_LATEST = os.path.join(BACKUP_DIR, "latest.json")
BACKUP_LOCK = threading.Lock()


class RangeHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path.startswith("/course/") and os.path.isdir(COURSE):
            return SimpleHTTPRequestHandler.translate_path(self, path[len("/course"):]).replace(self.directory, COURSE, 1)
        return super().translate_path(path)

    def do_GET(self):
        # /__reveal?f=<name>: select a video in Explorer. Only files in media/videos, by bare name.
        u = urlparse(self.path)
        if u.path == "/__reveal":
            name = os.path.basename(parse_qs(u.query).get("f", [""])[0])
            path = os.path.join(self.directory, "media", "videos", name)
            if not name or not os.path.isfile(path):
                self.send_error(404, "no such video"); return
            subprocess.Popen(["explorer", "/select,", os.path.normpath(path)])
            self.send_response(204); self.end_headers(); return
        if u.path == "/__backup":
            if not os.path.isfile(BACKUP_LATEST):
                self.send_error(404, "no backup yet"); return
            with open(BACKUP_LATEST, "rb") as f:
                body = f.read()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body); return
        super().do_GET()

    def do_POST(self):
        # /__backup: the page posts every progress key it holds (site/nav.js). Written to private/backup/
        # (gitignored): latest.json plus one file per day, the newest 30 kept. A snapshot under half the size
        # of the last one is refused unless ?force=1, so a wiped browser cannot overwrite the good copy.
        u = urlparse(self.path)
        if u.path != "/__backup":
            self.send_error(404); return
        body = self.rfile.read(int(self.headers.get("Content-Length") or 0))
        try:
            keys = json.loads(body)["keys"]
            assert isinstance(keys, dict)
        except Exception:
            self.send_error(400, "expected {keys: {...}}"); return
        force = parse_qs(u.query).get("force") == ["1"]
        with BACKUP_LOCK:
            if not force and os.path.isfile(BACKUP_LATEST) and len(body) * 2 < os.path.getsize(BACKUP_LATEST):
                self.send_error(409, "smaller than half the last backup"); return
            os.makedirs(BACKUP_DIR, exist_ok=True)
            day = time.strftime("%Y-%m-%d")
            for path in (BACKUP_LATEST, os.path.join(BACKUP_DIR, "progress-" + day + ".json")):
                with open(path + ".tmp", "wb") as f:
                    f.write(body)
                os.replace(path + ".tmp", path)
            daily = sorted(n for n in os.listdir(BACKUP_DIR) if re.match(r"progress-\d{4}-\d\d-\d\d\.json$", n))
            for old in daily[:-30]:
                os.remove(os.path.join(BACKUP_DIR, old))
        self.send_response(204); self.end_headers()

    def send_head(self):
        rng = self.headers.get("Range")
        path = self.translate_path(self.path)
        if not rng or os.path.isdir(path) or not os.path.isfile(path):
            return super().send_head()
        m = re.match(r"bytes=(\d*)-(\d*)$", rng.strip())
        size = os.path.getsize(path)
        if not m or (not m.group(1) and not m.group(2)):
            return super().send_head()
        if m.group(1):
            start = int(m.group(1)); end = int(m.group(2)) if m.group(2) else size - 1
        else:                                   # bytes=-N: the last N bytes
            start = max(0, size - int(m.group(2))); end = size - 1
        if start >= size:
            self.send_error(416, "Range not satisfiable"); return None
        end = min(end, size - 1)
        f = open(path, "rb")
        f.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", "bytes %d-%d/%d" % (start, end, size))
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Accept-Ranges", "bytes")
        self.end_headers()
        self._left = end - start + 1
        return f

    def copyfile(self, source, outputfile):
        left = getattr(self, "_left", None)
        if left is None:
            return super().copyfile(source, outputfile)
        while left > 0:
            chunk = source.read(min(64 * 1024, left))
            if not chunk:
                break
            try:
                outputfile.write(chunk)
            except (BrokenPipeError, ConnectionResetError):   # the browser cancelled a range it no longer needs
                break
            left -= len(chunk)
        self._left = None

    def end_headers(self):
        if not self.headers.get("Range"):
            self.send_header("Accept-Ranges", "bytes")
        # Unstamped files (private/*.js) must never come from the browser cache: revalidate every load.
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


class V6Server(ThreadingHTTPServer):
    address_family = socket.AF_INET6


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    handler = partial(RangeHandler, directory=ROOT)
    if os.path.isdir(os.path.join(COURSE, ".git")):   # quietly bring the course clone up to date
        subprocess.Popen(["git", "-C", COURSE, "pull", "--ff-only", "--quiet"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:   # loopback only, both families
        threading.Thread(target=V6Server(("::1", port), handler).serve_forever, daemon=True).start()
    except OSError:
        pass   # no IPv6 loopback: 127.0.0.1 alone still works
    ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
