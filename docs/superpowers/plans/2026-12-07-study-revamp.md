# Study Page Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild every component of the Study page (header, subjects, calendar, study timer, Time Tracker, effectiveness) so it feels premium and spacious, keeping Today's quick timer exactly as it is.

**Architecture:** Study moves out of `js/app.js` into its own `js/study.js` (same pattern as `learn.js`/`practice.js`: an IIFE that registers `App.VIEWS.study` and `App.ACT[...]`), with its styles in a new `css/study.css` scoped under `.study`. Today keeps `timerCard()` in `app.js` untouched; Study gets a new, separate `studyTimer()` component. No rule, state shape or Timer behaviour changes. Only presentation and layout change.

**Tech Stack:** Plain JS (classic `<script>`, no modules), CSS custom properties from `css/app.css`, Google Sans, headless Playwright for checks.

**Spec:** Akash's requests of 7 Dec 2026 (this conversation) and CLAUDE.md §6 (rules) and §6 Design.

## Global Constraints

- Classic `<script>` tags only; must work over `file://`.
- Section order on Study is fixed: **1 Subjects → 2 Calendar → 3 Timer | Time Tracker → 4 Day's effectiveness (Week view) / Weekly effectiveness (Month view)**.
- **Today's timer (`timerCard()` in `js/app.js`) is not touched.** Study gets its own timer.
- Timer rules unchanged: **no pause**; one session at a time; sessions < 20 min discarded; stop opens the existing stop sheet (`App.stopSheet`); "Start, pick chapter later" stays.
- Google Sans everywhere (`var(--font)`); radii only from the token scale 10/14/22 + capsule 980; no `corner-shape: squircle`.
- Glass (`.glass`) only on floating layers; Study cards are solid surfaces.
- All three themes (Light, Sepia `data-theme="paper"`, Dark) and `html[data-motion=off]` must look right.
- Calm language, no guilt badges; never name the old NEET app.
- Must work at 1440×1000 and 390×844.

## Design system for Study (decided here; every task uses these)

| Token (in `css/study.css`, on `.study`) | Value |
|---|---|
| `--st-gap` (between sections) | 40px desktop / 28px phone |
| `--st-pad` (card padding) | 28px 32px desktop / 20px phone |
| `--st-radius` | 22px (cards), 14px (inner tiles), 10px (chips) |
| Section heading `.st-h2` | 22px / 600 / -0.02em, with 13px muted caption under it |
| Eyebrow `.st-eyebrow` | 11.5px / 600 / .12em uppercase, `var(--tertiary)` |
| Big number `.st-num` | 44px / 500 / -0.03em tabular-nums |
| Page max width | 1180px, centred |
| Hairline | `1px solid var(--card-line)`; no heavy borders |
| Shadows | `var(--sh-1)` at rest, `var(--sh-2)` on hover; 180ms `var(--ease)` lift of 2px |

## Review Focus

1. **A running session when Study opens** → the study timer shows the running chapter and live elapsed time, and Stop opens the stop sheet; the Start buttons are hidden.
2. **No sessions at all (new user)** → every section shows a calm empty state, with no "NaN", "0/0" or empty tables.
3. **Week that crosses a month (e.g. 29 Nov – 5 Dec)** → the Week view shows all 7 days, and its Day's effectiveness uses the same 7 days.
4. **Phone 390px** → no horizontal scroll anywhere; the week view stacks; the tracker table becomes cards.
5. **Dark and Sepia themes** → every new surface uses tokens, with no hard-coded white or black.

---

### Task 1: Move Study into its own module and add the check harness

**Files:**
- Create: `js/study.js`, `css/study.css`, `tests/study-check.js`
- Modify: `js/app.js` (remove `VIEWS.study`, `studyCourse`, `timeTracker`, `cal`, `schedule`, `chip`, `dayCls`, `calendar`, `sundaysOf`, `weeklyEffectiveness`, `dayEffectiveness`, `monthSummary`, the `cal-*` ACT handlers; **keep** `timerCard`, `courseMinutes`, `chapterMinutes` and expose the last two on `App.h`)
- Modify: `index.html` (add `<link rel="stylesheet" href="css/study.css">` after app.css; `<script src="js/study.js">` after `js/learn.js`)

