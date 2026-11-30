# NFR Workspace: presenter guide (v7, merged proposition)

A 30-minute conversation for two buyers: the NFR business owner first, the IT strategist second. v7 merges the earlier control-platform proposition into one story: **NFR Workspace**. The deck tells it in twelve screens in four chapters; **the real NFR Workspace product is the demonstration**, shown live after screen 09. The deck carries no mock of the product. Everything on screen is synthetic and bank-neutral.

## The idea in sixty seconds (read this first)

**The idea.** Banks already have AI assistants, but each one sees a single system: the mailbox, the open file, the GRC records. An NFR question, such as which critical suppliers are deteriorating and why, needs contracts, incidents, indicators, assurance reports, controls and dependencies together, so today a professional joins them by hand. NFR Workspace connects the content of the systems each NFR role needs, prepares the answer in small steps that can be tested, and leaves the decision with a named person.

**The positioning.** The future of NFR, coordinated: one Workspace that coordinates your people, your systems and your AI where it matters, under one set of controls.

**The storyline.** Four chapters, each opened by a divider. Today's problem (01 to 04): why NFR work outgrows standalone AI and periodic reviews. The answer (05, 06): how the information flows, and the same four agents beneath every way of working. The Workspace (07 to 09, then the product): how each person is connected and profiled at first sign-in, how each step is controlled and tracked, then the product itself. Next steps (10 to 12, after the product): how it grows by module, a nimble team for the first six months, and the decision at month six. The buyer is usually the COO and the NFR business owner.

**Where the value sits.** The systems record the outcome; the work, and the exceptions that matter, happen in emails, spreadsheets and meetings around them. NFR Workspace runs the routine and brings each exception to a person with its context.

**Three messages to repeat.**

1. Standalone AI sees a slice. NFR answers need the whole picture.
2. NFR Workspace connects them for each role, in small steps that can be tested.
3. AI prepares. Professionals decide. Systems record.

**The ask.** Agree one role, one decision, representative data and the proof criteria, and qualify it in five weeks.

**Do not say.** "Replaces your GRC", "fully autonomous", "regulator ready", "built on" any named Accenture asset, or any client name or figure that has not passed claim review. Avoid absolute security and timing promises too ("no service account", "trains no model", "the same day", "day one", "proven" before it is measured): use the wording on the screens, and see docs/CLAIMS_AUDIT.md.

The live product has its own script: `docs/NFR_WORKSPACE_PRESENTER_GUIDE.md` in the `nfr-workos` repository. It is authoritative for the five acts; this guide covers the deck, the hand-off, the return and the appendix.

## Cue card (one page)

Print this. One point per screen, one sentence to say, the key to press. The detailed talk tracks follow further down.

| # | The point | Say | Key |
|---|---|---|---|
| 01 | The future of NFR, coordinated | "One Workspace coordinates your people, systems and AI where it matters. AI prepares, your people decide, every step on record." | Space |
| 02 | Questions cut across five levels | "Who asks, what, where the data lives, who helps, and how. Four questions: six askers, eight systems, five teams, four methods." | Space |
| 03 | Standalone AI sees three of eight | "Red is what no assistant sees. The answer needs all eight: the 360 view." | Space |
| 04 | Periodic reviews find change late | "Many checks still run once a year. Novalink moves its hosting; four records still say green; the notice sat in a mailbox from day 12; an outage shows it on day 110. With the Workspace: flagged on day 12." | Space |
| 05 | Your sources, integrated | "Maya asks one question. Watch the engine run: understand, check access, read 15 records, connect, calculate, explain, record. Then the answer, each claim cited." | Space (finish the run, then next); Run again replays it |
| 06 | Four agents, hand in hand | "Each does one job and hands it on: retrieval finds, process calculates, policy judges, the principal weighs the options. A person makes the final call." | Space |
| 07 | Connected at sign-in | "Your identity system says who joins, a role template sets the screen, HR sets the scope. One template, forty risk managers, each signing in to a screen shaped for the role." | Space (next template) or click a template |
| 08 | Controlled and tracked | "Six steps, each checked; the same record, four people, four views; and every record tracked, from sign-in to write-back." | Space |
| 09 | The product itself | Live product: press L. No product on your laptop: press F for the walkthrough | L or F |
| Demo | Five acts, at least act 3 | "No single assistant could answer this: 15 evidence items from six registers." | Space |
| 10 | Set up once, grow by module | "Pilots are hard to scale. Set up once with one team, then add a team at a time on the same core." | Space |
| 11 | A nimble team, six months | "A small expert team inside your bank, your role owner and process expert part-time. Five weeks to qualify, then build, then run it live and measured." | Space |
| 12 | The decision at month six | "On the evidence: which NFR teams come next, and who runs it, managed by Accenture or in-house." | Space |
| After | Questions, then the ask | Open the appendix page the buyer asks about (A, then the domain). Close with the ask: one role, one decision, one process to measure. | A, 1 to 4 |

