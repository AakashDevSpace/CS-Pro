/* content/learn/ibc.js — Paper 7, Insolvency and Bankruptcy – Law and Practice (IBC). Open-book aids: table, pyq and tip blocks; each chapter ends with an Open-book kit. */
LEARN.ibc = LEARN.ibc || {};

/* ───────────── Chapter 1 · Introduction to Insolvency and Bankruptcy Code ───────────── */
LEARN.ibc['ibc-01'] = [
  {
    id: 'ibc-01-t01', title: 'The open-book exam: how to prepare and how to answer',
    key: 'Paper 7.5 is an open-book elective, so marks come from finding the exact provision fast and applying it to the facts, not from memory: tab your bare Code and the main IBBI regulations, keep one-page finders for sections, timelines, thresholds and case laws, and answer every case question as issue → provision (with section and sub-section) → leading case → application to the facts → conclusion.',
    body: [
      { type: 'p', text: 'In an open-book paper the examiner assumes you can look things up. What the guideline answers reward is precision (the right section, sub-section and regulation number), application (what the provision means for this company, this creditor, this date) and authority (a named Supreme Court or NCLAT decision). Questions from June 2024 to June 2026 are mostly fact-based: a CIRP gone wrong, a homebuyer’s application, a liquidator’s sale, a guarantor’s cheque, a withdrawal after admission.' },
      { type: 'h', text: 'What to carry and how to tab it' },
      { type: 'list', items: [
        'The Insolvency and Bankruptcy Code, 2016 (latest amended bare act). Tab: s.3 and s.5 (definitions), ss.7–12A (initiation and withdrawal), s.14 (moratorium), ss.16–28 (IRP, RP, CoC), ss.29A–32A (plans), ss.33–54 (liquidation and avoidance), ss.55–58 (fast track), s.59, ss.60–67, s.238, s.238A.',
        'IBBI (Insolvency Resolution Process for Corporate Persons) Regulations, 2016 — the “CIRP Regulations”. Tab regs 6, 12–17, 18–26 (meetings), 27 and 35 (valuers), 36–39 (IM, Form G, plans), 40A (model timeline).',
        'IBBI (Liquidation Process) Regulations, 2016 (regs 12, 16–31A, 32–33, 37A, 44–46, Schedule I) and IBBI (Fast Track Insolvency Resolution Process for Corporate Persons) Regulations, 2017.',
        'Insolvency and Bankruptcy (Application to Adjudicating Authority) Rules, 2016 — Forms 1 to 6.',
        'Your own one-page finders: the “Open-book kit” at the end of each chapter in this app is built to be printed or copied into the front of your bare act.'
      ] },
      { type: 'h', text: 'A five-step answer frame' },
      { type: 'list', items: [
        'Issue: one line naming the legal question (“Whether the application under s.9 is maintainable when the debtor raised a dispute before the demand notice”).',
        'Provision: quote the operative words of the section or regulation with its number (“Section 9(5)(ii)(d) requires the NCLT to reject…”). In an open-book paper, quote short and exact rather than paraphrasing at length.',
        'Authority: name one or two leading cases with the court and year (“Mobilox Innovations v Kirusa Software, SC 2017”).',
        'Application: walk through the facts against each condition — dates, amounts, who is a related party, which period applies.',
        'Conclusion: a clear yes/no with the consequence (“The application will be rejected; the operational creditor may pursue a civil suit”).'
      ] },
      { type: 'tip', text: 'Time is the real constraint in an open-book paper. Do not read the bare act during the exam to learn it: use it only to confirm a number or quote a phrase you already know is there. If you cannot find a provision in about a minute, write the principle with the section number you are fairly sure of and move on.' },
      { type: 'tip', label: 'Watch for amendments', text: 'Examiners like provisions that changed: the ₹1 crore threshold (2020), s.10A (COVID suspension), s.12 330-day limit (2019), s.29A (2018), s.32A (2019), the homebuyer threshold in s.7 (2020), the 2020 explanation to s.14 on licences, and the 2022–2025 changes to the CIRP and Liquidation Regulations. The bare act footnotes show when each change came in — use them.' }
    ]
  },
  {
    id: 'ibc-01-t02', title: 'Insolvency, bankruptcy and liquidation',
    key: 'Insolvency is a state — the debtor cannot pay its debts as they fall due or its assets are less than its liabilities — while bankruptcy is the legal status declared by an adjudicating authority (for individuals, s.79(3) “bankrupt” and s.79(4) “bankruptcy”); for companies an unresolved insolvency ends in liquidation, the closure of the entity and sale of its assets to pay creditors in a fixed order.',
    body: [
      { type: 'p', text: 'The word “bankruptcy” is traced to the Italian banca rotta — the broken bench of a medieval Florentine money-dealer who could not pay. The modern law sets rules for a conflict between creditors and a debtor who cannot pay everyone, so that the value of the business is not destroyed by a race to seize assets.' },
      { type: 'list', items: [
        'Financial failure: a persistent mismatch between payments and receipts though the business model earns revenue.',
        'Business failure: the business model itself has broken down and cannot generate enough revenue.',
        'A good insolvency process separates the two: a financially failed but viable business should be rescued; a failed business should be liquidated quickly so its resources move to better use.'
      ] },
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '79(3) and (4)', name: 'Bankrupt and bankruptcy', text: '“Bankrupt” means (a) a debtor adjudged bankrupt by a bankruptcy order under section 126; (b) each partner of a firm against which a bankruptcy order under section 126 has been made; or (c) any person adjudged an undischarged insolvent. “Bankruptcy” means the state of being bankrupt.' },
      { type: 'list', items: [
        'Insolvency is used for individuals and companies alike; an insolvency that is not resolved leads to bankruptcy for individuals and firms and to liquidation for corporate persons.',
        'Liquidation: the assets are sold by a liquidator and the proceeds distributed under s.53; the company is then dissolved (s.54).'
      ] },
      { type: 'tip', text: 'For a 2-mark “distinguish” question, a three-column comparison (meaning / who declares it / outcome) is quicker to write and easier to mark than paragraphs.' }
    ]
  },
  {
    id: 'ibc-01-t03', title: 'Insolvency law in the UK and the USA',
    key: 'English law began as a punitive, creditor-only statute (1542) and moved through the Statutes of Anne (discharge of the honest bankrupt) to the Insolvency Act 1986, which introduced the rescue tools of company voluntary arrangements, administration and administrative receivership; US law settled in the federal Bankruptcy Code of 1978 (title 11), with Chapter 7 liquidation, Chapter 11 debtor-in-possession reorganisation and Chapter 15 cross-border cases.',
    body: [
      { type: 'h', text: 'United Kingdom' },
      { type: 'list', items: [
        '1542 (34 & 35 Hen. VIII c.4): treated debtors as offenders; no discharge.',
        '1705 and 1711 (Statutes of Anne): discharge for a bankrupt who complied — the start of a less punitive law.',
        'Insolvency Act 1986 (after the Cork Committee report, 1982) consolidated company and individual insolvency and introduced: Company Voluntary Arrangement (binding deal with creditors, approved by 75% in value of creditors voting); Administration (court-appointed administrator, moratorium, rescue or better sale); Administrative Receivership (appointed by floating-charge holders; largely abolished for new charges by the Enterprise Act 2002).',
        'Update: the Corporate Insolvency and Governance Act 2020 added a free-standing moratorium and the restructuring plan with cross-class cram-down (Part 26A, Companies Act 2006).'
      ] },
      { type: 'h', text: 'United States' },
      { type: 'list', items: [
        'Article I, s.8, cl.4 of the Constitution lets Congress make uniform bankruptcy laws; early federal Acts of 1800, 1841 and 1867 were temporary.',
        'National Bankruptcy Act 1898 (amended 1938 for rehabilitation) → Bankruptcy Reform Act 1978, which enacted the Bankruptcy Code (title 11 US Code) and created bankruptcy courts.',
        'Chapters: 7 (liquidation by a trustee), 9 (municipalities), 11 (reorganisation; debtor in possession), 12 (family farmers and fishermen, 1986), 13 (individuals with regular income), 15 (cross-border, 2005).'
      ] },
      { type: 'tip', text: 'India’s CIRP is creditor-in-control (an insolvency professional replaces the board), unlike US Chapter 11 (debtor-in-possession). The pre-packaged process for MSMEs (ss.54A–54P) is India’s debtor-in-possession exception — a useful contrast in comparison questions.' }
    ]
  },
  {
    id: 'ibc-01-t04', title: 'History of insolvency law in India and the reform committees',
    key: 'Indian insolvency law began with ss.23–24 of the Government of India Act, 1800 and the 1828 and 1848 Acts, settled into the Presidency Towns Insolvency Act, 1909 and Provincial Insolvency Act, 1920 for individuals, and for companies was split across SICA 1985, the RDDBFI Act 1993, SARFAESI 2002 and the Companies Acts — until the Bankruptcy Law Reforms Committee (2015) drafted the single Code that received assent on 28 May 2016.',
    body: [
      { type: 'list', items: [
        'Constitution: “Bankruptcy and insolvency” is Entry 9 of List III (Concurrent List), so both Parliament and State legislatures can legislate.',
        'Individuals: Presidency Towns Insolvency Act, 1909 (Calcutta, Bombay, Madras) and Provincial Insolvency Act, 1920 (elsewhere); both repealed by the Code (s.243) — the repeal takes effect as Part III is brought into force.',
        'Companies before 2016: SICA 1985 and BIFR (rehabilitation of sick industrial companies), DRTs under the RDDBFI Act 1993, SARFAESI 2002 (enforcement of security, ARCs), and winding up by High Courts under the Companies Act, 1956 — multiple forums with overlapping jurisdiction.',
        'Average resolution time in 2015 (World Bank): about 4.3 years in India against about 1 year in the UK and 1.5 years in the USA.'
      ] },
      { type: 'table', title: 'Committees on bankruptcy reform', rows: [
        ['Year', 'Committee', 'Outcome'],
        ['1964', 'Third Law Commission (Justice J.L. Kapur), 26th Report', 'Amendments proposed to the Provincial Insolvency Act, 1920'],
        ['1981', 'Tiwari Committee', 'SICA 1985 and BIFR'],
        ['1991', 'Narasimham Committee I', 'RDDBFI Act 1993 and the DRTs'],
        ['1998', 'Narasimham Committee II', 'SARFAESI Act 2002'],
        ['1999', 'Justice Eradi Committee', 'NCLT proposed; repeal of SICA'],
        ['2001', 'N.L. Mitra Committee', 'Proposed a comprehensive bankruptcy code'],
        ['2005', 'J.J. Irani Committee', 'Faster restructuring and liquidation; amendments to RDDBFI and SARFAESI'],
        ['2008', 'Raghuram Rajan Committee', 'Improvements to credit infrastructure'],
        ['2013', 'Financial Sector Legislative Reforms Commission', 'Changes in the financial sector'],
        ['2014–15', 'Bankruptcy Law Reforms Committee (T.K. Viswanathan)', 'Drafted the Insolvency and Bankruptcy Code']
      ] },
      { type: 'list', items: [
        'Passage: introduced in the Lok Sabha 21 December 2015 → Joint Parliamentary Committee → passed by the Lok Sabha 5 May 2016 and the Rajya Sabha 11 May 2016 → assent 28 May 2016. Provisions came into force in stages; the CIRP from 1 December 2016.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t05', title: 'Objectives and application of the Code (s.2)',
    key: 'The Code consolidates and amends the law on reorganisation and insolvency resolution of corporate persons, partnership firms and individuals in a time-bound manner, to maximise the value of assets, promote entrepreneurship and credit and balance stakeholders’ interests; under s.2 it applies to companies, special-Act companies, LLPs, notified bodies, personal guarantors to corporate debtors, partnership and proprietorship firms and other individuals — but not to financial service providers except as notified under s.227.',
    body: [
      { type: 'list', items: [
        'Objects (Preamble): time-bound resolution; maximisation of value of assets; promote entrepreneurship; availability of credit; balance the interests of all stakeholders, including alteration in the order of priority of Government dues; establish the IBBI; and connected matters.',
        'Extent: the whole of India (s.1). Different provisions were brought into force on different dates.'
      ] },
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '2', name: 'Application', text: 'The provisions of this Code shall apply to (a) any company incorporated under the Companies Act, 2013 or any previous company law; (b) any other company governed by any special Act, except in so far as the provisions are inconsistent with the special Act; (c) any LLP; (d) such other body incorporated under any law as the Central Government may notify; (e) personal guarantors to corporate debtors; (f) partnership firms and proprietorship firms; and (g) individuals, other than persons referred to in clause (e) — in relation to their insolvency, liquidation, voluntary liquidation or bankruptcy.' },
      { type: 'list', items: [
        'Clause (e) — personal guarantors to corporate debtors — was brought into force from 1 December 2019 (notification of 15 November 2019). Clauses (f) and (g) — firms and other individuals — are still not in force, so Part III operates today only for personal guarantors.',
        'Financial service providers (banks, insurers, NBFCs) are excluded from “corporate person” (s.3(7)); only notified FSPs can be resolved, on the regulator’s application, under the FSP Insolvency Rules, 2019 (DHFL was the first, on the RBI’s application).'
      ] },
      { type: 'caselaw', text: 'Lalit Kumar Jain v Union of India (SC, 21 May 2021): upheld the notification of 15 November 2019 applying the Code to personal guarantors; held that approval of the corporate debtor’s resolution plan does not by itself discharge the guarantor, whose liability depends on the contract of guarantee.', ref: 'cl-lalit' },
      { type: 'pyq', session: 'June 2025', marks: 5, q: 'Personal guarantor to a company in CIRP: what is the nature of the guarantor’s liability, and what did the Supreme Court hold on the validity of the MCA notification of 15 November 2019?', a: [
        'A guarantor’s liability is co-extensive with the principal debtor’s (s.128, Indian Contract Act) and arises from the contract of guarantee.',
        'Lalit Kumar Jain (SC 2021): the notification is valid — it was a legislative choice to bring personal guarantors into Part III first; approval of the CD’s plan does not discharge the surety.',
        'So the creditor can proceed against the guarantor (s.60(2): before the same NCLT if the CD is in CIRP) even after the CD’s plan is approved, for the unpaid balance.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t06', title: 'How the Code is organised',
    key: 'The Code has 255 sections in five Parts — I Preliminary (ss.1–3); II corporate persons (ss.4–77: CIRP, liquidation, pre-pack, fast track, voluntary liquidation, adjudication, offences); III individuals and firms (ss.78–187); IV regulation of IPs, IPAs and IUs (ss.188–223); V miscellaneous (ss.224–255) — plus schedules amending eleven Acts; for an open-book paper this map is the fastest way into the bare act.',
    body: [
      { type: 'table', label: 'Open-book map', title: 'Parts and chapters of the Code', rows: [
        ['Part / Chapter', 'Subject', 'Sections'],
        ['Part I', 'Preliminary: short title, application, definitions', '1–3'],
        ['Part II, Ch I', 'Preliminary for corporate persons: ₹1 crore threshold, definitions', '4–5'],
        ['Part II, Ch II', 'Corporate insolvency resolution process', '6–32A'],
        ['Part II, Ch III', 'Liquidation process (incl. avoidance ss.43–51, s.53 waterfall)', '33–54'],
        ['Part II, Ch III-A', 'Pre-packaged insolvency resolution (MSMEs)', '54A–54P'],
        ['Part II, Ch IV', 'Fast track CIRP', '55–58'],
        ['Part II, Ch V', 'Voluntary liquidation', '59'],
        ['Part II, Ch VI', 'Adjudicating Authority (NCLT), appeals', '60–67A'],
        ['Part II, Ch VII', 'Offences and penalties', '68–77A'],
        ['Part III, Ch I–VI', 'Individuals and firms: fresh start (80–93), IRP (94–120), bankruptcy order (121–148), estate (149–178), DRT (179–187)', '78–187'],
        ['Part IV', 'IBBI (188–198), IPAs (199–205), IPs (206–208), IUs (209–216), inspection (217–220), finance (221–223)', '188–223'],
        ['Part V', 'Miscellaneous: IB Fund (224), FSPs (227), rules and regulations (239–240), limitation (238A), overriding effect (238), repeals and amendments (243–255)', '224–255']
      ] },
      { type: 'list', items: [
        'Schedules 1 to 11 amend: Indian Partnership Act 1932; Central Excise Act 1944; Income-tax Act 1961; Customs Act 1962; RDDBFI Act 1993; Finance Act 1994; SARFAESI Act 2002; SICA Repeal Act 2003; Payment and Settlement Systems Act 2007; LLP Act 2008; Companies Act 2013. The Twelfth Schedule lists the Acts for s.29A(d) (convictions that disqualify a resolution applicant).'
      ] },
      { type: 'tip', text: 'Write the section ranges on the tabs themselves. Most guideline answers cite at least one of: s.5(8), s.7, s.9, s.12A, s.14, s.21, s.29A, s.30(2), s.31, s.33, s.36, s.43, s.53, s.60(5), s.61 — these deserve their own coloured tabs.' }
    ]
  },
  {
    id: 'ibc-01-t07', title: 'Salient features: thresholds, timelines, priority and penalties',
    key: 'For corporate persons the Code sets a ₹1 crore minimum default (₹10 lakh for MSME pre-packs), a CIRP of 180 days extendable once by 90 within an outer 330 days, a creditor-controlled process run by an insolvency professional, a liquidation waterfall that puts secured creditors and workmen ahead of Government dues, and bars (s.11) on repeat applications by debtors in or recently out of a process.',
    body: [
      { type: 'list', items: [
        'Institutions: IBBI (regulator), Adjudicating Authorities (NCLT for corporate persons and personal guarantors to them, DRT for other individuals and firms), IPs, IPAs and IUs.',
        'Threshold (s.4): ₹1 lakh originally; raised to ₹1 crore by notification of 24 March 2020 (S.O. 1205(E)), prospective. Pre-pack: ₹10 lakh (S.O. 1543(E), 9 April 2021).',
        'Two stages for corporate persons: CIRP (viability judged by the creditors) and liquidation if CIRP fails.',
        'Individuals: fresh start (debts up to ₹35,000, gross annual income up to ₹60,000, assets up to ₹20,000) and insolvency resolution with a repayment plan, then bankruptcy — not yet in force except for personal guarantors.',
        'Timeline (s.12): 180 days + one extension of up to 90 days (CoC 66%) + litigation, ordinarily within 330 days. Fast track: 90 + 45 days (s.56).',
        'Priority (s.53): Government dues now rank below secured creditors, workmen, employees and unsecured financial creditors — a deliberate change from the old regime where Crown debts ranked high.',
        'Insolvency and Bankruptcy Fund (s.224): grants, contributions and other receipts; a contributor in proceedings may apply to withdraw up to its contribution for paying workmen, protecting assets or meeting incidental costs (s.224(3)).',
        'Offences: e.g. concealment of property — up to five years and fine of ₹1 lakh to ₹1 crore (s.68); cross-border agreements under ss.234–235.'
      ] },
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '11', name: 'Persons not entitled to make application', text: 'The following shall not be entitled to make an application to initiate CIRP: (a) a corporate debtor undergoing a CIRP; (aa) a financial or operational creditor of a corporate debtor undergoing a pre-packaged insolvency resolution process; (b) a corporate debtor having completed a CIRP twelve months preceding the date of the application; (ba) a corporate debtor in respect of whom a resolution plan has been approved under Chapter III-A twelve months preceding the application; (c) a corporate debtor or financial creditor who has violated any terms of a resolution plan approved twelve months before the application; (d) a corporate debtor in respect of whom a liquidation order has been made. Explanation II: nothing in this section prevents such a corporate debtor from initiating CIRP against another corporate debtor.' },
      { type: 'pyq', session: 'June 2026 (Paper 6)', marks: 5, q: 'A company contributed ₹10 lakh to the Insolvency and Bankruptcy Fund. It is now in proceedings under the Code. Can it withdraw from the Fund, how much, and for what?', a: [
        'Section 224(3): a contributor against whom proceedings have been initiated may apply to the Adjudicating Authority to withdraw funds not exceeding its contribution.',
        'Purposes: payments to workmen, protecting its assets, meeting incidental costs during the proceedings, or other prescribed purposes.',
        'So it may withdraw up to ₹10 lakh, only with the AA’s approval and only for those purposes.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t08', title: 'The Insolvency and Bankruptcy Board of India (ss.188–198)',
    key: 'The IBBI, set up on 1 October 2016 under s.188, is a body corporate that regulates both the profession (IPs, IPAs, IUs) and the processes (CIRP, liquidation, voluntary liquidation, individual insolvency); its chairperson and members hold office for five years or until 65 (s.189), it has civil-court powers for discovery, summons, inspection and commissions (s.196(3)), and it is also the “Authority” for registered valuers under the Companies (Registered Valuers and Valuation) Rules, 2017.',
    body: [
      { type: 'list', items: [
        'Composition (s.189): chairperson; three ex-officio members from the Ministries of Finance, Corporate Affairs and Law; one ex-officio member from the RBI; five other members, of whom at least three are whole-time.',
        'Removal (s.190): undischarged bankrupt; physically or mentally incapable; convicted of an offence involving moral turpitude; or abused position to the detriment of public interest — the last only after a reasonable opportunity of being heard.',
        'Functions (s.196(1)): register, renew, suspend or cancel IPAs, IPs and IUs; specify eligibility, standards and fees; lay down the examination curriculum; inspect and investigate; monitor performance; call for records; publish data; collect case records; constitute committees (s.197 advisory committees); make regulations for processes; issue guidelines; redress grievances; enter MoUs with other regulators; maintain websites.',
        'Model bye-laws for IPAs (s.196(2)): competence standards, ethics, non-discriminatory enrolment, governing board, penalties, grievance redress, expulsion, fees, monitoring and disciplinary proceedings.',
        'Powers of a civil court (s.196(3)): discovery and production of books; summoning and examining on oath; inspection of books and records; issuing commissions.'
      ] },
      { type: 'tip', text: 'For “functions of the Board” questions, group the s.196(1) clauses under four heads — registration, standard-setting, supervision (inspection, monitoring, records) and process regulation — and cite the clause letters. It reads better than a list of twenty items.' }
    ]
  },
  {
    id: 'ibc-01-t09', title: 'Insolvency professionals, their agencies and information utilities',
    key: 'An insolvency professional (s.3(19)) must be enrolled with an insolvency professional agency (s.206) and registered with the IBBI (s.207); he acts as IRP, RP, liquidator and bankruptcy trustee under the code of conduct in s.208(2); the three IPAs (of ICAI, ICSI and ICMAI) enrol and discipline IPs (s.204); information utilities (s.3(21), s.210) store authenticated financial information, which is the preferred evidence of debt and default (ss.214–215).',
    body: [
      { type: 'h', text: 'Insolvency professionals' },
      { type: 'list', items: [
        'Function (s.208(1)): act in fresh start, individual insolvency resolution, CIRP, individual bankruptcy and liquidation.',
        'Code of conduct (s.208(2)): reasonable care and diligence; comply with IPA bye-laws; allow the IPA to inspect records; submit a copy of records of every proceeding before the AA to the IBBI and the IPA; perform functions as specified.',
        'Eligibility (IBBI (Insolvency Professionals) Regulations, 2016): pass the Limited Insolvency Examination, complete the pre-registration course, and have 10 years’ experience as CA/CS/CMA/advocate or 15 years’ managerial experience (or the Graduate Insolvency Programme); hold an Authorisation for Assignment (AFA) from the IPA to take assignments.'
      ] },
      { type: 'h', text: 'Insolvency professional agencies' },
      { type: 'list', items: [
        'Registered under s.201; three exist: Indian Institute of Insolvency Professionals of ICAI, ICSI Institute of Insolvency Professionals, Insolvency Professional Agency of Institute of Cost Accountants of India.',
        'Functions (s.204): grant membership; lay down standards of conduct; monitor members; safeguard their rights; suspend or cancel membership; redress grievances of consumers; publish information.'
      ] },
      { type: 'h', text: 'Information utilities' },
      { type: 'list', items: [
        'Core services (s.3(9)): accept electronic submissions of financial information; safe and accurate recording; authentication and verification; providing access.',
        'Obligations (s.214): store information in a universally accessible format; accept submissions from those obliged under s.215(1) and others; meet service standards; get information authenticated by all parties; provide access; publish statistics; be inter-operable with other IUs.',
        'Financial creditors must submit financial information to an IU (s.215(2)); operational creditors may (s.215(3)). The only IU so far is the National E-Governance Services Ltd (NeSL), whose “record of default” is used in s.7 applications.',
        'Regulations: IBBI (Information Utilities) Regulations, 2017.'
      ] },
      { type: 'pyq', session: 'Dec 2024 / June 2025', marks: 5, q: 'What are information utilities, who regulates them, and why do they matter in insolvency proceedings?', a: [
        'Define under s.3(21) and give core services under s.3(9).',
        'Regulated by the IBBI under ss.209–216 and the IU Regulations, 2017; list the s.214 obligations.',
        'Value: authenticated records of debt and default cut disputes over existence of debt, speed up admission under s.7 (the IU record is primary evidence) and claim verification.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t10', title: 'Adjudicating authorities and their jurisdiction',
    key: 'For corporate persons and their personal guarantors the Adjudicating Authority is the NCLT (s.5(1), s.60), with appeal to the NCLAT and then the Supreme Court; for other individuals and firms it is the DRT (s.79(1), s.179), with appeal to the DRAT; the NCLT’s jurisdiction under s.60(5) covers any application or claim by or against the corporate debtor, including claims by or against its subsidiaries situated in India, and civil courts are barred (s.63, s.231).',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '60(5)', name: 'Jurisdiction of the NCLT', text: 'Notwithstanding anything to the contrary in any other law, the National Company Law Tribunal shall have jurisdiction to entertain or dispose of (a) any application or proceeding by or against the corporate debtor or corporate person; (b) any claim made by or against the corporate debtor or corporate person, including claims by or against any of its subsidiaries situated in India; and (c) any question of priorities or any question of law or facts, arising out of or in relation to the insolvency resolution or liquidation proceedings of the corporate debtor or corporate person under this Code.' },
      { type: 'list', items: [
        'Territorial jurisdiction (s.60(1)): the NCLT bench with jurisdiction over the place where the registered office of the corporate person is located.',
        'Personal guarantors (s.60(2)): where CIRP or liquidation of the corporate debtor is pending, the insolvency or bankruptcy of its personal guarantor goes to the same NCLT, not the DRT (SBI v D.S. Rajender Kumar, NCLAT 2018).',
        'Individuals and firms (s.179): DRT where the debtor actually and voluntarily resides, carries on business or personally works for gain.',
        'Bar on civil courts: s.63 (NCLT/NCLAT matters), s.180 (DRT matters), s.231 (no injunction against action under the Code).',
        'Limits: the NCLT cannot decide matters that do not arise out of the insolvency, nor review public-law decisions of governments (Embassy Property v State of Karnataka, SC 2019); a contract may be saved from termination only if termination is solely because of the insolvency (Gujarat Urja Vikas Nigam v Amit Gupta, SC 2021).'
      ] },
      { type: 'pyq', session: 'Dec 2024', marks: 4, q: 'Can the Adjudicating Authority entertain an application on claims by or against a subsidiary of the corporate debtor? Would the answer differ for a foreign subsidiary?', a: [
        'Quote s.60(5)(b): claims by or against the corporate debtor including claims by or against any of its subsidiaries situated in India.',
        'Indian subsidiary: yes, the NCLT hearing the parent’s CIRP may entertain such claims.',
        'Foreign subsidiary: no — the words “situated in India” exclude it; and its assets are not the corporate debtor’s assets (explanation to s.18; s.36(4)(d)).'
      ] }
    ]
  },
  {
    id: 'ibc-01-t11', title: 'General definitions in s.3, with the case law on each',
    key: 'Section 3 defines terms used across the Code — claim (a right to payment, even if disputed), corporate person (company, LLP or limited-liability body, but not a financial service provider), corporate debtor, creditor (including a decree-holder), debt, default (non-payment of any part or instalment once due), person, secured creditor and security interest — and s.3(37) imports undefined terms from the Contract Act, Partnership Act, SCRA, SEBI Act, RDDBFI Act, LLP Act and Companies Act, 2013.',
    body: [
      { type: 'table', title: 'Section 3 definitions and how courts read them', rows: [
        ['Term (clause)', 'Meaning in short', 'Case law'],
        ['Claim (s.3(6))', 'A right to payment, or to a remedy for breach of contract that gives rise to a right to payment, whether or not reduced to judgment, fixed, disputed, secured or unsecured', 'Innoventive Industries v ICICI Bank (SC 2017): a claim includes a disputed right to payment; Swiss Ribbons (SC 2019): a claim becomes a debt when due, and default occurs when the due debt is unpaid'],
        ['Corporate person (s.3(7))', 'Company (Companies Act s.2(20)), LLP, or other body with limited liability; excludes financial service providers', 'Hindustan Construction Co v Union of India (SC 2019): NHAI, a statutory body performing government functions, is not a corporate person'],
        ['Corporate debtor (s.3(8))', 'A corporate person who owes a debt to any person', 'Laxmi Pat Surana v Union Bank (SC 2021): a corporate guarantor of a non-corporate borrower is still a corporate debtor'],
        ['Creditor (s.3(10))', 'Any person to whom a debt is owed: financial, operational, secured, unsecured and decree-holder', 'Digamber Bhondwe v JM Financial ARC (NCLAT 2020) and Sushil Ansal v Ashok Tripathi (NCLAT 2020): a decree-holder is a creditor but not, as such, a financial creditor who can file under s.7'],
        ['Debt (s.3(11))', 'A liability or obligation in respect of a claim which is due; includes financial and operational debt', '—'],
        ['Default (s.3(12))', 'Non-payment of debt when the whole or any part or instalment has become due and payable', 'Innoventive (SC 2017): even part non-payment is a default; B.K. Educational Services (SC 2018): actual non-payment of a due debt'],
        ['Person (s.3(23))', 'Individual, HUF, company, trust, partnership, LLP, statutory entity; includes non-residents', 'JK Jute Mill Mazdoor Morcha (SC 2019): a registered trade union is a person and can file as operational creditor; Shri Shakti Dyeing Works (NCLT Ahmedabad 2021) and R.G. Steels (NCLT Delhi 2019): a proprietary concern is not a person apart from its proprietor'],
        ['Secured creditor (s.3(30)); security interest (s.3(31))', 'Creditor with a security interest — mortgage, charge, hypothecation, assignment or other arrangement securing payment; excludes a performance guarantee', 'Indian Overseas Bank v Arvind Kumar (NCLAT 2020): a performance bank guarantee is not a security interest and is outside s.14']
      ] },
      { type: 'list', items: [
        'Financial service provider (s.3(17)) — a person providing financial services (s.3(16)) under authorisation from a financial sector regulator (s.3(18): RBI, SEBI, IRDAI, PFRDA and others notified).',
        'Financial institution (s.3(14)): scheduled bank, RBI Act s.45-I institution, public financial institution, others notified.'
      ] },
      { type: 'caselaw', text: 'Tax authorities as secured creditors: the NCLAT in Tourism Finance Corporation of India v Rainbow Papers (2019) held that a State Tax Officer is not a secured creditor. The Supreme Court reversed this in State Tax Officer v Rainbow Papers (2022), treating a statutory first charge under the Gujarat VAT Act as a security interest; in Paschimanchal Vidyut Vitran Nigam v Raman Ispat (2023) a three-judge bench declined to extend that reasoning to the s.53 waterfall, and a review of Rainbow Papers has been sought. Cite both and say the point is unsettled.', ref: 'cl-rainbow' },
      { type: 'tip', text: 'When a question uses a word the Code does not define — “control”, “holding company”, “subsidiary”, “related party” for a non-corporate debtor — say so, cite s.3(37) and borrow the definition from the Act it names. The June 2026 guideline answer on “control” did exactly this with s.2(27) of the Companies Act, 2013.' },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'Define “control” in the context of insolvency proceedings.', a: [
        'The Code does not define “control”; under s.3(37) the Companies Act, 2013 meaning applies.',
        'Section 2(27), Companies Act: the right to appoint a majority of the directors or to control management or policy decisions, exercisable individually or in concert, directly or indirectly, including by shareholding, management rights, shareholders’ or voting agreements or in any other manner.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t12', title: 'Financial debt and financial creditors (s.5(7), (8))',
    key: 'A financial debt is a debt with interest, if any, disbursed against the consideration for the time value of money — loans, bonds, leases treated as finance leases, receivables sold with recourse, amounts with the commercial effect of borrowing (including amounts raised from real-estate allottees), derivatives, counter-indemnities for guarantees and guarantees for any of these; a financial creditor is the person to whom it is owed or to whom it has been assigned.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '5(8)', name: 'Financial debt', text: '“Financial debt” means a debt along with interest, if any, which is disbursed against the consideration for the time value of money and includes (a) money borrowed against the payment of interest; (b) any amount raised by acceptance under any acceptance credit facility or its de-materialised equivalent; (c) any amount raised under a note purchase facility or the issue of bonds, notes, debentures, loan stock or similar instruments; (d) the amount of any liability in respect of any lease or hire purchase contract deemed a finance or capital lease under Indian Accounting Standards; (e) receivables sold or discounted other than on non-recourse basis; (f) any amount raised under any other transaction, including any forward sale or purchase agreement, having the commercial effect of a borrowing [Explanation: amounts raised from an allottee under a real estate project are deemed to have the commercial effect of a borrowing]; (g) any derivative transaction (mark-to-market value); (h) any counter-indemnity obligation for a guarantee, indemnity, bond, documentary letter of credit or other instrument issued by a bank or financial institution; (i) the amount of any liability in respect of any guarantee or indemnity for any of the items in (a) to (h).' },
      { type: 'list', items: [
        'Essential test: disbursal against consideration for time value of money (B.V.S. Lakshmi v Geometrix Laser Solutions, NCLAT 2017).',
        'Interest is not essential: an interest-free term loan for working capital is still financial debt — the time value lies in the use of the money (Orator Marketing v Samtex Desinz, SC 2021).',
        'Homebuyers: amounts raised from allottees fall in s.5(8)(f) from the start; the 2018 Explanation only clarifies (Pioneer Urban Land v Union of India, SC 2019; earlier Nikhil Mehta v AMR Infrastructures, NCLAT 2017, for assured-return buyers).',
        'Not financial debt: a joint development agreement of reciprocal obligations (Vipul Ltd v Solitaire Buildmart, NCLAT 2020); a decree as such (Digamber Bhondwe); share application money without a borrowing character.',
        'Corporate guarantee: the guarantor becomes liable — and can be put in CIRP — once the principal borrower defaults and the guarantee is invoked (Export Import Bank of India v CHL Ltd, NCLAT 2019); CIRP may proceed against both borrower and guarantor at once (SBI v Athena Energy Ventures, NCLAT 2020).',
        'Guarantors are not discharged by the borrower’s resolution plan: discharge there is by operation of law, not the creditor’s act (SBI v Sungrowth Shares & Stocks, NCLT Kolkata 2019; Lalit Kumar Jain, SC 2021); banks may proceed against guarantors under SARFAESI during the borrower’s CIRP (Kiran Gupta v SBI, Delhi HC 2020).'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: 'An agreement between a lender and the corporate debtor is challenged as not creating a “financial debt”. Does it qualify under s.5(8)?', a: [
        'Quote the opening words of s.5(8) — disbursal against consideration for the time value of money — and the relevant clause, usually (a) or (f).',
        'Look at substance, not label: was money advanced, to be repaid with or without interest, with the commercial effect of a borrowing? Cite Orator Marketing (SC 2021) and Pioneer Urban (SC 2019).',
        'Conclude whether the lender is a financial creditor entitled to file under s.7 and to sit on the CoC.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'The corporate debtor had repaid more than the principal (₹48 crore) and argued that no principal remained and so there was no financial debt. Is the argument sound?', a: [
        'Financial debt is “a debt along with interest, if any”: interest, charges and other amounts due under the facility are part of the debt claimed.',
        'Repayments are appropriated first to interest and costs unless the contract says otherwise; paying more than the original principal does not prove the debt is discharged.',
        'The NCLT need only be satisfied that a financial debt exceeding ₹1 crore is due and in default; disputes over the exact amount do not defeat a s.7 application.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t13', title: 'Operational debt, operational creditors and “dispute”',
    key: 'An operational debt (s.5(21)) is a claim for the provision of goods or services, including employment, or a debt for dues under any law payable to the Central or State Government or a local authority; an operational creditor (s.5(20)) is the person owed it or its assignee; and a “dispute” (s.5(6)) — a pending suit or arbitration on existence of debt, quality of goods or services or breach of warranty — defeats an operational creditor’s application if it existed before the demand notice and is genuine (Mobilox).',
    body: [
      { type: 'list', items: [
        'Workmen and employees are operational creditors (Suresh Narayan Singh v Tayo Rolls, NCLAT 2018); a trade union may file for its members (JK Jute Mill Mazdoor Morcha, SC 2019).',
        'Assignment: an operational debt assigned to a financial creditor remains operational to the extent of the assignment (Cooperative Rabobank v Shailendra Ajmera, NCLAT 2019).',
        'Statutory dues: municipal tax that has attained finality is an operational debt (Kolkata Municipal Corporation v Union of India, Calcutta HC 2021).',
        'Dispute test (Mobilox Innovations v Kirusa Software, SC 2017): the NCLT asks only whether there is a plausible contention needing investigation, not a patently feeble legal argument or an assertion unsupported by evidence; it does not decide whether the defence will succeed.',
        'A dispute must be real and between the corporate debtor and the operational creditor: not an “eyewash” (Simplex Infrastructures v Agrante Infra, NCLT Delhi 2017), and not a dispute between two groups of shareholders (Chetan Sharma v Jai Lakshmi Solvents, NCLAT 2018).'
      ] },
      { type: 'caselaw', text: 'Mobilox Innovations v Kirusa Software (SC, 21 September 2017): the dispute need only exist before the demand notice and be genuine; the word “and” in s.5(6) is read as “or”, so a pending suit is not essential — any real dispute raised earlier, e.g. by correspondence, suffices.', ref: 'cl-mobilox' },
      { type: 'tip', text: 'In a s.9 question, put the dates in a mini-timeline: invoice → objections raised? → demand notice (Form 3/4) → 10 days → reply. A dispute raised for the first time in the reply to the demand notice is usually treated as an afterthought; one documented before the notice defeats the application.' }
    ]
  },
  {
    id: 'ibc-01-t14', title: 'Other corporate definitions in s.5',
    key: 'Section 5 also fixes the vocabulary of the CIRP: insolvency commencement date (date the application is admitted), CIRP period (180 days from it), insolvency resolution process costs (including interim finance and its costs), interim finance, related party, resolution plan, resolution applicant, resolution professional, corporate applicant and corporate guarantor — each regularly tested as a short question.',
    body: [
      { type: 'table', title: 'Section 5 — terms most often asked', rows: [
        ['Term (clause)', 'What it means'],
        ['Adjudicating Authority (5(1))', 'NCLT constituted under s.408, Companies Act, 2013'],
        ['Corporate applicant (5(5))', 'The corporate debtor; a member or partner authorised by its constitution; a person managing its operations; or a person controlling and supervising its financial affairs'],
        ['Corporate guarantor (5(5A))', 'A corporate person who is the surety in a contract of guarantee to a corporate debtor'],
        ['Insolvency commencement date (5(12))', 'The date of admission of the application under s.7, 9 or 10 (for pre-pack, the date of admission under s.54C)'],
        ['Insolvency resolution process costs (5(13))', '(a) interim finance and costs of raising it; (b) fees of the RP and any IP; (c) costs of running the debtor as a going concern; (d) costs incurred by the Government to facilitate the process; (e) other costs specified by the IBBI'],
        ['CIRP period (5(14))', '180 days from the insolvency commencement date to the date of approval of the plan or the liquidation order'],
        ['Interim finance (5(15))', 'Any financial debt raised by the RP during the insolvency resolution process period, and such other debt as may be notified'],
        ['Related party (5(24)); of an individual (5(24A))', 'Directors, KMP, promoters and their relatives, holding/subsidiary/associate companies, persons on whose advice the board acts, persons with 20%+ voting rights, etc.'],
        ['Resolution applicant (5(25))', 'A person who, individually or jointly, submits a resolution plan to the RP pursuant to an invitation under s.25(2)(h) or the pre-pack invitation'],
        ['Resolution plan (5(26))', 'A plan for insolvency resolution of the corporate debtor as a going concern; may include restructuring by merger, amalgamation, demerger'],
        ['Resolution professional (5(27))', 'An IP appointed to conduct the CIRP, including the IRP']
      ] },
      { type: 'list', items: [
        'IRPC includes the cost of essential supplies during the moratorium (Dakshin Gujarat VIJ Co v ABG Shipyard, NCLAT 2018).',
        'Periods lost to stays or court delays may be excluded from the CIRP period (Quinn Logistics v Mack Soft Tech, NCLAT 2018: e.g. stay by a court, period before the RP takes charge, period an order is reserved, period after an order is set aside and restored).',
        'Related-party creditors who became related only to dilute voting are excluded from the CoC (Phoenix ARC v Spade Financial Services, SC 2021).'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 2, q: 'What is the date of initiation of the CIRP?', a: [
        'Section 5(12): the insolvency commencement date is the date of admission of the application under s.7, 9 or 10 — not the filing date.',
        'Section 16(1): the IRP is appointed on that date; timelines (claims, CoC, 180 days) run from it.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'What is interim finance, and how are it and the cost of raising it treated if the corporate debtor goes into liquidation?', a: [
        'Definition: s.5(15) — financial debt raised by the RP during the CIRP; raising it above the CoC’s limit needs 66% approval (s.28(1)(a)); s.25(2)(c) lets the RP raise it with CoC approval.',
        'It is part of insolvency resolution process costs: s.5(13)(a) covers interim finance and the costs of raising it.',
        'In liquidation it is paid first, in full, with liquidation costs under s.53(1)(a); a lender may also take security on unencumbered assets (s.20(2)(c)), or on encumbered assets with the prior consent of the existing secured creditor.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t15', title: 'Leading cases on the purpose and supremacy of the Code',
    key: 'The Supreme Court has framed the Code as a law for resolution first and liquidation last (Swiss Ribbons, 2019), that separates the corporate debtor from its promoters and prizes the integrity of the process (Arun Kumar Jagatramka, 2021), that keeps the debtor alive as a going concern (Gujarat Urja Vikas Nigam v Amit Gupta, 2021), and that overrides inconsistent laws through s.238 (Innoventive, 2017; Monnet Ispat, 2018).',
    body: [
      { type: 'caselaw', text: 'Innoventive Industries v ICICI Bank (SC, 31 August 2017): the first Supreme Court ruling on the Code. The Maharashtra Relief Undertakings (Special Provisions) Act, 1958, which allowed the State to suspend liabilities of a relief undertaking, was repugnant to the Code; the Code’s non-obstante clause prevails, and the NCLT need only see that a financial debt is due and unpaid.', ref: 'cl-innoventive' },
      { type: 'caselaw', text: 'Pr. Commissioner of Income Tax v Monnet Ispat and Energy (SC, 2018): s.238 gives the Code overriding effect over anything inconsistent in other laws, including the Income-tax Act, 1961.' },
      { type: 'caselaw', text: 'Swiss Ribbons v Union of India (SC, 25 January 2019): upheld the Code’s constitutionality. The Preamble aims at reorganisation and time-bound resolution; liquidation is a last resort. Classifying financial and operational creditors differently is reasonable — financial creditors assess viability and can restructure, operational creditors cannot; so operational creditors are excluded from the CoC but protected by the s.30(2)(b) floor.', ref: 'cl-swiss' },
      { type: 'caselaw', text: 'Arun Kumar Jagatramka v Jindal Steel and Power (SC, 15 March 2021): the Code marks a quantum change in corporate governance: rule of law, a public-interest framework for insolvency, primacy of creditors’ commercial decisions, and separation of the enterprise from its promoters; a person barred by s.29A cannot propose a scheme under s.230 of the Companies Act during liquidation.' },
      { type: 'caselaw', text: 'Gujarat Urja Vikas Nigam v Amit Gupta (SC, 8 March 2021): the NCLT may restrain termination of a power purchase agreement that is the debtor’s only business because termination was solely on account of insolvency; s.60(5)(c) is a residuary jurisdiction to be used to keep the debtor a going concern, but not to override contractual rights unrelated to insolvency.' },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'Are ss.7 and 9, which treat financial and operational creditors differently (notice, dispute), discriminatory and arbitrary? Support with case law.', a: [
        'Article 14 permits reasonable classification with an intelligible differentia and rational nexus to the object.',
        'Swiss Ribbons (SC 2019): financial creditors are involved from the start in assessing viability, lend against time value and can restructure; operational creditors are usually unsecured trade creditors dealing in shorter, smaller transactions.',
        'Hence a demand notice and dispute defence for operational debts (s.8–9) and only “default” for financial debts (s.7) is not discriminatory; operational creditors are protected through s.30(2)(b) and CoC meeting rights under s.24.'
      ] }
    ]
  },
  {
    id: 'ibc-01-t16', title: 'Open-book kit: Chapter 1',
    key: 'A one-page finder for Chapter 1: where each provision sits, the thresholds and numbers that get asked, the cases to cite against each definition, and the past questions from this chapter.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Topic', 'Provision'],
        ['Application of the Code', 's.2 (personal guarantors in force 1 Dec 2019)'],
        ['General definitions', 's.3; s.3(37) imports other Acts'],
        ['Corporate definitions', 's.5 (financial debt 5(8); operational debt 5(21); dispute 5(6); ICD 5(12); IRPC 5(13); interim finance 5(15); related party 5(24))'],
        ['Individual definitions', 's.79'],
        ['Threshold ₹1 crore / ₹10 lakh', 's.4 and its proviso'],
        ['Who cannot apply', 's.11'],
        ['IBBI', 'ss.188–198 (functions s.196)'],
        ['IPAs / IPs / IUs', 'ss.199–205 / 206–208 / 209–216'],
        ['NCLT jurisdiction', 's.60(5); bar s.63, s.231; DRT s.179–180'],
        ['IB Fund', 's.224'],
        ['Overriding effect / limitation', 's.238 / s.238A'],
        ['FSPs', 's.227 and FSP Rules, 2019']
      ] },
      { type: 'table', label: 'Numbers', title: 'Thresholds and periods', rows: [
        ['Item', 'Figure'],
        ['Minimum default, CIRP', '₹1 crore (from 24 Mar 2020)'],
        ['Minimum default, pre-pack (MSME)', '₹10 lakh'],
        ['Fresh start eligibility', 'Debts ≤ ₹35,000; income ≤ ₹60,000 a year; assets ≤ ₹20,000'],
        ['CIRP', '180 days + up to 90 (once); outer 330 days'],
        ['Fast track', '90 days + up to 45 (once)'],
        ['IBBI term', '5 years or 65 years of age'],
        ['IP experience', '10 years professional / 15 years managerial'],
        ['s.11 bars', '12 months after a completed CIRP or approved pre-pack plan']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Point', 'Case'],
        ['Code overrides state law; disputed claim is a claim', 'Innoventive v ICICI Bank (SC 2017)'],
        ['Code overrides Income-tax Act', 'PCIT v Monnet Ispat (SC 2018)'],
        ['Constitutionality; FC/OC classification', 'Swiss Ribbons v UoI (SC 2019)'],
        ['Homebuyers are financial creditors', 'Pioneer Urban Land v UoI (SC 2019)'],
        ['Interest-free loan is financial debt', 'Orator Marketing v Samtex Desinz (SC 2021)'],
        ['Pre-existing dispute test', 'Mobilox v Kirusa (SC 2017)'],
        ['Personal guarantors; no discharge by plan', 'Lalit Kumar Jain v UoI (SC 2021)'],
        ['Corporate guarantor of non-corporate borrower', 'Laxmi Pat Surana v Union Bank (SC 2021)'],
        ['Statutory body not a corporate person', 'Hindustan Construction Co v UoI (SC 2019)'],
        ['Trade union is a person', 'JK Jute Mill Mazdoor Morcha (SC 2019)'],
        ['Decree-holder not a financial creditor as such', 'Digamber Bhondwe; Sushil Ansal (NCLAT 2020)'],
        ['Performance guarantee not security interest', 'Indian Overseas Bank v Arvind Kumar (NCLAT 2020)'],
        ['Tax dues as secured debt (unsettled)', 'State Tax Officer v Rainbow Papers (SC 2022); Paschimanchal v Raman Ispat (SC 2023)'],
        ['Code’s purpose: governance, going concern', 'Arun Kumar Jagatramka (SC 2021); GUVNL v Amit Gupta (SC 2021)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Asked from this chapter', rows: [
        ['Session', 'Question', 'Topic in this chapter'],
        ['June 2024', 'Are ss.7 and 9 discriminatory?', 'Leading cases on purpose and supremacy'],
        ['June 2024', 'Date of initiation of CIRP; interim finance', 'Other corporate definitions in s.5'],
        ['Dec 2024', 'Subsidiary / foreign subsidiary claims', 'Adjudicating authorities'],
        ['Dec 2024', 'Information utilities', 'IPs, IPAs and IUs'],
        ['June 2025', 'Personal guarantor; 15 Nov 2019 notification', 'Objectives and application (s.2)'],
        ['Dec 2025', 'Is the agreement a financial debt?', 'Financial debt'],
        ['June 2026', 'Repayments exceed principal; meaning of control', 'Financial debt; general definitions']
      ] }
    ]
  }
];
LEARN.ibc['ibc-01'].cases = {
  'cl-lalit': { title: 'Lalit Kumar Jain v Union of India', citation: 'Supreme Court, Transferred Case (Civil) No. 245 of 2020, judgment of 21 May 2021', text: 'Personal guarantors challenged the MCA notification of 15 November 2019 that brought into force the provisions of Part III for personal guarantors to corporate debtors, arguing that selective enforcement was beyond the delegated power. The Supreme Court upheld the notification: Parliament had itself identified personal guarantors as a separate category in s.2(e), and the Government could bring the Code into force in stages. On the guarantor’s liability, the Court held that approval of a resolution plan for the corporate debtor does not ipso facto discharge the guarantor: the discharge of the principal debtor by operation of law under s.31 is not the creditor’s act that would discharge a surety under the Contract Act, and the guarantor’s liability depends on the terms of the guarantee. Creditors can therefore pursue guarantors for amounts not recovered under the plan.' },
  'cl-rainbow': { title: 'State Tax Officer v Rainbow Papers Ltd', citation: 'Supreme Court, Civil Appeal No. 1661 of 2020, judgment of 6 September 2022', text: 'The State Tax Officer claimed about ₹47 crore of Gujarat VAT dues in the CIRP of Rainbow Papers; the resolution plan ignored them. The NCLAT (2019, in Tourism Finance Corporation v Rainbow Papers) had held the State was not a secured creditor. The Supreme Court held that s.48 of the Gujarat VAT Act, which creates a first charge on the dealer’s property for tax dues, makes the State a secured creditor; a resolution plan that does not provide for such dues as required by s.30(2) is liable to be rejected. The ruling was criticised for unsettling plan economics. In Paschimanchal Vidyut Vitran Nigam v Raman Ispat (2023), a larger bench, dealing with liquidation, held that s.53 overrides statutory charges and Government dues rank under s.53(1)(e), and confined Rainbow Papers to its facts. Treat the status of statutory charges as unsettled and answer on both lines.' },
  'cl-mobilox': { title: 'Mobilox Innovations Pvt Ltd v Kirusa Software Pvt Ltd', citation: 'Supreme Court, Civil Appeal No. 9405 of 2017, judgment of 21 September 2017', text: 'Kirusa, an operational creditor, sent a demand notice for unpaid invoices; Mobilox replied that there was a pre-existing dispute arising from breach of a non-disclosure agreement. The NCLAT held that a dispute must be pending in a suit or arbitration. The Supreme Court reversed: the definition of “dispute” in s.5(6) is inclusive, and the “and” between pending suit and arbitration is read disjunctively; a dispute raised earlier in correspondence suffices. At the admission stage the NCLT asks only whether there is a plausible contention that requires further investigation and that the dispute is not a patently feeble legal argument or an assertion of fact unsupported by evidence. It does not examine whether the defence is likely to succeed. As a real dispute existed, the application was rejected.' },
  'cl-innoventive': { title: 'Innoventive Industries Ltd v ICICI Bank', citation: 'Supreme Court, Civil Appeal Nos. 8337–8338 of 2017, judgment of 31 August 2017', text: 'ICICI Bank filed under s.7 against Innoventive, which pleaded that its liabilities were suspended by a Maharashtra Government notification under the Maharashtra Relief Undertakings (Special Provisions) Act, 1958. The Supreme Court held the State Act repugnant to the Code (Article 254): both provided for moratoriums and a plan under the Code would be directly hindered; the Code’s non-obstante clause in s.238, a later Parliamentary law on a Concurrent List subject, prevails. It also explained the scheme of s.7: once the NCLT is satisfied that a financial debt exists and is in default — even if part is disputed — the application must be admitted unless incomplete. Directors whose powers are suspended cannot appeal in the company’s name (followed in Radius Infratel v Union Bank, NCLAT).' },
  'cl-swiss': { title: 'Swiss Ribbons Pvt Ltd v Union of India', citation: 'Supreme Court, Writ Petition (Civil) No. 99 of 2018, judgment of 25 January 2019', text: 'Petitioners challenged several provisions of the Code under Article 14. The Court upheld the Code in full. It held that the Code’s primary aim is reorganisation in a time-bound manner and liquidation is a last resort; that financial and operational creditors are intelligibly different (financial creditors lend against time value, are involved in assessing viability and can restructure loans, while operational creditors deal in shorter transactions and are generally not able to judge viability), so different triggers and the exclusion of operational creditors from the CoC are valid; that s.12A withdrawal with 90% CoC approval is valid; that s.29A, which bars related parties and defaulters, is constitutional (a related party is ineligible only if connected to the business); and that a claim becomes a debt only when due and default arises when it is not paid. The Court also directed that NCLAT benches be set up across the country.' }
};

/* ───────────── Chapter 2 · Corporate Insolvency Resolution Process ───────────── */
LEARN.ibc['ibc-02'] = [
  {
    id: 'ibc-02-t01', title: 'The CIRP at a glance',
    key: 'The CIRP (ss.6–32A, CIRP Regulations 2016) starts when the NCLT admits an application by a financial creditor, operational creditor or the corporate debtor for a default of at least ₹1 crore; a moratorium follows, an insolvency professional takes over management, financial creditors form the CoC, resolution plans are invited and the CoC approves one by 66% for the NCLT to sanction — within 180 days, extendable once by 90, ordinarily within 330 days — failing which the debtor is liquidated.',
    body: [
      { type: 'table', label: 'Open-book flow', title: 'Stages of a CIRP with the governing provisions', rows: [
        ['Stage', 'Provision', 'Time (model, reg 40A)'],
        ['Application and admission', 'ss.7, 9, 10; Forms 1, 5, 6 of the AA Rules', 'Admission within 14 days of filing (directory)'],
        ['Moratorium, IRP appointed', 'ss.13, 14, 16', 'Insolvency commencement date (T)'],
        ['Public announcement (Form A)', 's.15; reg 6', 'Within 3 days of IRP appointment'],
        ['Claims', 'regs 7–12 (Forms B–F)', 'By T+14; late claims up to 90 days (reg 12(2))'],
        ['Verification of claims', 'reg 13', 'Within 7 days of the last date'],
        ['CoC constituted; report to NCLT', 's.21; reg 17(1)', 'Within 2 days of verification'],
        ['First CoC meeting; IRP confirmed or replaced', 's.22; reg 17(2)', 'Within 7 days of filing the report'],
        ['Two registered valuers', 'reg 27', 'Within 7 days of RP appointment, not later than T+47'],
        ['Information memorandum', 's.29; reg 36', 'Before plans are invited'],
        ['Invitation for EoI (Form G)', 's.25(2)(h); reg 36A', 'Not later than T+60'],
        ['Request for resolution plans, evaluation matrix', 'reg 36B', 'At least 30 days to submit plans'],
        ['CoC vote on plans', 's.30(4); reg 39', '66% of voting share'],
        ['Plan filed with NCLT (Form H) and approved', 'ss.30(6), 31', 'Within the CIRP period'],
        ['Extension', 's.12(2)', 'Once, up to 90 days, on CoC 66%'],
        ['Liquidation if no plan', 's.33', 'On expiry or rejection']
      ] },
      { type: 'tip', text: 'The model timeline in reg 40A is guidance — the binding outer limits are in the Code (s.12) and the individual regulations. When a question asks whether something was “late”, check the specific regulation, not the model timeline.' }
    ]
  },
  {
    id: 'ibc-02-t02', title: 'Application by a financial creditor (s.7) and the homebuyer threshold',
    key: 'A financial creditor, alone or jointly, may apply in Form 1 when a default has occurred — to it or to any other financial creditor of the debtor — attaching the record of default (from an information utility or other evidence) and the name and written consent of a proposed IRP; for allottees of a real-estate project and holders of securities or deposits, the 2020 proviso requires at least 100 of them or 10% of the class, whichever is less, to apply jointly.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '7(1)', name: 'Initiation by financial creditor', text: 'A financial creditor either by itself or jointly with other financial creditors, or any other person on behalf of the financial creditor as notified by the Central Government, may file an application for initiating corporate insolvency resolution process against a corporate debtor before the Adjudicating Authority when a default has occurred. Explanation: a default includes a default in respect of a financial debt owed not only to the applicant but to any other financial creditor of the corporate debtor. Provisos: for financial creditors under s.21(6A)(a) and (b) [securities and deposits], the application shall be filed jointly by not less than one hundred such creditors in the same class or not less than ten per cent of the total number in the same class, whichever is less; for allottees under a real estate project, jointly by not less than one hundred allottees under the same real estate project or not less than ten per cent of the total number of such allottees under the same project, whichever is less.' },
      { type: 'list', items: [
        'Documents (s.7(3)): record of default with an IU or other evidence specified; name of the proposed IRP; other information specified. Form 2 is the IRP’s written consent.',
        'Pending applications not meeting the 2020 threshold had to be modified within 30 days or stood withdrawn — upheld in Manish Kumar v Union of India (SC, 19 January 2021) as a reasonable filter against a single homebuyer stalling a project for everyone.',
        'An allottee who is himself a real-estate developer or who has bought for investment counts the same; but the threshold is per project, not across the developer’s projects.'
      ] },
      { type: 'h', text: 'Limitation' },
      { type: 'list', items: [
        'Section 238A applies the Limitation Act, 1963. A s.7 application falls under Article 137: three years from the date the right to apply accrues, i.e. the date of default (B.K. Educational Services v Parag Gupta, SC 2018).',
        'The date of NPA classification can be taken as the date of default where the application relies on it (Babulal Vardharji Gurjar v Veer Gurjar Aluminium, SC 2020).',
        'Acknowledgement under s.18 Limitation Act restarts the period: entries in the debtor’s signed balance sheet can be an acknowledgement (Asset Reconstruction Co v Bishal Jaiswal, SC 2021); a later decree or recovery certificate gives a fresh three years (Dena Bank v C. Shivakumar Reddy, SC 2021).',
        'Time spent in proceedings before a wrong forum may be excluded under s.14 Limitation Act (Sesh Nath Singh v Baidyabati Sheoraphuli Co-op Bank, SC 2021).'
      ] },
      { type: 'pyq', session: 'Dec 2024 / Dec 2025', marks: 5, q: 'A homebuyer whose flat was not delivered on the due date wants to start CIRP against the builder. What is his status and can he file alone? What is the minimum threshold of allottees?', a: [
        'Status: financial creditor — s.5(8)(f) with its Explanation (amounts raised from allottees have the commercial effect of borrowing); Pioneer Urban Land (SC 2019).',
        'Threshold: second proviso to s.7(1) — at least 100 allottees of the same project or 10% of its allottees, whichever is less; upheld in Manish Kumar (SC 2021).',
        'So he cannot file alone unless the project is small enough that he and others meet the lower of the two figures; and the default must exceed ₹1 crore (s.4).'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 8, q: 'Phoenix ARC filed under s.7 in April 2018 against a debtor declared NPA in November 2008. The debtor pleads limitation, says its balance sheets carried a caveat on the interest rate, and calls the Code a beneficial statute to be construed liberally. Advise.', a: [
        'Limitation: Article 137 — three years from default (B.K. Educational, SC 2018); NPA date may be the default date (Babulal Gurjar, SC 2020). Ten years later the application is barred unless saved.',
        'Acknowledgement: s.18 — a signed balance-sheet entry admitting liability can be an acknowledgement (Bishal Jaiswal, SC 2021); a caveat about the rate of interest does not negate admission of the debt, as the Explanation to s.18 says an acknowledgement may omit the exact amount. Each acknowledgement must be within the running period.',
        'Beneficial statute: the Code is not a recovery law and its purpose does not stretch limitation — limitation is applied as enacted (B.K. Educational; Babulal Gurjar).',
        'Dispute about the debt is no defence to a s.7 application once a debt and default are shown (see next topic).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t03', title: 'Admission or rejection of a s.7 application',
    key: 'Within 14 days the NCLT ascertains the existence of a default from the IU record or other evidence; if a default exists, the application is complete and no disciplinary proceeding is pending against the proposed IRP, it admits the application (s.7(5)(a)), otherwise it rejects it after giving seven days to cure defects; a dispute about the debt is no answer to a s.7 application, and once admitted the process is in rem — for all creditors.',
    body: [
      { type: 'list', items: [
        'Time limits of 14 days (s.7(4), s.9(5), s.10(4)) are directory; the seven-day period to cure defects is also directory, with reasons for delay (Surendra Trading Co v Juggilal Kamlapat Jute Mills, SC 2017).',
        'Discretion: Vidarbha Industries v Axis Bank (SC 2022) read “may admit” as discretionary; in review the Court confined that to its facts, and M. Suresh Kumar Reddy v Canara Bank (SC 2023) held that once debt and default are shown the NCLT must admit.',
        'No dispute defence: unlike operational creditors, a financial creditor need only prove default; a dispute about the amount or a counter-claim does not bar admission (Innoventive, SC 2017).',
        'Other creditors have no right to be heard at admission and cannot get an admission set aside on the ground that their own loans are not in default (June 2024 guideline answer).',
        'Directors whose powers are suspended cannot appeal in the company’s name; a shareholder or director may appeal in his own name (Innoventive; Radius Infratel v Union Bank, NCLAT).'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Promoters challenge the admission of a s.7 application on the ground that the existence of the financial debt was disputed. Is that a valid ground?', a: [
        'Section 7(5)(a) requires only that a default has occurred; s.7 has no equivalent of the “dispute” defence in s.9(5)(ii)(d).',
        'Innoventive (SC 2017) and Swiss Ribbons (SC 2019): the NCLT checks the record of default and evidence; it does not adjudicate disputes about the amount.',
        'Suresh Kumar Reddy (SC 2023): once debt and default are established, admission follows. The challenge fails unless the debt itself is shown not to exist or to be time-barred.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'After admission under s.7, another bank (not in default) appeals to the NCLAT to set aside admission; the IRP admitted only principal in the absence of proof of interest; a bank claims interest after the insolvency commencement date. Advise.', a: [
        'The appeal fails: a default to any financial creditor is enough (Explanation to s.7(1)); other creditors cannot resist admission.',
        'The IRP was right to admit only what is proved (regs 8, 13); the creditor may substantiate interest later.',
        'Claims are made as on the insolvency commencement date (reg 12, reg 13); interest after that date is not admissible.'
      ] }
    ]
  },
  {
    id: 'ibc-02-t04', title: 'Operational creditors: demand notice (s.8) and application (s.9)',
    key: 'An operational creditor must first deliver a demand notice (Form 3) or invoice (Form 4); the debtor has ten days to point out a pre-existing dispute or show payment, and only if it does neither may the creditor apply in Form 5 under s.9, which the NCLT must reject if a notice of dispute was received or there is a record of dispute with an IU.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '8(2)', name: 'Reply to demand notice', text: 'The corporate debtor shall, within a period of ten days of the receipt of the demand notice or copy of the invoice, bring to the notice of the operational creditor (a) existence of a dispute, if any, or record of the pendency of the suit or arbitration proceedings filed before the receipt of such notice or invoice in relation to such dispute; (b) the payment of unpaid operational debt by sending an attested copy of the record of electronic transfer or of encashment of a cheque.' },
      { type: 'list', items: [
        'Who may send the notice: the creditor or its authorised agent, including a lawyer — the Code says “deliver”, not “issue” (Macquarie Bank v Shilpi Cable Technologies, SC 2017).',
        'Section 9(3)(c) (certificate from the creditor’s bank that no payment was received) is directory, not a condition precedent (Macquarie).',
        'Application (s.9(3)): copy of invoice or demand notice; affidavit that no notice of dispute was received; bank certificate if available; IU record if any; optionally a proposed IRP.',
        'Admission (s.9(5)(i)): application complete; no payment; notice delivered; no notice of dispute and no dispute recorded with an IU; no disciplinary proceeding against a proposed IRP. Rejection (s.9(5)(ii)) mirrors these.',
        'Dispute test: plausible, genuine, existing before the notice (Mobilox, SC 2017; see Chapter 1).'
      ] },
      { type: 'tip', text: 'In s.9 answers the guideline answers usually check five things in order: (1) is it an operational debt (s.5(21)); (2) default ≥ ₹1 crore (s.4); (3) demand notice in Form 3/4 delivered; (4) ten days passed without payment or a notice of dispute (s.8(2)); (5) application complete with affidavit (s.9(3)). Use these as headings.' }
    ]
  },
  {
    id: 'ibc-02-t05', title: 'Initiation by the corporate debtor itself (s.10)',
    key: 'A corporate debtor that has committed a default may apply in Form 6 through a corporate applicant, with its books of account, a proposed IRP and, since 2020, a special resolution of shareholders (or resolution of three-fourths of partners); the NCLT admits or rejects within 14 days, and a debtor that has not defaulted cannot use s.10 to get a moratorium.',
    body: [
      { type: 'list', items: [
        'Corporate applicant (s.5(5)): the debtor; an authorised member or partner; a person managing its operations; or a person controlling its financial affairs.',
        'Documents (s.10(3)): books of account and other documents; proposed IRP (mandatory) with Form 2 consent; special resolution or partners’ resolution approving the filing.',
        'Admission (s.10(4)): admit if complete and no disciplinary proceeding against the proposed IRP; reject otherwise after seven days to cure.',
        'Section 11 bars: a debtor already in CIRP, within 12 months of a completed CIRP, in breach of a plan approved within 12 months, or in liquidation cannot apply — though it can still file against its own debtors.',
        'Section 65: initiating proceedings fraudulently or with malicious intent for a purpose other than resolution (e.g. to stall recovery) attracts a penalty of ₹1 lakh to ₹1 crore.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 3, q: 'A company that has not defaulted on its bank facility nevertheless wants to initiate CIRP against itself. Can it?', a: [
        'Section 10(1) is available only “where a corporate debtor has committed a default” — default is the trigger for every CIRP.',
        'Without a default of at least ₹1 crore (s.4) the application is not maintainable and will be rejected.',
        'Using the Code to obtain a moratorium without default would be a purpose other than resolution, exposing the applicant to s.65.'
      ] }
    ]
  },
  {
    id: 'ibc-02-t06', title: 'Suspension of initiation during COVID-19 (s.10A)',
    key: 'Section 10A, inserted from 5 June 2020, says no application under ss.7, 9 or 10 shall ever be filed for a default arising on or after 25 March 2020 for six months, extended to one year (up to 24 March 2021); defaults before 25 March 2020 are not covered, and s.66(3) bars wrongful-trading applications by the RP for defaults in that period.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '10A', name: 'Suspension of initiation of corporate insolvency resolution process', text: 'Notwithstanding anything contained in sections 7, 9 and 10, no application for initiation of corporate insolvency resolution process of a corporate debtor shall be filed, for any default arising on or after 25th March, 2020 for a period of six months or such further period, not exceeding one year from such date, as may be notified in this behalf. Provided that no application shall ever be filed for initiation of CIRP of a corporate debtor for the said default occurring during the said period. Explanation: this section shall not apply to any default committed under sections 7, 9 and 10 before 25th March, 2020.' },
      { type: 'list', items: [
        'Extensions: to 24 December 2020 and then to 24 March 2021 (the one-year maximum).',
        'Applications filed between 25 March 2020 and 5 June 2020 for defaults in that window are also barred (Ramesh Kymal v Siemens Gamesa Renewable Power, SC 2021).',
        'The debt itself survives: creditors can sue or use SARFAESI, but not the Code, for that default. A later default (after 24 March 2021) on the same facility can found an application.'
      ] },
      { type: 'pyq', session: 'Dec 2024', marks: 4, q: 'In the light of s.10A, what is the legal position if the corporate debtor defaulted between 1 February 2020 and 1 August 2020?', a: [
        'Split the period. Defaults from 1 February to 24 March 2020: the Explanation says s.10A does not apply — an application can be filed (subject to the ₹1 crore threshold applicable on the filing date).',
        'Defaults from 25 March to 1 August 2020: covered — no application under ss.7, 9 or 10 can ever be filed for them (proviso).',
        'Cite Ramesh Kymal (SC 2021); the creditor’s other remedies remain.'
      ] }
    ]
  },
  {
    id: 'ibc-02-t07', title: 'Withdrawal of an admitted application (s.12A)',
    key: 'After admission the applicant can withdraw only with the approval of 90% of the CoC’s voting share, by an application through the IRP or RP in Form FA (reg 30A); before the CoC is constituted, the application goes through the IRP to the NCLT without a CoC vote — and once the CoC exists, settlements must follow s.12A, not the NCLT’s or NCLAT’s inherent powers.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '12A', name: 'Withdrawal of application admitted under section 7, 9 or 10', text: 'The Adjudicating Authority may allow the withdrawal of application admitted under section 7 or section 9 or section 10, on an application made by the applicant with the approval of ninety per cent voting share of the committee of creditors, in such manner as may be specified.' },
      { type: 'list', items: [
        'Reg 30A: application in Form FA, with a bank guarantee towards estimated CIRP costs; before CoC constitution, the IRP submits it to the NCLT within three days; after constitution, the RP places it before the CoC and, if 90% approve, submits it to the NCLT within three days.',
        'If made after the Form G invitation for EoIs, the applicant must give reasons; the original bar on withdrawal after Form G was held directory (Brilliant Alloys v S. Rajagopal, SC 2018).',
        'Before CoC constitution no 90% vote is needed (Ashish Ispat v Primuss Pipes & Tubes, NCLAT; Swiss Ribbons, SC 2019).',
        'GLAS Trust Co v BYJU Raveendran (SC, 23 October 2024): the NCLAT could not use its inherent powers (rule 11) to approve a settlement and close the CIRP; withdrawal after admission must follow s.12A and reg 30A; CIRP is a collective proceeding.',
        'Upheld as constitutional in Swiss Ribbons: the 90% figure ensures creditors as a body agree that resolution is no longer needed.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'Can an admitted application under ss.7, 9 or 10 be withdrawn after admission but before constitution of the CoC? Explain with case law.', a: [
        'Section 12A and reg 30A(1)(a): yes, on the applicant’s application through the IRP, without any CoC vote because no CoC exists.',
        'Swiss Ribbons (SC 2019) and Ashish Ispat (NCLAT): the 90% requirement applies only after the CoC is constituted.',
        'The NCLT decides by order; after constitution the 90% route is mandatory (GLAS Trust v Byju’s, SC 2024).'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'After an applicant withdraws a CIRP application, can another creditor start fresh proceedings against the same debtor?', a: [
        'Yes. Withdrawal under s.12A settles the applicant’s case; it does not discharge the debtor’s defaults to others.',
        'Section 11 lists who cannot apply — a debtor after withdrawal is not among them, and creditors are not barred.',
        'Another creditor may file its own s.7 or s.9 application on its own default, subject to limitation and the ₹1 crore threshold; the earlier withdrawal is not res judicata against it.'
      ] }
    ]
  },
  {
    id: 'ibc-02-t08', title: 'Time limit for completion (s.12) and exclusion of time',
    key: 'The CIRP must be completed within 180 days of the insolvency commencement date, extendable once by up to 90 days if the CoC resolves by 66% and the NCLT is satisfied (s.12(2)–(3)); since 2019 it must be completed within 330 days including litigation, but the Supreme Court struck down the word “mandatorily”, so the NCLT can extend beyond 330 days in exceptional cases where the delay is attributable to the tribunal.',
    body: [
      { type: 'list', items: [
        'Third proviso to s.12(3): CIRPs pending on the 2019 amendment that had crossed 330 days were to be completed within 90 days of the amendment (16 August 2019).',
        'Committee of Creditors of Essar Steel v Satish Kumar Gupta (SC, 15 November 2019): the 330-day limit is the general rule, but “mandatorily” was struck down as manifestly arbitrary — a litigant cannot be punished for the tribunal’s delay. Earlier, in ArcelorMittal (SC 2018), the Court had treated 270 days as mandatory.',
        'Exclusion: periods lost to court stays, delay in the IRP taking charge, orders reserved, or set-aside-and-restored orders may be excluded (Quinn Logistics, NCLAT 2018; Arcelormittal).',
        'Model timeline: reg 40A; COVID lockdown period excluded by reg 40C (20 April 2020).',
        'Whispering Tower Flat Owner Welfare Association v Abhay Narayan Manudhane (NCLAT): extension granted beyond 730 days for project-wise resolution of a real-estate debtor because resolution, not liquidation, is the object.'
      ] },
      { type: 'pyq', session: 'Dec 2024', marks: 2, q: 'Within what period must the CIRP be completed, and can it be extended?', a: [
        '180 days from the insolvency commencement date (s.12(1)).',
        'One extension of up to 90 days on a CoC resolution passed by 66% voting share, applied for by the RP (s.12(2)–(3)).',
        'Outer limit 330 days including litigation; not absolute after Essar Steel (SC 2019).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t09', title: 'Admission order, public announcement and claims',
    key: 'On admission the NCLT declares the moratorium, directs a public announcement and appoints the IRP (s.13); the IRP publishes Form A within three days in an English and a regional newspaper and on the debtor’s and IBBI’s websites, calling for claims within 14 days of his appointment (s.15, reg 6); claims are filed in Forms B to F as on the insolvency commencement date and verified within seven days (regs 7–14).',
    body: [
      { type: 'table', title: 'Claim forms in CIRP', rows: [
        ['Creditor', 'Form', 'Regulation'],
        ['Operational creditor (not workman/employee)', 'Form B', 'reg 7'],
        ['Financial creditor', 'Form C (electronic)', 'reg 8'],
        ['Financial creditor in a class (homebuyers, depositors)', 'Form CA', 'reg 8A'],
        ['Workman or employee', 'Form D', 'reg 9'],
        ['Authorised representative of workmen/employees', 'Form E', 'reg 9'],
        ['Other creditors', 'Form F', 'reg 9A']
      ] },
      { type: 'list', items: [
        'Form A contents (s.15(1)): name and address of the debtor; registering authority; last date for claims; details of the IRP; penalties for false or misleading claims; date the CIRP ends.',
        'Proof: IU records or other documents — contracts, invoices, financial statements, court orders (regs 7–9).',
        'Late claims: a creditor who misses the date may file within 90 days of the insolvency commencement date (reg 12(2)); later claims are governed by reg 12 as amended in 2022–2023 — check the current text before answering.',
        'Verification within seven days of the last date; the list of creditors is filed with the NCLT, displayed on the website and updated (reg 13). Where the amount is uncertain, the IRP/RP makes a best estimate (reg 14). Foreign-currency claims are converted at the RBI reference rate on the insolvency commencement date (reg 15).',
        'The IRP/RP is a facilitator: he collates and verifies; he cannot adjudicate disputed claims, which go to the NCLT under s.60(5).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t10', title: 'Moratorium (s.14): what it bars and what it does not',
    key: 'From the insolvency commencement date until the plan is approved or liquidation is ordered, s.14(1) prohibits suits and proceedings against the corporate debtor (including execution and arbitration), transfer of its assets, enforcement of security (including under SARFAESI) and recovery of property it occupies; essential and critical supplies continue, government licences cannot be cancelled for insolvency if current dues are paid, and the moratorium does not protect sureties or notified financial transactions (s.14(3)).',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '14(1)', name: 'Moratorium', text: 'On the insolvency commencement date, the Adjudicating Authority shall by order declare moratorium for prohibiting all of the following: (a) the institution of suits or continuation of pending suits or proceedings against the corporate debtor including execution of any judgment, decree or order in any court of law, tribunal, arbitration panel or other authority; (b) transferring, encumbering, alienating or disposing of by the corporate debtor any of its assets or any legal right or beneficial interest therein; (c) any action to foreclose, recover or enforce any security interest created by the corporate debtor in respect of its property including any action under the SARFAESI Act, 2002; (d) the recovery of any property by an owner or lessor where such property is occupied by or in the possession of the corporate debtor. Explanation: a licence, permit, registration, quota, concession, clearance or similar grant given by the Central or State Government, local authority, sectoral regulator or any other authority shall not be suspended or terminated on the grounds of insolvency, subject to the condition that there is no default in payment of current dues arising for the use or continuation of the licence or similar grant during the moratorium period.' },
      { type: 'list', items: [
        's.14(2): supply of essential goods or services (electricity, water, telecommunication, IT — reg 32) not to be terminated or interrupted during the moratorium.',
        's.14(2A) (2020): if the IRP/RP considers a supply critical to preserving value and running the debtor as a going concern, it shall not be terminated, except for non-payment during the moratorium.',
        's.14(3): the moratorium does not apply to (a) transactions, agreements or arrangements notified by the Central Government in consultation with a financial sector regulator; (b) a surety in a contract of guarantee to a corporate debtor.',
        's.14(4): it lasts until the NCLT approves a plan under s.31(1) or passes a liquidation order under s.33.',
        'Proceedings by the debtor (its own suits, arbitrations, counter-claims as claimant) are not barred; only those against it.'
      ] },
      { type: 'caselaw', text: 'P. Mohanraj v Shah Brothers Ispat (SC, 1 March 2021): proceedings under ss.138/141 Negotiable Instruments Act are “proceedings” covered by s.14(1)(a) against the corporate debtor — they are quasi-criminal, compensatory in nature and essentially a means of recovery; but the moratorium does not protect the directors or persons in charge, who can still be prosecuted.', ref: 'cl-mohanraj' },
      { type: 'list', items: [
        'Landlords cannot adjust security deposits or maintenance advances after commencement (Nimitaya Infotech v Cox & Kings, NCLAT).',
        'A performance bank guarantee can be invoked — it is not a security interest (Indian Overseas Bank v Arvind Kumar, NCLAT 2020).',
        'Termination of a contract solely because of insolvency may be restrained under s.60(5)(c) where the contract is central to the going concern (GUVNL v Amit Gupta, SC 2021).',
        'Public-law decisions (e.g. cancellation of a mining lease) are outside the moratorium and outside the NCLT’s jurisdiction (Embassy Property, SC 2019).'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 10, q: 'A cheque issued by the corporate debtor bounced and a s.138 complaint is pending; the company is admitted into CIRP. (i) What is the purpose of the moratorium and how did the SC apply it to s.138? (ii) Why did it treat s.138 proceedings as covered? (iii) Would the moratorium protect a personal guarantor whose cheque bounced? (iv) Are arbitrations covered?', a: [
        'Purpose: a calm period to keep the debtor’s assets together and maximise value while resolution is attempted (Swiss Ribbons; P. Mohanraj).',
        'P. Mohanraj (SC 2021): s.138 proceedings against the company are covered by s.14(1)(a) because they are quasi-criminal and compensatory, aimed at recovery; continuing them would defeat the moratorium. Directors can still be proceeded against.',
        'Personal guarantor: no — s.14(3)(b) excludes sureties; a guarantor gets an interim moratorium only in his own Part III proceedings (s.96).',
        'Arbitration: s.14(1)(a) expressly includes proceedings before an arbitration panel and execution of awards against the debtor; arbitrations initiated by the debtor may continue.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: 'The NCLT directed the RP to pay lease premium and lease rent to the City Development Authority (CDA) within six months or treat it as CIRP costs under reg 31, relying on the Explanation to s.14(1). Was the Explanation correctly applied?', a: [
        'Section 14(1)(d) bars the lessor from recovering property occupied by the debtor; the Explanation protects government grants (licence, lease, concession) from termination on insolvency — but only if current dues during the moratorium are paid.',
        'So dues for the period during the moratorium are payable as CIRP costs (s.5(13); reg 31) to keep the lease alive; dues for the period before commencement are pre-CIRP claims to be filed and dealt with in the plan, not paid out as costs.',
        'Hence the direction is correct for current lease rent; to the extent it covers pre-commencement premium, it treats an old claim as a cost and is open to challenge.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 4, q: '“The moratorium isn’t absolute.” Explain.', a: [
        'Exceptions in s.14(3): notified financial-sector transactions; sureties.',
        'Supplies continue but must be paid for during the moratorium (s.14(2), (2A)); licences continue only if current dues are paid (Explanation).',
        'Not covered: proceedings by the debtor, criminal prosecution of directors (P. Mohanraj), performance guarantees, public-law actions (Embassy Property), assets not owned by the debtor (s.18 Explanation).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t11', title: 'The interim resolution professional (ss.16–20)',
    key: 'The NCLT appoints the IRP on the insolvency commencement date — the person proposed by the applicant or, failing that, one recommended by the IBBI within ten days (s.16); management vests in him and the board is suspended (s.17); he collects information, receives claims, constitutes the CoC and takes custody of assets (s.18); personnel must cooperate (s.19); and he must make every endeavour to preserve value and run the debtor as a going concern (s.20).',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '20', name: 'Management of operations of corporate debtor as going concern', text: '(1) The interim resolution professional shall make every endeavour to protect and preserve the value of the property of the corporate debtor and manage the operations of the corporate debtor as a going concern. (2) For the purposes of sub-section (1), the IRP shall have the authority (a) to appoint accountants, legal or other professionals as may be necessary; (b) to enter into contracts on behalf of the corporate debtor or to amend or modify the contracts or transactions which were entered into before the commencement of CIRP; (c) to raise interim finance provided that no security interest shall be created over any encumbered property of the corporate debtor without the prior consent of the creditors whose debt is secured over such encumbered property — such consent not being required where the value of the property is not less than twice the amount of the debt; (d) to issue instructions to personnel of the corporate debtor as may be necessary for keeping it a going concern; and (e) to take all such actions as are necessary to keep the corporate debtor as a going concern.' },
      { type: 'list', items: [
        's.17: from the IRP’s appointment the board or partners are suspended and their powers vest in him; officers report to him; banks act on his instructions on the debtor’s accounts; he is responsible for compliance with laws.',
        's.18 duties: collect information on business, finances and operations; receive and collate claims; constitute the CoC; monitor assets and manage operations until the RP is appointed; file information with an IU; take control and custody of assets owned by the debtor as recorded in its balance sheet or other records. Explanation: “assets” excludes assets owned by third parties in the debtor’s possession (trust, bailment, contract), and assets of any Indian or foreign subsidiary.',
        's.19: personnel, promoters and others must assist; on non-cooperation the IRP applies to the NCLT for directions (s.19(3)).',
        'Fees: fixed by the applicant and ratified by the CoC (reg 33); the IRP continues until the RP is appointed (s.16(5)).',
        'Regulation 4 (FIRP) and reg 4 (CIRP): the IRP may access books and records held with depositories, professional advisers, IUs, registries, members and contractual counterparties.'
      ] },
      { type: 'pyq', session: 'Dec 2024', marks: 4, q: 'What endeavours must the IRP make and what authority does he have to protect the debtor’s property and run it as a going concern?', a: [
        'Quote s.20(1) — every endeavour to protect and preserve value and manage as a going concern.',
        'List the powers in s.20(2)(a)–(e), noting the limit on security over encumbered property without the secured creditor’s consent.',
        'Link with s.17 (management vests), s.18(f) (custody of assets) and s.19 (cooperation).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t12', title: 'The resolution professional and actions needing CoC approval (ss.22–28)',
    key: 'At its first meeting, within seven days of its constitution, the CoC by 66% either confirms the IRP as RP or replaces him (s.22), and it may replace the RP at any time by 66% (s.27); the RP conducts the CIRP and manages the debtor (s.23), with the duties in s.25 — preserve assets, represent the debtor, raise interim finance with approval, appoint advisers, maintain the list of claims, convene meetings, prepare the information memorandum, invite plans and file avoidance applications — and needs 66% prior CoC approval for the major actions in s.28.',
    body: [
      { type: 'list', items: [
        'RP’s duties (s.25(2)): (a) take custody of assets including business records; (b) represent and act for the debtor with third parties and in proceedings; (c) raise interim finance subject to CoC approval under s.28; (d) appoint accountants, legal and other professionals; (e) maintain an updated list of claims; (f) convene and attend all CoC meetings; (g) prepare the information memorandum; (h) invite prospective resolution applicants who fulfil criteria laid down with CoC approval; (i) present all resolution plans at CoC meetings; (j) file applications for avoidance of transactions; (k) other actions specified.',
        'Section 23: the RP manages the debtor during the CIRP and continues, after the CIRP period, until a plan is approved or the liquidator is appointed.'
      ] },
      { type: 'table', title: 'Section 28: actions that need prior approval of 66% of the CoC', rows: [
        ['Clause', 'Action'],
        ['(a)', 'Raise interim finance beyond the amount decided by the CoC'],
        ['(b)', 'Create any security interest over the debtor’s assets'],
        ['(c)', 'Change the capital structure, including issue of securities, buy-back, redemption'],
        ['(d)', 'Record any change in ownership interest'],
        ['(e)', 'Give instructions to banks for debits beyond the CoC’s limit'],
        ['(f)', 'Undertake related-party transactions'],
        ['(g)', 'Amend constitutional documents'],
        ['(h)', 'Delegate authority to any other person'],
        ['(i)', 'Dispose of or permit disposal of shares of shareholders or record such transfer'],
        ['(j)', 'Change management or the debtor’s subsidiary'],
        ['(k)', 'Transfer rights or financial debts or operational contracts otherwise than in the ordinary course'],
        ['(l)', 'Make changes in appointment or terms of contract of personnel'],
        ['(m)', 'Change the appointment or terms of statutory auditors or internal auditors']
      ] },
      { type: 'list', items: [
        'Acts without approval are void (s.28(4)); the CoC may report the RP to the IBBI (s.28(5)).',
        'Removal of an RP is also within the NCLT’s power for reasons and after hearing (see Padamchand Jain v SBI, NCLAT, Chapter 5).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t13', title: 'Constitution of the committee of creditors (s.21) and related parties',
    key: 'The CoC comprises all financial creditors of the corporate debtor except related parties, which have no right of representation, participation or voting (proviso to s.21(2)), unless they are regulated lenders that became related only by converting or substituting debt into equity; classes of creditors such as homebuyers act through an authorised representative (ss.21(6A), 25A); if there are no unrelated financial creditors, reg 16 builds the CoC from the 18 largest operational creditors plus one workmen’s and one employees’ representative.',
    body: [
      { type: 'list', items: [
        'Voting share (s.5(28)): proportion of the financial debt owed to a creditor to the total financial debt owed by the debtor.',
        'A financial creditor that is also an operational creditor votes only to the extent of its financial debt (s.21(5)).',
        'Consortium or syndicate lenders: each lender is a member (s.21(6)); a trustee or agent acts for debenture holders (s.21(6A)(a)).',
        'Phoenix ARC v Spade Financial Services (SC, 2021): a creditor that ceased to be a related party just before the CIRP in order to dodge the proviso, or whose transaction was collusive, is excluded; the test looks at substance at the time of the CIRP.',
        'Section 21(8): decisions of the CoC are by not less than 51% voting share unless the Code requires more.',
        'Reg 16 (OC-only CoC): 18 largest operational creditors by value (all, if fewer), one representative elected by workmen and one by employees (other than those already included); voting share by debt.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'Ram, a suspended director, and Sham are both related-party unsecured financial creditors. The IRP sent notice of the CoC meeting to Ram but not to Sham. Sham protests. Advise.', a: [
        'Proviso to s.21(2): a related-party financial creditor has no right of representation, participation or voting in CoC meetings — so Sham, as a creditor, is not entitled to notice.',
        'Section 24(3)(b): notice must go to members of the suspended board — Ram receives it as a suspended director, not as a creditor.',
        'Section 24(4): directors may attend but have no vote. Sham’s representation fails (June 2024 guideline answer).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t14', title: 'CoC meetings, voting and authorised representatives (s.24, s.25A, regs 18–26)',
    key: 'The RP convenes CoC meetings, and must convene one on a request by 33% of voting rights; notice of at least five days (reducible to 24 hours, or 48 hours where there is an authorised representative) goes to CoC members, suspended directors and operational creditors whose dues are at least 10% of the debt; quorum is 33%; minutes go out within 48 hours with electronic voting; ordinary decisions need 51%, major ones 66% and withdrawal 90%; an authorised representative votes for a class as more than 50% of those voting instruct.',
    body: [
      { type: 'table', label: 'Voting thresholds', title: 'How much of the CoC’s voting share each decision needs', rows: [
        ['Decision', 'Threshold', 'Provision'],
        ['Routine decisions', '51%', 's.21(8)'],
        ['Confirm or replace IRP / replace RP', '66%', 'ss.22(2), 27(2)'],
        ['Extend CIRP beyond 180 days', '66%', 's.12(2)'],
        ['Actions under s.28', '66%', 's.28(3)'],
        ['Approve resolution plan', '66%', 's.30(4)'],
        ['Liquidate before a plan is approved', '66%', 's.33(2)'],
        ['Withdraw the CIRP', '90%', 's.12A'],
        ['Extend fast-track CIRP', '75%', 's.56(2)'],
        ['Requisition a meeting; quorum', '33%', 'regs 18, 22']
      ] },
      { type: 'list', items: [
        'Participants (s.24(3)): CoC members (and authorised representatives); members of the suspended board or partners; operational creditors or their representative if their aggregate dues are not less than 10% of the debt — the last two attend without a vote.',
        'Notice (reg 19–21): date, time, venue, video-conferencing option, agenda, copies of documents, and that electronic voting will be available; service by electronic means (reg 20).',
        'Quorum (reg 22): 33% of voting rights present; otherwise adjourned to the same time next day (reg 22(3)).',
        'Minutes and voting (regs 24–26): RP records, circulates within 48 hours, and voting by electronic means stays open for at least 24 hours (members may vote electronically even if absent).',
        'Authorised representative (s.25A): attends and votes for the class; must vote as instructed; since 2020 (s.25A(3A)) casts the class’s vote on the decision of more than 50% of the voting share of those in the class who have voted; reg 16A sets windows for instructions.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: 'Explain the rights and duties of the authorised representative of financial creditors under s.25A.', a: [
        'Right to participate and vote in CoC meetings on behalf of the financial creditors he represents (s.25A(1)).',
        'Duty to act on prior voting instructions obtained by electronic means; to circulate agenda and minutes (s.25A(2)–(3); reg 16A).',
        'For a class (homebuyers, depositors): vote on the decision of more than 50% of the voting share of those who voted (s.25A(3A), inserted 2020; upheld in Manish Kumar, SC 2021); fees as specified.'
      ] }
    ]
  },
  {
    id: 'ibc-02-t15', title: 'Information memorandum and valuation (s.29; regs 27, 35, 36)',
    key: 'The RP prepares an information memorandum on the debtor’s assets, liabilities, financial position and other material facts (s.29, reg 36) and shares it with applicants who give a confidentiality undertaking; two registered valuers appointed within seven days of the RP’s appointment, and not later than the 47th day, estimate fair value and liquidation value (reg 27, 35), and a third may be appointed for an asset class if the estimates differ significantly or the CoC proposes it.',
    body: [
      { type: 'list', items: [
        'IM contents (reg 36(2)): assets and liabilities with valuation; latest annual financial statements and audited statements for two years; list of creditors with amounts and security; related parties; material litigation and investigations; workforce; other information the CoC needs.',
        'Persons barred as valuers (reg 27): relatives of the RP; related parties of the debtor; auditors of the debtor in the five years before commencement; partners or directors of the RP’s insolvency professional entity.',
        'Fair value (reg 2(1)(hb)): estimated realisable value on the commencement date in an arm’s-length sale between willing parties. Liquidation value (reg 2(1)(k)): estimated realisable value if the debtor were liquidated on that date.',
        'Reg 35: the values are the average of the two estimates for each asset class; the RP gives them to CoC members after receiving plans, on a confidentiality undertaking; they are not disclosed to applicants.',
        'Third valuer (reg 35(1)(b)): where the two estimates of value in an asset class are significantly different, or on the CoC’s proposal, the RP may appoint a third registered valuer for that class; the average of the two closest estimates is taken.'
      ] },
      { type: 'pyq', session: 'Dec 2024', marks: 6, q: 'Explain the provisions on appointment of valuers, how many are needed, and when a third valuer can be appointed.', a: [
        'Reg 27: the RP appoints two registered valuers within seven days of his appointment, not later than the 47th day from commencement; list the four disqualified categories.',
        'Reg 35: each submits fair value and liquidation value per internationally accepted standards after physical verification; the average is taken.',
        'Third valuer: if the two estimates in an asset class are significantly different, or the CoC proposes one (reg 35(1)(b)).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t16', title: 'Inviting plans: Form G, eligibility and s.29A',
    key: 'With the CoC’s approval of eligibility criteria the RP publishes Form G by the 60th day, issues provisional and final lists of prospective resolution applicants, and sends them the information memorandum, evaluation matrix and request for resolution plans (regs 36A, 36B); no person caught by s.29A — undischarged insolvents, wilful defaulters, holders of NPAs over a year old who have not cleared overdues, disqualified directors, persons barred by SEBI, persons connected with avoidable transactions, unenforced guarantors and their connected persons — may submit a plan.',
    body: [
      { type: 'table', label: 'Section 29A', title: 'Who cannot be a resolution applicant', rows: [
        ['Clause', 'Bar (applies to the person or anyone acting jointly or in concert)'],
        ['(a)', 'Undischarged insolvent'],
        ['(b)', 'Wilful defaulter under RBI guidelines'],
        ['(c)', 'Account classified NPA for a year or more, unless all overdue amounts with interest are paid before the plan is submitted (exemption for financial entities and for MSMEs under s.240A)'],
        ['(d)', 'Convicted of an offence punishable with two years or more under a Twelfth Schedule Act, or seven years or more under any law — until two years after release'],
        ['(e)', 'Disqualified to act as a director under the Companies Act'],
        ['(f)', 'Prohibited by SEBI from trading or accessing securities markets'],
        ['(g)', 'Promoter or in management of a debtor where a preferential, undervalued, extortionate or fraudulent transaction took place and the NCLT has passed an order'],
        ['(h)', 'Executed a guarantee for a debtor in CIRP or liquidation that has been invoked and remains unpaid'],
        ['(i)', 'Subject to any of the above disabilities under a foreign law'],
        ['(j)', 'Connected person (promoter, management, holding/subsidiary/associate, related party) of anyone above']
      ] },
      { type: 'list', items: [
        'MSMEs (s.240A): clauses (c) and (h) do not apply to resolution applicants for MSME debtors — so promoters may bid unless otherwise barred.',
        'Eligibility attaches when the plan is submitted, not earlier (ArcelorMittal India v Satish Kumar Gupta, SC 2018), and the CoC can examine the “connected person” chain.',
        'The RP may require an affidavit of eligibility (s.30(1)); a false affidavit is an offence.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: 'Two resolution plans were received — one from a company and one from an individual. Examine the validity of each.', a: [
        'Check each applicant against s.29A clause by clause, including persons acting in concert and connected persons (s.29A(j)).',
        'Check that the plan meets s.30(2) and reg 38 and was submitted within the RFRP period with the required affidavit and performance security.',
        'Conclude which plan the RP can place before the CoC; an ineligible plan cannot be considered even if commercially better (ArcelorMittal, SC 2018).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t17', title: 'Contents and approval of the resolution plan (s.30, reg 38–39)',
    key: 'A plan must pay CIRP costs first, give operational creditors at least the higher of their liquidation entitlement and what they would get if the plan value were distributed under s.53, give dissenting financial creditors at least their liquidation entitlement, provide for management, implementation and supervision, and comply with law; under reg 38 it must also address the cause of default and be feasible and viable; the CoC approves by 66%, and its commercial wisdom is not open to judicial review beyond these legal checks.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '30(2)', name: 'Examination of resolution plan by the resolution professional', text: 'The resolution professional shall examine each resolution plan received by him to confirm that each resolution plan (a) provides for the payment of insolvency resolution process costs in a manner specified by the Board in priority to the payment of other debts of the corporate debtor; (b) provides for the payment of debts of operational creditors in such manner as may be specified by the Board which shall not be less than the higher of (i) the amount to be paid to such creditors in the event of a liquidation under section 53; or (ii) the amount that would have been paid to such creditors if the amount to be distributed under the resolution plan had been distributed in accordance with the order of priority in section 53(1), and for the payment of debts of financial creditors who do not vote in favour of the resolution plan, in such manner as may be specified by the Board, which shall not be less than the amount to be paid to such creditors in accordance with section 53(1) in the event of a liquidation; (c) provides for the management of the affairs of the corporate debtor after approval; (d) the implementation and supervision of the resolution plan; (e) does not contravene any of the provisions of the law for the time being in force; (f) conforms to such other requirements as may be specified by the Board.' },
      { type: 'list', items: [
        'Reg 38(1A): how the plan deals with the interests of all stakeholders, including financial and operational creditors.',
        'Reg 38(1B): the applicant’s history of implementing earlier plans.',
        'Reg 38(2): term and implementation schedule; management and control during the term; adequate means for supervision.',
        'Reg 38(3): the plan must show that it addresses the cause of default; is feasible and viable; has provisions for effective implementation; provides for approvals and their timeline; and the applicant can implement it.',
        'Reg 39: plans with an affidavit of eligibility; RP places compliant plans before the CoC; CoC evaluates on the matrix, may vote on several plans at once (Jaypee Kensington, SC 2021), and may approve plans for parts of the business; performance security is required; Form H compliance certificate goes with the plan to the NCLT.',
        'Dissenting financial creditors must be paid in money, not in kind, and in priority to assenting creditors (Jaypee Kensington; reg 38(1)(b)).'
      ] },
      { type: 'caselaw', text: 'Commercial wisdom: K. Sashidhar v Indian Overseas Bank (SC 2019) and Essar Steel (SC 2019): the CoC’s decision to approve or reject a plan, and how it distributes value among creditors, is not justiciable; the NCLT checks only compliance with s.30(2) and that the CoC considered the going concern and interests of all stakeholders. Ramkrishna Forgings v Ravindra Loonkar (SC, 21 November 2023): the NCLT cannot sit in appeal over a plan approved by the CoC (there by about 88%) or delay approval by re-examining its commercial terms.', ref: 'cl-essar' },
      { type: 'caselaw', text: 'Ebix Singapore v Committee of Creditors of Educomp Solutions (SC, 13 September 2021): once the CoC has approved a plan and it is submitted to the NCLT, the resolution applicant cannot withdraw or modify it; there is no provision for withdrawal, and allowing it would destroy the certainty of the process.', ref: 'cl-ebix' },
      { type: 'pyq', session: 'Dec 2024', marks: 2, q: 'The resolution plan was approved by 88% votes. What is the minimum vote required and who may vote?', a: [
        '66% of the voting share of the CoC (s.30(4)), reduced from 75% in 2018.',
        'Voters: financial creditors in the CoC other than related parties (proviso to s.21(2)), each in proportion to its admitted financial debt; authorised representatives for classes (s.25A).',
        'Operational creditors and directors may attend if eligible but do not vote.'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 5, q: 'Can a resolution professional withdraw or modify a successful resolution plan submitted to the Adjudicating Authority? Cite the regulations and case law.', a: [
        'The RP has no power to alter a plan approved by the CoC; under s.30(6) he only submits it with the compliance certificate (Form H, reg 39(4)).',
        'Ebix Singapore (SC 2021): once submitted, neither the resolution applicant nor anyone else can unilaterally withdraw or modify it; Kundan Care Products v Amit Gupta (NCLAT 2020) to the same effect.',
        'The NCLT may only approve or reject (s.31) or send it back to the CoC for reconsideration on legal grounds; any change must come through the CoC, before NCLT approval.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Explain the important requirements a resolution plan submitted by a prospective resolution applicant must satisfy.', a: [
        'Mandatory contents under s.30(2)(a)–(f).',
        'Reg 38(1), (1A), (1B), (2), (3): payments to dissenting creditors in priority, stakeholder statement, implementation history, term and schedule, management and supervision, cause of default, feasibility and viability, approvals and capability.',
        'Eligibility under s.29A with affidavit; performance security; approval by 66% of the CoC.'
      ] }
    ]
  },
  {
    id: 'ibc-02-t18', title: 'NCLT approval, clean slate, appeals and failed plans (ss.31–32A)',
    key: 'If the NCLT is satisfied that the CoC-approved plan meets s.30(2) and has effective implementation provisions, it approves it, binding the debtor, its employees, members, creditors — including governments and statutory authorities — guarantors and other stakeholders (s.31(1)); claims not in the plan stand extinguished (Ghanashyam Mishra, 2021); appeals lie to the NCLAT on the limited grounds in s.61(3); s.32A protects the debtor and its assets from liability for pre-CIRP offences once control passes to an unconnected new owner.',
    body: [
      { type: 'list', items: [
        's.31(2): if the plan does not meet the requirements, the NCLT rejects it — and may order liquidation (s.33(1)(b)).',
        's.31(3): on approval the moratorium ends and the RP hands records to the resolution applicant or monitoring agency.',
        's.31(4): statutory approvals must be obtained within one year of approval (or a longer period in the plan); a combination needing CCI approval must get it before the CoC approves the plan.',
        'Appeal (s.61(3)): plan contravenes law; material irregularity by the RP; operational creditors’ debts not provided for as required; CIRP costs not provided for in priority; plan does not meet other IBBI criteria. Within 30 days, extendable by 15 (s.61(2)); further to the Supreme Court within 45 days on a question of law (s.62).',
        's.32A (2019): the debtor is not liable for offences committed before commencement, and its property cannot be attached, once the plan results in a change of management or control to persons not connected with the offence; the individuals responsible remain liable. Upheld in Manish Kumar (SC 2021).',
        'Contravention of an approved plan: any affected person may apply under s.33(3) for liquidation; s.74(3) punishes knowing contravention.'
      ] },
      { type: 'caselaw', text: 'Ghanashyam Mishra and Sons v Edelweiss ARC (SC, 13 April 2021): once a plan is approved, claims not in it — including statutory dues of central and state governments and local authorities — stand extinguished; the 2019 amendment to s.31 is clarificatory and applies from the start; a successful applicant takes over on a clean slate without “surprise” claims.', ref: 'cl-ghanashyam' },
      { type: 'caselaw', text: 'State Bank of India v Consortium of Mr Murari Lal Jalan and Mr Florian Fritsch (SC, 7 November 2024): the Jet Airways resolution applicant had not paid even the first tranche five years after approval; the NCLAT had allowed adjustment of the ₹150 crore performance bank guarantee against that tranche. Using Article 142, the Court set aside the NCLAT order, forfeited the guarantee and directed liquidation of Jet Airways, and called for systemic reform: filling NCLT/NCLAT vacancies and infrastructure, strict timelines for approval and implementation, monitoring of plan implementation, and lenders and tribunals acting promptly.', ref: 'cl-jet' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'How did the Supreme Court use Article 142 to order liquidation in SBI v Consortium of Murari Lal Jalan and Florian Fritsch, and what systemic reforms did it suggest?', a: [
        'Facts: plan approved in 2021; applicant failed to pay the upfront amount; NCLAT allowed the PBG to be adjusted.',
        'Holding: under Article 142, to do complete justice, the Court ordered liquidation rather than let an unimplementable plan drift, and forfeited the PBG — the plan had failed and the CIRP period was long exhausted.',
        'Reforms: timely approval and implementation, strict adherence to timelines, strengthening NCLT/NCLAT capacity, and treating an approved plan as binding on the applicant.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 3, q: 'Does the NCLT have power to review its own order approving a plan or admitting an application?', a: [
        'The Code gives no general power of review; the remedy is appeal under s.61.',
        'Rule 11, NCLT Rules 2016 (inherent powers) cannot be used to rewrite a final order; the tribunal may recall an order only for fraud or a procedural defect, such as an order obtained by suppressing facts.',
        'Corrections of clerical errors are allowed (rule 154).'
      ] }
    ]
  },
  {
    id: 'ibc-02-t19', title: 'Open-book kit: Chapter 2',
    key: 'A one-page finder for the CIRP: the sections and regulations to open for each step, the numbers most often tested, the cases to cite against each issue, and the past questions from this chapter.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Code', 'CIRP Regulations / Rules'],
        ['Who can file; forms', 'ss.6, 7, 9, 10', 'AA Rules: Forms 1 (FC), 2 (IRP consent), 3/4 (demand notice), 5 (OC), 6 (CD)'],
        ['Homebuyers / class threshold', 's.7(1) provisos', '—'],
        ['Demand notice and dispute', 'ss.8, 5(6)', '—'],
        ['COVID suspension', 's.10A, s.66(3)', '—'],
        ['Who cannot file', 's.11', '—'],
        ['Time limit; extension', 's.12', 'regs 40, 40A, 40C'],
        ['Withdrawal', 's.12A', 'reg 30A, Form FA'],
        ['Admission order; announcement', 'ss.13, 15', 'reg 6, Form A'],
        ['Moratorium; supplies', 's.14', 'reg 31, 32'],
        ['IRP', 'ss.16–20', 'regs 4, 33'],
        ['Claims', '—', 'regs 7–15, Forms B–F, CA'],
        ['CoC', 'ss.21, 24, 25A', 'regs 16, 16A, 17–26'],
        ['RP; approvals', 'ss.22, 23, 25, 27, 28', '—'],
        ['IM; valuers', 's.29', 'regs 27, 35, 36'],
        ['Form G; RFRP; eligibility', 'ss.25(2)(h), 29A, 240A', 'regs 36A, 36B'],
        ['Plan contents; approval', 'ss.30, 31', 'regs 37, 38, 39; Form H'],
        ['Appeals', 'ss.61, 62', '—'],
        ['Immunity', 's.32A', '—']
      ] },
      { type: 'table', label: 'Numbers', title: 'CIRP figures to remember', rows: [
        ['Item', 'Figure'],
        ['Admission decision', '14 days (directory); 7 days to cure defects'],
        ['Reply to demand notice', '10 days'],
        ['Public announcement', '3 days from IRP appointment'],
        ['Last date for claims', '14 days from IRP appointment; late up to 90 days from ICD'],
        ['Verification of claims', '7 days'],
        ['CoC report / first meeting', '2 days after verification / 7 days after report'],
        ['Valuers', '2, within 7 days of RP appointment, not later than day 47'],
        ['Form G', 'By day 60'],
        ['CoC notice', '5 days; reducible to 24 h (48 h with AR)'],
        ['Quorum; requisition', '33%'],
        ['Minutes / e-voting', '48 hours / at least 24 hours'],
        ['OC attendance right', 'Aggregate dues ≥ 10% of debt'],
        ['Homebuyer threshold', '100 or 10% of the project’s allottees, whichever is less'],
        ['Appeal to NCLAT / SC', '30 + 15 days / 45 days'],
        ['Statutory approvals after plan', '1 year (s.31(4))']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Demand notice by lawyer; s.9(3)(c) directory', 'Macquarie Bank v Shilpi Cable (SC 2017)'],
        ['14-day limits directory', 'Surendra Trading v Juggilal Kamlapat (SC 2017)'],
        ['Admission on default is mandatory', 'M. Suresh Kumar Reddy v Canara Bank (SC 2023); cf. Vidarbha (SC 2022)'],
        ['Limitation: Art 137; NPA date; balance sheet', 'B.K. Educational (SC 2018); Babulal Gurjar (SC 2020); Bishal Jaiswal (SC 2021)'],
        ['Homebuyer threshold valid', 'Manish Kumar v UoI (SC 2021)'],
        ['s.10A scope', 'Ramesh Kymal v Siemens Gamesa (SC 2021)'],
        ['Withdrawal before CoC; after CoC', 'Swiss Ribbons (SC 2019); Ashish Ispat (NCLAT); GLAS Trust v Byju’s (SC 2024)'],
        ['330 days not mandatory', 'CoC of Essar Steel v Satish Kumar Gupta (SC 2019)'],
        ['s.138 NI Act and moratorium', 'P. Mohanraj v Shah Brothers (SC 2021)'],
        ['Termination of contract for insolvency', 'GUVNL v Amit Gupta (SC 2021)'],
        ['Related-party exclusion', 'Phoenix ARC v Spade Financial (SC 2021)'],
        ['Commercial wisdom', 'K. Sashidhar (SC 2019); Essar Steel (SC 2019); Jaypee Kensington (SC 2021); Ramkrishna Forgings (SC 2023)'],
        ['No withdrawal of approved plan', 'Ebix Singapore v CoC of Educomp (SC 2021)'],
        ['Clean slate', 'Ghanashyam Mishra v Edelweiss ARC (SC 2021)'],
        ['Failed implementation; Art 142 liquidation', 'SBI v Murari Lal Jalan (Jet Airways) (SC 2024)'],
        ['s.29A eligibility at plan submission', 'ArcelorMittal v Satish Kumar Gupta (SC 2018)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Asked from this chapter', rows: [
        ['Session', 'Question', 'Topic'],
        ['June 2024', 'Other bank’s appeal; principal-only admission; interest after ICD', 'Admission of s.7'],
        ['June 2024', 'Related-party creditor and CoC notice', 'Constitution of the CoC'],
        ['June 2024', 'Withdrawal before CoC; fresh application by another creditor', 's.12A'],
        ['Dec 2024', 'Valuers; third valuer; 88% vote; appeal periods', 'Valuation; plan approval; s.31–32'],
        ['Dec 2024', 's.10A for defaults Feb–Aug 2020', 's.10A'],
        ['Dec 2024', 'IRP’s endeavours and authority', 'IRP (s.20)'],
        ['June 2025', 'Moratorium and s.138; guarantor’s cheque; arbitration', 'Moratorium'],
        ['June 2025', 'Withdrawal or modification of approved plan', 'Plan approval'],
        ['Dec 2025', 'Homebuyer; non-defaulting s.10; two plans; s.25A; moratorium not absolute; lease dues', 'Several'],
        ['June 2026', 'Limitation; acknowledgement; dispute in s.7; Jet Airways; plan requirements', 'Several']
      ] }
    ]
  }
];
LEARN.ibc['ibc-02'].cases = {
  'cl-mohanraj': { title: 'P. Mohanraj v Shah Brothers Ispat Pvt Ltd', citation: 'Supreme Court, Civil Appeal No. 10355 of 2018, judgment of 1 March 2021', text: 'Shah Brothers had filed complaints under s.138 of the Negotiable Instruments Act against Kaveri Telecom and its directors for dishonoured cheques; Kaveri was then admitted to CIRP. The question was whether s.14 barred the s.138 proceedings. The Court held that s.14(1)(a) covers “proceedings” in a wide sense and that s.138 proceedings, though criminal in form, are quasi-criminal and primarily compensatory — a means of recovering the cheque amount — so they cannot be instituted or continued against the corporate debtor during the moratorium. The bar does not extend to natural persons under s.141 (directors, persons in charge), who remain liable to be prosecuted. The reasoning is regularly used for other quasi-recovery proceedings.' },
  'cl-essar': { title: 'Committee of Creditors of Essar Steel India Ltd v Satish Kumar Gupta', citation: 'Supreme Court, Civil Appeal No. 8766–67 of 2019, judgment of 15 November 2019', text: 'ArcelorMittal’s ₹42,000 crore plan for Essar Steel distributed funds unequally between secured financial creditors and operational creditors; the NCLAT had rewritten the distribution to treat all creditors equally. The Supreme Court restored the CoC’s plan. The commercial wisdom of the CoC — including how it distributes funds among classes, having regard to the value of security — is not open to review by the NCLT or NCLAT, whose jurisdiction is limited to checking s.30(2) and whether the CoC considered the going concern, value maximisation and the interests of all stakeholders. Equitable treatment means equal treatment of creditors within the same class, not between secured and unsecured creditors. A “sub-committee” may negotiate but the CoC decides. The Court also struck down the word “mandatorily” in the 2019 proviso to s.12(3): the 330-day limit is ordinarily to be followed, but the tribunal may extend it where delay is due to the tribunal or to factors not attributable to the parties.' },
  'cl-ebix': { title: 'Ebix Singapore Pvt Ltd v Committee of Creditors of Educomp Solutions Ltd', citation: 'Supreme Court, Civil Appeal No. 3224 of 2020, judgment of 13 September 2021', text: 'Ebix’s plans for Educomp and Astral had been approved by the CoCs and filed with the NCLT; Ebix then sought to withdraw, citing delay and changed circumstances, including investigations against the debtor. The Supreme Court held that the Code and regulations contain no provision allowing a resolution applicant to withdraw or modify a plan after the CoC has approved it and it has been submitted to the NCLT; the plan is a binding commitment, and the process’s credibility and timelines would be undermined if applicants could walk away. Terms in a plan that make it conditional on later events cannot be used to escape it. The NCLT can only approve or reject (or send it back to the CoC on legal grounds). The ruling is the authority for questions on withdrawal or modification of approved plans.' },
  'cl-ghanashyam': { title: 'Ghanashyam Mishra and Sons Pvt Ltd v Edelweiss Asset Reconstruction Co Ltd', citation: 'Supreme Court, Civil Appeal No. 8129 of 2019, judgment of 13 April 2021', text: 'After resolution plans were approved, government authorities and others continued to raise claims for periods before the CIRP. The Supreme Court held that once a plan is approved under s.31(1), it is binding on all stakeholders including the Central and State Governments and local authorities; all claims not part of the plan stand extinguished and no proceedings can be initiated or continued for such claims; the 2019 amendment, which expressly includes governments and statutory authorities in s.31(1), is clarificatory and applies retrospectively. The rationale is that a successful resolution applicant must start with a clean slate and know exactly what it is taking on; “hydra-head” claims after approval would defeat resolution.' },
  'cl-jet': { title: 'State Bank of India v Consortium of Mr Murari Lal Jalan and Mr Florian Fritsch (Jet Airways)', citation: 'Supreme Court, judgment of 7 November 2024', text: 'Jet Airways stopped flying in April 2019 and entered CIRP; the plan of the Jalan–Kalrock consortium was approved in June 2021. Five years later the consortium had not paid even the first tranche of ₹350 crore; the NCLAT nonetheless upheld the plan and allowed the ₹150 crore performance bank guarantee to be adjusted against the tranche. The Supreme Court held that the conditions precedent had not been fulfilled, the consortium had not complied with the plan, adjustment of the PBG was contrary to the RFRP, and the plan was not capable of implementation. Exercising its power under Article 142 to do complete justice, the Court directed liquidation of Jet Airways, forfeiture of the PBG, and appointment of a liquidator. It noted systemic issues: delays in tribunals, vacancies, and the need for time-bound approval and strict implementation, with plan obligations treated as binding on applicants.' }
};

/* ───────────── Chapter 3 · Resolution Strategies ───────────── */
LEARN.ibc['ibc-03'] = [
  {
    id: 'ibc-03-t01', title: 'Resolution strategies and the menu in regulation 37',
    key: 'The Code does not prescribe how a debtor must be revived; regulation 37 of the CIRP Regulations lists the measures a resolution plan may use — transfer or sale of assets, merger, amalgamation or demerger, substantial acquisition of shares, cancellation or delisting of shares, modification of security, cure or waiver of breaches, reduction of debt, extension of maturity or change of interest, amendment of constitutional documents, issue of securities, change in products or technology, government approvals, and sale of assets to different applicants — so long as the plan meets s.30(2) and reg 38.',
    body: [
      { type: 'regulation', act: 'IBBI (Insolvency Resolution Process for Corporate Persons) Regulations, 2016', sec: '37', name: 'Resolution plan', text: 'A resolution plan shall provide for the measures, as may be necessary, for insolvency resolution of the corporate debtor for maximization of value of its assets, including but not limited to the following: (a) transfer of all or part of the assets of the corporate debtor to one or more persons; (b) sale of all or part of the assets whether subject to any security interest or not; (ba) restructuring of the corporate debtor, by way of merger, amalgamation and demerger; (c) the substantial acquisition of shares of the corporate debtor, or the merger or consolidation of the corporate debtor with one or more persons; (ca) cancellation or delisting of any shares of the corporate debtor, if applicable; (d) satisfaction or modification of any security interest; (e) curing or waiving of any breach of the terms of any debt due from the corporate debtor; (f) reduction in the amount payable to the creditors; (g) extension of a maturity date or a change in interest rate or other terms of a debt due from the corporate debtor; (h) amendment of the constitutional documents of the corporate debtor; (i) issuance of securities of the corporate debtor, for cash, property, securities, or in exchange for claims or interests, or other appropriate purpose; (j) change in portfolio of goods or services produced or rendered by the corporate debtor; (k) change in technology used by the corporate debtor; (l) obtaining necessary approvals from the Central and State Governments and other authorities; (m) sale of one or more assets of corporate debtor to one or more successful resolution applicants submitting resolution plans for such assets and providing for appropriate treatment of the remaining assets.' },
      { type: 'table', title: 'The measures grouped by kind', rows: [
        ['Kind', 'Reg 37 clauses', 'What it achieves'],
        ['External restructuring', '(ba), (c), (i)', 'New owner or merged structure; fresh capital'],
        ['Debt restructuring', '(d), (e), (f), (g), (i)', 'Sustainable debt: haircut, longer tenor, lower rate, conversion to equity'],
        ['Equity restructuring', '(c), (ca), (h), (i)', 'Write-down or cancellation of old capital; new shareholders'],
        ['Asset-level resolution', '(a), (b), (m)', 'Sell or split assets; part-resolution of a multi-unit debtor'],
        ['Operational restructuring', '(j), (k), (l)', 'Change of products, technology and approvals to fix the business']
      ] },
      { type: 'tip', text: 'For a “suggest a resolution strategy” question, diagnose first (is the failure financial or business?), then pick measures from reg 37 by clause, and close with how the plan meets s.30(2) and reg 38(3) — cause of default addressed, feasible and viable, implementable, approvals and timeline.' }
    ]
  },
  {
    id: 'ibc-03-t02', title: 'External restructuring: mergers, acquisitions and debt-for-equity',
    key: 'A plan may merge the corporate debtor into the resolution applicant or a group company (forward or reverse), demerge viable units, acquire control by cancelling or reducing old capital and infusing new equity or debt, or convert creditors’ claims into equity or other securities — all approved through the CoC and NCLT under ss.30–31 rather than a separate scheme under ss.230–232 of the Companies Act.',
    body: [
      { type: 'list', items: [
        'Merger, amalgamation, demerger: consideration is in shares of the transferee at a swap ratio based on valuation; the debtor gains the transferee’s brands, management, technology and cash flow, while further financial or operational restructuring may still be needed.',
        'Acquisition of control: reduce or cancel existing paid-up capital and recapitalise with new equity, or buy existing shares for a nominal sum; fund the debtor through equity, debt or both; reconstitute the board and KMP.',
        'Debt-for-equity: convert part of the debt into equity, preference shares, debentures or convertibles to bring debt to a sustainable level, usually with a haircut and an upside for lenders if the debtor recovers.',
        'ARCs as resolution applicants: the RBI allows ARCs with net owned funds of at least ₹1,000 crore to act as resolution applicants (circular of 11 October 2022, carried into the ARC Master Direction 2024), subject to giving up control or significant influence within five years of the plan’s approval.'
      ] },
      { type: 'caselaw', text: 'Edelweiss ARC v Synergies Dooray Automotive (NCLAT, 2019): a resolution plan may provide for merger of the corporate debtor with another company; the Code is a complete code and s.238 overrides inconsistent provisions, so a merger in the plan does not contravene “law” under s.30(2)(e).' },
      { type: 'casestudy', text: 'Tata Steel – Bhushan Steel (2018): the first large resolution under the Code. Bamnipal Steel, a Tata Steel subsidiary, acquired 72.65% of Bhushan Steel for about ₹158.89 crore in equity and lent about ₹35,073.69 crore as debt and convertible debt to pay financial creditors; about ₹1,200 crore was set aside for operational creditors. The NCLAT rejected the promoters’ s.29A objection (a conviction of Tata Steel UK under a UK statute was not a Twelfth-Schedule offence) and L&T’s plea for higher priority, upholding the CoC’s distribution. Bhushan became Tata Steel BSL.', ref: 'cs-bhushan' }
    ]
  },
  {
    id: 'ibc-03-t03', title: 'Internal restructuring: operational and financial',
    key: 'Internal restructuring fixes the business itself (operational restructuring: products, technology, units, workforce, costs) and the balance sheet (financial restructuring: debt and equity); reg 38(3) makes a plan show that it addresses the cause of default and is feasible, viable and implementable, so a credible plan usually combines both with a business plan.',
    body: [
      { type: 'list', items: [
        'Operational restructuring: new departments for growing markets or closure of loss-making ones; focus on core competencies; lean organisation; layoffs or retraining; partnerships for technology — reg 37(j), (k).',
        'Financial restructuring: reorganise equity and debt to overcome poor performance, regain market share or seize new opportunities; it has two parts — debt restructuring and equity restructuring.',
        'Reg 38(3) (from 4 July 2018): the plan must show (a) it addresses the cause of default; (b) it is feasible and viable; (c) effective implementation provisions; (d) approvals required and their timeline; (e) the applicant’s capability to implement.'
      ] },
      { type: 'example', text: 'A textile mill defaulted because its looms were obsolete and its yarn sales went to one buyer who stopped paying. A plan that only cuts interest will fail again. A credible plan: (1) haircut and five-year repayment of financial debt, part converted to equity for lenders; (2) capex of ₹40 crore from the applicant to replace looms (reg 37(k)); (3) a shift to technical textiles with a wider customer base (reg 37(j)); (4) sale of an idle second unit to a different applicant (reg 37(m)) — each mapped to the cause of default under reg 38(3)(a).' }
    ]
  },
  {
    id: 'ibc-03-t04', title: 'Debt restructuring',
    key: 'Debt restructuring in a plan changes the amount, tenor, rate or form of the debt — upfront part-payment with the balance over time, conversion into equity or other instruments, waiver of principal, interest or charges, release or substitution of security, resized working-capital limits, and restructuring of secured long-term, unsecured long-term and short-term borrowings — the RBI’s older schemes (CDR, SDR, S4A, JLF) having been replaced by the Prudential Framework of 7 June 2019.',
    body: [
      { type: 'list', items: [
        '(a) Modification of payment period: partial upfront payment, balance over a period acceptable to creditors (who prefer more upfront).',
        '(b) Conversion of debt into equity, redeemable or convertible preference shares or debentures — often with a short-term cash settlement plus a share of restructured equity for upside.',
        '(c) Waiver of part of principal, interest or other charges that are unsustainable.',
        '(d) Modification of security: release or sale of secured assets to discharge debt; a new investor may take over security.',
        '(e) Modification of fund-based and non-fund-based credit limits to actual post-resolution needs.',
        '(f)–(h) Restructuring of secured long-term, unsecured long-term (deposits, private loans, unsecured bonds) and short-term borrowings — lower cost, better liquidity, matched cash flows.'
      ] },
      { type: 'notification', by: 'Reserve Bank of India', no: 'RBI/2018-19/203 DBR.No.BP.BC.45/21.04.048/2018-19', date: '7 June 2019', title: 'Prudential Framework for Resolution of Stressed Assets', text: 'Replaced the 12 February 2018 circular (struck down in Dharani Sugars v Union of India, SC 2019) and withdrew earlier schemes — Framework for Revitalising Distressed Assets, CDR, JLF, flexible structuring, SDR, change of ownership outside SDR and S4A. Lenders must review a borrower within 30 days of default and may sign an inter-creditor agreement; a resolution plan must be implemented within 180 days of the review period, failing which additional provisions apply; insolvency under the Code remains an option.' }
    ]
  },
  {
    id: 'ibc-03-t05', title: 'Equity restructuring',
    key: 'Equity restructuring reorganises share capital — alteration (ss.61–64 Companies Act), reduction (s.66 and the NCLT reduction rules), buy-back (ss.68–70 and SEBI Buy-back Regulations) — and in a CIRP it is usually done inside the resolution plan, often by writing old equity down to nil (its liquidation value is typically nil) and issuing new capital to the applicant and converting lenders.',
    body: [
      { type: 'table', title: 'Legal provisions for each form', rows: [
        ['Form', 'Provisions'],
        ['Alteration of share capital', 'ss.61–64 with ss.13–14, Companies Act 2013; Companies (Share Capital and Debentures) Rules, 2014; SEBI LODR'],
        ['Reduction of share capital', 's.66, Companies Act; NCLT (Procedure for Reduction of Share Capital of Company) Rules, 2016'],
        ['Buy-back', 'ss.68–70; rule 17 of the Share Capital Rules; SEBI (Buy-back of Securities) Regulations, 2018']
      ] },
      { type: 'list', items: [
        'Within a CIRP, the plan approved under s.31 binds members; s.238 overrides inconsistent provisions, and the CoC’s and NCLT’s approvals are treated as sufficient for capital changes the plan provides for — separate shareholder approval is not required (Explanation to s.30(2)(e), inserted 2018, deems any required shareholder approval given).',
        'Preference shareholders can be paid a nominal sum without consent when the plan so provides (Bhushan Steel: ₹100 for preference shares of about ₹2,269 crore).'
      ] },
      { type: 'tip', text: 'The Explanation to s.30(2)(e) (2018) is the key quote: if any approval of shareholders is required under the Companies Act, 2013 or any other law for implementing actions under the resolution plan, such approval is deemed to have been given and it is not a contravention of that Act or law. Tab it.' }
    ]
  },
  {
    id: 'ibc-03-t06', title: 'SEBI relaxations for acquisitions under a plan',
    key: 'SEBI exempts acquisitions under an approved resolution plan from the takeover open offer (SAST reg 10(1)(da)) and the 75% non-public cap, from the preferential-issue chapter of the ICDR (reg 158(1)(c)), and from the delisting procedure where the plan sets its own procedure or an exit price of at least liquidation value (and at least the promoters’ exit price); minimum public shareholding then has to be rebuilt on the timelines in SCRR rule 19A.',
    body: [
      { type: 'list', items: [
        'Takeover Regulations 2011: reg 10(1)(da) exempts acquisitions pursuant to a resolution plan approved under s.31 from open offers under regs 3 and 4; the 75% non-public cap in the proviso to reg 3(2) does not apply to such an acquirer. Examples: Tata Steel–Bhushan Steel, Vedanta–Electrosteel, JSW Steel–Monnet Ispat.',
        'Reg 10(2A) (June 2020): acquisition by preferential issue under ICDR reg 164A (stressed companies outside the Code) is exempt from open offers — a parallel relaxation.',
        'ICDR 2018: the preferential-issue chapter does not apply to allotments under a plan approved under s.31 (reg 158(1)(c)).',
        'Delisting: the SEBI (Delisting of Equity Shares) Regulations, 2021 (which replaced the 2009 Regulations the module cites) do not apply to delisting under a plan that sets out a specific delisting procedure or gives public shareholders an exit at not less than liquidation value — and, if promoters get an exit, not less than their price (reg 3(3)).',
        'Minimum public shareholding: after a plan, the listed company must restore public holding in stages under SCRR rule 19A — check the current proviso for the timeline (a company may need at least 5% at once and 25% within three years).'
      ] }
    ]
  },
  {
    id: 'ibc-03-t07', title: 'Resolution through liquidation: sale as a going concern',
    key: 'Even in liquidation the debtor can be resolved: regulation 32 lets the liquidator sell assets singly, by slump sale, in sets or parcels, or the corporate debtor or its business as a going concern, and regulation 32A requires him to try a going-concern sale first where the CoC recommended it or it maximises value, switching to asset sales if it does not happen within 90 days of the liquidation commencement date.',
    body: [
      { type: 'regulation', act: 'IBBI (Liquidation Process) Regulations, 2016', sec: '32', name: 'Sale of assets', text: 'The liquidator may sell (a) an asset on a standalone basis; (b) the assets in a slump sale; (c) a set of assets collectively; (d) the assets in parcels; (e) the corporate debtor as a going concern; or (f) the business(s) of the corporate debtor as a going concern. Provided that where an asset is subject to security interest, it shall not be sold under any of the clauses (a) to (f) unless the security interest therein has been relinquished to the liquidation estate.' },
      { type: 'list', items: [
        'Reg 32A: (1) where the CoC recommended a going-concern sale under reg 39C of the CIRP Regulations, or the liquidator thinks it will maximise value, he first attempts it; (2) the group of assets and liabilities identified by the CoC is sold as a going concern; (3) if the CoC did not identify them, the liquidator does so in consultation with the stakeholders’ consultation committee; (4) if not sold within 90 days of the liquidation commencement date, he proceeds under clauses (a) to (d).',
        'Meaning: “going concern” sale transfers assets and liabilities together — not assets without liabilities (Visisth Services v S.V. Ramani, NCLAT).',
        'Buyer protection: the successful bidder is not liable for the debtor’s past liabilities, investigations and proceedings up to the effective date (Bank of Baroda v Topworth Pipes & Tubes, NCLT Mumbai).',
        'NCLT approval is not required for the sale itself, but an NCLT order may be needed to give the buyer reliefs and concessions that make the going concern workable (Dr. Devaiah Pagidipati v Southern Online Bio Technologies, NCLT Hyderabad).',
        'In a going-concern sale the corporate debtor is not dissolved; the liquidator applies for closure of the process (reg 45(3)).'
      ] }
    ]
  },
  {
    id: 'ibc-03-t08', title: 'Mode of sale: auction, private sale and the Swiss challenge',
    key: 'The liquidator ordinarily sells by auction under Schedule I (reg 33(1)); a private sale is allowed when the asset is perishable, likely to deteriorate significantly if not sold at once, sold above the reserve price of a failed auction, or with the NCLT’s prior permission — but never to a related party of the debtor, the liquidator’s related party or his own professionals without NCLT permission; the Swiss challenge is used in pre-packs but is not a recognised mode of liquidation sale.',
    body: [
      { type: 'regulation', act: 'IBBI (Liquidation Process) Regulations, 2016', sec: '33(2)', name: 'Private sale', text: 'The liquidator may sell the assets of the corporate debtor by means of private sale in the manner specified in Schedule I when (a) the asset is perishable; (b) the asset is likely to deteriorate in value significantly if not sold immediately; (c) the asset is sold at a price higher than the reserve price of a failed auction; or (d) the prior permission of the Adjudicating Authority has been obtained for such sale. Provided that the liquidator shall not sell the assets, without prior permission of the Adjudicating Authority, by way of private sale to (a) a related party of the corporate debtor; (b) his related party; or (c) any professional appointed by him.' },
      { type: 'list', items: [
        'Collusion: the liquidator must not proceed with a sale if he suspects collusion between buyers, related parties and buyers, or creditors and buyers, and must report to the NCLT for orders against them (reg 33(3)–(4)).',
        'Asset sale report (reg 36): realised value; cost of realisation; manner and mode of sale; reasons if value is below the asset memorandum; buyer; other details — filed with progress reports.',
        'Distribution (reg 42): only after the list of stakeholders and asset memorandum are filed; within 90 days of receipt of proceeds; CIRP and liquidation costs deducted first.'
      ] },
      { type: 'caselaw', text: 'Alchemist Asset Reconstruction Co v Moser Baer India (NCLT New Delhi, 16 July 2019): read reg 33(2)(a) and (b) independently of (d) — a liquidator who concludes that assets are perishable or will deteriorate significantly if not sold at once may sell them by private sale without first seeking the NCLT’s permission; otherwise the purpose of the regulation would be defeated by the time taken to apply.' },
      { type: 'h', text: 'The Swiss challenge' },
      { type: 'list', items: [
        'Method: an original (unsolicited or base) bid is publicly challenged; the original bidder has a right to match the best counter-offer (right of first refusal), otherwise the challenger wins.',
        'Courts accept it as a fair method of public disposal (Ravi Development v Shree Krishna Prathisthan, SC 2009), and the Code builds it into the pre-packaged process, where the corporate debtor’s base plan is tested against competing plans (s.54K; PPIRP Regulations).',
        'In liquidation it is not one of the modes in Schedule I; in MRG Estates v Akash Shinghal (Delhi HC, 15 December 2020) the Court directed the IBBI to treat a petition seeking its adoption as a representation — no change had been made when the module was written.'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 3, q: 'A liquidator finds that stocks of the corporate debtor are deteriorating very quickly and losing value. What can she do?', a: [
        'Reg 33(2)(a) and (b): sell by private sale because the asset is perishable or will deteriorate significantly if not sold immediately.',
        'Alchemist ARC v Moser Baer (NCLT 2019): no prior NCLT permission is needed for these two grounds.',
        'She must still avoid related-party buyers without permission (proviso), watch for collusion, record the reasons and file an asset sale report (reg 36).'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 5, q: 'What is the Swiss challenge method, and do Indian courts accept it in insolvency processes under the Code?', a: [
        'Define: base bid, counter-bids, original bidder’s right to match.',
        'Acceptance: approved as a transparent method of maximising value (Ravi Development, SC 2009); statutorily adopted in pre-packs (s.54K).',
        'Liquidation: not a prescribed mode; MRG Estates (Delhi HC 2020) left it to the IBBI. So courts accept it where the framework provides for it, but a liquidator cannot adopt it on his own.'
      ] }
    ]
  },
  {
    id: 'ibc-03-t09', title: 'Compromise or arrangement during liquidation',
    key: 'Because liquidation is a last resort, the NCLAT allowed a scheme of compromise or arrangement under s.230 of the Companies Act during liquidation (S.C. Sekaran, Y. Shivram Prasad, 2018–19), and the IBBI then provided in reg 2B of the Liquidation Regulations for such a scheme to be completed within 90 days of the liquidation order — but persons ineligible under s.29A cannot propose it (Arun Kumar Jagatramka, SC 2021).',
    body: [
      { type: 'caselaw', text: 'Y. Shivram Prasad v S. Dhanapal (NCLAT, 2019): when the CoC found no viable plan and liquidation was ordered, promoters asked for a chance to settle. Settlement is possible only before admission, before constitution of the CoC, or under s.12A; but in liquidation the liquidator should take steps under s.230 of the Companies Act for revival — relying on Meghal Homes (SC 2007) and Swiss Ribbons (liquidation is a last resort; the liquidator can sell the business as a going concern).' },
      { type: 'list', items: [
        'S.C. Sekaran v Amit Gupta (NCLAT, 2018): the liquidator should keep the debtor as a going concern during liquidation and may take steps under s.230.',
        'Reg 2B, Liquidation Regulations (2019): a compromise or arrangement under s.230 proposed during liquidation must be completed within 90 days of the liquidation order; the cost is borne by the debtor or the proposer, not the estate; a person ineligible under s.29A cannot propose it.',
        'Arun Kumar Jagatramka v Jindal Steel and Power (SC, 15 March 2021): the s.29A bar applies to schemes under s.230 during liquidation; a promoter cannot regain the company through the back door.'
      ] },
      { type: 'tip', text: 'Answer questions on “revival after liquidation order” in three steps: (1) going-concern sale under regs 32(e)/(f) and 32A; (2) scheme under s.230 within reg 2B’s 90 days, subject to s.29A; (3) otherwise asset sales and dissolution under s.54.' }
    ]
  },
  {
    id: 'ibc-03-t10', title: 'Open-book kit: Chapter 3',
    key: 'A one-page finder for resolution strategies: where the measures and their legal approvals sit, the SEBI exemptions, the liquidation-sale regulations, and the cases to cite.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Provision'],
        ['Menu of resolution measures', 'CIRP reg 37'],
        ['Plan must address cause of default, feasibility', 'CIRP reg 38(3)'],
        ['Shareholder approval deemed', 'Explanation to s.30(2)(e)'],
        ['Overriding effect', 's.238'],
        ['Takeover open-offer exemption', 'SAST reg 10(1)(da); proviso to reg 3(2)'],
        ['Preferential issue exemption', 'ICDR reg 158(1)(c)'],
        ['Delisting under a plan', 'Delisting Regulations 2021, reg 3(3)'],
        ['Minimum public shareholding after plan', 'SCRR rule 19A'],
        ['RBI framework outside the Code', 'Prudential Framework, 7 June 2019'],
        ['ARC as resolution applicant', 'RBI circular 11 Oct 2022 / ARC Master Direction 2024'],
        ['Modes of liquidation sale', 'Liquidation regs 32, 32A, 33; Schedule I'],
        ['Asset sale report; distribution', 'Liquidation regs 36, 42'],
        ['Scheme in liquidation', 'Liquidation reg 2B; s.230 Companies Act'],
        ['Pre-pack Swiss challenge', 'ss.54K; PPIRP Regulations 2021']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Merger can be part of a plan', 'Edelweiss ARC v Synergies Dooray (NCLAT 2019)'],
        ['Debt-for-equity, s.29A, OC distribution', 'Tata Steel – Bhushan Steel (NCLAT 2018)'],
        ['Going-concern sale = assets with liabilities', 'Visisth Services v S.V. Ramani (NCLAT)'],
        ['Buyer not liable for past liabilities', 'Bank of Baroda v Topworth Pipes (NCLT)'],
        ['No NCLT approval needed for going-concern sale', 'Devaiah Pagidipati v Southern Online (NCLT)'],
        ['Perishable assets: private sale without permission', 'Alchemist ARC v Moser Baer (NCLT 2019)'],
        ['Swiss challenge in liquidation', 'MRG Estates v Akash Shinghal (Delhi HC 2020); Ravi Development (SC 2009)'],
        ['s.230 scheme in liquidation', 'Y. Shivram Prasad (NCLAT 2019); S.C. Sekaran (NCLAT 2018)'],
        ['s.29A applies to s.230 schemes', 'Arun Kumar Jagatramka v JSPL (SC 2021)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Asked from this chapter', rows: [
        ['Session', 'Question', 'Topic'],
        ['June 2025', 'Swiss challenge — meaning and acceptance', 'Mode of sale'],
        ['June 2025', 'Liquidator and deteriorating stock', 'Mode of sale']
      ] }
    ]
  }
];
LEARN.ibc['ibc-03'].cases = {
  'cs-bhushan': { title: 'Tata Steel’s acquisition of Bhushan Steel', text: 'Bhushan Steel, with financial debt of over ₹56,000 crore, was among the twelve large accounts the RBI directed banks to refer to insolvency in June 2017. In the CIRP, Tata Steel’s subsidiary Bamnipal Steel won with a plan paying financial creditors about ₹35,200 crore in cash. Under the plan, approved by the NCLT in May 2018, Bamnipal subscribed to 72.65% of Bhushan’s equity for about ₹158.89 crore and lent about ₹35,073.69 crore as debt and convertible instruments, which was used to pay the creditors; about ₹1,200 crore was to be paid to operational creditors over twelve months. The promoters argued that Tata Steel was ineligible under s.29A(d) because Tata Steel UK had been fined by an English court; the NCLAT held that s.29A(d) refers to convictions for offences punishable with two years or more under the Twelfth Schedule laws, and a fine under a UK statute did not qualify. L&T, an operational creditor with claims of about ₹900 crore, sought equal treatment with financial creditors; the NCLAT held the plan fair to operational creditors (total demand ₹1,422 crore against ₹1,200 crore provided). Preference shareholders with about ₹2,269 crore received a nominal ₹100 under the plan. The company was renamed Tata Steel BSL and later merged into Tata Steel. The case shows debt-for-equity, control acquisition and the SEBI open-offer exemption at work.' }
};

/* ───────────── Chapter 4 · Fast Track Corporate Insolvency Resolution Process ───────────── */
LEARN.ibc['ibc-04'] = [
  {
    id: 'ibc-04-t01', title: 'What the fast track process is and who qualifies (s.55)',
    key: 'The fast track CIRP (ss.55–58) is a shorter CIRP — 90 days plus one extension of up to 45 days — available only for corporate debtors notified under s.55(2): by the notification of 14 June 2017, small companies under s.2(85) of the Companies Act, start-ups (other than partnership firms) as defined by the Ministry of Commerce and Industry, and unlisted companies with total assets of not more than ₹1 crore in the previous year’s financial statements.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '55', name: 'Fast track corporate insolvency resolution process', text: '(1) A corporate insolvency resolution process carried out in accordance with this Chapter shall be called as fast track corporate insolvency resolution process. (2) An application for fast track corporate insolvency resolution process may be made in respect of the following corporate debtors, namely: (a) a corporate debtor with assets and income below a level as may be notified by the Central Government; or (b) a corporate debtor with such class of creditors or such amount of debt as may be notified by the Central Government; or (c) such other category of corporate persons as may be notified by the Central Government.' },
      { type: 'notification', by: 'Ministry of Corporate Affairs', date: '14 June 2017', title: 'Notification of ss.55–58 and the classes of corporate debtors eligible for fast track', text: 'Brought ss.55 to 58 into force and notified that a fast track application may be made for (a) a small company as defined in s.2(85) of the Companies Act, 2013; (b) a start-up (other than a partnership firm) as defined in the Ministry of Commerce and Industry notification G.S.R. 501(E) of 23 May 2017; or (c) an unlisted company with total assets, as reported in the financial statement of the immediately preceding financial year, not exceeding ₹1 crore.' },
      { type: 'list', items: [
        'Small company (s.2(85)): not a public company; paid-up capital not over ₹4 crore and turnover not over ₹40 crore (limits from 15 September 2022). Higher limits of ₹10 crore and ₹100 crore were reported as notified in December 2025 — check the Companies (Specification of Definitions Details) Rules in force on your exam date. Holding/subsidiary companies, s.8 companies and companies under special Acts are excluded.',
        'Start-up (as the module gives the 2017 definition): a private company, registered partnership firm or LLP; up to ten years from incorporation; turnover not over ₹100 crore in any year; working on innovation or improvement of products, processes or services, or a scalable model with high potential for jobs or wealth; not formed by splitting up or reconstructing an existing business. The DPIIT definition has since been revised (G.S.R. 127(E), 19 February 2019, and later changes) — quote the version current on your exam date.',
        'Partnership-firm start-ups are excluded from fast track because the Code’s Part II applies only to corporate persons.',
        'The ₹1 crore minimum default in s.4 applies to fast track as to any CIRP.'
      ] },
      { type: 'tip', text: 'Eligibility is the first thing to test in any fast-track question. If the debtor is not in one of the three notified classes, the NCLT cannot run or convert the case into a fast track process (Sanjay Kumar Ruia, NCLAT 2019).' }
    ]
  },
  {
    id: 'ibc-04-t02', title: 'Time limit and extension (s.56)',
    key: 'A fast track CIRP must be completed within 90 days of the insolvency commencement date; if the CoC resolves by 75% of voting share, the RP applies and the NCLT may extend it once by up to 45 days — so the outer limit is 135 days, against 180 + 90 (330 overall) days in a regular CIRP.',
    body: [
      { type: 'section', act: 'Insolvency and Bankruptcy Code, 2016', sec: '56', name: 'Time period for completion of fast track corporate insolvency resolution process', text: '(1) Subject to the provisions of sub-section (3), the fast track corporate insolvency resolution process shall be completed within a period of ninety days from the insolvency commencement date. (2) The resolution professional shall file an application to the Adjudicating Authority to extend the period of the fast track corporate insolvency resolution process beyond ninety days if instructed to do so by a resolution passed at a meeting of the committee of creditors and supported by a vote of seventy-five per cent of the voting share. (3) On receipt of an application under sub-section (2), if the Adjudicating Authority is satisfied that the subject matter of the case is such that fast track corporate insolvency resolution process cannot be completed within a period of ninety days, it may, by order, extend the duration of such process beyond the said period of ninety days by such further period, as it thinks fit, but not exceeding forty-five days. Provided that any extension of the fast track corporate insolvency resolution process under this section shall not be granted more than once.' },
      { type: 'tip', label: 'Check the bare act', text: 'The 2018 amendment cut most CoC thresholds from 75% to 66% (ss.12, 22, 27, 28, 30, 33) but the module and the current text of s.56(2) still read 75% for fast track. Quote s.56(2) exactly as printed in your bare act; if it says 75%, point out that it is the one decision still at 75%.' },
      { type: 'table', title: 'Fast track compared with a regular CIRP', rows: [
        ['Feature', 'Regular CIRP', 'Fast track CIRP'],
        ['Who', 'Any corporate debtor with default ≥ ₹1 crore', 'Only notified classes (small company, start-up, unlisted ≤ ₹1 crore assets)'],
        ['Duration', '180 days', '90 days'],
        ['Extension', 'Once, up to 90 days, CoC 66%', 'Once, up to 45 days, CoC 75%'],
        ['Outer limit', '330 days including litigation (s.12)', '135 days (no litigation clause)'],
        ['Claims deadline', '14 days from IRP appointment', '10 days from IRP appointment'],
        ['CoC report', 'Within 2 days of verification', 'Within 21 days of IRP appointment'],
        ['CoC notice', '5 days (reducible to 24 h)', '7 days (reducible to 24 h)'],
        ['Valuers (per regulations)', 'Two registered valuers (reg 27)', 'One registered valuer within 7 days of RP appointment (FIRP reg 26 as printed in the module)'],
        ['Regulations', 'CIRP Regulations 2016', 'FIRP Regulations 2017']
      ] }
    ]
  },
  {
    id: 'ibc-04-t03', title: 'Initiation and procedure (ss.57–58)',
    key: 'A creditor or the corporate debtor may apply for fast track with proof of default from an information utility or other specified evidence and information showing the debtor is eligible (s.57); the provisions of Chapter II (CIRP) and Chapter VII (offences and penalties) apply to fast track as the context may require (s.58).',
    body: [
      { type: 'list', items: [
        'Applicant (FIRP reg 2): the person filing under Chapter IV — financial creditor, operational creditor or corporate debtor, each subject to the conditions of ss.7, 9 or 10 as applicable.',
        'Evidence (s.57): (a) proof of default as evidenced by records with an IU or other means specified by the IBBI; (b) information specified by the IBBI to establish eligibility (e.g. audited financial statements showing assets or the small-company status).',
        'Procedure (s.58): moratorium, IRP appointment, public announcement, CoC, plan approval and liquidation on failure work as in a regular CIRP, with the shorter timelines of the FIRP Regulations.',
        'Fast track commencement date: the date of admission of the application (FIRP reg 2).',
        'Fast track process period: 90 days from the fast track commencement date.'
      ] },
      { type: 'tip', text: 'Because s.58 imports the CIRP chapter, answer most fast-track questions by citing the CIRP section and then the FIRP regulation that changes the timeline — for example: “s.15 read with FIRP reg 6: public announcement within three days, claims within ten days”.' }
    ]
  },
  {
    id: 'ibc-04-t04', title: 'The resolution professional: eligibility, independence and access (FIRP regs 3–5)',
    key: 'An insolvency professional can be the RP in a fast track process only if he and every partner or director of his insolvency professional entity are independent of the corporate debtor and not under a restraint order of the IBBI; independence means eligibility to be an independent director under s.149, not being a related party, and not having been an employee, partner or proprietor of the debtor’s auditing, secretarial or cost-audit firm, or of a legal or consulting firm that did business worth 10% or more of its turnover with the debtor in the past three years.',
    body: [
      { type: 'list', items: [
        'Reg 3(3): disclosures at appointment and thereafter under the Code of Conduct.',
        'Reg 3(4): the IP cannot continue if his entity, or any partner or director of it, represents other stakeholders in the same process.',
        'Reg 4 (access to books): the IRP may access books and records held with depositories, the debtor’s professional advisers, IUs, other ownership registries, members, promoters, partners, directors, joint-venture partners and contractual counterparties.',
        'Reg 5 (extortionate credit, s.50(2)): terms that require exorbitant payments for the credit or are unconscionable under contract law. Debt extended by a regulated lender in line with law is excluded by s.50(2) itself.'
      ] }
    ]
  },
  {
    id: 'ibc-04-t05', title: 'Public announcement and claims in fast track (FIRP regs 6–15)',
    key: 'The IRP makes the public announcement in Form A within three days of appointment, giving a last date for claims ten days from his appointment; claims are filed in Forms B (operational), C (financial, electronic), D and E (workmen and employees) and F (others), verified as on the fast track commencement date within seven days of the last date, and a late financial creditor joins the CoC from admission of its claim without unsettling earlier decisions.',
    body: [
      { type: 'list', items: [
        'Form A (reg 6): one English and one regional newspaper with wide circulation where the registered and principal offices are, and wherever material operations are; on the debtor’s website and the IBBI’s designated website. The applicant bears the cost, reimbursable to the extent the CoC ratifies; it is not part of fast track costs.',
        'Proof (regs 7–9A): IU records or other documents — supply contracts, invoices, court orders, financial accounts, employment contracts, notices demanding payment.',
        'Substantiation (reg 10): the IRP/RP may call for more evidence. Costs of proving a claim are borne by the creditor (reg 11).',
        'Late claims (reg 12): may be submitted until the CoC approves a plan; a financial creditor is included in the CoC from admission of its claim, without affecting earlier decisions.',
        'Verification (reg 13): within seven days of the last date of receipt; list of creditors available for inspection by claimants, members, directors and guarantors, displayed on the website, filed with the NCLT and presented at the first CoC meeting.',
        'Estimates (reg 14) and foreign-currency claims at the RBI reference rate on the commencement date (reg 15).'
      ] }
    ]
  },
  {
    id: 'ibc-04-t06', title: 'Committee of creditors and meetings in fast track (FIRP regs 16–25)',
    key: 'The IRP files a report certifying the constitution of the CoC within 21 days of his appointment and convenes the first meeting within seven days of that report (reg 17); meetings need at least seven days’ notice (reducible by the CoC to not less than 24 hours), a 33% quorum, minutes within 48 hours and electronic voting open for 24 hours; where there are no unrelated financial creditors, the CoC is the 18 largest operational creditors plus one workmen’s and one employees’ representative (reg 16).',
    body: [
      { type: 'list', items: [
        'Reg 16 (OC-only CoC): eighteen largest operational creditors by value (all if fewer), one representative elected by workmen and one by employees not already included; voting share in proportion to debt.',
        'Reg 18: the RP may convene meetings and must do so on a request by members holding 33% of voting rights.',
        'Reg 19–20: notice in writing to every participant, by hand, post or electronic means; attachments in PDF or non-editable form; proof of sending retained.',
        'Reg 21–23: contents of notice (agenda, documents, video-conference option), quorum of 33% (adjourned meeting next day), conduct by video conference allowed.',
        'Reg 24: minutes circulated within 48 hours; reg 25: voting by electronic means kept open for 24 hours from circulation of minutes.',
        'Reg 27: the RP notifies each creditor and the NCLT of any change in the CoC within two days.'
      ] }
    ]
  },
  {
    id: 'ibc-04-t07', title: 'Valuation, costs and resolution plans in fast track (FIRP regs 26–39)',
    key: 'In fast track the RP appoints a registered valuer within seven days of his appointment to estimate fair value and liquidation value (regs 26, 34); costs of the IRP and RP and of essential supplies — electricity, water, telecom and IT not directly used in output — are fast track process costs (regs 30–33); the RP issues the invitation with an evaluation matrix at least 15 days before the last date for plans (reg 35A), and plans must pay process costs in priority and pay operational and dissenting financial creditors at least their statutory floors (reg 37 with s.30(2)).',
    body: [
      { type: 'list', items: [
        'Reg 26: one registered valuer within seven days of the RP’s appointment (CIRP reg 27 now requires two; check whether the FIRP Regulations in your edition have been aligned). Barred: the RP’s relative; a related party of the debtor; the debtor’s auditor in the previous five years; a partner or director of the RP’s IP entity.',
        'Reg 34: estimates after physical verification of inventory and fixed assets, under internationally accepted standards; the RP shares them with CoC members electronically after plans are received, on a confidentiality undertaking.',
        'Reg 31: essential supplies under s.14(2) are electricity, water, telecommunication and information technology services, to the extent they are not a direct input to output (e.g. water for drinking and sanitation, not water for a beverage maker).',
        'Regs 32–33: the applicant fixes the IRP’s expenses (else the NCLT does) and the CoC ratifies; the CoC fixes the RP’s expenses; ratified amounts are fast track process costs.',
        'Reg 35A: invitation with evaluation matrix at least 15 days before the last date for plans; if the matrix is issued separately, at least 8 days before; modifications need CoC approval and extend the dates if fewer than 22 or 11 days remain.',
        'Reg 36: the measures a plan may use (as CIRP reg 37). Reg 37: sources of funds for process costs (paid first), operational creditors’ entitlement and dissenting financial creditors’ entitlement — read with the amended s.30(2)(b), which now sets the higher of liquidation value and waterfall value for operational creditors.',
        'Reg 38: plans submitted to the RP within the invitation’s time and placed before the CoC if compliant. Reg 39: if the process cannot be completed in 90 days, the CoC may instruct the RP to apply for extension under s.56.'
      ] }
    ]
  },
  {
    id: 'ibc-04-t08', title: 'Sanjay Kumar Ruia v Catholic Syrian Bank: fast track cannot be borrowed',
    key: 'The NCLAT held in 2019 that an NCLT hearing a regular CIRP under s.9 cannot treat it as fast track to extend time or fix fees under s.55, because fast track is a separate process available only to the notified classes of corporate debtors; beyond the then 270-day limit it had no power to continue the CIRP.',
    body: [
      { type: 'caselaw', text: 'Sanjay Kumar Ruia v Catholic Syrian Bank (NCLAT, Company Appeal (AT) (Insolvency) No. 560 of 2018, 3 January 2019): the NCLT Mumbai extended a s.9 CIRP and fixed costs by invoking s.55. The debtor did not fall within clauses (a)–(c) of s.55(2) and the application had been filed under s.9, not s.55. The NCLAT held that a fast track process is different from a CIRP; the NCLT had no jurisdiction to continue the CIRP beyond 270 days and no power to convert it into a fast track process.', ref: 'cl-ruia' },
      { type: 'list', items: [
        'The case predates the 2019 amendment (330 days) and Essar Steel (330 days not mandatory), so cite it for the fast-track point, not for the time limit.',
        'Lesson for answers: always identify under which section the application was filed and whether the debtor is in a notified class before applying fast-track timelines.'
      ] }
    ]
  },
  {
    id: 'ibc-04-t09', title: 'Open-book kit: Chapter 4',
    key: 'A one-page finder for fast track: the four sections, the notification, the FIRP regulations by subject and the timeline differences from a regular CIRP.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Provision'],
        ['What fast track is; who can use it', 's.55; MCA notification 14 June 2017'],
        ['90 + 45 days; 75% vote', 's.56'],
        ['Application and evidence', 's.57'],
        ['CIRP provisions apply', 's.58'],
        ['RP eligibility and independence', 'FIRP reg 3'],
        ['Access to books', 'FIRP reg 4'],
        ['Extortionate credit', 'FIRP reg 5; s.50(2)'],
        ['Public announcement; claims', 'FIRP regs 6–15 (Forms A–F)'],
        ['CoC; OC-only CoC; meetings', 'FIRP regs 16–27'],
        ['Valuer; fair and liquidation value', 'FIRP regs 26, 34'],
        ['Costs; essential supplies', 'FIRP regs 30–33'],
        ['Invitation; evaluation matrix', 'FIRP reg 35A'],
        ['Plan contents; submission; extension', 'FIRP regs 36–39; s.30(2)']
      ] },
      { type: 'table', label: 'Numbers', title: 'Fast track timeline', rows: [
        ['Step', 'Time'],
        ['Public announcement', 'Within 3 days of IRP appointment'],
        ['Last date for claims', '10 days from IRP appointment'],
        ['Verification', '7 days from last date of claims'],
        ['CoC report to NCLT', 'Within 21 days of IRP appointment'],
        ['First CoC meeting', 'Within 7 days of the report'],
        ['Registered valuer', 'Within 7 days of RP appointment'],
        ['CoC notice', '7 days; reducible to 24 hours'],
        ['Minutes / e-voting', '48 hours / 24 hours'],
        ['Invitation with matrix', 'At least 15 days before last date for plans (matrix alone: 8 days)'],
        ['Completion', '90 days; one extension up to 45 days (CoC 75%)']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['NCLT cannot convert CIRP into fast track', 'Sanjay Kumar Ruia v Catholic Syrian Bank (NCLAT 2019)']
      ] }
    ]
  }
];
LEARN.ibc['ibc-04'].cases = {
  'cl-ruia': { title: 'Sanjay Kumar Ruia v Catholic Syrian Bank Ltd', citation: 'NCLAT, Company Appeal (AT) (Insolvency) No. 560 of 2018, judgment of 3 January 2019', text: 'An operational creditor’s application under s.9 had been admitted against the corporate debtor. When the CIRP could not be completed within the time then allowed (270 days), the NCLT Mumbai, by order of 25 July 2018, extended the process by invoking its powers under s.55 as if the case were a fast track CIRP and also determined the CIRP fee and costs payable to the resolution professional. On appeal, the NCLAT noted that the corporate debtor did not fall within any of clauses (a), (b) or (c) of s.55(2) — it was neither below the notified asset-and-income level nor within a notified class of creditors or amount of debt — and that the application had been filed under s.9, not under Chapter IV. Fast track is a distinct process available only to corporate debtors notified under s.55(2). The NCLT therefore had no jurisdiction to continue the CIRP beyond 270 days and no power to convert the CIRP into a fast track process under s.55.' }
};

/* ───────────── Chapter 5 · Liquidation of Corporate Person ───────────── */
LEARN.ibc['ibc-05'] = [
  {
    id: 'ibc-05-t01', title: 'When liquidation is ordered (s.33)',
    key: 'The NCLT orders liquidation when no resolution plan is received before the CIRP period ends, when it rejects a plan under s.31 for non-compliance, when the CoC by 66% decides to liquidate at any time before a plan is confirmed, or when an approved plan is contravened and an affected person applies; the order bars new suits against the debtor without NCLT leave, discharges officers and employees (except where the business continues), and ends the moratorium of the CIRP.',
    body: [
      { type: 'table', label: 'Triggers', title: 'Four routes into liquidation', rows: [
        ['Route', 'Provision', 'Who decides'],
        ['No plan received within the CIRP period (including extensions)', 's.33(1)(a)', 'NCLT on RP’s report'],
        ['Plan rejected for not meeting s.30(2)', 's.33(1)(b)', 'NCLT'],
        ['CoC resolves to liquidate before a plan is confirmed', 's.33(2)', 'CoC by 66%; NCLT must order'],
        ['Approved plan contravened by the debtor', 's.33(3)–(4)', 'Any affected person applies; NCLT decides']
      ] },
      { type: 'list', items: [
        'Effects (s.33(5)–(7)): no suit or legal proceeding may be instituted by or against the debtor without the NCLT’s leave — but the liquidator may institute suits on the debtor’s behalf with the NCLT’s prior approval; the order is deemed a notice of discharge to officers, employees and workmen, except when the business is continued during liquidation; the bar does not apply to legal proceedings in respect of notified financial-sector transactions.',
        'Manoharlal Mehta (NCLAT, as the module cites it) and the 2019 Explanation to s.33(2): the CoC can resolve to liquidate at any time after its constitution and before a plan is confirmed, including before the Form G stage.',
        'Liquidation is a last resort (Swiss Ribbons, SC 2019): the Code prefers resolution, and even in liquidation a going-concern sale or a s.230 scheme is tried first (Chapter 3).'
      ] },
      { type: 'tip', text: 'For “should the NCLT order liquidation?” questions, first match the facts to one of the four routes above, then check s.33(5)–(7) for the consequences asked about. If the facts show a viable business, mention reg 32A (going-concern sale) and reg 2B (s.230 scheme within 90 days).' }
    ]
  },
  {
    id: 'ibc-05-t02', title: 'The liquidator: appointment, fee and powers (ss.34–35)',
    key: 'The resolution professional ordinarily becomes the liquidator on giving written consent, unless the NCLT replaces him — for instance where the CoC by 66% asks, or the IBBI recommends another IP — and all powers of the board, key managerial personnel and partners vest in the liquidator, who conducts the liquidation under s.35: verifying claims, taking custody of assets, carrying on business for beneficial liquidation, selling assets, raising money, suing in the debtor’s name, investigating its affairs and applying to avoid transactions.',
    body: [
      { type: 'list', items: [
        'Eligibility (Liquidation reg 3): the IP and every partner or director of his IP entity must be independent of the debtor — eligible to be an independent director under s.149, not a related party, and not an employee, partner or proprietor in the last three financial years of its auditor, secretarial auditor, cost auditor or a legal or consulting firm with transactions of 10% or more of its gross turnover.',
        'Replacement (s.34(4)–(5)): the NCLT replaces the RP where the plan was rejected for his failure, where the IBBI recommends it, or where the RP fails to consent; the IBBI proposes a name within ten days.',
        'Fee (s.34(8)–(9); reg 4): the fee decided by the CoC (or, if not, a percentage of realisations and distributions on a scale in reg 4), paid from the proceeds as part of the liquidation cost. The scale was revised in 2022 to link fees to the SCC’s decision — confirm the current reg 4 before quoting percentages.',
        'Powers and duties (s.35(1)): (a) verify claims; (b) take custody and control of assets and actionable claims; (c) evaluate assets and prepare reports; (d) take measures to protect and preserve assets; (e) carry on the business for its beneficial liquidation; (f) sell immovable and movable property and actionable claims by public auction or private contract, in parcels or otherwise; (g) draw, accept, make and endorse negotiable instruments; (h) take out letters of administration to recover dues of a deceased contributory; (i) obtain professional assistance; (j) invite and settle claims and distribute proceeds; (k) institute or defend suits in the debtor’s name; (l) investigate financial affairs to find avoidable transactions; (m) take all actions, execute deeds and use the seal; (n) apply to the NCLT for orders and directions; (o) other functions specified.',
        's.35(2): the liquidator may consult stakeholders entitled to distribution under s.53, but the consultation is not binding on him.'
      ] },
      { type: 'caselaw', text: 'Removal of a liquidator: the NCLT may remove a liquidator who fails in his duties, for example by acting with bias or delay or against the stakeholders’ interests — Padamchand Jain v SBI and Venkata Sivakumar v IDBI Bank, both cited in the module, apply the NCLT’s powers under s.34(4) and s.60(5).', ref: 'cl-padamchand' }
    ]
  },
  {
    id: 'ibc-05-t03', title: 'Public announcement, reports and the stakeholders’ consultation committee',
    key: 'Within five days of appointment the liquidator publishes Form B calling for claims, with 30 days from the liquidation commencement date as the last date (reg 12); he files a preliminary report within 75 days, an asset memorandum, progress reports, asset sale reports and minutes of consultations (regs 5, 13, 15, 34, 36); and within 60 days of the liquidation commencement date he constitutes a stakeholders’ consultation committee (SCC) that advises on sale, fees and valuation (reg 31A).',
    body: [
      { type: 'list', items: [
        'Form B is published in one English and one regional newspaper where the registered and principal offices are, on the debtor’s website and on the IBBI-designated website (reg 12). Where the debtor had no liquid assets, the NCLT directed the applicant to bear these costs as liquidation costs (Hind Motors India, as the module reports it).',
        'Preliminary report (reg 13): capital structure, estimates of assets and liabilities, whether further investigation is needed into the promotion, formation or failure of the debtor, proposed plan of action with timelines and estimated liquidation costs.',
        'Asset memorandum (reg 34): value of assets based on valuation, and the proposed manner of sale.',
        'Progress reports (reg 15): within 15 days of each quarter.',
        'SCC (reg 31A): all creditors on the list of stakeholders, organised by class; the liquidator chairs it and records minutes; it advises on professionals’ fees, manner of sale, pre-bid qualifications, reserve price, marketing and auction, the liquidator’s fee, valuation and how avoidance proceedings are pursued after closure. The liquidator is not bound by its advice but must record reasons for disagreeing. It may, by 66%, propose replacement of the liquidator to the NCLT.',
        'PNB v Kiran Shah (NCLAT, as the module cites it): after liquidation is ordered the CoC has no role; the SCC is the consultative body.'
      ] },
      { type: 'draft', title: 'Public announcement by the liquidator (Form B, reg 12)', lines: [
        '^FORM B',
        '^PUBLIC ANNOUNCEMENT',
        '^(Regulation 12 of the Insolvency and Bankruptcy Board of India (Liquidation Process) Regulations, 2016)',
        '^FOR THE ATTENTION OF THE STAKEHOLDERS OF {{NAME OF CORPORATE DEBTOR}}',
        '|Particulars|Details',
        '|1. Name of corporate debtor|{{Name}}',
        '|2. Date of incorporation of corporate debtor|{{Date}}',
        '|3. Authority under which corporate debtor is incorporated / registered|Registrar of Companies, {{City}}',
        '|4. Corporate identity number|{{CIN}}',
        '|5. Address of the registered office and principal office|{{Address}}',
        '|6. Date of closure of insolvency resolution process|{{Date}}',
        '|7. Liquidation commencement date of corporate debtor|{{Date}}',
        '|8. Name, address, email, telephone and registration number of the liquidator|{{Name, IBBI/IPA-XXX/IP-NXXXXX/20XX-XX/XXXXX, address, email}}',
        '|9. Last date for submission of claims|{{Date — thirty days from the liquidation commencement date}}',
        'Notice is hereby given that the {{Bench}} Bench of the National Company Law Tribunal has ordered the commencement of liquidation of {{Name of corporate debtor}} on {{date}}.',
        'The stakeholders of {{Name of corporate debtor}} are hereby called upon to submit their claims with proof on or before {{date}}, to the liquidator at the address mentioned against item 8.',
        '[[The financial creditors shall submit their claims with proof by electronic means only. All other stakeholders may submit their claims with proof in person, by post or by electronic means.]]',
        '[[Submission of false or misleading proofs of claim shall attract penalties.]]',
        '{{Name and signature of the liquidator}}',
        'Date: {{date}}',
        'Place: {{place}}'
      ] }
    ]
  },
  {
    id: 'ibc-05-t04', title: 'The liquidation estate (s.36)',
    key: 'The liquidator holds the liquidation estate in trust for creditors: all assets the debtor owns (tangible, intangible, in India or abroad, including its shares in subsidiaries, any security interest it holds and amounts recovered from avoidance proceedings), but not assets held in trust or under contract for third parties, assets of its subsidiaries, sums due to workmen or employees from provident, pension and gratuity funds, assets in security collateral held by financial-sector entities, personal assets of shareholders or partners, or other notified assets.',
    body: [
      { type: 'table', title: 'Section 36: in and out of the estate', rows: [
        ['Included (s.36(3))', 'Excluded (s.36(4))'],
        ['Assets the debtor owns or has ownership rights over, as recorded in its balance sheet or other records', 'Assets owned by a third party in the debtor’s possession, including assets held in trust, under bailment or other contracts not transferring title'],
        ['Assets that may or may not be in its possession, including encumbered assets', 'Assets in security collateral held by financial-services providers subject to netting and set-off in multilateral trading or clearing'],
        ['Tangible and intangible assets, including shares in a subsidiary', 'Personal assets of shareholders or partners (unless the asset is subject to s.36(3))'],
        ['Assets subject to the determination of ownership by a court or authority', 'Assets of any Indian or foreign subsidiary of the debtor'],
        ['Assets recovered through avoidance proceedings', 'All sums due to any workman or employee from the provident fund, pension fund and gratuity fund'],
        ['Any other property or securities belonging to or vested in the debtor', 'Other assets notified by the Central Government with the financial-sector regulator']
      ] },
      { type: 'caselaw', text: 'Precision Fasteners v EPFO and later decisions (as the module cites them): provident fund, pension and gratuity dues of employees are outside the liquidation estate under s.36(4)(a)(iii) and must be paid in full, not ranked under the s.53 waterfall. Note the later Supreme Court view in Sunil Kumar Jain v Sundaresh Bhatt (2022): the exclusion covers sums actually lying in such funds; where the debtor had not contributed to a fund, the dues for the last 24 months rank under s.53 as workmen’s dues.', ref: 'cl-precision' }
    ]
  },
  {
    id: 'ibc-05-t05', title: 'Claims in liquidation (ss.37–42)',
    key: 'Creditors submit claims with proof within 30 days of the liquidation commencement date — claims already admitted in the CIRP are carried into liquidation unless updated (reg 16, Forms C to G); the liquidator verifies them within 30 days of the last date, admits or rejects them in whole or part with reasons communicated within seven days (s.40), values them as on the liquidation commencement date (s.41), files the list of stakeholders within 45 days of the last date, and a creditor may appeal to the NCLT against his decision within 14 days of receiving it (s.42).',
    body: [
      { type: 'table', title: 'Claim forms in liquidation (Liquidation Regulations)', rows: [
        ['Claimant', 'Form'],
        ['Operational creditor (other than workmen/employees)', 'Form C'],
        ['Financial creditor', 'Form D'],
        ['Workmen or employees (individual)', 'Form E'],
        ['Authorised representative of workmen/employees', 'Form F'],
        ['Other stakeholders', 'Form G']
      ] },
      { type: 'list', items: [
        'Access to information (s.37): the liquidator may access IU records, the debtor’s records with credit information companies and depositories, and other information under the Companies Act to verify claims and identify assets.',
        'Consolidation (s.38): financial creditors may submit claims with IU records; operational creditors with IU records or other evidence; a secured creditor that relinquishes its security claims as such; one who realises it claims only the balance.',
        'Verification (s.39; reg 30): within 30 days from the last date for receipt of claims; the liquidator may require more evidence.',
        'Admission or rejection (s.40): may admit or reject in whole or in part; reasons must be recorded and the decision communicated to the creditor and the debtor within seven days.',
        'Determination of value (s.41): if the amount is unascertained, the liquidator makes the best estimate; mutual credits and debts are set off (reg 29).',
        'Appeal (s.42): to the NCLT within 14 days of receipt of the decision.',
        'IOCL v Ashish Arjun Kumar Rathi and Vijay Kumar Gupta v Canara Bank (as the module cites them): a liquidator rejects claims with reasons; a claim admitted by the liquidator cannot later be re-opened by him on a different view.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 4, q: 'In a voluntary liquidation, the liquidator finds that the corporate person will not be able to pay its debts in full from the proceeds of its assets. What should he do?', a: [
        'This is a Chapter V (voluntary liquidation) question but tests the same logic: voluntary liquidation is only for a solvent person (s.59).',
        'Reg 40 of the IBBI (Voluntary Liquidation Process) Regulations, 2017: he applies to the NCLT to suspend the voluntary liquidation and for such orders as it thinks fit.',
        'The NCLT may then permit a creditor-driven process under the Code (CIRP on a creditor’s application) instead.'
      ] }
    ]
  },
  {
    id: 'ibc-05-t06', title: 'Secured creditors in liquidation (s.52; reg 21A)',
    key: 'A secured creditor may either relinquish its security to the liquidation estate and share in proceeds under s.53, or realise the security itself — in which case it must tell the liquidator, prove its interest, pay its share of CIRP costs and of workmen’s dues out of the proceeds, account for any surplus to the liquidator, and claim any shortfall as an unsecured creditor; under reg 21A a creditor that does not intimate its choice in time is deemed to have relinquished.',
    body: [
      { type: 'list', items: [
        's.52(2)–(3): a creditor realising its security informs the liquidator and identifies the asset; the liquidator verifies the security interest.',
        's.52(4)–(6): it may enforce under any law (SARFAESI, RDB Act) and the NCLT may pass orders to help; any person resisting may be dealt with.',
        's.52(7)–(9): surplus to the liquidator; shortfall paid under s.53(1)(e) for the unpaid amount; the creditor bears its share of CIRP costs and pays it to the liquidator.',
        'Reg 21A (2019, amended 2022): intimation of the decision in the specified form within 30 days of the liquidation commencement date (the module’s figure; confirm the current text); failing which the asset forms part of the estate; a creditor realising its security pays the amount under s.53(1)(a) and (b)(i) (CIRP costs and workmen’s dues it would have borne) to the liquidator within 90 days of the liquidation commencement date.',
        'Reid and Taylor (NCLT/NCLAT, as the module cites it): a secured creditor that elects to realise must also respect the liquidator’s process and cannot sell below what the liquidator could achieve; the sale must be fair.',
        'Where several secured creditors share a charge, the module’s guidance is that the holders of more than 50% of the secured debt decide whether the asset is realised outside liquidation (reg 21A(3)–(4), 2022) — confirm the current text before relying on it.'
      ] },
      { type: 'example', text: 'Bank A holds a first charge on a factory worth ₹60 crore for a ₹50 crore loan. If it realises the factory itself for ₹60 crore, it keeps ₹50 crore, pays its share of CIRP costs and of 24 months’ workmen’s dues (say ₹2 crore) to the liquidator, and hands over the ₹8 crore surplus. If the factory fetches only ₹40 crore, it keeps ₹38 crore after the ₹2 crore contribution and claims ₹12 crore as an unsecured shortfall under s.53(1)(e), below unsecured financial creditors. If instead it relinquishes, it ranks with workmen at s.53(1)(b) for the full ₹50 crore.' }
    ]
  },
  {
    id: 'ibc-05-t07', title: 'Distribution of assets: the waterfall (s.53)',
    key: 'Proceeds of liquidation are distributed in a strict order — CIRP and liquidation costs; then workmen’s dues for 24 months and debts of secured creditors that relinquished security, equally; then employees’ wages for 12 months; then unsecured financial creditors; then government dues for two years and secured creditors’ unpaid shortfall; then other debts; then preference shareholders; then equity — each class paid in full before the next, and pro rata within a class when insufficient (s.53(1)–(2)); contractual subordination between creditors is disregarded.',
    body: [
      { type: 'table', label: 'Section 53(1)', title: 'Order of priority', rows: [
        ['Rank', 'Clause', 'Who'],
        ['1', '(a)', 'Insolvency resolution process costs and liquidation costs, paid in full'],
        ['2', '(b)', '(i) Workmen’s dues for 24 months before the liquidation commencement date; (ii) debts owed to a secured creditor that relinquished its security under s.52 — equally'],
        ['3', '(c)', 'Wages and unpaid dues owed to employees other than workmen for 12 months before the liquidation commencement date'],
        ['4', '(d)', 'Financial debts owed to unsecured creditors'],
        ['5', '(e)', '(i) Dues to the Central and State Governments (including the Consolidated Fund of India and of a State) for the whole or part of two years before the liquidation commencement date; (ii) debts owed to a secured creditor for any amount unpaid after enforcement of security — equally'],
        ['6', '(f)', 'Any remaining debts and dues'],
        ['7', '(g)', 'Preference shareholders, if any'],
        ['8', '(h)', 'Equity shareholders or partners, as the case may be']
      ] },
      { type: 'example', text: 'Realisation ₹100 crore. Costs ₹5 crore → paid (₹95 crore left). Workmen’s dues (24 months) ₹10 crore and relinquishing secured creditors ₹70 crore rank equally: total ₹80 crore → paid in full (₹15 crore left). Employees’ wages (12 months) ₹6 crore → paid (₹9 crore left). Unsecured financial creditors ₹30 crore → receive ₹9 crore, i.e. 30 paise in the rupee, pro rata. Government dues, operational creditors and shareholders get nothing. Had the secured creditors been owed ₹120 crore instead, rank 2 would total ₹130 crore against ₹95 crore available: each would receive 95/130 ≈ 73.1% of its dues, and nothing would flow further down.' },
      { type: 'list', items: [
        'Workmen’s dues have the meaning in s.326 of the Companies Act (wages, accident compensation, provident and pension dues, gratuity, etc.) — Explanation to s.53.',
        'Moser Baer Karamchari Union v Union of India (SC, 2023): s.53 overrides s.327(7) of the Companies Act; giving workmen 24 months’ dues ranked equally with secured creditors is not arbitrary.',
        'Government dues as secured creditors: State Tax Officer v Rainbow Papers (SC 2022) treated a statutory first charge as a security interest ranking under s.53(1)(b); that view is contested (later NCLAT decisions and a 2025 Bill propose to reverse it) — present both views.',
        's.53(2): contractual arrangements between recipients with equal ranking that disrupt the order are disregarded by the liquidator. s.53(3): fees of the liquidator are deducted proportionately from proceeds payable to each class.',
        'Reg 42: distribution within 90 days of receipt of proceeds; unclaimed proceeds go to the Corporate Liquidation Account (reg 46).'
      ] },
      { type: 'tip', text: 'Waterfall questions are mostly arithmetic. Write the eight ranks as a column first, fill in each figure from the facts, then pay down until the money runs out, showing pro rata percentages for the class that is short. Examiners give marks for the layout as much as for the final number.' }
    ]
  },
  {
    id: 'ibc-05-t08', title: 'Avoidance transactions and fraudulent or wrongful trading (ss.43–51, 66)',
    key: 'The liquidator (or RP) must apply to the NCLT to set aside preferential transactions (relevant time two years for related parties, one year for others), undervalued transactions (same periods), transactions defrauding creditors (no time limit), and extortionate credit transactions (two years), and may seek orders against persons who carried on business with intent to defraud creditors or allowed the debtor to trade when they knew insolvency could not be avoided (s.66); recoveries form part of the estate, and these applications survive the end of the CIRP.',
    body: [
      { type: 'table', title: 'Avoidable transactions at a glance', rows: [
        ['Transaction', 'Section', 'Look-back', 'Test'],
        ['Preferential', 'ss.43–44', '2 years (related party); 1 year (others) before the insolvency commencement date', 'Transfer to a creditor, surety or guarantor for an antecedent debt that puts it in a better position than under s.53; excludes ordinary-course transfers and new value'],
        ['Undervalued', 'ss.45–48', '2 years (related party); 1 year (others)', 'Gift, or consideration significantly less than value, not in the ordinary course'],
        ['Defrauding creditors', 's.49', 'No fixed period', 'Undervalued transaction deliberately to keep assets from creditors'],
        ['Extortionate credit', 's.50', '2 years', 'Exorbitant or unconscionable terms; credit by regulated lenders in line with law excluded'],
        ['Fraudulent trading', 's.66(1)', '—', 'Business carried on with intent to defraud creditors or for any fraudulent purpose'],
        ['Wrongful trading', 's.66(2)', '—', 'Director knew or ought to have known there was no reasonable prospect of avoiding CIRP and did not exercise due diligence to minimise loss']
      ] },
      { type: 'list', items: [
        'Orders (ss.44, 48, 51): require property to be vested back, release or discharge security, require persons to pay benefits received, revive guarantees, or set aside or vary terms.',
        'Anuj Jain v Axis Bank (Jaypee Infratech, SC 2020): mortgages of the debtor’s land to secure loans of its holding company within the look-back period were preferential transactions in favour of related-party creditors and were set aside — the Court read s.43 as a deeming provision focused on the effect of the transfer.',
        'Tata Steel BSL v Venus Recruiters (SC, 2023 — reviewing the Delhi High Court): avoidance applications are separate from the CIRP; their continuation after a resolution plan is approved depends on what the plan provides, and the RP need not personally continue them (IBBI regulations now require the plan to name who pursues them and who gets the proceeds).',
        'Prag Distillery and SIDBI v Tirupati Jute (as the module cites them) illustrate set-aside of preferential and undervalued transfers. Rajive Kaul and Sharad Sanghi (as cited) apply s.66 to nominee and executive directors with different results, depending on knowledge and participation.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: 'Can an avoidance application filed by the RP continue after the CIRP is completed by approval of a resolution plan? Who pursues it and who gets the proceeds?', a: [
        'Avoidance applications (ss.43–51, 66) and the CIRP are separate proceedings; s.26 says filing them does not affect the CIRP.',
        'The process should not be held up by pending avoidance applications; the NCLT may decide them after the plan is approved.',
        'CIRP regulations require the plan to state who will pursue such applications after approval, who gets the proceeds and how they are distributed (reg 38(2)(d)); in liquidation, the SCC advises on how they are pursued after closure (reg 31A). Cite Venus Recruiters (SC 2023) on continuation depending on the plan.'
      ] }
    ]
  },
  {
    id: 'ibc-05-t09', title: 'Completion, final report and dissolution (s.54; regs 44–46)',
    key: 'The liquidator should liquidate the debtor within one year of the liquidation commencement date (reg 44, now with model timelines and NCLT permission to continue on reasons), then prepares a final report and applies with a Form H compliance certificate for dissolution — or for closure where the debtor was sold as a going concern — and the NCLT orders the debtor dissolved from the date of its order, a copy of which goes to the registering authority within seven days (s.54(3)); unclaimed money goes to the Corporate Liquidation Account.',
    body: [
      { type: 'list', items: [
        'Reg 44: liquidate within one year, notwithstanding pending avoidance applications; if not possible, apply to the NCLT to continue with a report of reasons and the time needed. Amendments in 2022 added a model timeline for each step — check the current table.',
        'Reg 45: final report showing how the liquidation was conducted and assets disposed of, with reasons if costs exceeded the preliminary estimate; application under s.54 (or reg 45(3) closure for going-concern sale) with Form H.',
        's.54(2): the NCLT orders that the debtor be dissolved from the date of the order. s.54(3): a copy of the order is forwarded within seven days to the authority with which the debtor is registered.',
        'Reg 46 and reg 45A: unclaimed dividends and undistributed proceeds are deposited in the Corporate Liquidation Account in the Public Accounts of India before the application for dissolution; a stakeholder can later claim withdrawal.',
        'Om Prakash Agarwal v Chief CIT (NCLT Kolkata, as the module cites it): sale by a liquidator in liquidation is not a sale by the debtor in the ordinary sense; the module uses it on whether TDS applies to the sale — check the current tax position before relying on it.'
      ] },
      { type: 'tip', label: 'Check the bare act', text: 'Section 54(3) says seven days for forwarding the dissolution order. Some study notes (including an earlier version of this app’s CRVI chapter 22) say 14 days — that is wrong; quote seven.' }
    ]
  },
  {
    id: 'ibc-05-t10', title: 'Open-book kit: Chapter 5',
    key: 'A one-page finder for liquidation: sections and regulations by step, the timeline, the waterfall and the cases to cite.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Code', 'Liquidation Regulations'],
        ['Triggers and effect of order', 's.33', 'reg 2B (s.230 scheme)'],
        ['Liquidator; fee', 's.34', 'regs 3, 4'],
        ['Powers and duties', 's.35', 'regs 5–9'],
        ['Liquidation estate', 's.36', '—'],
        ['Access to information', 's.37', '—'],
        ['Claims; verification; appeal', 'ss.38–42', 'regs 12, 16–30'],
        ['Avoidance', 'ss.43–51, 66', 'reg 31A (after closure)'],
        ['Secured creditors', 's.52', 'reg 21A, 37'],
        ['Waterfall', 's.53', 'reg 42'],
        ['Sale', 's.35(1)(f)', 'regs 32, 32A, 33, 36, Schedule I'],
        ['SCC', 's.35(2)', 'reg 31A'],
        ['Completion; dissolution', 's.54', 'regs 44, 45, 45A, 46']
      ] },
      { type: 'table', label: 'Numbers', title: 'Liquidation timeline', rows: [
        ['Step', 'Time'],
        ['Public announcement (Form B)', 'Within 5 days of appointment'],
        ['Last date for claims', '30 days from the liquidation commencement date'],
        ['Secured creditor’s election', 'Within 30 days of LCD (reg 21A; confirm current text); contribution within 90 days'],
        ['Verification of claims', '30 days from the last date'],
        ['Decision communicated', '7 days (s.40)'],
        ['Appeal against decision', '14 days (s.42)'],
        ['List of stakeholders', '45 days from the last date for claims'],
        ['SCC constituted', 'Within 60 days of LCD'],
        ['Preliminary report', '75 days from LCD'],
        ['Progress reports', 'Within 15 days of each quarter'],
        ['Going-concern sale attempt', '90 days from LCD (reg 32A)'],
        ['Distribution of proceeds', 'Within 90 days of receipt (reg 42)'],
        ['Completion', '1 year from LCD (reg 44)'],
        ['Dissolution order to registrar', '7 days (s.54(3))']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Liquidation as last resort', 'Swiss Ribbons (SC 2019)'],
        ['Removal of liquidator', 'Padamchand Jain v SBI; Venkata Sivakumar v IDBI (NCLAT)'],
        ['CoC has no role after liquidation', 'PNB v Kiran Shah (NCLAT)'],
        ['PF/gratuity outside the estate', 'Precision Fasteners; Sunil Kumar Jain v Sundaresh Bhatt (SC 2022)'],
        ['s.53 overrides s.327(7) Companies Act', 'Moser Baer Karamchari Union (SC 2023)'],
        ['Government dues as secured', 'State Tax Officer v Rainbow Papers (SC 2022) — contested'],
        ['Preferential transactions', 'Anuj Jain v Axis Bank (SC 2020)'],
        ['Avoidance after CIRP', 'Tata Steel BSL v Venus Recruiters (SC 2023)'],
        ['Private sale of perishable assets', 'Alchemist ARC v Moser Baer (NCLT 2019)']
      ] }
    ]
  }
];
LEARN.ibc['ibc-05'].cases = {
  'cl-padamchand': { title: 'Removal of a liquidator by the Adjudicating Authority', text: 'The module cites Padamchand Jain v State Bank of India and Venkata Sivakumar v IDBI Bank as decisions in which the NCLT or NCLAT considered the removal of a liquidator. The principle drawn from them: a liquidator is an officer acting under the supervision of the Adjudicating Authority; he must act fairly, impartially and with diligence, preserve the estate and follow the regulations. Where he fails — by delay, by acting against stakeholders’ interests, by bias, or by ignoring the regulations — the NCLT may replace him under s.34(4) read with its general jurisdiction under s.60(5), on its own or on the application of a stakeholder or the IBBI, and the IBBI proposes a replacement. Removal is not a punishment for a disagreement over commercial choices; it needs a failure of duty. Quote the specific reasons in the facts of the question when applying these cases.' },
  'cl-precision': { title: 'Provident fund, pension and gratuity dues in liquidation', text: 'Section 36(4)(a)(iii) excludes from the liquidation estate “all sums due to any workman or employee from the provident fund, the pension fund and the gratuity fund”. In decisions the module cites (including Precision Fasteners v EPFO), tribunals held that these dues are not part of the estate and must be paid to the employees in full, outside the s.53 waterfall, because the money belongs to them. In Sunil Kumar Jain v Sundaresh Bhatt (SC, 19 April 2022) the Supreme Court refined this: the exclusion applies to sums lying in the provident, pension and gratuity funds; where the employer had not created or contributed to such funds, there is nothing to exclude, and unpaid salaries for the CIRP period are CIRP costs only if the employees actually worked during that period. Workmen’s dues for the 24 months before liquidation rank under s.53(1)(b), and employees’ wages for 12 months under s.53(1)(c).' }
};


/* ───────────── Chapter 6 · Voluntary Liquidation of Companies ───────────── */
LEARN.ibc['ibc-06'] = [
  {
    id: 'ibc-06-t01', title: 'Voluntary liquidation: who can use it and why (s.59(1)–(2))',
    key: 'A corporate person that intends to liquidate itself and has not committed any default may start voluntary liquidation under s.59 and the IBBI (Voluntary Liquidation Process) Regulations, 2017; it is a members’ process for solvent entities — the company must have no debt or be able to pay all its debts in full from the sale of its assets, and must not be liquidated to defraud anyone.',
    body: [
      { type: 'p', text: 'Voluntary liquidation is the exit route for a healthy company, LLP or other corporate person that simply wants to close: its purpose is over, its business has become unviable, the promoters cannot manage it any more, a contract it existed for has ended, or it has had no operations for years and compliance costs are pointless. Unlike CIRP or insolvent liquidation, creditors do not start it and are not in control; the members decide, an insolvency professional is appointed as liquidator, and creditors only approve where the company owes them money.' },
      { type: 'list', items: [
        's.59(1): a corporate person “who intends to liquidate itself voluntarily and has not committed any default” may initiate voluntary liquidation proceedings under Chapter V of Part II.',
        's.59(2): it must meet the conditions and procedural requirements specified by the IBBI — the Voluntary Liquidation Process Regulations, 2017 (in force 1 April 2017).',
        'Corporate person includes a company, an LLP and any other body with limited liability (s.3(7)); s.59(3) sets conditions for companies, reg 3 for other corporate persons.',
        'The old voluntary winding-up provisions of the Companies Act, 2013 (ss.304–323) were omitted when s.59 came into force; voluntary winding up of companies is now only under the Code.',
        'Two mandatory conditions: (i) no debt, or ability to pay all debts in full from the proceeds of the assets sold in the liquidation; (ii) the company is not being liquidated to defraud any person.'
      ] },
      { type: 'table', label: 'Compare', title: 'Voluntary liquidation vs liquidation after CIRP', rows: [
        ['Point', 'Voluntary liquidation (s.59)', 'Liquidation (ss.33–54)'],
        ['Who starts it', 'Members (special resolution); creditors approve if debt exists', 'NCLT order after CIRP fails or CoC decides'],
        ['Solvency', 'Must be solvent; no default', 'Insolvent'],
        ['Liquidator', 'IP appointed by members', 'RP or IP appointed by NCLT'],
        ['NCLT’s role', 'Only at the end: dissolution order (s.59(8))', 'Orders liquidation, supervises, dissolves'],
        ['Regulations', 'Voluntary Liquidation Process Regulations, 2017', 'Liquidation Process Regulations, 2016'],
        ['Completion', '270 days (creditors approved) or 90 days (others) — reg 37', 'One year (reg 44)'],
        ['Provisions applied', 'ss.35–53 and Chapter VII “with such modifications as may be necessary” (s.59(6))', 'Directly']
      ] },
      { type: 'tip', text: 'If a voluntary liquidation question mentions any default on a debt, flag it first: s.59(1) is only for a person that “has not committed any default”. A company in default cannot use s.59; its route is CIRP (s.10 for the company itself).' }
    ]
  },
  {
    id: 'ibc-06-t02', title: 'Conditions for a company: declaration, resolution, creditors (s.59(3))',
    key: 'A majority of directors must declare on affidavit that they made a full inquiry and the company has no debt or will pay its debts in full, and that it is not being liquidated to defraud anyone — with two years’ audited accounts and a registered valuer’s report — then within four weeks the members pass a special resolution (or an ordinary resolution where the articles fix its duration or a dissolving event) appointing an IP as liquidator, and if the company owes any debt, creditors holding two-thirds in value approve within seven days.',
    body: [
      { type: 'table', label: 'Section 59(3)', title: 'Three steps for a company', rows: [
        ['Step', 'What', 'Time'],
        ['(a) Declaration', 'Majority of directors, verified by affidavit: full inquiry made; no debt or able to pay in full from asset sale; not liquidated to defraud any person', 'T (start)'],
        ['(b) Attachments', 'Audited financial statements and record of business operations for the previous two years (or since incorporation, whichever is later); registered valuer’s report on the assets, if any', 'With the declaration'],
        ['(c) Members’ resolution', 'Special resolution to liquidate voluntarily and appoint an IP as liquidator; or a resolution (ordinary) where the articles’ fixed duration has expired or a dissolving event has occurred, also appointing an IP', 'Within four weeks of the declaration'],
        ['Proviso: creditors', 'If the company owes any debt, creditors representing two-thirds in value of its debt approve the resolution', 'Within seven days of the resolution']
      ] },
      { type: 'list', items: [
        'Reg 3(2) adds: the declaration must list each debt of the corporate person on that date and state that it will be able to pay all of them in full from the proceeds of the assets sold.',
        'Other corporate persons (reg 3(1)): the declaration comes from a majority of designated partners (LLP) or of the governing body; the resolution is by a special majority of the partners or contributories, again within four weeks, with creditor approval within seven days.',
        'Creditor approval is by value, not by number: two-thirds of the total debt, counting all creditors.',
        'The declaration is a serious statement: making it without reasonable grounds can attract a penalty under s.65 (initiating liquidation fraudulently or with malicious intent: ₹1 lakh to ₹1 crore) and the offences in Chapter VII — the module stresses that the process must not be used “to defraud any person”.'
      ] },
      { type: 'draft', title: 'Declaration of solvency by the directors', lines: [
        '^DECLARATION OF SOLVENCY',
        '^[Under section 59(3)(a) of the Insolvency and Bankruptcy Code, 2016 read with regulation 3 of the IBBI (Voluntary Liquidation Process) Regulations, 2017]',
        '^{{Name of Company}} Private Limited (CIN {{CIN}})',
        'We, {{Director 1}} (DIN {{DIN}}) and {{Director 2}} (DIN {{DIN}}), being the majority of the directors of {{Name of Company}} Private Limited (“the Company”), do solemnly affirm and declare that:',
        '1. [[We have made a full inquiry into the affairs of the Company and, having done so, have formed the opinion that the Company has no debt, or that it will be able to pay its debts in full from the proceeds of the assets to be sold in the voluntary liquidation.]]',
        '2. [[The debts of the Company as on this date are listed in the Annexure, and the Company will be able to pay all of them in full from the proceeds of its assets.]]',
        '3. [[The Company is not being liquidated to defraud any person.]]',
        '4. We enclose the audited financial statements and record of business operations of the Company for the financial years {{year}} and {{year}}, and the report on the valuation of its assets prepared by {{name}}, Registered Valuer (Reg. No. {{number}}), dated {{date}}.',
        '|Annexure: Debts of the Company as on {{date}}|Amount (₹)',
        '|{{Creditor}}|{{amount}}',
        '|Total|{{amount}}',
        'We make this solemn declaration believing it to be true.',
        '>{{Director 1}}, Director, DIN {{DIN}}',
        '>{{Director 2}}, Director, DIN {{DIN}}',
        'Solemnly affirmed at {{place}} on {{date}} before me.',
        '>Notary / Oath Commissioner'
      ] }
    ]
  },
  {
    id: 'ibc-06-t03', title: 'Commencement, notice to ROC and IBBI, and effect (s.59(4)–(6); reg 4)',
    key: 'The company must notify the Registrar of Companies and the IBBI within seven days of the resolution (or of the creditors’ approval); voluntary liquidation is deemed to commence on the date of the special resolution, subject to creditor approval; from then the company stops business except what is needed for a beneficial winding up but continues to exist until the NCLT dissolves it, and ss.35–53 and Chapter VII apply with necessary modifications.',
    body: [
      { type: 'list', items: [
        's.59(4): notify the ROC and the IBBI about the resolution within seven days of the resolution or the subsequent creditors’ approval, as the case may be.',
        's.59(5): subject to creditors’ approval, proceedings are deemed to commence from the date of passing the special resolution — this is the liquidation commencement date (LCD) from which every other timeline runs.',
        's.59(6): ss.35–53 (liquidator’s powers, estate, claims, avoidance, secured creditors, waterfall) and Chapter VII (offences and penalties) apply with such modifications as may be necessary.',
        'Reg 4: from the LCD the corporate person ceases to carry on business except as required for its beneficial winding up; it continues to exist until dissolved under s.59(8).',
        'On the LCD the board’s powers effectively pass to the liquidator for the purposes of the liquidation; the members become contributories.'
      ] },
      { type: 'table', label: 'MCA filings', title: 'What the company files with the Registrar', rows: [
        ['Event', 'Form', 'Time'],
        ['Special resolution for voluntary liquidation', 'MGT-14', 'Code: notify within 7 days (s.59(4)); Companies Act s.117 allows 30 days, but the Code’s 7 days governs the notice'],
        ['Declaration of solvency and other declarations; later the liquidator’s reports', 'GNL-2', 'With or soon after the resolution; reports as they are made'],
        ['Status on MCA master data after these are taken on record', '“Under Liquidation”', '—'],
        ['NCLT dissolution order', 'INC-28', 's.59(9): copy forwarded within 14 days of the order; status then shows “Dissolved”']
      ] },
      { type: 'pyq', session: 'June 2025', marks: 7, q: 'Bhuj Tools Co. (P) Ltd is voluntarily liquidated. (iii) What forms are filed with the ROC at commencement, within what period, and what does MCA master data show? (iv) Must annual forms be filed before the NCLT’s final order? (v) What is filed after the NCLT order, and when does “dissolved” appear?', a: [
        '(iii) Special resolution in MGT-14 and the declaration of solvency with other declarations in GNL-2, within seven days (s.59(4)); status changes to “Under Liquidation”.',
        '(iv) Guideline answer: no — the board no longer has powers and members become contributories; instead the liquidator files reports (preliminary, annual status, final). Mention that the liquidator’s audited liquidation accounts replace the annual financial statements.',
        '(v) The certified copy of the NCLT order is filed in INC-28; s.59(9) requires the copy within 14 days (the guideline answer cites NCLT Rule 161’s 30-day default — quote s.59(9) first, as the Code is specific). On approval of INC-28 the status becomes “Dissolved”.'
      ] },
      { type: 'tip', text: 'Questions on ROC forms reward exact names: MGT-14 (resolution), GNL-2 (declarations, reports), INC-28 (NCLT order). Tab s.59(4), (5) and (9) together; they give the three statutory time limits (7 days, deemed commencement, 14 days).' }
    ]
  },
  {
    id: 'ibc-06-t04', title: 'The liquidator: eligibility, independence, fee and duties (regs 5–8)',
    key: 'Only an insolvency professional who, with every partner or director of his insolvency professional entity, is independent of the corporate person may be appointed; independence means eligibility to be an independent director under s.149 of the Companies Act, not being a related party, and not having been in the last three years an employee, proprietor or partner of its audit firm, or of a legal or consulting firm earning 10% or more of its turnover from it; the fee is fixed by the members’ resolution and is a liquidation cost.',
    body: [
      { type: 'list', items: [
        'Eligibility (reg 6): the IP must be independent of the corporate person, and so must every partner or director of the insolvency professional entity of which he is a partner or director; he must not be under a restriction by the IBBI and must hold an Authorisation for Assignment.',
        'Independence (Explanation to reg 6) — he (a) is eligible to be an independent director under s.149 of the Companies Act, where the corporate person is a company; (b) is not a related party; and (c) has not, at any time in the last three years, been an employee, proprietor or partner of (i) its statutory, secretarial or cost audit firm, or (ii) a legal or consulting firm whose transactions with the corporate person made up 10% or more of the firm’s gross turnover.',
        'Fee (reg 7): fixed by the resolution appointing him; it forms part of the liquidation cost, paid before any distribution.',
        'Powers (s.35 applied by s.59(6)): verify claims, take custody of assets, carry on the business for beneficial liquidation, sell assets, raise interim finance, engage professionals, file and defend suits in the name of the corporate person, investigate its affairs, apply for avoidance of transactions.',
        'Duties: act with integrity and independence, keep proper books and records, open a separate bank account, consult stakeholders where needed, prepare reports, and complete the process within the time in reg 37.'
      ] },
      { type: 'draft', title: 'Special resolution: voluntary liquidation and appointment of liquidator', lines: [
        '^{{NAME OF COMPANY}} PRIVATE LIMITED',
        '^CIN: {{CIN}} · Registered office: {{address}}',
        '^Extract of the special resolution passed at the Extraordinary General Meeting held on {{date}} at {{time}} at {{place}}',
        'Item 1: Voluntary liquidation of the Company',
        'RESOLVED THAT [[pursuant to section 59 of the Insolvency and Bankruptcy Code, 2016 read with the Insolvency and Bankruptcy Board of India (Voluntary Liquidation Process) Regulations, 2017 and the applicable provisions of the Companies Act, 2013, and subject to the approval of creditors representing two-thirds in value of the debts of the Company within seven days of this resolution,]] the Company be liquidated voluntarily.',
        'Item 2: Appointment of liquidator',
        'RESOLVED FURTHER THAT {{Name}}, Insolvency Professional (Registration No. {{IBBI/IPA-…}}), [[who has given written consent, holds a valid Authorisation for Assignment and is independent of the Company within regulation 6 of the said Regulations,]] be and is hereby appointed as the liquidator of the Company on a remuneration of ₹{{amount}} (Rupees {{in words}}) [[exclusive of the costs of engaging other professionals, statutory expenses, publication of notices, other incidental expenses and applicable taxes]].',
        'RESOLVED FURTHER THAT [[the directors of the Company and the liquidator be and are hereby severally authorised to file the necessary forms with the Registrar of Companies, intimate the Insolvency and Bankruptcy Board of India within seven days, and do all acts necessary to give effect to these resolutions.]]',
        '>Certified true copy',
        '>For {{Name of Company}} Private Limited',
        '>{{Name}}, Director, DIN {{DIN}}',
        'Date: {{date}} · Place: {{place}}'
      ] }
    ]
  },
  {
    id: 'ibc-06-t05', title: 'Public announcement and reports (regs 9, 14; reporting)',
    key: 'Within five days of the liquidation commencement date the liquidator makes a public announcement in Form A — in one English and one regional newspaper with wide circulation where the registered and principal offices are, on the corporate person’s website and on the IBBI website — calling for claims by a last date 30 days from commencement; he files a Preliminary Report within 45 days of commencement, an Annual Status Report if the process runs beyond a year, minutes of consultations, and a Final Report.',
    body: [
      { type: 'list', items: [
        'Public announcement (reg 14): Form A; within five days of the LCD; last date for claims 30 days from the LCD; in one English and one regional language newspaper with wide circulation at the registered office, principal office and any place of material business operations; also on the website of the corporate person and the IBBI (public.ann@ibbi.gov.in in practice).',
        'Preliminary Report (reg 9), within 45 days of the LCD, to the corporate person: capital structure; estimates of assets and liabilities as on the LCD based on its books; whether he intends to inquire further into the promotion, formation or failure of the corporate person or the conduct of its business; and the proposed plan of action, with timeline and estimated liquidation costs.',
        'Annual Status Report (reg 37(2)–(3)): if the process continues beyond 12 months, he holds a meeting of contributories within 15 days of the end of each 12 months and presents a report on the list of stakeholders, unsold assets and distributions, material litigation and avoidance applications, with audited liquidation accounts.',
        'Minutes of consultations with stakeholders, and the Final Report (reg 38).',
        'Reports are available to a stakeholder on written application, payment of the cost and an undertaking to keep them confidential and not use them for undue gain or loss.'
      ] },
      { type: 'tip', text: 'The voluntary preliminary report is due in 45 days; the insolvent-liquidation preliminary report is due in 75 days (Chapter 5). Examiners like this contrast.' }
    ]
  },
  {
    id: 'ibc-06-t06', title: 'Claims and their proof (regs 15–30)',
    key: 'Every stakeholder proves its claim, with interest, as on the liquidation commencement date; financial creditors must file only by electronic means in Form C, while operational creditors (Form B), workmen and employees (Form D) and other stakeholders (Form F) may file in person, by post or electronically; a secured creditor proves its security from information-utility records, the ROC’s charge certificate, CERSAI registration or other documents; the liquidator verifies claims within 30 days of the last date and a creditor may appeal to the NCLT under s.42.',
    body: [
      { type: 'table', label: 'Claim forms', title: 'Voluntary Liquidation Regulations, Schedule I', rows: [
        ['Claimant', 'Regulation', 'Form', 'Mode'],
        ['Operational creditor (not workman/employee)', 'reg 16', 'Form B', 'In person, by post or electronically'],
        ['Financial creditor', 'reg 17', 'Form C', 'Electronic means only'],
        ['Workman or employee', 'reg 18', 'Form D', 'In person, by post or electronically'],
        ['Authorised representative of workmen/employees', 'reg 18(2)', 'Form E', 'In person, by post or electronically'],
        ['Any other stakeholder', 'reg 19', 'Form F', 'In person, by post or electronically']
      ] },
      { type: 'list', items: [
        'Proof (reg 15): claims for debts or dues, including interest, as on the LCD.',
        'Security interest (reg 20): records of an information utility; certificate of registration of charge issued by the ROC; proof of registration with CERSAI; or other relevant documents that adequately establish it.',
        'Negotiable instruments (reg 21): the bill, note or security must be produced before the claim is admitted.',
        'Substantiation (reg 22): the liquidator may call for more evidence or clarification. Unascertained claims (reg 24): he makes the best estimate after consulting the claimant and the corporate person.',
        'Verification (reg 29): within 30 days from the last date for receipt of claims; admit or reject in whole or part under s.40; appeal to the NCLT under s.42 (14 days).',
        'List of stakeholders (reg 30): within 45 days from the last date for claims.',
        'Viyes Consultancy v Registrar of Companies (NCLT): where no claims were received after the public announcement and all s.59 compliances were made, the company was ordered dissolved.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'In a voluntary liquidation, both operational and financial creditors filed their claims by post. Is the financial creditors’ mode valid? Which forms apply to each stakeholder?', a: [
        'Regs 16–19 of the Voluntary Liquidation Regulations: OC — Form B, in person/post/electronic; FC — Form C, electronic only; workmen/employees — Form D; others — Form F.',
        'Conclusion: the financial creditors’ claims by post are not in the prescribed mode; they must file electronically. The operational creditors’ postal claims are valid.',
        'The printed guideline answer gives Form D for “other stakeholders”; the module and regulations give Form F — write Form F.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'ABC Bank’s charge is not recorded in any information utility; it produces the ROC’s certificate of registration of charge, the mortgage deed and the sanction letter. How can a security interest be proved in voluntary liquidation?', a: [
        'Reg 20: by IU records, the ROC charge certificate, CERSAI registration, or other relevant documents that adequately establish it.',
        'The ROC certificate alone suffices; the deed and sanction letter are “other relevant documents” supporting it. The absence of an IU record is not fatal.'
      ] }
    ]
  },
  {
    id: 'ibc-06-t07', title: 'Sale, bank account and distribution (regs 31–35)',
    key: 'The liquidator values and sells assets in the manner and mode approved by the corporate person, pays every receipt into a scheduled-bank account “in voluntary liquidation” by the next working day, makes payments above ₹5,000 only by cheque or online transfer, deducts liquidation costs and distributes the proceeds within six months of receipt in the s.53 order, and may, with the corporate person’s approval, distribute in kind an asset that cannot readily be sold.',
    body: [
      { type: 'list', items: [
        'Sale (reg 31): assets are valued and sold in the manner and mode approved by the corporate person, complying with any applicable statute. “Assets” include an asset, all assets, a set or a parcel of assets.',
        'Bank account (reg 34): opened in a scheduled bank in the name of the corporate person followed by “in voluntary liquidation”; all receipts deposited without deduction not later than the next working day; money used only under s.53(1); payments above ₹5,000 by cheque or online banking.',
        'Distribution (reg 35): within six months from receipt of the amount; liquidation costs deducted first; with the corporate person’s approval, an asset that cannot readily or advantageously be sold may be distributed among stakeholders in kind.',
        'Order of payment: s.53 applies (s.59(6)) — in practice creditors are paid in full, and the surplus goes to preference and then equity shareholders in proportion to their holdings and rights.',
        'Tax on distribution to shareholders: under the Income-tax Act, 1961 the amount up to the company’s accumulated profits is a deemed dividend (s.2(22)(c)) taxable in the shareholder’s hands, and the balance is a capital receipt for capital gains (s.46(2)); dividend distribution tax, mentioned in older case papers such as Nippei Toyama, was abolished from 1 April 2020. The Income-tax Act, 2025 (from 1 April 2026) renumbers these provisions — check the equivalent sections.'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 9, q: 'Bhuj Tools Co. (P) Ltd: 20,00,000 equity shares of ₹10 (Tessilis Technology, Italy 15,80,000; P Dave 2,00,000; Shah 2,00,000; Girija Kapadia 20,000). Bank and cash ₹94,48,300; short-term advances ₹2,03,977 not realisable; expenses ₹14,48,300 (liquidation fee ₹11,62,000 and others ₹2,86,300). (i) Amount available for shareholders? (ii) Shareholder-wise distribution schedule with percentages.', a: [
        '(i) Realised: only cash and bank ₹94,48,300 (advances not realisable). Less liquidation fee ₹11,62,000 and other expenses ₹2,86,300 = ₹14,48,300. Available: ₹80,00,000.',
        '(ii) ₹80,00,000 ÷ 20,00,000 shares = ₹4 per share. Tessilis ₹63,20,000 (79%); P Dave ₹8,00,000 (10%); Shah ₹8,00,000 (10%); Girija Kapadia ₹80,000 (1%); total ₹80,00,000 (100%).',
        'Presentation: show the computation as a table, and note that the remittance to the Italian shareholder needs FEMA compliance and tax deduction at source.'
      ] },
      { type: 'example', text: 'A dormant company realises ₹1.2 crore. Liquidator’s fee and costs ₹6 lakh; a trade creditor of ₹4 lakh is paid in full; ₹1.10 crore remains. Its capital is 10 lakh equity shares of ₹10 (₹1 crore) and accumulated profits are ₹15 lakh. Each shareholder receives ₹11 per share. Of the ₹1.10 crore, ₹15 lakh is deemed dividend (accumulated profits) and ₹95 lakh is the capital receipt for computing capital gains against the cost of the shares.' }
    ]
  },
  {
    id: 'ibc-06-t08', title: 'Completion, unclaimed amounts, suspension and dissolution (regs 37–41; s.59(7)–(9))',
    key: 'The liquidator should complete the process and file the Final Report within 270 days of commencement where creditors approved the resolution, and within 90 days in other cases; unclaimed dividends and undistributed proceeds go into the Corporate Voluntary Liquidation Account maintained by the IBBI before the dissolution application (late deposit carries 12% interest); if he finds the person cannot pay its debts in full or the liquidation is meant to defraud, he applies to the NCLT to suspend the process; on completion the NCLT dissolves the person and the order goes to the registrar within 14 days.',
    body: [
      { type: 'table', label: 'Numbers', title: 'Completion and closure', rows: [
        ['Item', 'Rule'],
        ['Completion where creditors approved', '270 days from LCD (reg 37(1)(a))'],
        ['Completion in other cases', '90 days from LCD (reg 37(1)(b))'],
        ['Process beyond 12 months', 'Contributories’ meeting within 15 days after each 12 months + Annual Status Report'],
        ['Unclaimed dividends / undistributed proceeds', 'Into the Corporate Voluntary Liquidation Account before the s.59(7) application (reg 39)'],
        ['Late deposit', '12% a year interest from the due date'],
        ['Statement of amounts deposited', 'Form G, to the registrar and the IBBI'],
        ['Withdrawal by a stakeholder', 'Form I — to the liquidator before dissolution; to the IBBI after'],
        ['Final Report with compliance certificate', 'Form H, with the s.59(7) application'],
        ['Copy of dissolution order to registrar', '14 days (s.59(9))'],
        ['Records', 'Electronic copies 8 years; physical copies 3 years after dissolution (reg 41)']
      ] },
      { type: 'list', items: [
        'Final Report (reg 38): audited liquidation accounts (receipts and payments since the LCD); a statement that the assets have been disposed of, the debt discharged to the creditors’ satisfaction, and no litigation is pending or sufficient provision has been made for it; a sale statement showing realised value, cost of realisation, manner of sale, and an explanation if realisation fell short of the registered valuer’s value. It goes to the registrar and the IBBI, and with Form H to the NCLT.',
        'Suspension (reg 40): if the liquidator believes the liquidation is being done to defraud a person, or that the corporate person will not be able to pay its debts in full from the sale of its assets, he applies to the NCLT to suspend the process and for appropriate orders.',
        'Dissolution (s.59(7)–(8)): when the affairs are completely wound up and assets completely liquidated, the liquidator applies to the NCLT; it orders that the corporate person is dissolved from the date of the order.',
      ] },
      { type: 'caselaw', text: 'Central Inland Water Transport Corporation Ltd (NCLT Kolkata, 28 September 2018): the voluntary liquidation was suspended because the debts had not been discharged to the creditors’ satisfaction and litigation was pending — the twin requirements of the Final Report under reg 38.', ref: 'cl-ciwtc' },
      { type: 'caselaw', text: 'Nippei Toyama India Pvt Ltd (NCLT Mumbai): dissolution ordered once the liquidator’s final report and the auditor’s certificate showed all assets liquidated, creditors satisfied, no pending litigation and nothing due to the IEPF; the order to be served on the ROC within 14 days.', ref: 'cl-nippei' },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: 'Bharti Gym Equipment Ltd, a dividend-paying company, is in voluntary liquidation; some shareholders never claimed dividends declared earlier, which lie in the Unclaimed Dividend Account. Advise the liquidator.', a: [
        's.59(1): a solvent person with no default may liquidate voluntarily.',
        'Reg 39: deposit unclaimed dividends and undistributed proceeds, with income earned, into the Corporate Voluntary Liquidation Account (Public Account of India, operated by the IBBI) before applying under s.59(7); late deposit carries 12% interest.',
        'Submit evidence of deposit and Form G (nature of the amount, names and last known addresses of those entitled) to the registrar and the IBBI; take the IBBI’s receipt.',
        'A shareholder may later claim in Form I — to the liquidator before dissolution (he seeks release from the IBBI and reports the distribution to the NCLT), or to the IBBI after dissolution.',
        'Mention: dividends already transferred to the IEPF under s.124 of the Companies Act follow that law; amounts still lying in the company’s Unclaimed Dividend Account at liquidation follow reg 39.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 4, q: 'What is the liquidator’s role if the corporate person will not be able to pay its debts in full from the sale of its assets?', a: [
        'Reg 40(2): apply to the NCLT to suspend the voluntary liquidation and for such orders as it deems fit.',
        'Reason: s.59 is only for solvent persons; an insolvent person belongs in CIRP or liquidation under Chapters II–III.'
      ] }
    ]
  },
  {
    id: 'ibc-06-t09', title: 'Step-by-step timeline of voluntary liquidation',
    key: 'Board meeting and declaration (T) → EGM special resolution within four weeks (T+28 = liquidation commencement) → creditors’ approval within seven days → ROC and IBBI notice within seven days → public announcement within five days → claims by 30 days → preliminary report by 45 days → verification in 30 days and stakeholder list in 45 days from the last claim date → distribution within six months of each receipt → Final Report and dissolution application within 270 or 90 days → dissolution order sent to the registrar within 14 days.',
    body: [
      { type: 'table', label: 'Timeline', title: 'From board meeting to dissolution', rows: [
        ['Day', 'Step', 'Authority'],
        ['T', 'Board meeting: approve voluntary liquidation, declaration of solvency, propose liquidator and valuer, call EGM', 's.59(3)(a)–(b)'],
        ['T+28 (max)', 'EGM: special resolution; appoint IP and fix fee — liquidation commencement date', 's.59(3)(c), (5)'],
        ['LCD+7', 'Creditors holding two-thirds in value approve (if debt exists)', 'Proviso, s.59(3)'],
        ['+7 of resolution/approval', 'Notify ROC (MGT-14, GNL-2) and IBBI', 's.59(4)'],
        ['LCD+5', 'Public announcement in Form A', 'reg 14'],
        ['LCD+30', 'Last date for claims', 'reg 14'],
        ['LCD+45', 'Preliminary Report', 'reg 9'],
        ['Last date+30', 'Verification of claims', 'reg 29'],
        ['Last date+45', 'List of stakeholders', 'reg 30'],
        ['Within 6 months of receipt', 'Distribution', 'reg 35'],
        ['LCD+270 / LCD+90', 'Final Report; deposit unclaimed amounts; apply for dissolution', 'regs 37–39; s.59(7)'],
        ['Order+14', 'Copy of dissolution order to the registrar (INC-28)', 's.59(9)']
      ] },
      { type: 'tip', text: 'Draw this timeline from memory in your bare act’s margin beside s.59. In a long case question, put the dates of the facts against it: most marks come from spotting the one step that was late or skipped.' }
    ]
  },
  {
    id: 'ibc-06-t10', title: 'Open-book kit: Chapter 6',
    key: 'A one-page finder for voluntary liquidation: the Code and Regulation numbers, the timelines, the forms and the cases to cite.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Code', 'Voluntary Liquidation Regulations'],
        ['Who may initiate', 's.59(1)–(2)', '—'],
        ['Conditions (company)', 's.59(3)', 'reg 3(2) (list of debts)'],
        ['Conditions (LLP, others)', '—', 'reg 3(1)'],
        ['Notice; commencement', 's.59(4)–(5)', '—'],
        ['Effect of liquidation', 's.59(6)', 'reg 4'],
        ['Liquidator: eligibility, fee', 's.35 (applied)', 'regs 6–7'],
        ['Preliminary report', '—', 'reg 9'],
        ['Public announcement', '—', 'reg 14, Form A'],
        ['Claims; forms; security', 'ss.38–42 (applied)', 'regs 15–30'],
        ['Sale; bank account; distribution', 's.53 (applied)', 'regs 31, 34, 35'],
        ['Completion; annual report', '—', 'reg 37'],
        ['Final report', 's.59(7)', 'reg 38, Form H'],
        ['Unclaimed amounts', '—', 'reg 39, Forms G and I'],
        ['Fraud or insolvency found', '—', 'reg 40'],
        ['Dissolution; copy to registrar', 's.59(8)–(9)', 'reg 41 (records)']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Accounts with declaration', 'Two years (or since incorporation)'],
        ['Resolution after declaration', 'Four weeks'],
        ['Creditor approval', 'Two-thirds in value, within seven days'],
        ['Notice to ROC and IBBI', 'Seven days'],
        ['Public announcement', 'Five days from LCD'],
        ['Last date for claims', '30 days from LCD'],
        ['Preliminary Report', '45 days from LCD'],
        ['Verification / stakeholder list', '30 / 45 days from last date'],
        ['Cash payments', 'Above ₹5,000 by cheque or online only'],
        ['Distribution', 'Six months of receipt'],
        ['Completion', '270 days (creditors approved) / 90 days'],
        ['Late deposit interest', '12% a year'],
        ['Copy of dissolution order', '14 days'],
        ['Independence look-back', 'Three years; 10% turnover test']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Debts unpaid or litigation pending → suspension', 'Central Inland Water Transport Corporation (NCLT Kolkata 2018)'],
        ['No claims received; dissolution ordered', 'Viyes Consultancy v ROC (NCLT)'],
        ['Final report and dissolution; serve ROC in 14 days', 'Nippei Toyama India (NCLT Mumbai)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Voluntary liquidation in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2024', 'Claim forms and mode for FCs; inability to pay in full (reg 40)', '5 + 4'],
        ['June 2025', 'Distribution computation; shareholder schedule; MGT-14/GNL-2/INC-28; annual filings', '3 + 6 + 3 + 2 + 2'],
        ['Dec 2025', 'Unclaimed dividends (reg 39)', '5'],
        ['June 2026', 'Proof of security interest (reg 20)', '2']
      ] }
    ]
  }
];
LEARN.ibc['ibc-06'].cases = {
  'cl-ciwtc': { title: 'Central Inland Water Transport Corporation Ltd', citation: 'C.A. (IB) No. 791/KB/2018, NCLT Kolkata, 28 September 2018', text: 'A Central public sector company resolved to liquidate voluntarily under s.59 and its liquidator applied for dissolution. The NCLT examined the Final Report against reg 38 of the Voluntary Liquidation Regulations, which requires a statement that the debt of the corporate person has been discharged to the satisfaction of the creditors and that no litigation is pending against it (or that sufficient provision has been made). Neither condition was met: dues remained and proceedings were pending. The Tribunal held that dissolution could not be ordered while either requirement was unmet and suspended the voluntary liquidation. Use it for questions where a company seeks dissolution with debts or cases outstanding: the answer is that the liquidator must first discharge or provide for them, and the NCLT will not dissolve until he does.' },
  'cl-nippei': { title: 'Nippei Toyama India Pvt Ltd', citation: 'NCLT Mumbai Bench, petition under s.59(7)', text: 'Incorporated in 2007 to provide engineering services and trade in automotive components, the company had stopped all business. Its members resolved at an EGM on 28 September 2017 to liquidate voluntarily, after the directors declared on affidavit (27 September 2017) that it had no debts or could pay them in full and was not being wound up to defraud anyone, attaching audited accounts for the two previous years. Creditors and tax were paid; accumulated profits of ₹53,06,973 (as dividend) and the share capital of ₹1 crore were paid to members. An independent auditor certified the books for the liquidation period, the absence of litigation, of loss-making long-term contracts and of any amount due to the Investor Education and Protection Fund. The liquidator filed the Final Report with the ROC in Form GNL-2 and applied under s.59(7). The NCLT, satisfied that the affairs were completely wound up and the assets completely liquidated, ordered dissolution from the date of its order and directed that a copy be served on the ROC within 14 days. Note: the dividend distribution tax paid in this case was abolished from 1 April 2020.' }
};

/* ───────────── Chapter 7 · Adjudication and Appeals for Corporate Persons ───────────── */
LEARN.ibc['ibc-07'] = [
  {
    id: 'ibc-07-t01', title: 'The Adjudicating Authority for corporate persons (s.60(1)–(3))',
    key: 'For insolvency resolution and liquidation of corporate persons, including their corporate and personal guarantors, the Adjudicating Authority is the NCLT bench with territorial jurisdiction over the place of the registered office; once a corporate debtor’s CIRP or liquidation is pending before an NCLT, applications against its corporate or personal guarantors must be filed before that same NCLT, and such proceedings pending elsewhere stand transferred to it.',
    body: [
      { type: 'list', items: [
        's.60(1): the NCLT having territorial jurisdiction over the place where the registered office of the corporate person is located.',
        's.60(2): where a CIRP or liquidation of a corporate debtor is pending before an NCLT, an application for the insolvency resolution, liquidation or bankruptcy of its corporate guarantor or personal guarantor is filed before that NCLT.',
        's.60(3): such a proceeding of a guarantor pending in any court or tribunal stands transferred to the NCLT dealing with the corporate debtor.',
        'Two roles: administrative — is the application complete under s.7, 9 or 10, or defective? — and judicial — should it be admitted or rejected?',
        'Fortune Plastech v Avni Energy Solutions (NCLT Bengaluru): a s.9 petition against a company registered in Andhra Pradesh was filed in Bengaluru; it was withdrawn with liberty to file before the correct bench. The registered office decides the bench, not where business is done.',
        'E S Krishnamurthy v Bharath Hi-Tech Builders (SC, 2021): under s.7(5) the NCLT may only admit or reject; it cannot keep an application pending to push the parties to settle.'
      ] },
      { type: 'caselaw', text: 'State Bank of India v V. Ramakrishnan (SC, 14 August 2018): the s.14 moratorium does not protect a personal guarantor of the corporate debtor; the 2018 amendment (s.14(3)(b)) confirms this. The module’s older references to SBI v D.S. Rajendra Kumar (NCLAT 2018) and Sanjeev Shriya v SBI (Allahabad HC 2017), which treated parallel proceedings against debtor and guarantor as problematic, should be read with this ruling and with s.60(2)–(3), which route guarantors to the same NCLT.' },
      { type: 'table', label: 'NCLT benches', title: 'Benches and the States they cover (as the module lists them; check the current MCA notification)', rows: [
        ['Bench', 'Territory'],
        ['Principal Bench and New Delhi Bench', 'Delhi'],
        ['Ahmedabad', 'Gujarat; Dadra and Nagar Haveli and Daman and Diu'],
        ['Allahabad (Prayagraj)', 'Uttar Pradesh; Uttarakhand'],
        ['Amaravati', 'Andhra Pradesh'],
        ['Bengaluru', 'Karnataka'],
        ['Chandigarh', 'Himachal Pradesh; Jammu and Kashmir; Ladakh; Punjab; Chandigarh; Haryana'],
        ['Chennai', 'Tamil Nadu; Puducherry'],
        ['Cuttack', 'Odisha; Chhattisgarh'],
        ['Guwahati', 'Arunachal Pradesh, Assam, Manipur, Mizoram, Meghalaya, Nagaland, Sikkim, Tripura'],
        ['Hyderabad', 'Telangana'],
        ['Indore', 'Madhya Pradesh'],
        ['Jaipur', 'Rajasthan'],
        ['Kochi', 'Kerala; Lakshadweep'],
        ['Kolkata', 'Bihar; Jharkhand; West Bengal; Andaman and Nicobar Islands'],
        ['Mumbai', 'Maharashtra; Goa']
      ] },
      { type: 'tip', text: 'In a “which forum?” question, write three lines: the person (corporate debtor, guarantor, individual), the section (s.60 for corporate persons; s.179 and the DRT for individuals and firms not covered by s.60(2)), and the bench by registered office. Then deal with any guarantor under s.60(2).' }
    ]
  },
  {
    id: 'ibc-07-t02', title: 'What the NCLT can decide: s.60(5) and its limits',
    key: 'Notwithstanding any other law, the NCLT may entertain any application or proceeding by or against the corporate debtor, any claim by or against it — including claims by or against its subsidiaries situated in India — and any question of priorities, law or fact arising out of or in relation to the insolvency resolution or liquidation; but this residuary power reaches only disputes that arise from or relate to the insolvency, not ordinary contractual or public-law disputes.',
    body: [
      { type: 'list', items: [
        's.60(5)(a): any application or proceeding by or against the corporate debtor or corporate person.',
        's.60(5)(b): any claim made by or against the corporate debtor or corporate person, including claims by or against any of its subsidiaries situated in India — a foreign subsidiary is outside this clause.',
        's.60(5)(c): any question of priorities or of law or fact arising out of or in relation to the insolvency resolution or liquidation proceedings.',
        'The NCLT is not a general civil court: it cannot decide questions of public law (grant, renewal or cancellation of government leases and licences) or disputes that would exist whether or not the debtor was insolvent.'
      ] },
      { type: 'caselaw', text: 'Gujarat Urja Vikas Nigam v Amit Gupta (SC, 8 March 2021): the NCLT may use s.60(5)(c) to stay termination of a power purchase agreement terminated solely because CIRP began (an ipso facto clause), where termination would cause the corporate death of the debtor. But it must not usurp other courts’ jurisdiction, must not set aside terminations on grounds unrelated to insolvency, and must be cautious where termination only dilutes value without killing the debtor.', ref: 'cl-gujarat-urja' },
      { type: 'caselaw', text: 'Tata Consultancy Services v Vishal Ghisulal Jain, RP of SK Wheels (SC, 2021): TCS terminated a contract for the debtor’s deficient performance, not because of insolvency. The NCLT could not invoke s.60(5)(c) to stay that termination; doing so would rewrite the parties’ agreement.' },
      { type: 'caselaw', text: 'Embassy Property Developments v State of Karnataka (SC, 2019): a decision of the State Government on a mining lease is a public-law matter; the NCLT cannot set it aside under s.60(5); the remedy is a writ petition before the High Court.' },
      { type: 'tip', text: 'Subsidiary questions (asked Dec 2024) are answered in Chapter 1’s past-question box: Indian subsidiaries are within s.60(5)(b); a foreign subsidiary is not. Tab s.60(5) and write “situated in India” in the margin.' }
    ]
  },
  {
    id: 'ibc-07-t03', title: 'Limitation and the moratorium (s.60(6); s.238A)',
    key: 'In computing limitation for any suit or application by or against a corporate debtor under moratorium, the period of the moratorium is excluded (s.60(6)), and the Limitation Act, 1963 applies to proceedings before the NCLT, NCLAT, DRT and DRAT under the Code (s.238A); for s.7 and s.9 applications the period is three years from default under Article 137, extendable by written acknowledgement under s.18 of the Limitation Act.',
    body: [
      { type: 'list', items: [
        's.60(6): the moratorium period is excluded “notwithstanding anything contained in the Limitation Act, 1963 or in any other law”.',
        'New Delhi Municipal Council v Minosha India (SC, 2022): CIRP and moratorium from May 2018, plan approved November 2019; the debtor sought appointment of an arbitrator in November 2020. The Court held that s.60(6) excludes the entire moratorium period for proceedings by the corporate debtor as well, and an application under s.11(6) of the Arbitration Act by the debtor is not barred by s.14.',
        's.238A (2018): the Limitation Act applies to proceedings and appeals under the Code. B.K. Educational Services v Parag Gupta (SC, 2018): Article 137 applies — three years from the date of default.',
        'Dena Bank v C. Shivakumar Reddy (SC, 2021): a s.7 application in Form 1 is not a plaint; a time-barred claim revives if the debtor acknowledged the debt in writing (including in a balance sheet) before limitation expired, giving a fresh three years.',
        'Sesh Nath Singh v Baidyabati Sheoraphuli Co-op Bank (SC, 2021): s.14 of the Limitation Act (time spent bona fide in another forum, e.g. SARFAESI proceedings) can be excluded for a s.7 application.'
      ] },
      { type: 'tip', text: 'The limitation case study (Phoenix ARC, June 2026) is set out in Chapter 2’s past-question box. In any limitation answer, state in order: Article 137 (three years from default), the default date, any s.18 acknowledgement, any s.14 or s.60(6) exclusion, then conclude.' }
    ]
  },
  {
    id: 'ibc-07-t04', title: 'Appeal to the NCLAT (s.61)',
    key: 'Any person aggrieved by an NCLT order under Part II may appeal to the NCLAT within 30 days, extendable by not more than 15 days for sufficient cause; an order approving a resolution plan can be challenged only on the five grounds in s.61(3), and a liquidation order only for material irregularity or fraud (s.61(4)); limitation runs from the date the order is pronounced, not from when a certified copy is obtained.',
    body: [
      { type: 'table', label: 'Section 61', title: 'Appeals to the NCLAT', rows: [
        ['Point', 'Rule'],
        ['Who', 'Any person aggrieved by an order of the NCLT under Part II'],
        ['Time', '30 days; NCLAT may allow a further period of not more than 15 days for sufficient cause'],
        ['Against s.31 approval: grounds (s.61(3))', '(i) plan contravenes any law in force; (ii) material irregularity by the RP during the CIRP; (iii) debts of operational creditors not provided for as specified by the IBBI; (iv) CIRP costs not provided for in priority; (v) plan does not comply with any other criteria specified by the IBBI'],
        ['Against s.33 liquidation order (s.61(4))', 'Material irregularity or fraud committed in relation to the order'],
        ['Pre-pack orders (Chapter III-A)', 'Approval of a pre-pack plan under s.54L: grounds in s.61(3A) (inserted 2021); liquidation orders in a pre-pack: s.61(4) as amended — check the bare act']
      ] },
      { type: 'list', items: [
        'Start of limitation: V. Nagarajan v SKS Ispat and Power (SC, 2021) — time runs from the date the order is pronounced in the party’s presence; the party cannot wait indefinitely for a certified copy. National Spot Exchange v Anil Kohli (SC, 2021) — the NCLAT cannot condone delay beyond the 15 extra days, and Article 142 is not used to override this.',
        'Who can appeal for the debtor after admission: Steel Konnect (India) v Hero FinCorp (NCLAT, 2017) — the suspended board, an officer or an authorised representative may appeal against admission; suspension of the board under s.17 does not remove the directors.',
        'Uttam Galva Steels v Union of India (Bombay HC, 2017): the High Court declined to interfere and left the petitioner to its statutory appeal under s.61, giving two weeks’ interim protection.',
        'NCLAT: set up from 1 June 2016 under s.410 of the Companies Act; hears Code appeals from 1 December 2016, and appeals against IBBI orders under ss.202 and 211. It sits at the Principal Bench in New Delhi and a bench in Chennai.'
      ] },
      { type: 'pyq', session: 'Dec 2024', marks: 0, q: 'Within what period must an appeal be filed with the NCLAT and with the Supreme Court, and which orders are appealable?', a: [
        's.61(1)–(2): any person aggrieved by an NCLT order under Part II appeals to the NCLAT within 30 days (plus up to 15 days for sufficient cause).',
        's.61(3)–(4): limited grounds against plan approval and liquidation orders.',
        's.62: any person aggrieved by an NCLAT order appeals to the Supreme Court on a question of law within 45 days of receipt (plus up to 15 days).',
        'Add V. Nagarajan on when time starts, for extra credit.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: 'The NCLT found that a resolution plan did not meet the Code’s requirements and replaced the RP, Padam. Padam appealed to the NCLAT arguing that only the CoC can remove an RP. Is the NCLT empowered?', a: [
        'Guideline answer cites s.34(4) (replacement where a plan is rejected under s.30(2), on IBBI recommendation, or for want of consent) and Devendra Padamchand Jain v SBI (NCLAT): besides the CoC (s.27), the NCLT may remove an RP for reasons and in the manner the Code provides.',
        'Here the RP failed to examine whether the plan complied with s.30(2) — a failure of his core duty — so removal was within jurisdiction; add s.60(5)(c) as the residuary source.',
        'Conclusion: the appeal fails.'
      ] }
    ]
  },
  {
    id: 'ibc-07-t05', title: 'Appeal to the Supreme Court and the map of appeals (s.62)',
    key: 'Any person aggrieved by an NCLAT order may appeal to the Supreme Court on a question of law within 45 days of receipt, which the Court may extend by up to 15 days for sufficient cause; there is no appeal on pure questions of fact, and the Supreme Court can do complete justice under Article 142, as in Lokhandwala and Jet Airways.',
    body: [
      { type: 'table', label: 'Appeal map', title: 'Who hears what under the Code (corporate persons)', rows: [
        ['Order of', 'Appeal to', 'Time', 'Provision'],
        ['Liquidator’s decision on a claim', 'NCLT', '14 days', 's.42'],
        ['NCLT (Part II)', 'NCLAT', '30 + 15 days', 's.61'],
        ['NCLAT', 'Supreme Court (question of law)', '45 + 15 days', 's.62'],
        ['IBBI disciplinary order', 'NCLAT', '—', 's.202, s.211'],
        ['DRT (individuals, firms — Part III)', 'DRAT', '30 + 15 days', 's.181'],
        ['DRAT', 'Supreme Court (question of law)', '45 + 15 days', 's.182']
      ] },
      { type: 'list', items: [
        'Question of law only: the Supreme Court does not re-weigh facts; frame the appeal around misreading of a section or binding precedent.',
        'Lokhandwala Kataria Construction v Nisus Finance (SC, 2017): after admission, the NCLAT could not use its inherent power under rule 11 of the NCLAT Rules to accept a settlement; the Supreme Court did so under Article 142. Since 2018 s.12A (90% CoC) is the route, upheld in Swiss Ribbons.',
        'SBI v Consortium of Murari Lal Jalan and Florian Fritsch (Jet Airways, SC, 7 November 2024): the Court used Article 142 to order liquidation after the approved plan stalled for five years, and called for better tribunal infrastructure, full working hours, merit appointments, reasoned CoC decisions and post-approval monitoring committees.'
      ] },
      { type: 'tip', text: 'Draw the appeal map as a ladder in your notes: liquidator → NCLT (14 days) → NCLAT (30+15) → Supreme Court (45+15). For individuals the ladder runs DRT → DRAT → Supreme Court.' }
    ]
  },
  {
    id: 'ibc-07-t06', title: 'Bar on civil courts, time limits and injunctions (ss.63–64)',
    key: 'No civil court or authority may entertain any suit or proceeding on a matter within the NCLT’s or NCLAT’s jurisdiction under the Code (s.63), and no court, tribunal or authority may grant an injunction against action taken under the Code’s powers (s.64(2)); where the NCLT or NCLAT cannot dispose of a matter in time, it records reasons and its President or Chairperson may extend the period by up to ten days (s.64(1)).',
    body: [
      { type: 'list', items: [
        's.63: civil courts are excluded; High Courts’ writ jurisdiction under Article 226 survives but is exercised sparingly where an efficacious statutory remedy exists (Embassy Property; Uttam Galva).',
        's.64(1): reasons for delay are recorded; the President of the NCLT or Chairperson of the NCLAT may extend the specified period by not more than ten days.',
        's.64(2): no injunction against action under the Code’s powers.',
        'Practical effect: a suit to restrain a CoC vote, an RP’s action or an auction in liquidation must be filed as an application before the NCLT under s.60(5), not in a civil court.'
      ] },
      { type: 'example', text: 'A supplier files a civil suit in a district court to stop the RP from selling stock in which it claims retention of title. The district court must return the plaint: the claim is “by or against the corporate debtor” within s.60(5) and s.63 bars the civil court. The supplier should apply to the NCLT, which can decide ownership if the question arises in relation to the CIRP.' }
    ]
  },
  {
    id: 'ibc-07-t07', title: 'Fraudulent or malicious initiation (s.65) and the NCLT’s punitive powers',
    key: 'A person who starts CIRP or liquidation fraudulently or with malicious intent for a purpose other than resolution or liquidation, who starts voluntary liquidation to defraud any person, or who starts a pre-pack fraudulently or maliciously, may be penalised by the NCLT ₹1 lakh to ₹1 crore; but a complete application under ss.7, 9 or 10 cannot be rejected merely by alleging improper motive — s.65 needs proof of fraud or malice.',
    body: [
      { type: 'table', label: 'Section 65', title: 'Penalties for abuse of process', rows: [
        ['Sub-section', 'Conduct', 'Penalty'],
        ['s.65(1)', 'Initiating CIRP or liquidation fraudulently or with malicious intent for a purpose other than resolution or liquidation', '₹1 lakh to ₹1 crore'],
        ['s.65(2)', 'Initiating voluntary liquidation with intent to defraud any person', '₹1 lakh to ₹1 crore'],
        ['s.65(3)', 'Initiating a pre-packaged insolvency process fraudulently or with malicious intent, or with intent to defraud', '₹1 lakh to ₹1 crore'],
        ['s.67A', 'Officer managing the debtor’s affairs with intent to defraud creditors during a pre-pack', '₹1 lakh to ₹1 crore']
      ] },
      { type: 'list', items: [
        'Unigreen Global v Punjab National Bank (NCLAT, 2017): the NCLT rejected a s.10 application for “suppression” of mortgage details and imposed a penalty; the NCLAT set it aside — the applicant need disclose only what s.10 and Form 6 require, subject to s.11 ineligibility.',
        'Monotrone Leasing v PM Cold Storage (NCLAT, 2020): a complete s.7, 9 or 10 application cannot be rejected on the ground that the applicant’s real aim was recovery unless fraud or malice is shown.',
        'Amit Katyal v Meera Ahuja (NCLAT, 2020): where a homebuyer who wanted a refund rather than possession used CIRP to stall the whole project, s.65 was rightly invoked; but s.65 is not a licence to dismiss valid applications arbitrarily.',
        'Vikram Puri v Universal Buildwell (NCLAT): the NCLT can issue non-bailable warrants against persons who disobey its directions and recommend prosecution of suspended directors.',
        'Offences in Chapter VII (ss.68–77A) — concealment of property, misconduct, falsification of books, false information, transactions defrauding creditors, contravention of moratorium — are tried by the Special Court (Sessions Court) on a complaint by the IBBI or the Central Government (s.236); s.74 punishes contravention of the moratorium or of an approved plan.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'What punitive measures can the Adjudicating Authority administer under the Code?', a: [
        'Its powers are not limited to directions: Vikram Puri v Universal Buildwell (NCLAT) — non-bailable warrants for non-compliance; recommending prosecution of suspended directors.',
        'Penalty under s.65 (₹1 lakh to ₹1 crore) for fraudulent or malicious initiation of CIRP, liquidation, voluntary liquidation or pre-pack; s.67A for fraudulent management during a pre-pack.',
        'Contribution orders under s.66 and further directions under s.67; offences and penalties in Chapter VII of Part II (ss.68–77A) and Chapter VII of Part III (ss.184–187).'
      ] }
    ]
  },
  {
    id: 'ibc-07-t08', title: 'Fraudulent and wrongful trading (ss.66–67)',
    key: 'If business was carried on to defraud creditors or for any fraudulent purpose, the NCLT may, on the RP’s or liquidator’s application, order anyone knowingly party to it to contribute to the debtor’s assets (fraudulent trading, s.66(1)); and it may order a director or partner to contribute where, before insolvency commencement, he knew or ought to have known that CIRP could not reasonably be avoided and failed to exercise due diligence to minimise creditors’ losses (wrongful trading, s.66(2)); s.67 lets it charge the liability on the person’s assets and subordinate his debts.',
    body: [
      { type: 'table', label: 'Compare', title: 'Fraudulent vs wrongful trading', rows: [
        ['Point', 'Fraudulent trading s.66(1)', 'Wrongful trading s.66(2)'],
        ['Who is liable', 'Any person knowingly a party', 'Director or partner only'],
        ['Mental element', 'Intent to defraud creditors or fraudulent purpose', 'Knew or ought to have known there was no reasonable prospect of avoiding CIRP'],
        ['Failure', 'Carrying on business in that manner', 'Not exercising due diligence to minimise potential loss'],
        ['Standard of diligence', '—', 'What is reasonably expected of a person carrying out the same functions (Explanation)'],
        ['Time bar', 'None stated', 'No application for defaults covered by s.10A (25 Mar 2020 – 24 Mar 2021) — s.66(3)'],
        ['Result', 'Contribution to assets as the NCLT deems fit', 'Contribution to assets as the NCLT deems fit']
      ] },
      { type: 'list', items: [
        's.67(1): the NCLT may make the liability a charge on any debt or obligation due from the debtor to the person, or on any mortgage, charge or interest in its assets held by him or by his assignee (other than a bona fide purchaser for value without notice), and give further directions to enforce it.',
        's.67(2): where the person liable is a creditor, his debt and interest may be ranked under s.53 after all other debts.',
        'Axis Bank v Anuj Jain (NCLAT, 1 August 2019): mortgages given by Jaypee Infratech to lenders of its parent were made in the ordinary course of business; without evidence of intent to defraud, s.66 did not apply. (The Supreme Court in Anuj Jain v Axis Bank, 2020, set them aside as preferential under s.43 instead — Chapter 5.)',
        'Fraudulent or wrongful trading applications survive the end of the CIRP: Tata Steel BSL v Venus Recruiters (SC, 2023) on avoidance applications and reg 38(2)(d) CIRP Regulations (the plan says how recoveries are shared).'
      ] },
      { type: 'example', text: 'Six months before CIRP, the directors of a loss-making trader know the bank has recalled its loans and no investor will come in, yet they keep ordering stock on 90-day credit and pay their own salaries in advance. Ordering on credit with no realistic chance of paying is wrongful trading (s.66(2)): the directors knew CIRP could not be avoided and did not minimise losses. If they also moved stock to a related firm at a nominal price to keep it from creditors, that is fraudulent trading (s.66(1)) and anyone knowingly involved — including the related firm — can be ordered to contribute.' }
    ]
  },
  {
    id: 'ibc-07-t09', title: 'Application to Adjudicating Authority Rules, 2016: forms and filing',
    key: 'Financial creditors apply under s.7 in Form 1, operational creditors deliver a demand notice in Form 3 (or an invoice with Form 4) and apply in Form 5, corporate applicants apply in Form 6, and the proposed IRP’s consent is in Form 2; the applicant serves a copy on the corporate debtor’s registered office and on the IBBI before filing, may withdraw before admission under rule 8, and pays the fee in the Schedule.',
    body: [
      { type: 'table', label: 'Forms', title: 'Who files what (AA Rules, 2016)', rows: [
        ['Rule', 'Applicant / step', 'Form'],
        ['Rule 4', 'Financial creditor (alone or jointly) — s.7 application', 'Form 1'],
        ['Rule 9', 'Proposed IRP’s written consent (with eligibility certificate)', 'Form 2'],
        ['Rule 5', 'Operational creditor’s demand notice', 'Form 3 (or invoice with Form 4)'],
        ['Rule 6', 'Operational creditor — s.9 application', 'Form 5'],
        ['Rule 7', 'Corporate applicant — s.10 application', 'Form 6'],
        ['Rule 8', 'Withdrawal before admission', 'Request to the NCLT']
      ] },
      { type: 'list', items: [
        'Rule 4(2): an assignee or transferee of a financial contract attaches the assignment agreement. Rule 4(4): joint applicants may nominate one to act for all.',
        'Service: a copy of the application goes to the corporate debtor’s registered office and to the IBBI by registered or speed post, by hand or electronically, before filing.',
        'Rule 5: demand notice at the registered office by hand, registered or speed post with acknowledgement due, or by e-mail to a whole-time director, designated partner or KMP; a copy is filed with an information utility, if any.',
        'Rule 10: filing under rules 20–24 and 26 of the NCLT Rules, 2016 and the fee in the Schedule (originally ₹25,000 for s.7 and s.10 and ₹2,000 for s.9 — check the current Schedule, as fees have been revised); the applicant must tell the NCLT of any winding-up petition against the debtor.',
        'Withdrawal: rule 8 covers withdrawal before admission; after admission s.12A and reg 30A of the CIRP Regulations (90% of the CoC) apply.',
        'JK Jute Mill Mazdoor Morcha v Juggilal Kamlapat Jute Mills (SC, 2019): a registered trade union is an operational creditor for its members’ dues and may file one s.9 application for all of them.',
        'The 2019 amendment to the forms added the details needed to decide whether fast track (Chapter 4) is available.'
      ] },
      { type: 'draft', title: 'Memorandum of appeal to the NCLAT under section 61', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW APPELLATE TRIBUNAL, {{PRINCIPAL BENCH, NEW DELHI}}',
        '^Company Appeal (AT) (Insolvency) No. {{___}} of {{year}}',
        '^(Under section 61 of the Insolvency and Bankruptcy Code, 2016)',
        '^IN THE MATTER OF: {{Corporate Debtor}} Private Limited',
        '{{Name of Appellant}}, [[suspended director of the corporate debtor]], {{address}} … Appellant',
        '^Versus',
        '{{Name of Respondent}}, [[financial creditor]], {{address}} … Respondent',
        '1. Particulars of the order appealed against: order dated {{date}} passed by the National Company Law Tribunal, {{Bench}} in {{C.P. (IB) No.}}, [[admitting the application under section 7 and declaring a moratorium]].',
        '2. Limitation: [[The order was pronounced on {{date}}. This appeal is filed within thirty days of that date and is within limitation under section 61(2).]]',
        '3. Facts in brief: {{facts}}',
        '4. Grounds:',
        '~(a) [[The alleged debt was repaid in full before the date of default stated in Form 1; no default within section 3(12) exists.]]',
        '~(b) [[The application was barred by limitation under Article 137 of the Limitation Act, 1963 read with section 238A of the Code, and no acknowledgement under section 18 was pleaded.]]',
        '~(c) [[The Tribunal failed to consider the documents placed on record by the corporate debtor and passed a non-speaking order.]]',
        '5. Reliefs sought: [[(a) set aside the impugned order; (b) stay the constitution of the committee of creditors pending the appeal; (c) pass such other orders as the Tribunal deems fit.]]',
        '6. Declaration: The appellant declares that the matter is not pending before any other court or tribunal.',
        '>{{Name}}, Appellant, through {{Advocate / Practising Company Secretary}}',
        'Place: {{place}} · Date: {{date}}',
        '^VERIFICATION',
        'I, {{Name}}, the appellant, verify that the contents of paragraphs 1 to 6 are true to my knowledge and belief and nothing material has been concealed.',
        '>{{Name}}, Appellant'
      ] }
    ]
  },
  {
    id: 'ibc-07-t10', title: 'Open-book kit: Chapter 7',
    key: 'A one-page finder for adjudication and appeals: sections, time limits, forms, penalties and the cases to cite.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Provision'],
        ['Which NCLT bench', 's.60(1)'],
        ['Guarantors to the same NCLT; transfer', 's.60(2)–(3)'],
        ['Jurisdiction (applications, claims, priorities)', 's.60(4)–(5)'],
        ['Moratorium period excluded from limitation', 's.60(6)'],
        ['Limitation Act applies', 's.238A'],
        ['Appeal to NCLAT; grounds', 's.61(1)–(4)'],
        ['Appeal to Supreme Court', 's.62'],
        ['Civil court bar', 's.63'],
        ['Extension by 10 days; no injunction', 's.64'],
        ['Fraudulent or malicious initiation', 's.65'],
        ['Fraudulent and wrongful trading', 's.66'],
        ['Further directions; charge; subordination', 's.67'],
        ['Fraudulent management in pre-pack', 's.67A'],
        ['Offences', 'ss.68–77A; Special Court s.236'],
        ['Forms 1–6', 'AA Rules 2016, rules 4–9']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Appeal to NCLAT', '30 days + up to 15'],
        ['Appeal to Supreme Court', '45 days + up to 15'],
        ['Appeal against liquidator’s decision', '14 days to NCLT (s.42)'],
        ['Extension of NCLT/NCLAT timelines', 'Up to 10 days (s.64)'],
        ['s.65 / s.67A penalty', '₹1 lakh to ₹1 crore'],
        ['Limitation for s.7/s.9', 'Three years from default (Art. 137)'],
        ['s.10A period (no s.66(2) application)', '25 March 2020 – 24 March 2021']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Wrong bench', 'Fortune Plastech v Avni Energy (NCLT Bengaluru)'],
        ['Only admit or reject', 'E S Krishnamurthy v Bharath Hi-Tech (SC 2021)'],
        ['Guarantor not protected by moratorium', 'SBI v V. Ramakrishnan (SC 2018)'],
        ['Residuary jurisdiction; ipso facto', 'Gujarat Urja v Amit Gupta (SC 2021)'],
        ['Termination unrelated to insolvency', 'TCS v Vishal Ghisulal Jain (SC 2021)'],
        ['Public-law matters outside NCLT', 'Embassy Property v State of Karnataka (SC 2019)'],
        ['s.60(6) exclusion for debtor’s claims', 'NDMC v Minosha India (SC 2022)'],
        ['Limitation; acknowledgement', 'B.K. Educational (SC 2018); Dena Bank v Shivakumar Reddy (SC 2021)'],
        ['Appeal time starts at pronouncement', 'V. Nagarajan v SKS Ispat (SC 2021)'],
        ['No condonation beyond 15 days', 'National Spot Exchange v Anil Kohli (SC 2021)'],
        ['Suspended board can appeal', 'Steel Konnect v Hero FinCorp (NCLAT 2017)'],
        ['Settlement after admission', 'Lokhandwala Kataria v Nisus (SC 2017); s.12A'],
        ['NCLT may replace RP', 'Devendra Padamchand Jain v SBI (NCLAT)'],
        ['s.65 needs fraud or malice', 'Unigreen v PNB (NCLAT 2017); Monotrone (NCLAT 2020); Amit Katyal (NCLAT 2020)'],
        ['NCLT’s coercive powers', 'Vikram Puri v Universal Buildwell (NCLAT)'],
        ['s.66 not made out', 'Axis Bank v Anuj Jain (NCLAT 2019)'],
        ['Trade union as OC', 'JK Jute Mill Mazdoor Morcha (SC 2019)'],
        ['Article 142 liquidation', 'Jet Airways (SC 2024)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Adjudication and appeals in recent papers', rows: [
        ['Session', 'Asked', 'Where in this app'],
        ['Dec 2024', 'Appeal periods; appealable orders', 'Topic 4'],
        ['Dec 2024', 'Claims involving subsidiaries, Indian and foreign', 'Chapter 1'],
        ['Dec 2025', 'NCLT’s power to remove an RP', 'Topic 4'],
        ['June 2026', 'Limitation (Phoenix ARC)', 'Chapter 2'],
        ['June 2026', 'Punitive measures of the AA', 'Topic 7']
      ] }
    ]
  }
];
LEARN.ibc['ibc-07'].cases = {
  'cl-gujarat-urja': { title: 'Gujarat Urja Vikas Nigam Ltd v Amit Gupta', citation: 'Civil Appeal No. 9241 of 2019, Supreme Court, 8 March 2021', text: 'Astonfield Solar, a solar power producer, went into CIRP. Its only customer, the State utility GUVNL, gave notice to terminate the power purchase agreement relying on a clause that treated the producer’s insolvency as an event of default. The NCLT stayed the termination and the NCLAT agreed. The Supreme Court upheld the stay. It held that s.60(5)(c) gives the NCLT jurisdiction over disputes that arise solely from or relate to the insolvency; because the PPA was the debtor’s only contract and its termination would end the business and make the CIRP pointless, the NCLT could restrain it. But the Court set limits: the NCLT must not usurp the jurisdiction of other courts; it cannot interfere with terminations on grounds unrelated to insolvency; it cannot do what the Code consciously did not authorise; and it should not set aside a valid termination that merely dilutes value rather than causing the debtor’s corporate death. The Court also urged Parliament to legislate on ipso facto clauses. Use this case, with TCS v Vishal Ghisulal Jain (where termination for poor performance could not be stayed), to frame any question on contract terminations during CIRP.' }
};

/* ───────────── Chapter 8 · Pre-Packaged Insolvency Resolution Process ───────────── */
LEARN.ibc['ibc-08'] = [
  {
    id: 'ibc-08-t01', title: 'Why a pre-pack, and who can use it (s.54A(1))',
    key: 'The pre-packaged insolvency resolution process (PPIRP), added by Chapter III-A (ss.54A–54P) from 4 April 2021, lets a corporate debtor classified as a micro, small or medium enterprise under s.7(1) of the MSMED Act, 2006 agree a resolution plan with its unrelated financial creditors before going to the NCLT, keep running its business (debtor in possession, creditor in control) and close the process in 120 days; the minimum default is ₹10 lakh.',
    body: [
      { type: 'p', text: 'A pre-pack joins the speed and privacy of an out-of-court workout to the binding force of a court process. The debtor and its main creditors negotiate first; only then does the debtor file, with a base resolution plan already in hand. The NCLT admits it quickly, a moratorium protects the business, the plan is tested against outside offers if needed, and the approved plan binds everyone, including dissenting creditors. India introduced it for MSMEs during the pandemic, when fresh CIRPs were suspended (s.10A), to give honest small-business owners a way to restructure while keeping control.' },
      { type: 'list', items: [
        'Source: IBC (Amendment) Ordinance, 2021 (4 April 2021), replaced by the IBC (Amendment) Act, 2021; IBBI (Pre-packaged Insolvency Resolution Process) Regulations, 2021.',
        'Eligible debtor (s.54A(1)): a corporate debtor classified as a micro, small or medium enterprise under s.7(1) of the MSMED Act, 2006 (Udyam registration).',
        'Who files: a corporate applicant (s.5(5)) — the debtor itself, an authorised member or partner, the person in charge of operations and resources, or a person with control and supervision over its financial affairs.',
        'Minimum default: ₹10 lakh (MCA notification of 9 April 2021), against ₹1 crore for CIRP.',
        'Use so far: only a small number of pre-packs have been admitted since 2021; the IBC (Amendment) Bill, 2025, introduced in August 2025 and referred to a Select Committee, proposes a separate creditor-initiated out-of-court process for notified financial creditors — check whether it has been enacted before relying on it.'
      ] },
      { type: 'table', label: 'MSME limits', title: 'MSME classification (from 1 April 2025)', rows: [
        ['Class', 'Investment in plant and machinery or equipment', 'Turnover'],
        ['Micro', 'Up to ₹2.5 crore', 'Up to ₹10 crore'],
        ['Small', 'Up to ₹25 crore', 'Up to ₹100 crore'],
        ['Medium', 'Up to ₹125 crore', 'Up to ₹500 crore']
      ] },
      { type: 'tip', text: 'The module’s MSME table (₹1/5, ₹10/50, ₹50/250 crore) is the 2020 limit set. The limits were raised from 1 April 2025 (Budget 2025). In an answer, give the current figures and note that both tests (investment and turnover) must be within the limit.' }
    ]
  },
  {
    id: 'ibc-08-t02', title: 'Conditions before filing (s.54A(2)–(4))',
    key: 'The debtor must have defaulted under s.4, must not have gone through a pre-pack or completed a CIRP in the last three years, must not be in CIRP or under a liquidation order, and must be eligible under s.29A; unrelated financial creditors holding at least 66% in value must propose and approve the resolution professional and approve the filing; a majority of directors must declare that the application will be filed within 90 days and is not meant to defraud; members must pass a special resolution (or three-fourths of partners a resolution); and the creditors must first receive the declaration, the resolution and a base resolution plan.',
    body: [
      { type: 'table', label: 'Section 54A(2)', title: 'Conditions for a pre-pack', rows: [
        ['Clause', 'Condition'],
        ['(a)', 'No PPIRP undergone, and no CIRP completed, in the three years before the initiation date'],
        ['(b)', 'Not undergoing a CIRP'],
        ['(c)', 'No liquidation order under s.33'],
        ['(d)', 'Eligible to submit a resolution plan under s.29A'],
        ['(e)', 'Unrelated financial creditors propose the IP as RP, and those holding ≥66% in value of their financial debt approve the proposal'],
        ['(f)', 'Majority of directors or partners declare: application within a definite period not exceeding 90 days; not to defraud any person; name of the proposed RP'],
        ['(g)', 'Members’ special resolution, or resolution of at least three-fourths of the total number of partners, approving the filing'],
        ['s.54A(3)', 'Approval of unrelated financial creditors holding ≥66% in value for filing the application'],
        ['s.54A(4)', 'Before seeking (3), give the FCs the declaration, the resolution, a base resolution plan conforming to s.54K, and other specified information']
      ] },
      { type: 'list', items: [
        'Where there are no unrelated financial creditors, the proposal and approval come from persons specified in the regulations (operational creditors).',
        'Default (s.4) is needed — unlike voluntary liquidation, which requires no default — but the debtor need not have been taken to the NCLT by anyone.',
        's.29A eligibility of the debtor is checked because the promoters will usually be the base resolution applicants.'
      ] },
      { type: 'draft', title: 'Special resolution approving a pre-packaged insolvency application', lines: [
        '^{{NAME OF COMPANY}} PRIVATE LIMITED',
        '^CIN: {{CIN}} · Udyam Registration No.: {{UDYAM-XX-00-0000000}}',
        '^Extract of the special resolution passed at the Extraordinary General Meeting held on {{date}}',
        'RESOLVED THAT [[pursuant to section 54A(2)(g) and section 54C of the Insolvency and Bankruptcy Code, 2016 and the IBBI (Pre-packaged Insolvency Resolution Process) Regulations, 2021,]] the approval of the members be and is hereby accorded to the Company filing an application before the National Company Law Tribunal, {{Bench}} for initiating a pre-packaged insolvency resolution process.',
        'RESOLVED FURTHER THAT [[the Company takes note of the declaration of the majority of directors dated {{date}} that the application will be filed within {{number}} days (not exceeding ninety days), that the process is not being initiated to defraud any person, and that {{Name}}, Insolvency Professional (Reg. No. {{number}}), proposed and approved by the unrelated financial creditors, is to be appointed as resolution professional.]]',
        'RESOLVED FURTHER THAT [[the base resolution plan placed before the meeting be submitted to the financial creditors for their approval under section 54A(3) and (4).]]',
        'RESOLVED FURTHER THAT {{Name}}, Director (DIN {{DIN}}), be authorised to sign and file the application in the specified form with the fee and all documents, and to do all things necessary to give effect to this resolution.',
        '>Certified true copy',
        '>For {{Name of Company}} Private Limited',
        '>{{Name}}, Director, DIN {{DIN}}'
      ] }
    ]
  },
  {
    id: 'ibc-08-t03', title: 'The resolution professional: eligibility, pre-filing duties and costs (s.54B; reg 7)',
    key: 'The proposed RP, who must give consent in Form P1 and be independent of the debtor (with a stricter 5% turnover test for legal or consulting firms), must from the date of the creditors’ approval report whether the debtor meets s.54A and whether the base plan conforms to s.54K, and file reports with the IBBI; his fee for this stage becomes a PPIRP cost if the application is admitted, and is borne by the debtor if it is not filed in time or is rejected.',
    body: [
      { type: 'list', items: [
        'Eligibility (reg 7): consent in Form P1; he and all partners and directors of his IPE must be independent of the debtor; an IPE whose partner represents any stakeholder in the same process is ineligible to continue.',
        'Independence: eligible to be an independent director under s.149 (for a company); not a related party; not an employee, proprietor or partner of its audit, secretarial-audit or cost-audit firm, or of a legal or consulting firm with transactions amounting to 5% or more of the firm’s gross turnover in any of the preceding three financial years. (Voluntary liquidation uses 10%.)',
        's.54B(1) duties from the date of approval under s.54A(2)(e): prepare a report confirming whether the debtor meets s.54A and the base plan conforms to s.54A(4)(c); file reports and documents with the IBBI; other specified duties.',
        's.54B(2): these duties end when the debtor fails to file within the period in its declaration, or when the NCLT admits or rejects the application.',
        's.54B(3) and s.54F(6): fees for pre-filing work are PPIRP costs if the application is admitted; otherwise borne by the debtor. The CoC may limit fees and must ratify those incurred before it was constituted.',
        'PPIRP costs (s.5(23C)): interim finance and its costs; RP’s fees and expenses; costs of running the business only if management is vested in the RP under s.54J(2); costs incurred by Government to facilitate the process; other specified costs.'
      ] },
      { type: 'tip', text: 'Contrast for a 5-mark question: in CIRP, “insolvency resolution process costs” include the cost of running the business as a going concern; in a pre-pack they do not, because the debtor runs its own business — except where the NCLT has handed management to the RP under s.54J.' }
    ]
  },
  {
    id: 'ibc-08-t04', title: 'Application, admission, timelines and moratorium (ss.54C–54E)',
    key: 'The corporate applicant files with the declaration, resolution, creditors’ approval, the RP’s consent and report, a declaration on possible avoidance or fraudulent-trading transactions and information on the books; the NCLT admits or rejects within 14 days (after giving seven days to cure defects); the process must end within 120 days, the CoC-approved plan must reach the NCLT within 90 days, and on admission the NCLT declares a moratorium and appoints the RP, who makes a public announcement within two days.',
    body: [
      { type: 'list', items: [
        's.54C(3) attachments: (a) the s.54A declaration, special resolution and FC approval; (b) name, written consent and report of the proposed RP; (c) a declaration on transactions that may fall under avoidance (Chapter III) or fraudulent or wrongful trading (Chapter VI); (d) books of account and specified documents.',
        's.54C(4): admit if complete, reject if incomplete, within 14 days of receipt; before rejecting, give seven days’ notice to rectify.',
        's.54D: complete within 120 days from the pre-packaged insolvency commencement date; RP submits the CoC-approved plan within 90 days; if no plan is approved in 90 days, he applies for termination the next day.',
        's.54E: on admission the NCLT (a) declares a moratorium as in s.14(1) read with s.14(3), effective till the end of the PPIRP period; (b) appoints the RP named in the application — or one recommended by the IBBI if disciplinary proceedings are pending against him; (c) directs a public announcement.',
        'Public announcement (reg 19): Form P9, within two days of commencement, sent to every creditor in the debtor’s list (Form P2), to information utilities, and posted on the debtor’s and IBBI’s websites.',
        'PPIRP period (s.5(23D)): from the commencement date to the NCLT’s order under s.54L(1), 54N(1) or 54O(1).'
      ] },
      { type: 'table', label: 'Timeline', title: 'Pre-pack clock', rows: [
        ['Day (from commencement)', 'Step', 'Provision'],
        ['Before filing', 'FC approvals; directors’ declaration; special resolution; RP’s report; base plan to FCs', 's.54A, s.54B'],
        ['Filing + 14 days', 'NCLT admits or rejects (7 days to cure)', 's.54C(4)'],
        ['Day 0', 'Commencement; moratorium; RP appointed', 's.54E'],
        ['Day 2', 'Public announcement (Form P9); list of claims and PIM; base plan to RP', 'reg 19; s.54G; s.54K(1)'],
        ['Day 7', 'CoC constituted', 's.54I(1)'],
        ['CoC + 7 days', 'First CoC meeting', 's.54I(2)'],
        ['Day 21 (latest)', 'Invitation for competing plans, if needed (Form P11; at least 15 days to submit)', 'reg 43'],
        ['Day 90', 'CoC-approved plan to NCLT, or termination application next day', 's.54D(2)–(3)'],
        ['+30 days of receipt', 'NCLT approves or rejects plan', 's.54L'],
        ['Day 120', 'Process complete', 's.54D(1)']
      ] }
    ]
  },
  {
    id: 'ibc-08-t05', title: 'RP’s duties and powers; list of claims and PIM (ss.54F–54G)',
    key: 'The RP confirms the debtor’s list of claims, informs creditors and keeps the list updated, monitors management, reports breaches by the board to the CoC, constitutes and convenes the CoC, prepares the information memorandum from the debtor’s preliminary information memorandum and files avoidance and fraudulent-trading applications; the debtor must submit the list of claims and a PIM within two days, and promoters, directors or those who authorised them are personally liable to compensate anyone harmed by material omissions or misleading statements.',
    body: [
      { type: 'table', label: 'Section 54F', title: 'RP: duties and powers', rows: [
        ['Duties — s.54F(2)', 'Powers — s.54F(3)'],
        ['Confirm the list of claims submitted under s.54G; inform creditors; keep an updated list', 'Access all books, records and information of the debtor'],
        ['Monitor management of the debtor’s affairs', 'Access electronic records from information utilities'],
        ['Inform the CoC of any breach of obligations by the board or partners', 'Access records with government authorities, statutory auditors, accountants and others'],
        ['Constitute the CoC; convene and attend its meetings', 'Attend meetings of members, the board and its committees, or partners'],
        ['Prepare the information memorandum from the PIM', 'Appoint accountants, legal and other professionals'],
        ['File applications for avoidance (Chapter III) and fraudulent or wrongful trading (Chapter VI)', 'Collect information on assets, finances, operations for two years, payments for two years, assets and liabilities on the initiation date']
      ] },
      { type: 'list', items: [
        's.54F(4)–(5): financial institutions must give the RP information; personnel and promoters must cooperate (s.19(2)–(3) apply — the RP may seek NCLT directions).',
        's.54G(1): within two days of commencement the debtor submits (a) a list of claims with creditor details, security interests and guarantees (Form P10, reg 20), and (b) a preliminary information memorandum (s.5(23A)).',
        's.54G(2)–(4): every promoter, director or partner at the time, and every person who authorised the submission, is liable to compensate anyone who suffers loss from omitted material information or misleading information — unless it was submitted without his knowledge or consent; the injured person may sue in a competent court (subject to the moratorium).',
        's.77A: making a false statement or omitting material facts in the list of claims, PIM or other pre-pack documents is an offence — imprisonment of three to five years, or fine of ₹1 lakh to ₹1 crore, or both.',
        'The RP verifies Form P10 against the debtor’s records and asks each creditor to confirm or object.'
      ] }
    ]
  },
  {
    id: 'ibc-08-t06', title: 'Debtor in possession, the CoC, and handing control to the RP (ss.54H–54J)',
    key: 'During a pre-pack the board or partners keep managing the debtor, must protect its assets and run it as a going concern, and need the CoC’s prior approval for transactions above its threshold; the RP constitutes the CoC within seven days and holds the first meeting within seven more; if the CoC, by 66%, resolves to vest management in the RP, the NCLT will do so where it finds the affairs have been conducted fraudulently or grossly mismanaged, and CIRP-style provisions then apply.',
    body: [
      { type: 'list', items: [
        's.54H: management continues to vest in the board or partners, subject to specified conditions; they must endeavour to protect and preserve the debtor’s property and manage it as a going concern; promoters, members, personnel and partners exercise their rights subject to Chapter III-A.',
        'Reg 50: the debtor must not conduct business fraudulently or against creditors’ interests, and needs prior CoC approval for transactions above a threshold set by the CoC and for other matters it specifies (outside s.28).',
        's.54I: CoC constituted within seven days on the confirmed list of claims; first meeting within seven days of constitution; s.21 (except (1)) applies. Meetings may be physical, electronic or both (reg 3).',
        'CoC of operational creditors only (reg 25): where there is no unrelated financial debt — the ten largest unrelated operational creditors by value, one representative of the other workmen and one of the other employees.',
        's.54J(1)–(2): CoC resolves by ≥66% to vest management in the RP; RP applies; the NCLT orders it if the affairs were conducted fraudulently or there was gross mismanagement.',
        's.54J(3): from that order, ss.14(2)–(2A), 17, 18(e)–(g), 19, 20, 25(1), 25(2)(a)–(c) and (k), and 28 apply as in a CIRP.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 5, q: '“In CIRP the management of the corporate debtor vests with the RP, whereas in a PPIRP it vests with the corporate debtor itself.” Elucidate, and state when management vests with the RP in a PPIRP.', a: [
        'CIRP: on admission the board is suspended and management vests in the IRP/RP (ss.17, 23).',
        'PPIRP: s.54H — management stays with the board or partners, who must preserve value and run the business as a going concern; promoters and members keep their rights subject to Chapter III-A. The RP monitors (s.54F(2)(d)).',
        's.54J: if the CoC by ≥66% so resolves, the RP applies to the NCLT, which vests management in him where the affairs were conducted fraudulently or there was gross mismanagement; ss.17, 19, 20, 25 and 28 etc. then apply.',
        'Consequence (s.54L(4)): if management was so vested and the approved plan does not change control to a non-promoter, the NCLT rejects the plan and orders liquidation.'
      ] }
    ]
  },
  {
    id: 'ibc-08-t07', title: 'Base plan, Swiss challenge and CoC approval (s.54K)',
    key: 'The debtor submits its base resolution plan to the RP within two days; if the plan does not impair operational creditors’ claims the CoC may approve it straight away by 66%; otherwise, or if the CoC does not approve it, the RP invites competing plans, the CoC picks the best, and that plan wins outright only if it is “significantly better” than the base plan — failing which the two compete (a Swiss challenge); the CoC may require promoters to dilute their stake where claims are impaired, and must record reasons if it does not.',
    body: [
      { type: 'list', items: [
        's.54K(1)–(2): base plan within two days of commencement (the debtor may be a resolution applicant alone or jointly); the CoC may let the debtor revise it before approval or before inviting other plans.',
        's.54K(3): every plan must meet s.30(1), (2) and (5) — payment of PPIRP costs in priority; operational creditors at least the higher of their liquidation value and what they would get if the plan amount were distributed under s.53(1); dissenting financial creditors at least their liquidation value; management, implementation and supervision; no contravention of law.',
        's.54K(4): if the base plan does not impair any operational creditor’s claim, the CoC may approve it for submission to the NCLT. “Impaired” = not paying the confirmed claim in full (Explanation II).',
        's.54K(5)–(9): if the CoC does not approve the base plan, or it impairs operational creditors, the RP invites prospective resolution applicants (criteria set by the RP with CoC approval), gives them the evaluation basis and information memorandum, and presents compliant plans; the CoC selects one.',
        's.54K(10)–(11): if, on its criteria, the selected plan is significantly better than the base plan, it may go for approval; otherwise it competes with the base plan and one of them is chosen.',
        's.54K(12)–(13): approval by ≥66% of voting share after considering feasibility, viability, manner of distribution, the s.53(1) order and the value of security interests. If the plan chosen after the contest is not approved, the RP applies for termination.',
        's.54K(14): where the debtor’s plan impairs claims, the CoC may require promoters to dilute shareholding, voting or control; if it approves a plan without dilution it must record reasons.',
        'Regs 43, 48, 49: invitation in Form P11 within 21 days of commencement with at least 15 days for plans; the approved plan goes to the NCLT with a compliance certificate in Form P12; a termination application is in Form P13.'
      ] },
      { type: 'example', text: 'A ₹40 crore-turnover auto-parts MSME owes banks ₹30 crore and suppliers ₹5 crore. Its promoters’ base plan pays suppliers in full and banks ₹18 crore over five years. Because suppliers are not impaired, the CoC may approve it at once by 66% (s.54K(4)). If the base plan had paid suppliers only ₹3 crore, the RP would have to invite other plans. Suppose an outsider offers banks ₹22 crore and suppliers ₹5 crore. If the CoC’s criteria say “significantly better” means at least 15% more in net present value, the outsider’s plan (about 22% more to banks) can be selected outright; if it offered only ₹19 crore, it would compete with the promoters’ base plan in a Swiss challenge, and the promoters could match it.' }
    ]
  },
  {
    id: 'ibc-08-t08', title: 'NCLT approval, appeal, termination and conversion to CIRP (ss.54L–54P)',
    key: 'The NCLT approves a CoC-approved plan that meets s.30(2) within 30 days (satisfying itself on implementation) and it binds everyone as under s.31; if management had been vested in the RP and the plan leaves control with the promoters, it must reject the plan and order liquidation; appeals lie on s.61(3) grounds; on a 66% CoC vote or failure to approve a plan in time the NCLT terminates the process (the debtor bears the costs) or, on a 66% vote before approval, converts it into a CIRP treated as a s.7 admission.',
    body: [
      { type: 'table', label: 'Outcomes', title: 'How a pre-pack ends', rows: [
        ['Outcome', 'Trigger', 'Provision', 'Effect'],
        ['Plan approved', 'CoC-approved plan meets s.30(2) and has provisions for implementation', 's.54L(1)–(2)', 'Binding as under s.31(1), (3), (4)'],
        ['Plan rejected', 'Plan does not conform', 's.54L(3)', 'Termination order under s.54N'],
        ['Liquidation', 'Management was vested in RP (s.54J) and plan leaves control with existing promoters/management', 's.54L(4)', 'Plan rejected, PPIRP terminated, liquidation ordered; PPIRP costs become liquidation costs'],
        ['Termination', 'No plan in 90 days (s.54D(3)); contest plan not approved (s.54K(12) proviso); CoC decides by 66% (s.54N(2))', 's.54N', 'Within 30 days; avoidance and s.66/67A proceedings continue as directed; debtor bears PPIRP costs; if management had been vested in the RP under s.54J, the NCLT also orders liquidation and the PPIRP costs become liquidation costs (s.54N(4))'],
        ['Conversion to CIRP', 'CoC by 66%, before plan approval, if debtor eligible for CIRP', 's.54O', 'Within 30 days: CIRP begins; RP becomes IRP (on consent); treated as a s.7 admission; PPIRP costs become CIRP costs'],
        ['Appeal against approval', '—', 's.54M with s.61(3)', 'Only on the s.61(3) grounds']
      ] },
      { type: 'list', items: [
        's.54O(4) on conversion: the order is deemed an admission under s.7; CIRP commences from the date of the order; avoidance and s.66/s.67A proceedings continue; for ss.43, 46 and 50 the “insolvency commencement date” means the pre-packaged commencement date, and the PPIRP period is added to the look-back for avoidable transactions.',
        's.54P: ss.24, 25A, 26, 27, 28, 29A, 32A and 43–51, and Chapters VI and VII, apply with modifications (e.g. references to the RP in s.28(1) and (4) read as the corporate debtor; s.74’s moratorium and plan offences apply to s.54E and s.54L).',
        's.65(3) and s.67A: penalties of ₹1 lakh to ₹1 crore for fraudulent or malicious initiation and for fraudulent management during a pre-pack (Chapter 7).'
      ] },
      { type: 'tip', text: 'Tab s.54L(4): it is the trap in pre-pack questions. If the facts say the NCLT handed management to the RP for fraud or gross mismanagement, a plan that keeps the old promoters in control cannot be approved — the result is liquidation, not a fresh vote.' }
    ]
  },
  {
    id: 'ibc-08-t09', title: 'CIRP and pre-pack compared',
    key: 'A pre-pack differs from CIRP in being limited to MSMEs, starting only on the debtor’s application with unrelated FC approval, needing a ₹10 lakh rather than ₹1 crore default, keeping the debtor in possession, using a debtor-drafted list of claims and PIM, giving the promoters’ base plan a first right tested by a Swiss challenge, and finishing in 120 days instead of 180 plus extensions (capped at 330).',
    body: [
      { type: 'table', label: 'Compare', title: 'CIRP vs PPIRP', rows: [
        ['Point', 'CIRP (Chapter II)', 'PPIRP (Chapter III-A)'],
        ['Who may use', 'Any corporate debtor', 'MSMEs only'],
        ['Initiated by', 'FC (s.7), OC (s.9) or the debtor (s.10)', 'Corporate applicant, with ≥66% unrelated FC approval'],
        ['Minimum default', '₹1 crore', '₹10 lakh'],
        ['Management', 'IRP/RP (creditor in possession)', 'Board continues (debtor in possession, creditor in control)'],
        ['Claims', 'IRP invites and collates', 'Debtor submits list (Form P10); RP confirms'],
        ['Information memorandum', 'Prepared by RP', 'Debtor’s PIM, finalised by RP'],
        ['Promoter’s plan', 'Allowed only if s.29A-eligible, on par with others', 'Base plan; first right, subject to Swiss challenge'],
        ['Process costs', 'Include running the business', 'Exclude running the business (unless s.54J order)'],
        ['Withdrawal / closure', 's.12A with 90% CoC', 'Termination by 66% CoC (s.54N) or conversion to CIRP (s.54O)'],
        ['Failure', 'Liquidation', 'Termination (debtor bears costs), liquidation in s.54L(4)/54N(4) cases, or CIRP'],
        ['Time', '180 days + 90 days extension; outer limit 330 days', '120 days; plan to NCLT in 90 days'],
        ['Role of NCLT and RP', 'More', 'Less']
      ] },
      { type: 'tip', text: 'For a “distinguish” question, pick six rows from this table and write them as a two-column answer. Examiners award marks per valid point; the time limits, management and minimum default are the three they always expect.' }
    ]
  },
  {
    id: 'ibc-08-t10', title: 'Open-book kit: Chapter 8',
    key: 'A one-page finder for pre-packs: sections and regulations by step, the numbers and the forms.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Code', 'PPIRP Regulations'],
        ['Definitions (base plan, PIM, costs, period)', 's.5(2A), (23A), (23B)–(23D)', 'reg 2'],
        ['Eligibility and pre-conditions', 's.54A', '—'],
        ['RP: eligibility, independence', '—', 'reg 7 (Form P1)'],
        ['RP’s pre-filing duties; fee', 's.54B', '—'],
        ['Application; admission', 's.54C', '—'],
        ['Time limits', 's.54D', '—'],
        ['Moratorium; public announcement', 's.54E', 'reg 19 (Form P9)'],
        ['RP’s duties and powers; fees', 's.54F', '—'],
        ['List of claims; PIM; liability', 's.54G; s.77A', 'reg 20 (Form P10)'],
        ['Debtor in possession', 's.54H', 'reg 50'],
        ['CoC', 's.54I', 'regs 3, 24, 25'],
        ['Management to RP', 's.54J', '—'],
        ['Plans; Swiss challenge', 's.54K', 'regs 43–49 (Forms P11, P12, P13)'],
        ['Approval by NCLT', 's.54L', '—'],
        ['Appeal', 's.54M; s.61(3)', '—'],
        ['Termination', 's.54N', 'reg 49(4)'],
        ['Conversion to CIRP', 's.54O', '—'],
        ['Provisions applied', 's.54P', '—'],
        ['Penalties', 'ss.65(3), 67A, 77A', '—']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Minimum default', '₹10 lakh'],
        ['Look-back for earlier PPIRP/CIRP', 'Three years'],
        ['FC approval (RP, filing)', '≥66% in value of unrelated FCs'],
        ['Partners’ resolution', 'Three-fourths of total number'],
        ['Filing after directors’ declaration', 'Within the period declared, ≤90 days'],
        ['NCLT decision on admission', '14 days (+7 to cure)'],
        ['Public announcement, claims list, PIM, base plan', 'Two days'],
        ['CoC constituted / first meeting', '7 days / 7 days after'],
        ['Invitation for plans', 'Within 21 days; ≥15 days to submit'],
        ['Plan to NCLT', '90 days'],
        ['NCLT decision on plan, termination, conversion', '30 days'],
        ['Whole process', '120 days'],
        ['CoC votes (approve, vest in RP, terminate, convert)', '66%'],
        ['RP independence test', '5% of firm’s turnover; three years'],
        ['s.77A punishment', '3–5 years’ imprisonment or ₹1 lakh–₹1 crore fine, or both']
      ] },
      { type: 'table', label: 'Past questions', title: 'Pre-pack in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['Dec 2025', 'Management in CIRP vs PPIRP; when it vests in the RP (ss.54H, 54J)', '5']
      ] }
    ]
  }
];
LEARN.ibc['ibc-08'].cases = {};

/* ───────────── Chapter 9 · Debt Recovery & Securitisation ───────────── */
LEARN.ibc['ibc-09'] = [
  {
    id: 'ibc-09-t01', title: 'Recovery laws before and beside the Code; SARFAESI upheld (Mardia Chemicals)',
    key: 'India’s stressed-asset toolkit grew from SICA (1985) and the BIFR, through the Recovery of Debts Act, 1993 (Debts Recovery Tribunals) and the SARFAESI Act, 2002 (enforcement without courts, and asset reconstruction companies), to the Insolvency and Bankruptcy Code, 2016; the Supreme Court upheld SARFAESI in Mardia Chemicals (2004) but struck down the 75% pre-deposit for a borrower’s challenge to the DRT.',
    body: [
      { type: 'table', label: 'Timeline', title: 'Frameworks for stressed assets', rows: [
        ['Year', 'Framework', 'What it did'],
        ['1985', 'Sick Industrial Companies (Special Provisions) Act (BIFR)', 'Revival of sick industrial units; slow, repealed 2003 (effective 2016)'],
        ['1993', 'Recovery of Debts Due to Banks and Financial Institutions Act — now the Recovery of Debts and Bankruptcy Act, 1993', 'DRTs and DRATs for bank recovery suits'],
        ['2001', 'Corporate Debt Restructuring (RBI)', 'Out-of-court restructuring by lender consortia'],
        ['2002', 'SARFAESI Act', 'Enforcement of security without courts; ARCs; securitisation; later CERSAI'],
        ['2014–16', 'RBI schemes: flexible structuring, SDR, S4A', 'Withdrawn 12 February 2018'],
        ['2016', 'Insolvency and Bankruptcy Code', 'Time-bound collective resolution'],
        ['2019', 'RBI Prudential Framework for Resolution of Stressed Assets (7 June 2019)', 'Inter-creditor agreements; 30-day review'],
        ['2021', 'NARCL set up', 'Government-backed ARC for large legacy NPAs']
      ] },
      { type: 'list', items: [
        'Securitisation: pooling illiquid loans and selling interests in them as marketable securities, so a lender releases funds tied up in loans. Under SARFAESI, “securitisation” is acquisition of financial assets by an ARC from an originator, financed by issuing security receipts to qualified buyers (s.2(1)(z)).',
        'Non-performing asset (s.2(1)(o)): an account classified as sub-standard, doubtful or loss under the regulator’s (usually RBI’s) asset-classification norms — in general, interest or instalment overdue for more than 90 days.',
        'SARFAESI Ordinance 21 June 2002, Act in force from that date; amended 2004, 2012 (co-operative banks), 2016 (debenture trustees, CERSAI powers, timelines).'
      ] },
      { type: 'caselaw', text: 'Mardia Chemicals Ltd v Union of India (SC, 8 April 2004): the Act is constitutional — its object of speedy recovery of NPAs serves the public interest. Borrowers’ objections to a s.13(2) notice must be considered and reasons given (now s.13(3A)), but the reasons give no right to sue; the remedy arises only after a s.13(4) measure. The requirement to deposit 75% of the claim before a DRT would hear the borrower under s.17 was oppressive and arbitrary and was struck down.', ref: 'cl-mardia' },
      { type: 'tip', text: 'The module says the s.17 deposit “has since been reduced to 5%”. Today a borrower’s application to the DRT under s.17 needs no pre-deposit (only a fee); the pre-deposit applies to the appeal to the DRAT under s.18 — 50% of the debt, reducible to 25%. Write it that way.' }
    ]
  },
  {
    id: 'ibc-09-t02', title: 'Asset reconstruction companies: registration and control (ss.2(1)(ba), 3, 4)',
    key: 'An asset reconstruction company is a company registered with the RBI under s.3 to carry on asset reconstruction or securitisation; it needs a certificate of registration and net owned funds of at least ₹2 crore under the Act — raised by the RBI to ₹300 crore (2022, with a glide path to March 2026) — must satisfy RBI conditions on profitability, management, sponsors and prudential norms, needs prior RBI approval for a substantial change in management, and may lose registration under s.4, with an appeal to the Central Government within 30 days.',
    body: [
      { type: 'list', items: [
        'Asset reconstruction (s.2(1)(b)): acquisition by an ARC of any right or interest of a bank or financial institution in any financial assistance, to realise it.',
        's.3(1): no ARC may commence or carry on business without a certificate of registration and net owned fund of at least ₹2 crore or a higher amount the RBI specifies. The RBI raised the minimum to ₹100 crore in 2016 and to ₹300 crore in October 2022 (₹200 crore by 31 March 2024, ₹300 crore by 31 March 2026), now in its Master Direction – Asset Reconstruction Companies of 24 April 2024. ARCs with NOF of ₹1,000 crore or more may act as resolution applicants under the Code (Chapter 3).',
        's.3(3) RBI conditions: no loss in any of the three preceding financial years; adequate arrangements to realise assets and pay returns to investors; directors with professional experience in finance and securitisation; no director convicted of an offence involving moral turpitude; sponsor “fit and proper”; compliance with prudential norms and RBI guidelines.',
        's.3(6): prior RBI approval for a substantial change in management (transfer of shares, change in sponsorship, amalgamation or transfer of business), appointment of any director, MD or CEO, change of registered office or name. RBI’s view on what is “substantial” is final.',
        's.4: cancellation if it stops business, ceases to hold investment from qualified buyers, breaches conditions or RBI directions, fails to keep accounts or produce books, or skips required approvals; an opportunity to comply is usually given; appeal to the Central Government within 30 days of communication (s.4(2)); an ARC holding investors’ money remains deemed an ARC until it repays them (s.4(3)).',
        'National Asset Reconstruction Company Ltd (NARCL), with India Debt Resolution Company as its manager, was set up in 2021 to take over large legacy NPAs; its security receipts carry a Government guarantee (up to ₹30,600 crore).',
        'Report of the Committee to Review the Working of ARCs (RBI, September 2021) recommended allowing ARCs to act as resolution applicants and a wider investor base for security receipts.'
      ] },
      { type: 'tip', text: 'For “registration of an ARC” (a common 5-marker), write s.3(1) → s.3(3)(a)–(g) conditions in a list → s.3(4) grant / s.3(5) rejection after hearing → s.3(6) prior approval → s.4 cancellation and appeal. Mention the current RBI NOF figure as a regulatory update.' }
    ]
  },
  {
    id: 'ibc-09-t03', title: 'How ARCs acquire financial assets (ss.5–6)',
    key: 'Notwithstanding any agreement or law, an ARC may acquire financial assets of a bank or financial institution either by issuing a debenture, bond or similar security for an agreed consideration or by an agreement for their transfer; the ARC then steps into the lender’s shoes, contracts and pending proceedings continue in its favour, documents of transfer are exempt from stamp duty under s.8F of the Indian Stamp Act, and payment by the borrower to the ARC after notice of acquisition is a full discharge.',
    body: [
      { type: 'list', items: [
        's.5(1)(a)–(b): two routes — issue of a debenture, bond or other security in the nature of a debenture; or an agreement for transfer, on agreed terms (often cash plus security receipts).',
        's.5(1A): documents executed by the bank in favour of the ARC for asset reconstruction or securitisation are exempt from stamp duty (s.8F, Indian Stamp Act) — not for other purposes.',
        's.5(2): the ARC is deemed the lender and all the bank’s rights vest in it. s.5(2A): rights securing unpaid purchase price (hire, financial lease, conditional sale) also vest.',
        's.5(3)–(4): contracts, deeds, approvals and pending suits continue in favour of or against the ARC; with the originator’s consent it applies to the DRT, DRAT or court to be substituted.',
        's.5A: where several lenders’ claims against the same borrower are pending in different DRTs, the ARC may ask the DRAT to transfer them all to one DRT.',
        's.6: the bank may notify the borrower, other persons and the ROC of the acquisition; once notified, the borrower pays the ARC and gets a full discharge; if not notified, money the bank later receives is held in trust for the ARC.',
        'Financial asset (s.2(1)(l)): debts or receivables, secured or unsecured claims, mortgages, charges, hypothecations or pledges, rights in the underlying security, beneficial interests, rights under hire, lease or conditional sale, rights in intangible assets, and any financial assistance.'
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 3, q: 'How can ARCs acquire rights or interest in financial assets from banks or financial institutions?', a: [
        's.5(1): notwithstanding any agreement or law, by (a) issuing a debenture, bond or other security in the nature of debenture for agreed consideration, or (b) an agreement with the bank for transfer of the assets on agreed terms.',
        's.5(1A): documents of acquisition for asset reconstruction or securitisation are exempt from stamp duty under s.8F of the Indian Stamp Act, 1899.',
        'Add for full marks: on acquisition the ARC is deemed to be the lender (s.5(2)) and pending proceedings continue in its name (s.5(4)).'
      ] }
    ]
  },
  {
    id: 'ibc-09-t04', title: 'Security receipts and qualified buyers (ss.7–8)',
    key: 'After acquiring financial assets, an ARC raises money by offering security receipts — evidence of an undivided interest in the acquired assets — to qualified buyers (and RBI-specified non-institutional investors) under trust schemes, keeping separate accounts for each scheme; holders of at least 75% in value of a scheme’s receipts can call a binding meeting if assets are not realised; security receipts and their transfer do not need compulsory registration.',
    body: [
      { type: 'list', items: [
        's.7(1): security receipts may be offered to qualified institutional buyers or other investors, including non-institutional investors, specified by the RBI in consultation with SEBI, subject to the Companies Act, SCRA and SEBI Act.',
        's.7(2): schemes to acquire financial assets; separate and distinct accounts for each scheme; realisations applied to redeem investments and pay returns under that scheme.',
        's.7(2A): the scheme may be a trust managed by the ARC, which holds the assets in trust for the security-receipt holders; the Indian Trusts Act, 1882 applies unless inconsistent.',
        's.7(3): if assets are not realised, qualified buyers holding at least 75% of the total value of receipts under a scheme may call a meeting of all of them; its resolutions bind the ARC; the meeting follows board-meeting procedure as nearly as possible.',
        's.8: security receipts not creating rights in immovable property (other than an undivided interest under a registered instrument), and their transfer, are exempt from compulsory registration under s.17(1) of the Registration Act.',
        'Security receipt (s.2(1)(zg)): a receipt or other security issued by an ARC to a qualified buyer under a scheme, evidencing an undivided right, title or interest in the financial asset.'
      ] },
      { type: 'table', label: 'Section 2(1)(u)', title: 'Who is a qualified buyer', rows: [
        ['Category'],
        ['Financial institution; insurance company; bank'],
        ['State financial corporation; State industrial development corporation'],
        ['Trustee, or an ARC registered under s.3(4)'],
        ['Asset management company investing for a mutual fund'],
        ['Foreign institutional investor (now foreign portfolio investor) registered with SEBI'],
        ['Non-institutional investors specified by the RBI under s.7(1)'],
        ['Any other body corporate specified by SEBI']
      ] },
      { type: 'pyq', session: 'Dec 2025', marks: 2, q: 'Who is a Qualified Buyer?', a: [
        'Quote s.2(1)(u) of SARFAESI: financial institution, insurance company, bank, SFC, SIDC, trustee or registered ARC, AMC for a mutual fund, SEBI-registered FII, RBI-specified non-institutional investors, and any body corporate specified by SEBI.',
        'Link it to purpose: ARCs raise funds from qualified buyers by issuing security receipts under s.7.'
      ] }
    ]
  },
  {
    id: 'ibc-09-t05', title: 'Measures for asset reconstruction and RBI oversight (ss.9–12B)',
    key: 'For asset reconstruction an ARC may take over or change the borrower’s management, sell or lease all or part of its business, reschedule debts, enforce security, settle dues, take possession of secured assets and convert part of the debt into shares, following RBI policy; it may also act as a recovery agent, a manager under s.13(4)(c) or a court-appointed receiver; disputes among banks, ARCs and qualified buyers go to arbitration or conciliation; and the RBI regulates, inspects and can remove an ARC’s directors.',
    body: [
      { type: 'list', items: [
        's.9(1) measures: (a) proper management by change in or takeover of management; (b) sale or lease of part or all of the business; (c) rescheduling of debts; (d) enforcement of security interest; (e) settlement of dues; (f) taking possession of secured assets; (g) conversion of part of the debt into shares (deemed always valid).',
        's.9(2)–(3): the RBI sets policy and directions, including on management takeover and fees; the ARC must follow them.',
        's.10: an ARC may act as an agent of a bank for recovery for a fee, as a manager under s.13(4)(c) (but not where it creates pecuniary liability), or as a receiver appointed by a court or tribunal; any other business needs prior RBI approval.',
        's.11: disputes about securitisation, reconstruction or non-payment between a bank, FI, ARC or qualified buyer are settled by conciliation or arbitration under the Arbitration and Conciliation Act, 1996, as if the parties had agreed in writing.',
        's.12: RBI policy and directions on income recognition, accounting, provisioning, capital adequacy, deployment of funds, types and value of assets acquired, fees and transfer of security receipts. s.12A: RBI may call for statements. s.12B: RBI audit and inspection; it may remove the chairman or a director (after a hearing), appoint additional directors, or post an observer.'
      ] },
      { type: 'tip', text: 'Do not confuse s.9 (an ARC’s reconstruction measures, wider — includes restructuring, settlement and debt-to-equity) with s.13(4) (any secured creditor’s enforcement measures — possession, management takeover, manager, garnishee). Questions often ask for “measures” under one of them by section number.' }
    ]
  },
  {
    id: 'ibc-09-t06', title: 'Enforcing security without a court: s.13',
    key: 'A secured creditor may enforce its security interest without a court or tribunal when the borrower defaults and the account is classified as an NPA: it serves a written notice under s.13(2) giving 60 days to pay in full, must answer any objection within 15 days (s.13(3A)), and may then take possession of secured assets, take over management of the business, appoint a manager or call on the borrower’s debtors to pay it (s.13(4)); action needs the consent of 60% by value in a consortium, the borrower can redeem only until the sale notice is published, and any shortfall can be recovered through the DRT.',
    body: [
      { type: 'list', items: [
        'Secured creditor (s.2(1)(zd)): a bank or FI (or consortium), a debenture trustee appointed by a bank or FI, an ARC, a SEBI-registered debenture trustee for secured debt securities, or another trustee holding security for a bank or FI. NBFCs with assets of ₹100 crore or more are notified financial institutions for secured debts of ₹20 lakh or more (notification of February 2021).',
        's.13(2): default + NPA classification → notice in writing to discharge liabilities within 60 days. NPA classification is not needed for listed debt securities; the debenture trustee may enforce (proviso).',
        's.13(3): the notice gives the amount payable and the secured assets to be enforced. s.13(3A): objections must be considered and reasons for rejecting them given within 15 days; they give no right to apply to the DRT yet.',
        's.13(4): (a) take possession of secured assets, with the right to lease, assign or sell; (b) take over management of the business (transfer only where a substantial part of the business is security; only the severable part relating to the security); (c) appoint a manager; (d) require any person owing money to the borrower to pay the creditor (s.13(5): valid discharge).',
        's.13(5A)–(5C): if an auction fails for want of bids at the reserve price, an authorised officer may bid for the creditor at a later sale; the price is adjusted against the claim; s.9 of the Banking Regulation Act applies to the property.',
        's.13(6)–(7): transfer by the creditor vests title as if by the owner; proceeds go first to costs, then to dues, surplus to the borrower or other persons entitled.',
        's.13(8): if the borrower tenders the whole dues with costs before the date of publication of the auction notice, the asset cannot be sold. Celir LLP v Bafna Motors (SC, 2023): after publication the right of redemption is lost.',
        's.13(9): with several secured creditors financing the same asset, action needs creditors holding at least 60% in value on a record date; it binds all (subject to the Code; in liquidation, workmen’s dues as under s.326 of the Companies Act, 2013 / s.53 of the Code).',
        's.13(10): shortfall → application to the DRT. s.13(11): the creditor may proceed against guarantors or sell pledged assets without first taking s.13(4) measures. s.13(13): after the notice, the borrower may not transfer secured assets (other than in ordinary business) without the creditor’s written consent.'
      ] },
      { type: 'draft', title: 'Possession notice under rule 8(1) (Appendix IV)', lines: [
        '^{{NAME OF BANK}}',
        '^{{Branch}}, {{address}}',
        '^POSSESSION NOTICE',
        '^[See rule 8(1) of the Security Interest (Enforcement) Rules, 2002] (For immovable property)',
        'Whereas the undersigned, being the Authorised Officer of {{Name of Bank}} under the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002, [[and in exercise of powers conferred under section 13(12) read with rule 3 of the Security Interest (Enforcement) Rules, 2002, issued a demand notice dated {{date}} calling upon the borrower {{Name of Borrower}} and the guarantor {{Name}} to repay the amount mentioned in the notice, being ₹{{amount}} (Rupees {{in words}}) with interest, within sixty days from the date of receipt of the notice.]]',
        '[[The borrower having failed to repay the amount, notice is hereby given to the borrower, the guarantor and the public in general that the undersigned has taken possession of the property described below in exercise of powers conferred under section 13(4) of the Act read with rule 8 of the said Rules on this {{date}}.]]',
        '[[The borrower in particular and the public in general are cautioned not to deal with the property; any dealing will be subject to the charge of {{Name of Bank}} for ₹{{amount}} and interest thereon.]]',
        '[[The attention of the borrower is invited to section 13(8) of the Act in respect of the time available to redeem the secured asset.]]',
        '^DESCRIPTION OF THE IMMOVABLE PROPERTY',
        '|Item|Particulars',
        '|Property|{{Survey / plot no., area, village, district}}',
        '|Bounded on the North|{{___}}',
        '|Bounded on the South|{{___}}',
        '|Bounded on the East|{{___}}',
        '|Bounded on the West|{{___}}',
        'Date: {{date}} · Place: {{place}}',
        '>Authorised Officer',
        '>{{Name of Bank}}'
      ] }
    ]
  },
  {
    id: 'ibc-09-t07', title: 'Possession through the Magistrate, sale and management takeover (ss.14–16; Enforcement Rules)',
    key: 'Where possession meets resistance, the secured creditor applies in writing with an affidavit of compliance to the Chief Metropolitan Magistrate or District Magistrate, who must order possession within 30 days (extendable, with reasons, to 60 days in all) and may use force; under the Security Interest (Enforcement) Rules the officer serves the demand notice, publishes the possession notice in two newspapers within seven days, values the property, and sells it after 30 days’ public notice, collecting 25% on the sale and the balance within 15 days; if the creditor takes over management, the board is displaced and is restored only after full recovery.',
    body: [
      { type: 'list', items: [
        's.14(1): request to the CMM or DM where the asset or documents are; he takes possession and forwards them to the creditor. The authorised officer’s affidavit declares: amount of assistance and claim; valid security; details of properties; default; NPA classification; 60-day notice served; objections considered and reasons communicated; no repayment; compliance with the Act and Rules.',
        's.14 provisos: order within 30 days of application; for reasons beyond control, up to 60 days in aggregate with reasons recorded. s.14(1A)–(3): he may authorise a subordinate, use necessary force; his acts cannot be questioned in any court.',
        'Rule 3: demand notice served by registered post, speed post, courier or by hand (with affixing and newspaper publication where service fails).',
        'Rule 8: possession notice (Appendix IV) delivered to the borrower, affixed on the property and published in two leading newspapers, one in vernacular, within seven days of possession; inventory; valuation by an approved valuer to fix a reserve price (rule 8(5)); sale by quotations, public tender, public auction or private treaty.',
        'Rule 8(6) and 9(1): 30 days’ notice of sale to the borrower; no sale before 30 days from the newspaper publication of the sale notice.',
        'Rule 9(3)–(4): purchaser deposits 25% immediately (on the same day or next working day) and the balance on or before the 15th day of confirmation of sale, extendable by written agreement up to three months; on default the deposit is forfeited and the property resold. Sale certificate (Appendix V) on full payment.',
        's.15: on takeover of management (s.9(a) or s.13(4)(b)), by notice in an English and an Indian-language newspaper, the creditor appoints directors (company) or administrators; existing directors vacate office, management contracts end, the appointees take custody; shareholders cannot appoint directors, their resolutions need the creditor’s approval, and no winding up or receiver without its consent. Management is restored on full realisation — unless creditors have converted debt into a controlling stake.',
        's.16: no compensation to directors or managers for loss of office.'
      ] },
      { type: 'example', text: 'A bank’s demand notice under s.13(2) is received on 1 March. The borrower objects on 20 March; the bank must reply with reasons by 4 April (15 days). The 60 days end on 30 April. The bank takes symbolic possession on 5 May and publishes the possession notice by 12 May (seven days). The tenant refuses to leave, so the bank applies to the District Magistrate on 15 May; an order should follow by 14 June (30 days; at most 14 July with reasons). After valuation, the sale notice is published on 1 July; the auction can be held on or after 31 July. The buyer pays 25% at once and the rest within 15 days of confirmation. The borrower could have stopped the sale by paying all dues and costs before 1 July, but not after (s.13(8)).' }
    ]
  },
  {
    id: 'ibc-09-t08', title: 'Borrower’s remedies and limits on SARFAESI (ss.17–18C, 26D–26E, 31, 34–35)',
    key: 'Any person aggrieved by a s.13(4) measure may apply to the DRT within 45 days without pre-deposit; the DRT can declare the measure invalid and restore possession, and should decide in 60 days (four months at most); an appeal lies to the DRAT within 30 days on depositing 50% of the debt (reducible to 25%); caveats last 90 days; SARFAESI does not apply to certain securities such as agricultural land, pledges of movables or debts below 20% of principal and interest; a security interest must be registered with CERSAI to be enforced; secured creditors rank ahead of government dues; and civil courts are barred.',
    body: [
      { type: 'table', label: 'Remedies', title: 'Challenging SARFAESI action', rows: [
        ['Step', 'Forum', 'Time', 'Condition'],
        ['Application against s.13(4) measure (s.17)', 'DRT where cause of action arises, asset is located or account is kept', '45 days from the measure', 'Fee only; no pre-deposit (Mardia)'],
        ['Decision (s.17(5))', 'DRT', '60 days; extensions up to 4 months total', 'If delayed, party may ask DRAT for directions'],
        ['Appeal (s.18)', 'DRAT', '30 days from receipt of DRT order', '50% of debt claimed or determined, whichever is less; reducible to 25%'],
        ['Caveat (s.18C)', 'DRT / DRAT / High Court', 'Valid 90 days', 'Caveator serves notice on expected applicant'],
        ['Compensation (s.19)', 'DRT / DRAT', '—', 'If possession was unlawful and the asset is ordered returned']
      ] },
      { type: 'list', items: [
        's.17(4A): the DRT can examine a tenancy claim — whether the lease has expired, breaches s.65A of the Transfer of Property Act or the mortgage, or was created after the s.13(2) notice.',
        's.31 — SARFAESI does not apply to: liens on goods, money or securities under the Contract Act or Sale of Goods Act; pledges of movables under s.172 of the Contract Act; conditional sale, hire-purchase or lease where no security interest is created; rights of unpaid sellers; property not liable to attachment under s.60 CPC; security interest over agricultural land; any case where the amount due is less than 20% of the principal and interest; security over aircraft and vessels; security interest to secure repayment of less than ₹1 lakh; and other excluded categories.',
        'CERSAI (Central Registry, ss.20–26): set up on 31 March 2011; records securitisation, reconstruction and security interests. s.26D (2016): no secured creditor may exercise SARFAESI rights unless its security interest is registered with the Central Registry. s.26E: after registration, debts of secured creditors have priority over all other debts and Government dues (subject to the Code).',
        's.34: no civil court jurisdiction over matters the DRT or DRAT may decide, and no injunction against SARFAESI action. s.35: the Act overrides inconsistent laws. s.36: limitation — a creditor cannot act on a time-barred claim. s.29: contravention punishable with up to one year, fine, or both.',
        'United Bank of India v Satyawati Tondon (SC, 2010): High Courts should not entertain writ petitions against SARFAESI action where the borrower has an efficacious remedy under s.17.',
        'Pandurang Ganpati Chaugule v Vishwasrao Patil Murgud Sahakari Bank (SC Constitution Bench, 5 May 2020): co-operative banks under State laws and multi-State co-operative banks are “banks” under s.2(1)(c) and can use SARFAESI.'
      ] }
    ]
  },
  {
    id: 'ibc-09-t09', title: 'Debts Recovery Tribunals under the RDB Act, 1993',
    key: 'Banks and financial institutions recover debts of ₹20 lakh or more through a Debts Recovery Tribunal (one Presiding Officer) by an original application where the account is kept, the defendant resides or works, or the cause of action arises; the defendant files a written statement within 30 days (plus 15), may claim set-off or counter-claim, and the DRT should finish in 180 days and issue a recovery certificate that a Recovery Officer executes by attachment, sale, receivership, arrest or garnishee; appeals lie to the DRAT within 30 days on depositing 50% (reducible to 25%); since 2016 DRTs are also the Adjudicating Authority for individual insolvency under Part III of the Code.',
    body: [
      { type: 'table', label: 'RDB Act', title: 'DRT process at a glance', rows: [
        ['Step', 'Provision', 'Rule'],
        ['Forum', 's.3, s.17', 'DRT (Presiding Officer); DRAT for appeals; also Part III IBC'],
        ['Pecuniary limit', 's.1(4)', '₹20 lakh and above (raised from ₹10 lakh in 2018)'],
        ['Where to apply', 's.19(1)', 'Branch maintaining the account; where defendant resides, carries on business or works; where cause of action arises'],
        ['Joining other banks', 's.19(2)', 'Another bank may join before the final order'],
        ['Contents', 's.19(3)–(3A)', 'Documents and fee; particulars of securities and their value; other assets; disclosure order'],
        ['Summons', 's.19(4)', 'Show cause in 30 days; disclose assets; restraint on dealing with secured assets'],
        ['Written statement', 's.19(5)', '30 days; extendable by 15 days'],
        ['Admission of debt', 's.19(5A)', 'Pay admitted amount in 30 days or certificate issues'],
        ['Set-off / counter-claim', 's.19(6), (8)', 'Treated as cross-suit'],
        ['Interim measures', 's.19(12)–(18)', 'Security, attachment before judgment, receiver, commissioner; civil prison up to 3 months for disobedience'],
        ['Final order', 's.19(20)', 'Within 30 days of conclusion of hearing'],
        ['Priority of sale proceeds', 's.19(20AB)', 'Costs of preservation and sale, then dues of the bank — subject to the Code where insolvency is pending'],
        ['Recovery certificate', 's.19(22)–(22A)', 'Deemed a decree for winding up or insolvency'],
        ['Disposal target', 's.19(24)', '180 days; aim to finish in two hearings'],
        ['Appeal to DRAT', 'ss.20–21', '30 days (delay condonable); 50% deposit, reducible to 25%; DRAT aims for 6 months'],
        ['Recovery', 'ss.25, 28', 'Attachment and sale; arrest and detention; receiver; garnishee; distraint (Income-tax Act Schedules II and III)'],
        ['Time to pay', 's.27', '25% down payment and undertaking; then no appeal'],
        ['Appeal against Recovery Officer', 'ss.30, 30A', '30 days to DRT; 50% deposit'],
        ['Secured creditors’ priority', 's.31B', 'Over all debts and Government dues (subject to the Code)']
      ] },
      { type: 'list', items: [
        'Procedure (s.22): DRTs are not bound by the CPC but follow natural justice; they have civil-court powers to summon, require documents, take affidavit evidence, issue commissions, review, and decide ex parte. Proceedings are judicial proceedings for perjury and contempt purposes.',
        's.19A: e-filing and electronic service; orders on the website are public notice.',
        'Transcore v Union of India (SC, 2006): SARFAESI and the RDB Act are complementary remedies; a bank need not withdraw a pending DRT application before acting under SARFAESI (the proviso to s.19(1) permits withdrawal for that purpose with DRT permission).',
        'Multi-State co-operative banks may instead use the Multi-State Co-operative Societies Act, 2002 (s.19(1A)).',
        'There are about 39 DRTs and 5 DRATs (check the Department of Financial Services’ current list).'
      ] },
      { type: 'tip', text: 'The DRT/DRAT pre-deposit (50%, reducible to 25%) appears twice: s.18 SARFAESI and s.21 RDB Act. The Recovery Officer appeal (s.30A) also needs 50%. Tab all three; questions on “deposit for appeal” are frequent.' }
    ]
  },
  {
    id: 'ibc-09-t10', title: 'SARFAESI, DRT and the Code: which prevails?',
    key: 'Once CIRP begins, the s.14 moratorium stops SARFAESI enforcement and DRT recovery against the corporate debtor, and the Code overrides both (s.238); in liquidation a secured creditor may still realise its security under s.52, including through SARFAESI, subject to the s.53 rules; SARFAESI action against personal guarantors continues because the moratorium protects only the debtor, and DRTs act as the Adjudicating Authority for individuals and partnership firms.',
    body: [
      { type: 'list', items: [
        's.14(1)(c): bars any action to foreclose, recover or enforce any security interest, including under SARFAESI, during the moratorium.',
        's.238: the Code prevails over inconsistent laws; s.13(9) SARFAESI and s.31B RDB Act are expressly “subject to” the Code.',
        'Canara Bank v Sri Chandramoulishvar Spinning Mills (NCLAT): an operational creditor’s complete s.9 application must be admitted even though a bank has started SARFAESI proceedings; the Code prevails and SARFAESI action cannot continue during the moratorium (following Innoventive Industries).',
        'In liquidation: s.52 lets a secured creditor realise its security outside the estate, under SARFAESI or other law, paying its share of CIRP costs and workmen’s dues (reg 21A) — Chapter 5.',
        'Guarantors: SBI v V. Ramakrishnan (SC 2018) — the moratorium does not protect personal guarantors; a bank may continue SARFAESI or DRT action against a guarantor’s property, unless the guarantor is himself under a Part III interim moratorium (s.96 or s.101).',
        'Pending DRT proceedings at liquidation: the DRT’s recovery certificate is a decree for winding up or insolvency (s.19(22A)); after the Code, distribution follows s.53.',
        'Part III: DRTs are the Adjudicating Authority for individuals and partnership firms (s.179), with appeals to the DRAT (s.181) and the Supreme Court (s.182) — Chapters 11–14.'
      ] },
      { type: 'table', label: 'Compare', title: 'Three routes for a secured lender', rows: [
        ['Point', 'SARFAESI', 'DRT (RDB Act)', 'IBC (s.7)'],
        ['Nature', 'Self-help enforcement of security', 'Recovery suit before a tribunal', 'Collective insolvency resolution'],
        ['Threshold', 'NPA; dues ≥20% of principal and interest; ≥₹1 lakh', '₹20 lakh', 'Default of ₹1 crore'],
        ['Court needed?', 'No (Magistrate only for physical possession)', 'Yes', 'Yes (NCLT)'],
        ['Benefits', 'Secured creditor alone', 'Applicant bank(s)', 'All creditors'],
        ['Debtor’s management', 'May be taken over (s.13(4)(b))', 'Unchanged', 'Displaced by IRP/RP'],
        ['Time target', '60-day notice + sale timelines', '180 days', '180 + 90 days (330 outer)'],
        ['Effect of CIRP', 'Stayed by moratorium', 'Stayed by moratorium', '—']
      ] }
    ]
  },
  {
    id: 'ibc-09-t11', title: 'Open-book kit: Chapter 9',
    key: 'A one-page finder for SARFAESI and the RDB Act: sections, time limits, deposits and the cases to cite.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'SARFAESI Act, 2002', rows: [
        ['Issue', 'Section'],
        ['Definitions: ARC, financial asset, NPA, qualified buyer, secured creditor, security interest, security receipt', 's.2(1)(ba), (l), (o), (u), (zd), (zf), (zg)'],
        ['ARC registration; cancellation', 'ss.3, 4'],
        ['Acquisition of financial assets; transfer of DRT cases; notice to obligor', 'ss.5, 5A, 6'],
        ['Security receipts; qualified buyers’ meeting; registration exemption', 'ss.7, 8'],
        ['Reconstruction measures; other functions', 'ss.9, 10'],
        ['Arbitration of disputes; RBI powers', 'ss.11, 12–12B'],
        ['Enforcement: notice, objections, measures, redemption, consortium, shortfall', 's.13(2), (3A), (4), (8), (9), (10)'],
        ['Magistrate’s assistance', 's.14'],
        ['Takeover of management; no compensation', 'ss.15, 16'],
        ['Application to DRT; appeal to DRAT; caveat; compensation', 'ss.17, 18, 18C, 19'],
        ['CERSAI; registration needed to enforce; priority', 'ss.20–26, 26D, 26E'],
        ['Exclusions', 's.31'],
        ['Offences; civil court bar; overriding effect; limitation', 'ss.27–29, 34, 35, 36']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Demand notice period', '60 days (s.13(2))'],
        ['Reply to objections', '15 days (s.13(3A))'],
        ['Consortium consent', '60% by value (s.13(9))'],
        ['Magistrate’s order', '30 days, max 60 (s.14)'],
        ['Possession notice publication', '7 days (rule 8)'],
        ['Sale notice', '30 days (rules 8(6), 9(1))'],
        ['Purchaser’s deposit / balance', '25% at once / 15 days, up to 3 months'],
        ['Application to DRT', '45 days; decided in 60 days, max 4 months'],
        ['Appeal to DRAT', '30 days; 50% deposit, reducible to 25%'],
        ['Caveat', '90 days'],
        ['QB meeting requisition', '75% of security receipts'],
        ['SARFAESI not for', 'Dues <20% of principal+interest; security <₹1 lakh; agricultural land'],
        ['NBFC use', 'Assets ≥₹100 crore; debt ≥₹20 lakh'],
        ['ARC NOF', 'Act ₹2 crore; RBI ₹300 crore (2022; by March 2026)'],
        ['ARC cancellation appeal', '30 days to Central Government'],
        ['DRT threshold / disposal', '₹20 lakh / 180 days'],
        ['Written statement', '30 + 15 days'],
        ['Time-to-pay down payment', '25% (s.27 RDB)']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['SARFAESI valid; 75% pre-deposit struck down', 'Mardia Chemicals v UoI (SC 2004)'],
        ['SARFAESI and DRT complementary', 'Transcore v UoI (SC 2006)'],
        ['No writ where s.17 remedy exists', 'United Bank of India v Satyawati Tondon (SC 2010)'],
        ['Co-operative banks are banks', 'Pandurang Ganpati Chaugule (SC 2020)'],
        ['Redemption ends at auction notice', 'Celir LLP v Bafna Motors (SC 2023)'],
        ['Code prevails over SARFAESI', 'Canara Bank v Sri Chandramoulishvar (NCLAT); Innoventive (SC 2017)'],
        ['Guarantors outside moratorium', 'SBI v V. Ramakrishnan (SC 2018)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Debt recovery in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['Dec 2025', 'Who is a qualified buyer (s.2(1)(u))', '2'],
        ['Dec 2025', 'How ARCs acquire financial assets (s.5)', '3'],
        ['June 2026', 'SARFAESI and liquidation (MCQ caselet)', '—']
      ] }
    ]
  }
];
LEARN.ibc['ibc-09'].cases = {
  'cl-mardia': { title: 'Mardia Chemicals Ltd v Union of India', citation: '(2004) 4 SCC 311; Supreme Court, 8 April 2004', text: 'Mardia Chemicals, served with a notice by ICICI Bank under s.13(2), led a batch of challenges to the SARFAESI Act. The borrowers argued that the Act was draconian when DRTs already existed, ignored lender liability, gave no forum to decide disputes before the bank acted, and made the appeal illusory because it lay only after possession or sale and needed a deposit of 75% of the claim. The Supreme Court upheld the Act. Speedy recovery of NPAs and freeing bank capital serve the public interest, and the classification of secured creditors and NPAs is reasonable. The Court read in fairness: a bank must consider the borrower’s reply to the s.13(2) notice and communicate reasons for rejecting it (Parliament later added s.13(3A), with 15 days for this), though the borrower cannot sue on those reasons; his remedy is under s.17 once a s.13(4) measure is taken, and a civil suit remains available for fraud or where the claim is absurd. The Court held the 75% pre-deposit for a s.17 application oppressive, onerous and arbitrary and struck it down. After the 2004 amendment, s.17 needs no pre-deposit; the deposit of 50% (reducible to 25%) applies to appeals to the DRAT under s.18. Cite Mardia for the Act’s validity, the duty to consider objections, and the limits on pre-deposits.' }
};

/* ───────────── Chapter 10 · Winding-Up by Tribunal ───────────── */
LEARN.ibc['ibc-10'] = [
  {
    id: 'ibc-10-t01', title: 'Winding up, dissolution and what the Code changed',
    key: 'Winding up realises a company’s assets, pays its debts and distributes any surplus, while dissolution ends its legal existence; since 15 November 2016 the Code (s.255 and the Eleventh Schedule) has taken inability to pay debts and voluntary winding up out of the Companies Act, so the Tribunal now winds up companies under the Companies Act, 2013 only on the five non-insolvency grounds of s.271.',
    body: [
      { type: 'table', label: 'Compare', title: 'Winding up vs dissolution', rows: [
        ['Point', 'Winding up', 'Dissolution'],
        ['Stage', 'First: realise assets, pay debts, distribute surplus', 'Final: the company ceases to exist'],
        ['Legal entity', 'Continues; can sue and be sued; property still the company’s', 'Ends; cannot hold property, sue or be sued'],
        ['Who acts', 'Company Liquidator under Tribunal supervision', 'Tribunal order (s.302); ROC records it'],
        ['Undoing it', 'Proceedings can be stayed or ended by Tribunal order', 'Dissolution declared void on application within two years (s.356)']
      ] },
      { type: 'list', items: [
        '“Winding up” is defined since 2016: winding up under the Companies Act, 2013 or liquidation under the Code, as applicable (s.2(94A)).',
        'Voluntary winding up (old ss.304–323) was omitted; solvent companies now use voluntary liquidation under s.59 of the Code (Chapter 6).',
        's.271 was substituted: “unable to pay its debts” and “winding up ordered under Chapter XIX (sick companies)” were deleted. Creditors can no longer petition the Tribunal to wind up a company for unpaid debts; they use the Code.',
        'Sections 270–288, 290–303, 324 and 326–365 of Chapter XX were brought into force from 15 December 2016 (notified 7 December 2016). Procedure is under the Companies (Winding-Up) Rules, 2020, in force from 1 April 2020, which replaced the Companies (Court) Rules, 1959 for these cases.',
        'Pending High Court winding-up petitions: under the Companies (Transfer of Pending Proceedings) Rules, 2016 (rule 5, as amended), unserved petitions on inability to pay debts moved to the NCLT and are treated as applications under the Code; served petitions stayed with the High Court. Action Ispat v Shyam Metalics (SC, 2020): a High Court can still transfer a winding-up petition to the NCLT unless it is at an advanced stage (winding-up order made, liquidator acting) — CRVI Chapter 25.'
      ] },
      { type: 'tip', text: 'Opening line for any winding-up answer: “After the Insolvency and Bankruptcy Code, 2016 (s.255 and the Eleventh Schedule), the Tribunal can wind up a company under s.271 of the Companies Act, 2013 only on five grounds; inability to pay debts is now dealt with under the Code.” It wins the “IBC changes” marks at once.' }
    ]
  },
  {
    id: 'ibc-10-t02', title: 'Grounds for winding up by the Tribunal (s.271)',
    key: 'The Tribunal may wind up a company if (a) it has resolved by special resolution to be wound up by the Tribunal, (b) it has acted against the sovereignty, integrity or security of India, friendly relations, public order, decency or morality, (c) on an application by the Registrar or an authorised person, its affairs were run fraudulently, it was formed for a fraudulent or unlawful purpose or its managers were guilty of fraud, misfeasance or misconduct, (d) it has not filed financial statements or annual returns for the five preceding consecutive financial years, or (e) it is just and equitable.',
    body: [
      { type: 'table', label: 'Section 271', title: 'Grounds, before and after the Code', rows: [
        ['Before 2016 (seven grounds)', 'Now (five grounds)'],
        ['(a) Unable to pay its debts', 'Deleted → Code (ss.7, 9, 10)'],
        ['(b) Special resolution to be wound up by the Tribunal', '(a) Same'],
        ['(c) Against sovereignty, integrity, security of India, etc.', '(b) Same'],
        ['(d) Ordered under Chapter XIX (sick companies)', 'Deleted'],
        ['(e) Fraud: on application of Registrar or authorised person', '(c) Same'],
        ['(f) Five years’ default in filing financial statements or annual returns', '(d) Same'],
        ['(g) Just and equitable', '(e) Same']
      ] },
      { type: 'list', items: [
        'Just and equitable — the residual ground, used for: deadlock between equal shareholders who cannot work together; loss of the substratum (main object impossible); quasi-partnership where mutual trust has broken down; oppression so serious that the company should end; a bubble or fraudulent company. A profitable company can still be wound up on this ground (Yenidje Tobacco).',
        's.273(2): where a petition rests on the just and equitable ground, the Tribunal may refuse a winding-up order if another remedy is available (for example oppression and mismanagement under ss.241–242) and the petitioners are acting unreasonably in not pursuing it.',
        'Winding up is a last resort: Hind Overseas v Raghunath Prasad Jhunjhunwala (SC, 1976) — courts are slow to wind up a running company; mere disputes among shareholders are not enough; the petitioner must show that the substratum is gone or the company cannot function.',
        'Strike-off is the lighter route for a company that simply stopped business or stopped filing (s.248, Chapter 26 of CRVI); s.271(d) is used where winding up is needed.'
      ] },
      { type: 'caselaw', text: 'In re Yenidje Tobacco Co Ltd (CA, 1916): two traders merged their businesses into a company in which they were the only shareholders and directors. They fell out so badly that they spoke only through the company secretary. Though the company was making large profits, the Court of Appeal wound it up as just and equitable: a quasi-partnership where trust had gone and the deadlock could not be broken. Cite for “a profit-making company can be wound up”.', ref: 'cl-yenidje' },
      { type: 'caselaw', text: 'Ebrahimi v Westbourne Galleries (HL, 1972): where a company is in substance a partnership based on mutual confidence and participation in management, the removal of one member from the board, though lawful under the Companies Act, can make winding up just and equitable. Followed in India in cases on quasi-partnerships.' }
    ]
  },
  {
    id: 'ibc-10-t03', title: 'Who may petition, and how (s.272; Winding-Up Rules)',
    key: 'A winding-up petition may be presented by the company, any contributory, the company and contributories together, the Registrar (with the Central Government’s prior sanction), a person authorised by the Central Government, or — on the sovereignty and public-order ground — the Central or a State Government; creditors are not in the list, workmen may be heard but cannot petition, and a company’s own petition must carry its statement of affairs.',
    body: [
      { type: 'table', label: 'Section 272', title: 'Petitioners and conditions', rows: [
        ['Petitioner', 'Grounds open', 'Condition'],
        ['Company (s.272(1)(a))', 'Mainly s.271(a) special resolution', 'Statement of affairs with the petition (s.272(4))'],
        ['Contributory (s.272(1)(b))', 'Any ground', 'Even if shares are fully paid or the company has no assets or surplus (s.272(2))'],
        ['Company and contributories together', 'Any ground', '—'],
        ['Registrar (s.272(1)(d))', 'Grounds s.272(3) allows (not the company’s own resolution)', 'Prior sanction of the Central Government after giving the company a hearing (s.272(3))'],
        ['Person authorised by the Central Government', 'Mainly s.271(c) fraud', 'Authorisation by notification'],
        ['Central or State Government', 's.271(b) sovereignty, security, public order', '—']
      ] },
      { type: 'list', items: [
        's.272(5): a copy of the petition is filed with the Registrar, who may submit his views to the Tribunal within 60 days.',
        'Rules 2020: petition in Form WIN 1 (by the company) or WIN 2 (by others), verified by affidavit; advertised before hearing; statement of affairs in the prescribed form — check the current form numbers in the Rules before quoting them.',
        'Creditors: since inability to pay debts left s.271, a creditor’s route is s.7 or s.9 of the Code. A secured creditor with a DRT recovery certificate (deemed a decree, s.19(22A) RDB Act) likewise goes to the NCLT under the Code, not a winding-up petition.',
        'Workmen: National Textile Workers’ Union v P.R. Ramakrishnan (SC, 1983) — workers have a right to be heard in winding-up proceedings, but the Act does not let them present the petition.'
      ] },
      { type: 'draft', title: 'Special resolution for winding up by the Tribunal (s.271(a))', lines: [
        '^{{NAME OF THE COMPANY}} LIMITED',
        '^CIN: {{___}}',
        '^Registered Office: {{address}}',
        '^CERTIFIED TRUE COPY OF THE SPECIAL RESOLUTION PASSED AT THE EXTRA-ORDINARY GENERAL MEETING OF THE MEMBERS HELD ON {{date}} AT {{time}} AT {{venue}}',
        '“RESOLVED THAT [[pursuant to clause (a) of section 271 and section 272 of the Companies Act, 2013 read with the Companies (Winding-Up) Rules, 2020, the consent of the members be and is hereby accorded for the Company to be wound up by the National Company Law Tribunal, {{Bench}} Bench,]] [[on the ground that the object for which the Company was incorporated has become impossible to achieve following {{reason}}.]]',
        'RESOLVED FURTHER THAT [[Mr./Ms. {{Name}}, Director (DIN {{___}}), be and is hereby authorised to sign, verify and present the petition in the prescribed form, together with the statement of affairs required by section 272(4), and to file a copy with the Registrar of Companies under section 272(5)]].',
        'RESOLVED FURTHER THAT [[the Board be and is hereby authorised to file Form MGT-14 with the Registrar within thirty days and to do all acts necessary to give effect to this resolution]].”',
        '>For {{Name of the Company}} Limited',
        '>{{Name}}',
        '>Company Secretary (M. No. {{___}})',
        'Date: {{date}} · Place: {{place}}'
      ] }
    ]
  },
  {
    id: 'ibc-10-t04', title: 'Tribunal’s powers, statement of affairs and the winding-up order (ss.273–274, 277–279)',
    key: 'On a petition the Tribunal may dismiss it, pass an interim order, appoint a provisional liquidator, order winding up or pass any other order, within 90 days of presentation; it cannot refuse merely because the assets are fully mortgaged or there are none; it may direct the company to file objections and a statement of affairs within 30 days (plus 30), on pain of six months’ imprisonment or a fine of ₹25,000–₹5 lakh; the order is intimated within seven days, operates for all creditors and contributories, discharges employees, and stays suits except with the Tribunal’s leave.',
    body: [
      { type: 'list', items: [
        's.273(1)(a)–(e): dismiss with or without costs; interim order; provisional liquidator (after notice to the company, unless dispensed with for recorded reasons); winding-up order with or without costs; any other order. Order within 90 days of presentation.',
        's.273 proviso: not refused only because the assets are mortgaged to their full value or the company has no assets. s.273(2): may refuse on the just and equitable ground if another remedy exists.',
        's.274: where a case is made out, the Tribunal directs the company to file objections and a statement of affairs within 30 days, extendable by 30 days in special circumstances. If it fails, the company and its responsible directors and officers forfeit the right to oppose the petition; directors and officers in default face imprisonment up to six months or a fine of ₹25,000 to ₹5 lakh, or both (complaint before the Special Court by the Registrar, provisional liquidator, Company Liquidator or an authorised person). Books of account audited up to the date of the order are submitted within 30 days of the order (s.274(4)).',
        's.277: intimation to the liquidator and the Registrar within seven days; the Registrar endorses his records, notifies the Official Gazette and, for a listed company, the stock exchanges. The order is deemed notice of discharge to officers, employees and workmen, unless the business is continued.',
        's.278: the order operates in favour of all creditors and contributories as if made on their joint petition.',
        's.279: once a winding-up order is made or a provisional liquidator appointed, no suit or legal proceeding may be started or continued by or against the company except with the Tribunal’s leave; leave applications decided within 60 days; appeals pending in the Supreme Court or a High Court are not stayed.',
        's.280: the Tribunal has jurisdiction over any claim by or against the company, any application under s.233 (fast track) and questions of priority, whether arising before or after the order.'
      ] },
      { type: 'tip', text: 'Three “seven-day” and two “sixty-day” rules in this chapter are easy to mix up: intimation of the order (s.277) and the liquidator’s conflict declaration (s.275(6)) are seven days; leave to proceed with suits (s.279) and the liquidator’s first report (s.281) are 60 days. The Registrar’s views on a petition are also within 60 days (s.272(5)).' }
    ]
  },
  {
    id: 'ibc-10-t05', title: 'Company Liquidator: appointment, removal and committees (ss.275–277, 287)',
    key: 'The Tribunal appoints the Official Liquidator or an insolvency professional as Company Liquidator (or provisional liquidator), fixes terms and fees, and can remove one for misconduct, fraud, incompetence, inability or conflict of interest; the liquidator files a conflict declaration within seven days, applies within three weeks for a winding-up committee (Official Liquidator, secured creditors’ nominee, a professional) that monitors the liquidation and whose minutes go to the Tribunal monthly, and may be advised by an advisory committee of up to 12 creditors and contributories formed after a meeting within 30 days.',
    body: [
      { type: 'list', items: [
        's.275(1)–(2): at the winding-up order the Tribunal appoints the Official Liquidator or a liquidator from the panel as Company Liquidator; provisional and Company Liquidators are drawn from insolvency professionals registered under the Code.',
        's.275(3): a provisional liquidator has a liquidator’s powers unless the Tribunal limits them. s.275(5): terms and fees set on the basis of task, experience, qualification and company size. s.275(7): the provisional liquidator may be made Company Liquidator.',
        's.275(6): declaration of conflict of interest or lack of independence within seven days of appointment; a continuing duty.',
        's.276: removal, with reasons recorded, for (a) misconduct, (b) fraud or misfeasance, (c) professional incompetence or lack of due care, (d) inability to act, (e) conflict of interest or lack of independence; on death, resignation or removal, work goes to another liquidator. If the liquidator caused loss, the Tribunal may recover it from him.',
        's.277(4)–(7): within three weeks of the order, the liquidator applies to constitute a winding-up committee: the Official Liquidator attached to the Tribunal, a nominee of secured creditors, and a professional nominated by the Tribunal. The liquidator convenes it. It assists and monitors: taking over assets, examining the statement of affairs, recovering property, reviewing the creditors’ and contributories’ list, sale of assets, audit and accounts, compromises and settlements, dividends, and anything the Tribunal directs. Monthly report with minutes to the Tribunal; the committee approves the draft final report before dissolution.',
        's.287: an advisory committee of up to 12 creditors and contributories (or others), if the Tribunal directs; meeting of creditors and contributories within 30 days of the order to choose members; it may inspect books and assets; the Company Liquidator chairs it.',
        's.283: the liquidator takes custody of all property, effects and actionable claims; they are deemed in the Tribunal’s custody from the order.'
      ] },
      { type: 'table', label: 'Compare', title: 'Winding-up committee vs advisory committee', rows: [
        ['Point', 'Winding-up committee (s.277)', 'Advisory committee (s.287)'],
        ['Mandatory?', 'Yes — liquidator applies within 3 weeks', 'Only if the Tribunal directs'],
        ['Members', 'Official Liquidator, secured creditors’ nominee, Tribunal’s professional', 'Up to 12 creditors, contributories or others'],
        ['Role', 'Assist and monitor nine areas of liquidation; approve final report', 'Advise the liquidator; report to the Tribunal; inspect books'],
        ['Chair / convener', 'Company Liquidator convenes', 'Company Liquidator chairs'],
        ['Reporting', 'Monthly report with minutes', 'As the Tribunal directs']
      ] }
    ]
  },
  {
    id: 'ibc-10-t06', title: 'Reports and directions (ss.281–282)',
    key: 'Within 60 days of the order the Company Liquidator reports to the Tribunal on the assets (valued by registered valuers), capital, liabilities, debts due, guarantees, contributories, contracts and joint ventures, subsidiaries and legal cases, how the company was formed, any fraud, and the viability of the business; the Tribunal then fixes a time limit for dissolution, may order sale as a going concern with a sale committee, and orders investigation under s.210 if fraud is reported.',
    body: [
      { type: 'list', items: [
        's.281(1) report items: (a) assets, with location and value (from registered valuers), cash in hand and at bank, negotiable securities; (b) capital issued, subscribed and paid up; (c) existing and contingent liabilities, with creditors’ names, secured and unsecured separately and particulars of securities; (d) debts due to the company; (e) guarantees given by it; (f) contributories and unpaid calls; (g) trade marks and intellectual property; (h) subsisting contracts, joint ventures and collaborations; (i) holding and subsidiary companies; (j) legal cases by and against the company; (k) anything else the Tribunal directs or the liquidator thinks necessary.',
        's.281(2): how the company was promoted or formed and whether any fraud was committed in its promotion, formation or by any officer. s.281(3): viability of the business or steps to maximise asset value. s.281(4): further reports. s.281(5): creditors and contributories may inspect and take copies.',
        's.282(1): the Tribunal fixes a time limit for completing the proceedings and dissolving the company; it may revise the limit if continuing is not advantageous or economical.',
        's.282(2): sale of the company as a going concern, or of its assets, with an optional sale committee of creditors, promoters and officers.',
        's.282(3): on a fraud report, investigation under s.210; then orders under ss.339–342 (fraudulent conduct, misfeasance, prosecution) or a direction to the liquidator to file a criminal complaint.',
        's.282(4)–(5): orders to protect, preserve or enhance asset value; any other order.'
      ] },
      { type: 'example', text: 'A winding-up order is passed on 1 June on the just and equitable ground. Intimation to the Registrar and liquidator must be sent by 8 June (s.277: seven days). The IP appointed as Company Liquidator files his conflict declaration by 8 June (s.275(6)). He applies for the winding-up committee by 22 June (three weeks) and calls the creditors’ and contributories’ meeting for an advisory committee by 1 July (30 days, if the Tribunal directs one). His s.281 report is due by 31 July (60 days). The company’s audited books up to 1 June are due by 1 July (s.274(4)).' }
    ]
  },
  {
    id: 'ibc-10-t07', title: 'Powers and control of the Company Liquidator (ss.290–294)',
    key: 'Subject to the Tribunal, the Company Liquidator may carry on the business for a beneficial winding up, execute documents, sell property by auction or private contract or as a going concern, borrow on the assets, sue and defend, settle claims and distribute proceeds by statutory priority, inspect records, prove in contributories’ insolvency, deal with negotiable instruments, take letters of administration, engage professionals with the Tribunal’s sanction and apply for directions; he must heed creditors’ and contributories’ resolutions, call meetings when one-tenth in value ask, keep books, and present audited accounts at least twice a year.',
    body: [
      { type: 'table', label: 'Section 290', title: 'Powers of the Company Liquidator', rows: [
        ['Clause', 'Power'],
        ['(a)', 'Carry on the business so far as necessary for a beneficial winding up'],
        ['(b)', 'Do all acts and execute deeds, receipts and documents in the company’s name, using its seal'],
        ['(c)', 'Sell movable and immovable property and actionable claims by public auction or private contract, in parcels if needed'],
        ['(d)', 'Sell the whole undertaking as a going concern'],
        ['(e)', 'Raise money on the security of the assets'],
        ['(f)', 'Institute or defend suits, prosecutions and proceedings, civil or criminal'],
        ['(g)', 'Invite and settle claims of creditors, employees and others; distribute proceeds by statutory priority'],
        ['(h)', 'Inspect records and returns with the Registrar or other authorities'],
        ['(i)', 'Prove, rank and claim in the insolvency of a contributory'],
        ['(j)', 'Draw, accept, make and endorse negotiable instruments'],
        ['(k)', 'Take out letters of administration to a deceased contributory'],
        ['(l)', 'Obtain professional assistance; appoint agents'],
        ['(m)', 'Sign and verify papers needed for the winding up and distribution'],
        ['(n)', 'Apply to the Tribunal for orders or directions']
      ] },
      { type: 'list', items: [
        's.291: with the Tribunal’s sanction, appoint chartered accountants, company secretaries, cost accountants, legal practitioners or other professionals; each discloses any conflict of interest at once.',
        's.292: regard to directions of creditors or contributories in general meeting (these override the advisory committee); he may call meetings, and must when they resolve or when one-tenth in value of creditors or contributories request in writing; anyone aggrieved by his act or decision may apply to the Tribunal, which may confirm, reverse or modify it.',
        's.293: proper books with minutes of meetings; creditors and contributories may inspect them subject to the Tribunal.',
        's.294: accounts of receipts and payments presented to the Tribunal at least twice a year, verified by declaration; audited as the Tribunal thinks fit; one copy with the Tribunal and one with the Registrar for inspection; copies to the Central or State Government for a Government company; printed accounts or a summary sent to every creditor and contributory unless dispensed with.',
        'Rules 2020: money not immediately needed is invested in government securities or interest-bearing deposits in a scheduled bank.'
      ] }
    ]
  },
  {
    id: 'ibc-10-t08', title: 'Contributories, examination of officers and recovery of property (ss.295–301)',
    key: 'The Tribunal can order contributories to pay money due (with limited set-off), summon officers or anyone holding company property or information and examine them on oath, order debtors to pay and holders to deliver property, examine promoters and directors on a liquidator’s fraud report, order costs out of the assets, and arrest a contributory about to abscond.',
    body: [
      { type: 'list', items: [
        's.295: contributories pay money due other than calls. Set-off: in an unlimited company, money due to him on an independent dealing (not dividends or profits); in a limited company, only for a director or manager with unlimited liability; in any company, once creditors are paid in full, money due to a contributory may be set off against later calls.',
        's.296: calls on contributories, including before assets are known to be insufficient. s.297: adjustment of rights of contributories. s.298: costs, charges and expenses out of the assets in such priority as the Tribunal thinks just, when assets are insufficient.',
        's.299: summon any officer or person suspected of holding property or books or being indebted, or able to give information; examination on oath, orally, by interrogatories or affidavit; production of books (lien preserved); order to pay debts or deliver property, executed as a CPC decree; costs for non-appearance; payment discharges the person.',
        's.300: on a liquidator’s report of fraud in promotion, formation or conduct of business, the Tribunal may examine the person on oath; the liquidator takes part with sanctioned legal help; the person gets a copy of the report and may be represented by a CA, CS, cost accountant or advocate (s.432).',
        's.301: a contributory or person holding company property, books or papers who is about to leave India or abscond to evade calls or examination may be detained and his books and movable property seized.'
      ] },
      { type: 'tip', text: 'For “powers of the Tribunal in winding up”, group them: on the petition (s.273), statement of affairs (s.274), stay of suits (s.279), jurisdiction (s.280), directions on reports (s.282), contributories (ss.295–298), examination and recovery (ss.299–301), dissolution (s.302), and liability for fraud (ss.339–342).' }
    ]
  },
  {
    id: 'ibc-10-t09', title: 'Preferential payments, fraudulent preference and liability for fraud (ss.324–342)',
    key: 'In winding up under the Companies Act, workmen’s dues and secured creditors’ debts rank pari passu ahead of everything (s.326), then preferential payments such as government revenues and employees’ dues (s.327); transfers giving a creditor or surety a better position within six months before the winding-up application are fraudulent preferences the Tribunal can undo (s.328), transfers not in good faith within a year are void against the liquidator (s.329), and officers can be made personally liable for fraud or misfeasance (ss.339–340).',
    body: [
      { type: 'table', label: 'Priority', title: 'Order of payment in Companies Act winding up', rows: [
        ['Rank', 'Debt', 'Section'],
        ['1', 'Costs and expenses of winding up', 's.326 Explanation / s.298'],
        ['2', 'Workmen’s dues and secured creditors’ debts, pari passu (workmen’s portion of security)', 's.326(1)'],
        ['3', 'Preferential payments: government revenues, taxes, cesses and rates due in the 12 months before the relevant date; wages, salary and accrued holiday pay up to the prescribed limit for four months in the 12 months; ESI, PF, gratuity and pension contributions; compensation under the Workmen’s Compensation Act; dues of deceased employees', 's.327'],
        ['4', 'Unsecured creditors', '—'],
        ['5', 'Members, by their rights', '—']
      ] },
      { type: 'list', items: [
        's.326 workmen’s dues: wages and salary for up to two years before the winding-up order, plus all accrued holiday pay, compensation and gratuity-type dues as defined; they are paid in priority to all other debts, within 30 days of sale of assets, from available funds.',
        's.327(7): ss.326 and 327 do not apply where the company is liquidated under the Code. Under the Code the order is s.53 (Chapter 5) — government dues rank low, after unsecured financial creditors.',
        's.328(1): a preference to a creditor, surety or guarantor that leaves him better placed in liquidation, given within six months before the winding-up application, may be undone by the Tribunal. s.328(2): any transfer, delivery of goods, payment or execution within six months may be declared invalid and the position restored.',
        's.329: a transfer of property or goods not in the ordinary course of business or not in good faith and for valuable consideration, within one year before the winding-up petition, is void against the liquidator.',
        's.331: a person preferred who holds an interest in mortgaged property is liable as a surety, to the lesser of the charge or the value of his interest (valued at the date of the transaction); the Tribunal can decide questions between the payee and the surety, and bring in the surety as a third party.',
        's.332: a floating charge created within 12 months before commencement of winding up is invalid except for cash paid to the company at or after its creation, with interest.',
        'ss.336–342: offences by officers (concealment, falsification), liability for fraudulent conduct of business (s.339, personal liability without limit and punishment under s.447), misfeasance (s.340, repay or contribute), liability where proper accounts were not kept (s.338), and prosecution of delinquent officers (s.342).'
      ] }
    ]
  },
  {
    id: 'ibc-10-t10', title: 'Dissolution and summary procedure (ss.302, 361; Winding-Up Rules 2020)',
    key: 'When the affairs are wound up, the Company Liquidator applies to the Tribunal, which orders dissolution from the date of the order and the liquidator sends a copy to the Registrar within 30 days (fine up to ₹5,000 a day for default); small companies — book value of assets up to ₹1 crore and other prescribed classes — can instead be wound up by the Official Liquidator under the Central Government’s summary procedure without going to the NCLT.',
    body: [
      { type: 'list', items: [
        's.302(1)–(2): on the liquidator’s application, or where it is just and reasonable, the Tribunal orders the company dissolved from the date of the order. s.302(3): copy to the Registrar within 30 days, who records the dissolution. s.302(4): liquidator’s default — fine up to ₹5,000 for every day it continues.',
        'Mathew Philip v Malayalam Plantations (Kerala HC, 1994): a company may be dissolved (i) when completely wound up, (ii) when the liquidator cannot proceed for want of funds and assets, or (iii) when he cannot proceed for any other reason.',
        's.356: on application within two years of dissolution by the liquidator or any interested person, the Tribunal may declare the dissolution void; the order is filed with the Registrar within 30 days.',
        'Summary procedure (s.361; Part V of the Rules 2020): the Central Government may direct summary winding up of a company with book value of assets up to ₹1 crore, or a company in another prescribed class. The Rules prescribe classes such as companies with outstanding deposits up to ₹25 lakh, outstanding loans (including secured loans) up to ₹50 lakh, turnover up to ₹50 crore and paid-up capital up to ₹1 crore, based on the latest audited balance sheet — read rule text for whether these apply together.',
        'Summary steps: the Central Government appoints the Official Liquidator; he takes custody of assets at once and reports to the Central Government within 30 days (s.361(2)–(3)); if fraud is found, investigation may be ordered (s.361(4)); otherwise he sells assets, settles creditors’ claims within 30 days of the call (s.363), and the Central Government orders dissolution on his report (s.365).',
        'Rules 2020: 6 parts, 191 rules, 95 forms (Notification G.S.R. 46(E), 24 January 2020). They cover meetings of creditors and contributories and voting, investment of funds, registers and books, proof of debts with appeal to the Tribunal on rejection, and audit of the liquidator’s accounts (rules 91–99) and disposal of assets (rules 165–167), applied to the summary procedure with “Central Government” for “Tribunal”.'
      ] },
      { type: 'table', label: 'Compare', title: 'Three ways to end a company', rows: [
        ['Point', 'Tribunal winding up (Companies Act)', 'Liquidation under the Code', 'Voluntary liquidation (s.59)'],
        ['Trigger', 'Five grounds of s.271', 'Failed CIRP; CoC decision; s.33', 'Solvent company’s special resolution'],
        ['Who acts', 'Company Liquidator (OL or IP)', 'Liquidator (IP)', 'Liquidator (IP) chosen by members'],
        ['Priority', 's.326 + s.327', 's.53 waterfall', 's.53, surplus to members'],
        ['Government dues', 'Preferential (s.327)', 'Below unsecured FCs (s.53(1)(e))', 'Paid in full (solvent)'],
        ['Dissolution', 's.302 order', 's.54 order', 's.59(8) order within 14 days']
      ] }
    ]
  },
  {
    id: 'ibc-10-t11', title: 'Winding up and the Code side by side: the cases',
    key: 'A CIRP application is not maintainable against a company already ordered to be wound up by a High Court, because liquidation is the second stage and the process cannot go back to resolution (Indiabulls Housing Finance v Shree Ram Urban, following Forech India); and a company that hides a pending winding-up order when filing under s.10 commits an offence under s.77(a) (Amar Remedies).',
    body: [
      { type: 'caselaw', text: 'Indiabulls Housing Finance Ltd v Shree Ram Urban Infrastructure Ltd (NCLAT, 2018–19): the NCLT Mumbai dismissed a s.7 application because the Bombay High Court had already ordered the corporate debtor wound up. The NCLAT agreed: winding up (liquidation) is the second stage; once it has begun, CIRP — the first stage — cannot be started against the same debtor. Creditors should file claims with the Official Liquidator. It relied on Forech India v Edelweiss ARC (NCLAT), which held that once a CIRP or liquidation is under way, a fresh s.7 or s.9 application against the same debtor cannot be entertained.', ref: 'cl-indiabulls' },
      { type: 'caselaw', text: 'Re Amar Remedies Ltd (NCLT Mumbai): the company filed for CIRP under s.10 while hiding that a winding-up order had already been passed against it. The NCLT held that suppressing a material fact breached rule 10 of the Application to Adjudicating Authority Rules and was punishable under s.77(a) of the Code; it directed the Registrar to prosecute and rejected the application with costs of ₹10 lakh payable to the Prime Minister’s National Relief Fund.' },
      { type: 'list', items: [
        'Later Supreme Court position: Action Ispat (2020) and A. Navinchandra Steels v SREI (SC, 2021) — a winding-up petition pending in a High Court does not bar a s.7 application before the NCLT unless the winding-up proceeding is at an advanced stage; a s.7 or s.9 application is an independent proceeding.',
        'Read together: once a High Court has actually ordered winding up and the liquidator is functioning, CIRP is barred (Indiabulls, Forech); before that, the Code generally wins (Action Ispat, Navinchandra).',
        'Corporate debtors hiding facts: s.65 (malicious initiation), s.76 (non-disclosure of dispute by an operational creditor) and s.77 (false information in a s.10 application by the debtor — imprisonment of 3 to 5 years, or fine of ₹1 lakh to ₹1 crore, or both) — Chapter 7.'
      ] },
      { type: 'tip', text: 'Test Yourself asks “can a secured creditor file a winding-up petition after a DRT decree?” Answer: the recovery certificate is a deemed decree for winding up (s.19(22A) RDB Act), but inability to pay debts is no longer a ground under s.271, so the creditor must apply under s.7 of the Code; a winding-up petition on that ground is not maintainable.' }
    ]
  },
  {
    id: 'ibc-10-t12', title: 'Open-book kit: Chapter 10',
    key: 'A one-page finder for winding up by the Tribunal: sections, time limits, priorities and cases.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Companies Act, 2013 — Chapter XX', rows: [
        ['Issue', 'Section'],
        ['Grounds', 's.271'],
        ['Petitioners', 's.272'],
        ['Tribunal’s powers on petition; 90 days', 's.273'],
        ['Statement of affairs', 's.274'],
        ['Liquidator: appointment; removal', 'ss.275, 276'],
        ['Intimation; winding-up committee', 's.277'],
        ['Effect of order; stay of suits; jurisdiction', 'ss.278–280'],
        ['Liquidator’s report; directions', 'ss.281, 282'],
        ['Custody of property; advisory committee', 'ss.283, 287'],
        ['Powers; professionals; control; books; accounts', 'ss.290–294'],
        ['Contributories; costs; examination; absconding', 'ss.295–301'],
        ['Dissolution', 's.302'],
        ['Workmen and secured creditors; preferential payments', 'ss.326, 327'],
        ['Fraudulent preference; transfers not in good faith; preferred surety; floating charge', 'ss.328, 329, 331, 332'],
        ['Offences and liability for fraud and misfeasance', 'ss.336–342'],
        ['Dissolution void', 's.356'],
        ['Summary procedure', 'ss.361–365'],
        ['Code amendments', 's.255 and Eleventh Schedule of the Code']
      ] },
      { type: 'table', label: 'Numbers', title: 'Time limits and figures', rows: [
        ['Item', 'Figure'],
        ['Order on petition', '90 days (s.273)'],
        ['Registrar’s views on petition', '60 days (s.272(5))'],
        ['Statement of affairs', '30 + 30 days; penalty 6 months or ₹25,000–₹5 lakh (s.274)'],
        ['Liquidator’s conflict declaration', '7 days (s.275(6))'],
        ['Intimation of order', '7 days (s.277)'],
        ['Apply for winding-up committee', '3 weeks (s.277)'],
        ['Leave to sue decided', '60 days (s.279)'],
        ['Liquidator’s first report', '60 days (s.281)'],
        ['Advisory committee', 'Up to 12 members; meeting within 30 days (s.287)'],
        ['Meeting on requisition', '1/10 in value of creditors or contributories (s.292)'],
        ['Accounts to Tribunal', 'At least twice a year (s.294)'],
        ['Dissolution order to Registrar', '30 days; ₹5,000 a day fine (s.302)'],
        ['Fraudulent preference', '6 months before application (s.328)'],
        ['Transfer not in good faith', '1 year before petition (s.329)'],
        ['Floating charge invalid', '12 months before winding up (s.332)'],
        ['Workmen’s wages in s.326', 'Up to 2 years'],
        ['Summary procedure', 'Assets ≤₹1 crore; OL report in 30 days'],
        ['Restore dissolved company', '2 years (s.356)']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Profit-making company wound up (deadlock)', 'Re Yenidje Tobacco (1916)'],
        ['Quasi-partnership, just and equitable', 'Ebrahimi v Westbourne Galleries (HL 1972)'],
        ['Winding up is a last resort', 'Hind Overseas v Raghunath Prasad Jhunjhunwala (SC 1976)'],
        ['Workers heard, cannot petition', 'National Textile Workers’ Union v P.R. Ramakrishnan (SC 1983)'],
        ['Three contingencies for dissolution', 'Mathew Philip v Malayalam Plantations (Ker HC 1994)'],
        ['No CIRP after winding-up order', 'Indiabulls v Shree Ram Urban (NCLAT); Forech India (NCLAT)'],
        ['Pending petition does not bar s.7', 'Action Ispat (SC 2020); A. Navinchandra Steels (SC 2021)'],
        ['Suppression in s.10 application', 'Amar Remedies (NCLT Mumbai)']
      ] },
      { type: 'tip', text: 'No recent paper (June 2024–June 2026) set a separate question on this chapter. Its likely uses: the “IBC changes to winding up” note, the s.271 grounds with a just-and-equitable case, the advisory committee, s.290 powers, and the Winding-Up Rules 2020 summary procedure — each covered by a topic above.' }
    ]
  }
];
LEARN.ibc['ibc-10'].cases = {
  'cl-yenidje': { title: 'In re Yenidje Tobacco Co Ltd', citation: '[1916] 2 Ch 426 (Court of Appeal)', text: 'Weinberg and Rothman, two tobacco and cigarette manufacturers, merged their businesses into a private company. They were its only shareholders and directors, with equal voting power, and the articles provided for arbitration of disputes. After an arbitration that Rothman resented, the two stopped speaking and communicated only through the secretary; each accused the other of fraud, and the business could not be managed by agreement, although it was earning large profits. The Court of Appeal ordered the company wound up on the just and equitable ground. The company was in substance a partnership; had it been a partnership, the deadlock and loss of confidence would justify dissolution, and the same principle applied to a company formed by partners. That the company was prosperous did not prevent winding up. In India the ground now sits in s.271(e) of the Companies Act, 2013, subject to s.273(2): the Tribunal may refuse if another remedy, such as relief for oppression and mismanagement under ss.241–242, is available and the petitioner is acting unreasonably in not using it.' },
  'cl-indiabulls': { title: 'Indiabulls Housing Finance Ltd v Shree Ram Urban Infrastructure Ltd', citation: 'NCLAT, Company Appeal (AT) (Insolvency); following Forech India Pvt Ltd v Edelweiss ARC (NCLAT)', text: 'Indiabulls Housing Finance, a financial creditor, applied under s.7 to start CIRP against Shree Ram Urban Infrastructure. The NCLT Mumbai dismissed the application on 18 May 2018 as not maintainable, because the Bombay High Court had already ordered the company to be wound up and the Official Liquidator had taken charge. On appeal, the NCLAT upheld the dismissal. Winding up or liquidation is the second stage of the insolvency process and CIRP the first; once the second stage has begun under a court order, there is no going back to resolution or a resolution plan against the same debtor. The proper course for creditors is to lodge claims with the Official Liquidator. The NCLAT relied on Forech India, which held that a fresh s.7 or s.9 application cannot be entertained once CIRP or liquidation is under way. The Supreme Court later clarified, in Action Ispat v Shyam Metalics (2020) and A. Navinchandra Steels v SREI (2021), that a merely pending winding-up petition does not bar a s.7 application; the bar applies where winding up has reached an advanced stage, as in Indiabulls.' }
};

/* ───────────── Chapter 11 · Insolvency Resolution of Individuals and Partnership Firms ───────────── */
LEARN.ibc['ibc-11'] = [
  {
    id: 'ibc-11-t01', title: 'Part III: who it covers, what is in force, and the forum',
    key: 'Part III of the Code (ss.78–187) covers individuals and partnership firms with a default of at least ₹1,000 through three processes — fresh start, insolvency resolution and bankruptcy — but so far only the provisions for personal guarantors to corporate debtors are in force (from 1 December 2019); the Adjudicating Authority is the DRT, except that a personal guarantor’s case goes to the NCLT where the corporate debtor’s CIRP or liquidation is pending there.',
    body: [
      { type: 'table', label: 'Part III', title: 'Three processes for individuals and firms', rows: [
        ['Process', 'Sections', 'For whom', 'Status'],
        ['Fresh start', 'ss.80–93', 'Very poor individuals: income ≤₹60,000, assets ≤₹20,000, debts ≤₹35,000, no home', 'Not notified'],
        ['Insolvency resolution (repayment plan)', 'ss.94–120', 'Individuals and partnership firms', 'In force only for personal guarantors to corporate debtors'],
        ['Bankruptcy', 'ss.121–148 (estate: ss.149–178)', 'After failed resolution', 'In force only for personal guarantors'],
        ['Adjudicating Authority, appeals, offences', 'ss.179–187', 'All of Part III', 'In force for personal guarantors']
      ] },
      { type: 'list', items: [
        'Phased roll-out (IBBI): phase 1 — personal guarantors to corporate debtors (notification of 15 November 2019, effective 1 December 2019); phase 2 — partnership and proprietorship firms; phase 3 — other individuals. Phases 2 and 3 have not been notified (check for later notifications).',
        's.78: Part III applies where the default is at least ₹1,000; the Central Government may raise it up to ₹1 lakh.',
        's.79 definitions to tab: associate (s.79(2)), bankrupt (s.79(3)), bankruptcy commencement date (s.79(4)), excluded assets (s.79(14)), excluded debt (s.79(15)), qualifying debt (s.79(19)), repayment plan (s.79(20)).',
        'Excluded debts (cannot be resolved or discharged): fines imposed by a court or tribunal; damages for negligence, nuisance or breach of a statutory, contractual or other legal obligation; maintenance under any law; student loans; any other notified debt.',
        'Forum (s.179, s.60(1)–(2)): DRT with territorial jurisdiction; but if CIRP or liquidation of the corporate debtor is pending before an NCLT, the personal guarantor’s insolvency or bankruptcy goes to that NCLT (s.60(2)); if the guarantor’s process is pending in a DRT, it is transferred to that NCLT (s.60(3)).',
        'Rules and regulations: Insolvency and Bankruptcy (Application to Adjudicating Authority for Insolvency Resolution Process for Personal Guarantors to Corporate Debtors) Rules, 2019; IBBI (Insolvency Resolution Process for Personal Guarantors to Corporate Debtors) Regulations, 2019; and the parallel Bankruptcy Process Rules and Regulations, 2019.'
      ] },
      { type: 'tip', text: 'Any Part III answer should start with the status line: “Part III is in force only for personal guarantors to corporate debtors from 1 December 2019.” Then answer the question on the sections as written, adding that for firms and other individuals they are not yet notified.' }
    ]
  },
  {
    id: 'ibc-11-t02', title: 'Personal guarantors: Lalit Kumar Jain and Dilip B. Jiwrajka',
    key: 'The Supreme Court upheld the 15 November 2019 notification in Lalit Kumar Jain (2021): a surety’s liability is co-extensive with the principal debtor’s under s.128 of the Contract Act, and approval of the corporate debtor’s resolution plan does not discharge the personal guarantor; in Dilip B. Jiwrajka (2023) it upheld ss.95–100, holding that the resolution professional only facilitates and recommends, no hearing is needed before appointment, and the interim moratorium arises automatically on filing.',
    body: [
      { type: 'caselaw', text: 'Lalit Kumar Jain v Union of India (SC, 21 May 2021): promoters who were personal guarantors challenged the notification bringing them under Part III. The Court held that the Central Government could use s.1(3) to bring provisions into force in a staggered way for a distinct class; personal guarantors are intimately linked to corporate debtors, so treating them together before the same NCLT (s.60(2)) is reasonable. A guarantor’s liability is co-extensive (s.128 Contract Act); the release of the principal debtor by operation of law — an approved resolution plan under s.31 — does not discharge the guarantor. Creditors may proceed against both.', ref: 'cl-lalit' },
      { type: 'caselaw', text: 'Dilip B. Jiwrajka v Union of India (SC, 9 November 2023): ss.95–100 are constitutional. The resolution professional under s.97 is a facilitator who collects facts and recommends acceptance or rejection (s.99); he does not adjudicate, so no hearing is due before his appointment. The Adjudicating Authority’s role begins at s.100, where it decides after hearing the debtor. The interim moratorium under s.96 applies from filing and protects the debtor; the debtor is not deprived of property by the RP’s report.' },
      { type: 'list', items: [
        'State Bank of India v V. Ramakrishnan (SC, 2018): the s.14 moratorium in CIRP does not protect a personal guarantor (Chapter 9).',
        'Mahendra Kumar Jajodia v SBI (NCLAT, 2022): a creditor may proceed against a personal guarantor under s.95 even if no CIRP of the corporate debtor is pending; the application is then filed before the NCLT having jurisdiction over the corporate debtor.',
        'Laxmi Pat Surana v Union Bank (SC, 2021): a corporate guarantor’s liability on default is a financial debt and CIRP can be started against it — the corporate counterpart.',
        'The guarantor can be pursued in parallel: SARFAESI or DRT action against the guarantor’s assets continues unless the guarantor’s own interim moratorium (s.96) or moratorium (s.101) applies.'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 6, q: 'Kapil Kumar, promoter of KK Enterprises, gave personal guarantees; the banks invoked them and started insolvency against him. (i) Significance of s.1(3)? (ii) Nature of a personal guarantor’s liability and the validity of the 15 November 2019 notification? (iii) Effect on banks? (iv) Implications for corporate debtors? (v) Which commercial-law provision bore on the decision?', a: [
        '(i) s.1(3) lets the Central Government bring different provisions into force on different dates; it was used to notify Part III for personal guarantors alone.',
        '(ii) Lalit Kumar Jain v UoI (SC, 21 May 2021): notification valid; liability co-extensive; release of the corporate debtor under an approved plan does not discharge the guarantor.',
        '(iii) Banks and FIs can start insolvency or bankruptcy against personal guarantors while the corporate debtor is in CIRP or liquidation.',
        '(iv) Promoters face pressure and scrutiny; likely more careful borrowing and lending.',
        '(v) s.128 of the Indian Contract Act, 1872 (surety’s liability co-extensive).'
      ] }
    ]
  },
  {
    id: 'ibc-11-t03', title: 'Starting the process: debtor’s and creditor’s applications (ss.94–96)',
    key: 'A debtor in default may apply under s.94, personally or through a resolution professional, but a partner may apply for the firm only jointly with all or a majority of partners, and not for excluded debts or while undischarged bankrupt, in a fresh start or earlier process within 12 months; a creditor may apply under s.95 after serving a demand notice that is not met within 14 days; filing triggers an interim moratorium (s.96) that stays all legal actions on any debt until admission or rejection.',
    body: [
      { type: 'table', label: 'Applications', title: 'Debtor vs creditor applications', rows: [
        ['Point', 'Debtor (s.94)', 'Creditor (s.95)'],
        ['Who', 'Debtor in default, personally or through an RP; for a firm, all or a majority of partners jointly', 'One or more creditors, jointly or through an RP; for a partnership debt, against the firm or one or more partners (consolidated)'],
        ['Bar', 'Undischarged bankrupt; fresh start process in the last 12 months; IRP in the last 12 months; repayment plan approved in the last 12 months', 'Excluded debts cannot be the basis'],
        ['Contents', 'Debts owed, creditors, assets, income; prescribed form and fee', 'Details of the debt, the demand notice served and the debtor’s failure to pay within 14 days'],
        ['Personal guarantor forms (Rules 2019)', 'Form C', 'Demand notice in Form B; application in Form A'],
        ['Effect', 'Interim moratorium (s.96)', 'Interim moratorium (s.96)']
      ] },
      { type: 'list', items: [
        's.96(1): the interim moratorium starts on the date of filing and ends on admission or rejection. Any legal action or proceeding pending in respect of any debt is deemed stayed, and creditors may not start legal action on any debt.',
        's.96(2): for a firm, the interim moratorium operates against all partners as well.',
        's.96(3): it does not apply to transactions notified by the Central Government in consultation with a financial-sector regulator.',
        'Contrast CIRP: the s.14 moratorium starts only on admission; under Part III protection starts at filing (s.96) and a second moratorium starts on admission (s.101).'
      ] },
      { type: 'tip', text: 'Two moratoria in Part III resolution — s.96 (filing to admission) and s.101 (180 days from admission). Bankruptcy has its own interim moratorium (s.124) and the bankruptcy order freezes actions (s.128). Fresh start has s.81 and s.85. Keep these five sections on one tab.' }
    ]
  },
  {
    id: 'ibc-11-t04', title: 'Resolution professional, report and admission (ss.97–100)',
    key: 'If the application names a resolution professional, the Adjudicating Authority asks the IBBI to confirm within seven days that no disciplinary proceedings are pending, otherwise the Board nominates one within ten days; the RP examines the application and within ten days reports to the Authority recommending acceptance or rejection, and the Authority must admit or reject within fourteen days of the report — rejection on a creditor’s application can open the door to bankruptcy.',
    body: [
      { type: 'list', items: [
        's.97(1)–(4): where the application is through an RP, the AA directs the IBBI within seven days to confirm no disciplinary proceedings are pending against him; the Board confirms or rejects within seven days; the AA appoints him. Where no RP is proposed, the AA directs the Board within seven days to nominate one, which it does within ten days.',
        's.98: replacement — the debtor or creditor may apply to the AA to replace the RP; the AA refers it to the IBBI within seven days and the Board recommends a new RP (against whom no disciplinary proceedings are pending) within ten days. Creditors may also apply where their meeting decides to replace the RP for implementing the repayment plan.',
        's.99: the RP examines the application and, within ten days of appointment, submits a report recommending approval or rejection. He may require the debtor to prove repayment of the debt claimed (for a creditor’s application) or the creditor to give information. Where the debtor proves repayment or a disputed debt, the RP records it.',
        's.99(9): if the RP recommends rejection of a creditor’s application, he records the reasons, e.g. the application was made to deceive or the debt was repaid.',
        's.100: the AA passes an order within fourteen days of the report, admitting or rejecting the application; on admission it may issue instructions for negotiations between debtor and creditors towards a repayment plan.',
        's.100(3): copies of the order, the RP’s report and the application go to the creditors within seven days.',
        's.100(4): where a debtor’s application is rejected on the RP’s report because it was made with intent to defraud creditors or the RP, the order records that the creditor is entitled to file for a bankruptcy order (ss.121–148).'
      ] },
      { type: 'table', label: 'Timeline', title: 'Resolution process — key days', rows: [
        ['Step', 'Section', 'Days'],
        ['Board confirms or nominates RP', 's.97', '7 / 10'],
        ['RP’s report on the application', 's.99', '10 days of appointment'],
        ['AA admits or rejects', 's.100', '14 days of the report'],
        ['Moratorium', 's.101', '180 days from admission (or earlier plan order)'],
        ['Public notice', 's.102', '7 days of admission'],
        ['Claims', 's.102–103', '21 days of the notice'],
        ['List of creditors', 's.104', '30 days of the notice'],
        ['RP report on repayment plan', 's.106', '21 days of the last date for claims'],
        ['Notice of creditors’ meeting', 's.107', 'At least 14 days'],
        ['Completion report', 's.117', '14 days of completion']
      ] }
    ]
  },
  {
    id: 'ibc-11-t05', title: 'Moratorium, public notice and claims (ss.101–104)',
    key: 'On admission a 180-day moratorium stays all pending and new legal actions on any debt and bars the debtor from transferring or encumbering assets, and creditors may not enforce, but it does not stop the debtor’s business partners’ obligations or notified transactions; the Authority issues a public notice within seven days, creditors file claims within 21 days, and the RP prepares the list of creditors within 30 days.',
    body: [
      { type: 'list', items: [
        's.101(1): moratorium from admission for 180 days or until an order on the repayment plan under s.114, whichever is earlier.',
        's.101(2): during it — pending legal actions on any debt are deemed stayed; creditors cannot start actions; the debtor may not transfer, alienate, encumber or dispose of assets or legal rights.',
        's.101(3): for a firm, the moratorium operates against all its partners. s.101(4): notified transactions are excluded.',
        's.102: the AA issues a public notice within seven days of admission, inviting claims within 21 days and giving the date of the creditors’ meeting and the date for the repayment plan.',
        's.103: creditors register claims with the RP within 21 days of the notice, with details as prescribed.',
        's.104: the RP prepares a list of creditors within 30 days of the public notice, based on the debtor’s records and the claims received.'
      ] },
      { type: 'tip', text: 'The Part III moratorium is wider than s.14 in one respect: it stays proceedings “in respect of any debt”, including legal proceedings not about recovery. And unlike s.14, the debtor himself is restrained from disposing of assets — it binds both sides.' }
    ]
  },
  {
    id: 'ibc-11-t06', title: 'Repayment plan and creditors’ meeting (ss.105–111)',
    key: 'The debtor, with the resolution professional, prepares a repayment plan proposing how creditors will be paid or the debtor’s affairs restructured; the RP reports on it within 21 days of the last date for claims and, if he recommends a meeting, gives creditors at least 14 days’ notice; voting is by value of debt on the admission date, and the plan is approved by more than three-fourths in value of creditors present and voting — secured creditors who vote give up their right to enforce security while the plan runs.',
    body: [
      { type: 'list', items: [
        's.105(1)–(2): the plan may authorise the RP to carry on the debtor’s business or trade, realise assets, administer or dispose of funds.',
        's.105(3): it must include the justification for the plan and reasons why creditors may agree to it, provision for the RP’s fee, and other matters specified by regulations (assets and their use, duration, payments, guarantees). Excluded debts stay outside the plan.',
        's.106: the RP submits the plan with his report to the AA within 21 days of the last date for claims, stating whether the plan complies with law, has a reasonable prospect of approval and implementation, and whether a creditors’ meeting is needed. If no meeting is needed, reasons are recorded.',
        's.107: the RP issues notice for the meeting not less than 14 days before it, to every creditor in the notice and every creditor known; it states the date, time and venue and includes the plan, the debtor’s statement of affairs and a form of proxy.',
        's.108: at the meeting creditors may approve, modify or reject the plan; any modification needs the debtor’s consent; it may be adjourned for up to seven days.',
        's.109: each creditor votes by value of the debt on the date of admission (s.100); a creditor not notified cannot vote; debts with unliquidated or unascertained amounts may be valued by the RP.',
        's.110: a secured creditor may participate and vote; if he votes on the plan, he forfeits his right to enforce the security during the period of the repayment plan (from the AA’s approval to the RP’s notice of completion or premature end). One who keeps his right to enforce files an affidavit to that effect with the RP at the meeting.',
        's.111: approval by more than three-fourths in value of creditors present in person or by proxy and voting.',
        's.112: the RP reports the meeting’s outcome to the AA; s.113: the RP sends copies of the report to the debtor and all creditors.'
      ] },
      { type: 'table', label: 'Compare', title: 'Voting thresholds under the Code', rows: [
        ['Decision', 'Threshold', 'Section'],
        ['Repayment plan (individuals and firms)', '>75% in value of creditors present and voting', 's.111'],
        ['Replacing a bankruptcy trustee', '75% of voting share', 's.145'],
        ['CIRP resolution plan', '≥66% of voting share of CoC', 's.30(4)'],
        ['CIRP — routine decisions', '≥51%', 's.21(8)'],
        ['Withdrawal of CIRP', '≥90%', 's.12A']
      ] }
    ]
  },
  {
    id: 'ibc-11-t07', title: 'Approval, implementation and discharge (ss.114–120)',
    key: 'The Adjudicating Authority approves or rejects the repayment plan by order; an approved plan binds the debtor and every creditor entitled to vote, and the RP supervises it; on completion the RP reports within 14 days and the Authority passes a discharge order; if the plan fails or ends early, the debtor or creditors may apply for bankruptcy within three months.',
    body: [
      { type: 'list', items: [
        's.114(1): the AA approves the plan as approved by creditors, or rejects it. s.114(2): the approval order may give directions for implementation, and the AA may modify it where it is needed for implementation.',
        's.115(1): the approved plan takes effect and binds the debtor and creditors entitled to vote (whether or not they voted) as if the debtor proposed it at the meeting. s.115(2): if the plan is rejected, the debtor and creditors may apply for bankruptcy (Chapter IV).',
        's.116: the RP supervises implementation and may apply to the AA for directions.',
        's.117: on completion, the RP sends the AA, debtor and creditors within 14 days a notice and a report of receipts and payments, explaining any difference from the plan.',
        's.118: if the plan ends prematurely, the RP reports to the AA, which records it; the debtor or creditors may then apply for bankruptcy (s.121(1)(c)); the debtor is not discharged of debts not paid under the plan.',
        's.119: the RP applies for a discharge order for the debts in the plan, which the AA may pass; the plan may provide for early discharge or discharge on full implementation. The order goes to the IBBI for its register (s.196) and does not discharge any other person (such as a co-debtor or surety) from liability.',
        's.120: the RP must perform his functions in accordance with the IBBI’s code of conduct (s.208).',
        'Offences (Chapter VII of Part III, ss.184–187): false information or concealment by the debtor, and contraventions by the resolution professional or bankruptcy trustee, are punishable — tab the four sections and quote their penalties from the bare Act.'
      ] },
      { type: 'example', text: 'A personal guarantor files under s.94 on 1 March; the interim moratorium starts that day. The IBBI confirms the proposed RP, who is appointed on 10 March and reports on 20 March (ten days). The NCLT admits on 3 April (within 14 days); the 180-day moratorium runs to 30 September. Public notice issues by 10 April; claims close on 1 May (21 days); the list of creditors is ready by 10 May (30 days). The RP submits the repayment plan with his report by 22 May (21 days after claims closed) and calls a meeting for 7 June (≥14 days’ notice). Creditors holding 78% in value of those voting approve it; the NCLT approves it under s.114 before 30 September. If the guarantor later defaults on the plan and it ends early (s.118), a creditor can file for bankruptcy within three months.' }
    ]
  },
  {
    id: 'ibc-11-t08', title: 'Open-book kit: Chapter 11',
    key: 'A one-page finder for insolvency resolution of individuals and firms: sections, time limits, thresholds and the personal-guarantor cases.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Insolvency resolution (Part III, Chapter III)', rows: [
        ['Issue', 'Section'],
        ['Threshold ₹1,000; definitions', 'ss.78, 79'],
        ['Application by debtor; by creditor', 'ss.94, 95'],
        ['Interim moratorium', 's.96'],
        ['Appointment and replacement of RP', 'ss.97, 98'],
        ['RP’s report; admission or rejection', 'ss.99, 100'],
        ['Moratorium', 's.101'],
        ['Public notice; claims; list of creditors', 'ss.102–104'],
        ['Repayment plan; RP’s report', 'ss.105, 106'],
        ['Creditors’ meeting; voting; secured creditors; approval', 'ss.107–111'],
        ['Report of meeting; AA order; effect', 'ss.112–115'],
        ['Implementation; completion; premature end; discharge', 'ss.116–119'],
        ['Standard of conduct', 's.120'],
        ['Forum for personal guarantors', 's.60(2)–(3), s.179'],
        ['Appeals', 'ss.181 (DRAT), 182 (SC); NCLAT (s.61) where the NCLT decided']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Minimum default', '₹1,000 (raisable to ₹1 lakh)'],
        ['Board confirms / nominates RP', '7 / 10 days'],
        ['RP report on application', '10 days'],
        ['AA order on application', '14 days'],
        ['Moratorium', '180 days'],
        ['Public notice / claims / list', '7 / 21 / 30 days'],
        ['RP report on plan', '21 days after last date for claims'],
        ['Meeting notice', '≥14 days; adjournment ≤7 days'],
        ['Plan approval', '>75% in value present and voting'],
        ['Completion report', '14 days'],
        ['Bar on repeat applications', '12 months'],
        ['Part III in force for personal guarantors', '1 December 2019']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Notification valid; guarantor not discharged by plan', 'Lalit Kumar Jain v UoI (SC 2021)'],
        ['ss.95–100 valid; RP only facilitates', 'Dilip B. Jiwrajka v UoI (SC 2023)'],
        ['CIRP moratorium does not cover guarantors', 'SBI v V. Ramakrishnan (SC 2018)'],
        ['s.95 against guarantor without CIRP of CD', 'Mahendra Kumar Jajodia v SBI (NCLAT 2022)'],
        ['Corporate guarantor is a corporate debtor', 'Laxmi Pat Surana v Union Bank (SC 2021)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Personal insolvency in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2025', 'Personal guarantor liability, s.1(3), Lalit Kumar Jain, s.128 Contract Act', '6'],
        ['June 2024', 'Bankrupt’s estate, undervalued transaction, restrictions, distribution (Chapters 12–13)', '20']
      ] }
    ]
  }
];
LEARN.ibc['ibc-11'].cases = {
  'cl-lalit': { title: 'Lalit Kumar Jain v Union of India', citation: '(2021) 9 SCC 321; Supreme Court, 21 May 2021', text: 'By notification of 15 November 2019, the Central Government brought into force, from 1 December 2019, the provisions of Part III and related sections so far as they relate to personal guarantors to corporate debtors. Promoters and directors who had guaranteed company loans, and against whom creditors had begun proceedings, challenged it in many writ petitions, which the Supreme Court transferred to itself. They argued that the government had legislated by selectively notifying parts of sections, and that once a resolution plan was approved for the company, the guarantee was extinguished. The Court rejected both arguments. Section 1(3) permits different dates for different provisions, and Parliament itself (by the 2018 amendment of s.60) had treated personal guarantors as a class tied to corporate debtors, to be heard by the same NCLT; the notification therefore was not legislative overreach. On discharge, the Court relied on s.128 of the Contract Act (the surety’s liability is co-extensive with the principal debtor’s) and on earlier rulings that release of the principal debtor by operation of law — such as an approved resolution plan under s.31 — does not discharge the surety, whose contract of guarantee is independent. Creditors may therefore pursue the guarantor for the shortfall. The ruling cleared the way for the many s.95 applications by banks against promoter-guarantors pending before NCLTs.' }
};

/* ───────────── Chapter 12 · Bankruptcy Order for Individuals and Partnership Firms ───────────── */
LEARN.ibc['ibc-12'] = [
  {
    id: 'ibc-12-t01', title: 'When bankruptcy can be sought (s.121)',
    key: 'Bankruptcy under the Code is not a first step: a debtor or creditor may apply only after the insolvency resolution process has failed — the application was rejected with a s.100(4) order, the repayment plan was rejected (s.115(2)), or the plan ended prematurely (s.118(3)) — and must apply within three months of that order; for a firm any partner may apply.',
    body: [
      { type: 'list', items: [
        'Bankruptcy is for individuals and partnership firms whose position is unlikely to improve; companies and LLPs go to liquidation instead.',
        's.121(1): application by a creditor (individually or jointly) or by the debtor, in the prescribed form and fee, where the AA has passed an order under s.100(4), s.115(2) or s.118(3).',
        's.121(2): within three months of that order.',
        's.121(3): for a firm, any of its partners may apply.',
        'Forum: DRT; NCLT for a personal guarantor where the corporate debtor’s CIRP or liquidation is pending there (s.60(2)). Appeals to the DRAT (s.181) or NCLAT, and then the Supreme Court (s.182).',
        'Status: in force only for personal guarantors to corporate debtors (from 1 December 2019), with the IBBI (Bankruptcy Process for Personal Guarantors to Corporate Debtors) Regulations, 2019.'
      ] },
      { type: 'table', label: 'Gateway', title: 'Orders that open the bankruptcy route', rows: [
        ['Order', 'Section', 'Situation'],
        ['Rejection recording creditor’s right to file for bankruptcy', 's.100(4)', 'Debtor’s application rejected because made to defraud creditors or the RP'],
        ['Repayment plan not approved', 's.115(2)', 'Creditors or AA reject the plan'],
        ['Repayment plan ended prematurely', 's.118(3)', 'Plan not implemented as approved']
      ] },
      { type: 'tip', text: 'If an exam fact pattern jumps straight to “a creditor filed for bankruptcy”, check whether a resolution process came first. Under the Code there is no direct bankruptcy petition — this is a common trap.' }
    ]
  },
  {
    id: 'ibc-12-t02', title: 'Applications, interim moratorium and the bankruptcy trustee (ss.122–127)',
    key: 'The debtor’s application carries the records of the failed resolution process, a statement of affairs and the gateway order, and cannot be withdrawn without leave; a creditor’s carries the same records plus details of the debt; filing triggers an interim moratorium until the bankruptcy commencement date; the Board confirms or nominates a bankruptcy trustee within ten days of the Authority’s direction (given within seven days), and the Authority passes the bankruptcy order within fourteen days, valid until discharge.',
    body: [
      { type: 'table', label: 'Applications', title: 'Debtor vs creditor bankruptcy application', rows: [
        ['Point', 'Debtor (s.122)', 'Creditor (s.123)'],
        ['Attachments', 'Records of the insolvency resolution process; statement of affairs on the date of application; copy of the AA’s gateway order', 'Records of the resolution process; the AA’s order permitting the creditor to apply; details of debts owed as on the application date; other prescribed information'],
        ['Secured debt', '—', 'Must state whether the creditor will give up the security for the benefit of all creditors, or apply only for the unsecured part (s.123(2)–(3))'],
        ['Trustee', 'May propose an IP', 'May propose an IP'],
        ['Withdrawal', 'Only with the AA’s leave', '—']
      ] },
      { type: 'list', items: [
        's.124: interim moratorium from filing until the bankruptcy commencement date — pending legal actions against the debtor’s property in respect of his debts are stayed, and creditors cannot start new ones; for a firm it covers all partners; notified transactions are excluded.',
        's.125: where an IP is proposed, the AA directs the IBBI within seven days to confirm there are no disciplinary proceedings; the Board confirms or rejects and nominates another within ten days. Where none is proposed, the AA directs the Board within seven days to nominate one, which it does within ten days.',
        's.126: the AA passes the bankruptcy order within 14 days of the confirmation or nomination; copies go to the bankrupt and creditors within seven days, and to the IBBI.',
        's.127: the order remains in force until the bankrupt is discharged under s.138.',
        '“Bankruptcy commencement date” (s.79(4)) is the date of the bankruptcy order.'
      ] }
    ]
  },
  {
    id: 'ibc-12-t03', title: 'Effect of the bankruptcy order (s.128)',
    key: 'The bankruptcy order vests the bankrupt’s estate in the bankruptcy trustee for division among creditors, and bars creditors from acting against the bankrupt’s property or suing on bankruptcy debts without the Authority’s leave, but a secured creditor may still realise its security unless it chose to give it up when applying.',
    body: [
      { type: 'list', items: [
        's.128(1)(a): the estate vests in the bankruptcy trustee (s.154). (b): it is divided among the creditors. (c): a creditor with a bankruptcy debt may not initiate action against the bankrupt’s property, or start a suit or legal proceeding, except with the AA’s leave and on its terms.',
        's.128(2): subject to s.123, the order does not affect a secured creditor’s right to realise or otherwise deal with its security interest as it could have without the order.',
        's.128(3): where the bankrupt is a firm, the order operates against every partner.',
        'Contrast the moratoria: s.124 (interim, filing to order) stays everything automatically; after the order, s.128 lets suits proceed only with leave.'
      ] },
      { type: 'tip', text: 'Secured creditors in bankruptcy have a choice made at the application stage (s.123): stay outside and realise the security, proving only for any shortfall, or surrender the security to the estate and rank as unsecured for the whole. Mention both options when a question asks about a secured creditor’s rights.' }
    ]
  },
  {
    id: 'ibc-12-t04', title: 'Statement of position, claims and creditors’ meetings (ss.129–135)',
    key: 'On a creditor’s application the bankrupt files a statement of financial position within seven days of the bankruptcy commencement date; the Authority notifies known creditors within ten days and issues a public notice; creditors register claims within seven days of publication; the trustee lists creditors within fourteen days and calls a meeting within twenty-one days, which may set up a committee of creditors; voting is by voting share fixed by the trustee under IBBI rules, and associates and unliquidated debts cannot vote.',
    body: [
      { type: 'list', items: [
        's.129: statement of financial position to the trustee within seven days of the bankruptcy commencement date (on a creditor’s application); for a firm, by its partners.',
        's.130: the AA sends notices within ten days of the commencement date to creditors named in the statement of affairs or application, and issues a public notice inviting claims (in newspapers and the IBBI website).',
        's.131: creditors register claims within seven days of publication of the public notice.',
        's.132: the trustee prepares a list of creditors within 14 days of the commencement date, from the bankrupt’s disclosures and the claims.',
        's.133: within 21 days of the commencement date the trustee sends notice of a creditors’ meeting (held not later than 21 days from that date), with proxy forms.',
        's.134: the trustee convenes and chairs it, fixes the quorum, and may hold it only with quorum; business — establishing a committee of creditors and any other business; minutes recorded; adjournment not more than seven days at a time.',
        's.135: creditors on the list vote by voting share determined by the trustee as the IBBI specifies. Not entitled: creditors not on the list or not given notice; associates of the bankrupt; debts of an unliquidated amount.'
      ] },
      { type: 'table', label: 'Timeline', title: 'Bankruptcy — key days from the commencement date', rows: [
        ['Step', 'Section', 'Time'],
        ['Statement of financial position', 's.129', '7 days'],
        ['Notice to known creditors; public notice', 's.130', '10 days'],
        ['Claims', 's.131', '7 days of public notice'],
        ['List of creditors', 's.132', '14 days'],
        ['Notice of and meeting of creditors', 's.133', 'Within 21 days'],
        ['Adjournment', 's.134', '≤7 days at a time'],
        ['CoC approves trustee’s final report', 's.137', '7 days of receipt'],
        ['Discharge application', 's.138', '1 year from commencement, or 7 days of CoC approval']
      ] }
    ]
  },
  {
    id: 'ibc-12-t05', title: 'Completion, discharge and its effect (ss.136–139)',
    key: 'The trustee administers and distributes the estate under Chapter V of Part III, then reports to the committee of creditors, which approves the report within seven days and decides on his release; the trustee applies for a discharge order on the expiry of one year from the bankruptcy commencement date or within seven days of that approval, and discharge releases the bankrupt from all bankruptcy debts except excluded debts and debts incurred by fraud or breach of trust.',
    body: [
      { type: 'list', items: [
        's.136: administration and distribution under Chapter V (ss.149–178) — Chapter 13.',
        's.137: on completion, the trustee convenes a meeting of the committee of creditors with a report of the administration; the committee approves it within seven days and decides whether the trustee should be released (s.148); the trustee keeps enough funds for this meeting.',
        's.138: the trustee applies for a discharge order on the expiry of one year from the commencement date, or within seven days of the committee’s approval of completion; the AA passes the order; a copy goes to the IBBI for its register (s.196).',
        's.139: discharge releases the bankrupt from all bankruptcy debts, but does not (a) affect the trustee’s functions, (b) affect Chapters IV and V, (c) release any debt incurred by fraud or breach of trust to which he was a party, or (d) discharge excluded debts.'
      ] },
      { type: 'example', text: 'A guarantor’s bankruptcy order is passed on 1 April 2026 (the commencement date). He must give his statement of financial position by 8 April; notices go out by 11 April; the trustee lists creditors by 15 April and holds the first creditors’ meeting by 22 April. If the estate is realised and distributed by January 2027, the committee approves the trustee’s report within seven days and the trustee applies for discharge within seven days after that. If not, he may apply on 1 April 2027 (one year), whichever comes first. A ₹30 lakh court fine and a debt obtained by fraud survive the discharge.' }
    ]
  },
  {
    id: 'ibc-12-t06', title: 'Disqualifications and restrictions on a bankrupt (ss.140–141)',
    key: 'From the bankruptcy commencement date a bankrupt is disqualified from being a trustee of any trust or estate, a public servant, an elected public office-holder or a local-authority member, and is restricted from acting as or being concerned with a company director, borrowing or charging the estate without the trustee’s sanction, suing on bankruptcy debts without the Authority’s sanction and travelling abroad without its permission, and must tell business partners and counterparties of the bankruptcy; all end on discharge or on modification or recall of the order.',
    body: [
      { type: 'table', label: 'Sections 140–141', title: 'Disqualifications vs restrictions', rows: [
        ['s.140 Disqualified from', 's.141 Restricted from / required to'],
        ['(a) Being appointed or acting as a trustee or representative of any trust, estate or settlement', '(a) Acting as a director of any company or taking part in its promotion, formation or management'],
        ['(b) Being appointed or acting as a public servant (s.21 IPC, now s.2(28) BNS)', '(b) Creating a charge on the estate or taking further debt without the trustee’s prior sanction'],
        ['(c) Being elected to any public office filled by election', '(c) Must inform business partners of the bankruptcy'],
        ['(d) Being elected or sitting or voting as a member of a local authority', '(d) Must inform counterparties before financial or commercial transactions above a prescribed value'],
        ['—', '(e) Maintaining legal action on bankruptcy debts without the AA’s prior sanction'],
        ['—', '(f) Travelling overseas without the AA’s permission']
      ] },
      { type: 'list', items: [
        'Both cease if the bankruptcy order is modified or recalled (s.142) or he is discharged (s.138).',
        'These are in addition to disqualifications under other laws (for example s.164(1)(b) of the Companies Act, 2013: an undischarged insolvent cannot be appointed a director).'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'Alok Gupta, adjudged bankrupt, continues as a director of two private companies and takes part in forming and managing a new company, Kids Paradise Pvt Ltd. Is this valid?', a: [
        'Quote s.141(a): from the bankruptcy commencement date a bankrupt shall not act as a director of any company, or directly or indirectly take part in or be concerned in the promotion, formation or management of a company.',
        'List the other s.141 restrictions briefly (charge or debt without trustee’s sanction; inform partners and counterparties; no legal action on bankruptcy debts without AA sanction; no overseas travel without permission).',
        'Conclude: continuing as director of Padmavat Solutions and Shekhawat Solutions, and forming and managing Kids Paradise, is not valid; the restriction ends only on discharge (s.138) or recall (s.142).'
      ] }
    ]
  },
  {
    id: 'ibc-12-t07', title: 'Recall of the order; the bankruptcy trustee’s fee, replacement and release (ss.142–148)',
    key: 'The Authority may, on application or on its own, modify or recall a bankruptcy order for an error apparent on its face or where the bankruptcy debts and expenses have been paid or secured; the trustee follows the s.208 code of conduct and his fee is fixed by the committee of creditors; the committee may replace him by a 75% vote through the Authority and the Board, he may resign, vacancies are filled the same way, and he is released when a successor is appointed or on completion.',
    body: [
      { type: 'list', items: [
        's.142(1): modification or recall, whether or not the bankrupt is discharged, if (a) there is an error apparent on the face of the order, or (b) the bankruptcy debts and expenses have since been paid or secured to the AA’s satisfaction. s.142(2): on modification or recall, sales, payments and other acts duly done by the trustee remain valid, but the bankrupt’s property vests in a person the AA appoints or, failing that, reverts to the bankrupt on terms the AA directs.',
        's.143: the trustee performs his functions in compliance with the code of conduct under s.208.',
        's.144: the trustee’s fee is decided by the committee of creditors, in proportion to the value of the estate as specified.',
        's.145: the committee may, by 75% of voting share at a meeting, propose replacing the trustee; it applies to the AA, which within seven days directs the IBBI to recommend; the Board recommends within ten days; the AA then appoints. The outgoing trustee hands over records.',
        's.146: the trustee may resign if he intends to stop practising, has a conflict of interest, or a change in personal circumstances prevents him continuing; within seven days of accepting the resignation the AA directs the IBBI, which recommends a replacement within ten days.',
        's.147: vacancy on death, disqualification etc. — the AA directs the Board to recommend a replacement.',
        's.148: release from the date the AA appoints a successor on replacement, resignation or vacancy; a released trustee shares all information with the new one and cooperates. On completion, the committee decides on release under s.137.'
      ] }
    ]
  },
  {
    id: 'ibc-12-t08', title: 'Open-book kit: Chapter 12',
    key: 'A one-page finder for bankruptcy orders: gateway, timelines, effects, disqualifications and the trustee.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Bankruptcy order (Part III, Chapter IV)', rows: [
        ['Issue', 'Section'],
        ['Who may apply; gateway orders; 3 months', 's.121'],
        ['Application by debtor; by creditor', 'ss.122, 123'],
        ['Interim moratorium', 's.124'],
        ['Bankruptcy trustee appointment', 's.125'],
        ['Bankruptcy order; validity', 'ss.126, 127'],
        ['Effect of the order', 's.128'],
        ['Statement of financial position', 's.129'],
        ['Notice; claims; list of creditors', 'ss.130–132'],
        ['Meeting; conduct; voting', 'ss.133–135'],
        ['Administration; completion', 'ss.136, 137'],
        ['Discharge; effect', 'ss.138, 139'],
        ['Disqualification; restrictions', 'ss.140, 141'],
        ['Modification or recall', 's.142'],
        ['Trustee: conduct, fee, replacement, resignation, vacancy, release', 'ss.143–148']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Apply for bankruptcy after gateway order', '3 months'],
        ['AA directs Board / Board acts', '7 / 10 days'],
        ['Bankruptcy order', '14 days of confirmation'],
        ['Statement of financial position', '7 days'],
        ['Notices by AA', '10 days'],
        ['Claims', '7 days of public notice'],
        ['List of creditors', '14 days'],
        ['Creditors’ meeting', 'Within 21 days'],
        ['Adjournment', '≤7 days'],
        ['CoC approves completion report', '7 days'],
        ['Discharge application', '1 year, or 7 days of approval'],
        ['Replace trustee', '75% of voting share']
      ] },
      { type: 'table', label: 'Compare', title: 'Resolution vs bankruptcy for individuals', rows: [
        ['Point', 'Insolvency resolution (ss.94–120)', 'Bankruptcy (ss.121–148)'],
        ['Aim', 'Repayment plan; debtor keeps assets', 'Estate vests in trustee and is distributed'],
        ['Professional', 'Resolution professional', 'Bankruptcy trustee'],
        ['Moratoria', 's.96 interim; s.101 180 days', 's.124 interim; s.128 bar with leave'],
        ['Creditors decide', 'Plan: >75% in value', 'Committee of creditors; replacement 75%'],
        ['Personal disabilities', 'None by statute', 'ss.140–141'],
        ['Discharge', 's.119 on the plan', 's.138 after 1 year or completion']
      ] }
    ]
  }
];
LEARN.ibc['ibc-12'].cases = {};

/* ───────────── Chapter 13 · Bankruptcy for Individuals and Partnership Firms (administration of the estate) ───────────── */
LEARN.ibc['ibc-13'] = [
  {
    id: 'ibc-13-t01', title: 'Trustee and bankrupt: functions, duties, rights and powers (ss.149–153)',
    key: 'The bankruptcy trustee investigates the bankrupt’s affairs, realises the estate and distributes it; the bankrupt must give him information, attend when required and report any new property, devolution or rise in income within seven days; the trustee may hold property, contract, sue and be sued in his official name, sell the estate and redeem pledges, but needs the committee of creditors’ approval to carry on business, litigate, sell on deferred terms, mortgage, exercise options or compromise.',
    body: [
      { type: 'list', items: [
        's.149: the trustee investigates the affairs of the bankrupt, realises the estate and distributes it under s.178; he may involve the bankrupt in administering the estate.',
        's.150: the bankrupt assists the trustee by giving information about his affairs, attending when required, and notifying within seven days any acquisition or devolution of property or increase in income after the commencement date; these duties (except the notification duty) continue even after discharge.',
        's.151: in his official name the trustee may hold property of every description, make contracts, sue and be sued, enter engagements binding himself and his successors, employ agents, and execute documents.',
        's.152: he may sell any part of the estate, give receipts, prove and draw dividends for debts owed to the bankrupt, redeem pledged or hypothecated property, transfer securities, and deal with property as the bankrupt could.',
        's.153: with the committee of creditors’ approval, he may (a) carry on the bankrupt’s business for a beneficial winding up, (b) bring or defend legal actions about the estate, (c) accept deferred consideration on a sale, (d) mortgage or pledge property to pay debts, (e) make payments or incur liabilities to obtain property subject to a right or option, (f) refer disputes to arbitration or compromise debts.'
      ] },
      { type: 'tip', text: 'Two lists students confuse: s.152 (general powers — no approval needed) and s.153 (needs committee approval). A quick test: anything that risks the estate (running a business, borrowing, litigating, compromising) needs approval.' }
    ]
  },
  {
    id: 'ibc-13-t02', title: 'The estate of the bankrupt and excluded assets (ss.154–158, 79(14))',
    key: 'The estate vests in the trustee on the bankruptcy order and includes all property of the bankrupt at the commencement date, the power to exercise rights over property, and property brought in under Chapter V, but excludes excluded assets (basic tools, furniture, religious ornaments, life insurance and a single modest dwelling, within prescribed limits), property held in trust for others, and workmen’s and employees’ provident, pension and gratuity funds.',
    body: [
      { type: 'table', label: 'Section 155', title: 'What is in, what is out', rows: [
        ['In the estate (s.155(1))', 'Not in the estate (s.155(2))'],
        ['All property belonging to or vested in the bankrupt at the commencement date', 'Excluded assets (s.79(14))'],
        ['The capacity to exercise, and start proceedings to exercise, powers over property the bankrupt could use for his own benefit, until discharge', 'Property held by the bankrupt on trust for another person'],
        ['Property brought into the estate under Chapter V (after-acquired property, avoided transactions)', 'Sums due to workmen or employees from provident, pension and gratuity funds'],
        ['—', 'Assets notified by the Central Government with a financial-sector regulator']
      ] },
      { type: 'list', items: [
        'Excluded assets (s.79(14)): (a) unencumbered tools, books, vehicles and other equipment needed for the debtor’s or bankrupt’s personal use or employment, business or vocation; (b) unencumbered furniture, household equipment and provisions for basic domestic needs of the bankrupt and his immediate family; (c) unencumbered personal ornaments of religious sentiment; (d) unencumbered life insurance policy or pension plan in the name of the debtor or his immediate family; (e) an unencumbered single dwelling unit owned by the debtor, up to a prescribed value; (f) other notified assets. The prescribed value limits are in the Bankruptcy Process Rules — quote them from the rules.',
        's.154: the estate vests in the trustee on the order, without conveyance or transfer.',
        's.156: the bankrupt, his banker, agent or anyone holding property, books or records must deliver them to the trustee. s.157: the trustee takes possession and control of all property, books and records; actionable claims are deemed assigned to him without notice.',
        's.158: any disposition of property by the debtor between filing of the bankruptcy application and the commencement date is void; a person who received property in good faith, for value and without notice of the application is protected.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'Alok Gupta’s assets: he looks after a friend’s ₹1 crore Delhi property; ₹50 lakh is employees’ PF, pension and gratuity money; a residential flat worth ₹2 crore; antiques, silverware and valuables worth ₹50 lakh (unencumbered); an unencumbered insurance policy worth ₹50 lakh; inherited property worth ₹5 crore. What forms his estate?', a: [
        'Quote s.155(1) (included) and s.155(2) (excluded): excluded assets under s.79(14), property held on trust, and PF, pension and gratuity sums of workmen and employees.',
        'Out: the friend’s property (held on trust); the ₹50 lakh employees’ funds; the unencumbered insurance policy (excluded asset).',
        'In: residential flat ₹2 crore (beyond the single-dwelling limit), inherited property ₹5 crore, antiques and silver ₹50 lakh (not needed for basic domestic needs).',
        'Estate = ₹7.5 crore.'
      ] }
    ]
  },
  {
    id: 'ibc-13-t03', title: 'After-acquired and onerous property (ss.159–163)',
    key: 'The trustee may claim property the bankrupt acquires or inherits after the commencement date by notice within fifteen days of learning of it (not excluded assets or property acquired after discharge), and may disclaim onerous property — unprofitable contracts or unsaleable property that would create liabilities — by notice, ending the bankrupt’s rights and liabilities in it; leaseholds need notice to every interested person and no objection within fourteen days, and anyone with an interest may challenge a disclaimer before the Authority.',
    body: [
      { type: 'list', items: [
        's.159: claim to after-acquired property by notice to the bankrupt within 15 days of it coming to the trustee’s knowledge; knowledge of a predecessor is attributed to the successor; no claim against a person who acquired rights in good faith for value without notice of the bankruptcy.',
        's.160: onerous property = (i) any unprofitable contract, and (ii) property in the estate that is unsaleable or not readily saleable, or may give rise to a claim. Disclaimer by notice, even after taking possession or trying to sell; it ends the bankrupt’s rights, interests and liabilities from the date of notice, but affects others only so far as necessary to release the bankrupt; anyone who suffers loss is a creditor for that loss.',
        's.161: if an interested person applies in writing asking the trustee to decide whether to disclaim, and he does not decide within seven days, he cannot later disclaim that property; it is deemed part of the estate.',
        's.162: a leasehold interest can be disclaimed only after notice to every interested person and either no objection within 14 days, or the AA allows the disclaimer despite an objection.',
        's.163: anyone claiming an interest in, or under a liability for, disclaimed property — or an occupier of a disclaimed dwelling house — may apply to the AA, which may vest the property in or deliver it to him.'
      ] },
      { type: 'tip', text: 'Questions often give a lease or a loss-making contract in a bankrupt’s estate. Answer: s.160 lets the trustee disclaim; s.162 adds the 14-day objection window for leaseholds; s.161 stops him if he ignored a 7-day request to decide.' }
    ]
  },
  {
    id: 'ibc-13-t04', title: 'Avoidable transactions: undervalued, preference and extortionate credit (ss.164–167)',
    key: 'On the trustee’s application the Authority can undo undervalued transactions in the two years before the bankruptcy application (any such transaction with an associate is deemed undervalued, and the ordinary-business defence does not apply to it), preferences given in the six months before (two years for associates) if the bankrupt was influenced by a desire to prefer, and extortionate credit transactions in the two years before the commencement date.',
    body: [
      { type: 'table', label: 'Avoidance', title: 'Bankruptcy avoidance provisions', rows: [
        ['Transaction', 'Section', 'Look-back', 'Test', 'Defence'],
        ['Undervalued (gift, or consideration significantly less than value)', 's.164', '2 years ending on filing of bankruptcy application; must have triggered bankruptcy', 'Transfer for no or inadequate consideration', 'Ordinary course of business (s.164(5)) — not available for associates'],
        ['Undervalued with an associate', 's.164(3)', '2 years', 'Deemed undervalued', 'None'],
        ['Preference to an associate', 's.165(2)', '2 years ending on filing of bankruptcy application', 'Puts creditor or surety in better position; bankrupt influenced by a desire to prefer (s.165(6))', 'No desire to prefer'],
        ['Preference to others', 's.165(3)', '6 months', 'Same', 'Same'],
        ['Extortionate credit', 's.167', '2 years ending on the bankruptcy commencement date', 'Exorbitant payments or grossly unfair terms', 'Credit by a regulated lender in compliance with law (s.167(6))']
      ] },
      { type: 'list', items: [
        'Orders (s.164(4), s.165(5)): declare the transaction void; vest property transferred in the trustee; any other order to restore the position. Orders may also require repayment, release security or revive a surety’s obligations, while protecting good-faith purchasers for value.',
        's.167(3): set aside the debt in whole or part, vary terms, require repayment to the trustee, or surrender of security; sums recovered form part of the estate.',
        'Associate (s.79(2)): includes relatives (spouse, children, parents, siblings and their spouses), partners, employers and employees, companies under the person’s control, and trustees for the person.',
        'Compare the CIRP look-backs: preferential (s.43) 1 year / 2 years for related parties; undervalued (s.45) 1 year / 2 years; extortionate (s.50) 2 years; fraudulent (s.49) no limit.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'Alok applied for bankruptcy on 1 April 2022 (admitted 10 April). On 7 April 2022 he sold his shop to Kapil Kalra for ₹50 lakh and gifted the proceeds to his major son. Is the trustee’s doubt about this transaction relevant?', a: [
        's.164(1)–(2): the trustee may apply for an order on an undervalued transaction made within two years ending on the filing of the bankruptcy application that caused bankruptcy.',
        's.164(3): a transaction with an associate in the two years before the application is deemed undervalued; a son is a relative and so an associate (s.79(2)); the ordinary-course defence in s.164(5) does not apply to associates.',
        's.164(4): the AA may declare it void, vest the property in the trustee, and restore the position.',
        'Conclusion: the gift to the son is an undervalued transaction and the trustee’s doubt is well founded.'
      ] }
    ]
  },
  {
    id: 'ibc-13-t05', title: 'Contracts, set-off, deceased bankrupts and proof of debt (ss.168–173)',
    key: 'A counterparty to a pre-bankruptcy contract may ask the Authority to discharge obligations and award damages, which are provable as a bankruptcy debt; mutual credits and debts are set off; a deceased bankrupt’s estate is administered the same way after funeral and testamentary expenses; creditors prove debts within fourteen days of the trustee’s notice, with interest only up to the commencement date, and secured creditors prove only for the unsecured balance unless they surrender their security.',
    body: [
      { type: 'list', items: [
        's.168: a party to a contract with the bankrupt (other than the bankrupt) may apply for an order discharging obligations and for damages; damages are a bankruptcy debt; a joint contracting party may sue or be sued without joining the bankrupt.',
        's.169: if the bankrupt dies, the bankruptcy proceedings continue as if he were alive.',
        's.170: Chapter V applies to a deceased bankrupt’s estate; the trustee has regard to the legal representatives’ claims for proper funeral and testamentary expenses, which are paid in priority; any surplus after debts, costs and interest goes to the legal representatives.',
        's.171: the trustee asks each creditor to submit proof of debt within 14 days of preparing the list of creditors (s.132), with particulars of the debt and any security; a decree is valid proof; interest is provable only up to the commencement date; the trustee values debts without a specific value; future debts are provable at a discounted value; he may accept or reject proofs, with reasons.',
        's.172: a secured creditor may realise the security and prove for the balance, or surrender the security and prove for the whole; if he values the security in his proof, the trustee may redeem it at that value.',
        's.173: where there are mutual credits, mutual debts or other mutual dealings, an account is taken and sums due set off.'
      ] }
    ]
  },
  {
    id: 'ibc-13-t06', title: 'Dividends and the order of priority (ss.174–178)',
    key: 'The trustee may pay interim dividends when he has enough funds, reserving for distant, disputed and undetermined claims, and declares a final dividend after notice fixing a last date for claims; late provers cannot disturb dividends already paid but get arrears first; the estate is paid in order — trustee’s costs; workmen’s dues for 24 months and secured debts equally; other employees’ dues for 12 months; government dues for 2 years; then all other debts — with surplus applied to post-commencement interest.',
    body: [
      { type: 'table', label: 'Section 178', title: 'Priority of payment from a bankrupt’s estate', rows: [
        ['Rank', 'Debt'],
        ['1', 'Costs and expenses of the bankruptcy trustee for the bankruptcy process, in full'],
        ['2', 'Workmen’s dues for 24 months before the commencement date, and debts owed to secured creditors, equally'],
        ['3', 'Wages and unpaid dues of employees other than workmen for 12 months before the commencement date'],
        ['4', 'Amounts due to the Central and State Governments (including to the Consolidated Funds) for the whole or part of 2 years before the commencement date'],
        ['5', 'All other debts and dues, including unsecured debts'],
        ['Then', 'Surplus: interest on the debts for the period after the commencement date, ranking equally (s.178(5)–(6))']
      ] },
      { type: 'list', items: [
        's.178(2): each class is paid in full before the next; within a class debts rank equally and abate proportionately if funds are short. s.178(3): a creditor who indemnified or paid to recover or protect an asset may be given an advantage over that asset. s.178(4): unsecured creditors rank equally unless they agree otherwise.',
        's.178(7)–(8) partnerships: partnership property pays partnership debts first, and each partner’s separate property pays his separate debts first; surplus separate property joins partnership property, and surplus partnership property is shared into partners’ separate estates by their interests.',
        's.174: interim dividend with notice, keeping provision for creditors far away who had no time to prove, undetermined and disputed claims, and expenses.',
        's.175: with the committee’s approval, property not readily realisable may be divided among creditors in kind.',
        's.176: final dividend after notice fixing a final date for claims (which the AA may postpone); after that date the trustee pays expenses, declares the dividend without regard to unproved claims, and any surplus goes to the bankrupt.',
        's.177: a creditor who proves late cannot disturb dividends already paid, but is paid arrears out of remaining money first; no action lies against the trustee for a dividend, but the AA may order him to pay it with interest.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'Explain the provisions for distribution of the estate of the bankrupt Alok.', a: [
        's.136: the trustee administers and distributes under Chapter V.',
        'Set out s.178(1) in five ranks (as in the table) and s.178(2) (equal ranking, abatement).',
        'Add s.178(3) creditor’s advantage, s.178(4) unsecured equal unless agreed, s.178(5)–(6) surplus to interest, s.178(7)–(8) partnership property.'
      ] },
      { type: 'tip', text: 'Do not write the s.53 waterfall for an individual. Section 178 differs: secured creditors share rank 2 with 24 months of workmen’s dues, other employees get 12 months, and government dues (2 years) rank above unsecured creditors.' }
    ]
  },
  {
    id: 'ibc-13-t07', title: 'Adjudicating Authority, appeals and offences for individuals (ss.179–187)',
    key: 'The DRT is the Adjudicating Authority for individuals and partnership firms (the NCLT for personal guarantors where the corporate debtor’s case is pending there), civil courts are barred, appeals lie to the DRAT within 30 days (plus 15) and then to the Supreme Court on questions of law within 45 days (plus 15), and false information, concealment and contraventions by debtors, creditors and professionals are punishable.',
    body: [
      { type: 'list', items: [
        's.179(1): the DRT with territorial jurisdiction over the place where the individual ordinarily resides or the firm carries on business is the AA, subject to s.60. s.179(2): it can decide any suit or proceeding by or against the debtor, claims, questions of priority and law or fact arising out of Part III.',
        's.180: no civil court has jurisdiction over matters the DRT or DRAT can decide; no injunction against their actions.',
        's.181: appeal from the DRT to the DRAT within 30 days; up to 15 more for sufficient cause.',
        's.182: appeal from the DRAT to the Supreme Court on a question of law within 45 days; up to 15 more for sufficient cause.',
        's.183: no civil court has jurisdiction over matters under ss.179–182.',
        'Offences (ss.184–187): false information or concealment of property by the debtor, wilful contravention by a creditor, and contravention of the Code by a resolution professional or bankruptcy trustee — read the penalty in each section (fines and imprisonment) before quoting.',
        'Personal guarantors: where the NCLT is the AA (s.60(2)), appeals go to the NCLAT (s.61) and then the Supreme Court (s.62).'
      ] }
    ]
  },
  {
    id: 'ibc-13-t08', title: 'Open-book kit: Chapter 13',
    key: 'A one-page finder for administering a bankrupt’s estate: estate, avoidance, proof, priority and appeals, with the June 2024 caselet mapped.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Administration and distribution (Part III, Chapter V)', rows: [
        ['Issue', 'Section'],
        ['Trustee’s functions; bankrupt’s duties', 'ss.149, 150'],
        ['Trustee’s rights; powers; acts needing creditors’ approval', 'ss.151–153'],
        ['Vesting; estate; delivery; control; void dispositions', 'ss.154–158'],
        ['After-acquired property', 's.159'],
        ['Onerous property; disclaimer; leaseholds; challenge', 'ss.160–163'],
        ['Undervalued; preference; effect; extortionate credit', 'ss.164–167'],
        ['Contracts; deceased bankrupt', 'ss.168, 170'],
        ['Proof of debt; secured creditors; mutual credit', 'ss.171–173'],
        ['Interim dividend; property in kind; final dividend; late claims', 'ss.174–177'],
        ['Priority', 's.178'],
        ['DRT; civil court bar; appeals', 'ss.179–183'],
        ['Offences', 'ss.184–187'],
        ['Excluded assets; associate', 's.79(14), s.79(2)']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Bankrupt notifies new property or income', '7 days'],
        ['Trustee claims after-acquired property', '15 days of knowledge'],
        ['Decide on disclaimer after request', '7 days'],
        ['Objection to leasehold disclaimer', '14 days'],
        ['Proof of debt', '14 days of list of creditors'],
        ['Undervalued look-back', '2 years'],
        ['Preference look-back', '6 months; 2 years for associates'],
        ['Extortionate credit', '2 years'],
        ['Workmen’s dues in priority', '24 months'],
        ['Other employees', '12 months'],
        ['Government dues', '2 years'],
        ['Appeal to DRAT / SC', '30 + 15 / 45 + 15 days']
      ] },
      { type: 'table', label: 'Past questions', title: 'June 2024 Question 1 (Alok Gupta) mapped', rows: [
        ['Part', 'Issue', 'Go to'],
        ['(a)', 'Sale and gift to son — undervalued transaction', 's.164(3), s.79(2)'],
        ['(b)', 'Bankrupt acting as director', 's.141(a) (Chapter 12)'],
        ['(c)', 'Distribution of estate', 's.136, s.178'],
        ['(d)', 'Assets in the estate', 's.155, s.79(14)'],
        ['(e)', 'Fresh start process', 's.80 (Chapter 14)']
      ] }
    ]
  }
];
LEARN.ibc['ibc-13'].cases = {};

/* ───────────── Chapter 14 · Fresh Start Process ───────────── */
LEARN.ibc['ibc-14'] = [
  {
    id: 'ibc-14-t01', title: 'What a fresh start is and who qualifies (ss.80, 79(19))',
    key: 'The fresh start process is a debt-waiver route for very poor individuals: a debtor unable to pay may apply to the DRT for discharge of qualifying debts if his gross annual income is at most ₹60,000, assets at most ₹20,000, qualifying debts at most ₹35,000, he owns no dwelling unit, is not an undischarged bankrupt, has no fresh start, insolvency or bankruptcy process pending, and had no fresh start order in the previous twelve months; the provisions are not yet in force.',
    body: [
      { type: 'table', label: 'Section 80(2)', title: 'Eligibility conditions', rows: [
        ['Condition', 'Limit'],
        ['Gross annual income', '≤ ₹60,000'],
        ['Aggregate value of assets', '≤ ₹20,000'],
        ['Aggregate qualifying debts', '≤ ₹35,000'],
        ['Undischarged bankrupt?', 'Must not be'],
        ['Dwelling unit', 'Must not own one, encumbered or not'],
        ['Pending fresh start, insolvency resolution or bankruptcy process', 'None'],
        ['Previous fresh start order', 'None in the 12 months before the application']
      ] },
      { type: 'list', items: [
        'Qualifying debt (s.79(19)): an amount due, including interest, for a liquidated sum owed under a contract, payable now or later — but not (a) an excluded debt, (b) a debt to the extent it is secured, or (c) a debt incurred within three months before the application.',
        'Excluded debts never qualify: court fines, damages for negligence, nuisance or breach of obligation, maintenance, student loans, notified debts (s.79(15)).',
        'Forum: the DRT. The application may be filed personally or through a resolution professional (s.81(1)).',
        'The BLRC designed it for microfinance borrowers and the very poor, as a “one-time” write-off of small unsecured debts.',
        'Status: Part III is in force only for personal guarantors to corporate debtors; ss.80–93 have not been notified, so the process is not yet available (check for later notifications).'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 5, q: 'What is the fresh start process and what conditions must be met to apply for it?', a: [
        's.80(1): a debtor unable to pay his debt, meeting the conditions, may apply (personally or through an RP) to the AA for a fresh start for discharge of his qualifying debts.',
        'List the seven s.80(2) conditions: income ≤₹60,000; assets ≤₹20,000; qualifying debts ≤₹35,000; not an undischarged bankrupt; no dwelling unit; no pending fresh start, IRP or bankruptcy; no fresh start order in the preceding 12 months.',
        'Define qualifying debt (s.79(19)) with its three exclusions.'
      ] }
    ]
  },
  {
    id: 'ibc-14-t02', title: 'Application and interim moratorium (s.81)',
    key: 'The application, on affidavit, lists all debts with interest rates and creditors, any security, the debtor’s and his family’s financial information for two years, personal details, reasons, pending legal proceedings and confirmation that no fresh start order was made in the past twelve months; filing starts an interim moratorium that stays all proceedings on his debts until admission or rejection.',
    body: [
      { type: 'list', items: [
        's.81(4) contents (supported by affidavit): (a) list of all debts on the date of application, with amounts, interest and creditors; (b) interest payable and rate; (c) list of security held for any debts; (d) financial information of the debtor and his immediate family for up to two years before the application; (e) personal details; (f) reasons for the application; (g) any legal proceedings commenced against him; (h) confirmation that no fresh start order was made for his qualifying debts in the preceding twelve months.',
        's.81(2)–(3): the interim moratorium starts on filing and ends on admission or rejection; pending legal actions on any debt are stayed and creditors may not start new ones.'
      ] }
    ]
  },
  {
    id: 'ibc-14-t03', title: 'Resolution professional and admission (ss.82–84)',
    key: 'If the debtor applies through a resolution professional, the Authority asks the Board within seven days to confirm no disciplinary proceedings are pending, otherwise the Board nominates one; the RP examines the application within ten days, can demand information to be given within seven days, and recommends acceptance or rejection listing qualifying debts and dischargeable amounts; the Authority admits or rejects within fourteen days and sends copies to creditors within two days.',
    body: [
      { type: 'list', items: [
        's.82: RP through whom the application is made is confirmed by the IBBI (direction within seven days of receipt); if the debtor applies personally, the AA directs the Board to nominate an RP.',
        's.83(1): the RP examines the application within ten days of appointment and reports, recommending acceptance or rejection, with details of amounts he considers qualifying debts and liabilities eligible for discharge under s.92(3).',
        's.83(3)–(4): he may call for information or explanation from the debtor or others, to be given within seven days.',
        's.83: he presumes the debtor is unable to pay if the information supports it and there are no reasonable grounds to think otherwise; he must reject it if (a) the debtor does not meet the s.80 conditions, (b) the debts disclosed are not qualifying debts, or (c) the debtor deliberately made a false representation or omission. Reasons are recorded and a copy goes to the debtor.',
        's.84: the AA admits or rejects within 14 days of the report; an admission order states the qualifying debts and other amounts eligible for discharge; copies to creditors within two days.'
      ] }
    ]
  },
  {
    id: 'ibc-14-t04', title: 'Moratorium and restrictions on the debtor (s.85)',
    key: 'From admission a 180-day moratorium stays all actions on the debtor’s debts, and during it the debtor may not act as or be concerned with a company director, dispose of or alienate assets, or travel abroad without the Authority’s permission, and must tell business partners and counterparties above a prescribed value about the process.',
    body: [
      { type: 'list', items: [
        's.85(1)–(2): moratorium from admission for 180 days, unless the admission order is revoked under s.91(2); pending actions in respect of any debt are stayed; creditors cannot start actions.',
        's.85(3) restrictions on the debtor during the moratorium: (a) not act as a director or take part in promotion, formation or management of a company; (b) not dispose of or alienate any asset; (c) inform business partners; (d) inform counterparties before financial or commercial transactions above a notified value; (e) disclose the name under which he does business if different from the application; (f) not travel outside India without the AA’s permission.'
      ] },
      { type: 'table', label: 'Compare', title: 'Personal restrictions across Part III', rows: [
        ['Restriction', 'Fresh start (s.85(3))', 'Insolvency resolution', 'Bankruptcy (s.141)'],
        ['Act as company director', 'Barred', 'No statutory bar', 'Barred'],
        ['Dispose of assets', 'Barred', 'Barred during moratorium (s.101(2)(c))', 'Estate vests in trustee'],
        ['Inform partners and counterparties', 'Yes', '—', 'Yes'],
        ['Overseas travel', 'Needs AA permission', '—', 'Needs AA permission'],
        ['Borrow or charge', '—', '—', 'Needs trustee’s sanction']
      ] }
    ]
  },
  {
    id: 'ibc-14-t05', title: 'Creditors’ objections and challenges (ss.86–91)',
    key: 'A creditor named in the admission order may object to the resolution professional within ten days, only that a debt was wrongly included as qualifying or its details are wrong; the RP decides within ten days and amends the list; the debtor or a creditor may challenge the RP’s decision before the Authority within ten days for lack of hearing, collusion or non-compliance; the RP can be replaced, and the admission revoked within fourteen days if the debtor becomes ineligible, breaches the restrictions or acts mala fide.',
    body: [
      { type: 'list', items: [
        's.86(1): objection within ten days of receipt of the s.84 order, only on (a) inclusion of a debt as a qualifying debt, or (b) incorrect details of a qualifying debt.',
        's.86(2)–(4): by application to the RP with documents; the RP examines and accepts or rejects within ten days and prepares an amended list of qualifying debts, applying to the AA for directions if needed.',
        's.87: application to the AA within ten days of the RP’s decision, on grounds that (a) no opportunity to make a representation was given, (b) the RP colluded with the other party, or (c) the RP did not comply with s.86.',
        's.88: general duties of the debtor — make available information and attend meetings as required, inform the RP as soon as reasonably possible of any material error or omission, or any change in financial circumstances that affects the process.',
        's.89: replacement of the RP — application by debtor or creditor; the AA refers to the Board within seven days and the Board recommends within ten days.',
        's.90: the RP may apply to the AA for directions.',
        's.91: the RP may seek revocation of the admission order if (a) the debtor becomes ineligible due to changed circumstances, (b) the debtor breaches s.85(3) restrictions, or (c) the debtor acts mala fide and wilfully fails to comply; the AA decides within 14 days; on revocation the moratorium and fresh start end.'
      ] }
    ]
  },
  {
    id: 'ibc-14-t06', title: 'Discharge order and standard of conduct (ss.92–93)',
    key: 'At least seven days before the 180-day moratorium ends, the resolution professional files the final list of qualifying debts, and at the end of the moratorium the Authority discharges the debtor from those debts and from penalties, interest and other contractual sums on them from the date of application; discharge does not release excluded or non-qualifying debts or other persons liable for the same debts, and the RP must follow the IBBI code of conduct.',
    body: [
      { type: 'list', items: [
        's.92(1): final list of qualifying debts to the AA at least seven days before the end of the moratorium.',
        's.92(2): discharge order at the end of the moratorium, discharging the debtor from qualifying debts.',
        's.92(3): also discharged — (a) penalties on qualifying debts, (b) interest including penal interest, and (c) other contractual sums, in each case from the date of application to the date of the discharge order.',
        'The discharge order does not discharge any other person (co-debtor, guarantor) from liability for the qualifying debts; excluded and non-qualifying debts survive.',
        'A further fresh start is barred for 12 months after this order (s.80(2)(g)).',
        's.93: the RP performs his functions under the code of conduct (s.208).'
      ] },
      { type: 'example', text: 'A street vendor earning ₹48,000 a year, with assets of ₹12,000 and no home, owes ₹30,000 to two microfinance lenders (unsecured, borrowed eight months ago) and ₹4,000 in a court fine. He applies through an RP on 1 June; the interim moratorium starts. The RP reports by 11 June; the DRT admits on 20 June; the 180-day moratorium runs to 16 December. A lender objects within ten days of receiving the order, arguing that ₹6,000 was borrowed in March (less than three months before the application) and is not a qualifying debt — the RP agrees and amends the list. The RP files the final list by 9 December; on 16 December the DRT discharges ₹24,000 plus penalties and interest since 1 June. The ₹6,000 recent loan and the ₹4,000 fine remain payable.' }
    ]
  },
  {
    id: 'ibc-14-t07', title: 'Open-book kit: Chapter 14',
    key: 'A one-page finder for the fresh start process: limits, timelines and the June 2024 question.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Fresh start (Part III, Chapter II)', rows: [
        ['Issue', 'Section'],
        ['Eligibility', 's.80'],
        ['Application; interim moratorium', 's.81'],
        ['Appointment of RP', 's.82'],
        ['RP’s examination and report', 's.83'],
        ['Admission or rejection', 's.84'],
        ['Moratorium; restrictions on debtor', 's.85'],
        ['Creditors’ objections', 's.86'],
        ['Challenge to RP’s decision', 's.87'],
        ['Debtor’s duties; replacement of RP; directions', 'ss.88–90'],
        ['Revocation of admission', 's.91'],
        ['Discharge order', 's.92'],
        ['Standard of conduct', 's.93'],
        ['Qualifying debt; excluded debt', 's.79(19), s.79(15)']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Income / assets / debts', '₹60,000 / ₹20,000 / ₹35,000'],
        ['Debts incurred recently excluded', '3 months before application'],
        ['Bar on repeat', '12 months'],
        ['Board direction / RP report', '7 / 10 days'],
        ['Information to RP', '7 days'],
        ['AA order / copies to creditors', '14 / 2 days'],
        ['Moratorium', '180 days'],
        ['Creditor objection / RP decision / challenge', '10 / 10 / 10 days'],
        ['Revocation decision', '14 days'],
        ['Final list before end of moratorium', '7 days']
      ] },
      { type: 'tip', text: 'Ten-day rules dominate this chapter (RP report, objections, RP decision, challenge). If an answer needs a time limit for any step after admission and you cannot find it, check s.86–87 first.' }
    ]
  }
];
LEARN.ibc['ibc-14'].cases = {};

/* ───────────── Chapter 15 · Professional and Ethical Practices for Insolvency Practitioners ───────────── */
LEARN.ibc['ibc-15'] = [
  {
    id: 'ibc-15-t01', title: 'Insolvency professionals in the Code’s architecture',
    key: 'Insolvency professionals are one of four pillars of the Code’s institutions — with the IBBI as regulator, information utilities and the Adjudicating Authorities — and act as interim resolution professional, resolution professional, liquidator and bankruptcy trustee; they are regulated in two tiers, by their insolvency professional agency as front-line regulator and by the IBBI, which registers them and takes disciplinary action.',
    body: [
      { type: 'table', label: 'Roles', title: 'One profession, four hats', rows: [
        ['Role', 'Process', 'Appointed by', 'Core task'],
        ['Interim resolution professional', 'CIRP (s.16)', 'NCLT on applicant’s proposal or IBBI recommendation', 'Take over management; collate claims; constitute CoC'],
        ['Resolution professional', 'CIRP (s.22), PPIRP, Part III resolution', 'CoC (≥66%) / NCLT', 'Run the CD as a going concern; invite and check plans'],
        ['Liquidator', 'Liquidation (s.34), voluntary liquidation (s.59)', 'NCLT / members', 'Realise and distribute assets'],
        ['Bankruptcy trustee', 'Bankruptcy (s.125)', 'AA on IBBI confirmation', 'Administer and distribute the bankrupt’s estate']
      ] },
      { type: 'list', items: [
        'Definition (s.3(19)): a person enrolled with an insolvency professional agency as its member and registered with the IBBI as an insolvency professional under s.207.',
        'Insolvency professional agencies (s.3(20), ss.199–206): Indian Institute of Insolvency Professionals of ICAI, ICSI Institute of Insolvency Professionals, and the Insolvency Professional Agency of Institute of Cost Accountants of India. They enrol members, set bye-laws, monitor, issue authorisations for assignment and take first-level disciplinary action.',
        'Insolvency professional entities: companies, LLPs or partnerships whose majority of partners or directors are IPs, recognised by the IBBI to provide support services to IPs (an IPE cannot itself be appointed).',
        'Regulatory framework: the Code; IBBI (Insolvency Professionals) Regulations, 2016; IBBI (Model Bye-Laws and Governing Board of IPAs) Regulations, 2016; CIRP, Liquidation and other process regulations; IBBI (Grievance and Complaint Handling Procedure) Regulations, 2017; IBBI (Inspection and Investigation) Regulations, 2017.',
        'The BLRC described the IP as the pillar that makes the Code work without an over-burdened court: the IP is an officer of the AA who runs the process, while creditors decide the commercial questions.'
      ] },
      { type: 'caselaw', text: 'Manish Kumar v Union of India (SC, 19 January 2021): the RP examines each resolution plan against s.30(2); the IRP may or may not continue as RP, but an RP must be appointed; “the show is run by the Resolution Professional, subject to the control of the Committee of Creditors.”' }
    ]
  },
  {
    id: 'ibc-15-t02', title: 'Registration, fitness and authorisation for assignment',
    key: 'To register, an individual must pass the Limited Insolvency Examination, complete the pre-registration educational course and meet an experience route in the IP Regulations, enrol with an IPA and be fit and proper — judged on integrity, reputation and character, absence of convictions and restraint orders, and competence including financial solvency and net worth; to take any assignment an IP also needs a valid authorisation for assignment from his IPA.',
    body: [
      { type: 'list', items: [
        'Registration (s.207; IP Regulations, Chapter III): application to the IBBI through the IPA after enrolment; certificate of registration issued with conditions in reg 7(2).',
        'Qualification routes (reg 5, amended several times — check the current text): passing the Limited Insolvency Examination within the prescribed period before applying, completing the pre-registration educational course, and either professional experience (e.g. 10 years as a member of ICAI, ICSI, ICMAI or the Bar Council), management experience after graduation, or the Graduate Insolvency Programme.',
        'Ineligible (reg 4): a minor; a non-resident; a person of unsound mind; an undischarged insolvent or applicant to be adjudged insolvent; a person convicted by a competent court of an offence with imprisonment of six months or more, or involving moral turpitude, within the specified period; one whose registration has been suspended or cancelled; and a person who is not fit and proper.',
        'Fit and proper (Explanation to reg 4(g)): the IBBI may consider any factor, including (i) integrity, reputation and character, (ii) absence of convictions and restraint orders, and (iii) competence, including financial solvency and net worth.',
        'Conditions of registration (reg 7(2)): abide by the Code, regulations, guidelines and IPA bye-laws; follow the Code of Conduct in the First Schedule (reg 7(2)(h)); undergo continuing professional education; display the registration number; pay the IBBI a fee based on professional fees earned (check the current rate).',
        'Authorisation for assignment (reg 7A): an IP may not accept or undertake any assignment after 31 December 2019 without a valid AFA issued by his IPA; it is issued for a limited period and renewable; IPA bye-laws bar issuing it in specified cases, such as to an IP who has reached 70 years of age (check the bye-laws).'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 3, q: 'Mr. Bikram Kumar applied to the IBBI for registration as an IP. He had a prior conviction for financial fraud, was under an existing restraint order of a regulator, and had negative net worth and doubtful solvency. On what criteria would the IBBI reject the application?', a: [
        'Reg 4(g) of the IBBI (Insolvency Professionals) Regulations, 2016: an individual who is not fit and proper is ineligible.',
        'Explanation to reg 4(g): the Board may consider any factor, including (i) integrity, reputation and character; (ii) absence of convictions and restraint orders; (iii) competence, including financial solvency and net worth.',
        'Apply: conviction for financial fraud and a restraint order fail (i) and (ii); negative net worth fails (iii); registration would be rejected.'
      ] }
    ]
  },
  {
    id: 'ibc-15-t03', title: 'Independence: who can be IRP or RP (CIRP reg 3)',
    key: 'An insolvency professional may act as IRP or RP only if he and every partner or director of his insolvency professional entity are independent of the corporate debtor — eligible to be its independent director under s.149, not a related party, and not an employee, proprietor or partner of its auditors, secretarial or cost auditors, or of a legal or consulting firm whose dealings with it reached five per cent of that firm’s turnover in the last three financial years — and he must disclose any conflict and refuse appointments that compromise his independence.',
    body: [
      { type: 'list', items: [
        'CIRP reg 3(1) Explanation — independent if he: (a) is eligible to be appointed independent director of the corporate debtor under s.149 of the Companies Act, 2013 (if a company); (b) is not a related party; (c) is not an employee, proprietor or partner of (i) its firm of auditors, secretarial auditors or cost auditors, or (ii) a legal or consulting firm whose transactions with the corporate debtor amounted to 5% or more of that firm’s gross turnover in the last three financial years.',
        'Disclosure: the IRP or RP discloses relationships with the corporate debtor, creditors and professionals to the IPA within the specified time, and the IPA publishes them (reg 3 and IBBI circulars).',
        'Code of conduct cl. 7: an IP shall not take up an assignment if he, a relative, a partner or director of his IPE, or the IPE itself is not independent of the debtor.',
        'Code cl. 8: he must disclose any conflict of interest promptly, and refrain from acting if it arises.',
        'Code cl. 6: in liquidation or bankruptcy, he or his relatives must not knowingly acquire the debtor’s assets, unless there was no impairment of objectivity and the IBBI approves.'
      ] },
      { type: 'tip', text: 'For a question on whether an IP can be appointed, run reg 3(1)’s three-limb test (s.149 independence, not related party, not auditor or 5%-turnover adviser) and then the code’s cl. 7 (relatives, IPE partners). A related-party or auditor link is fatal even if the IP personally gains nothing.' }
    ]
  },
  {
    id: 'ibc-15-t04', title: 'The Code of Conduct (First Schedule to the IP Regulations)',
    key: 'Every IP must follow the First Schedule code: integrity and objectivity, independence and impartiality, professional competence, representing correct facts, timeliness, information management, confidentiality, limits on occupation and employment (no more than ten CIRP assignments at once, at most three with admitted claims above ₹1,000 crore, and a one-year cooling-off with major stakeholders), transparent and reasonable remuneration with full disclosure, and no gifts or hospitality that could compromise independence.',
    body: [
      { type: 'table', label: 'First Schedule', title: 'Code of Conduct at a glance', rows: [
        ['Head', 'Clauses (approx.)', 'Core rule'],
        ['Integrity and objectivity', '1–4', 'Honest, straightforward and forthright; no misrepresentation; no influence by others’ interests; impartial'],
        ['Independence and impartiality', '5–8', 'Independent of external influence; no acquisition of debtor’s assets in liquidation or bankruptcy; no assignment where he, relatives or IPE are not independent; disclose conflicts'],
        ['Professional competence', '9–10', 'Maintain competence; continuing professional education'],
        ['Representation of correct facts', '11–12', 'Inform stakeholders accurately; correct misapprehensions'],
        ['Timeliness', '13–14', 'Adhere to time limits; avoid delay'],
        ['Information management', '15–19', 'Records of decisions with reasons; no private communication with stakeholders; cooperate with inspections; provide information to IBBI and IPA'],
        ['Confidentiality', '21', 'Do not disclose confidential information without authority'],
        ['Occupation, employability and restrictions', '22–24', 'Not too many assignments (≤10 CIRPs, ≤3 above ₹1,000 crore claims); no employment while holding AFA or assignment; 1-year cooling-off; no engaging relatives or related parties'],
        ['Remuneration and costs', '25–27', 'Transparent, reasonable fee; disclose fees of IP, IPE and professionals to IPA; bills in own name through banking channel; no undisclosed fees; no sharing of fees with appointees; disclose all process costs'],
        ['Gifts and hospitality', '28', 'No gifts or hospitality that undermine or appear to undermine independence; no offers to obtain work']
      ] },
      { type: 'list', items: [
        'Cl. 22 clarification (22 July 2021): an IP may not at any time hold more than ten assignments as RP in CIRP, of which not more than three may have admitted claims exceeding ₹1,000 crore each.',
        'Cl. 23: no employment while holding a valid AFA or undertaking an assignment.',
        'Cl. 23A: after conducting a CIRP, the IP and his relatives may not take employment (other than through open competitive recruitment) with, or render non-Code professional services to, a creditor with more than 10% voting power, the successful resolution applicant, the corporate debtor or their related parties, for one year from cessation.',
        'Cl. 23B–23C: no engaging relatives or related parties for work on his assignment, and no services on an assignment run by a relative or related party.',
        'IDBI Bank v Lanco Infratech (NCLT Hyderabad, 7 August 2017): the Bench declined to appoint an IP already handling three large assignments, because he could not devote adequate time — an early instance of what cl. 22 now caps.'
      ] }
    ]
  },
  {
    id: 'ibc-15-t05', title: 'Fees, costs and excessive charges',
    key: 'An IP’s fee must be transparent, a reasonable reflection of work properly done and consistent with the regulations; he must disclose his own, his entity’s and engaged professionals’ fees to his IPA, invoice through banking channels, accept nothing undisclosed or unapproved and share nothing with appointees; tribunals and the IBBI have cut exorbitant fees and suspended IPs whose support costs bore no relation to the work.',
    body: [
      { type: 'list', items: [
        'Cl. 25: remuneration charged transparently, reasonably reflecting work necessarily and properly undertaken, consistent with regulations. Cl. 25A: disclose to the IPA the fee of the IP, the IPE and professionals engaged; the IPA publishes it. Cl. 25B–25C: bills in own name, paid through banking channels; same for the IPE and professionals.',
        'Cl. 26: no fees or charges other than those disclosed to and approved by those fixing remuneration. Cl. 26A: no accepting or sharing fees from professionals or support-service providers appointed in the process. Cl. 27: disclose all process costs to stakeholders.',
        'Fee setting: in CIRP, the applicant proposes and the AA fixes the IRP’s fee; the CoC fixes the RP’s fee and costs (CIRP reg 34); since 2022 reg 34B prescribes a minimum fixed monthly fee scale by claim size and allows a performance-linked fee (check current amounts). Insolvency resolution process costs are paid first in a resolution plan and in the s.53 waterfall.',
        'Anurag Nirbhaya v Anuj Maheshwari (NCLT, 14 October 2019): an RP claimed ₹12 lakh for the first month and ₹11 lakh a month thereafter; the Bench called the claim exorbitant, noting it generally allowed about ₹1 lakh a month.',
        'Punjab National Bank v Divyajyoti Sponge Iron (NCLT, 13 March 2018): the Bench criticised a lump-sum RP fee fixed by the CoC without regard to the corporate debtor’s fate and the volume, nature and complexity of the work.'
      ] },
      { type: 'pyq', session: 'June 2024', marks: 10, q: 'Sanjay Garg, IRP and later RP of Saturn Toys Ltd, was chosen through a financial creditor’s bidding process along with H & M to provide infrastructure, personnel and back-office support, at 19 times his own fee. He did not disclose separately the payments to himself, H & M and other professionals, and raised invoices above the approved amounts. The IBBI Disciplinary Committee found the support cost not a reasonable reflection of work and his conduct not straightforward. Is he liable?', a: [
        'Framework: reg 7(2)(h) IP Regulations — registration conditional on following the First Schedule Code of Conduct; list its heads.',
        'Breaches: cl. 1 (integrity — honest, straightforward, forthright); cl. 25 (fee a reasonable reflection of work); cl. 25A (disclosure of IP, IPE and professionals’ fees to the IPA); cl. 26 (no fee beyond what is disclosed and approved); cl. 27 (disclose all costs).',
        'Authorities: Anurag Nirbhaya v Anuj Maheshwari (exorbitant fee), PNB v Divyajyoti Sponge Iron (lump-sum fee without application of mind); IBBI DC orders suspending IPs for abnormal fees (e.g. two-year suspension with re-training).',
        'Conclusion: Sanjay Garg is liable under the Code of Conduct and can face suspension or cancellation and penalties under s.220.'
      ] }
    ]
  },
  {
    id: 'ibc-15-t06', title: 'Duties in practice: what the courts expect of the IRP/RP',
    key: 'The Supreme Court treats the RP as an administrator and facilitator, not an adjudicator: he examines and confirms that plans comply with s.30(2) but does not decide their legality (ArcelorMittal), needs CoC approval for s.28 matters (Sandeep Khaitan), must explain delays when filing the final forms (V. Nagarajan), and can seek the Adjudicating Authority’s help, including police protection, when promoters obstruct him.',
    body: [
      { type: 'list', items: [
        'ArcelorMittal India v Satish Kumar Gupta (SC, 4 October 2018): the RP only “examines” and “confirms” that each plan conforms to s.30(2); s.30(2)(e) does not empower him to “decide” whether a plan contravenes law; he should attach his due-diligence report to each plan for the CoC.',
        'Sandeep Khaitan v JSVM Plywood (SC, 22 April 2021): the RP has the IRP’s powers (s.23(2)) and must seek prior CoC approval for s.28 matters; IRP/RP decisions must be guided purely by the Code’s object.',
        'V. Nagarajan v SKS Ispat (SC, 22 October 2021): the RP is responsible for timeliness and must file the forms under CIRP reg 40B, explaining delays, when submitting Form H with the successful plan.',
        'Powers to obtain cooperation: s.19 — personnel and promoters must cooperate; the IRP/RP may apply to the AA for directions (s.19(3)); s.70 punishes misconduct during CIRP.',
        'Information rights (CIRP reg 4): access to books held with depositories, professional advisers, information utilities, registries, promoters and directors, and contractual counterparties; personnel must provide information within the time specified.',
        'Records (cl. 16): written contemporaneous records of decisions, reasons and evidence; cl. 17: no private communication with stakeholders.'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 5, q: 'An RP or liquidator faces possible physical assault and non-cooperation from participants. Can he seek police protection through the Adjudicating Authority? Cite a case and explain the AA’s powers.', a: [
        'Punjab National Bank v Mintri Tea Co. (NCLT Kolkata, 2018): the NCLT directed the Superintendent of Police to give adequate protection so the RP could take over management.',
        'The Bench expected the corporate debtor to cooperate fully, failing which action would follow under s.70.',
        'Powers: s.19(2)–(3) (application to the AA for directions where personnel do not cooperate); s.60(5) (AA’s wide jurisdiction over matters in the insolvency); s.34(3)/s.35 for liquidators; NCLT Rules rule 11 (inherent powers).'
      ] }
    ]
  },
  {
    id: 'ibc-15-t07', title: 'Inspection, discipline and penalties (ss.208, 217–220)',
    key: 'An IP must take reasonable care, follow the code, permit inspection and furnish records (s.208); complaints go to the IBBI, which may inspect or investigate, issue a show-cause notice and refer the matter to its Disciplinary Committee, which can suspend or cancel registration, issue directions such as re-training, and impose penalties up to three times the loss caused or gain made, or ₹1 crore where neither can be quantified.',
    body: [
      { type: 'list', items: [
        's.208(1)–(2): functions — taking on assignments as IRP, RP, liquidator, bankruptcy trustee; obligations — reasonable care and diligence, comply with the Code, regulations and IPA bye-laws, allow inspection, submit records, and perform functions as specified.',
        's.217: any aggrieved person may complain to the IBBI against an IP, IPA or IU.',
        's.218: investigation by an investigating authority, which reports within the specified time. s.219: show-cause notice after investigation.',
        's.220: the Disciplinary Committee may suspend or cancel registration, impose monetary penalty, or direct other measures; penalty up to three times the loss caused or unlawful gain made, or up to ₹1 crore where not quantifiable (check s.220(2)–(2A)); it may also order disgorgement and refer offences for prosecution.',
        'IPA level: monitoring, grievance redressal and first-level disciplinary action under its bye-laws, including against AFA holders.',
        'Typical IBBI DC orders: suspension for charging abnormal fees, using stale information, signing term sheets with persons not competent to fix fees; suspension for failing to file Form H explanations; cancellation for misrepresentation in registration.'
      ] }
    ]
  },
  {
    id: 'ibc-15-t08', title: 'Open-book kit: Chapter 15',
    key: 'A one-page finder for IP ethics: regulations, code clauses, numbers and cases.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where the rules are', rows: [
        ['Issue', 'Provision'],
        ['IP and IPA defined', 's.3(19), s.3(20)'],
        ['Registration; functions and obligations', 'ss.207, 208'],
        ['IPAs', 'ss.199–206'],
        ['Complaints; investigation; show cause; DC', 'ss.217–220'],
        ['Ineligibility; fit and proper', 'IP Regs reg 4'],
        ['Qualifications', 'IP Regs reg 5'],
        ['Conditions of registration; code of conduct', 'IP Regs reg 7(2), (2)(h); First Schedule'],
        ['Authorisation for assignment', 'IP Regs reg 7A'],
        ['Independence for IRP/RP', 'CIRP Regs reg 3'],
        ['IRP/RP access to information', 'CIRP Regs reg 4'],
        ['Fees and costs', 'CIRP Regs regs 33, 34, 34B'],
        ['Cooperation and directions', 's.19(2)–(3)'],
        ['Punishment for misconduct in CIRP', 's.70']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Max CIRP assignments at a time', '10'],
        ['Of which, admitted claims > ₹1,000 crore', '≤3'],
        ['Cooling-off after CIRP', '1 year (creditors >10% vote, SRA, CD, related parties)'],
        ['Adviser turnover test for independence', '5% of firm’s gross turnover in last 3 FYs'],
        ['AFA age bar (bye-laws)', '70 years'],
        ['DC penalty', '3× loss or gain; ₹1 crore if not quantifiable']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['RP examines, CoC decides', 'ArcelorMittal v Satish Kumar Gupta (SC 2018)'],
        ['RP runs the show under CoC control', 'Manish Kumar v UoI (SC 2021)'],
        ['RP needs CoC approval for s.28', 'Sandeep Khaitan v JSVM Plywood (SC 2021)'],
        ['RP responsible for timelines; reg 40B', 'V. Nagarajan v SKS Ispat (SC 2021)'],
        ['Too many assignments', 'IDBI Bank v Lanco Infratech (NCLT 2017)'],
        ['Exorbitant fee', 'Anurag Nirbhaya v Anuj Maheshwari (NCLT 2019)'],
        ['Lump-sum fee without application of mind', 'PNB v Divyajyoti Sponge Iron (NCLT 2018)'],
        ['Police protection for RP', 'PNB v Mintri Tea (NCLT Kolkata 2018)']
      ] },
      { type: 'table', label: 'Past questions', title: 'IP ethics in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2024', 'Code of conduct and excessive support-service fees', '10'],
        ['June 2025', 'Police protection for RP / liquidator', '5'],
        ['June 2026', 'Fit and proper criteria for registration', '3']
      ] }
    ]
  }
];
LEARN.ibc['ibc-15'].cases = {};

/* ───────────── Chapter 16 · Group Insolvency ───────────── */
LEARN.ibc['ibc-16'] = [
  {
    id: 'ibc-16-t01', title: 'Why group insolvency matters and where the Code stands',
    key: 'Businesses run through groups of companies whose finances, assets and operations interlock, but the Code treats each corporate debtor separately; apart from sending a debtor and its guarantor to the same NCLT (s.60(2)–(3)), it has no group framework, so tribunals have built procedural and substantive consolidation case by case, while committees have recommended a voluntary, phased domestic framework.',
    body: [
      { type: 'list', items: [
        'Problem: separate CIRPs for interlinked companies lead to conflicting orders, duplicated costs, piecemeal sale of assets that are worth more together, and value shifted between group members.',
        'What the Code has: s.60(2)–(3) (corporate debtor, corporate guarantor and personal guarantor before the same NCLT); avoidance and fraudulent-trading provisions (ss.43–51, 66) that reach intra-group transfers; related-party rules (s.5(24), s.21, s.29A).',
        'Advantages of a group framework: information symmetry; lower costs; value maximisation by selling the business as a whole; lower cost of capital; certainty for stakeholders; saving judicial time.',
        'Challenges: possibly higher cost of capital for groups; framework costs that reduce recovery; unfair capture of value by some stakeholders (e.g. creditors of a weak member gaining at the expense of a strong one).',
        'Two techniques: procedural coordination — separate estates, coordinated administration (joint hearing, common IP, shared information); substantive consolidation — assets and liabilities of members pooled as one estate (exceptional, because it overrides separate legal personality).',
        'Reports: IBBI Working Group on Group Insolvency (report 23 September 2019); Cross Border Insolvency Rules/Regulations Committee (CBIRC) report on group insolvency (December 2021). An IBC amendment to enable a group framework was proposed in 2025 — check whether it has been enacted.'
      ] },
      { type: 'tip', text: 'Open any group-insolvency answer by saying the Code has no group provisions except s.60(2)–(3), then show how tribunals filled the gap (Videocon, Sachet, Amrapali) and what committees recommend. That structure covers the usual “discuss” question.' }
    ]
  },
  {
    id: 'ibc-16-t02', title: 'UNCITRAL Model Law on Enterprise Group Insolvency (2019)',
    key: 'The 2019 UNCITRAL Model Law on Enterprise Group Insolvency promotes cooperation between courts and insolvency representatives across group members and states, a group insolvency solution for all or part of a group developed in a planning proceeding led by a group representative, and cross-border recognition of that solution, while protecting each member’s creditors; India has not adopted it.',
    body: [
      { type: 'list', items: [
        'Objectives: (a) cooperation between courts of this and foreign states; (b) cooperation between insolvency representatives; (c) a group insolvency solution for the whole or part of a group and its recognition in several states; (d) fair and efficient administration protecting all creditors and the debtors; (e) protecting and maximising combined value; (f) rescuing financially troubled groups, protecting investment and jobs; (g) adequate protection of creditors of each participating member.',
        'Key concepts: enterprise group (two or more enterprises interconnected by control or significant ownership); control (capacity to determine, directly or indirectly, operating and financial policies); planning proceeding (a main proceeding in which a group representative develops the group solution); group representative; synthetic proceedings (treating foreign creditors as if a local non-main proceeding had been opened, to avoid opening one).',
        'Relationship: it builds on the 1997 Model Law on Cross-Border Insolvency (single entity) and the 2018 Model Law on Recognition and Enforcement of Insolvency-Related Judgments.',
        'CBIRC (2021): do not adopt the MLEGI now; consider it after single-entity cross-border law is enacted and has been tested.'
      ] }
    ]
  },
  {
    id: 'ibc-16-t03', title: 'Working Group on Group Insolvency (2019)',
    key: 'The IBBI Working Group recommended an enabling, voluntary framework introduced in phases — first procedural coordination of domestic group companies in default plus rules against perverse behaviour, later cross-border group insolvency and substantive consolidation — with cooperation and information sharing mandatory, and a group defined as holding, subsidiary and associate companies plus others the tribunal finds intrinsically linked.',
    body: [
      { type: 'list', items: [
        '(1) Enabling and voluntary; only communication, cooperation and information sharing mandatory for IPs, AAs and CoCs of group companies in CIRP.',
        '(2) Phased: phase 1 — procedural coordination of domestic companies and rules against perverse behaviour; later — cross-border group insolvency and substantive consolidation, based on experience.',
        '(3) “Corporate group” = holding, subsidiary and associate companies under the Companies Act, 2013; the AA may add companies so intrinsically linked as to be part of a group in commercial understanding. Coordination applies only to members in default covered by the Code; perverse-behaviour rules apply to all members, solvent or not.',
        '(4) Elements of procedural coordination: joint application; communication, cooperation and information sharing; a single IP and a single AA; a group creditors’ committee; group coordination proceedings.'
      ] }
    ]
  },
  {
    id: 'ibc-16-t04', title: 'CBIRC report on group insolvency (December 2021)',
    key: 'The CBIRC recommended a voluntary, flexible domestic group framework for companies and LLPs in CIRP or liquidation (not financial service providers or solvent members): a broad definition of group based on control and significant ownership of 26% or more; joint applications; a single NCLT; an optional common IP; an advisory group CoC; mandatory cooperation; and group coordination proceedings with a group coordinator whose group strategy needs 66% approval in each participating CoC — but no statutory substantive consolidation yet.',
    body: [
      { type: 'table', label: 'CBIRC 2021', title: 'Twenty recommendations in brief', rows: [
        ['Theme', 'Recommendation'],
        ['Nature', 'Voluntary, flexible, enabling; phased; domestic first (i)'],
        ['MLEGI', 'Not adopted now (ii)'],
        ['Substantive consolidation', 'Left to case law; exceptional remedy (iii)'],
        ['Definition of group', 'Two or more corporate debtors interconnected by control or significant ownership; companies and LLPs; not FSPs under s.227 (iv)'],
        ['Scope', 'Only members in CIRP or liquidation; not solvent members (v)'],
        ['Joint application', 'Allowed before an NCLT with jurisdiction over any member; separate form per debtor (vii)'],
        ['Single AA', 'All proceedings transferred to the NCLT that first admitted a group member (viii)'],
        ['Common IP', 'May be appointed; must refuse if conflicted (ix)'],
        ['Group CoC (outside coordination)', 'Discretionary; procedural assistance only, no decisions on substantive rights (x)'],
        ['Cooperation', 'Mandatory among CoCs and IPs of group members (xi)'],
        ['Group coordination proceeding', 'Opened by NCLT on application of two or more CoCs (or liquidators); group coordinator appointed (xii)'],
        ['Opt-in / opt-out', 'Voluntary; opt in within 30 days (later with 50% approval of each participating CoC); opt out until group strategy approved (xiii)'],
        ['Group CoC (in coordination)', 'Functions delegated by member CoCs; cannot approve resolution plans (xiv)'],
        ['Group strategy', 'Developed by coordinator; approved by 66% of voting share of each participating CoC; liquidator decides for a member in liquidation; binding once filed (xv–xvi)'],
        ['Termination', 'Strategy implemented; requisite majority approves; or no strategy feasible (xvii)'],
        ['Costs and time', 'Part of each member’s process costs; additional 90 days for CIRP (xviii)'],
        ['Perverse behaviour', 'Existing avoidance and wrongful-trading rules suffice for now (xix)'],
        ['Capacity', 'Capacity building and technology (xx)']
      ] },
      { type: 'list', items: [
        'Control: the right to appoint a majority of directors or key managerial personnel, or to control management or policy decisions, exercisable by a person or persons acting individually or in concert, directly or indirectly, by shareholding, management rights, shareholders’ or voting agreements, articles, LLP agreements or otherwise.',
        'Significant ownership: the right to exercise 26% or more of voting rights.'
      ] },
      { type: 'pyq', session: 'Dec 2024', marks: 6, q: 'MN Ltd holds 51% equity of OP Ltd; OP holds 26% equity of QR Pvt Ltd and 52% of redeemable preference shares of RS Ltd; RS holds 18% equity of MN (no other control); QS Auto LLP holds 26% equity of RS; EF Mauritius Ltd holds 75% of QS Auto LLP and ₹50 crore of RS’s NCDs. Applying the CBIRC definition of “group”, which entities form group companies?', a: [
        'Quote the CBIRC definition: two or more corporate debtors interconnected by control or significant ownership; give the meanings of control and significant ownership (26% or more of voting rights).',
        'Group 1: MN Ltd → OP Ltd (51%, control) → QR Pvt Ltd (26%, significant ownership).',
        'Group 2: EF Mauritius Ltd → QS Auto LLP (75%) → RS Ltd (26%).',
        'Not linking the two: OP’s redeemable preference shares in RS normally carry no voting rights; RS’s 18% in MN is below 26% and gives no control; EF’s NCDs in RS are debt, not ownership. On the facts given, there is no connection between the two groups.'
      ] }
    ]
  },
  {
    id: 'ibc-16-t05', title: 'How Indian tribunals handled groups: the cases',
    key: 'Without statutory rules, the NCLT consolidated the CIRPs of 13 of 15 Videocon companies on a set of factors such as common control, common assets and liabilities, interlaced finance and common creditors; the Principal Bench first sent all Videocon cases to one bench; the NCLAT ordered simultaneous CIRPs under one RP for five Sachet companies building one township; and the Supreme Court dealt with the Amrapali and Jaypee groups as wholes to protect homebuyers.',
    body: [
      { type: 'caselaw', text: 'State Bank of India v Videocon Industries Ltd (NCLT Mumbai, 8 August 2019): the Bench ordered substantive consolidation of 13 of 15 Videocon group companies (leaving out two that were not intertwined), relying on US and UK jurisprudence because the Code was silent. Factors: common control; common directors; common assets; common liabilities; interdependence; interlacing of finance; pooling of resources; co-existence for survival; intricate links; intertwined accounts; inter-looping of debts; singleness of economic units; common financial creditors. A consolidated resolution plan (Twin Star Technologies) was approved by the NCLT on 8 June 2021; it was later challenged before the NCLAT — check its current status.', ref: 'cl-videocon' },
      { type: 'list', items: [
        'Venugopal Dhoot v State Bank of India (NCLT Principal Bench, 24 October 2018): all Videocon group CIRP matters were transferred to one bench to avoid conflicting orders and facilitate hearing; that bench could decide whether to consolidate.',
        'Edelweiss ARC v Sachet Infrastructure (NCLAT, 2019): five companies developing one residential plotted colony as a consortium — group insolvency proceedings were required; simultaneous CIRPs under the same RP, completed together through consolidated resolution plans for total development.',
        'Chitra Sharma v Union of India (SC, 11 September 2017): in Jaypee Infratech’s CIRP, where homebuyers had dealt with both Jaypee Infratech and its parent Jaiprakash Associates (not in CIRP), the Court ordered the parent to deposit ₹2,000 crore.',
        'Bikram Chatterji v Union of India (SC, from 2019): in the Amrapali group’s collapse the Court treated the group as a whole, attaching properties of about forty group companies and freezing bank accounts of companies and directors, and directing completion of projects.'
      ] }
    ]
  },
  {
    id: 'ibc-16-t06', title: 'Group insolvency in other countries',
    key: 'Most insolvency laws also lack a general group regime: US courts order substantive consolidation under their equitable power in s.105(a) of the Bankruptcy Code using factor tests; the EU Insolvency Regulation 2015/848 provides group coordination proceedings and cooperation duties; others rely on joint administration and court-to-court protocols.',
    body: [
      { type: 'table', label: 'Comparison', title: 'Approaches abroad', rows: [
        ['Jurisdiction', 'Approach'],
        ['USA', 'Substantive consolidation under the court’s equitable power (s.105(a) Bankruptcy Code); “factor test” or checklist (Augie/Restivo, Owens Corning); joint administration of related cases (Rule 1015)'],
        ['European Union', 'Recast Insolvency Regulation 2015/848: cooperation and communication among practitioners and courts of group members; optional group coordination proceedings with a coordinator and group plan'],
        ['United Kingdom', 'No statutory group regime; joint appointments, schemes and restructuring plans across group members; pooling only by agreement'],
        ['Australia', 'Statutory pooling in liquidation (Corporations Act ss.571–579) by court order or creditor resolution'],
        ['Others (Austria, Brazil, Canada etc.)', 'Mostly no group concept; coordination case by case; Brazil courts allow procedural and sometimes substantive consolidation in judicial reorganisation']
      ] },
      { type: 'tip', text: 'Compare substantive consolidation with lifting the corporate veil: both disregard separate personality, but consolidation pools whole estates for creditors, while veil-lifting fixes liability on a particular person for fraud or sham. Tribunals cite both strands.' }
    ]
  },
  {
    id: 'ibc-16-t07', title: 'Open-book kit: Chapter 16',
    key: 'A one-page finder for group insolvency: sources, definitions, numbers and cases.',
    body: [
      { type: 'table', label: 'Finder', title: 'Where to look', rows: [
        ['Issue', 'Source'],
        ['Same AA for debtor and guarantors', 's.60(2)–(3)'],
        ['Related party; related-party voting', 's.5(24); s.21(2)'],
        ['Avoidance; fraudulent trading', 'ss.43–51, 66'],
        ['Model law', 'UNCITRAL MLEGI 2019'],
        ['Working Group', 'IBBI WG report, 23 September 2019'],
        ['CBIRC group report', 'December 2021, recommendations i–xx'],
        ['Definition of group (control, significant ownership 26%)', 'CBIRC rec. iv']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Significant ownership', '26% of voting rights'],
        ['Opt-in window to coordination', '30 days; later with 50% of each CoC'],
        ['Group strategy approval', '66% of voting share of each participating CoC'],
        ['Extra time for CIRP', '90 days'],
        ['Videocon consolidation', '13 of 15 companies'],
        ['Jaypee deposit', '₹2,000 crore (Chitra Sharma)'],
        ['Amrapali', 'About 40 group companies attached']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['Substantive consolidation; 13 factors', 'SBI v Videocon Industries (NCLT Mumbai 2019)'],
        ['One bench for group matters', 'Venugopal Dhoot v SBI (NCLT PB 2018)'],
        ['Simultaneous CIRPs, one RP, one plan', 'Edelweiss ARC v Sachet Infrastructure (NCLAT 2019)'],
        ['Parent ordered to deposit for homebuyers', 'Chitra Sharma v UoI (SC 2017)'],
        ['Group treated as a whole for homebuyers', 'Bikram Chatterji v UoI (SC)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Group insolvency in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['Dec 2024', 'Which entities are “group companies” under the CBIRC definition', '6']
      ] }
    ]
  }
];
LEARN.ibc['ibc-16'].cases = {
  'cl-videocon': { title: 'State Bank of India v Videocon Industries Ltd', citation: 'MA 1306/2018 in CP 02/2018, NCLT Mumbai, 8 August 2019', text: 'The Videocon group’s companies had borrowed jointly from a consortium led by SBI, under common loan agreements in which each company was jointly and severally liable and assets were pooled as common security; funds moved freely between them and their accounts were intertwined. When fifteen group companies entered CIRP, the lenders and the RP asked the NCLT to consolidate the processes. With no provision in the Code, the Bench drew on US and UK case law on substantive consolidation and set out the factors that justify it: common control, common directors, common assets and liabilities, inter-dependence, interlacing of finance, pooling of resources, co-existence for survival, intricate links, intertwined accounts, inter-looping of debts, singleness of economic units and common financial creditors. It found these present for 13 companies and ordered their CIRPs consolidated, with one CoC and one resolution process; two companies with separate businesses and creditors (reported as Kail Ltd and Trend Electronics) were left out. The consolidated process produced a plan from Twin Star Technologies that the NCLT approved on 8 June 2021, recovering only a small fraction of claims, which drew criticism and an appeal to the NCLAT — check its current outcome. The case is the leading Indian example of substantive consolidation and shows why committees prefer procedural coordination as the default, keeping consolidation for exceptional cases.' }
};

/* ───────────── Chapter 17 · Cross Border Insolvency ───────────── */
LEARN.ibc['ibc-17'] = [
  {
    id: 'ibc-17-t01', title: 'The cross-border problem and India’s present law (ss.234–235)',
    key: 'When a debtor has assets, creditors or proceedings in more than one country, the questions are which court leads, whether foreign proceedings are recognised and how courts cooperate; India answers only through ss.234–235 of the Code — bilateral agreements the Central Government may make, and letters of request the Adjudicating Authority may send to reciprocating countries — plus the CPC’s rules on foreign judgments, and no such agreement has been notified.',
    body: [
      { type: 'list', items: [
        's.234(1): the Central Government may enter into an agreement with any foreign government to enforce the Code. s.234(2): it may direct by notification that the Code’s application to assets of a corporate debtor or debtor (including a personal guarantor) in a reciprocating country is subject to conditions.',
        's.235(1): if the RP, liquidator or bankruptcy trustee thinks assets are in a country with which reciprocal arrangements exist, he may apply to the AA that evidence or action relating to those assets is needed. s.235(2): the AA may issue a letter of request to a competent court or authority there.',
        'Limits: depends on slow, case-by-case bilateral treaties; no treaty has been notified, so ss.234–235 are largely unused; no provision lets foreign representatives seek recognition in India.',
        'Foreign judgments: s.13 CPC (conclusive unless e.g. not on merits, against natural justice, obtained by fraud) and s.44A CPC (decrees of superior courts of notified reciprocating territories executable as Indian decrees); otherwise a suit on the foreign judgment is needed.',
        'Companies Act, 2013: s.375–378 provide for winding up of unregistered companies, including foreign companies carrying on business in India — a separate route the ILC asked the MCA to review.'
      ] },
      { type: 'tip', text: 'Begin a cross-border answer with “India has not adopted the UNCITRAL Model Law; the Code has only ss.234–235, which depend on bilateral agreements, none notified.” Then discuss Jet Airways and the draft Part Z.' }
    ]
  },
  {
    id: 'ibc-17-t02', title: 'UNCITRAL Model Law on Cross-Border Insolvency (1997): four pillars',
    key: 'The 1997 Model Law, adopted by about sixty States including the US, UK, Singapore, Japan and Australia, rests on four pillars — access for foreign representatives and creditors to local courts, recognition of foreign proceedings as main (where the debtor’s centre of main interests is) or non-main (where it has an establishment), relief following recognition, and cooperation and coordination between courts and practitioners — with a public-policy exception.',
    body: [
      { type: 'table', label: 'Model Law', title: 'The four pillars', rows: [
        ['Pillar', 'Articles', 'What it gives'],
        ['Access', 'Arts 9–14', 'Foreign representative may apply directly to local court and commence or join local proceedings; foreign creditors have the same rights as local creditors to commence and participate'],
        ['Recognition', 'Arts 15–18', 'Simple application with proof; foreign main proceeding (COMI) or foreign non-main proceeding (establishment); presumption that the registered office is the COMI'],
        ['Relief', 'Arts 19–24', 'Interim relief after application; automatic stay and suspension of transfers on recognition of a main proceeding (art 20); discretionary relief for main or non-main (art 21); protection of creditors (art 22); avoidance actions (art 23)'],
        ['Cooperation and coordination', 'Arts 25–32', 'Courts and representatives cooperate directly (protocols, communication); coordination of concurrent proceedings; hotchpot rule so no creditor recovers more than its share (art 32)']
      ] },
      { type: 'list', items: [
        'COMI (centre of main interests): the place where the debtor conducts the administration of its interests on a regular basis and which is ascertainable by third parties; for a company, presumed to be its registered office unless proved otherwise.',
        'Establishment: any place of operations where the debtor carries out a non-transitory economic activity with human means and goods or services.',
        'Public policy (art 6): a court may refuse action manifestly contrary to its public policy.',
        'The Model Law is procedural: it does not unify substantive insolvency law; each state keeps its own priority rules.',
        'Related UNCITRAL texts: Legislative Guide on Insolvency Law (2004; parts on directors’ obligations and groups added later); Model Law on Recognition and Enforcement of Insolvency-Related Judgments (2018); Model Law on Enterprise Group Insolvency (2019); Practice Guide on Cross-Border Insolvency Cooperation (2009).',
        'Purpose (preamble): cooperation between courts; greater legal certainty for trade and investment; fair and efficient administration protecting all creditors and the debtor; protecting and maximising value; rescuing troubled businesses.'
      ] }
    ]
  },
  {
    id: 'ibc-17-t03', title: 'Insolvency Law Committee (2018) and draft Part Z',
    key: 'The Insolvency Law Committee’s report of 16 October 2018 recommended adopting the Model Law as a new Part Z of the Code, initially for corporate debtors only and on a reciprocity basis, with the NCLT as authority, indicative COMI factors by rules, Central Government guidelines on court-to-court cooperation, provisions on concurrent proceedings, and a public-policy carve-out requiring notice to the Central Government; a Cross Border Insolvency Rules/Regulations Committee then drafted rules, but Part Z has not been enacted.',
    body: [
      { type: 'table', label: 'ILC 2018', title: 'Key recommendations for draft Part Z', rows: [
        ['Issue', 'Recommendation'],
        ['Applicability', 'Corporate debtors only, for now (not individuals or firms; financial service providers excluded)'],
        ['Duplicate regimes', 'MCA to study Companies Act provisions on winding up foreign companies'],
        ['Reciprocity', 'Adopt initially on a reciprocity basis; dilute later'],
        ['Access', 'Foreign creditors already have access; Central Government to devise a mechanism for foreign insolvency professionals'],
        ['COMI', 'Recognition as main or non-main; indicative COMI factors (books and records, location of financing etc.) by rules; look-back to prevent COMI shifting (3 months)'],
        ['Relief', 'Automatic relief for main proceedings, discretionary for non-main, aligned with the Code’s moratorium'],
        ['Cooperation', 'AA–foreign court cooperation subject to Central Government guidelines'],
        ['Concurrent proceedings', 'Adopt Model Law provisions'],
        ['Public policy', 'AA may refuse; must issue notice to the Central Government where public policy may be involved; Government may apply directly'],
        ['Forum', 'NCLT (initially selected benches, e.g. the Principal Bench)']
      ] },
      { type: 'list', items: [
        'The Standing Committee on Finance (32nd Report, 2021) urged early adoption of the Model Law.',
        'CBIRC (constituted 2020): recommended rules and regulations for Part Z (2020) and, separately, the group insolvency framework (2021, Chapter 16).',
        'Status: draft Part Z remains unenacted; an IBC amendment proposed in 2025 was reported to enable cross-border insolvency rules — check whether it has been passed and notified.',
        'Advantages the ILC listed: precedence of domestic proceedings and protection of public interest under the Model Law; confidence for foreign investors; flexibility to fit the domestic law; a robust cooperation mechanism.'
      ] }
    ]
  },
  {
    id: 'ibc-17-t04', title: 'Jet Airways: India’s first cross-border insolvency',
    key: 'In Jet Airways the NCLT Mumbai, finding no cross-border regime, declared a parallel Dutch bankruptcy null and void, but the NCLAT allowed the Dutch trustee’s appeal and approved a cross-border insolvency protocol agreed between the Indian RP and the Dutch trustee, recognising India as the centre of main interests and the Dutch case as non-main, so the Indian CIRP led with the Dutch trustee cooperating.',
    body: [
      { type: 'caselaw', text: 'Jet Airways (India) Ltd v State Bank of India (NCLAT, Company Appeal (AT)(Ins) 707 of 2019, 2019): a Dutch court opened bankruptcy proceedings against Jet’s assets in the Netherlands on a creditor’s petition and appointed a trustee before SBI’s s.7 application was admitted in India. The NCLT Mumbai (20 June 2019) held it could not recognise the Dutch proceedings because ss.234–235 were not notified and there was no reciprocal arrangement, and called them null and void. On the Dutch trustee’s appeal, the NCLAT set aside that observation and, with the parties’ agreement, approved a cross-border insolvency protocol modelled on the UNCITRAL Model Law: India was the COMI and the Indian CIRP the main proceeding; the Dutch proceeding was non-main; the Dutch trustee could attend CoC meetings without voting rights and cooperate with the RP; and the two would coordinate the sale of assets. The joint CIRP continued under the Code.', ref: 'cl-jet' },
      { type: 'list', items: [
        'Aftermath: the Jalan–Kalrock plan approved in 2021 was never implemented; the Supreme Court used Article 142 to order Jet’s liquidation on 7 November 2024 (State Bank of India v Consortium of Murari Lal Jalan and Florian Fritsch).',
        'Other example: Videocon, where the consolidated CIRP had to deal with the group’s overseas oil and gas assets, showed the same gap — Indian orders over foreign assets depend on recognition abroad.'
      ] },
      { type: 'pyq', session: 'June 2025', marks: 6, q: 'Violet Corp Ltd was admitted to CIRP on a bank’s s.7 application. Before that, a European court opened bankruptcy proceedings against its overseas assets and appointed a trustee, who asked the NCLT to recognise them and halt the Indian proceedings. The NCLT declared the foreign proceedings null and void. State the NCLT’s reasons and the NCLAT’s decision, citing case law.', a: [
        'Facts mirror Jet Airways (India) Ltd v SBI.',
        'NCLT: ss.234–235 not notified; no reciprocal arrangement or sure legal regime for cross-border insolvency; therefore the Dutch proceeding was null and void.',
        'NCLAT: set aside that part of the order; approved a cross-border insolvency protocol between the Indian RP and the Dutch trustee based on the Model Law; COMI in India (incorporated and primarily operating there) so Indian CIRP is main; Dutch trustee cooperates and may give suggestions to the RP; admission of SBI’s s.7 application not disturbed; joint CIRP continues under the Code.'
      ] }
    ]
  },
  {
    id: 'ibc-17-t05', title: 'Cross-border insolvency abroad: US Chapter 15, EU, UK, Singapore',
    key: 'The US adopted the Model Law as Chapter 15 of its Bankruptcy Code in 2005 (alongside Chapters 7, 9, 11, 12 and 13); the EU uses its own Insolvency Regulation (recast 2015/848) based on COMI with automatic recognition among member states; after Brexit the UK relies on its Cross-Border Insolvency Regulations 2006 and common law; and Singapore adopted the Model Law in 2017 and consolidated its law in the IRDA 2018 (in force 2020).',
    body: [
      { type: 'table', label: 'Comparison', title: 'Regimes abroad', rows: [
        ['Jurisdiction', 'Framework', 'Notes'],
        ['USA', 'Bankruptcy Code (Title 11, 1978); Chapter 15 (2005) adopts the Model Law', 'Chapters: 7 liquidation, 9 municipalities, 11 reorganisation (debtor in possession), 12 family farmers and fishermen, 13 individuals with regular income, 15 ancillary and cross-border; recognition gives automatic stay for main proceedings'],
        ['European Union', 'Regulation (EU) 2015/848 (recast EIR)', 'Main proceedings in COMI state, automatically recognised EU-wide; secondary proceedings where an establishment exists; insolvency registers; group coordination'],
        ['United Kingdom', 'Cross-Border Insolvency Regulations 2006 (Model Law); s.426 Insolvency Act 1986 (Commonwealth countries); common law', 'EIR ceased to apply to proceedings opened after 31 December 2020; UK proceedings no longer automatically recognised in the EU; Gibbs rule (English-law debts discharged only under English law) still applied'],
        ['Singapore', 'Model Law adopted 2017; Insolvency, Restructuring and Dissolution Act 2018 (in force 30 July 2020)', 'SICC handles international insolvency cases; 2022 rules let foreign counsel appear; aims to be a restructuring hub'],
        ['Others', 'Model Law adopted in Japan, Australia, Canada, South Korea, South Africa (not yet in force) and others', 'Recognition commonly requires COMI or establishment']
      ] },
      { type: 'list', items: [
        'EIR five principles: COMI decides jurisdiction for main proceedings; automatic recognition of main proceedings across member states; law of the opening state governs; secondary proceedings limited to local assets; duties of cooperation among practitioners and courts.',
        'Universalism vs territorialism: modified universalism (one main proceeding, recognised abroad, with local protections) is the Model Law’s approach; territorialism (each country handles local assets for local creditors) is India’s current default.'
      ] }
    ]
  },
  {
    id: 'ibc-17-t06', title: 'Effective insolvency law: UNCITRAL Legislative Guide objectives',
    key: 'UNCITRAL’s Legislative Guide lists the key objectives of an effective insolvency law: maximise asset value, treat similar creditors equally, resolve insolvency in a timely, efficient and impartial way, preserve the estate for fair distribution, be transparent and predictable with incentives to share information, recognise existing creditor rights and clear priority rules, and provide a cross-border framework.',
    body: [
      { type: 'list', items: [
        '1. Maximisation of the value of assets (by allowing reorganisation as well as liquidation).',
        '2. Equitable treatment of similarly situated creditors.',
        '3. Timely, efficient and impartial resolution of insolvency.',
        '4. Preservation of the insolvency estate for equitable distribution (stay on creditor actions).',
        '5. A transparent and predictable law with incentives for gathering and dispensing information.',
        '6. Recognition of existing creditor rights and clear rules on ranking of priority claims.',
        '7. A framework for cross-border insolvency (ideally the Model Law).',
        'UNCITRAL: a subsidiary body of the UN General Assembly, established by resolution 2205 (XXI) of 17 December 1966; Working Group V handles insolvency.',
        'Map to the Code: value maximisation and timeliness (Preamble, ss.12, 30); equal treatment (s.30(2), s.53); estate preservation (s.14); information (IUs, information memorandum); priority (s.53); cross-border (ss.234–235, draft Part Z) — the last remains India’s gap.'
      ] }
    ]
  },
  {
    id: 'ibc-17-t07', title: 'Open-book kit: Chapter 17',
    key: 'A one-page finder for cross-border insolvency: sections, Model Law articles, committees and cases.',
    body: [
      { type: 'table', label: 'Finder', title: 'Where to look', rows: [
        ['Issue', 'Source'],
        ['Agreements with foreign countries', 's.234 IBC'],
        ['Letter of request', 's.235 IBC'],
        ['Foreign judgments and decrees', 'ss.13, 44A CPC'],
        ['Winding up foreign/unregistered companies', 'ss.375–378 Companies Act 2013'],
        ['Access', 'Model Law arts 9–14'],
        ['Recognition; COMI presumption', 'arts 15–17; art 16(3)'],
        ['Relief', 'arts 19–24 (art 20 automatic, art 21 discretionary)'],
        ['Cooperation; concurrent proceedings; hotchpot', 'arts 25–32'],
        ['Public policy', 'art 6'],
        ['Draft Part Z', 'ILC report, 16 October 2018'],
        ['US / EU / UK / Singapore', 'Chapter 15 (2005) / Reg 2015/848 / CBIR 2006 / IRDA 2018']
      ] },
      { type: 'table', label: 'Compare', title: 'Main vs non-main proceeding', rows: [
        ['Point', 'Foreign main proceeding', 'Foreign non-main proceeding'],
        ['Where', 'State of debtor’s COMI', 'State where debtor has an establishment'],
        ['Relief on recognition', 'Automatic stay of actions and execution; suspension of right to transfer assets', 'Discretionary relief only'],
        ['Scope', 'All assets (worldwide intent)', 'Assets that should be administered in the non-main proceeding']
      ] },
      { type: 'table', label: 'Case finder', title: 'Cite this for that', rows: [
        ['Issue', 'Case'],
        ['First Indian cross-border protocol; COMI in India', 'Jet Airways v SBI (NCLAT 2019)'],
        ['Article 142 liquidation of Jet', 'SBI v Consortium of Murari Lal Jalan (SC, 7 Nov 2024)'],
        ['Foreign assets in consolidated CIRP', 'SBI v Videocon Industries (NCLT 2019)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Cross-border insolvency in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2025', 'Foreign trustee seeking recognition; NCLT vs NCLAT in Jet Airways', '6']
      ] },
      { type: 'tip', text: 'CRVI Chapter 21 covers the same ground from the restructuring side (s.234, s.235 letter-of-request draft, Videocon). Use either set of notes; the sections and cases match.' }
    ]
  }
];
LEARN.ibc['ibc-17'].cases = {
  'cl-jet': { title: 'Jet Airways (India) Ltd v State Bank of India', citation: 'Company Appeal (AT)(Insolvency) No. 707 of 2019, NCLAT; NCLT Mumbai order of 20 June 2019', text: 'Jet Airways stopped flying in April 2019. On 20 June 2019 the NCLT Mumbai admitted the s.7 application of a consortium led by SBI. Earlier, on 10 May 2019, a court in Noord-Holland had declared Jet bankrupt in the Netherlands on the petition of two European creditors (over unpaid dues for aircraft) and appointed an administrator (trustee), who sought to take part in the Indian proceedings and to have the Dutch case recognised. The NCLT held that ss.234–235 of the Code were not in force for the Netherlands and there was no reciprocal arrangement, so it could not take cognisance of the Dutch order, which it described as a nullity, and it told the RP to ignore it. The Dutch trustee appealed. The NCLAT stayed the NCLT’s directions and encouraged the two practitioners to cooperate; they signed a cross-border insolvency protocol, which the NCLAT approved on 26 September 2019. Drawing on the UNCITRAL Model Law, the protocol recognised India as Jet’s COMI and the Indian CIRP as the main proceeding, treated the Dutch case as non-main, let the Dutch trustee attend CoC meetings without vote, required both to share information and coordinate, and dealt with the Dutch assets (mainly aircraft-related) in a way that maximised value. The case is India’s first cross-border insolvency and shows that, even without enacted Model Law provisions, Indian tribunals can approve protocols by consent. The later CIRP ended badly: the approved Jalan–Kalrock plan was not implemented and the Supreme Court ordered liquidation on 7 November 2024.' }
};
