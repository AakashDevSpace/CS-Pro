/* tools/acts/build.js — builds content/acts/ from the parsed Acts (Study Material/_acts/json/*.json) and the Learn content.

   node tools/acts/build.js            → writes content/acts/index.js (which sections each chapter cites) and content/acts/<id>.js (their text)
   node tools/acts/build.js --report   → also prints mentions that could not be placed

   Each mention of a section in a chapter ("s.7", "ss.30–32", "section 230 of the Companies Act", a Section box) is given an Act:
   1. an Act named right after it ("s.230 of the Companies Act", "s.7 IBC");
   2. else the only Act named in the same paragraph;
   3. else the chapter's own Act (DEFAULT below, or the Act its text names most often).
   Only sections found in a parsed Act are kept. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(ROOT, 'Study Material', '_acts', 'json');
const OUT = path.join(ROOT, 'content', 'acts');

// every Act the content cites; `re` matches its name in the text. Only those with a parsed json are used.
const ACTS = require('./acts.json');

global.window = global;
eval(fs.readFileSync(path.join(ROOT, 'content/learn/index.js'), 'utf8'));
for (const f of fs.readdirSync(path.join(ROOT, 'content/learn'))) if (f !== 'index.js') eval(fs.readFileSync(path.join(ROOT, 'content/learn', f), 'utf8'));
eval(fs.readFileSync(path.join(ROOT, 'js/syllabus.js'), 'utf8'));

const have = {};
for (const a of ACTS) {
  const f = path.join(SRC, a.id + '.json');
  if (fs.existsSync(f)) { const secs = JSON.parse(fs.readFileSync(f, 'utf8'));
    if (a.omitted) {                               // sections taken out whole (a chapter omitted): listed as omitted, in their place
      const i = secs.findIndex(s => s.n === a.omitted.after) + 1;
      secs.splice(i, 0, ...a.omitted.secs.map(([n, t]) => ({ n, t, ch: a.omitted.ch, p: [[0, '', a.omitted.note]] })));
    } have[a.id] = { a, secs, by: Object.fromEntries(secs.map(s => [s.n, s])) }; }
}
const actRes = ACTS.map(a => ({ id: a.id, re: new RegExp(a.re, a.flags || '') }));
const DEFAULT = require('./defaults.json');    // chapterId → act id, where the text alone would guess wrong

function strings(x, out = []) {
  if (typeof x === 'string') out.push(x);
  else if (Array.isArray(x)) x.forEach(y => strings(y, out));
  else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) if (k !== 'type' && k !== 'ref' && k !== 'id') strings(v, out);
  return out;
}
const actAt = (s, own) => {
  if (/^(?:said\s+)?Code\b(?! of| on)/.test(s)) return ['ibc', 'cpc', 'bnss', 'it1961'].includes(own) ? own : 'ibc';   // "s.7 of the Code"
  if (/^(?:said\s+)?Act\b/.test(s)) return own;                                                                      // "s.230 of the Act"
  for (const a of actRes) { const m = s.match(a.re); if (m && m.index === 0) return a.id; }
  return null;
};
const actsIn = s => [...new Set(actRes.filter(a => new RegExp(a.re.source, a.re.flags.replace('y', '') + 'g').test(s)).map(a => a.id))];

// "s.7", "s.7(1)(a)", "ss.30–32", "ss.7, 9 and 10", "section 230", "sections 230 to 232", "Sec 76(2)"
const MENTION = /\b(ss?\.|[Ss]ections?|[Ss]ecs?\.?)\s?(\d+[A-Z]{0,3}(?:\([0-9A-Za-z]+\))*(?:\s*(?:[–-]|to|,|and|&|or)\s*\d+[A-Z]{0,3}(?:\([0-9A-Za-z]+\))*)*)/g;
function numbersOf(list) {
  const out = [];
  const parts = list.split(/\s*(?:,|and|&|or)\s*/);
  for (const p of parts) {
    const r = p.match(/^(\d+)([A-Z]{0,3})(?:\([^)]*\))*\s*(?:[–-]|to)\s*(\d+)([A-Z]{0,3})/);
    if (r && !r[2] && !r[4] && +r[3] > +r[1] && +r[3] - +r[1] <= 12) { for (let n = +r[1]; n <= +r[3]; n++) out.push(String(n)); continue; }
    const m = p.match(/^(\d+[A-Z]{0,3})/); if (m) out.push(m[1]);
  }
  return out;
}
const AFTER = /^\s*(?:\([0-9A-Za-z]+\))*\s*,?\s*(?:of|under|in)?\s*(?:the\s+)?/;

