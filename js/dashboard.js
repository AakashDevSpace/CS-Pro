/* Dashboard: everything studied so far, on one page (Akash, 16 Dec 2026, from a sample layout).
   All derived from S; nothing stored except the By-subject toggle (S.settings.dash.subj). */
(function () {
  const { esc, icon, hm, tm, pct, fmt } = App.h;
  const R = Rules, { today, addDays, weekday, dayOf, parse } = Store;
  const HUE = { esg: 'var(--green)', drafting: 'var(--orange)', compliance: 'var(--indigo)', ifsca: 'var(--teal)', smcf: 'var(--purple)', crvi: 'var(--pink)', ibc: 'var(--red)' };
  const conf = () => S.settings.dash || (S.settings.dash = {});
  const mins = s => (s.end - s.start) / 60000;
  const dmy = ds => parse(ds).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const courseOfQ = qid => SYLLABUS.courses.find(c => String(qid).startsWith(c.id + '-'));

  function bestStreak() {
    let best = 0, run = 0;
    for (let ds = S.startedOn; ds <= today(); ds = addDays(ds, 1)) { run = R.bubbles(ds) >= 1 ? run + 1 : 0; best = Math.max(best, run); }
    return best;
  }
  const bubCls = ds => ds > today() ? 'future' : ds < S.startedOn ? 'before' : ['', 'half', 'filled'][R.bubbles(ds)];
  const dayBub = (ds, label) => `<span class="bub ${bubCls(ds)} ${ds === today() ? 'is-today' : ''} ${R.markedPerformance(ds) ? 'perf' : ''}" title="${label || ''}${R.markedPerformance(ds) ? ' · Performance Day' : ''}"></span>`;

  /* ---- stats strip ---- */
  function strip() {
    const total = S.sessions.reduce((a, s) => a + mins(s), 0);
    const chs = SYLLABUS.courses.flatMap(c => c.chapters), done = chs.filter(ch => S.chapters[ch.id].done).length;
    const n = S.attempts.length, ok = S.attempts.filter(a => a.ok).length;
    const cleared = S.attempts.filter(a => a.mode === 'review' && a.ok).length, rc = Object.keys(S.review).length;
    const cell = (v, l, go) => `<${go ? `button data-go="${go}"` : 'div'} class="db-cell"><b>${v}</b><span>${l}</span></${go ? 'button' : 'div'}>`;
    return `<section class="card db-strip">
      ${cell(hm(total), `Studied, ${S.sessions.length} ${S.sessions.length === 1 ? 'session' : 'sessions'}`)}
      ${cell(`${done}<small> / ${chs.length}</small>`, 'Chapters done', 'study')}
      ${cell(n ? Math.round(ok / n * 100) + '%' : '–', n ? `Accuracy, ${fmt(n)} answered` : 'Accuracy, none answered yet', 'practice')}
      ${cell(R.streak(), `Day streak, best ${bestStreak()}`)}
      ${cell(rc, `In Review, ${fmt(cleared)} cleared`, 'review')}
    </section>`;
  }

  /* ---- this month's daily target, one bubble a day ---- */
  function month() {
    const t = today(), [y, m] = t.split('-').map(Number), last = new Date(y, m, 0).getDate();
    const name = parse(t).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const days = [...Array(last)].map((_, i) => `${t.slice(0, 8)}${String(i + 1).padStart(2, '0')}`);
    const full = days.filter(d => d < t && R.bubbles(d) === 2).length, half = days.filter(d => d < t && R.bubbles(d) === 1).length;
    return `<section class="card db-month">
      <div class="sheet-h"><h2>Daily target, ${name}</h2><span class="muted small">${full} full · ${half} half</span></div>
      <div class="db-days">${days.map(ds => `<span class="db-day ${ds === t ? 'today' : ''} ${R.markedPerformance(ds) ? 'perf' : ''}">${dayBub(ds, dmy(ds))}<small>${+ds.slice(8)}</small></span>`).join('')}</div>
      <div class="db-legend"><span><span class="bub filled"></span>Full day</span><span><span class="bub half"></span>Half day</span><span><span class="bub"></span>Blank day</span></div>
    </section>`;
  }

  /* ---- hours per week (Sun–Sat), last 8 weeks, against the 34 h week target ---- */
  function weeks() {
    const t = today(), sun0 = addDays(t, -weekday(t)), TARGET = 34 * 60;
    const ws = [...Array(8)].map((_, i) => addDays(sun0, (i - 7) * 7)).map(sun => {
      const m = S.sessions.filter(s => { const d = dayOf(s.start); return d >= sun && d <= addDays(sun, 6); }).reduce((a, s) => a + mins(s), 0);
      return { sun, m };
    });
    const max = Math.max(TARGET * 1.15, ...ws.map(w => w.m));
    const any = ws.some(w => w.m);
    return `<section class="card db-weeks">
      <div class="sheet-h"><h2>Hours by week</h2><span class="muted small">Week target 34 h</span></div>
      ${any ? `<div class="db-chart"><div class="db-plot" style="--goal:${TARGET / max * 100}%"><span class="db-goal"><em>34 h</em></span>${ws.map(w => `
        <div class="db-bar ${w.sun === sun0 ? 'now' : ''} ${w.m >= TARGET ? 'met' : ''}" title="Week of ${dmy(w.sun)}: ${hm(w.m)} · ${pct(w.m / TARGET)} of the week target">
          <b>${w.m ? Math.round(w.m / 60) + 'h' : ''}</b><i style="height:${w.m / max * 100}%"></i></div>`).join('')}</div>
        <div class="db-xl">${ws.map(w => `<small class="${w.sun === sun0 ? 'now' : ''}" ${w.sun === sun0 ? 'title="This week"' : ''}>${parse(w.sun).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</small>`).join('')}</div></div>`
        : '<p class="muted">Finish a study session to start this chart. Each week adds a bar.</p>'}
    </section>`;
  }

  /* ---- by subject: accuracy, topics read or hours ---- */
  function subjects() {
    const mode = conf().subj || 'acc';
    const rows = SYLLABUS.courses.map(c => {
      let v = null, txt = '–';
      if (mode === 'acc') {
        const at = S.attempts.filter(a => courseOfQ(a.qid) === c);
        if (at.length) { v = at.filter(a => a.ok).length / at.length; txt = pct(v); }
      } else if (mode === 'read') {
        const ts = window.Learn ? c.chapters.flatMap(ch => Learn.topicsOf(ch.id) || []) : [];
        if (ts.length) { const r = ts.filter(x => S.topics[x.id] && S.topics[x.id].readAt).length; v = r / ts.length; txt = `${r}<small> / ${ts.length}</small>`; }
      } else {
        const ids = new Set(c.chapters.map(ch => ch.id)), m = S.sessions.filter(s => ids.has(s.chapterId)).reduce((a, s) => a + mins(s), 0);
        v = m; txt = m ? hm(m) : '–';
      }
      return { c, v, txt };
    });
    const top = mode === 'hrs' ? Math.max(1, ...rows.map(r => r.v)) : 1;
    const seg = [['acc', 'Accuracy'], ['read', 'Read'], ['hrs', 'Hours']].map(([k, l]) => `<button class="${mode === k ? 'on' : ''}" data-act="db-subj" data-v="${k}">${l}</button>`).join('');
    const foot = mode === 'acc' ? (S.attempts.length ? 'Practice and Review answers, hints counted as misses.' : 'Answer practice questions and each subject fills in.')
      : mode === 'read' ? 'Topics read to the end in Learn.' : 'Every session, by the chapter it was logged to.';
    return `<section class="card db-subj">
      <div class="sheet-h"><h2>By subject</h2><div class="seg sm" data-seg="db-subj">${seg}</div></div>
      <div class="db-rows">${rows.map(r => `<div class="db-row" style="--hue:${HUE[r.c.id] || 'var(--accent)'}" title="${esc(r.c.name)}">
        <span>${esc(r.c.short)}</span><span class="db-track"><i style="width:${r.v == null ? 0 : Math.min(100, r.v / top * 100)}%"></i></span><b>${r.txt}</b></div>`).join('')}</div>
      <p class="muted small">${foot}</p>
    </section>`;
  }

  /* ---- last 12 weeks, one bubble a day, weeks as columns ---- */
  function grid() {
    const t = today(), start = addDays(addDays(t, -weekday(t)), -77);
    const cols = [...Array(12)].map((_, w) => [...Array(7)].map((_, d) => addDays(start, w * 7 + d)));
    const kept = cols.flat().filter(d => d <= t && d >= S.startedOn && R.bubbles(d) >= 1).length;
    return `<section class="card db-grid">
      <div class="sheet-h"><h2>Last 12 weeks</h2><span class="muted small">${kept} ${kept === 1 ? 'day' : 'days'} kept</span></div>
      <div class="db-heat"><span class="db-wd">${'SMTWTFS'.split('').map(l => `<small>${l}</small>`).join('')}</span>
        ${cols.map(c => `<span class="db-col">${c.map(ds => dayBub(ds, dmy(ds))).join('')}</span>`).join('')}</div>
      <p class="muted small db-legend">Each column is a week, Sunday at the top. Half and full days keep the streak.</p>
    </section>`;
  }

  /* ---- recent sessions ---- */
  function recent() {
    const ss = S.sessions.slice().sort((a, b) => b.start - a.start).slice(0, 8);
    return `<section class="card db-recent">
      <div class="sheet-h"><h2>Recent sessions</h2>${S.sessions.length > 8 ? '<button class="btn small ghost" data-go="study">All in Study</button>' : ''}</div>
      ${ss.length ? `<div class="db-wrap"><table class="db-table"><thead><tr><th>Session</th><th>Date</th><th>Time</th><th>Type</th><th class="num">Minutes</th><th class="num">Productivity</th></tr></thead><tbody>
        ${ss.map(s => { const m = s.chapterId && R.chapter(s.chapterId);
          return `<tr><td>${m ? `<button class="link" data-go="study" data-arg="${m.course.id}">${esc(m.course.short)} · Ch ${m.ch.n} - ${esc(m.ch.title)}</button>` : '<span class="muted">No chapter</span>'}</td>
            <td>${dmy(dayOf(s.start))}</td><td class="muted">${tm(s.start)}–${tm(s.end)}</td><td><span class="tag ${s.kind}">${s.kind}</span></td>
            <td class="num" data-l="min">${Math.round(mins(s))}</td><td class="num" data-l="productivity">${s.productivity}/10</td></tr>`; }).join('')}
      </tbody></table></div>` : '<p class="muted">No sessions yet. Start the timer on Today and each one lands here.</p>'}
    </section>`;
  }

  function ach() {
    const all = window.Ach ? Ach.evaluate() : [], got = all.filter(a => a.done).length;
    return `<section class="card db-ach"><h2>Achievements</h2>
      <p>${all.length ? `${got} of ${all.length} unlocked. ` : 'The achievement set is still to be decided. '}Level ${R.level()}, ${fmt(S.xp)} XP.</p>
      <button class="btn small ghost" data-go="achievements">Open achievements</button></section>`;
  }

  App.VIEWS.dashboard = () => `<header class="page-head"><h1>Dashboard</h1><p class="sub">Everything studied so far, ${esc(S.profile.name)}.</p></header>
    ${strip()}${month()}${weeks()}<section class="two db-two">${subjects()}${grid()}</section>${recent()}${ach()}`;

  Object.assign(App.ACT = App.ACT || {}, { 'db-subj': a => { conf().subj = a.dataset.v; Store.save(); App.render(); } });
})();
