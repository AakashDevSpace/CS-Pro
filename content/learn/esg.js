/* content/learn/esg.js — ESG (Environmental, Social and Governance — Principles and Practice).
   Source: ICSI study material, CS Professional. Shape documented in content/learn/index.js. */
LEARN.esg = LEARN.esg || {};

/* ───────────── Chapter 1 · Conceptual Framework of Corporate Governance ───────────── */
LEARN.esg['esg-01'] = [
  {
    id: 'esg-01-t01', title: 'Meaning of corporate governance',
    key: 'Corporate governance is the framework of rules, relationships, systems and processes by which authority is exercised and controlled in a company and those in control are held to account; its pillars are transparency, accountability, fairness and responsibility, and good governance comes from ethics, not from legislation alone.',
    body: [
      { type: 'p', text: 'Corporate governance describes how a company is directed and controlled. One widely used formulation calls it “the framework of rules, relationships, systems and processes within and by which authority is exercised and controlled within corporations”, including “the mechanisms by which companies, and those in control, are held to account”. It covers the processes, customs, policies, laws and institutions that direct how a company acts, and it manages the relationship between the board, management, shareholders and other stakeholders.' },
      { type: 'list', items: [
        'ICSI: “Corporate Governance is the application of best management practices, compliance of law in true letter and spirit and adherence to ethical standards for effective management and distribution of wealth and discharge of social responsibility for sustainable development of all stakeholders.”',
        'Robert (Bob) Tricker, who first used the phrase “corporate governance” in his 1984 book of that name: corporate governance is concerned with the way corporate entities are governed, as distinct from the way business within those companies is managed. It addresses the issues facing the board: its interaction with top management and its relationships with the owners and others interested in the company.',
        'CII, Desirable Corporate Governance: A Code (1998): corporate governance deals with laws, procedures, practices and implicit rules that determine a company’s ability to take informed managerial decisions vis-à-vis its claimants, in particular shareholders, creditors, customers, the State and employees; there is a global consensus that the objective of good governance is maximising long-term shareholder value.',
        'N.R. Narayana Murthy Committee (SEBI, 2003): corporate governance is the acceptance by management of the inalienable rights of shareholders as the true owners of the corporation, and of their own role as trustees on behalf of the shareholders; it is about commitment to values, ethical business conduct and a distinction between personal and corporate funds.'
      ] },
      { type: 'p', text: 'Governance is about steering: deciding where the company goes and how strategic decisions are taken. It is also about accountability, through mechanisms that reduce the principal–agent problem, where those who run the company pursue their own interests at the owners’ expense. Its scope is both institutional (boards, committees, auditors, regulators) and social (culture, trust, ethics).' },
      { type: 'h', text: 'The four pillars' },
      { type: 'list', items: [
        'Transparency: timely, accurate disclosure of material matters, so that outsiders can judge the company.',
        'Accountability: the board answers to shareholders, and management answers to the board, for results and conduct.',
        'Fairness: equitable treatment of all shareholders, majority and minority, and of other stakeholders.',
        'Responsibility: compliance with law in letter and spirit, and conduct that recognises the company’s duties to society.'
      ] },
      { type: 'p', text: 'Mere legislation does not ensure good governance. Good governance flows from ethical business practices, even where there is no law requiring them. A company is judged over the long term by a wide constituency of stakeholders: shareholders, employees, customers, vendors, lenders, government and society, all of whom are affected by how it is governed.' }
    ]
  },
  {
    id: 'esg-01-t02', title: 'Need for and advantages of corporate governance',
    key: 'Good governance improves performance, earns investor trust, opens global and institutional finance, combats corruption, raises valuation and reduces the risk of crises and scandals, because it forces the board to be accountable and the company to disclose.',
    body: [
      { type: 'p', text: 'Corporate governance is integral to a company’s existence: it creates a culture of transparency, accountability and disclosure. The module groups the need for it under eight heads.' },
      { type: 'list', items: [
        'Corporate performance: better structures and processes improve the quality of decisions, encourage succession planning for senior management and support long-term prosperity, reflected in share price or profitability.',
        'Investor trust: investors look for well-governed boards. Clear disclosure on pay governance, pay components, performance goals and the rationale for pay decisions draws investment. Large companies publish their board, committee charters, bylaws and stock ownership guidelines on their investor relations websites.',
        'Access to global markets: international capital flows reward governance that is credible, understood across borders and aligned with accepted principles. Even companies funded at home benefit: domestic investors gain confidence and the cost of capital falls.',
        'Combating corruption: full disclosure of accounting and audit procedures and transparency in transactions leave little room for fraud and malpractice.',
        'Easy finance from institutions: financial intermediaries and institutional investors judge creditworthiness partly on governance; well-governed companies receive higher valuations and easier credit.',
        'Enterprise valuation: management accountability and operational transparency meet investors’ expectations and raise the value of the company.',
        'Reduced risk of crises and scandals: a transparent, accountable system makes the board aware of the risks in a strategy and puts controls in place to monitor them.',
        'Accountability: investors entrust management with their money; timely and regular disclosure keeps the board answerable to them.'
      ] },
      { type: 'h', text: 'Advantages' },
      { type: 'list', items: [
        'It supports corporate success and economic growth.',
        'It maintains investor confidence, so the company can raise capital efficiently.',
        'It has a positive effect on the share price.',
        'It gives owners and managers the right incentives to pursue objectives that serve the shareholders and the company.',
        'It minimises waste, corruption, risk and mismanagement.',
        'It builds the brand.',
        'It ensures the company is run in the best interests of all.',
        'It lowers costs and helps long-term survival and growth.'
      ] },
      { type: 'example', text: 'Two mid-sized manufacturers seek a ₹500 crore term loan. One has an independent audit committee, a functioning vigil mechanism and an unqualified audit report with full related-party disclosures; the other has a promoter-dominated board and a history of delayed filings. The lender prices the first loan lower and asks for fewer covenants: governance has a direct cost-of-capital value.' }
    ]
  },
  {
    id: 'esg-01-t03', title: 'Elements of good corporate governance',
    key: 'Good governance rests on a board with clear powers, the right skills, an open appointment process, induction, independence and well-run meetings, backed by clear law, a sound management environment, a code of conduct, documented strategy, community obligations, good reporting, board evaluation, an effective audit committee and risk management.',
    body: [
      { type: 'p', text: 'The module lists fifteen elements. Together they describe what a well-governed company looks like from the inside.' },
      { type: 'list', items: [
        'Role and powers of the board: the board is the primary interface between the company and its stakeholders and is responsible for value creation. The powers, roles, responsibilities and accountability of the board, the CEO and the chairman must be clearly identified, ideally in a board charter.',
        'Legislation: clear, unambiguous laws; law that needs constant interpretation invites manipulation or misreading.',
        'Management environment: clear objectives, an ethical framework, due process, transparency, sound business planning, risk assessment, the right people with the right skills, clear boundaries of acceptable behaviour, and performance measures.',
        'Board skills: a blend of operational or technical expertise, financial skills, legal skills, and knowledge of government and regulation.',
        'Board appointments: positions filled after an extensive search through a defined, open procedure, with a letter of appointment setting out duties and an orientation programme.',
        'Board induction and training: directors must understand the business, strategy and challenges, and keep up through continuing education.',
        'Board independence: a sufficient number of independent directors, so the board can supervise and challenge management objectively, balanced with non-independent directors who know the business.',
        'Board meetings: regular attendance, thorough preparation, well-planned agendas and papers sent well in advance.',
        'Code of conduct: explicit ethical norms, communicated and understood, with systems to measure adherence.',
        'Strategy setting: a documented long-term strategy with an annual business plan and measurable targets.',
        'Business and community obligations: community service obligations documented and approved by the board, and stakeholders informed of initiatives; CSR is part of management’s role.',
        'Financial and operational reporting: comprehensive, regular, reliable and timely information, with financial and non-financial performance measures, not so detailed as to obscure the key issues.',
        'Monitoring board performance: periodic evaluation of the board and individual directors using key performance indicators and peer review; the Companies Act, 2013 mandates evaluation for specified classes of companies.',
        'Audit committee: liaison with management and the internal and statutory auditors, review of internal control and compliance, and reporting to the board.',
        'Risk management: a clear process of identifying, analysing and treating risks, linked to resourcing, with a risk management plan covering operations, IT, contracting and outsourcing.'
      ] },
      { type: 'p', text: 'South Africa’s King Report summarises the board’s role as a sequence: define the purpose of the company; define the values by which it will perform its daily existence; identify the stakeholders relevant to the company; develop a strategy combining these; and ensure the strategy is implemented.' }
    ]
  },
  {
    id: 'esg-01-t04', title: 'Theories of corporate governance',
    key: 'Agency theory sees managers as agents who may pursue their own interests and need monitoring; shareholder theory treats the company as the shareholders’ property to be run for their wealth; stakeholder theory makes managers accountable to all interest groups; stewardship theory sees managers as trustworthy guardians motivated by the organisation’s goals.',
    body: [
      { type: 'h', text: 'Agency theory' },
      { type: 'p', text: 'The owners (principals) set the company’s objectives but lack the time, knowledge or skill to run it, so they appoint managers as agents. An agent must act in good faith and protect the principal’s interests. In a modern company, shareholding is widely dispersed, and the theory’s central point is that management’s actions may differ from what shareholders need to maximise their return. Dispersed principals cannot counter this without systems of timely disclosure, monitoring and oversight. Corporate governance supplies those systems: independent boards, audit, disclosure and incentive pay aligned with owners’ interests.' },
      { type: 'h', text: 'Shareholder theory' },
      { type: 'p', text: 'The company is the shareholders’ property. They invest for a return and may dispose of their property as they like. The managers’ role is to maximise shareholder wealth; they must exercise due diligence and care, avoid conflicts of interest and keep faith with the shareholders. Over time this narrow role has expanded to overseeing management so that the company complies with legal and ethical standards; directors answer for harm done to the company.' },
      { type: 'h', text: 'Stakeholder theory' },
      { type: 'p', text: 'The company is an input–output model in which creditors, employees, customers, suppliers, the local community and the government all have interests, and the company exists for them, not for shareholders alone. Their interests often conflict, so managers must mediate between them. The theory assumes stakeholders can negotiate and bargain, producing long-term self-interest. Shareholders’ role shrinks; managers are faithful agents of all stakeholders. Section 166(2) of the Companies Act, 2013 reflects this view: a director must act in good faith to promote the objects of the company for the benefit of its members as a whole, and in the best interests of the company, its employees, the shareholders, the community and the protection of the environment.' },
      { type: 'h', text: 'Stewardship theory' },
      { type: 'p', text: 'A steward manages another’s property. Here managers and employees are guardians who safeguard the company’s resources when the owner is absent and do not use them for selfish ends. The theory is value-based and takes a social view of human nature: managers are motivated by the principal’s objectives and behave in a collective, pro-organisational and trustworthy way. It works by identifying values as standards, training for excellence, and giving moral support to fill gaps in values. Where agency theory prescribes control, stewardship theory prescribes empowerment, for example combining the roles of chairman and CEO in a trusted manager.' },
      { type: 'example', text: 'A board debating whether to separate the roles of chairperson and managing director is choosing between theories. The agency view says separate them, so that the leader of the board can monitor the leader of management. The stewardship view says a trusted, committed founder-CEO is best placed to lead both. SEBI’s position, now voluntary, leans towards the agency view.' }
    ]
  },
  {
    id: 'esg-01-t05', title: 'Management versus ownership; majority rule and minority interest',
    key: 'In a company ownership is separated from management: shareholders elect a board to set policy and do not run the business themselves; decisions are taken by majority, and courts generally will not interfere with what the majority may lawfully decide (Foss v. Harbottle), subject to exceptions for illegality, fraud on the minority, oppression and breaches of the constitution.',
    body: [
      { type: 'p', text: 'In theory the shareholders own the company and it should work as they direct. In practice shareholders cannot take part in day-to-day decisions, and most neither know nor want to manage the details. They elect a board of directors to make broad policy, and the board appoints management. The company form deliberately separates ownership from management: owners need not be managers, and managers need not be owners. In small companies the owners usually manage, but even there it is not necessary.' },
      { type: 'p', text: 'This separation is the root of the agency problem (topic 4): the people in control are not the people who bear the economic risk. Governance tools such as independent directors, audit committees, disclosure and shareholder approval of key decisions exist to bridge that gap.' },
      { type: 'h', text: 'Majority rule' },
      { type: 'p', text: 'A company is an artificial person and acts through its board, which is guided by the wishes of the majority, subject to the welfare of the company as a whole. It is a cardinal rule of company law that a majority of the members is prima facie entitled to exercise the company’s powers and control its affairs.' },
      { type: 'caselaw', text: 'Foss v. Harbottle (1843) 2 Hare 461, 67 ER 189: where a wrong is done to the company, the proper plaintiff is the company itself, and the court will not interfere with internal matters that the majority is competent to decide; exceptions cover acts that are illegal or ultra vires, fraud on the minority, breaches of special majority requirements and infringements of members’ personal rights.', ref: 'cl-01' },
      { type: 'h', text: 'Protection of the minority' },
      { type: 'p', text: 'In India the exceptions are largely statutory. Members may apply to the NCLT for relief against oppression and mismanagement (sections 241–244 of the Companies Act, 2013), bring a class action (section 245), and rely on special resolutions, the requirement that interested members abstain from voting on related party transactions, and SEBI’s rules on minority protection in takeovers, delisting and schemes. Detailed treatment belongs to the paper on corporate disputes and remedies.' }
    ]
  },
  {
    id: 'esg-01-t06', title: 'Global ESG milestones, 1972–2004',
    key: 'The ESG agenda grew from the 1972 Stockholm Conference, the Brundtland Report (1987), the IPCC (1988), the Rio Earth Summit and UNEP FI (1992), GRI and the Kyoto Protocol (1997), the OECD Principles and AA1000 (1999), the UN Global Compact and CDP (2000), the Equator Principles (2003) and A4S (2004); the term “ESG” was coined in the 2004 UN Global Compact report “Who Cares Wins”.',
    body: [
      { type: 'p', text: 'Modern ESG thinking grew over about fifty years from environmental diplomacy, accounting reform and investor activism. The early milestones:' },
      { type: 'list', items: [
        '1972, Stockholm: the UN Conference on the Human Environment, the first world conference to make the environment a major issue; it adopted the Stockholm Declaration and an Action Plan for the Human Environment.',
        '1987, Our Common Future: the World Commission on Environment and Development (the Brundtland Commission) proposed long-term strategies for sustainable development and called for a “new charter” to guide the transition.',
        '1988, IPCC: the Intergovernmental Panel on Climate Change, established by UNEP and the World Meteorological Organization and endorsed by the UN General Assembly, to review the science, impacts and response strategies of climate change.',
        '1992, Rio Earth Summit: the UN Conference on Environment and Development showed how social, economic and environmental factors are interdependent; it produced the Rio Declaration, Agenda 21 and the UN Framework Convention on Climate Change (UNFCCC). The UNEP Finance Initiative was founded the same year, the first body to engage the finance sector on sustainability.',
        '1997, Kyoto Protocol and GRI: the Kyoto Protocol operationalised the UNFCCC by committing industrialised countries to emission targets; the Conference of the Parties (COP) is the Convention’s supreme decision-making body. The Global Reporting Initiative was founded in Boston after the Exxon Valdez spill, published the first GRI Guidelines (G1) in 2000, and later G2 (2002), G3 (2006) and G4 (2013), since replaced by the GRI Standards (2016).',
        '1998, IFC: the International Finance Corporation adopted Environmental and Social Safeguard Policies and a Disclosure Policy.',
        '1999, AccountAbility and the OECD: the AA1000 framework (updated as the AA1000 AccountAbility Principles, 2018) guides organisations in identifying, prioritising and responding to sustainability challenges. The OECD Principles of Corporate Governance were issued.',
        '2000, Earth Charter, UN Global Compact and CDP: the Earth Charter, a civil-society declaration launched by Maurice Strong and Mikhail Gorbachev, was completed; the UN Global Compact invited CEOs to commit to universal principles on human rights, labour, environment and anti-corruption; CDP (formerly the Carbon Disclosure Project; the module calls it the Climate Disclosure Project) began its global environmental disclosure system.',
        '2003, Equator Principles: a risk management framework for financial institutions to assess environmental and social risk in projects.',
        '2004, A4S: the Accounting for Sustainability project, set up by the then Prince of Wales to make sustainable decision-making “business as usual”, laid the foundation for the IIRC.'
      ] },
      { type: 'h', text: '“Who Cares Wins” (2004)' },
      { type: 'p', text: 'The term “ESG” was first used in “Who Cares Wins”, a 2004 report of the UN Global Compact developed with the IFC and the Swiss government and endorsed by twenty financial institutions with assets under management of over US$6 trillion. It made recommendations to analysts, asset managers, brokers and others on integrating environmental, social and governance factors into research, analysis and investment. The module attributes the report to the IFC; it was a Global Compact initiative in which the IFC took part.' }
    ]
  },
  {
    id: 'esg-01-t07', title: 'Global ESG milestones, 2005 onwards',
    key: 'Key later milestones are the Kyoto Protocol in force (2005), the UN PRI (2006), ISO 26000 (2010), SASB and the OECD MNE Guidelines update (2011), the Integrated Reporting Framework (2013), the SDGs, Paris Agreement and TCFD (2015), NGFS (2017), the EU Taxonomy (2020), ISO 37000 and the ISSB (2021), with IFRS S1 and S2 issued in 2023.',
    body: [
      { type: 'list', items: [
        '2005, Kyoto Protocol in force: binding only on developed countries under “common but differentiated responsibilities”; it created three market mechanisms: international emissions trading, the Clean Development Mechanism and Joint Implementation.',
        '2006, UN Principles for Responsible Investment: launched by UNEP FI and the UN Global Compact with investors. The IFC replaced its safeguard policies with its Policy and Performance Standards on Social and Environmental Sustainability.',
        '2007–2009: the Climate Disclosure Standards Board (CDSB) was formed; the IFC published its Corporate Governance Methodology (2008); the UN Sustainable Stock Exchanges initiative began (2009).',
        '2010, ISO 26000: guidance (not a certifiable standard) on social responsibility: concepts, principles, core subjects, integration, stakeholder engagement and communication.',
        '2011: the updated OECD Guidelines for Multinational Enterprises (revised again in 2023); the Sustainability Accounting Standards Board (SASB), issuing industry-specific standards; the Corporate Governance Development Framework, signed by the IFC and 28 other development finance institutions.',
        '2012: Rio+20; the IFC’s updated Sustainability Framework; the Sustainable Banking (now Sustainable Banking and Finance) Network.',
        '2013, International <IR> Framework: issued by the International Integrated Reporting Council for reporting financial and ESG performance in a single report.',
        '2014: the Corporate Reporting Dialogue; the EU Non-Financial Reporting Directive, now replaced by the Corporate Sustainability Reporting Directive (adopted December 2022, with application being phased in and simplified).',
        '2015: the 17 Sustainable Development Goals; the Paris Agreement at COP21; the G20/OECD Principles of Corporate Governance; the Task Force on Climate-related Financial Disclosures (TCFD), set up by the Financial Stability Board.',
        '2016–2017: the G20 Green Finance Study Group; the Network for Greening the Financial System (NGFS), formed by eight central banks at the One Planet Summit in December 2017.',
        '2018–2020: the ASEAN Sustainability Bond Standards; the IFC’s updated governance methodology (with a parameter on stakeholder engagement); the Business Roundtable’s 2019 statement redefining the purpose of a corporation to serve all stakeholders; the EU Taxonomy for sustainable activities (2020); IOSCO’s work on sustainability disclosure.',
        '2021: the G20 Sustainable Finance Working Group; ISO 37000, guidance on the governance of organisations; the IFRS Foundation’s announcement at COP26 in Glasgow of the International Sustainability Standards Board (ISSB).'
      ] },
      { type: 'h', text: 'After the module' },
      { type: 'p', text: 'The ISSB issued its first two standards in June 2023: IFRS S1 (general requirements for sustainability-related financial disclosures) and IFRS S2 (climate-related disclosures), building on TCFD and SASB; the TCFD was disbanded once its work passed to the ISSB, and the CDSB and the Value Reporting Foundation (IIRC and SASB) were consolidated into the IFRS Foundation in 2022. The module calls COP27 (Sharm el-Sheikh, 2022) “the last COP”; COP28 (Dubai, 2023), COP29 (Baku, 2024) and COP30 (Belém, 2025) have since been held. The US SEC adopted a scaled-down climate disclosure rule in March 2024, without the proposed Scope 3 requirement, but it was stayed by litigation and in 2025 the SEC stopped defending it.' }
    ]
  },
  {
    id: 'esg-01-t08', title: 'Governance in the Indian ethos',
    key: 'Indian scriptures anticipated modern governance: the Ramayana’s Rama Rajya, Vidura Niti, the Shanti Parva’s duties of the ruler, the Gita’s emphasis on dharma and duty, and Kautilya’s Arthashastra, whose king is a servant of the State and whose fourfold duty (raksha, vriddhi, palana, yogakshema) maps onto risk management, value creation, compliance and CSR.',
    body: [
      { type: 'p', text: 'India’s governance tradition is ancient. The Vedas, Manu Smriti, the Upanishads, the Arthashastra and the epics all stress ethics practised from within, by the individual, the king and the kingdom. Post-independence practice has also drawn on developed economies, but the ethical roots are Indian.' },
      { type: 'list', items: [
        'Ramayana: Rama Rajya is the model of good governance. Its principles include no inequality between rich and poor; an environment of mutual trust without jealousy or malice; commitment to duty; education for all, man or woman; and the good health of all.',
        'Vidura Niti: the counsel of Vidura (“skilled, intelligent and wise”) to King Dhritarashtra before the Kurukshetra war; principles of statecraft that apply equally to daily life and governance.',
        'Shanti Parva of the Mahabharata: Bhishma’s instructions to Yudhishthira on the duties of a ruler. It has three sub-parvas: Raja Dharma (duties of the king and governance), Apad Dharma (conduct in adversity) and Moksha Dharma. The ruler must rule by dharma, live simply, not use power for luxury, and promote the welfare of all without injuring any group.',
        'Bhagavad Gita: the emphasis is dharma, meaning righteousness and accountability to self, family, organisation and society. Public interest comes before private interest; one must uphold dharma regardless of conflict of interest (sva-dharma); and the path of dharma must be transparent.',
        'Kautilya’s Arthashastra: a treatise on statecraft, economics, law, ethics, markets, diplomacy and the duties of the king. The king is a servant of the State; leaders should be responsive, accountable and removable; there must be strict ethical guidelines and a code of conduct; stakeholders matter; and administration must be effective. If rulers are responsive, accountable, removable and recallable, there is stability.'
      ] },
      { type: 'h', text: 'Kautilya’s fourfold duty of the king' },
      { type: 'p', text: 'Substitute the corporation for the State, the board or CEO for the king, and the shareholders for the subjects, and the Arthashastra describes corporate governance: public good ahead of private good, and the company’s resources not to be used for personal benefit.' },
      { type: 'list', items: [
        'Raksha (protection): risk management.',
        'Vriddhi (growth): stakeholder value enhancement.',
        'Palana (maintenance): compliance with the law in letter and spirit.',
        'Yogakshema (well-being, a social security system): corporate social responsibility.'
      ] }
    ]
  },
  {
    id: 'esg-01-t09', title: 'Theories of business ethics',
    key: 'Teleological (consequentialist) theories judge an action by its results, as in Bentham’s principle of utility and Mill’s utilitarianism (act and rule); deontological theories judge it by duty, so some acts such as bribery are wrong whatever their consequences, as in W.D. Ross’s seven prima facie duties.',
    body: [
      { type: 'h', text: 'Teleological theories' },
      { type: 'p', text: '“Teleological” comes from the Greek telos, an end. The rightness of an action is determined solely by its consequences: an action is ethical if it produces the greatest possible balance of good over evil. In classical utilitarianism, pleasure is good and pain is evil; more broadly, the good is human well-being.' },
      { type: 'list', items: [
        'Jeremy Bentham (1748–1832), the principle of utility: approve or disapprove of every action according to its tendency to increase or reduce the happiness of the party whose interest is in question. He proposed a “hedonistic calculus” to measure pleasure and pain. Critics say pleasure cannot be quantified and is not the whole of well-being; on his principle a satisfied pig would be better off than a dissatisfied Socrates.',
        'John Stuart Mill (1806–1873), utilitarianism: pleasures differ in quality as well as quantity. “It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.”',
        'Act utilitarianism: an action is right if it produces the greatest balance of pleasure over pain for everyone; telling a lie could be right if its consequences are best. It is simple but morally loose.',
        'Rule utilitarianism: an action is right if it conforms to generally accepted rules that produce the greatest balance of pleasure over pain. It is morally sounder and avoids calculating each action’s consequences.'
      ] },
      { type: 'p', text: 'Utilitarianism has four elements: consequentialism (rightness depends only on consequences), hedonism (pleasure alone is good), maximisation (the right act creates the greatest net pleasure) and universalism (everyone’s consequences count alike).' },
      { type: 'h', text: 'Deontological theories' },
      { type: 'p', text: '“Deontological” comes from the Greek deon, duty. Certain actions are right or wrong by their nature or the rules behind them, not by their benefits. Bribery is wrong whatever its consequences. The Golden Rule, “do unto others as you would have them do unto you”, appeals to human dignity. W.D. Ross listed prima facie duties:' },
      { type: 'list', items: [
        'Fidelity: keep promises and tell the truth.',
        'Reparation: compensate those we have wrongfully injured.',
        'Gratitude: return favours.',
        'Justice: distribute goods according to merit.',
        'Beneficence: improve the condition of others.',
        'Self-improvement: improve our own virtue and intelligence.',
        'Non-maleficence: avoid injuring others.'
      ] },
      { type: 'example', text: 'A sales head argues that paying a ₹5 lakh “facilitation fee” to a municipal official will save a ₹50 crore project and 400 jobs. An act utilitarian might accept it on the numbers; a rule utilitarian would ask what happens if every company followed that rule; a deontologist rejects it outright because bribery is wrong in itself. The Prevention of Corruption Act, 1988 (which, since 2018, makes a commercial organisation liable for bribes given on its behalf) and a company’s anti-bribery code take the deontological view.' }
    ]
  },
  {
    id: 'esg-01-t10', title: 'Indian corporate governance: 1998 to 2009',
    key: 'Indian governance reform began with the CII Code (1998), the Kumar Mangalam Birla Committee (1999) that led to Clause 49 of the Listing Agreement (2000), the Naresh Chandra Committee on auditor independence (2002), the Narayana Murthy Committee that revised Clause 49 (2003), the J.J. Irani Committee on company law (2004–05) and the MCA’s Voluntary Guidelines (2009).',
    body: [
      { type: 'p', text: 'Liberalisation from 1991 exposed Indian companies to global capital, and the UK’s Cadbury Report sparked interest in governance codes. Industry bodies and SEBI responded with a series of committees.' },
      { type: 'list', items: [
        '1998, CII, Desirable Corporate Governance: A Code: the first institutional initiative in Indian industry; a voluntary code for private and public sector companies, banks and financial institutions, released in April 1998.',
        '1999, Kumar Mangalam Birla Committee (SEBI, set up on 7 May 1999): the first formal, comprehensive code of governance for Indian listed companies. Its recommendations became Clause 49 of the Listing Agreement in 2000 (board composition, audit committee, remuneration disclosure, management discussion and analysis, and a governance report).',
        '2000, Task Force on Corporate Excellence through Governance: set up by a Department of Company Affairs study group under Dr P.L. Sanjeev Reddy to make excellence sustainable; it recommended raising standards for all companies and a Centre for Corporate Excellence.',
        '2002, Naresh Chandra Committee: after Enron (2001), WorldCom and others, and the US Sarbanes-Oxley Act, the Government asked it to examine the auditor–client relationship and the role of independent directors; it recommended auditor rotation, restrictions on non-audit services and CEO/CFO certification.',
        '2003, N.R. Narayana Murthy Committee (SEBI): reviewed compliance with Clause 49, which had become a box-ticking exercise, and recommended a revised Clause 49: stronger audit committees, whistle-blower mechanisms, risk management, and a definition of independence.',
        '2004–05, Dr J.J. Irani Committee: advised on a simplified, compact Companies Act with international best practice, legal backing for governance, a Stakeholders’ Relationship Committee, and statutory duties of directors with civil consequences. Its work fed into the Companies Act, 2013.',
        '2009, CII Task Force on Corporate Governance: voluntary recommendations for industry after the Satyam fraud.',
        '2009, Corporate Governance Voluntary Guidelines (MCA): drawn from industry recommendations; urged the “triple bottom line” approach, harmonising financial performance with society, environment and stakeholders.'
      ] },
      { type: 'example', text: 'The sequence shows a pattern: a crisis abroad or at home (the BCCI and Maxwell cases for Cadbury, Enron for Naresh Chandra and SOX, Satyam for the 2009 guidelines and the 2013 Act) produces a committee, whose recommendations move from voluntary code to listing condition to statute. The company secretary’s job is to see the next step coming.' }
    ]
  },
  {
    id: 'esg-01-t11', title: 'Indian corporate governance: 2010 to the present',
    key: 'The NASSCOM recommendations (2010), the Adi Godrej policy document with 17 guiding principles (2012), the Companies Act, 2013, the SEBI LODR Regulations, 2015, the Uday Kotak Committee (2017), the NGRBC with nine principles (2019), the CII Code (2020) and the BRR committee that led to SEBI’s Business Responsibility and Sustainability Report (BRSR) have shaped the current framework.',
    body: [
      { type: 'list', items: [
        '2010, NASSCOM: recommendations of its Corporate Governance and Ethics Committee, focused on stakeholders.',
        '2012, Policy Document on Corporate Governance (MCA): a committee under Adi Godrej, with the President of ICSI as member secretary, synthesised existing guidelines and international trends into 17 Guiding Principles of Corporate Governance.',
        '2013, Companies Act: a major overhaul of governance norms: independent directors and their code (Schedule IV), board evaluation, committees, CSR, related party transactions, secretarial audit, class actions and the NCLT. It has been amended in 2015, 2017, 2019 and 2020.',
        '2015, SEBI (Listing Obligations and Disclosure Requirements) Regulations: consolidated the listing agreements and aligned them with the Companies Act; Chapter IV sets out governance obligations of listed entities.',
        '2017, Uday Kotak Committee (SEBI, formed June 2017, reported October 2017): eleven chapters covering board composition, independent directors, committees, group companies, related party transactions, disclosures, audit, investor participation, public sector enterprises, a leniency mechanism and SEBI’s capacity. On 27 March 2018 SEBI accepted many recommendations: enhanced disclosures (fund utilisation, auditor credentials and resignation reasons, director skills, RPTs, quarterly consolidated results), board strength and diversity, higher quorum, a cap on directorships, wider independence criteria, stronger committees, obligations regarding subsidiaries, and secretarial audit for listed entities and their material unlisted subsidiaries.',
        '2019, National Guidelines on Responsible Business Conduct (MCA): replacing the 2011 National Voluntary Guidelines; for all businesses in India, including foreign MNCs.',
        '2020, CII Code on Integrity and Transparency in Governance and Responsible Code of Conduct: fifteen recommendations including integrity and ethics, high-performing boards, independent and women directors, safe harbours for independent directors, risk management, succession planning, audit quality, vigil mechanism, investor activism, and start-ups and MSMEs.',
        '2020, Report of the Committee on Business Responsibility Reporting: proposed BRR formats for listed and unlisted companies based on the NGRBC, the SDGs and global frameworks; quantitative and qualitative, machine readable, and integrated with MCA21.'
      ] },
      { type: 'h', text: 'The nine NGRBC principles' },
      { type: 'list', items: [
        'Conduct and govern with integrity in a manner that is ethical, transparent and accountable.',
        'Provide goods and services in a sustainable and safe manner.',
        'Respect and promote the well-being of all employees, including those in the value chain.',
        'Respect the interests of, and be responsive to, all stakeholders.',
        'Respect and promote human rights.',
        'Respect, protect and restore the environment.',
        'Engage in public and regulatory policy responsibly and transparently.',
        'Promote inclusive growth and equitable development.',
        'Engage with and provide value to consumers responsibly.'
      ] },
      { type: 'p', text: 'Later developments: SEBI replaced the Business Responsibility Report with the Business Responsibility and Sustainability Report (BRSR) by circular of May 2021, mandatory for the top 1,000 listed companies by market capitalisation from 2022–23, and introduced BRSR Core, a set of assured key indicators, with value-chain disclosures, phased in from 2023–24. The Kotak recommendation to separate the chairperson and MD/CEO was first deferred and then, in February 2022, made voluntary.' }
    ]
  },
  {
    id: 'esg-01-t12', title: 'Governance in the USA: SOX and the stock exchanges',
    key: 'US governance combines State company law, federal securities law (the 1933 and 1934 Acts enforced by the SEC), the Sarbanes-Oxley Act, 2002 (CEO/CFO certification in s.302, internal control reports and auditor attestation in s.404, the PCAOB, whistleblower protection, criminal penalties) and listing standards such as NYSE Section 303A.',
    body: [
      { type: 'p', text: 'Post-war growth in the USA drew attention to how corporations were run. In the 1970s the SEC pressed for governance reform, and in 1976 the term “corporate governance” first appeared in the Federal Register.' },
      { type: 'list', items: [
        '1977, Foreign Corrupt Practices Act: required companies to establish and maintain systems of internal accounting control (the module dates it 1979).',
        '1985–87, Treadway Commission: the National Commission on Fraudulent Financial Reporting stressed the control environment, independent boards and committees, and internal audit; its sponsoring organisations formed COSO.',
        '1992, COSO Internal Control – Integrated Framework (updated in 2013): the standard framework for assessing internal control.',
        '2002, Sarbanes-Oxley Act: after Enron, WorldCom and Tyco; overhauled auditor independence, conflicts, corporate responsibility and disclosure, with severe penalties.',
        '2010, Dodd-Frank Wall Street Reform and Consumer Protection Act: strict regulation of banks and lenders after the 2008 crisis, new agencies, “say on pay” votes and clawbacks.'
      ] },
      { type: 'h', text: 'Key SOX sections' },
      { type: 'list', items: [
        '302, corporate responsibility for financial reports: the CEO and CFO certify that they have reviewed the report, that it contains no misstatement, that it presents fairly, that they are responsible for internal controls, and that they have disclosed deficiencies, fraud and material changes in controls.',
        '401, disclosures in periodic reports: accurate statements including material off-balance sheet arrangements.',
        '404, management assessment of internal controls: an internal control report in the annual report, with the external auditor attesting to management’s assessment.',
        '409, real-time issuer disclosure of material changes in financial condition or operations.',
        '802, criminal penalties for altering documents in an investigation, audit or bankruptcy.',
        '806, whistleblower protection for employees of listed companies.',
        '906, criminal penalties for certifying a misleading report: up to US$5 million and 20 years for wilful violations.'
      ] },
      { type: 'p', text: 'SOX also created the Public Company Accounting Oversight Board (PCAOB) to oversee auditors of public companies.' },
      { type: 'h', text: 'NYSE Section 303A' },
      { type: 'p', text: 'NYSE-listed companies must meet the governance standards in Section 303A: a majority of independent directors, independent nominating, compensation and audit committees, executive sessions of non-management directors, governance guidelines, a code of conduct and an internal audit function. Exemptions are calibrated: a controlled company (over 50% of voting power held by one person, group or company) need not comply with 303A.01, .04 and .05 (majority-independent board, nominating and compensation committees) but must disclose that it relies on the exemption; limited partnerships and companies in bankruptcy have similar relief; registered funds and foreign private issuers follow mainly the audit committee rules (Rule 10A-3 under the Exchange Act) and may follow home-country practice, disclosing the differences.' }
    ]
  },
  {
    id: 'esg-01-t13', title: 'Governance in the UK: from Cadbury to the UK Code',
    key: 'UK governance developed through the Cadbury Report (1992, “comply or explain”, separate chairman and CEO, audit committees), Greenbury (1995, remuneration), Hampel (1998) and the Combined Code, Turnbull (1999, internal control), Higgs and Smith (2003), Walker (2009) and the UK Corporate Governance Code (2018, replaced by the 2024 Code from 2025), alongside the UK Stewardship Code for investors.',
    body: [
      { type: 'list', items: [
        '1992, Cadbury Report: set up in May 1991 by the Financial Reporting Council, the London Stock Exchange and the accountancy profession after the BCCI and Maxwell scandals. Its Code of Best Practice was incorporated into the LSE Listing Rules on a “comply or explain” basis. Key recommendations: separate the roles of chairman and CEO; at least three non-executive directors, two of them independent; an audit committee of non-executive directors.',
        '1995, Greenbury Report: on directors’ remuneration, set up by the Confederation of British Industry: a remuneration committee of non-executive directors, which determines executive pay and policy; fuller disclosure to shareholders; pay linked more explicitly to performance.',
        '1998, Hampel Report and the Combined Code: reviewed Cadbury and Greenbury; made the board responsible for a sound system of internal control and all aspects of risk; the chairman as leader of the non-executives; institutional investors to make considered use of their votes; full disclosure of remuneration including pensions.',
        '1999, Turnbull Report: guidance to directors on internal control and risk management under the Combined Code.',
        '2001, Myners Review of institutional investment: identified distortions in institutional investment decision-making.',
        '2003, Higgs, Smith and Tyson: Higgs on non-executive directors (at least half the board, excluding the chair, independent non-executives; a senior independent director; non-executives to meet alone at least once a year); Smith on audit committees; Tyson on recruiting and developing non-executives.',
        '2009, Walker Review: governance of banks and financial institutions after the 2008 crisis: board-level risk oversight, skills, remuneration incentives and institutional shareholder engagement.',
        '2011, Sharman Inquiry: going concern and liquidity risk.',
        '2018, UK Corporate Governance Code: after the 2016 Green Paper on executive pay and stakeholder voice; published 16 July 2018 for periods from 1 January 2019, with the Guidance on Board Effectiveness.'
      ] },
      { type: 'h', text: 'The 2018 Code’s principles' },
      { type: 'list', items: [
        'Board leadership and company purpose (A–E): an effective, entrepreneurial board promoting long-term sustainable success; purpose, values, strategy and culture aligned; resources and controls; engagement with shareholders and stakeholders; workforce policies consistent with values and a route for concerns.',
        'Division of responsibilities (F–I): the chair leads the board; a balance of executive and independent non-executive directors so that no individual dominates; non-executives with time to challenge and hold management to account; the board, supported by the company secretary, has the policies, processes, information, time and resources it needs.',
        'Composition, succession and evaluation (J–L): formal, rigorous and transparent appointments on merit that promote diversity; refreshed skills; annual evaluation.',
        'Audit, risk and internal control (M–O): independence of internal and external audit; a fair, balanced and understandable assessment; risk procedures and principal risks.',
        'Remuneration (P–R): pay aligned to purpose, values and long-term strategy; a formal procedure in which no director decides his own pay; independent judgement on outcomes.'
      ] },
      { type: 'p', text: 'Updates: the FRC issued a revised UK Corporate Governance Code in January 2024, applying from 1 January 2025, with a new board declaration on the effectiveness of material internal controls (Provision 29) from 1 January 2026. The UK Stewardship Code 2020 (12 “apply and explain” principles for asset owners and managers and 6 for service providers) has been revised as the Stewardship Code 2026, effective from 1 January 2026. Stewardship is the responsible allocation, management and oversight of capital to create long-term value for clients and beneficiaries.' }
    ]
  },
  {
    id: 'esg-01-t14', title: 'Codes in other jurisdictions',
    key: 'Australia’s ASX Principles (4th ed., 2019) work on “if not, why not” with 8 principles; Singapore’s 2018 Code has 13 mandatory principles with comply-or-explain provisions and a nine-year limit on independence; South Africa’s King IV (2016) requires “apply and explain” across 17 principles; Finland (2020) and Italy (2020) apply comply-or-explain; Japan’s Stewardship Code sets principles for institutional investors.',
    body: [
      { type: 'h', text: 'Australia: ASX Corporate Governance Principles and Recommendations' },
      { type: 'p', text: 'Issued by the ASX Corporate Governance Council (convened 2002); first edition 2003, fourth edition 2019 in force from 1 January 2020, prompted by concerns about culture, values and trust. They are not mandatory: the “if not, why not” approach requires a listed entity to explain where it does not follow a recommendation. Eight principles: lay solid foundations for management and oversight; structure the board to be effective and add value; instil a culture of acting lawfully, ethically and responsibly; safeguard the integrity of corporate reports; make timely and balanced disclosure; respect the rights of security holders; recognise and manage risk; remunerate fairly and responsibly. They are supported by 35 general recommendations and 3 for limited cases.' },
      { type: 'h', text: 'Singapore: Code of Corporate Governance, 2018' },
      { type: 'p', text: 'First effective in 2003. The 2018 Code makes compliance with its 13 Principles mandatory, with Provisions on a comply-or-explain basis and voluntary Practice Guidance. Notable changes: from 1 January 2022, a nine-year limit for independent directors, beyond which continuation needs a two-tier vote (all shareholders, and shareholders excluding directors, the CEO and their associates); a majority-independent board where the chair is not independent, and a majority of non-executive directors in all cases; disclosure of director selection criteria; a 5% threshold for substantial shareholders; remuneration disclosure for each director and the CEO, and in bands for the top five key management personnel; annual meetings of the audit committee with auditors without management; unbundled resolutions; and stakeholder engagement. (Singapore later moved the nine-year limit into the SGX Listing Rules.)' },
      { type: 'h', text: 'South Africa: King IV (2016)' },
      { type: 'p', text: 'The King Committee, chaired by former judge Mervyn King, issued King I (1994), II (2002), III (2009) and IV (2016). King IV moved from “apply or explain” to “apply and explain”: application of the principles is assumed, and the organisation explains the practices it has adopted and how they achieve the principle. It is voluntary unless law or the JSE Listings Requirements make it binding, and is meant for all organisations, with sector supplements. Its 17 principles cover leadership, ethics and corporate citizenship; strategy, performance and reporting; governing structures and delegation; governance functional areas (risk, technology and information, compliance, remuneration, assurance); and stakeholder relationships, including responsible investment by institutional investors. A King V Code was issued in 2025 to succeed King IV.' },
      { type: 'h', text: 'Finland, Italy and Japan' },
      { type: 'list', items: [
        'Finnish Corporate Governance Code 2020: in force from 1 January 2020, comply or explain; aligned with the EU Shareholder Rights Directive: a remuneration policy and remuneration report for governing bodies, related party transactions, and disclosure of which directors are independent of the company and of significant shareholders, with reasons.',
        'Italian Corporate Governance Code (January 2020): voluntary for companies listed on Borsa Italiana’s main market, applied from the first financial year after 31 December 2020; six articles of principles and recommendations; substance over form, comply or explain, proportionality (lighter rules for smaller companies and those with concentrated ownership); any deviation must be explained in the governance report.',
        'Japan’s Stewardship Code (Principles for Responsible Institutional Investors): asset managers and asset owners should enhance medium- to long-term returns through constructive engagement with investee companies, considering sustainability including ESG; stewardship is more than voting; service providers such as proxy advisors also have roles.'
      ] }
    ]
  },
  {
    id: 'esg-01-t15', title: 'The G20/OECD Principles of Corporate Governance',
    key: 'The OECD Principles (1999, revised 2004, endorsed by the G20 in 2015 and revised again in 2023) are the international benchmark: an effective framework; shareholders’ rights and equitable treatment; institutional investors and markets; disclosure and transparency; board responsibilities; and, since 2023, sustainability and resilience (absorbing the earlier stakeholders chapter).',
    body: [
      { type: 'p', text: 'Good governance is not an end in itself; it is a means to market confidence and business integrity, which companies need to raise long-term equity capital. The OECD first issued its Principles in 1999 and updated them in 2004. At the G20’s request they were revised in 2015, adopted by the OECD Council on 8 July 2015 and endorsed at the G20 Leaders’ Summit in November 2015 as the G20/OECD Principles. They define corporate governance as “a set of relationships between a company’s management, its board, its shareholders and other stakeholders”, providing the structure through which objectives are set, attained and monitored.' },
      { type: 'h', text: 'The 2015 chapters (as in the module)' },
      { type: 'list', items: [
        'I. Ensuring the basis for an effective framework: transparent and fair markets, efficient allocation of resources, rule of law, clear division of responsibilities among authorities, regulators with authority, integrity and resources, and cross-border cooperation.',
        'II. Rights and equitable treatment of shareholders and key ownership functions: basic rights (secure registration, transfer, information, participation and voting, electing and removing directors, sharing in profits); approval of fundamental changes; effective participation in meetings, including questions, agenda items and voting in absentia; equal treatment within a class and disclosure of control-enhancing structures; approval of related party transactions with conflicts managed; protection of minorities from abusive self-dealing; an efficient market for corporate control without anti-takeover devices that shield management.',
        'III. Institutional investors, stock markets and other intermediaries: disclosure of voting policies and conflicts; custodians to vote as beneficial owners direct; proxy advisors and analysts to manage conflicts; insider trading and manipulation prohibited; fair price discovery.',
        'IV. Role of stakeholders: respect rights established by law or agreement; effective redress; employee participation; access to information; whistle-blowing without reprisal; an effective insolvency framework.',
        'V. Disclosure and transparency: financial and operating results, objectives and non-financial information, major ownership, remuneration, board members, related party transactions, risk factors, employee and stakeholder issues, and governance structures; high-quality standards; an independent annual audit with auditors accountable to shareholders; fair channels of dissemination.',
        'VI. Responsibilities of the board: act on a fully informed basis, in good faith, with due diligence and care, in the interests of the company and shareholders; treat shareholder groups fairly; apply high ethical standards; review strategy, risk, budgets and capital expenditure; select and replace executives and plan succession; align pay with long-term interests; run a transparent nomination process; manage conflicts; ensure the integrity of accounting and controls; oversee disclosure; exercise independent judgement through independent directors and committees; evaluate itself; and receive timely information.'
      ] },
      { type: 'h', text: 'The 2023 revision' },
      { type: 'p', text: 'The Principles were revised again and endorsed by the G20 in September 2023. The six chapters are now: the basis for an effective framework; rights and equitable treatment of shareholders; institutional investors, stock markets and other intermediaries; disclosure and transparency; responsibilities of the board; and a new chapter on sustainability and resilience, which covers sustainability-related disclosure, dialogue with shareholders and stakeholders on sustainability, and the board’s oversight of climate and other sustainability risks. Stakeholder rights now sit in that chapter. The OECD now has 38 members (the module says 36); its Corporate Governance Factbook compares frameworks across about 50 jurisdictions, including India.' }
    ]
  },
  {
    id: 'esg-01-t16', title: 'Global corporate governance forums',
    key: 'Governance standards are promoted by bodies such as the OECD, India’s National Foundation for Corporate Governance (2003), the UK Institute of Directors (1903), the Commonwealth Association of Corporate Governance (1998), the International Corporate Governance Network (1995, of which ICSI is a member), the European Corporate Governance Institute (2002), the Conference Board (1916), the Asian Corporate Governance Association (1999), the Corporate Secretaries International Association (2010) and the IIRC (2010).',
    body: [
      { type: 'list', items: [
        'National Foundation for Corporate Governance (NFCG): set up by the MCA in 2003 with CII, ICSI and ICAI; the Institute of Cost Accountants and NSE joined in 2010 and the Indian Institute of Corporate Affairs in 2013. Its mission is to foster a culture of good governance and voluntary compliance, and to build capacity in emerging areas.',
        'Institute of Directors (IoD), UK: founded 1903; promotes high standards of skill, competence and integrity among directors, research in governance, and the interests of business.',
        'Commonwealth Association of Corporate Governance (CACG): founded April 1998 to promote good governance standards across the Commonwealth and the institutions that teach them.',
        'International Corporate Governance Network (ICGN): founded 1995, an investor-led body promoting standards of governance and investor stewardship through its Global Governance Principles and Global Stewardship Principles. ICSI is a member and India’s country correspondent.',
        'European Corporate Governance Institute (ECGI): founded 2002, a scientific non-profit association that commissions and disseminates research and brings academics, legislators and practitioners together.',
        'Conference Board: founded 1916 in the USA, an independent business membership and research association; its Directors’ Institute provides governance education for directors.',
        'Asian Corporate Governance Association (ACGA): founded 1999 in Hong Kong; research across 12 Asia-Pacific markets, advocacy with regulators and investors, and education.',
        'Corporate Secretaries International Association (CSIA): registered in Geneva, founded 23 March 2010, a federation of national bodies of governance professionals; it issued “Twenty Practical Steps to Better Corporate Governance”.',
        'International Integrated Reporting Council (IIRC): established 2010 to make integrated reporting and thinking the norm; it published the International <IR> Framework (2013, revised 2021), based on six capitals: financial, manufactured, intellectual, human, social and relationship, and natural. It merged with SASB into the Value Reporting Foundation (2021), which became part of the IFRS Foundation in 2022.'
      ] },
      { type: 'h', text: 'CSIA’s twenty practical steps (selected)' },
      { type: 'list', items: [
        'Recognise that good governance is about the effectiveness of the governing body, not compliance with codes.',
        'Confirm the chairman’s leadership role, and check that non-executive directors have the skills, experience, calibre and courage required.',
        'Ensure all directors understand the company and can access the information they need.',
        'Consider whether the board is responsible for strategy, and recognise that governance of risk is a board responsibility.',
        'Monitor board performance; review relations with shareholders, especially institutional investors, with the external auditors and with regulators.',
        'Emphasise that the company does not belong to the directors; keep directors’ pay justifiable and justified.',
        'Adopt written board policies on the company’s relations with the societies it affects, and review its attitude to ethics.',
        'Ensure the company secretary’s function provides value, and consider how it can be developed.'
      ] }
    ]
  }
];