const refs = {}, unplaced = {}, used = {}, ownOf = {};
const audit = [];
const paths = {};                                  // chId -> act|n -> Set of cited paths "(5)", "(5)(e)"
const add = (chId, act, n, tid, ctx, sub, path) => {
  if (ctx) audit.push([chId, act, n, ctx]);
  const A = have[act]; if (!A) { (unplaced[act] = unplaced[act] || new Set()).add(n); return; }
  let key = n;
  if (!A.by[key]) { const base = n.replace(/[A-Z]+$/, ''); if (A.by[base] && false) key = base; else { (unplaced[act + ':missing'] = unplaced[act + ':missing'] || new Set()).add(n); return; } }
  if (sub) {                                       // "s.2(1B)": the section must have that sub-section, else it is another Act's
    const sec = A.by[key], labs = new Set(sec.p.map(p => p[1]));
    if (!labs.has(key + '(' + sub + ')') && !labs.has('(' + sub + ')')) { (unplaced[act + ':nosub'] = unplaced[act + ':nosub'] || new Set()).add(n + '(' + sub + ')'); return; }
  }
  const r = refs[chId] = refs[chId] || {};
  const k = act + '|' + key; (r[k] = r[k] || new Set()).add(tid);
  if (path) { const P = paths[chId] = paths[chId] || {}; (P[k] = P[k] || new Set()).add(path); }
  (used[act] = used[act] || new Set()).add(key);
};

for (const c of SYLLABUS.courses) {
  const L = LEARN[c.id] || {};
  for (const ch of c.chapters) {
    const ts = L[ch.id]; if (!Array.isArray(ts)) continue;
    // the chapter's own Act: set by hand, else the one its text names most
    const count = {};
    for (const t of ts) for (const s of strings(t.body)) for (const id of actsIn(s)) count[id] = (count[id] || 0) + 1;
    const own = DEFAULT[ch.id] || DEFAULT[c.id] || Object.entries(count).sort((a, b) => b[1] - a[1]).map(x => x[0])[0];
    ownOf[ch.id] = own;
    for (const t of ts) {
      let last = null;                                   // the Act named most recently in this topic
      for (const b of t.body || []) {
        if (b.type === 'draft') continue;
        if ((b.type === 'section' || b.type === 'regulation') && b.sec && b.act) {   // structured box: act + sec fields
          const a = actsIn(b.act)[0], n = String(b.sec).match(/(\d+[A-Z]{0,3})((?:\([0-9A-Za-z]+\))*)/);
          if (a && n) add(ch.id, a, n[1], t.id, null, null, n[2] || null);
        }
        for (const s of strings(b)) {
          const names = [];                              // [index, act] of every Act named in this string
          for (const a of actRes) if (a.id !== 'trib') for (const m of s.matchAll(new RegExp(a.re.source, 'g'))) names.push([m.index, a.id]);
          names.sort((x, y) => x[0] - y[0]);
          for (const m of s.matchAll(MENTION)) {
            const after = s.slice(m.index + m[0].length).replace(AFTER, '');
            let act = actAt(after, own);
            if (!act && /^\s*(?:of|under)\s+(?:the\s+)?(?:said\s+)?[A-Z]/.test(s.slice(m.index + m[0].length))) continue;   // another Act we do not know
            if (!act && /^\s*compan(y|ies)\b/i.test(s.slice(m.index + m[0].length)) && m[2] === '8') act = 'ca2013';   // "section 8 company"
            if (!act) { const before = names.filter(x => x[0] < m.index).pop(); act = before ? before[1] : own; }
            if (!act) continue;
            const nums = numbersOf(m[2]), sub = nums.length === 1 && (m[2].match(/^\d+[A-Z]{0,3}\(([0-9A-Za-z]+)\)/) || [])[1];
            const path = nums.length === 1 && (m[2].match(/^\d+[A-Z]{0,3}((?:\([0-9A-Za-z]+\))+)/) || [])[1];
            for (const n of nums) add(ch.id, act, n, t.id, s.slice(Math.max(0, m.index - 70), m.index + m[0].length + 50), sub, path || null);
          }
          // "clause (e) of sub-section (5) of section 134", "sub-section (5) of section 134", "clause (51) of section 2"
          for (const m of s.matchAll(/\b(?:clause\s+\(([0-9A-Za-z]+)\)\s+of\s+)?(?:sub-section\s+\(([0-9A-Za-z]+)\)\s+of\s+)section\s+(\d+[A-Z]{0,3})|\bclause\s+\(([0-9A-Za-z]+)\)\s+of\s+section\s+(\d+[A-Z]{0,3})/g)) {
            const n = m[3] || m[5], path = m[3] ? `(${m[2]})` + (m[1] ? `(${m[1]})` : '') : `(${m[4]})`;
            const after = s.slice(m.index + m[0].length).replace(AFTER, '');
            let act = actAt(after, own);
            if (!act && /^\s*(?:of|under)\s+(?:the\s+)?(?:said\s+)?[A-Z]/.test(s.slice(m.index + m[0].length))) continue;
            if (!act) { const before = names.filter(x => x[0] < m.index).pop(); act = before ? before[1] : own; }
            if (act) add(ch.id, act, n, t.id, null, path.slice(1).split(')')[0], path);
          }
          if (names.length) last = names[names.length - 1][1];
        }
      }
    }
  }
}

