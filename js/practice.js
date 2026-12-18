/* practice.js — Practice (Subject mode: cloze + MCQ from content/practice/<course>.js) and Review, in Ascension's style:
   a progress strip, OMR-bubble options (pick, then Check), the answer revealed with the sentence it comes from, a score ring,
   and a Review tab of expandable cards. Every answer is an attempt in S.attempts; misses go to S.review until answered right once.
   Today's answers count toward bubble 2 (S.days[d].mcq / mcqIds). Grading is shared with Learn's drafts via window.Grade. */
(function () {
  const { $, esc, icon, hm, fmt, toast } = App.h;
  const { today } = Store;
  const R = Rules;

  /* ================= grading ================= */
  const STOP = new Set('a an the of to in on for by and or with as at is are be was were it its that this from into under which who whom shall may any such other than their there these those has have had not no if then so such per'.split(' '));
  const norm = s => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9₹%.\s/-]/g, ' ').replace(/[./-]+(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  const stem = w => w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
  const tokens = s => norm(s).split(' ').filter(Boolean).map(stem);
  const words = s => tokens(s).filter(w => !STOP.has(w));
  function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length; if (!m || !n) return m || n;
    let prev = [...Array(n + 1).keys()];
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
  // share of the model's meaningful words found (fuzzily, 80%) in the typed text
  function coverage(model, typed) {
    const mw = words(model), tw = words(typed);
    if (!mw.length) return sim(norm(model), norm(typed));
    const used = new Set();
    let hit = 0;
    mw.forEach(w => {
      let best = -1, bs = 0;
      tw.forEach((t, i) => { if (used.has(i)) return; const s = sim(w, t); if (s > bs) { bs = s; best = i; } });
      if (bs >= .8) { hit++; used.add(best); }
    });
    return hit / mw.length;
  }
  // "Key Managerial Personnel (KMP)" accepts either form
  const variants = a => { const m = String(a).match(/^(.*?)\s*\(([^)]+)\)\s*$/); return m ? [a, m[1], m[2]] : [a]; };
  function gradeCloze(item, typed) {
    if (!norm(typed)) return false;
    const cands = [item.answer, ...(item.alt || [])].flatMap(variants);
    return cands.some(c => {
      const a = norm(c), t = norm(typed);
      if (a === t || sim(a, t) >= .8) return true;
      return a.includes(' ') && coverage(c, typed) >= .8;
    });
  }
  window.Grade = { norm, words, sim, coverage, gradeCloze };

  /* ================= pools ================= */
  const courseOf = id => id.split('-')[0];
  const chOf = qid => qid.replace(/-[cm]\d+$/, '');
  const itemsOf = chId => ((window.PRACTICE || {})[courseOf(chId)] || {})[chId] || [];
  const byId = qid => itemsOf(chOf(qid)).find(x => x.id === qid);
  const ready = c => c.chapters.some(ch => itemsOf(ch.id).length);
  const prefs = () => Object.assign(S.settings.practice, Object.assign({ course: null, chapter: 'all', kind: 'mixed', size: 20 }, S.settings.practice));
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const CCOL = ['var(--blue)', 'var(--orange)', 'var(--green)', 'var(--purple)', 'var(--pink)', 'var(--teal)', 'var(--indigo)'];
  const courseColor = id => CCOL[Math.max(0, SYLLABUS.courses.findIndex(c => c.id === id)) % CCOL.length];
  const plural = (n, w) => `${fmt(n)} ${w}${n === 1 ? '' : 's'}`;
  function ago(ms) { const d = Math.round((Store.parse(today()) - Store.parse(Store.dayOf(ms))) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d < 7 ? d + ' days ago' : App.h.nice(ms); }

  /* ================= the running set (in memory) ================= */
  let P = null;   // { mode:'practice'|'review', label, items[], i, res[], hints, checked, sel, feedback, rf, start }
  const cur = () => P && P.items[P.i];

  // Practice time (extras): only while a question is on screen in a running set, app visible
  let ticks = 0;
  setInterval(() => {
    const w = App.where();
    if (!P || P.done || !/^(practice|review)$/.test(w.view) || document.visibilityState !== 'visible') return;
    const x = S.extras[today()] || (S.extras[today()] = {});
    x.practice = (x.practice || 0) + 1;
    if (++ticks % 10 === 0) Store.save();
  }, 1000);

  function startSet(items, mode, label) {
    if (!items.length) return;
    P = { mode, label, items, i: 0, res: [], hints: 0, checked: false, sel: null, rf: 'all', start: Date.now(), feedback: mode === 'review' ? 'each' : S.settings.practice.feedback };
    App.go(mode === 'review' ? 'review' : 'practice');
    focusInput();
  }
  const focusInput = () => { const e = $('#pq-in'); e && e.focus(); };

  function record(item, ok, credit, typed, pick) {
    const t = today(), now = Date.now();
    const a = { id: Store.uid('a'), qid: item.id, at: now, ok, credit, hints: P.hints, mode: P.mode, typed: typed == null ? undefined : typed, pick };
    S.attempts.push(a);
    if (P.mode === 'practice') {
      const d = S.days[t] || (S.days[t] = {});
      d.mcq = (d.mcq || 0) + 1;
      (d.mcqIds || (d.mcqIds = [])).includes(item.id) || d.mcqIds.push(item.id);
    }
    if (ok) delete S.review[item.id];
    else { const r = S.review[item.id] || (S.review[item.id] = { added: now, wrong: 0, from: P.mode === 'review' ? 'review' : 'practice' }); r.wrong++; r.added = r.added || now; }
    Store.save();
    return a;
  }

  function check(choice) {
    const item = cur(); if (!item || P.checked) return;
    let ok, typed, pick;
    if (item.type === 'mcq') { pick = choice == null ? P.sel : choice; if (pick == null) { nudge('Pick an option first.'); return; } ok = pick === item.answer; }
    else { typed = ($('#pq-in') || {}).value || ''; if (!typed.trim()) { nudge('Type the missing words first.'); focusInput(); return; } ok = Grade.gradeCloze(item, typed); }
    const credit = ok ? [1, .75, .5, .25][Math.min(P.hints, 3)] : 0;
    const a = record(item, ok, credit, typed, pick);
    P.res.push({ item, a });
    P.checked = true;
    if (P.feedback === 'end') return next();
    App.render();
    const n = $('#pq-next'); n && n.focus({ preventScroll: true });
  }
  function nudge(msg) { const e = $('#pq-err'); if (e) { e.textContent = msg; e.classList.remove('shake'); void e.offsetWidth; } }
  function next() {
    P.i++; P.hints = 0; P.checked = false; P.sel = null;
    if (P.i >= P.items.length) { P.done = true; window.scrollTo(0, 0); }
    App.render();
    focusInput();
  }
  function override(aid) {
    const r = P.res.find(x => x.a.id === aid); if (!r || r.a.ok) return;
    r.a.ok = true; r.a.override = true; r.a.credit = [1, .75, .5, .25][Math.min(r.a.hints || 0, 3)];
    delete S.review[r.item.id];
    Store.save(); App.render(); toast('Counted as right');
  }
  // pick an option: the bubble inks in place, no re-render
  function pick(i) {
    if (!P || P.checked) return;
    P.sel = i;
    document.querySelectorAll('.opts .opt').forEach((o, k) => { const on = k === i; o.classList.toggle('sel', on); const b = o.querySelector('.bub'); b.classList.toggle('filled', on); b.classList.remove('pop'); if (on) { void b.offsetWidth; b.classList.add('pop'); } });
    nudge('');
    if (P.feedback === 'end') check(i);
  }

  /* ---------- hints (typed answers only), tap by tap ---------- */
  function hintText(item, n) {
    const a = String(item.answer).trim(), ws = a.split(/\s+/);
    if (ws.length > 1) return n >= 1 ? `${ws.length} words` + (n >= 2 ? ` · starts “${ws[0]}”` : '') + (n >= 3 ? ` · ends “${ws.at(-1)}”` : '') : '';
    const L = a.replace(/[^A-Za-z0-9]/g, '').length;
    return [null, `Starts with “${a[0]}”`, `“${a[0]}” · ${L} letters`, `“${a[0]}…${a.at(-1)}” · ${L} letters`][Math.min(n, 3)] || '';
  }

  /* ================= where the answer comes from: the closest sentence in the linked Learn topic ================= */
  const srcCache = {};
  function source(item) {
    if (srcCache[item.id]) return srcCache[item.id];
    const t = window.Learn && Learn.topic(item.topic); if (!t) return null;
    const pool = [];
    const add = s => s && String(s).split(/\n{2,}/).forEach(par => Learn.splitSent(par).forEach(x => pool.push(x)));
    add(t.key); t.body.forEach(b => { add(b.text); (b.items || []).forEach(add); });
    const ans = item.type === 'mcq' ? item.options[item.answer] : item.answer;
    const target = item.type === 'mcq' ? item.q + ' ' + ans : item.text.replace('___', ans);
    const aw = [...new Set(words(ans))], tw = [...new Set(words(target))];
    const has = (sw, w) => sw.some(x => x === w || sim(x, w) >= .85 || (/\d/.test(w) && x.replace(/^(?:ss?|sections?|rules?|regs?|art)\.?/, '') === w));
    let best = null;
    pool.forEach(s => {
      const sw = words(s); if (sw.length < 3) return;
      const a = aw.length ? aw.filter(w => has(sw, w)).length / aw.length : 0, o = tw.length ? tw.filter(w => has(sw, w)).length / tw.length : 0;
      const sc = a * 1.2 + o * 2 - (sw.length > 70 ? .3 : 0);
      if (!best || sc > best.sc) best = { s, sc };
    });
    return (srcCache[item.id] = { text: best && best.sc >= .7 ? best.s : t.key, key: !(best && best.sc >= .7), tid: t.id, title: t.title, aw });
  }
  function srcHTML(item) {
    const src = source(item); if (!src) return '';
    const marked = esc(src.text).replace(/[A-Za-z0-9₹%]+/g, w => { const g = words(w)[0]; return g && src.aw.some(a => a === g || sim(a, g) >= .85) ? `<mark>${w}</mark>` : w; });
    return `<div class="sol"><h4>${icon('quote')}${src.key ? 'Key point' : 'From the chapter'} · ${esc(src.title)}</h4><p>${marked}</p>
      <button class="link small" data-act="peek" data-tid="${src.tid}">Read the topic ${icon('arrow')}</button></div>`;
  }
  const answerText = item => item.type === 'mcq' ? `${'ABCD'[item.answer]}. ${item.options[item.answer]}` : item.answer;
  const stemText = item => item.type === 'mcq' ? item.q : item.text.replace('___', '_____');
  const filled = item => item.type === 'mcq' ? esc(item.q) : esc(item.text).replace('___', `<span class="pq-blank fix">${esc(item.answer)}</span>`);

  /* ================= shared pieces ================= */
  const chMeta = id => R.chapter(id);
  const typeLabel = t => t === 'mcq' ? 'MCQ' : 'Fill in the blank';
  function ring(parts, label, sub, key) {
    const C = 2 * Math.PI * 44; let off = 0;
    const arcs = parts.filter(p => p.v > 0).map(p => { const len = C * Math.min(1, p.v), s = `<circle class="pr-fg ${p.cls || ''}" cx="50" cy="50" r="44" style="--len:${C};stroke-dasharray:${len} ${C};stroke-dashoffset:${-off}"/>`; off += len; return s; }).join('');
    return `<div class="pring"><svg viewBox="0 0 100 100"><circle class="pr-bg" cx="50" cy="50" r="44"/>${arcs}</svg><div><b ${key ? `data-count="${parseInt(label, 10)}" data-count-key="${key}" data-suffix="${/%$/.test(label) ? '%' : ''}"` : ''}>${label}</b><span>${sub}</span></div></div>`;
  }
  function accuracy(prefix) {
    const at = S.attempts.filter(a => a.qid.startsWith(prefix + '-'));
    return at.length ? Math.round(at.reduce((s, a) => s + (a.ok ? (a.credit == null ? 1 : a.credit) : 0), 0) / at.length * 100) : null;
  }
  const accPill = acc => acc == null ? '' : `<span class="accp ${acc >= 75 ? 'good' : acc >= 50 ? 'mid' : 'low'}">${acc}%</span>`;

  /* ================= setup ================= */
  let lastCourse = null;
  function setupView() {
    const p = prefs(), courses = SYLLABUS.courses.filter(ready);
    if (!courses.length) return `<header class="page-head"><h1>Practice</h1>${App.practiceTabs ? App.practiceTabs('q') : ''}</header><section class="card empty"><b>No questions yet</b><p class="muted">Questions arrive with each course’s content.</p></section>`;
    if (!courses.find(c => c.id === p.course)) { p.course = courses[0].id; p.chapter = 'all'; }
    const c = courses.find(x => x.id === p.course), fresh = lastCourse !== c.id; lastCourse = c.id;
    const chs = c.chapters.filter(ch => itemsOf(ch.id).length);
    if (p.chapter !== 'all' && !chs.find(ch => ch.id === p.chapter)) p.chapter = 'all';
    const pool = pickPool(), d = S.days[today()] || {}, done = d.mcq || 0, waiting = Object.keys(S.review).filter(byId).length;
    const total = chs.reduce((s, ch) => s + itemsOf(ch.id).length, 0), scopeAcc = accuracy(p.chapter === 'all' ? c.id : p.chapter);
    const seg = (key, list) => `<div class="seg" data-seg="p-${key}">${list.map(([v, l]) => `<button class="${String(p[key]) === String(v) ? 'on' : ''}" data-act="pset" data-k="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;
    const tile = (ch, i) => `<button class="chp ${p.chapter === ch.id ? 'on' : ''}" style="--i:${fresh ? Math.min(i, 16) : 0};${fresh ? '' : 'animation:none'}" data-act="pset" data-k="chapter" data-v="${ch.id}">
        <span class="chp-n">Ch ${ch.n}</span><b>${esc(ch.title)}</b><span class="chp-m">${fmt(itemsOf(ch.id).length)} questions ${accPill(accuracy(ch.id))}</span></button>`;
    return `<header class="page-head"><h1>Practice</h1>${App.practiceTabs ? App.practiceTabs('q') : ''}<p class="sub">Fill-in-the-blank and MCQs written from your Learn topics. Every answer shows the sentence it comes from; misses go to Review.</p></header>
      <div class="pset">
        <div class="pset-main">
          <section class="card">
            <div class="sheet-h"><h2>Subject</h2><div class="seg" data-seg="p-mode"><button class="on">Subject</button><button disabled title="Arrives with the past papers">Past papers</button></div></div>
            <div class="seg" data-seg="p-course">${courses.map(x => `<button class="${x.id === p.course ? 'on' : ''}" data-act="pset" data-k="course" data-v="${x.id}">${esc(x.short)}</button>`).join('')}</div>
            <p class="muted small" style="margin-top:10px">${esc(c.name)} · ${fmt(total)} questions across ${chs.length} chapters</p>
          </section>
          <section class="card">
            <div class="sheet-h"><h2>Chapter</h2><span class="muted small">${fmt(pool.length)} questions in scope</span></div>
            <div class="chp-grid">
              <button class="chp ${p.chapter === 'all' ? 'on' : ''}" style="${fresh ? '' : 'animation:none'}" data-act="pset" data-k="chapter" data-v="all"><span class="chp-n">All</span><b>Every chapter</b><span class="chp-m">${fmt(total)} questions ${accPill(accuracy(c.id))}</span></button>
              ${chs.map((ch, i) => tile(ch, i + 1)).join('')}</div>
          </section>
          <section class="card"><h2>Set</h2>
            <div class="setrow"><div><b>Question type</b><span>Mixed gives both kinds, shuffled.</span></div>${seg('kind', [['mixed', 'Mixed'], ['cloze', 'Fill in'], ['mcq', 'MCQ']])}</div>
            <div class="setrow"><div><b>Questions</b><span>Fifty in a day fills half of bubble 2.</span></div>${seg('size', [[10, 10], [20, 20], [50, 50], [100, 100]])}</div>
            <div class="setrow"><div><b>Show answers</b><span>After each question, or all together at the end.</span></div>${seg('feedback', [['each', 'After each'], ['end', 'At the end']])}</div>
          </section>
        </div>
        <aside class="card pset-side">
          ${ring([{ v: done / R.DAILY_Q }], `${done}`, `of ${R.DAILY_Q} today`, 'ptoday')}
          <p class="muted small">${done >= R.DAILY_Q ? 'Today’s fifty are done.' : `${R.DAILY_Q - done} more toward bubble 2.`}</p>
          <button class="btn big" data-act="pstart" ${pool.length ? '' : 'disabled'}>${icon('play')}Start ${Math.min(p.size, pool.length)} questions</button>
          <div class="facts"><div><b>${fmt(pool.length)}</b><span>In scope</span></div><div><b>${scopeAcc == null ? '–' : scopeAcc + '%'}</b><span>Accuracy here</span></div>
            <div><b>${waiting}</b><span>In Review</span></div><div><b>${fmt(S.attempts.length)}</b><span>Answered ever</span></div></div>
          ${waiting ? `<button class="btn ghost" data-go="review">${icon('review')}Open Review</button>` : ''}
        </aside>
      </div>`;
  }
  function pickPool() {
    const p = prefs(), c = SYLLABUS.courses.find(x => x.id === p.course); if (!c) return [];
    const chs = p.chapter === 'all' ? c.chapters.map(ch => ch.id) : [p.chapter];
    return chs.flatMap(itemsOf).filter(x => p.kind === 'mixed' || x.type === p.kind);
  }

  /* ================= the run: a focused exam sheet (sidebar hidden), question on the left, palette on the right ================= */
  function palette() {
    const each = P.feedback === 'each';
    const cell = (_, i) => { const r = P.res[i], st = r ? (!each ? 'filled' : r.a.ok ? (r.a.credit < 1 ? 'hfill' : 'okfill') : 'badfill') : '';
      return `<span class="bub ${st}${i === P.i ? ' cur' : ''}">${i + 1}</span>`; };
    const ok = P.res.filter(r => r.a.ok).length, n = P.res.length, cr = P.res.reduce((s, r) => s + (r.a.ok ? r.a.credit : 0), 0);
    const d = S.days[today()] || {}, done = Math.min(d.mcq || 0, R.DAILY_Q);
    return `<aside class="pal" aria-label="Questions">
      <div class="pal-head"><h2>Questions</h2><button class="btn quiet small" data-act="ppal">Close</button></div>
      ${each ? `<div class="pal-score"><div><b>${ok}</b><span>Right</span></div><div><b>${n - ok}</b><span>Wrong</span></div><div><b>${n ? Math.round(cr / n * 100) + '%' : '–'}</b><span>Accuracy</span></div></div>`
        : `<p class="muted small">Answers are shown together at the end.</p>`}
      <h3>${P.items.length} questions · ${n} answered</h3>
      <div class="pal-grid${P.items.length > 50 ? ' dense' : ''}">${P.items.map(cell).join('')}</div>
      <div class="legend">${each ? '<span><i class="bub okfill"></i>Right</span><span><i class="bub badfill"></i>Wrong</span><span><i class="bub hfill"></i>With hints</span>' : '<span><i class="bub filled"></i>Answered</span>'}<span><i class="bub"></i>To do</span></div>
      ${P.mode === 'practice' ? `<h3>Today</h3><div class="pal-day"><span class="bar"><i style="width:${done / R.DAILY_Q * 100}%"></i></span><span class="muted small">${done} of ${R.DAILY_Q} toward bubble 2</span></div>` : ''}
      <h3>Keys</h3><div class="pal-keys">${cur() && cur().type === 'mcq' && !P.checked ? '<span><kbd>A</kbd>–<kbd>D</kbd> choose an option</span>' : ''}<span><kbd>Enter</kbd> ${P.checked ? 'next question' : 'check the answer'}</span></div>
    </aside>`;
  }
  function questionView() {
    App.exam = true;
    const item = cur(), m = chMeta(chOf(item.id)), last = P.res.at(-1), shown = P.checked && last, src = source(item);
    const ok = P.res.filter(r => r.a.ok).length, no = P.res.length - ok;
    const rv = P.mode === 'review' && S.review[item.id];
    const top = `<header class="exam-top glass-bar">
        <button class="iconbtn" data-act="pquit" title="${P.res.length ? 'End and see results' : 'End set'}" aria-label="End set">${icon('close')}</button>
        <div class="et-t"><h1>${esc(P.label)}</h1><span class="prog">Question ${P.i + 1} of ${P.items.length}${P.feedback === 'each' && P.res.length ? ` · <span class="ok">${ok} right</span> · <span class="no">${no} wrong</span>` : ''}</span></div>
        <button class="btn quiet small pal-toggle" data-act="ppal">${icon('grid')}${P.i + 1}/${P.items.length}</button>
        <button class="btn quiet small et-end" data-act="pquit">${P.res.length ? 'End and see results' : 'End set'}</button>
        <span class="et-bar" aria-hidden="true"><i style="width:${P.res.length / P.items.length * 100}%"></i></span></header>`;
    const meta = `<div class="qmeta"><b>Question ${P.i + 1}</b><span>${item.type === 'mcq' ? 'Multiple choice' : 'Fill in the blank'}</span><span>${esc(m.course.short)} · Ch ${m.ch.n}${src ? ` · ${esc(src.title)}` : ''}</span>${rv && rv.wrong ? `<span class="no">Missed ${rv.wrong}×</span>` : ''}</div>`;
    let body;
    if (item.type === 'mcq') {
      body = `${qStem(item.q)}<div class="opts" role="group" aria-label="Options">${item.options.map((o, i) => {
        const right = shown && i === item.answer, mine = shown && i === last.a.pick;
        const cls = shown ? (right ? 'is-right' : mine ? 'is-wrong' : 'dim') : (P.sel === i ? 'sel' : '');
        const bc = right ? 'okfill' : mine ? 'badfill' : (!shown && P.sel === i ? 'filled' : '');
        return `<button class="opt ${cls}" data-act="ppick" data-i="${i}" ${shown ? 'disabled' : ''} aria-pressed="${P.sel === i}"><span class="bub ${bc}">${'ABCD'[i]}</span><span>${esc(o)}</span>${right ? '<span class="otag">Correct answer</span>' : mine ? '<span class="otag">Your answer</span>' : ''}</button>`;
      }).join('')}</div>`;
    } else {
      const parts = esc(item.text).split('___'), len = Math.max(8, Math.min(28, String(item.answer).length + 3));
      const blank = shown ? `<span class="pq-blank ${last.a.ok ? 'right' : 'wrong'}">${esc(last.a.typed)}</span>${last.a.ok ? '' : ` <span class="pq-blank fix">${esc(item.answer)}</span>`}`
        : `<input id="pq-in" class="pq-inline" style="width:${len}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing ${String(item.answer).includes(' ') ? 'words' : 'word'}" data-enter="pcheck">`;
      body = `<p class="qtext">${parts.join(blank)}</p>
        ${shown || !P.hints ? '' : `<div class="hint-row"><span class="hint-t">${icon('bulb')}${esc(hintText(item, P.hints))}</span><span class="muted small">${[100, 75, 50, 25][Math.min(P.hints, 3)]}% credit if right</span></div>`}`;
    }
    const fb = shown ? `<div class="feedback ${last.a.ok ? 'c' : 'w'}">
        <div class="fb-h"><span class="fb-ic">${icon(last.a.ok ? 'check' : 'close')}</span><h3>${last.a.ok ? (last.a.override ? 'Counted as right' : 'Right') : 'Not quite'}</h3>
          ${last.a.ok && last.a.hints ? `<small>${Math.round(last.a.credit * 100)}% credit · ${last.a.hints} ${last.a.hints === 1 ? 'hint' : 'hints'}</small>` : ''}
          <span class="fb-note">${P.mode === 'review' ? (last.a.ok ? 'Cleared from Review' : 'Stays in Review') : (last.a.ok ? '' : 'Added to Review')}</span></div>
        ${last.a.ok && item.type === 'mcq' ? '' : `<p class="answerline">${last.a.ok ? 'Model answer' : 'Correct answer'}: <b>${esc(answerText(item))}</b></p>`}
        ${item.why ? `<p class="pq-why">${esc(item.why)}</p>` : ''}
        ${srcHTML(item)}
        ${!last.a.ok ? `<div class="fb-act"><button class="btn quiet small" data-act="poverride" data-a="${last.a.id}">I was right, count it</button></div>` : ''}</div>` : '';
    const hintBtn = !shown && item.type !== 'mcq' && P.hints < 3 ? `<button class="btn quiet" data-act="phint">${icon('bulb')}${P.hints ? 'Another hint' : 'Hint'}</button>` : '';
    const actions = shown
      ? `<button class="btn" data-act="pnext" id="pq-next">${P.i + 1 < P.items.length ? 'Next question' : 'See results'}${icon('arrow')}</button>`
      : `${hintBtn}<span class="error" id="pq-err" aria-live="polite"></span><button class="btn" data-act="pcheck">Check answer</button>`;
    return `<div class="exam${P.pal ? ' pal-open' : ''}">${top}
      <section class="exam-q"><div class="q-in" ${shown ? '' : 'data-fresh'}>${meta}${body}${fb}<div class="exam-actions">${actions}</div></div></section>${palette()}</div>`;
  }
  // ICSI-style stems: numbered statements, Assertion/Reason and List I/II lines set out on their own lines
  function qStem(q) {
    const lines = String(q).split('\n');
    if (lines.length === 1) return `<p class="qtext">${esc(q)}</p>`;
    const out = [], match = /Match List I/i.test(q); let list = [], kind = null, n = 0;
    const flush = () => { if (list.length) { out.push(`${match ? `<span class="q-lh">List ${n ? 'II' : 'I'}</span>` : ''}<ol class="q-list">${list.map(l => `<li><span>${esc(l[0])}</span>${esc(l[1])}</li>`).join('')}</ol>`); list = []; n++; } };
    lines.forEach(l => {
      const mm = l.match(/^\s*((?:\(?[ivx]+\)|\d+\.|\(\d+\)|\(?[a-dA-DPQRS]\)|Assertion \(A\):|Reason \(R\):|[A-D]\.|[PQRS]\.))\s*(.*)$/);
      if (mm) { const k = /\d/.test(mm[1]) ? 'n' : 'a'; if (match && kind && k !== kind) flush(); kind = k; list.push([mm[1], mm[2]]); }
      else { flush(); kind = null; if (l.trim()) out.push(`<p class="qtext">${esc(l)}</p>`); }
    });
    flush();
    if (match && n === 2) { const i = out.findIndex(x => x.includes('q-lh')); out.splice(i, out.length - i, `<div class="q-match">${out.slice(i).join('')}</div>`.replace(/(<span class="q-lh">List II)/, '</div><div>$1').replace('<div class="q-match">', '<div class="q-match"><div>') + '</div>'); }
    return `<div class="q-stem">${out.join('')}</div>`;
  }

  /* ================= results ================= */
  function qCard(r, i, open) {
    const it = r.item, a = r.a, m = chMeta(chOf(it.id)), src = source(it);
    const cls = a.ok ? (a.credit < 1 ? 'h' : 'c') : '', tag = a.ok ? (a.override ? '<span class="pill2 ok">Counted right</span>' : a.credit < 1 ? `<span class="pill2 mk">Right · ${Math.round(a.credit * 100)}%</span>` : '<span class="pill2 ok">Right</span>') : '<span class="pill2 bad">Wrong</span>';
    return `<article class="rvc ${cls} ${open ? 'open' : ''}" style="--i:${Math.min(i, 14)}">
      <button class="rvc-head" data-act="rvopen" aria-expanded="${!!open}"><span class="rvc-n">Q${i + 1}</span>
        <span class="rvc-main"><span class="rvc-snip">${esc(stemText(it))}</span><span class="rvc-meta"><i class="sdot" style="--sc:${courseColor(m.course.id)}"></i>${typeLabel(it.type)} · ${esc(m.course.short)} Ch ${m.ch.n}${src ? ' · ' + esc(src.title) : ''}</span></span>
        <span class="rvc-tags">${tag}</span><span class="rvc-chev">${icon('chev')}</span></button>
      <div class="rvc-body"><div class="rvc-clip"><div class="rvc-in">
        <p class="qtext">${filled(it)}</p>
        <p class="answerline">Answer: <b>${esc(answerText(it))}</b>${a.ok ? '' : ` · you ${it.type === 'mcq' ? `chose ${a.pick == null ? '–' : esc('ABCD'[a.pick] + '. ' + it.options[a.pick])}` : `wrote “${esc(a.typed)}”`}`}</p>
        ${it.why ? `<p class="pq-why">${esc(it.why)}</p>` : ''}${srcHTML(it)}
        ${a.ok ? '' : `<div class="fb-act" style="justify-content:flex-start"><button class="btn ghost small" data-act="poverride" data-a="${a.id}">I was right, count it</button></div>`}
      </div></div></div></article>`;
  }
  function resultsView() {
    const n = P.res.length, ok = P.res.filter(r => r.a.ok).length, cr = P.res.reduce((s, r) => s + (r.a.ok ? r.a.credit : 0), 0);
    const hinted = P.res.filter(r => r.a.hints).length, d = S.days[today()] || {}, acc = n ? Math.round(cr / n * 100) : 0, rc = Object.keys(S.review).length;
    const list = P.res.map((r, i) => [r, i]).filter(([r]) => P.rf === 'all' || (P.rf === 'w' ? !r.a.ok : r.a.ok));
    const mins = Math.max(1, Math.round((Date.now() - P.start) / 60000));
    return `<header class="page-head"><h1>${P.mode === 'review' ? 'Review round done' : 'Set done'}</h1><p class="sub">${esc(P.label)} · ${n} ${n === 1 ? 'question' : 'questions'} · about ${hm(mins)}</p></header>
      <section class="card scorecard">${ring([{ v: ok / Math.max(1, n), cls: 'pr-ok' }, { v: (n - ok) / Math.max(1, n), cls: 'pr-no' }], `${acc}%`, 'accuracy', 'res' + P.start)}
        <div><div class="tally"><span><b>${ok}</b>right</span><span><b>${n - ok}</b>wrong</span><span><b>${hinted}</b>with hints</span><span><b>${P.mode === 'review' ? ok : n - ok}</b>${P.mode === 'review' ? 'cleared' : 'added to Review'}</span></div>
          <p class="muted" style="margin-top:16px">${P.mode === 'practice' ? `${Math.min(d.mcq || 0, R.DAILY_Q)} of ${R.DAILY_Q} questions done today. ` : ''}${rc ? `${plural(rc, 'question')} waiting in Review.` : 'Review is empty.'}</p>
          <div class="row" style="margin-top:16px"><button class="btn" data-act="pagain">${icon('shuffle')}${P.mode === 'review' ? 'Back to Review' : 'Another set'}</button>${rc && P.mode === 'practice' ? `<button class="btn ghost" data-act="pdone" data-to="review">Open Review</button>` : ''}<button class="btn ghost" data-act="pdone">Done</button></div></div></section>
      <div class="res-h"><h2>Every question</h2><div class="seg" data-seg="p-rf">${[['all', 'All'], ['w', `Wrong <small>${n - ok}</small>`], ['c', `Right <small>${ok}</small>`]].map(([k, l]) => `<button class="${P.rf === k ? 'on' : ''}" data-act="prf" data-v="${k}">${l}</button>`).join('')}</div></div>
      <div class="rv-list">${list.map(([r, i], k) => qCard(r, i, false)).join('') || '<p class="muted rv-none">No questions in this group.</p>'}</div>`;
  }

  App.VIEWS.practice = function () {
    if (P && P.mode === 'practice') return P.done ? resultsView() : questionView();
    return setupView();
  };

  /* ================= Review ================= */
  const RV_STEP = 30;
  let rvF = { show: 'all', type: 'all', sort: 'missed', limit: RV_STEP };
  const todaysIds = () => (S.days[today()] || {}).mcqIds || [];
  const rvAll = () => Object.keys(S.review).filter(byId);
  function rvList() {
    const t = todaysIds();
    const ids = rvAll().filter(id => {
      const r = S.review[id], x = byId(id);
      if (rvF.show === 'today' && !t.includes(id)) return false;
      if (rvF.show === 'again' && r.wrong < 2) return false;
      return rvF.type === 'all' || x.type === rvF.type;
    });
    const by = { missed: (a, b) => S.review[b].wrong - S.review[a].wrong || S.review[a].added - S.review[b].added, new: (a, b) => S.review[b].added - S.review[a].added, old: (a, b) => S.review[a].added - S.review[b].added };
    return ids.sort(by[rvF.sort]);
  }
  function rvCard(id, i) {
    const x = byId(id), r = S.review[id], m = chMeta(chOf(id)), src = source(x), t = todaysIds().includes(id);
    const last = S.attempts.filter(a => a.qid === id && !a.ok).at(-1);
    return `<article class="rvc fresh" style="--i:${Math.min(i, 14)}" data-id="${id}">
      <button class="rvc-head" data-act="rvopen" aria-expanded="false"><span class="rvc-n">Ch ${m.ch.n}</span>
        <span class="rvc-main"><span class="rvc-snip">${esc(stemText(x))}</span>
          <span class="rvc-meta"><i class="sdot" style="--sc:${courseColor(m.course.id)}"></i>${esc(m.course.short)} · ${typeLabel(x.type)}${src ? ' · ' + esc(src.title) : ''} · added ${ago(r.added)}</span></span>
        <span class="rvc-tags">${t ? '<span class="pill2 today">Today</span>' : ''}<span class="pill2 bad">Missed${r.wrong > 1 ? ' ×' + r.wrong : ''}</span></span>
        <span class="rvc-chev">${icon('chev')}</span></button>
      <div class="rvc-body"><div class="rvc-clip"><div class="rvc-in">
        <p class="qtext">${filled(x)}</p>
        <p class="answerline">Answer: <b>${esc(answerText(x))}</b>${last ? ` · last time you ${x.type === 'mcq' ? `chose ${last.pick == null ? '–' : esc('ABCD'[last.pick] + '. ' + x.options[last.pick])}` : `wrote “${esc(last.typed)}”`}` : ''}</p>
        ${x.why ? `<p class="pq-why">${esc(x.why)}</p>` : ''}${srcHTML(x)}
      </div></div></div></article>`;
  }
  function rvListZone() {
    const list = rvList(), shown = list.slice(0, rvF.limit), filtered = rvF.show !== 'all' || rvF.type !== 'all';
    return `<div class="rv-sub"><span class="muted">${filtered ? `${plural(list.length, 'question')} match` : `Showing ${Math.min(rvF.limit, list.length)} of ${list.length}`}</span>
        ${filtered && list.length ? `<button class="btn quiet small" data-act="rstart" data-scope="f">Answer these ${list.length}</button>` : ''}</div>
      <div class="rv-list">${shown.map(rvCard).join('') || '<p class="muted rv-none">No questions match these filters.</p>'}</div>
      ${list.length > rvF.limit ? `<div class="rv-morewrap"><button class="btn quiet" data-act="rvmore">Show ${Math.min(RV_STEP, list.length - rvF.limit)} more</button></div>` : ''}`;
  }
  App.VIEWS.review = function () {
    if (P && P.mode === 'review') return P.done ? resultsView() : questionView();
    const ids = rvAll(), n = ids.length, t = todaysIds(), tIds = ids.filter(id => t.includes(id));
    const head = `<header class="page-head"><h1>Review</h1><p class="sub">Every question you miss lands here. One right answer clears it. Today’s misses must be cleared to fill bubble 2.</p></header>`;
    const clearedToday = S.attempts.filter(a => a.mode === 'review' && a.ok && Store.dayOf(a.at) === today()).length;
    if (!n) return `${head}<section class="card rv-empty"><div class="rv-empty-ic">${Pixel.svg('star')}</div><h2>Nothing to review</h2>
      <p class="muted">${clearedToday ? `${plural(clearedToday, 'question')} cleared today. ` : ''}Every miss is cleared. Practise to keep it that way.</p>
      <div class="row"><button class="btn" data-go="practice">${icon('bolt')}Start a practice set</button></div></section>`;
    const byCourse = {}; ids.forEach(id => { const c = courseOf(id); byCourse[c] = (byCourse[c] || 0) + 1; });
    const cs = SYLLABUS.courses.filter(c => byCourse[c.id]);
    const again = ids.filter(id => S.review[id].wrong >= 2).length, oldest = Math.min(...ids.map(id => S.review[id].added));
    const seg = (k, opts) => `<div class="seg" data-seg="rv-${k}">${opts.map(([v, l]) => `<button class="${rvF[k] === v ? 'on' : ''}" data-act="rvf" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
    rvF.limit = RV_STEP;
    return `${head}
      <section class="card rv-hero">
        <div class="rv-count"><b data-count="${n}" data-count-key="rv">${n}</b><span>${n === 1 ? 'question' : 'questions'} to clear</span></div>
        <div class="rv-mid">
          <div class="rv-bar" role="img" aria-label="${cs.map(c => byCourse[c.id] + ' ' + c.short).join(', ')}">${cs.map(c => `<i style="flex:${byCourse[c.id]};--sc:${courseColor(c.id)}"></i>`).join('')}</div>
          <div class="rv-legend">${cs.map(c => `<span><i class="sdot" style="--sc:${courseColor(c.id)}"></i>${esc(c.short)} <b>${byCourse[c.id]}</b></span>`).join('')}</div>
          <div class="rv-facts"><span><b>${tIds.length}</b> from today</span><span><b>${again}</b> missed twice or more</span><span><b>${clearedToday}</b> cleared today</span><span>Oldest added ${ago(oldest)}</span></div>
        </div>
        <div class="rv-actions">${tIds.length ? `<button class="btn" data-act="rstart" data-scope="today">${icon('play')}Clear</button>` : ''}
          <button class="btn ${tIds.length ? 'quiet' : ''}" data-act="rstart" data-scope="all">${tIds.length ? '' : icon('play')}Answer all ${n}</button>
          ${n > 20 ? '<button class="btn quiet" data-act="rstart" data-scope="quick">Quick 20</button>' : ''}</div>
      </section>
      <div class="rv-tools">${seg('show', [['all', 'All'], ['today', `Today <small>${tIds.length}</small>`], ['again', `Missed 2+ <small>${again}</small>`]])}${seg('type', [['all', 'Both kinds'], ['cloze', 'Fill in'], ['mcq', 'MCQ']])}${seg('sort', [['missed', 'Most missed'], ['new', 'Newest'], ['old', 'Oldest']])}</div>
      <div id="rvlz">${rvListZone()}</div>`;
  };
  function rvRedraw() { const z = $('#rvlz'); if (z) z.innerHTML = rvListZone(); }

  /* ================= actions ================= */
  const labelFor = () => { const p = prefs(), c = SYLLABUS.courses.find(x => x.id === p.course), ch = p.chapter !== 'all' && R.chapter(p.chapter); return ch ? `${c.short} · Ch ${ch.ch.n} · ${ch.ch.title}` : `${c.short} · every chapter`; };
  App.ACT.pset = a => { const p = prefs(), k = a.dataset.k; p[k] = k === 'size' ? +a.dataset.v : a.dataset.v; if (k === 'course') p.chapter = 'all'; Store.save(); App.render(); };
  App.ACT.pstart = () => { const p = prefs(); startSet(shuffle(pickPool().slice()).slice(0, p.size), 'practice', labelFor()); };
  App.ACT.ppick = a => pick(+a.dataset.i);
  App.ACT.pcheck = () => check();
  App.ACT.phint = () => { const v = ($('#pq-in') || {}).value || ''; P.hints++; App.render(); const e = $('#pq-in'); if (e) { e.value = v; e.focus(); } };
  App.ACT.pnext = () => next();
  App.ACT.ppal = () => { P.pal = !P.pal; const e = $('.exam'); e && e.classList.toggle('pal-open', P.pal); };
  App.ACT.poverride = a => override(a.dataset.a);
  App.ACT.pquit = () => { if (P && P.res.length) { P.done = true; P.items = P.items.slice(0, P.res.length); } else P = null; App.render(); };
  App.ACT.pdone = a => { const to = a.dataset.to; P = null; to ? App.go(to) : App.render(); };
  App.ACT.pagain = () => { const m = P.mode; P = null; if (m === 'review') App.go('review'); else App.ACT.pstart(); };
  App.ACT.prf = a => { P.rf = a.dataset.v; App.render(); };
  App.ACT.rvopen = a => { const c = a.closest('.rvc'); c.classList.toggle('open'); a.setAttribute('aria-expanded', c.classList.contains('open')); };
  App.ACT.rvf = a => { rvF[a.dataset.k] = a.dataset.v; rvF.limit = RV_STEP; const g = a.parentNode; g.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === a)); App.placeSeg(g); rvRedraw(); };
  App.ACT.rvmore = () => { rvF.limit += RV_STEP; rvRedraw(); };
  App.ACT.rone = a => startSet([byId(a.dataset.id)], 'review', 'Review · one question');
  App.ACT.rstart = a => {
    const sc = a.dataset.scope, t = todaysIds();
    let ids = sc === 'f' ? rvList() : sc === 'quick' ? rvList().slice(0, 20) : rvAll().filter(id => sc !== 'today' || t.includes(id));
    const label = sc === 'today' ? 'Review · today’s misses' : sc === 'quick' ? 'Review · quick 20' : sc === 'f' ? 'Review · filtered' : 'Review · everything';
    startSet(shuffle(ids.map(byId)), 'review', label);
  };
  document.addEventListener('keydown', e => {
    if (!P || P.done || document.documentElement.classList.contains('peeking') || $('#modal').classList.contains('open')) return;
    if (!/^(practice|review)$/.test(App.where().view)) return;
    const item = cur();
    if (e.key === 'Enter') {
      if (e.target.dataset && e.target.dataset.enter === 'pcheck') { e.preventDefault(); check(); }
      else if (P.checked) { e.preventDefault(); next(); }
      else if (item && item.type === 'mcq' && P.sel != null && e.target.tagName !== 'BUTTON') { e.preventDefault(); check(); }
      return;
    }
    if (P.checked || e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (item && item.type === 'mcq' && /^[1-4a-dA-D]$/.test(e.key)) pick(/\d/.test(e.key) ? +e.key - 1 : 'abcd'.indexOf(e.key.toLowerCase()));
  });

  // busy: a set or its results is on screen (js/drafts.js then leaves Practice and Review alone)
  window.Practice = { itemsOf, byId, source, accuracy, busy: () => !!P };
})();
