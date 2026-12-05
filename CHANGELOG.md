# Changelog

Every re-plan, every deviation, every change of mind. Append only.

The purpose is narrow: to be able to tell, six months from now, whether the plan
adapted or whether it drifted. A deviation recorded with a reason is adaptation. The
same deviation unrecorded is how a year disappears.

Format: date, what changed, why, and whether it contradicts `CHARTER.md`.

---

**2026-09-14 — Baseline diagnostic taken.**
Twenty questions, taken on a busy day. Used as a calibration reading for where to
start, nothing more. Mathematics needs ground-up work; machine learning needs the
mechanisms rather than the descriptions; systems is the strongest area and mostly
needs vocabulary; DSA needs a foundation before maintenance. Full result in
`diagnostics/2026-09-14-baseline.json`.

**2026-09-17 — Plan created. Milestone 1 detailed.**
Systems leads because the pipeline is live and because it is the only track with
existing raw material to hang vocabulary on. Mathematics runs underneath every week
rather than as a block, aimed at TrenTorch-readiness rather than at general
improvement. DSA deliberately at zero through milestone 1. Alaap capped at four
hours — Part 0 and the physics half of Part 2 only — because its own study guide
assumes ML theory the diagnostic showed is not there, and because at 65 hours over
13 weeks it would otherwise consume the entire budget.

**2026-09-17 — Tracker rebuilt as a wall planner; wildcard slot added.**
Five week columns visible at once, a day board carrying session closures and the
life toggles, timestamps on every step and session, an answer field on every step,
and automatic logging of resources opened. A sixth planner slot holds
interview-driven sessions, capped at four folds against planned sessions. See
`WILDCARD.md`.

**2026-09-21 — Week 1 begins.**

**2026-09-22 — Wildcard opened for two loops.**
Oxus technical on 23 September (60 minutes, past work plus one design exercise) and
ZenML round 3 on Monday 28 September at 9 AM Eastern (90 minutes with Hamza Tahir and
Alex Strick van Linschoten). Twelve wildcard sessions written: six for Oxus, weighted
to system design because the intro call was behavioural and no technical ground had
been covered yet; six for ZenML, weighted to side effects in replay and multi-turn
replay, since round 2 probed the bench and idempotency. Week 1 continues in parallel
at whatever state the loops allow; that is a Red or Amber week by design, not a
deviation. The ZenML side-effects session genuinely covers week 4's retries and
idempotency material and is the natural first fold.

**2026-09-22 — Tracker navigation reworked; repo prepared for Claude Code.**
A contents rail replaces the top navigation, session pages get a previous and next
stepper that crosses week boundaries, arrow keys and Escape navigate, and every page
has its own address. Wildcard sessions now open with a study list of terms and
resources before practice. README documents the file structure for further work in
Claude Code. Progress snapshots now belong in `progress/` and are committed.

**2026-09-22 — Recall added to the tracker: drill, self-rating, printable sheet.**
The tracker could record that a step was ticked and never that it could not be said
out loud, which is the exact state the charter is hunting. Every study item is
already a term and a said-out-loud definition, and every practice step is already a
prompt and a model answer, so those became a card deck with no new content written.
A drill view turns one card at a time, hides the back until you have said it, and
takes a three-way self-rating — said it clean, roughly with gaps, could not say it.
Cold cards come first on the next pass. Session and wildcard pages now carry a state
bar and, when anything is shaky or cold, a band naming it. A sheet view renders any
session, week or the whole wildcard as a dense two-column page that prints, so the
morning before an interview does not need a laptop. Ratings live in
`state.recall` under the same storage key and export with everything else.
No contradiction with `CHARTER.md`; this measures the honest floor rather than
changing it.

**2026-09-22 — Figure added for wildcard session one.**
The Oxus design-frame session was pure sequencing with no figure. `DIA.oxusFrame`
draws the thirty-five minutes to scale, which makes the point the prose only states:
twelve of the thirty-five go on one deep dive, and requirements come first because
they decide which one.

**2026-09-22 — Repo initialised. Twenty-one improvements, built in parallel.**
The README had assumed a git repository since the seventeenth and there was not
one, so `progress/` snapshots had nowhere to be committed to and no change had an
undo. Initialised, and pushed private.

`IMPROVEMENTS.md` records the twenty-one items and why each exists. Five of them
were rules in `PROTOCOL.md` with no mechanism in the code, which is the failure this
repo was built to detect and had quietly accumulated in itself: week state was
derived rather than declared, and derived wrongly — Red meant any one session rather
than the mathematics, so a week that touched only Alaap reported that the one track
Red exists to protect had been protected. The re-entry ramp could not fire because
nothing counted consecutive Reds. The requeue could not be answered or added to. The
streak did not exist. The ten-minute floor had no prompt.

Also: every answer ever written now has a page rather than being write-only; quiz
attempts are kept rather than overwritten, so decay between week one and week five
is recordable; the quiz explanations join the drill deck rather than vanishing on a
pass; time is measured rather than assumed from the plan; search covers everything
including your own writing.

Nine agents worked in parallel and none of them wrote to `index.html`. Each returned
a patch script against verified anchors, applied one at a time with a syntax check
and a browser pass between each. Seven anchors broke during integration and were
repaired by hand; two patches were dropped as superseded. The file went from 3,201
lines to roughly 5,000.

**2026-09-22 — The landing page gains a map of all the work ahead.**
`DIA.arc` drew milestone 1 as five boxes over five boxes and stopped there. It is
replaced by eighty-five topic nodes across four milestones with a hundred and
nineteen prerequisite edges, thirty-three of which cross a milestone boundary.
Hovering a node lights everything it needs and everything that needs it. Detail
decays with distance, so the further-out columns render faint and milestone 3 has
five nodes because `ROADMAP-AHEAD.md` names five things. This is a presentation of
the existing plan and not a change to it; nothing in `CHARTER.md` is contradicted.

**2026-09-24 — The tracker is called Accelerate, and opens on a flight plan.**
The icon was chosen from fifteen directions over two rounds, judged at the sizes an
icon actually lives at rather than only large. The winner is Craft: a delta-wing ship
climbing through deep space with two afterimages behind it. It is on the desktop
shortcut, now called Accelerate, and on the browser tab.

The landing page opens on the milestone drawn as an ascent, launch at week one and
orbit at the gate, with the ship at today's position. The obvious version of this
chart, a planned-hours line with the real line beneath it, was rejected because a
gap under a plan line is debt drawn on a screen, and `CHARTER.md` says missed hours
are never owed. So each week's segment is drawn by its declared state instead: heavy
for Green, lighter for Amber, thin but unbroken for Red. Only a week that ended empty
breaks the line. What the chart draws is the streak, which `PROTOCOL.md` names as the
thing being protected.

Two bugs fixed on the way, both of which the new page would have put front and
centre. The streak read zero every Monday, because the week in progress counted as a
break before it had had a chance to be anything. And the next session stayed pinned
to Oxus the day after the Oxus interview, because an unfinished session in a loop
that is already over still counted as next. Neither is a deviation from the charter;
both were the code disagreeing with it.

**2026-09-24 — The system design guide, woven in both directions.**
`SYSTEM DESIGN.html` is committed as written first, then changed only additively. In
the tracker, forty five study items and steps now point at the exact place in the
guide that deepens them, fifty eight pointers across twenty eight distinct targets,
each with one line on why, and each opening in a new tab so the session stays put.
The strongest pairings are the prior authorization design against the SOX control
agent, NotebookLM against evidence ingestion, and alfred_ against the past-work
session, since the guide already contains the system being asked about.

In the guide, each pattern now lists the sessions that practise it, written from the
same table as the tracker's pointers so the two directions cannot disagree. Four
patterns list nothing: real-time updates, contention, geo search and LLM cost are not
taught by any session yet. That is a finding rather than a gap in the linking, and
worth a thought at the milestone 2 re-plan. No actions were added and no session
minutes changed.

**2026-09-24 — The guide in three tabs, the map on its side, the rail grouped.**
The system design guide was too wordy to skim. It now has three tabs. Framework is
the landing page: the six-step diagram, one card per step, the classic-versus-agentic
table, and the signals and transition lines folded away. Patterns opens on a gallery
of fifteen diagrams; each pattern page shows its diagram, then every technique with a
small diagram of its own mechanism (ninety eight new), what it is, an example and its
trade-off, the designs that use it, and where Accelerate practises it. Designs lists
the six worked designs; a design page keeps a side list of its steps, and "Patterns
this design uses" is a grid of cards. The guide's text is unchanged. Old links still
work: `#/overview/...` and `#/<design>/...` redirect to the new routes, and the
tracker's pointers use the new routes directly.

In Accelerate, the map of the work ahead was two and a half screens wide and needed
sideways scrolling. Time now runs downward, one band per milestone, with the five
tracks as columns; it fits the page and sits just above the Day board. The side rail's
loose list of nine links is grouped into Practise, Look ahead, Reference, and Rules
and data. No plan content changed.

**2026-09-24 — The Alaap study guide gets its own page, folded into the weeks.**
`ALAAP.html` is new: the Alaap repo's study guide, sanity check, accent and rights
research, and architecture diagrams on one page, in the Alaap repo's own style rather
than Accelerate's. It is generated by `alaap/build.py` from the Alaap repo's
`learning/` folder, so when those documents change the page is rebuilt rather than
edited. The text is Alaap's; the page adds the tabs, a thirteen-week timeline, how the
guide maps onto Accelerate's milestones, and, on each part, the Accelerate session
that practises it.

In Accelerate, fifteen steps now carry an "In your Alaap study guide" pointer: the
three Alaap sessions (Part 0, Nyquist, source and filter), and the mathematics steps
that feed the guide directly, such as cosine similarity into speaker verification,
eigenvectors into the Vendi score, and negative log-likelihood and softmax into the
mixture density network. The Alaap nodes on the map link to their part, and the rail
and the landing page link to the guide. No session minutes or actions changed; the
charter's four-hour Alaap cap in milestone 1 stands.

The system design guide now loads its typefaces from `fonts/` rather than Google, and
has its own icon: the Accelerate craft with the colours inverted.

**2026-09-24 — One study plan for Alaap and TrenTorch.**
The Alaap page was the Alaap documents side by side, which meant choosing where to go
next each time. It is now one linear plan of twenty-two stages across the three
milestones. Each stage says what you can do afterwards and why it matters for Alaap,
then brings everything it needs into place: a diagram drawn for it, the TrenTorch
module to build (objectives, what it exports, the `tren` commands, its reflection
questions), the Alaap guide's own sections, the architecture diagrams that apply, the
TrenTorch historical milestone it unlocks, and one exit check with a short answer.
All twenty TrenTorch modules and every section of the Alaap guide are placed; the
build refuses to run if one is left out. The fourteen architecture diagrams now carry
what each involves, its topics, and the stages that teach it.

TrenTorch is read in place from `E:/TrenTorch` rather than copied here, so there is one
copy of it. The sequence is `alaap/plan.py`; `alaap/build.py` regenerates the page and
the plan's stage list and labels inside the tracker from it.

In Accelerate, milestone 2's map nodes (tensors, modules, autograd, the loop, batch
normalisation, embeddings, attention) and milestone 3's now open the stage that teaches
them, "What comes after" lists each milestone's stages, and six more mathematics steps
point at the stage that uses them. As sequenced, milestone 2 is about 40 hours of this
work against the roadmap's twenty for TrenTorch alone; the milestone 2 re-plan decides
what moves. Milestone 1 is unchanged, with Alaap still capped at four hours.

**2026-09-25 — Public, and on GitHub Pages.**
The repo is public and the three pages are published at
https://pranavmishra17.github.io/self-study/, republished on every push to `main`.
This was a deliberate choice, made knowing it exposes the alfred_ design, the interview
preparation and the personal plan along with the full history; the history was scanned
for secrets first and none were found. Progress stays in each browser, so the online copy
starts empty and carries progress across only through Export and Import. The tracker's
address banner says so when opened online.

**2026-09-25 — Interview loops get their own pages.**
Working through the ZenML sessions in the tracker was the wrong shape: small grey text,
content hidden behind Detail and Answer toggles, twenty-five controls on a page, and
about twenty-five memorisation questions per session, some of them fill-in-the-blank.
Every interview loop now gets its own page in `interviews/`. The ZenML round 3 page has
the brief, spoken scripts, timed speak-aloud drills, a technical question bank
(including LangChain, LangGraph and LangSmith, trace stores, and Supabase), Kitaru's
mechanisms with the teardown's diagrams, questions to ask, traps, and all eleven sessions
readable in place. Each session has one quiz, five to eight open questions shown one at
a time in a pop-up, answered by typing or with Win+H, then compared with a model answer
and self-rated. Ticks on the page are the tracker's own progress, shared because both
are served from the same address. Oxus has a minimal archive page. The tracker's wildcard
page leads with a card per loop, and the home page's button opens the loop's page. Full
mock interviews run in the Claude Code chat, by the protocol in `interviews/MOCKS.md`.
The whole-tracker overhaul waits on a choice between layout variants.

**2026-09-25 — Sessions become a workbench, one card at a time.**
Picked from the five layouts in `variants/sessions.html`: a mix of B (one step at a
time) and E (read, write, check). Every session in every week now shows one card at
a time: the figures, then each thing to know, then each step. Each card has Read
(the source and actions), Write (your answer, typed or dictated), and Check (the
model answer, then Had it, Partly or Missed it). A finish card runs the end quiz
as a popup, one open question at a time, five to eight per session. Arrows move
between cards; Shift and an arrow moves between sessions. Progress keys are
unchanged, so earlier ticks, answers and quiz results carry over. No change to the
plan or to `CHARTER.md`.

**2026-09-26 — Sessions as collapsible step lists, with reading and figures on every step.**
The one-card-at-a-time layout from the day before is replaced by what worked on the ZenML
page: every step collapses and opens to what it is, its figure, what to read with minutes,
the system design technique it uses and why, and the answer behind a toggle. Reading for
all 135 steps and study items in weeks 1 to 5 and the wildcard now lives in
`data/reading.js`: 147 outside links, 58 AI Engineering from Scratch lessons, 82 system
design techniques, every URL checked. Figures moved into `figures/figures.js`, one registry
shared with the interview pages, with nine new ones for the ZenML sessions; 29 figure
ideas are recorded for the figure pass. Reading time shows as optional on top of each
session's planned hours, not inside them, so the plan's totals are unchanged. No change to
`CHARTER.md`.

**2026-09-26 — Small pleasures, picked from a list.**
Chosen by Pranav from proposals: three open questions a day on the home page (replacing
the single spaced card), a figure to explain in a minute, the book (a compact page per
closed week, printable, `#/book`), the sky (sessions as stars, `#/sky`), a livery for the
craft per closed week, and a lift-off when a session closes. None adds planned work.

**2026-09-26 — One type system for a step; Prep questions teach before they script; dead code out.**
A step in the tracker now uses one face, three sizes and three greys: a quiet grid for
where, done-when and skip; one list style for reading, guide links and Alaap links; one
toggle for the answer. DDIA references follow the 2nd edition the plan uses (the research
agents had cited 1st-edition chapter numbers). On the ZenML page every technical question
opens to its point, its figure, what to read and the guide technique, with the spoken
answer behind the same toggle. About 620 lines of unused tracker code went: the old quiz
panel, closers, spaced card, answer boxes and their styles.

**2026-09-26 — Every diagram explorable.**
Asked for by Pranav: diagrams that open full screen, explain each part on hover and click,
and walk through the flow. One viewer (`figures/viewer.js`) now serves the tracker, the
interview pages, the system design guide and the Alaap page. Every node and edge of 205
diagrams has a note written for its context, with links to guide techniques, tracker
sessions, Alaap stages, TrenTorch source and AI Engineering from Scratch lessons. The 39
shared figures were redrawn with named parts and Lucide icons (fixing an unwired value
matrix in attention, an invisible validation curve, colliding ids), the five Kitaru teardown
figures were redrawn so they can be explored, and ten new figures were drawn from the ideas
recorded in the reading pass. Two errors in other pages were fixed (the Alaap autograd
formulas, an async flag in the guide); 113 smaller review points are in `figures/REVIEW.md`.

**2026-09-26 — What was learned about studying, written down; the ten-minute floor dropped.**
`PROTOCOL.md` gains **How you study best**: understand first and say it last, diagrams you
can take apart, reading with a stopping point, steps shut by default, one look, open
questions one at a time, honest ratings that bring misses back, a page and a real mock per
interview, small rewards without debt, and big changes chosen from options. Each is there
because something else was tried first and dropped. The ten-minute floor is removed from
the protocol and the tracker's protocol page: its timer went with the old session layout,
and a step's answer staying shut until you have tried now does the same job. Not in
`CHARTER.md`, so not a deviation. The README is rewritten for anyone who lands on the
repo: what it is, the method, and how to make it your own. `WILDCARD.md` describes loop
pages and the current session shape, `MILESTONE-1.md` records the three Oxus design
sessions now in weeks 2 to 4, `STUDY-LIST.md` is regenerated with each step's reading and
guide links, and of eight 1st-edition DDIA chapter references in the reading, five that
duplicated a 2nd-edition entry were removed and three were rewritten as 2nd-edition topics.

**2026-09-26 — Kitaru drawn from the teardown; alfred_ fresh for the ZenML round.**
Asked for by Pranav, choices picked from a list. Six new figures come from the teardown
sections that had only prose or tables: the SessionNode tree, how one tool call is
answered on replay, the one-hash join, last-turn-only multi-turn, what runs live whatever
you configure, and what breaks as each design grows. Each is drawn once in
`figures/figures.js` with notes on every part. They show on the ZenML page's Design tab and
on its Prep questions, and on the Kitaru deep dives in the system design guide, which can
now show any shared figure through a `fig` block. The ZenML page gains an alfred_ tab: the
system you own in seven parts (three doors and one tool package, one chat turn, the wrapper
stack, the pipeline that never sends, cost, the eval scanner, the one-Postgres ceiling),
each with its point, its figure and the words behind a toggle, then the numbers to have
ready and a comparison with Kitaru. Four alfred_ figures and one that maps alfred_'s
records onto Kitaru's are new. Content modules can now carry an `OWN` block for the next
loop. No change to the plan or to `CHARTER.md`.

**2026-09-26 — AI Engineering from Scratch links open the website, not GitHub.**
Asked for by Pranav: the GitHub folder view is hard to read and navigate. All 115 lesson
links (57 distinct lessons) in the reading, the figure notes and the study list now point
at the lesson's page on aiengineeringfromscratch.com. Every path was checked against the
site's own catalog, and three were opened. No change to the plan or to `CHARTER.md`.

**2026-09-26 — Every DDIA reference names the chapter, section and subsection.**
Asked for by Pranav, who could not find the idempotence reading in his copy. References
said "look it up in the index", and five step titles still carried 1st-edition chapter
numbers (chapter 6 for sharding, chapter 11 for idempotence). All 50 passages now read "DDIA 2e,
ch. N Title → Section → Subsection" in the tracker, the reading, `MILESTONE-1.md` and
`STUDY-LIST.md`. Chapter numbers are checked against Kleppmann's own 2e references
repository; section names against a chapter-by-chapter 2e reading. Page numbers are left
out: no source reachable here gives them for the 2nd edition. No change to the plan or to
`CHARTER.md`.