Also useful: A (appendix index), 1 to 4 (appendix domains), M (back to the story), 0 (back to the cover), S (safe mode on a slow laptop), C (calm pace on or off).

**Pace.** The deck opens at the calm pace: every animation runs at half speed, so each screen builds slowly enough to talk over. The doorway (screen 09) keeps full speed, so the hand-off to the product stays quick. Short of time? Press C (or the gauge button in the bar) for full speed, or Space to finish a screen at once. The choice holds for the session; `?pace=normal` or `?pace=calm` in the address sets it too.

**Dividers.** Each chapter opens with a divider: say its one line and press Space. Today's problem: "Why NFR questions outgrow the tools banks use today." The answer: "How a connected AI workflow resolves these issues", then read its three pairs, each problem from chapter 1 with its answer. The Workspace: "Each person gets their own Workspace. Then we open it." The appendix has its own divider after screen 12; it is not a chapter and does not count as a screen.

**Two rules.** The core story ends with the product: after it, go to the appendix (Space from the last capture, or A) and answer questions page by page; do not walk the appendix in order. If the live product is not on your laptop, the walkthrough (F) is the demonstration; present it with confidence, it is the same product captured on the same records.

## Two editions

| Edition | Built with | Where it runs | Contents |
|---|---|---|---|
| Public | `npm run build:public` (also what GitHub Pages publishes) | The Pages site, or `npm run serve:public` on port 8190 | Fourteen screens, 28 appendix pages, the product walkthrough. No client details, no credentials, no commercial terms, no internal asset names |
| Internal | `npm run build:internal` (needs the git-ignored `internal/` folder) | Locally only: `npm run serve:internal` on port 8191 | The public edition plus internal pages and an edition badge. Never shared by link; see `internal/README.local.md` |

Use the public edition with clients unless every internal page you plan to show has passed its claim review.

## Timeboxes

| Minutes | Chapter | Screens |
|---|---|---|
| 0 to 6 | Today's problem: how the work arrives, what no assistant sees, why periodic reviews miss change | 01 to 04 |
| 6 to 10 | The answer: how the information flows, the same four agents beneath every way | 05, 06 |
| 10 to 13 | The Workspace: connected at sign-in, controlled and tracked, then the doorway | 07 to 09 |
| 13 to 21 | The live product, five acts | the product |
| 21 to 27 | Next steps: grow by module, the first six months, the decision at month six | 10 to 12 |
| 27 to 30 | Questions from the appendix, then the ask | appendix by question |

**Twenty-minute route:** 01, 02, 03, 04, 05, 06, 07 (two templates), 08, 09 and the product, 11, 12, then the ask. Screen 10 has an appendix page (S3) to open if a buyer asks.

Do not try to show every appendix domain. Open one page when a buyer asks.

## Before the meeting

### The day before

0. Get the access code for the deck from its owner. It is not written in this guide or the repository, which is public. Without the live product on your laptop, skip step 1 and present the walkthrough (F) at screen 08.
1. Start the standalone product with `Launch NFROS.cmd` (port 3200), not a development server; on the meeting morning use `Launch NFROS.cmd --reset`. The window ends with **Ready. The showcase day is clean.** `http://localhost:3200/api/health/demo` shows the same checks.
2. Rehearse the five acts once, including the write-back; then reset the demonstration so the meeting starts on a clean day.
3. Regenerate and check the fallbacks: the product walkthrough in the deck (key F), the product's screen recording, and the PDF of the deck (`npm run fallback`, then copy `artifacts/fallback/NFR-Workspace-<release>.pdf` to the desktop).
4. Keep a local clone of this repository, so the deck also runs from `npm run serve:public` without the internet.

### Thirty minutes before

