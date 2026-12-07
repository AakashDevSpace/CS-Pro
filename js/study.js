/* study.js — the Study page (7 Dec 2026, after Akash's Notion Study Dashboard).
   Order: Cover + quote · Classes · Week (with scheduler) · Study Timer | Sessions · Study Analytics · Study Performance.
   Presentation only: rules live in rules.js, the timer in timing.js. Today's quick timer (app.js timerCard) is separate.
   The course page (Study → subject) is still app.js's. Stored here: S.plan (scheduler) and S.settings.study (cover, quote, picture). */
(function () {
  const { esc, icon, hm, clock, tm, pct, modal, toast } = App.h;
  const R = Rules, today = () => Store.today(), P = Store.parse, D = Store.addDays, weekday = Store.weekday;
  const oldStudy = App.VIEWS.study;                      // keeps the course page
  const cal = { anchor: Store.today() };
  const ui = { sess: 'today' };
  window.Study = { cal, ui };

  const fmtD = (ds, o) => P(ds).toLocaleDateString('en-IN', o);
  const HUE = { esg: 'var(--green)', drafting: 'var(--orange)', compliance: 'var(--indigo)', ifsca: 'var(--teal)', smcf: 'var(--purple)', crvi: 'var(--pink)', ibc: 'var(--red)' };
  const hue = id => HUE[id] || 'var(--accent)';
  const ON_HOLD = ['ifsca'];
  const sessMins = x => (x.end - x.start) / 60000;
  const kindName = k => k ? k[0].toUpperCase() + k.slice(1) : '';
  const conf = () => S.settings.study || (S.settings.study = {});
  const plan = () => S.plan || (S.plan = []);
  const sec = (key, cls, html) => `<section data-st="${key}" class="st-sec ${cls || ''}">${html}</section>`;
  const head2 = (title, cap, right) => `<div class="st-h"><div><h2 class="st-h2">${title}</h2>${cap ? `<p class="st-cap">${cap}</p>` : ''}</div>${right || ''}</div>`;

  App.VIEWS.study = function (arg) {
    if (arg) return oldStudy(arg);
    return `<div class="st-page">${cover()}${classes()}${week()}${sec('focus', 'st-focus', studyTimer() + sessions())}${analytics()}${performance()}</div>`;
  };

  /* ---------- 1 · cover + quote ---------- */
  const DEFAULT_QUOTE = 'How Can We Fail When We’re Destined To Win!';
  function cover() {
    const c = conf(), p = R.pace();
    const img = c.cover ? `<img src="${c.cover}" alt="" draggable="false" style="object-position:50% ${c.coverY == null ? 50 : c.coverY}%">` : '';
    return `<header class="st-cover-wrap">
      <div class="st-cover ${c.cover ? '' : 'empty'}" data-cover>${img}
        <div class="st-cover-tools">${c.cover ? `<button data-act="st-repos">Reposition</button>` : ''}<label>${c.cover ? 'Change' : 'Add cover'}<input type="file" accept="image/*" data-pick="cover" hidden></label>${c.cover ? `<button data-act="st-rmimg" data-k="cover" aria-label="Remove cover">${icon('close')}</button>` : ''}</div>
        <div class="st-repos-hint">Drag the picture to reposition · <button data-act="st-repos-done">Done</button></div></div>
      <div class="st-title"><h1>Study</h1><p class="st-sub">${p.left} chapters left · ${p.days} days to 1 June 2027</p></div>
      <div class="st-quote">${icon('quote')}<span contenteditable="plaintext-only" spellcheck="false" data-quote aria-label="Your quote. Click to edit">${esc(c.quote || DEFAULT_QUOTE)}</span></div>
    </header>`;
  }
  // pictures are scaled down before they're kept, so localStorage stays small
  function readImage(file, maxW, cb) {
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => {
      const s = Math.min(1, maxW / im.width), cv = document.createElement('canvas');
      cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      cb(cv.toDataURL('image/jpeg', .84));
    }; im.src = r.result; };
    r.readAsDataURL(file);
  }
  document.addEventListener('change', e => {
    const inp = e.target.closest('[data-pick]'); if (inp && inp.files[0]) {
      const k = inp.dataset.pick;
      readImage(inp.files[0], k === 'cover' ? 2000 : 900, url => {
        if (k.startsWith('class:')) (conf().covers || (conf().covers = {}))[k.slice(6)] = url;
        else { conf()[k] = url; if (k === 'cover') conf().coverY = 50; }
        Store.save(); App.render();
      });
    }
    if (e.target.id === 'st-course') { document.getElementById('st-ch').innerHTML = chOpts(e.target.value); syncKind(); }
    if (e.target.id === 'st-ch') syncKind();
    if (e.target.id === 'pl-course') document.getElementById('pl-ch').innerHTML = chOpts(e.target.value);
  });
  document.addEventListener('focusout', e => {
    if (!e.target.matches || !e.target.matches('[data-quote]')) return;
    const v = e.target.textContent.trim(); conf().quote = v || DEFAULT_QUOTE; if (!v) e.target.textContent = DEFAULT_QUOTE; Store.save();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-quote]')) { e.preventDefault(); e.target.blur(); } });
  // reposition: drag the cover picture up or down
  document.addEventListener('pointerdown', e => {
    const cv = e.target.closest('.st-cover.repos'); if (!cv || e.target.closest('button,label')) return;
    const img = cv.querySelector('img'), y0 = e.clientY, p0 = conf().coverY == null ? 50 : conf().coverY;
    const ratio = img.naturalHeight / img.naturalWidth * cv.clientWidth - cv.clientHeight;   // px of picture hidden
    cv.setPointerCapture(e.pointerId);
    const mv = ev => { const p = Math.max(0, Math.min(100, p0 - (ev.clientY - y0) / Math.max(1, ratio) * 100)); conf().coverY = p; img.style.objectPosition = `50% ${p}%`; };
    const up = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); Store.save(); };
    cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up);
  });

  /* ---------- 2 · classes ---------- */
  function classes() {
    const card = c => {
      const n = c.chapters.length, done = c.chapters.filter(ch => S.chapters[ch.id].done).length, hold = ON_HOLD.includes(c.id);
      const ss = S.sessions.filter(x => x.chapterId && x.chapterId.startsWith(c.id + '-'));
      const rev = ss.filter(x => x.kind === 'revision').length, test = ss.filter(x => x.kind === 'test').length, p = done / n;
      const pic = (conf().covers || {})[c.id];
      return `<div class="st-class-wrap" style="--hue:${hue(c.id)}"><button class="st-class ${hold ? 'hold' : ''} ${pic ? 'has-pic' : ''}" data-go="study" data-arg="${c.id}" aria-label="${esc(c.name)}">
        <span class="st-class-art">${pic ? `<img src="${pic}" alt="" loading="lazy">` : '<i></i><i></i><i></i>'}<span class="st-class-code">${esc(c.short)}</span></span>
        <span class="st-class-body"><b>${esc(c.name)}</b>
          <span class="st-class-stats"><span><em>${done}<small>/${n}</small></em>Chapters</span><span><em>${rev}</em>Revision</span><span><em>${test}</em>Test</span></span>
          ${hold ? '<span class="pill2 skip">On hold</span>' : `<span class="st-class-prog"><span><i style="width:${p * 100}%"></i></span><small>${Math.round(p * 1000) / 10}%</small></span>`}</span></button>
        <div class="st-class-tools"><label title="Change cover">${icon('marker')}<span>Cover</span><input type="file" accept="image/*" data-pick="class:${c.id}" hidden></label>${pic ? `<button data-act="st-rmcover" data-id="${c.id}" aria-label="Remove ${esc(c.short)} cover">${icon('close')}</button>` : ''}</div></div>`;
    };
    return sec('classes', '', `${head2('Classes', 'ICSI paper order')}<div class="st-classes">${SYLLABUS.courses.map(card).join('')}</div>`);
  }

  /* ---------- 3 · week + scheduler ---------- */
  function daysStudied(id) { return new Set(S.sessions.filter(x => x.chapterId === id).map(x => Store.dayOf(x.start))).size; }
  function statusOn(id, ds) {
    const st = S.chapters[id] || {}, onDay = R.sessionsOn(ds).filter(x => x.chapterId === id);
    if (st.done && st.doneAt === ds) return ['done', 'Completed'];
    if (onDay.length) return onDay.every(x => x.kind === 'revision') ? ['rev', 'Revision'] : onDay.some(x => x.kind === 'test') && onDay.every(x => x.kind === 'test') ? ['test', 'Test'] : ['prog', 'In progress'];
    if (st.done) return ['done', 'Completed'];
    return ds < today() ? ['miss', 'Not studied'] : ['plan', 'Planned'];
  }
  function cardsOn(ds) {
    const out = new Map();
    plan().filter(p => p.day === ds).forEach(p => out.set(p.chapterId, p.id));
    R.sessionsOn(ds).forEach(x => { if (x.chapterId && !out.has(x.chapterId)) out.set(x.chapterId, null); });
    Object.entries(S.chapters).forEach(([id, c]) => { if (c.done && c.doneAt === ds && !out.has(id)) out.set(id, null); });
    return [...out].map(([id, pid]) => {
      const m = R.chapter(id); if (!m) return '';
      const [k, lab] = statusOn(id, ds), n = daysStudied(id), mins = R.sessionsOn(ds).filter(x => x.chapterId === id).reduce((a, x) => a + sessMins(x), 0);
      return `<button class="wk-card" style="--hue:${hue(m.course.id)}" data-act="st-card" data-ch="${id}" data-d="${ds}" data-pid="${pid || ''}" title="${esc(m.course.short + ' · Ch ' + m.ch.n + ' - ' + m.ch.title)}">
        <b>${icon(S.chapters[id].done ? 'check' : 'study')}<span>Chapter ${m.ch.n} - ${esc(m.ch.title)}</span></b>
        <span class="wk-sub"><i></i>${esc(m.course.name)}</span>
        <span class="wk-chip ${k}"><i></i>${lab}</span>
        <span class="wk-meta">${mins ? hm(mins) + ' · ' : ''}${n} ${n === 1 ? 'day' : 'days'}</span></button>`;
    }).join('');
  }
  function week() {
    const t = today(), a = cal.anchor, sun = D(a, -weekday(a)), sat = D(sun, 6);
    const title = sun.slice(0, 7) === sat.slice(0, 7) ? fmtD(sun, { month: 'long', year: 'numeric' }) : `${fmtD(sun, { month: 'short' })} – ${fmtD(sat, { month: 'short', year: 'numeric' })}`;
    const cols = [...Array(7)].map((_, i) => {
      const ds = D(sun, i), mins = R.minutesOn(ds);
      return `<div class="wk-col ${i === 0 || i === 6 ? 'wkend' : ''} ${ds === t ? 'is-today' : ''} ${ds < t ? 'past' : ''}">
        <div class="wk-top" data-dow="${fmtD(ds, { weekday: 'long' })}">${R.isPerformanceDay(ds) ? '<i class="wk-perf" title="Performance Day"></i>' : ''}${mins ? `<small>${hm(mins)}</small>` : ''}<span class="wk-dn">${+ds.slice(8)}</span></div>
        <div class="wk-list">${cardsOn(ds)}</div>
        <button class="wk-add" data-act="st-plan" data-d="${ds}" aria-label="Plan a chapter for ${fmtD(ds, { weekday: 'long', day: 'numeric', month: 'long' })}">+ Plan</button></div>`;
    }).join('');
    return sec('week', 'st-card st-week', `<div class="wk-bar"><h2 class="st-h2">Schedule</h2><span class="wk-month">${title}</span>
        <div class="wk-nav"><button class="st-ib" data-act="st-wk" data-d="-1" aria-label="Previous week">${icon('back')}</button><button class="st-today" data-act="st-wk-today">Today</button><button class="st-ib" data-act="st-wk" data-d="1" aria-label="Next week">${icon('next')}</button></div></div>
      <div class="wk-grid"><div class="wk-dow">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<span>${d}</span>`).join('')}</div><div class="wk-cols">${cols}</div></div>`);
  }
  function planModal(ds) {
    const next = R.upNext(), m = next && R.chapter(next), cid = m ? m.course.id : SYLLABUS.courses[0].id;
    modal(`<h2>Plan a chapter</h2><p class="muted">${fmtD(ds, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <div class="st-pick"><label><span>Subject</span><select id="pl-course">${courseOpts(cid)}</select></label><label><span>Chapter</span><select id="pl-ch">${chOpts(cid, next)}</select></label></div>
      <div class="m-actions"><button class="btn ghost" data-act="m-close">Cancel</button><button class="btn" data-act="st-plan-add" data-d="${ds}">Add to schedule</button></div>`);
  }
  function cardModal(a) {
    const id = a.dataset.ch, ds = a.dataset.d, pid = a.dataset.pid, m = R.chapter(id), [, lab] = statusOn(id, ds), t = today();
    const ss = R.sessionsOn(ds).filter(x => x.chapterId === id);
    modal(`<span class="st-eyebrow">${esc(m.course.name)}</span><h2>${chLab(m)}</h2>
      <p class="muted">${fmtD(ds, { weekday: 'long', day: 'numeric', month: 'long' })} · ${lab}${ss.length ? ` · ${hm(ss.reduce((s, x) => s + sessMins(x), 0))} in ${ss.length} ${ss.length === 1 ? 'session' : 'sessions'}` : ''} · studied on ${daysStudied(id)} ${daysStudied(id) === 1 ? 'day' : 'days'}</p>
      <div class="m-actions">${pid ? `<button class="btn ghost" data-act="st-plan-rm" data-pid="${pid}">Remove from schedule</button>` : ''}
        <button class="btn ghost" data-go="study" data-arg="${m.course.id}">Open subject</button>
        ${ds === t && !S.running ? `<button class="btn" data-act="start" data-ch="${id}">${icon('play')}Start session</button>` : `<button class="btn" data-act="m-close">Close</button>`}</div>`);
  }

  /* ---------- 4a · study timer ---------- */
  const AX0 = 6, AXH = 18;   // day strip axis: 06:00 → 24:00
  const courseOpts = sel => SYLLABUS.courses.filter(c => !ON_HOLD.includes(c.id)).map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
  const chOpts = (cid, sel) => SYLLABUS.courses.find(c => c.id === cid).chapters.map(ch => `<option value="${ch.id}" ${ch.id === sel ? 'selected' : ''}>Ch ${ch.n} - ${esc(ch.title)}${S.chapters[ch.id].done ? ' (done)' : ''}</option>`).join('');
  const chLab = m => `Ch ${m.ch.n} - ${esc(m.ch.title)}`;
  function studyTimer() {
    const t = today(), run = S.running, mins = R.minutesOn(t), target = R.timerTarget(t);
    const next = R.upNext(), m = next && R.chapter(next), cid = m ? m.course.id : SYLLABUS.courses[0].id;
    const live = run && run.chapterId && R.chapter(run.chapterId);
    const picker = run
      ? `<div class="st-now-ch" style="--hue:${live ? hue(live.course.id) : 'var(--accent)'}"><span class="st-mono sm">${live ? esc(live.course.short) : '—'}</span><div><b>${live ? chLab(live) : 'Chapter picked when you stop'}</b><span>Started ${tm(run.start)}</span></div></div>`
      : `<div class="st-pick"><label><span>Subject</span><select id="st-course">${courseOpts(cid)}</select></label><label><span>Chapter</span><select id="st-ch">${chOpts(cid, next)}</select></label></div>`;
    return `<div class="st-card st-timer ${run ? 'is-running' : ''}">
      <div class="st-trow"><span class="st-eyebrow">${run ? '<i class="st-dot st-run"></i>Session running' : 'Study timer'}</span><span class="tag ${run ? '' : R.kindFor(next)}" id="st-kind">${run ? 'Live' : kindName(R.kindFor(next))}</span></div>
      <div class="st-clock ${!run && mins >= target ? 'met' : ''}" data-live="${run ? 'elapsed' : 'left'}">${run ? clock(Timer.elapsed()) : mins >= target ? 'Target met' : hm(target - mins)}</div>
      <p class="st-clock-sub">${run ? 'this session' : `left of today’s ${hm(target)}`}</p>
      ${picker}
      <div class="st-actions">${run ? `<button class="btn st-btn stop" data-act="stop">${icon('stop')}Stop session</button>`
        : `<button class="btn st-btn" data-act="st-start">${icon('play')}Start session</button><button class="st-later" data-act="start" data-ch="">Start, pick chapter later</button>`}</div>
      ${dayStrip()}</div>`;
  }
  function dayStrip() {
    const t = today(), target = R.timerTarget(t), mins = R.minutesOn(t);   // minutesOn already counts the running session
    const seg = (ms, m, cls) => { const d = new Date(ms), h = d.getHours() + d.getMinutes() / 60; return `<i class="${cls || ''}" style="left:${Math.max(0, (h - AX0) / AXH * 100)}%;width:${Math.max(.6, m / 60 / AXH * 100)}%"></i>`; };
    return `<div class="st-strip"><div class="st-track">${R.sessionsOn(t).map(x => seg(x.start, sessMins(x))).join('')}${S.running ? seg(S.running.start, Timer.elapsed() / 60000, 'st-run live') : ''}</div>
      <div class="st-ticks"><span>6 am</span><span>12 pm</span><span>6 pm</span><span>12 am</span></div>
      <div class="st-goal"><span class="st-goalbar"><i data-st-goal style="width:${Math.min(100, mins / target * 100)}%"></i></span><span class="st-goaltx"><b data-st-goaltx>${hm(mins)}</b> of ${hm(target)}</span></div></div>`;
  }
  // every second while a session runs: the day strip, the goal bar and the live row in Sessions
  (App.onTick = App.onTick || []).push(() => {
    if (!S.running || !document.querySelector('.st-page')) return;
    const t = today(), $ = s => document.querySelector(s), el = Timer.elapsed() / 60000;
    const live = $('.st-track .live'); if (live) live.style.width = Math.max(.6, el / 60 / AXH * 100) + '%';
    const done = R.minutesOn(t);
    const g = $('[data-st-goal]'); if (g) g.style.width = Math.min(100, done / R.timerTarget(t) * 100) + '%';
    const gt = $('[data-st-goaltx]'); if (gt) gt.textContent = hm(done);
    const lm = $('[data-ss-live-min]'); if (lm) lm.textContent = Math.floor(el);
    const le = $('[data-ss-live-end]'); if (le) le.textContent = tm(Date.now());
    const sum = $('[data-ss-sum]'); if (sum) sum.textContent = Math.round(+sum.dataset.base + el);
  });
  function syncKind() { const k = R.kindFor(document.getElementById('st-ch').value), el = document.getElementById('st-kind'); if (el) { el.className = 'tag ' + k; el.textContent = kindName(k); } }

  /* ---------- 4b · sessions (Notion-style table; the running session shows as a live row) ---------- */
  const ring = p => { const C = 2 * Math.PI * 7, f = Math.max(0, Math.min(10, p)) / 10; return `<svg class="ss-ring ${p >= 8 ? 'hi' : p >= 5 ? 'mid' : 'lo'}" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7"/><circle cx="9" cy="9" r="7" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - f)}"/></svg>`; };
  const chCell = m => `<td><div class="ss-ch" title="${m ? esc(m.course.name + ' · Ch ' + m.ch.n + ' - ' + m.ch.title) : ''}">${m ? `<span class="st-mono xs" style="--hue:${hue(m.course.id)}">${esc(m.course.short)}</span><span>${chLab(m)}</span>` : '<span class="muted">No chapter yet</span>'}</div></td>`;
  function sessions() {
    const t = today(), all = ui.sess === 'all', run = S.running;
    const list = (all ? S.sessions.slice() : R.sessionsOn(t)).sort((x, y) => all ? y.start - x.start : x.start - y.start);
    const serial = x => R.sessionsOn(Store.dayOf(x.start)).indexOf(x) + 1;
    const dayLab = ds => ds === t ? 'Today' : ds === D(t, -1) ? 'Yesterday' : fmtD(ds, { day: 'numeric', month: 'short' });
    const rows = list.map(x => { const m = x.chapterId && R.chapter(x.chapterId), ds = Store.dayOf(x.start);
      return `<tr><td class="ss-ser">${serial(x)}</td>
        <td class="ss-time">${all ? dayLab(ds) + ' ' : ''}${tm(x.start)} → ${ds === t ? `<button class="link" data-act="edit-end" data-id="${x.id}" title="Edit end time">${tm(x.end)}</button>` : tm(x.end)}</td>
        <td><span class="tag ${x.kind}">${kindName(x.kind)}</span></td><td class="num">${Math.round(sessMins(x))}</td>
        <td class="ss-prod"><span>${x.productivity}</span>${ring(x.productivity)}</td>${chCell(x.chapterId && R.chapter(x.chapterId))}</tr>`; });
    if (run) {   // the session on the clock: appears the moment the timer starts, completed by the stop sheet
      const rd = Store.dayOf(run.start), m = run.chapterId && R.chapter(run.chapterId), k = run.chapterId ? R.kindFor(run.chapterId) : 'study';
      const row = `<tr class="ss-live"><td class="ss-ser"><i class="st-dot st-run"></i>${R.sessionsOn(rd).length + 1}</td>
        <td class="ss-time">${all ? dayLab(rd) + ' ' : ''}${tm(run.start)} → <span data-ss-live-end>${tm(Date.now())}</span></td>
        <td><span class="tag ${k}">${kindName(k)}</span></td><td class="num" data-ss-live-min>${Math.floor(Timer.elapsed() / 60000)}</td>
        <td class="ss-prod"><span class="muted">–</span></td>${chCell(m)}</tr>`;
      if (all) rows.unshift(row); else if (rd === t) rows.push(row);
    }
    const tot = list.reduce((a, x) => a + sessMins(x), 0), w = tot ? list.reduce((a, x) => a + x.productivity * sessMins(x), 0) / tot : 0;
    const liveIn = run && (all || Store.dayOf(run.start) === t);
    const tabs = `<div class="seg sm" data-seg="st-sess"><button class="${all ? '' : 'on'}" data-act="st-sess" data-v="today">Today</button><button class="${all ? 'on' : ''}" data-act="st-sess" data-v="all">View all</button></div>`;
    return `<div class="st-card st-sessions">${head2('Sessions', all ? 'Every session, newest first' : 'Today, in the order you studied', tabs)}
      ${rows.length ? `<div class="ss-wrap"><table class="ss ${all ? 'all' : ''}"><thead><tr><th>S.no</th><th>Session time</th><th>Session</th><th class="num">Minutes</th><th>Productivity</th><th>Chapter</th></tr></thead><tbody>${rows.join('')}</tbody>
        <tfoot><tr><td></td><td></td><td></td><td class="num"><small>Sum</small><b data-ss-sum data-base="${tot}">${Math.round(tot + (liveIn ? Timer.elapsed() / 60000 : 0))}</b></td><td><small>Avg Pro</small><b>${list.length ? w.toFixed(2) : '–'}</b></td><td></td></tr></tfoot></table></div>`
        : `<div class="st-empty">${icon('clock')}<b>${all ? 'No sessions yet' : 'No sessions yet today'}</b><span>Start the timer. The session shows here straight away.</span></div>`}</div>`;
  }

  /* ---------- 5 · study analytics (the week on the schedule) ---------- */
  const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
  // "December 1st Week 6th - 12th": the week belongs to the month its Sunday falls in
  function weekName(sun) {
    const n = Math.floor((+sun.slice(8) - 1) / 7) + 1;
    return `${fmtD(sun, { month: 'long' })} ${ord(n)} Week ${ord(+sun.slice(8))} - ${ord(+D(sun, 6).slice(8))}`;
  }
  function analytics() {
    const t = today(), sun = D(cal.anchor, -weekday(cal.anchor)), mode = conf().chart === 'bar' ? 'bar' : 'line';
    const items = [...Array(7)].map((_, i) => { const d = D(sun, i), has = d <= t && R.sessionsOn(d).length > 0;
      return { d, l: fmtD(d, { weekday: 'short' }), s: +d.slice(8), v: has ? R.effectiveness(d) : null, m: R.minutesOn(d), p: has ? R.avgProductivity(d) : null }; });
    const tHas = R.sessionsOn(t).length > 0, tEff = tHas ? R.effectiveness(t) : null, tMins = R.minutesOn(t);
    const MAX = Math.max(1.2, ...items.map(x => x.v || 0)) * 1.08, y = v => Math.min(v, MAX) / MAX * 100;
    const tip = x => x.v == null ? `${x.l} ${x.s}: no sessions` : `${x.l} ${x.s}: ${pct(x.v)} · ${hm(x.m)} · avg productivity ${x.p.toFixed(1)}`;
    let plot;
    if (mode === 'bar') {
      plot = items.map((x, i) => `<div class="an-col" title="${esc(tip(x))}"><span class="an-v" style="bottom:calc(${x.v == null ? 2 : y(x.v)}% + 6px)">${x.v == null ? '' : pct(x.v)}</span>
        <i class="an-bar ${x.v == null ? 'none' : x.v >= 1 ? 'ok' : ''} ${x.d === t ? 'today' : ''}" style="--h:${x.v == null ? 2 : Math.max(2, y(x.v))}%;--i:${i}"></i></div>`).join('');
    } else {
      const px = i => (i + .5) / 7 * 100, pts = items.map((x, i) => x.v == null ? null : [px(i), 100 - y(x.v)]);
      const runs = []; let cur = [];
      pts.forEach(p => { if (p) cur.push(p); else if (cur.length) { runs.push(cur); cur = []; } }); if (cur.length) runs.push(cur);
      const line = runs.map(r => 'M' + r.map(p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join(' L')).join(' ');
      const area = runs.filter(r => r.length > 1).map(r => `M${r[0][0].toFixed(2)} 100 L` + r.map(p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join(' L') + ` L${r[r.length - 1][0].toFixed(2)} 100 Z`).join(' ');
      plot = `<svg class="an-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="an-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".22"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
          <path class="an-area" d="${area}"/><path class="an-line" d="${line}" vector-effect="non-scaling-stroke"/></svg>
        ${items.map((x, i) => x.v == null ? '' : `<span class="an-pt ${x.v >= 1 ? 'ok' : ''} ${x.d === t ? 'today' : ''}" style="left:${px(i)}%;bottom:${y(x.v)}%" title="${esc(tip(x))}"><b>${pct(x.v)}</b></span>`).join('')}`;
    }
    const toggle = `<div class="seg sm" data-seg="st-chart"><button class="${mode === 'line' ? 'on' : ''}" data-act="st-chart" data-v="line">Chart</button><button class="${mode === 'bar' ? 'on' : ''}" data-act="st-chart" data-v="bar">Bar</button></div>`;
    return sec('analytics', 'st-card st-effect', `${head2('Study Analytics', `Effectiveness of the day · ${weekName(sun)}`, toggle)}
      <div class="st-ebody"><div class="st-esum"><span class="st-eyebrow">Today so far</span><span class="st-num">${tEff == null ? '–' : pct(tEff)}</span>
        <span class="st-cap"><b>${hm(tMins)}</b> of ${hm(R.timerTarget(t))}${tHas ? ` · avg productivity <b>${R.avgProductivity(t).toFixed(1)}</b>` : ''}</span>
        <span class="an-meter"><i style="width:${tEff == null ? 0 : Math.min(100, tEff * 100)}%" class="${tEff >= 1 ? 'ok' : ''}"></i></span>
        <span class="st-cap">${tEff == null ? 'Finish a session to see today’s number.' : tEff >= 1 ? 'Past 100%. Keep it going.' : `${pct(1 - tEff)} to reach 100%`}</span></div>
        <div class="an-wrap mode-${mode}"><div class="an-plot"><i class="an-target" style="bottom:${y(1)}%"><span>100%</span></i>${plot}</div>
          <div class="an-x">${items.map(x => `<span class="${x.d === t ? 'today' : ''}">${x.l}<small>${x.s}</small><em>${x.m ? hm(x.m) : ''}</em></span>`).join('')}</div></div></div>`);
  }

  /* ---------- 6 · study performance (weeks of the month, after Notion's table) ---------- */
  // Targets (Akash, 7 Dec 2026): a normal day 4 h, a default Performance Day (Sunday) 10 h → a week is 34 h = 100%, not capped.
  // A month's target is its days added up: 4 weeks × 34 h, plus the 29th, 30th, 31st at 4 h (10 h if one is a Sunday).
  const dayGoal = d => weekday(d) === 0 && S.settings.sundayPerformance ? S.settings.performanceTarget : S.settings.defaultTarget;
  const AWARDS = [[70, 'diamond', 'Diamond', 'Unstoppable. A week to remember!'], [60, 'gold', 'Gold', 'Outstanding week. You owned it!'],
    [45, 'silver', 'Silver', 'Solid grind! Keep up the momentum!'], [34, 'bronze', 'Bronze', 'Target met. Build on it.'], [0.01, 'start', 'Keep going', 'Every hour counts.']];
  const award = h => AWARDS.find(a => h >= a[0]);
  function performance() {
    const t = today(), month = cal.anchor.slice(0, 7), [yr, mo] = month.split('-').map(Number), c = conf();
    const all = [...Array(new Date(yr, mo, 0).getDate())].map((_, i) => Store.dstr(new Date(yr, mo - 1, i + 1)));
    const suns = all.filter(d => weekday(d) === 0 && d <= t);
    const rows = suns.map((s, i) => {
      const days = [...Array(7)].map((_, k) => D(s, k)), mins = days.reduce((a, d) => a + R.minutesOn(d), 0), h = mins / 60;
      const goal = days.reduce((a, d) => a + dayGoal(d), 0), score = mins / goal;
      const eff = R.weekEffectiveness(s), e = eff == null || isNaN(eff) ? 0 : eff, aw = award(h), cur = t <= D(s, 6);
      return `<tr class="${cur ? 'cur' : ''}"><td class="pf-wk">${icon('star')}Week ${i + 1}</td>
        <td class="pf-tl">${fmtD(s, { day: 'numeric', month: 'short' })} → ${fmtD(D(s, 6), { day: 'numeric', month: 'short' })}</td>
        <td class="num" title="${hm(mins)}">${Math.round(mins)}<small> min</small></td>
        <td><span class="pf-bar eff"><span><i style="width:${Math.min(100, e * 100)}%"></i></span>${pct(e)}</span></td>
        <td title="${h.toFixed(1)} h of ${goal / 60} h"><span class="pf-bar score ${score >= 1 ? 'ok' : ''}"><span><i style="width:${Math.min(100, score * 100)}%"></i></span>${pct(score)}</span></td>
        <td>${aw ? `<span class="pf-award row ${aw[1]}"><span><i></i><b>${aw[2]}</b>${cur ? '<em>so far</em>' : ''}</span><small>${aw[3]}</small></span>` : '<span class="muted">–</span>'}</td></tr>`;
    }).join('');
    const mMins = all.reduce((a, d) => a + R.minutesOn(d), 0), mGoal = all.reduce((a, d) => a + dayGoal(d), 0), mScore = mMins / mGoal;
    const pic = c.perf ? `<img src="${c.perf}" alt="">` : `<span class="pf-ph">${icon('star')}<b>Add a picture</b><small>Something that keeps you going</small></span>`;
    return sec('performance', 'st-perf', `${head2('Study Performance', `${fmtD(month + '-01', { month: 'long', year: 'numeric' })} · weekly score = hours ÷ 34 h week target`)}
      <div class="pf-body"><div class="pf-pic ${c.perf ? '' : 'empty'}">${pic}<div class="pf-tools"><label>${c.perf ? 'Change' : 'Choose'}<input type="file" accept="image/*" data-pick="perf" hidden></label>${c.perf ? `<button data-act="st-rmimg" data-k="perf" aria-label="Remove picture">${icon('close')}</button>` : ''}</div></div>
        <div class="st-card pf-table">
          <div class="pf-month"><div><span class="st-eyebrow">${fmtD(month + '-01', { month: 'long' })} so far</span><b>${pct(mScore)}</b></div>
            <span class="pf-mbar"><i style="width:${Math.min(100, mScore * 100)}%" class="${mScore >= 1 ? 'ok' : ''}"></i></span>
            <span class="st-cap"><b>${hm(mMins)}</b> of the month’s ${Math.round(mGoal / 60)} h target</span></div>
          ${rows ? `<div class="ss-wrap"><table class="ss pf"><thead><tr><th>Week No.</th><th>Timeline</th><th class="num">Week total</th><th>Effectiveness</th><th>Weekly score</th><th>Weekly award</th></tr></thead><tbody>${rows}</tbody></table></div>`
          : `<div class="st-empty">${icon('star')}<b>No weeks yet this month</b><span>Each week appears here from its Sunday.</span></div>`}</div></div>`);
  }

  /* ---------- actions ---------- */
  Object.assign(App.ACT = App.ACT || {}, {
    'st-wk': a => { cal.anchor = D(cal.anchor, 7 * +a.dataset.d); App.render(); },
    'st-wk-today': () => { cal.anchor = today(); App.render(); },
    'st-sess': a => { ui.sess = a.dataset.v; App.render(); },
    'st-start': () => { const ch = document.getElementById('st-ch'); Timer.start(ch ? ch.value : null); },
    'st-plan': a => planModal(a.dataset.d),
    'st-plan-add': a => {
      const id = document.getElementById('pl-ch').value, ds = a.dataset.d;
      if (!plan().some(p => p.day === ds && p.chapterId === id)) plan().push({ id: Store.uid('p'), day: ds, chapterId: id });
      Store.save(); App.closeModal(); App.render(); toast('Added to the schedule');
    },
    'st-plan-rm': a => { S.plan = plan().filter(p => p.id !== a.dataset.pid); Store.save(); App.closeModal(); App.render(); },
    'st-card': a => cardModal(a),
    'st-repos': () => { document.querySelector('[data-cover]').classList.add('repos'); },
    'st-repos-done': () => { document.querySelector('[data-cover]').classList.remove('repos'); Store.save(); },
    'st-chart': a => { conf().chart = a.dataset.v; Store.save(); App.render(); },
    'st-rmcover': a => { delete (conf().covers || {})[a.dataset.id]; Store.save(); App.render(); },
    'st-rmimg': a => { delete conf()[a.dataset.k]; Store.save(); App.render(); }
  });
})();
