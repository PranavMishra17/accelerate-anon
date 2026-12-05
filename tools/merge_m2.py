"""Merge the Milestone 2 session files into the tracker's code. Idempotent.

    python tools/merge_m2.py [sessions_dir]

Reads every <sessions_dir>/*.json (default E:/_Resume-Curator/self-study/private/m2/sessions, gitignored;
a missing or empty folder writes empty blocks, which is how a test merge is undone). Optional
<sessions_dir>/../weeks.json: {"6": {"title": "...", "focus": "..."}, ...} names the five weeks.

Validates everything first and writes nothing on a failure. Each failure names the file and the path
to the field. Then it replaces the text between marker pairs in:
  index.html        /*M2:BEGIN*/ PLAN weeks /*M2:END*/        /*M2WC:BEGIN*/ wc40..wc44 /*M2WC:END*/
                    /*M2SH:BEGIN*/ SHORT /*M2SH:END*/         <!--M2MCQ:BEGIN--> script tags <!--M2MCQ:END-->
  data/reading.js   /*M2:BEGIN*/ READING entries /*M2:END*/   (at the end of the file: interviews/build.py cuts READING out up to /*SD_TECH*/)
  data/sheets.js    /*M2:BEGIN*/ SHEETS entries /*M2:END*/
  data/mcq/week6.js .. week10.js   whole files (wildcard questions go in week6.js); removed when empty
A missing marker pair is created once (and said so). Files stay LF.

Session file shape: see private/m2/spec.md section B, plus the optional step field
  "see": [{"s": "<session id>", "i": <step index>, "why": "..."}]   (the target must be a session file here).
YouTube checks are not made here: run python tools/yt.py on the ids you added.
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_DIR = "E:/_Resume-Curator/self-study/private/m2/sessions"
PLAN_ID = re.compile(r"^w(6|7|8|9|10)([a-e])$")
WILD_ID = re.compile(r"^wc4[0-4]$")
TRACKS = {"TrenTorch", "Systems", "Mathematics", "Alaap", "Requeue", "Interview"}
SESSION_KEYS = {"id", "week", "track", "len", "est", "name", "intro", "diagrams", "rebuilds", "steps", "revisit", "short", "forWhat"}
STEP_KEYS = {"t", "d", "pts", "m", "out", "eq", "eqTitle", "think", "stage", "sd", "al", "see"}
BANNED = re.compile(r"\bsimply\b|\bjust\b|all of the above|none of the above", re.I)
FOR_WHAT = "Joining Amazon"

errors = []


def err(f, path, msg):
    errors.append("%s: %s: %s" % (os.path.basename(f), path, msg))


def read(path):
    with open(path, encoding="utf-8", newline="") as fh:
        return fh.read()


def write(path, text):
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)


def dump(o, indent=1):
    return json.dumps(o, ensure_ascii=False, indent=indent)


def has_em(o):
    return "\u2014" in json.dumps(o, ensure_ascii=False)


def figure_keys():
    src = read(os.path.join(ROOT, "figures", "figures.js"))
    return set(re.findall(r"DIA\.([A-Za-z0-9_]+)\s*=", src)) | set(re.findall(r"^\s*([A-Za-z0-9_]+)\s*:\s*\{\s*title", src, re.M))


def need(f, path, o, key, typ):
    if key not in o or not isinstance(o[key], typ) or (typ is str and not o[key].strip()):
        err(f, path + "." + key, "missing or not a %s" % typ.__name__)
        return False
    return True


def check_reading(f, key, rd, figs):
    p = "reading[%s]" % key
    if not isinstance(rd, dict):
        return err(f, p, "missing")
    res = rd.get("res")
    if not isinstance(res, list) or not res:
        return err(f, p + ".res", "missing")
    vids = [r for r in res if r.get("kind") == "video"]
    arts = [r for r in res if r.get("kind") == "read"]
    # A step may have no video when no good one exists; its articles carry it. A video it has must lead as required.
    if vids and not any(r.get("req") is True for r in vids):
        err(f, p + ".res", "its first video must be req true")
    if len(vids) > 2:
        err(f, p + ".res", "at most two videos")
    if not 1 <= len(arts) <= 2:
        err(f, p + ".res", "wants one or two kind read items")
    for i, r in enumerate(res):
        q = "%s.res[%d]" % (p, i)
        if r.get("kind") not in ("video", "read"):
            err(f, q + ".kind", "video or read")
        for k in ("label", "why", "url"):
            if not isinstance(r.get(k), str) or not r[k].strip():
                err(f, q + "." + k, "missing")
        if not isinstance(r.get("m"), int) or r["m"] <= 0:
            err(f, q + ".m", "minutes, a positive integer")
        if not isinstance(r.get("req"), bool):
            err(f, q + ".req", "true or false")
        if not str(r.get("url", "")).startswith("http"):
            err(f, q + ".url", "an opened http url")
        if r.get("kind") == "video":
            yt = r.get("yt")
            if not isinstance(yt, dict) or not yt.get("id") or not yt.get("ch"):
                err(f, q + ".yt", "wants {id, ch}")
            elif yt["id"] not in r.get("url", ""):
                err(f, q + ".yt.id", "not in the url")
    for k in rd.get("figs") or []:
        if k not in figs:
            err(f, p + ".figs", "no figure %s in figures/figures.js" % k)


def check_mcq(f, key, qs):
    p = "mcq[%s]" % key
    if not isinstance(qs, list) or not 2 <= len(qs) <= 4:
        return err(f, p, "wants 2 to 4 questions")
    for i, q in enumerate(qs):
        c = "%s[%d]" % (p, i)
        o = q.get("o")
        if not isinstance(q.get("q"), str) or len(q["q"]) < 12:
            err(f, c + ".q", "at least 12 characters")
        if not isinstance(q.get("why"), str) or len(q["why"]) < 12:
            err(f, c + ".why", "at least 12 characters")
        if not isinstance(o, list) or len(o) != 5 or not all(isinstance(x, str) and x.strip() for x in o):
            err(f, c + ".o", "exactly 5 non-empty strings")
        elif len({x.strip().lower() for x in o}) != 5:
            err(f, c + ".o", "duplicate options")
        if not isinstance(q.get("a"), int) or isinstance(q.get("a"), bool) or not 0 <= q["a"] <= 4:
            err(f, c + ".a", "an integer 0 to 4")
        if q.get("pair") is not None and not re.match(r"^[a-z0-9-]+$", str(q["pair"])):
            err(f, c + ".pair", "kebab-case")
        for t in [q.get("q", ""), q.get("why", "")] + (o if isinstance(o, list) else []):
            m = BANNED.search(str(t))
            if m:
                err(f, c, "uses %r" % m.group(0))


def check_file(f, d, figs, ids):
    s = d.get("session")
    if not isinstance(s, dict):
        return err(f, "session", "missing")
    sid = s.get("id", "")
    wild = bool(WILD_ID.match(str(sid)))
    if not (wild or PLAN_ID.match(str(sid))):
        err(f, "session.id", "must match ^w(6|7|8|9|10)[a-e]$ or ^wc4[0-4]$, got %r" % sid)
    if os.path.splitext(os.path.basename(f))[0] != sid:
        err(f, "session.id", "file name must be <id>.json")
    for k in s:
        if k not in SESSION_KEYS:
            err(f, "session." + k, "unknown field (quiz and ans are never emitted)")
    for k, t in (("track", str), ("len", str), ("name", str), ("intro", str), ("est", int), ("steps", list)):
        need(f, "session", s, k, t)
    if not wild:
        if need(f, "session", s, "week", int) and PLAN_ID.match(str(sid)) and s["week"] != int(PLAN_ID.match(sid).group(1)):
            err(f, "session.week", "id says week %s" % PLAN_ID.match(sid).group(1))
    m = PLAN_ID.match(str(sid))
    if m and ((m.group(2) == "d" and m.group(1) not in ("6", "8", "10")) or (m.group(2) == "e" and m.group(1) not in ("6", "7"))):
        err(f, "session.id", "d exists in weeks 6, 8, 10 only; e in weeks 6 and 7 only")
    if s.get("track") and s["track"] not in TRACKS:
        err(f, "session.track", "one of %s" % sorted(TRACKS))
    for k in s.get("diagrams") or []:
        if k not in figs:
            err(f, "session.diagrams", "no figure %s" % k)
    steps = s.get("steps") if isinstance(s.get("steps"), list) else []
    if not 3 <= len(steps) <= 6:
        err(f, "session.steps", "3 to 6 steps, got %d" % len(steps))
    total = 0
    for i, st in enumerate(steps):
        p = "session.steps[%d]" % i
        if not isinstance(st, dict):
            err(f, p, "not an object")
            continue
        for k in st:
            if k not in STEP_KEYS:
                err(f, p + "." + k, "unknown field (ans and links are never emitted)")
        for k, t in (("t", str), ("d", str), ("pts", list), ("m", int), ("out", str), ("stage", dict)):
            need(f, p, st, k, t)
        if isinstance(st.get("m"), int):
            total += st["m"]
        if isinstance(st.get("out"), str) and not st["out"].startswith("You can"):
            err(f, p + ".out", 'starts "You can"')
        for j, x in enumerate(st.get("pts") or []):
            if not isinstance(x, str) or ":" not in x:
                err(f, "%s.pts[%d]" % (p, j), 'wants "term: rest"')
        sg = st.get("stage")
        if isinstance(sg, dict):
            for k in ("q", "follow", "a"):
                need(f, p + ".stage", sg, k, str)
        for j, e in enumerate(st.get("eq") or []):
            if not isinstance(e, dict) or not e.get("e") or not e.get("t"):
                err(f, "%s.eq[%d]" % (p, j), "wants {e, t}")
        for j, x in enumerate(st.get("see") or []):
            q = "%s.see[%d]" % (p, j)
            if not isinstance(x, dict) or not isinstance(x.get("s"), str) or not isinstance(x.get("i"), int) or not x.get("why"):
                err(f, q, "wants {s, i, why}")
            elif x["s"] not in ids:
                err(f, q + ".s", "no session file for %s" % x["s"])
            elif not 0 <= x["i"] < ids[x["s"]]:
                err(f, q + ".i", "%s has %d steps" % (x["s"], ids[x["s"]]))
        key = "%s:%d" % (sid, i)
        check_reading(f, key, (d.get("reading") or {}).get(key), figs)
        check_mcq(f, key, (d.get("mcq") or {}).get(key))
    if isinstance(s.get("est"), int) and steps and s["est"] != total:
        err(f, "session.est", "%d, but the step minutes sum to %d" % (s["est"], total))
    n = len(steps)
    for sec in ("reading", "sheets", "mcq"):
        for k in d.get(sec) or {}:
            m = re.match(r"^(.+):(\d+)$", k)
            if not m or m.group(1) != sid or int(m.group(2)) >= n:
                err(f, "%s[%s]" % (sec, k), "not a step of %s" % sid)
    for k, sh in (d.get("sheets") or {}).items():
        for j, t in enumerate(sh.get("terms") or []):
            if not all(isinstance(t.get(x), str) and t[x] for x in ("t", "mem", "d")):
                err(f, "sheets[%s].terms[%d]" % (k, j), "wants {t, mem, d}")
        if not isinstance(sh.get("cheat", []), list):
            err(f, "sheets[%s].cheat" % k, "a list of strings")
    if has_em(d):
        err(f, "(whole file)", "contains an em dash")


def replace_block(text, begin, end, body, where, label):
    """Replace what lies between begin and end. If the pair is missing, `where` (a callable giving the
    insertion index) creates it once."""
    i, j = text.find(begin), text.find(end)
    if i < 0 or j < 0:
        at = where(text)
        text = text[:at] + begin + end + text[at:]
        print("created markers in " + label)
        i, j = text.find(begin), text.find(end)
    return text[:i + len(begin)] + body + text[j:]


def main():
    sdir = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_DIR
    files = sorted(glob.glob(os.path.join(sdir, "*.json")))
    if not files:
        print("no session files in %s: writing empty blocks" % sdir)
    figs = figure_keys()
    data = []
    ids = {}
    for f in files:
        try:
            d = json.loads(read(f))
        except ValueError as e:
            errors.append("%s: (whole file): not valid JSON: %s" % (os.path.basename(f), e))
            continue
        data.append((f, d))
        s = d.get("session") if isinstance(d, dict) else None
        if isinstance(s, dict) and isinstance(s.get("steps"), list):
            ids[s.get("id")] = len(s["steps"])
    seen = {}
    for f, d in data:
        if isinstance(d, dict):
            check_file(f, d, figs, ids)
            sid = (d.get("session") or {}).get("id")
            if sid in seen:
                err(f, "session.id", "also in %s" % seen[sid])
            seen[sid] = os.path.basename(f)
    data = [x for x in data if isinstance(x[1], dict) and isinstance(x[1].get("session"), dict)]

    def order(x):
        s = x[1]["session"]
        return (s.get("week", 99) if isinstance(s.get("week"), int) else 99, str(s.get("id")))
    data.sort(key=order)

    plan, wild = {}, []
    for f, d in data:
        s = d["session"]
        if WILD_ID.match(str(s.get("id"))):
            wild.append((f, d))
        else:
            plan.setdefault(s.get("week"), []).append((f, d))
    for wk, lst in plan.items():
        letters = "".join(sorted(PLAN_ID.match(d["session"]["id"]).group(2) for f, d in lst if PLAN_ID.match(str(d["session"]["id"]))))
        if letters[:3] != "abc"[:len(letters[:3])]:
            err(lst[0][0], "week %s" % wk, "sessions %s: a, b and c must come first, in order, with no gap" % letters)

    # MCQ answer positions, per week file
    mcq_files = {}
    for f, d in data:
        sid = d["session"]["id"]
        wk = 6 if WILD_ID.match(str(sid)) else d["session"].get("week")
        for key, qs in (d.get("mcq") or {}).items():
            mcq_files.setdefault(wk, {})[key] = qs
    report = []
    for wk in sorted(w for w in mcq_files if isinstance(w, int)):
        pos = [0] * 5
        n = 0
        for qs in mcq_files[wk].values():
            for q in qs:
                if isinstance(q.get("a"), int) and 0 <= q["a"] <= 4:
                    pos[q["a"]] += 1
                    n += 1
        report.append("week%d.js: %d questions, answer positions %s" % (wk, n, "/".join(map(str, pos))))
        if n >= 20 and max(pos) > n * 0.4:
            errors.append("week%d.js: answer positions lopsided (%s of %d, over 40%%): move some correct answers" % (wk, "/".join(map(str, pos)), n))

    if errors:
        print("\n".join(errors))
        sys.exit("merge_m2: %d problem(s); nothing written" % len(errors))

    wmeta = {}
    wp = os.path.join(os.path.dirname(os.path.normpath(sdir)), "weeks.json")
    if os.path.exists(wp):
        wmeta = json.loads(read(wp))

    def clean_session(s):
        o = {k: v for k, v in s.items() if k not in ("week", "short")}
        if "forWhat" not in o and WILD_ID.match(o["id"]):
            o["forWhat"] = FOR_WHAT
        return o

    # ---- index.html
    p = os.path.join(ROOT, "index.html")
    h = read(p)
    weeks = []
    for wk in sorted(plan):
        sess = sorted(plan[wk], key=lambda x: x[1]["session"]["id"])
        m = wmeta.get(str(wk), {})
        weeks.append({"title": m.get("title", "Mechanism, week %d" % wk), "focus": m.get("focus", ""), "ms": 2,
                      "sessions": [clean_session(d["session"]) for f, d in sess]})
    body = "".join(",\n" + dump(w) for w in weeks)
    h = replace_block(h, "/*M2:BEGIN*/", "/*M2:END*/", body, lambda t: t.index("\n  ];\n\n  /* Wildcard:"), "PLAN")
    body = "".join(dump(clean_session(d["session"])) + ",\n" for f, d in wild)
    h = replace_block(h, "/*M2WC:BEGIN*/", "/*M2WC:END*/", body, lambda t: t.index("\n      {\n        id: \"wc32\""), "WILDCARD")
    short = {d["session"]["id"]: d["session"]["short"] for f, d in data if d["session"].get("short")}
    body = "".join(",\n    %s: %s" % (k, json.dumps(v, ensure_ascii=False)) for k, v in short.items())
    h = replace_block(h, "/*M2SH:BEGIN*/", "/*M2SH:END*/", body, lambda t: t.index("\n  };\n\n  var L = {"), "SHORT")
    weeks_with_mcq = sorted(w for w in mcq_files if isinstance(w, int))
    tags = "".join('<script src="data/mcq/week%d.js?v=00000000"></script>' % w for w in weeks_with_mcq)
    h = replace_block(h, "<!--M2MCQ:BEGIN-->", "<!--M2MCQ:END-->", tags, lambda t: t.index("\n", t.index("data/mcq/week5.js")) + 1, "script tags")
    write(p, h)

    # ---- data/reading.js
    reading, sheets = {}, {}
    for f, d in data:
        reading.update(d.get("reading") or {})
        sheets.update(d.get("sheets") or {})
    p = os.path.join(ROOT, "data", "reading.js")
    t = read(p)
    body = "\n(function (o) { for (var k in o) { READING[k] = o[k]; } })(%s);\n" % dump(reading) if reading else ""
    t = replace_block(t, "/*M2:BEGIN*/", "/*M2:END*/", body, lambda x: len(x), "data/reading.js")
    write(p, t)
    # ---- data/sheets.js
    p = os.path.join(ROOT, "data", "sheets.js")
    t = read(p)
    body = "\n(function () { var o = %s; for (var k in o) { window.SHEETS[k] = o[k]; } })();\n" % dump(sheets) if sheets else ""
    t = replace_block(t, "/*M2:BEGIN*/", "/*M2:END*/", body, lambda x: len(x), "data/sheets.js")
    write(p, t)
    # ---- data/mcq/week6.js .. week10.js
    for w in range(6, 11):
        p = os.path.join(ROOT, "data", "mcq", "week%d.js" % w)
        if w not in mcq_files:
            if os.path.exists(p):
                os.remove(p)
            continue
        out = ["/* Week %d, Milestone 2. Written by tools/merge_m2.py from private/m2/sessions: edit there and merge again. */\n" % w]
        for key in sorted(mcq_files[w], key=lambda k: (re.match(r"^(.+):", k).group(1), int(k.split(":")[1]))):
            out.append("\nMCQ.add(%s, %s);\n" % (json.dumps(key), dump(mcq_files[w][key])))
        write(p, "".join(out))

    print("\n".join(report))
    print("merged %d session file(s): %d plan weeks, %d wildcard sessions, %d reading entries, %d sheets" %
          (len(data), len(weeks), len(wild), len(reading), len(sheets)))
    print("next: python figures/stamp.py (stamps the new mcq script tags), then python tools/rebuild.py")


if __name__ == "__main__":
    main()