| Check | How |
|---|---|
| Browser | A dedicated window or profile, notifications off, password-manager pop-ups off, no personal bookmarks or account details visible |
| Two tabs | Tab 1: the deck on the cover. Tab 2: the product on `http://localhost:3200`, reset, signed out at the sign-in screen |
| Edition | The public edition, unless an internal page has passed claim review. The internal edition shows a badge at the bottom of every screen |
| Readiness | The product's readiness check reports ready; the first question has been asked once after the reset and the demo reset again |
| Zoom and resolution | Browser zoom at 100 percent on both tabs; test the shared screen at the real resolution (1366 x 768 and up) |
| Full screen | Put the deck tab in full screen (F11). In a browser window on a 1366 x 768 laptop the smallest labels shrink to about 9.5 px; full screen keeps them above 10 px |
| Screen sharing | Share the browser window (both tabs are in it), not a single tab |
| Deck | Press `0`: everything returns to the cover. If the laptop is slow, press `S` for safe mode |
| Clicker | Page Down and Page Up move between screens |

## Keys (deck)

| Key | What it does |
|---|---|
| Right / Left, Page Down / Page Up | Next or previous screen; in the product walkthrough, next or previous capture |
| Space | Advance the scene; at its end, the next screen. On screen 05, finish the run first |
| Click Run again on screen 05 | Replay the engine for the same question |
| Click a template on screen 07 | Show that role's profile and day-one screen. Space steps to the next template |
| W | Go to Enter NFR Workspace (screen 09) |
| L | Open the live product (`http://localhost:3200/`; add `?live=<url>` to the deck address to change it) |
| F | The five acts, captured from the product |
| A | Appendix index |
| 1, 2, 3, 4 | Appendix domain: Data & Systems; Control & Assurance; Value & Economics; Delivery & Operating Model |
| M | Back to the main story |
| R | Replay the screen |
| S | Safe mode on or off |
| C | Calm pace on or off: animations at half speed (the default), or at full speed |
| Escape | Close the open panel, or go back one level (page, index, story) |
| 0 | Reset everything to the cover |
| ? | Shows the keys |
| Browser Back | From an appendix page, back to the screen that opened it |

## Opening

> "We are not here to propose another chatbot. We want to explore how the questions your risk function is asked every week can be answered as connected, controlled work, with the professional deciding."

---

## Chapter 1: today's problem

### 01 The future of NFR, coordinated

- **Remember:** this is the future way of working in NFR: one Workspace that coordinates the bank's people, systems and AI where it matters, with the decision left to a person.
- **Talk track (40 s):** "This is how NFR will work: coordinated. One Workspace for your people, from the Head of NFR to each control owner. Connected to your systems, within each user's own access. And one place for all your AI work: asking, using, running and creating, under one set of controls. On the right is the real product's Today screen for a third-party risk manager. You will use it in about ten minutes."
- **If asked "is this real?":** "Yes, it runs on this laptop on synthetic records."

### 02 NFR questions cut across roles, systems and teams.

- **Remember:** the complexity is in the levels, not in any single question. Who asks, what they ask, where the answer lives, who has to help, and how it is worked out.
- **Visual:** five rows. The screen steps through the four questions and lights what each one needs; let it run once. Click a question card to show its links again.
- **Talk track (60 s):** "Read it top down. Six people or bodies ask: the board risk committee, the COO, the regulatory change forum, internal audit, the supervisor, procurement. Four everyday questions. Each one pulls in different systems: the COO's question needs the GRC platform and the policy library; procurement's needs vendor management, incidents, the service inventory and documents. Each needs different people to help, and each is worked out a different way: mapping, a gap analysis, testing, a trend. Four questions, six askers, eight systems, five teams, four methods. And look where the work happens: the record shows the outcome, but the work, and the exceptions that matter, sit in emails, spreadsheets and meetings around it."
- **Ask the room:** "Which of these did you get this month?"
- **Deep dive:** V1 (where to start; its detail lists the nine kinds of request risk functions bring).

### 03 Standalone AI sees a slice. NFR needs the whole picture.