/* Clean the official text for reading (Akash, 19 Dec 2026): no "* * *" omission marks or stray stars, the Stamp Act's
   broken quotes (―term‖) as real quotes, no leading "“Term”.—" marginal-note repeats, no lone dash rules, and an em dash
   that follows a full stop or a label without the space before it. Words are never changed. */
function tidy(t) {
  return String(t || '')
    .replace(/―(?=\S)/g, '“').replace(/‖/g, '”').replace(/―/g, '—')
    .replace(/^“[^”]{1,80}”\.?\s*[—–-]\s*(?=“)/, '')                 // "“Banker”. — “banker” includes" → "“banker” includes"
    .replace(/^[*\s]+$/, '').replace(/^[—–\s]+$/, '')                // a paragraph that is only stars or dashes
    .replace(/\s*\*\s*\*\s*\*\s*/g, ' ').replace(/(^|\s)\*+(?=\s|$)/g, '$1').replace(/(\w)\*+(?=[\s.,;:)]|$)/g, '$1').replace(/^\*+(?=\S)/, '')
    .replace(/\s+([.,;:])/g, '$1').replace(/([,;:])\s+—/g, '$1—').replace(/([.)])\s+—\s*/g, '$1—').replace(/\s—(?=[A-Za-z“])/g, '—')
    .replace(/\s{2,}/g, ' ').trim();
}

/* ---------- Regulations and Rules (regs.json; texts in Study Material/_regs/json) ----------
   The same steps with the instruments' own names: "Reg 30 of the LODR Regulations", "regulation 36A of the CIRP
   Regulations", "LODR, reg 30" (named before), else the regulations the chapter names most. `oreg` / `orule` stand for
   instruments we have no text for, so their regulations are not credited to another. */
