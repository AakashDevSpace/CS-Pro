# Study Dashboard — handoff for Claude Code

This file is the source of truth for the project. It records every decision made with Akash during planning (3–6 Dec 2026), what is built, and what comes next. Read it fully before changing anything. The earlier "Study Dashboard — Build Spec" doc on claude.ai is **out of date**; trust this file over it.

## 1. What this is

A personal study station for Akash (CS Professional, ICSI), replacing his Notion study dashboard. The goal: **one place where all studying happens**, pleasant enough to open every day, with upkeep low enough to keep using. Exam date: **1 June 2027** (all courses).

- Personal tool, not a commercial product. Don't worry about font licences etc.
- The user's NEET app **Ascension** (a single big `index.html` + JS files) is the *architectural* model only: one HTML shell, plain JS files, one state object, local save, later GitHub sync. Don't copy its NEET content, and don't name it in UI or docs. Akash can provide Ascension's `index.html` if you need to reuse code (notably typed-answer grading `gradeOne`/`tokMatch`/`normTokens`, `heartsHTML`, the freeze flow, the Cmd-K jump palette).

## 2. How to work with Akash

- **Plan one section at a time.** He answers numbered questions; ask numbered questions back. Never assume an answer that depends on how he works — ask.
- Plain language, short, mobile-friendly replies. Tie suggestions to this app's actual structure; no generic productivity advice.
- He decides; you record. When a new answer conflicts with an earlier rule, point out the conflict and propose a resolution before building.
- "Technicals later": the order is local prototype → content → sync/hosting last. Name and logo come after the prototype.

## 3. Run and test