- **Remember:** this is the key screen of the first chapter. Each assistant sees its own slice; the NFR answer needs all eight systems. Red marks the systems missing from every assistant.
- **Visual:** the question types itself out first. The eight sources appear grey; the three that an assistant sees turn purple; then the five missing ones turn red, one by one, each marked Missing. The bars at the bottom count it: standalone AI sees three of eight, NFR Workspace fills to eight of eight, the 360 view. Let it finish before the last sentence.
- **Talk track (60 s):** "Take one question: which critical third-party services are deteriorating, and why? The answer needs eight things, and each lives in its own system: the third-party register, contracts and SLAs, incidents, risk indicators, supplier mail, assurance reports, controls and issues, service dependencies. The email assistant sees the mailbox. The document assistant sees the open file. The GRC assistant sees the GRC records. The chat assistant sees what you paste in. The five in red: no assistant sees them, so the professional joins them by hand, each time. Standalone AI gets three of eight. The answer needs eight of eight: the 360 view, which NFR Workspace brings together within the user's own access. And these systems do not stand still. Next, what one change does."
- **Business owner asks:** "So our assistant rollout was wasted?" **Answer:** "No. Each assistant helps with its own slice. The Workspace joins the slices."
- **IT strategist asks:** "Does that mean one big data lake?" **Answer:** "No. The Workspace reads through approved connections under the user's own access (D2, D6)."

### 04 Periodic reviews find change late. NFR needs it sooner.

- **Remember:** traditional methods do not keep up: reviews and questionnaires often run once a year, so the records can show last year. A third-party risk example, in two columns. One change at a critical supplier, and four records that still say what was true before. The information arrived on day 12, in a shared mailbox, but nothing joined it to the records; today the bank finds out in an outage, 98 days later.
- **Visual:** the change first: Novalink moves its hosting to Basalt Cloud. Then four records, each in its own system: on the left what the record says, all green; on the right, row by row, what is true now. Then one timeline: the notice on day 12, the outage on day 110, and the same change with NFR Workspace, flagged on day 12.
- **Talk track (60 s):** "Many third-party checks still run once a year, by review and questionnaire. Now one ordinary change at a critical supplier. Novalink moves its hosting to Basalt Cloud, a subcontractor. Look at your records. The contract says Novalink hosts the service itself. Due diligence passed in March, with no subcontractors. The risk rating is medium. The exit plan is tested and current. All green. What is true now: the hosting is subcontracted; Basalt Cloud has not been assessed; two critical services now sit on one provider; and the exit plan assumes hosting that no longer exists. Novalink did tell you, on day 12, in a notice to a shared mailbox. Nobody joined it to the contract, the rating or the exit plan. Today you find out on day 110, when an outage takes two critical services down at once. With the Workspace, the notice is read on day 12, joined to the records, and the rating is flagged for the owner."
- **If asked "is this realistic?":** "Subcontracting changes are a familiar kind of third-party change, and notices often arrive by email. The example is illustrative, on synthetic records; the pattern is the point: a record changes when someone updates it, not when the supplier changes."
- **If asked "what about regulation?":** "A change like this also leaves the register of subcontractors incomplete, and supervisors increasingly ask for that register. The same flag covers it."
- **Deep dive:** D4 (the connected NFR core).

## Chapter 2: the answer

### 05 Your sources, integrated. The latest AI prepares the answer.

- **Remember:** the answer to today's problem is one integrated data layer: the related sources, within the person's access, worked by the latest AI. Show it through one worker. Maya, the third-party risk manager of screens 07 and 08, asks one question; the engine runs in seven steps and the answer lands on Maya's screen.
- **Visual:** the question types itself into Maya's screen and Run is pressed. The engine flips out beneath and runs: understand (the approved method, six systems needed), check access (each system), read (live and cached, the records counted up to 15, each with its version), connect (the knowledge graph: Novalink and Ardent Cards on Basalt Cloud), calculate (rules score each service against the threshold; no model), explain (AI writes the why, each claim cited), record. Then the answer appears, with 15 sources cited.
- **Action:** let it run once in full (about eighteen seconds at the calm pace, nine at full speed). Space finishes it at once if you are short of time; Space again moves on. Run again replays it.
- **Talk track (60 s):** "Here is one question, end to end. Maya asks which critical third-party services are deteriorating, and why. [Run.] First the engine understands the question: it matches an approved method, which says six systems are needed. Each of them checks Maya's access. Then it reads: live queries for the exact records, a dated index for documents, fifteen records in all, each with its version. The knowledge graph links them: two critical services run on one provider, Basalt Cloud. Rules calculate the scores against the threshold; no model guesses a number. Then AI writes the why, and each claim cites its source. Everything is recorded. And Maya has the answer: three services deteriorating, Novalink leading, two on one provider. Your sources integrated, the latest AI preparing it, and Maya deciding what to do."
- **IT strategist asks:** "Where is access enforced, and what is cached?" **Answer:** "At the source, with the user's own entitlements, before anything reaches the AI. Structured records are queried live; documents and mail are indexed on change and carry their date and source (D3, D6)."
- **IT strategist asks:** "How does it know which systems to call?" **Answer:** "A known question matches an approved, versioned method that lists its sources, its calculation and where it writes. A new question is planned by AI from the approved connectors only, and becomes a method once reviewed (D3, D5)."
- **Be precise:** the engine and its seven steps are the target design, shown on synthetic records; the answer and its 15 sources match act 3 of the demonstration. "The latest AI" means current models available in the environment you approve; do not name a model or vendor as a commitment (S5).
- **Deep dives:** D3 (what travels with a question), D6 (access and audit).