const REGS = require('./regs.json');
for (const a of REGS) {
  const f = path.join(ROOT, 'Study Material', '_regs', 'json', a.id + '.json');
  if (fs.existsSync(f)) { const secs = JSON.parse(fs.readFileSync(f, 'utf8')); have[a.id] = { a, secs, by: Object.fromEntries(secs.map(x => [x.n, x])) }; }
}
const NUM = String.raw`(\d+[A-Z]{0,3}(?:\([0-9A-Za-z]+\))*(?:\s*(?:[–-]|to|,|and|&|or)\s*\d+[A-Z]{0,3}(?:\([0-9A-Za-z]+\))*)*)`;
const KIND_RE = { reg: new RegExp(String.raw`\b(?:[Rr]eg(?:ulation)?s?\.?)\s?` + NUM, 'g'), rule: new RegExp(String.raw`\b(?:[Rr]ules?)\s?` + NUM, 'g') };
const KIND_SUB = { reg: /\b(?:clause\s+\(([0-9A-Za-z]+)\)\s+of\s+)?sub-regulation\s+\(([0-9A-Za-z]+)\)\s+of\s+regulation\s+(\d+[A-Z]{0,3})/g,
  rule: /\b(?:clause\s+\(([0-9A-Za-z]+)\)\s+of\s+)?sub-rule\s+\(([0-9A-Za-z]+)\)\s+of\s+rule\s+(\d+[A-Z]{0,3})/g };