**Interfaces:**
- Produces: `App.VIEWS.study(arg)`; `window.Study = { cal }`, where `cal = { mode:'month'|'week', anchor:'YYYY-MM-DD' }`; `App.h.courseMinutes(course)` and `App.h.chapterMinutes(id, kind?)` (both return minutes as a number).
- Produces: `tests/study-check.js`, run as `node tests/study-check.js [--case=name]`. It serves the folder, opens `index.html` in Playwright at 1440×1000 and 390×844, seeds `S` through `page.evaluate`, collects `pageerror` and console errors, and exits non-zero on any failed `check(name, bool)`.

- [ ] **Step 1: Write the harness with its first check, `study-renders`.** Call `App.go('study')` and assert:
  - `#main .study` exists;
  - the sections appear in this order: `[data-st="subjects"]`, `[data-st="calendar"]`, `[data-st="focus"]`, `[data-st="effectiveness"]`;
  - there are 0 page errors.
- [ ] **Step 2: Run** `node tests/study-check.js --case=study-renders`. Expected: FAIL, because `.study` is not found.
- [ ] **Step 3: Move the code into `js/study.js`.** Wrap the page in `<div class="study">…</div>` and put a `data-st` attribute on each section. The visuals stay the same for now.
- [ ] **Step 4: Run the check again.** Expected: PASS. Also open Today and confirm the quick timer is unchanged by checking that `timerCard` output is byte-identical (the harness snapshots `#main .qcard.primary` innerHTML before and after).
- [ ] **Step 5: Save a backup** of `js/app.js` to `_archive/app.pre-study-revamp.js`, since the folder is not a git repo.

### Task 2: Page header and Subjects

**Files:** Modify `js/study.js` (`header()`, `subjects()`) and `css/study.css`.

**Interfaces:** Consumes `R.pace()`, `App.h.courseMinutes`. Produces `header(): string` and `subjects(): string`.

Design:
- **Header.** An eyebrow ("Study · 176 days to 1 June 2027"), then an H1 "Study". On the right, three stat pills: **Chapters left**, **Days a chapter**, **This week** (hours).
- **Subjects** is a 3-column grid (2 on tablet, 1 on phone). Each card has:
  - the course short code as a 40px coloured monogram tile;
  - the name at 17px/600;
  - a thin 6px progress bar;
  - a footer row "9 of 16 chapters · 12h 40m".
- **Group 1 and Group 2 headings** above their cards, in ICSI paper order.
- **IFSCA** shows a quiet "On hold" pill and no bar.
- Hover lifts the card by 2px.

- [ ] **Step 1: Add check `subjects`.**
  - 7 `.st-subject` cards.
  - Two `.st-group` headings whose text contains "Group 1" and "Group 2".
  - The IFSCA card contains "On hold".
  - At 390px, `document.documentElement.scrollWidth <= 390`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement `header()` and `subjects()` with their styles.**
- [ ] **Step 4: Run it.** Expected: PASS.

### Task 3: Calendar revamp (Month and Week, with the scheduler)

**Files:** Modify `js/study.js` (`calendar()`, `monthGrid()`, `weekBoard()`, `schedule()`) and `css/study.css`.

**Interfaces:** Consumes `Study.cal`, `R.sessionsOn`, `R.effectiveness`, `R.dayClass`, `R.isPerformanceDay`, `R.judged`, `S.chapters[id].doneAt`. Produces `schedule(): { [date]: Array<{k:'start'|'end', lab, title}> }` (same shape as today).

Design:
- **Toolbar:**
  - left: title (e.g. "December 2026");
  - centre: ‹ Today ›;
  - right: a Month | Week segmented control (`.seg`).
- **Month grid:**
  - cells at least 96px tall (desktop);
  - date at the top-left in 13px;
  - an effectiveness % badge at the top-right;
  - up to 3 scheduler chips (▸ started, ✓ finished) and "+N more";
  - the day state shows as a 3px bottom bar (full = accent, half = half-width accent, blank = red hatch), not a full-cell fill;
  - Performance Day is a small purple dot by the date;
  - today gets an accent ring;
  - days outside the month are dimmed and show their dates (Notion-like).