### 06 Four agents work hand in hand to derive the answer.

- **Remember:** no agent works alone. Whichever way someone works (ask, use, run, create), four agents work hand in hand beneath it: each does one job, checks what it received and hands its result to the next. The retrieval agent is one of the four, not the whole answer. The more judgement, the closer the person, and the last handoff is to the person who decides.
- **Visual:** the four ways on top, all leading into one layer. In the layer the four agents, left to right, with an arrow between each: its job, what it did for the answer of screen 05, why to trust it, and what it hands on.
- **Talk track (60 s):** "That answer was not one AI. It was four agents working hand in hand. The retrieval agent found the 15 evidence items and handed them on, each with its source. The process agent ran the approved method on them and handed on three services over the threshold. The policy agent judged the change material within your rules and handed on a material change, with the rule it applied. The principal agent laid out the options for Novalink, each with its evidence, and handed them to the person who decides. Each one checks what it received. It works the same whichever way someone works: asking, using an app, running a process or creating something new."
- **If asked "why not one big model?":** "Because each step can then be tested, owned and explained on its own, and the person can see exactly which step said what (M1)."
- **Deep dives:** M1 (why small methods, not one large model), M3 (what belongs to AI, rules and people).

## Chapter 3: the Workspace

### 07 Connected at sign-in. The role sets the screen.

- **Remember:** smart profiling. A person joins: your identity system says who (sign-in, the HR record, the access group); one template per role sets the screen; HR sets the scope. The screen is shaped for the role from the first sign-in, with no screen set up by hand, and it follows HR when the person moves or leaves. It scales: one template serves every person in that role.
- **Visual:** four role templates on top, each with how many people use it. Then three steps: connected, the smart profile, their screen at sign-in. Under it: joins, moves, leaves.
- **Action:** the screen opens on the third-party risk manager template, with Maya joining. Space shows the Head of NFR, the operational risk partner and the control owner, then moves on; click a template to jump.
- **Talk track (60 s):** "How does a new person get their Workspace? Maya joins as a third-party risk manager. Your identity system already knows: single sign-on, the HR record says retail banking, the access group says third-party risk. From that, the Workspace picks the role template, scopes it to Maya's unit, the 38 retail suppliers, and masks personal data. At first sign-in, the screen is already Maya's: the menu, the supplier reviews due, the requests open. No screen set up by hand. And it scales: one template, forty risk managers, each scoped by their unit. [Click Control owner.] Three hundred control owners, one template: their own controls, no processes or agents on the menu. When someone moves or leaves, the change flows from HR and your identity system, and access ends at the source."
- **Business owner asks:** "How granular can it get?" **Answer:** "The template sets what a role sees and may do; HR attributes set the scope; sensitivity tags mask fields; delegation is time-bound. Two people with the same role see different suppliers if their units differ."
- **IT strategist asks:** "Is this role-based or attribute-based?" **Answer:** "Both: the role comes from the access group, the scope and fields from attributes and tags. Each source system's own entitlements still apply at every read (D6, D2)."
- **Be precise:** the templates, scopes and counts are the target design, shown with synthetic people.
- **Deep dives:** D6 (entitlements, provenance and audit), D2 (how the systems connect).

### 08 Each step controlled and tracked. Each person sees their part.

