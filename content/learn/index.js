/* content/learn/index.js — Learn topics, one entry per course, filled in as each module PDF is processed.
   Shape (per chapter id from syllabus.js):

   LEARN.compliance['compliance-01'] = [
     { id: 'compliance-01-t01', title: '…',
       key: 'One or two dense sentences: the 80/20 of the topic.',
       body: [                                   // full explanation, 400–600 words or as needed
         { type: 'p', text: '…' },
         { type: 'example', text: '…' },         // full, green border
         { type: 'casestudy', text: '…', ref: 'cs-01' },  // short; full version in the chapter's Cases
         { type: 'caselaw', text: '…', ref: 'cl-01' },    // short; full version in the chapter's Cases
         { type: 'section', text: '…' },         // premium purple gradient
        { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: '23', name: 'Related party transactions', text: '…' },  // indigo; heading "Regulation 23 — …"
        { type: 'form', form: 'DIR-8', name: 'Intimation by director', under: 'Companies (Appointment and Qualification of Directors) Rules, 2014', due: '…', text: '…' },
        { type: 'notification', by: 'Ministry of Corporate Affairs', no: 'G.S.R. 123(E)', date: '1 April 2024', title: '…', text: '…' },  // orange
        // regulation, form and notification blocks are also gathered on each chapter's "Regulations, forms and notifications" page
        { type: 'table', label: 'Quick reference', title: '…', rows: [['Header', '…'], ['cell', '…']] },  // open-book reference table; first row is the header
        { type: 'pyq', session: 'June 2025', marks: 5, q: 'Past exam question…', a: ['answer point', '…'] },  // amber "Asked in the exam" box
        { type: 'tip', text: '…' },             // teal dashed "Open-book tip"
        { type: 'h', text: '…' },               // subheading inside the explanation
        { type: 'list', items: ['…', '…'] }     // enumerations (exam lists)
       ] }
   ];
   LEARN.compliance['compliance-01'].cases = { 'cs-01': { title, text }, 'cl-01': { title, citation, text } };

   Cloze cards and MCQs for Practice are generated from `key` and `body` (100 + 100 minimum per chapter)
   and live in content/practice/<course>.js. */
window.LEARN = {};
