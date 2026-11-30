# Claims audit (v48)

Scope: every visible line of the twelve core screens and their dividers (headlines, subtitles, scene text, takeaways), the appendix pages, and the talk tracks in `docs/PRESENTER_GUIDE.md`. The question for each line: could a COO, a CISO, a supervisor or our own legal team hold us to it, and is it true for every bank we would show it to?

**Risk levels.**

- **High:** the line could be false in a real deployment, or it reads as a security or contractual promise.
- **Medium:** an unsourced generalisation about the buyer's bank, or a promise about timing or outcome.
- **Low:** absolute wording ("every", "all", "proven") where a softer word says the same thing.

**Result.**

- 104 wording changes:
  - 26 in the deck page (headlines, subtitles, takeaways, navigation titles, divider lines);
  - 21 in the scene data;
  - 4 in the appendix;
  - 53 in the guide, most of them repeating a screen change.
- 1 contradiction between the guide and appendix D6 removed.
- 9 strong lines kept on purpose; the reasons are below.
- The softened phrases are pinned in `tests/workspace-story.spec.js` (`AUDITED`), so they cannot return to the core screens unnoticed.

## High risk: changed

| Where | Was | Why it was a risk | Now |
|---|---|---|---|
| 08 Process | Masked first; trains no model | A guarantee about model training. That depends on the model provider's terms for the chosen route, and only the contract can make it | Masked before the AI sees it |
| 08 Ask | No shared account reads data | Not true for every connector. Appendix D6 itself allows service accounts for bounded automation | Reads with the person's rights |
| 08 Retrieve | Each system checks access | Where a system cannot check per user, the Workspace applies that system's entitlements instead | Access checked per system |
| 08 Retrieve | Only permitted fields leave it | Same reason: the filter can sit after the source system | Only permitted fields pass |
| Guide 08 | "There is no service account that reads on a person's behalf (D6)" | Contradicted D6 ("Service accounts only for bounded automation") | Automation uses service accounts only for bounded, approved tasks, and those reads are logged too (D6) |
| Guide 08 | "Your data trains no model"; "Your data is not used to train any model" | The same training guarantee, said out loud | The design does not use your data to train models, and the contract for the chosen route confirms it with the model provider's terms |
| 08 headline | Every step secured and tracked. | "Secured" claims a security outcome; the screen shows the controls | Each step controlled and tracked. |
| Ch 3 divider | Each person gets their own Workspace, secured end to end. | The same outcome claim | ...with controls at every step. |
| 09 takeaway | The live product: the proof behind every screen so far | Screens 05, 07 and 08 are target design, not all in the product | The live product on synthetic data: the core of the story, at work |
| 11 team | Engagement lead: Accountable to the COO for the outcome | Outcome accountability is a contract term | Single point of contact for the COO |

## Medium risk: changed