**2026-09-27 — The Mocks tab rebuilt; mock 1 judged exchange by exchange.**
Asked for by Pranav after the first ZenML mock: the critique was one block of text and
could not be read or revised from. The tab now opens with the read (how it went, a tally
of verdicts, what landed, what to fix first) and then the conversation as a read-along:
each exchange shows who asked, what you said and a verdict, and opens to what worked,
what did not, how to approach it, its figure, and the answer to give behind a toggle.
All four gaps and the missed answer have full answers, and six Prep questions were added
or corrected (the empty result, what counts as done, four items and three created, the
two judges, the miss that punishes improvement, the accept button); each exchange links
to its Prep question. `MOCKS.md` now gives Hamza and Alex distinct roles and lays out a
full-loop mock, including why this move and why leaving. No change to the plan or to
`CHARTER.md`.

**2026-09-27 — A mock's conversation opens in one screen.**
Asked for by Pranav: reading turn by turn down the page meant scrolling per turn. The
conversation now opens as a full-screen panel: the ten turns on the left with their
verdicts, and for the one picked, what was asked and how it landed on top, what you said
(in short, what worked, what did not) on the left, and what to say (the one point to land,
the answer, how to approach it, the figure) on the right, each scrolling on its own.
Arrows move between turns; Escape closes. The mock page keeps the read and a one-line list
of turns. No change to the plan or to `CHARTER.md`.

**2026-09-27 — The mock conversation reads light, with the answer on a dark typewriter sheet.**
Asked for by Pranav. The panel is always light whatever the page's theme, the header is a
small strip (who, the question, the verdict, what they were testing), and the turn list
fits all ten turns. What to say is the one dark area: the point to land, then the answer
in a typewriter face with the key phrases in amber. No change to the plan or to
`CHARTER.md`.

**2026-09-27 — The ZenML Prep tab rebuilt as a hub; the role, in depth.**
Asked for by Pranav: the tab was one long scroll, and the non-technical side of a product
engineer role was thin. It now opens with how to show up (ten points, several from mock
1), then the question banks as rows, each opening in the same one-screen panel as the
mocks: the nuance, figures and reading on the light side, the answer on the dark sheet,
with a mark for each question revised and a search across every bank. Drills, questions
to ask, traps and sources fold shut; the page is 2,700 px instead of 6,500. New: a bank
on the role itself (what product engineer means, the move into it, the public half that
Lennart and Michael both raised, the first post, the first month, their values), built on
the job post and ZenML's own pages, every link checked; eight design questions and five on
product work at Kitaru, folding in the mind map from the ZenML sessions (the four design
steps, final state over path, pass^k, leases and process trees, the isolation ladder,
durable execution against replay, fakes against record-replay, traces as a tree); deeper
answers on side effects, SQLite and providers; and mock 1's answers on scoring and misses.
No change to the plan or to `CHARTER.md`.

**2026-09-27 — The one-screen panel on warm paper.**
Asked for by Pranav: pure white was hard on the eyes, and the dark sheet ran to the
panel's edge like a box with a stretched header. The panel and its list are now a warm
off-white, and the dark sheet is a rounded card set inside the panel with even margins.
No change to the plan or to `CHARTER.md`.

**2026-09-27 — Questions to ask, as three Cs.**
Asked for by Pranav. The flat list of eight questions is now three kinds, built from
interview advice with every link checked: clarifying, asked during the interview and tied
to the decision each changes (six, including 'who is the user of this screen', the
question the mock's design gap needed); contributing, at the end, about their problems
and what success looks like (six); and collaborating, how the team decides, reviews and
ships (five). Each kind has when, why and how; each question has who to ask, how to loop
it in, and what it shows. No change to the plan or to `CHARTER.md`.

**2026-09-27 — The role bank as six themes, in Pranav's voice.**
Asked for by Pranav, with his own answer to the first theme. The eleven separate role
questions are merged into six themes: why product engineering and why Kitaru, the public
half, Kitaru explained, how you'd work here, working with people, and why leave and where
next. Each theme lists what they may probe, gives one answer, and adds lines to swap in
when they push. Theme 1 is Pranav's text verbatim; the others follow its voice and use
only facts already in the prep. The panel shows probes on the light side and the swap-in
lines on the dark sheet under the answer. No change to the plan or to `CHARTER.md`.

**2026-09-27 — Prep reordered and merged; the story in Pranav's own words.**
Asked for by Pranav, with four answers in his own words. The story bank is now ten items
in one shape (the question, what they may probe, one answer, lines to swap in): his career,
why this role and ZenML, why leave alfred_, and his days at alfred_ (all four verbatim),
why he left WheelPrice and what he did there (written in his voice from his WheelPrice
notes), the bench in two minutes, what he found reading Kitaru's source (he did not run
it, and the earlier claim that he imported traces into it is removed), the comparison and
the close. The banks now run: story, the role, product engineering on Kitaru, tools and
the landscape (grounded in what he has built with: TypeScript and Deno, FastAPI and
Pydantic, a Postgres queue, his own agent loop, model choice and cost), his work at depth
(merged into stories he can remember in parts), designing replay and evals, a new bank on
Kitaru's own details to drop in unasked, and backend depth. Similar questions were merged
before new ones were added, so the count held at 57 while the overlaps went. No change to the plan or to
`CHARTER.md`.

**2026-09-27 — Two big design questions, each with its own board.**
Asked for by Pranav, at the end of Backend depth. First: your eval harness, why it has
this shape, what you would keep and change if you rebuilt it, what breaks at ten and a
hundred times in the order it breaks (authoring first, then drift, redaction, one runner,
repeat cost, multi-turn), how you would scale it (an immutable base world with a
copy-on-write fork per run, automated world building from the scanner, a leased queue that
runs only affected cases) and how you would productionize it for other teams. Second: if
Kitaru moved toward your design, with stateful worlds, fakes and multi-turn runs: the
requirements, new entities, infrastructure changes (a resolver chain in the adapter,
a world store, fakes in the SDK, the turn loop in the worker), trade-offs, four deep dives
and what to build first. Both draw on the replay-design and multi-turn sessions, the
teardown's scaling section and the mind map; each is a numbered board on the light side
and a five-beat story on the dark sheet. No change to the plan or to `CHARTER.md`.

**2026-09-27 — The current job post folded in; two stories in Pranav's words; a Python bank.**
Asked for by Pranav, with the newer job post and two stories of his own. The newer post
puts building in public on X and GitHub at the centre, a different hat each week, customer
demos, and four success points at six months, and describes Kitaru as turning agent
traces into reliable evals. The role bank now answers the X question honestly (he reads it
more than he posts there, with a plan for week one) and gains five themes: the week's
hat, a live customer demo, six months, keeping up with the field and who the users are,
and open source. His two bench stories go in verbatim: how the harness replaces
third-party APIs with SQLite (with a board on the contract, the data model, one read, one
write, determinism and what it leaves out) and whether the harness supports multi-turn
(with a board on the options, the goal-oriented simulator and calibration). Two new
figures draw the provider interface with its two implementations, and a small relational
model of the user's world. A new Python bank covers decorators, asyncio, Pydantic,
Protocols, context managers, packaging, pytest, SQLAlchemy and an honest comparison with
his TypeScript. Loop pages now load shared figure files with a content hash, so a changed
figure is never served stale. No change to the plan or to `CHARTER.md`.

**2026-09-27 — The Python bank with worked examples from his own projects; no empty columns.**
Asked for by Pranav. The Python bank now opens with three questions answered at the depth
of years of work: his experience (UIC services, WheelPrice's FastAPI backend, MockFlow-AI's
real-time voice workers, SnakeAI's Python-to-C++ bridge, and Alaap as the example of how he
writes Python now), why he likes Python and where he wouldn't use it, and how he would
build his eval harness in Python and what would change. Every technical question now has a
worked example in code: checkpointing Alaap's renders, MockFlow-AI's fallback timer and a
concurrent cohort replay, Kitaru's policies and Alaap's direction as Pydantic models,
Alaap's two engines behind one Protocol, a context manager for a 6 GB GPU, invariant tests,
and SQLAlchemy over Kitaru-style sessions. Five questions that showed an empty
'Understand it' column now have probes, notes and figures, and the board widens when it
holds code. No change to the plan or to `CHARTER.md`.

**2026-09-28 — alfred_ from the outside: a draw-it-cold drill, checked against the code.**
After the ZenML call, where Pranav couldn't draw alfred_ top-down or say cleanly where the
agent runs. Two readers checked the architecture against the alfred_ code on origin/main:
the agent turn runs in Supabase edge functions in Deno (conv-v6 ingress, job worker, turn;
conv-v6-web; mcp-exec), long work in Railway containers (documents, routines, the phone
agent, EmailEngine), state in one Postgres with pgmq and pg_cron; the agent loop is a
LangGraph graph of 12 steps on SMS and 50 on web; memory is three kinds (the conversation,
facts in the cached per-user block, working memory fetched by a lookup tool). A new
wildcard session, first in the list and for every interview, drills it as six exercises,
each drawn cold with the answer hidden. Two new figures (where everything runs; memory
across conversations) sit in the guide's alfred_ design and on the ZenML alfred_ tab; the
chat-turn figure and the guide's stale 'runAgent, max 12 steps' and 'one Supabase project'
are corrected. The home page no longer fails on a wildcard session without a date, and
`figures/stamp.py` stamps content hashes on the tracker's and guide's figure links so a new
figure is never served stale. No change to the plan or to `CHARTER.md`.

