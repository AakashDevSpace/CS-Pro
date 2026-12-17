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
  /* The set is empty (Akash, 7 Dec 2026): the panel keeps its layout; the old proposal is in git history (before 17 Dec 2026). */
  const SET = [];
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
