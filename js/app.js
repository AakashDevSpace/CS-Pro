/* app.js — router, sidebar and every screen except Learn, Practice/Review (practice.js) and Achievements (achievements.js).
   Screens read from S through Rules; they never store numbers of their own. Design language: Ascension (see css/app.css). */
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const { today, weekday } = Store;
  const R = Rules;

  /* ---------- formatting ---------- */
  const hm = mins => { mins = Math.max(0, Math.round(mins)); const h = Math.floor(mins / 60), m = mins % 60; return h ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`; };
  const clock = ms => { const t = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; };
  const tm = ms => new Date(ms).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  const longDate = ds => Store.parse(ds).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const nice = ms => new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const pct = x => Math.round(x * 100) + '%';
  const fmt = n => Number(n).toLocaleString('en-IN');
  const chTitle = id => { const c = R.chapter(id); return c ? `Ch ${c.ch.n} - ${c.ch.title}` : 'No chapter yet'; };
  const greeting = () => { const h = new Date().getHours(); return h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
  const hoursLabel = mins => (mins / 60) % 1 ? `${(mins / 60).toFixed(1)} h` : `${mins / 60} h`;

  /* ---------- icons ---------- */
  const P = {
    today: 'M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 9 2 2 4-4',
    study: 'M12 6.5C10 5 7.2 4.5 3.5 5v13c3.7-.5 6.5 0 8.5 1.5 2-1.5 4.8-2 8.5-1.5V5c-3.7-.5-6.5 0-8.5 1.5Zm0 0v13',
    learn: 'M12 3 2 8l10 5 10-5-10-5Zm-6 7.5V15c0 1.7 2.7 3.5 6 3.5s6-1.8 6-3.5v-4.5',
    practice: 'M15.5 4.5l4 4L9 19H5v-4L15.5 4.5Z',
    review: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4M12 8v4l3 2',
    achievements: 'M8 4h8v5a4 4 0 0 1-8 0V4Zm-3 1h3v3a3 3 0 0 1-3-3Zm14 0h-3v3a3 3 0 0 0 3-3ZM12 13v4m-4 3h8',
    settings: 'M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4',
    flame: 'M12 3s5 4.5 5 9.5A5 5 0 0 1 7 12.5C7 9 10 8 10 5.5c1 1 2 2 2 3.5 1-1.5 0-4 0-6Z',
    clock: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
    target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
    star: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z',
    play: 'M8 5v14l11-7L8 5Z', stop: 'M7 7h10v10H7z', arrow: 'M5 12h14m-5-5 5 5-5 5', bolt: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z',
    sun: 'M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
    moon: 'M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z',
    paper: 'M3.5 5.5c2.8-1 5.7-1 8.5.8 2.8-1.8 5.7-1.8 8.5-.8v13c-2.8-1-5.7-1-8.5.8-2.8-1.8-5.7-1.8-8.5-.8v-13ZM12 6.3v13',
    auto: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 0v16',
    check: 'm5 12.5 4.5 4.5L19 7.5', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', chev: 'm6 9 6 6 6-6',
    close: 'M6 6l12 12M18 6 6 18', expand: 'M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5',
    marker: 'M14.5 4.5l5 5L11 18H6v-5l8.5-8.5ZM4 21h16', quote: 'M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6',
    dashboard: 'M4 4v15a1 1 0 0 0 1 1h15M8.5 16v-4M12.5 16V8M16.5 16v-6',
    grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', sidebar: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm4 0v16',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z',
    scales: 'M12 4v16M8 20h8M4.5 7h15M4.5 7 2 13a2.5 2.5 0 0 0 5 0L4.5 7Zm15 0L17 13a2.5 2.5 0 0 0 5 0l-2.5-6Z',
    shuffle: 'M4 7h3.5c2 0 3.2 1 4.5 3l1 1.5c1.3 2 2.5 3 4.5 3H20M17 4l3 3-3 3M4 17h3.5c1.2 0 2.1-.4 2.9-1.1M14.5 8.1c.8-.7 1.7-1.1 2.9-1.1M17 14l3 3-3 3',
    eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z', eyeoff: 'M3 10c2 2.5 5 4.5 9 4.5s7-2 9-4.5M6.5 13.2 5 15.5M12 14.5V17M17.5 13.2l1.5 2.3'
  };
  const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const THEMES = ['auto', 'light', 'paper', 'dark'], TNAME = { auto: 'Auto', light: 'Light', paper: 'Sepia', dark: 'Dark' }, TIC = { auto: 'auto', light: 'sun', paper: 'paper', dark: 'moon' };
  const themeBtn = () => `<button class="iconbtn" data-act="theme" aria-label="Theme: ${TNAME[S.settings.theme] || 'Auto'}. Switch theme" title="Theme: ${TNAME[S.settings.theme] || 'Auto'}">${icon(TIC[S.settings.theme] || 'auto')}</button>`;

  /* ---------- hearts: the logo's animated purple gradient; a heart lost to a blank day turns red, one lost to a half day is an outline ---------- */
  const HEART = 'M12 20.6s-7.6-4.7-7.6-10.4A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.6 2.8c0 5.7-7.6 10.4-7.6 10.4Z';
  const GRAD = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="20" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat">${stops.map((c, i) => `<stop offset="${[0, .25, .5, .72, 1][i]}" stop-color="${c}"/>`).join('')}<animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="20 0" dur="7s" repeatCount="indefinite"/></linearGradient>`;
  function heartsHTML() {
    const h = R.hearts(), redStart = R.HEARTS - h.red;
    const hs = [...Array(R.HEARTS)].map((_, i) => i < h.left ? `<svg viewBox="2 4 20 18" class="heart on"><path d="${HEART}" fill="url(#hg)"/></svg>`
      : i >= redStart ? `<svg viewBox="2 4 20 18" class="heart red"><path d="${HEART}" fill="url(#hr)"/></svg>`
      : `<svg viewBox="2 4 20 18" class="heart off"><path d="${HEART}"/></svg>`).join('');
    const warn = h.red === R.RED_MAX - 1 ? 'One more red heart deletes all progress.' : h.left === 1 ? 'Losing this heart deletes all progress.' : '';
    return `<div class="hearts-box">
      <div class="hearts" role="img" aria-label="${h.left} of ${R.HEARTS} hearts left this month">
        <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${GRAD('hg', ['#4c1d95', '#7c3aed', '#c4b5fd', '#e9a8f5', '#4c1d95'])}${GRAD('hr', ['#7f1d1d', '#dc2626', '#fca5a5', '#fb7185', '#7f1d1d'])}</defs></svg>${hs}</div>
      <span class="hearts-note"><span class="hn-i" title="Purple hearts lost this month to half days and to weeks without a Performance Day">${Math.min(h.lostPurple, R.HEARTS)} of ${R.HEARTS} <span class="bub half"></span></span><span class="hn-sep">·</span>
        <span class="hn-i" title="Red hearts lost this month to blank days; 3 red deletes all progress">${Math.min(h.red, R.RED_MAX)} of ${R.RED_MAX} <span class="bub"></span></span></span>
      ${warn ? `<span class="heart-warn" role="alert">${warn}</span>` : ''}</div>`;
  }
  const bub = (on, label, cls = '') => `<span class="bub ${on ? 'filled' : ''} ${cls}" title="${label}"></span>`;

  /* ---------- router ---------- */
  let view = 'today', arg = null, lastKey = null;
  const VIEWS = {};
  const NAV = [['today', 'Today'], ['study', 'Study'], ['learn', 'Learn'], ['practice', 'Practice'], ['review', 'Review'], ['dashboard', 'Dashboard'], ['achievements', 'Achievements'], ['settings', 'Settings']];
  function go(v, a) { view = v; arg = a || null; window.scrollTo(0, 0); render(); }
  const reviewN = () => Object.keys(S.review).length;

  function nav() {
    const t = today(), mins = R.minutesOn(t), lv = R.level();
    const lo = 80 * (lv - 1) ** 2, hi = 80 * lv ** 2, rc = reviewN();
    const item = ([v, l]) => `<button class="navbtn" data-go="${v}" ${view === v ? 'aria-current="page"' : ''}>${icon(v)}<span>${l}</span>${v === 'review' && rc ? `<b class="count">${rc}</b>` : ''}</button>`;
    return `<div class="brand"><span class="mark"></span><b>Study Dashboard</b><button class="iconbtn side-tog" data-act="side" aria-label="Hide sidebar" title="Hide sidebar">${icon('sidebar')}</button></div>
      <button class="jump" data-act="jump" title="Jump to (Ctrl K)">${icon('search')}<span>Jump to…</span></button>
      <nav class="navlist">${NAV.map(item).join('')}</nav>
      <div class="nav-foot">
        <div class="today-mini" title="Today’s sheet: the study target, and 50 questions with today’s misses cleared">${bub(R.bubble1(t), 'Study target')}${bub(R.bubble2(t), '50 questions + Review')}<b>Today</b><span class="muted" data-live="mins">${hm(mins)}</span></div>
        <div class="lvl"><b>Level ${lv}</b><span class="muted">${fmt(S.xp - lo)} / ${fmt(hi - lo)} XP</span></div>
        <span class="xpbar"><i style="width:${(S.xp - lo) / (hi - lo) * 100}%"></i></span>
        <div class="foot-row">${themeBtn()}<button class="iconbtn" data-act="jump" aria-label="Search and jump (Ctrl K)" title="Search and jump (Ctrl K)">${icon('search')}</button></div>
      </div>`;
  }
  // phone: a frosted top bar carries what the tab bar has no room for
  const mtop = () => `<div class="brand"><span class="mark"></span><b>Study Dashboard</b></div><span class="lvl-chip">Level ${R.level()}</span>${themeBtn()}
    <button class="iconbtn" data-act="jump" aria-label="Search">${icon('search')}</button>
    <button class="iconbtn" data-go="dashboard" aria-label="Dashboard" ${view === 'dashboard' ? 'aria-current="page"' : ''}>${icon('dashboard')}</button>
    <button class="iconbtn" data-go="achievements" aria-label="Achievements" ${view === 'achievements' ? 'aria-current="page"' : ''}>${icon('achievements')}</button>
    <button class="iconbtn" data-go="settings" aria-label="Settings" ${view === 'settings' ? 'aria-current="page"' : ''}>${icon('settings')}</button>`;
  const tabbar = () => NAV.slice(0, 6).filter(([v]) => v !== 'dashboard').map(([v, l]) => `<button data-go="${v}" ${view === v ? 'aria-current="page"' : ''}>${icon(v)}<span>${l}</span>${v === 'review' && reviewN() ? `<b class="count">${reviewN()}</b>` : ''}</button>`).join('');

  function render() {
    $('#side').innerHTML = nav();
    $('#mtop').innerHTML = mtop();
    $('#tabbar').innerHTML = tabbar();
    const isToday = !VIEWS[view] || view === 'today';
    $('#head').innerHTML = isToday ? todayHead() : '';
    $('#skywrap').hidden = !(view === 'study' && !arg);   // the sky lives on Study (Akash, 16 Dec 2026)
    const m = $('#main');
    App.exam = false;
    m.innerHTML = (VIEWS[view] || VIEWS.today)(arg);
    document.documentElement.classList.toggle('in-exam', !!App.exam);
    const key = view + ':' + (arg || '');
    if (lastKey && key !== lastKey && !document.documentElement.classList.contains('m-enter')) { m.classList.remove('pg-in'); void m.offsetWidth; m.classList.add('pg-in'); clearTimeout(render.pg); render.pg = setTimeout(() => m.classList.remove('pg-in'), 1000); }
    lastKey = key;
    $('#pill').hidden = true;   // the floating mini player is gone (Akash, 7 Dec 2026)
    $('#sideopen').innerHTML = icon('sidebar');
    document.documentElement.dataset.view = view;
    document.documentElement.classList.toggle('side-off', S.settings.side === 'off');
    // Performance Day theme (experimental, Akash 17 Dec 2026): css/perf-theme.css, off switch in Settings → Study day
    document.documentElement.classList.toggle('perf-day', S.settings.perfTheme !== 'off' && R.markedPerformance(today()));
    afterRender();
  }
  function afterRender() {
    const sky = $('#sky'), src = skySrc();        // persistent frame: only reloads when its settings change
    if (!$('#skywrap').hidden && sky.dataset.src !== src) { sky.dataset.src = src; sky.src = src; }
    App.afterRender && App.afterRender();
    window.Glass && Glass.apply();
    enhanceSelects();
    document.querySelectorAll('.seg').forEach(placeSeg);
    document.querySelectorAll('[data-count]').forEach(countUp);
  }

  /* ---------- segmented controls: the indicator slides from where it was to the new choice, even across re-renders ---------- */
  const segAt = {};
  function placeSeg(g, i) {
    const key = g.dataset.seg || (g.closest('[id]') || {}).id + ':' + [...document.querySelectorAll('.seg')].indexOf(g);
    let ind = g.querySelector(':scope > .seg-ind');
    if (!ind) { ind = document.createElement('span'); ind.className = 'seg-ind'; ind.setAttribute('aria-hidden', 'true'); g.prepend(ind); }
    const b = g.querySelector(':scope > button.on, :scope > button[aria-pressed="true"]');
    if (!b) { ind.style.opacity = 0; g.classList.add('ready'); return; }
    const to = { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight }, from = segAt[key];
    const put = p => { ind.style.width = p.w + 'px'; ind.style.height = p.h + 'px'; ind.style.transform = `translate(${p.x}px, ${p.y - 3}px)`; };
    ind.style.opacity = '';
    if (from && (from.x !== to.x || from.y !== to.y)) { ind.style.transition = 'none'; put(from); void ind.offsetWidth; ind.style.transition = ''; }
    else if (!g.classList.contains('ready')) { ind.style.transition = 'none'; put(to); void ind.offsetWidth; ind.style.transition = ''; }
    put(to); segAt[key] = to; g.classList.add('ready');
  }
  addEventListener('resize', () => document.querySelectorAll('.seg').forEach(g => { g.classList.remove('ready'); placeSeg(g); }));

  /* ---------- count-ups: a number counts up once per new value ---------- */
  const counted = {};
  const calm = () => S.settings.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(el) {
    const to = +el.dataset.count, key = el.dataset.countKey || el.dataset.count, suf = el.dataset.suffix || '';
    if (calm() || counted[key] === to) { el.textContent = fmt(to) + suf; return; }
    counted[key] = to;
    const t0 = performance.now(), D = 900;
    const f = now => { const p = Math.min(1, (now - t0) / D); el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3)))) + suf; if (p < 1 && el.isConnected) requestAnimationFrame(f); };
    el.textContent = '0' + suf; requestAnimationFrame(f);
  }

  /* ---------- toasts ---------- */
  function toast(text, ic = 'check') {
    const n = document.createElement('div'); n.className = 'toast-plain'; n.innerHTML = `${icon(ic)}<span>${esc(text)}</span>`;
    $('#toasts').appendChild(n);
    setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 320); }, 3600);
  }

  /* ---------- running-timer pill (glass, floats on every screen) ---------- */
  function pill() {
    if (!S.running) return '';
    return `<span class="pulse"></span><span class="pill-ch">${esc(chTitle(S.running.chapterId))}</span>
      <b data-live="elapsed">${clock(Timer.elapsed())}</b><button class="pill-stop" data-act="stop">${icon('stop')}Stop</button>`;
  }
  // updated every second by timing.js — touches text only, never re-renders
  App.tick = function () {
    const t = today();
    document.querySelectorAll('[data-live="elapsed"]').forEach(e => e.textContent = clock(Timer.elapsed()));
    document.querySelectorAll('[data-live="mins"]').forEach(e => e.textContent = hm(R.minutesOn(t)));
    const left = R.timerTarget(t) - R.minutesOn(t);
    document.querySelectorAll('[data-live="left"]').forEach(e => e.textContent = left > 0 ? hm(left) : 'Target met');
    const ring = $('#ring-fg'); if (ring) ring.style.strokeDashoffset = ringOffset();
    (App.onTick || []).forEach(f => f());
  };
  const RING_C = 2 * Math.PI * 92;
  const ringOffset = () => { const t = today(); return RING_C * (1 - Math.min(1, R.minutesOn(t) / R.timerTarget(t))); };

  /* ---------- sky panel ---------- */
  function skySeason() {
    const s = S.settings.sky.season; if (s !== 'auto') return s;
    const m = new Date().getMonth() + 1;            // Indian year: Dec–Feb winter (no snow), Mar spring, Apr–Sep summer, Oct–Nov autumn
    return m === 12 || m <= 2 ? 'winter' : m === 3 ? 'spring' : m <= 9 ? 'summer' : 'autumn';
  }
  const skySrc = () => `sky/sky.html?embed&live&atmosphere=${S.settings.sky.atmosphere}&season=${skySeason()}&weather=${S.settings.sky.weather}`;

  /* ================= TODAY ================= */
  VIEWS.today = function () {
    const t = today(), mins = R.minutesOn(t), target = R.timerTarget(t), d = S.days[t] || {};
    const perf = R.markedPerformance(t), st = R.streak();
    const acc = S.attempts.length ? Math.round(S.attempts.filter(a => a.ok).length / S.attempts.length * 100) : null;
    const lv = R.level(), lo = 80 * (lv - 1) ** 2, hi = 80 * lv ** 2;
    const sess = R.sessionsOn(t), rc = reviewN(), both = R.bubbles(t) === 2, miss = todaysMisses();
    return `
    <section class="stats4">
      <div class="stat card"><span class="stat-ic orange">${icon('flame')}</span><b>${st}<small> ${st === 1 ? 'day' : 'days'}</small></b><span>Streak</span></div>
      <div class="stat card"><span class="stat-ic blue">${icon('clock')}</span><b data-live="mins">${hm(mins)}</b><span>Studied today${extrasLine(t)}</span></div>
      <div class="stat card"><span class="stat-ic green">${icon('target')}</span><b>${acc == null ? '–' : acc + '<small>%</small>'}</b><span>Accuracy</span></div>
      <div class="stat card"><span class="stat-ic pink">${icon('star')}</span><b>Level ${lv}</b><span class="xpbar" title="${fmt(S.xp - lo)} of ${fmt(hi - lo)} XP to the next level"><i style="width:${(S.xp - lo) / (hi - lo) * 100}%"></i></span></div>
    </section>

    <section class="quick">
      ${timerCard()}
      ${window.Learn ? Learn.todCard() : ''}
      <button class="qcard card" data-go="review"><span class="qc-ic red">${icon('review')}</span><b>Review</b><span>${rc ? `${rc} ${rc === 1 ? 'question' : 'questions'} waiting to be answered right.` : 'Empty for now. Missed questions land here.'}</span><span class="qc-go">Open Review ${icon('arrow')}</span></button>
    </section>

    <section class="card sheet ${both ? 'sheet-done' : ''}">
      <h2>Today’s sheet</h2>
      <div class="omr-row">${bub(R.bubble1(t), 'Study target', 'pop')}<div><b>Study ${hm(R.baseTarget(t))}${perf ? ` · Performance target ${hm(target)}` : ''}</b><span class="muted">Today: <span data-live="mins">${hm(mins)}</span> logged, <span data-live="left">${mins >= target ? 'Target met' : hm(target - mins)}</span> left.</span></div>
        <div class="task-act">${targetControls(t)}</div></div>
      <div class="omr-row">${bub(R.bubble2(t), '50 questions + Review', 'pop')}<div><b>Answer ${R.DAILY_Q} questions and clear today’s misses</b><span class="muted">Today: ${d.mcq || 0} of ${R.DAILY_Q} questions${miss ? `, ${miss} ${miss === 1 ? 'miss' : 'misses'} still in Review` : ''}. Either order.</span></div>
        <div class="task-act">${miss ? `<button class="btn small ghost" data-go="review">Clear misses</button>` : ''}<button class="btn small" data-go="practice">Start a practice set</button></div></div>
    </section>

    <section class="two">
      ${streakCard()}
      <section class="card recent">
        <h2>Today’s sessions</h2>
        ${sess.length ? `<ul class="rs">${sess.map(s => `<li>
            <div><b>${esc(chTitle(s.chapterId))}</b><span class="muted">${tm(s.start)} – <button class="link" data-act="edit-end" data-id="${s.id}" title="Edit end time">${tm(s.end)}</button> · ${s.kind[0].toUpperCase() + s.kind.slice(1)} · ${s.productivity}/10</span></div>
            <b class="rs-v">${hm((s.end - s.start) / 60000)}</b></li>`).join('')}</ul>`
          : '<p class="muted">No sessions yet today. Sessions under 20 minutes are not kept.</p>'}
        <button class="btn small ghost" data-go="study">Open Study</button>
      </section>
    </section>`;
  };
  // the streak: the last 14 days as OMR bubbles (full, half, blank)
  function streakCard() {
    const t = today(), st = R.streak();
    const days = [...Array(14)].map((_, i) => Store.addDays(t, i - 13));
    return `<section class="card streak"><h2>Streak</h2>
      <div class="sk-n"><b data-count="${st}">${st}</b><span>${st === 1 ? 'day' : 'days'} in a row</span></div>
      <div class="sk-row">${days.map(ds => { const b = R.bubbles(ds);
        return `<span class="sk-d ${ds === t ? 'today' : ''}"><span class="bub ${b === 2 ? 'filled' : b === 1 ? 'half' : ''}" title="${longDate(ds)}"></span><small>${'SMTWTFS'[Store.weekday(ds)]}</small></span>`; }).join('')}</div>
      <p class="muted small">A filled bubble is a full day, a half-filled one a half day. Both keep the streak; a blank day breaks it.</p></section>`;
  }
  // Today's quick timer: a compact dark card (the full timer is on Study)
  function timerCard() {
    const t = today(), mins = R.minutesOn(t), target = R.timerTarget(t), next = R.upNext(), nextCh = next && R.chapter(next), run = S.running;
    return `
      <div class="qcard card primary ${R.markedPerformance(t) ? 'perf' : ''}">
        <span class="qc-ic blue">${icon(run ? 'clock' : 'play')}</span>
        <b>${esc(run ? chTitle(run.chapterId) : nextCh ? `Ch ${nextCh.ch.n} · ${nextCh.ch.title}` : 'Every chapter is done')}</b>
        <span class="muted">${run ? `<b class="qc-clock" data-live="elapsed">${clock(Timer.elapsed())}</b> this session · started ${tm(run.start)}`
          : `${nextCh ? esc(nextCh.course.short) + ' · ' + (R.kindFor(next) === 'revision' ? 'Revision' : 'Study') + ' · ' : ''}<span data-live="left">${mins >= target ? 'Target met' : hm(target - mins)}</span>${mins >= target ? '' : ' to go'}`}</span>
        <span class="qc-acts">${run
          ? `<button class="qc-go" data-act="stop">Stop session ${icon('arrow')}</button>`
          : `<button class="qc-go" data-act="start" data-ch="${next || ''}">Start now ${icon('arrow')}</button><button class="qc-later" data-act="start" data-ch="">Pick chapter later</button>`}</span>
      </div>`;
  }
  const todaysMisses = () => ((S.days[today()] || {}).mcqIds || []).filter(id => S.review[id]).length;

  function todayHead() {
    const t = today(), perf = R.markedPerformance(t), b = R.bubbles(t);
    return `<header class="today-head">
      <div><span class="eyebrow">${longDate(t)}${perf ? ' &nbsp;<span class="perf-tag">Performance Day</span>' : ''}</span>
        <h1>${greeting()}, ${esc(S.profile.name)}</h1>
        <p class="sub">${b === 2 ? 'Both bubbles filled. The day is yours.' : b === 1 ? 'One more bubble to fill today.' : 'Two bubbles to fill today.'}</p></div>
      ${heartsHTML()}
    </header>`;
  }

  function extrasLine(t) {
    const x = S.extras[t] || {}, l = (x.learn || 0) / 60, p = (x.practice || 0) / 60;
    return (l >= 1 ? ` · +${hm(l)} Learn` : '') + (p >= 1 ? ` · +${hm(p)} Practice` : '');
  }
  function targetControls(t) {
    const used = R.reductionsUsed(t), perf = R.markedPerformance(t), started = R.startedToday(t);
    return `${perf ? '' : `<button class="btn small ghost" data-act="lower">Lower · ${R.REDUCE_PER_MONTH - used} left</button>`}
      <button class="btn small ghost" data-act="raise">Raise</button>
      ${started ? '' : `<button class="btn small ghost" data-act="perf">${perf ? 'Make normal day' : 'Make Performance Day'}</button>`}`;
  }

  /* ================= STUDY ================= */
  VIEWS.study = function (courseId) {
    if (courseId) return studyCourse(courseId);
    const p = R.pace(), t = today();
    return `<header class="page-head"><h1>Study</h1><p class="sub">${p.left} chapters left · ${p.days} days to 1 June 2027 · about ${p.perChapter.toFixed(1)} days a chapter</p></header>
    <section class="courses">${SYLLABUS.courses.map(c => {
      const done = c.chapters.filter(ch => S.chapters[ch.id].done).length, mins = courseMinutes(c);
      return `<button class="card course" data-go="study" data-arg="${c.id}"><span class="c-short">${c.short}</span><b>${esc(c.name)}</b>
        <span class="muted">${done} of ${c.chapters.length} chapters · ${hm(mins)} studied</span><span class="bar"><i style="width:${done / c.chapters.length * 100}%"></i></span></button>`;
    }).join('')}</section>
    ${calendar()}
    <section class="study-top">${timerCard()}${timeTracker()}</section>
    ${cal.mode === 'week' ? dayEffectiveness() : weeklyEffectiveness(cal.anchor.slice(0, 7))}`;
  };

  /* Time Tracker: every session of the last 14 days as a table, newest first, with a total per day */
  function timeTracker() {
    const t = today(), from = Store.addDays(t, -13);
    const days = [...new Set(S.sessions.map(x => Store.dayOf(x.start)).filter(d => d >= from && d <= t))].sort().reverse();
    const wk = S.sessions.filter(x => Store.dayOf(x.start) >= Store.addDays(t, -weekday(t))).reduce((a, x) => a + (x.end - x.start), 0) / 60000;
    const rows = days.map(d => {
      const ss = R.sessionsOn(d).slice().sort((x, y) => y.start - x.start), tot = ss.reduce((a, x) => a + (x.end - x.start), 0) / 60000;
      return `<tr class="tt-day"><th colspan="4">${d === t ? 'Today' : Store.parse(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</th><th class="num">${hm(tot)}</th><th class="num">${R.sessionsOn(d).length && d !== t ? pct(R.effectiveness(d)) : ''}</th></tr>`
        + ss.map(x => { const m = x.chapterId && R.chapter(x.chapterId); return `<tr><td class="tt-time">${tm(x.start)}–${tm(x.end)}</td><td class="tt-ch">${m ? `<span class="c-tag">${m.course.short}</span>Ch ${m.ch.n} · ${esc(m.ch.title)}` : '<span class="muted">No chapter</span>'}</td>
          <td><span class="tag ${x.kind}">${x.kind}</span></td><td></td><td class="num">${hm((x.end - x.start) / 60000)}</td><td class="num">${x.productivity}/10</td></tr>`; }).join('');
    }).join('');
    return `<section class="card tracker"><div class="sheet-h"><h2>Time Tracker</h2><span class="muted small">This week ${hm(wk)} · last 14 days</span></div>
      ${rows ? `<div class="tt-wrap"><table class="tt"><thead><tr><th>Time</th><th>Chapter</th><th>Type</th><th></th><th class="num">Hours</th><th class="num">Prod.</th></tr></thead><tbody>${rows}</tbody></table></div>`
        : '<p class="muted">No sessions in the last two weeks. Start the timer and every session lands here.</p>'}</section>`;
  }

  /* Calendar: month or week, and a scheduler — each chapter's first session (started) and the day it was marked done (finished) */
  const cal = { mode: 'month', anchor: Store.today() };
  function schedule() {
    const out = {}, add = (d, x) => (out[d] || (out[d] = [])).push(x);
    SYLLABUS.courses.forEach(c => c.chapters.forEach(ch => {
      const ss = S.sessions.filter(x => x.chapterId === ch.id); if (!ss.length && !S.chapters[ch.id].done) return;
      const lab = `${c.short} ${ch.n}`, title = `${c.short} Ch ${ch.n} · ${ch.title}`;
      if (ss.length) add(Store.dayOf(Math.min(...ss.map(x => x.start))), { k: 'start', lab, title });
      if (S.chapters[ch.id].done) { const d = S.chapters[ch.id].doneAt || (ss.length ? Store.dayOf(Math.max(...ss.map(x => x.end))) : null); d && add(d, { k: 'end', lab, title }); }
    }));
    return out;
  }
  const chip = x => `<span class="sch ${x.k}" title="${esc(x.title)} · ${x.k === 'start' ? 'started' : 'finished'}">${x.k === 'start' ? '▸' : '✓'} ${esc(x.lab)}</span>`;
  function dayCls(ds) { const t = today(); return ds > t || ds < S.startedOn ? 'future' : ds === t ? 'today ' + (R.bubbles(t) === 2 ? 'full' : '') : R.dayClass(ds); }
  function calendar() {
    const t = today(), sch = schedule(), a = cal.anchor, wk = cal.mode === 'week';
    const sun = Store.addDays(a, -weekday(a)), month = a.slice(0, 7);
    const title = wk ? `${Store.parse(sun).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} – ${Store.parse(Store.addDays(sun, 6)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`
      : Store.parse(month + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const h = R.hearts(month);
    const head = `<div class="cal-bar"><h2>${title}</h2><div class="cal-nav"><button class="icon-btn" data-act="cal-move" data-d="-1" aria-label="Previous">${icon('back')}</button><button class="btn small ghost" data-act="cal-today">Today</button><button class="icon-btn" data-act="cal-move" data-d="1" aria-label="Next">${icon('next')}</button></div>
      <div class="seg" data-seg="cal"><button class="${wk ? '' : 'on'}" data-act="cal-mode" data-v="month">Month</button><button class="${wk ? 'on' : ''}" data-act="cal-mode" data-v="week">Week</button></div></div>
      <p class="muted small cal-sub">Performance Days due: ${h.required} · Hearts won back: ${h.wonBack} of ${R.WIN_BACK_MAX} · ▸ chapter started · ✓ chapter finished</p>`;
    let body;
    if (wk) {
      body = `<div class="wk">${[...Array(7)].map((_, i) => {
        const ds = Store.addDays(sun, i), ss = R.sessionsOn(ds).slice().sort((x, y) => x.start - y.start), past = R.judged(ds) || ds === t, mins = R.minutesOn(ds);
        return `<div class="wk-d ${ds === t ? 'is-today' : ''}"><div class="wk-h cal-d ${dayCls(ds)} ${R.isPerformanceDay(ds) ? 'perf' : ''}"><span>${'SMTWTFS'[i]}</span><b>${+ds.slice(8)}</b>${past && ss.length ? `<i>${pct(R.effectiveness(ds))}</i>` : ''}</div>
          ${(sch[ds] || []).map(chip).join('')}
          ${ss.map(x => { const m = x.chapterId && R.chapter(x.chapterId); return `<div class="wk-s ${x.kind}"><span>${tm(x.start)}–${tm(x.end)}</span><b>${m ? `${m.course.short} Ch ${m.ch.n}` : 'No chapter'}</b><small>${hm((x.end - x.start) / 60000)} · ${x.productivity}/10</small></div>`; }).join('')}
          ${mins ? `<span class="wk-tot">${hm(mins)}</span>` : ''}</div>`;
      }).join('')}</div>`;
    } else {
      const [y, m] = month.split('-').map(Number), n = new Date(y, m, 0).getDate(), lead = weekday(month + '-01');
      body = `<div class="cal">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(x => `<span class="cal-h">${x}</span>`).join('')}${[...Array(lead)].map(() => '<span></span>').join('')}${[...Array(n)].map((_, i) => {
        const ds = Store.dstr(new Date(y, m - 1, i + 1)), past = R.judged(ds) || ds === t, it = sch[ds] || [];
        return `<span class="cal-d ${dayCls(ds)} ${R.isPerformanceDay(ds) ? 'perf' : ''} ${it.length ? 'has-sch' : ''}" title="${ds}${past ? ' · ' + pct(R.effectiveness(ds)) + ' effective' : ''}"><b>${i + 1}</b>${past && R.sessionsOn(ds).length ? `<i>${pct(R.effectiveness(ds))}</i>` : ''}${it.length ? `<span class="sch-list">${it.slice(0, 2).map(chip).join('')}${it.length > 2 ? `<span class="sch more">+${it.length - 2}</span>` : ''}</span>` : ''}</span>`;
      }).join('')}</div>`;
    }
    return `<section class="card calendar">${head}${body}
      <div class="cal-key"><span><i style="background:var(--accent)"></i>Full day</span><span><i style="background:linear-gradient(var(--fill) 50%,color-mix(in srgb,var(--accent) 30%,var(--card)) 50%)"></i>Half day</span><span><i style="background:repeating-linear-gradient(135deg,var(--fill) 0 3px,var(--bad-wash) 3px 5px)"></i>Blank day</span><span><i style="background:linear-gradient(135deg,var(--legend-2),var(--legend-3));border-radius:50%;width:8px;height:8px"></i>Performance Day</span><span>% = effectiveness</span></div></section>`;
  }
  const sundaysOf = month => { const [y, m] = month.split('-').map(Number); return [...Array(new Date(y, m, 0).getDate())].map((_, i) => Store.dstr(new Date(y, m - 1, i + 1))).filter(ds => weekday(ds) === 0); };
  function weeklyEffectiveness(month) {
    const t = today(), ws = sundaysOf(month).filter(s => s <= t);
    return `<section class="card"><div class="sheet-h"><h2>Weekly effectiveness</h2><span class="muted small">Average of each week’s days · Sunday to Saturday</span></div>
      ${ws.length ? `<div class="weff">${ws.map((s, i) => { const e = R.weekEffectiveness(s) || 0; return `<div class="weff-r"><span>Week ${i + 1}<small>${Store.parse(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} – ${Store.parse(Store.addDays(s, 6)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</small></span>
        <span class="weff-bar"><i style="width:${Math.min(100, e * 100 / 1.2)}%" class="${e >= 1 ? 'ok' : ''}"></i><em style="left:${100 / 1.2}%"></em></span><b>${pct(R.weekEffectiveness(s))}</b></div>`; }).join('')}</div>`
        : '<p class="muted">No weeks to show for this month yet.</p>'}</section>`;
  }
  // week view: each day's effectiveness for the week on the calendar
  function dayEffectiveness() {
    const t = today(), sun = Store.addDays(cal.anchor, -weekday(cal.anchor));
    return `<section class="card"><div class="sheet-h"><h2>Day’s effectiveness</h2><span class="muted small">Hours ÷ target × productivity ÷ 9 · week of ${Store.parse(sun).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span></div>
      <div class="weff">${[...Array(7)].map((_, i) => { const ds = Store.addDays(sun, i), has = ds <= t && R.sessionsOn(ds).length, e = has ? R.effectiveness(ds) : 0;
        return `<div class="weff-r"><span>${Store.parse(ds).toLocaleDateString('en-IN', { weekday: 'long' })}<small>${Store.parse(ds).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}${R.isPerformanceDay(ds) ? ' · Performance Day' : ''}</small></span>
        <span class="weff-bar"><i style="width:${Math.min(100, e * 100 / 1.2)}%" class="${e >= 1 ? 'ok' : ''}"></i><em style="left:${100 / 1.2}%"></em></span><b>${has ? pct(e) : '–'}</b></div>`; }).join('')}</div></section>`;
  }
  function monthSummary(month) {
    const t = today(), [y, m] = month.split('-').map(Number), all = [...Array(new Date(y, m, 0).getDate())].map((_, i) => Store.dstr(new Date(y, m - 1, i + 1)));
    const judged = all.filter(d => d <= t && d >= S.startedOn && R.judged(d)), mins = all.reduce((a, d) => a + R.minutesOn(d), 0);
    const cnt = k => judged.filter(d => R.dayClass(d) === k).length, worked = all.filter(d => d <= t && R.sessionsOn(d).length);
    const eff = worked.length ? worked.reduce((a, d) => a + R.effectiveness(d), 0) / worked.length : null, h = R.hearts(month);
    const done = SYLLABUS.courses.flatMap(c => c.chapters).filter(ch => (S.chapters[ch.id].doneAt || '').startsWith(month)).length;
    const box = (v, l) => `<div class="ms"><b>${v}</b><span>${l}</span></div>`;
    return `<section class="card"><div class="sheet-h"><h2>${Store.parse(month + '-01').toLocaleDateString('en-IN', { month: 'long' })} at a glance</h2></div>
      <div class="msum">${box(hm(mins), 'Studied')}${box(eff == null ? '–' : pct(eff), 'Average effectiveness')}${box(cnt('full'), 'Full days')}${box(cnt('half'), 'Half days')}${box(cnt('blank'), 'Blank days')}
        ${box(all.filter(d => d <= t && R.isPerformanceDay(d) && R.minutesOn(d) >= S.settings.performanceTarget).length + ' / ' + h.required, 'Performance Days')}${box(done, 'Chapters finished')}</div></section>`;
  }
  App.ACT = App.ACT || {};
  App.ACT['cal-mode'] = a => { cal.mode = a.dataset.v; render(); };
  App.ACT['cal-today'] = () => { cal.anchor = today(); render(); };
  App.ACT['cal-move'] = a => {
    const d = +a.dataset.d;
    if (cal.mode === 'week') cal.anchor = Store.addDays(cal.anchor, 7 * d);
    else { const [y, m] = cal.anchor.split('-').map(Number); cal.anchor = Store.dstr(new Date(y, m - 1 + d, 1)); }
    render();
  };
  const courseMinutes = c => S.sessions.filter(s => s.chapterId && s.chapterId.startsWith(c.id + '-')).reduce((a, s) => a + (s.end - s.start), 0) / 60000;
  const chapterMinutes = (id, kind) => S.sessions.filter(s => s.chapterId === id && (!kind || s.kind === kind)).reduce((a, s) => a + (s.end - s.start), 0) / 60000;

  function studyCourse(id) {
    const c = SYLLABUS.courses.find(x => x.id === id), done = c.chapters.filter(ch => S.chapters[ch.id].done).length;
    return `<header class="page-head"><button class="link back" data-go="study">${icon('back')}Study</button><h1>${esc(c.name)}</h1><p class="sub">${done} of ${c.chapters.length} chapters done · ${hm(courseMinutes(c))} studied</p></header>
    <section class="card"><ul class="chapters">${c.chapters.map(ch => {
      const dn = S.chapters[ch.id].done, acc = window.Practice && Practice.accuracy(ch.id);
      return `<li class="${dn ? 'done' : ''}"><span class="ch-n">${ch.n}</span><div class="ch-t"><b>${esc(ch.title)}</b>
        <span class="muted">Study ${hm(chapterMinutes(ch.id, 'study'))} · Revision ${hm(chapterMinutes(ch.id, 'revision'))} · Test ${hm(chapterMinutes(ch.id, 'test'))}${acc != null ? ` · Accuracy ${acc}%` : ''}</span></div>
        <button class="chk ${dn ? 'on' : ''}" data-act="done" data-ch="${ch.id}" aria-label="Mark done">${dn ? icon('check') + 'Done' : 'Mark done'}</button>
        ${S.running ? '' : `<button class="btn small ${dn ? 'ghost' : ''}" data-act="start" data-ch="${ch.id}">${icon('play')}${dn ? 'Revise' : 'Study'}</button>`}</li>`;
    }).join('')}</ul></section>`;
  }

  /* ================= SETTINGS ================= */
  const seg = (k, cur, opts, sw) => `<div class="seg" data-seg="${k}">${opts.map(([v, l]) => `<button class="${String(cur) === String(v) ? 'on' : ''}" data-act="set" data-k="${k}" data-v="${v}">${sw ? `<i class="sw sw-${v}"></i>` : ''}${l}</button>`).join('')}</div>`;
  const row = (title, desc, ctl) => `<div class="setrow"><div><b>${title}</b>${desc ? `<span>${desc}</span>` : ''}</div>${ctl}</div>`;
  VIEWS.settings = function () {
    const s = S.settings, sk = s.sky, lp = s.learn || {};
    return `<header class="page-head"><h1>Settings</h1><p class="sub">Comfort for long sessions, the sky, and the rules your day is judged by.</p></header>
    <div class="settings" style="display:flex;flex-direction:column;gap:20px">
      <section class="card"><h2>Comfort</h2><p class="muted">Set the room up for long sessions. These choices stay on this device.</p>
        ${row('Theme', 'Sepia is warmer for long reading. Dark suits late nights. Auto follows this device.', seg('settings.theme', s.theme, THEMES.map(t => [t, TNAME[t]]), 1))}
        ${row('Text size', 'Topics, key points, questions and options.', seg('settings.size', s.size || 'm', [['s', 'Small'], ['m', 'Default'], ['l', 'Large']]))}
        ${row('Motion', 'Entrances, page fades, count-ups and the hearts’ shimmer.', seg('settings.motion', s.motion || 'on', [['on', 'On'], ['off', 'Off']]))}
        ${row('Liquid Glass', 'The sidebar and the page float as panes of glass over the background; cards sit on the glass. Glass is clear and gently warps what is behind it, Frosted blurs it, Blur is plain. Looks best with a picture behind it (below). The timers stay the same in every mode.', seg('settings.glass', ['glass', 'frosted', 'blur'].includes(s.glass) ? s.glass : 'off', [['off', 'Off'], ['glass', 'Glass'], ['frosted', 'Frosted'], ['blur', 'Blur']]))}
        ${['glass', 'frosted', 'blur'].includes(s.glass) ? row('Experimental', 'Deeper glass: four planes of depth, light moving through it like water, crystal edges, metals, film grain, parallax and liquid motion. Heavier on the computer.', seg('settings.lgx', s.lgx === 'on' ? 'on' : 'off', [['off', 'Off'], ['on', 'On']])) : ''}
        ${['glass', 'frosted', 'blur'].includes(s.glass) ? row('Glass background', (s.study || {}).glassBg ? 'Your picture, dimmed a little so text stays readable.' : 'Plain, so nothing competes with the glass. Or put a picture of your own behind it.', `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end"><label class="btn ghost small">${(s.study || {}).glassBg ? 'Change picture' : 'Choose picture'}<input type="file" accept="image/*" data-pick="glassBg" hidden></label>${(s.study || {}).glassBg ? '<button class="btn quiet small" data-act="lg-rmbg">Remove picture</button>' : ''}</div>`) : ''}
      </section>
      <section class="card"><h2>Sky panel</h2><p class="muted">The live sky at the top of Study. The scene itself stays as you built it.</p>
        ${row('Atmosphere', '', seg('settings.sky.atmosphere', sk.atmosphere, [['golden', 'Golden'], ['pastel', 'Pastel'], ['crisp', 'Crisp'], ['midnight', 'Midnight']], 1))}
        ${row('Season', 'Follow the month uses the Indian year: winter Dec–Feb, spring March, summer Apr–Sep, autumn Oct–Nov.', seg('settings.sky.season', sk.season, [['auto', 'Follow the month'], ['spring', 'Spring'], ['summer', 'Summer'], ['autumn', 'Autumn'], ['winter', 'Winter']]))}
        ${row('Weather', '', seg('settings.sky.weather', sk.weather, [['clear', 'Clear'], ['rain', 'Rain'], ['snow', 'Snow']]))}
      </section>
      <section class="card"><h2>Study day</h2>
        ${row('Default day target', 'Changes apply from tomorrow. Today can still be raised, or lowered twice a month.', `<div class="stepper"><button data-act="step" data-k="settings.defaultTarget" data-d="-30" ${s.defaultTarget <= 120 ? 'disabled' : ''} aria-label="Less">−</button><b>${hoursLabel(s.defaultTarget)}</b><button data-act="step" data-k="settings.defaultTarget" data-d="30" ${s.defaultTarget >= 960 ? 'disabled' : ''} aria-label="More">+</button></div>`)}
        ${row('Sundays are Performance Days', 'Every Sunday counts toward 10 hours. Any single Sunday can still be made a normal day before its first session.', seg('settings.sundayPerformance', String(s.sundayPerformance), [['true', 'On'], ['false', 'Off']]))}
        ${row('Performance Day theme', 'On a Performance Day the whole app takes on a violet look. Experimental.', seg('settings.perfTheme', s.perfTheme === 'off' ? 'off' : 'on', [['on', 'On'], ['off', 'Off']]))}
      </section>
      <section class="card"><h2>Learn and Practice</h2>
        ${row('Topic of the day', 'Where the daily topic is picked from: any subject, one subject, or chapters you haven’t finished.', `<div class="row" style="gap:10px;flex-wrap:wrap;justify-content:flex-end">${seg('settings.learn.tod', lp.tod || 'random', [['random', 'Random'], ['subject', 'Subject'], ['pending', 'Pending chapters']])}${(lp.tod || 'random') === 'subject' ? `<select data-act-change="todCourse" aria-label="Subject for the topic of the day">${SYLLABUS.courses.map(c => `<option value="${c.id}" ${(lp.todCourse || 'compliance') === c.id ? 'selected' : ''} title="${esc(c.name)}">${esc(c.short)}</option>`).join('')}</select>` : ''}</div>`)}
        ${row('Highlights in topics', 'Marks the sentences closest to the key point, plus time limits and amounts. Tap one to remove it.', seg('settings.learn.hl', String(lp.hl !== false), [['true', 'On'], ['false', 'Off']]))}
        ${row('Show answers', 'After each question, or all together at the end of a set.', seg('settings.practice.feedback', s.practice.feedback, [['each', 'After each'], ['end', 'At the end']]))}
      </section>
      <section class="card"><h2>You</h2>
        ${row('Name', 'Used in the greeting on Today.', `<form class="row" id="nameForm" style="flex-wrap:nowrap"><input type="text" id="nm" value="${esc(S.profile.name)}" style="width:200px" autocomplete="off"><button class="btn quiet small" type="submit">Save</button></form>`)}
      </section>
      <section class="card startover"><h2>Start over</h2><p class="muted">Deletes every session, test, streak, review and achievement. Subjects, content and settings stay. Requires the master password.</p>
        <form class="so-row" id="wipeForm" autocomplete="off"><label class="pw"><input type="password" id="mpw" placeholder="Master password" aria-label="Master password" autocomplete="new-password">
          <button type="button" class="pw-eye" data-act="pw-eye" aria-label="Show password" title="Show password">${icon('eyeoff')}</button></label>
          <button class="btn danger" type="submit">Delete all progress</button></form>
        <p class="so-msg small" id="wipeMsg" aria-live="polite"></p>
      </section>
      <section class="card"><h2>Still to come</h2>
        <ul class="later"><li>${icon('achievements')}XP table and the full achievement set<span class="pill2 mk">Needs your answers</span></li>
          <li>${icon('settings')}Freeze after lost hearts, unlocked with the master password<span class="pill2 skip">Planned</span></li>
          <li>${icon('review')}GitHub sync across devices<span class="pill2 skip">Planned</span></li>
          <li>${icon('practice')}Past-paper (PYQ) practice<span class="pill2 skip">Waits for the papers</span></li></ul>
      </section>
    </div>`;
  };
  /* ---------- Start over: salted SHA-256 of the master password (the password itself is never stored) ---------- */
  function sha256(s) {
    s = unescape(encodeURIComponent(s));
    const rr = (v, n) => (v >>> n) | (v << (32 - n)), H = [], K = [], comp = {}, W = [], bits = s.length * 8;
    for (let c = 2, n = 0; n < 64; c++) if (!comp[c]) { for (let i = 0; i < 313; i += c) comp[i] = c; H[n] = (c ** .5 * 2 ** 32) | 0; K[n++] = (c ** (1 / 3) * 2 ** 32) | 0; }
    let h = H.slice(0, 8); s += '\x80'; while (s.length % 64 - 56) s += '\x00';
    for (let i = 0; i < s.length; i++) W[i >> 2] |= s.charCodeAt(i) << ((3 - i) % 4) * 8;
    W[W.length] = (bits / 2 ** 32) | 0; W[W.length] = bits;
    for (let j = 0; j < W.length;) {
      const w = W.slice(j, j += 16), old = h; h = h.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2], a = h[0], e = h[4];
        const t1 = h[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & h[5]) ^ (~e & h[6])) + K[i]
          + (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h = [(t1 + t2) | 0].concat(h); h[4] = (h[4] + t1) | 0;
      }
      for (let i = 0; i < 8; i++) h[i] = (h[i] + old[i]) | 0;
    }
    return h.slice(0, 8).map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const PW_SALT = 'cfc2f47f50c92a26d4217382', PW_HASH = '3423e9ded1caace357f20165249a98d82654dae4ecf03caa181568e3b1c1c5fd';
  App.checkMaster = pw => sha256(PW_SALT + pw) === PW_HASH;
  // keeps the syllabus, content, settings and name; deletes sessions, streak history, XP, achievements, review, reading and practice
  function wipeProgress() {
    const keep = { profile: S.profile, settings: S.settings }, b = Object.assign(Store.blank(), keep);
    Object.keys(S).forEach(k => delete S[k]); Object.assign(S, b);
    try { localStorage.setItem(Store.KEY, JSON.stringify(S)); } catch (e) {}
  }

  /* ---------- custom select menus: a styled popover over each native <select>, which stays the source of truth ---------- */
  function enhanceSelects(root) {
    (root || document).querySelectorAll('select:not([data-fx]):not([multiple])').forEach(sel => {
      sel.dataset.fx = 1; sel.classList.add('fx-native'); sel.tabIndex = -1;
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'fx-sel';
      btn.setAttribute('aria-haspopup', 'listbox'); if (sel.style.cssText) btn.style.cssText = sel.style.cssText;
      const lab = sel.closest('label'); if (lab) { const t = lab.querySelector('span'); t && btn.setAttribute('aria-label', t.textContent); }
      else if (sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
      const sync = () => { const o = sel.options[sel.selectedIndex]; btn.innerHTML = `<span class="fx-v">${esc(o ? o.text : '')}</span>${icon('chev')}`; btn.disabled = sel.disabled; };
      sync(); sel.after(btn);
      new MutationObserver(sync).observe(sel, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
      sel.addEventListener('change', sync);
      btn.addEventListener('click', e => { e.preventDefault(); fxOpen(sel, btn); });
      btn.addEventListener('keydown', e => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); fxOpen(sel, btn); } });
    });
  }
  let fx = null;
  function fxClose(focus) { if (!fx) return; fx.menu.remove(); fx.btn.classList.remove('open'); fx.btn.setAttribute('aria-expanded', 'false'); if (focus) fx.btn.focus(); fx = null; }
  function fxOpen(sel, btn) {
    if (fx && fx.sel === sel) return fxClose(true);
    fxClose();
    const menu = document.createElement('ul'); menu.className = 'fx-menu'; menu.setAttribute('role', 'listbox'); menu.tabIndex = -1;
    const opts = [...sel.options];
    menu.innerHTML = opts.map((o, i) => `<li role="option" data-i="${i}" aria-selected="${o.selected}" class="${o.disabled ? 'dim' : ''}">${icon('check')}<span>${esc(o.text)}</span></li>`).join('');
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect(), below = innerHeight - r.bottom - 12, above = r.top - 12;
    menu.style.minWidth = r.width + 'px'; menu.style.maxWidth = Math.max(r.width, Math.min(460, innerWidth - 24)) + 'px';
    const up = below < 240 && above > below, room = Math.min(340, (up ? above : below) - 6);
    menu.style.maxHeight = room + 'px'; menu.classList.toggle('up', up);
    const mw = menu.offsetWidth; menu.style.left = Math.min(r.left, innerWidth - mw - 12) + 'px';
    if (up) menu.style.bottom = (innerHeight - r.top + 6) + 'px'; else menu.style.top = (r.bottom + 6) + 'px';
    fx = { sel, btn, menu, act: Math.max(0, sel.selectedIndex) };
    btn.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
    const hi = (i, scroll) => { fx.act = i; [...menu.children].forEach((li, k) => li.classList.toggle('act', k === i)); scroll && menu.children[i] && menu.children[i].scrollIntoView({ block: 'nearest' }); };
    const pick = i => { if (opts[i] && !opts[i].disabled) { sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true })); } fxClose(true); };
    hi(fx.act, true); menu.focus({ preventScroll: true });
    menu.addEventListener('mousemove', e => { const li = e.target.closest('li'); if (li && +li.dataset.i !== fx.act) hi(+li.dataset.i); });
    menu.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick(+li.dataset.i); });
    let typed = '', tt;
    menu.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); hi(Math.min(opts.length - 1, fx.act + 1), true); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); hi(Math.max(0, fx.act - 1), true); }
      else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); hi(e.key === 'Home' ? 0 : opts.length - 1, true); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(fx.act); }
      else if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); fxClose(true); }
      else if (e.key.length === 1) {
        typed += e.key.toLowerCase(); clearTimeout(tt); tt = setTimeout(() => typed = '', 700);
        const k = opts.findIndex(o => o.text.toLowerCase().startsWith(typed) || o.text.toLowerCase().includes(' ' + typed)); if (k >= 0) hi(k, true);
      }
    });
  }
  document.addEventListener('pointerdown', e => { if (fx && !fx.menu.contains(e.target) && !fx.btn.contains(e.target)) fxClose(); }, true);
  addEventListener('resize', () => fxClose());
  addEventListener('scroll', e => { if (fx && !fx.menu.contains(e.target)) fxClose(); }, true);
  App.enhanceSelects = enhanceSelects;

  function setPath(path, v) { const ks = path.split('.'); let o = S; ks.slice(0, -1).forEach(k => o = o[k] || (o[k] = {})); o[ks.at(-1)] = v; }
  function getPath(path) { return path.split('.').reduce((o, k) => o && o[k], S); }

  /* ---------- modals ---------- */
  function modal(html, cls) { $('#modal-body').innerHTML = html; $('#modal-body').className = 'sheet-m glass ' + (cls || ''); $('#modal').className = 'modal open' + (cls ? ' top' : ''); document.querySelectorAll('#modal .seg').forEach(placeSeg); enhanceSelects($('#modal')); window.Glass && Glass.apply(); }
  App.closeModal = () => { $('#modal').className = 'modal'; };

  App.stopSheet = function (p) {
    const mins = (p.end - p.start) / 60000, short = p.end - p.start < R.MIN_SESSION;
    const cur = p.chapterId && R.chapter(p.chapterId), cid = cur ? cur.course.id : SYLLABUS.courses[0].id;
    const chOpts = c => c.chapters.map(ch => `<option value="${ch.id}" ${ch.id === p.chapterId ? 'selected' : ''}>Ch ${ch.n} · ${esc(ch.title)}</option>`).join('');
    if (short) return modal(`<h2>Session too short</h2><p>${hm(mins)} logged. Sessions under 20 minutes aren’t kept.</p>
      <div class="m-actions"><button class="btn ghost" data-act="m-close">Keep studying</button><button class="btn" data-act="discard">Discard</button></div>`);
    modal(`<h2>Session done · ${hm(mins)}</h2><p>${tm(p.start)} – ${tm(p.end)}</p>
      <div class="field"><label>Subject</label><select id="m-course">${SYLLABUS.courses.map(c => `<option value="${c.id}" ${c.id === cid ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
      <div class="field"><label>Chapter</label><select id="m-ch">${chOpts(SYLLABUS.courses.find(c => c.id === cid))}</select></div>
      <div class="field"><label>Type</label><div class="seg" id="m-kind" data-seg="m-kind">${['study', 'revision', 'test'].map(k => `<button data-k="${k}" class="${R.kindFor(p.chapterId) === k ? 'on' : ''}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div></div>
      <div class="field"><label>How productive was it?</label><div class="prod" id="m-prod">${[...Array(11)].map((_, i) => `<button class="bub" data-p="${i}" aria-label="${i} of 10">${i}</button>`).join('')}</div>
        <div class="prod-scale"><span>Distracted</span><span>Fully focused</span></div></div>
      <p class="error" id="m-err"></p>
      <div class="m-actions"><button class="btn" id="m-save">Save session</button></div>`);
    let prod = null, kind = R.kindFor(p.chapterId);
    const kinds = () => { document.querySelectorAll('#m-kind button').forEach(b => b.classList.toggle('on', b.dataset.k === kind)); placeSeg($('#m-kind')); };
    $('#m-course').onchange = e => { const c = SYLLABUS.courses.find(x => x.id === e.target.value); $('#m-ch').innerHTML = chOpts(c); syncKind(); };
    $('#m-ch').onchange = syncKind;
    function syncKind() { kind = R.kindFor($('#m-ch').value); kinds(); }
    $('#m-kind').onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.dataset.k; kinds(); };
    $('#m-prod').onclick = e => { const b = e.target.closest('button'); if (!b) return; prod = +b.dataset.p; document.querySelectorAll('#m-prod .bub').forEach(x => { x.classList.toggle('filled', x === b); x.classList.remove('pop'); }); void b.offsetWidth; b.classList.add('pop'); $('#m-err').textContent = ''; };
    $('#m-save').onclick = () => {
      if (prod == null) { $('#m-err').textContent = 'Rate the session’s productivity first.'; return; }
      App.closeModal(); Timer.finish(p, { chapterId: $('#m-ch').value, kind, productivity: prod }); toast(`Session saved · ${hm(mins)}`);
    };
  };

  App.stillStudying = () => modal(`<h2>Still studying?</h2><p>This session has passed 3 hours. If there’s no answer in 10 minutes, it ends at the 3-hour mark and you can adjust the end time after.</p>
    <div class="m-actions"><button class="btn ghost" data-act="stop">Stop now</button><button class="btn" data-act="keep">Keep going</button></div>`);

  function editEndModal(id) {
    const s = S.sessions.find(x => x.id === id), d = new Date(s.end);
    const v = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    modal(`<h2>Edit end time</h2><p>Started ${tm(s.start)}. Only today’s sessions can change.</p>
      <div class="field"><label>Ended at</label><input type="time" id="m-end" value="${v}"></div><p class="error" id="m-err"></p>
      <div class="m-actions"><button class="btn ghost" data-act="m-close">Cancel</button><button class="btn" id="m-save">Save</button></div>`);
    $('#m-save').onclick = () => {
      const [h, m] = $('#m-end').value.split(':').map(Number), e = new Date(s.start); e.setHours(h, m, 0, 0);
      const err = Timer.editEnd(id, +e); if (err) { $('#m-err').textContent = err; return; } App.closeModal(); render(); toast('End time updated');
    };
  }
  function targetModal(dir) {
    const t = today(), cur = R.baseTarget(t);
    let v = dir === 'lower' ? Math.max(R.REDUCE_FLOOR, cur - 30) : cur + 30;
    const lo = dir === 'lower' ? R.REDUCE_FLOOR : cur + 30, hi = dir === 'lower' ? cur - 30 : 960;
    const draw = () => { $('#m-v').textContent = hoursLabel(v); $('#m-dn').disabled = v <= lo; $('#m-up').disabled = v >= hi; };
    modal(`<h2>${dir === 'lower' ? 'Lower' : 'Raise'} today’s target</h2>
      <p>${dir === 'lower' ? `Down to 2 hours at the lowest. ${R.REDUCE_PER_MONTH - R.reductionsUsed(t)} of ${R.REDUCE_PER_MONTH} reductions left this month.` : 'Raise as often as you like.'} Now ${hoursLabel(cur)}.</p>
      <div class="field" style="align-items:center"><div class="stepper" style="transform:scale(1.15);margin:10px 0"><button id="m-dn" aria-label="Less">−</button><b id="m-v"></b><button id="m-up" aria-label="More">+</button></div></div>
      <p class="error" id="m-err"></p><div class="m-actions"><button class="btn ghost" data-act="m-close">Cancel</button><button class="btn" id="m-save">Set target</button></div>`);
    if (lo > hi) { $('#m-save').disabled = true; $('#m-err').textContent = 'The target is already at the 2-hour floor.'; }
    draw();
    $('#m-dn').onclick = () => { v = Math.max(lo, v - 30); draw(); };
    $('#m-up').onclick = () => { v = Math.min(hi, v + 30); draw(); };
    $('#m-save').onclick = () => { const err = R.setTarget(t, v); if (err) { $('#m-err').textContent = err; return; } App.closeModal(); render(); toast(`Today’s target is ${hoursLabel(v)}`); };
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { go(g.dataset.go, g.dataset.arg); return; }
    const a = e.target.closest('[data-act]'); if (!a || a.disabled) return;
    const act = a.dataset.act;
    if (act === 'start') Timer.start(a.dataset.ch || null);
    else if (act === 'stop') { App.closeModal(); Timer.stop(); }
    else if (act === 'keep') { Timer.keepGoing(); App.closeModal(); }
    else if (act === 'discard') { App.closeModal(); Timer.discard(); }
    else if (act === 'm-close') App.closeModal();
    else if (act === 'done') { const c = S.chapters[a.dataset.ch]; c.done = !c.done; if (c.done) c.doneAt = today(); else delete c.doneAt; Store.save(); render(); if (c.done) toast('Chapter marked done. Its sessions count as Revision now.'); }
    else if (act === 'edit-end') editEndModal(a.dataset.id);
    else if (act === 'lower' || act === 'raise') targetModal(act);
    else if (act === 'perf') { const t = today(); const err = R.setPerformance(t, !R.markedPerformance(t)); if (err) alertBox(err); render(); }
    else if (act === 'theme') { S.settings.theme = THEMES[(THEMES.indexOf(S.settings.theme) + 1) % THEMES.length]; Store.save(); applyTheme(); render(); }
    else if (act === 'set') { const k = a.dataset.k; let v = a.dataset.v; if (v === 'true' || v === 'false') v = v === 'true'; setPath(k, v); Store.save(); applyTheme(); render(); }
    else if (act === 'step') { const k = a.dataset.k; setPath(k, Math.min(960, Math.max(120, getPath(k) + +a.dataset.d))); Store.save(); render(); }
    else if (act === 'side') { S.settings.side = S.settings.side === 'off' ? 'on' : 'off'; Store.save(); document.documentElement.classList.toggle('side-off', S.settings.side === 'off'); }
    else if (act === 'jump') window.Learn ? Learn.jump() : null;
    else if (App.ACT[act]) App.ACT[act](a, e);
  });
  App.ACT['pw-eye'] = b => { const i = $('#mpw'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = icon(show ? 'eye' : 'eyeoff'); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); i.focus(); };
  document.addEventListener('submit', e => {
    if (e.target.id !== 'wipeForm') return;
    e.preventDefault(); const i = $('#mpw'), msg = $('#wipeMsg');
    if (!App.checkMaster(i.value)) { msg.textContent = i.value ? 'That is not the master password.' : 'Enter the master password first.'; msg.className = 'so-msg small bad'; i.classList.remove('shake'); void i.offsetWidth; i.classList.add('shake'); i.select(); return; }
    if (!confirm('Delete all progress? Sessions, streaks, review, reading and achievements go. This cannot be undone.')) return;
    if (S.running && window.Timer) try { Timer.discard(); } catch (x) {}
    wipeProgress(); render(); toast('All progress deleted. A fresh start.');
  });
  document.addEventListener('submit', e => {
    if (e.target.id !== 'nameForm') return;
    e.preventDefault(); const v = $('#nm').value.trim(); if (!v) return;
    S.profile.name = v; Store.save(); toast('Name saved');
  });
  document.addEventListener('change', e => {
    const el = e.target.closest('[data-set]'); if (!el) return;
    let v = el.value; if (v === 'true' || v === 'false') v = v === 'true'; else if (el.type === 'number') v = Math.round(parseFloat(v) * (+el.dataset.mult || 1));
    setPath(el.dataset.set, v); Store.save(); applyTheme();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') App.closeModal();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); window.Learn && Learn.jump(); }
  });
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') App.closeModal(); });
  function alertBox(msg) { modal(`<p style="color:var(--ink)">${esc(msg)}</p><div class="m-actions"><button class="btn" data-act="m-close">OK</button></div>`); }

  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const s = S.settings, t = THEMES.includes(s.theme) ? s.theme : 'auto', d = document.documentElement;
    d.dataset.size = s.size || 'm';
    if (s.motion === 'off') d.dataset.motion = 'off'; else delete d.dataset.motion;
    // Liquid Glass (Akash, 17 Dec 2026): css/glass.css, html[data-glass=glass|frosted|blur]; surfaces cross-fade on a switch
    const g = ['glass', 'frosted', 'blur'].includes(s.glass) ? s.glass : '';
    if ((d.dataset.glass || '') !== g) {
      if (applyTheme.ran && !calm()) { d.classList.add('lg-swap'); clearTimeout(applyTheme.sw); applyTheme.sw = setTimeout(() => d.classList.remove('lg-swap'), 700); }
      if (g) d.dataset.glass = g; else delete d.dataset.glass;
    }
    // the background picture behind the glass (Settings → Comfort → Glass background)
    const bg = (s.study || {}).glassBg;
    d.classList.toggle('lg-pic', !!bg);
    if (bg) d.style.setProperty('--lg-pic', `url("${bg}")`); else d.style.removeProperty('--lg-pic');
    d.classList.toggle('lgx', !!g && s.lgx === 'on');   // experimental glass (css/glass-x.css, js/glass-x.js)
    window.Glass && Glass.apply(); window.GlassX && GlassX.apply();
    const want = t === 'auto' ? (darkMQ.matches ? 'dark' : 'light') : t;
    if (d.dataset.theme === want && applyTheme.ran) return;
    const doIt = () => { d.dataset.theme = want; window.Glass && Glass.apply(); const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = getComputedStyle(document.body).backgroundColor; };
    if (document.startViewTransition && applyTheme.ran && !calm()) { const v = document.startViewTransition(doIt); v.ready.catch(() => {}); } else doIt();
    applyTheme.ran = true;
  }
  darkMQ.addEventListener && darkMQ.addEventListener('change', () => { if (S.settings.theme === 'auto') applyTheme(); });

  /* ---------- shared with js/learn.js, js/practice.js, js/achievements.js ---------- */
  App.ACT = App.ACT || {};
  App.VIEWS = VIEWS;
  App.h = { $, esc, icon, hm, clock, tm, pct, fmt, nice, chTitle, modal, longDate, toast, bub };
  App.where = () => ({ view, arg });
  App.placeSeg = placeSeg;
  App.applyTheme = applyTheme;
  App.toast = toast;

  /* ---------- boot (called from index.html after every script has loaded) ---------- */
  App.boot = function () {
    applyTheme();
    render();
    if (S.running && S.running.prompt === 'timeout') Timer.stop(S.running.start + R.PROMPT_AT);
    else if (S.running && S.running.prompt === 'asked') App.stillStudying();
    setInterval(() => { if (view === 'today' && !$('#modal').classList.contains('open')) { /* day rollover */ if (App._day !== today()) { App._day = today(); render(); } } }, 30000);
    App._day = today();
  };
  App.render = render; App.go = go;
})();