**2026-09-28 — Mphasis loop page, and an algorithms page.**
An Mphasis technical round came in with two hours' notice: agentic skills, AI
fundamentals, a possible short coding exercise. A new loop page, `interviews/mphasis.html`,
holds a two-hour plan and how to show up on a recorded video call, Mphasis's generative AI
work (NeoZeta's relearning of legacy code into a knowledge graph, checked on their site),
AI fundamentals, agentic AI tied to alfred_, RAG and GraphRAG with runnable code, and quick
Python. A new page, `CODING.html`, covers thirteen algorithm patterns with templates and 34
classic problems; every solution, and every code block on the Mphasis page, was run against
test cases. The tracker links both: the Mphasis card in the wildcard, and 'Algorithms and
coding' under Reference. `interviews/build.py` accepts a loop with no tracker sessions. No
change to the plan or to `CHARTER.md`.

**2026-09-28 — Ask first, always; code on cream.**
`CLAUDE.md` now says it outright: clarifying questions come before anything sizeable or
ambiguous (new pages, rewrites, design changes, anything with two readings), in the same
numbered, lettered, recommended-default format; clear small fixes go ahead. On
`CODING.html`, code sits on cream in light and dark mode alike and is coloured by a small
in-page Python highlighter (keywords, strings, comments, numbers, function names,
builtins); the harder solutions carry short comments on the line that holds the trick
(prefix counts, monotonic stack, stale heap entries, DP state, backtracking undo). All 34
solutions still pass their tests. No change to the plan or to `CHARTER.md`.

**2026-09-28 — alfred_: the three answers at the very top.**
The guide's alfred_ design opens with a 'Start here' board before step 1: where the agent
runs, one SMS end to end, and the three kinds of memory, with the deployment and memory
figures beside them (moved up from the high-level design and the entities step, so each
appears once). The tracker's draw-it-cold drill links there first. The ZenML page is not
where this will be looked for again, so it lives in the guide. No change to the plan or to
`CHARTER.md`.

**2026-09-28 — Mphasis answers written for Mphasis; a one-screen coding cheat sheet.**
The Mphasis story bank was your ZenML intro with one new line. It now has six answers,
each written for this round: the intro (your words, plus MetaRAG's production
code-translation use case, the closest thing you have to Mphasis's work), why Mphasis
(NeoZeta parses before the model; the same order alfred_ uses), why this role (what's
enough, evaluated and auditable; classic ML as a swap line), why leave alfred_ (your
words, with range across clients in place of Kitaru), why now, and your day at alfred_
unchanged. Each note says what changed from your version. `CODING.html` gains a cheat
sheet, one landscape screen of twenty cards (how to code out loud, the input size and
the target cost, every pattern with its signal, move, core code and nuance, Python tools,
edge cases, Python traps, AI-flavoured coding), opened from the top bar or
`CODING.html#cheat`, which the tracker's Reference links. No change to the plan or to
`CHARTER.md`.

**2026-09-28 — CODING.html: examples everywhere, variations, tabs, a side-by-side view.**
You asked for small examples so the code says what it solves, variations of each classic
problem, and a better structure as the page grew. Every pattern and every problem now
carries a worked example (input, output, one line on why). Each pattern gains three or
four variations, 51 in all: the same idea asked differently, each with its example, what
changes, and code tested against cases. Graphs split into BFS and DFS, and order and
weights (topological sort, Dijkstra, union-find), making fifteen patterns. The page is
now tabs (Start, Core, Structures, Techniques), each pattern a folded section, search
across every tab. The cheat sheet is drawn from the same data, six columns with an
example on each card, still one 1920x1080 screen; clicking a card, or 'See it side by
side' on the page, opens a landscape popup with the nuances and the list of problems on
the left and the chosen one's code on the right. No change to the plan or to `CHARTER.md`.

**2026-09-28 — Cheat sheet: the algorithms, and a fit to any screen.**
The sheet had patterns but not the algorithms themselves. It now has cards for BFS, DFS,
topological sort, Dijkstra, union-find, Kadane's and sorting and selection, each with a
tested snippet; each opens its popup at the matching problem (Kadane's is a new DP
variation). 'Say it out loud' and 'The input tells you the target' left the sheet (both
stay on the Start tab), and the two graph pattern cards gave way to the algorithm cards
that cover them. At 125% display scaling the screen was smaller than the sheet was built
for, so it spilled sideways: it now fills columns top to bottom and picks the largest
text that fits in six to eight columns, and each clickable card keeps its sharpest
nuance, with the rest in its popup. No change to the plan or to `CHARTER.md`.

**2026-09-28 — CODING.html: full statements, an AI systems tab, and a cheat sheet of its own.**
You asked for longer questions, coding beyond LeetCode, and a cheat sheet that works on a
phone. Every classic problem and variation (86) now reads as a full interview question in
our own words: the problem, two worked examples with why, and constraints, each example
checked by running the solution. A new AI systems tab holds fourteen topics: NumPy, PyTorch,
embeddings and vector search, RAG over a parser's output, GraphRAG, an agent loop, a web
research agent, a voice pipeline, a transformer block, BPE, evals, structured output,
serving, and LoRA. Each is its design in components, a figure, a skeleton per component,
the whole thing end to end, what to remember, what they ask, and two or three variations;
all the code runs offline with small fakes and is tested. Thirteen new shared figures draw
them (`numpyShapes` to `lora`). The page's data moved to `coding/data.js`, with the sheet
and popup in `coding/sheet.js`, so `CHEATSHEET.html`, the sheet as its own page, shares
everything with `CODING.html`. The sheet has an Algorithms and an AI systems tab; on a
wide screen it fits one screen, and on a phone it scrolls, upright as one column and on its
side as two, with the popup full screen (a Notes and Code switch upright, side by side on
its side). `python coding/test_data.py` runs all 210 code blocks and re-checks the
examples. The tracker's Reference links the standalone sheet. No change to the plan or to
`CHARTER.md`.

**2026-09-28 — The cheat sheet is one file you can send.**
`CHEATSHEET.html` is now built by `coding/build_sheet.py` with everything inlined: the
data, the sheet code and styles, the figures and the fonts. It makes no network requests,
works offline on a desktop and on a phone, and its 'Full page' and 'Open on the page'
links go to the published site. Run the build after any change in `coding/` or `figures/`.
No change to the plan or to `CHARTER.md`.

**2026-09-28 — Cheat sheet on a phone on its side: one screen, tiles, notes and code together.**
Scrolling the sheet sideways on a phone was worse than the one-screen sheet. On a phone on
its side every card is now a tile (its title and example), all on one screen with no
scrolling; a tap opens the popup with the notes on the left and the code on the right,
code first and in smaller type, with no Notes / Code switch. The reference cards (Python
tools, edge cases, traps) open too. Upright is unchanged. No change to the plan or to
`CHARTER.md`.

**2026-09-29 — Revamp, phase 1: the launch bar and a lean home page.**
Following `REVAMP.md`. The tracker's header gains a launch bar: one button per reference
(system design guide, coding, cheat sheet, Alaap and TrenTorch, the current interview
loop), each opening in a new tab. The flight plan chart is gone; the week's status stays
as one line under the next session. The home page keeps the next session, this week, the
open wildcard items and three for today. The five weeks, the figures, the craft, the day
board and every session moved to Progress (`#/progress`); Explain a figure has its own
route (`#/figure`). No change to the plan or to `CHARTER.md`.

**2026-09-29 — Revamp, phase 6: one home per thing, dead content out, docs current.**
Following `REVAMP.md` and the phase 6 audit. Wildcard sessions now open by id
(`#/w/wc8`, and `#/s/w2a` for planned ones) as well as by position, and every hand-written
link uses the id: putting `wc18` first on 28 September had sent twelve links in the guide
and the figure notes one session off. alfred_'s facts were checked against its code on
`origin/main` and fixed everywhere they were told: the agent loop is a LangGraph graph with
alfred_'s own tools node, 12 steps on SMS and 50 on the web; a code
floor confirms sends and irreversible deletes; the rules matcher cut cost about 30 percent,
not 40; triage runs on Gemini 3.1 Flash Lite with a dial for an OpenAI cohort; EmailEngine
runs on Railway. `ALFRED.html` is now the one home for your own system: the ZenML page's
alfred_ tab keeps only the comparison with Kitaru, and the Mphasis page links to it. This
supersedes the 28 September note that the alfred_ design "lives in the guide": the guide
keeps the design walk and links across. The Mphasis page's copies of your intro and "why
leave" are marked verbatim again, with "Alfred" restored. Kitaru's default tool policy is
passthrough everywhere (wc8 said otherwise), and Kitaru is record-replay, not stubs. The
Mphasis page's code that `CODING.html` already holds became links; GraphRAG's local and
global search moved to `CODING.html`. A guide link said twice on a step now shows once.
`brand/concepts/`, `variants/` and `icon.png` were removed (nothing used them; history
keeps them); `handoffs/` moved to `archive/`. `CLAUDE.md` gains three rules: one home per
thing, one screen in every orientation, and a pass ends with the live check. No change to
the plan or to `CHARTER.md`.

**2026-09-29 — Revamp finished: a home that motivates, an interviews hub, badges everywhere.**
After Pranav's review of phase 1: the tracker's home returns to the five weeks in a row with
the wildcard, and opens on where you are and the next session, with three numbers that move
every time you work (hours in, wildcard included; sessions closed; this week against the
floor). A badge per reference (System design, Coding, Cheat sheet, Alaap, alfred_,
Interviews) sits beside Start this session; every other page carries the same badges in its
header, from one file, `site/nav.js`. The map is back on the home, below three for today.
The wildcard column shows only what is open and the hours left, with a button to the new
hub, `INTERVIEWS.html`: a card per loop with its date, total hours, how much is done, and its
job post and company links. Mphasis has happened and shows so. `STUDY-LIST.md` is removed
(the sheet view is its source). The gate's requeue bar is the six named maths items; the
other six clear with their sessions. No change to `CHARTER.md`; the gate's bar is now stated
rather than changed.

**2026-09-29 — Design standard: no more AI slop.**
Pranav called the pages AI slop: text too large on his 1920x1080 at 125%, five or six fonts in
one board, the Alaap plan and alfred_ page generated-looking, the alfred_ page one long scroll.
A survey found 24 and 25 font sizes on the guide and Alaap, a handwriting face, and hundreds of
em dashes. After reading what the tells of generated UI are, the rules went into `DESIGN.md`
and the values into `site/tokens.css`: two families, six sizes (body 15), one accent, warm
neutrals, a muted colour per company, no em dashes in written copy (his verbatim answers
exempt), no eyebrow labels, no boxes in boxes, navigation on every long page. Every page now
loads the tokens and was redone against them: the guide (no Kalam, definition rows as a clean
table, boards fold by whole parts before trimming lists, the "+0 more" bug fixed), coding (a
problem's parts in labelled rows with clear dividers), the interviews hub (a grid, a colour
per company), the loop pages, Alaap (a stage index with one stage at a time; the plan's prose
rewritten; quoted em dashes and hype lines cleaned at build time), alfred_ (a reader with tabs
and one item at a time) and the shared badges and figure viewer. `CLAUDE.md` now requires
`DESIGN.md`. No change to the plan or to `CHARTER.md`.

**2026-09-29 — Alaap tracks itself; interview cards in brand colours; Vanguard.**
The Alaap page keeps its own progress (`alaap.progress.v1`): mark a stage done, see stages and
hours done, and continue from the last stage visited. The interview cards lost their coloured
stripe and dot: every card is one plain surface and only the company name carries the
company's colour, taken from its own logo or site (Mphasis magenta, ZenML green, Oxus navy,
Vanguard red), with a lighter value for dark mode. A new loop, Vanguard, technical, has a
skeleton page (`interviews/vanguard.py`) ready for its details and leads the tracker's loops.
No change to the plan or to `CHARTER.md`.

**2026-09-29 — A public toolkit on Pages; personal pages stay local.**
GitHub Pages is now built by a workflow (`.github/workflows/pages.yml`, `tools/build_public.py`)
from an allowlist: a landing page explaining the toolkit, the system design guide, the coding
page and its cheat sheet, and a new deep learning path built from the Alaap plan
(`DEEP-LEARNING.html`: foundations, PyTorch from scratch, audio ML). Visitors mark their own
progress in their browser. The build fails if anything personal or unpublished leaks. The
local app is unchanged. Material about one employer now lives in a gitignored `private/`
folder that local pages load when present. The interview cards carry each company's name as a
full-width wordmark, open the loop page in a new tab, and flip to the brand colour on hover.
No change to the plan or to `CHARTER.md`.

**2026-09-29 — Coframe, recruiter screen (Thu 1 Oct).**
A new loop page, `interviews/coframe.py`: the company and the Agent Platform Engineer posting
researched with checked links, how to run fifteen minutes with a founding talent lead, the
intro (his verbatim paragraphs, a Coframe closing line), why Coframe, why leave, one story told
for a non-technical listener, the common questions, and questions to ask in three groups. Pay,
location and work authorization are handled in chat only; the repo is public. The hub now
lists the next call first, then undated loops, then past ones. Loop-page headings are generic.
No change to the plan or to `CHARTER.md`.

**2026-09-29 — The README is the public toolkit; a name slot and a star.**
The README now describes only what the public site holds, with the Accelerate icon and
screenshots of the live pages (`tools/screenshots.py`, headless Edge). The landing page's title
reads "anon Accelerate": the name is drawn in the background colour and a soft band of light
reveals it every few seconds; a visitor can click it and put in their own name, kept in their
browser. A "Star on GitHub" link shows the repository's star count; the repository name lives in
one constant in `tools/build_public.py`. `CLAUDE.md` is now local only (gitignored).

**2026-09-29 — Two new loops: Raydar and River.**
Raydar, a 15-minute screen with an AI interviewer for a Founding Forward Deployed Engineer role
(30 September), and River, a founder call with Tarek Abillama for a founding engineer role (date
to be set). Each is an `interviews/<module>.py` with its sources checked the same day, a `LOOPS`
entry and a card on the hub. Logistics answers stay in chat. No charter deviation.

**2026-09-30 — Parked: inference engineering, with the backend and cloud under it.**
Added to `ROADMAP-AHEAD.md` "Beyond", after the deep learning and PyTorch track: host,
batch, quantize and measure a small open model (a voice one by preference), with the
backend fundamentals it runs on learned in depth alongside. A six-phase sketch, about twenty
weeks part-time; placement decided at the re-plan after Milestone 3. Raydar's page gained the
stack item by item, the resume lines to call out, and how AI interviewers grade.
No charter deviation: parked, not scheduled.

**2026-09-30 — A new loop: Commure, Software Engineer, Voice Agents.**
A recruiter screen, date to be set. `interviews/commure.py` with Commure's own pages and the
posting as sources, checked the same day; numbers from the resume he applied with. A `LOOPS`
entry and a hub card. No charter deviation.

**2026-09-30 — A seventh worked design: a voice agent for patient calls; the voice story leads.**
The guide gains `voice-agent`: six steps, a high-level design, and `DIA.voiceParallel`, a timeline
of escalate-then-wait against starting the fast and heavy agents together on every turn. Sizing
anchors on a deployment Commure reports (200K calls a year), shown as assumptions. The Commure and
River pages now lead with his own voice agent (live, phone and web, the parallel front and back
agents), then MockFlow-AI; UIC is a healthcare swap. Sizing for his own system is written as
"sized for", never as traffic. README counts seven designs. No charter deviation.

**2026-09-30 — Commure prep rebuilt: understand, then design, then say.**
Six wildcard sessions, wc19 to wc24, Thursday to Sunday before the Commure screen on 5 October:
how a call reaches an agent (SIP, RTP, WebRTC, the SFU, dispatch), the conversation loop,
the backend under a live agent (edge functions and workers, push and pull, idempotency,
timeouts, scaling), Python async with a small orchestrator to build, his own voice agent drawn
cold, and the guide's patient-call design timed, then the pitch. Each step teaches first, with
checked reading in `data/reading.js`. Four shared figures: `callPath`, `turnTaking`, `eventLoop`,
`idempotencyKey`. The Commure page opens with the order of work and an "Understand first" bank;
its answers link to the sessions behind them. Why: the page had become answers to say without
the understanding under them. No charter deviation: interview-driven wildcard sessions.

**2026-09-30 — Weeks become a sequence; no week states, no declaring.**
Decided with Pranav after ten days of interviews and work left week 1 untouched. A week is its
content, not its dates: weeks are done in order, none skipped, and a week finishes when its
sessions close, showing the day it finished and how far after its planned dates. The tracker
shows plain progress instead of Green, Amber or Red, projects the gate from the real pace (a
week for every week still to do, never earlier than planned), and keeps one streak: weeks
running with a maths session closed. The declare panel, the Red-week ramp and their code are
gone. Undated wildcard sessions now wait behind the plan; Commure's six sessions are groundwork
for the round after Monday's fifteen-minute screen. `PROTOCOL.md` "Week states" and "No
back-filling" are rewritten as "Weeks are a sequence".
**Charter deviation.** Commitment 3's Red weeks and commitment 4, "no back-filling", are
replaced: missed weeks are now done late, in order, rather than dropped. Reason: he will not
skip material, and declaring states never happened in practice. The guard against debt is now
the projected gate, which moves instead of compressing the work.

**2026-09-30 — Baseline: a map of fifteen fields.**
`BASELINE.html`, decided in a grilling session with Pranav: a public reference, not a track,
nothing to mark. Fifteen fields (overview; systems, distributed systems, data; backend, frontend,
mobile, cloud, DevOps and security; ML, AI engineering, inference, audio and speech; graphics,
game development), 266 topics. Each field opens to an overview, a map of how its parts connect,
a Start here list, and topics shut to a line, each a short explainer: what it is, where you meet
it in industry, the nuance, and checked reading. Its own look by request, the one exception
recorded in `DESIGN.md`: Source Serif 4 and JetBrains Mono, a paper palette, an ink per field.
Data in `baseline/fields/*.js`, drawn by `baseline/atlas.js`, checked by `baseline/check.js`
(shape, counts, banned words, links, map geometry), which `tools/rebuild.py` now runs. On the
public site with a landing card, in every page's badges, and linked from the live loop pages as
"Refresh the basics". Sources from Pranav's links: Kiely's Inference Engineering and its
companion, 100 days of inference, Learn to Cloud, the Sarvam AI interview write-up as the bar,
Paul Graham's How to Do Great Work. No charter deviation: a reference beside the plan.

**2026-10-01 — Baseline: two panes, one topic at a time, and a reshaped topic.**
Pranav found each field one long scroll. The page is now two panes: the rail holds a field
picker, search and the field's outline; the reader shows one thing at a time, the field's About
(overview, map, Start here and a contents grid, all up front as he asked) or one topic, with
Previous and Next and the arrow keys. Every one of the 266 topics was reshaped into five short
parts: what it is (40 to 150 words), where it is used (2 to 4 named bullets), an example (a
worked scenario or number), the catch, and reading; `baseline/check.js` enforces the shape. On
the overview, hovering a field previews its own map in a fixed pane beside the overview map,
and a click keeps it there; nothing on the page moves. No charter deviation.

**2026-10-01 — The tracker, re-polished: a rail and one page at a time.**
Pranav found the home hard to move around. Measured at 1536x864 it was three screens with fifteen
font sizes; a session put its steps two screens down; Progress was 2,600px with the book, sky and
liveries mixed into the numbers. Now: a rail that is only the plan (Overview, the five weeks and
their sessions, Wildcard, Practice, Reference), one page at a time with a breadcrumb and previous
and next, a drawer on phones. The overview fits one screen before the map: the next session, the
milestone bar and projected gate, week and wildcard cards with a coloured dot per session, four
numbers, and the site's pages as a grid. Weeks open to what they cover and a card per session;
sessions open to their steps first. It follows the system theme, uses the six token sizes, and
colours each track consistently as a small mark. The book, sky and liveries left the navigation
(routes kept, lift-off kept). Raydar moved to the past loops. No mechanics changed; no charter
deviation.

**2026-10-01 — The tracker opens light, with a switch; your answers get a box.**
Pranav preferred the light look and the earlier faces: the tracker opens light (dark from a switch
in the bar, remembered in this browser) and uses Bahnschrift for headings, Helvetica Neue for the
page and Atkinson for steps again; recorded in `DESIGN.md`. Every step with a model answer, or that
asks you to say, explain or record something, now has an optional "Your answer" box (type or
dictate with Win+H), saved as you go into the tracker's own `answers`, so the loop pages and the
tracker show the same text and Written work lists it. "What you would say" is an inverse sheet on
both the tracker and the loop pages, its points numbered with the lead phrase in bold. No charter
deviation.

**2026-10-01 — Baseline's know-now topics glow; week 1 links to them.**
41 of Baseline's 266 topics, picked from Pranav's resume and current work (agents and evals,
voice agents, Postgres-backed backends) and the interviews it leads to, glow in their field's ink
in every outline, contents list, search result and map (`baseline/core.js`). Week 1's twelve
reading links were all checked and load; eight of its steps now also link to the Baseline topic
that explains the same idea in a minute (`data/reading.js`). No charter deviation.

**2026-10-01 — The page grid moves top right; the cheat sheet's titles grow.**
On the tracker's overview the site's pages are a slim 3 by 2 grid at the top right beside the
next session, with visible borders and accent icons. The cheat sheet leaves the shared page list
(`site/nav.js`): it lives inside Coding, which links to it. Its cards' titles are about a quarter
larger than their text, and the sheet still fits one screen. No charter deviation.

**2026-10-01 — Judge first with multiple choice; weekly spaced reviews.**
From a learning-science summary Pranav shared (retrieval and spacing rated highest; interleaving,
why-questions and self-explanation next; rereading lowest) and his choices. Every step of Milestone
1 now has 3 to 5 multiple-choice questions (0 to 2 for pure actions): 317 questions over 80 steps,
in `data/mcq/week1.js` to `week5.js`, checked by `data/mcq/check.js`. Each has five options, plus
"I don't know" and a guess flag, so a right guess counts as Partly, never Know. Steps and whole
sessions can be judged first, never forced; each step shows Know, Partly or Not yet. Finished weeks
come back as an interleaved review on a widening gap: week N in weeks N+1, N+3, N+7, N+11, then
every four, with confusable questions placed together. The open end-of-session quiz stays.
`PROTOCOL.md`'s "no multiple choice" line changes by his decision; `IMPROVEMENTS.md` 15 and 16
noted. Also fixed: two week-3 closing answers had the sample-rate error backwards (24 kHz read as
16 kHz gives two-thirds, not 1.5 times; 22.05 kHz read as 44.1 kHz gives double, not half), found
by the question writer. **Charter deviation:** none to the charter; a protocol rule changed, recorded.

**2026-10-01 — Judging resumes where you stopped, and moves freely.**
Pranav stopped a session judgement after about ten questions and found it gone. The answers had
been saved, but reopening started a new run at question 1 with empty dots, so it read as lost, and
a step answered part way already showed a level. Now a run keeps its question order; Stop keeps it
open, and the session or step button reads "Continue judging (10 of 21)" (with Start over), opening
at the first unanswered question. Inside a run: Previous, Next, Skip, click any dot to jump, the
arrow keys, and See the result at any time; answered questions show their answer and why when
revisited. A step gets a level only once all its questions are answered; until then it shows how
many are. Runs saved before the fix are recovered from their scope. No charter deviation.

**2026-10-01 — A session's steps are a table; the answer box has its question.**
Pranav found a "Your answer" box with no question above it, and the open step hard to read: no
visible order of work, the model answer the loudest thing on it, boxes in boxes, the level a
small mark beside the minutes. A critique named four directions; he saw them side by side on his
real week 1 session and picked the session table. Steps now run down a table with Judge, Read,
Say, Rate and Done across, each a dot, a level or a rating, so a session's state reads at a glance.
One row is open at a time (the first step not done, until you pick another) as a drawer: the
material on the left; on the right the judge line, the answer box headed by the step's done-when
as its question, then What you would say and the rating. Open all and Close all are gone. Saved
progress is untouched. No charter deviation.

**2026-10-01 — Loop pages: an Overview that briefs, a Prep that is the question bank, and Rounds.**
After the Coframe screen, Pranav found the loop pages upside down: Prep was the biggest page, the
question banks opened in a pop-up that showed what to say but hid the detail, and the Overview did
not say what the company or the role is. Now the Overview is the call, the company, the role from
its posting (what you would do, what they look for, a link to the full posting), how to show up and
how to prepare. Prep is one question bank in sections: your intro and story, each bank, logistics,
practising aloud, and the questions to ask; a question opens in place, one at a time, with what
they test, the probes, the nuances and reading on the left and what to say on the dark sheet. Traps
and the sources list are gone from the page. A new Rounds tab records what a round asked: Coframe
round 1 with Neesha Malik (six questions, what he said, what to keep for the team rounds). Coframe
and Commure carry their company and posting; the other loops have happened and keep the new layout
without them. No charter deviation.

**2026-10-01 — Opening a step or question keeps your place; Prep sections are coloured cards.**
Opening a row closed the one above it, and the page jumped, so Pranav lost his place mid-read.
Now the tracker's session table and every loop page glide to whatever was just opened, its title
just under the header (instant when reduced motion is asked for). On the loop pages, each Prep
section (intro and story, each bank, logistics, practising aloud, questions to ask) and each round
is a card in its own track colour, with a count, so the sections no longer run into one another.
No charter deviation.

**2026-10-01 — 3 Dots IT: a conversational AI and NLP client interview, Friday 2 October.**
A new loop: a 30-minute client interview arranged by 3 Dots IT, a staffing vendor (end client and
platform not yet named), on two areas: building and improving enterprise virtual assistants
(conversation design, intent and entity modelling, error analysis, production improvements) and
deep NLP and LLM theory (text classification, embeddings, LLM fundamentals, the Transformer,
lightly). Pranav asked for it built strongly, with industry practice and the theory he has not
revised this year. Built from four research passes: a loop page (interviews/threedots.html, 64
questions in seven groups); six teach-first wildcard sessions, wc25 to wc30, about 55 minutes each
for his 5 to 6 hours; a new Baseline field, NLP and conversational AI (18 topics, the sixteenth
field); and a guide design, Enterprise virtual assistant. Each links the others instead of copying.
Charter deviation: none; a wildcard loop, its sessions count toward wildcard credit as usual.

**2026-10-01 — The 3 Dots IT sessions get figures, points and links; loop page sessions in two panes.**
Pranav found the six new sessions to be walls of paragraphs with no diagrams, the loop page's
Sessions tab still one column with an answer box that had no question, the Prep tab's cards
template-looking, Baseline's type too large, and the NLP map unlinked. Now: twelve new shared
figures (the NLP map, the representation ladder, the classification ladder, contrastive learning,
ANN indexes, the LLM lifecycle, a virtual assistant turn, confidence bands, the repair ladder, an
intent taxonomy, a confusion matrix, the error-analysis loop), each step's text cut to a short
lead plus key points, and 143 links from steps to the Baseline map and topics, the guide design
and the Prep questions they prepare for (and every Prep question back to its step). Loop page
session steps open one at a time in two panes like the tracker, the answer box asks the step's
question, Prep sections are a coloured spine with plain rows, and Baseline's sizes are back on
the shared scale (body 15, title 24). No charter deviation.

**2026-10-01 — Baseline's main map: NLP on it, more connections, and on the tracker's home.**
The field map now has fifteen fields with NLP and conversational AI between ML and AI
engineering, laid out as foundations, then what is built and learned on them, then the model and
real-time fields, and nineteen labelled arrows instead of nine. Hovering or focusing a field (on
any Baseline map) lights it, its neighbours and the arrows between them and dims the rest; on the
overview the lit arrows are spelled out under the map, since their labels would cover boxes. The
map code moved from baseline/atlas.js into baseline/map.js and map.css, so the tracker's home page
draws the same interactive map, with the hover preview, below The work ahead; its links open
Baseline. Pranav asked for all three. No charter deviation.

**2026-10-01 — Coframe round 2 booked in; the working notes brought up to date for a new agent.**
Neesha put Pranav forward: round 2 is a technical exercise with Pavlo Razumovskyi, Coframe's technical
co-founder, on Tuesday 6 October (30 to 40 minutes, an hour held; coding and technical talk; AI tools
encouraged; Python and TypeScript; screen share). It is on the Coframe page's Rounds tab with how to
prepare, the page's call details point at it, and LOOPS lists it after Commure. No teach-first
sessions yet: the next agent asks him. CLAUDE.md (gitignored, now copied to the main checkout),
WILDCARD.md and the auto-memory notes now record how he wants pages laid out, how a loop is built,
the repo mechanics, the interviews in play and the facts still to confirm with him. No charter
deviation.

**2026-10-01 — Tomorrow's interview is Vanguard, not 3 Dots IT.**
The invite shows Vanguard's team, organised by Mphasis, and Mphasis said Vanguard picked Pranav; the
two areas came from Rama at Mphasis and stand. The 3 Dots IT page moved to the existing Vanguard skeleton
(interviews/vanguard.html; threedots removed), Friday 2 PM. Research on Vanguard added its company
picture (crew-facing generative tools live, client-facing staged, AWS and Bedrock), a first Prep group
of 12 questions on Vanguard and financial services (the no-advice line, authentication, FINRA 2210,
4511 and Notice 24-09, Reg BI, SR 26-2), questions for Vanguard's team, and a seventh session, wc31,
about 70 minutes. He set aside 7 to 9 hours. No charter deviation.

**2026-10-02 — Vanguard: a Research tab, the industry pass.**
Asked for by Pranav on the morning of the Vanguard call: the nuance of how conversational AI and
NLP are run in production, not definitions. Six research agents covered conversation design and
intent and entity modelling, error analysis and the improvement loop, grounding per mechanic
(FAQ retrieval, account data, transactions, agent assist, the advice boundary, guardrails),
evaluation with telemetry and cost, classification and embeddings in production, and the ground
around it (voice, handoff, authentication, LLM orchestration, model risk, Vanguard's public AI
work). 54 topics with 238 sources, and 27 likely questions that link to the topics answering them.
Claims were not independently validated, at his request, and the agents flagged vendor-reported
numbers in place. Loop pages now take an optional `<module>.research.json`. No charter deviation.

**2026-10-03 — Vanguard as one learning path, judged; the call moves to Wed 7 Oct, 3 PM.**
Asked for by Pranav: compress the Vanguard page into a way to learn, with multiple choice and
open questions that show how much he knows. Prep (72 questions), Research (61 topics) and the
sessions' material became one Learn tab: 9 modules, 71 topics, 201 multiple-choice questions.
Each topic is learned, checked (five options, I don't know, a guess flag), explained aloud against
a model answer and self-rated, then said; each gets Know, Partly or Not yet, and a map of squares
shows where he stands. 'Test me' runs the weakest questions first. Old Prep links from the
tracker land on the topic that absorbed them. Overview gains a One page view of fifteen points,
from his banking copilot handbook. His alfred_ agent read the alfred_ code: there is no trained classifier or NER.
His story and work answers now describe what is live and what he built (the first pass
and its guards, entity resolution in chat, the confirm flow and code floors, the grounding guards,
the failure scanner); the code-level detail sits in a private, gitignored module with its own
quiz. `vanguard.py` went from 1,270 lines to 273. The interview moved to Wednesday 7 October,
3 PM. No charter deviation.

**2026-10-03 — Learn tab: calmer layout and real navigation.**
Asked for by Pranav: the switch between Learn, Check, Explain and Say was hard to reach, and the
coloured stripes beside each module were unwanted. The list still opens in place, without module
colours; topics are set apart by a hairline, the level square beside the title and their place in
the module, and the open topic sits on a tint. Its step bar stays pinned under the top bar with
previous and next topic. Left and Right move between steps, J and K between topics; Check moves on
after its last question, and after Say, Next opens the next topic. Opening a topic or changing step
jumps to its top, and the tab reopens on the last topic and step. No charter deviation.

**2026-10-03 — Baseline: check yourself on every topic.**
Asked for by Pranav. All 268 topics in fifteen fields now end with two or three multiple-choice
questions (730 in all, `baseline/quiz/<field>.js`), five options each with I don't know and a guess
flag, one question per topic on its catch. A topic gets Know, Partly or Not yet, shown in the rail;
a field's About page says where you stand and runs a test of fifteen, weakest first. Answers stay in
the browser. Written in parallel by five writers and checked by `baseline/quiz/check.js`. No charter
deviation.

**2026-10-03 — Commure as a learning path; Coframe round 2 moves to Friday 9 October.**
The Commure page now has the Learn tab Vanguard uses, in place of Prep and Sessions: seven modules
(Monday's screen first, then the call path, the conversation loop, the backend, Python async, his
voice agent and the design), 35 topics, 91 multiple-choice questions. Old Prep links land on the
topic that absorbed them. Learn topics can now carry code files, shown folded under Learn. Coframe
round 2 is now Friday 9 October, one hour with Pavlo: coding, system design, Python and TypeScript.
No charter deviation.

**2026-10-03 — Coframe round 2 as a learning path, with live builds in Python and TypeScript.**
For Friday's hour with Pavlo. Four research passes (Coframe and its take-homes, Python and
TypeScript at senior depth, agent-platform design and how AI-allowed rounds are judged) became a
Learn tab of eleven modules: the round, Coframe as an engineer sees it, his work through the
platform lens, Python, TypeScript, async in both, two modules of live builds (a just-in-time UI
under a 4-second budget, a durable step runner, a rate-limited fan-out, an SSE parser, a bandit
assignment service, a reconciling two-way sync, a sandboxed runner, a trace summariser), agent
platform design, Coframe-shaped design, and his story. 75 topics, 205 multiple-choice questions,
63 code files in `interviews/coframe_builds/`, every test passing. The Overview has a One page view
and a new way to show up for a technical round; round 1 stays on the Rounds tab. No charter deviation.

**2026-10-03 — System design guide: everything open, and each design's HLD built in stages.**
Asked for by Pranav: a step took three or four clicks to read. Boards now open whole, with the
fold as an option, and How to get there and What to say are shown by default. Each of the eight
designs' high-level diagrams opens on its first stage and builds in four (Build it in order, Next
stage, Show all): the boxes a stage adds are marked, later ones wait in place, and a line says why
they come next. Deep-dive and pattern diagrams per design are the next pass. No charter deviation.