for (const kind of ['reg', 'rule']) {
  const list = REGS.filter(a => a.kind === kind); if (!list.length) continue;
  const res = list.map(a => ({ id: a.id, re: new RegExp(a.re) }));
  const instAt = after => {                          // the instrument named right after the mention
    for (const r of res) { const m = after.match(r.re); if (m && m.index <= 14 && /^(?:the\s+|said\s+|SEBI\s*|IBBI\s*|Companies\s*|\(|\s)*$/.test(after.slice(0, m.index))) return r.id; }
    return null;
  };
  const namesIn = str => { const out = []; for (const r of res) for (const m of str.matchAll(new RegExp(r.re.source, 'g'))) out.push([m.index, r.id]); return out.sort((x, y) => x[0] - y[0]); };
  for (const c of SYLLABUS.courses) for (const ch of c.chapters) {
    const ts = (LEARN[c.id] || {})[ch.id]; if (!Array.isArray(ts)) continue;
    const count = {};
    for (const t of ts) for (const str of strings(t.body)) for (const [, id] of namesIn(str)) count[id] = (count[id] || 0) + 1;
    const own = Object.entries(count).sort((x, y) => y[1] - x[1]).map(x => x[0])[0];
    for (const t of ts) { let carry = null;             // the last instrument named earlier in the topic (a list under "PIT Regulations:")
    for (const b of t.body || []) {
      if (b.type === 'draft') continue;
      if (kind === 'reg' && b.type === 'regulation' && b.sec && b.act) {
        const id = instAt(b.act) || (namesIn(b.act)[0] || [])[1], n = String(b.sec).match(/(\d+[A-Z]{0,3})((?:\([0-9A-Za-z]+\))*)/);
        if (id && n) add(ch.id, id, n[1], t.id, null, null, n[2] || null);
      }
      for (const str of strings(b)) {
        const names = namesIn(str);
        const credit = (m, end) => {
          const after = str.slice(end).replace(/^\s*(?:\([0-9A-Za-z]+\))*\s*,?\s*(?:of|under|in)?\s*/, '');
          let id = instAt(after);
          if (!id && /^(?:these|this)\s/.test(after)) id = own;
          if (!id) { const before = names.filter(x => x[0] < m).pop(); id = before ? before[1] : carry || own; }
          return id;
        };
        for (const m of str.matchAll(KIND_RE[kind])) {
          const id = credit(m.index, m.index + m[0].length); if (!id) continue;
          const nums = numbersOf(m[1]), path1 = nums.length === 1 && (m[1].match(/^\d+[A-Z]{0,3}((?:\([0-9A-Za-z]+\))+)/) || [])[1];
          for (const n of nums) add(ch.id, id, n, t.id, str.slice(Math.max(0, m.index - 70), m.index + m[0].length + 50), path1 ? path1.slice(1).split(')')[0] : null, path1 || null);
        }
        for (const m of str.matchAll(KIND_SUB[kind])) {
          const id = credit(m.index, m.index + m[0].length); if (!id) continue;
          add(ch.id, id, m[3], t.id, null, m[2], `(${m[2]})` + (m[1] ? `(${m[1]})` : ''));
        }
        if (names.length) carry = names[names.length - 1][1];
      }
    } }
  }
}

// write content/acts
fs.mkdirSync(OUT, { recursive: true });
const meta = Object.values(have).map(({ a }) => ({ id: a.id, name: a.name, short: a.short, src: a.src, re: a.re, kind: a.kind || 'act' }));
const order = (act, n) => { const i = have[act].secs.findIndex(s => s.n === n); return i; };
const isDef = (act, n) => /^(definitions|interpretation)\b/i.test((have[act].by[n] || {}).t || '');
const defs = {}; for (const [id, A] of Object.entries(have)) { const d = A.secs.filter(x => isDef(id, x.n)).map(x => x.n); if (d.length) defs[id] = d; }
const chRefs = {};
for (const [chId, r] of Object.entries(refs)) {
  chRefs[chId] = Object.entries(r).map(([k, tids]) => { const [act, n] = k.split('|'); return [act, n, [...tids]]; })
    .sort((x, y) => meta.findIndex(m => m.id === x[0]) - meta.findIndex(m => m.id === y[0]) || order(x[0], x[1]) - order(y[0], y[1]))
    .map(e => { const P = (paths[chId] || {})[e[0] + '|' + e[1]]; return P ? [...e, [...P]] : e; })
    .filter(e => e[3] || !isDef(e[0], e[1]));          // a definition section is listed only for the clauses cited (Akash, 19 Dec 2026)
}
fs.writeFileSync(path.join(OUT, 'index.js'),
  `/* content/acts/index.js — built by tools/acts/build.js; do not edit by hand.\n   ACTS.list: the Acts whose text is here (official consolidated text, India Code). ACTS.refs[chapterId]: [act, section, [topicIds], [cited paths "(5)", "(5)(e)"]?] in Act order. */\n` +
  `window.ACTS = window.ACTS || {};\nACTS.list = ${JSON.stringify(meta)};\nACTS.text = ACTS.text || {};\nACTS.refs = ${JSON.stringify(chRefs)};\nACTS.own = ${JSON.stringify(ownOf)};\nACTS.defs = ${JSON.stringify(defs)};\n`);
for (const [id, A] of Object.entries(have)) {
  const small = /^(Of|And|The|To|In|For|By|On|Or|Under|With|A|An|At|From|Into|Its|As)$/;
  const chName = c => c.replace(/(— )(.*)$/, (x, d, rest) => d + rest.split(' ').map((w, i) => i && small.test(w) ? w.toLowerCase() : w).join(' '));
  const keep = A.secs.filter(s => used[id] && used[id].has(s.n)).map(s => ({ n: s.n, t: tidy(s.t), ch: chName(s.ch || ''), p: s.p.map(p => [p[0], p[1], tidy(p[2])]).filter(p => p[2] || p[1]) }));
  fs.writeFileSync(path.join(OUT, id + '.js'), `/* content/acts/${id}.js — ${A.a.name}: the sections the chapters cite, word for word from ${A.a.src}. Built by tools/acts/build.js. */\nACTS.text[${JSON.stringify(id)}] = ${JSON.stringify(keep)};\n`);
  console.log(id, keep.length, 'of', A.secs.length, 'sections,', Math.round(fs.statSync(path.join(OUT, id + '.js')).size / 1024), 'KB');
}
const nRefs = Object.values(chRefs).reduce((a, r) => a + r.length, 0);
console.log('chapters with sections', Object.keys(chRefs).length, 'entries', nRefs);
if (process.argv.includes('--report')) for (const [k, v] of Object.entries(unplaced)) console.log('unplaced', k, v.size, [...v].slice(0, 40).join(' '));
if (process.argv.includes('--why')) { const [ch, act] = process.argv[process.argv.indexOf('--why') + 1].split(':'); for (const a of audit) if (a[0] === ch && a[1] === act) console.log(a[2], '::', a[3].replace(/\s+/g, ' ')); }
if (process.argv.includes('--audit')) { const seed = +process.argv[process.argv.indexOf('--audit') + 1] || 1; let x = seed; const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 40; i++) { const a = audit[Math.floor(rnd() * audit.length)]; console.log(a[0], a[1], a[2], '::', a[3].replace(/\s+/g, ' ')); } }
