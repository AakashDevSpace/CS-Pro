/* content/practice/index.js — Subject-mode practice items, one file per course (content/practice/<course>.js).
   Shape (per chapter id from syllabus.js):

   PRACTICE.compliance['compliance-01'] = [
     { id: 'compliance-01-c001', type: 'cloze', topic: 'compliance-01-t03',
       text: 'The three components are Chart, Advisory and ___.',   // ___ marks the blank
       answer: 'Scorecard', alt: ['Compliance Scorecard'] },          // alt: other accepted answers (optional)
     { id: 'compliance-01-m001', type: 'mcq', topic: 'compliance-01-t03',
       q: 'Which is not a component of the framework?',
       options: ['…', '…', '…', '…'], answer: 3,                      // index of the right option
       why: 'One-line reason shown with feedback.' }                  // optional
   ];

   Ids are permanent (Review and attempts key on them): only append new items, never renumber.
   Course files use PRACTICE.build(chapterId, cloze[], mcq[]) with compact rows:
     cloze row: [n, topicNo, text, answer, alt?]      mcq row: [n, topicNo, q, options[], answerIndex, why?] */
window.PRACTICE = {};
/* Rows may be written with the right option anywhere; build() reorders options with a fixed per-id seed so
   right answers spread evenly over A–D and stay put between loads. "All/None/Any of the above" stays last. */
PRACTICE.build = function (ch, cloze, mcq) {
  const pad = n => String(n).padStart(3, '0'), tp = t => `${ch}-t${String(t).padStart(2, '0')}`;
  const seed = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); };
  const mix = (id, options, answer) => {
    // ICSI's standard answer sets (Assertion-Reason; 1 only / 2 only / Both / Neither) keep their printed order
    if (/^Both A and R are true/.test(options[0]) || (/^1 only$/.test(options[0]) && /^Neither/.test(options[3] || ''))) return { options, answer };
    const fixed = /^(all|none|any) of the above$/i, rnd = seed(id);
    const free = options.map((o, i) => i).filter(i => !fixed.test(options[i]));
    for (let i = free.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [free[i], free[j]] = [free[j], free[i]]; }
    const order = options.map((o, i) => fixed.test(o) ? i : free.shift());
    return { options: order.map(i => options[i]), answer: order.indexOf(answer) };
  };
  return cloze.map(([n, t, text, answer, alt]) => ({ id: `${ch}-c${pad(n)}`, type: 'cloze', topic: tp(t), text, answer, alt: alt || [] }))
    .concat(mcq.map(([n, t, q, options, answer, why]) => { const id = `${ch}-m${pad(n)}`; return { id, type: 'mcq', topic: tp(t), q, ...mix(id, options, answer), why: why || '' }; }));
};