LEARN.esg['esg-01'].cases = {
  'cl-01': { title: 'Foss v. Harbottle', citation: '(1843) 2 Hare 461, 67 ER 189', text: 'Two shareholders of the Victoria Park Company sued the directors, alleging that they had misapplied company property by buying land from themselves at inflated prices. They sued on behalf of themselves and the other shareholders.\n\nThe Court of Chancery dismissed the suit. The injury, if any, was to the company, which is a separate legal person; the proper plaintiff to sue for a wrong done to it is the company itself. Further, the matter was one the majority of members could ratify in general meeting; if the majority could confirm the transaction, it was not for the court to interfere at the instance of a minority.\n\nTwo rules came from the case: the proper plaintiff rule and the internal management (majority) rule. Later cases recognised exceptions: an act that is illegal or ultra vires; a fraud on the minority by those in control; a matter requiring a special majority that was passed by a simple majority; and the infringement of a member’s personal rights.\n\nIndian law has largely replaced these judge-made exceptions with statutory remedies: relief against oppression and mismanagement (sections 241–244), class action (section 245) and derivative actions recognised by courts. The rule still explains why the majority governs and why minority protection must be deliberately built in.' }
};

/* ───────────── Chapter 2 · Legislative Framework of Corporate Governance in India ───────────── */
LEARN.esg['esg-02'] = [
  {
    id: 'esg-02-t01', title: 'The legislative framework at a glance',
    key: 'All companies are governed by the Companies Act, 2013; listed entities also by the SEBI LODR Regulations, 2015; banks and NBFCs by the RBI; insurers by the IRDAI; and central public sector enterprises by the DPE guidelines, with laws on competition, labour, environment, money laundering and insolvency forming the wider frame.',
    body: [
      { type: 'p', text: 'Liberalisation from 1991 led to a layered governance framework. Which layer applies depends on what kind of entity a company is.' },
      { type: 'list', items: [
        'All companies, listed and unlisted: the Companies Act, 2013 and its rules, with the Secretarial Standards.',
        'Listed entities: in addition, the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015, which replaced Clause 49 of the Listing Agreement. SEBI was established on 12 April 1992 (statutory status under the SEBI Act, 1992) to protect investors and regulate and develop the securities market.',
        'Banks and financial institutions: the Banking Regulation Act, 1949 and RBI circulars and directions; NBFCs: the RBI Act, 1934 and RBI directions.',
        'Insurance companies: the Insurance Act, 1938 and IRDAI regulations and circulars.',
        'Central public sector enterprises: the Department of Public Enterprises (DPE) guidelines, alongside the Companies Act and, if listed, the LODR Regulations.'
      ] },
      { type: 'p', text: 'Around these sit laws that also secure good conduct: the Competition Act, 2002, the Consumer Protection Act, 2019, the four Labour Codes (the Code on Wages, 2019; the Industrial Relations Code, 2020; the Code on Social Security, 2020; and the Occupational Safety, Health and Working Conditions Code, 2020, all in force from 21 November 2025), the environmental laws, the Prevention of Money Laundering Act, 2002 and the Insolvency and Bankruptcy Code, 2016.' },
      { type: 'h', text: 'Governance provisions of the Companies Act, 2013' },
      { type: 'list', items: [
        'Independent directors: appointment, qualifications and maximum tenure (two terms of five years), with a code in Schedule IV.',
        'At least one woman director on prescribed classes of companies.',
        'Whole-time key managerial personnel for listed and prescribed public companies.',
        'Performance evaluation of the board, its committees and individual directors.',
        'Enhanced disclosures in the board’s report and annual return: managerial remuneration, risk management, internal financial controls, legal compliance, related party transactions, CSR and shareholding.',
        'Mandatory Secretarial Standards and secretarial audit.',
        'Related party transactions with the concept of arm’s length pricing.',
        'Restrictions on auditors and mandatory rotation of auditors.',
        'Separation of the roles of chairperson and managing director or CEO for listed and prescribed companies, unless the articles provide otherwise.',
        'A mandatory vigil mechanism; audit, nomination and remuneration, stakeholders’ relationship and CSR committees.',
        'The National Financial Reporting Authority (NFRA); mandatory e-voting for prescribed companies.'
      ] },
      { type: 'p', text: 'The Act has been amended in 2015, 2017, 2019 and 2020, the last largely to decriminalise minor defaults and shift them to civil penalties. Board processes, committees, policies, disclosures, audit, related party transactions, vigil mechanism and stakeholders’ rights are covered in detail in later chapters.' }
    ]
  },
  {
    id: 'esg-02-t02', title: 'Regulation 4(1) of the LODR: principles of disclosure',
    key: 'Regulation 4(1) sets ten principles for all disclosures by a listed entity: accounting standards followed in letter and spirit with an independent audit, no misrepresentation, adequate and timely information in simple language, equal access through dissemination channels, compliance with securities laws, and periodic filings that let investors track performance.',
    body: [
      { type: 'p', text: 'Chapter II of the LODR Regulations sets broad principles for periodic disclosures and obligations. They draw on IOSCO’s principles for periodic disclosure and on the OECD Principles of Corporate Governance. They underlie the specific requirements elsewhere in the Regulations, and where those are silent or ambiguous, the principles guide the listed entity.' },
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 4(1)', name: 'Principles governing disclosures and obligations', text: 'The listed entity which has listed its securities shall make disclosures and abide by its obligations under these regulations, in accordance with the following principles: (a) Information shall be prepared and disclosed in accordance with applicable standards of accounting and financial disclosure. (b) The listed entity shall implement the prescribed accounting standards in letter and spirit in the preparation of financial statements taking into consideration the interest of all stakeholders and shall also ensure that the annual audit is conducted by an independent, competent and qualified auditor. (c) The listed entity shall refrain from misrepresentation and ensure that the information provided to recognised stock exchange(s) and investors is not misleading. (d) The listed entity shall provide adequate and timely information to recognised stock exchange(s) and investors. (e) The listed entity shall ensure that disseminations made under provisions of these regulations and circulars made thereunder, are adequate, accurate, explicit, timely and presented in a simple language.' },
      { type: 'list', items: [
        '(f) Channels for disseminating information must give investors equal, timely and cost-efficient access to relevant information.',
        '(g) The entity must abide by all applicable laws, including securities laws, and guidelines of SEBI and the stock exchanges.',
        '(h) It must make specified disclosures and follow its obligations in letter and spirit, considering the interest of all stakeholders.',
        '(i) Event-based and periodic filings must contain relevant information.',
        '(j) Periodic filings must let investors track performance over regular intervals and assess the entity’s current status.'
      ] },
      { type: 'example', text: 'A listed company announces a large order win in a press release reported by two newspapers, but files nothing with the stock exchanges until the next day. Even if a specific regulation on timing were arguable, the principles in regulation 4(1)(d) and (f) (adequate, timely information through channels that give all investors equal access) are breached: the exchange filing must come first or simultaneously.' }
    ]
  },
  {
    id: 'esg-02-t03', title: 'Regulation 4(2): shareholders, stakeholders and disclosure',
    key: 'A listed entity with listed specified securities must implement Chapter IV so as to protect shareholders’ rights, give them timely information, treat all shareholders equitably (including minority and foreign holders), respect stakeholders’ rights with a whistle-blower mechanism, and make timely, accurate disclosure, recording dissent in minutes.',
    body: [
      { type: 'p', text: 'Regulation 4(2) ties the corporate governance provisions in Chapter IV to principles taken from the OECD. Chapter IV must be implemented so as to achieve them.' },
      { type: 'h', text: '(a) Rights of shareholders' },
      { type: 'list', items: [
        'To participate in, and be sufficiently informed of, decisions on fundamental corporate changes.',
        'To participate effectively and vote in general meetings, and be informed of the rules and voting procedures.',
        'To ask questions of the board, place items on the agenda and propose resolutions, subject to reasonable limits.',
        'Effective participation in key governance decisions such as the nomination and election of directors.',
        'Exercise of ownership rights by all shareholders, including institutional investors.',
        'An adequate mechanism to address grievances.',
        'Protection of minority shareholders from abusive actions by, or in the interest of, controlling shareholders, with effective redress.'
      ] },
      { type: 'h', text: '(b) Timely information' },
      { type: 'p', text: 'Shareholders must receive sufficient and timely information on the date, place and agenda of general meetings and on the issues to be decided; on capital structures that give some shareholders control disproportionate to their holding; and on the rights attached to each series and class of shares before they acquire them.' },
      { type: 'h', text: '(c) Equitable treatment' },
      { type: 'list', items: [
        'All shareholders of the same series of a class are treated equally.',
        'Participation in director nominations and elections is facilitated, and voting by foreign shareholders is facilitated.',
        'A framework to avoid insider trading and abusive self-dealing.',
        'Meeting procedures that treat all shareholders equitably and do not make voting unduly difficult or expensive.'
      ] },
      { type: 'h', text: '(d) Role of stakeholders' },
      { type: 'p', text: 'The entity must respect stakeholders’ rights established by law or agreement, give them effective redress, give them relevant, sufficient and reliable information on a timely basis, and devise an effective whistle-blower mechanism through which stakeholders, including employees and their representative bodies, can freely report illegal or unethical practices.' },
      { type: 'h', text: '(e) Disclosure and transparency' },
      { type: 'p', text: 'Information must be prepared to the prescribed standards of accounting, financial and non-financial disclosure; channels must give users equal, timely and cost-efficient access; and minutes of meetings must explicitly record dissenting opinions, if any.' }
    ]
  },
  {
    id: 'esg-02-t04', title: 'Regulation 4(2)(f): responsibilities of the board',
    key: 'The board of a listed entity must ensure disclosure of interests by directors and KMP, perform nine key functions (strategy, governance review, KMP selection and succession, aligned pay, transparent and diverse nominations, conflicts, integrity of reporting and controls, disclosure oversight, evaluation framework) and fourteen other responsibilities; where principles and specific regulations conflict, the principles prevail (reg. 4(3)).',
    body: [
      { type: 'h', text: '(i) Disclosure of information' },
      { type: 'p', text: 'Directors and key managerial personnel must disclose to the board whether they, directly, indirectly or on behalf of third parties, have a material interest in any transaction or matter directly affecting the entity. The board and senior management must meet stakeholders’ expectations of operational transparency while keeping information confidential where good decision-making requires it.' },
      { type: 'h', text: '(ii) Key functions of the board' },
      { type: 'list', items: [
        'Reviewing and guiding strategy, major plans, risk policy, budgets and business plans; setting performance objectives; monitoring implementation; overseeing major capital expenditure, acquisitions and divestments.',
        'Monitoring the effectiveness of governance practices and changing them as needed.',
        'Selecting, compensating, monitoring and, when necessary, replacing key managerial personnel, and overseeing succession planning.',
        'Aligning the pay of KMP and directors with the longer-term interests of the entity and its shareholders.',
        'A transparent nomination process, with diversity of thought, experience, knowledge, perspective and gender.',
        'Monitoring and managing conflicts of interest, including misuse of assets and abuse in related party transactions.',
        'Ensuring the integrity of accounting and financial reporting, including the independent audit, and of systems for risk management, financial and operational control and compliance.',
        'Overseeing disclosure and communications.',
        'Monitoring and reviewing the board evaluation framework.'
      ] },
      { type: 'h', text: '(iii) Other responsibilities' },
      { type: 'list', items: [
        'Provide strategic guidance, monitor management effectively and be accountable to the entity and shareholders.',
        'Set the corporate culture and values by which executives across the group behave.',
        'Act on a fully informed basis, in good faith, with due diligence and care, in the best interest of the entity and shareholders.',
        'Encourage continuing training of directors.',
        'Treat all shareholders fairly where decisions affect groups differently; maintain high ethical standards and consider stakeholders’ interests.',
        'Exercise objective, independent judgement, and assign enough non-executive directors capable of independent judgement to tasks with potential conflicts.',
        'Guard against over-optimism that hides significant risks or exposes the entity to excessive risk.',
        'Be able to “step back” and challenge the assumptions behind strategy, acquisitions, risk appetite and exposures.',
        'Define and disclose the mandate, composition and procedures of committees.',
        'Commit effectively to their responsibilities, with access to accurate, relevant and timely information.',
        'Board and senior management to help independent directors perform their role on the board and its committees.'
      ] },
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 4(3)', name: 'Principles prevail', text: 'In case of any ambiguity or incongruity between the principles and relevant regulations, the principles specified in this Chapter shall prevail.' },
      { type: 'example', text: 'A board approves an acquisition on a management presentation that projects 25% annual growth for ten years, without questions. If the acquisition fails, regulation 4(2)(f)(iii)(9) and (10) are the yardstick: did the board guard against over-optimism and step back to challenge the assumptions? Minutes that record the questions asked, the downside cases considered and any dissent are the board’s best evidence.' }
    ]
  },
  {
    id: 'esg-02-t05', title: 'Disclosure of interest by directors (sections 184 and 189)',
    key: 'Every director must disclose his interests in other entities in Form MBP-1 at the first board meeting he attends, the first meeting of each year and after any change (s.184(1)), and disclose his interest in a particular contract with an entity in which he holds over 2% or is a promoter, manager or CEO, or a firm he belongs to, and not participate (s.184(2)); undisclosed contracts are voidable, and particulars go into the register under section 189.',
    body: [
      { type: 'p', text: 'Conflicts of interest are the core governance risk in unlisted as much as listed companies. The Companies Act, 2013 deals with them through disclosure, abstention and a register.' },
      { type: 'section', act: 'Companies Act, 2013', sec: '184', name: 'Disclosure of interest by director', text: '(1) Every director shall at the first meeting of the Board in which he participates as a director and thereafter at the first meeting of the Board in every financial year or whenever there is any change in the disclosures already made, then at the first Board meeting held after such change, disclose his concern or interest in any company or companies or bodies corporate, firms, or other association of individuals which shall include the shareholding, in such manner as may be prescribed. (2) Every director of a company who is in any way, whether directly or indirectly, concerned or interested in a contract or arrangement or proposed contract or arrangement entered into or to be entered into— (a) with a body corporate in which such director or such director in association with any other director, holds more than two per cent. shareholding of that body corporate, or is a promoter, manager, Chief Executive Officer of that body corporate; or (b) with a firm or other entity in which, such director is a partner, owner or member, as the case may be, shall disclose the nature of his concern or interest at the meeting of the Board in which the contract or arrangement is discussed and shall not participate in such meeting.' },
      { type: 'list', items: [
        'A director who becomes interested after the contract is made must disclose forthwith, or at the first board meeting after he becomes interested.',
        'Section 184(3): a contract made without disclosure, or with the participation of an interested director, is voidable at the option of the company.',
        'Section 184(4): a director who contravenes sub-section (1) or (2) is liable to a penalty of ₹1 lakh (a civil penalty since the 2020 amendment).',
        'Section 184(5): the section does not override any rule of law restricting a director’s interest in contracts, and does not apply to contracts between two companies where the directors of one together hold not more than 2% of the paid-up capital of the other.'
      ] },
      { type: 'h', text: 'Register of contracts (section 189)' },
      { type: 'list', items: [
        'Every company keeps a register (Form MBP-4) of contracts to which section 184(2) or section 188 applies; after entries are made it is placed before the next board meeting and signed by all directors present.',
        'Every director and KMP must disclose the particulars under section 184(1) within thirty days of appointment or relinquishment of office.',
        'The register is kept at the registered office, open to inspection, with extracts and copies for members on payment of the fee; it is produced at the start of every AGM and kept open during the meeting.',
        'Exemptions: contracts for goods, materials or services not exceeding ₹5 lakh in aggregate in a year, and a banking company’s collection of bills in the ordinary course.',
        'Penalty for non-compliance: ₹25,000 on each defaulting director.'
      ] },
      { type: 'example', text: 'Mr. A, a director of P Ltd., holds 3% of Q Pvt. Ltd. P Ltd.’s board is to approve a supply contract with Q. Mr. A must disclose his interest at that meeting and leave the discussion; the interest is recorded in the minutes and the contract entered in the register in Form MBP-4. If the contract is also a related party transaction, section 188 applies too. Had he held only 1.5% and no other role in Q, section 184(2) would not apply.' }
    ]
  },
  {
    id: 'esg-02-t06', title: 'Duties of directors (section 166)',
    key: 'Section 166 codifies directors’ duties: act per the articles; act in good faith for the members as a whole and in the best interests of the company, employees, shareholders, community and environment; exercise due care, skill, diligence and independent judgement; avoid conflicts; make no undue gain (or repay it); and not assign office; breach is punishable with a fine of ₹1 lakh to ₹5 lakh.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '166', name: 'Duties of directors', text: '(1) Subject to the provisions of this Act, a director of a company shall act in accordance with the articles of the company. (2) A director of a company shall act in good faith in order to promote the objects of the company for the benefit of its members as a whole, and in the best interests of the company, its employees, the shareholders, the community and for the protection of environment. (3) A director of a company shall exercise his duties with due and reasonable care, skill and diligence and shall exercise independent judgment. (4) A director of a company shall not involve in a situation in which he may have a direct or indirect interest that conflicts, or possibly may conflict, with the interest of the company. (5) A director of a company shall not achieve or attempt to achieve any undue gain or advantage either to himself or to his relatives, partners, or associates and if such director is found guilty of making any undue gain, he shall be liable to pay an amount equal to that gain to the company. (6) A director of a company shall not assign his office and any assignment so made shall be void. (7) If a director of the company contravenes the provisions of this section such director shall be punishable with fine which shall not be less than one lakh rupees but which may extend to five lakh rupees.' },
      { type: 'p', text: 'Under the 1956 Act, directors’ duties were found in case law and scattered provisions. The Irani Committee recommended codification, and section 166 now states them in the statute. They apply to every director of every company, executive or non-executive, and to independent directors along with the Schedule IV code.' },
      { type: 'list', items: [
        'The duty to act per the articles makes the constitution binding on directors.',
        'The duty of good faith is owed to the company, but sub-section (2) names employees, the community and the environment, an express stakeholder approach (Chapter 1, topic 4).',
        'Care, skill and diligence are judged by what can reasonably be expected; independent judgement means a director cannot simply follow a promoter’s or nominator’s instructions.',
        'The no-conflict and no-undue-gain duties support the disclosure regime in sections 184 and 188.',
        'An assignment of office is void: a directorship is personal.'
      ] },
      { type: 'example', text: 'A nominee director of a lender sits on a borrower’s board. The lender asks him to vote against a fresh equity issue that would dilute the lender’s conversion rights. Under section 166(2) and (3) he must act in the best interests of the company and exercise independent judgement; he may take the lender’s view into account, but if the issue is in the company’s interest he cannot vote against it merely on instructions.' }
    ]
  },
  {
    id: 'esg-02-t07', title: 'Corporate governance in banks',
    key: 'Banks are governed by the statutes that created them (the Banking Regulation Act, SBI Act, Bank Nationalisation Acts, Companies Act) plus RBI directions; governance reform was shaped by the R.H. Patil group (2000), the A.S. Ganguly group (2001), the P.J. Nayak Committee (2014) and RBI’s 2021 directions limiting tenures and strengthening board committees.',
    body: [
      { type: 'p', text: 'Banks intermediate funds from depositors to enterprise. Their safety and soundness are central to financial stability, and governance failures at a significant bank can spread across the system. So bank governance is held to a higher standard than ordinary companies, and the regulator, not only the shareholders, has a stake in it. The board acts as agent of shareholders, management as agent of the board, and depositors and the economy depend on both.' },
      { type: 'list', items: [
        'March 2000: the RBI’s advisory group under Dr R.H. Patil on corporate governance.',
        'November 2001: the consultative group under Dr A.S. Ganguly, to strengthen the supervisory role of bank boards; its recommendations were circulated to all banks.',
        '20 January 2014: the Committee to Review Governance of Boards of Banks in India under P.J. Nayak; reported May 2014, recommending professional boards, a Bank Investment Company to hold the Government’s stake in public sector banks and a Banks Board Bureau (set up 2016, now the Financial Services Institutions Bureau).'
      ] },
      { type: 'h', text: 'The legal framework' },
      { type: 'list', items: [
        'Most banks: the Banking Regulation Act, 1949.',
        'State Bank of India: the State Bank of India Act, 1955.',
        'Nationalised banks: the Banking Companies (Acquisition and Transfer of Undertakings) Acts, 1970 and 1980.',
        'Private sector banks: also the Companies Act, as companies; listed banks also the LODR Regulations.',
        'All banks: FEMA, the Payment and Settlement Systems Act, 2007, and RBI and SEBI directions.'
      ] },
      { type: 'h', text: 'RBI’s 2021 governance directions' },
      { type: 'p', text: 'The module notes that the RBI planned to overhaul bank governance. It did so by a circular of 26 April 2021 on appointment of directors and constitution of board committees in private sector banks (including small finance banks and wholly-owned subsidiaries of foreign banks). Key points: the MD&CEO or whole-time director may hold office for at most 15 years continuously (12 years if a promoter or major shareholder), with an upper age of 70; the part-time chair and non-executive directors have an age limit of 75 and a tenure of up to eight years; the audit, nomination and remuneration, and risk management committees must have prescribed numbers of non-executive and independent directors; and the board is responsible for the bank’s culture and for compensation outcomes. Separate 2021 instructions require an independent Chief Risk Officer with a minimum tenure. The RBI has since consolidated its instructions into entity-wise master directions, which should be checked for current text.' }
    ]
  },
  {
    id: 'esg-02-t08', title: 'Basel Committee principles for banks (2015)',
    key: 'The Basel Committee’s Corporate Governance Principles for Banks (July 2015) set 13 principles: board responsibilities, qualifications and composition, the board’s own structure, senior management, group structures, an independent risk function under a CRO, risk identification, risk communication, compliance, internal audit, compensation, disclosure and transparency, and the role of supervisors.',
    body: [
      { type: 'p', text: 'The Basel Committee on Banking Supervision’s guidance draws on the OECD Principles but adapts them to banks, where the interests of depositors and financial stability rank alongside shareholders’. The principles were issued in July 2015, replacing the 2010 version.' },
      { type: 'list', items: [
        '1. Board’s overall responsibilities: the board approves and oversees the bank’s strategic objectives, governance framework and corporate culture, and oversees senior management.',
        '2. Board qualifications and composition: members are and remain qualified, individually and collectively, and can exercise sound, objective judgement.',
        '3. Board’s own structure and practices: the board defines and periodically reviews structures and practices for its own work.',
        '4. Senior management: manages the bank’s activities consistently with the strategy, risk appetite, remuneration and other policies approved by the board.',
        '5. Governance of group structures: the parent board is responsible for the group and a governance framework suited to its structure, business and risks.',
        '6. Risk management function: an effective, independent function under a chief risk officer with sufficient stature, independence, resources and access to the board.',
        '7. Risk identification, monitoring and controlling: on a bank-wide and entity basis, with infrastructure that keeps pace with the risk profile.',
        '8. Risk communication: robust communication about risk across the bank and to the board and senior management.',
        '9. Compliance: the board oversees compliance risk, approves the compliance approach and policies, and establishes a permanent compliance function.',
        '10. Internal audit: independent assurance to the board, with a clear mandate, accountability to the board, independence from audited activities, and sufficient standing, skills and resources.',
        '11. Compensation: aligned with sound risk management, long-term health and appropriate risk-taking.',
        '12. Disclosure and transparency: governance adequately transparent to shareholders, depositors, other stakeholders and market participants.',
        '13. Role of supervisors: guide and supervise governance, require remedial action, and share information with other supervisors.'
      ] },
      { type: 'example', text: 'A bank’s CRO reports to the head of retail lending, carries a disbursement target, and has never met the board without the MD present. This fails Principle 6 on independence and stature. The fix mirrors RBI’s CRO instructions: report to the MD&CEO or the risk committee, no business targets, no dual-hatting, and regular meetings with the risk committee without the MD present.' }
    ]
  },
  {
    id: 'esg-02-t09', title: 'Fit and proper criteria for elected directors of public sector banks',
    key: 'Under the RBI Master Direction of 2 August 2019, a nomination and remuneration committee of at least three non-executive directors (half independent, one from the risk committee) vets candidates for election to the boards of SBI and nationalised banks on age (35–67), qualification (graduate), relevant expertise, disqualifications, a three-year term with a six-year cap, professional restrictions and track record.',
    body: [
      { type: 'p', text: 'Shareholders other than the Government may elect directors to the boards of SBI and the nationalised banks. To keep unsuitable persons off these boards, the RBI’s Master Direction (“Fit and Proper” Criteria for Elected Directors on the Boards of PSBs) Directions, 2019 requires due diligence before election.' },
      { type: 'h', text: 'The committee' },
      { type: 'p', text: 'Every PSB constitutes a nomination and remuneration committee of at least three non-executive directors, not less than half of them independent, including at least one member of the risk management committee. The Government nominee director and the RBI-related nominee are excluded. A non-executive chairperson may be a member but not chair it. Quorum is three including the chairman. It meets after the last date for nominations, obtains a declaration and undertaking from each candidate, records its discussions and any voting in minutes, and decides whether to accept each candidature.' },
      { type: 'h', text: 'Criteria' },
      { type: 'list', items: [
        'Age between 35 and 67 on the cut-off date; at least a graduate.',
        'Special knowledge or practical experience in a field listed in section 19A(a) of the SBI Act or section 9(3A)(A) of the Bank Nationalisation Acts, such as agriculture, banking, finance, law, accountancy, economics, SSI or IT.',
        'Not a director of another bank, the RBI, a financial institution, an insurer or a NOFHC holding another bank.',
        'Not connected with hire purchase, financing, money lending, investment, leasing or other para-banking activities (investors without managerial control excepted); not a stock broker.',
        'Not to have served six years on the board of any bank, FI, RBI or insurer, continuously or intermittently.',
        'Not a Member of Parliament, State Legislature or local body.',
        'Not a partner of a CA firm that is statutory central auditor of any nationalised bank or SBI, or statutory branch or concurrent auditor of the bank concerned.',
        'Tenure three years, re-electable, maximum six years.',
        'No business or professional connection with the bank (a relationship existing at nomination must be severed before appointment).',
        'Not under adverse notice of any regulator or law enforcement agency, and not a defaulter of any lender.'
      ] },
      { type: 'p', text: 'The elected director executes a Deed of Covenant, gives an annual declaration as on 31 March, and updates any change. The bank ensures compliance with section 20 of the Banking Regulation Act (restrictions on loans to directors), requires disclosure of interests and recusal from credit and investment decisions involving them, and allots no professional work to a former elected director for two years. A director who fails these conditions is deemed not to meet the statutory requirement and is liable to removal.' }
    ]
  },
  {
    id: 'esg-02-t10', title: 'Corporate governance in NBFCs',
    key: 'RBI’s 2016 directions required applicable NBFCs to have audit, nomination and risk management committees, a fit-and-proper policy with declarations and deeds of covenant, a CRO for large NBFCs, specified disclosures, rotation of audit partners every three years and internal governance guidelines; under the Scale-Based Regulation framework (in force from October 2022) these requirements apply by layer, mainly to middle-layer and upper-layer NBFCs.',
    body: [
      { type: 'p', text: 'The module describes Chapter XI of the RBI’s Master Direction for systemically important non-deposit-taking and deposit-taking NBFCs (2016). It applied to NBFC-ND-SI, NBFC-D, and NBFC-Factors, NBFC-MFIs and NBFC-IFCs with assets of ₹500 crore and above, and IDF-NBFCs. Its main requirements:' },
      { type: 'list', items: [
        'Audit committee of at least three directors (the section 177 committee serves), which must ensure an information systems audit at least once in two years.',
        'Nomination committee (the section 178 committee) to ensure the fit and proper status of proposed and existing directors.',
        'Risk management committee, besides the asset-liability management committee.',
        'Chief Risk Officer for NBFCs with assets over ₹5,000 crore in specified categories: a senior official with risk expertise, appointed for a fixed tenure by the board and removable early only with board approval (reported to the RBI and, if listed, to the exchanges); reporting to the MD&CEO or the risk committee, meeting the board or risk committee without the MD&CEO at least quarterly; no business targets and no “dual hatting”; an adviser in credit decisions, with voting power only if made part of a credit committee.',
        'Fit and proper: a board-approved policy, declarations and undertakings, a Deed of Covenant, and a quarterly statement on changes of directors with the MD’s certificate, filed within fifteen days of quarter-end (the March statement certified by auditors).',
        'Disclosure to the board of progress on risk management and of governance compliance; disclosure in the financial statements of registrations with other regulators, credit ratings and migrations, penalties, overseas joint ventures and subsidiaries, and the asset-liability and NPA profile.',
        'Rotation of the audit partner every three years, with a three-year cooling-off.',
        'Internal corporate governance guidelines approved by the board and published on the website.'
      ] },
      { type: 'h', text: 'Scale-Based Regulation' },
      { type: 'p', text: 'The categories in the module have been replaced. From 1 October 2022 the RBI regulates NBFCs in four layers (base, middle, upper and top) under the Scale-Based Regulation framework, now consolidated in the Master Direction – RBI (Non-Banking Financial Company – Scale Based Regulation) Directions, 2023. Governance requirements depend on the layer: middle-layer and upper-layer NBFCs must have the audit, nomination and remuneration, and risk management committees, an independent CRO and a chief compliance officer, a board-approved fit-and-proper policy and a policy on board diversity; upper-layer NBFCs must in addition have at least one independent director on the board, appoint a separate chair and must list within three years of being identified as upper-layer.' }
    ]
  },
  {
    id: 'esg-02-t11', title: 'Corporate governance of insurers: framework and board',
    key: 'IRDAI’s 2016 Guidelines (now replaced by the IRDAI (Corporate Governance for Insurers) Regulations, 2024 and a 2024 master circular) treat governance as a fiduciary duty to policyholders: promoters are locked in for five years, share transfers above set limits need IRDAI approval, the board needs at least three independent directors and a woman director, sets core policies, and its directors must be fit and proper.',
    body: [
      { type: 'p', text: 'IRDAI first issued corporate governance guidelines for insurers on 5 August 2009 and revised them on 18 May 2016 to align with the Companies Act, 2013, effective from 2016–17. Insurers accept public liabilities, so the relationship with policyholders is fiduciary; the regulator’s duty to protect policyholders requires good governance for solvency, prudent long-term investment and prudential underwriting. The guidelines covered governance structure, the board, the CEO, key management functions, appointed actuaries, external audit, disclosures, stakeholder relationships, interaction with IRDAI and whistle-blowing. They applied to all insurers, except that reinsurers need not have a policyholder protection committee and branches of foreign reinsurers need not have a board and committees. They have since been replaced by the IRDAI (Corporate Governance for Insurers) Regulations, 2024 and the Master Circular on Corporate Governance for Insurers, 2024, which keep this structure.' },
      { type: 'h', text: 'Ownership and conflicts' },
      { type: 'list', items: [
        'Promoters are locked in for five years from the certificate of commencement of business; transfers within that period need IRDAI approval.',
        'Foreign investment was capped at 49% when the module was written, with Indian ownership and control. The limit was raised to 74% in 2021. The Sabka Bima Sabki Raksha (Amendment of Insurance Laws) Act, 2025 (assent 20 December 2025, most provisions in force from February 2026) raised it to 100% under the automatic route; LIC stays at 20%.',
        'IRDAI’s prior approval is needed for share transfers above the thresholds in section 6A of the Insurance Act (transfers exceeding 1%, or holdings after transfer exceeding 5%, of paid-up capital).',
        'Related party transactions follow sections 184, 177 and 188 of the Companies Act and a board-approved RPT policy, reviewed yearly, defining ordinary-course transactions, arm’s length pricing and approvals; premiums filed under the File and Use guidelines are treated as arm’s length for group insurance.',
        'Auditors, actuaries, directors and KMP may not hold two positions in the insurer that create conflicts.'
      ] },
      { type: 'h', text: 'The board' },
      { type: 'list', items: [
        'Insurers are public companies with properly constituted boards of competent directors from accountancy, law, insurance, pension, banking, securities and economics.',
        'At least three independent directors (two in the first five years after registration); a vacancy is filled by the next board meeting or within three months, whichever is later; at least one woman director.',
        'Where the chairman is non-executive, the CEO should be a whole-time director.',
        'The board sets business strategy, underwriting policy, retention and reinsurance policy, investment policy with asset-liability management, and HR policy with incentives that do not encourage imprudence; it sets standards of business conduct and of policyholder service and grievance redressal; it establishes risk appetite, IT systems with business continuity, and a compliance system.',
        'Directors must be fit and proper: integrity, sound judgement and financial soundness; insurance intermediaries may not be directors without approval; there may be no common directorship among life insurers; due diligence on a declaration in the prescribed form before appointment.',
        'The directors’ report discloses the number of board and committee meetings, composition, attendance and remuneration of all directors.'
      ] }
    ]
  },
  {
    id: 'esg-02-t12', title: 'Board committees of insurers',
    key: 'Insurers must have audit, investment, risk management, policyholder protection, nomination and remuneration and (if profitable) CSR committees, and life insurers a with-profits committee; ethics and ALM committees are optional; audit and investment committees may never be merged; mandatory committees (other than NRC, CSR and with-profits) meet at least four times a year with no more than four months between meetings.',
    body: [
      { type: 'list', items: [
        'Audit Committee: under section 177, at least three directors with a majority independent, chaired by an independent director with accounting or finance experience. It oversees financial statements and reporting, internal audit, the appointment and oversight of internal, statutory and concurrent auditors, and acts as the compliance committee. Non-audit work by the auditor needs board approval and disclosure, subject to section 144.',
        'Investment Committee: at least two non-executive directors, the CEO, CFO, chief investment officer, CRO and appointed actuary. It recommends the investment policy and operational framework, focusing on prudential ALM, liquidity, regulatory norms and protection of policyholders’ funds; it should not rely only on credit ratings; it meets at least quarterly.',
        'Risk Management Committee: implements the risk strategy under a CRO with direct board access; sets risk tolerance, keeps an aggregated view of insurance, market, credit, liquidity, operational, compliance, legal and reputation risks, reviews solvency, business continuity and the fraud monitoring framework.',
        'Policyholder Protection Committee: headed by a non-executive director, with a customer representative as invitee; adopts SOPs for fair treatment and service timelines, handles grievances including mis-selling, reviews ombudsman and consumer forum awards (reporting any unimplemented for over three months), monitors claims, repudiations, unclaimed amounts and disclosures. The board reviews its report at every meeting.',
        'Nomination and Remuneration Committee: under section 178, at least three non-executive directors, at least half independent, chaired by an independent director; scrutinises declarations of directors and KMP, obtains annual declarations and deeds of covenant, and sets remuneration policy for the CEO, executive directors and KMP, whose pay also needs IRDAI approval under section 34A of the Insurance Act.',
        'CSR Committee: required where the insurer earns a net profit (before tax, per insurance accounting) of ₹5 crore or more; spends at least 2% of the three-year average; CSR expenses are not charged to policyholders or counted in expense-of-management limits.',
        'With Profits Committee (life insurers): an independent director, the CEO, the appointed actuary and an independent actuary; determines the share of assets, investment income and expenses attributable to participating policyholders.',
        'Optional: an Ethics Committee (monitoring compliance and the whistle-blower mechanism and setting the tone at the top) and an ALM Committee (whose functions otherwise sit with the risk committee).'
      ] },
      { type: 'p', text: 'Committees may be merged with board approval and intimation to IRDAI where independence is not compromised, but the audit and investment committees may never be merged with any other. Quorum is two members or one-third, whichever is greater, with at least one independent director where independent directors are mandated; an alternate for an independent director must himself qualify as independent (section 161(2)). The board remains responsible for matters not delegated.' }
    ]
  },
  {
    id: 'esg-02-t13', title: 'Insurers: management, actuary, audit, disclosure and compliance',
    key: 'An insurer’s CEO and whole-time directors need IRDAI’s prior approval (s.34A), the appointed actuary must be approved and must alert the board and then IRDAI to solvency risks, auditors and actuaries have a duty to whistle-blow to IRDAI, outsourcing of core functions is barred, specified disclosures go in the annual accounts, and the company secretary is the compliance officer who certifies compliance annually.',
    body: [
      { type: 'list', items: [
        'CEO, MD and whole-time directors: appointment, reappointment and termination need IRDAI’s prior approval under section 34A; the board must do fit-and-proper due diligence first and send proposals at least a month before the incumbent’s term ends; IRDAI is told of a resignation and its reasons; succession planning is expected. The MD or other officer of a life insurer may not hold such office in another life insurer, a bank or an investment company.',
        'Appointed actuary: under the IRDA (Appointed Actuary) Regulations, appointed with IRDAI’s prior approval and fit and proper; advises the board on technical provisions, material risks, financial condition testing, solvency, premiums and surrender values, bonuses, participating funds and product design; must inform the board if solvency is at risk and, if the board does not act, IRDAI.',
        'Statutory auditors: appointed under IRDAI’s guidelines on qualifications, rotation and conflicts; access to the board through the audit committee; must alert authorities to events that seriously affect the insurer’s position or to material irregularities.',
        'Disclosures in the annual accounts: claim, commission and expense ratios, solvency margin, persistency (life insurers), financial performance, risk management architecture, claims data, pecuniary relationships of non-executive directors, remuneration of the MD&CEO, directors and KMP, and payments to group entities from policyholders’ funds.',
        'Outsourcing: approved by a committee of KMP under a board policy, with confidentiality and data ownership safeguards; core functions may not be outsourced except as permitted; performance reviewed at least annually; IRDAI may access the outsourced entity.',
        'Interaction with IRDAI: the regulator assesses governance policies, fitness of directors, board performance, internal reporting, risk and audit functions, group effects and crisis management.',
        'Whistle-blower policy: channels for employees to report concerns to the chairman, a committee chair or the statutory auditor, confidential handling, and an anti-retaliation policy; the appointed actuary and auditors must report to IRDAI if the insurer fails to rectify a matter with material adverse effect.',
        'Board evaluation: independent directors meet at least once a year to evaluate non-independent directors, and the board evaluates the independent directors, as Schedule IV requires.'
      ] },
      { type: 'p', text: 'Each insurer designates its company secretary as compliance officer for the governance guidelines. The annual report carries the compliance officer’s certificate, and an annual compliance report is filed with IRDAI within three months of the year-end, that is by 30 June.' }
    ]
  },
  {
    id: 'esg-02-t14', title: 'Stewardship Code for insurers',
    key: 'IRDAI’s Stewardship Code (2017, revised 7 February 2020) requires insurers, as investors of policyholders’ money, to adopt a board-approved stewardship policy under seven principles (policy, conflicts, monitoring, intervention, collaboration, voting, reporting), to vote compulsorily where they hold 3% (or 5% for AUM above ₹2.5 lakh crore) of an investee, and to certify compliance annually by 30 June.',
    body: [
      { type: 'p', text: 'Insurers are large institutional investors holding listed shares as custodians of policyholders’ money. Better governance at investee companies improves returns, which benefits policyholders. IRDAI issued a Stewardship Code in March 2017, applicable from 2017–18, and revised guidelines by circular of 7 February 2020, applicable from 2020–21 under section 34(1) of the Insurance Act. Insurers had three months to update their board-approved policies and must disclose them on their websites within thirty days of approval.' },
      { type: 'h', text: 'The seven principles' },
      { type: 'list', items: [
        '1. Formulate and publicly disclose a policy on stewardship responsibilities, covering conflicts, training, monitoring, intervention, collaboration and voting, and any thresholds for intervention; external advisers may be used for research and voting advice, but the insurer remains responsible and core investment cannot be outsourced.',
        '2. Have and disclose a policy on managing conflicts of interest, for example where investees are associates: blanket bans, reference to the audit committee, segregating voting from sales, recusal and recorded decisions.',
        '3. Monitor investee companies: strategy and performance, industry, management and board quality, governance (remuneration, board structure and diversity, RPTs), ESG risks, and shareholder rights, with procedures to comply with the insider trading regulations when engagement yields inside information.',
        '4. Have a clear policy on intervention: when and how to intervene (poor performance, governance, pay, strategy, ESG, leadership, litigation), escalating from management meetings to the board, collaboration and voting against; decided by the investment committee, whether investment is active or passive.',
        '5. Have and disclose a policy on collaboration with other institutional investors.',
        '6. Have a clear voting policy and disclose voting activity: exercise independent judgement and not automatically support the board; voting is compulsory where the insurer holds 3% or more of the investee’s paid-up capital (if its AUM is up to ₹2.5 lakh crore) or 5% or more (if AUM is above that); voting is disclosed quarterly in public disclosures; the approach to stock lending is stated.',
        '7. Report periodically to policyholders, in an easily understood form, on how stewardship responsibilities were discharged.'
      ] },
      { type: 'p', text: 'Stewardship does not mean managing the investee or preclude selling. The board ensures effective oversight, exercised through the audit committee, and an annual certificate of compliance approved by the board and certified by the CEO and compliance officer is filed with IRDAI by 30 June. SEBI issued a similar Stewardship Code for mutual funds and alternative investment funds in 2019, and PFRDA for pension funds.' }
    ]
  },
  {
    id: 'esg-02-t15', title: 'Corporate governance guidelines for CPSEs',
    key: 'DPE’s Guidelines on Corporate Governance for CPSEs (mandatory since 2010) require functional directors not over half the board, at most two Government nominees, independent directors at half (listed CPSEs with executive chairman) or one-third (others), quarterly board meetings, a code of conduct, an audit committee with two-thirds independent members, a remuneration committee of part-time directors, oversight of significant subsidiaries and a compliance certificate.',
    body: [
      { type: 'p', text: 'The Government is the major shareholder in Central Public Sector Enterprises, so it must set high governance standards, all the more as disinvestment proceeds. The Department of Public Enterprises (DPE), now under the Ministry of Finance, is the nodal department. History: 1992 guidelines required at least one-third non-official directors; the Maharatna, Navratna and Miniratna schemes made enhanced powers conditional on professional boards (at least four non-official directors for Maharatna and Navratna, three for Miniratna) and audit committees; November 2001 guidelines set independent director ratios for listed CPSEs; voluntary guidelines in June 2007 became mandatory in the 2010 Guidelines.' },
      { type: 'p', text: 'CPSEs are also governed by the Companies Act, the Comptroller and Auditor General (who appoints their statutory auditors), the Central Vigilance Commission, their administrative ministries and the Right to Information Act, and they are “State” under Article 12, so arbitrary action can be challenged by writ. Listed CPSEs follow the LODR Regulations and those DPE provisions that are additional and not inconsistent; unlisted CPSEs follow the DPE guidelines mandatorily.' },
      { type: 'list', items: [
        'Board: an optimum mix of functional, nominee and independent directors; functional directors not more than 50%; Government or CPSE nominees at most two; independent directors at least 50% in a listed CPSE with an executive chairman, otherwise at least one-third.',
        'Meetings at least once every three months and four a year; a director may be a member of at most 10 committees and chair at most five across companies.',
        'Periodic review of compliance reports; a code of conduct for board members and senior management with annual affirmation; a board charter; enterprise risk management integrated with objectives; training for new directors.',
        'Audit committee: at least three directors, two-thirds independent, chaired by an independent director present at the AGM, all financially literate and one with accounting expertise; the company secretary is its secretary; it reviews financial statements, internal control, internal audit, fraud investigations, the whistle-blower mechanism, follow-up of C&AG audit observations and COPU recommendations, and all related party transactions; it meets at least four times a year, no more than four months apart, with a quorum of two or one-third and at least two independent members.',
        'Remuneration committee: at least three part-time (nominee or independent) directors, headed by an independent director; it decides the annual bonus or variable pay pool; no performance-related pay unless independent directors are on the board.',
        'Subsidiaries (turnover or net worth at least 20% of the holding company’s): an independent director of the holding company on the subsidiary’s board; the holding company’s audit committee reviews its financial statements; its minutes and significant transactions go to the holding company’s board.',
        'Disclosures: RPTs to the audit committee, deviations from accounting standards with reasons, risk and fraud procedures, all elements of directors’ remuneration, a management discussion and analysis, and senior management’s personal interests in material transactions.',
        'A separate governance section in the annual report, a compliance certificate from the auditors or a practising company secretary, and quarterly compliance reports to the administrative ministry within fifteen days of quarter-end; DPE may grade CPSEs on compliance.'
      ] }
    ]
  },
  {
    id: 'esg-02-t16', title: 'CSR and sustainability guidelines for CPSEs',
    key: 'CPSEs must comply with section 135 and the CSR Rules, and DPE’s 2014 Guidelines on CSR and Sustainability add a board-approved CSR and Sustainability policy, priority to national development concerns and the local area, project-mode execution, impact assessment and a sustainability report; DPE’s December 2018 guidelines direct about 60% of CPSE CSR spend to an annual common theme, with preference to aspirational districts.',
    body: [
      { type: 'p', text: 'DPE’s 2012 guidelines on CSR and sustainability applied to CPSEs from 1 April 2013. After section 135 and the CSR Rules came into force on 1 April 2014, DPE issued Guidelines on CSR and Sustainability for CPSEs (21 October 2014). They supplement, and never override, the Act and Rules, and treat CSR as part of a wider sustainability framework.' },
      { type: 'list', items: [
        'Profit-making CPSEs below the section 135(1) thresholds were also expected to spend at least 2% of the previous year’s profit on CSR.',
        'Every CPSE must adopt a board-approved “CSR and Sustainability Policy” with a vision and mission; new projects approved by the board during the year amend the policy.',
        'Qualifying CPSEs spend at least 2% of the average net profits of the three preceding years. DPE said unspent CSR money of a CPSE would not lapse but be carried forward; the 2019 and 2020 amendments to section 135 now require unspent amounts to be transferred to an Unspent CSR Account (for ongoing projects) or to a Schedule VII fund for all companies.',
        'Priority to national development concerns (drinking water, toilets especially for girls, health, sanitation, education) and to deprived sections (SC, ST, OBC, minorities, BPL families, the elderly, women and girls, persons with disabilities).',
        'Alignment with core competence; project-mode execution with milestones; collaboration with other CPSEs.',
        'Sustainability in normal business (renewable energy, waste reduction, water, emissions, greener supply chains, safe products, employee welfare beyond the law) is expected but does not count as CSR spend.',
        'Preference to the “local area”, defined by the board, with an indicative local/non-local ratio; companies without a specific location may work anywhere in India.',
        'Stakeholder consultation, though the board decides; a narrative on the guidelines in the board’s report, and an annual sustainability report.',
        'Baseline surveys and impact assessments by external agencies (mandatory for mega projects), within the 5% overhead limit in the CSR Rules. Since 2021 the Rules themselves require impact assessment for companies with average CSR obligation of ₹10 crore or more, for projects of ₹1 crore or more.'
      ] },
      { type: 'h', text: 'Theme-based CSR (December 2018)' },
      { type: 'p', text: 'After the April 2018 CPSE Conclave, DPE’s guidelines of 10 December 2018 require a common annual theme for CPSE CSR (school education and health care for 2018–19), about 60% of annual CSR expenditure on the thematic programme, and preference to Aspirational Districts, with NITI Aayog piloting the programme. A CPSE working in an aspirational district designates a senior nodal officer, reports its projects to NITI Aayog, DPE and its ministry, and briefs the district’s Central Prabhari Officer. The guidelines replaced the 2016 advisory to spend 33% of CSR funds on sanitation and the Swachh Bharat Mission.' }
    ]
  }
];

