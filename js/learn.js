/* learn.js — Learn: subjects → chapters → skeleton topics → topic (reading panel that grows out of the tapped row) with boxes and highlights,
   a Case Study collection per chapter, a finish line at the end of a topic, Learn time (extras), Topic of the day,
   and the Ctrl K jump palette. Content comes from content/learn/<course>.js (shape in content/learn/index.js). */
(function () {
  const { $, esc, icon, hm, modal, chTitle } = App.h;
  const { today } = Store;
  const R = Rules;
  const ON_HOLD = [];                                          // IFSCA lifted 16 Dec 2026 (material arrived)

  /* ---------- content lookup ---------- */
  const courseOf = chId => chId.split('-')[0];
  /* Topic titles in Title Case (Akash, 19 Dec 2026): small words stay lower case except first, last and after a colon or dash;
     section references, numbers, acronyms and mixed-case words are left as written. */
  const SMALL = /^(a|an|the|and|but|or|nor|for|so|yet|as|at|by|in|of|off|on|per|to|up|via|vs|v|with|from|into|onto|over|than|upon|under|within|without|between|among|about|after|before|during|through|against)$/;
  const capWord = w => w.replace(/[A-Za-z\u00C0-\u024F]/, ch => ch.toUpperCase());
  function titleCase(str) {
    const toks = String(str).split(/(\s+)/), words = toks.filter(x => x && !/^\s+$/.test(x));
    let first = true, wi = 0;
    return toks.map(tok => {
      if (!tok || /^\s+$/.test(tok)) return tok;
      wi++;
      const last = wi === words.length, start = first; first = /[:—–]$/.test(tok) || /^[—–-]$/.test(tok);
      if (/\d/.test(tok) || /\.[A-Za-z]/.test(tok) || /[A-Z]/.test(tok.replace(/^[^A-Za-z]*[A-Za-z]/, ''))) return tok;
      const bare = tok.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
      if (!start && !last && SMALL.test(bare)) return tok.toLowerCase();
      return tok.split('-').map(capWord).join('-');
    }).join('');
  }
  for (const c in (window.LEARN || {})) for (const ch in LEARN[c]) (LEARN[c][ch] || []).forEach(t => { if (t && t.title) t.title = titleCase(t.title); });

  const topicsOf = chId => ((window.LEARN || {})[courseOf(chId)] || {})[chId] || [];
  const casesOf = chId => topicsOf(chId).cases || {};
  const chOfTopic = tid => tid.replace(/-t\d+$/, '');
  const topic = tid => topicsOf(chOfTopic(tid)).find(t => t.id === tid);
  const isRead = tid => !!(S.topics[tid] && S.topics[tid].readAt);
  const readIn = chId => topicsOf(chId).filter(t => isRead(t.id)).length;
  const course = id => SYLLABUS.courses.find(c => c.id === id);
  const chapterMeta = chId => R.chapter(chId);
  function allTopics(filter) {
    const out = [];
    SYLLABUS.courses.forEach(c => {
      if (ON_HOLD.includes(c.id)) return;
      if (filter && filter.course && c.id !== filter.course) return;
      c.chapters.forEach(ch => {
        if (filter && filter.pending && S.chapters[ch.id].done) return;
        topicsOf(ch.id).forEach(t => out.push(t));
      });
    });
    return out;
  }

  /* ---------- Learn time (extras): only inside a chapter, topic, Cases page or an open topic peek, while visible ---------- */
  let peekTid = null;
  const inChapter = () => { const w = App.where(); return !!peekTid || (w.view === 'learn' && /^(ch|t|cases|refs):/.test(w.arg || '')); };
  let ticks = 0;
  setInterval(() => {
    if (!inChapter() || document.visibilityState !== 'visible') return;
    const x = S.extras[today()] || (S.extras[today()] = {});
    x.learn = (x.learn || 0) + 1;
    if (++ticks % 10 === 0) Store.save();
    document.querySelectorAll('[data-live="learn"]').forEach(e => e.textContent = hm(x.learn / 60));
  }, 1000);
  const learnToday = () => ((S.extras[today()] || {}).learn || 0) / 60;
  const timePill = () => `<span class="learn-time">${icon('clock')}Learn today <b data-live="learn">${hm(learnToday())}</b></span>`;

  /* ---------- references in notes: "Sec 23", "Secs 23 and 24", "Reg 23" (box headings keep the full word) ---------- */
  const SEC = '(?:[Ss]ection|s\\.)\\s?(\\d+[A-Z]*)';
  const refs = t => String(t)
    // "clause (i) of sub-section (2) of section 76" → "Sec 76(2)(i)"; "sub-section (2) of section 76" → "Sec 76(2)"
    .replace(new RegExp('\\b[Cc]lause\\s\\((\\w+)\\)\\sof\\s[Ss]ub-section\\s\\((\\w+)\\)\\sof\\s' + SEC, 'g'), 'Sec $3($2)($1)')
    .replace(new RegExp('\\b[Ss]ub-section\\s\\((\\w+)\\)\\sof\\s' + SEC, 'g'), 'Sec $2($1)')
    .replace(/\b[Ss]ub-section\s\((?=\w+\))/g, 'Sub-sec (')
    .replace(/\bss\.\s?(?=\d)/g, 'Secs ').replace(/\bs\.\s?(?=\d)/g, 'Sec ')
    .replace(/\b[Ss]ections\s(?=\d)/g, 'Secs ').replace(/\b[Ss]ection\s(?=\d)/g, 'Sec ')
    .replace(/\b(?:[Rr]egulations|[Rr]egs\.?)\s?(?=\d)(?!(?:19|20)\d\d\b)/g, 'Regs ').replace(/\b(?:[Rr]egulation|[Rr]eg\.?)\s?(?=\d)(?!(?:19|20)\d\d\b)/g, 'Reg ');
  const escR = t => esc(refs(t));

  /* ---------- highlights: the sentences closest to the key point, plus time limits, amounts and ages ----------
     Generated from the text, so nothing is stored except the ones you remove (S.hl[topicId] = [ids]). */
  const hlOn = () => prefs().hl !== false;
  const removed = tid => ((S.hl || {})[tid]) || [];
  const FACT = /₹\s?[\d,]+(?:\.\d+)?(?:\s?(?:lakh|crore))?|\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|eighteen|twenty-one|thirty|forty-five|sixty|ninety)\s+(?:calendar\s+|working\s+|clear\s+)?(?:days?|months?|years?|weeks?|hours?|witnesses|members|directors)\b|\b\d+(?:\.\d+)?\s?(?:%|per cent)/gi;
  const splitSent = t => String(t).split(/(?<=[.!?])\s+(?=[A-Z“"(₹])/);
  function chooseSentences(t) {
    if (!window.Grade) return new Set();
    const kw = new Set(Grade.words(t.key)), cands = [];
    t.body.forEach((b, bi) => {
      const texts = b.type === 'p' ? [[bi + '', b.text]] : b.type === 'list' ? b.items.map((x, li) => [bi + '.' + li, x]) : [];
      texts.forEach(([k, tx]) => splitSent(tx).forEach((s, si) => {
        const w = Grade.words(s); if (w.length < 6) return;
        const u = [...new Set(w)], hit = u.filter(x => kw.has(x)).length;
        if (hit >= 3 && hit / u.length >= .2) cands.push({ id: `${k}s${si}`, blk: bi, score: hit + hit / u.length * 4 });
      }));
    });
    const out = new Set(), used = new Set(), max = Math.min(5, 2 + Math.floor(t.body.length / 5));
    cands.sort((a, b) => b.score - a.score).forEach(c => { if (out.size < max && !used.has(c.blk)) { out.add(c.id); used.add(c.blk); } });
    return out;
  }
  // text → HTML with highlight marks (ctx = { tid, chosen, on, gone })
  function hl(text, k, ctx) {
    if (!ctx || !ctx.on) return escR(text);
    let f = 0;
    return splitSent(text).map((s, si) => {
      const sid = `${k}s${si}`;
      if (ctx.chosen.has(sid) && !ctx.gone.includes(sid)) return `<mark class="hl" data-h="${sid}">${escR(s)}</mark>`;
      let out = '', last = 0;
      s.replace(FACT, (m, at) => {
        const fid = `${k}f${f++}`;
        out += escR(s.slice(last, at)) + (ctx.gone.includes(fid) ? escR(m) : `<mark class="hl f" data-h="${fid}">${escR(m)}</mark>`);
        last = at + m.length; return m;
      });
      return out + escR(s.slice(last));
    }).join(' ');
  }

  /* ---------- rendering helpers ---------- */
  const paras = text => String(text).split(/\n{2,}/).map(p => `<p>${escR(p)}</p>`).join('');
  const BOX = { example: 'Example', casestudy: 'Case study', caselaw: 'Case law', section: 'Section', regulation: 'Regulation', form: 'Form', notification: 'Government order / notification' };
  const REF_TYPES = ['regulation', 'form', 'notification'];   // collected on each chapter's "Regulations, forms and notifications" page

  /* Drafts and formats. Each line is a string with light markup:
     [[…]] a sentence that must carry specific detail (dim grey, underlined; the part you rewrite in practice)
     {{…}} a fill-in field (name, address, date, signature…), never compared
     a leading ^ centres the line, > aligns it right, ~ indents it;
     lines starting with | are table rows (cells split on |; the first row of a run is the header). */
  const inline = (t, n) => esc(t).replace(/\[\[(.+?)\]\]/g, (_, f) => `<span class="dfocus" data-n="${n.i++}">${f}</span>`).replace(/\{\{(.+?)\}\}/g, (_, f) => `<span class="dfield">${f}</span>`);
  function draftLine(line, n) {
    let cls = '', t = line;
    const m = t.match(/^([\^>~])\s*/); if (m) { cls = { '^': 'c', '>': 'r', '~': 'i' }[m[1]]; t = t.slice(m[0].length); }
    return `<p${cls ? ` class="${cls}"` : ''}>${inline(t, n) || '&nbsp;'}</p>`;
  }
  // open this draft in Practice → Drafts, with the three recall levels
  const drillBtn = (key, chId) => { const [ti, bi] = key.split('.').map(Number), t = topicsOf(chId)[ti]; return t && window.Drafts && Drafts.isOn(courseOf(chId)) ? `<button class="btn quiet small" data-go="practice" data-arg="d:${t.id}~${bi}">Drill it</button>` : ''; };
  function draftBox(b, key, chId) {
    const n = { i: 0 }; let doc = '', rows = [];
    const flush = () => {
      if (!rows.length) return;
      doc += `<div class="dtable"><table>${rows.map((r, ri) => `<tr>${r.map(c => ri ? `<td>${inline(c, n)}</td>` : `<th>${inline(c, n)}</th>`).join('')}</tr>`).join('')}</table></div>`;
      rows = [];
    };
    b.lines.forEach(l => { if (l.startsWith('|')) rows.push(l.slice(1).split('|').map(s => s.trim())); else { flush(); doc += draftLine(l, n); } });
    flush();
    return `<div class="bx draft" data-draft="${key}" data-ch="${chId}"><div class="draft-head"><span class="bx-l">Draft · format</span><h5>${esc(b.title)}</h5></div>
      <div class="draft-doc">${doc}</div>
      ${n.i ? `<div class="draft-ctl"><button class="btn ghost small" data-act="d-unmask">Unmask</button><button class="btn small" data-act="d-write">Practise: rewrite it</button>${drillBtn(key, chId)}
        <span class="muted small">${n.i} grey part${n.i > 1 ? 's' : ''} · click any of them to start writing</span></div>` : ''}</div>`;
  }
  // model text of every focus part, with fields taken out
  const draftModel = (chId, key) => {
    const [ti, bi] = key.split('.').map(Number), b = topicsOf(chId)[ti].body[bi], out = [];
    b.lines.forEach(l => l.replace(/\[\[(.+?)\]\]/g, (_, f) => out.push(f)));
    return out;
  };
  const NOT_COMPARED = /\{\{.+?\}\}/g;
  const IGNORE = new Set(['name', 'address', 'signature', 'witness', 'designation', 'date', 'place', 'sd']);
  const plain = s => s.replace(NOT_COMPARED, ' ');
  function block(b, chId, key, ctx) {
    const bi = key.split('.')[1];
    if (b.type === 'draft') return draftBox(b, key, chId);
    if (b.type === 'p') return `<p>${hl(b.text, bi, ctx)}</p>`;
    if (b.type === 'h') return `<h4>${esc(b.text)}</h4>`;
    if (b.type === 'list') return `<ul>${b.items.map((x, li) => `<li>${hl(x, bi + '.' + li, ctx)}</li>`).join('')}</ul>`;
    if (b.type === 'section' || b.type === 'regulation') return sectionBox(sectionParse(b), chId);
    if (b.type === 'form') return formBox(b);
    if (b.type === 'notification') return noteBox(b);
    if (b.type === 'table') return refTable(b);
    if (b.type === 'pyq') return pyqBox(b);
    if (b.type === 'tip') return `<div class="bx tip"><span class="bx-l">${esc(b.label || 'Open-book tip')}</span>${paras(b.text)}</div>`;
    if (BOX[b.type]) {
      const full = b.ref && casesOf(chId)[b.ref] ? `<button class="link full" data-go="learn" data-arg="cases:${chId}:${b.ref}">Read the full ${b.type === 'caselaw' ? 'case law' : 'case study'} →</button>` : '';
      return `<div class="bx ${b.type}"><span class="bx-l">${BOX[b.type]}</span>${paras(b.text)}${full}</div>`;
    }
    return `<p>${esc(b.text || '')}</p>`;
  }
  /* Section box. Fields: act, sec ('46', '2(36)', 'Art. 13(3)(a)', 'Reg. 33'), name (the marginal heading), text.
     Older blocks carry all of it in text as "Act, Year — s.46: …"; that form is parsed. */
  const SEC_KIND = { 's': 'Section', 'ss': 'Sections', 'art': 'Article', 'arts': 'Articles', 'reg': 'Regulation', 'regs': 'Regulations', 'r': 'Rule', 'rule': 'Rule', 'rules': 'Rules', 'para': 'Paragraph', 'o': 'Order' };
  /* Section blocks written as plain text ("Section 134(5), Companies Act, 2013: …", "Regulation 9, SEBI (LODR) Regulations, 2015: …",
     "Rule 28(1), … Rules, 2014: …", "SEBI circular … dated …: …", "Para 4.1, CSAS-3: …") get a proper heading; regulations and circulars get their own boxes. */
  const KIND = /^(Explanation to |Proviso to |First proviso to |Second proviso to )?(Sections?|Regulations?|Rules?|Clause|Para(?:graph)?|Articles?|Schedule)\s+([^,:]+?)(?:,\s*([^:]+?))?:\s+([\s\S]+)$/;
  function sectionParse(b) {
    if (b.sec || b.name) return b;
    const text = b.text || '', m = text.match(KIND);
    if (m) {
      const kind = m[2][0].toUpperCase() + m[2].slice(1);
      return { type: /^Regulation/.test(kind) ? 'regulation' : 'section', act: m[4] || (/^Regulation/.test(kind) ? 'Regulation' : 'Section'), sec: (m[1] ? m[1].trim() + ' ' : '') + kind + ' ' + m[3].trim(), text: m[5] };
    }
    const g = text.match(/^([^:]{4,150}?):\s+([\s\S]+)$/);
    if (g && !/[.!?]$/.test(g[1]) && !/^[“"]/.test(text) && !/—\s*(ss?|Arts?|Regs?|Rules?|r|Para|O)\.?\s*\d/i.test(g[1])) {
      if (/circular|notification|order no|press note/i.test(g[1])) return { type: 'notification', by: /^RBI/.test(g[1]) ? 'Reserve Bank of India' : /^SEBI/.test(g[1]) ? 'Securities and Exchange Board of India' : 'Government order / notification', title: g[1], text: g[2] };
      return { type: 'section', name: g[1], text: g[2], act: b.act };
    }
    return b;
  }
  function sectionBox(b, chId) {
    if (b.type === 'notification') return noteBox(b);
    let act = b.act, sec = b.sec, text = b.text || '';
    if (!sec) {
      const m = text.match(/^(.+?)\s+[—–-]\s+(ss?|Arts?|Regs?|Rules?|r|Para|O)\.?\s*([^:]+?):\s*([\s\S]*)$/i);
      if (m) { act = act || m[1].trim(); sec = (SEC_KIND[m[2].toLowerCase()] || m[2]) + ' ' + m[3].trim(); text = m[4]; }
    }
    // the exact text of the section from the Act, where the Act is in content/acts (Section List, 19 Dec 2026)
    const exact = b.type === 'section' && chId && window.Sections && Sections.box(act, sec, chId);
    if (exact) return exact; else if (/^[\dA-Z]/.test(sec) && !/^(Section|Article|Regulation|Rule|Order|Para|Explanation|Proviso|First|Second|Clause|Schedule)/i.test(sec)) sec = (b.type === 'regulation' ? 'Regulation ' : 'Section ') + sec;
    const head = sec ? `<h5>${esc(sec)}${b.name ? ` <span class="sec-dash">—</span> ${esc(b.name)}` : ''}</h5>` : (b.name ? `<h5>${esc(b.name)}</h5>` : '');
    return `<div class="bx ${b.type === 'regulation' ? 'regulation' : 'section'}"><div class="sec-h"><span class="bx-l">${esc(act || BOX[b.type])}</span>${head}</div>${paras(text)}</div>`;
  }
  /* Form box: { type:'form', form:'DIR-8', name:'Intimation by director', under:'Companies (Appointment …) Rules, 2014', due, text } */
  const formBox = b => `<div class="bx form"><div class="sec-h"><span class="bx-l">${esc(b.under || 'Form')}</span><h5>Form ${esc(b.form || '')}${b.name ? ` <span class="sec-dash">—</span> ${esc(b.name)}` : ''}</h5></div>
    ${b.due ? `<p class="bx-meta">Due: ${escR(b.due)}</p>` : ''}${paras(b.text || '')}</div>`;
  /* Government order / notification box (orange): { type:'notification', by:'Ministry of Corporate Affairs', no:'G.S.R. 123(E)', date:'1 April 2024', title, text } */
  const noteBox = b => `<div class="bx notification"><div class="sec-h"><span class="bx-l">${esc(b.by || 'Government order / notification')}</span><h5>${esc(b.title || 'Notification')}</h5>
    ${b.no || b.date ? `<p class="bx-meta">${esc([b.no, b.date].filter(Boolean).join(' · '))}</p>` : ''}</div>${paras(b.text || '')}</div>`;
  /* Quick-reference table: { type:'table', label?, title?, rows:[[header…],[cell…]…] } — the first row is the header */
  const refTable = b => `<div class="bx otable">${b.label !== '' ? `<span class="bx-l">${esc(b.label || 'Quick reference')}</span>` : ''}${b.title ? `<h5 class="ot-h">${esc(b.title)}</h5>` : ''}
    <div class="rtable"><table>${b.rows.map((r, ri) => `<tr>${r.map(c => ri ? `<td>${escR(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div></div>`;
  /* Past exam question: { type:'pyq', session:'June 2025', marks:5, q:'question', a:['answer point', …] } */
  const pyqBox = b => `<div class="bx pyq"><span class="bx-l">Asked in the exam${b.session ? ' · ' + esc(b.session) : ''}${b.marks ? ' · ' + esc(String(b.marks)) + ' marks' : ''}</span>
    <p class="pyq-q">${escR(b.q)}</p>${b.a && b.a.length ? `<p class="pyq-h">How to answer</p><ol>${b.a.map(x => `<li>${escR(x)}</li>`).join('')}</ol>` : ''}</div>`;
  const refBlocks = chId => topicsOf(chId).flatMap((t, ti) => t.body.map((b, bi) => ({ b, t, ti, bi })).filter(x => REF_TYPES.includes(x.b.type)));

  const wordsIn = t => [t.key, ...t.body.map(b => b.text || (b.items || []).join(' ') || (b.lines || []).join(' ') || (b.rows || []).flat().join(' ') || [b.q, ...(b.a || [])].join(' '))].join(' ').split(/\s+/).length;

  /* ---------- Topic of the day ---------- */
  const prefs = () => S.settings.learn || (S.settings.learn = { tod: 'random', todCourse: 'compliance' });
  function hash(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
  function topicOfDay() {
    const p = prefs();
    const pool = allTopics(p.tod === 'subject' ? { course: p.todCourse } : p.tod === 'pending' ? { pending: true } : null);
    if (!pool.length) return null;
    return pool[hash(today() + p.tod + (p.tod === 'subject' ? p.todCourse : '')) % pool.length];
  }
  function todInner(full) {
    const t = topicOfDay(), p = prefs();
    const filters = '';   // Random / Subject / Pending chapters live in Settings → Learn and Practice (16 Dec 2026)
    if (!t) return `<span class="qc-label">Topic of the day</span><b>No topics here yet</b><span class="muted">${p.tod === 'subject' ? 'This subject’s topics haven’t been written yet.' : 'Topics arrive as each chapter is written.'}</span>${filters}`;
    const m = chapterMeta(chOfTopic(t.id));
    return `<span class="qc-label">Topic of the day${isRead(t.id) ? ' · read' : ''}</span><b>${escR(t.title)}</b>
      <span class="tod-key">${escR(t.key)}</span><span class="muted small">${esc(m.course.short)} · Ch ${m.ch.n} · ${esc(m.ch.title)}</span>
      ${filters}<button class="btn small" data-act="peek" data-tid="${t.id}">Read the topic ${icon('arrow')}</button>`;
  }
  // Today's card, in the quick-card style
  function todCard() {
    const t = topicOfDay();
    if (!t) return `<div class="qcard card"><span class="qc-ic tod-ic">${icon('bulb')}</span><b>Topic of the day</b><span>Topics arrive as each chapter is written.</span></div>`;
    const m = chapterMeta(chOfTopic(t.id));
    return `<button class="qcard card tod-q" data-act="peek" data-tid="${t.id}"><span class="qc-ic tod-ic">${icon('bulb')}</span><b>Topic of the day</b>
      <span class="tod-key">${esc(m.course.short)} Ch ${m.ch.n}${isRead(t.id) ? ' (read)' : ''} · ${esc(t.title)}</span><span class="qc-go">Read the topic ${icon('arrow')}</span></button>`;
  }

  /* ================= VIEWS ================= */
  App.VIEWS.learn = function (a) {
    a = a || '';
    if (a.startsWith('t:')) return topicView(a.slice(2));
    if (a.startsWith('ch:')) return chapterView(a.slice(3));
    if (a.startsWith('cases:')) return casesView(a.slice(6).split(':')[0]);
    if (a.startsWith('refs:')) return refsView(a.slice(5));
    if (a.startsWith('secs:')) return Sections.view(a.slice(5));
    if (a) return courseView(a);
    return homeView();
  };

  function homeView() {
    const total = allTopics().length, read = allTopics().filter(t => isRead(t.id)).length;
    return `<header class="page-head"><h1>Learn</h1>${total ? `<p class="sub">${read} of ${total} topics read.</p>` : ''}</header>
      <section class="card tod">${todInner(true)}</section>
      <section class="st-classes learn-classes">${SYLLABUS.courses.map(c => {
        const ts = c.chapters.reduce((a, ch) => a + topicsOf(ch.id).length, 0), rd = c.chapters.reduce((a, ch) => a + readIn(ch.id), 0);
        return Study.card(c, { go: 'learn', arg: c.id, stats: ts ? `<span><em>${rd}</em> of ${ts} topics read</span>` : '<span>Chapters not written yet</span>' });
      }).join('')}</section>`;
  }

  function courseView(id) {
    const c = course(id);
    if (!c) return homeView();
    const nSecs = window.Sections ? Sections.countCourse(id) : 0;
    return `<header class="page-head"><button class="link back" data-go="learn">${icon('back')}Learn</button><h1>${esc(c.name)}</h1>
      ${nSecs ? `<button class="btn small ghost secs-all" data-go="learn" data-arg="secs:${id}">${icon('statute')}Section List · ${nSecs} Sections</button>` : ''}</header>
      <section class="card"><ul class="chapters">${c.chapters.map(ch => {
        const n = topicsOf(ch.id).length, r = readIn(ch.id);
        return `<li class="${n && r === n ? 'done' : ''}"><span class="ch-n">${ch.n}</span><div class="ch-t"><b>${esc(ch.title)}</b>
          <span class="muted">${n ? `${r} of ${n} topics read` : 'Not written yet'}</span>${n ? `<span class="bar"><i style="width:${r / n * 100}%"></i></span>` : ''}</div>
          ${n ? `<button class="btn small ${r === n ? 'ghost' : ''}" data-go="learn" data-arg="ch:${ch.id}">${r ? (r === n ? 'Revisit' : 'Continue') : 'Open'}</button>` : ''}</li>`;
      }).join('')}</ul></section>`;
  }

  const caseCount = cs => {
    const ids = Object.keys(cs), st = ids.filter(k => /^cs/.test(k)).length, cl = ids.length - st;
    const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
    return [st && n(st, 'Case Study', 'Case Studies'), cl && n(cl, 'Case Law', 'Case Laws')].filter(Boolean).join(' and ');
  };
  function chapterView(chId) {
    const m = chapterMeta(chId), ts = topicsOf(chId), cs = casesOf(chId), r = readIn(chId);
    if (!ts.length) return `<header class="page-head"><button class="link back" data-go="learn" data-arg="${m.course.id}">${icon('back')}${esc(m.course.short)}</button><h1>Ch ${m.ch.n} · ${esc(m.ch.title)}</h1></header>
      <section class="card empty"><b>Not written yet</b><p class="muted">This chapter fills in when its module is processed.</p></section>`;
    const nCases = Object.keys(cs).length, nRefs = refBlocks(chId).length, nSecs = window.Sections ? Sections.count(chId) : 0;
    return `<header class="page-head learn-head"><div><button class="link back" data-go="learn" data-arg="${m.course.id}">${icon('back')}${esc(m.course.short)}</button>
        <h1>Ch ${m.ch.n} · ${esc(m.ch.title)}</h1><p class="sub">${r} of ${ts.length} topics read${nCases ? ` · ${nCases} cases` : ''}</p>
        <span class="bar ch-bar"><i style="width:${r / ts.length * 100}%"></i></span></div>${timePill()}</header>
      <ul class="topics">${ts.map((t, i) => `<li class="t-li"><button class="trow ${isRead(t.id) ? 'read' : ''}" data-act="peek" data-tid="${t.id}">
          <span class="t-n">${i + 1}</span><span class="t-body"><b>${escR(t.title)}</b><span class="t-kw"><span class="t-key">${escR(t.key)}</span></span></span>
          <span class="t-check">${isRead(t.id) ? icon('check') : ''}</span></button>
          <button class="t-tog" data-act="t-key" aria-expanded="false" aria-label="Show the key point of ${esc(t.title)}" title="Key point">${icon('next')}</button></li>`).join('')}
        ${nCases ? `<li><button class="trow cases-row" data-go="learn" data-arg="cases:${chId}"><span class="t-n">${icon('scales')}</span><span class="t-body"><b>Case Study</b>
          <span class="t-key">${caseCount(cs)} in this chapter</span></span><span></span></button></li>` : ''}
        ${nRefs ? `<li><button class="trow refs-row" data-go="learn" data-arg="refs:${chId}"><span class="t-n">${icon('doc')}</span><span class="t-body"><b>Regulations, forms and notifications</b>
          <span class="t-key">${nRefs} from this chapter, gathered from its topics.</span></span><span></span></button></li>` : ''}
        ${nSecs ? `<li><button class="trow secs-row" data-go="learn" data-arg="secs:${chId}"><span class="t-n">${icon('statute')}</span><span class="t-body"><b>Section List</b>
          <span class="t-key">${nSecs} Section${nSecs === 1 ? '' : 's'} in this chapter</span></span><span></span></button></li>` : ''}</ul>`;
  }

  // the topic itself: the reading panel
  function article(tid, inPeek) {
    const t = topic(tid), chId = chOfTopic(tid), m = chapterMeta(chId), ts = topicsOf(chId), i = ts.indexOf(t);
    const prev = ts[i - 1], next = ts[i + 1], read = isRead(tid);
    const ctx = { tid, on: hlOn(), chosen: chooseSentences(t), gone: [] };
    const nav = (x, dir) => inPeek ? `data-act="peek" data-tid="${x.id}"` : `data-go="learn" data-arg="t:${x.id}"`;
    const mins = Math.max(1, Math.round(wordsIn(t) / 200));
    return `<article class="topic panel">
      <div class="topic-meta">${backTo ? `<button class="link" data-go="${backTo.view}" data-arg="${esc(backTo.arg)}">${icon('back')}${/^(practice|review)$/.test(backTo.view) ? 'Back to the question' : 'Back'}</button>` : `<button class="link" data-go="learn" data-arg="ch:${chId}">${icon('back')}Ch ${m.ch.n} · ${esc(m.ch.title)}</button>`}
        <span>Topic ${i + 1} of ${ts.length} · ${mins} min read</span>
        <span class="tm-right"><button class="chip ${ctx.on ? 'on' : ''}" data-act="hl-toggle" title="Show or hide highlights">${icon('marker')}Highlights ${ctx.on ? 'on' : 'off'}</button>
        ${inPeek ? '' : timePill()}</span></div>
      <h1>${escR(t.title)}</h1>
      <div class="keypoint kp"><button class="kp-head" data-act="kp-tog" aria-expanded="false"><span class="qc-label">Key point</span><span class="kp-chev">${icon('next')}</span></button>
        <div class="kp-body"><div class="kp-in">${escR(t.key)}</div></div></div>
      <div class="prose" data-tid="${tid}">${t.body.map((b, bi) => block(b, chId, `${i}.${bi}`, ctx)).join('')}</div>
      ${finishCard(tid, read)}
      <nav class="topic-nav">${prev ? `<button class="btn ghost" ${nav(prev)}>${icon('back')}<span>${escR(prev.title)}</span></button>` : '<span></span>'}
        ${next ? `<button class="btn ghost" ${nav(next)}><span>${escR(next.title)}</span>${icon('next')}</button>` : (inPeek ? '<span></span>' : `<button class="btn ghost" data-go="learn" data-arg="ch:${chId}"><span>Back to the chapter</span></button>`)}</nav>
    </article>`;
  }
  function topicView(tid) { return topic(tid) ? article(tid, false) : homeView(); }
  /* the finish line at the end of a topic: a ring fills while the end is on screen (after a fair share of the reading time),
     or a tap completes it at once; done, it turns into "Completed" with Undo */
  const RC = 2 * Math.PI * 19;
  const finishCard = (tid, read) => `<div class="finish ${read ? 'done' : ''}" data-tid="${tid}" style="--p:${read ? 1 : 0}">
      <button class="fin-main" ${read ? 'disabled' : `data-act="finish" data-tid="${tid}"`} aria-label="${read ? 'Completed' : 'Mark as read'}">
        <span class="fin-ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="fr-bg" cx="22" cy="22" r="19"/><circle class="fr-fg" cx="22" cy="22" r="19" style="stroke-dasharray:${RC.toFixed(2)}"/></svg>
          <svg class="fr-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12.5l3.6 3.6 7.4-8.2"/></svg></span>
        <span class="fin-t" aria-live="polite">${read ? 'Completed' : 'Mark as read'}</span></button>
      ${read ? `<button class="fin-undo" data-act="unread" data-tid="${tid}">Undo</button>` : ''}</div>`;

  function casesView(chId) {
    const m = chapterMeta(chId), cs = casesOf(chId);
    const list = (prefix, label) => {
      const items = Object.entries(cs).filter(([k]) => k.startsWith(prefix));
      return items.length ? `<h2>${label}</h2>${items.map(([k, c]) => `<section class="card case bx ${prefix === 'cl' ? 'caselaw' : 'casestudy'}" id="case-${k}">
        <span class="bx-l">${prefix === 'cl' ? 'Case law' : 'Case study'}</span><h4>${esc(c.title)}</h4>${c.citation ? `<p class="cite">${esc(c.citation)}</p>` : ''}${paras(c.text)}</section>`).join('')}` : '';
    };
    return `<header class="page-head learn-head"><div><button class="link back" data-go="learn" data-arg="ch:${chId}">${icon('back')}Ch ${m.ch.n} · ${esc(m.ch.title)}</button><h1>Case Study</h1>
      <p class="sub">Every case study and case law of this chapter, in full.</p></div>${timePill()}</header>
      <div class="topic">${list('cs', 'Case studies')}${list('cl', 'Case laws')}</div>`;
  }

  function refsView(chId) {
    const m = chapterMeta(chId), all = refBlocks(chId);
    const group = (type, label) => { const xs = all.filter(x => x.b.type === type); return xs.length ? `<h2>${label}</h2>${xs.map(x => block(x.b, chId, x.ti + '.' + x.bi) + `<button class="link small ref-src" data-act="peek" data-tid="${x.t.id}">From: ${esc(x.t.title)} →</button>`).join('')}` : ''; };
    return `<header class="page-head learn-head"><div><button class="link back" data-go="learn" data-arg="ch:${chId}">${icon('back')}Ch ${m.ch.n} · ${esc(m.ch.title)}</button><h1>Regulations, forms and notifications</h1>
      <p class="sub">Every regulation, form and government order or notification in this chapter.</p></div>${timePill()}</header>
      <div class="topic refs">${group('regulation', 'Regulations')}${group('form', 'Forms')}${group('notification', 'Government orders and notifications')}</div>`;
  }

  /* ---------- opening a topic: the tapped row grows into the reading panel (full page), no overlay ----------
     Opened from Practice or Today, the panel's back link returns there; from Learn it returns to the chapter. */
  let backTo = null;
  const calm = () => document.documentElement.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  function openTopic(tid, el) {
    if (!topic(tid)) return;
    const w = App.where();
    if (w.view !== 'learn') backTo = { view: w.view, arg: w.arg || '' };
    else if (!/^t:/.test(w.arg || '')) backTo = null;
    App.go('learn', 't:' + tid); window.scrollTo(0, 0);
    const a = $('#main .topic'); if (a && !calm()) a.classList.add('opening');
  }
  const closePeek = () => {};      // kept for callers from the old centre peek
  const redraw = () => { const y = scrollY; App.render(); scrollTo(0, y); };

  /* ---------- the finish line ----------
     Reaching the end fills the ring while the card is fully on screen: in 1.1 s, or more slowly so it finishes only once the
     topic has been open for 30% of its reading time (8–40 s), so a quick flick to the bottom never counts.
     Scrolling away drains it; a tap completes at once. */
  let fin = null;                                      // { tid, el, t0, need, p, seen, armed, raf, last }
  function finLoop(now) {
    if (!fin || !fin.el.isConnected) { fin = null; return; }
    const dt = Math.min(64, now - fin.last); fin.last = now;
    const r = fin.el.getBoundingClientRect(), vis = r.top >= 0 && r.bottom <= innerHeight - (innerWidth <= 760 ? 84 : 0);
    if (!vis) fin.armed = true;
    // on screen: fill over 1.1 s, or slower so it lands when the reading-time floor is met; off screen: drain
    const T = Math.max(1100 * (1 - fin.p), fin.t0 + fin.need - now);
    const go = vis && fin.armed;
    fin.p = Math.max(0, Math.min(1, go ? fin.p + dt * (1 - fin.p) / Math.max(T, 1) + (T <= dt ? 1 : 0) : fin.p - dt / 500));
    fin.el.style.setProperty('--p', fin.p.toFixed(3));
    fin.el.classList.toggle('filling', fin.p > 0);
    if (fin.p >= 1) { const tid = fin.tid; fin = null; complete(tid); return; }
    fin.raf = requestAnimationFrame(finLoop);
  }
  function armFinish(fresh) {
    if (fin && fin.raf) cancelAnimationFrame(fin.raf);
    fin = null;
    const el = $('#main .finish:not(.done)'); if (!el || App.where().view !== 'learn') return;
    const t = topic(el.dataset.tid); if (!t) return;
    const need = Math.max(8, Math.min(40, wordsIn(t) / 200 * 60 * .3)) * 1000;
    const keep = fresh && fresh.tid === el.dataset.tid ? fresh : null;
    fin = { tid: el.dataset.tid, el, t0: keep ? keep.t0 : performance.now(), need, p: keep && keep.p || 0, armed: keep ? keep.armed : true, last: performance.now() };
    fin.raf = requestAnimationFrame(finLoop);
  }
  let finMemo = null;                                  // survives a redraw of the same topic (opened-at time, Undo disarm)
  function complete(tid) {
    if (isRead(tid)) return;
    S.topics[tid] = { readAt: Date.now() }; Store.save();
    navigator.vibrate && navigator.vibrate(12);
    const el = $(`#main .finish[data-tid="${tid}"]`);
    if (el) {
      el.classList.remove('filling'); el.classList.add('done', 'just'); el.style.setProperty('--p', 1);
      const b = el.querySelector('.fin-main'); b.disabled = true; b.removeAttribute('data-act'); b.setAttribute('aria-label', 'Completed');
      el.querySelector('.fin-t').textContent = 'Completed';
      el.insertAdjacentHTML('beforeend', `<button class="fin-undo" data-act="unread" data-tid="${tid}">Undo</button>`);
    }
  }

  /* called after every render */
  App.afterRender = function () {
    const prevFin = fin ? { tid: fin.tid, t0: fin.t0, armed: fin.armed, p: fin.p } : finMemo; finMemo = null;
    armFinish(prevFin);
    const w = App.where();
    if (!(w.view === 'learn' && /^t:/.test(w.arg || ''))) backTo = null;
    if (w.view === 'learn' && /^cases:[^:]+:/.test(w.arg || '')) {
      const el = document.getElementById('case-' + w.arg.split(':')[2]);
      if (el) { el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); }
    }
  };

  /* ---------- actions ---------- */
  App.ACT.peek = a => openTopic(a.dataset.tid, a.closest('.trow, .tod, .sol, .card') || a);
  App.ACT['hl-toggle'] = () => { prefs().hl = !hlOn(); Store.save(); redraw(); };
  App.ACT['hl-restore'] = a => { if (S.hl) delete S.hl[a.dataset.tid]; Store.save(); redraw(); };

  /* ---------- draft practice: unmask, click a grey part and write in place, compare with the model ---------- */
  const draftEl = a => a.closest('.draft');
  App.ACT['d-unmask'] = a => { const d = draftEl(a); d.classList.toggle('unmasked'); a.textContent = d.classList.contains('unmasked') ? 'Grey out' : 'Unmask'; };
  function startWriting(d, at) {
    if (d.classList.contains('writing')) return;
    d.classList.add('writing', 'unmasked'); d.querySelectorAll('.dcmp').forEach(x => x.remove());
    d.querySelectorAll('.dfocus').forEach(f => { f.innerHTML = ''; f.contentEditable = 'plaintext-only'; f.spellcheck = false; f.setAttribute('role', 'textbox'); f.setAttribute('aria-label', 'Write this part'); });
    // names, dates, places: written too (Akash, 18 Dec 2026), checked only for being filled in
    d.querySelectorAll('.draft-doc .dfield').forEach(f => { f.className = 'dfill'; f.textContent = ''; f.contentEditable = 'plaintext-only'; f.spellcheck = false; f.setAttribute('role', 'textbox'); f.setAttribute('aria-label', 'Write the particulars'); });
    d.querySelector('.draft-ctl').innerHTML = `<button class="btn small" data-act="d-compare">Compare with the model</button><button class="btn ghost small" data-act="d-reset">Show the model</button><span class="draft-score muted small">Write names, dates and places too: they are checked for being filled in, not word by word.</span>`;
    const f = d.querySelector(`.dfocus[data-n="${at || 0}"]`); f && f.focus();
  }
  App.ACT['d-write'] = a => startWriting(draftEl(a), 0);
  document.addEventListener('click', e => {
    const f = e.target.closest('.draft:not(.writing) .dfocus'); if (!f) return;
    startWriting(f.closest('.draft'), f.dataset.n);
  });
  App.ACT['d-compare'] = a => {
    const d = draftEl(a), model = draftModel(d.dataset.ch, d.dataset.draft);
    let got = 0, total = 0; const parts = [];
    d.querySelectorAll('.dcmp').forEach(x => x.remove());
    d.querySelectorAll('.dfocus').forEach(f => {
      const m = plain(model[+f.dataset.n]), typed = f.textContent;
      const mw = Grade.words(m).filter(w => !IGNORE.has(w)), tw = Grade.words(typed);
      const hit = mw.filter(w => tw.some(t => Grade.sim(w, t) >= .8));
      got += hit.length; total += mw.length; parts.push({ n: mw.length, hit: hit.length, cov: mw.length ? hit.length / mw.length : 1 });
      const pc = mw.length ? Math.round(hit.length / mw.length * 100) : 100;
      const shown = esc(m).replace(/[A-Za-z0-9₹%]+/g, w => { const g = Grade.words(w)[0]; return g && !IGNORE.has(g) && !tw.some(t => Grade.sim(g, t) >= .8) ? `<mark>${w}</mark>` : w; });
      f.insertAdjacentHTML('afterend', `<span class="dcmp"><b>${pc}% match.</b> Model: ${shown}</span>`);
    });
    const fills = [...d.querySelectorAll('.dfill')], filled = fills.filter(f => f.textContent.trim()).length;
    if (fills.length) { got += filled; total += fills.length; parts.push({ n: fills.length, hit: filled, cov: filled / fills.length }); }
    const pc = total ? Math.round(got / total * 100) : 0, sc = d.querySelector('.draft-score');
    sc.className = `draft-score ${pc >= 80 ? 'good' : pc >= 50 ? 'mid' : 'low'}`;
    sc.textContent = `${pc}% of the model’s key words${fills.length ? `, ${filled} of ${fills.length} particulars filled` : ''} · missed words highlighted`;
    // saved as a level-1 attempt in Practice → Drafts (js/drafts.js); a second Compare updates the same attempt
    if (window.Drafts) { const [ti, bi] = d.dataset.draft.split('.').map(Number), t = topicsOf(d.dataset.ch)[ti]; if (t) d.dataset.at = Drafts.fromLearn(t.id, bi, parts, +d.dataset.at || 0); }
  };
  App.ACT['d-reset'] = () => redraw();

  App.ACT.unread = a => { const tid = a.dataset.tid; delete S.topics[tid]; Store.save(); finMemo = { tid, t0: -1e9, armed: false }; redraw(); };
  App.ACT.finish = a => { if (fin && fin.raf) cancelAnimationFrame(fin.raf); fin = null; complete(a.dataset.tid); };
  App.ACT.tod = a => { prefs().tod = a.dataset.k; Store.save(); App.render(); };
  App.ACT['kp-tog'] = a => { const k = a.closest('.kp'), open = !k.classList.contains('open'); k.classList.toggle('open', open); a.setAttribute('aria-expanded', open); };
  App.ACT['t-key'] = a => { const li = a.closest('li'), open = !li.classList.contains('open'); li.classList.toggle('open', open); a.setAttribute('aria-expanded', open); };
  document.addEventListener('change', e => {
    if (e.target.dataset.actChange === 'todCourse') { prefs().todCourse = e.target.value; Store.save(); App.render(); }
  });

  /* ---------- Ctrl K: actions, pages, subjects, chapters and topics ---------- */
  const PAGES = [['today', 'Today'], ['study', 'Study'], ['learn', 'Learn'], ['practice', 'Practice'], ['review', 'Review'], ['dashboard', 'Dashboard'], ['achievements', 'Achievements'], ['settings', 'Settings']];
  function actions() {
    const tod = topicOfDay(), rv = Object.keys(S.review).length, out = [];
    if (S.running) out.push({ l: 'Stop the running session', g: 'Timer', ic: 'stop', run: () => App.go('today') });
    else out.push({ l: 'Start a study session', g: 'Timer', ic: 'play', run: () => window.Timer && Timer.start(null) });
    if (tod) out.push({ l: 'Read the topic of the day', g: 'Learn', ic: 'bulb', v: 'learn', a: 't:' + tod.id });
    out.push({ l: rv ? `Review every mistake (${rv})` : 'Review every mistake', g: 'Review', ic: 'review', v: 'review' });
    out.push({ l: 'Plan a chapter on the schedule', g: 'Study', ic: 'today', v: 'study' });
    out.push({ l: 'Change the theme', g: 'Theme', ic: 'sun', run: () => document.querySelector('[data-act="theme"]')?.click() });
    return out.map(x => Object.assign(x, { s: x.l, act: 1 }));
  }
  function entries() {
    const out = PAGES.map(([v, l]) => ({ l, g: 'Go to', ic: v, v, s: l }));
    SYLLABUS.courses.forEach(c => {
      out.push({ l: c.name, g: 'Subject', ic: 'study', v: 'study', a: c.id, s: c.name + ' ' + c.short });
      c.chapters.forEach(ch => {
        const has = topicsOf(ch.id).length;
        out.push({ l: `${c.short} · Ch ${ch.n} · ${ch.title}`, g: 'Chapter', ic: has ? 'learn' : 'study', v: has ? 'learn' : 'study', a: has ? 'ch:' + ch.id : c.id, s: ch.title + ' ' + c.short });
        topicsOf(ch.id).forEach(t => out.push({ l: refs(t.title), g: `${c.short} Ch ${ch.n}`, ic: 'marker', v: 'learn', a: 't:' + t.id, s: t.title, k: t.key }));
      });
    });
    return out;
  }
  let list = [], sel = 0;
  function jump() {
    modal(`<div class="jump-in">${icon('search')}<input id="jq" placeholder="Jump to a page, start a session, change the theme" autocomplete="off" spellcheck="false"></div>
      <ul class="jump-list" id="jl" role="listbox" aria-label="Results"></ul>
      <div class="jump-foot"><span><kbd>↑</kbd><kbd>↓</kbd>move</span><span><kbd>Enter</kbd>open</span><span><kbd>Esc</kbd>close</span></div>`, 'jump-m');
    const q = $('#jq'); q.focus(); filter('');
    q.oninput = () => filter(q.value);
    q.onkeydown = e => {
      if (e.key === 'ArrowDown') { sel = Math.min(list.length - 1, sel + 1); mark(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); mark(); e.preventDefault(); }
      else if (e.key === 'Enter' && list[sel]) open(list[sel]);
    };
    const jl = $('#jl');
    jl.onclick = e => { const li = e.target.closest('li[data-i]'); if (li) open(list[+li.dataset.i]); };
    jl.onmousemove = e => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; mark(true); } };
  }
  function filter(q) {
    q = q.trim().toLowerCase(); const words = q.split(/\s+/).filter(Boolean);
    const all = actions().concat(entries());
    list = !words.length ? all.filter(x => x.act || x.g === 'Go to') : all.map(x => {
      const hay = (x.s + ' ' + (x.k || '') + ' ' + x.g).toLowerCase(), title = x.s.toLowerCase();
      if (!words.every(w => hay.includes(w))) return null;
      return { x, score: (title.startsWith(q) ? 3 : 0) + (words.every(w => title.includes(w)) ? 2 : 0) + (x.g === 'Go to' || x.act ? 1.5 : 0) };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 40).map(r => r.x);
    sel = 0; draw();
  }
  function draw() {
    $('#jl').innerHTML = list.length ? list.map((x, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel}">${icon(x.ic || 'next')}<span>${esc(x.l)}</span><em>${esc(x.act ? x.g : x.g === 'Go to' ? 'Go to' : x.g)}</em></li>`).join('')
      : '<li class="jump-none">Nothing matches.</li>';
    mark();
  }
  function mark(noScroll) {
    [...$('#jl').children].forEach((li, i) => li.setAttribute('aria-selected', i === sel));
    const s = $('#jl').children[sel]; !noScroll && s && s.scrollIntoView({ block: 'nearest' });
  }
  function open(x) { App.closeModal(); closePeek(true); if (x.run) x.run(); else App.go(x.v, x.a); }

  window.Learn = { todCard, topicOfDay, jump, isRead, topicsOf, topic, peek: openTopic, open: openTopic, closePeek, splitSent };
})();
