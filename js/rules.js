/* rules.js — everything the day, week and month are judged by.
   Nothing here is stored: every value is worked out from S.sessions, S.days and S.review. */
(function () {
  const { today, addDays, weekday, dayOf } = Store;

  const R = {
    MIN_SESSION: 20 * 60e3,      // shorter sessions are discarded
    PROMPT_AT: 3 * 3600e3,       // a single session past 3 h gets one prompt
    PROMPT_WAIT: 10 * 60e3,      // unanswered for 10 min -> session ends at the 3 h mark
    REDUCE_FLOOR: 120,           // lowest a day can be lowered to (min)
    REDUCE_PER_MONTH: 2,
    PERFORMANCE_MIN: 600,        // reaching this auto-makes a Performance Day
    DAILY_Q: 50,                 // bubble 2: questions answered
    HEARTS: 5, RED_MAX: 3, WIN_BACK_MAX: 4,
    FULL_PRODUCTIVITY: 9         // avg 9 at target = 100% effectiveness
  };

  const peek = ds => S.days[ds] || {};
  const day = ds => S.days[ds] || (S.days[ds] = {});

  /* ---------- time ---------- */
  const sessionsOn = ds => S.sessions.filter(s => dayOf(s.start) === ds).sort((a, b) => a.start - b.start);
  function minutesOn(ds) {
    let ms = sessionsOn(ds).reduce((a, s) => a + (s.end - s.start), 0);
    if (S.running && dayOf(S.running.start) === ds) ms += Date.now() - S.running.start;
    return ms / 60000;
  }

  /* ---------- targets ---------- */
  const baseTarget = ds => peek(ds).target || S.settings.defaultTarget;
  function markedPerformance(ds) {
    const p = peek(ds).performance;
    if (p === true || p === false) return p;
    return S.settings.sundayPerformance && weekday(ds) === 0;
  }
  // what the countdown runs against today
  const timerTarget = ds => markedPerformance(ds) ? Math.max(R.PERFORMANCE_MIN, baseTarget(ds)) : baseTarget(ds);
  const isPerformanceDay = ds => minutesOn(ds) >= R.PERFORMANCE_MIN;   // achieved, marked or not
  const startedToday = ds => sessionsOn(ds).length > 0 || (S.running && dayOf(S.running.start) === ds);
  const reductionsUsed = ds => Object.keys(S.days).filter(d => d.slice(0, 7) === ds.slice(0, 7) && S.days[d].reduced).length;

  function canLower(ds, mins) {
    if (markedPerformance(ds)) return 'No lowering on a Performance Day.';
    if (!peek(ds).reduced && reductionsUsed(ds) >= R.REDUCE_PER_MONTH) return 'Both reductions for this month are used.';
    if (mins < R.REDUCE_FLOOR) return 'The lowest a day can go is 2 hours.';
    if (mins >= S.settings.defaultTarget) return null;
    return null;
  }
  function setTarget(ds, mins) {
    const d = day(ds);
    if (mins < S.settings.defaultTarget) { const why = canLower(ds, mins); if (why) return why; d.reduced = true; }
    else d.reduced = false;
    d.target = mins; Store.save(); return null;
  }
  function setPerformance(ds, on) {
    if (startedToday(ds)) return 'A Performance Day can only be set before the first session.';
    const d = day(ds); d.performance = on;
    if (on && d.reduced) { d.reduced = false; delete d.target; }
    Store.save(); return null;
  }

  /* ---------- bubbles, day class ---------- */
  const bubble1 = ds => minutesOn(ds) >= baseTarget(ds);   // a marked Performance Day that falls short is judged on its base target
  function bubble2(ds) {
    const d = peek(ds);
    if ((d.mcq || 0) < R.DAILY_Q) return false;
    return (d.mcqIds || []).every(id => !S.review[id]);   // that day's misses cleared
  }
  const bubbles = ds => (bubble1(ds) ? 1 : 0) + (bubble2(ds) ? 1 : 0);
  const dayClass = ds => ['blank', 'half', 'full'][bubbles(ds)];
  const judged = ds => ds >= S.startedOn && ds < today();

  /* ---------- streak (half and full days keep it) ---------- */
  const keeps = ds => bubbles(ds) >= 1;
  function streak() {
    let ds = keeps(today()) ? today() : addDays(today(), -1), n = 0;
    while (ds >= S.startedOn && keeps(ds)) { n++; ds = addDays(ds, -1); }
    return n;
  }

  /* ---------- effectiveness ---------- */
  function avgProductivity(ds) {
    const ss = sessionsOn(ds); const w = ss.reduce((a, s) => a + (s.end - s.start), 0);
    return w ? ss.reduce((a, s) => a + s.productivity * (s.end - s.start), 0) / w : 0;
  }
  function effectiveness(ds) {
    const target = isPerformanceDay(ds) && markedPerformance(ds) ? timerTarget(ds) : baseTarget(ds);
    const mins = sessionsOn(ds).reduce((a, s) => a + (s.end - s.start), 0) / 60000;
    return mins ? (mins / target) * (avgProductivity(ds) / R.FULL_PRODUCTIVITY) : 0;   // not capped
  }
  function weekEffectiveness(sunday) {
    const days = [...Array(7)].map((_, i) => addDays(sunday, i)).filter(d => d <= today() && d >= S.startedOn);
    return days.length ? days.reduce((a, d) => a + effectiveness(d), 0) / days.length : 0;
  }

  /* ---------- hearts for a month ---------- */
  // weeks belong to the month their Sunday falls in; each is checked when its Saturday
  // (or the month's last day, if sooner) has ended
  function hearts(month = today().slice(0, 7)) {
    const [y, m] = month.split('-').map(Number);
    const first = month + '-01', last = Store.dstr(new Date(y, m, 0));
    let purple = 0, red = 0, perfLost = 0, wonBack = 0;
    for (let ds = first; ds <= last; ds = addDays(ds, 1)) {
      if (!judged(ds)) continue;
      const c = dayClass(ds);
      if (c === 'blank') red++; else if (c === 'half') purple++;
    }
    const sundays = [];
    for (let ds = first; ds <= last; ds = addDays(ds, 1)) if (weekday(ds) === 0) sundays.push(ds);
    let owed = 0;
    sundays.forEach(sun => {
      const end = [addDays(sun, 6), last].sort()[0];
      if (!(end < today()) || end < S.startedOn) return;
      let perf = 0;
      for (let ds = sun; ds <= end; ds = addDays(ds, 1)) if (ds >= S.startedOn && isPerformanceDay(ds)) perf++;
      if (perf === 0) { perfLost++; owed++; }
      else if (perf >= 2 && owed > 0 && wonBack < R.WIN_BACK_MAX) { wonBack++; owed--; }
    });
    const lostPurple = purple + perfLost - wonBack;
    const left = Math.max(0, R.HEARTS - lostPurple - red);
    return { left, red, lostPurple, perfLost, wonBack, required: sundays.length,
             frozen: left === 0 || red >= R.RED_MAX };   // deletion + master-password unlock: technical stage
  }

  /* ---------- session type, up next ---------- */
  const kindFor = chapterId => (chapterId && S.chapters[chapterId] && S.chapters[chapterId].done) ? 'revision' : 'study';
  const chapter = id => { for (const c of SYLLABUS.courses) for (const ch of c.chapters) if (ch.id === id) return { course: c, ch }; return null; };
  function upNext() {
    const last = S.lastChapter && chapter(S.lastChapter);
    if (last && !S.chapters[last.ch.id].done) return last.ch.id;
    const pool = last ? [last.course, ...SYLLABUS.courses.filter(c => c !== last.course)] : SYLLABUS.courses;
    for (const c of pool) for (const ch of c.chapters) if (!S.chapters[ch.id].done) return ch.id;
    return null;
  }

  /* ---------- pace, XP ---------- */
  function pace() {
    const left = Object.values(S.chapters).filter(c => !c.done).length;
    const days = Math.max(0, Math.round((Store.parse(SYLLABUS.exam) - Store.parse(today())) / 864e5));
    return { left, days, perChapter: left ? days / left : 0 };
  }
  const level = () => Math.floor(Math.sqrt(S.xp / 80)) + 1;   // XP table: Section 5, still open

  window.Rules = Object.assign(R, {
    sessionsOn, minutesOn, baseTarget, timerTarget, markedPerformance, isPerformanceDay, startedToday,
    reductionsUsed, canLower, setTarget, setPerformance, bubble1, bubble2, bubbles, dayClass, judged,
    streak, avgProductivity, effectiveness, weekEffectiveness, hearts, kindFor, chapter, upNext, pace, level
  });
})();