/* ───────────── Chapter 3 · Board Effectiveness / Building Better Boards ───────────── */
LEARN.esg['esg-03'] = [
  {
    id: 'esg-03-t01', title: 'What makes a board effective',
    key: 'The board holds a position of trust: it defines the company’s purpose, sets strategy, shapes culture and takes a long-term view of value; its effectiveness is judged through composition, independence, the chair, diversity, engagement, appointments, code of conduct, conflict management, evaluation, succession planning and directors’ duties.',
    body: [
      { type: 'p', text: 'The board exists because a large body of shareholders cannot manage the company themselves. A small group of trustworthy people is entrusted with acting in the company’s best interests, so the board’s position is one of trust. Its contribution shows in leadership, vision, strategy, policies, monitoring, accountability to shareholders and stakeholders, and sustained performance.' },
      { type: 'p', text: 'An effective board defines the company’s purpose and sets a strategy to deliver it, shapes its culture and the way it does business, and identifies the main trends affecting long-term success, such as technological change or environmental impact, together with the principal risks. It understands how value is created over time, including intangible value that never appears in the financial statements: a trained workforce, intellectual property, brand recognition.' },
      { type: 'p', text: 'Boards are responsible for the long-term health of the company, while some investors want short-term returns. An effective board manages this tension and judges shareholder and stakeholder interests from the standpoint of long-term sustainable success.' },
      { type: 'h', text: 'Eleven factors' },
      { type: 'list', items: [
        'Board composition', 'Board independence', 'The chairman and the board', 'Board diversity', 'Engagement level of the board',
        'The appointment process', 'Code of conduct', 'Conflict management', 'Board evaluation', 'Succession planning', 'Duties, responsibilities and liabilities of directors'
      ] },
      { type: 'p', text: 'For each factor this chapter looks at the Companies Act, 2013 and the SEBI LODR Regulations, the stricter norms once proposed for “NSE Prime” companies, the voting guidelines of proxy advisory firms (IiAS, InGovern, SES), corporate codes abroad, and practice at Indian companies.' }
    ]
  },
  {
    id: 'esg-03-t02', title: 'Board composition under the Companies Act',
    key: 'Section 149 requires at least three directors in a public company, two in a private company and one in an OPC, a maximum of fifteen (more by special resolution), at least one director resident in India for 182 days in the financial year, a woman director in listed companies and public companies with paid-up capital of ₹100 crore or turnover of ₹300 crore, and one-third independent directors in listed companies.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '149(1)', name: 'Company to have Board of Directors', text: 'Every company shall have a Board of Directors consisting of individuals as directors and shall have— (a) a minimum number of three directors in the case of a public company, two directors in the case of a private company, and one director in the case of a One Person Company; and (b) a maximum of fifteen directors: Provided that a company may appoint more than fifteen directors after passing a special resolution: Provided further that such class or classes of companies as may be prescribed, shall have at least one woman director.' },
      { type: 'list', items: [
        'Woman director (Rule 3 of the Companies (Appointment and Qualifications of Directors) Rules, 2014): every listed company, and every other public company with paid-up share capital of ₹100 crore or more or turnover of ₹300 crore or more as on the last date of its latest audited financial statements. An intermittent vacancy must be filled by the next board meeting or within three months, whichever is later.',
        'Resident director (s.149(3)): at least one director who has stayed in India for a total of at least 182 days in the financial year; for a newly incorporated company, proportionately in its first year.',
        'Independent directors (s.149(4)): every listed public company must have at least one-third of its directors independent, with any fraction rounded off as one. The Central Government prescribes a minimum for other classes of public companies (Rule 4, see the topic on who is independent).'
      ] },
      { type: 'example', text: 'A listed company has eleven directors. One-third is 3.67, and the fraction is rounded off as one, so it needs at least four independent directors under section 149(4). If its chairperson is an executive director, the LODR Regulations push the requirement to half the board, six independent directors, and the stricter rule applies.' }
    ]
  },
  {
    id: 'esg-03-t03', title: 'Board composition under the LODR Regulations',
    key: 'Regulation 17(1) requires a listed entity’s board to have at least one woman director and at least half non-executive directors; one-third independent directors if the chair is a non-executive who is not a promoter or related to one, otherwise half; and, for the top 2,000 listed entities by market capitalisation, at least six directors, with an independent woman director in the top 1,000.',
    body: [
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 17(1)', name: 'Composition of board of directors', text: '(a) board of directors shall have an optimum combination of executive and non-executive directors with at least one woman director and not less than fifty per cent. of the board of directors shall comprise of non-executive directors; (b) where the chairperson of the board of directors is a non-executive director, at least one-third of the board of directors shall comprise of independent directors and where the listed entity does not have a regular non-executive chairperson, at least half of the board of directors shall comprise of independent directors: Provided that where the regular non-executive chairperson is a promoter of the listed entity or is related to any promoter or person occupying management positions at the level of board of director or at one level below the board of directors, at least half of the board of directors of the listed entity shall consist of independent directors.' },
      { type: 'list', items: [
        '“Related to any promoter”: if the promoter is a listed entity, its directors other than independent directors, its employees and nominees; if unlisted, its directors, employees and nominees.',
        'Independent woman director: top 500 listed entities from 1 April 2019, top 1,000 from 1 April 2020.',
        'Board size: at least six directors in the top 1,000 listed entities from 1 April 2019 and the top 2,000 from 1 April 2020 (market capitalisation at the end of the previous financial year).',
        'Separate chair and MD/CEO: SEBI had required the top 500 entities to separate the roles from April 2022; in February 2022 it made this voluntary.',
        'Continuation of directors: since 1 April 2024, a director of a listed entity may continue on the board only if shareholders have approved his appointment or reappointment at least once in every five years (regulation 17(1D)).'
      ] },
      { type: 'h', text: 'NSE Prime and proxy advisers' },
      { type: 'p', text: 'NSE Prime, modelled on Brazil’s Novo Mercado, was a voluntary framework of higher governance standards. It proposed a board of at least eight directors, a chair who is not a relative of the MD or CEO, more than half independent directors where public shareholding exceeds 50% (at least half otherwise), and at least two women directors, one of them independent. Proxy advisers suggest board sizes: IiAS prefers 6 to 15 members (in line with the Kotak Committee’s minimum of six, and warning that large boards may be swollen with family members and struggle to agree); InGovern prefers 7 to 15; SES prefers 6 to 15 and expects a rationale for any size outside that range.' }
    ]
  },
  {
    id: 'esg-03-t04', title: 'Who is an independent director: section 149(6)',
    key: 'An independent director is a non-executive, non-nominee director who, in the board’s opinion, has integrity and relevant expertise; is not a promoter or related to promoters or directors; has no pecuniary relationship beyond permitted limits; whose relatives’ holdings, debts and guarantees stay within prescribed limits; and who has not recently been KMP, an employee, auditor, or partner of a significant legal or consulting firm.',
    body: [
      { type: 'p', text: 'Section 2(47) refers to section 149(6), which defines an independent director as a director other than a managing director, a whole-time director or a nominee director who meets these tests:' },
      { type: 'list', items: [
        '(a) In the board’s opinion, a person of integrity with relevant expertise and experience.',
        '(b) Is not and was not a promoter of the company or its holding, subsidiary or associate company, and is not related to promoters or directors there.',
        '(c) Has or had no pecuniary relationship with the company, its holding, subsidiary or associate company, or their promoters or directors, during the two preceding financial years or the current year, other than remuneration as director or transactions not exceeding 10% of his total income.',
        '(d) No relative holds securities beyond face value of ₹50 lakh or 2% of paid-up capital; is indebted, or has given a guarantee or security, beyond the prescribed limit (₹50 lakh under Rule 4); or has any other pecuniary transaction amounting to 2% or more of the company’s gross turnover or total income.',
        '(e) Neither he nor a relative has been KMP or (for him) an employee in any of the three preceding financial years; has been an employee, proprietor or partner of the company’s audit, secretarial-practice or cost-audit firm, or of a legal or consulting firm that earned 10% or more of its turnover from the group; holds with relatives 2% or more of the voting power; or is the chief executive or director of a non-profit getting 25% or more of its receipts from the group or holding 2% or more of the votes.',
        '(f) Has the other qualifications prescribed (Rule 5: appropriate skills and experience in law, finance, management, sales, marketing, administration, research, governance, technical operations or other relevant disciplines).'
      ] },
      { type: 'h', text: 'Which unlisted companies need independent directors (Rule 4)' },
      { type: 'p', text: 'At least two independent directors are required in public companies with (i) paid-up share capital of ₹10 crore or more, (ii) turnover of ₹100 crore or more, or (iii) aggregate outstanding loans, debentures and deposits exceeding ₹50 crore, measured on the latest audited financial statements. A higher number applies where the audit committee composition needs it. Intermittent vacancies are filled by the next board meeting or within three months, whichever is later. A company that ceases to meet all three tests for three consecutive years is released until it meets one again. Unlisted joint ventures, wholly owned subsidiaries and dormant companies (s.455) are exempt.' },
      { type: 'example', text: 'Ms. R, a senior advocate, is proposed as an independent director of a listed company. Her law chamber received 12% of its gross fees last year from the company’s subsidiary. Under section 149(6)(e)(ii)(B) she is disqualified for three financial years, because the legal firm’s transactions with the group are 10% or more of the firm’s turnover; it does not matter that the payments were small for the company.' }
    ]
  },
  {
    id: 'esg-03-t05', title: 'Independence under the LODR and in practice',
    key: 'Regulation 16(1)(b) tightens section 149(6) for listed entities: no promoter-group link, a three-year look-back for pecuniary relationships, relatives’ dealings capped at the lower of 2% or ₹50 lakh, no material supplier, customer, lessor or lessee, a minimum age of 21, and no board interlock; proxy advisers and foreign codes go further, treating long tenure, large-shareholder links and interlocks as loss of independence.',
    body: [
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 16(1)(b)', name: 'Independent director', text: '“independent director” means a non-executive director, other than a nominee director of the listed entity: (i) who, in the opinion of the board of directors, is a person of integrity and possesses relevant expertise and experience; (ii) who is or was not a promoter of the listed entity or its holding, subsidiary or associate company or member of the promoter group of the listed entity; (iii) who is not related to promoters or directors in the listed entity, its holding, subsidiary or associate company; (iv) who, apart from receiving director’s remuneration, has or had no material pecuniary relationship with the listed entity, its holding, subsidiary or associate company, or their promoters, or directors, during the three immediately preceding financial years or during the current financial year; …' },
      { type: 'h', text: 'Where the LODR goes beyond the Act' },
      { type: 'list', items: [
        'Promoter group members are excluded, not only promoters.',
        'Look-back of three years (the Act uses two years for pecuniary relationships).',
        'Relatives’ holdings, debts, guarantees and other dealings together may not exceed 2% of gross turnover or total income or ₹50 lakh, whichever is lower.',
        'Employment look-back extends to companies in the promoter group; a relative who is an employee other than KMP is not a bar.',
        'Not a material supplier, service provider, customer, lessor or lessee of the listed entity.',
        'At least 21 years of age.',
        'Not a non-independent director of another company on whose board a non-independent director of the listed entity is independent (no board interlock).'
      ] },
      { type: 'h', text: 'Proxy advisers and others' },
      { type: 'list', items: [
        'IiAS does not treat as independent directors with board interlocks, representatives of shareholders holding over 2% or of lenders (even if not formally nominees), and those who fail the legal tests; former nominees may become independent once the investor exits; retired civil servants can be independent on PSU boards.',
        'InGovern: no professional relationship and no fees beyond sitting fees and commission; no reappointment of independent directors at companies with major governance failures.',
        'SES: any association with the company or group for more than ten years makes a director non-independent, whenever he was appointed.',
        'IFC’s indicative definition uses a five-year look-back on employment, advisers, significant customers and suppliers, auditors and family of executives, and excludes controlling persons and their wide family circle.',
        'Abroad: Malaysia (half the board independent, a majority in large companies); Singapore (independence in conduct, character and judgement; a majority independent where the chair is not); Finland (a majority independent of the company, two of them also independent of shareholders holding 10% or more; ten consecutive years counts against independence); Vietnam (at least one-third independent; substantial shareholder means 1% or more).'
      ] }
    ]
  },
  {
    id: 'esg-03-t06', title: 'Tenure of independent directors',
    key: 'An independent director holds office for up to five consecutive years, may be reappointed for one more term by special resolution, and after two terms must wait three years (with no association with the company) before reappointment; tenure before 1 April 2014 does not count, but proxy advisers count it and treat over ten years as non-independent, and foreign codes cap independence at nine years.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '149(10)–(11)', name: 'Term of independent director', text: '(10) Subject to the provisions of section 152, an independent director shall hold office for a term up to five consecutive years on the Board of a company, but shall be eligible for reappointment on passing of a special resolution by the company and disclosure of such appointment in the Board’s report. (11) Notwithstanding anything contained in sub-section (10), no independent director shall hold office for more than two consecutive terms, but such independent director shall be eligible for appointment after the expiration of three years of ceasing to become an independent director: Provided that an independent director shall not, during the said period of three years, be appointed in or be associated with the company in any other capacity, either directly or indirectly.' },
      { type: 'p', text: 'Any tenure on the date the Act commenced is not counted as a term. Regulation 25(2) of the LODR adopts the Act’s maximum tenure. Independent directors do not retire by rotation (s.149(13)).' },
      { type: 'h', text: 'What proxy advisers apply' },
      { type: 'list', items: [
        'IiAS counts tenure from first appointment, not from 1 April 2014, and treats over ten consecutive years (on the company or its parent or subsidiary) as non-independent; under its “visa rule” a director who will cross ten years within six months of reappointment is treated as non-independent; former directors without a three-year cooling-off, and former executives sitting with their old supervisors, are not independent. It expects aggregate three-year attendance of 75%.',
        'InGovern votes against reappointment beyond ten years in aggregate, does not support a former independent director returning in any capacity, nor a former non-independent director becoming independent, even after three years; it expects 75% attendance.',
        'SES reads the law so that a pre-2014 independent director’s first term ended by 31 March 2019, and raises concerns about appointments extending beyond that; it expects 75% attendance from independent and executive directors and 50% from other non-executives.'
      ] },
      { type: 'h', text: 'Abroad' },
      { type: 'p', text: 'Twenty-eight jurisdictions surveyed by the OECD set a maximum independent tenure of 5 to 15 years, 8 to 10 being most common. Singapore (from January 2022) requires a two-tier vote for independent directors serving beyond nine years. Malaysia’s 2021 Code limits independence to nine years; retaining one beyond that needs justification and annual two-tier approval, in which Tier 1 is the large shareholders (33% or more, the largest, or those who control the board) and Tier 2 the rest, and the resolution fails if the tiers differ or Tier 1 abstains. Vietnam caps cumulative independent service at nine years, after which the director may continue only as non-independent.' }
    ]
  },
  {
    id: 'esg-03-t07', title: 'Appointment, reappointment and removal of independent directors',
    key: 'Independent directors are chosen by a process independent of management (optionally from the IICA data bank), approved by shareholders with an explanatory statement justifying the choice, formalised by a letter of appointment, and in listed entities appointed, reappointed and removed by special resolution (with an alternative public-shareholder test); vacancies are filled within three months, and an independent director who resigns cannot become a whole-time director for one year.',
    body: [
      { type: 'list', items: [
        'Section 150: an independent director may be selected from the data bank maintained by the notified institute; due diligence remains the company’s responsibility. The appointment is approved in general meeting, and the explanatory statement must justify the choice and state that, in the board’s opinion, he fulfils the conditions of the Act (s.152(5) proviso).',
        'Schedule IV, Part IV: the appointment process is independent of management and balances skills, experience and knowledge; the explanatory statement says the appointee is independent of management.',
        'The letter of appointment sets out the term; the board’s expectations and the committees he will serve; fiduciary duties and liabilities; D&O insurance; the code of business ethics; the list of things a director should not do; and remuneration (fees, expenses, commission). Its terms are open for inspection by members and posted on the website.',
        'Reappointment is based on the report of performance evaluation (Schedule IV, Part V).',
        'Resignation and removal follow sections 168 and 169; a replacement is appointed within three months unless the board still meets the requirement (Schedule IV, Part VI).'
      ] },
      { type: 'h', text: 'Listed entities' },
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 25(2A)', name: 'Approval by special resolution', text: 'The appointment, re-appointment or removal of an independent director of a listed entity, shall be subject to the approval of shareholders by way of a special resolution: Provided that where a special resolution for the appointment of an independent director fails to get the requisite majority of votes but the votes cast in favour of the resolution exceed the votes cast against the resolution and the votes cast by the public shareholders in favour of the resolution exceed the votes cast against the resolution, then the appointment of such an independent director shall be deemed to have been made under sub-regulation (2A).' },
      { type: 'list', items: [
        'An independent director appointed under that proviso can be removed only by the same dual test (more votes for than against overall, and among public shareholders).',
        'No alternate director for an independent director of a listed entity from 1 October 2018 (regulation 25(1)).',
        'The nomination and remuneration committee evaluates the board’s balance of skills and prepares a role description; it may use external agencies, consider diverse backgrounds and time commitments.',
        'A vacancy is filled at the earliest and within three months (regulation 25(6)), unless the board already meets the requirement.',
        'An independent director who resigns cannot be appointed as an executive or whole-time director of the entity, its holding, subsidiary or associate, or a promoter-group company, for one year (regulation 25(11)).'
      ] },
      { type: 'example', text: 'At a listed company with a 60% promoter, a special resolution to appoint an independent director gets 70% for and 30% against: it passes. At another, it gets 68% for (below the 75% needed), but more votes for than against overall and among public shareholders. The appointment is deemed made, and the same dual test then protects the director from removal by the promoter alone.' }
    ]
  },
  {
    id: 'esg-03-t08', title: 'Data bank, declarations, insurance and liability of independent directors',
    key: 'Every independent director must register in the IICA data bank and, unless exempt by experience, pass an online proficiency test (50% marks) within two years; must declare independence at the first board meeting each year and on any change, which the board must assess; top 1,000 listed and high value debt listed entities must buy D&O insurance for them; and an independent or non-executive director is liable only for acts within his knowledge through board processes, with consent or connivance, or without diligence.',
    body: [
      { type: 'list', items: [
        'Rule 6 of the Appointment and Qualifications Rules: an individual must apply online to the Indian Institute of Corporate Affairs, Manesar, for inclusion in the data bank for one year, five years or life before appointment (existing directors had thirteen months from the 2019 amendment); renewal within thirty days of expiry; a declaration of compliance with each section 149(7) declaration.',
        'Proficiency test within two years of inclusion; 50% aggregate marks; no limit on attempts. Exemptions: three years as director or KMP of a listed company, an unlisted public company with ₹10 crore capital, a qualifying foreign listed or US$2 million body corporate or a statutory corporation; specified senior government or regulator service; and ten years as an advocate or a practising CA, cost accountant or company secretary.',
        'A name removed for failing to pass may be restored on a fee of ₹1,000, in a separate category for one year within which the test must be passed.'
      ] },
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 25(8)–(9)', name: 'Declaration of independence', text: 'Every independent director shall, at the first meeting of the board in which he participates as a director and thereafter at the first meeting of the board in every financial year or whenever there is any change in the circumstances which may affect his status as an independent director, submit a declaration that he meets the criteria of independence as provided in clause (b) of sub-regulation (1) of regulation 16 and that he is not aware of any circumstance or situation, which exist or may be reasonably anticipated, that could impair or impact his ability to discharge his duties with an objective independent judgment and without any external influence. The board of directors of the listed entity shall take on record the declaration and confirmation submitted by the independent director under sub-regulation (8) after undertaking due assessment of the veracity of the same.' },
      { type: 'p', text: 'D&O insurance: from 1 January 2022 the top 1,000 listed entities (by market capitalisation on 31 March of the preceding year) must take Directors and Officers insurance for all their independent directors, for the sum and risks the board decides (regulation 25(10)); a high value debt listed entity must do the same (regulation 25(12)).' },
      { type: 'section', act: 'Companies Act, 2013', sec: '149(12)', name: 'Limited liability of non-executive directors', text: 'Notwithstanding anything contained in this Act,— (i) an independent director; (ii) a non-executive director not being promoter or key managerial personnel, shall be held liable, only in respect of such acts of omission or commission by a company which had occurred with his knowledge, attributable through Board processes, and with his consent or connivance or where he had not acted diligently.' },
      { type: 'p', text: 'Regulation 25(5) gives independent directors the same protection for contraventions of the LODR. Courts apply the same idea in cheque-bounce cases under section 141 of the Negotiable Instruments Act: a non-executive or independent director who did not sign the cheque and was not in charge of day-to-day business is not vicariously liable on general allegations.' },
      { type: 'caselaw', ref: 'cl-01', text: 'Pooja Ravinder Devidasani v. State of Maharashtra (Supreme Court, 2014): a non-executive director is not liable under s.141 of the NI Act merely because she was a director; the complaint must show she was in charge of and responsible for the conduct of the business when the offence was committed.' },
      { type: 'caselaw', ref: 'cl-02', text: 'Sunita Palita v. Panchami Stone Quarry (Supreme Court, 2022): independent and non-executive directors who did not sign the cheques and had no role in day-to-day affairs could not be prosecuted for dishonour on bare averments; the complaint was quashed against them.' },
      { type: 'caselaw', ref: 'cl-03', text: 'Har Sarup Bhasin v. Origo Commodities India (Delhi High Court, 2020): an independent director not attributed any specific role in day-to-day affairs and not a signatory to the cheque cannot be fastened with vicarious liability.' }
    ]
  },
  {
    id: 'esg-03-t09', title: 'Code for Independent Directors (Schedule IV)',
    key: 'Schedule IV sets nine guidelines of professional conduct (integrity, objectivity, bona fide action, time, no extraneous considerations, no abuse, keeping independence, telling the board if lost, promoting good governance), eight roles (independent judgement on strategy and risk, evaluation, scrutiny of management, integrity of financial information, protecting minorities, balancing interests, pay and appointments, arbitration) and thirteen duties.',
    body: [
      { type: 'h', text: 'I. Professional conduct' },
      { type: 'p', text: 'An independent director upholds ethical standards of integrity and probity; acts objectively and constructively; exercises responsibilities bona fide in the company’s interest; devotes enough time for informed decisions; allows no extraneous considerations to vitiate independent judgement, whether concurring or dissenting; does not abuse his position for personal or associates’ advantage; refrains from any action that would lose his independence and immediately informs the board if circumstances make him lose it; and helps the company implement best governance practice.' },
      { type: 'h', text: 'II. Role and functions' },
      { type: 'list', items: [
        'Bring independent judgement to the board’s deliberations, especially on strategy, performance, risk management, resources, key appointments and standards of conduct.',
        'Bring an objective view to the evaluation of the board and management.',
        'Scrutinise management’s performance against agreed goals and monitor performance reporting.',
        'Satisfy themselves on the integrity of financial information and that financial controls and risk management systems are robust and defensible.',
        'Safeguard the interests of all stakeholders, particularly minority shareholders, and balance conflicting interests.',
        'Determine appropriate remuneration of executive directors, KMP and senior management, and play a prime role in appointing and, where necessary, recommending their removal.',
        'Moderate and arbitrate in the company’s interest where management and shareholders conflict.'
      ] },
      { type: 'h', text: 'III. Duties' },
      { type: 'list', items: [
        'Undertake induction and keep skills and knowledge of the company up to date; seek clarification and, where necessary, outside professional advice at the company’s expense.',
        'Strive to attend all board and committee meetings and the general meetings; participate constructively in committees they chair or sit on.',
        'Where they have concerns that are not resolved, insist that they are recorded in the minutes.',
        'Keep well informed about the company and its environment; not unfairly obstruct a properly functioning board or committee.',
        'Ensure adequate deliberation before approving related party transactions and satisfy themselves that they are in the company’s interest.',
        'Ensure an adequate, functional vigil mechanism and that whistle-blowers are not prejudiced.',
        'Report concerns about unethical behaviour, actual or suspected fraud or breach of the code of conduct.',
        'Protect the legitimate interests of the company, shareholders and employees within their authority; keep confidential information, including unpublished price sensitive information, confidential unless the board approves or law requires disclosure.'
      ] },
      { type: 'p', text: 'Independent directors also hold at least one separate meeting a year without non-independent directors and management (Part VII), and their performance is evaluated by the whole board other than the director being evaluated (Part VIII). For government companies, certain parts of the Schedule apply only where the ministry has not specified its own requirements.' }
    ]
  },
  {
    id: 'esg-03-t10', title: 'The lead independent director',
    key: 'Indian law does not require it, but international good practice designates a lead or senior independent director to act as liaison between independent directors and the chair, chair executive sessions, help set agendas and information flows, lead the chair’s appraisal, and be a contact for shareholders, especially where the chair is not independent.',
    body: [
      { type: 'p', text: 'The lead independent director is an intermediary between the chair, the board and its stakeholders. He watches whether the chair is performing to the board’s satisfaction, keeps the chair–CEO relationship working without letting it become too close or powerful, coordinates the non-employee directors and advises the chair on matters such as the meeting schedule and the retention of advisers.' },
      { type: 'list', items: [
        'Principal liaison between independent directors and the chair.',
        'Sets the agenda for and presides at executive sessions of independent directors.',
        'Advises on the schedule of board meetings, and approves with the chair the agendas and the need for special meetings.',
        'Advises the chair on the quality, quantity and timeliness of information from management.',
        'Recommends retention of advisers who report directly to the board; interviews board candidates with the nominating committee chair.',
        'Helps ensure compliance with the governance guidelines, chairs the board when the chair is absent, and acts as a channel to shareholders.'
      ] },
      { type: 'h', text: 'International codes' },
      { type: 'list', items: [
        'UK Code (2018, carried into the 2024 Code): the board appoints a senior independent director as a sounding board for the chair and an intermediary for directors and shareholders; led by him, the non-executives meet without the chair at least annually to appraise the chair.',
        'Malaysia (2021): the role of any senior independent director is explained in the board charter (sounding board, intermediary, contact point for shareholders); as nominating committee chair he leads succession planning and the annual effectiveness review.',
        'Italy (2020): a lead independent director is appointed where the chair is the CEO or has significant managerial powers, where the chair controls the company, or, in large companies, where a majority of independent directors ask; he coordinates the independent directors and their meetings.',
        'Singapore (2018) and Vietnam (2019): a lead independent director where the chair is not independent or the roles of chair and CEO are combined.'
      ] },
      { type: 'example', text: 'At a promoter-run listed company, the promoter is executive chairman and MD. The board names its senior-most independent director as lead independent director. He chairs the annual meeting of independent directors that reviews the chairman’s performance, collects concerns about late board papers and agrees a seven-day circulation rule with the chairman, and meets two institutional investors who were uneasy about a group-company transaction.' }
    ]
  },
  {
    id: 'esg-03-t11', title: 'Chairman and CEO: separating the roles',
    key: 'The chair leads the board and sets its agenda while the CEO runs the business; section 203 bars one individual from being both chairperson and MD or CEO unless the articles provide otherwise or the company has a single business, SEBI’s mandatory separation for the top 500 became voluntary in 2022, and international codes generally require separation or a lead independent director.',
    body: [
      { type: 'p', text: 'Good boards are created by good chairmen. The chair sets the tone of board discussions and expectations on culture and values, sets the agenda with the executive directors and company secretary, ensures directors receive accurate, timely and clear information, and ensures communication with shareholders. The Companies Act does not recognise a standing chairman as an office: in law a chairman is elected to take the chair at a meeting, and all directors have broadly equal responsibilities. The CEO (s.2(18): an officer designated as such) develops and implements strategy, makes major decisions, manages operations and resources and is the link between the board and operations, accountable to the board.' },
      { type: 'p', text: 'If one person does both jobs, the person monitored is also leading the monitors, so accountability weakens. Separation gives the board a channel to express its views on management, lets the chair guide and give feedback to the CEO, lets the chair focus on shareholders, long-term strategy, governance and succession while the CEO runs the company.' },
      { type: 'section', act: 'Companies Act, 2013', sec: '203(1), first proviso', name: 'Chairperson and MD/CEO', text: 'Provided that an individual shall not be appointed or reappointed as the chairperson of the company, in pursuance of the articles of the company, as well as the managing director or Chief Executive Officer of the company at the same time after the date of commencement of this Act unless,— (a) the articles of such a company provide otherwise; or (b) the company does not carry multiple businesses.' },
      { type: 'p', text: 'The proviso does not apply to public companies with paid-up capital of ₹100 crore or more and turnover of ₹1,000 crore or more that run multiple businesses and have a CEO for each. For listed entities, regulation 17(1B) of the LODR was to require the top 500 to have a non-executive chair unrelated to the MD/CEO from April 2022; SEBI made it voluntary in February 2022. IiAS data show the share of BSE 100 companies with separated roles rose from 57% in 2019 to 69% in 2022.' },
      { type: 'h', text: 'Chairperson Emeritus' },
      { type: 'p', text: 'Some companies give founders or long-serving leaders the title of Chairperson Emeritus. It has no status under the Act, and such persons are sometimes permanent invitees without a vote. IiAS prefers them in a mentoring role off the board and its committees, to avoid two power centres; SES assesses each case, noting there is no legal accountability for the role.' },
      { type: 'h', text: 'International' },
      { type: 'list', items: [
        'Malaysia (2021): chair and CEO are different people; the chair should not sit on the audit, nomination or remuneration committees (risk of self-review); papers at least five business days before meetings; committee meetings not combined with board meetings.',
        'Singapore (2018): separate persons, with the division of responsibilities in writing and a lead independent director where the chair is conflicted.',
        'UK Code: the roles are not exercised by one person and a CEO should not become chair of the same company; if proposed exceptionally, major shareholders are consulted and reasons published.',
        'King III and IV: the chair should be an independent non-executive director and not the CEO. ICGN encourages separation and a lead independent director where roles are combined. US investor principles (2017) accept an independent chair or a lead independent director.'
      ] },
      { type: 'p', text: 'Deloitte’s 2022 study of over 300 chairs identifies five forces reshaping the role: organisational governance needing more chair input, society expecting more from business, climate change, crisis leadership becoming normal, and board operations needing digital agility. Its India study adds that future boards will be younger, more diverse, digitally literate and selected for “what you know” rather than “who you know”.' }
    ]
  },
  {
    id: 'esg-03-t12', title: 'Board evaluation: the legal framework',
    key: 'The NRC specifies how the board, its committees and individual directors are evaluated (s.178(2)); independent directors review non-independent directors, the board and the chair at their separate meeting; the whole board (excluding the director concerned) evaluates independent directors and decides on their reappointment; listed and ₹25 crore public companies state the manner of evaluation in the board’s report.',
    body: [
      { type: 'h', text: 'Companies Act, 2013' },
      { type: 'list', items: [
        'Section 178(2): the nomination and remuneration committee identifies qualified persons, recommends their appointment and removal, and specifies the manner of effective evaluation of the board, its committees and individual directors, to be done by the board, by the NRC or by an independent external agency, and reviews implementation.',
        'Schedule IV, Part II(2): independent directors bring an objective view to evaluating the board and management.',
        'Schedule IV, Part VII: independent directors meet at least once a year without non-independent directors and management, to review the performance of non-independent directors and the board as a whole; review the chairperson’s performance, taking into account the views of executive and non-executive directors; and assess the quality, quantity and timeliness of information flow from management.',
        'Schedule IV, Parts V and VIII: the whole board, excluding the director being evaluated, evaluates each independent director; continuance or extension of the term depends on that report.',
        'Rule 8(4) of the Companies (Accounts) Rules, 2014: every listed company and every other public company with paid-up capital of ₹25 crore or more states in the board’s report the manner of formal annual evaluation of the board, its committees and individual directors (s.134(3)(p)).'
      ] },
      { type: 'h', text: 'LODR Regulations' },
      { type: 'list', items: [
        'Regulation 4(2)(f)(ii)(9): monitoring and reviewing the board evaluation framework is a key board function.',
        'Regulation 17(10): the entire board evaluates independent directors on their performance and their fulfilment of the independence criteria and independence from management; those being evaluated do not participate.',
        'Regulation 25(3)–(4): the separate meeting of independent directors reviews non-independent directors, the board and the chair, and the information flow.',
        'Regulation 19(4) with Part D of Schedule II: the NRC formulates criteria for evaluating independent directors and the board, devises a board diversity policy, and decides on extension of independent directors’ terms on the basis of their evaluation.',
        'The evaluation criteria for independent directors are disclosed in the corporate governance report under the NRC heading.'
      ] },
      { type: 'p', text: 'SEBI’s Guidance Note on Board Evaluation (January 2017) explains the subjects of evaluation, the process and criteria, feedback, action plans and disclosure, and is a useful reference for designing a process.' }
    ]
  },
  {
    id: 'esg-03-t13', title: 'Carrying out a board evaluation',
    key: 'A board evaluation covers the board as a whole (structure, dynamics, strategy, controls, monitoring, chair), each committee against its terms of reference, executive, independent and non-executive directors on role-specific parameters, and the chair; it should be forward-looking, facilitated externally from time to time, and followed by feedback and action, as Indian and foreign codes and leading Indian companies show.',
    body: [
      { type: 'p', text: 'Evaluation helps boards spot and correct governance problems, assess the balance of skills, identify gaps, build teamwork and improve coordination with management. It improves performance at the organisational, board and individual level. Annual assessment is a powerful tool to turn good boards into great boards.' },
      { type: 'h', text: 'What is evaluated' },
      { type: 'list', items: [
        'Board as a whole: structure (composition, diversity, competencies, charters, meeting frequency), dynamics (calendar, information, interaction with the CEO, agenda, cohesiveness, quality of participation), strategy, financial reporting and internal controls (including abusive RPTs, vigil mechanism, risk), monitoring, its supportive and advisory role, and the chair’s role.',
        'Committees: discharge of the terms of reference, process, effectiveness of recommendations, size and expertise, conduct of meetings.',
        'MD and executive directors: achievement of targets, business and operational plans, leadership, policy development balancing stakeholders, organisation structure, relationships with board, regulators and bankers.',
        'Independent directors: objective independent judgement, contribution to governance, adherence to the Schedule IV code, quality of participation, and whether management is held answerable.',
        'Non-executive directors: participation, commitment, use of expertise, stakeholder relationships, integrity and confidentiality, independence of behaviour, impact.',
        'Chair: relationships with the board and management, leadership, ease of raising concerns, constructive debate, communication with shareholders, personal integrity and knowledge.'
      ] },
      { type: 'h', text: 'International practice' },
      { type: 'list', items: [
        'Malaysia (2021): formal annual evaluation; large companies use independent experts at least every three years; evaluation should be forward-looking (mapping competencies against strategy); disclose how it was done, strengths and weaknesses found, actions and effect on composition; avoid box-ticking.',
        'UK Code: formal and rigorous annual evaluation of the board, committees, chair and directors; FTSE 350 companies externally facilitated at least every three years, the evaluator named in the annual report. The 2024 Code keeps the external evaluation expectation and asks for disclosure of outcomes and actions.',
        'Italy (2020): at least every three years before the board’s renewal, annually in large companies, with an external facilitator considered every three years. Finland: annual evaluation of operations and working methods. Vietnam: annual self-assessment, externally supported every three years. ASX: disclose the process and whether it was done each period. King IV: a formal evaluation at least every two years.'
      ] },
      { type: 'h', text: 'Indian practice' },
      { type: 'p', text: 'Hindustan Unilever uses an independent consultant to review its process. Bharti Airtel had its evaluation run online by an external firm for confidentiality, with results submitted through the company secretary. At Tech Mahindra and AU Small Finance Bank, the chair discusses results and gaps with each director. At Mindtree an external agency carries out the evaluation and the NRC chair discusses each director’s report with him and agrees actions with the chair and vice-chair.' },
      { type: 'example', text: 'An evaluation finds the board spends 80% of meeting time on compliance reports and 5% on strategy, and that no director has technology expertise although the company is digitising. The action plan: a consent agenda for routine items, an annual strategy off-site, a skills matrix showing the technology gap, and an NRC brief to recruit an independent director with digital experience. The next year’s board report describes these steps.' }
    ]
  },
  {
    id: 'esg-03-t14', title: 'Board diversity',
    key: 'Diversity means gender, ethnicity, age, skills and experience, not only one woman director; India mandates a woman director (an independent woman in the top 1,000 listed entities) and a board skills matrix in the annual report, women hold under a fifth of large-company board seats, and foreign codes set targets of 30–40% women.',
    body: [
      { type: 'p', text: 'Diverse boards bring more perspectives, avoid groupthink and challenge management better. India’s rules focus on gender, though social and professional diversity matter as much.' },
      { type: 'h', text: 'Gender diversity in India' },
      { type: 'list', items: [
        'Legal minimum: one woman director (s.149(1) and Rule 3; regulation 17(1)(a)), and one independent woman director in the top 1,000 listed entities.',
        'Credit Suisse: women held 17.3% of board seats in large Indian companies in 2021, up from 11.4% in 2015, still below the global average.',
        'IiAS: on 31 March 2022 women held 17.6% of NIFTY 500 directorships; 48.6% of those companies had two or more women directors; women chaired 22 boards and one in five NRC and CSR committees. On 31 December 2022, women held about 18% of BSE 100 board seats, and the count had stagnated for two years.',
        'One woman on a board of nine or ten is only 10%; for real effect women should be at least 30% of the board.'
      ] },
      { type: 'h', text: 'Competency diversity' },
      { type: 'p', text: 'Schedule V of the LODR requires a listed entity to disclose in its annual report a chart or matrix of the core skills, expertise and competencies the board has identified as needed for its business and sector and those actually available (from 2018–19), and the names of directors who have them (from 2019–20). Director competencies are technical (accounting and legal skills, industry knowledge, strategy and governance experience) and behavioural (influence, ability to synthesise complex information, time, honesty and integrity, ethical standards). The UK Guidance on Board Effectiveness and the ASX Principles also recommend a skills matrix for spotting gaps and planning succession.' },
      { type: 'h', text: 'International' },
      { type: 'list', items: [
        'Malaysia (2021): at least 30% women on all boards, with a plan and timeframe (three years or less) if not met, and attention to women in senior management; vague aspirational statements are not enough.',
        'Italy (2020): at least one-third of the board from the less represented gender. Vietnam (2019): at least two women or 30%. Germany: target values for women below the management board, a legal quota for supervisory boards, and a skills matrix including sustainability expertise. Finland: diversity principles with gender objectives reported. Singapore: a board diversity policy and progress disclosed.',
        'UK: the FCA’s listing rules (adopted in 2022, now in the UK Listing Rules) require a comply-or-explain statement on targets of at least 40% women on the board, at least one woman in a senior board position (chair, CEO, CFO or senior independent director) and at least one director from a minority ethnic background, with numerical data in tables. The Parker Review set a target of one ethnic-minority director on each FTSE 100 board by 2021 and FTSE 250 by 2024.',
        'USA: Nasdaq’s comply-or-explain diversity rule, approved by the SEC in August 2021, was struck down by the US Court of Appeals for the Fifth Circuit in December 2024 and no longer applies.',
        'Australia: women held 34.2% of ASX 200 board seats in November 2021, and no ASX 200 board was without women.'
      ] }
    ]
  },
  {
    id: 'esg-03-t15', title: 'Directors’ liabilities: DIN, number of directorships and vacation of office',
    key: 'A director must intimate his DIN to his companies within a month (s.156), may hold at most twenty directorships including ten public companies (s.165, penalty ₹2,000 a day up to ₹2 lakh), and his office falls vacant on disqualification, absence from all board meetings for twelve months, breach of section 184, court disqualification, conviction with six months’ imprisonment, removal, or loss of the office by virtue of which he was appointed (s.167).',
    body: [
      { type: 'p', text: 'Directors’ duties are codified in section 166 (Chapter 2). The Act also sets several personal obligations and limits.' },
      { type: 'list', items: [
        'Section 156: every director intimates his Director Identification Number to all companies of which he is a director within one month of receiving it.',
        'Section 165(1): no person may hold office as director, including alternate directorship, in more than twenty companies at a time, of which not more than ten may be public companies. Private companies that are holding or subsidiary companies of public companies count as public; dormant companies are excluded from the twenty.',
        'Section 165(2): members may by special resolution specify a lower limit for their directors.',
        'Section 165(6): a person who accepts a directorship in violation is liable to a penalty of ₹2,000 for each day after the first, up to ₹2 lakh.',
        'Under the LODR, a person may be a director in at most seven listed entities, and an independent director in at most seven (three if he is a whole-time director of a listed entity); committee memberships are limited to ten and chairmanships to five (regulations 17A and 26).'
      ] },
      { type: 'section', act: 'Companies Act, 2013', sec: '167(1)', name: 'Vacation of office of director', text: 'The office of a director shall become vacant in case— (a) he incurs any of the disqualifications specified in section 164: Provided that where he incurs disqualification under sub-section (2) of section 164, the office of the director shall become vacant in all the companies, other than the company which is in default under that sub-section; (b) he absents himself from all the meetings of the Board of Directors held during a period of twelve months with or without seeking leave of absence of the Board; (c) he acts in contravention of the provisions of section 184 relating to entering into contracts or arrangements in which he is directly or indirectly interested; (d) he fails to disclose his interest in any contract or arrangement in which he is directly or indirectly interested, in contravention of the provisions of section 184; (e) he becomes disqualified by an order of a court or the Tribunal; (f) he is convicted by a court of any offence, whether involving moral turpitude or otherwise and sentenced in respect thereof to imprisonment for not less than six months; (g) he is removed in pursuance of the provisions of this Act; (h) he, having been appointed a director by virtue of his holding any office or other employment in the holding, subsidiary or associate company, ceases to hold such office or other employment in that company.' },
      { type: 'list', items: [
        'For (e) and (f), the office is not vacated for thirty days from the conviction or order, and if an appeal is filed in that time, until seven days after it is disposed of, and further while any further appeal filed within seven days is pending.',
        'Section 167(2): a person who functions as director knowing the office has become vacant is punishable with a fine of ₹1 lakh to ₹5 lakh.',
        'Section 167(3): if all directors vacate office, the promoter or, failing him, the Central Government appoints directors until the general meeting appoints them.',
        'Section 167(4): a private company’s articles may add further grounds of vacation.'
      ] },
      { type: 'example', text: 'Mr. K is a director of A Ltd. and of B Ltd., which has not filed financial statements for three years. He is disqualified under section 164(2) and his office falls vacant in A Ltd. by section 167(1)(a), but not in B Ltd., the defaulting company, where he is needed to cure the default.' }
    ]
  },
  {
    id: 'esg-03-t16', title: 'Resignation and removal of directors',
    key: 'A director resigns by written notice effective on receipt or a later date he specifies, remaining liable for offences during his tenure, and the company informs the Registrar (s.168); a company may remove a director by ordinary resolution on special notice after giving him a reasonable hearing and circulating his representation, but a second-term independent director needs a special resolution, and Tribunal-appointed and proportional-representation directors cannot be removed this way (s.169).',
    body: [
      { type: 'h', text: 'Resignation (section 168)' },
      { type: 'list', items: [
        'Written notice to the company; the board takes note, the company intimates the Registrar in Form DIR-12 within thirty days, and the resignation is placed in the directors’ report at the next general meeting.',
        'The director may also send the Registrar a copy with detailed reasons (Form DIR-11) within thirty days; this is optional.',
        'Effective from the date the notice is received or a later date specified in it, whichever is later; the director remains liable for offences committed during his tenure.',
        'If all directors resign or vacate office, the promoter or the Central Government appoints directors until the general meeting does.',
        'For listed entities, the LODR requires the detailed reasons for an independent director’s resignation, and his confirmation that there are no other material reasons, to be disclosed to the stock exchanges within seven days (Schedule III).'
      ] },
      { type: 'h', text: 'Removal (section 169)' },
      { type: 'section', act: 'Companies Act, 2013', sec: '169(1)', name: 'Removal of directors', text: 'A company may, by ordinary resolution, remove a director, not being a director appointed by the Tribunal under section 242, before the expiry of the period of his office after giving him a reasonable opportunity of being heard: Provided that an independent director re-appointed for second term under sub-section (10) of section 149 shall be removed by the company only by passing a special resolution and after giving him a reasonable opportunity of being heard: Provided further that nothing contained in this sub-section shall apply where the company has availed itself of the option given to it under section 163 to appoint not less than two thirds of the total number of directors according to the principle of proportional representation.' },
      { type: 'list', items: [
        'Special notice (s.115) is needed for the removal resolution and for appointing a replacement at the same meeting.',
        'The company sends a copy to the director forthwith; he may be heard at the meeting, whether or not he is a member.',
        'His written representation is mentioned in the notice and sent to members if time permits; otherwise he may require it to be read at the meeting, unless the Tribunal finds the right is being abused for needless publicity of defamatory matter.',
        'A replacement appointed at the meeting holds office only until the removed director’s term would have ended; otherwise the vacancy is filled as a casual vacancy, but the board cannot reappoint the removed director.',
        'The removed director keeps any right to compensation or damages under his contract.'
      ] },
      { type: 'example', text: 'Shareholders holding 2% of a company’s shares want to remove a non-executive director. They give special notice signed by members holding at least 1% of voting power (or shares paid up to ₹5 lakh) at least fourteen days before the meeting. The company sends a copy to the director, who sends a representation. It is circulated with the notice, he speaks at the meeting, and the resolution needs a simple majority.' }
    ]
  },
  {
    id: 'esg-03-t17', title: 'Company secretary, director training and succession planning',
    key: 'The company secretary is a whole-time KMP in listed and ₹10 crore companies, the compliance officer of listed entities and the board’s adviser on governance, induction and information; boards must encourage continuing director training; and succession planning for the board, the CEO and KMP is a key board function, usually run through the NRC with a skills matrix.',
    body: [
      { type: 'h', text: 'The company secretary' },
      { type: 'list', items: [
        'Section 2(24) defines the company secretary by reference to the Company Secretaries Act, 1980; section 2(51) makes the CS a key managerial personnel and section 2(60) an officer in default.',
        'Section 203 with Rule 8A: every listed company and every other company with paid-up capital of ₹10 crore or more must have a whole-time company secretary.',
        'Section 205 lists the CS’s functions: reporting to the board on compliance, ensuring compliance with Secretarial Standards, and discharging prescribed duties; section 204 makes practising CSs secretarial auditors.',
        'Regulation 6(1) of the LODR: every listed entity appoints a qualified company secretary as compliance officer.'
      ] },
      { type: 'p', text: 'The CS is the link between the company, its board, shareholders, stakeholders and regulators; a confidant of the board who promotes a culture of independence; responsible for board procedures, guidance on directors’ duties and powers, and compliance; and the conscience keeper of the company. To make the board effective, the CS should report to the chair on governance matters, ensure high-quality information reaches the board and committees, organise induction and development of directors in line with the evaluation results, and review periodically with the chair whether governance processes are fit for purpose. Malaysian and Vietnamese codes describe a similar advisory role: meeting logistics and minutes, advice on roles and disclosures, orientation and training, general meetings, governance developments and stakeholder engagement.' },
      { type: 'h', text: 'Training and familiarisation' },
      { type: 'p', text: 'New directors should be trained on the business model and risk profile, their responsibilities, governance and the code of conduct. Regulation 4(2)(f)(iii)(4) requires the board to encourage continuing training, and regulation 25(7) requires familiarisation programmes for independent directors, with details on the website.' },
      { type: 'h', text: 'Succession planning' },
      { type: 'p', text: 'About two-thirds of the BSE 500 are family businesses, many still not separating ownership and management, so CEO succession is sensitive. Succession planning identifies and develops future leaders so that the board keeps the right skills when directors resign, retire or die. The Companies Act has no specific provision; it usually sits in the NRC’s terms of reference. Regulation 4(2)(f)(ii)(3) makes selecting and replacing KMP and overseeing succession planning a key board function, and regulation 17(4) requires the board to ensure plans for orderly succession of board members and senior management. Leading practices: a skills matrix linked to strategy, robust annual evaluations with occasional external facilitation, written director qualification standards, review of committee and leadership needs, attention to investor views on composition, an independent mindset through diversity, and mentoring for new directors. Malaysia, Singapore, Italy, Germany and Vietnam all place succession planning with the nominating committee or board.' }
    ]
  },
  {
    id: 'esg-03-t18', title: 'Conflicts of interest and related party transactions under the Companies Act',
    key: 'Related parties under section 2(76) include directors, KMP and their relatives, firms and companies connected with them, and group companies; section 188 requires board consent for seven types of contract with them, and shareholders’ approval (with related members not voting) above Rule 15 thresholds, unless the transaction is in the ordinary course and at arm’s length; breach makes the contract voidable and carries a penalty of ₹25 lakh (listed) or ₹5 lakh.',
    body: [
      { type: 'p', text: 'The board should assign enough non-executive directors capable of independent judgement to tasks with potential conflicts; senior management must disclose material transactions in which they have a personal interest; and materially significant related party transactions must be adequately disclosed.' },
      { type: 'h', text: 'Who is a related party (section 2(76))' },
      { type: 'list', items: [
        'A director or KMP, or his relative.',
        'A firm in which a director, manager or his relative is a partner; a private company in which a director or manager or his relative is a member or director; a public company in which a director or manager is a director and holds, with relatives, more than 2% of paid-up capital.',
        'A body corporate whose board or MD is accustomed to act on a director’s or manager’s advice, and any person on whose advice a director or manager is accustomed to act (professional advice excepted).',
        'A holding, subsidiary or associate company, a fellow subsidiary, and an investing company or venturer.'
      ] },
      { type: 'section', act: 'Companies Act, 2013', sec: '188(1)', name: 'Related party transactions', text: 'Except with the consent of the Board of Directors given by a resolution at a meeting of the Board and subject to such conditions as may be prescribed, no company shall enter into any contract or arrangement with a related party with respect to— (a) sale, purchase or supply of any goods or materials; (b) selling or otherwise disposing of, or buying, property of any kind; (c) leasing of property of any kind; (d) availing or rendering of any services; (e) appointment of any agent for purchase or sale of goods, materials, services or property; (f) such related party’s appointment to any office or place of profit in the company, its subsidiary company or associate company; and (g) underwriting the subscription of any securities or derivatives thereof, of the company.' },
      { type: 'list', items: [
        'Shareholders’ prior approval by resolution is needed above Rule 15(3) limits: goods, leasing or services of 10% or more of turnover; property of 10% or more of net worth; an office or place of profit at monthly remuneration above ₹2.5 lakh; underwriting remuneration above 1% of net worth (limits cumulative for the year).',
        'No member who is a related party votes on the resolution, except where 90% or more of members are relatives of promoters or related parties.',
        'The section does not apply to transactions in the ordinary course of business at arm’s length (“as if they were unrelated”); shareholders’ approval is not needed for transactions between a holding company and its wholly owned subsidiary whose accounts are consolidated.',
        'Rule 15(1): the board agenda discloses the related party and relationship, nature, duration and material terms, value, advances, pricing method and any factors not considered; an interested director is not present during the discussion.',
        'Section 188(2): contracts are referred to in the board’s report with justification (Form AOC-2).',
        'Section 188(3)–(5): a contract entered without approval and not ratified within three months is voidable; interested directors indemnify the company; the company may recover losses; penalty ₹25 lakh for a listed company and ₹5 lakh for others on the director or employee who authorised it.'
      ] }
    ]
  },
  {
    id: 'esg-03-t19', title: 'Related party transactions under regulation 23 of the LODR',
    key: 'A listed entity needs a board-approved RPT policy reviewed every three years; all RPTs and material modifications need prior approval of the independent directors on the audit committee (omnibus approval possible for repetitive transactions); material RPTs (above ₹1,000 crore or 10% of consolidated turnover, or 5% for brand and royalty) need shareholders’ approval with no related party voting; and RPTs are disclosed half-yearly.',
    body: [
      { type: 'p', text: 'Regulation 2(1)(zc) defines a related party transaction as a transfer of resources, services or obligations between the listed entity or its subsidiary and a related party of either; and, from 1 April 2023, between them and any other person where the purpose and effect is to benefit a related party, whether or not a price is charged. Preferential issues under the ICDR Regulations, uniform corporate actions (dividend, split, rights, bonus, buy-back) and deposits accepted by banks and NBFCs on uniform terms are excluded.' },
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 23(1)–(2)', name: 'Policy and audit committee approval', text: '(1) The listed entity shall formulate a policy on materiality of related party transactions and on dealing with related party transactions including clear threshold limits duly approved by the board of directors and such policy shall be reviewed by the board of directors at least once every three years and updated accordingly: Provided that a transaction with a related party shall be considered material, if the transaction(s) to be entered into individually or taken together with previous transactions during a financial year, exceeds rupees one thousand crore or ten per cent of the annual consolidated turnover of the listed entity as per the last audited financial statements of the listed entity, whichever is lower. (2) All related party transactions and subsequent material modifications shall require prior approval of the audit committee of the listed entity: Provided that only those members of the audit committee, who are independent directors, shall approve related party transactions.' },
      { type: 'list', items: [
        'Brand usage or royalty payments are material if they exceed 5% of annual consolidated turnover (regulation 23(1A)).',
        'The audit committee defines “material modifications” in the policy. A subsidiary’s RPT to which the listed entity is not a party needs the listed entity’s audit committee approval if it exceeds 10% of consolidated turnover, and from 1 April 2023 10% of the subsidiary’s standalone turnover; not where the subsidiary is itself listed and bound by regulation 23.',
        'Omnibus approval: only for repetitive transactions, on criteria set by the committee, specifying parties, nature, period, maximum amount, indicative price and formula; up to ₹1 crore per transaction where details cannot be foreseen; reviewed quarterly; valid for one year.',
        'Material RPTs and material modifications need shareholders’ prior approval, and no related party may vote, whether or not party to the transaction. Exempt: resolution plans approved under section 31 of the IBC (disclosed within a day).',
        'Regulation 23(5): sub-regulations (2) to (4) do not apply to transactions between two government companies, between a holding company and its wholly owned subsidiary, or between two wholly owned subsidiaries, whose accounts are consolidated and placed before shareholders.',
        'Disclosure: RPT disclosures to the exchanges every six months, on the date of publication of financial results from 1 April 2023, and on the website.'
      ] },
      { type: 'p', text: 'SEBI has continued to refine regulation 23, including industry standards on the minimum information placed before the audit committee and shareholders for RPT approval (applicable from 2025); the current text should be checked before advising on a transaction.' },
      { type: 'example', text: 'A listed company with consolidated turnover of ₹8,000 crore plans to buy components worth ₹900 crore this year from a promoter-group company. The materiality threshold is the lower of ₹1,000 crore and 10% of turnover (₹800 crore), so the transaction is material. It needs prior approval of the independent directors on the audit committee and then of shareholders, where no related party (including promoters not party to the deal) may vote, even if the price is at arm’s length.' }
    ]
  },
  {
    id: 'esg-03-t20', title: 'Directors and the prevention of insider trading',
    key: 'Sections 194 and 195 were dropped from the Companies Act, leaving insider trading to the SEBI (PIT) Regulations, 2015, under which the board must adopt a code of fair disclosure and a policy on legitimate purposes, maintain a structured digital database, approve a code of conduct for designated persons, ensure internal controls reviewed annually by the audit committee, and set up a leak-inquiry policy and whistle-blower channel.',
    body: [
      { type: 'p', text: 'An “insider” is a connected person or anyone in possession of or with access to unpublished price sensitive information (UPSI). UPSI is information, not generally available, that is likely to materially affect the price if published, ordinarily including financial results, dividends, changes in capital structure, mergers, demergers, acquisitions, delistings, disposals and expansion, and changes in KMP. An amendment notified on 11 March 2025 (in force from 10 June 2025) added eleven items to this illustrative list, aligning it with LODR regulation 30: changes in ratings (other than ESG ratings); proposed fund raising; agreements that may affect management or control; fraud or defaults by the company, its promoter, directors, KMP or subsidiary, or the arrest of KMP, a promoter or a director; resolution plans, restructuring or one-time settlements of bank loans; admission of winding-up or insolvency petitions; initiation of a forensic audit; actions or orders by regulatory, enforcement or judicial authorities; the outcome of litigation or disputes; guarantees, indemnities or surety for third parties outside the normal course of business; and the grant, withdrawal, surrender, cancellation or suspension of key licences or approvals. UPSI from outside sources must be entered in the structured digital database within two calendar days.' },
      { type: 'list', items: [
        'Regulation 3: no insider may communicate UPSI, and no person may procure it, except for legitimate purposes, performance of duties or legal obligations. The board makes a policy for determining “legitimate purposes” (for example sharing with lenders, advisers, auditors, merchant bankers), and recipients become insiders bound to confidentiality.',
        'UPSI may be shared for a transaction attracting an open offer, or one that does not if the information is made public at least two trading days before the deal, where the board thinks it in the company’s interest, under confidentiality agreements.',
        'Structured digital database: names and PAN of persons sharing and receiving UPSI, maintained internally with time-stamping and audit trails, preserved for at least eight years.',
        'Regulation 4: trading while in possession of UPSI is presumed to be motivated by it; defences include inter-se transfers between insiders with the same information, block deals, statutory obligations, pre-priced ESOP exercises, Chinese walls in non-individual insiders, and trading plans. Connected persons bear the onus of proving they did not have UPSI.',
        'Regulation 5: trading plans approved by the compliance officer and disclosed to the exchanges, irrevocable once approved. The module states the original conditions (six-month cool-off, twelve-month minimum, no trading near results); A 2024 amendment (notified 25 June 2024, in force from 24 September 2024) eased these: the cool-off is now 120 calendar days, the twelve-month minimum period was removed, the insider may set an optional price limit (an upper limit for buys, a lower one for sells), the compliance officer must approve or reject the plan within two trading days, and deviations are allowed for permanent incapacity, bankruptcy or operation of law.',
        'Regulation 8: the board formulates and publishes a code of practices and procedures for fair disclosure of UPSI, following Schedule A.',
        'Regulation 9: the board ensures the CEO or MD formulates a code of conduct for designated persons and their immediate relatives (Schedule B), with a compliance officer. Designated persons include employees with access to UPSI, promoters, the CEO and two levels below in the company and material subsidiaries, and support staff with access.',
        'Regulation 9A: adequate internal controls; the audit committee reviews compliance at least once a year; a board-approved policy for inquiry into leaks of UPSI, prompt reporting to SEBI; a whistle-blower policy covering leaks.'
      ] },
      { type: 'example', text: 'A director learns at a board meeting that quarterly profit has halved and buys put options through his brother-in-law before the results are published. He is an insider in possession of UPSI, the trade is presumed to be motivated by it, and the immediate relative’s trade is covered by the code of conduct. The company’s leak-inquiry policy requires the compliance officer to investigate and inform SEBI.' }
    ]
  },
  {
    id: 'esg-03-t21', title: 'Code of conduct and checking board effectiveness',
    key: 'The board of a listed entity lays down a code of conduct for directors and senior management, including the duties of independent directors, with annual affirmation and a CEO declaration in the annual report; the FRC’s Guidance on Board Effectiveness (2018) and a checklist of practical questions help boards test how well they work.',
    body: [
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 17(5)', name: 'Code of conduct', text: '(a) The board of directors shall lay down a code of conduct for all members of board of directors and senior management of the listed entity. (b) The code of conduct shall suitably incorporate the duties of independent directors as laid down in the Companies Act, 2013.' },
      { type: 'p', text: 'All directors and senior management affirm compliance annually (regulation 26(3)), the code is posted on the website, and the annual report carries a declaration signed by the CEO that they have affirmed compliance (Schedule V). Senior management must also disclose to the board material transactions in which they have a personal interest conflicting with the company’s (regulation 26(5)).' },
      { type: 'h', text: 'UK Guidance on Board Effectiveness' },
      { type: 'p', text: 'The Financial Reporting Council issued revised Guidance in July 2018 to support the UK Code. It is not mandatory or prescriptive: it suggests good practice on culture, workforce engagement, shareholder relations, diversity and committee work (including remuneration), and includes questions boards can ask themselves or management. It also reminds boards that sound procedure still matters.' },
      { type: 'h', text: 'A quick board effectiveness check' },
      { type: 'list', items: [
        'Are most directors independent, and does the board collectively have the required competencies, with at least one with deep industry experience?',
        'Is there a board manual with terms of reference for the board, committees and directors, the code of conduct and a forward agenda for the year?',
        'Does each new director get an orientation and meet senior staff before the first meeting, and are directors offered continuing education?',
        'Do directors attend regularly, show interest, and get support when asking awkward questions?',
        'Does the chair seek each director’s views, discourage directors from fixing positions at the outset, and leave enough time for discussion after each management item?',
        'Are outside experts invited, and does the board hold in-camera sessions before and after meetings?',
        'Is an independent consultant used for evaluation; do committee chairs report to the board; is information timely and reliable?',
        'Does the board review risk management, approve the business plan and major spending, and work with the CEO on strategy?'
      ] }
    ]
  }
];
LEARN.esg['esg-03'].cases = {
  'cl-01': { title: 'Pooja Ravinder Devidasani v. State of Maharashtra', citation: '(2014) 16 SCC 1 (Supreme Court of India)', text: 'The appellant was a non-executive director of a company whose cheques were dishonoured. A complaint under section 138 read with section 141 of the Negotiable Instruments Act, 1881 named her along with the company’s officers.\n\nThe Supreme Court held that section 141 makes liable only persons who, when the offence was committed, were in charge of and responsible to the company for the conduct of its business. A non-executive director is not involved in day-to-day affairs and is not, merely by being a director, in charge of the business. The complaint must specifically aver how and in what manner the director was responsible.\n\nThe proceedings against her were quashed. The decision underlies the principle, also found in section 149(12) of the Companies Act, that non-executive and independent directors are liable only for what is attributable to them.' },
  'cl-02': { title: 'Sunita Palita v. Panchami Stone Quarry', citation: 'Supreme Court of India, 2022', text: 'Cheques issued by a company were dishonoured and complaints were filed against the company and its directors, including independent and non-executive directors who had not signed the cheques.\n\nThe Supreme Court held that an independent or non-executive director cannot be made vicariously liable under section 141 of the Negotiable Instruments Act without specific averments that he was in charge of and responsible for the conduct of the business at the relevant time. Being on the board, or attending meetings, is not enough; the complainant must show a role in the transaction.\n\nThe complaints against those directors were quashed. The case is regularly cited to protect independent directors from routine prosecution in cheque-bounce cases.' },
  'cl-03': { title: 'Har Sarup Bhasin v. Origo Commodities India Pvt. Ltd.', citation: 'Delhi High Court, 7 January 2020', text: 'An independent director was arrayed as an accused in complaints for dishonour of cheques issued by a company.\n\nThe Delhi High Court held that, in the absence of any specific role attributed to him for active participation in the day-to-day affairs and decisions of the company, and as he was not a signatory to the cheques, vicarious liability could not be fastened on him.\n\nThe summons were set aside against him. The module also notes a similar Delhi High Court ruling of December 2022 quashing proceedings against an independent director on general allegations.' }
};