- **Week board:**
  - 7 columns with header "Mon 7" and the day's hours;
  - session blocks positioned on a 06:00–24:00 time axis (top = start, height = duration, min 28px), coloured by kind (study = accent, revision = teal, test = orange);
  - scheduler chips pinned above the axis;
  - a now-line on today.
  - On phone: a vertical list of days.
- **Legend** at the bottom in one quiet row.

- [ ] **Step 1: Add check `calendar-month`.**
  - Seed sessions on 3 days and set `doneAt` on one chapter.
  - Assert `.st-cell` count is a multiple of 7.
  - The today cell has `.is-today`.
  - `.sch.start` and `.sch.end` both appear.
  - A cell with 4 schedule items shows "+1 more".
- [ ] **Step 2: Add check `calendar-week`.**
  - Click Week. Assert 7 `.st-wcol`.
  - A session from 09:00 to 11:30 has a block with `style.top` matching (9−6)/18 of the axis and height matching 2.5/18.
  - Set anchor `2026-12-01`: the 7 columns run 29 Nov to 5 Dec.
- [ ] **Step 3: Run both checks.** Expected: FAIL.
- [ ] **Step 4: Implement the calendar.**
- [ ] **Step 5: Run both checks.** Expected: PASS at 1440 and 390.

### Task 4: Study timer (new; Today's quick timer stays)

**Files:** Modify `js/study.js` (`studyTimer()`, live tick hook) and `css/study.css`.

**Interfaces:**
- Consumes: `Timer.start(chId|null)`, `Timer.stop()`, `Timer.elapsed()` (ms), `R.minutesOn(d)`, `R.timerTarget(d)`, `R.upNext()`, `R.kindFor(id)`, `R.sessionsOn(d)`.
- Produces: `studyTimer(): string`. Live updates go through the existing `App.tick` by adding `data-live` hooks: `elapsed`, `mins`, `left`, plus a new `data-live="st-day"` handled in study.js via `App.onTick` (add `App.onTick = []` in app.js, called from `App.tick`).

Design (left half of the Focus row):
- **Big digital clock** at 64px, tabular. Idle, it shows the time left in today's target; running, it shows the elapsed session time.
- **Chapter picker** under the clock: a course `<select>` and a chapter `<select>`, prefilled from Up next. Disabled while running; it then shows "Ch 3 · title · Started 9:40".
- **Type**, read-only: Study, or Revision if the chapter is done (follows `R.kindFor`).
- **Primary capsule button:** Start / Stop. Secondary link: "Start, pick chapter later".
- **Day strip:** a horizontal 06:00–24:00 bar with today's sessions as segments and the running one pulsing (static when motion is off), plus a target marker. Caption "2h 10m of 4h 00m".
- **Note "Breaks: stop and start a new session."** No pause control.

- [ ] **Step 1: Add check `timer-idle`.**
  - No running session. `.st-timer .st-clock` text matches `/^\d+h \d{2}m$|Target met/`.
  - The Start button has `data-act="st-start"`.
  - The chapter select's value equals `R.upNext()`.
- [ ] **Step 2: Add check `timer-running`.**
  - Click Start, backdate `S.running.start` by 25 min, wait 1.2 s.
  - `.st-clock` text matches `/^0?0:2[5-6]:\d{2}$/`.
  - The selects are disabled.
  - Clicking Stop opens `#modal.open` containing "Session done".
- [ ] **Step 3: Add check `today-untouched`.** Today's `.qcard.primary` innerHTML equals the snapshot from Task 1.
- [ ] **Step 4: Run the three checks.** Expected: FAIL (except today-untouched).
- [ ] **Step 5: Implement `studyTimer()` and the `st-start` ACT,** which reads the selected chapter and calls `Timer.start`. Then add `App.onTick`.
- [ ] **Step 6: Run the checks.** Expected: all PASS.

### Task 5: Time Tracker revamp

**Files:** Modify `js/study.js` (`tracker()`) and `css/study.css`.

**Interfaces:** Consumes `S.sessions`, `R.sessionsOn`, `R.effectiveness`. Produces `tracker(): string`.

