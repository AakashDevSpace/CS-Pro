/* sections.js — the Section List (Akash, 19 Dec 2026): every section a chapter cites, word for word from the official text of the Act,
   in the Act's order (Section 12 — Title, then 12(1), 12(2), clauses (a), (b), sub-clauses (i), (ii), provisos and Explanations).
   Data: content/acts/index.js (ACTS.list, ACTS.refs[chapterId] = [act, section, [topicIds]], ACTS.own[chapterId]) loads with the app;
   each Act's text (content/acts/<id>.js) loads the first time it is needed. Built by tools/acts/build.js from India Code PDFs.
   Routes (Learn): secs:<chapterId> · secs:<courseId> (all chapters of a subject).
   Section boxes in topics show the exact text of the section they cite when its Act is here (Sections.box, called from learn.js). */
(function () {
  const { esc, icon } = App.h;
  const A = () => window.ACTS || { list: [], text: {}, refs: {}, own: {} };
  const actMeta = id => A().list.find(a => a.id === id);
  const loading = {};
  const byN = {};
  const sec = (act, n) => {
    const T = A().text[act]; if (!T) return null;
    if (!byN[act]) byN[act] = Object.fromEntries(T.map(s => [s.n, s]));
    return byN[act][n] || null;
  };
  // load the Acts' text; re-render once all of them are here. Returns true if they are already loaded.
  function need(ids) {
    const miss = [...new Set(ids)].filter(id => !A().text[id] && actMeta(id));
    for (const id of miss) {
      if (loading[id]) continue;
      loading[id] = true;
      const s = document.createElement('script');
      s.src = 'content/acts/' + id + '.js';
      s.onload = () => { if (!Object.keys(loading).some(k => loading[k] === true && !A().text[k])) App.render(); };
      s.onerror = () => { loading[id] = 'error'; };
      document.head.appendChild(s);
    }
    return !miss.length;
  }

  /* ---------- one paragraph, one section ---------- */
  const lead = t => esc(t).replace(/^(Provided( further| also)?( that)?|Explanation( [IVX]+)?\.?\s*\S{0,2}|Illustration[s]?\.?\S{0,2})/, '<i>$1</i>');
  const para = ([lv, lab, t], hl) => {
    if (/^\[(Chapter [^ ]+ )?([Oo]mitted|Rep\.|Repealed)\b/.test(t)) return `<p class="sx-p l0 sx-om"><span>${esc(t)}</span></p>`;
    return `<p class="sx-p l${Math.min(lv, 4)}${lab ? ' lab' : ''}${hl ? ' sx-hl' : ''}">${lab ? `<b class="sx-lab">${esc(lab)}</b>` : ''}<span>${hl ? `<mark class="hl">${lead(t)}</mark>` : lead(t)}</span></p>`;
  };
  const body = (ps, on) => ps.map((p, i) => para(p, on && on.has(i))).join('');

  /* the paragraphs a cited path covers: "(5)" = sub-section 5 with its clauses and provisos, "(5)(e)" = clause (e) of it */
  const span = (ps, i) => { const lv = ps[i][0]; let k = i + 1; while (k < ps.length && !(ps[k][0] < lv || (ps[k][0] === lv && ps[k][1]))) k++; return k; };
  function covered(s, paths) {
    const on = new Set();
    for (const path of paths || []) {
      const parts = [...path.matchAll(/\(([^)]+)\)/g)].map(m => m[1]); if (!parts.length) continue;
      let i = s.p.findIndex(p => p[1] === s.n + '(' + parts[0] + ')');
      if (i < 0 && !s.p.some(p => p[1].startsWith(s.n + '('))) i = s.p.findIndex(p => p[1] === '(' + parts[0] + ')');   // no sub-sections: clauses straight under the section
      if (i < 0) continue;
      let end = span(s.p, i);
      for (const q of parts.slice(1)) { const j = s.p.findIndex((p, k) => k > i && k < end && p[1] === '(' + q + ')'); if (j < 0) break; i = j; end = span(s.p, j); }
      for (let k = i; k < end; k++) on.add(k);
    }
    return on;
  }
  const isDef = (act, n) => ((A().defs || {})[act] || []).includes(n);
  const hlOn = () => !(S.settings.learn && S.settings.learn.hl === false);

  // the part of a section a reference points to: [] → all; ['5'] → sub-section (5); ['8', 'f'] → clause (f) of sub-section (8)
  function part(s, path) {
    const ps = s.p;
    if (!path.length) return ps;
    let i = ps.findIndex(p => p[1] === s.n + '(' + path[0] + ')'), rest = path.slice(1);
    let out;
    if (i >= 0) {
      let j = i + 1;
      while (j < ps.length && !(ps[j][0] <= 1 && ps[j][1].startsWith(s.n + '('))) j++;
      out = ps.slice(i, j);
    } else { out = ps; rest = path; }                        // no sub-sections: the path starts at a clause
    if (rest.length) {
      const k = out.findIndex(p => p[1] === '(' + rest[0] + ')');
      if (k < 0) return i >= 0 ? out : null;
      let e = k + 1; while (e < out.length && out[e][0] > out[k][0]) e++;
      out = out.slice(k, e);
    }
    return out;
  }

  /* ---------- Section box in a topic: the exact text of what it cites ---------- */
  const actOf = (name, chId) => {
    if (name && !/^(Section|Regulation)$/.test(name)) { for (const a of A().list) if (new RegExp(a.re).test(name)) return a.id; return null; }
    return (A().own || {})[chId] || null;
  };
  function box(act, secRef, chId, name) {
    if (!secRef) return null;
    // "Section 134(5)", "s.5(8)(f)", "Section 149(10)–(11)", "Section 173(1) and (5)", "Section 203(1), first proviso", "Section 447 (punishment for fraud)"
    const ref = String(secRef).replace(/,\s*(?:the\s+)?(?:first|second|third|fourth)?\s*provisos?\b.*$/i, '').replace(/\s*\([a-z][^)]{3,}\)\s*$/, '').trim();
    const m = ref.match(/^(?:Section\s+|s\.\s*)?(\d+(?:-?[A-Z]{1,3})?)\s*((?:\([0-9A-Za-z]+\)|\s|–|-|to|and|,|&)*)$/i);
    if (!m) return null;
    const id = actOf(act, chId); if (!id || !actMeta(id)) return null;
    if (!need([id])) return null;                            // shown as written until the Act's text arrives
    const n = m[1].replace('-', ''), s = sec(id, n); if (!s) return null;
    const chains = m[2].split(/\s*(?:–|-|\bto\b|\band\b|,|&)\s*/).map(x => x.trim()).filter(Boolean).map(c => [...c.matchAll(/\(([0-9A-Za-z]+)\)/g)].map(x => x[1]));
    let ps;
    if (chains.length <= 1) ps = part(s, chains[0] || []);
    else {
      if (chains.some(c => c.length !== 1)) return null;
      let subs = chains.map(c => c[0]);
      if (chains.length === 2 && /–|-|\bto\b/.test(m[2])) {   // a range of sub-sections, in the Act's order
        const labs = s.p.filter(p => p[1].startsWith(n + '(')).map(p => p[1].slice(n.length + 1, -1));
        const a = labs.indexOf(subs[0]), b = labs.indexOf(subs[1]);
        if (a < 0 || b < a) return null;
        subs = labs.slice(a, b + 1);
      }
      const parts = subs.map(x => part(s, [x]));
      if (parts.some(x => !x || !x.length || x === s.p)) return null;
      ps = parts.flat();
    }
    if (!ps || !ps.length) return null;
    const label = 'Section ' + n + m[2].replace(/\s+/g, ' ').trim().replace(/^(?=\S)/, '');
    return `<div class="bx section sx-exact"><div class="sec-h"><span class="bx-l">${esc(actMeta(id).name)}</span><h5>${esc(label)} <span class="sec-dash">—</span> ${esc(s.t)}</h5></div>
      <div class="sx-body">${body(ps)}</div></div>`;
  }

  /* ---------- the Section List ---------- */
  const R = Rules;
  /* three lists on one engine: Acts (sections), Regulations, Rules — each ACTS.list entry has kind act|reg|rule */
  const KINDS = [
    { id: 'act', route: 'secs', list: 'Section List', one: 'Section', many: 'Sections', icon: 'statute', find: 'Find a section: 230, moratorium…' },
    { id: 'reg', route: 'regs', list: 'Regulation List', one: 'Regulation', many: 'Regulations', icon: 'doc', find: 'Find a regulation: 30, related party…' },
    { id: 'rule', route: 'rules', list: 'Rules List', one: 'Rule', many: 'Rules', icon: 'doc', find: 'Find a rule: 8, CSR…' }];
  const kindOf = act => (actMeta(act).kind || 'act');
  const K = route => KINDS.find(k => k.route === route || k.id === route) || KINDS[0];
  const kinds = () => KINDS.filter(k => (A().list || []).some(a => (a.kind || 'act') === k.id));
  const topicTitle = tid => { const ch = tid.replace(/-t\d+$/, ''), c = ch.split('-')[0]; const t = ((window.LEARN || {})[c] || {})[ch]; const x = Array.isArray(t) && t.find(y => y.id === tid); return x ? x.title : tid; };
  function entries(arg) {
    const refs = A().refs || {};
    const c = SYLLABUS.courses.find(x => x.id === arg);
    if (!c) return { chId: arg, list: (refs[arg] || []).map(([act, n, tids, paths]) => ({ act, n, tids, chs: [arg], paths: paths || [] })) };
    const map = new Map();
    for (const ch of c.chapters) for (const [act, n, tids, paths] of refs[ch.id] || []) {
      const k = act + '|' + n, e = map.get(k) || { act, n, tids: [], chs: [], paths: [] };
      e.tids.push(...tids); e.chs.push(ch.id); e.paths.push(...(paths || [])); map.set(k, e);
    }
    const order = (act, n) => (A().text[act] || []).findIndex(s => s.n === n);
    const ai = act => A().list.findIndex(a => a.id === act);
    return { course: c, list: [...map.values()].sort((x, y) => ai(x.act) - ai(y.act) || order(x.act, x.n) - order(y.act, y.n) || (parseInt(x.n) - parseInt(y.n))) };
  }
  const count = (id, kind = 'act') => (SYLLABUS.courses.some(c => c.id === id) ? entries(id).list : ((A().refs || {})[id] || []).map(r => ({ act: r[0] })))
    .filter(e => kindOf(e.act) === kind).length;
  const countCourse = cId => count(cId, 'act');

  // a definition section shows only the clauses cited; any other section shows in full with the cited parts highlighted
  function listBody(e, s) {
    const on = covered(s, e.paths);
    if (isDef(e.act, e.n)) return s.p.map((p, i) => on.has(i) ? para(p, false) : '').join('');
    return body(s.p, hlOn() ? on : null);
  }
  function view(arg, route) {
    const k = K(route || 'secs'), E = entries(arg), list = E.list.filter(e => kindOf(e.act) === k.id);
    const many = {}; list.forEach(e => { many[e.act] = (many[e.act] || 0) + 1; });     // the instrument cited most comes first
    const first = {}; list.forEach((e, i) => { if (!(e.act in first)) first[e.act] = i; });
    const at = new Map(list.map((e, i) => [e, i]));
    list.sort((x, y) => (many[y.act] - many[x.act]) || (first[x.act] - first[y.act]) || (at.get(x) - at.get(y)));
    const ready = need(list.map(e => e.act));
    const course = E.course, m = course ? null : R.chapter(arg);
    const back = course ? `<button class="link back" data-go="learn" data-arg="${course.id}">${icon('back')}${esc(course.short)}</button>`
      : `<button class="link back" data-go="learn" data-arg="ch:${arg}">${icon('back')}Ch ${m.ch.n} · ${esc(m.ch.title)}</button>`;
    const unit = n => n === 1 ? k.one : k.many;
    const acts = [...new Set(list.map(e => e.act))];
    const head = `<header class="page-head learn-head"><div>${back}<h1>${k.list}</h1>
      <p class="sub">${list.length} ${unit(list.length)} ${course ? `across ${esc(course.short)}` : 'in this chapter'}</p></div></header>`;
    if (!list.length) return head + `<section class="card empty"><b>Nothing here yet</b></section>`;
    if (!ready) return head + `<section class="card empty"><b>Opening…</b></section>`;
    const open = !course;
    let html = '', lastAct = null, lastCh = null;
    for (const e of list) {
      const s = sec(e.act, e.n); if (!s) continue;
      if (e.act !== lastAct) { html += `<h2 class="sx-act">${esc(actMeta(e.act).name)}</h2>`; lastAct = e.act; lastCh = null; }
      if (s.ch && s.ch !== lastCh) { html += `<p class="sx-ch">${esc(s.ch)}</p>`; lastCh = s.ch; }
      const tids = [...new Set(e.tids)];
      const cites = course
        ? `<p class="sx-cite">Cited in ${[...new Set(e.chs)].map(ch => `<button class="link small" data-go="learn" data-arg="${k.route}:${ch}">Ch ${R.chapter(ch).ch.n}</button>`).join(', ')}</p>`
        : `<p class="sx-cite">Cited in ${tids.map(t => `<button class="link small" data-act="peek" data-tid="${t}">${esc(topicTitle(t))}</button>`).join(' · ')}</p>`;
      html += `<details class="sx card" data-q="${esc((e.n + ' ' + s.t + ' ' + actMeta(e.act).short).toLowerCase())}"${open ? ' open' : ''}>
        <summary><span class="sx-n">${k.one} ${esc(e.n)}</span><span class="sx-t">${esc(s.t)}</span>${icon('next')}</summary>
        <div class="sx-body">${listBody(e, s)}</div>${cites}</details>`;
    }
    const tools = `<div class="sx-tools"><input class="sx-find" type="search" placeholder="${k.find}" aria-label="Find">
      <button class="btn small ghost" data-act="sx-all">${open ? 'Collapse all' : 'Expand all'}</button></div>`;
    return head + tools + `<div class="sx-list k-${k.id}">${html}</div>`;
  }

  App.ACT['sx-all'] = a => {
    const ds = [...document.querySelectorAll('.sx-list details')], openAll = ds.some(d => !d.open);
    ds.forEach(d => { d.open = openAll; }); a.textContent = openAll ? 'Collapse all' : 'Expand all';
  };
  document.addEventListener('input', e => {
    if (!e.target.matches('.sx-find')) return;
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('.sx-list details').forEach(d => { d.hidden = !!q && !d.dataset.q.includes(q); });
    document.querySelectorAll('.sx-list .sx-ch, .sx-list .sx-act').forEach(h => { let n = h.nextElementSibling, any = false; while (n && n.tagName === 'DETAILS') { if (!n.hidden) any = true; n = n.nextElementSibling; } if (h.classList.contains('sx-ch')) h.hidden = !!q && !any; });
  });

  window.Sections = { view, box, need, count, countCourse, actOf, kinds };
})();