- Open `index.html` directly in Chrome/Edge (file://). **Keep classic `<script>` tags, no ES modules** — modules don't load over file://.
- State lives in `localStorage` key `sd.state`. Reset: `localStorage.removeItem('sd.state')` in the console.
- Testing: a headless Playwright run (load, start a session, backdate `S.running.start`, stop, fill the stop sheet, visit every view, check `pageerror`/console) caught nothing at handoff. Do the same after changes, at 1440×1000 and 390×844.

## 4. Files

| File | Holds |
| --- | --- |
| `index.html` | Shell: `#side` sidebar, `#head` (Today header), `#skywrap` persistent sky iframe, `#main` view, `#pill` running-timer pill, `#tabbar` (phone), `#modal`. Defines `window.App = {}` before scripts. |
| `css/app.css` | Three themes from Ascension on CSS tokens: **Light** (Apple grey ground, white cards, blue), **Sepia** (`data-theme="paper"`, warm page, brown), **Dark**; Auto follows the system. Google Sans Flex/Google Sans, plain radii on the token scale 10/14/22 + capsule 980 (**no `corner-shape: squircle`**: it looked rough, Akash 7 Dec 2026), `.glass` for floating layers, ≤760px phone layout. **Revamped 6 Dec 2026 on Ascension's design language**: tokens `--card-line`, `--sh-1/2/3`, `--ok/bad/mark(-wash)`, `--legend-1/2/3`; capsule buttons; OMR bubbles `.bub` (`--d`, filled/half/okfill/badfill/pop); segmented control `.seg` with sliding `.seg-ind`; `.setrow` settings rows; `.adv` achievement cards; `.rvc` expandable Review cards; `.opt`/`.feedback`/`.sol` answer reveal; `.pring` score ring; entrance (`html.m-enter`) and page fade (`#main.pg-in`); `#toasts`. Size tokens `--q-size/--o-size/--prose-size` via `html[data-size]`; `html[data-motion=off]` stops motion. `.pill2` variants: bad/ok/today/skip/mk (not `.mark`, that is the brand square) |
| `js/syllabus.js` | `SYLLABUS.courses[]` → `{id, name, short, chapters[{id, n, title, seed}]}`. 121 chapters imported from Notion 5 Dec 2026. Chapter ids like `compliance-11`. `seed`: done/progress/todo |
| `js/store.js` | `S` (state), `Store.{save, today, addDays, weekday, dayOf, dstr, parse, uid, blank}`. `VERSION` + `MIGRATIONS` list |
| `js/rules.js` | `Rules.*` — every judgement (targets, Performance Days, bubbles, hearts, streak, effectiveness, Up next, pace, level). Nothing stored; all derived |
| `js/timing.js` | `Timer.{start, stop, finish, discard, editEnd, keepGoing, elapsed}`; 1-second interval calls `App.tick` and the 3-hour prompt check |
| `js/pixel.js` | Pixel-art icon set (85 icons, palette) → `window.Pixel.{svg(name), names}`; used by achievements and empty states |
| `js/app.js` | Router (`go(view, arg)`, `render()`), sidebar, phone top bar `#mtop` (level, theme, search, achievements, settings) and tab bar, all views except Learn/Practice/Review/Achievements, modals, event delegation via `data-go`, `data-act`, `data-set`. Animated gradient hearts (`heartsHTML`, warnings when one heart/red heart from deletion). Settings rows: Comfort (theme, text size `S.settings.size` s/m/l, motion `S.settings.motion` on/off), Sky, Study day (target stepper), Learn and Practice, You, Still to come. `afterRender` places segment indicators and runs count-ups (`data-count`). Shares `App.h` (incl. `toast`, `bub`), `App.VIEWS`, `App.ACT`, `App.where()`, `App.placeSeg`, `App.toast`; `App.boot()` is called from index.html after every script. index.html's head script applies theme/size/motion before paint |
| `js/study.js` + `css/study.css` | **Study page (7 Dec 2026, after Akash's Notion dashboard)**: Cover (own picture, Reposition by drag, scaled to ≤2000 px JPEG in `S.settings.study.cover/coverY`) + editable quote (`.quote`) · Classes (chapters done/total, revision and test session counts, progress) · Schedule = week view only (Sun–Sat, Today/◀▶, red today circle, chapter cards with status Planned/In progress/Revision/Completed/Not studied and days studied; "+ Plan" adds to `S.plan`) · Study Timer (no rules note) | Sessions (Notion-style table, Today/View all, edit end time today, sum and avg) · Study Analytics (each day's effectiveness for the scheduled week) · Study Performance (own picture `S.settings.study.perf` + weeks of the month: total min, effectiveness, Weekly score = hours, award Diamond 70 h / Gold 60 / Silver 45 / Bronze 34 — thresholds provisional, Notion formula unreadable). **Round 2 (7 Dec 2026):** landscape class cards with own cover per subject (`S.settings.study.covers[courseId]`); Sessions: S.no column with plain numbers, the running session shows as a live row from the moment the timer starts, footer only Sum under Minutes and "Avg Pro" under Productivity; Study Analytics = Today-so-far panel + Chart (line) / Bar toggle (`S.settings.study.chart`), caption "Effectiveness of the day · December 1st Week 6th - 12th"; award key removed. Chapter labels read "Ch 11 - Title" (dash, also `chTitle`). The floating mini player (`#pill`) is removed. Sidebar can be hidden (`S.settings.side`, `html.side-off`, button in the brand row, frosted `#sideopen` brings it back); Study uses the full width beside the sidebar (`html[data-view=study] .main`). Course page still app.js `studyCourse`. Old Study code in app.js is now unused. Rejected revamp kept in `_archive/study-revamp/`. **The unslop polish pass (quiet neutral chrome, OMR bubbles, Group 1/2 class rows) was reverted 7 Dec 2026 at Akash's request**; the polished files are kept in `_archive/study-notion-polished/` (not loaded) |
| `js/achievements.js` | **Proposed** achievement set (47, 10 families, tiers Easy→Legendary with proposed XP), all derived from `S` by `stats()`; nothing stored, no XP awarded (Section 5 still undecided). Achievements view + "nearest achievement" card on Today. `window.Ach.{evaluate, nearestCard}` |
| `js/learn.js` | Learn: home (Topic of the day with Random/Subject/Pending filters, courses, IFSCA on hold), course → chapters with read counts, chapter skeleton list (title + key point), topic page (key point, prose, Example/Case study/Case law/Section boxes, prev/next), Cases page with anchors, **pull past the end to complete** with Undo, Learn-time extras, Ctrl K jump palette (screens, chapters, topics). Router args: `learn` · `<course>` · `ch:<chapterId>` · `t:<topicId>` · `cases:<chapterId>[:<ref>]` |
| `js/practice.js` | Practice (Subject mode: scope subject/chapter, Mixed/Cloze/MCQ, 10/20/50/100, feedback each/end, hints 75/50/25 credit, Count it right; MCQ is pick-then-Check, keys A–D/1–4 and Enter; results ring + All/Wrong/Right list). **The run is an exam sheet** (7 Dec 2026, Ascension's exam layout): `html.in-exam` hides sidebar/top bar/tab bar; sticky glass `.exam-top` (End, title, progress line); `.exam-q` white sheet; right `.pal` palette (score, numbered bubbles, legend, today's 50, keys) that becomes a sheet on phone (`ppal`). `qStem` sets out numbered statements, Assertion/Reason and Match List I/II (two labelled columns) and Review (hero with per-course bar, filters show/type/sort, expandable cards — no "Answer it now" (Akash, 7 Dec 2026); buttons "Clear" (today's misses) and "Answer all"). Writes `S.attempts`, `S.review`, `days[d].mcq/mcqIds`, Practice extras. Exposes `window.Grade` (80% typed-answer grading, also used by draft compare) |
| `sky/sky.html` | Akash's Day-to-Night Sky canvas. **Keep the scene exactly as is.** Only additions: `?embed` (hides its controls, fills the frame) and `?atmosphere=` param. Today loads it with `?embed&live&atmosphere&season&weather` |
| `content/learn/index.js` | `window.LEARN = {}` plus the documented topic shape (block types p, h, list, example, casestudy, caselaw, section) |
| `content/learn/<course>.js` | Topics per chapter + `.cases`. `compliance.js` has all 16 CMADD chapters: 391 topics, 156 cases (done 6 Dec 2026) |
| `content/learn/drafting.js` | DPA. **All 14 chapters done.** Ch 11–14 written 7 Dec 2026: Ch 11 14 topics/3 cases; Ch 12 Applications, Petitions and Appeals under the Companies Act 25/16 (NCLT caveat, NCLT-3A, NCLT-12, s.58(4) appeal, s.97, CAA.2, full s.241 petition, compounding, reply to s.454 notice, WIN 2, NCLAT-1, CAA.5 drafts; notes: s.271(a) omitted for IBC, COMPAT→NCLAT 2017, IR Code, e-adjudication from 16 Sep 2024); Ch 13 Adjudications and Appeals under SEBI Laws 16/15 (reply to SEBI SCN, settlement covering letter, SAT memorandum of appeal; BNSS/BNS, Tribunal Reforms Act terms, PIT 2015 presumption); Ch 14 Appearance before other Regulatory and Quasi-judicial Authorities 16/14 (board resolution, s.432 letter of authority, Form ADJ appeal to RD, SOP fine waiver, RERA complaint; module errors corrected in-text: Essar Steel went to ArcelorMittal not JSW, Jet Airways liquidated by SC Nov 2024, Walmart–Flipkart cleared without conditions, TRAI does not grant licences/adjudicate (TDSAT), DG passes no appealable orders, HC writ is not an appeal, IPAB abolished 2021, Income-tax Act 2025 from 1 Apr 2026). (Ch 5–10 written 7 Dec 2026: Ch 5 27 topics, Ch 6 28 topics/7 cases, Ch 7 Opinion Writing 18/6, Ch 8 Contract Management 19/5, Ch 9 Judicial & Administrative Framework 24/5, Ch 10 Pleadings 34/11 with specimen plaint, written statement, s.80 and s.106 notices, execution application, SLP, revision, appeal, writ/habeas corpus, affidavits, indemnity bond, legal notice. Outdated law corrected in-text with notes: CrPC/IPC/Evidence Act → BNSS/BNS/BSA mappings, s.115 CPC proviso (b) deleted 1999, s.106 TPA 15 days since 2002, SRA 2018, Art. 361 not 360 for mandamus, summary-trial limits, Labour Codes in force 21 Nov 2025.) Ch 4, 7 Dec 2026: 33 topics, 5 case laws, full specimens: PoA, lease, leave and licence, mortgage, gift, sale, patent, ADR, employment, family arrangement, society MoA, s.138 notice and reply). Section blocks take optional `act`, `sec` ('105' → “Section 105”), `name` → heading “Section 105 — Lease defined”; old `text:'Act — s.X: …'` still parsed Draft block: `{type:'draft', title, lines[]}` with `[[…]]` = sentence needing specific detail (dim grey + underline; the part rewritten in practice), `{{…}}` = fill-in field (never compared), leading `^` centre / `>` right / `~` indent; lines starting `|` are table rows (first row of a run = header) |
| `content/learn/esg.js` | ESG (Principles and Practice). **All 20 chapters done 7–8 Dec 2026** (274 topics, 99 cases; Ch 1–15 = 209 topics, 67 cases; Ch 1–5 = 76 topics, 5 cases): Ch 1 Conceptual Framework of CG 16 topics (Foss v Harbottle); Ch 2 Legislative Framework 16 (LODR reg 4, ss.184/189/166, banks incl. Basel 2015 and RBI Apr 2021 tenure rules, PSB fit-and-proper 2019, NBFCs now under Scale-Based Regulation, IRDAI CG Regulations 2024 replacing the 2016 guidelines, insurer FDI 100% (Sabka Bima Sabki Raksha Act 2025), Stewardship Code 2020, DPE CPSE CG and CSR guidelines); Ch 3 Board Effectiveness 21/3 (composition, independence, tenure, appointment/removal, data bank, Schedule IV, lead ID, chair/CEO, evaluation, diversity, ss.165/167–169, CS and succession, RPTs s.188 and reg 23, PIT; cases Pooja Ravinder Devidasani, Sunita Palita, Har Sarup Bhasin; updates: reg 17(1D) five-yearly approval, chair/MD split voluntary 2022, Nasdaq diversity rule vacated Dec 2024, UK Code 2024, 2024 trading-plan relaxations and the 11 UPSI items added in 2025 (researched 7 Dec 2026)); Ch 4 Board Processes through SS-1 12/1 (Rule 4 VC bar omitted June 2021, revised SS-1 from 1 Apr 2024; drafts: notice of board meeting; case Usha Martin Telematics); Ch 5 Board Committees 11 (audit, NRC, SRC, CSR, RMC with 210-day gap (LODR amendment 17 May 2024), vigil mechanism, non-mandatory; draft: resolution constituting audit committee). Ch 6 is a stub (merged into Ch 3). **Ch 7–10 (7 Dec 2026):** Ch 7 Governance in Professionally Managed vs Promoter-Driven Companies 13/2 (Marico, Godrej 2024 split; HDFC Bank promoter-less since Jul 2023, L&T CMD, Tata Motors demerger 1 Oct 2025, SFIO under s.212); Ch 8 Board and Website Disclosures 14/1 (BRSR Core, reg 36 web-link letter and CG report trims of Dec 2024, s.134(3)/(5) with a DRS draft, Rule 8(5) POSH/maternity items from 14 Jul 2025, regs 46/62; Cambridge Technology compounding); Ch 9 Data Governance 15/3 (DPDP Act 2023, DPDP Rules notified 13 Nov 2025 with most duties from ~13 May 2027, GDPR; Puttaswamy, FTC v Wyndham, Airtel); Ch 10 Stakeholders Rights 18/12 (UNGPs, whistle-blowing: WBP Act 2014 not in force, PIDPIR 2004, s.177(9) + Rule 7, CARO 3(xi)(c), LODR reg 22, US/UK/EU/Canada/Australia laws with module errors corrected; witness protection under BNSS s.398, Mahender Chawla; OSH Code in force 21 Nov 2025; Bhopal; POSH Act with Vishaka and Aureliano Fernandes; attrition, gender parity (Code on Wages), incentives, supplier code draft, Infosys, PPP-MII Order). Drafts: vigil mechanism policy, supplier code of conduct. **Ch 11–15 (7 Dec 2026):** Ch 11 Business Ethics and Anti-Bribery 20/14 (four principles, codes under SOX s.406 and LODR 17(5)/26(3) with an annual-affirmation draft, FCPA 2025 enforcement pause, UK failure-to-prevent-fraud offence from 1 Sep 2025, PCA ss.7–20, Lokpal; Neeraj Dutta, Sita Soren; ACC mislabelled Ambuja in the module, Adani-owned since Sept 2022); Ch 12 ESG Integration 9/5 (IFC ESMS, Malaysia/Japan/Germany codes, UK Code 2024, ISSB, BRSR Section B with a director’s statement draft); Ch 13 Environment and Energy 16/13 (Art 48A/51A(g), updated NDC 2022, 50% non-fossil capacity crossed 2025, Jan Vishwas 2023, EC Act 2022 amendment and CCTS 2023, Green Credit Rules Oct 2023; Vellore Citizens, M.K. Ranjitsinh; environmental policy draft); Ch 14 CSR 12/1 (s.135, Rules 2014 as amended 2021, Unspent CSR Account, CSR-1, Rule 8(3) impact assessment, s.135(7) civil penalty, Schedule VII, exclusions, SDGs adopted Sept 2015 not Rio 2012; Technicolor India; drafts: board resolution on CSR policy/action plan, annual CSR report extract); Ch 15 Green Initiatives 16/11 (NCAP 131 cities, Mission LiFE, EPR rules, SUP ban, Ramsar 90+, sovereign green bonds Jan 2023, NDC wording corrected, Green Hydrogen Mission, PM Surya Ghar, E-Waste Rules 2022, incineration temperature corrected from the module’s 5000°C, European Green Deal + 2040 target and 2025 Omnibus, GRI 101/102/103 updates; Almitra Patel; water stewardship policy draft). **Ch 16–20 (8 Dec 2026):** Ch 16 Influencers of governance 10/7 (ICSI, investor associations, s.245 class action, proxy advisers under RA Regs as amended Dec 2024 and the 2020 procedural guidelines, Stewardship Code, ESG investing; SEBI ESG fund rules 2023; cases HCC, Tata Motors RPT, ITC v IiAS, Coal India/TCI, Vedanta; draft: company comments on a proxy report); Ch 17 CS as governance professional 10/3 (s.383A→ss.2(51)/203/205, reg 24A secretarial auditor term from 1 Apr 2025, TCFD disbanded Oct 2023 → IFRS S2, SBO at 10%; Barnett Hoare, Panorama, Mayank Agarwal; BEN-4 draft); Ch 18 Risk Management 16/13 (COSO ERM 2017, ISO 31000:2018, s.134(3)(n), reg 21 RMC, s.138/Rule 13 thresholds, s.143(12), RBI fraud directions 2024, CERT-In 6-hour rule, SEBI CSCRF 2024; PNB, YES Bank, Tata Steel ERM (thyssenkrupp JV dropped 2019), Marico, Infosys water, TD Bank (2024 AML plea added), GSK Cidra, Zurich, USAA, China Aviation Oil, London Whale; risk register draft); Ch 19 Sustainability Audit, ESG Rating, Emerging Mandates 15/9 (BRSR Core glide path corrected to the adopted 150/250/500/1,000 and “assessment or assurance” from Dec 2024/Mar 2025, ISSA 5000, SEBI ERP regulation 2023, EU ESG Ratings Reg from 2 Jul 2026, SEC climate rule stayed and abandoned 2025, ISSB-based rules in UK/AU/SG/HK/JP; Olympics, Sberbank, Amazon MSCI, Asian Paints, Nestlé, HDFC Bank, Tata Motors; BRSR Core assurance report draft); Ch 20 Integrated Reporting, GRI, BRSR 14/0 (<IR> Framework 2021 under IFRS Foundation, GRI 1/2/3 2021 and Sector Standards 11–14, old GRI 300 indicator list mapped to current standards, BRR→BRSR, NGRBC nine principles, BRSR Core PPP intensity; drafts: board statement of responsibility for an integrated report, GRI content index). |
| `content/practice/index.js` | `window.PRACTICE`, item shape, `PRACTICE.build(ch, clozeRows, mcqRows)`; ids permanent (append only); MCQ options reordered by a fixed per-id seed so answers spread over A–D |
| `content/practice/<course>.js` | **Removed 7 Dec 2026 (Akash: drop all practice material, focus on Learn content).** Old files kept in `_archive/practice/` (not loaded). Practice engine stays; it has no items until new practice content is asked for |
| `content/preview.html` | Read-only content check page (topics, Cases, cloze, MCQ per chapter). Not part of the app |
| `Study Material/<CODE> - …/NN - Title.pdf` | ICSI modules, 111 chapters across 6 courses, 1:1 with syllabus.js (ESG 06 is a stub: merged into Lesson 3) |
| `Study Material/_text/<course>/NN.txt` | `pdftotext -layout` extraction of every chapter (source for content work) |

Course order in the app = ICSI paper order (Akash, 6 Dec 2026): **Group 1** — 1 ESG, 2 Drafting (DPA), 3 Compliance (CMADD), 4 IFSCA (on hold); **Group 2** — 5 SMCF, 6 CRVI, 7 IBC. Content build so far: Compliance → Drafting → ESG, all three complete (ESG Ch 16–20 finished 8 Dec 2026); next course not yet confirmed (SMCF, CRVI or IBC). Compliance Ch 1 is the quality-check chapter: spot-checked against the module 6 Dec 2026 (citations, Cloudtail ₹1 lakh / 1,033 cookers, s.134(5)); Akash approved Ch 1 (6 Dec) and asked for all Compliance chapters; Ch 2 done 6 Dec; Ch 3–16 written by parallel agents from /tmp/agents/BRIEF.md and validated (validate.js) 6 Dec. CMADD is complete; Drafting is next. Known source quirks were normalised and flagged in-text ("as the module names it"). Condensed source text for each chapter: collapse whitespace of `_text/compliance/NN.txt` before reading (ESG, SMCF, CRVI, IBC; the order after Drafting isn't confirmed yet). **IFSCA is on hold** (Akash, 6 Dec 2026): no material, no content until he says so.

## 5. State shape (`S`)

```js
{ v, profile:{name}, settings:{ defaultTarget:240, performanceTarget:600, sundayPerformance:true, theme,
    sky:{atmosphere, season:'auto', weather}, practice:{feedback:'each'|'end'} },
  days:{ 'YYYY-MM-DD': { target, reduced, performance:true|false|undefined, mcq, mcqIds[] } },
  sessions:[{ id, start, end, chapterId, kind:'study'|'revision'|'test', productivity:0-10 }], plan:[{ id, day, chapterId }],
  running:{ id, start, chapterId, prompt:null|'asked'|'ok'|'timeout', askedAt } | null,
  chapters:{ [chapterId]:{done} }, topics:{ [topicId]:{readAt} }, review:{ [qid]:{added, wrong, from} },
  attempts:[], extras:{ [day]:{learn, practice} }, xp, ach:{}, lastChapter, startedOn }
```
Keep sessions/attempts/review keyed by id (sync will merge by id).

## 6. Decided rules (do not change without asking)

### Day, timer, sessions
- **Default target 4 h** (adjustable in Settings; changes apply from the next day). Raise today any time.
- **Lowering:** max **2 days per calendar month**, floor **2 h**, renews monthly. Allowed any time until midnight. **Not on Performance Days.**
- One session at a time; start records start time, stop records end. **Sessions < 20 min are discarded.**
- **No pause.** A break = stop + new session.
- **3-hour prompt:** only when a *single* session passes 3 h. No answer in 10 min → session ends **at the 3 h mark**. (Implemented, including the app-was-closed case.)
- **End-time edit:** today's sessions only, either direction; never past now, never into the next session, never under 20 min. No past-day edits, no manual backfill.
- A session belongs entirely to the **day it started** (no midnight split). Times are IST.
- **Stop sheet:** subject → chapter (prefilled from Up next/last chapter) → type → **productivity 0–10, required every session**.
- **Session type:** Study by default; **Revision automatically once the chapter is marked done** (in Study); **Test** selectable manually.
- Start either from Up next, from Study → chapter, or "start now, pick chapter later".
- **Up next:** last chapter if not done; else next not-done chapter in the same subject; follows the subject of the latest session.

### Bubbles and days
- **Bubble 1:** day's study target met (a marked Performance Day that falls short is judged on its base 4 h target).
- **Bubble 2:** **50 questions** answered (PYQ MCQs, cloze and subject MCQs all count) **and** that day's missed questions cleared in Review (only that day's, not the old backlog). Either order.
- Full day = 2 bubbles, half day = 1, blank = 0. **Streak:** half and full days keep it.

### Performance Days
- **10 h.** Every **Sunday is a Performance Day by default**, with per-Sunday exclusion (falls back to 4 h). Any other day can be marked. A day that reaches 10 h **becomes one automatically**, marked or not.
- Marking/unmarking only before the day's first session (prevents gaming). Marking only changes which countdown the timer shows.
- **Weeks run Sunday–Saturday** and belong to the **month their Sunday falls in**; each month settles its own activity (a week's check happens at its Saturday or the month's last day, whichever is first).
- Monthly requirement = **number of Sundays in the month (4 or 5)**. Checked **weekly at end of Saturday**: a week with no Performance Day costs **1 purple heart**.
- **Win back:** a later week in the same month with **2 Performance Days** restores 1 heart. Max **4** won back **per month** (Akash, 6 Dec 2026), only hearts lost to Performance weeks, never red hearts.

### Hearts and freeze
- 5 hearts per month. **Half day = 1 purple heart lost. Blank day = red heart.**
- **All 5 lost, or 3 red hearts → all progress deleted** (sessions, streak, XP, achievements, review, history; syllabus, content and settings stay), **including the synced copy**. Unlock only with the **master password**.
- Master password is never stored; store a **salted hash** (Akash said SHA-256 + salt; PBKDF2 was suggested, not yet confirmed). No lock screen on opening the app. No backups (they'd contradict deletion).
- *Not built yet* — `Rules.hearts().frozen` is computed but nothing acts on it.

### Effectiveness (from his Notion system)
- **Day effectiveness = (hours studied ÷ day's target) × (time-weighted avg productivity ÷ 9).** Avg 9 at target = 100%. **Not capped** (110%, 115% encourage more).
- Week effectiveness = average of its days, shown per week in Study Performance.
- **Weekly score (Akash, 7 Dec 2026):** week target = 6 normal days × 4 h + 1 default Performance Day (Sunday) × 10 h = **34 h = 100%, not capped**. **Month target** = sum of its days on the same default rule (4 × 34 h + the 29th/30th/31st at 4 h, or 10 h if one is a Sunday). Shown in Study Performance (week score % and a month bar).

### Extras (outside the 4 h)
- Learn time counts only while inside a chapter (topic list or topic page). Practice time counts only while a question is on screen in a running set. **No idle timeout.** Shown as extras on Today. *Not built yet.*

### Learn
- Subject → chapter → topic list. Each topic row shows the **key point ("80/20"): one or two dense sentences max**. Tap → full explanation, **400–600 words or as long as needed**.
- Boxes inside topics: **Example** (full, green border), **Case Law** (short, **light blue** — Akash, Drafting brief 6 Dec 2026, replacing deep ocean blue), **Case Study** (short, teal for now so it stays distinct from Case Law — confirm), **Drafts and formats** (border `#0B1D39`; in Dark a lifted navy so it shows; *Unmask* → *Practise: rewrite it* turns grey parts into fields → *Compare with the model* scores key-word match, names/addresses/dates/signatures/witnesses not compared), **Section** (**premium purple gradient**). Full Case Studies and Case Laws collected in a **Cases** section at the end of each chapter.
- **Read tracking:** scroll to the end; the scroll must come to rest at the bottom (≈0.3 s, so momentum from a long scroll never counts), **reverted 7 Dec 2026 to the original**: scrolling into the pull space under the topic fills a ring; reaching the page end completes it (with an undo badge). Chapters show "12 of 18 topics read".
- **Reading panel (replaced the centre peek, Akash 7 Dec 2026):** tapping a topic makes the tapped row grow into a full-page reading panel (`.topic.panel`, View Transition `topic-panel`, CSS fallback). Opened from Practice/Review/Today, its back link says "Back to the question"/"Back" and returns there; the running set stays in memory. Route `learn` · `t:<id>`.
- **Highlights:** generated, not authored: up to 2–5 sentences closest to the key point (one per block) plus time limits, amounts, ages, percentages. Tap one to remove it (stored in `S.hl[topicId]`), "Restore" brings them back; global on/off in `S.settings.learn.hl`.
- **Drafts:** click any grey part (or "Practise: rewrite it") and every grey part becomes a blank ruled line to type on — no placeholder guidance (Akash, 7 Dec 2026). Content must read as professional documents: real tables, proper letterheads and signature blocks, no meta notes.
- **Topic of the day:** teaser on Today (opens in Learn); filter random / specific subject / pending chapters.
- **Search** across topics via the Ctrl K jump palette. No flag button.
- **Content: AI-written only, from the ICSI module PDFs Akash sends**, one course at a time, Compliance first. Build the first chapter, have him check quality, then scale.

### Practice
- **PYQ mode:** MCQs from past papers + one-word/short-phrase questions the AI extracts from the **ICSI guideline answers** (PDFs). Typed answers marked at **80% similarity** (reuse Ascension's grading).
- **Question style (Akash, 7 Dec 2026): "as if ICSI itself made it".** MCQs in ICSI formats — direct ("Under section … which of the following…"), statement-based ("Consider the following statements: 1… 2… Which is/are correct?" with 1 only / 2 only / Both / Neither), Assertion (A)–Reason (R) with the four standard options, Match List I with List II (P–S / 1–4 codes), sequence, and short case scenarios. Distractors are plausible law (near sections, sibling instruments), never jokes. No references to "the module", "the specimen" or "the printer example". Cloze sentences read like the statute or a textbook line, one blank. In `PRACTICE.build`, A–R and 1-only/2-only/Both/Neither sets keep their printed order (the author sets the answer index); other options are shuffled. Stems use `
` to put statements and lists on their own lines. **DPA Ch 1 rewritten this way (110 cloze + 100 MCQ) for Akash's check; the other chapters still use the old style.**
- **Subject mode:** **cloze cards and MCQs from Learn topics — minimum 100 cloze + 100 MCQs per chapter**, no maximum (~24k items overall). Write both from the same facts; MCQ wrong options from related facts in the same chapter. Cloze: word or sentence; **80% match**.
- Sets can **mix** cloze and MCQ. Scope: chosen subject or chapter(s). **Set sizes fixed: 10 / 20 / 50 / 100.**
- Feedback **after each question (default) or at the end** (setting).
- **Hints** behind a button on the card, tap-by-tap. One word: first letter → word (letter) count → first and last letter. Phrase/sentence: number of words. **Hints reduce accuracy** (1 hint 75%, 2 → 50%, 3 → 25% credit; still counts toward the 50 — confirmed 6 Dec 2026).
- **"Count it, right"** overrides a miss (counts as correct).
- **Feedback shows why:** after every answer (and on the results screen) the correct answer plus the closest sentence from the linked Learn topic (answer words marked), with "Read the topic" opening the peek. Falls back to the key point when no sentence matches well.
- Misses (both modes) go to **Review**; one correct answer clears (as Ascension). **Accuracy per chapter** shown in Study.
- **Real Test:** deferred, no placeholder.

### Sky panel
- Kept exactly as Akash built it. Its settings (atmosphere, season, weather) live in Settings → General. Season "auto" maps Indian months (Dec–Feb winter, Mar spring, Apr–Sep summer, Oct–Nov autumn).
- Known quirks (left as is on his instruction): sun arc fixed 6:00–18:00, the moon always a crescent, it draws continuously, pink hearts on tapped pets.

### Design
- Apple HIG feel, **Google Sans**, Ascension's plain rounded corners (no squircle), **liquid/frosted glass on floating layers only** (timer pill, modals, phone tab bar), solid surfaces for content. Warm Ascension-like palette. Personal and home-like: greeting by name, calm language, quiet chime/glow on day complete, no guilt badges.
- Layout like Ascension: sidebar (Today, Study, Learn, Practice, Review | Achievements, Settings; footer with bubbles, today's minutes, level/XP); phone → bottom tab bar.

## 7. Built vs. not built

**Working:** Learn (all of §6 Learn except XP for topics), themes (Light/Sepia/Dark/Auto), Ctrl K jump, Learn time on Today's study card, Today (header, hearts, sky, stats, Up next card + countdown ring, Today's sheet with both bubbles, Lower/Raise/Performance Day, sessions list with end edit), timer + stop sheet + 3 h prompt, Study (courses → chapters, mark done, minutes by type, month calendar with effectiveness and week effectiveness, pace), Settings (name, theme, sky, default target, Sunday Performance), phone layout.

**Shells / not built:**
1. ~~Learn screens~~ — built 6 Dec 2026, tested on Compliance Ch 1. Case Study box uses teal provisionally (question 5 below still open).
2. ~~Practice engine~~ — Subject mode built 6 Dec 2026 (js/practice.js). PYQ mode waits for past papers.
3. ~~Review tab~~ — built 6 Dec 2026.
4. ~~Extras~~ — Learn and Practice time both counted.
5. Achievements and XP — **Section 5 not decided** (see §8). Achievements page and cards are built as a visible *proposal* (js/achievements.js, derived only); `S.xp` is never awarded yet.
6. Freeze: progress deletion + master-password unlock (salted hash).
7. ~~Ctrl K jump palette~~ — built (screens, chapters, topics).
8. ~~Practice view controls~~ — wired.
9. GitHub sync (merge sessions/attempts/review by id; running session shared across devices; deletion must wipe the remote copy) and hosting — last stage.
10. Name and logo — after the prototype.

**Sidebar:** Achievements and Settings now sit at the bottom of the nav, above the footer (6 Dec 2026).

**Small cleanups noticed:** `Rules.canLower` has a redundant final `if`; phone stat cards are cramped in two columns; the sidebar background ends at the viewport on very long pages (sticky); the hidden sky iframe keeps animating when off Today (consider pausing it via `postMessage` or clearing `src`).

**7 Dec 2026 changes:** Learn renders section refs in notes as "Sec 23"/"Secs"/"Reg 23" at display time (`refs()` in learn.js; box headings keep "Section 46 — …"; drafts untouched). New block types `regulation` (indigo, heading "Regulation 23 — name"), `form`, `notification` (orange: by, no, date, title) — gathered per chapter on route `refs:<chapterId>` ("Regulations, forms and notifications"). Achievements: set emptied (old list parked as `PARKED` in achievements.js), panel layout kept. Study order (Akash, from his Notion dashboard): Subjects → Calendar (Month/Week toggle, scheduler chips ▸ first session of a chapter, ✓ `S.chapters[id].doneAt` set when marked done) → Timer | Time Tracker (last 14 days) → Day’s effectiveness in Week view / Weekly effectiveness in Month view. `sectionParse` turns plain-text section blocks ("Regulation 9, SEBI (LODR) Regulations, 2015: …", "SEBI circular …: …") into headed Section/Regulation/notification boxes. Pull hint text removed. Google Sans everywhere.

## 8. Open questions to ask next (Section 5 onwards)

1. **XP table** (**confirmed, no change**, 6 Dec 2026; not yet awarded in code): full day 50 + 5/streak day (bonus cap 100) · half day 15 · Performance Day 75 · chapter done 40 · topic completed 5 · practice correct without hints 1 · Review cleared 2 · achievements by tier Easy 10 / Moderate 25 / Hard 50 / Elite 100 / Legendary 250. Level = ⌊√(XP/80)⌋+1. Akash said "change it according to this system" — get his confirmation of numbers.
2. **Achievement families** (proposed, ~80–100, all CS-specific): Streak, Hours, Performance, Effectiveness, Syllabus, Learn, Practice, Review, Hearts, Habits. Add/remove? — *later (Akash, 6 Dec 2026)*
3. Unlock moment: quiet toast, or bigger for higher tiers? — *later (Akash, 6 Dec 2026)*
4. Do levels unlock anything (sky themes, accents)? — *later (Akash, 6 Dec 2026)*
5. ~~Case Study box colour~~ — light blue (6 Dec 2026).
6. ~~Hint credit~~ — 75/50/25 confirmed.
7. ~~Win-back cap~~ — 4 per month.
8. Password hashing: plain salted SHA-256 or PBKDF2. — *later, probably the last thing*
9. ~~Course order~~ — paper order (see §4). Chapter 4 of Drafting waits for Akash.

## 9. Content pipeline (when PDFs arrive)

1. PDFs for all 6 courses (not IFSCA) are in `Study Material/`; text already extracted to `Study Material/_text/`. Fix obvious misprints in the module (e.g. s.264(2) for s.164(2)) silently or note them in the text.
2. Write topics into `content/learn/<course>.js` following the shape in `content/learn/index.js`, plus the chapter's Cases.
3. Generate cloze cards and MCQs into `content/practice/<course>.js` (≥100 + ≥100 per chapter), each linked to its topic and chapter.
4. **Stop after the first chapter for his quality check** before doing the rest.
5. PYQs: from the past-paper PDFs and guideline answers → `content/practice/pyq.js` with paper, year, chapter tags.
