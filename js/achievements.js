/* achievements.js — the Achievements screen in Ascension's style: pixel badges on cards, five tiers, a gradient frame for Legendary.
   The set below is a PROPOSAL (plan Section 5 is still open): everything is worked out from S, nothing is stored,
   and no XP is awarded until Akash confirms the XP table and the families. */
(function () {
  const { esc, fmt, icon } = App.h;
  const R = Rules;
  const TIER = { easy: ['Easy', 10], moderate: ['Moderate', 25], hard: ['Hard', 50], elite: ['Elite', 100], legendary: ['Legendary', 250] };

  /* ---------- the numbers the set reads (derived each time) ---------- */
  function stats() {
    const t = Store.today(), ss = S.sessions;
    const mins = ss.reduce((a, s) => a + (s.end - s.start), 0) / 60000;
    const days = [...new Set(ss.map(s => Store.dayOf(s.start)))];
    const perfDays = days.filter(d => R.minutesOn(d) >= R.PERFORMANCE_MIN);
    const eff = days.map(d => R.effectiveness(d));
    let best = 0, run = 0;
    for (let d = S.startedOn; d <= t; d = Store.addDays(d, 1)) { if (R.bubbles(d) >= 1) best = Math.max(best, ++run); else if (d < t) run = 0; }
    const fulls = days.filter(d => R.bubbles(d) === 2).length;
    let fullRun = 0, fr = 0;
    for (let d = S.startedOn; d <= t; d = Store.addDays(d, 1)) { if (R.bubbles(d) === 2) fullRun = Math.max(fullRun, ++fr); else if (d < t) fr = 0; }
    const sundays = days.filter(d => Store.weekday(d) === 0 && R.minutesOn(d) >= R.PERFORMANCE_MIN).length;
    const weeks = []; for (let d = S.startedOn; d < t; d = Store.addDays(d, 1)) if (Store.weekday(d) === 0) weeks.push(R.weekEffectiveness(d));
    const months = []; for (let m = S.startedOn.slice(0, 7); m < t.slice(0, 7);) { months.push(R.hearts(m)); const [y, mo] = m.split('-').map(Number); m = Store.dstr(new Date(y, mo, 1)).slice(0, 7); }
    const pr = S.attempts.filter(a => a.mode !== 'review'), rv = S.attempts.filter(a => a.mode === 'review' && a.ok);
    const chs = Object.values(S.chapters).filter(c => c.done).length;
    const courseDone = SYLLABUS.courses.some(c => c.chapters.every(ch => S.chapters[ch.id].done));
    const read = Object.keys(S.topics).filter(k => S.topics[k] && S.topics[k].readAt).length;
    const chRead = window.Learn ? SYLLABUS.courses.some(c => c.chapters.some(ch => { const ts = Learn.topicsOf(ch.id); return ts.length && ts.every(x => Learn.isRead(x.id)); })) : false;
    const hrs = d => new Date(d).getHours();
    return {
      streak: Math.max(R.streak(), best), hours: mins / 60, perf: perfDays.length, effMax: Math.max(0, ...eff), eff100: eff.filter(x => x >= 1).length,
      week100: weeks.some(w => w >= 1), chapters: chs, total: Object.keys(S.chapters).length, courseDone, read, chRead,
      answered: pr.length, cleanRight: pr.filter(a => a.ok && !a.hints).length, acc: pr.length ? pr.filter(a => a.ok).length / pr.length : 0,
      cleared: rv.length, fullMonths: months.filter(h => h.left === R.HEARTS).length, wonBack: months.reduce((a, h) => a + h.wonBack, 0) + R.hearts().wonBack,
      early: ss.some(s => hrs(s.start) < 6), late: ss.some(s => hrs(s.end) >= 23 || hrs(s.end) < 3), focus10: ss.some(s => s.productivity === 10),
      fulls, fullRun, three: days.some(d => R.sessionsOn(d).length >= 3), sundays
    };
  }

  /* ---------- the proposed set: [id, family, tier, icon, name, description, progress(x) -> [have, need]] ---------- */
  const n = (k, need) => x => [x[k], need], b = k => x => [x[k] ? 1 : 0, 1];
  /* The proposed set is parked (Akash, 7 Dec 2026): the panel keeps its layout, achievements return once the set is agreed. */
  const SET = [];
  const PARKED = [
    ['s3', 'Streak', 'easy', 'flame', 'First spark', 'Keep a 3-day streak (half and full days count).', n('streak', 3)],
    ['s7', 'Streak', 'moderate', 'calendar', 'A full week', 'Keep a 7-day streak.', n('streak', 7)],
    ['s30', 'Streak', 'hard', 'campfire', 'Month unbroken', 'Keep a 30-day streak.', n('streak', 30)],
    ['s100', 'Streak', 'elite', 'torch', 'Hundred days', 'Keep a 100-day streak.', n('streak', 100)],
    ['s150', 'Streak', 'legendary', 'crown', 'Every day to the exam', 'Keep a 150-day streak.', n('streak', 150)],
    ['h10', 'Hours', 'easy', 'clock', 'Ten hours in', 'Study 10 hours in all.', n('hours', 10)],
    ['h50', 'Hours', 'moderate', 'hourglass', 'Fifty hours', 'Study 50 hours in all.', n('hours', 50)],
    ['h200', 'Hours', 'hard', 'mountain', 'Two hundred hours', 'Study 200 hours in all.', n('hours', 200)],
    ['h500', 'Hours', 'elite', 'anvil', 'Five hundred hours', 'Study 500 hours in all.', n('hours', 500)],
    ['h1000', 'Hours', 'legendary', 'volcano', 'A thousand hours', 'Study 1,000 hours in all.', n('hours', 1000)],
    ['p1', 'Performance', 'moderate', 'bolt', 'Ten-hour day', 'Reach 10 hours in one day.', n('perf', 1)],
    ['psun', 'Performance', 'moderate', 'sun', 'Sunday performer', 'Reach 10 hours on a Sunday.', n('sundays', 1)],
    ['p5', 'Performance', 'hard', 'rocket', 'Five Performance Days', 'Reach 10 hours on five days.', n('perf', 5)],
    ['p20', 'Performance', 'elite', 'battery', 'Twenty Performance Days', 'Reach 10 hours on twenty days.', n('perf', 20)],
    ['p40', 'Performance', 'legendary', 'sunrise', 'Forty Performance Days', 'Reach 10 hours on forty days.', n('perf', 40)],
    ['e100', 'Effectiveness', 'easy', 'target', 'Fully effective', 'A day at 100% effectiveness.', x => [Math.min(1, x.effMax) * 100 | 0, 100]],
    ['e115', 'Effectiveness', 'moderate', 'arrowup', 'Beyond the target', 'A day at 115% effectiveness.', x => [Math.min(1.15, x.effMax) * 100 | 0, 115]],
    ['ew', 'Effectiveness', 'hard', 'medal', 'An effective week', 'A week averaging 100% or more.', b('week100')],
    ['e10', 'Effectiveness', 'elite', 'ribbon', 'Ten effective days', 'Ten days at 100% or more.', n('eff100', 10)],
    ['c1', 'Syllabus', 'easy', 'check', 'First chapter done', 'Mark a chapter done.', n('chapters', 1)],
    ['c10', 'Syllabus', 'moderate', 'ladder', 'Ten chapters', 'Ten chapters done.', n('chapters', 10)],
    ['c30', 'Syllabus', 'hard', 'shelf', 'Thirty chapters', 'Thirty chapters done.', n('chapters', 30)],
    ['cc', 'Syllabus', 'hard', 'cap', 'A whole course', 'Every chapter of one course done.', b('courseDone')],
    ['call', 'Syllabus', 'legendary', 'trophy', 'Syllabus complete', 'Every chapter of every course done.', x => [x.chapters, x.total]],
    ['t1', 'Learn', 'easy', 'book', 'First topic read', 'Read a topic to the end.', n('read', 1)],
    ['tch', 'Learn', 'moderate', 'sheet', 'Cover to cover', 'Read every topic of one chapter.', b('chRead')],
    ['t50', 'Learn', 'moderate', 'scroll', 'Fifty topics', 'Read 50 topics.', n('read', 50)],
    ['t250', 'Learn', 'hard', 'lamp', 'Two hundred and fifty topics', 'Read 250 topics.', n('read', 250)],
    ['t1000', 'Learn', 'elite', 'letter', 'A thousand topics', 'Read 1,000 topics.', n('read', 1000)],
    ['q50', 'Practice', 'easy', 'pen', 'Fifty answered', 'Answer 50 questions.', n('answered', 50)],
    ['qk', 'Practice', 'moderate', 'key', 'No hints needed', '100 right answers without a hint.', n('cleanRight', 100)],
    ['q500', 'Practice', 'moderate', 'slate', 'Five hundred answered', 'Answer 500 questions.', n('answered', 500)],
    ['q2500', 'Practice', 'hard', 'sword', 'Two thousand five hundred', 'Answer 2,500 questions.', n('answered', 2500)],
    ['qacc', 'Practice', 'hard', 'eye', 'Sharp', '90% accuracy over at least 500 answers.', x => x.answered < 500 ? [x.answered, 500] : [Math.round(x.acc * 100), 90]],
    ['q10k', 'Practice', 'elite', 'helm', 'Ten thousand answered', 'Answer 10,000 questions.', n('answered', 10000)],
    ['r10', 'Review', 'easy', 'broom', 'Ten cleared', 'Clear 10 questions in Review.', n('cleared', 10)],
    ['r100', 'Review', 'moderate', 'loop', 'A hundred cleared', 'Clear 100 questions in Review.', n('cleared', 100)],
    ['r500', 'Review', 'hard', 'shield', 'Five hundred cleared', 'Clear 500 questions in Review.', n('cleared', 500)],
    ['hw', 'Hearts', 'moderate', 'sparkle', 'Won one back', 'Win back a heart with two Performance Days in a week.', n('wonBack', 1)],
    ['hm1', 'Hearts', 'hard', 'heart', 'A full month of hearts', 'Finish a month with all five hearts.', n('fullMonths', 1)],
    ['hm3', 'Hearts', 'elite', 'gem', 'Three full months', 'Finish three months with all five hearts.', n('fullMonths', 3)],
    ['early', 'Habits', 'easy', 'alarm', 'Early start', 'Start a session before 6 am.', b('early')],
    ['owl', 'Habits', 'easy', 'moon', 'Night owl', 'Finish a session after 11 pm.', b('late')],
    ['f10', 'Habits', 'easy', 'star', 'Perfect focus', 'Rate a session 10 of 10.', b('focus10')],
    ['three', 'Habits', 'easy', 'trio', 'Three in a day', 'Three sessions in one day.', b('three')],
    ['full1', 'Habits', 'easy', 'half', 'Full day', 'Fill both bubbles in a day.', n('fulls', 1)],
    ['full7', 'Habits', 'hard', 'chest', 'Seven full days running', 'Fill both bubbles seven days in a row.', n('fullRun', 7)]
  ];
  const FAMS = ['Streak', 'Hours', 'Performance', 'Effectiveness', 'Syllabus', 'Learn', 'Practice', 'Review', 'Hearts', 'Habits'];

  function evaluate() {
    const x = stats();
    return SET.map(([id, fam, tier, ic, name, desc, prog]) => { const [have, need] = prog(x); return { id, fam, tier, ic, name, desc, have, need, done: have >= need }; });
  }

  function advHTML(a, i) {
    const [tn, xp] = TIER[a.tier];
    return `<div class="adv tier-${a.tier} ${a.done ? '' : 'locked'}" style="--i:${Math.min(i, 12)}"><div class="icon">${Pixel.svg(a.ic)}</div><div>
      <b>${esc(a.name)}</b><small>${esc(a.desc)}</small><small class="adv-xp">${tn} · ${xp} XP</small>
      ${a.done ? '<small class="when">Unlocked</small>' : `<div class="advbar"><i style="width:${Math.min(100, a.have / a.need * 100)}%"></i></div><small>${fmt(Math.floor(Math.min(a.have, a.need)))} of ${fmt(a.need)}</small>`}</div></div>`;
  }

  App.VIEWS.achievements = function () {
    const all = evaluate(), got = all.filter(a => a.done), C = 2 * Math.PI * 44, p = all.length ? got.length / all.length : 0;
    const tiers = Object.keys(TIER).map(k => `<span>${TIER[k][0]} <b>${all.filter(a => a.tier === k && a.done).length} / ${all.filter(a => a.tier === k).length}</b></span>`).join('');
    return `<header class="page-head"><h1>Achievements</h1><p class="sub">${all.length ? `${got.length} of ${all.length} unlocked.` : 'No achievements yet. The set is being rebuilt; this page fills in once it is agreed.'}</p></header>
      <section class="card ach-sum">
        <div class="pring"><svg viewBox="0 0 100 100"><circle class="pr-bg" cx="50" cy="50" r="44"/><circle class="pr-fg" cx="50" cy="50" r="44" style="--len:${C};stroke-dasharray:${C};stroke-dashoffset:${C * (1 - p)}"/></svg>
          <div><b data-count="${got.length}" data-count-key="ach">${got.length}</b><span>of ${all.length}</span></div></div>
        <div><h2 style="margin-bottom:12px">Level ${R.level()} · ${fmt(S.xp)} XP</h2><div class="ach-tiers">${tiers}</div></div>
      </section>
      ${all.length ? '' : `<section class="card empty ach-empty"><span class="icon">${Pixel.svg(Pixel.names.includes('trophy') ? 'trophy' : Pixel.names[0])}</span><b>Nothing here yet</b><p class="muted">Tiers, families and badges stay in place. Achievements will be added back here.</p></section>`}
      ${FAMS.map(f => { const list = all.filter(a => a.fam === f); if (!list.length) return ''; return `<section class="adv-cat"><h2>${f} <small>${list.filter(a => a.done).length} of ${list.length}</small></h2>
        <div class="adv-grid">${list.map(advHTML).join('')}</div></section>`; }).join('')}`;
  };

  // Today: the locked achievement closest to unlocking
  function nearestCard() {
    const open = evaluate().filter(a => !a.done).sort((a, b) => b.have / b.need - a.have / a.need || Object.keys(TIER).indexOf(a.tier) - Object.keys(TIER).indexOf(b.tier));
    const a = open[0];
    if (!a) return `<button class="card qcard nearest" data-go="achievements"><span style="min-width:0"><span class="qc-label">Achievements</span><b>${SET.length ? 'Every one unlocked' : 'Coming back soon'}</b><span class="muted small">${SET.length ? '' : 'The set is being rebuilt.'}</span></span></button>`;
    return `<button class="card qcard nearest" data-go="achievements"><span class="icon">${Pixel.svg(a.ic)}</span><span style="min-width:0">
      <span class="qc-label">Nearest achievement · ${TIER[a.tier][0]}</span><b>${esc(a.name)}</b><span class="muted small">${esc(a.desc)}</span>
      <span class="advbar" style="display:block"><i style="width:${Math.min(100, a.have / a.need * 100)}%"></i></span><span class="muted small">${fmt(Math.floor(a.have))} of ${fmt(a.need)}</span></span></button>`;
  }

  window.Ach = { evaluate, nearestCard };
})();
