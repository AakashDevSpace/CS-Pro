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

