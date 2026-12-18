/* store.js — the single state object `S`, saved locally (localStorage).
   Sync to GitHub comes at the hosting stage; the shape below is already sync-friendly:
   sessions, attempts and review are keyed by id so two devices can be merged later. */
(function () {
  const KEY = 'sd.state';
  const VERSION = 7;

  const pad = n => String(n).padStart(2, '0');
  const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => dstr(new Date());
  const addDays = (ds, n) => { const d = parse(ds); d.setDate(d.getDate() + n); return dstr(d); };
  const weekday = ds => parse(ds).getDay();            // 0 = Sunday
  const dayOf = ms => dstr(new Date(ms));               // a session belongs to the day it started
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function blank() {
    // every chapter starts not done: a fresh start (or Start over) is clean (Akash, 17 Dec 2026); syllabus seeds are history only
    const chapters = {};
    SYLLABUS.courses.forEach(c => c.chapters.forEach(ch => { chapters[ch.id] = { done: false }; }));
    const progress = null;
    return {
      v: VERSION,
      profile: { name: 'Akash' },
      settings: {
        defaultTarget: 240,          // minutes; raising applies from the next day
        performanceTarget: 600,      // Performance Day timer
        sundayPerformance: true,     // every Sunday is a Performance Day unless excluded
        theme: 'auto',
        sky: { atmosphere: 'golden', season: 'auto', weather: 'clear' },
        practice: { feedback: 'each' },  // 'each' | 'end'
        draftsOn: { drafting: true },    // draft drills per subject (Settings → Advanced); only DPA to begin with
        study: {}                    // Study page: cover (data URL), coverY, quote, perf (picture)
      },
      // per day: { target, reduced, performance: true|false (unset = default rule), mcq, mcqIds[] }
      days: {},
      // { id, start, end, chapterId, kind: 'study'|'revision'|'test', productivity: 0–10 }
      sessions: [],
      plan: [],                      // Study scheduler: { id, day, chapterId }
      running: null,                 // { id, start, chapterId, prompt: null|'asked'|'ok', askedAt }
      chapters,                      // chapterId -> { done }
      topics: {},                    // topicId -> { readAt }
      review: {},                    // questionId -> { added, wrong, from }
      attempts: [],                  // practice answers
      extras: {},                    // day -> { learn: secs, practice: secs }
      xp: 0,
      ach: {},                       // achievementId -> unlockedAt
      drafts: {},                    // draftId -> { tries: [{ at, lv, pct, el, kw }] } (js/drafts.js)
      lastChapter: progress,
      startedOn: today()             // days before this are never judged
    };
  }

  // [fromVersion, upgrade(state) -> state] — one list, run in order
  const MIGRATIONS = [
    // v1 → v2: undo the Notion import seeds (chapters marked done without a doneAt), so a reset start is clean (Akash, 17 Dec 2026)
    [1, o => {
      const seeded = new Set(SYLLABUS.courses.flatMap(c => c.chapters.filter(ch => ch.seed === 'done').map(ch => ch.id)));
      Object.entries(o.chapters || {}).forEach(([id, c]) => { if (c && c.done && !c.doneAt && seeded.has(id)) c.done = false; });
      if ((o.lastChapter && seeded.has(o.lastChapter)) || !(o.sessions || []).length) o.lastChapter = null;
      o.v = 2; return o;
    }],
    // v2 → v3: Liquid Glass removed (Akash, 18 Dec 2026): drop its settings and the background picture
    [2, o => { const s = o.settings || {}; delete s.glass; delete s.lgx; if (s.study) delete s.study.glassBg; o.v = 3; return o; }],
    // v3 → v4: Orange became an accent over Light/Dark (Akash, 18 Dec 2026)
    [3, o => { const s = o.settings || {}; if (s.theme === 'orange') { s.theme = s.orangeMode === 'night' ? 'dark' : s.orangeMode === 'day' ? 'light' : 'auto'; s.accent = 'orange'; } delete s.orangeMode; o.v = 4; return o; }],
    // v4 → v5: Orange accent and the Performance Day theme removed (Akash, 17 Dec 2026)
    [4, o => { const s = o.settings || {}; delete s.accent; delete s.perfTheme; o.v = 5; return o; }],
    // v5 → v6: draft drills keep their attempts (18 Dec 2026)
    [5, o => { o.drafts = o.drafts || {}; o.v = 6; return o; }],
    // v6 → v7: draft drills only for DPA unless switched on in Settings → Advanced (Akash, 18 Dec 2026)
    [6, o => { o.settings = o.settings || {}; o.settings.draftsOn = o.settings.draftsOn || { drafting: true }; o.v = 7; return o; }]
  ];

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      let o = JSON.parse(raw);
      MIGRATIONS.forEach(([v, fn]) => { if (o.v === v) o = fn(o); });
      const b = blank();
      o.settings = Object.assign(b.settings, o.settings || {});
      return Object.assign(b, o);
    } catch (e) { return blank(); }
  }

  let timer = null;
  function save() {
    clearTimeout(timer);
    timer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(window.S)); } catch (e) {} }, 300);
  }

  window.S = load();
  window.Store = { save, today, addDays, weekday, dayOf, dstr, parse, uid, KEY, blank };
})();