- **Remember:** the controls follow the person through each step of one request, every record is tracked, and each role sees only the fields it may. Three parts: the six steps with their controls, the same supplier record as four people see it, and the record trail of that one request.
- **Visual:** the six steps light up left to right, with a lock between each (encrypted in transit). Then the record, Novalink, column by column: Maya sees the service, contract value and incidents, with personal data masked; Ben sees nothing, because Novalink is not in wealth management; Sara gets totals and summaries; Tom, the control owner, sees the service and one unit's incidents only. Last, the trail: sign-in, the question, the 15 records read with their versions, what was shown, and the request written after Maya approved.
- **Talk track (75 s):** "Here is one request, end to end. Sign in: your single sign-on, two factors, one session for one person. Ask: the question carries that person's profile, and reads run with that person's rights. Retrieve: access is checked per system first, and only the fields the person may see pass on. Process: in your approved environment, with personal data masked before any model sees it. Answer: filtered for the person, each claim cited. Keep: encrypted and versioned, written back only once a person approves, and every step in the audit log. And this is what it means for one record. [Point at the columns.] Same supplier, four people: Maya sees it, with personal data masked. Ben has the same role in wealth management, so the record does not reach Ben at all. Sara sees totals. Tom sees only what the controls need. And every step leaves a record: who asked, what was read, with its version, what was shown and what was written. That trail is what your auditors and supervisors can follow."
- **IT strategist asks:** "Where does the model run, and is our data used to train it?" **Answer:** "In the environment you approve: managed, a sovereign instance or your own infrastructure (S5). The design does not use your data to train models, and the contract for your chosen route confirms it with the model provider's terms. Prompts and outputs are logged with the rest of the audit trail (D6)."
- **IT strategist asks:** "What stops the AI from seeing more than the user?" **Answer:** "The person's own entitlements are checked at the source before anything is read, and the answer is filtered again before it is shown. Automation uses service accounts only for bounded, approved tasks, and those reads are logged too (D6)."
- **Be precise:** the steps and the field rules are the target design, shown on synthetic records; how they are configured for a bank is agreed in the five weeks (S1).
- **Deep dives:** D6 (entitlements, provenance and audit), M4 (governed write-back).

### Transition into the product

> "The simplest way to see the difference is to open the working day of a third-party risk manager with a profile like Maya's. It does not start with a blank chat. It starts with the next decision."

### 09 Enter NFR Workspace (the doorway)

- **Remember:** the live product is the evidence; this screen is only the doorway, and the last screen of the core story.
- **Action:** arrive on the screen (or press W). It resolves the role and permissions, the profile from screen 08, loads the current decisions, connects the approved applications and shows **Open live Workspace (L)**. Press L or click it, or switch to the product tab.
- **If the product is unavailable:** press F for the five acts captured from the product. Say: "Here is the same working day, captured from the product." Do not apologise for the technology.

### Live demonstration: five acts (in the product)

Follow the product's guide (`docs/NFR_WORKSPACE_PRESENTER_GUIDE.md` in `nfr-workos`). Synthetic institution: Arcadia Bank AG. Six to eight minutes in all.

| Act | Takeaway | If asked how |
|---|---|---|
| 1 The Workspace feels real | The user does not start with a blank chatbot | D1 |
| 2 The next decision arrives prepared | The case, the evidence and the action arrive together | D3, M3 |
| 3 A live question, a visual answer | The question from screen 03, answered. Say: "No single assistant could answer this: the answer drew on 15 evidence items from six registers." Not prose: a governed analysis from connected records; no number came from a model | D5, D4 |
| 4 From insight to action | The professional approves; the system records | M4, D6 |
| 5 The long tail, governed | Agents cover the long tail without bypassing controls | M3 |

**Return to the deck:** switch to the deck tab, still on screen 09, and press Space. The deck goes on to chapter 4, next steps. From the product walkthrough, Space at the last capture does the same.

### Recovery during the live demonstration

| Situation | What to do |
|---|---|
| A screen is slow | Keep talking about what it will show; a second click usually lands |
| The expected state is missing | Reset the demonstration from the account menu, or switch to the deck and press F for that act |
| The product will not start | Press F in the deck and walk the five acts from the captures; or play the product's recording |
| The day shows earlier work | Account menu, **Reset demonstration**, then **Confirm reset** |
| The network is blocked | The product and the deck both run locally; nothing needs the internet after the first load |

## Chapter 4: next steps

The buyer is usually the COO and the NFR business owner: keep it on outcomes, their people's time, and the decisions they take.

### 10 From AI pilots to a Workspace that grows by module