/* ───────────── Chapter 4 · Board Processes through Secretarial Standards ───────────── */
LEARN.esg['esg-04'] = [
  {
    id: 'esg-04-t01', title: 'Secretarial Standards and where SS-1 applies',
    key: 'Section 118(10) makes every company observe the Secretarial Standards on board and general meetings issued by the ICSI and approved by the Central Government; SS-1 applies to board and committee meetings of all companies, including private and small companies, but not to a one-director OPC, a Section 8 company that is not in default of filings, or specified IFSC companies.',
    body: [
      { type: 'p', text: 'Secretarial Standards are a codified set of good governance practices that integrate, harmonise and standardise the diverse ways companies conduct meetings. They clarify the Act where it is silent or ambiguous, without overstepping or modifying it. Before the 2013 Act they were only recommendatory.' },
      { type: 'section', act: 'Companies Act, 2013', sec: '118(10)', name: 'Observance of Secretarial Standards', text: 'Every company shall observe secretarial standards with respect to general and Board meetings specified by the Institute of Company Secretaries of India constituted under section 3 of the Company Secretaries Act, 1980, and approved as such by the Central Government.' },
      { type: 'list', items: [
        'SS-1 (Meetings of the Board of Directors) and SS-2 (General Meetings) took effect on 1 July 2015; revised versions took effect on 1 October 2017. The ICSI issued further revised SS-1 and SS-2, approved by the Central Government and effective from 1 April 2024; among other changes, the board’s report must now state compliance with the applicable Secretarial Standards.',
        'Applies to all companies incorporated under the Act, including private and small companies, and to an OPC with more than one director.',
        'Banking, insurance, electricity and other companies under special Acts are covered if incorporated under the Act, but the special Act prevails over any inconsistent provision of SS-1.',
        'Applies to meetings of the statutory committees (audit, nomination and remuneration, CSR, stakeholders’ relationship); for voluntary or other committees, compliance is good practice.',
        'Companies that appoint independent directors voluntarily must follow the SS-1 provisions on independent directors.',
        'If a later change in the Act makes SS-1 inconsistent, the Act prevails from the date of change.'
      ] },
      { type: 'h', text: 'Where it does not apply' },
      { type: 'list', items: [
        'An OPC with only one director.',
        'Section 8 companies: exempt from section 118 as a whole (notification of 5 June 2015), so SS-1 does not apply, but only if the company has not defaulted in filing financial statements or annual returns (13 June 2017). Their minutes may be recorded within thirty days where the articles provide for confirmation by circulation.',
        'Specified IFSC public and private companies (unlisted companies licensed by the RBI, SEBI or IRDAI to operate from an IFSC in a multi-services SEZ): section 118(10) does not apply (notification of 4 January 2017).'
      ] },
      { type: 'p', text: 'SS-1 makes the company secretary responsible for overseeing the recording and implementation of board decisions. Where there is no company secretary, a director, another KMP or a person authorised by the board performs these functions.' }
    ]
  },
  {
    id: 'esg-04-t02', title: 'Convening a board meeting',
    key: 'Any director may summon a board meeting at any time, and the company secretary convenes one on a director’s requisition in consultation with the chairman; every meeting has a serial number, may be held at any time, place and day (but a meeting adjourned for want of quorum not on a national holiday), and the chairman may adjourn it unless a majority objects.',
    body: [
      { type: 'list', items: [
        'Para 1.1.1: any director may summon a meeting; the company secretary (or authorised person), on a director’s requisition, convenes it in consultation with the chairman, or in his absence the MD or whole-time director, unless the articles provide otherwise.',
        'An oral requisition not followed in writing is put in writing by the company secretary. If the chairman refuses to convene, the CS acts as the articles provide; if they are silent he cannot convene and tells the director, who may convene the meeting himself. The CS cannot summon a meeting on his own unless authorised.',
        'Para 1.1.2: the chairman may adjourn a meeting at any stage for any reason (shortage of time, curfew, force majeure), unless a majority of directors present at a quorate meeting objects.',
        'Para 1.2: every meeting has a serial number (for example 1/2026, 2/2026, or a continuous 120th, 121st), and an adjourned meeting keeps the original number (“12th Meeting (Adjourned)”).',
        'A meeting may be held at any time (practically, a convenient time, preferably working hours), on any day including a public holiday unless the articles say otherwise, and at any place in India or abroad, unless the articles fix a place; decisions at a meeting held elsewhere contrary to the articles cannot be implemented.',
        'A mere coincidental physical presence of all directors at one place is not a meeting.',
        'Committee and board meetings may be held on the same day with a reasonable gap. For equity-listed companies, the gap between the audit committee’s clearance of accounts and the board meeting should be as short as possible, preferably the same day, to avoid leakage (Schedule B, PIT Regulations).'
      ] },
      { type: 'section', act: 'Companies Act, 2013', sec: '174(4)', name: 'Meeting adjourned for want of quorum', text: 'Where a meeting of the Board could not be held for want of quorum, then, unless the articles of the company otherwise provide, the meeting shall automatically stand adjourned to the same day at the same time and place in the next week or if that day is a national holiday, till the next succeeding day, which is not a national holiday, at the same time and place.' },
      { type: 'p', text: 'National holidays are Republic Day (26 January), Independence Day (15 August), Gandhi Jayanti (2 October) and any other day the Central Government declares. The law does not stop an original meeting being held on a national holiday; it stops only a meeting adjourned for want of quorum.' },
      { type: 'example', text: 'A meeting is called for 8 August at 4 p.m. at the registered office, but quorum is not present. Unless the articles provide otherwise, it stands adjourned to the same day next week, 15 August, at 4 p.m. at the same place. Because 15 August is a national holiday, it is held on 16 August, and notice of the adjourned meeting goes to all directors, including those absent on 8 August.' }
    ]
  },
  {
    id: 'esg-04-t03', title: 'Meetings through video conferencing',
    key: 'Directors may attend board meetings in person or through video conferencing or other audio-visual means that record and recognise their participation (s.173(2)); Rule 3 sets the procedure (security, roll call, quorum check, recording, draft minutes within fifteen days), telephone participation does not count, and since June 2021 no matters are barred from virtual meetings.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '173(2)', name: 'Participation through video conferencing', text: 'The participation of directors in a meeting of the Board may be either in person or through video conferencing or other audio visual means, as may be prescribed, which are capable of recording and recognising the participation of the directors and of recording and storing the proceedings of such meetings along with date and time: Provided that the Central Government may, by notification, specify such matters which shall not be dealt with in a meeting through video conferencing or other audio visual means.' },
      { type: 'p', text: 'Rule 4 of the Meetings of Board Rules once barred approval of annual financial statements, the board’s report, prospectuses, audit committee meetings on accounts and mergers from being dealt with virtually (except where physical quorum existed). The Companies (Meetings of Board and its Powers) Amendment Rules, 2021 omitted Rule 4 with effect from June 2021, so all matters may now be transacted through video conferencing.' },
      { type: 'h', text: 'Rule 3 procedure' },
      { type: 'list', items: [
        'Arrangements to avoid failure of the connection; the chairperson and company secretary safeguard the meeting’s integrity with security and identification, proper equipment, recording, safe storage of recordings until the audit for the year is complete, and no unauthorised access; participants must see and hear each other clearly; a differently-abled director may be accompanied.',
        'The notice tells directors of the option and gives the details. A director intending to join virtually tells the chairperson or CS in advance; a declaration at the start of the calendar year is valid for the year (he may still attend in person after intimation); without intimation he is presumed to attend in person.',
        'Roll call at the start: each virtual director states his name, location, that he has received the agenda and papers, and that no one else is attending or has access at his location.',
        'The chairperson or CS names others present and confirms quorum, which the chairperson ensures throughout; virtual directors count towards quorum unless excluded for an item.',
        'The scheduled venue in the notice is deemed the place of the meeting, and statutory registers are placed there; virtual directors are deemed to sign them if they consent and it is minuted.',
        'Participants identify themselves before speaking; garbled statements are repeated; on a vote the chairperson calls the roll.',
        'At the end of each item the chairperson announces the decision and names any dissenters; the minutes disclose who attended virtually.',
        'Draft minutes are circulated within fifteen days; each director confirms or comments within seven days, failing which approval is presumed; the minutes are then entered and signed.'
      ] },
      { type: 'h', text: 'SS-1 on electronic participation' },
      { type: 'list', items: [
        '“Electronic mode” means video conferencing or other audio-visual means enabling all participants to communicate concurrently without an intermediary.',
        'Telephone or tele-conferencing is not electronic mode; a director who drops to the phone after a video failure is not counted for quorum.',
        'A director cannot arrange electronic participation from his own end; the company provides it.',
        'All directors may attend virtually, but at least one person (the chairman or company secretary, or someone the chairman authorises) must be physically present at the venue.'
      ] }
    ]
  },
  {
    id: 'esg-04-t04', title: 'Notice of a board meeting',
    key: 'Written notice specifying the serial number, day, date, time and full venue, and the option to attend electronically, goes to every director at his registered address at least seven days before the meeting (plus two days if posted), even for pre-scheduled meetings; urgent business may be taken at shorter notice if at least one independent director is present, failing which the decisions need ratification by one.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '173(3)', name: 'Notice of Board meeting', text: 'A meeting of the Board shall be called by giving not less than seven days’ notice in writing to every director at his address registered with the company and such notice shall be sent by hand delivery or by post or by electronic means: Provided that a meeting of the Board may be called at shorter notice to transact urgent business subject to the condition that at least one independent director, if any, shall be present at the meeting: Provided further that in case of absence of independent directors from such a meeting of the Board, decisions taken at such a meeting shall be circulated to all the directors and shall be final only on ratification thereof by at least one independent director, if any.' },
      { type: 'list', items: [
        'Mode (para 1.3.1): by hand, speed post, registered post, fax, e-mail or other electronic means. If a director has asked for a particular mode (say courier to his office), use it.',
        'Address: the postal or e-mail address registered with the company or, failing that, any address in his DIN registration.',
        'Issued by the company secretary or, if none, a director or authorised person.',
        'Contents: serial number, day, date, time and full address of the venue, and the option and details for electronic participation.',
        'Given even if meetings are held on pre-determined dates.',
        'Period: seven days, not seven clear days; exclude the date of the meeting but not the date of notice. Two extra days are added when sent by speed or registered post. The articles may prescribe longer, never shorter (except the urgent-business route).',
        'Where an alternate director acts, notice also goes to the original director.',
        'If the company has no independent director, decisions at a short-notice meeting are final only on ratification by a majority of directors, unless approved at the meeting by a majority of all directors.',
        'Adjourned meetings: notice to all directors; if the date is fixed at the meeting, forthwith; otherwise at least seven days before.'
      ] },
      { type: 'draft', title: 'Notice of a meeting of the Board', lines: [
        '^{{NAME OF COMPANY}} LIMITED',
        '^CIN: {{CIN}}',
        '^Registered Office: {{address}}',
        '',
        '>{{Date}}',
        'To,',
        'All the Directors of the Company',
        '',
        '^NOTICE OF THE {{serial number}} MEETING OF THE BOARD OF DIRECTORS',
        '',
        'Notice is hereby given that the {{serial number}} Meeting of the Board of Directors of {{Name of Company}} Limited will be held on {{day}}, {{date}} at {{time}} at {{full address of venue}}, [[to transact the business set out in the Agenda enclosed, together with the Notes on Agenda]].',
        '[[Directors who wish to participate through video conferencing are requested to intimate the Company Secretary at least {{number}} days before the Meeting, so that the necessary arrangements can be made; the link and access details will be sent separately.]]',
        '[[If a Director is unable to attend, he is requested to inform the Company Secretary so that leave of absence may be placed before the Board.]]',
        '',
        '>For {{Name of Company}} Limited',
        '>{{Signature}}',
        '>{{Name}}',
        '>Company Secretary',
        '>Membership No. {{number}}',
        'Encl.: Agenda and Notes on Agenda'
      ] }
    ]
  },
  {
    id: 'esg-04-t05', title: 'Agenda, notes on agenda and prior intimation to exchanges',
    key: 'The agenda and notes, with each item serially numbered and explained (including any director’s interest) and the draft resolution, go to directors at least seven days before the meeting; items not on the agenda need the chairman’s permission and a majority’s consent; UPSI notes may be sent at shorter notice with a majority’s consent including an independent director; and listed entities must give exchanges two working days’ notice (five for results) of board meetings on specified matters.',
    body: [
      { type: 'list', items: [
        'Para 1.3.7: agenda and notes on agenda at least seven days before the meeting, unless the articles prescribe longer.',
        'Para 1.3.8: each item needing approval has a note with the proposal, material facts enabling directors to understand its meaning, scope and implications, and any director’s previously disclosed interest; where a resolution is needed, its draft is in the note or placed at the meeting.',
        'Para 1.3.9: items are serially numbered.',
        'Para 1.3.10: an item not on the agenda may be taken up with the chairman’s permission and the consent of a majority of directors present; the decision is final only on ratification by a majority of all directors (recorded in later minutes).',
        'Para 1.3.11: for urgent business, notice and papers may go at shorter notice if at least one independent director, if any, is present.',
        'Notes on items that are unpublished price sensitive information may be given at shorter notice with the consent of a majority of directors including at least one independent director; a general consent may be taken at the start of the year, and a new director’s consent obtained individually.',
        'Supplementary notes may be circulated at or before the meeting but are taken up only with the chairman’s permission and a majority’s consent including one independent director.',
        'Statutory items must be placed before the board at a meeting (Annexure A of SS-1), and certain items before the first board meeting (Annexure B).'
      ] },
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 29', name: 'Prior intimation of board meetings', text: '(1) The listed entity shall give prior intimation to stock exchange about the meeting of the board of directors in which any of the following proposals is due to be considered: (a) financial results viz. quarterly, half yearly, or annual, as the case may be; (b) proposal for buyback of securities; (c) proposal for voluntary delisting by the listed entity from the stock exchange(s); (d) fund raising by way of further public offer, rights issue, American Depository Receipts/Global Depository Receipts/Foreign Currency Convertible Bonds, qualified institutions placement, debt issue, preferential issue or any other method and for determination of issue price; (e) declaration/recommendation of dividend, issue of convertible securities including convertible debentures or of debentures carrying a right to subscribe to equity shares or the passing over of dividend; (f) the proposal for declaration of bonus securities.' },
      { type: 'list', items: [
        'Intimation at least two working days in advance, excluding the date of intimation and the meeting; for financial results, at least five days in advance, stating the date of the meeting.',
        'Intimation at least eleven working days before the board considers any alteration in the form, nature or rights of listed securities, or in the date of payment of interest on debentures or bonds or redemption amounts.',
        'Intimation is also given of any general meeting or postal ballot to approve fund raising, indicating the type of issue.'
      ] },
      { type: 'example', text: 'A listed company plans to approve Q2 results and an interim dividend at a board meeting on 13 November. It must tell the exchanges by 7 November (five clear days, excluding the dates of intimation and meeting) about the results, which also covers the dividend item if mentioned. The notes on the results, being UPSI, may reach directors on 11 November if a majority, including an independent director, has consented to shorter notice for UPSI items.' }
    ]
  },
  {
    id: 'esg-04-t06', title: 'Frequency of meetings',
    key: 'A company holds its first board meeting within thirty days of incorporation and then at least four meetings each year with no more than 120 days between two (an OPC, small or dormant company one in each half-year at least ninety days apart); committees meet as their laws require (the audit committee four times a year within 120-day gaps, the NRC at least once), and independent directors at least once a year.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '173(1) and (5)', name: 'Meetings of Board', text: '(1) Every company shall hold the first meeting of the Board of Directors within thirty days of the date of its incorporation and thereafter hold a minimum number of four meetings of its Board of Directors every year in such a manner that not more than one hundred and twenty days shall intervene between two consecutive meetings of the Board. … (5) A One Person Company, small company and dormant company shall be deemed to have complied with the provisions of this section if at least one meeting of the Board of Directors has been conducted in each half of a calendar year and the gap between the two meetings is not less than ninety days: Provided that nothing contained in this sub-section and in section 174 shall apply to One Person Company in which there is only one director on its Board of Directors.' },
      { type: 'list', items: [
        'SS-1 para 2.1: at least four meetings in each calendar year, with a maximum interval of 120 days between two consecutive meetings.',
        'Regulation 17(2) of the LODR: the board of a listed entity meets at least four times a year, with a maximum gap of 120 days.',
        'Para 2.2: committees meet as often as necessary, subject to the minimum frequency in law or set by the board. Regulation 18(2)(a): audit committee at least four times a year, no more than 120 days apart. Regulation 19(3A): NRC at least once a year (risk management committee at least twice a year, stakeholders’ relationship committee at least once).',
        'Para 2.3: where the Act requires independent directors, they meet at least once in a calendar year, without non-independent directors and management, to review non-independent directors, the board and the chair and assess information flow; the company secretary facilitates the meeting if they wish.'
      ] },
      { type: 'example', text: 'A company incorporated on 15 June must hold its first board meeting by 14 July. If it meets on 10 July, the next meeting must be held within 120 days of 10 July, that is by 7 November, and it must hold at least four meetings in each calendar year from then on.' }
    ]
  },
  {
    id: 'esg-04-t07', title: 'Quorum',
    key: 'The quorum for a board meeting is one-third of the total strength (vacancies excluded, fractions rounded up) or two directors, whichever is higher, counting directors present by video conference; it must be present throughout; interested directors are not counted for their item (except in private companies), and the top 2,000 listed entities need one-third or three directors including an independent director.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '174(1)–(3)', name: 'Quorum for meetings of Board', text: '(1) The quorum for a meeting of the Board of Directors of a company shall be one third of its total strength or two directors, whichever is higher, and the participation of the directors by video conferencing or by other audio visual means shall also be counted for the purposes of quorum under this sub-section. (2) The continuing directors may act notwithstanding any vacancy in the Board; but, if and so long as their number is reduced below the quorum fixed by this Act for a meeting of the Board, the continuing directors or director may act for the purpose of increasing the number of directors to that fixed for the quorum, or of summoning a general meeting of the company and for no other purpose. (3) Where at any time the number of interested directors exceeds or is equal to two-thirds of the total strength of the Board of Directors, the number of directors who are not interested directors and present at the meeting, being not less than two, shall be the quorum during such time.' },
      { type: 'list', items: [
        'Any fraction is rounded off as one, and “total strength” excludes vacant places.',
        'SS-1 para 3.1: quorum must be present throughout the meeting, not only at the start; the chairperson ensures this in virtual meetings.',
        'Para 3.2: a director is neither counted for quorum nor participates in an item in which he is interested (more than 2% holding with other directors, or promoter, manager or CEO of the body corporate; partner, owner or member of a firm). A private company’s director may participate after disclosing his interest. For a related party transaction, he must not be present, physically or virtually, during discussion and voting.',
        'Para 3.4: where the articles prescribe a higher quorum, follow it; if the number of directors falls below the minimum in the articles, no business is transacted until it is made up by the remaining directors or a general meeting.',
        'Para 3.5: committee quorum is as the Act, articles, other law or the board specifies; if nothing is specified, all members must be present.',
        'Regulation 17(2A) of the LODR: for the top 1,000 listed entities from 1 April 2019 and the top 2,000 from 1 April 2020, quorum is one-third of total strength or three directors, whichever is higher, including at least one independent director; video participation counts.'
      ] },
      { type: 'example', text: 'A company’s articles fix the board at fifteen; four places are vacant, so total strength is eleven. One-third of eleven is 3.67, rounded to four, which exceeds two, so quorum is four. If eight of the eleven are interested in an item (two-thirds or more), the quorum for that item is the non-interested directors present, being at least two.' }
    ]
  },
  {
    id: 'esg-04-t08', title: 'Attendance register, leave of absence and the chairman',
    key: 'Every company keeps an attendance register for board and committee meetings with prescribed particulars, signed by those present (virtual attendees’ entries authenticated by the CS), open to directors and preserved for eight financial years; leave of absence is granted only on a request communicated in advance; and the company’s chairman chairs board meetings, handing over the chair for items in which he is interested.',
    body: [
      { type: 'h', text: 'Attendance register (para 4.1)' },
      { type: 'list', items: [
        'Particulars: serial number and date of meeting; name of committee if relevant; place; time; names and signatures of directors, the company secretary and invitees, and the mode of presence if electronic.',
        'Directors attending electronically are deemed to have signed if their attendance is recorded and authenticated by the CS (or the chairman or an authorised director) and their participation is minuted; the chairman confirms their attendance.',
        'Kept at the registered office or another place approved by the board, in the custody of the company secretary; pages serially numbered; loose-leaf registers bound at least every three years.',
        'Open to inspection by directors, including former directors for meetings during their tenure.',
        'Preserved for at least eight financial years from the last entry, then destroyed with board approval (a register whose last entry is 18 March 2015 is kept until at least 31 March 2023).'
      ] },
      { type: 'p', text: 'Leave of absence (para 4.2) is granted only when the request has been communicated to the company secretary, the chairman or the person authorised to issue notice. Whatever leave is granted, a director who is absent from all board meetings for twelve months vacates office under section 167(1)(b).' },
      { type: 'h', text: 'Chairman (para 5)' },
      { type: 'list', items: [
        'The chairman of the company chairs the board; if there is none, the directors elect one of themselves. Table F clause 70: the board may elect a chairperson and fix his period; if none is elected or he is not present within five minutes, the directors present choose one of them.',
        'If the chairman is interested in an item, he hands the chair for that item to a non-interested director with the majority’s consent and resumes afterwards (a private company’s chairman may continue after disclosure). For a related party transaction he must not be present during discussion and voting.',
        'Committees are chaired by the member appointed by the board or elected by the committee; Table F clause 72 provides the same five-minute rule.'
      ] }
    ]
  },
  {
    id: 'esg-04-t09', title: 'Resolutions by circulation',
    key: 'A resolution may be passed by circulation if the chairman (or MD, or a non-interested director) so decides and the draft with papers is sent to all directors on the same day; it passes on approval by a majority of directors entitled to vote, unless one-third of all directors require a meeting, and is noted with any dissent at the next board meeting; matters reserved for meetings cannot be passed this way.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '175', name: 'Passing of resolution by circulation', text: '(1) No resolution shall be deemed to have been duly passed by the Board or by a committee thereof by circulation, unless the resolution has been circulated in draft, together with the necessary papers, if any, to all the directors, or members of the committee, as the case may be, at their addresses registered with the company in India by hand delivery or by post or by courier, or through such electronic means as may be prescribed and has been approved by a majority of the directors or members, who are entitled to vote on the resolution: Provided that, where not less than one-third of the total number of directors of the company for the time being require that any resolution under circulation must be decided at a meeting, the chairperson shall put the resolution to be decided at a meeting of the Board. (2) A resolution under sub-section (1) shall be noted at a subsequent meeting of the Board or the committee thereof, as the case may be, and made part of the minutes of such meeting.' },
      { type: 'list', items: [
        'Para 6.1.1: the chairman, or in his absence the MD, or in their absence a non-interested director, decides before circulation whether to use this route.',
        'Para 6.1.2: interested directors are counted in the one-third who may demand a meeting.',
        'Para 6.2: the draft and papers go to all directors, including interested directors, on the same day, by hand, speed or registered post, courier, e-mail or other electronic means; the note explains the proposal, material facts, any disclosed interest, the draft resolution, how to signify assent or dissent and the last date to respond.',
        'Para 6.3: the resolution passes on approval by a majority of directors entitled to vote; interested directors do not vote; directors assent or dissent by signing or by e-mail or electronic means; no response by the last date is treated as abstention; without a majority by the last date the resolution fails.',
        'Deemed date of passing: the earlier of the last date for response, or the date the required majority has assented, provided the directors yet to respond plus those who have asked for a meeting are less than one-third; effective from that date unless another date is stated.',
        'Para 6.4: noted at the next board meeting, with the text and any dissent or abstention recorded in its minutes.',
        'Items in Annexure A of SS-1 (for example approving financial statements and the board’s report, borrowing, investing funds, loans and guarantees, buy-back, issue of securities, mergers, appointment or removal of KMP, RPTs not in the ordinary course or not at arm’s length) are placed before a meeting and not passed by circulation.'
      ] },
      { type: 'example', text: 'A board of nine circulates a resolution in which three directors are interested. The one-third threshold is three of nine, interested directors included. If any three ask for a meeting, the resolution goes to a meeting, where the interested three still may not vote. If six directors are entitled to vote, four assents are a majority; but with a board of ten, six assents do not pass it until the last date passes, or two more directors respond, so that one-third can no longer ask for a meeting.' }
    ]
  },
  {
    id: 'esg-04-t10', title: 'Minutes: maintenance and contents',
    key: 'Minutes are kept in a separate book for the board and each committee, physically or electronically with a timestamp, on consecutively numbered pages without pasting or tampering; they record the serial number, venue and time, those present and how, quorum, leave, earlier minutes noted, circular resolutions, interested directors’ abstention, dissent, independent directors’ insisted views, ratifications, and for each item the background, deliberations and, for major decisions, the rationale.',
    body: [
      { type: 'h', text: 'Maintenance (para 7.1)' },
      { type: 'list', items: [
        'Recorded in books maintained for the purpose; a distinct minutes book for the board and for each committee.',
        'Physical or electronic form; electronic minutes carry a timestamp (time recorded by a secured computer system).',
        'Pages consecutively numbered; minutes are not pasted or attached or tampered with; loose-leaf books bound periodically, coinciding with one or more financial years.',
        'Kept at the registered office or another place approved by the board.'
      ] },
      { type: 'h', text: 'Contents (para 7.2)' },
      { type: 'list', items: [
        'At the beginning: serial number and type of meeting, company name, day, date, venue and time of commencement.',
        'Names of directors present (alphabetically or logically, starting with the person in the chair) and mode if electronic, with the location of virtual directors and their consent to sign registers; the CS in attendance and invitees for specific items.',
        'Election of the chairman, presence of quorum, leave of absence granted, noting of previous minutes and committee minutes, and the text of circular resolutions passed since the last meeting, with any dissent or abstention.',
        'That an interested director did not participate or vote (and, for an RPT, was not present).',
        'Views of directors, particularly independent directors, if they insist, unless the chairman finds them defamatory, irrelevant or detrimental to the company.',
        'Agenda items in which a director who attended only part of the meeting did not participate.',
        'The fact of dissent and the name of the dissenting or abstaining director.',
        'Ratification of decisions at short-notice meetings by an independent director or majority, and of items taken up outside the agenda.',
        'All appointments made at the meeting; the times of commencement and conclusion.',
        'Para 7.2.2.2: besides the resolution or decision, the brief background of each proposal, a summary of deliberations and, for major decisions, the rationale.',
        'For a meeting adjourned for want of quorum, a statement to that effect by the chairman or another director present.'
      ] },
      { type: 'p', text: 'Section 118(1) requires minutes of every board and committee meeting to be prepared and signed and kept within thirty days. Recording the deliberations and any dissent protects directors: under section 149(12) a non-executive director is liable only for acts attributable through board processes with his consent or connivance, and minutes are the evidence of what he knew and how he voted.' }
    ]
  },
  {
    id: 'esg-04-t11', title: 'Minutes: recording, finalisation, signing and inspection',
    key: 'Minutes are a fair, correct, clear and concise summary; draft minutes go to all directors within fifteen days, are entered in the book within thirty days and then not altered except with the board’s express approval; the chairman of that or the next meeting initials each page and signs and dates the last; certified signed copies go to directors within fifteen days of signing; and directors may inspect minutes and take extracts after entry.',
    body: [
      { type: 'list', items: [
        'Para 7.3.1–7.3.2: a fair and correct summary of the proceedings, in clear, concise and plain language.',
        'Para 7.3.3: unsigned documents tabled at the meeting (reports, presentations) that a decision relies on and that were not part of the notes are identified by the CS’s or chairman’s initials.',
        'Para 7.3.4: where a resolution supersedes or modifies an earlier one, the minutes refer to it specifically or say it supersedes all earlier resolutions on the matter.',
        'Para 7.3.5: minutes of a meeting are noted at the first board meeting after they are entered in the book (if a 1 July meeting’s minutes are entered before the 25 July meeting, they are noted on 25 July).',
        'Para 7.4: draft minutes are circulated within fifteen days of the conclusion of the meeting to all members of the board or committee as on that date, by hand, post, courier, e-mail or other electronic means, for comments (a meeting ending on 1 September: circulate by 15 September).',
        'Para 7.5: minutes are entered within thirty days of the conclusion; the CS records the date of entry; once entered they are altered only with the board’s express approval at the next meeting where they are noted, and the alteration is recorded in that meeting’s minutes.',
        'Para 7.6: signed and dated by the chairman of the meeting or of the next meeting, who initials each page, signs the last page and adds the date and place of signing; once signed, minutes are not altered; within fifteen days of signing, a copy certified by the CS goes to all directors as on the meeting date and appointed later, except those who have waived it.',
        'Para 7.7: directors may inspect minutes of the board and its committees; a director may receive copies of minutes of meetings before his tenure, and of signed minutes during his tenure even after he ceases to be a director; extracts are given only after entry, but certified copies of a resolution whose text was placed at the meeting may be issued earlier.'
      ] },
      { type: 'caselaw', ref: 'cl-01', text: 'Usha Martin Telematics Ltd. v. Registrar of Companies (Calcutta High Court): a typographical or inadvertent error in recording minutes, later rectified, is not an offence under the Companies Act.' },
      { type: 'example', text: 'After circulation of draft minutes, an independent director points out that his objection to a group loan was recorded as “concerns noted”. His comment is received within the time allowed, so the minutes entered in the book record that he dissented and why. Had the minutes already been entered, the change could be made only with the board’s express approval at the next meeting, recorded in that meeting’s minutes.' }
    ]
  },
  {
    id: 'esg-04-t12', title: 'Preservation, disclosure and good meeting practice',
    key: 'Minutes are preserved permanently (a merged transferor’s minutes by the transferee), notices and papers for eight financial years or as long as current, in the custody of the company secretary; the board’s report states compliance with applicable Secretarial Standards; and good practice includes an annual meeting calendar, adequate preparation time, and the items SS-1 reserves for meetings and for the first board meeting.',
    body: [
      { type: 'list', items: [
        'Para 8.1: minutes of all meetings are preserved permanently, physically or electronically with timestamp; minutes of a transferor company handed over on a merger are preserved permanently by the transferee even after the transferor is dissolved.',
        'Para 8.2: office copies of notices, agenda, notes and related papers are preserved for as long as they remain current or eight financial years, whichever is later, then destroyed with board approval.',
        'Para 8.3: minutes books are in the custody of the company secretary.',
        'Rule 9 of the Meetings of Board Rules: directors disclose interests in Form MBP-1, disclosed at the next meeting, and the notices are preserved for eight years from the end of the financial year.'
      ] },
      { type: 'p', text: 'Para 9: the board’s report includes a statement on compliance with applicable Secretarial Standards. This links with section 134(5)(f), under which the directors’ responsibility statement says they have devised proper systems to ensure compliance with all applicable laws and that these are adequate and operating effectively. For listed entities, the disclosure principles in regulation 4(1) and the directors’ duty to disclose material interests in regulation 4(2)(f)(i) apply alongside.' },
      { type: 'h', text: 'Items to be decided at a meeting (Annexure A, illustrative)' },
      { type: 'list', items: [
        'General: noting committee minutes; approving financial statements and the board’s report; the compliance certificate and list of applicable laws; appointing secretarial and internal auditors.',
        'Specific: borrowing other than by debentures; investing funds; loans, guarantees and security; political contributions; calls on shares; remuneration of MD, WTD and manager; appointment or removal of KMP; casual vacancies in a public company; RPTs not in the ordinary course or not at arm’s length; sale of subsidiaries or material assets outside the ordinary course; payment for loss of office; items from the independent directors’ meeting.',
        'Corporate actions: buy-back, issue of securities, amalgamation or reconstruction, diversification, takeovers or substantial stakes.',
        'Listed companies additionally: operating plans and budgets, capital budgets, KMP remuneration, material show cause and penalty notices, serious accidents and pollution, material defaults, substantial liability claims, joint ventures, substantial payments for goodwill or IP, significant labour developments, foreign exchange exposures, and non-compliances.'
      ] },
      { type: 'h', text: 'First board meeting (Annexure B, illustrative)' },
      { type: 'p', text: 'Appoint the chairman of the meeting; note the certificate of incorporation, the memorandum and articles, the registered office and title or lease, and the first directors; record directors’ disclosures of interest; consider additional directors, the chairman of the board and the first auditors; adopt the common seal, if any; appoint bankers; authorise share certificates and dealings with depositories; ratify preliminary expenses and agreements; and appoint KMP and senior officers.' },
      { type: 'h', text: 'Good practice' },
      { type: 'p', text: 'An annual calendar of board and committee meetings lets those who prepare inputs and those who consider them plan their work. Directors should spend at least as much time preparing as in the meeting; with strategy days, travel, committee work and reading, a single non-executive role typically takes three or four days a month, more for audit committee members. Directors should weigh their time before accepting appointments and disclose other appointments to the nomination committee.' }
    ]
  }
];
LEARN.esg['esg-04'].cases = {
  'cl-01': { title: 'Usha Martin Telematics Ltd. v. Registrar of Companies', citation: 'Calcutta High Court, C.R.R. 494 of 2019', text: 'The Registrar of Companies launched prosecution against the company and its officers alleging a defect in the minutes of a meeting. The error was typographical and had been rectified by the company.\n\nThe Calcutta High Court held that a typographical or inadvertent error in recording minutes, which is rectified subsequently, cannot be termed an offence, far less an offence under the Companies Act. The criminal proceedings were quashed.\n\nThe decision shows that the minutes regime aims at a fair and correct record. Honest slips corrected in the proper way, as SS-1 para 7.5.3 allows, do not attract penal consequences.' }
};

