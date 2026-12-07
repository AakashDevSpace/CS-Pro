/* store.js — the single state object `S`, saved locally (localStorage).
   Sync to GitHub comes at the hosting stage; the shape below is already sync-friendly:
   sessions, attempts and review are keyed by id so two devices can be merged later. */
(function () {
  const KEY = 'sd.state';
  const VERSION = 1;

  const pad = n => String(n).padStart(2, '0');
  const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => dstr(new Date());
  const addDays = (ds, n) => { const d = parse(ds); d.setDate(d.getDate() + n); return dstr(d); };
  const weekday = ds => parse(ds).getDay();            // 0 = Sunday
  const dayOf = ms => dstr(new Date(ms));               // a session belongs to the day it started
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function blank() {
    const chapters = {};
    let progress = null;
    SYLLABUS.courses.forEach(c => c.chapters.forEach(ch => {
      chapters[ch.id] = { done: ch.seed === 'done' };
      if (ch.seed === 'progress' && !progress) progress = ch.id;
    }));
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
      lastChapter: progress,
      startedOn: today()             // days before this are never judged
    };
  }

  // [fromVersion, upgrade(state) -> state] — one list, run in order
  const MIGRATIONS = [];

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