- **Remember:** left, how many banks start with AI today; right, how the Workspace starts and grows. Set up once, with one team live in six months, then one team at a time on the same core.
- **Talk track (60 s):** "Many banks start like this: each person uses AI their own way, AI helps one step while the handoffs stay manual, and pilots often copy their own data. Pilots that struggle to scale, share or prove control. With the Workspace you set up once: identity and access, approved connectors, the connected core, controls and audit. One team goes live in the first six months, for example third-party risk. Then the next group, the operational risk partners, on the same core, and it can go live faster because the foundation is reused. Then further teams, one at a time."
- **Deep dive:** S3 (what is reused).

### 11 A nimble team of experts. Six months. One live process.

- **Remember:** a small expert team works inside the bank; the bank brings a role owner, a process expert and an IT and security contact, part-time. Three phases: qualify (weeks 1 to 5, gate Go), build and test (months 2 and 3), run live (months 4 to 6, gate Scale). What the six months aim to deliver: one live process run by their own team, value measured against their baseline, their people trained, and the evidence for the next decision.
- **Talk track (75 s):** "Here is how we bring it in. A nimble team: an engagement lead as your single point of contact, a third-party risk expert, a process and value lead, data and AI engineers and a platform engineer. From your side, part-time: a role owner who decides what good looks like, a process expert who knows today's cases and exceptions, and an IT and security contact for read access. Weeks one to five, we qualify: agree the question and the measures, baseline on your own cases, and show first findings on your data; then you decide to go. Months two and three, we build and test with your team: the role screens, the connections, the agents, on your records. Months four to six, your team runs it live, measured against the baseline, with the controls tested in operation. The aim at the end: one live process, measured value, people who can run it, and the evidence for the next decision."
- **If asked "how much of my team's time?":** "The role owner and the process expert part-time, for the workshops and the reviews at each gate; the IT and security contact for access. We give the hours per week with the scope."
- **Deep dives:** S1 (the five weeks), S2 (the six months live).

### 12 At month six, you decide: expand, and who runs it.

- **Remember:** two decisions, on the evidence: which NFR teams and tasks come next, each reusing the core; and who runs it, managed services led by Accenture or in-house maintenance after enablement, or start managed and move in-house.
- **Talk track (45 s):** "At month six you decide, on the evidence: measures against the baseline, controls tested, your team using it daily. First, expand: the operational risk partners to challenge self-assessments, control assurance to test evidence at scale, incidents and resilience, regulatory change. Each team reuses the core, the connectors and the methods. Second, who runs it: we run it as a managed service, operating, monitoring and releasing new methods to agreed service levels; or your team runs it, after enablement, with the methods, tests and runbooks handed over. You can also start managed and move in-house later."
- **Commercial model:** agreed with the client and shared separately; the internal edition has the indicative models (S8). Do not quote terms before the deal team and legal approve them.
- **Deep dives:** S4 (who owns and operates it), S5 (how to bring it in).

## After next steps: questions, then the ask

Press Space after screen 12: the appendix divider opens, with four doors, one per domain. Click a door or press 1 to 4; Space again opens the index; Escape or M returns to the story. Answer what the room asks, one page at a time:

| If they ask | Open |
|---|---|
| Who did what in that answer? | M1 (why small methods), D5 (how a question becomes a visual answer) |
| What does one change touch? | D4 (the connected NFR core) |
| When does a person step in? | M3 (AI, rules and people), M4 (governed write-back) |
| What is the value, and how is it measured? | V2 (where value comes from), V3 (unit economics) |
| How do we start, and how long does it take? | V1 (where to start), S1 (the five weeks), S2 (the six months live) |
| How do we bring it in, and who runs it? | S5 (ways to bring it in), S4 (who owns and operates it); internal edition: S8, the indicative commercial models |

**The ask.** Agree four things: the target role, the decision or process, representative data and cases, and the proof criteria at five weeks and six months. For example: the third-party risk manager, the annual review of critical suppliers, last year's files for 20 suppliers, review time and evidence completeness. Effort per week and pricing follow the five-week scope; give them separately.

## Close

> "The first step is not the universal NFR platform. It is one role, one decision and one process you can measure, with the evidence that earns the next wave."

---

## Appendix: four domains

Sorted in the order buyers ask after the product: how it works, whether it is safe, whether it is worth it, and how to start. Each page answers one question, shows one main visual, states the decision implication and its claim status, and has Index (A), Previous, Next and Main story (M). Escape goes back one level.