/* ───────────── Chapter 5 · Board Committees ───────────── */
LEARN.esg['esg-05'] = [
  {
    id: 'esg-05-t01', title: 'Why boards work through committees',
    key: 'A board committee is a small working group of mainly board members that does focused, specialised groundwork and reports to the board; committees use directors’ time and expertise better, support non-executive challenge and insulate decisions from controlling shareholders and managers, but the board stays ultimately responsible for their acts.',
    body: [
      { type: 'p', text: 'Regulation 2(1)(g) of the LODR defines “committee” as a committee of the board or any other committee so constituted, and regulation 4(2)(f)(iii)(11) requires the board to define and disclose each committee’s mandate, composition and working procedures. Committees are formed where more focused, specialised or technical discussion is needed. They prepare the groundwork and report at the next board meeting.' },
      { type: 'p', text: 'As businesses grow complex and directors’ time is limited, committees become unavoidable. They keep the number of participants manageable. They may be standing bodies or temporary ones for a specific purpose. The board may delegate powers so that a committee acts directly, or require its recommendations to come back for approval; either way the board relies heavily on its committees but makes the final decision and remains responsible.' },
      { type: 'h', text: 'What committees achieve' },
      { type: 'list', items: [
        'Strengthen governance and support the board in achieving strategic objectives.',
        'Strengthen the board’s strategic decision-making and support non-executive directors in challenging management.',
        'Maximise the value of non-executives’ limited time.',
        'Examine detail the full board cannot: an audit committee can go through internal audit reports line by line and give considered recommendations.',
        'Insulate the board from undue influence of controlling shareholders and managers.',
        'Manage the board’s time and allow in-depth scrutiny of proposals.'
      ] },
      { type: 'p', text: 'Committees need clear goals and written terms of reference before they start; without them committees drift outside their purpose. Boards should regularly review whether they have the right committee structure and scheme of delegation.' },
      { type: 'h', text: 'Mandatory committees' },
      { type: 'list', items: [
        'Companies Act, 2013: Audit Committee (s.177), Nomination and Remuneration Committee and Stakeholders Relationship Committee (s.178), Corporate Social Responsibility Committee (s.135).',
        'LODR Regulations: Audit Committee (reg. 18), Nomination and Remuneration Committee (reg. 19), Stakeholders Relationship Committee (reg. 20), Risk Management Committee (reg. 21).',
        'A vigil mechanism (s.177(9), reg. 22) is not a committee but is overseen by the audit committee.'
      ] }
    ]
  },
  {
    id: 'esg-05-t02', title: 'Managing committees: members, chair and procedure',
    key: 'Committees act under board-approved terms of reference, may be standing or ad hoc, recommend rather than replace board decisions and keep minutes that go to the board; members are chosen for relevant expertise and time, the chair (appointed by the board or elected by members) sets the tone and agenda, and Table F lets the board delegate powers, committees elect chairs and decide by majority with a casting vote.',
    body: [
      { type: 'h', text: 'Committee management' },
      { type: 'list', items: [
        'Committees function within terms of reference set by the board; standing committees should be in the articles or bylaws; ad hoc committees end when their work is done.',
        'Committees recommend policy for approval by the whole board, use directors’ expertise, and bring diversity of opinion; they do not replace each director’s responsibility and work at board level, not staff level.',
        'Minutes are recorded for every committee meeting and the final minutes are placed before the board (SS-1 requires a separate minutes book for each committee).'
      ] },
      { type: 'h', text: 'Table F (model articles)' },
      { type: 'list', items: [
        'Clause 71: the board may delegate any of its powers to committees of such of its members as it thinks fit; a committee conforms to any regulations the board imposes.',
        'Clause 72: a committee may elect a chairperson; if none is elected or he is not present within five minutes, the members present choose one of themselves.',
        'Clause 73: a committee may meet and adjourn as it thinks fit; questions are decided by a majority of members present, and the chairperson has a casting vote on equality.',
        'Clause 74: acts of the board or a committee are valid even if a defect in a director’s appointment or a disqualification is later discovered.',
        'Clause 75: a written resolution signed by all members entitled to notice is as valid as one passed at a duly convened meeting.'
      ] },
      { type: 'h', text: 'Choosing members and the chair' },
      { type: 'p', text: 'Members are appointed by the board or the committee chair, chosen for their knowledge, expertise and time. The questions to ask: what tasks is the committee responsible for, and who has the skills and experience to complete them? The chair is the key to an effective committee. He needs relevant knowledge, proven leadership and the time to stay informed and resolve conflicts. He prepares agendas, assigns work, follows up, and makes sure the committee’s goals serve the organisation’s. SS-1 para 5.2: the committee chair appointed by the board or elected by the committee conducts its meetings; if none, or if absent, the members present elect one of themselves.' }
    ]
  },
  {
    id: 'esg-05-t03', title: 'Audit committee under the Companies Act',
    key: 'Listed companies and public companies with ₹10 crore paid-up capital, ₹100 crore turnover or over ₹50 crore of loans, debentures and deposits must have an audit committee of at least three directors with a majority of independent directors, most of them (including the chair) financially literate; it recommends auditors, monitors their independence, examines financial statements, approves related party transactions, scrutinises inter-corporate loans, valuations, internal controls and end-use of funds, and may investigate with full access to records.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '177(2)', name: 'Composition of audit committee', text: 'The Audit Committee shall consist of a minimum of three directors with independent directors forming a majority: Provided that majority of members of Audit Committee including its Chairperson shall be persons with ability to read and understand, the financial statement.' },
      { type: 'p', text: 'Section 177(1) with Rule 6 of the Meetings of Board Rules requires an audit committee in every listed public company and every public company with paid-up share capital of ₹10 crore or more, turnover of ₹100 crore or more, or aggregate outstanding loans, debentures and deposits exceeding ₹50 crore.' },
      { type: 'h', text: 'Terms of reference (section 177(4))' },
      { type: 'list', items: [
        'Recommending the appointment, remuneration and terms of appointment of auditors.',
        'Reviewing and monitoring the auditor’s independence and performance and the effectiveness of the audit process.',
        'Examining the financial statements and the auditors’ report.',
        'Approving or modifying related party transactions; omnibus approval is allowed subject to conditions. A transaction not exceeding ₹1 crore entered without approval and not ratified within three months is voidable at the committee’s option, and interested directors indemnify the company. Transactions (other than s.188 ones) between a holding company and its wholly owned subsidiary are excluded.',
        'Scrutinising inter-corporate loans and investments; valuing undertakings or assets where necessary.',
        'Evaluating internal financial controls and risk management systems.',
        'Monitoring the end use of funds raised through public offers.'
      ] },
      { type: 'list', items: [
        'Section 177(5): the committee may call for auditors’ comments on internal controls, the scope of audit and their observations, review financial statements before they go to the board, and discuss issues with internal and statutory auditors and management.',
        'Section 177(6): power to investigate any matter within its terms of reference or referred by the board, obtain outside professional advice and have full access to the company’s records.',
        'Section 177(7): auditors and KMP may be heard when the committee considers the auditor’s report, but cannot vote.',
        'Section 177(8): the board’s report discloses the committee’s composition and any recommendation the board did not accept, with reasons.',
        'Section 178(8): contravention of section 177 or 178 attracts a penalty of ₹5 lakh on the company and ₹1 lakh on each officer in default.'
      ] },
      { type: 'draft', title: 'Board resolution constituting the Audit Committee', lines: [
        '^CERTIFIED TRUE COPY OF THE RESOLUTION PASSED BY THE BOARD OF DIRECTORS OF {{NAME OF COMPANY}} LIMITED AT ITS MEETING HELD ON {{date}} AT {{venue}}',
        '',
        '“RESOLVED THAT pursuant to section 177 of the Companies Act, 2013 read with rule 6 of the Companies (Meetings of Board and its Powers) Rules, 2014 [[and regulation 18 of the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015]], an Audit Committee of the Board be and is hereby constituted with the following members with effect from {{date}}:',
        '| Name | Category | Position',
        '| {{Name}} | Independent Director | Chairperson',
        '| {{Name}} | Independent Director | Member',
        '| {{Name}} | Non-Executive Director | Member',
        'RESOLVED FURTHER THAT [[the terms of reference of the Audit Committee, as placed before the Board and initialled by the Chairman for identification, covering the matters specified in section 177(4) of the Act and Part C of Schedule II to the Listing Regulations,]] be and are hereby approved;',
        'RESOLVED FURTHER THAT the Company Secretary shall act as Secretary to the Committee [[and the composition of the Committee be disclosed in the Board’s Report and on the website of the Company]];',
        'RESOLVED FURTHER THAT {{Name}}, Company Secretary, be and is hereby authorised to [[do all acts, deeds and things necessary to give effect to this resolution]].”',
        '',
        '>Certified true copy',
        '>For {{Name of Company}} Limited',
        '>{{Signature}}',
        '>{{Name}}, Company Secretary',
        '>Membership No. {{number}}'
      ] }
    ]
  },
  {
    id: 'esg-05-t04', title: 'Audit committee under the LODR Regulations',
    key: 'A listed entity’s audit committee has at least three directors, two-thirds independent (all independent if SR shares exist), all financially literate and one with financial expertise, an independent chair who attends the AGM, the company secretary as secretary, meets four times a year within 120 days with a quorum of two or one-third including two independent directors, and performs the 22 roles in Part C of Schedule II.',
    body: [
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 18(1)', name: 'Constitution of audit committee', text: 'Every listed entity shall constitute a qualified and independent audit committee in accordance with the terms of reference, subject to the following: (a) The audit committee shall have minimum three directors as members. (b) At least two-thirds of the members of audit committee shall be independent directors and in case of a listed entity having outstanding SR equity shares, the audit committee shall only comprise of independent directors. (c) All members of audit committee shall be financially literate and at least one member shall have accounting or related financial management expertise. (d) The chairperson of the audit committee shall be an independent director and he shall be present at Annual general meeting to answer shareholder queries. (e) The Company Secretary shall act as the secretary to the audit committee.' },
      { type: 'list', items: [
        '“Financially literate”: able to read and understand basic financial statements (balance sheet, profit and loss account, cash flow statement). “Financial management expertise”: experience or professional certification in finance or accounting, or comparable background such as having been a CEO, CFO or senior officer with financial oversight.',
        'The committee may invite the finance director, the head of internal audit, a representative of the statutory auditor and other executives, and occasionally meets without any executives.',
        'Regulation 18(2): at least four meetings a year with no more than 120 days between two; quorum of two members or one-third, whichever is greater, with at least two independent directors; power to investigate any activity within its terms of reference, seek information from any employee, obtain outside advice and secure outside experts.'
      ] },
      { type: 'h', text: 'Role (Part C of Schedule II), in summary' },
      { type: 'list', items: [
        'Oversight of financial reporting so that financial statements are correct, sufficient and credible; reviewing annual statements with management before the board (directors’ responsibility statement matters, changes in accounting policies, judgemental estimates, audit adjustments, legal compliance, RPT disclosure, modified opinions) and quarterly statements.',
        'Recommending auditors and their pay, approving payment for other services, monitoring independence and performance, and holding pre-audit and post-audit discussions with statutory auditors.',
        'Reviewing use of issue proceeds, deviations and the monitoring agency’s report.',
        'Approving and modifying related party transactions; scrutinising inter-corporate loans and investments; valuations.',
        'Evaluating internal financial controls and risk management; reviewing auditors’ performance and internal control adequacy; reviewing the internal audit function, its findings and follow-up, and internal investigations of suspected fraud or material control failure, reporting to the board.',
        'Looking into substantial defaults to depositors, debenture holders, shareholders and creditors; reviewing the whistle-blower mechanism.',
        'Approving the appointment of the CFO after assessing qualifications and background.',
        'Reviewing utilisation of loans, advances and investments by the holding company in a subsidiary exceeding ₹100 crore or 10% of the subsidiary’s asset size, whichever is lower.',
        'Commenting on the rationale, cost-benefit and impact of mergers, demergers and amalgamations on the entity and its shareholders.'
      ] },
      { type: 'p', text: 'Mandatory review: management discussion and analysis; management letters and internal control weakness letters from statutory auditors; internal audit reports on control weaknesses; the appointment, removal and pay of the chief internal auditor; and quarterly and annual statements of deviation in use of funds (regulation 32).' },
      { type: 'example', text: 'A listed company’s audit committee has four members: three independent directors and the promoter’s nominee. Two-thirds of four is 2.67, so three independent members suffice. At a meeting only the chair (independent) and the nominee attend: two members meets the numerical quorum, but quorum also needs two independent directors, so the meeting cannot proceed.' }
    ]
  },
  {
    id: 'esg-05-t05', title: 'Nomination and remuneration committee under the Companies Act',
    key: 'The same classes of companies that need an audit committee must have an NRC of three or more non-executive directors, at least half independent (the company’s chairperson may be a member but not chair it); it identifies directors and senior management, specifies how the board, committees and directors are evaluated, and frames criteria for qualifications and independence and a remuneration policy that is reasonable, linked to performance and balanced between fixed and incentive pay.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '178(1)–(4)', name: 'Nomination and Remuneration Committee', text: '(1) The Board of Directors of every listed public company and such other class or classes of companies, as may be prescribed shall constitute the Nomination and Remuneration Committee consisting of three or more non-executive directors out of which not less than one-half shall be independent directors: Provided that the chairperson of the company (whether executive or non-executive) may be appointed as a member of the Nomination and Remuneration Committee but shall not chair such Committee. (2) The Nomination and Remuneration Committee shall identify persons who are qualified to become directors and who may be appointed in senior management in accordance with the criteria laid down, recommend to the Board their appointment and removal and shall specify the manner for effective evaluation of performance of Board, its committees and individual directors to be carried out either by the Board, by the Nomination and Remuneration Committee or by an independent external agency and review its implementation and compliance. (3) The Nomination and Remuneration Committee shall formulate the criteria for determining qualifications, positive attributes and independence of a director and recommend to the Board a policy, relating to the remuneration for the directors, key managerial personnel and other employees.' },
      { type: 'list', items: [
        'Applies to every listed public company and to public companies with paid-up capital of ₹10 crore, turnover of ₹100 crore, or loans, debentures and deposits over ₹50 crore (Rule 6).',
        'Section 178(4): the remuneration policy ensures that (a) pay is reasonable and sufficient to attract, retain and motivate directors of the quality required; (b) the link between pay and performance is clear and meets appropriate benchmarks; and (c) pay of directors, KMP and senior management balances fixed and incentive pay reflecting short- and long-term objectives.',
        'The policy is placed on the website, and its salient features, changes and web address are disclosed in the board’s report.',
        'Section 178(7): the chairperson of the NRC (or a member he authorises) attends general meetings.',
        '“Senior management” (explanation to s.178): the core management team excluding the board, being all members one level below the executive directors, including functional heads. (The LODR definition, since 2023, also covers the CS and CFO and the level below the CEO/MD/WTD.)'
      ] },
      { type: 'example', text: 'A company’s NRC proposes that the CEO’s variable pay be 60% of total pay, half linked to three-year return on capital and half to annual targets including safety and customer complaints, with clawback for restatements. This meets section 178(4): pay is competitive, clearly linked to performance against benchmarks, and balanced between fixed and incentive pay over short and long horizons.' }
    ]
  },
  {
    id: 'esg-05-t06', title: 'Nomination and remuneration committee under the LODR',
    key: 'A listed entity’s NRC has at least three non-executive directors, two-thirds independent, an independent chair (the company chairperson may be a member but not chair), a quorum of two or one-third with one independent director, meets at least once a year, and frames director criteria and pay policy, prepares role descriptions for each independent director appointment, evaluation criteria, a board diversity policy, and recommends appointments, term extensions and senior management pay.',
    body: [
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 19(1)–(3A)', name: 'Nomination and remuneration committee', text: '(1) The board of directors shall constitute the nomination and remuneration committee as follows: (a) the committee shall comprise of at least three directors; (b) all directors of the committee shall be non-executive directors; and (c) at least two-thirds of the directors shall be independent directors. (2) The Chairperson of the nomination and remuneration committee shall be an independent director: Provided that the chairperson of the listed entity, whether executive or non-executive, may be appointed as a member of the Nomination and Remuneration Committee and shall not chair such Committee. (2A) The quorum for a meeting of the nomination and remuneration committee shall be either two members or one third of the members of the committee, whichever is greater, including at least one independent director in attendance. (3) The Chairperson of the nomination and remuneration committee may be present at the annual general meeting, to answer the shareholders’ queries; however, it shall be up to the chairperson to decide who shall answer the queries. (3A) The nomination and remuneration committee shall meet at least once in a year.' },
      { type: 'h', text: 'Role (Part D of Schedule II)' },
      { type: 'list', items: [
        'Formulate criteria for qualifications, positive attributes and independence of directors, and recommend a remuneration policy for directors, KMP and other employees.',
        'For every independent director appointment, evaluate the board’s balance of skills, knowledge and experience and prepare a description of the role and capabilities required; the person recommended must have them. It may use external agencies, consider candidates from diverse backgrounds and consider their time commitments.',
        'Formulate criteria for evaluating independent directors and the board.',
        'Devise a policy on board diversity.',
        'Identify persons qualified to be directors or senior management and recommend their appointment and removal.',
        'Decide whether to extend or continue an independent director’s term on the basis of his performance evaluation.',
        'Recommend to the board all remuneration, in whatever form, payable to senior management.'
      ] },
      { type: 'p', text: 'The LODR is stricter than the Act: all members non-executive and two-thirds independent (against one-half), and an independent chair. Where a listed company falls under both, it meets the higher standard. Its policy and evaluation criteria are disclosed in the corporate governance report.' }
    ]
  },
  {
    id: 'esg-05-t07', title: 'Stakeholders relationship committee',
    key: 'A company with more than 1,000 security holders in a year must have an SRC chaired by a non-executive director to resolve security holders’ grievances (s.178(5)–(6)); a listed entity’s SRC has at least three directors including one independent director, meets at least once a year, its chair attends the AGM, and it also reviews voting, registrar service standards and unclaimed dividends.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '178(5)–(6)', name: 'Stakeholders Relationship Committee', text: '(5) The Board of Directors of a company which consists of more than one thousand shareholders, debenture-holders, deposit-holders and any other security holders at any time during a financial year shall constitute a Stakeholders Relationship Committee consisting of a chairperson who shall be a non-executive director and such other members as may be decided by the Board. (6) The Stakeholders Relationship Committee shall consider and resolve the grievances of security holders of the company.' },
      { type: 'list', items: [
        'Section 178(7): its chairperson, or a member he authorises, attends general meetings.',
        'Section 178(8): contravention of section 177 or 178 attracts a penalty of ₹5 lakh on the company and ₹1 lakh on each officer in default, but inability to resolve a grievance in good faith is not a contravention.'
      ] },
      { type: 'h', text: 'Listed entities (regulation 20)' },
      { type: 'list', items: [
        'Constituted to look into the interests of shareholders, debenture holders and other security holders.',
        'Chaired by a non-executive director, who must be present at the AGM to answer security holders’ queries.',
        'At least three directors with at least one independent director; where SR equity shares are outstanding, at least two-thirds independent.',
        'Meets at least once a year.'
      ] },
      { type: 'h', text: 'Role (Part D of Schedule II)' },
      { type: 'list', items: [
        'Resolving security holders’ grievances: transfer and transmission, non-receipt of annual reports or declared dividends, new or duplicate certificates, general meetings.',
        'Reviewing measures for effective exercise of voting rights by shareholders.',
        'Reviewing adherence to service standards for the registrar and share transfer agent.',
        'Reviewing measures to reduce unclaimed dividends and ensure timely receipt of dividends, annual reports and notices.'
      ] },
      { type: 'example', text: 'Complaints on SEBI’s SCORES platform show a spike in non-receipt of dividends because bank details in old physical folios are outdated. The SRC reviews the registrar’s turnaround times, asks for a campaign to update KYC and bank details, tracks the unclaimed dividend account before transfer to the IEPF, and reports progress to the board.' }
    ]
  },
  {
    id: 'esg-05-t08', title: 'Corporate social responsibility committee',
    key: 'A company with net worth of ₹500 crore, turnover of ₹1,000 crore or net profit of ₹5 crore in the preceding financial year must constitute a CSR committee of three or more directors including an independent director (two directors where independent directors are not required), which formulates the CSR policy and annual action plan, recommends spending and monitors the policy; if the CSR obligation is ₹50 lakh or less, the board performs these functions.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '135(1)–(3)', name: 'Corporate Social Responsibility Committee', text: '(1) Every company having net worth of rupees five hundred crore or more, or turnover of rupees one thousand crore or more or a net profit of rupees five crore or more during the immediately preceding financial year shall constitute a Corporate Social Responsibility Committee of the Board consisting of three or more directors, out of which at least one director shall be an independent director: Provided that where a company is not required to appoint an independent director under sub-section (4) of section 149, it shall have in its Corporate Social Responsibility Committee two or more directors. (2) The Board’s report under sub-section (3) of section 134 shall disclose the composition of the Corporate Social Responsibility Committee. (3) The Corporate Social Responsibility Committee shall,— (a) formulate and recommend to the Board, a Corporate Social Responsibility Policy which shall indicate the activities to be undertaken by the company in areas or subject, specified in Schedule VII; (b) recommend the amount of expenditure to be incurred on the activities referred to in clause (a); and (c) monitor the Corporate Social Responsibility Policy of the company from time to time.' },
      { type: 'list', items: [
        'Rule 3 of the CSR Rules: applies to every company, its holding or subsidiary, and a foreign company with a branch or project office in India that meets the thresholds; a company with money in its Unspent CSR Account must also have a committee and follow s.135(2)–(6).',
        'Rule 5(1): a company not required to have independent directors has its committee without one; a private company with only two directors uses those two; a foreign company’s committee has at least two persons, one being its authorised representative in India and one nominated by it.',
        'Rule 5(2): the committee formulates and recommends an annual action plan listing approved Schedule VII projects, manner of execution, modalities of fund use and implementation schedules, monitoring and reporting, and any need and impact assessment; the board may alter it during the year on the committee’s reasoned recommendation.',
        'Section 135(9) (added in 2021): if the amount to be spent under section 135(5) does not exceed ₹50 lakh, no committee is needed and the board discharges its functions.'
      ] },
      { type: 'example', text: 'A private company earned net profit of ₹6 crore last year, so section 135 applies. Its average net profit for three years is ₹4 crore, giving a CSR obligation of ₹8 lakh. As that is below ₹50 lakh, the company need not form a CSR committee; its board formulates the policy, recommends and monitors spending, and the board’s report gives the CSR details.' }
    ]
  },
  {
    id: 'esg-05-t09', title: 'Risk management committee',
    key: 'The top 1,000 listed entities and high value debt listed entities must have a risk management committee of at least three members, a majority directors and at least one independent director (two-thirds independent with SR shares), chaired by a board member; it meets at least twice a year, frames and reviews the risk policy (covering ESG and cyber risks and business continuity) at least every two years, monitors its implementation and reviews the Chief Risk Officer’s appointment and pay.',
    body: [
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 21(1)–(3B)', name: 'Risk Management Committee', text: '(1) The board of directors shall constitute a Risk Management Committee. (2) The Risk Management Committee shall have minimum three members with majority of them being members of the board of directors, including at least one independent director and in case of a listed entity having outstanding SR equity shares, at least two thirds of the Risk Management Committee shall comprise independent directors. (3) The Chairperson of the Risk management committee shall be a member of the board of directors and senior executives of the listed entity may be members of the committee. (3A) The risk management committee shall meet at least twice in a year. (3B) The quorum for a meeting of the Risk Management Committee shall be either two members or one third of the members of the committee, whichever is higher, including at least one member of the board of directors in attendance.' },
      { type: 'list', items: [
        'Regulation 21(3C): meetings are spaced so that, on a continuous basis, not more than 210 days elapse between two consecutive meetings (the original 180 days was raised to 210 by the LODR (Amendment) Regulations, 2024, dated 17 May 2024).',
        'Regulation 21(4): the board defines the committee’s role and may delegate monitoring and review of the risk management plan; its functions specifically cover cyber security and must include those in Part D of Schedule II.',
        'Regulation 21(5): applies to the top 1,000 listed entities by market capitalisation at the end of the preceding financial year and to high value debt listed entities.',
        'Regulation 21(6): power to seek information from any employee, obtain outside legal or professional advice and secure outside experts.'
      ] },
      { type: 'h', text: 'Role (Part D of Schedule II)' },
      { type: 'list', items: [
        'Formulate a detailed risk management policy, with a framework for identifying internal and external risks (financial, operational, sectoral, sustainability especially ESG, information, cyber security and others), mitigation measures including internal controls, and a business continuity plan.',
        'Ensure appropriate methods, processes and systems to monitor and evaluate business risks.',
        'Monitor and oversee implementation of the policy and evaluate the adequacy of risk systems.',
        'Review the policy periodically, at least once in two years, considering changing industry dynamics and complexity.',
        'Keep the board informed of its discussions, recommendations and actions.',
        'Review the appointment, removal and terms of remuneration of the Chief Risk Officer, if any.',
        'Coordinate with other committees where activities overlap, under the board’s framework.'
      ] },
      { type: 'p', text: 'Separately, section 134(3)(n) requires every company’s board’s report to state the development and implementation of a risk management policy, and section 177(4)(vii) gives the audit committee evaluation of risk management systems. Independent directors must satisfy themselves that risk systems are robust and defensible (Schedule IV).' }
    ]
  },
  {
    id: 'esg-05-t10', title: 'Vigil mechanism and whistle-blowing',
    key: 'Listed companies, companies accepting public deposits and companies that have borrowed over ₹50 crore from banks and public financial institutions must establish a vigil mechanism for directors and employees to report genuine concerns, with safeguards against victimisation and direct access to the audit committee chair in exceptional cases, disclosed on the website and in the board’s report; the LODR requires the same of every listed entity.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '177(9)–(10)', name: 'Vigil mechanism', text: '(9) Every listed company or such class or classes of companies, as may be prescribed, shall establish a vigil mechanism for directors and employees to report genuine concerns in such manner as may be prescribed. (10) The vigil mechanism under sub-section (9) shall provide for adequate safeguards against victimisation of persons who use such mechanism and make provision for direct access to the chairperson of the Audit Committee in appropriate or exceptional cases: Provided that the details of establishment of such mechanism shall be disclosed by the company on its website, if any, and in the Board’s report.' },
      { type: 'list', items: [
        'Rule 7 of the Meetings of Board Rules: besides listed companies, companies that accept deposits from the public and companies that have borrowed more than ₹50 crore from banks and public financial institutions must have a vigil mechanism.',
        'A company that must have an audit committee oversees the mechanism through it; if a member has a conflict in a case, he recuses himself. Other companies nominate a director to act as the audit committee for the purpose.',
        'In case of repeated frivolous complaints, the audit committee or the nominated director may take suitable action against the director or employee concerned, including a reprimand.'
      ] },
      { type: 'regulation', act: 'SEBI (LODR) Regulations, 2015', sec: 'Regulation 22', name: 'Vigil mechanism', text: '(1) The listed entity shall formulate a vigil mechanism or whistle blower policy for directors and employees to report genuine concerns. (2) The vigil mechanism shall provide for adequate safeguards against victimization of director(s) or employee(s) or any other person who avail the mechanism and also provide for direct access to the chairperson of the audit committee in appropriate or exceptional cases.' },
      { type: 'p', text: 'The audit committee reviews the functioning of the whistle-blower mechanism (Part C of Schedule II), independent directors must ensure it is adequate and functional and that users are not prejudiced (Schedule IV), regulation 4(2)(d)(iv) extends the idea to stakeholders and their representative bodies, and the PIT Regulations require the whistle-blower policy to cover leaks of UPSI. Details are published on the website (regulation 46) and in the corporate governance report.' },
      { type: 'example', text: 'A plant accountant notices that a vendor owned by the purchase head’s brother is paid above market rates. Fearing retaliation from the purchase head, she writes directly to the audit committee chair under the vigil mechanism. The chair has the internal auditor investigate, keeps her identity confidential, ensures she is not transferred or penalised, and reports the findings and corrective action to the board.' }
    ]
  },
  {
    id: 'esg-05-t11', title: 'Non-mandatory committees',
    key: 'Beyond the mandatory committees, companies set up committees for their own priorities: ESG and diversity (HCL, Bharti Airtel, Infosys), safety and EHS (Asian Paints, L&T, Britannia, Tata Motors), information security (Airtel), strategic investment (Mahindra & Mahindra), ethics (Titan) and business-specific ones (Power Grid), complying with SS-1 for them as good practice.',
    body: [
      { type: 'p', text: 'The name, composition and role of such committees vary with each company’s objectives and business. SS-1 need not be followed for them by law, but its application is good practice. Examples from 2021–22 annual reports:' },
      { type: 'list', items: [
        'ESG committees: HCL Technologies reconstituted its Diversity Committee (2016) as the ESG and Diversity, Equity and Inclusion Committee, hired a global head of sustainability, and tracks 12 material topics with 100 metrics (climate change, eco-efficiency, human capital, local hiring, diversity, talent, work environment, citizenship, IT security and data protection, client impact, sustainable procurement, governance and ethics). Bharti Airtel formed a board ESG committee. Infosys set up an ESG Committee from 14 April 2021 that meets quarterly to review progress on its ESG Vision 2030.',
        'Safety, environment, health and safety: Asian Paints has three safety committees (department, apex, safety council); L&T has safety committees at every site with management and union members under its “Mission Zero Harm” goal; Britannia pursues a “Zero Accident Culture”; Airtel runs health and safety committees under its Suraksha programme; Tata Motors’ board Safety, Health and Sustainability Committee reviews SHS and ESG performance every four months; Divi’s Laboratories has a safety committee.',
        'Information security: Airtel’s Information Security Steering Committee sets up a security incident response team.',
        'Strategic investment: Mahindra & Mahindra’s Strategic Investment Committee reviews investments, also used for director familiarisation.',
        'Ethics: Titan’s Ethics Committee and POSH committee work with its board ethics committee.',
        'Others: Power Grid has committees on new businesses, compliance with Government directives on procurement and national missions, and award of contracts. HDFC had investment, fraud monitoring, IT strategy and derivatives committees.'
      ] },
      { type: 'p', text: 'Committees are how governance is enforced in practice: compliance, resource management, people, prevention of harassment and ESG. Their size and composition matter as much as their existence: members need relevant expertise and there must be enough of them to steer the work. Stakeholders, inside and outside the company, look to the board and its committees to protect their interests and the company’s sustainability.' },
      { type: 'example', text: 'A mid-sized listed chemicals company with two serious incidents in a year sets up a board Safety and Sustainability Committee: an independent director with process-safety background as chair, the MD and one other director as members, and the head of EHS as invitee. Its terms of reference cover incident reviews within 30 days, quarterly safety metrics, the BRSR environmental indicators, and climate risks referred by the risk management committee, with minutes placed before the board.' }
    ]
  }
];