**2026-10-03 — Resources cut to two articles and two videos per sub-pointer.**
Asked for by Pranav: pages were buried in article links, with almost no videos. Every tracker step
in weeks 1 to 5 and the live wildcard sessions, every Learn topic on the Vanguard, Commure and
Coframe pages, and every Baseline topic now has one curated list (594 in all): at most two outside
articles and two YouTube videos, split Required and Optional, with his own references kept beyond
the cap (AI Engineering from Scratch lessons, his books, Alaap, tutorials and roadmaps, links on this
site). 818 articles kept from about 1,400; 400 distinct conceptual videos added, each checked on
YouTube for title, channel and length (`tools/yt.py`), and drawn as thumbnail cards by one shared
renderer (`site/res.js`). 264 sub-pointers have no video yet: the search budget ran out partway,
so a top-up pass can fill them. Parked loops (ZenML, Oxus) were left as they were. No charter deviation.

**2026-10-03: System design guide, a sketch on every deep dive and the key patterns.**
Every deep dive on the eight worked designs (33) now draws its picked solution, with the spot
where the problem happens marked in a warning colour with a cross, a caption, and one sentence
on what breaks there without the pick. Races, crashes between steps, retries and expiries are
drawn as sequence diagrams (a new renderer: actors across, time down, Step through one step at
a time); the rest as boxes. Each design's Patterns used shows the three most central patterns as
sketches in its own components (24), chosen so no pattern repeats a dive's picture; the other
cards stay text. Sketches scroll sideways on a phone rather than shrink. Asked for after the
staged HLD pass; scoped by him to all dives and the top three patterns. No charter deviation.

**2026-10-03: Video top-up, 264 sub-pointers without a video down to 44.**
392 videos added across the tracker, the three loop pages and Baseline, found through YouTube's own
results page (`python tools/yt.py --search`), so no web-search budget is spent. Each was checked
for title, channel and length, and any with fewer than 1,000 views was dropped (28 picks), except
the Coframe founder's AGI House talk and Rasa's own talk. The 44 left empty are steps with no
concept to teach (rehearse, pitch your own system, a personal story) or niche topics where only
weak videos exist; an empty slot beats a weak video. No charter deviation.

**2026-10-03: Every "What you would say" in weeks 1 to 5 is shaped to skim; the hundred-million answer rewritten.**
He found the model answers were 10 to 20 line paragraphs with nothing bold and no clear start or
end. All 61 are now an opening line in bold, three to six beats each with a bold head, and one
closing line (`ans: {lead, pts, close}`), same facts and shorter sentences. Week 1 session A step
4 (the hundred-million answer, no product names) was rewritten by hand: a new "How to think it
through" block (`think`: the questions to ask yourself, in order) and an answer that walks the
scale from a hundred a day to a hundred million (about 1,200 a second), naming what changes at
each step: a queue off the request path, a bounded queue and backpressure, partitioning on a skewed
key, idempotent retries and dead letters, admission per caller, sizing from the tail. The rehearsal
step after it got the matching short version. Four factual slips found on the way were corrected
(the base-rate ratio is about a thousand, adult male F0 is about 85 to 180 Hz, a retry's dedup key
is the scenario id alone, the latency ladder steps are one to three orders of magnitude). No
charter deviation.

**2026-10-03: Week 1, logarithms step 4 (why minimise negative log-likelihood) rebuilt to teach.**
He could not answer the step from what it gave him: the resources covered likelihood in general,
the figure was the log-sum one, and the step jumped from log rules to likelihood with no bridge.
It now says what the question is (two rewrites that keep the same best parameter), shows the
mathematics as equations (a new `eq` field drawn in a math face: the likelihood as a product,
arg max, log is increasing so the arg max is unchanged, product to sum, the minus sign to a loss,
seven heads in ten worked to p = 0.7, underflow in numbers), adds a think-it-through list and a
new figure (`nll`: the likelihood's peak and the negative log-likelihood's valley at the same
p = 0.7), and points to sources on exactly this: IntuitiveML's three-minute video, Dive into Deep
Learning 22.7.2, StatQuest's binomial walk-through. `figures/stamp.py` now also stamps
`data/reading.js` and `baseline/res/`, so new resources show without a hard refresh. No charter
deviation.

**2026-10-03: Weeks 2 to 5, every maths step rebuilt to teach, like week 1's negative log-likelihood step.**
26 steps: the four mathematics sessions (derivatives, vectors and matrices, gradients and descent,
probability) and the three that are mathematics underneath (sampling and Nyquist, attention's
square-root scaling, the source-filter model). Each lead now says what the question asks and the one
idea that unlocks it; the mathematics is written as equations (198 lines, each with a plain line under
it and a worked example in numbers); each step has a think-it-through list and a new check question on
the unlocking idea; resources were replaced wherever they covered the topic but not the question (the
whole-book PDFs are gone; d2l.ai sections, 3Blue1Brown, StatQuest, Khan Academy, Better Explained and
others in their place, every link fetched and every video checked). Eight new figures where none showed
the idea: a square growing by dx, a grid under a matrix, transposed shapes, backprop with the step's
numbers, a die's shrunk sample space, a tone read at the wrong rate, spectra before and after
resampling, one envelope sampled at 90 and 250 Hz. Model answers were corrected where they missed the
unlocking idea. No charter deviation.

**2026-10-03: Multiple choice written as maths; the last two figures drawn.**
He found the multiple-choice and check questions about equations were worded in English in the question,
the options and the answers. 346 strings across the week MCQ banks, the tracker's step checks and session
quizzes, the Baseline quizzes and the three interview Learn paths now use notation (log₂ 32 = ?, σ′(x) =
σ(x)(1 − σ(x)), (AB)ᵀ = BᵀAᵀ, θ ← θ − η∇L, √dₖ, P(A | B)), plain Unicode so every page draws it as is;
option order and answers unchanged, prose kept where it is an idea and not a formula. Two figures drawn for
the steps that had none: choosing a derivative rule by the expression's shape (w2b step 2) and the voice
measurements placed on the source or filter side (w5c step 2). No charter deviation.

**2026-10-03: Streams, a view of everything being learned (tracker, #/streams).**
He asked what all the streams are and whether a map of them should change the approach. Answer, as a
page: one trunk (Foundations: mathematics, DSA, how computers and networks work), three rivers (Systems;
ML, by mechanism; AI engineering), a bridge (inference engineering), his edge (audio and voice) and two
far rivers (space, defence and hardware; graphics, games and XR). Each shows how deep he is (sessions
closed out of those feeding it, Baseline answers for its fields), what feeds it now (sessions, interview
pages, guide, Baseline) and a backlog of whole courses for later, seeded with verified links. Any
resource card in a step now has For later, which parks a course in a stream's backlog (the step's own by
default) so a detour never takes over a session. The far rivers carry a research week's questions
before any study time. A view only, his pick: the milestone plan is unchanged. No charter deviation.

**2026-10-03: Week 2 back in sequence; every session tagged with what it teaches.**
The maths pass had turned week 2's chain-rule step into backprop through a network, with partial
derivatives and the 3Blue1Brown backpropagation video, a week before partial derivatives are taught
(week 4, Gradients and descent, which already carries backprop by hand and that video). The step is
one variable again: composition, dy/dx = dy/du · du/dx, (3x + 1)² worked and checked by expanding,
σ(2x) using the step before, a longer chain, and a pointer forward to week 4. The sigmoid step lost its
one partial-derivative line. Sessions now show a tag for what they teach (Maths, Systems, ML, Audio,
Interview) in the rail, the week list and the session header, since the track names a slot in the plan
(Requeue, Alaap), not the subject: Overfitting reads ML. No charter deviation.

**2026-10-04: Weeks 3 to 5 in sequence; Vanguard's path rebuilt for the three days before the call.**
Weeks 3 to 5 were audited the way week 2 was fixed: 18 places where a step leaned on something not yet
taught. Week 4's backprop watch now comes after partial derivatives and gradient descent (its resources and
questions re-keyed); attention's square-root scaling gets a primer on E[ ] and variance; the null space,
covariance and determinant left week 3's eigenvector step; spectrum, FFT and decibels are explained before
the resampling and source-filter steps use them; replication gets its one-line leader and follower primer.
Vanguard: modules now run foundations first (the map, classification and embeddings, LLMs, then intents
and dialogue, design, grounding, error analysis, evals) with a day tag each (Sunday to Tuesday, your story on
Wednesday morning); every non-story topic's answer is shaped to skim; resources were re-aimed at each
topic's question with 22 more videos; one-line primers replace forward leans. Six tested Python builds
(`interviews/vanguard_builds/`: an intent classifier with out-of-scope thresholds, entity extraction and
resolution, a transfer dialogue with confirm and repair, a grounded FAQ with citations and refusal, a hybrid
router with a code guard, an eval harness with a regression gate) sit inside the topics they teach. A new
system design module draws on the guide, which gains three compact designs: a grounded FAQ assistant, a
contact-centre voice line with handoff, and the conversation analytics and improvement loop. It also links
his week 2 and 3 design sessions. No charter deviation.

