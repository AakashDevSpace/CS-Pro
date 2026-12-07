# Study Dashboard — base framework

Open `index.html` in Chrome or Edge. Everything runs locally; progress is saved in the browser.

## Files

| File | Holds |
| --- | --- |
| `index.html` | Page shell: sidebar, main area, persistent sky frame, timer pill, phone tab bar, modal |
| `css/app.css` | Light, Sepia and Dark themes (Auto follows the system), Google Sans, continuous corners, glass on floating layers, light/dark, phone layout |
| `js/syllabus.js` | 7 courses, 121 chapters, imported from Notion (5 Dec 2026) with their status |
| `js/store.js` | The single state object `S`, version number, migrations, local save |
| `js/rules.js` | Targets, Performance Days, reductions, bubbles, hearts, streak, effectiveness, Up next, pace |
| `js/timing.js` | Session timer: start/stop, 20-min minimum, 3-hour prompt with 10-min auto-end, end-time edits |
| `js/app.js` | Router and screens: Today, Study, Practice, Review, Achievements, Settings; themes |
| `js/learn.js` | Learn screens, Topic of the day, pull-to-complete, Cases, Learn time, Ctrl K search |
| `sky/sky.html` | The Day-to-Night Sky, unchanged except an `?embed` mode and an `atmosphere` setting |
| `content/learn/index.js` | Where Learn topics go, with the topic/box shape documented |

## Working now
- Today: greeting, hearts, live sky, stats, Up next with Start, countdown ring, Today’s sheet with both bubbles, Lower/Raise/Performance Day, today’s sessions with end-time edit
- Timer: stop sheet with subject, chapter, Study/Revision/Test (auto) and required 0–10 productivity
- Study: all courses → chapters, mark done, minutes per chapter by type, month calendar with effectiveness and week effectiveness, pace to 1 June 2027
- Learn: Compliance Ch 1 (20 topics, 9 cases) with boxes, pull-to-complete, Cases, Topic of the day, Ctrl K search
- Settings: name, theme (Auto/Light/Sepia/Dark), sky atmosphere/season/weather, default target, Sunday Performance Days

## Shells only (next stages)
- Learn content beyond Compliance Ch 1; Practice engine and Review (Ch 1 questions are already written)
- Achievements and XP table (Section 5)
- Master password, progress deletion on freeze, Jump to (Ctrl K), GitHub sync, hosting, name and logo