Design (right half of the Focus row, same height as the timer):
- **Header:** "Time Tracker", a range switch **7 days | 14 days | 30 days** (`Study.trackRange`, default 14), and the total for the range.
- **Table** with columns Time · Chapter · Type · Duration · Productivity:
  - a sticky header;
  - day group rows show the date, total and effectiveness;
  - productivity is a 10-dot meter, not "8/10";
  - rows are 52px tall with generous padding;
  - the body scrolls inside the card (max-height matches the timer).
- **On phone,** each session becomes a card row: two lines, chapter on top, time · type · duration below.
- **Empty state:** an icon and "Your sessions will appear here."

- [ ] **Step 1: Add check `tracker`.**
  - Seed 5 sessions over 9 days.
  - The 7-day range shows only sessions within 7 days.
  - Group rows are in descending date order.
  - The `.st-prod` meter of a productivity-8 row has 8 `.on` dots.
  - The empty state appears when `S.sessions=[]`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement `tracker()`.**
- [ ] **Step 4: Run it.** Expected: PASS.

### Task 6: Effectiveness section (Day's in Week view, Weekly in Month view)

**Files:** Modify `js/study.js` (`effectiveness()`) and `css/study.css`.

**Interfaces:** Consumes `Study.cal`, `R.effectiveness`, `R.weekEffectiveness(sunday)`. Produces `effectiveness(): string`.

Design:
- A **vertical bar chart** (not thin progress lines): one bar per day (Week view) or per week (Month view).
- The y-axis runs 0–120%, with a dashed **100% line** labelled "Target".
- Bars at or above 100% are green; below it they are accent; a day with no sessions is a short grey stub labelled "–".
- The value sits above each bar.
- **A summary on the left:** a big average number (`.st-num`), "average this week/month", and "Best: Tue 112%".
- Hovering a bar shows a tooltip with hours ÷ target and average productivity.

- [ ] **Step 1: Add check `effectiveness`.**
  - In Week view there are 7 `.st-bar` elements, and heading text includes "Day’s effectiveness".
  - In Month view the `.st-bar` count equals the number of Sundays in the month up to today, and the heading includes "Weekly effectiveness".
  - A seeded 110% day has `.st-bar.ok`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement `effectiveness()`.**
- [ ] **Step 4: Run it.** Expected: PASS.

### Task 7: Course detail page (Study → subject)

**Files:** Modify `js/study.js` (`courseView(id)`) and `css/study.css`.

**Interfaces:** Consumes `App.h.chapterMinutes`, `Practice.accuracy`, the `done` and `start` ACTs from app.js (unchanged).

Design:
- A header with the monogram, the name, a progress ring and "9 of 16 done · 12h 40m".
- Chapters as roomy rows (64px):
  - number badge, then title;
  - a mini stacked bar of Study, Revision and Test minutes;
  - started and finished dates from the schedule;
  - a Done toggle as a `.chk` pill;
  - a Study/Revise button.
- On phone the stats wrap under the title.

- [ ] **Step 1: Add check `course-view`.**
  - `App.go('study','compliance')` gives 16 `.st-chrow` rows.
  - Clicking Mark done on row 1 adds `.done` and sets `S.chapters['compliance-01'].doneAt === Store.today()`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement `courseView`.**
- [ ] **Step 4: Run it.** Expected: PASS.

### Task 8: Themes, motion, phone polish and the full sweep

**Files:** Modify `css/study.css`, `CLAUDE.md` (§4 file table: `js/study.js` and `css/study.css`; §7 note).

- [ ] **Step 1: Add check `themes`.**
  - For each of `light`, `paper` and `dark`, render Study and assert no element inside `.study` has a computed `background-color` of `rgb(255, 255, 255)` in dark mode.
  - With `data-motion=off`, `.st-run` has `animation-name: none`.
- [ ] **Step 2: Add check `sweep`.**
  - Visit every view (today, study, a course page, learn, practice, review, achievements, settings) at both sizes.
  - 0 page errors.
  - `scrollWidth` is at most the viewport width.
- [ ] **Step 3: Run** `node tests/study-check.js` (all checks). Expected: all PASS.
- [ ] **Step 4: Take screenshots** of Study (Month and Week) at both sizes into the scratchpad for Akash, and update CLAUDE.md.