**2026-10-04: Vanguard's system design topics show the designs themselves; the flowchart topic removed.**
The design topics were text that pointed to the guide. Each now opens the design inside the topic: the guide
in a new embed mode (`?embed=<design>`: no top bar, footer or design list; the design's own step tabs kept),
so requirements, the high-level design built in stages, the deep dives with their sketches and the patterns
used are all on the Vanguard page, from one home in the guide. The frame takes the height the guide posts and
the page jumps to it on a step change. The topic linking the week 3 walkthrough-to-flowchart session was
removed: it is audit automation and has nothing to do with this call (it had been added because he mentioned
the week 3 design without checking what it was). No charter deviation.

**2026-10-04: Vanguard: resources on exactly what each topic asks, a voice AI module, harness engineering, long watches; every loop page's Learn tab in Accelerate's two-pane layout.**
He found the resources thin and off-target (one general video where the topic asked something specific). For
this path only the cap is three videos and three articles per topic: every topic was re-sourced against its own
questions (Dialogflow CX, Azure CLU, Rasa CALM and Amazon Lex docs on the exact concept, conference talks,
Hamel Husain on error analysis and evals), 235 videos and 198 articles in all. New: Voice AI, end to end (Day 2,
8 topics: the cascade, streaming against batch speech to text, turn detection and barge-in, speech to speech
models behind an orchestrator, WebSocket and WebRTC streaming and the stateful worker per call, the latency
budget and co-location, scaling voice workers, cost per call minute); three harness engineering topics in
evals, built on the Learn Harness Engineering course (also added to the AI engineering stream's backlog); and
Long watches, fifteen 20 to 85 minute talks found by a deep crawl. The Learn tab on every loop page now reads
like an Accelerate session: a table of topics (level, check, explain, rated) and a two-pane drawer, the
material left and your work right, what to say shut until tried; design topics take the full width. No
charter deviation.

**2026-10-04: Loop pages: the work pane stays with you, and Check yourself is a pop-up.**
In an open topic the right pane (Check yourself, Explain it, What you would say) is pinned under the bar
while the material scrolls, as on Accelerate. Check yourself opens the topic's questions one at a time in the
pop-up the tests use (Judge first's way), and the pane shows how many are answered and the level after.
No charter deviation.

**2026-10-04: AI Engineering from Scratch, served locally; ten of its NLP lessons in the Vanguard path.**
Every lesson on the course's site failed on his network: the site loads lessons from raw.githubusercontent.com,
whose connections are cut here (the TLS handshake breaks, over IPv4 and IPv6), while github.com works. The
course is cloned to E:\ai-engineering-from-scratch and study.cmd now also pulls it and serves it on port 8010
(the site reads lessons from the clone when served locally). site/nav.js, loaded by every page, opens course
lesson links on the local copy when it is running and on the website otherwise. Ten phase 5 lessons sit as
Required items in the Vanguard topics they serve (text classification, NER, entity linking, embedding models,
chatbots from rules to agents, dialogue state tracking, structured outputs, retrieval, NLI, LLM evaluation);
the phase as a whole is in the AI engineering backlog for after the call. No charter deviation.

**2026-10-05: Seven explainer videos, played in the steps and topics they teach.**
His picks, made in E:/explainer-videos (Remotion, captions burned in; narration once an ElevenLabs key is
added): the voice agent cascade, WebSockets and stateful voice workers, the hybrid NLU router, a transfer
dialogue with confirm and repair, the assistant improvement loop (Vanguard), backprop on week 4's tiny chain
and why minimise negative log-likelihood (week 1). Each is about two and a half minutes, built from the page it
sits on. The MP4s live in a gitignored media/videos (local only, nothing published); the shared resource
renderer gained a `clip` kind that plays a video in place, placed first in the topic or step. No charter
deviation.

**2026-10-05: The five Vanguard explainers narrated.** Voiced with ElevenLabs' built-in George voice (the free
plan cannot use library voices through the API, and its monthly allowance covers about five of the seven), so
captions now follow the voice word for word. Backprop and negative log-likelihood stay captions-only until the
next allowance or an upgrade. No charter deviation.

**2026-10-05: Each loop module shows its explainer videos up front.** Under a module's heading, the videos its
topics carry play in a row, each linking to the topic that teaches it (Vanguard: voice, NLU, design, errors,
system design). No charter deviation.

**2026-10-05: Videos can be skipped and sped up.** Skipping never worked because Python's http.server sends whole
files and browsers cannot seek in a video served that way; tools/serve.py adds byte ranges and study.cmd now runs
it. Every explainer video has speed buttons (1× to 2×), Open in a new tab, Copy file path (for Explorer or VLC; a
page cannot open Explorer itself), and hotkeys on the video last used: Space or K, Left and Right 5 s, J and L 10 s,
Shift+> and Shift+< speed, 0 to 9 jump, F full screen, M mute. No charter deviation.

**2026-10-05: Commure's Prep tab is back, with why leave, why voice AI and a screen question bank.** The intro (his
words), why Commure, his voice work, logistics and the questions to ask were in the module but hidden when the page
became a Learn path. The Prep tab shows them again, with two new answers: why leave alfred_ (paragraphs 1, 2 and 4 his
words, as for Mphasis and Coframe; paragraph 3 names voice agents in healthcare) and why voice AI; and a bank of the
eleven questions a recruiter screen asks, each pointing to its script. No charter deviation.

**2026-10-05: Commure uses his base intro.** The intro was the career-history version; his base intro (INTRO.md:
who he is now, the systems around the agent, then WheelPrice and UIC, then demo to reliable) replaces it on the Prep
and Learn tabs, word for word, with only the last sentence pointed at voice and patients' calls. His short- and
long-term goals, his closing and his own questions (process and timeline, how the team has changed, the first 90
days) are added from the same file. No charter deviation.

**2026-10-05: Vanguard explainers rebuilt on a new video engine, plus two new ones.** He found the first batch read
like slides (four boxes in a line, narration reading labels). The engine in E:/explainer-videos now lays graphs out
automatically (ELK, groups as columns), builds them on spoken words with camera moves and failures, and adds sequence,
chart and equation scenes, a local Kokoro voice and a lint plus stills check before rendering; each video has its
own palette. All five Vanguard videos were remade, and two were added: the transformer in one block (LLMs module)
and intents, entities, slots and dialogue state (Intents module). The player gained Show in Explorer (through
tools/serve.py), hotkeys that reach the video on screen, and dark-safe cards. No charter deviation.

**2026-10-06: Backend explainers, linked in the Systems sessions.** Five videos made from the alfred_ code, concept first with the codebase as the case: Deno edge functions (w4a step 1), long-running workers (w4a step 2), Postgres as the queue and scheduler (w1a step 2, w2a step 1), realtime change streams (w5a step 1) and shipping safely (w4a step 0). They play locally from media/videos; the public site leaves clips out, since the files are not published. The Alfred page gained a Backend engineering section, and its handbook folder is now rebuilt by every build. No charter deviation: they feed existing Systems steps.

**2026-10-06: The guide's voice design becomes a voice AI agent platform.** The `voice-agent` design ("Voice agent for patient calls", built for Commure, now parked) is rewritten as a multi-tenant platform like Vapi or Retell, keeping its id so old links still land: requirements and sizing (10K concurrent calls, about 1,000 model calls a second), an HLD in four stages, eight deep dives (the 800ms budget, placing calls on a pool of workers, per-call key leases and why one resident worker breaks bring-your-own keys, the code-owned turn loop, barge-in and truncation, tool calls, provider failover, evals, cost per minute), niche follow-ups, and pattern cards with diagrams. MockFlow-AI is named as the small version at each step. Facts from LiveKit, Pipecat, Vapi and Retell docs, each opened. Linked from the Projects MockFlow tab, four Vanguard voice topics, the alfred_ voice topic, and Systems steps w4a:2 and w4a:4. Why: one rich design at the scale of a real product, against which his own projects read as the small case. No charter deviation.

**2026-10-06: Three new video styles, a NotebookLM explainer, and later reading parked.** From a review of his bookmarks (Flow Research's curriculum, a thread of Remotion video styles, articles on RL from scratch, GPU maths and inference scaling). The video engine gained three scene types: whiteboard (line art that draws itself on the spoken word), isometric (a pipeline as blocks rising in order) and kinetic type (only the question a video opens on or hands back, never the answer a step wants tried first). The /make-video skill now asks for an Avoid line and a measurable Done line before each video and the evidence at delivery. The proof is a five-minute walk through the guide's NotebookLM design in its six steps, every fact taken from that design; it plays on the design's page (a local-only clip card, the guide's new `video` field) and on week 3's sizing step. The GPU article, the memory guide and Pope et al. are parked under Inference engineering in Streams, and the RL path under ML, each link opened first. Offered and not picked: Flow's per-session evidence contract and a weekly re-plan agent. No charter deviation: the video serves Milestone 1's systems track, and the reading is parked without sessions.

**2026-10-07: Coframe round 2, last pass before Friday.** An audit found the page ready: 47 build files and their tests pass in Python 3.12 and Node 22, and every module carries questions, an open question per topic and resources. Two additions: a Spot the bug module (fifteen short AI-written snippets in Python and TypeScript, each with one real bug: closures, a blocked event loop, gather and Promise.race leaving work running, casts instead of validation, check-then-act races, retries without idempotency keys, per-process string hashing in bucketing, SSE framing, injection on a tool path), and a fix in the loop template so a question that opens with code shows it as a code block (14 Coframe questions had their code collapsed onto one line). A blank bench repo for the live build was set up outside this repo. Vanguard will not happen; its page stays as system design practice. No charter deviation.

**2026-10-07: Spot the bug and the live builds open on the work, not the answer.** He found the new module gave its bugs away in its bullet points with no code to read, and the builds the same: the plan and solution sat above the task. Now a spot topic shows its three snippets as code, each with a box for his read and a Show the bug button that reveals the bug and the fix (saved per device); the bullets are gone and the briefs no longer hint. A build topic opens on the task as it would be handed over (what you are given, what done means, where to build it), a 50-minute timer and a box for the plan; the brief, notes, figures and solution code stay behind "I've built it, or tried for 45 minutes". The loop template carries both as `spot` and `task` fields, so any loop page can use them. No charter deviation.

**2026-10-07: Coframe gets a Live build tab: three repos to work in with Pavlo played in chat.** From the invite (a 30 to 40 minute exercise, Python and TypeScript scripts, his own AI tools) and Pavlo's public agent-engineer take-home. Three repos outside this one, each committed as handed over, with a short vague README, working but naive code and a harness that shows what is wrong: a storefront where the page must fit the visitor inside 5 seconds behind a flaky layout service (TypeScript), agent jobs on several workers that go missing and double-comment under deploys (Python), and a variant experiment whose edge assignment flips returning visitors and whose hourly job double counts on rerun (TypeScript and Python). He builds in a separate Claude Code session and asks Pavlo here ("start mock: <name>"); Pavlo's answer sheets live in gitignored private/, never in the repos. The two Live builds modules in Learn became one Warm-up drills module (topic ids kept, so progress stays). No charter deviation.

**2026-10-07: Coframe Overview ends with Watch before Friday.** Seventeen system design videos found with tools/yt.py, aimed at the posting rather than weeks 1 to 3: durable execution (Temporal, Inngest), isolated execution (Firecracker, an online judge), rate limiting, exactly-once counting, sagas, API design, deployment, CDN, tracing, experimentation. Three are Required for a one-hour sitting; caching and failure wait for weeks 4 and 5. A loop module's `WATCH` draws the section with the shared resource cards. No charter deviation.

**2026-10-08: Coframe Overview gets a public timeline.** A search of the blog, press, podcasts, GitHub, the job board and LinkedIn, every source opened: a dated timeline from the GitHub org (May 2023) through Coffee, the OpenAI UI-code model and BrandBench, the $9.3M seed, the April 2026 engineering hiring push, Pavlo's take-homes, the browser and agent forks of August and September, and the 7 October posts (the Haystacks acquisition, predicting experiment winners); how the product fits together; the team in public, professional facts only; ten questions for Pavlo tied to findings; and what could not be verified (blog dates, conflicting revenue figures, the delivery script). It sits above Watch before Friday. A loop module's `TIMELINE` draws it. No charter deviation.

**2026-10-08: Coframe watch list ranked for the agent platform role.** A second search aimed at the posting's agent infrastructure lines rather than general system design: ten ranked talks on background coding agents in sandboxes (Ramp on Modal), durable agent runs (Temporal, Inngest), remote browser agents (Browserbase), sandboxes at scale (Modal), evals (Hamel Husain), agent observability (Datadog), a coding agent's harness (Claude Code), operating agents at scale (Databricks) and workflows against events (Temporal). The top four, about an hour, are Required. The earlier seventeen stay below as System design refreshers, all optional. `WATCH` may now be a list of sections. No charter deviation.

**2026-10-08: Coframe Learn gets Where agent code runs, and language intros.** His remaining gap after the system design weeks: the step from alfred_'s edge-function agent to an agent platform. A new module before Python, four topics anchored on alfred_'s own numbers (the 150 s idle and 400 s wall clock, the SKIP LOCKED claim, the 30 s lease heartbeat, the duplicate reply): edge functions against workers, containers, microVMs and sandboxes; claiming a job against durable execution (Temporal, Inngest); delivery guarantees, idempotency, fencing, backpressure and partial failure; deploying long-running agents and an honest Kubernetes answer. Each has three checks, an open question, what to say and two videos. The Python and TypeScript modules open with two intro videos each (about 20 minutes), the TypeScript pair including one written for Python programmers. No charter deviation.

**2026-10-08: Browser agents enriched; system design refreshers put in order.** Where agent code runs gains two topics: how a browser agent sees and acts (network, DOM, accessibility tree, pixels, the page's JavaScript and CDP; perceiving by tree and screenshot, acting by reference or coordinates, waiting on conditions, hydration, cached actions as in Stagehand) and running browsers as a fleet (sessions as the unit, pools, build or buy with Browserbase, Kernel and neko, failure that compounds over steps, traces, credentials and injection). The seventeen refreshers on Overview now run in a watching order (vocabulary, contracts and safe retries, multi-step and durable work, two full designs, tracing and isolation, delivery and deployment), each as a row with a paragraph on how it ties to Coframe and the role (`layout: "rows"` on a watch section). No charter deviation.

**2026-10-09: Each live build becomes a guided exercise.** He opened the storefront repo and was blank: no frontend background and months away from reading files by hand. Every Live build card now opens into eight folded phases: learn the domain first (a teach-first block and two or three videos with minutes), a systematic way to look around any repo plus a mapping prompt, questions to answer from the code, questions to ask Pavlo, decisions to discover (options first, the strong choice and why shut until he picks), copy-ready Claude Code prompts for planning, test-first, small steps, diff review and the scoreboard, what to verify, and the follow-ups to prepare. Pavlo's answers stay only in the private sheet. A LIVE entry's `guide` carries the phases. No charter deviation.

**2026-10-09 — Coframe: what the take-homes test, and the way through each live build.**
Pavlo (GitHub 1um) wrote every commit of Coframe's agent-engineer and FDE take-homes, so Friday's exercise
is most likely a cut-down agent-engineer task (a Next.js storefront tailored per visitor in under five
seconds). No public forks or solutions exist. The Live build tab now opens with a card per take-home
(agent engineer, FDE, applied science, Pavlo's messy A/B dataset): what it is, what they are testing,
the roadmap in five or six steps, traps and likely follow-ups. Each of the three practice builds gained
the same "what they are testing" and "the roadmap" above its guide. No charter deviation.

**2026-10-09 — Coframe Live build: two panes, the agent driven in order, follow-ups answered.**
The tab was one long page with no clear breaks. It is now two lists, Coframe's take-homes and the
practice builds, one row each, opening in place one at a time like the Learn tab. The material is on the
left: the brief, what they test, the roadmap, traps and the phases. The sticky right pane holds "Driving
your agent, in order": six steps per build, each with what to type, what it asks for, and the terms that
carry it (latency budget, hard timeout, schema-validated output, lease and heartbeat, idempotency key,
deterministic bucketing, Thompson sampling). Below that is each likely follow-up with its answer, shut
until tried. The "no public solutions" list is now a line in the brief. No charter deviation.

**2026-10-09 — Coframe round 2 recorded, with gaps and drills.**
Pavlo's technical round was an async job-graph library in Python (code in `E:\test`, outside the repo).
The Rounds tab now records it: the process as he described it, what went well, the gaps (expanding scope,
not owning the generated code, guessing instead of printing, the concurrency limit, a long background
answer, a head count that differs from round 1), each of his eight questions with what you said, the
better answer and the lines of code he probed, and six asyncio drills with answers shut until tried.
The Rounds renderer gained round-level `well`, `gaps` and `drills` and per-question `code`. Short quotes
only; the full transcript is not kept in the repo. No charter deviation.

**2026-10-18 — Week 3: a cheat sheet and key terms per step, key terms per session, and a quick panel.**
Every step in week 3 (Storage, Matrices, Nyquist and the folded flowchart design) now opens on a cheat
sheet, the lines that prove you know the step if they make sense read cold, and a key-terms table
(term, a way to remember it, the definition), in the style of AI Engineering from Scratch. The session
page shows all its steps' terms in one table above the steps, grouped by step, and on wide screens a
sticky panel on the right lists each step with its done mark and the heads of its points; a click
opens that step or jumps to that point. Content lives in `data/sheets.js`, keyed like progress.
This is the structure for every week from here. No charter deviation.

**2026-10-18 — Weeks 1, 2 and 4 get the same cheat sheets and key terms.**
Every step of weeks 1, 2 and 4, folded design sessions included (68 steps across weeks 1 to 4 in all),
now has a cheat sheet and key terms in `data/sheets.js`, written in parallel from each step's own
content against week 3 as the reference, then checked: every key matches a real step, no em dashes,
and the backpropagation numbers recomputed. A session's key-terms table now also takes study items
when a session has them. No charter deviation.

**2026-10-18 — Week 5 gets cheat sheets and key terms.**
Caching, Probability and the source-filter model: every step has its cheat sheet and key terms, written
in parallel against week 3 and checked (keys match the steps, figures recomputed, no em dashes).
Milestone 1 is now complete: 80 steps across weeks 1 to 5. No charter deviation.

**2026-10-18 — Cheat sheet and key terms moved to the end of a step, without the card.**
Pranav called the first version AI slop: a tinted, rounded card with a coloured left rule inside the
drawer (a box in a box), an italic column, accent-coloured toggles and a filler note. The cheat sheet
and key terms now come last in an open step, under a hairline, with the tracker's own section labels
(`.sxl`) and table style (`table.t`); the session's key terms sit after its step table, folded under a
plain muted label. No charter deviation.

**2026-10-18 — A build check for the slop patterns.**
`tools/design_lint.py` runs first in `tools/rebuild.py` and in the Pages workflow. It fails when new CSS
adds a tinted card with a coloured rule, italic text or a font size off the six tokens, and names the
class to reuse. The 43 existing rules that break these are grandfathered. Proved red on commit 7e02040,
today's cheat-sheet card. No charter deviation.

**2026-10-19 — Mercor, Applied AI (Enterprise): the loop page and three caching sessions.**
Round 2 is a 30-minute conversational screen on caching with Sophie Guo, Friday 23 October, 6 PM
Eastern, no tools. New `interviews/mercor.py` (Overview, Prep, Sessions, Rounds, Mocks), a `LOOPS`
entry, and wildcard sessions wc32 (the cache code review out loud, the format three candidates
report), wc33 (stale data, stampedes, many processes, failure) and wc34 (LLM caches, and alfred_'s
real caches read from the code). Week 5's Caching session is linked from the page as the base, not
copied. Every new step has its cheat sheet and key terms; loop pages now show a step's sheet at its end
(read from `data/sheets.js` by `build.py`), and the loop template reads the shaped {lead, pts, close}
answer. Round 1 (Neel Taneja) is recorded as an outline. No charter deviation: wildcard work.

**2026-10-19 — The tracker no longer hangs on page loads; one server instead of two.**
Every page took a second or two to become usable. Cause: the study server listened on 127.0.0.1
only, browsers try ::1 first for "localhost", and each new connection waited about 300 ms for that to
fail (measured: 264 to 308 ms over localhost against 2 ms over 127.0.0.1; DOMContentLoaded 2.0 s on
the home page). `tools/serve.py` now listens on both loopbacks: requests take 4 to 5 ms and a cold home
load 0.7 s. It also serves the local AI Engineering from Scratch clone under `/course/` and pulls it
once at start, so `study.cmd` starts one server, not a course server and an update window as well.
No charter deviation.

**2026-10-19 — Cheat sheets and key terms drawn as a reference sheet.**
Pranav found the bulleted list and three-column table plain. Same content, no clicks: one shared
renderer (`site/sheet.js`, `site/sheet.css`) for the tracker and the loop pages. The cheat sheet is a
grid with each line's head (before its first colon) in a left column and the point on the right; the
key terms are a two-column list, term and hook on one line, definition beneath. No charter deviation.

**2026-10-19 — Drawn cheat sheets (Storage first) and key terms as notes.**
Pranav: the sheet still read as text written down. A step's cheat sheet can now be drawn from typed
blocks in `data/sheets.js` (`vis`): a rule in large type, a flow as a stepper, a ladder of values, the
arithmetic as aligned equations, a side-by-side comparison, a fits/breaks split, code with numbered
pins, and timeline lanes; `site/sheet.js` draws them on the tracker and the loop pages. Week 3's
Storage session (w3a) is drawn by hand as the reference; other steps keep their lines until drawn.
Key terms are small notes: the term as a tag, its hook, then the definition. No charter deviation.

**2026-10-19 — Mercor sessions drawn; notes in each page's own colours.**
The key-term notes mixed a fixed yellow into the page, which went olive on the dark loop pages; they now
tint from the page's accent in both themes. All nine Mercor steps (wc32 to wc34) are drawn: the
snippet with each problem pinned to its line, the two-request race and the stale write as timelines,
the fixes as a tick-and-cross comparison, the burst and the 20x load as arithmetic, the LLM cache key
taken apart, and alfred_'s caches as a what/risk/fix grid. New block: `parts` (a key's anatomy).
No charter deviation.

**2026-10-19 — Every milestone 1 cheat sheet drawn.**
All 89 steps of weeks 1 to 5 and the Mercor sessions now carry `vis` blocks: each step's idea in the
form it has (a stepper for a sequence, a ladder for numbers on a scale, worked arithmetic, a tick-and-cross
comparison, fits-against-breaks, pinned code, timelines, a key's parts). Comparison rows read as positive
criteria so a tick always means good; a worked result that is approximate shows the approximate sign in
place of the equals sign. The session's step table keeps a fixed layout so it no longer runs under the
right-hand panel. No charter deviation.

**2026-10-20 — Sources for NotebookLM on every session.**
Each session in the tracker and on the loop pages ends with a folded block listing every outside link
it names (steps, study items, data/reading.js), one per page with anchors dropped, and a button that
copies them all to paste into NotebookLM's Website source. Books are listed beneath as text; the
tracker also gathers the session's Ask NotebookLM questions there. No charter deviation.

**2026-10-20 — NotebookLM sources as one button in the session header.**
He could not find the folded block at the bottom and did not need the links shown. Now one button at
the top of each session, tracker and loop pages ('Copy N links for NotebookLM'), copies them all;
the block is gone. The one Ask NotebookLM question stays in its step. No charter deviation.

**2026-10-20 — NotebookLM button gathers the whole subject, not one session.**
The caching session copied 8 links because it only read its own steps. `site/nlm.js` now adds every
other session (plan or wildcard) that covers at least half of this session's system design
techniques, and every Baseline topic that points at one of them: caching goes to 16, all caching
(the Mercor caching sessions, Baseline's AWS and memcache reading). Matching by whole pattern pulled
in noise (a SOX PDF in caching), and so did matching any one shared technique (194 links for a design
session); the half-of-mine rule keeps each list on its subject. The Mercor sessions had no guide
references, so they now carry them in data/reading.js (cache-aside, invalidation, hot keys, locks,
degradation, timeouts, prompt and response caching), which also shows those guide links on the loop
page. Loop pages get the same list at build time via interviews/extract.js. No charter deviation.

**2026-10-21 — Mercor: two cache codebases to practise on.**
E:\mercor-cache-mock (its own git repo, standard-library Python): mock1_review, a thread-pool service whose
hand-rolled cache hides ten classic problems for the spoken review, and mock2_service, an asyncio quote
service with a two-tier cache (LRU with a byte budget, single-flight, lease, stale-while-revalidate,
early refresh, negative caching, versioned invalidation), a bounded refresher with per-key ordering, retries
with a breaker and idempotent orders. Why: at Commure he could not find where async code capped or ordered
work; this practises finding it. The interviewer guide and his map are local, in private/mercor-mock. The
Mercor page's Mocks tab points to them and gains a navigation drill. No charter deviation.

**2026-10-21 — Overjoy loop page; story answers in versions.**
interviews/overjoy.html for a 30-minute call with Jun Kwak, co-founder and CTO (Product Engineer, New York):
the call, the company (Oversee to Overjoy, the agents, the Pydantic case study), your intro and story, your
projects (V8, working memory, MockFlow, kept in gitignored private/loops/overjoy.js), and questions in three
tiers: clarifying while he talks, collaborating before the end, contributing at the end. New in the loop
template: a script can carry versions with a picker that remembers your pick, used for every non-technical
answer except the intro; and private project stories shown on Prep. Page only, no sessions (his call). No
charter deviation.

**2026-10-21 — Home Depot loop page.**
interviews/homedepot.html for a recruiter call with Kristen Bernal on Principal Data Scientist - CX
(Req189365, Atlanta, onsite): the posting from Workday (agentic self-service, evaluation, reliability,
technical leadership; 10 years minimum), Home Depot's customer AI (Magic Apron, conversational AI across
SMS, chat and phone, voice agents in test), your intro, why Home Depot, a prepared answer on level, why
leave and what next, each in versions to pick from; project stories (V8 for a recruiter, the eval bench in
your words) in gitignored private/loops/homedepot.js; questions in three tiers. Page only. No charter deviation.

**2026-10-21 — Mercor: a Coding tab; alfred_ caching mapped.**
A free-form Coding tab on interviews/mercor.html, for the coding half of Friday's screen: five parts in
order (Python and loops, threads, asyncio, failure and timing with a spoken review, four offline problems:
Two Sum, LRU Cache, Print in Order with a bounded blocking queue, longest substring without repeats).
Click-the-line questions (where it starts, where it waits, where the cap goes), predict-the-output, edit
exercises in page boxes, multiple choice with I don't know, timelines, three-level hints; everything typed
is kept in this browser (accelerate.coding.<loop>). Content in interviews/coding/<module>-*.js, injected
and stamped by interviews/build.py; every sample run on Python 3.12. Why: he could not find where to add a
cap and an order in async code at Commure. Also: what alfred_ caches, read from the backend code (prompt
cache by far the largest; small in-process TTL caches; two Postgres caches; no shared cache), as a
Caching group on the private ALFRED.html and a story on the Mercor Prep tab from gitignored
private/loops/mercor.js. Wildcard work for a live loop. No charter deviation.

**2026-10-21 — Mercor Coding tab: material first, then Practise.**
Each section now reads as revision first (the explanation, code with its line notes showing, timelines,
tables, FAQs) and then, under Practise, every question on it (click the line, predict, multiple choice,
edit). His ask: material to revise before the questions. No charter deviation.

**2026-10-21 — EcoGPT loop page.**
interviews/ecogpt.html for a first call with Ethan Leonard, founder and CEO of EcoGPT, on Founding Engineer
(Applied AI / AI Agents), referred by Azim Malik of Paraform; date to be booked. The company from its own
pages, the App Store, a review and the skeptical press (a consumer assistant on open models that funds tree
planting; user numbers self-reported and inconsistent; privacy and model questions), the posting, your
intro, why EcoGPT, an honest answer on open models and fine-tuning, why leave and what next in versions;
project stories (V8, working memory, MockFlow) in gitignored private/loops/ecogpt.js; questions in three
tiers. Page only. No charter deviation.

**2026-10-21 — Wildcard: one home per session, a rolling window.**
A loop's sessions now live only on its loop page; the tracker's Wildcard page and rail list loops (when,
note, sessions done) and link to each page, and #/w/<id> forwards to the loop page's session. Loops show
while their interview is ahead or at most 14 days behind, or undated; older ones (or archived: true) wait
behind Show older. Why: he did not want the same sessions in two places, and the wildcard keeps rolling
past milestone 1. The next milestone's shape is left for the week 5 review. No charter deviation.

**2026-10-21 — Mercor Coding tab cut to two hours.**
Parts 1 to 4 trimmed from about 3.5 hours to 2 (Python basics 15 minutes, threads 40, asyncio 40,
failure and review 25) by keeping one idea per question and the click-the-line asks; the four problems
are unchanged. Nothing deleted: the full versions are parked in interviews/coding/later/ (not loaded by the
page). Why: too much material for the time before Friday. No charter deviation.

**2026-10-21 — Amazon loop: wildcard weeks 6 and 7.**
The Amazon SDE loop (four rounds, offered 6, 9, 10 or 11 November) gets interviews/amazon.html, which is the
wildcard's weeks 6 and 7: a day-by-day Plan from 22 October (two to three hours a day, four or more from
1 November, Amazon only), the Daily two (30 problems as Amazon scenarios, topic and LeetCode number hidden until
solved, clarifying questions, three hints, a dry run, the follow-up ladder; every solution tested against a brute
force), an LLD kit (the round itself and six designs with runnable Python and extension exercises), Leadership
(the sixteen principles, a story matrix and a story-per-round plan; candidate stories in gitignored
private/loops/amazon.js, captured in his words in chat, never written for him), Prep (intro, why Amazon in
versions, the AI-tools answer, last year), and a printable Loop day card. The tracker's home leads with the plan
until the loop. CODING.html gains concurrency and object-oriented design (tested, with behaviour checks), and a
local-only link to the design drills. Weeks 4 and 5 stay as they are; their mathematics sessions (w4b, w5b) are
scheduled on weekends. Also: the Overjoy call is Thursday 22 October, not Wednesday (fixed). Why: the loop he has
worked toward for more than a year; last September Amazon displaced the plan entirely, and this keeps the plan
alive beside it. Charter: the wildcard working as designed (interview work sprints, the weeks wait); no deviation.

**2026-10-21 — Amazon page: navigation, the workbench, Loop day, diagrams, videos; Algorithms on the coding page.**
His verdict on the first version: navigation that loses him, a Daily two and Loop day that looked bad, LLD
without diagrams or videos, and no one place to skim algorithm code. Now: the day's checklist rides on every
Amazon tab (a rail above the outline, or a sticky bar; his switch, to test both), the Plan tab is a three-week
calendar with a dot per item plus one day's list, every tab reopens where he left it (place and scroll), and
the arrow keys step through parts and problems. The Daily two is a workbench (the problem left, timer and editor
right and sticky, day dots and the two problems as switches; the solution, dry run, follow-ups and a walkthrough
video after he solves). Loop day fits one screen: the 60-minute bar, four round columns with their opening
minutes and the stories to spend there, and between-round rules. Seven LLD class diagrams (shared figures with
notes) and verified videos and articles per drill, per problem and for the principles. CODING.html gains an
Algorithms tab: 48 algorithms on one page with a sticky index, each with its signal, code, cost and variants,
checked against a brute force. No charter deviation.

**2026-10-21 — Heard loop page.**
interviews/heard.html for a first chat with Kelly Sun, founder of Heard, on Thursday 22 October; Heard found him
through MockFlow-AI on GitHub. Heard is a voice layer for coding agents (Claude Code and Codex narrated aloud,
replies by voice), not an interview product. The page: what Heard is and how it decides what to say, the posting
(engineer number one), your intro, why Heard in versions, a slot for the three pieces of product feedback they ask
every applicant for, project stories in gitignored private/loops/heard.js (the voice agent, MockFlow, how you work
with coding agents), and questions in three tiers. Page only. No charter deviation.

**2026-10-21 — Mercor coding problems in the workbench.**
The `problem` blocks of any loop's coding tab now render as the Amazon Daily two's workbench (problem left, timer,
editor, hints and tests right and sticky, the solution, dry run and follow-ups after solving), and a part made of
problems shows one at a time, with switches on top and the arrow keys stepping between them. The workbench is one
shared function (`workbench`). The navigation principle behind the Amazon page is now his rule for every new page
(memory note prep-page-navigation). No charter deviation.

**2026-10-22 — Mercor: the screen, simulated.**
The Mocks tab now opens to a walkthrough of tomorrow's caching screen, read rather than played: his handwritten
caching notes turned into failures and sentences for the screen's kind of system (stampede, avalanche,
penetration, TTL, read-after-write, replication lag, hot keys, eviction, key design, write patterns, where to
cache), then the call move by move (setup, assumptions, correctness, concurrent requests, lock scope, resource
management, failures, growth, what to change first, his questions), each with what the interviewer checks, his
answer as spoken beats, a timeline or picture, and the answer to avoid; curveballs; how Mercor's own words get
scored; and a 3-hour plan ending in a live mock. Conversational, no code (the screen has no coding tools). Mock
parts use the coding-part renderer with tab "mocks". No charter deviation.

**22 Oct 2026: Mercor mock reads as a conversation.** He found the simulated call "like textbook".
Each move is now a `turn`: the interviewer's line and what they check on the left, and on the right a dark
sheet with the two or three sentences to say out loud, the key words bold and underlined. Beats fold under
"If they push", with the picture below. The call steps one move at a time (numbered switches, arrow keys).
An Answers switch (Shown or Try first) hides every answer until clicked. The notes table is now a
three-column grid, and the curveballs are question and answer pairs. No charter deviation.

**22 Oct 2026: Mercor call simulated as the real thirty minutes.** He expects the call to open with
introductions, go to his own caching work with probes, then a scenario from Mercor's world, then other questions,
then wrap-up. The call is now six phases, one at a time: Opening (Sophie's framing, his intro pulled from Prep),
Your caching work (five turns; the answers about alfred_ come from the gitignored private file through a new
`priv` key), A Mercor scenario (an internal support agent on a rate-limited ticketing API: approach, key and
tenant safety, LLM response caching, a stampede against a quota, staleness, an outage, memory, growth to two
hundred tenants, what first), If she shows code instead, Python and proof, and Wrap-up (his questions and
closing pulled from Prep and INTRO.md). Probes sit indented under their question. Turns can take `from`,
`fromAsk` and `priv`. No charter deviation.

**22 Oct 2026: Mercor 'Your caching work' made honest and complete.** He saw the answers missing (a stale browser
cache of the unstamped private file) and asked that the answers say only what exists. The phase now has eight
probes (measurement, prompt layout, five minutes or an hour, background workers, agent cold start and the warm pool,
the inbox table cache, why no Redis, what you would fix). Every answer was checked against langllm-supabase
origin/main and lives in the gitignored private file. `tools/serve.py` now sends `Cache-Control: no-cache`, so an
unstamped file is revalidated on every load. No charter deviation.

**22 Oct 2026: Mercor call answers explained.** He asked to keep the spoken answers as they are and explain every
term they name (how the live agent's prompt differs from the background workers', what the config TTL caches are,
which two Postgres tables and why only those). Every turn now carries `explain`, drawn under the dark sheet as
'What this means', never folded; the alfred_ ones live in the gitignored private file. The private loop script is
stamped by `build.py`. No charter deviation.

**22 Oct 2026: Amazon loop dates set.** Amazon scheduled the loop for Monday 9 and Tuesday 10 November, on Zoom with
LiveCode. The page's dates, rounds and format follow; the loop week now has two full days (5 and 6 Nov), a calm
weekend, a light Sunday, then the two loop days; 11 Nov is gone. The scheduling email says GenAI-tools experience
may come up, so two examples are practised on 5 Nov. No charter deviation.

**23 Oct 2026: Mercor code answers carry the better code; the scenario opening says more.** In "If she shows
code instead", each answer now shows the improved code under its explanation (the full key and a TTL, single-flight
with threads, the global lock to avoid, a bounded LRU with a load cap, stale-on-error with jittered retries), and five
turns were added: asyncio with shielded tasks, the avalanche and TTL jitter, penetration and a negative cache,
invalidate on write, and the stampede test. Every snippet runs against fakes in
`interviews/coding/mercor_mock/mercor_code.py`. The scenario's opening answer gains the request path, the measurements
to take first and the freshness trade-off, with a flow of the layers. The generator moved from a scratch file into
`interviews/coding/mercor_mock/` and runs in `tools/rebuild.py`. No charter deviation.

**23 Oct 2026: a concurrency guide, on CODING.html and the Mercor page.** He asked for one page that makes
threads, multithreading, asyncio, processes and multiprocessing clear: when to use each, applications, pitfalls,
diagrams, and how they show up at an AI company. Five parts (side by side and which one; threads and the GIL;
asyncio and the event loop; processes; mixing them, with a symptom-to-fix table), five shared figures with notes,
eight code blocks that run against fakes (including a process pool under spawn and an eval runner mixing asyncio
with a process pool), and a 'What to say' sheet per part. One source, `coding/concurrency/`, drawn by both pages.
Examples are generic (his choice), no alfred_ claims. No charter deviation.

**23 Oct 2026: low-level design enters milestone 1 as one session (w5d).** Re-plan at his request. All of
milestone 1's systems work is high-level design; the Amazon loop (9 and 10 Nov) has an object-oriented design round.
Week 5 gains Session D, 'Low-level design: the foundations' (Systems, 75 minutes, four steps: what LLD is against
HLD, eliciting requirements, objects and relationships, SOLID and five patterns), in the canonical format with cheat
sheets, terms, reading and multiple choice, practised on a coffee-shop order system that no Amazon drill uses. Its
material is the Amazon page's LLD part 1, linked, not copied; the Amazon plan's 22 Oct item now points at w5d so it
is done once. The drills stay on the Amazon page; milestone 2's re-plan starts from both. Deviation: milestone 1 grows
by 75 minutes for a topic the charter's first milestone did not name, to put the Amazon prep in the canonical
record.

**23 Oct 2026: w5d gets its videos and articles, and the rebuild now enforces them.** He caught that the new LLD
session had only links to his own pages, while every canonical session carries outside videos and articles; he has
had to point this out before. Each w5d step now has two checked YouTube videos (Required, Optional) and one or two
articles (Hello Interview's LLD in a hurry, delivery framework, OOP concepts and design principles; the Python abc
docs; Refactoring Guru's State). New `data/check_steps.js`, in `tools/rebuild.py`: every milestone step needs an
outside resource (video, article or book) and every milestone session a video and an article, or the rebuild
fails; it fails on the w5d of this morning and passes now. No charter deviation.

**23 Oct 2026: a gating mechanism once attributed to him at alfred_ is removed everywhere.** He said he never built
it and it must never be mentioned again. Removed with its whole mechanism (the five verdicts, risk scoring, the
take-home story): from the tracker, the loop pages and their sources, the private pages, the roadmap docs, his master
reference, resume and application prompts and job-search profile. wc5's step on it and its quiz question are deleted;
saved ticks on wc5's later steps move up once on load. The system design guide's generic policy-gate technique and
email-agent design stay: they are design material, not a claim about his work.

**23 Oct 2026: sessions can be moved, and the tracker loses its taglines.** Right-click (or long-press, or the
context-menu key) a session in the rail or on a week page to move it up or down, to any week, or to the next
milestone; drag it in the rail onto a session or a week; Alt+Up and Alt+Down move the focused one; a toast and
Ctrl+Z undo any move. The order is `state.layout`, saved with progress (so export, import and other tabs carry it);
PLAN as written stays the default and 'Restore the planned order' returns to it. Progress bars, counts, the current
week, reviews and the gate all follow, because they read PLAN. Session links are now by id (#/s/w5a), so a move
breaks no link. Cut at his request: the header tagline, week focus lines, session blurbs, the track tag in the rail,
page ledes that explained the page, map hints, and the rail's keyboard note. No charter deviation: the plan's
order becomes his to change; the weeks still close in sequence.

**23 Oct 2026: Mercor round 2 recorded.** Held with Sophie Guo. On the Rounds tab: the worst-sort warm-up (the
intended answer was bogosort, expected O(n · n!), unbounded worst case), the cache-aside snippet and its follow-ups
(write-heavy data, races), and his questions, each with what he said and what to keep. The simulated call on the
Mocks tab points to it. No charter deviation.

**23 Oct 2026: Loop pages get a LiveCode-style editor.**
Every answer box on a loop page's Coding, Daily two and LLD tabs is now a plain code
editor in the style of Amazon LiveCode: a white page, line numbers, Python colouring,
Tab and Shift+Tab indent, Enter keeps the indent (and adds one after a colon), no
autocomplete and no run. Read-only code blocks use the same colours (`hlPy` in
`interviews/template.html`). Why: practise on the surface the Amazon rounds use.
LiveCode's exact look is not public; matched from descriptions. No charter deviation.

**25 Oct 2026: Coding page problems tagged and linked.** Every problem and variation on CODING.html now shows
Easy, Medium or Hard, and where it is the same as or close to a LeetCode problem (88 of 146), links to it and to a
solution video beside Show the code. Videos are NeetCode where he has one (79 of 88), otherwise another channel,
each matched by its LeetCode number. Data in `coding/data.js` under `lc`. No charter deviation.

**28 Oct 2026: Amazon story plan rebuilt around his own stories.** He told eight stories in his words (TeamMedAgents,
the WheelPrice blog, MetaRAG, MockFlow-AI, and four from alfred_). They are now the anchors of the 16 picks; the
Leadership tab's story bank (private) and the Plan tab's story tasks point at the new set. Hire and Develop the Best
and Earth's Best Employer have no story yet. No charter deviation.

**28 Oct 2026: Leadership tab rebuilt around the eight hubs.** The matrix is now the eight hubs (their principles,
how they are asked, the lead stories and the others that can carry them); the per-round story plan is gone, since any
round can ask anything. Each story opens to a two-minute STAR answer on the light sheet, what to make sure they hear,
and Bar Raiser follow-ups with answers where his work supplies them (the rest are his to answer); his own telling sits
behind View your transcript. A How they dig section and nine checked Bar Raiser resources were added, drawing on an
internal Amazon interviewer worksheet he shared. The STAR answers were written at his request from his telling and his
work. No charter deviation.

**2026-10-28: Coding page, questions read as questions and solutions explain themselves.**
Every problem and variation on the pattern tabs (105) was rewritten. The statement is a plain question, with
the empty function drawn under it from the solution, and no method in it; hints are shut behind Show the hint,
and example Why lines explain the answer, not the method. Main solutions no longer lean on `Counter`,
`defaultdict`, `bisect`, `lru_cache`, `OrderedDict` or `nsmallest` (`deque` and `heapq` stay, explained), and
carry comments. Seventeen medium and hard problems show a slower first idea before the real one, and eleven show the
standard-library version after it; both are tested against the examples. Concurrency and OOD kept their code;
only their words changed. Why: Pranav could not understand questions like "`middle` receives the `head`", and
library one-liners and bare code taught him nothing. No charter deviation.

**2026-10-29: Amazon loop re-planned from 2026 reports: GenAI added, design cut back.**
Research shared by Pranav, checked source by source and extended with about eleven more 2026 SDE I reports, shows
the fourth round is not confirmed: coding and a Bar Raiser are near certain, GenAI questions appear in most loops
(a full round in the closest match to his pipeline, talk plus a LeetCode problem), and a design round, when there is
one, is object-oriented. The page now says so (format, overview, rounds, card), Prep gains a GenAI round of twelve
questions and two tool-use stories for him to tell, and the plan from 29 October adds the reported problems (Next
Permutation, Course Schedule II, the celebrity problem, Domino and Tromino Tiling, Distance K, Search in Rotated
Sorted Array, Insert Interval), two GenAI questions a day, four designs from a blank page with extension follow-ups
instead of seven, and one HLD-lite evening. Week 5 mathematics stays on 30 and 31 October, at his choice. No charter
deviation: the wildcard carries interview prep by design.

**2026-10-29: Amazon page gets a GenAI tab, his strongest round, as one path.**
Eight modules, thirty topics, in order: how LLMs work, prompting and structured output, embeddings and RAG, agents
and tools, evaluation and validation, production, fine-tuning, and his two GenAI tool-use stories (his to tell).
Each topic teaches first (points, a shared figure), names documented production examples, says what he built on it
(resume-level facts in the public file, alfred_ detail in the gitignored private file), links two checked videos and
one or two checked articles, ties to Accelerate (Baseline, the coding page, the guide, tracker sessions), then a
multiple-choice check, an open question and what he would say. The twelve GenAI questions moved off Prep into the
tab (one home), and the plan gives a module a day from 29 October. Built on the Learn tab: it now takes a label,
`mine` and `links` per topic, and private `mine` lines. No charter deviation.

**2026-10-29: LLD part 0 from his own file; four lighter HLD sessions in weeks 4 and 5.**
His lld-path.html (OOP basics, pillars and relationships, SOLID and patterns, practice problems) is ported into the
Amazon page's LLD tab as parts 0.1 to 0.4, ahead of how the round runs: one idea a screen with its figure, code, rules,
the Amazon line, interview questions and a check, then find the bug, a final check, and a file to run with two checked
videos and two checked articles per part (his YouTube search links were replaced, since search pages are not
resources). Parts 1 to 6 stay as they were, at his choice, so some ideas appear twice. The template gains an `svg`
block, a `one` part flag, code in multiple-choice questions, prose-only FAQs and quiz-only code. Weeks 4 and 5 gain
w4d Replication and consistency, w4e Transactions and indexes, w5e APIs and the edge, w5f Streams and events: about
75 minutes each, one reading, one design on the hundred-million replays problem, said aloud. They fill the HLD basics
the five systems weeks skipped; milestone 2 had none to pull forward. Deviation from the charter, recorded: four
sessions added mid-interview-sprint (commitment 3 treats a sprint as a Red week) and closer to covering a syllabus
than the charter likes. Reason: he wants HLD kept warm beside LLD, at lighter depth, now rather than after the loop.

**2026-10-30: LLD part 0 in the Amazon plan; a replication figure for w4d.**
The Amazon plan gives part 0 a part a day: 0.1 on 30 October, 0.2 on 31 October before the timed parking-lot redo,
0.3 on 1 November before the two designs, 0.4 on 2 November beside the LRU drill. Day hours rise to 4, 4, 5 and 5.5.
The 30 October item goes last in its day because ticks are keyed by position and the day had started. A new shared
figure, `replication`, draws one leader with a synchronous and an asynchronous follower, the stale read on the lagging
copy and what a failover loses; w4d draws it and its first and last steps point at it. No charter deviation.## 2026-11-01: LLD rebuilt in his flow, from one builder

What: every Amazon LLD example now follows the flow from his notes: a) clarify in three buckets, b) numbered requirements, c) entities kept or dropped, d) classes as state and behaviour, e) implementation as logic comments, edge cases, then code, f) extensibility, then the lines that set you apart and the final code. One builder (interviews/coding/lld/build.py, lib.py) renders thirteen problem files (lld/problems/*.py) into the Locker mock (part 8), the drills (parts 2 to 7, now amazon-lld-drills.js; the old hand-written parts and amazon-lld-b.js are gone) and the part 0.5 cheat sheets (one screen each, ending in four golden lines). Every piece of code is run by the build. Sized a little above the minimum answer, far below the old pattern-heavy versions. Why: he found the old examples too much to start from. Charter deviation: none (wildcard, Amazon loop).

## 2026-11-12: Amazon round 3 recorded

The Rounds tab has round 3 from his account: the wrong-midway question (V7, then V8 as what he would do differently), the who-can-answer LLD with its weekly-limit extension and a runnable sketch of his sliding window, and his closing question with her answer. His rating: A+. No charter deviation.

## 2026-11-11: Amazon LLD tab, duplicates merged and his six first

File management and File search are one drill, File system and find: the tree, then find with AND, OR and NOT filters. Ticket booking, Meeting room and Library are one drill, Reservations, with rooms by time overlap, recurring bookings and library copies as its extensions. The tab now lists the six for Thursday first (framework, file system and find, parking, Locker, rate limiter, Splitwise), then Breadth, then Foundations, under group headings. The ten Amazon asks is an index linking each ask to its drill; its ten cheat-sheet tabs repeated the drills and are gone. Why: he found the same problem twice and the order did not follow his list. No charter deviation.

## 2026-11-11: Daily two opens problems past the second

The problem switch only understood /2, so problems 3 to 9 on the Final and Extra days fell back to problem 1. The route now takes any problem number on the day. No charter deviation.

## 11 Nov 2026: videos and articles on every LLD drill

- What: every LLD part now shows its videos and articles at the top: Splitwise, rate limiter, file search and the Locker mock share the Before Thursday sets; chess, meeting room and the OOP basics (parts 0.1 to 0.3) got new opened sets; each of the top-ten tabs shows its drill's set.
- Why: he could not find the videos; they sat only under Before Thursday's tabs.
- Charter: no deviation.

## 11 Nov 2026: Amazon daily two, Final and Extra days

- What: Daily two day 16, 'Final' (rotting oranges, LRU cache with a TTL follow-up, course schedule II with Kahn and three-colour DFS, job scheduling), and day 17, 'Extra', the nine swap-ins (safest path, redundant connection, house robber II, jump game, rotated search, max consecutive ones III, car pooling, LCA II, evaluate division); 200, 295 and 560 link to their earlier days. Every solution, test and follow-up code ran under Python. Wednesday's two coding blocks and the LLD tab's Coding section point at them. Day dots show a day's label; fenced code in a follow-up answer renders as code.
- Why: his core four and swap-ins for the day before rounds 3 and 4.
- Charter: no deviation.

## 10 Nov 2026: Amazon, before Thursday

- What: a first LLD part, 'Before Thursday: the order of work' (lld-thu): Wednesday's eight hours in order (framework, file search, parking lot and its threaded version, Locker, rate limiter, Splitwise, two coding blocks) and Thursday morning's breadth skim and one unseen prompt; 36 opened videos and articles (two and two per item, Required and Optional), shared by reference where a drill already had them; Plan days for 11 and 12 Nov. Loop pages' inline text now renders [label](#route) links.
- Why: rounds 3 and 4 are Thursday 12 Nov; his list of LLD priorities.
- Charter: no deviation.

## 10 Nov 2026: Amazon rounds 1 and 2 recorded

- What: the Rounds tab now has round 1 (Bar Raiser, three leadership questions) and round 2 (two GenAI questions and the duplicate-orders coding problem, with his code and a corrected version that also catches ORD-1004).
- Why: he reported both rounds; the record feeds rounds 3 and 4.
- Charter: no deviation.

## 2026-11-01: LLD part 0.5, the ten Amazon asks as patterns

What: a new part 0.5 on the Amazon LLD tab (interviews/coding/amazon-lld-top10.js, generated by amazon_lld_top10_gen.py, which runs every skeleton). The ten LLD questions most often named in first-hand Amazon reports (Locker, parking lot, chess, Splitwise, ticket booking, vending machine, elevator, rate limiter, meeting rooms, file search), counted from LeetCode Discuss, roundz, GeeksforGeeks, Taro, PracHub, TechPrep and 1point3acres; a first tab groups them into five shapes. Each tab: clarify table, classes, a class map, core flow, edge cases, patterns and SOLID, the likely extension and a signatures-only skeleton, with a link to the full drill where one exists. Why: he wanted a starting pattern per likely question instead of deriving each on the spot. Charter deviation: none (wildcard, Amazon loop).

## 2026-10-31: An LLD mock on the Amazon page, Amazon Locker end to end

What: a new LLD part, 'Mock: Amazon Locker, the whole round' (interviews/coding/amazon-lld-mock.js, generated and run by amazon_lld_mock_gen.py). Nine stages disclosed one at a time, from the two-line prompt through clarifying questions, the interviewer's answers, nouns to classes, the class sketch, a first draft, the core methods, an extension (cold slots, many lockers) and the summary, then a table mapping each OOP and SOLID idea to where it shows in the answer. Why: he wanted one worked round to study the fundamentals against and to reverse-engineer other mocks. Charter deviation: none (wildcard, Amazon loop).

**1 Nov 2026: LLD answers explain how to get there.** In every Amazon LLD problem each class line now carries a
short comment saying why it exists (next_id: every ticket needs a unique id). The clarify, requirements, entities
and class design solutions of the staged rounds each end with a short Say it block: how to talk your way to that
answer, the class one starting from the methods and what each must read. The ten cheat sheets show the class one.
Fields `clarify_say`, `req_say`, `ent_say`, `class_say` in `interviews/coding/lld/problems/*.py`. No charter deviation.

**1 Nov 2026: LLD code reads on its own; SOLID and patterns inside Extensibility.** Every code sample in the seven
staged rounds now carries comments on the lines that need a why, tied to the docstring's steps and edge cases.
Implementation opens with a new box: the small classes (enums, error, the supporting classes such as Spot and the
data-only Ticket, the entry class's __init__), so every class is shown implemented. Extensibility, in every round
and on the ten cheat sheets, now holds a design check: the five SOLID principles as they show in that design, and
a what-varies table that names a pattern only where something varies. Fields `skeleton` and `design_check` in
`interviews/coding/lld/problems/*.py`. No charter deviation.

**1 Nov 2026: LLD rounds rebuilt to the standard designs; seven new full rounds.** Elevator redone in the Hello Interview shape: Request as a class with a type, direction-aware SCAN inside Elevator.step, dispatch as request_elevator, _select_best_elevator and three finders. The audit found the same four faults across the rounds, all from the old brief's push for the smallest design: nouns that carry a rule were dropped (Request, Loan), the interesting logic sat in one-line tricks or stdlib (the sign trick, OrderedDict as the LRU), core logic in supporting classes was left in the skeleton, and method boxes ran easiest first. BRIEF.md now carries five rules against these; implementation opens with the most interesting method and names its helpers. Library gets a Loan, the cache a hand-written linked list, parking, file system and cart reordered and untricked. Chess, Splitwise, Ticket booking, Vending machine, Rate limiter, Meeting rooms and File search are full rounds, parts 9 to 15. Not a charter deviation: Amazon loop prep.

**2 Nov 2026: Mercor onsite.** Mercor invited Pranav to a five-hour onsite in San Francisco (date to be set, about a week out). interviews/mercor.html is rebuilt for it: Overview from Mercor's own prep document, a Plan tab for 3 to 9 November at one to one and a half hours a day (Amazon keeps priority), round 3 on Rounds, a new show-up list, refreshed company facts and sources, onsite questions and three timed drills. Three new teach-first sessions: wc35 (the AI-assisted build and its presentation), wc36 (AI system design on four Mercor-shaped problems), wc37 (complexity, hashing, graph search and the cache race, the round 2 soft spot); wc32 to wc34 stay as light review. The design and build mocks run in chat from a private guide. Research behind it is in private/research. Not a charter deviation: a wildcard loop.

**3 Nov 2026: Mercor onsite, second pass.** A second research summary (AceOffer's 20 candidate reports) named the onsite's recurring problems, so the Mercor page now covers them. Coding tab part 6: referral network, top-k with a slow or faulty comparator, task scheduler and exchange rates, each with LeetCode twins and a harder follow-up. A Learn tab: the Accelerate system design sessions to redo or skim, in priority order, then three new guide case studies embedded from SYSTEM DESIGN.html (job scheduler, candidate search, AI interviewer; their Mercor tie-ins are local-only). An LLD tab with two full rounds built by interviews/coding/lld (an agent runtime with tools and budgets; an eval harness with rubric graders). Session wc38, the search build against a score, with a runnable rehearsal kit. The Plan tab is gone: the page's work order is an ordered list with no dates or hours, at his request. Not a charter deviation: a wildcard loop; the three guide designs are lasting reference material.

**3 Nov 2026: Mercor Coding tab rebuilt around the onsite.** The Coding tab now opens on three onsite parts: the solo coding round (referral network in three parts with the "flow centrality" readings, task scheduler in two), the talk-only algorithms round (faulty comparator and top-k, exchange rates, friend-network search with few calls), and a one-screen card for the search build (questions in three buckets, requirements, entities, the evaluation endpoint, lines that set you apart). Problems now show as on CODING.html: a difficulty tag, LeetCode and video links (NeetCode first) beside the problem, and a "related, then harder" list (template: `d`, `lc`, `yt` on problem blocks; a new `probs` block). The Concurrency tab is folded into Coding as a section (template: a loop without "concurrency" in TABS gets the shared parts under Coding). The Learn tab gains related guide designs (Ticketmaster, NotebookLM, Kitaru), and the Overview is a linked "Things to do for round 3" list. Not a charter deviation.

**3 Nov 2026: Mercor Coding tab, third pass.** Pranav found the onsite parts thin and out of order. The Coding tab now reads Python, Threads, asyncio, Concurrency (one part, its five chapters stepped one at a time; template: the shared guide folds into one `one: true` part placed by the module's `CONC_N`), Failure, Four problems, then the onsite at the end: 7 the coding round (referral network, task scheduler), 8 the talk-only algorithms round (comparator, exchange rates, friend network), 9 the search build. Every onsite problem now runs in the LLD flow he solves in: clarify in three buckets, requirements, entities, core logic in English, top-down code, the reviewer's questions; each stage a write block with a Say it sheet. The search build is a full part: what is judged, fifteen clarifying questions, the pipeline stage by stage, a runnable stdlib build with a mock evaluation endpoint and a six-iteration score log (nDCG@10 0.742 to 0.964, with a held-out slice), using the assistant, debugging, the 15-minute discussion and the lines that set you apart. Not a charter deviation.

**3 Nov 2026: revisit a finished session.** Once a session is done, a "Test yourself" button sits in its head beside the NotebookLM one (before that, nothing changes: the quiz stays at the end). It runs the session's open questions one at a time, and the end now lists what you lacked by step: any step with a question rated Partly or Missed, and any step whose multiple-choice level is Partly or Not yet, each with why, a link that reopens that step, and a button to check just those steps with multiple choice. Each milestone session (w1a to w5f) has its own revisit set: 6 to 8 open questions, each tied to the step it tests, covering every step (`revisit: [{step, q, a}]` on the session; without it the quiz falls back to the step questions, now tagged by step). The quiz record keeps `lacked`. Not a charter deviation: it serves the spaced review the plan already has.

**3 Nov 2026: Revise this session.** The header button on a finished session is now a full revision pass in one pop-up, not a rerun of the closing quiz (which is back to its own questions). Five rounds, each from what the session already has and weakest first, each skippable: key terms (the step sheets' terms, recalled then checked), multiple choice (the MCQ bank, wrong and guessed first, recorded as a run so step levels move), open questions (the revisit set pooled with the closing quiz's, six at a time, missed and unrated first, so a second pass differs), say it aloud (the two coldest steps' done-when with a two-minute clock, then the spoken answer, rated into the Drill's recall), and the session's open requeue items (answer and close, or keep). The end: each round's result, what you lacked by step from every round (counts, the questions behind a toggle, a link that opens the step), and one button that sends those steps to the requeue. Each pass is kept in the session's quiz history. Not a charter deviation.

**3 Nov 2026: Mercor onsite confirmed for Wednesday 11 November.** The agenda is on the page (times, the interviewer for each round, Mercor's own description of each; logistics stay in chat): a solo coding hour with no AI or search and its 30-minute review, 45 minutes of backend system design, 30 minutes of infrastructure algorithms, 15 minutes of GTM. There is no candidate-search build, so that material is marked optional (Coding 10, wc35, wc38, the LLD tab, the AI designs). New, from four research passes kept in private/research: Coding 8 updated with the reported details (the 90 percent comparator, the exchange-rate and friend-network follow-ups, sorting theory) and two new problems (a million user IDs, weighted top-k); Coding 9, infrastructure and scaling, ten chapters (consistent hashing, rate limiting, LRU and LFU, load balancing, retries, Bloom filters, heavy hitters, reservoir sampling, external sort, assignment), each in the LLD flow with run sketches; a contractor-payouts design in the guide (charge then record, safe against timeouts, retries and crashes); the Learn tab reorganised around the backend design round; session wc39 on the GTM conversation; Prep groups for the GTM round and a leadership chat, and questions for both; the work order and the three mocks rewritten for the agenda. Not a charter deviation.

**3 Nov 2026: Focus, the coding round, and readable tabs.** A Focus button sits bottom right on every local page: one click opens the plan to the Mercor onsite as a table (3 Nov afternoon to 7 Nov, then Amazon only 8 to 10 Nov, then the morning of 11 Nov), today highlighted, every item linked and tickable; it lives in gitignored private/focus.js, loaded by site/nav.js inside a local-only block, so the schedule never reaches the repo or the public site. Coding 7 gains the no-IDE drill kit and eight Mercor-shaped builds in the LLD flow (skill graph, project planner, assignment, interval scheduler, profile dedupe, crawler, LRU cache with expiry, leaderboard), each with a live extension. The Coding tab bug that moved every answer box to the end of a section, away from its stage heading, is fixed: parts with `flow: true` keep their order and stage headings get their own band. The Prep tab drops the white card and the box around it in dark mode, and spoken answers read as a bold lead and plain text. wc39 gains two verified videos and two articles per step; Mercor and Amazon gain questions for each interviewer. Not a charter deviation.

**3 Nov 2026: Mercor resources.** Every Learn topic now carries deep-dive videos and articles (22 videos, 18 articles; system design for the job scheduler, payouts, Ticketmaster, the 45-minute delivery, the brush-up and the other prompts). A new Learn module, The GTM round, opens with "How to take the GTM interview" (what the two interviewers look for, listen, ask, reflect, propose, measure, six scenarios, product sense, mistakes) with its own videos and articles, and each GTM and leadership Prep question links one or two resources. Coding parts 7, 8 and 9 gain a "Watch and read" block under each chapter (112 resources across 30 chapters, from interviews/coding/mercor-res.js keyed `<part>/<section>`; template change). Every video checked with tools/yt.py, every article opened. Not a charter deviation.

**3 Nov 2026: the key-value cache round, redesigned.** Checked against public designs (the lld-cache repo on GitHub, the techinterview.org cache write-up): they agree on a cache facade, a swappable eviction policy with LRU on a hand-written doubly linked list, a lazy TTL check, and locks, write policies and sharding as follow-ups. The round now has Cache, Entry, InFlight, LRUPolicy and Node behind an EvictionPolicy interface (the policy is a class because the clarify answers say LFU is next). Hot keys are the one system design idea in the core: get_or_load loads a missing key once while concurrent callers wait (single-flight, a failed load caches nothing), and every TTL carries jitter so a batch loaded together does not expire together; a reentrant lock comes with it. Extensions, each argued as a trade-off: LFU, shards with a lock each, a hash ring, a near cache, write policies and invalidation, capacity in bytes with negative caching and warming, purging, observability, and a CDN as the tier in front (no code). Not a charter deviation.

**3 Nov 2026: the key-value cache round, trimmed.** Pranav found the last pass too heavy. The core is back to Cache, Entry, the EvictionPolicy interface, LRUPolicy and Node, single-threaded: abstracting eviction away from the cache is the lesson. Threads (one lock, reads too) and the hot key (single-flight get_or_load with one InFlight per key, plus TTL jitter) are now two extensions with code sketches, before sharding, which brings its own lock per shard. Not a charter deviation.

**3 Nov 2026: cache round, implementation order.** The implementation now runs quick win, the moat, helpers, add-on: Entry.is_expired first, then the cache's put, get and _evict_if_full, then its delete, size and _drop, and only then LRUPolicy (record_use, victim, its list helpers), framed as the policy you plug in. A new class question answers why the value is not a Node member: the list keeps order, the cache's map keeps data, which is what makes the policy swappable. Not a charter deviation.

**3 Nov 2026: What sets you apart.** In every LLD round the old "Lines that set you apart" section is gone; its replacement, "What sets you apart", is a panel in reversed colours beside Watch and read at the top of the part, so it is one scroll up from any chapter. Its content is new: the few thinking cues that crack each problem, not class names. Locker, Parking, Elevator and the cache are from Pranav's own notes (the access code kept apart from the internal key; price at exit and only exit frees a spot; step() is time and a request is its own type; the eviction policy abstracted away and the value not in the Node); the other twelve follow the same idea. The part 0.5 cheat sheets show the same cues. A round's `apart` list in interviews/coding/lld/problems/*.py; lib.py and template.html render it. Not a charter deviation.

**4 Nov 2026: Mercor, from the second examples PDF.** Workflow orchestration, the closest reported match to the design round, now lives in the guide's job scheduler: two new deep dives (definitions as immutable versions with runs pinned to theirs; a step parked waiting days for a human or outside signal), and a local-only note with the reported prompt and where each of its four follow-ups is answered; the Learn topic is renamed. Coding 8 gains the reported details: what is not this round (sorting theory and the code reviews belong to the phone screen), the shared pattern of the three prompts, the comparator caution and spoken shape, the full exchange-rate spec, and the friend network's clarifications and two parts. Coding 7 gains chapter 12, car parking forward only (slow walk, union-find next-free pointer, the counting insight that arrival order never changes the yes or no, cars leaving as the extension), and two grid problems as related practice. GTM: the answer shape, pacing, a phrase bank, the four stories to have ready (as prompts on Prep), and the empathy and product-sense answer. Not a charter deviation.

**5 Nov 2026: fluency drills on the coding page.** Three new entries under Techniques on CODING.html: Dict and graph fluency (the six drills from his drills PDF: nested reach, merging, validating edges, a cache, BFS with parents, ranking), Heap fluency (top k, a stream, k-way merge, meeting rooms, running median) and Dict and collections extras (two-key grouping, an inverted index, counting, inverting, an LRU with OrderedDict). Each opens with the moves to learn cold; each drill has a time box, statement, examples, hint, solution and a write box that starts from the stub and saves in the browser (`coding.drafts.v1`), with Tab and auto-indent. A pattern with `drill: true` gets the box. Every example and the four classes are tested. Why: the Mercor coding hour (no AI, no autocomplete) and Amazon both reward fast dict and heap moves; union-find and MST left out at his call. No charter deviation.


**5 Nov 2026: a write box on every coding problem.** Every problem and variation on CODING.html now has Your answer between the statement and the hint: an editor in the style of the Amazon page (line numbers, Python colours as you type, Tab and Shift+Tab, Enter keeps the indent and adds one after a colon, Backspace removes a level, no autocomplete), starting from the stub and saved in the browser (`coding.drafts.v1`), with Reset to the stub. The read-only stub under the statement is gone on this page. Why: he wants to read the question, write his attempt, then open the hint and the solution, everywhere, as on the Amazon page. No charter deviation.

**8 Nov 2026: Amazon page, Prep and GenAI rebuilt from the loop brief.** The GenAI tab now leads with "The questions they actually ask": the questions reported firsthand from 2026 SDE I rounds, grouped into twelve answers (your project, hallucinations, checking output, model choice, input security and personal data, prompting an agent, agents shipped and held back, daily tool use, chose not to use AI, a tool got it wrong, a tool made you faster, an unexplored opportunity). The theory follows as modules 2 to 8, and the last module, "If they push deeper", covers a RAG sketch, operating in production and agent design. Prep adds versions of the intro (four parts, 90 seconds) and of why leave (the stage, one line), a commitment close, "why now", "why not stay to scale it yourself", and the leave answer five layers deep. It also adds a "Hard moments" group (five layers, conflict language, disagree and commit, STAR-L failure, story reuse), projects tagged for a Leadership angle and a GenAI angle, and questions to ask grouped by who is across from you, with a list to avoid. The AI-tools answer moved from Prep to the GenAI tab, so it has one home. Answers drawn from alfred_ live in the gitignored private file: the template now merges `variants`, `swaps`, `scripts` and `say` from it. Why: the brief found the SDE I GenAI round is practical judgment, not theory, and the loop is on 9 and 10 Nov. No charter deviation (wildcard).

**8 Nov 2026: Amazon Prep as a short list and one card; answers reworked.** Prep was about 40,000 px of in-place questions and eight lists of questions to ask; he called it slop. Prep is now a short list of titles by group; a title opens one card that fits one screen: the answer with its versions on the left, and its follow-ups on the right, stepped one at a time with each answer shut until tried (`chain: [{q, why, say}]` on any Prep item or GenAI topic; private `chains[id]` overrides). Questions to ask is cut to engineer, manager, Bar Raiser and GenAI specialist, three each. The answers were rewritten rather than lifted from the brief's skeletons: a four-part intro, why Amazon on two reasons only Amazon fits, why leave with the five layers as its follow-ups, why now, scale it yourself, the flight-risk question and its traps, and the twelve GenAI answers each with a number, a failure and a trade-off plus two or three follow-ups. Why: the loop is 9 and 10 Nov, and each answer has to survive three to five follow-ups. No charter deviation (wildcard).

**8 Nov 2026: My answers, on every loop page.** A tab after Overview where he drops his own prepared answers to read before a call: a question he types, the answer on a reversed sheet, + to add one, fold, move and delete, with bold, italic and lists (Ctrl+B, Ctrl+I, a line starting with - or 1.) and pasted text cleaned to those. It can start from the page's Prep questions. Kept only in this browser (`accelerate.answers.<loop>`), so the repo stays free of private text, and Copy all gives a plain-text copy. Built into the shared template, so every new loop page has it. Why: Prep stays the reference; this is his own sheet. No charter deviation.


**8 Nov 2026: story summaries on the Leadership tab.** Each story shows its hook, two plain first-person lines on what happened and how it ended, under the headline of the open story and under its name in the hub table. All hooks rewritten that way, and a new failure story (hiring contract engineers) added, both in the gitignored story bank. Why: he landed on a story and saw only its headline, with no idea what it was. No charter deviation (wildcard).

**8 Nov 2026: GenAI answers merged with the alfred_ production record.** The ten GenAI answers built from his work, and their follow-ups, rewritten from a record another session wrote at his request (the retraction fix, the effects ledger, the effort router, the consent tests, the removed voice step). One new question, token leaderboards and how to measure AI use. Questions it shared with the page became follow-ups, not repeats: LLM limits, RAG, valid JSON, cost at scale, trusting AI code, dependence. Figures stay in the gitignored private files; the public topic is generic. Why: he said this record is more correct and richer. No charter deviation (wildcard).

**9 Nov 2026: Clarion intro chat page.** interviews/clarion.html for a 20 to 30 minute intro chat for Software Engineer (Fullstack), booked the same day, likely with Jared Yanis, founding engineer. Page only: what Clarion is (AI agents for a clinic front office, written back to the EHR), the posting and its interview process from Ashby, Why Clarion and Why this role as bold pointers, why leave and what next from INTRO.md, two base technical answers (reliable agents that act, a full-stack slice), and questions in three groups. Project stories (the voice agent, the once-only write path) are in the gitignored private file. Why: a new loop. No charter deviation (wildcard).

**9 Nov 2026: Story panels are editable.** On any loop with a story bank (the Leadership tab), Edit on a story panel turns the hook, the STAR paragraphs and their part labels, the pointers, the cues and the follow-ups (question, what it tests, answer) into editable text, with Add and Remove for each list. Edits save as he types in localStorage accelerate.stories.<loop>, override the bank everywhere it shows (hub table hooks, loop day card), and reset per story; Copy all my edits gives the JSON to fold into the private bank. Why: he wanted to edit and add to the stories himself. No charter deviation.

**12 Nov 2026: Mercor GTM, a step on running the call in a second language; the onsite moved to 16 November.** wc39 gains a sixth step: pace, signposting, playing the customer's words back, asking for the part you missed, and opening and closing a call. Its two videos (Vinh Giang; Maria Sheeran) and two articles (Babel Group; Gong) were all opened and checked. The step has a cheat sheet and key terms. The Mercor page and LOOPS now read Monday 16 November, with times as first sent. Why: he asked for help leading a customer-facing call when English is not his first language. No charter deviation.

**12 Nov 2026: Mercor panel for 16 November.** From the new agenda email, the panel is:
- coding review: Ben Hunsberger, Tech Lead Manager, Deployments;
- system design: Drew Kringel, Member of Technical Staff, Security;
- algorithms: Jack Jenkins;
- GTM: Alex Gonzalez, Principal, Enterprise AI, alone.

The times are unchanged, 10:00 to 2:30 Pacific. The GTM wording in wc39 and on Prep now addresses one interviewer instead of two. No charter deviation.

**12 Nov 2026: Mercor Reported tab, his worked solutions, and every reported gap built.**
- **The Reported tab** (`interviews/_mercor_reported.py`; `tabReported` and `rpCard` in the template) starts with a 13-step baseline: w4e, w5f, the Hello Interview 2PC-versus-saga video and multi-step article, the 45-minute plan, the three guide designs, the coding kit, the talk round, locks, retries and wc39. Then 47 questions by round: solo coding and review, algorithms, system design, GTM (likely, since none has been reported) and the pace and hiring-manager chat. Each has an evidence count, what it tests, the approach, links to its solution, and its sources. A question opens as one card: try it, write the outline, then show the approach.
- **His Muse write-ups** (Q1 referral, Q2 exchange rate, Q4 faulty comparator, Q5 Lost Tree, Q8 RandomizedSet) are Coding 11. That part is now the home for those problems, and Coding 7 and 8 link to it.
- **Coding 12** covers the four algorithm prompts the page lacked: k-hop path, acceptable-spot parking, usernames, and the paid comparator.
- **Coding 13** covers six designs: dataset copy, tenant-fair orchestration, multi-thread chat, prompt injection, ML pipelines, and the payments deltas.
- All code ran.
- The private Focus pop-up now plans 12 to 16 November as baseline first, then every Reported question.

Why: he wants every reported question, solvable, before Monday. No charter deviation.

**12 Nov 2026: Reported tab redesigned after his feedback.** He found the first version hard to use:
- the tab jumped between screens and the approach read like a hint;
- the full solution sat on another page, reached by a link that lost his place;
- coloured-edge sections and heavy bold.

The changes:
- Each question is now a plain box that opens in place, one at a time: the question, his attempt, then "Show the approach" and "Show the full solution".
- The full solution draws the linked coding sections inside the box. Guide designs and pages from elsewhere on the site are embedded in the box too.
- Questions are in regular weight, there are no coloured edges, and the baseline is one boxed checklist.
- `#/reported/<id>` opens that box in place.

No charter deviation.

**12 Nov 2026: Reported tab reshaped after his review, with a critique first.** He asked for one place to work in for the two days before the onsite, and named what was wrong: too many boxes, long answers that scrolled the buttons away, GTM answers that looped between pages, and designs without a video or a build-up.

The changes:
- **Merged, 47 boxes to 37.** The four-part build joins the file-parsing build; k hops joins the friend network; a million IDs, usernames and the ID service are one membership question; the sort warm-up is a line pointing at Rounds.
- **The question and its buttons stay under the tabs** while a box is open, with Close. A solution with several parts shows one at a time behind a switcher (the comparator box went from about 9,300 px to about 1,850).
- **A Python input kit before the solo hour** (Coding 7, 1b): a file path or stdin, lines, JSON and CSV, bad rows skipped and counted, checks before the real run, and a 15-minute drill. All code ran.
- **A video on every design**, each checked with `tools/yt.py`. The job scheduler's three deep dives that had no diagram now have one.
- **GTM is the research's likely prompts**: the first four open his own answer (drafts in the gitignored private file), the rest are pointers. The solution pane is gone. Three videos on speaking and discovery sit under the round's heading.
- **The paywalled Hello Interview multi-step page is replaced** by a free video and article on durable execution.
- A tab no longer remembers a hash that belongs to another tab.

Why: he studies only from this tab until Monday. No charter deviation. Next: the six reported designs as full guide designs, one commit each.

**12 Nov 2026: the reported Mercor designs as guide designs.** He asked for every reported design in the guide's own format, because he rebuilds a diagram from its progression and does not memorise it: requirements, entities, API, a diagram built up stage by stage (what breaks, then what is added), deep dives each with a diagram, and a video. Landing one commit each so he can study while the rest are built: dataset copy, prompt-injection defences, multi-thread AI chat, tenant-fair orchestration for LLM tasks, ML pipeline orchestration. Each was drafted from its Coding 13 section, checked by a validator for the shape (4 or 5 stages, at most 12 nodes, a security dive, no banned words), read through, and every outside link opened. The Reported tab opens the guide design in place once it lands. No charter deviation.

## 2026-11-12: Milestone 2 planned and parked

What: `MILESTONE-2.html` sets the first five weeks of milestone 2. TrenTorch 01 to 08 as
session A, maths every week, one mechanism question, and two new standing sessions: a
weekly refresh (a drill aloud, the due multiple-choice review, a short video, notes) and
3 or 4 LeetCode problems. Milestone 1's leftovers (w4c, w5b, w5c) go into weeks 1 and 2.
The milestone 1 gate was never taken; parked, to be decided at the start of week 1. Not
written into the tracker until week 1 starts.

Why: milestone 1 is done but for three sessions, and interviews pushed system design and
coding well past the plan.

Charter deviation: yes, four. DSA came early through interviews, so it becomes 3 or 4
problems a week. The refresh session is new and absorbs the weekly systems drill.
Milestone 2 is split: TrenTorch 09 to 13 and Alaap Part 3 become Mechanism II, and
Training moves back one. Hours run to about 6h 15m against the charter's 4 to 6.

## 2026-11-13: Mercor Q1 write-up gains top-k and influencers

What: his referral-network solution (Coding 11, Q1) adds part 4, top-k referrers by reach (ties by id), part 5, influencers by greedy unique reach, and a short flow-centrality follow-up, all on his own graph and BFS, with the run output refreshed. Written as a solo task: each undefined word gets a one-line decision at the top of the code instead of a clarification. The Reported box's approach now says the same.

Why: the solo hour has no one to ask, and the reported question names top-k and influencers. Kept to a size he can write unaided in an hour. No charter deviation.

## 2026-11-13: Mercor Q1, the code review written out

What: after the run output, "The code review: every decision, and how to stand behind it": the opener for the 30 minutes, then fourteen decisions (graph shape, dropped rows, cycles allowed, BFS, one traversal, the score, the scorer class, tie-breaks, reach, top-k, greedy influencers, flow centrality, tests, the next hour), each as decided, instead of, why, what it costs, if they push, and what would change it.

Why: in the solo hour he decides alone; the review is where he defends each decision, and he wants to know why every line is there before he writes it. No charter deviation.

## 2026-11-13: Mercor coding and algorithms answers, shaped like the interview

What: every reported solo and algorithms answer rewritten in one shape: the problem as you might hear it, how to read it before speaking, a table of clarifying questions with what each answer changes (for the solo round: the gaps you decide alone and write at the top), the crux, the conversation in order, the core code only (every block run, output pasted), the follow-ups, and the push-backs (for the solo round, the full code review). New Coding 14, the method for each round, is the first box of each round on the Reported tab. New sections rv-cache and rv-refund for the two review extensions. One home per question: onsite-referral, onsite-planner, ra-parking, onsite-comparator, onsite-exchange, ra-friend and ra-names folded into their primary sections and removed; their videos moved with them. The million-IDs section in Coding 8 is renamed algo-ids (it shared an id with Coding 7's profile deduplication).

Why: the write-ups were long and repetitive with the answer buried; the real rounds are a conversation and a review, and the problem on the day will differ, so he needs a method and a branch map, not a text to memorise. No charter deviation.

## 2026-11-13: every reported Mercor question written out in full

What: interviews/_mercor_statements.py holds one canonical statement per reported coding, algorithms and design question (24): the prompt as the interviewer gives it, deduplicated from all reports into one, with its parts in order, what you are given, what it must do, scale and limits, an example, and what is out of scope. The template draws it as "The question" at the top of each Reported box (rpStatement) and in place of the opening "The problem" paragraph of the Coding section that answers it, so it lives in one place.

Why: the questions were one-liners, sometimes about the question rather than the question; he could not start from them. No charter deviation.

## 2026-11-14: Mercor algorithms answers lead with a skim

What: each of the eight algorithms sections (comparator, paid comparator, exchange rate, friend network, a million IDs, Lost Tree, RandomizedSet, weighted top-k) opens with a new `skim` block, in the style of his own skim page: what to ask first with the answer that changes the algorithm, the roadmap in the order to say it, the cost line and the limit to name first. The 'Read it before you speak' and 'The conversation, in order' lists it replaces were dropped; the branch table, crux, code, follow-ups and push-backs fold under it on the Coding tab. On the Reported tab, Show the approach draws the skim and Show the full solution the rest. His page is copied to private/mercor-algorithms.html (gitignored) and linked at the top of the algorithms round.

Why: the full write-ups were right but slow to skim before the round. No charter deviation.

## 2026-11-15: every system design gets an At 100x step

What: a seventh step after the deep dives in all 20 guide designs (and the private alfred_ design): the volume today and at 100x, a table of what breaks, why and the fix with the first break marked, what does not break, and the line to say. A new `scale` board block draws the table and stacks each row on a phone. Ticketmaster, the job scheduler, candidate search, payouts and dataset copy carry his own text; the other fifteen were written from each design's own numbers, with assumptions stated.

Why: he asked for it on every design; the 100x question is the standard closing probe and the pattern (shared external limit, single hot spot, data that grows forever) carries across designs. No charter deviation.


**18 Nov 2026: Mercor onsite recorded.** Round 3 on the Mercor Rounds tab now holds the 16 November onsite as asked: the slice runner (coding, with what he did, the live follow-up he wrote as pseudocode, and the linear solution to keep), the task scheduler with per-workflow runs, long steps, external waits and human approval (design), friend distance through a paged API with heavy-tailed counts (algorithms), and the four GTM questions. Each links to its Reported box. Why: one record of what was asked, for the next loop that touches it. No charter deviation.

## 18 Nov 2026: Amazon round 4 recorded

- What: Round 4 on the Amazon Rounds tab (Thu 12 Nov): an LRU cache worded as profiles and latest logins, solved with a map and a doubly linked list, O(1); a runnable sketch with sentinels and the follow-ups to keep. The loop summary now reads all four rounds done.
- Why: he asked to log it; every other round was already recorded.
- Charter: no deviation.

## 5 Dec 2026: progress backed up to disk

- What: every page on the study server saves every progress key (the tracker, loop answers, coding drafts, stories, Alaap) to `private/backup/` a few seconds after a change: `latest.json` and one file a day, 30 kept. A browser that holds much less than the backup (cleared data, another browser) shows a Restore bar and saves nothing until he picks. The server refuses a snapshot under half the size of the last one unless forced. The Data page's Export now carries every key and Import also reads a backup file. Local only: cut from the public build.
- Why: progress lived only in one browser's storage; clearing site data would have lost milestone 1. Milestone 1 confirmed from his export: every session done except w4c, w5b and w5c, which carry into milestone 2.
- Charter: no deviation.

## 5 Dec 2026: milestone 2 built into the tracker

- What: weeks 6 to 10 (milestone 2, Mechanism, from Mon 7 Dec): TrenTorch 01 to 08 built tests-first, maths, one mechanism question, a backend-data track (weeks 6, 8, 10) and the workflow-engine design (weeks 6 and 7), plus a Joining Amazon wildcard (wc40 to wc44: Java fundamentals, AWS building blocks, Amazon norms, Bedrock AgentCore). 25 sessions, 112 steps, 355 multiple-choice questions. Each step: its own videos and articles, a staged exercise (answer, narrower follow-up, model answer), key terms, a 0 to 5 level (multiple choice to 3, Socratic checks in chat to 4 and 5 through private/tutor-state.js). TrenTorch build steps link to the maths step that derives the idea. w4c, w5b and w5c are rebuilt as w6c, w7b and w7c and count as closed. The tracker gains milestone-aware rail, home and gate, the M2 dates, and a year fix for dates after December. Built by research, fix-up, spec and build workflows; session files in private/m2/sessions/, merged by tools/merge_m2.py.
- Why: milestone 1 is done; the Mercor onsite exposed backend data work and the workflow-engine design; he is joining an Amazon team (Java, AWS). He made the Socratic tutor the way study runs (CLAUDE.md, How to teach him).
- Charter deviations: LeetCode dropped this milestone; hours about 9 to 11 a week, his choice to keep every required resource; two side tracks and an Amazon wildcard beside the spine; milestone 1's gate folded into the refresh.