| Where | Was | Why | Now |
|---|---|---|---|
| 02 headline, takeaway | Every NFR question cuts across roles, systems and teams | Not every question does | NFR questions cut across roles, systems and teams (takeaway: so much of the real work happens between them) |
| 03 headline | Standalone AI sees one system. | Some assistants search mail, files and chat together; a buyer with one would say so | Standalone AI sees a slice. |
| 03 takeaway | Each assistant sees one system ... people still join them by hand | The same point | Each assistant sees its own slice; the answer needs all eight systems |
| 04 headline | Periodic reviews miss change. NFR needs it the same day. | "Miss" is absolute; "the same day" sounds like a promise we would then have to meet | Periodic reviews find change late. NFR needs it sooner. |
| 04 subtitle | Today's checks run once a year | A statement about the buyer's own bank, which may monitor critical suppliers continuously | Many checks still run yearly. Here, Novalink moves its hosting... |
| Ch 2 divider | Periodic reviews miss change → flagged the same day | Same as 04 | Periodic reviews find change late → Read at the source, flagged early |
| 05 headline, takeaway | Every source integrated | Integrating every source is a large promise; some systems have no interface | Your sources, integrated |
| 07 headline | Connected on day one. | Timing depends on the bank's joiner process | Connected at sign-in. |
| 07 takeaway, step 3, lifecycle | Every new joiner starts with the right screen on day one; Ready the same day | Same timing promise, and "the right screen" is a quality claim | A new joiner's first sign-in opens a screen shaped for the role; Their screen, at sign-in; Ready at sign-in |
| 10 | Most banks start with pilots; Pilots that do not scale, share or prove control; Each pilot copies its own data | Unsourced statements about the market | Many banks...; Pilots that struggle to scale, share or prove control; Pilots often copy their own data |
| 10 | Goes live faster, on what is reused | An outcome promise | Can go live faster, on what is reused |
| 11, 12 | Controls proven in operation; Controls proven live | "Proven" before anything has been measured | Controls tested in operation; Controls tested live |
| 11 | What the COO and the business owner get; takeaway "one live process in six months" | Reads as a deliverable commitment | What the six months aim to deliver; takeaway starts "The plan:" |
| Guide 04 | "Subcontracting changes are among the most common third-party changes"; "supervisors now ask for" | An unsourced statistic, and a regulatory claim with no jurisdiction named | A familiar kind of third-party change, notices often arrive by email; supervisors increasingly ask for that register |
| Guide 07 | "HR tells the Workspace the same day" | Depends on the bank's HR and identity feeds | The change flows from HR and your identity system, and access ends at the source |
| Appendix V1 | Reduce the control inventory by about a third | A specific figure that could trace back to one client's brief | Reduce the size of the control inventory |
| Appendix S1, S2 | Five weeks proves fit and value; Six months proves one live process; Operate and prove control | "Proves" promises the result of the work | Tests fit and value; aims at one live process; Operate and evidence control |

## Low risk: changed

| Where | Was | Now |
|---|---|---|
| 03 | The professional joins the other five by hand, for every question; brings every system's content | ...each time; brings the systems' content |
| 06 retrieval agent | Every claim cites its source and date | Claims cite their source and date |
| 06 process agent | The same approved steps; no number is guessed | The same approved steps; rules set the numbers |
| 08 Answer | Every claim cites its source | Claims cite their source |
| 10 layers | Every NFR role works the same way; Proven methods reused | NFR roles share one way of working; Tested methods reused |
| 10 takeaway | ...on what is already proven | ...on what is already in place and tested |
| Guide | "every claim cited", "every related source", "Nothing set up by hand", fourteen screens / after screen 08 (out of date) | "each claim cited", "the related sources", "No screen set up by hand", twelve screens / after screen 09 |

## Kept on purpose

| Line | Why it stays |
|---|---|
| 05 "The latest AI prepares the answer" | The owner asked for it, and it positions rather than measures. The guide now says what it means: current models in the environment the bank approves; never name a model or vendor as a commitment |
| 08 "every record tracked" (subtitle, trail label) | The owner asked for record tracking to stand out. The screen is tagged Target design, and D6 and M2 describe the audit trail it relies on |
| 08 "Writes only once approved"; cover "Nothing is written until you commit" | Shown working in the live product (M4 is marked demonstrated) |
| Cover "AI prepares the work, your people decide, every step on record" | Also shown in the product: the five acts end in a recorded decision |
| 05 "Threshold 60; no model"; act 3 "no number came from a model" | True of the design and the product: rules calculate, AI explains |
| 04 "Day 12: the notice is read, joined to the records, the rating flagged" | Inside an example tagged Illustrative, synthetic records; the guide calls it illustrative |
| 06 "No agent works alone ... a person makes the final call" | A design principle that M3 states and M4 enforces |
| 11 headline "Six months. One live process." | The offer itself; the subtitle, takeaway and S2 frame it as a plan with gates |
| 12 "managed by Accenture, or run in-house" | Options only; terms stay out of the public deck ("agreed with you separately") |

## Still needs sign-off before client use

- **Model training.** Confirm the no-training position in the contract for the chosen route (S5), with the provider's terms attached.
- **Service accounts.** Agree with the bank's IAM team which connectors can read as the user and which need a bounded service account (D6).
- **Timings.** The five weeks and six months are a delivery plan. The deal team confirms them for each scope before they go into a proposal.
- **Template counts.** "Used by 40 / 1 / 25 / 300" are synthetic and stay that way unless a client approves its own numbers.
- **Process.** Any client figure, logo or quote still goes through the claim review in the guide's "Do not say" list.