| Domain | Key |
|---|---|
| Data & Systems (D1 to D6) | 1 |
| Control & Assurance (M1 to M4) | 2 |
| Value & Economics (V1 to V3) | 3 |
| Delivery & Operating Model (S1 to S5) | 4 |

| Buyer question | Page | Key |
|---|---|---|
| What sits between the experience and the systems? | D1 | 1 |
| How do the systems connect? | D2 |  |
| What context travels through the Workspace? | D3 |  |
| What is the connected NFR core? | D4 |  |
| How does a question become a visual answer? | D5 |  |
| How are entitlements, provenance and audit kept? | D6 |  |
| Why small methods, not one large model? | M1 | 2 |
| How are methods evaluated and assured? | M2 |  |
| What belongs to AI, rules and people? | M3 |  |
| How does governed write-back work? | M4 |  |
| Where should we start? | V1 | 3 |
| Where does value come from? | V2 |  |
| What are the unit economics? | V3 (interactive) |  |
| What happens in the five-week qualification? | S1 | 4 |
| What happens in the six months live? | S2 |  |
| What is reusable, and what is journey-specific? | S3 |  |
| Who owns and operates it? | S4 |  |
| How can we bring this in? | S5 |  |

Also from the index: the captured live demonstration and the team page. The internal edition adds pages for internal use; see `internal/README.local.md` on the presenter machine.

## Buyer questions

### NFR business owner

- **Is this another chatbot?** No. Chat is one interaction mode. The Workspace also holds the role, case, evidence, applications, controls, decisions and recorded outcomes. You saw it start from Today, not from a chat box.
- **Are you replacing our GRC platform?** No. The authoritative systems stay in place (D1). The Workspace prepares and coordinates work across them and writes back only through approved controls (M4).
- **Which of our requests could it answer?** Some need only deterministic methods, some need a narrow model call checked against the source, and some are not yet scoped. The five-week qualification sorts them (V1, S1).
- **Can the agent change risk records?** Material changes follow a proposed action, a permission check, human approval, a governed connector and an audit receipt (act 4, M4).
- **How do we prevent uncontrolled personal agents?** Personal agents inherit existing access and begin constrained; scheduling, publication, write-back and standardisation need stronger review (M3).
- **What is the business case?** Built per case from the client baseline: capacity returned, operating benefit, run cost and payback (V3). Waiting time is not converted into headcount.
- **Why five weeks, then six months?** Five weeks qualifies one question against your data and fixes the scope at a gate; six months proves one complete process, live (S1, S2).

- **What does it cost, and how much of my team's time?** "The five weeks are a fixed, bounded scope; we price them with you once we have agreed the question. From your side: a role owner, a process expert and read access to representative records." Do not quote figures that have not been agreed with the delivery lead.
- **Why not build it ourselves, on our GRC platform and a model?** "You can get a first version quickly. But getting most outputs right is not automating most of the work: if people still check every output, nothing is saved. The effort is in the last stretch: the connections across systems, the method, the exceptions and the testing that lets you stop checking everything. That is what the five weeks proves on your data."

### IT strategist

- **What sits behind it?** The Workspace, a runtime gateway, approved execution services, the authoritative systems (D1).
- **Does it depend on a specific agent runtime or asset?** No. Execution sits behind a stable gateway contract; existing assets are candidates, validated before any commitment.
- **How is model risk assessed?** Step by step: each method has a defined input, output and error rate, so it can be tested and challenged on its own (M1, M2).
- **How do facts become charts?** Governed data services calculate; a validated insight schema chooses the chart; the model helps interpret (D5).
- **Does it widen access?** No. Identity flows to every query and action; results are filtered before the model and the screen (D6).
- **Do we need a knowledge graph?** Only for relationship and impact questions, built one journey at a time (D4).
- **Who runs it?** A named product owner, with process, control, data and platform owners and independent oversight (S4).

## Comprehension check

After one pass, a first-time viewer should be able to explain: why work arrives as a question; why a standalone assistant sees only a slice of the answer; why one change breaks the chain while the record stays green; how one button finds its systems; Ask, Use, Run and Create; the three layers; why small methods and not one large model; where professional authority remains; what the five weeks and the six months prove. Ask a business colleague and a technology colleague who did not build the deck, before explaining anything.
