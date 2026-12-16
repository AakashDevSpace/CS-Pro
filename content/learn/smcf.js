/* content/learn/smcf.js — SMCF (Strategic Management and Corporate Finance).
   Source: ICSI study material, CS Professional. Shape documented in content/learn/index.js. */
LEARN.smcf = LEARN.smcf || {};

/* ───────────── Chapter 1 · Introduction to Strategic Management ───────────── */
LEARN.smcf['smcf-01'] = [
  {
    id: 'smcf-01-t01', title: 'Meaning of strategic management',
    key: 'Strategic management is the discipline of setting an organisation’s long-term goals and objectives, choosing courses of action and allocating resources to achieve them (Chandler), based on an assessment of the internal and external environment; Porter adds that strategy means a unique and valuable position, trade-offs about what not to do, and fit among activities.',
    body: [
      { type: 'p', text: 'Strategic management deals with the long-term development of an organisation, with a clear vision of its purpose, the scope of its activities and its objectives. It gives the organisation overall direction: it specifies objectives, develops policies and plans to achieve them, and allocates resources to implement those plans.' },
      { type: 'h', text: 'Classic definitions' },
      { type: 'list', items: [
        'Chandler: “Determination of the basic long-term goals and objectives of an enterprise and adoption of course of action and allocation of resources necessary to carry out these goals.”',
        'Glueck: “That set of decisions and actions which leads to the development of an effective strategy or strategies to help achieve corporate objectives.”',
        'Paine and Naumes: decision-making and activities which (1) have wide ramifications, (2) have a long time perspective, and (3) use critical resources towards perceived opportunities or threats in a changing environment.',
        'Hambrick and Chen: the formulation and implementation of the major goals and initiatives taken by top management on behalf of owners, based on resources and an assessment of the internal and external environments in which the organisation competes.'
      ] },
      { type: 'h', text: 'Porter’s three principles of strategy' },
      { type: 'list', items: [
        'Create a unique and valuable market position.',
        'Make trade-offs by choosing what not to do.',
        'Create fit by aligning the company’s activities so that they support one another and the chosen strategy.'
      ] },
      { type: 'p', text: 'Common threads run through these definitions: strategic decisions are long-term, made by top management, commit significant resources, affect the whole organisation and respond to a changing environment. Strategy is therefore different from day-to-day operational decisions, which are short-term, routine and taken lower down.' },
      { type: 'example', text: 'A packaged-foods company sees urban consumers shifting to healthy snacks. It decides to exit low-margin biscuits in rural markets (a trade-off), build a premium millet-based range (a unique position), and align R&D, sourcing from farmer producer organisations, and e-commerce distribution behind that range (fit). This is a strategic decision; choosing this week’s production schedule is an operational one.' }
    ]
  },
  {
    id: 'smcf-01-t02', title: 'The strategic management process: four phases',
    key: 'Strategic management is a continuous process in four sequential phases: environmental scanning (internal strengths and weaknesses, external opportunities and threats), strategy formulation (corporate, business and functional strategies), strategy implementation (structure, resources, decision processes, people) and strategy evaluation (review, measurement and corrective action).',
    body: [
      { type: 'p', text: 'The strategic management process is the process by which managers choose a set of strategies that will enable the organisation to improve its performance. It is not static: it involves continuous appraisal of the micro and macro environment, choosing between alternatives, and reassessing the chosen strategy. Companies may name or order the phases differently, but the substance is the same.' },
      { type: 'list', items: [
        '1. Environmental scanning: the board and top management review current performance, scan the internal environment for strengths and weaknesses and the external environment for opportunities and threats, and select the strategic factors, reviewed against the mission and objectives. (Covered in Lesson 2.)',
        '2. Strategy formulation: deciding the best course of action to achieve objectives; managers formulate corporate, business and functional strategies. (Lesson 3.)',
        '3. Strategy implementation: putting the strategy into action by designing structure, distributing resources, developing decision-making processes and managing human resources. (Lesson 3.)',
        '4. Strategy evaluation: appraising the internal and external factors underlying current strategies, measuring performance and taking corrective action, so that strategy and implementation stay in line with objectives.'
      ] },
      { type: 'p', text: 'A new strategic plan moves through the phases in order; an organisation that already has a plan returns to whichever phase the situation requires. Evaluation feeds back into scanning, so the process is a loop rather than a line.' },
      { type: 'example', text: 'An NBFC scans its environment and finds rising digital lending competition (threat) and a strong rural branch network (strength). It formulates a strategy to launch app-based gold loans for rural customers, implements it by creating a digital unit, reallocating capital and training branch staff, and evaluates monthly disbursements and defaults, changing credit rules when early defaults rise.' }
    ]
  },
  {
    id: 'smcf-01-t03', title: 'Strategic leadership and the nine leadership roles',
    key: 'Strategic leadership is a manager’s ability to articulate a strategic vision and to motivate, guide and influence others to achieve it while keeping the organisation financially stable; senior leaders play nine roles: navigator, strategist, entrepreneur, mobilizer, talent advocate, captivator, global thinker, change driver and enterprise guardian.',
    body: [
      { type: 'p', text: 'May describes strategic leadership as the ability to influence others to make, voluntarily, decisions that enhance the organisation’s long-term success while maintaining long-term financial stability. It means using strategy in managing people and bringing about organisational change. Strategic leaders create structure, allocate resources, communicate the vision and work amid uncertainty.' },
      { type: 'list', items: [
        'Purpose: strategic productivity, and an environment in which employees’ individual jobs match the organisation’s needs.',
        'Method: give employees the confidence to pursue their own ideas in the direction of overall goals, and use rewards and incentives to encourage productive, quality work.',
        'Functional strategic leadership: creativity, resourcefulness and helping individuals reach their own goals.'
      ] },
      { type: 'h', text: 'Nine strategic leadership roles' },
      { type: 'list', items: [
        'Navigator: works quickly through complex issues, problems and opportunities to drive action.',
        'Strategist: develops a long-range course of action aligned with the vision.',
        'Entrepreneur: identifies and exploits opportunities for new products, services and markets.',
        'Mobilizer: builds and aligns stakeholders, capabilities and resources to achieve complex objectives quickly.',
        'Talent advocate: attracts, develops and retains the right people in the right place at the right time.',
        'Captivator: builds passion and commitment towards a common goal.',
        'Global thinker: integrates information from all sources into a well-informed, diverse perspective.',
        'Change driver: creates an environment that embraces change, even radical change, and helps others accept new ideas.',
        'Enterprise guardian: ensures shareholder value creation through courageous decisions in the interest of the whole enterprise.'
      ] },
      { type: 'p', text: 'These roles matter because leaders moving from running a functional “silo” to enterprise-wide responsibility must learn what being strategic involves.' }
    ]
  },
  {
    id: 'smcf-01-t04', title: 'Strategic management and the company secretary',
    key: 'Since the Companies Act, 2013 the company secretary acts as KMP, compliance officer, adviser to the board, corporate planner and strategic manager, and contributes to strategy through advice to the board, communication with stakeholders, disclosure and reporting, management of board and committee meetings, compliance and representation before tribunals and regulators.',
    body: [
      { type: 'p', text: 'A company secretary now works as Key Managerial Personnel, compliance officer, secretarial auditor, registered valuer, insolvency professional, GST practitioner, adviser to the board, corporate planner and strategic manager. To serve shareholders, employees, suppliers and government, the CS must be a strategist rather than a mere knowledge worker, anticipating political, economic, social, technological and legal change and its impact on the industry and the company.' },
      { type: 'p', text: 'The job is a balancing act: handling corporate affairs (board–shareholder link, external communication, meetings, records) while safeguarding corporate governance, sometimes facing a dilemma between what benefits the company and what is ethically right. The CS also briefs top management on capital markets, corporate and securities law, and contributes to risk management, sustainability, vision and mission, competitive assessment and CSR.' },
      { type: 'h', text: 'Roles that are part of strategic management' },
      { type: 'list', items: [
        'Advisory: impartial advice to directors in the company’s best interest; supporting the chairperson with board evaluation, induction and training of directors.',
        'Communication with stakeholders: the interface between board and management, and often the first point of contact for investors.',
        'Disclosure and reporting: drafting the governance section of the annual report and ensuring reports reach shareholders as the law and listing rules require.',
        'Board meetings and committees: managing agendas and high-quality papers in advance, and following up actions after meetings.',
        'Compliance: Companies Act, SEBI Act, SCRA, FEMA, Depositories Act, consumer, environmental and labour laws, and their amendments.',
        'Representation: before NCLT, NCLAT, the Competition Commission, the Registrar of Companies, tax tribunals and other authorities.'
      ] }
    ]
  },
  {
    id: 'smcf-01-t05', title: 'Strategic planning: cycle, benefits and limitations',
    key: 'Strategic planning is defining an organisation’s strategy and allocating resources to pursue it, possibly with control mechanisms (Allison and Kaye); the iterative cycle runs from mission and goals through internal and external analysis and SWOT to the final strategy, bringing focus, teamwork and control but risking cost, poor plans and weak implementation.',
    body: [
      { type: 'p', text: 'Allison and Kaye (2005): “Strategic planning is an organization’s process of defining its strategy, or direction, and making decisions on allocating its resources to pursue this strategy. It may also extend to control mechanisms for guiding the implementation of the strategy.” It became prominent in companies in the 1960s and remains important.' },
      { type: 'h', text: 'The strategic planning cycle' },
      { type: 'list', items: [
        'Deliberate the organisation’s mission.',
        'Develop goals based on the mission.',
        'Examine the internal environment (strengths and weaknesses).',
        'Examine the external environment (opportunities and threats).',
        'Summarise the findings in a SWOT analysis.',
        'Formulate the final strategy based on the SWOT.'
      ] },
      { type: 'p', text: 'The process is iterative: it may begin with one mission and end with a revised one.' },
      { type: 'h', text: 'Benefits' },
      { type: 'list', items: [
        'Improved results and confidence, with a sense of purpose, progress and accountability.',
        'Focus: forces future thinking and can re-energise a disoriented organisation.',
        'Problem solving on the most critical issues, choices and opportunities.',
        'Teamwork, learning and commitment across the organisation.',
        'Communication: stakeholders see the direction and how their contribution fits.',
        'Greater control over the environment in which the organisation operates.'
      ] },
      { type: 'h', text: 'Limitations' },
      { type: 'list', items: [
        'Costs can outweigh benefits: planning consumes time and money.',
        'Poor plans from faulty assumptions, poor assessment of capabilities, poor group dynamics or information overload.',
        'Weak implementation makes the exercise futile and breeds disillusionment, cynicism and powerlessness among those who contributed.'
      ] }
    ]
  },
  {
    id: 'smcf-01-t06', title: 'Role of the board of directors in strategic decisions',
    key: 'The board, holding a position of trust for shareholders, defines the company’s purpose, sets the strategy to deliver it, shapes culture and values, understands how value (including intangible value) is created, balances short-term pressures against long-term success, and provides entrepreneurial leadership within a framework of prudent controls and risk management.',
    body: [
      { type: 'p', text: 'The board exists so that a group of trustworthy people look after the interests of many shareholders who do not manage the company. Its position is one of trust. Its responsibilities come from law, custom and practice, and today include transparency, disclosure, accountability, sustainability, corporate citizenship and globalisation, alongside the demands of the market.' },
      { type: 'p', text: 'An effective board defines the company’s purpose and sets a strategy to deliver it, shapes culture and conduct, and identifies trends affecting long-term success (such as technology or environmental change) and the principal risks. It understands how value is created over time, including intangible value from a skilled workforce, intellectual property or brand. It takes a long-term view, managing conflict between short-term investor priorities and the long-term impact of decisions.' },
      { type: 'h', text: 'The board’s role includes' },
      { type: 'list', items: [
        'providing direction for management;',
        'demonstrating ethical leadership consistent with the culture and values it has defined;',
        'creating a performance culture that drives value creation without excessive risk of value destruction;',
        'making well-informed, high-quality decisions based on a clear line of sight into the business;',
        'creating the right framework for directors to meet their statutory duties under the Companies Act, 2013 (notably s.166) and other laws;',
        'being accountable, particularly to providers of capital; and',
        'reviewing its governance arrangements and evaluating their effectiveness.'
      ] },
      { type: 'p', text: 'Company secretaries are well placed to help the board perform this two-dimensional role: steering performance while upholding integrity, transparency, accountability and social responsibility.' }
    ]
  },
  {
    id: 'smcf-01-t07', title: 'Corporate social responsibility: meaning and evolution',
    key: 'CSR is the way firms integrate social, environmental and economic concerns into their values, culture, decisions, strategy and operations transparently and accountably; Howard Bowen (1953) is regarded as the father of modern CSR, and the WBCSD (1999) defines it as business’s continuing commitment to behave ethically and contribute to economic development while improving quality of life for workers, families, communities and society.',
    body: [
      { type: 'p', text: 'The modern era of CSR began in the 1950s, when it was called social responsibility. Howard Bowen’s Social Responsibilities of the Businessman (1953) asked what responsibilities to society business people can reasonably be expected to assume, and defined them as the obligations of businessmen to pursue policies, make decisions or follow lines of action desirable in terms of the objectives and values of society.' },
      { type: 'p', text: 'World Business Council for Sustainable Development (1999): “Corporate Social Responsibility is the continuing commitment by business to behave ethically and contribute to the economic development while improving the quality of life of the workforce and their families as well as of the local community and the society at large.”' },
      { type: 'p', text: 'Under CSR, companies consider not only profit and growth but also the interests of society and the environment, taking responsibility for the impact of their activities. It is now treated as strategy and a business opportunity to earn stakeholder goodwill: consumers buy from companies they trust, suppliers partner with reliable ones, employees work for respected ones, and NGOs collaborate with companies seeking solutions.' },
      { type: 'h', text: 'CSR is inter-disciplinary and covers' },
      { type: 'list', items: [
        'the social, economic, ethical and moral responsibility of companies and managers;',
        'compliance with legal and voluntary requirements for business and professional practice;',
        'challenges posed by the needs of the economy and socially disadvantaged groups;',
        'management of corporate responsibility activities; and',
        'proper implementation of projects so that benefits reach people in need.'
      ] },
      { type: 'casestudy', text: 'Reliance Industries guides its CSR by “SIS” (scale, impact, sustainability), focusing on community infrastructure and environment, health care, and education and skills, overseen by a board CSR and governance committee.', ref: 'cs-01' }
    ]
  },
  {
    id: 'smcf-01-t08', title: 'CSR under the Companies Act, 2013',
    key: 'Section 135 requires companies with net worth of ₹500 crore or more, turnover of ₹1,000 crore or more, or net profit of ₹5 crore or more to spend at least 2% of average net profits of the three preceding years on CSR; Rule 2(d) of the CSR Rules, 2014 defines CSR as activities under that obligation but excludes normal-course business, activities abroad (barring sports training), political contributions, benefits to employees, sponsorship for marketing and other statutory obligations.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '135', name: 'Corporate social responsibility', text: 'Every company with net worth of ₹500 crore or more, or turnover of ₹1,000 crore or more, or net profit of ₹5 crore or more during the immediately preceding financial year shall constitute a CSR Committee (not required where the amount to be spent does not exceed ₹50 lakh, in which case the board discharges its functions). The board shall ensure that the company spends, in every financial year, at least two per cent of its average net profits made during the three immediately preceding financial years, in pursuance of its CSR Policy. Unspent amounts relating to ongoing projects go to an Unspent CSR Account within 30 days of the year end; other unspent amounts go to a Schedule VII fund within six months. Non-compliance attracts a penalty under s.135(7).' },
      { type: 'h', text: 'What is not CSR (Rule 2(d), CSR Rules, 2014)' },
      { type: 'list', items: [
        'Activities in the normal course of business (with a time-bound exception for companies doing R&D on new COVID-19 vaccines, drugs and medical devices in FY 2020-21 to 2022-23, in collaboration with Schedule VII item (ix) institutions and disclosed separately).',
        'Activities outside India, except training of Indian sports personnel representing a State, Union territory or India.',
        'Contributions to any political party under section 182.',
        'Activities benefiting employees of the company as defined in s.2(k) of the Code on Wages, 2019.',
        'Sponsorship activities for deriving marketing benefits for products or services.',
        'Activities to fulfil any other statutory obligation under any law in force in India.'
      ] },
      { type: 'example', text: 'A company’s net profits for the last three years were ₹40 crore, ₹50 crore and ₹60 crore. Average = ₹50 crore; minimum CSR spend = 2% = ₹1 crore. Paying for a cricket tournament with its logo on banners would be sponsorship for marketing benefit and would not count; funding a school library in a nearby village would.' }
    ]
  },
  {
    id: 'smcf-01-t09', title: 'Benefits of CSR and factors influencing it',
    key: 'CSR builds reputation and brand equity, employee loyalty, freedom from excessive regulation, cooperation and access to responsible capital; its rise has been driven by globalisation, international norms (UN, OECD, ILO), communication technology, consumer and investor pressure, corporate scandals, citizen expectations, the limits of regulation and recognition that CSR reduces business risk.',
    body: [
      { type: 'h', text: 'Benefits' },
      { type: 'list', items: [
        'Favourable public image and brand equity, built on trust, credibility, reliability, quality and consistency; customers may pay a premium, and poor performers risk damage when exposed.',
        'Employee involvement creates loyalty and a dedicated workforce proud of its company.',
        'Social involvement discourages excessive government regulation, giving freedom in decision-making.',
        'Society is an interdependent system: internal activities affect the external environment.',
        'Power and wealth entrusted by society should be balanced by responsibility.',
        'Social responsiveness encourages cooperation between companies in solving social problems.',
        'Better handling of employee grievances and creation of employment.',
        'Financial institutions and investors increasingly look for effective CSR management.',
        'Some governments expedite approvals for firms that go beyond regulatory requirements.'
      ] },
      { type: 'h', text: 'Factors influencing CSR' },
      { type: 'list', items: [
        'Globalisation, cross-border trade, multinationals and global supply chains raising labour, environmental and safety concerns.',
        'Norms from governments and intergovernmental bodies such as the UN, OECD and ILO.',
        'Communication technology that lets NGOs and the public track and publicise corporate conduct.',
        'Consumers and investors supporting responsible business.',
        'High-profile breaches of corporate ethics that eroded public trust.',
        'Citizens expecting social and environmental standards wherever companies operate.',
        'The limits of legislation in capturing every CSR issue.',
        'Recognition that CSR reduces disruption risk, opens opportunities and enhances reputation.',
        'Attraction of ethical people, the mindset of executives, and the seriousness and integrity of implementing agencies.'
      ] },
      { type: 'casestudy', text: 'Tata Steel moved from “provider” to “enabler” to sustainable development, pioneered labour welfare long before it was law, and measures impact through a village Human Development Index.', ref: 'cs-02' }
    ]
  },
  {
    id: 'smcf-01-t10', title: 'Role of the board in CSR',
    key: 'CSR is board-driven: the board approves the CSR policy and annual action plan, discloses the policy in its report and on the website, ensures the activities are undertaken and the 2% is spent, satisfies itself on utilisation, explains any shortfall in the board’s report under s.134(3)(o) and transfers unspent amounts under s.135(5)–(6); failure to disclose was compounded in Chettinad Earth Movers.',
    body: [
      { type: 'list', items: [
        'Approve the CSR policy (and the annual action plan recommended by the CSR Committee, altering it with reasonable justification).',
        'Disclose the policy’s contents in its report and place it on the company’s website.',
        'Ensure the activities in the policy are undertaken.',
        'Ensure at least 2% of average net profits of the three preceding years is spent each year.',
        'Satisfy itself that disbursed funds have been used for the approved purposes (on CFO certification).',
        'If the full amount is not spent, state the reasons in the board’s report under s.134(3)(o) and transfer the unspent amount under s.135(5) and (6).'
      ] },
      { type: 'p', text: 'The board also decides on monitoring of projects (ongoing or otherwise), administrative overheads (capped at 5% of total CSR expenditure), set-off of excess spending against the next three years, transfer of capital assets created, CSR reporting, impact assessment reports (required where average obligation is ₹10 crore or more, for projects of ₹1 crore or more), and website disclosure.' },
      { type: 'caselaw', text: 'The company and two officers failed to disclose CSR policy and initiatives for 2014-15 in the board’s report; the NCLT compounded the offence under s.441 with a fine of ₹50,000 on each.', ref: 'cl-01' },
      { type: 'draft', title: 'Board’s report: CSR shortfall paragraph', lines: [
        '^EXTRACT FROM THE BOARD’S REPORT OF {{ABC LIMITED}} FOR THE FINANCIAL YEAR {{2025-26}}',
        'Corporate Social Responsibility',
        '~[[In terms of section 135 of the Companies Act, 2013, the Company was required to spend ₹{{2.40}} crore, being two per cent of its average net profits for the three immediately preceding financial years, on CSR activities during the year. The Company spent ₹{{1.90}} crore on projects in education and rural water supply approved by the Board in its annual action plan.]]',
        '~[[The balance of ₹{{0.50}} crore relates to an ongoing project for construction of a girls’ hostel at {{Village Rampur}}, which will be completed within the period permitted by the Rules. In accordance with section 135(6), this amount has been transferred to the Unspent Corporate Social Responsibility Account opened with {{State Bank of India}} on {{25 April 2026}}, within thirty days from the end of the financial year.]]',
        '~[[The annual report on CSR activities in the format prescribed under the Companies (Corporate Social Responsibility Policy) Rules, 2014 is annexed as Annexure {{III}}, and the CSR Policy is available at {{www.abcltd.com/csr-policy}}.]]',
        '>For and on behalf of the Board of Directors',
        '>{{Name}}',
        '>Chairperson',
        '>DIN: {{00000000}}',
        'Place: {{Chennai}}',
        'Date: {{14 May 2026}}'
      ] }
    ]
  },
  {
    id: 'smcf-01-t11', title: 'Corporate governance and its link with CSR',
    key: 'Corporate governance is the system of processes, policies, laws and institutions by which companies are directed and controlled, reducing the principal–agent problem and protecting all shareholders; ICSI calls it best management practice, compliance in letter and spirit and ethics for sustainable development of all stakeholders, and CSR is embedded in it.',
    body: [
      { type: 'p', text: 'Corporate governance steers an organisation in the desired direction through effective strategic decisions, and makes individuals accountable through mechanisms that reduce the principal–agent problem. Good governance builds investor confidence (vital for listed entities competing for capital), ensures transparency and safeguards majority and minority shareholders’ rights.' },
      { type: 'list', items: [
        'ICSI: “Corporate Governance is the application of best management practices, compliance of law in true letter and spirit and adherence to ethical standards for effective management and distribution of wealth and discharge of social responsibility for sustainable development of all stakeholders.”',
        'Bob Tricker (who first used the term in a book, 1984): corporate governance is concerned with the way corporate entities are governed, as distinct from the way business within them is managed; it addresses the board’s interaction with top management and its relationships with owners and others.'
      ] },
      { type: 'h', text: 'Objectives' },
      { type: 'list', items: [
        'A properly constituted board capable of independent, objective decisions.',
        'Board independence through non-executive and independent directors.',
        'Transparent procedures and practices.',
        'Effective machinery to serve stakeholders’ concerns.',
        'Monitoring of the management team.',
        'The board remaining in effective control of the company’s affairs.'
      ] },
      { type: 'h', text: 'CSR and corporate governance' },
      { type: 'p', text: 'CSR began as philanthropy but has shifted to an integrated approach infused into governance practice. Larger corporations carry non-financial responsibilities beyond earning profits; companies with good governance tend also to be socially and environmentally responsible, and without good governance a conscientious approach to social responsibility is unlikely. Both focus on ethical practice and responsiveness to stakeholders and the environment. The governance codes and laws in India (Companies Act, 2013 and LODR Regulations, 2015) are covered in the ESG paper.' }
    ]
  },
  {
    id: 'smcf-01-t12', title: 'The company secretary in corporate governance',
    key: 'The company secretary is the link between the company, its board, shareholders, stakeholders and regulators, ensures board procedures are followed, guides directors on duties and powers, acts as compliance officer and in-house counsel and is the company’s conscience keeper; to be effective in strategic management, the CS needs business knowledge, legal depth, communication, legal, management and IT skills, sensitivity, currency, consensus-building, flexibility and composure.',
    body: [
      { type: 'p', text: 'Corporate governance draws on accounting, finance, law and management, and the corporate world looks to company secretaries for impetus and direction towards world-class governance. CSs are a primary source of advice on the conduct of business, from conflicts of interest and accounting matters to strategy, compliance and sustainability.' },
      { type: 'h', text: 'The company secretary' },
      { type: 'list', items: [
        'acts as a vital link between the company, its board, shareholders, other stakeholders and regulators;',
        'ensures board procedures are followed and regularly reviewed;',
        'guides the board on its duties, responsibilities and powers under laws, rules and regulations (s.205, Companies Act, 2013);',
        'acts as compliance officer (LODR regulation 6) and in-house legal counsel; and',
        'is an important member of the management team and the company’s conscience keeper.'
      ] },
      { type: 'h', text: 'Core competencies for strategic management' },
      { type: 'list', items: [
        'Thorough knowledge of the company’s business.',
        'Sound knowledge of company, capital market and industry laws.',
        'Strong communication, professional, legal, management and IT skills.',
        'Intuition and sensitivity to the thoughts and feelings of directors and the CEO.',
        'Staying current on governance and alerting the board and managers to new developments.',
        'Building consensus in multidisciplinary settings.',
        'Flexibility, creativity and attention to detail.',
        'Calm under pressure without losing perspective.'
      ] }
    ]
  }
];
LEARN.smcf['smcf-01'].cases = {
  'cl-01': { title: 'In re Chettinad Earth Movers (P.) Ltd.', citation: 'CA No. 1096/CB/2018, NCLT Chennai', text: 'Facts: the company, in its first year of CSR, failed to disclose in the board’s report for FY 2014-15 the details of its CSR policy and the initiatives taken. The directors believed the disclosure was not mandatory. The company applied for compounding, pleading that the default was unintentional, inadvertent and not prejudicial to shareholders or creditors, and filed e-form GNL-1. The Registrar reported that it was a first offence with no prosecution pending.\n\nDecision: the company and its officers had violated section 134(3)(o) read with section 135, punishable under section 134(8). Since the offence was unintentional and not prejudicial, and was a first offence, the Tribunal allowed compounding under section 441 and imposed ₹50,000 on the company and on each of two officers (₹1,50,000 in all).\n\nNote: section 134(8) then provided fines of ₹50,000 to ₹25 lakh for the company and imprisonment or fine for officers. The Companies (Amendment) Act, 2020 (in force from 21 December 2020) decriminalised it into a civil penalty of ₹3 lakh on the company and ₹50,000 on each officer in default, imposed by the adjudicating officer under section 454 rather than compounded.' },
  'cs-01': { title: 'Reliance Industries: CSR approach', citation: 'As described in the ICSI module', text: 'Reliance Industries’ diverse operations touch many communities, and its social initiatives in health care, education, livelihoods and community development reach well beyond its business locations to marginalised communities.\n\nIts CSR is guided by three commitments, “SIS”: Scale, Impact and Sustainability. It consolidates initiatives around discrete social problems aimed at enabling lives, living and livelihoods, with focus areas of community infrastructure and environment, community health care, and education and skills enhancement.\n\nGovernance: the board formed a CSR and Governance (CSR&G) Committee which, with the CSR team, makes decisions on the CSR policy. The committee recommended the policy, the board approved it, and the committee meets at least twice a year to review implementation and give direction. Much of the group’s work runs through Reliance Foundation.' },
  'cs-02': { title: 'Tata Steel: CSR as corporate citizenship', citation: 'As described in the ICSI module', text: 'Tata Steel’s vision is to be “a Global Benchmark in Value Creation and Corporate Citizenship”, balancing economic, ecological and social value. Its CSR evolved from “provider” (meeting community needs) to “enabler” (capacity building, technical support rather than aid) to sustainable development.\n\nJ.R.D. Tata held that good working conditions, the best wages and decent housing were not enough: industry must discharge its social responsibilities to the community where it is located. Tata Steel introduced an eight-hour working day (1912), free medical aid (1915), a welfare department (1917), leave with pay, provident fund and workmen’s compensation (1920) and maternity benefit (1928), many before they were required by law.\n\nIt is a founder member of the UN Global Compact and a signatory to the worldsteel Sustainability Charter. Its CSR reaches Jamshedpur and over 800 villages in Jharkhand, Odisha and Chhattisgarh through bodies such as the Tata Steel Rural Development Society, Tribal Cultural Society, Tata Steel Family Initiatives Foundation and Tata Steel Skill Development Society, with partners in government and civil society (much of this now runs through the Tata Steel Foundation, set up in 2015-16). It devised a Human Development Index to measure impact, assessed for 230 villages in 2012-13, and a CSR Advisory Council to direct resources better.' }
};

/* ───────────── Chapter 2 · Analyzing the External and Internal Environment ───────────── */
LEARN.smcf['smcf-02'] = [
  {
    id: 'smcf-02-t01', title: 'Business environment: meaning and importance',
    key: 'Business environment is the sum of all individuals, institutions and forces outside a firm’s control on which it nevertheless depends because they affect its performance and sustainability (Keith Davis: “aggregate of all conditions, events and influences that surround and affect the business”); business decisions are shaped by internal (firm-related) and external factors.',
    body: [
      { type: 'p', text: 'A business does not exist in a vacuum. Its environment offers opportunities and poses threats; internal factors add strengths and weaknesses. Policy makers and top managers watch the external environment most closely, while middle and lower management are more concerned with the internal environment.' },
      { type: 'list', items: [
        'Keith Davis: “Business environment is aggregate of all conditions, events and influences that surround and affect the business.”',
        'Bayard O. Wheeler: “the total of all the things, external to a business firm, which affect the organisation and its operations.”',
        'Arthur M. Weimer: “the climate or set of conditions – economic, social, political, or institutional – in which business is conducted.”'
      ] },
      { type: 'p', text: 'The forces include suppliers, competitors, customers, government, banks, investors, economic and market conditions, technology, political parties and international institutions. They lie outside the business but still influence it.' },
      { type: 'example', text: 'A Union Budget changes income-tax slabs so that middle-income households have less to spend. A consumer-durables company played no part in the decision, yet its sales fall and it must rework prices and financing offers to protect profits. That is the external environment at work.' },
      { type: 'h', text: 'Why study the environment' },
      { type: 'list', items: [
        'To develop strategies, long-term policies and objectives.',
        'To prepare action plans for environmental change.',
        'To forecast how national and global socio-economic changes will affect the company’s stability.',
        'To analyse competitors’ strategies and frame counter-measures.',
        'To keep the business dynamic and up to date.'
      ] }
    ]
  },
  {
    id: 'smcf-02-t02', title: 'Characteristics and components of business environment',
    key: 'The business environment is dynamic, has direct and indirect impact, consists of internal and external factors, is integral to business, shapes proactive or reactive decisions and is multi-dimensional; it comprises the external environment (micro and macro, largely uncontrollable) and the internal environment (largely controllable).',
    body: [
      { type: 'h', text: 'Characteristics' },
      { type: 'list', items: [
        'Dynamic: it keeps changing, and the more often it changes, the more often business is affected.',
        'Direct and indirect impact on the working of the business.',
        'Two types of factors: internal and external.',
        'Integral part of business: no business runs without the support of both sets of forces.',
        'Impact on decisions: the business responds proactively or reactively.',
        'Multi-dimensional: each force can have positive and negative effects.'
      ] },
      { type: 'h', text: 'Components' },
      { type: 'list', items: [
        'External micro environment: suppliers, customers, marketing intermediaries, competitors and publics.',
        'External macro environment: economic, political-legal, technological, global, socio-cultural, demographic, natural and ecological forces.',
        'Internal environment: value system, mission and objectives, organisation structure, corporate culture, quality of human resources, labour unions, and physical resources and technological capabilities.'
      ] },
      { type: 'p', text: 'External factors are uncontrollable: the firm must adapt to them. Micro factors act directly on the firm and may affect firms in the same industry differently; macro factors affect all firms and can only be anticipated and adapted to. Internal factors are controllable to a degree, since the firm can change them to improve efficiency.' },
      { type: 'p', text: 'Common tools: PESTLE (political, economic, social, technological, legal, environmental) for the macro environment; Porter’s five forces for the industry; and SWOT to combine internal strengths and weaknesses with external opportunities and threats.' }
    ]
  },
  {
    id: 'smcf-02-t03', title: 'External micro environment',
    key: 'The micro environment consists of players whose decisions directly affect the firm: suppliers (inputs, cost and continuity), customers (households, producers, retailers, government, foreign buyers), marketing intermediaries (distributors, transport, media, banks, insurers), competitors (price and non-price competition) and publics (any group with an actual or potential interest in or impact on the firm, per Kotler).',
    body: [
      { type: 'list', items: [
        'Suppliers: provide finance, raw materials, fuel, power and other inputs. Rising input costs hit sales and margins; scarcity disrupts production. Firms should track supplier policies and keep more than one supplier.',
        'Customers: households, producers, retailers, government and foreign buyers. Since sales decide survival and growth, customer satisfaction is essential.',
        'Marketing intermediaries: distributors and retailers, physical distribution firms (transport), service agencies (media, advertising), and financial intermediaries (banks, insurers) that finance and insure goods against loss, theft or fire. Healthy relations keep activities smooth.',
        'Competitors: compete on price and through non-price means such as advertising and sponsorship; firms watch rivals and adjust policies to win customer confidence.',
        'Publics: Kotler defines a public as “any group that has an actual or potential interest in or impact on the company’s ability to achieve its objective”: environmentalists, media, women’s associations, consumer groups, local and citizens’ groups.'
      ] },
      { type: 'p', text: 'Micro factors are close to the firm and can be influenced through relationships, contracts and negotiation, but they operate within the wider macro environment, which the firm cannot control.' },
      { type: 'example', text: 'A paint company depends on titanium dioxide suppliers (supplier), dealers and tinting-machine financing by banks (intermediaries), home owners and builders (customers), aggressive new entrants offering dealer discounts (competitors), and local residents near its plant who object to effluents (public). Each needs a different response: dual sourcing, dealer schemes, brand campaigns and community engagement.' }
    ]
  },
  {
    id: 'smcf-02-t04', title: 'External macro environment: economic and political-legal',
    key: 'The economic environment covers growth, income, savings, money supply, prices, fiscal and monetary policy, interest and exchange rates, taxes and the economic system (capitalist, socialist or mixed); the political-legal environment covers the legislature, executive and judiciary, political stability and the laws on products, environment, labour, competition, IP and trade.',
    body: [
      { type: 'h', text: 'Economic environment' },
      { type: 'p', text: 'It includes agriculture, industrial production, infrastructure and planning, economic philosophy, stage of development, trade cycles, national and per capita income, savings, money supply, price level, fiscal and monetary policies and population. In capitalist economies investment and production decisions are driven by profit; in socialist economies by the state for social welfare; in a mixed economy, such as India, public and private sectors coexist. The system shapes what to produce, how, for whom and when.' },
      { type: 'list', items: [
        'Government fiscal and tax policies; general economic conditions; economic system and policies.',
        'Economic growth, unemployment, interest rates (RBI’s monetary policy), exchange rates and taxes (including GST).'
      ] },
      { type: 'h', text: 'Political-legal environment' },
      { type: 'p', text: 'The legislature, executive and judiciary shape, direct and control business; stable and dynamic political-legal conditions are vital for growth. Laws regulate product standards, packaging, environmental protection, advertising (bans or statutory warnings for tobacco), restrictive and monopolistic practices and more.' },
      { type: 'list', items: [
        'Political factors: extent of government activity, political stability and risk, government debt, budget deficit or surplus, corporate and personal taxes, payroll taxes, import tariffs and quotas, export restrictions, restrictions on international capital flows.',
        'Legal factors: minimum wage laws (now the Code on Wages, 2019), environmental protection laws, worker safety (OSH Code, 2020), labour laws (the four Labour Codes in force from 21 November 2025), copyright and patent laws, competition law (the Competition Act, 2002, which replaced the MRTP Act and its “restrictive trade practices” regime), municipal licences, and laws that encourage investment.'
      ] },
      { type: 'example', text: 'When the government raised customs duty on imported mobile components while offering production-linked incentives (PLI) for local manufacture, phone makers shifted assembly to India: a political-legal change converted into an opportunity by firms that adapted quickly.' }
    ]
  },
  {
    id: 'smcf-02-t05', title: 'External macro environment: technological, global, socio-cultural, demographic, natural and ecological',
    key: 'Technology (innovation, infrastructure, productivity, new processes and products) must be adopted to turn threats into opportunities; the global environment since India’s 1991 liberalisation and under WTO rules shapes trade; socio-cultural and demographic factors drive tastes, buying habits and labour; natural and ecological factors determine inputs, location and demand and require responsible use of resources.',
    body: [
      { type: 'list', items: [
        'Technological: the systematic application of scientific knowledge to practical tasks, including innovation. Factors include infrastructure (roads, ports, airports, hospitals, education, communication), productivity, new processes, new products of competitors and supply-chain partners, and the cost and access of power. Firms that do not adopt new technology lose out; technical threats must become opportunities. In India, digital public infrastructure (Aadhaar, UPI, ONDC) has reshaped payments and retail.',
        'Global: liberalisation and globalisation from 1991 increased the private sector’s role; the World Trade Organization (1995) sets the rules of international trade. Trade agreements, tariffs and geopolitics now matter as much.',
        'Socio-cultural: social values, concern for pollution, employment and care of the aged, consumerism; cultural values, beliefs, norms and ethics shape buying habits, capacity, tastes and preferences.',
        'Demographic: sex ratio, population size and growth, life expectancy, rural–urban distribution, skills, education and languages of the workforce. Populous countries may favour labour-intensive technology; the share of children decides product ranges in a mall.',
        'Natural: geography and ecology (mineral and oil reserves, water, forests, climate, ports). Steel plants are located near coal and iron ore; hot regions demand air-conditioners; polluted cities buy air purifiers; floods, droughts and earthquakes disrupt business.',
        'Ecological: industry pollutes air, water and soil and damages the ozone layer. Businesses should use resources so that consumption of renewables does not exceed replenishment; pollution control boards enforce the law.'
      ] },
      { type: 'h', text: 'Socio-cultural and demographic factors to track' },
      { type: 'list', items: [
        'Birth, death and life expectancy rates.',
        'Attitudes towards work, organisation, government, authority, income, savings and capital formation.',
        'Ethical norms, value systems and composition of the workforce.'
      ] },
      { type: 'example', text: 'India’s young, increasingly urban population with rising digital access led to quick-commerce apps delivering groceries in ten minutes. A demographic trend (young urban households), a technological factor (smartphones, UPI) and a socio-cultural shift (convenience over bulk buying) combined into one opportunity.' }
    ]
  },
  {
    id: 'smcf-02-t06', title: 'Internal environment',
    key: 'The internal environment (financial, physical, human and technological resources) is largely controllable and comprises the value system, mission and objectives, organisation structure and board, corporate culture (closed or open), quality of human resources, labour unions, and physical resources and technological (R&D) capabilities.',
    body: [
      { type: 'list', items: [
        'Value system: the ethical beliefs guiding the firm towards its mission, which shape behaviour towards employees, customers and society. J.R.D. Tata’s commitment to fair business practices was written into TISCO’s articles; Infosys attributed its success to a culture of fairness, honesty, transparency and courtesy.',
        'Mission and objectives: the company’s purpose, domain, direction, philosophy and policy; profit is generally assumed, but the mission states why the firm exists.',
        'Organisation structure: structure, board composition and management professionalism should allow quick decisions; the board is the highest decision-making body, and independent directors strengthen it.',
        'Corporate culture: in a closed, threatening culture only top managers decide, eroding trust; in an open, participative culture decisions are delegated and communication flows freely.',
        'Quality of human resources: skills, capabilities, attitudes and commitment are strengths or weaknesses; employees are organised in groups to manage them efficiently.',
        'Labour unions: bargain collectively for wages and conditions; good management–union relations keep operations smooth.',
        'Physical resources and technological capabilities: plant, equipment and R&D determine competitive strength, unit cost and capacity to innovate.'
      ] },
      { type: 'p', text: 'Note: the module illustrates mission, vision and values with text attributed to “Reliance” that describes an advisory firm (“best and most value-adding advice”, “clients’ first call”). It is not Reliance Industries’ statement; treat it only as an example of how a mission, vision and values statement is worded.' },
      { type: 'example', text: 'Mission: “why we exist”, for example “to make quality health care affordable for every Indian family”. Vision: “what we want to become”, for example “to be India’s most trusted hospital network by 2030”. Values: “how we behave”, for example integrity, compassion and clinical excellence.' }
    ]
  },
  {
    id: 'smcf-02-t07', title: 'Porter’s five forces model',
    key: 'Michael Porter’s five forces (1979) determine an industry’s competitive intensity and profitability: threat of new entrants, bargaining power of suppliers, bargaining power of buyers, threat of substitutes and rivalry among existing competitors; the stronger the forces, the lower the industry’s profit potential, and complements are often added as a sixth force.',
    body: [
      { type: 'p', text: 'Porter urged firms to look beyond direct rivals to the wider forces shaping competition. An industry with low entry barriers, powerful buyers and suppliers, many substitutes and many competitors is highly competitive and less attractive.' },
      { type: 'list', items: [
        'Threat of new entrants is high when little capital is needed, incumbents are not dominant, there are no patents, trademarks or strong brands, regulation is light, switching costs and customer loyalty are low, products are undifferentiated and economies of scale are easy to achieve.',
        'Suppliers are powerful when there are few suppliers and many buyers, suppliers can integrate forward, raw materials have few substitutes, suppliers hold scarce or unique resources, and switching suppliers is costly.',
        'Buyers are powerful when they buy in large volumes or control access to final customers, are few, face low switching costs, can integrate backward, have many close substitutes and are price-sensitive.',
        'Threat of substitutes is high when buyers can easily switch to alternatives with better price or quality at little cost (for example manual processing or outsourcing in place of HR software).',
        'Rivalry is intense when there are many competitors, exit barriers are high, growth is slow or negative, products are undifferentiated or easily substituted, and loyalty is low; it is the main determinant of competitiveness and profit.'
      ] },
      { type: 'p', text: 'Complements, a suggested sixth force, raise demand for the main product, as Amazon Prime does for Amazon’s store and JioTV for Jio’s telecom service.' },
      { type: 'example', text: 'Indian domestic aviation: entry needs huge capital and slots (moderate entry threat, though new airlines keep trying); aircraft makers and lessors are few (strong suppliers); passengers compare fares online and switch freely (strong buyers); trains and highways compete on short routes (moderate substitutes); and fare wars are common (intense rivalry). The five forces explain why many Indian airlines have failed despite rising traffic.' }
    ]
  },
  {
    id: 'smcf-02-t08', title: 'Applying the five forces model',
    key: 'The model is applied in three steps: gather information on the factors behind each force, analyse and chart how strongly each force acts on the industry, and formulate strategy from the conclusions; it should be supplemented by SWOT, PEST and value chain analysis because each industry differs and the model is static.',
    body: [
      { type: 'h', text: 'Factors to gather' },
      { type: 'list', items: [
        'Buyer power: number and size of buyers, order size, switching costs, substitutes, price sensitivity, threat of backward integration.',
        'Supplier power: number and size of suppliers, ability to substitute materials, scarcity, switching costs, threat of forward integration.',
        'Threat of new entry: capital required, retaliation by incumbents, legal barriers (patents, copyrights), brand reputation, differentiation, access to suppliers and distributors, economies of scale, sunk costs, government regulation.',
        'Rivalry: number and size of competitors, exit costs, growth rate and size of the industry, differentiation, loyalty, threat of horizontal integration, advertising spend.',
        'Substitutes: number, performance and switching cost.'
      ] },
      { type: 'h', text: 'Steps' },
      { type: 'list', items: [
        '1. Gather information on each force and check it against these factors.',
        '2. Analyse how each force affects the industry and display the results on a diagram (for example, many equal-sized firms in a slow-growth industry indicates strong rivalry). Do not reuse results across industries, even similar ones.',
        '3. Formulate strategy: for example, if scale economies are hard to achieve, the module suggests pursuing cost leadership; if the market is saturated and growing slowly, product development.'
      ] },
      { type: 'p', text: 'Limitations: the model looks at an industry at a point in time, assumes clear industry boundaries, and underplays cooperation, regulation, digital platforms and complements. Use it alongside SWOT, PEST(LE) and value chain analysis.' },
      { type: 'casestudy', text: 'For Pizza Hut in India, rivalry and substitutes are high, while entry threat, supplier power and buyer power are low to medium.', ref: 'cs-01' },
      { type: 'casestudy', text: 'For Apple, rivalry and collective buyer power are the strongest forces; entry threat, supplier power and substitutes are weak.', ref: 'cs-02' }
    ]
  }
];
LEARN.smcf['smcf-02'].cases = {
  'cs-01': { title: 'Pizza Hut: five forces analysis', citation: 'As described in the ICSI module', text: 'Pizza Hut, a subsidiary of Yum! Brands, has thousands of restaurants in the US and in about 100 other countries and territories. It entered India in 1996 with its first outlet in Bengaluru.\n\nCompetitive rivalry (very high): global chains such as Domino’s and Papa John’s offer similar dine-in and delivery services; price discounts and coupons are fierce; local pizzerias compete on price and speed; supermarkets sell frozen and ready-to-bake pizzas.\nThreat of new entrants (low): rising ingredient costs, thin margins, incumbents’ discounting and distribution reach, and first-mover advantages (technology, distribution relationships) deter entry without innovation.\nThreat of substitutes (high): burger, sandwich and chicken chains, local restaurants and Indian snack chains such as Haldiram’s and Bikanervala offer cheap, convenient food suited to Indian tastes, raising price elasticity.\nBuyer power (medium/low): customers are many and fragmented and none buys a large share, though they can switch easily.\nSupplier power (low): ingredients like flour, cheese and vegetables are common and plentiful; labour is abundant; suppliers value long-term relationships with large buyers; large chains integrate vertically with suppliers.\n\nNote: the module’s reference to “Pizza Inn” is a slip for Pizza Hut. Since the module was written, food delivery apps (Swiggy, Zomato) have become powerful intermediaries, increasing buyer-side and channel power over restaurant chains.' },
  'cs-02': { title: 'Apple: five forces analysis', citation: 'As described in the ICSI module (from Investopedia)', text: 'Apple, founded in 1976, became the first US company to reach a market capitalisation of $1 trillion in 2018 (it has since passed $3 trillion), built on innovation and strong brand loyalty.\n\nIndustry competition (strong): rivals such as Google, HP, Samsung and Amazon spend heavily on R&D and marketing, and switching costs for consumers (an iPad versus a Kindle or another tablet) are low. Apple responds with continual new, distinctive products.\nBuyer power (strong collectively): one customer’s loss is negligible, but mass defection to a rival would be serious. Apple counters with R&D (AirPods, Apple Watch) and an ecosystem that builds loyalty.\nThreat of new entrants (low): huge capital for R&D and manufacturing, plus the cost of building brand recognition against established giants.\nSupplier power (weak): many potential component suppliers in competitive industries, low switching costs, and Apple’s importance as a customer.\nSubstitutes (low): alternatives such as a landline offer far less than an iPhone.\n\nLesson: the five forces show where a firm must concentrate (here, innovation and loyalty) and where it already has the upper hand.' }
};

/* ───────────── Chapter 3 · Business Policy and Formulation of Functional Strategy ───────────── */
LEARN.smcf['smcf-03'] = [
  {
    id: 'smcf-03-t01', title: 'Business policy: meaning and features',
    key: 'Business policies are guidelines that govern the actions of an organisation’s members and set the limits within which decisions are made, letting lower management handle routine issues without referring upwards; as a discipline, business policy studies the functions of top management, the crucial problems of the whole enterprise and the decisions that shape its future; a good policy is specific, clear, uniform, appropriate, simple, comprehensive, flexible and stable.',
    body: [
      { type: 'p', text: 'Business policy also covers acquiring the resources needed to achieve organisational goals. Top management (chief executive, president, general manager, executive director) is concerned not with day-to-day problems but with the future course of action. The problems of policy, like those of public policy, involve choosing purposes, moulding organisational identity and character, continuously defining what needs to be done, and mobilising resources against competition or adversity.' },
      { type: 'h', text: 'Features of an effective policy' },
      { type: 'list', items: [
        'Specific: definite, or it cannot be implemented.',
        'Clear: unambiguous and free of jargon.',
        'Reliable and uniform: can be followed consistently.',
        'Appropriate: reflects organisational goals.',
        'Simple: understood by everyone.',
        'Inclusive or comprehensive: wide in scope.',
        'Flexible: applicable by line managers in routine situations.',
        'Stable: avoids indecision and uncertainty among those relying on it.'
      ] },
      { type: 'example', text: 'A credit policy states: “Dealers may be given credit of up to 45 days and up to ₹10 lakh; anything beyond needs the CFO’s approval.” A branch manager can now approve routine requests without escalation (decision limits), the rule is specific and clear, applies to all dealers alike (uniform), and can be reviewed yearly without changing daily (stable yet flexible).' }
    ]
  },
  {
    id: 'smcf-03-t02', title: 'Evolution and importance of business policy',
    key: 'Business policy began as Harvard Business School’s integrative general-management course of 1911, gained impetus from the 1959 Gordon–Howell (Ford Foundation) and Pierson (Carnegie) reports, became mandatory for AACSB accreditation in 1969, and evolved in practice from budgeting and long-range planning to strategic planning and strategic management; in India it grew with the IIMs, using the Harvard case method.',
    body: [
      { type: 'list', items: [
        '1908 onwards: Harvard used case studies for teaching; 1911: it introduced an integrative course aimed at general management capability.',
        '1959: the Gordon and Howell report (Ford Foundation) recommended a capstone business policy course to integrate learning from the separate functional fields; the Pierson report (Carnegie Foundation) made a similar recommendation.',
        '1969: the American Assembly of Collegiate Schools of Business (AACSB) made business policy mandatory for recognition; the practice spread worldwide.',
        'Managerial practice: day-to-day planning → budgets and controls (capital budgeting, management by objectives) → long-range planning → strategic planning → strategic management, today’s framework for business policy courses.',
        'India: formal management education began in the late 1950s, accelerated with the IIMs (Calcutta and Ahmedabad, 1961) and the Administrative Staff College of India, and drew heavily on American schools; IIM Ahmedabad adopted the Harvard case method. Course titles include business policy, corporate planning, corporate strategy, management policy and strategic management.'
      ] },
      { type: 'h', text: 'Why business policy matters' },
      { type: 'list', items: [
        'As a course: integrates knowledge from functional areas, draws on economics, sociology, psychology, demography and political science, and teaches that a department’s short-term gain may be sacrificed for the organisation’s long-term benefit.',
        'For understanding the environment: managers appreciate the complexity senior management faces, become more receptive to policy and implement it more readily, and feel part of a larger design.',
        'For understanding the organisation: gives middle managers a framework for strategic decision-making that, with functional experience, prepares them for general management; case studies pass on distilled experience.'
      ] }
    ]
  },
  {
    id: 'smcf-03-t03', title: 'The strategic framework and the vision statement',
    key: 'Vision leads to mission, mission to objectives, objectives to goals and goals to targets; a vision states what the organisation wishes to become in the long run, and a good vision is concise, clear, time-bound, future-oriented, stable, challenging, abstract and inspiring, serving as the foundation of the strategic plan.',
    body: [
      { type: 'p', text: 'Companies use vision, mission, objectives, goals and targets differently; Graham and Havlik’s review of 622 mission statements found no two alike in length, tone or pattern. The logical chain, however, is: vision → mission (which fosters the vision) → objectives (to achieve the mission) → goals (to achieve objectives) → targets (to achieve goals).' },
      { type: 'p', text: 'A vision states what the organisation wants to achieve in the long run and the position it wants to occupy. It is a road map for growth and transformation, creates a shared identity and purpose, and changes little over the life of a business, unlike yearly operational goals. Oren Harari: a vision should describe ideals and priorities, a picture of the future, what makes the company special, its core principles and compelling criteria for success.' },
      { type: 'h', text: 'Features of a good vision' },
      { type: 'list', items: [
        'Concise: easily remembered and repeated.',
        'Clear: defines a prime goal.',
        'Time horizon: sets one.',
        'Future-oriented: where the company is going, not where it is.',
        'Stable: long-term, unlikely to change with market or technology shifts.',
        'Challenging: not easily met and discarded.',
        'Abstract: broad enough to cover all the organisation’s interests.',
        'Inspiring: motivates employees.'
      ] },
      { type: 'h', text: 'Purposes' },
      { type: 'list', items: [
        'Foundation for the broader strategic plan.',
        'Motivates employees and attracts like-minded recruits.',
        'Focuses effort on opportunities that advance the vision, building core competencies.',
        'Differentiates the company from competitors (describing how, not just that, it will be profitable).'
      ] }
    ]
  },
  {
    id: 'smcf-03-t04', title: 'The mission statement',
    key: 'A mission statement is an enduring statement of purpose that distinguishes a business from similar firms and identifies the scope of its operations in product and market terms; it should define customers, products, markets, technology, philosophy and self-concept, and answers “what do we do, for whom and why”, whereas the vision answers “where do we want to be”.',
    body: [
      { type: 'h', text: 'McGinnis: a mission statement should' },
      { type: 'list', items: [
        'define what the organisation is and aspires to be;',
        'be limited enough to exclude some ventures yet broad enough to allow creative growth;',
        'distinguish the organisation from all others;',
        'serve as a framework for evaluating current and prospective activities; and',
        'be clear enough to be widely understood.'
      ] },
      { type: 'p', text: 'Elements: clearly articulated, relevant, positive in tone, unique, enduring and adapted to its audience. Questions to ask: What is our basic purpose? What is unique about us? What will be different in five years? Who are, and should be, our core customers? What are our principal economic concerns? What beliefs, values and priorities do we hold?' },
      { type: 'h', text: 'Mission versus vision' },
      { type: 'list', items: [
        'Mission: how we will get where we want to be; the present leading to the future; “What do we do? What makes us different?”; defines purpose and primary objectives; mainly internal, for leadership, team and shareholders.',
        'Vision: where we want to be; the future; “Where do we aim to be?”; communicates purpose and values; inspires.'
      ] },
      { type: 'h', text: 'Examples' },
      { type: 'list', items: [
        'State Bank of India — Vision: “Be the bank of choice for a transforming India.” Mission: “Committed to providing simple, responsive and innovative financial solutions.”',
        'Amazon — Mission: “We strive to offer our customers the lowest possible prices, the best available selection, and the utmost convenience.”',
        'LinkedIn — Mission: “To connect the world’s professionals to make them more productive and successful.” Vision: “Create economic opportunity for every member of the global workforce.”',
        'Google — Mission: “To organize the world’s information and make it universally accessible and useful.”',
        'Tesla — Mission (as quoted in the module): “To accelerate the world’s transition to sustainable energy.” Companies revise these statements over time, so check the current version before quoting.'
      ] }
    ]
  },
  {
    id: 'smcf-03-t05', title: 'Objectives and goals',
    key: 'Objectives translate the mission into results to be achieved and cascade from corporate to SBU, departmental and individual level; they justify the organisation, give direction, underpin MBO, planning and control, and help decentralisation; objectives are open-ended (improve profitability) while goals are specific and time-bound (raise net sales 20% in FY 2026-27), and specific goals are targets.',
    body: [
      { type: 'p', text: 'Objectives cover long-range company aims, more specific departmental goals and even individual assignments, and may be long or short range. They must be dynamic, changing with the environment or the organisation’s strengths and weaknesses. A goal is “an intermediate result to be achieved by a certain time as part of the grand plan”.' },
      { type: 'h', text: 'Importance of objectives' },
      { type: 'list', items: [
        'Justify the organisation’s existence.',
        'Provide direction.',
        'Basis for management by objectives.',
        'Aid strategic planning and management.',
        'Provide standards for assessment and control.',
        'Help decentralisation.'
      ] },
      { type: 'p', text: 'Hierarchy: environmental factors → mission → corporate objectives → SBU objectives → departmental objectives → individual objectives.' },
      { type: 'h', text: 'Process of formulating mission and objectives' },
      { type: 'list', items: [
        'Environmental analysis: cross-functional analysis of general, specific, operating and internal environments.',
        'Vision and mission: reflection on the analysis leads to the vision and mission.',
        'Organisational objectives consistent with the vision and mission.',
        'Specific targets set by middle and lower management to achieve objectives at each level.'
      ] },
      { type: 'example', text: 'Objective: “Become the preferred two-wheeler brand in rural India.” Goals: “Raise rural market share from 18% to 24% by March 2028; open 400 rural dealerships by March 2027.” Targets: “Each district manager to appoint five dealers this quarter.” Objectives are broad; goals and targets are measurable and dated (SMART).' }
    ]
  },
  {
    id: 'smcf-03-t06', title: 'Levels of strategy and corporate-level strategy',
    key: 'Strategy operates at three levels: corporate (what businesses to be in, growth direction, resource allocation across SBUs), business (how to compete and gain advantage in a particular market) and functional (action plans for finance, marketing, operations, HR and other functions); corporate strategy sets the direction, timing, extent and pace of the firm’s growth and is chosen from expansion, stability, retrenchment or combinations.',
    body: [
      { type: 'list', items: [
        'Corporate level: What business(es) should we be in? Type of business, competitive position, resource development.',
        'Business level: What competitive methods will give us advantage in this market?',
        'Functional level: Which financial, marketing, operations, HR, R&D and IT strategies will implement the business strategy?'
      ] },
      { type: 'p', text: 'Corporate strategy is the essence of strategic planning: it defines the growth objective (direction, timing, extent and pace), the pattern of moves across business units, product lines and customer groups, how the firm will sustain itself, acquisition and allocation of resources, and coordination of SBU strategies.' },
      { type: 'p', text: 'Andrews: “the pattern of decisions in a company that determines and reveals its objectives, purposes or goals, produces the principal policies and plans for achieving those goals and defines the range of business the company pursues, the kind of economic and noneconomic contribution it intends to make for its shareholders, employees, customers and communities.” Johnson et al. stress choices of markets and products and how the corporate centre adds value to its business units.' },
      { type: 'p', text: 'Corporate strategy is not the sum of business strategies: it is about the shape and balance of the portfolio, growth and renewal, rather than market execution. Grand strategies: expansion (growth through intensification, diversification, integration, acquisitions), stability, retrenchment (turnaround, divestment, liquidation) and combinations of these.' },
      { type: 'example', text: 'A conglomerate decides to exit its cement business, keep its textile business stable, and invest heavily in renewable energy and retail: these are corporate-level choices about which businesses to be in and how to allocate capital among them.' }
    ]
  },
  {
    id: 'smcf-03-t07', title: 'Business-level and functional-level strategy',
    key: 'Business-level strategy is set for each strategic business unit (a discrete product–market segment with its own environment) and decides how to compete, typically through Porter’s cost leadership, differentiation or focus; functional strategy is the narrower, tactical plan for one function that allocates resources within it to support SBU and corporate objectives, and may be divided further into operating strategies.',
    body: [
      { type: 'p', text: 'Each SBU serves a distinct product or market segment, as Reliance Industries’ textiles, yarns and fibres, and petrochemicals face different customers, competition and channels. Each SBU sets its strategy within the limits and resources the corporate level gives it. In Andrews’ terms, corporate strategy decides what businesses to be in; business strategy decides how to compete in each.' },
      { type: 'p', text: 'Porter’s generic business strategies are cost leadership (efficient-scale facilities, cost control and minimisation), differentiation and focus (covered in Lesson 6). Brown and Blackmon define business-unit strategy as decision-making at SBU level that shows how the SBU supports organisational goals.' },
      { type: 'p', text: 'Functional strategy relates to a single function; its decisions are tactical, guided by overall strategy. Below it lie operating strategies: marketing, for example, divides into promotion, sales, distribution and pricing.' },
      { type: 'h', text: 'Corporate versus business strategy' },
      { type: 'list', items: [
        'Meaning: corporate strategy states the type of business and ultimate goal of the firm; business strategy is framed by business managers to improve the performance of a unit.',
        'Made by: top management (corporate); middle or business-unit management (business).',
        'Nature: legislative and governing (corporate); executive and decisive (business).',
        'Relates to: choosing the businesses to compete in (corporate); choosing plans to compete successfully in a market (business).',
        'Scope: the entire organisation (corporate); a particular unit or division (business).',
        'Term: long term (corporate); shorter term (business).',
        'Focus: growth and value of the whole (corporate); profitability and competitive success (business).',
        'Approach: extroverted (corporate); introverted (business).',
        'Typical strategies: expansion, stability, retrenchment (corporate); cost leadership, differentiation, focus (business).'
      ] }
    ]
  },
  {
    id: 'smcf-03-t08', title: 'Finance strategy: performance metrics',
    key: 'A finance strategy sets goals benchmarked on the best in the industry for free cash flow, economic value added, asset and working capital management, capital structure, profitability ratios, growth indices, risk assessment and tax optimisation; the balanced scorecard links these financial measures to strategic goals.',
    body: [
      { type: 'list', items: [
        'Free cash flow: operating cash flow less capital expenditure and increases in working capital; shows the cash generated for future investment. Important when large capex is ahead.',
        'Economic value added (EVA): net operating profit after tax less a charge for the capital employed (capital × cost of capital); shows risk-adjusted value creation and guides where to expand or correct.',
        'Asset management: turnover of current assets (cash, receivables, inventory) and current liabilities, and the cash conversion cycle; used when operating performance lags benchmarks.',
        'Financing and capital structure: the debt ratio that minimises cost of capital, preserving reserve borrowing capacity and limiting distress risk.',
        'Profitability ratios: profit relative to sales, assets and net worth, highlighting inefficient areas.',
        'Growth indices: sales and market-share growth weighed against falls in cash flow, margins and returns; growth drains cash.',
        'Risk assessment and management: identify, measure and control risks in governance, compliance and operations.',
        'Tax optimisation: evaluate initiatives, acquisitions and projects on an after-tax basis, especially across tax jurisdictions.'
      ] },
      { type: 'example', text: 'A division earns NOPAT of ₹120 crore on capital employed of ₹1,000 crore with a cost of capital of 13%. EVA = 120 − (1,000 × 13%) = −₹10 crore. Despite an accounting profit, it destroys value; the finance strategy may call for releasing idle assets or repricing products.' }
    ]
  },
  {
    id: 'smcf-03-t09', title: 'Strategic financial management: investment, financing and dividend decisions',
    key: 'Strategic financial management chooses strategies that maximise the firm’s net present value and allocates scarce capital among competing opportunities through three interlinked decisions: investment (capital budgeting and working capital), financing (the debt–equity mix that balances risk and return) and dividend (how much profit to distribute versus retain).',
    body: [
      { type: 'list', items: [
        'Investment decision: funds are limited but opportunities many. Capital budgeting evaluates long-term capital expenditure (new units, expansion, reallocation) on expected profitability, cost and risk. Short-term investment (working capital management) allocates funds among cash, receivables and inventory, trading off liquidity against profitability.',
        'Financing decision: after estimating requirements, choose sources and balance debt and equity to minimise risk and maximise profitability.',
        'Dividend decision: how much profit to pay to shareholders as a reward for risk and how much to retain for investment; higher dividends can raise share prices but increase reliance on external finance.'
      ] },
      { type: 'p', text: 'Influences on financial strategy: fear of losing control, doubts that an equity issue will be subscribed, fear of being unable to service debt, tax shields on interest, lack of assets to offer as security, and the need to keep a good credit rating.' },
      { type: 'h', text: 'Interrelation' },
      { type: 'p', text: 'The three decisions share the goal of maximising shareholder wealth and depend on one another: investment requires finance; more dividends mean more reliance on external sources; and the financing mix changes the cost of capital used to judge investments.' },
      { type: 'example', text: 'A company with ₹200 crore of retained profit plans a ₹300 crore plant. If it pays ₹80 crore as dividend, it must borrow or issue shares for ₹180 crore; if it skips the dividend, it needs only ₹100 crore externally. The dividend, financing and investment decisions are one problem viewed from three sides.' }
    ]
  },
  {
    id: 'smcf-03-t10', title: 'Marketing strategy, the strategic gap and market positions',
    key: 'Marketing strategy is the long-term plan by which a firm differentiates itself and offers better value than competitors, choosing target markets and a value proposition (Kotler and Keller) and answering which markets, on what basis and when to compete; it closes the strategic gap between where the firm is and where it should be, and differs for market leaders, challengers, followers and nichers.',
    body: [
      { type: 'list', items: [
        'Kotler and Keller: “The marketing strategy lays out target markets and the value proposition that will be offered based on an analysis of the best market opportunities.”',
        'Aaker and Mills: “An over-riding directional concept that sets out the planned path.”',
        'Porter: “Essentially a formula for how a business is going to compete, what its goals should be and what policies will be needed to carry out these goals.”'
      ] },
      { type: 'p', text: 'Strategic marketing planning maps the company’s direction for three, five or ten years through a 360° review of the firm and its environment, identifying opportunities and threats and the strategic gap: the difference between where the firm is and where it should be for sustainable growth. Marketing must stay consistent with the mission; marketing mix modelling helps allocate scarce budgets across channels and brands.' },
      { type: 'h', text: 'Market positions' },
      { type: 'list', items: [
        'Market leader: largest share; reinforces its position through branding, product proliferation, diversification, multi-branding, entry barriers, vertical and horizontal integration and acquisitions.',
        'Market challenger: next largest share; offensive posture, attacking the leader through product, packaging, service innovation and new markets.',
        'Market follower: “wait and watch”, rarely invests in R&D, adopts “me-too” products, keeps existing customers and steady profits by controlling costs.',
        'Market nicher: serves a small segment to avoid head-on competition; builds loyalty, improves the offering, cross-sells, gives value for money and superior after-sales service.'
      ] },
      { type: 'example', text: 'In Indian two-wheelers, the leader defends with many brands across price points; a challenger attacks with new electric models and aggressive financing; a follower copies successful designs at lower prices; and a nicher builds classic-style motorcycles for enthusiasts with a strong community.' }
    ]
  },
  {
    id: 'smcf-03-t11', title: 'Market entry strategies: pioneers, close followers and late entrants',
    key: 'Lieberman and Montgomery classify entrants as market pioneers (first-mover advantages from technological leadership, pre-emption of scarce assets and buyer switching costs, but higher costs), close followers (challengers who learn from the pioneer and differentiate) and late entrants (who imitate, improve and may enjoy cost advantages).',
    body: [
      { type: 'list', items: [
        'Pioneers: innovate and gain early market-share advantages from at least one of three sources: technological leadership (R&D or the learning curve), pre-emption of scarce assets (locations, resources, spectrum, shelf space) and buyer switching costs that later entrants must overcome. Pioneers in consumer and industrial markets gain significant sales advantages but bear cost disadvantages.',
        'Close followers: enter once the pioneer shows profit potential; they challenge pioneers and later entrants, often invest heavily in R&D and use different development strategies to create their own unique selling point or target a different audience.',
        'Late entrants: learn from earlier competitors, improve benefits or reduce costs, and gain cost advantages through imitation; as markets evolve and customers want improvements, late entry need not mean a smaller share, depending on the marketing mix.'
      ] },
      { type: 'p', text: 'Where individual customers’ needs are unique and their purchases large enough, a firm may design a separate marketing mix for each customer; where segmentation reveals several targets, it develops a mix for each segment.' },
      { type: 'example', text: 'Orkut was an early social network in India but lost to Facebook, a close follower that offered a better product and network effects. In food delivery, many early start-ups failed while later entrants with deeper funding and logistics won. First-mover advantage is real only if the pioneer can defend it.' }
    ]
  },
  {
    id: 'smcf-03-t12', title: 'Human resource strategy',
    key: 'Human resource planning identifies current and future HR needs and plans to meet them (Bulla and Scott), linking HR to the strategic plan; it forecasts labour demand, analyses supply and balances them through four steps (assess capacity, forecast needs, gap analysis, develop strategies) using restructuring, training, recruitment, outsourcing, collaboration and retention strategies.',
    body: [
      { type: 'p', text: 'Ageing workforces in the West and demand for skilled workers in developing economies make HR planning vital. Reilly defines workforce planning as estimating the demand for labour and evaluating the size, nature and sources of supply needed to meet it. HR planning covers employer branding, retention, absence management, flexibility, talent management, recruitment and selection.' },
      { type: 'h', text: 'Implementing HR strategy' },
      { type: 'list', items: [
        '1. Assess current HR capacity: an inventory of skills.',
        '2. Forecast HR requirements: positions to fill, numbers needed for strategic goals, effect of external forces on hiring.',
        '3. Gap analysis: compare current and desired positions and review HR practices.',
        '4. Develop HR strategies: restructuring (reducing staff, redesigning jobs, reorganising groups); training and development; recruitment of people with future skills; outsourcing; collaboration with other organisations; and retention.'
      ] },
      { type: 'h', text: 'Retention strategies' },
      { type: 'list', items: [
        'Onboarding beyond orientation (culture, contribution, ongoing check-ins) and mentorship.',
        'Competitive compensation and benefits; recognition and rewards for ideas and extra effort.',
        'Work–life balance through flexible schedules and remote work.',
        'Training, development, conferences and tuition support.',
        'Open communication and feedback; taking employees into confidence during mergers, layoffs and other change.',
        'Fostering teamwork and celebrating milestones.'
      ] },
      { type: 'p', text: 'The HR cycle runs from inception (HR planning, recruiting, selection) through development (training, career development, performance evaluation) and motivation (rewards, compensation, discipline) to maintenance (benefits, safety and health, communication). In India this now operates under the four Labour Codes in force from 21 November 2025.' }
    ]
  },
  {
    id: 'smcf-03-t13', title: 'Production strategy',
    key: 'Production strategies may follow the business strategy (differentiation, cost leadership, market segmentation or focus), competitive priorities (price or cost, quality, delivery, product mix or flexibility, service, eco-friendly products) or competitive advantages (flexible response, low cost).',
    body: [
      { type: 'h', text: 'Linked to business strategy' },
      { type: 'list', items: [
        'Differentiation: make the product unique in quality, appearance, features or after-sales service and command a higher price.',
        'Cost leadership: reduce unit cost through economies of scale, spreading fixed costs (materials, labour, advertising, R&D) over large volumes.',
        'Market segmentation (focus): produce different variants for different customer groups, as detergent makers do across price brackets.'
      ] },
      { type: 'h', text: 'Competitive priorities' },
      { type: 'list', items: [
        'Price or cost: low prices for homogeneous products that customers cannot distinguish, such as matchboxes.',
        'Quality: premium products at high prices for high-income customers, such as luxury cars, requiring defect-free innovation.',
        'Delivery: fastest delivery and access, a weapon in cut-throat markets.',
        'Product mix or flexibility: a range of products, reducing dependence on one, generally feasible for large firms such as HUL or P&G.',
        'Service: quicker, better, round-the-clock after-sales service, directly or through call centres.',
        'Eco-friendly products: green products, recycling and biodegradable packaging (for example lead-free petrol, mercury-free panels), communicated to the public.'
      ] },
      { type: 'h', text: 'Competitive advantages' },
      { type: 'list', items: [
        'Flexible response: change production plans quickly and reliably as demand changes, without shortages.',
        'Low cost: sell at very low prices while keeping quality, through large-scale production and distribution.'
      ] }
    ]
  },
  {
    id: 'smcf-03-t14', title: 'Logistics strategy',
    key: 'Logistics strategy is “the set of guiding principles, driving forces and ingrained attitudes that help to coordinate goals, plans and policies between partners across a given supply chain”; driven by customer service strategy, it is built at strategic, structural (channel design, network) and functional (warehousing, transport, materials) levels, implemented through people, processes and IT, and set out in eight elements.',
    body: [
      { type: 'p', text: 'Logistics is not just tactical transport and warehousing: long-term decisions build the capabilities that support products in the market. A logistics strategy defines the most cost-effective service levels, and firms may have different strategies for different products, countries or customers.' },
      { type: 'list', items: [
        'Strategic level: customer service strategy, the driving force, based on products, markets and service goals.',
        'Structural level: channel design (activities and functions needed to meet service goals) and network strategy (location and mission of facilities).',
        'Functional level: warehouse operations, transport management and materials management, which feed the structural design.',
        'Implementation: people, business processes and IT executing the strategy; the hardest phase.'
      ] },
      { type: 'h', text: 'Eight elements of a logistics strategy plan' },
      { type: 'list', items: [
        '1. Customer service policy: service levels by product group or segment (order fulfilment, enquiry capability, information).',
        '2. Inventory location policy (network nodes): centralised or decentralised; fast- and slow-moving stock; site locations; own or contracted facilities.',
        '3. Inventory policy: form, function and amount of stock by location; linking inbound and outbound planning.',
        '4. Cost plan: trade-offs between cost and service level.',
        '5. Transport and distribution policy (network links): modes, delivery patterns, storage, imports and exports.',
        '6. IT and communications: build or buy, single supplier or best-of-breed applications.',
        '7. Logistics organisation structure: function- or flow-based, responsibilities, team management.',
        '8. Targets and metrics: performance measures and improvement processes.'
      ] },
      { type: 'example', text: 'An FMCG company keeps fast-moving soaps in 40 regional depots close to retailers (decentralised) but holds slow-moving premium items in one national warehouse (centralised), uses rail for long hauls and trucks for the last mile, and tracks on-time-in-full deliveries as its key metric. India’s GST (2017) and National Logistics Policy (2022) have encouraged fewer, larger warehouses and multimodal transport.' }
    ]
  },
  {
    id: 'smcf-03-t15', title: 'Digital marketing strategy: lessons from case studies',
    key: 'Digital marketing cases show recurring strategies: content marketing and explainer videos to educate and build trust (Mint), built-in referral incentives in a freemium model (Dropbox), review and reputation management (Golden Heart Senior Care), one-to-one social engagement that must be sustained (First Fruit Wellness Center), and press coverage, reviews and targeted paid ads for a disruptive service (Roofstock).',
    body: [
      { type: 'casestudy', text: 'Mint overcame users’ fear of linking bank accounts through a finance blog, non-promotional social media and explainer videos, and was bought by Intuit for $170 million.', ref: 'cs-01' },
      { type: 'casestudy', text: 'Dropbox grew from 1 million to 500 million users in seven years by rewarding users with extra storage for referrals and converting free users to paid business plans.', ref: 'cs-02' },
      { type: 'casestudy', text: 'Golden Heart Senior Care built trust through review management, useful content and direct engagement with families.', ref: 'cs-03' },
      { type: 'casestudy', text: 'First Fruit Wellness Center grew to three locations through one-to-one social media engagement, then lost momentum when it stopped.', ref: 'cs-04' },
      { type: 'casestudy', text: 'Roofstock sold remote property investment through press coverage, reputation management and targeted paid ads on Reddit.', ref: 'cs-05' },
      { type: 'h', text: 'Lessons' },
      { type: 'list', items: [
        'Educate before you sell: content and explainers create demand for new categories.',
        'Trust is the main barrier for financial, care and high-value services; reviews, third-party coverage and responsiveness build it.',
        'Make customers the channel: referral rewards scale cheaply when the product is genuinely useful.',
        'Social media needs continuous effort; momentum dies when campaigns stop.',
        'Match the channel to the customer: niche communities and targeted paid ads suit high-value products.'
      ] }
    ]
  }
];
LEARN.smcf['smcf-03'].cases = {
  'cs-01': { title: 'Mint: launching a digital personal-finance service', citation: 'As described in the ICSI module', text: 'Mint launched in 2006 as an account aggregation service and was acquired by Intuit for $170 million in 2009, eventually reaching over 20 million users. It tracked budgets and earned referral fees by recommending credit cards, loans and mortgages.\n\nChallenge: users had been told never to put all their banking data in one place, so Mint had to show both that the service was needed and that it was safe.\n\nStrategy: the MintLife blog answered millennials’ money questions (credit scores, buying a home or car), drawing in the target audience; social media gave saving tips and financial news rather than self-promotion, with promotions and relationships with known brands that lent authority; explainer videos and articles showed the value of a free account, after which the tool sold itself. By 2008 it was earning revenue from lead generation.\n\nPostscript: Intuit closed Mint in March 2024 and moved users to Credit Karma, a reminder that marketing success does not guarantee a product’s survival within a larger group.' },
  'cs-02': { title: 'Dropbox: referral-driven growth', citation: 'As described in the ICSI module', text: 'Between 2009 and 2016 Dropbox grew from 1 million to 500 million users, largely through online marketing (it now reports over 700 million registered users).\n\nIts users were already online, so it recruited them as brand ambassadors: inviting others or sharing on social media earned extra free storage, producing fast, cheap, grassroots growth. It needed ubiquity among consumers so that businesses would pay for premium plans.\n\nKey elements: a clean landing page explaining the product in one sentence and prompting sign-up; built-in referral incentives; and campaigns presenting the brand as standing for something rather than being just another utility.\n\nLesson: a freemium model works only when the product is clearly worth paying for; marketing amplified a genuinely useful service.' },
  'cs-03': { title: 'Golden Heart Senior Care: reputation management', citation: 'As described in the ICSI module', text: 'Customers of personal services (plumbers, restaurants, long-term care) check reviews, testimonials and ratings before choosing. Golden Heart Senior Care needed to be seen as trustworthy and reliable.\n\nIts digital team managed online reviews (encouraging satisfied clients to post, responding to negative or incorrect reviews), published original and curated content about seniors to build authority, and engaged followers one-to-one on social media, showing responsiveness to families with questions and concerns.\n\nReputation management pushes accurate, positive content to the top through SEO and content marketing, since nothing can be fully removed from the internet. The firm came to rank highly on senior-care review sites in its local market.' },
  'cs-04': { title: 'First Fruit Wellness Center: social engagement', citation: 'As described in the ICSI module', text: 'A wellness centre must show prospective clients that they need its services before they walk in. First Fruit built an audience through content marketing (its own and curated posts, interaction with related brands), then engaged each follower directly, asking about their health goals, and finally invited them to visit. Almost all lead nurturing happened online, and the centre expanded to three locations.\n\nShortly after expanding, it appears to have stopped its campaigns; its accounts went largely inactive and the momentum faded.\n\nLesson: one-to-one engagement converts followers into leads (large brands such as Wendy’s also interact heavily), but social media is a living channel that must be continually refreshed.' },
  'cs-05': { title: 'Roofstock: marketing a disruptive real-estate service', citation: 'As described in the ICSI module', text: 'Roofstock lets investors buy rental properties online, sight unseen, with local managers running them. Experienced investors had their own networks and new investors feared the risk, so trust was the central problem.\n\nStrategy: coverage in reputable outlets such as Forbes and Business Insider, plus online press releases, for credibility; reputation management so that positive reviews appeared whenever prospects searched for the company; and targeted paid advertising in investor communities on Reddit, where the high value of each lead justified the cost. An education campaign explained how the service worked and why it was better.\n\nLesson: disruptive services must educate the market and borrow credibility from established venues.' }
};

/* ───────────── Chapter 4 · Strategic Analysis and Planning ───────────── */
LEARN.smcf['smcf-04'] = [
  {
    id: 'smcf-04-t01', title: 'Strategic analysis and situation analysis',
    key: 'Strategic analysis and planning formulate the organisation’s direction, objectives, policies and resource allocation on the basis of its resources and its internal and external environment; it starts with a situation analysis covering the problem, the people, the broad context and the factors that drive change, conducted periodically by a small cross-functional team before any strategy is set.',
    body: [
      { type: 'p', text: 'Strategic planning gives overall direction, specifies objectives, develops policies and plans to achieve them and allocates resources to implement the plans. It needs a careful analysis of vision, mission, objectives, goals and resources, and an in-depth analysis of the external environment.' },
      { type: 'p', text: 'A situation (environmental) analysis identifies the organisation’s capabilities, customers, potential customers, competitors and environment and their likely impact, and so surfaces strengths, weaknesses, opportunities and threats. It focuses on four areas: the problem (its severity and causes), the people (stakeholders), the broad context, and the factors that facilitate change. The quality of the situation analysis affects the success of the whole plan.' },
      { type: 'h', text: 'Who and when' },
      { type: 'list', items: [
        'A small, focused, cross-functional team, engaging opinion leaders, service providers, policy makers, partners and beneficiaries through interviews, focus groups, community dialogues, task forces and stakeholder workshops.',
        'At the beginning of any programme or project, before developing the strategy, and repeated periodically.'
      ] },
      { type: 'h', text: 'Elements' },
      { type: 'list', items: [
        'Product situation: the core and supporting products, judged against customer needs.',
        'Competitive situation: closest competitors, their core competencies, strongholds and customer segments.',
        'Distribution situation: the distribution and logistics network.',
        'Environmental factors: internal and external, economic and social.',
        'Opportunity and issue analysis: SWOT.'
      ] },
      { type: 'p', text: 'Test of effectiveness: is it simple and practical; can an outsider understand it; does it focus on the key internal and external factors; does it clearly identify future goals?' }
    ]
  },
  {
    id: 'smcf-04-t02', title: 'SWOT analysis',
    key: 'SWOT matches internal Strengths and Weaknesses with external Opportunities and Threats to build on assets, fix weaknesses, exploit opportunities and counter threats; traced to Kurt Lewin’s force field analysis, it applies to any organisation and is used at the start of planning as an audit tool.',
    body: [
      { type: 'list', items: [
        'Strengths: internal elements that help improvement and growth (brand, cost position, skills, finance).',
        'Weaknesses: internal attributes that hinder the business or make it vulnerable.',
        'Opportunities: external conditions that could enable growth (market gaps, regulation, technology).',
        'Threats: external factors that could harm the business (competitors, substitutes, regulation, economy).'
      ] },
      { type: 'p', text: 'SWOT is said to derive from Kurt Lewin’s force field analysis (driving and restraining forces), which was too complex to apply directly but inspired simpler tools. SWOT can be used by companies, political parties, public bodies, sports clubs, schools and universities, and at the level of divisions, products, departments and even individuals.' },
      { type: 'casestudy', text: 'Amazon: strengths in brand, pioneer advantage and cost structure; weaknesses in thin margins and seasonality; opportunities in diversification and international expansion; threats from litigation and cybersecurity.', ref: 'cs-01' },
      { type: 'casestudy', text: 'Coca-Cola: global reach and history versus health concerns, Pepsi and shifting youth preferences.', ref: 'cs-02' },
      { type: 'casestudy', text: 'Skoda UK used a SWOT to turn customer satisfaction into a new brand position, “the manufacturer of happy drivers”.', ref: 'cs-03' },
      { type: 'example', text: 'A regional dairy cooperative: Strengths — 2,000 village collection centres, trusted brand. Weaknesses — no cold chain beyond 150 km, weak online presence. Opportunities — quick-commerce apps, rising demand for high-protein products. Threats — national brands entering its towns, fodder-price inflation. The SWOT is the audit; choosing what to do about each combination is the next step (TOWS).' }
    ]
  },
  {
    id: 'smcf-04-t03', title: 'TOWS matrix and its four strategies',
    key: 'Weihrich’s TOWS matrix (1982) starts with external threats and opportunities and then matches them with internal strengths and weaknesses to generate four strategy types: SO (maxi-maxi, aggressive), ST (maxi-mini, conservative), WO (mini-maxi, competitive) and WT (mini-mini, defensive); SWOT is an audit tool used first, TOWS a strategy-generation tool used later.',
    body: [
      { type: 'p', text: 'TOWS is not simply SWOT reversed. It lists threats first (often the most urgent), then opportunities, typically economic, social, political, demographic, product, technology, market and competitive; then internal strengths and weaknesses in management, operations, finance and marketing. Michael Watkins (HBR) argues that starting with the external environment produces more productive discussion than abstract debate about what the company is good or bad at.' },
      { type: 'list', items: [
        'SO — maxi-maxi (aggressive): use strengths to maximise opportunities. Strong expansion and diversified development: capture opportunities, strengthen market position, acquire similar firms, concentrate resources on competitive products (Obłój; Klasik).',
        'ST — maxi-mini (conservative): use strengths to minimise threats when internal potential is high but the environment is unfavourable: select products, segment markets, cut costs, improve and develop products, seek new markets, even buy out competitors.',
        'WO — mini-maxi (competitive): overcome weaknesses by exploiting opportunities: raise finance, improve commercial resources and product lines, raise productivity, cut costs, build competitive strength.',
        'WT — mini-mini (defensive): minimise weaknesses and avoid threats to survive: gradual withdrawal, cost and capacity reduction, stopping investment; may end in merger or liquidation after extracting maximum value.'
      ] },
      { type: 'casestudy', text: 'Apple TOWS: use brand to diversify and partner (SO); lower prices for middle-class buyers (WO); cost control (ST); use supply chain to cut costs and offer competitively priced products (WT).', ref: 'cs-04' },
      { type: 'casestudy', text: 'Nike TOWS: invest in digital and innovation and explore Asia (SO); reduce dependence on the US (WO); use marketing and innovation against rivals and compliance teams against legal pressure (ST).', ref: 'cs-05' },
      { type: 'casestudy', text: 'PepsiCo TOWS as reproduced in the module from a web source.', ref: 'cs-06' },
      { type: 'example', text: 'For the dairy cooperative: SO — list its trusted brand on quick-commerce apps; WO — partner a cold-chain operator to reach metro markets; ST — use village loyalty and fresh supply to defend towns against national brands; WT — lock in fodder contracts and close loss-making routes.' }
    ]
  },
  {
    id: 'smcf-04-t04', title: 'PERT and CPM: network techniques of project management',
    key: 'PERT (US Navy, Polaris programme, late 1950s) and CPM (Walker of DuPont and Kelley of Remington Rand, 1957) are network-based scheduling methods that show the sequence of activities, the earliest and latest start and finish of each, and the critical path: the longest path through the network, whose activities have no slack and fix the shortest project duration.',
    body: [
      { type: 'p', text: 'Project management plans, schedules, executes, monitors and controls a project to reach its goal. PERT and CPM are used for new plants, R&D, space programmes, films, shipbuilding, weapons systems, facility relocation, reactor maintenance, MIS installation and advertising campaigns.' },
      { type: 'p', text: 'CPM computes the longest path of planned activities to the end of the project and the earliest and latest each activity can start and finish without delaying it. Activities on the longest path are critical; others have total float (they can slip without extending the project). Critical path analysis shows what must be done, which activities can run in parallel, the shortest completion time, resources needed, sequence and timing, priorities and the most efficient way to shorten urgent projects.' },
      { type: 'h', text: 'Steps' },
      { type: 'list', items: [
        '(i) Identify and list every activity required.',
        '(ii) Determine precedence: what must come first, what can run simultaneously.',
        '(iii) Draw the network (arrow diagram) of predecessor and successor relations with durations.',
        '(iv) Find all paths; the longest is the critical path and gives the minimum project time.'
      ] },
      { type: 'example', text: 'Preparing an operating budget. Activities: a (1–2) forecast unit sales, 14 days; b (2–4) price the sales, 10 days; c (2–3) production schedules, 7 days; d (3–4) cost the production, 10 days; e (4–5) prepare the budget, 10 days. Sum of all activities = 51 days, but b runs in parallel with c and d. Path 1–2–4–5 = 14 + 10 + 10 = 34 days; path 1–2–3–4–5 = 14 + 7 + 10 + 10 = 41 days, the critical path. (The module’s table says 45 days in total and its path workings use 4 days for costing, giving 35; on the table’s own figures the critical path is 41 days. Either way, the path through c and d is critical.)' },
      { type: 'example', text: 'Second network: paths 1–2–3–5–8 = 10 days, 1–2–4–5–8 = 18 days, 1–6–5–8 = 8 days, 1–6–7–8 = 19 days. The critical path is 1–6–7–8 (19 days); a delay of up to one day on 1–2–4–5–8 does not delay the project.' }
    ]
  },
  {
    id: 'smcf-04-t05', title: 'PERT versus CPM: advantages and limitations',
    key: 'PERT is event-oriented and probabilistic, uses three time estimates (optimistic, most likely, pessimistic) for uncertain, non-repetitive R&D work, and controls time; CPM is activity-oriented and deterministic, uses one reasonable estimate for predictable, repetitive work such as construction, and manages the time–cost trade-off.',
    body: [
      { type: 'list', items: [
        'Meaning: PERT manages uncertain activities; CPM manages well-defined activities.',
        'Orientation: PERT event-oriented; CPM activity-oriented.',
        'Origin: PERT from R&D (Polaris); CPM from construction (DuPont plant maintenance).',
        'Model: PERT probabilistic; CPM deterministic.',
        'Focus: PERT time; CPM time–cost trade-off (crashing).',
        'Estimates: PERT three-way estimates; CPM a single reasonable estimate.',
        'Activities: PERT unpredictable, non-repetitive; CPM predictable, repetitive.',
        'Critical/non-critical: PERT does not differentiate; CPM differentiates.'
      ] },
      { type: 'p', text: 'PERT expected time: tₑ = (a + 4m + b) ÷ 6, where a is optimistic, m most likely and b pessimistic; variance = ((b − a) ÷ 6)².' },
      { type: 'example', text: 'An activity has a = 4 days, m = 6 days, b = 14 days. tₑ = (4 + 24 + 14) ÷ 6 = 7 days; standard deviation = (14 − 4) ÷ 6 ≈ 1.67 days.' },
      { type: 'h', text: 'Advantages of PERT' },
      { type: 'list', items: [
        'Forces detailed, critical planning from start to finish.',
        'Forecasts the effect of schedule changes and spots trouble early.',
        'Presents much data graphically and precisely.',
        'Three-way estimates give a more objective time forecast under uncertainty.',
        'Improves communication among designers, contractors and managers and highlights priority jobs.'
      ] },
      { type: 'h', text: 'Limitations' },
      { type: 'list', items: [
        'Time and resource estimates remain assumptions.',
        'Can cost more than conventional planning; needs skill and detail.',
        'Unsuitable for simple, repetitive, fixed-sequence work such as assembly lines.'
      ] }
    ]
  },
  {
    id: 'smcf-04-t06', title: 'Portfolio analysis and Drucker’s product categories',
    key: 'Most firms sell a portfolio of products whose strengths and weaknesses determine their ability to compete, so product portfolio analysis classifies them by current and expected profitability; Peter Drucker (1973) used seven categories: today’s, tomorrow’s and yesterday’s breadwinners (strengths), developments, sleepers, investments in managerial ego and failures (the last two weaknesses).',
    body: [
      { type: 'list', items: [
        'Today’s breadwinners: products earning well now.',
        'Tomorrow’s breadwinners: products expected to earn well.',
        'Yesterday’s breadwinners: former earners, still contributing.',
        'Developments: products under development.',
        'Sleepers: products with potential not yet realised.',
        'Investments in managerial ego: products kept because managers are attached to them.',
        'Failures: products that have failed.'
      ] },
      { type: 'p', text: 'Later models built on this idea: the BCG growth-share matrix, the GE–McKinsey nine-box matrix, the Arthur D. Little life-cycle matrix and the Ansoff product-market matrix.' }
    ]
  },
  {
    id: 'smcf-04-t07', title: 'BCG growth-share matrix: the four quadrants',
    key: 'The Boston Consulting Group matrix (Bruce Henderson, 1970) plots each business or product on market growth rate (market attractiveness, cut-off about 10% a year) and relative market share (competitiveness, cut-off 1.0) to give cash cows (high share, low growth), stars (high share, high growth), question marks (low share, high growth) and dogs (low share, low growth).',
    body: [
      { type: 'p', text: 'Henderson: “A company should have a portfolio of products with different growth rates and different market shares. The portfolio composition is a function of the balance between cash flows.” High relative share means scale and experience-curve cost advantages; high growth signals where leadership can most easily be built but also where investment is needed.' },
      { type: 'list', items: [
        'Cash cows: high share in a low-growth market; need little investment and generate surplus cash to fund stars and question marks. Strategy: retain share through loyalty and customer-satisfaction programmes.',
        'Stars: high share in a high-growth market; need heavy investment to stay ahead of rivals; if successful they become cash cows as growth slows.',
        'Question marks (problem children): low share in a high-growth market; uncertain, may become stars or dogs; need customer-acquisition investment and market research, and hard decisions if they turn loss-making.',
        'Dogs (pets): low share in a low-growth market; neither generate nor need much cash, but tie up capital; revamp (rebrand, innovate) or divest. A dog can usually move only to a question mark, not directly to a star.'
      ] },
      { type: 'p', text: 'Relative market share = your market share (or revenue) ÷ largest competitor’s market share (or revenue). A ratio above 1.0 means you lead the market. On the conventional chart the horizontal axis runs from high share on the left to low on the right.' },
      { type: 'list', items: [
        'Success sequence: question mark → star → cash cow, driven by sound decisions.',
        'Disaster sequence: star → question mark → dog → divestment, losing past investment and the cash-cow funds spent on it.'
      ] },
      { type: 'casestudy', text: 'Samsung’s diversified portfolio illustrates relative market share and market growth rate in practice.', ref: 'cs-07' }
    ]
  },
  {
    id: 'smcf-04-t08', title: 'Using the BCG matrix: steps and strategies',
    key: 'BCG analysis takes five steps (choose the unit, define the market, calculate relative market share, find the market growth rate, plot circles sized by revenue) and leads to four strategies: build (invest to raise share), hold (maintain), harvest (cut investment and take cash, typical of cash cows) and divest (release capital, typical of dogs).',
    body: [
      { type: 'list', items: [
        'Step 1 — Choose the unit: SBU, brand, product or the whole firm.',
        'Step 2 — Define the market carefully: Mercedes-Benz looks like a dog in the overall passenger-car market but a cash cow in the luxury-car market.',
        'Step 3 — Relative market share: if your refrigerator brand has 10% and the leader 25%, RMS = 0.4.',
        'Step 4 — Market growth rate from industry reports or the average revenue growth of leading firms; the high/low cut-off is often 10% but must suit the industry.',
        'Step 5 — Plot each unit as a circle whose size reflects its share of company revenue.'
      ] },
      { type: 'h', text: 'Strategies after BCG analysis' },
      { type: 'list', items: [
        'Build: invest more to raise share (push a question mark towards star and cash cow).',
        'Hold: keep the unit where it is, for example a star when further investment is not possible.',
        'Harvest: reduce investment and maximise short-term cash, typically for cash cows.',
        'Divest: sell or close, typically dogs, to release trapped capital.'
      ] },
      { type: 'example', text: 'A consumer-goods company: soap (32% share, leader at 20% → RMS 1.6, market growth 4%) is a cash cow — harvest and fund others; plant-based snacks (RMS 0.3, market growth 25%) are a question mark — build selectively; hair oil (RMS 1.4, growth 14%) is a star — invest to hold leadership; floor polish (RMS 0.2, growth 1%) is a dog — divest.' }
    ]
  },
  {
    id: 'smcf-04-t09', title: 'The original BCG matrix, its criticism and BCG Matrix 2.0',
    key: 'At its peak about half the Fortune 500 used the BCG matrix to move cash from cows to stars and question marks, but it is criticised for equating share with cash and profit, ignoring interdependence among units, niche markets, declining markets and competitors, and oversimplifying; BCG’s 2014 review kept the logic but called for strategic experimentation and a new measure of competitiveness instead of market share.',
    body: [
      { type: 'p', text: 'In the late 1970s and early 1980s the matrix gave conglomerates a logic to redeploy cash instead of letting each unit reinvest its own, and a simple way to balance exploiting mature businesses with exploring new ones.' },
      { type: 'h', text: 'Criticism' },
      { type: 'list', items: [
        'High share does not always generate cash; defending it may absorb cash. Share does not guarantee profit.',
        'Ignores interdependencies: a dog may support a star or question mark.',
        'Broad market definitions overlook niches (a scooter-tyre maker may dominate its niche but have a tiny share of all tyres).',
        'Assumes every firm has units in all four quadrants and that products move through all of them.',
        'Growth and share are only two of many factors in attractiveness and advantage; critics prefer the GE–McKinsey matrix.',
        'Does not deal well with declining markets; ignores competitors’ actions; weights both axes equally; oversimplifies.'
      ] },
      { type: 'h', text: 'BCG Matrix 2.0 (2014)' },
      { type: 'p', text: 'In an unpredictable environment, advantage is shorter-lived and market share a weaker predictor of performance. BCG recommended strategic experimentation: invest in more question marks and scale the promising ones, cash out stars quickly, retire cows, and maximise the information value of pets. Its example was Google, where portfolio management (AdWords, AdSense, Android) is embedded in an organisation that generates, tests and scales new ideas.' }
    ]
  },
  {
    id: 'smcf-04-t10', title: 'Ansoff growth matrix',
    key: 'Igor Ansoff’s product–market matrix (Harvard Business Review, 1957) gives four growth options: market penetration (existing products, existing markets — least risky), product development (new products, existing markets), market development (existing products, new markets) and diversification (new products, new markets — the riskiest, sometimes called the “suicide cell”).',
    body: [
      { type: 'list', items: [
        'Market penetration: sell more to current customers, competitors’ customers and non-users in the same market through promotion or more value — “business as usual on steroids”. Limits: little room if share is already high, risk of price wars, and all eggs in one basket.',
        'Product development: new or better products for existing customers — replacements, complements, a “one-stop shop” — which may draw new competitors who used to sell those products.',
        'Market development: existing products in new segments (student or senior discounts), new channels (online sales, supermarkets selling financial services) or new geographies (local → regional → national → international). Puts the load on marketing and sales, though some adaptation is usually needed.',
        'Diversification: related (logical to outsiders), unrelated but using existing capabilities (a metal fabricator serving new industries), or unrelated needing new capabilities (highest risk). If successful it spreads risk, reduces seasonality and moves the firm out of declining or hyper-competitive industries.'
      ] },
      { type: 'p', text: 'Use it to brainstorm options and to check the balance of a chosen set (if all six planned initiatives are diversification, the plan is very risky). Extensions include Ansoff’s three-dimensional version and 3 × 3 versions with “modified products” and “expanded markets”.' },
      { type: 'example', text: 'A tea company: run a loyalty scheme in its home states (penetration); launch green and iced teas to the same buyers (product development); export its existing blends to the Gulf (market development); open a chain of cafés (related diversification) or a cement plant (unrelated diversification).' }
    ]
  },
  {
    id: 'smcf-04-t11', title: 'Arthur D. Little (ADL) life-cycle matrix',
    key: 'The ADL matrix plots each business on industry maturity (embryonic, growth, mature, ageing) against competitive position (dominant, strong, favourable, tenable, weak), combining an environmental assessment with a business-strength assessment rooted in the life-cycle idea.',
    body: [
      { type: 'h', text: 'Industry maturity' },
      { type: 'list', items: [
        'Embryonic: rapid growth, little competition, high prices and investment, new technology.',
        'Growth: rising sales, a few competitors appear.',
        'Mature: stable market, established customers and shares, repeat orders, many competitors, differentiation needed.',
        'Ageing: shrinking demand; innovate, modify or exit.'
      ] },
      { type: 'h', text: 'Competitive position' },
      { type: 'list', items: [
        'Dominant: rare, near-monopoly, often from a breakthrough by a strong brand.',
        'Strong: high share despite aggressive rivals.',
        'Favourable: strong edge in some segments; must be protected.',
        'Tenable: a defensible niche, location or product difference, under pressure from rivals.',
        'Weak: unsatisfactory profitability, falling share, but chances to improve.'
      ] },
      { type: 'p', text: 'Steps: identify the industry’s maturity stage; determine competitive position; plot the business. Assessment uses market share, investment, profitability and cash flow. A dominant or strong position in an embryonic or growth industry calls for investment; a weak position in an ageing industry calls for withdrawal.' }
    ]
  },
  {
    id: 'smcf-04-t12', title: 'GE–McKinsey nine-box matrix',
    key: 'Developed by McKinsey for General Electric in the 1970s, the nine-box matrix plots business units on multi-factor industry attractiveness and competitive strength, each scored by weighting (summing to 1.0) and rating factors, and sorts them into invest/grow, selectivity/earnings and harvest/divest zones; it is richer than BCG but costly, judgement-heavy and blind to synergies.',
    body: [
      { type: 'list', items: [
        'Industry attractiveness factors: long-run growth, size, profitability (five forces), structure (structure–conduct–performance), life-cycle changes, demand and price trends, PESTEL factors, seasonality, labour availability, segmentation.',
        'Competitive strength factors: market share and its growth versus rivals, brand strength, profitability, customer loyalty, VRIO resources, ability to meet critical success factors, value-chain strength, differentiation, production flexibility.'
      ] },
      { type: 'h', text: 'Six steps' },
      { type: 'list', items: [
        '1. Score industry attractiveness: list factors, weight them (0.01–1.0, total 1.0), rate each unit (1–5 or 1–10), total the weighted scores.',
        '2. Score competitive strength the same way.',
        '3. Plot units as circles sized by revenue share.',
        '4. Analyse: invest/grow (heavy investment in R&D, advertising, acquisitions, capacity); selectivity/earnings (invest only with spare funds and good prospects); harvest/divest (invest only up to the cash a unit generates; divest or liquidate persistent loss-makers).',
        '5. Add arrows for the expected future position of each unit.',
        '6. Prioritise investments: whether, how much and where (R&D, marketing, value chain).'
      ] },
      { type: 'example', text: 'Industry attractiveness of a unit: growth (weight 0.4, rating 4) = 1.6; profitability (0.35, 3) = 1.05; intensity of competition (0.25, 2) = 0.5. Total = 3.15 out of 5, medium-high attractiveness. With a competitive-strength score of 4.0, the unit falls in an invest/grow box.' },
      { type: 'p', text: 'Advantages: prioritises scarce resources, increases awareness of unit performance, more sophisticated than BCG, identifies steps to improve the portfolio. Disadvantages: needs expert judgement or consultants, is costly, and ignores synergies between units.' }
    ]
  },
  {
    id: 'smcf-04-t13', title: 'Glueck and Jauch: grand strategic alternatives',
    key: 'Glueck and Jauch (1984), developed by Hitt et al. and Pearce et al., identify four grand strategies: stability (“do nothing new”, incremental improvement in the same business), internal growth (expanding through one’s own market penetration, market and product development), external acquisitive growth (mergers, consolidations, acquisitions, joint ventures) and retrenchment (cutting scope, costs or units), which may be combined.',
    body: [
      { type: 'list', items: [
        'Stability: keep the current business definition, serve the same customers with the same products, pursue the same objectives, make incremental functional improvements and watch for developments. Not “do nothing” but “do nothing new”; returns can still rise through efficiency.',
        'Internal growth (expansion): substantially enlarge the business through internal development — market penetration, market development, product development, new technology.',
        'External growth: involves another firm — acquisition, merger (one firm loses its identity), consolidation (both lose identity and a new entity emerges) and joint ventures.',
        'Retrenchment: scale down product–market scope, cut costs and divest units. Internal retrenchment is an operating turnaround (cost cuts, revenue push, asset reduction, reorganisation); external retrenchment is a strategic turnaround through divestiture or liquidation.',
        'Combination: firms often use several at once in different businesses.'
      ] },
      { type: 'example', text: 'A group keeps its packaging business stable, grows its pharma unit by launching new formulations (internal growth), buys a diagnostics chain (external growth) and sells its loss-making textile mill (retrenchment): a combination strategy.' }
    ]
  },
  {
    id: 'smcf-04-t14', title: 'Porter’s generic strategies',
    key: 'Porter’s three generic strategies, first set out in Competitive Strategy (1980) and developed in Competitive Advantage (1985), are cost leadership (lowest cost or price-to-value through scale, low operating cost and value-chain control), differentiation (unique products that command a premium) and focus (serving a niche, through cost focus or differentiation focus).',
    body: [
      { type: 'h', text: 'Cost leadership' },
      { type: 'list', items: [
        'Higher asset utilisation: high volumes spread fixed costs; economies of scale and experience-curve effects.',
        'Low direct and indirect operating costs: standardised, no-frills products, limited customisation.',
        'Control over the whole value chain, as Walmart squeezes supplier prices.',
        'Risk: rivals copy cost cuts, so continuous improvement (kaizen) is needed.'
      ] },
      { type: 'h', text: 'Differentiation' },
      { type: 'p', text: 'Suits customers who are not price-sensitive, saturated or competitive markets, under-served specific needs and hard-to-copy capabilities. It succeeds when the premium exceeds the extra cost and loyalty is retained, as with Apple, Mercedes-Benz, Café Coffee Day and Nike. It needs strong R&D and innovation, premium delivery, rigorous branding and agile product development. The module suggests it suits big brands more than small firms, though small firms often differentiate within niches (differentiation focus).' },
      { type: 'h', text: 'Focus' },
      { type: 'p', text: 'Serves a niche whose needs the firm understands deeply, building loyalty that deters entrants; often used by smaller firms. Cost focus makes the firm the lowest-cost producer in the niche; differentiation focus makes it distinctive within the niche.' },
      { type: 'p', text: 'Porter warns that a firm trying to do all at once without achieving any risks being “stuck in the middle”. Lesson 5 develops these strategies in detail.' }
    ]
  }
];
LEARN.smcf['smcf-04'].cases = {
  'cs-01': { title: 'Amazon: SWOT analysis', citation: 'As described in the ICSI module', text: 'Strengths: brand identity synonymous with online shopping and customer satisfaction; pioneer advantage as leader in online retail; a cost structure that stays profitable on thin margins; continuous improvement and diversified services.\n\nWeaknesses: low profit margins that leave it exposed to shocks; seasonality, with sales peaking in the fourth quarter.\n\nOpportunities: diversification of e-commerce; own-brand products; local websites for international markets, giving local sellers access to global buyers; cooperation with related industries.\n\nThreats: margin pressure; patent and other litigation; cybersecurity.\n\nDevelopment: Amazon transformed from an e-commerce company into a technology company — cloud computing (AWS), voice assistants, logistics, third-party platforms, film and television. From 2008 it added original content to Prime video to keep members engaged. Its ecosystem is often described as a flywheel centred on Prime membership: each new benefit attracts users, which feeds e-commerce and new businesses.' },
  'cs-02': { title: 'Coca-Cola: SWOT analysis', citation: 'As described in the ICSI module', text: 'Strengths: widely sponsored partnerships; presence in about 200 countries on five continents; products beyond cola; long history and market status.\n\nWeaknesses (as the module lists them): lack of integrated strategic goals; failure to develop new tastes; gradual shift of customer loyalty; missed market opportunities.\n\nOpportunities: global sponsorships such as the Olympic Games and the FIFA World Cup; rural markets such as rural China; film tie-ins.\n\nThreats: PepsiCo as its biggest competitor; young consumers’ changing tastes; perception that sugary drinks are unhealthy (since the module was written, sugar taxes in many countries, including India’s 40% GST slab for aerated drinks from September 2025, have sharpened this threat).' },
  'cs-03': { title: 'Skoda UK: SWOT and brand repositioning', citation: 'As described in the ICSI module (data from about 2007–08)', text: 'Background: founded in 1895 by Václav Laurin and Václav Klement as a bicycle maker, the business became Skoda in 1925 and, after war, depression and political change, chose Volkswagen AG as partner in 1990–91. Skoda UK sells through independent franchised dealers and needed a distinctive brand position to grow from a small player.\n\nStrengths: owner satisfaction. Skoda was in the JD Power top five for 13 years; Top Gear’s 2007 survey of 56,000 viewers voted it number 1 car maker; the Octavia won the 2008 Driver Power “Best Car”; 98% of drivers would recommend it. Skoda attributes this to focusing on owner experience rather than sales.\n\nWeaknesses: only 1.7% UK share; outdated perceptions from its Eastern European past; a 2006 brand health check found a weak, neutral image against Ford, Peugeot and Renault; past campaigns were defensive, saying what Skoda was not.\n\nOpportunities: rivals sold the machine (Audi “Vorsprung durch Technik”, BMW “the ultimate driving machine”), while Skoda’s owners loved their cars more than Ford or Renault owners did — a basis for differentiation.\n\nThreats: a crowded market (50 makers, 200 models, 2,000+ derivatives) and EU environmental rules. Responses: a clear seven-model range priced for different segments (Fabia city car, Superb luxury, Octavia Estate family) and green design across the life cycle — recyclable marked parts, lead-free water-based paints, lighter aerodynamic cars, lower noise.\n\nOutcome: a new USP, “the manufacturer of happy drivers”, with emotional advertising (the “Fabia Cake” advert) and a redesigned website for younger buyers. No rival claimed driver happiness as its USP.' },
  'cs-04': { title: 'Apple Inc.: TOWS matrix', citation: 'As described in the ICSI module', text: 'Strengths: leadership across products and services; strong brand; financial strength; sophisticated supply chain; high margins; large, loyal customer base.\nWeaknesses: premium pricing; thinner product range than competitors; incompatibility with other brands.\nOpportunities: rising demand for electronic gadgets; product diversification.\nThreats: intense competition; rising input costs.\n\nSO: use the brand to diversify and build partnerships with other brands through compatibility features.\nWO: attract middle-class buyers with lower prices; find new segments with tailored products.\nST: control costs to beat competition.\nWT: use supply-chain capabilities to cut costs, offer competitively priced products and focus on cultural change.\n\nApple has since moved in some of these directions with lower-priced models (iPhone SE, iPhone 16e) and services such as Apple Music on Android.' },
  'cs-05': { title: 'Nike: TOWS matrix', citation: 'As described in the ICSI module', text: 'Nike (the module says incorporated in 1967; it was founded in 1964 as Blue Ribbon Sports and adopted the Nike name in 1971) sources footwear from contract factories in many countries, has fully outsourced manufacturing and focuses on innovation and international growth, though the US remains its largest market.\n\nStrengths: brand image, marketing, financial strength, international presence, a well-managed supply chain and distribution network.\nWeaknesses: over-dependence on the US; rising marketing and overhead costs.\nOpportunities: digitisation and product innovation, acquisitions, international expansion, backward integration.\nThreats: a strong US dollar, competitive pressure, rising HR and marketing costs, legal pressures.\n\nSO: invest more in digital and innovation; explore Asian markets.\nWO: expand internationally to reduce US dependence; control operating costs; take more control of the supply chain.\nST: use marketing and innovation to contain competitive pressure; use internal compliance teams against legal and regulatory pressure.\nWT: keep investing in marketing, R&D and HR to grow the brand faster.' },
  'cs-06': { title: 'PepsiCo: TOWS matrix', citation: 'As reproduced in the ICSI module from a web source (hubpages)', text: 'The module’s PepsiCo TOWS is taken from an informal web article written from a Pakistani market perspective in the 1990s–2000s, so read it as an illustration of the method rather than current facts.\n\nWT: a taste some find too strong; counterfeit products and taste complaints; conflicting interests in a large organisation; new low-calorie products with no customer base and cheaper generic copies.\nWO: turn advertising agility into an advantage, as with the “Nothing official about it” campaign after losing the official-drink rights for the 1996 Cricket World Cup; expand rural distribution; extend the brand into sportswear; tighten cash-flow control and audits.\nST: higher prices than Coke in some markets limit low-income buyers; fewer flavours in Asia than in the West; competition from juices, tea and Coke; political instability; IT risks from viruses and hackers.\nSO: internet promotion and computerised manufacturing and ordering; diversity across beverages, foods and (then) restaurants; a reputable global brand to promote through concerts and advertising; publicising lab quality tests; celebrity endorsements (the module cites Pakistani cricketers) and sponsorship of music and social events.\n\nNote: PepsiCo spun off its restaurants (Pizza Hut, KFC, Taco Bell) as Tricon, now Yum! Brands, in 1997.' },
  'cs-07': { title: 'Samsung: BCG matrix', citation: 'As described in the ICSI module', text: 'Samsung is a conglomerate of SBUs selling phones, cameras, televisions, microwaves, refrigerators, washing machines and even chemicals and insurance. The spread reduces risk: trouble in one category is cushioned by cash from others. Corporate strategists must still decide where to invest and where to divest.\n\nRelative market share measures competitiveness against the largest rival. If Samsung had 20% of the phone market and its largest competitor 60%, RMS = 0.33 (weak); if the competitor had 10%, RMS = 2.0 (strong). The cut-off is 1.0: the firm should at least match its largest rival. The assumption is that higher relative share means scale economies, lower cost and more cash.\n\nMarket growth rate measures attractiveness. Growing markets promise long-term returns but need investment in marketing and capacity. The usual cut-off is about 10% a year, so a market growing 12% a year is high-growth. (In reality Samsung and Apple have broadly similar global smartphone shares, around a fifth each; the module’s figures are illustrative.)' }
};

/* ───────────── Chapter 5 · Competitive Positioning ───────────── */
LEARN.smcf['smcf-05'] = [
  {
    id: 'smcf-05-t01', title: 'Business-level strategy and Porter’s framework',
    key: 'Business-level strategy is a coordinated, integrated plan by which each strategic business unit creates value for customers and gains competitive advantage by exploiting core competencies in a specific product–market; Porter’s framework crosses the source of advantage (lower cost or uniqueness) with competitive scope (broad or narrow) to give cost leadership, differentiation, cost focus and differentiation focus.',
    body: [
      { type: 'p', text: 'Business-level strategies rest on the firm’s belief about where and how it has an advantage over rivals. They operate within the corporate strategy, which sets long-term objectives, broad policies and the resources each SBU receives. In Andrews’ terms, corporate strategy decides what businesses to be in; business strategy decides how to compete in each (Beard and Dess).' },
      { type: 'list', items: [
        'Broad target + lower cost → cost leadership.',
        'Broad target + uniqueness → differentiation.',
        'Narrow target + lower cost → cost focus.',
        'Narrow target + uniqueness → differentiation focus (focused differentiation).'
      ] },
      { type: 'p', text: 'Porter introduced the generic strategies in Competitive Strategy (1980) and developed them, with the value chain, in Competitive Advantage (1985). A firm that fails to commit to any of them risks being “stuck in the middle”, with neither the lowest cost nor a reason for customers to pay more.' }
    ]
  },
  {
    id: 'smcf-05-t02', title: 'Cost leadership strategy',
    key: 'Cost leadership wins price-sensitive customers with the lowest price or lowest price-to-value in the market, made possible by operating at lower cost than rivals through high asset utilisation (scale and experience effects), low operating costs (standardised, no-frills products) and control of the value chain; it withstands price wars and builds share but depends on volume, risks imitation and can erode perceived quality.',
    body: [
      { type: 'h', text: 'Ways to achieve it' },
      { type: 'list', items: [
        'Accurate, quick demand forecasting.',
        'Efficient use of resources to avoid waste.',
        'Economies of scale and standardised mass production.',
        'Investment in technology that lowers cost.',
        'Tight control over procurement and suppliers (Walmart squeezes supplier prices; Amazon stays profitable on thin margins through scale).',
        'Continuous improvement (kaizen) so rivals cannot catch up.'
      ] },
      { type: 'h', text: 'Pros' },
      { type: 'list', items: [
        'Low costs allow low prices with profit.',
        'Better able to survive price wars; higher-cost rivals avoid head-on fights.',
        'Higher market share among price-sensitive customers.'
      ] },
      { type: 'h', text: 'Cons' },
      { type: 'list', items: [
        'Risky: rivals copy efficient methods, so cost must keep falling.',
        'Hard to maintain a perception of quality.',
        'Thin margins require high volumes.',
        'Slow to adapt to changing tastes when everything is geared to cost.'
      ] },
      { type: 'example', text: 'Indian low-cost airlines standardise on one aircraft family, sell mainly online, charge for extras and turn aircraft round quickly. These are all cost-leadership moves. Their risk is a fuel-price spike or a rival with an even leaner model.' }
    ]
  },
  {
    id: 'smcf-05-t03', title: 'Differentiation strategy',
    key: 'Differentiation offers something customers value as unique and charges a premium that exceeds the extra cost; it suits markets that are not price-sensitive, saturated or competitive, with under-served needs and hard-to-copy capabilities; it reduces price competition and builds loyalty and margins but raises costs and risks imitation, inconsistency and cannibalisation.',
    body: [
      { type: 'p', text: 'Success shows in a premium price, higher revenue per unit or customer loyalty. Brand management can create perceived uniqueness even when the product is similar to rivals’. Examples: Apple, Mercedes-Benz C-Class, Café Coffee Day, Nike. Requirements: high-quality R&D and innovation, premium delivery, rigorous branding, agile new-product development.' },
      { type: 'h', text: 'Pros' },
      { type: 'list', items: [
        'Less price competition: rivals with lower costs still struggle against an unmatched product.',
        'Distinctive products that stand out.',
        'Higher margins and repeat purchases.',
        'Brand loyalty and a special position in the customer’s mind.'
      ] },
      { type: 'h', text: 'Cons' },
      { type: 'list', items: [
        'Higher costs of design, variants and marketing.',
        'Inconsistent messaging across many offerings (Apple counters this with an umbrella message of innovation).',
        'Premium prices invite cheaper imitations.',
        'Too many variants can cannibalise each other.'
      ] },
      { type: 'p', text: 'The module says differentiation suits big brands rather than smaller firms; in practice small firms usually differentiate within a niche (differentiation focus).' }
    ]
  },
  {
    id: 'smcf-05-t04', title: 'Focus strategy',
    key: 'A focus (niche) strategy serves a narrow segment whose needs the firm understands better than broad competitors, either as the lowest-cost producer in that niche (cost focus) or with a customised offering (differentiation focus); it builds loyalty and barriers to entry but depends on the niche staying large, profitable and distinct.',
    body: [
      { type: 'h', text: 'Ways to achieve focus' },
      { type: 'list', items: [
        'Choose a niche that cost leaders and differentiators avoid.',
        'Excel at serving it, efficiently.',
        'Design the value chain around it.'
      ] },
      { type: 'list', items: [
        'Focused low-cost: a basic product with specific advantages at low cost for one segment; often how new firms enter and compete indirectly, though hard to sustain.',
        'Focused differentiation: unique, personalised features for one segment — Rolls-Royce cars built to the buyer’s specification; Breezes resorts offering couples a quiet, child-free setting; Coca-Cola’s Diet Coke and Coke Zero for health-conscious buyers.'
      ] },
      { type: 'h', text: 'Pros' },
      { type: 'list', items: [
        'A competitive edge that rivals find hard to imitate quickly.',
        'Growth potential if the segment is expanding.',
        'Profitability in a segment that is easy to locate and serve, provided it is large enough.',
        'Works with modest resources, though serving a niche well may still need specialised resources.'
      ] },
      { type: 'h', text: 'Cons' },
      { type: 'list', items: [
        'Changing preferences can shrink the niche.',
        'Competitors, including broad players, may move in and erode profits.'
      ] }
    ]
  },
  {
    id: 'smcf-05-t05', title: 'Distinctive features of the generic strategies',
    key: 'Thompson and Strickland compare the three generic strategies on target (broad for cost leadership and differentiation, a narrow niche for focus), basis of advantage (lower costs; something different; serving the niche better), product line, production emphasis, marketing emphasis and how the strategy is sustained.',
    body: [
      { type: 'list', items: [
        'Strategic target — Low-cost: broad cross-section of the market. Differentiation: broad cross-section. Focus: a narrow niche with distinct needs.',
        'Basis of advantage — Low-cost: lower costs than competitors. Differentiation: offering buyers something different. Focus: lower cost in serving the niche, or a customised offering.',
        'Product line — Low-cost: a good basic product with few frills. Differentiation: many variations, wide selection, emphasis on differentiating features. Focus: customised to the segment.',
        'Production emphasis — Low-cost: continuous cost reduction without sacrificing acceptable quality. Differentiation: inventing ways to create value for buyers. Focus: tailor-made for the niche.',
        'Marketing emphasis — Low-cost: make a virtue of the features that lead to low cost. Differentiation: build in features buyers will pay for and charge a premium. Focus: communicate the unique ability to meet the niche’s needs.',
        'Sustaining the strategy — Low-cost: economical prices and good value; manage costs down every year in every area. Differentiation: communicate differences credibly, keep improving and innovating ahead of imitators, concentrate on a few key features to build reputation. Focus: stay dedicated to the niche; do not blur the image by entering other segments.'
      ] }
    ]
  },
  {
    id: 'smcf-05-t06', title: 'Strategy implementation',
    key: 'Strategy implementation turns strategy into action by integrating people, structures, processes and resources — “the promise turned into performance”; it needs a fit between strategy and functional policies and between strategy and structure, processes and systems; Glueck, Hill and Jones, and Miller and Dess define it as the assignment of leaders, the organisational arrangements and the stream of actions that become the firm’s realised strategy.',
    body: [
      { type: 'list', items: [
        'Glueck: assignment or reassignment of corporate and SBU leaders to match the strategy, communication of the strategy to employees, and development of functional policies, structure and climate that support it.',
        'Hill and Jones: the way a company creates the organisational arrangements that let it put its strategic plan into operation most efficiently.',
        'Miller and Dess: efforts to transform strategic intentions into action; the resulting stream of actions is the firm’s realised strategy.'
      ] },
      { type: 'p', text: 'Implementation involves securing, organising and directing resources inside and outside the organisation and the commitment of every unit. It involves two related tasks: differentiation (dividing work among units) and integration (coordinating them). A good strategy without effective implementation is futile.' },
      { type: 'h', text: 'Formulation versus implementation' },
      { type: 'list', items: [
        'Formulation is intellectual, needs conceptual, integrative and analytical skills, and happens mainly at corporate level.',
        'Implementation is operational, needs skill in motivating and managing people, and permeates every level.',
        'Forward linkage: the chosen strategy shapes the structure, processes and systems used to implement it.',
        'Backward linkage: firms tend to choose strategies they can implement with existing resources and structure, and feedback from implementation signals changes that require adjusting the strategy.',
        'The two are interdependent, and those who formulate are also responsible for implementation. Strategies that arise during implementation are called emergent strategies.'
      ] }
    ]
  },
  {
    id: 'smcf-05-t07', title: 'Supporting factors and issues in strategy implementation',
    key: 'Implementation is supported by action planning, a suitable organisation structure, human-resource planning, an annual business plan that funds the strategy, and monitoring and control; key issues include project and procedural implementation, structure, resource allocation, functional policies, communication, leadership, managing change and a pre-implementation review.',
    body: [
      { type: 'h', text: 'Supporting factors' },
      { type: 'list', items: [
        'Action planning: dated steps with named owners and estimated resources.',
        'Organisation structure suited to the strategy.',
        'Human resource factors: communication needs and the effect of each strategy on HR needs.',
        'Annual business plan: monetise the strategy and link it to the budget.',
        'Monitoring and control: keep efforts and results in line with the plan, allow corrective action (change the schedule, steps, strategy or objective), improve performance and link the written plan to daily operations.'
      ] },
      { type: 'p', text: 'Setting functional goals: compare present functional goals with new corporate and business goals, decide what new goal areas each function needs, and set new goal levels.' },
      { type: 'h', text: 'Issues' },
      { type: 'list', items: [
        'Project implementation: detailed planning, project identification and priority, preliminary technical, financial, marketing and economic analysis, feasibility studies, engineering, contracts, construction, trial runs, commissioning and disbanding the project team.',
        'Procedural implementation: regulatory requirements such as incorporation and licences, FEMA and FDI rules, collaboration approvals, import–export rules, incentives, labour laws (now the four Labour Codes) and environmental clearances.',
        'Organisation structure: simple strategies need simple structures; growth strategies need flexible ones; complex strategies may need a matrix.',
        'Resource allocation to divisions, departments and SBUs.',
        'Functional policies that guide operating managers and coordinate functions.',
        'Communication of mission, objectives, scope and roles at every level.',
        'Leadership that builds the right culture and climate.',
        'Change: unfreezing, moving and refreezing (Lewin).',
        'Pre-implementation evaluation: a final check for weaknesses in the analysis.'
      ] }
    ]
  },
  {
    id: 'smcf-05-t08', title: 'Managing strategic change',
    key: 'The central problem in managing change is overcoming people’s resistance, done through education and communication, participation, obtaining public commitment, transformational leadership, training and counselling, and — as a last resort in crisis — coercion or edict.',
    body: [
      { type: 'list', items: [
        'Education and communication: where resistance comes from misinformation; needs mutual trust and respect.',
        'Participation: involving those affected before decisions gives them ownership.',
        'Obtaining commitment: voluntary public commitment is stronger than private commitment.',
        'Leadership: a transformational leader can give reasons for change without arousing resistance.',
        'Training and psychological counselling: teach new skills, change attitudes and build new relationships.',
        'Coercion or edict: explicit use of power to impose change; the least successful method except in crisis or confusion.'
      ] },
      { type: 'example', text: 'A bank moving branch staff to a new digital lending platform explains why the change is needed (education), lets branch managers test the system and suggest changes (participation), has regional heads announce their commitment at a town hall (commitment), trains every officer before go-live (training), and only for a regulatory deadline mandates a cut-over date (edict).' }
    ]
  },
  {
    id: 'smcf-05-t09', title: 'Strategic leadership: types and skills',
    key: 'Strategic leadership is “the ability to influence others to voluntarily make day-to-day decisions that enhance the long-term viability of the organization while maintaining its short-term financial stability” (Rowe, 2001); its types are transactional (rewards and penalties for set expectations), transformational (vision that changes people and the organisation) and charismatic (personal charm and passion to change the status quo).',
    body: [
      { type: 'list', items: [
        'Transactional: makes expectations about processes and results clear, measures performance, rewards it with pay, promotion and bonuses and penalises poor performance. Produces results, though not always the best; most leadership styles include some of it.',
        'Transformational: integrates leadership and strategy, uses vision to direct behaviour, builds confidence, clarifies roles and goals, and changes both people and the organisation. Northouse: “a process that changes and transforms people.”',
        'Charismatic: uses charm, drive and passion to persuade; similar to transformational leadership, but focused on changing the status quo rather than necessarily the organisation.'
      ] },
      { type: 'h', text: 'Six strategic leadership skills (Harvard Business Review)' },
      { type: 'list', items: [
        'Anticipate: gather information from inside and outside the industry to predict competitors’ moves.',
        'Challenge: reframe problems from several angles to find root causes.',
        'Interpret: test several hypotheses with curiosity and involve others before concluding.',
        'Decide: weigh long-term investment against short-term results and stakeholder trade-offs.',
        'Align: understand stakeholders’ incentives, tolerance for change and conflicting interests.',
        'Learn: share stories of success and failure and course-correct when evidence contradicts a decision.'
      ] },
      { type: 'h', text: 'Strategic thinking skills' },
      { type: 'list', items: [
        'Analytical: read financial statements, markets, trends and resource allocation.',
        'Communication: convey complex ideas, build agreement and align stakeholders.',
        'Problem-solving: understand the problem and possible remedies before planning.',
        'Planning and management: turn the solution into an executed plan.'
      ] }
    ]
  },
  {
    id: 'smcf-05-t10', title: 'E-business strategy and its framework',
    key: 'An e-business strategy is a long-term plan for using digital technology to manage all of a firm’s relationships, internally through the intranet and externally with customers, suppliers and partners; its framework asks three linked questions: where to compete (macro-environment, industry structure and the co-opetition value net, market segments), what value to create (benefit and cost drivers, cost leadership or differentiation, new niches), and how to organise (horizontal and vertical boundaries and internal organisation).',
    body: [
      { type: 'p', text: 'Any business that transacts online needs an e-business strategy, not only online businesses; it sets short- and long-term goals, for example a business blog that informs customers about products, amplified through social media to engage followers and relevant organisations.' },
      { type: 'list', items: [
        'Where to compete: PESTEL trends; Porter’s five forces plus the co-opetition value net (complementors as well as competitors); segmentation by age, gender, income and buying behaviour.',
        'What value to create: understand what drives customer benefits and costs; choose cost leadership or differentiation, or create new market spaces and reinvent the value proposition.',
        'Horizontal boundaries: what scale and scope, and how fast to grow. “Growth at all costs” in the dot-com boom brought first-mover benefits but drawbacks many start-ups ignored.',
        'Vertical boundaries: how integrated to be. Unbundling the value chain and outsourcing everything except core competencies proved no miracle cure.',
        'Internal organisation: structure, distribution channels and online customer interaction.'
      ] },
      { type: 'example', text: 'An Indian D2C apparel brand decides to compete in tier-2 cities via its own app and marketplaces (where), to differentiate on fit and fast exchanges (value), and to keep design and customer data in-house while outsourcing manufacturing and last-mile delivery (vertical boundaries), growing city by city rather than nationally at once (horizontal boundaries).' }
    ]
  },
  {
    id: 'smcf-05-t11', title: 'Artificial intelligence and AI business strategy',
    key: 'Artificial intelligence is a machine’s ability to simulate human intelligence — learning, reasoning, perception, creativity — through techniques such as machine learning and neural networks; an AI strategy must start from the business strategy and work through nine areas: business strategy, strategic AI use cases, quick wins, data, ethics and law, technology, skills, implementation and change management.',
    body: [
      { type: 'p', text: 'A common example is the customer-service chatbot; since 2022, generative AI models that write, summarise, code and create images have made AI part of everyday work. The benchmark for what counts as AI keeps rising as technology evolves. AI raises issues of workforce change, data management, privacy, collaboration, ethics, dependency, job loss and security.' },
      { type: 'h', text: 'Nine areas for an AI strategy' },
      { type: 'list', items: [
        '1. Business strategy: is it still right and current, and have priorities changed?',
        '2. Strategic AI priorities: 3–5 use cases tied to business problems — smarter products, intelligent processes (accounts, sales, HR), automating routine tasks, automating manufacturing.',
        '3. Short-term priorities: up to three quick wins to show value and gain buy-in.',
        '4. Data strategy: right type and volume of data, collection methods, third-party data.',
        '5. Ethical and legal issues: privacy, consent, bias and discrimination, legal exposure. Industry bodies such as the Partnership on AI (founded 2016 by Google, Microsoft, IBM, Facebook and Amazon) promote responsible AI.',
        '6. Technology: machine learning, deep learning, reinforcement learning, infrastructure.',
        '7. Skills and capacity: hire, train, outsource or acquire; secure leadership buy-in.',
        '8. Implementation: delivery, next steps, owners, outsourcing.',
        '9. Change management: who is affected, communication, culture change.'
      ] },
      { type: 'p', text: 'Legal context since the module: the EU AI Act entered into force on 1 August 2024 with obligations phased in from 2025; in India, personal data used for AI is governed by the Digital Personal Data Protection Act, 2023 and its Rules notified in November 2025, and MeitY issued non-binding India AI Governance Guidelines in November 2025. Companies using AI for credit, hiring or customer decisions should check these before deployment.' }
    ]
  },
  {
    id: 'smcf-05-t12', title: 'Fintech: meaning, areas, users and regulation',
    key: 'Fintech is technology that improves and automates the delivery and use of financial services, having moved from banks’ back-office systems to consumer services such as payments, digital lending, crowdfunding and robo-advice; its active areas include cryptocurrency, blockchain, smart contracts, open banking, insurtech, regtech, robo-advisers, services for the unbanked and cybersecurity, and regulators respond with existing laws, sandboxes and data-protection rules.',
    body: [
      { type: 'p', text: 'Fintech covers money transfers, mobile cheque deposits, applying for credit without a branch, raising start-up capital and managing investments, usually without human help. EY’s 2017 Fintech Adoption Index found a third of consumers using two or more fintech services.' },
      { type: 'h', text: 'Areas of innovation' },
      { type: 'list', items: [
        'Cryptocurrency and digital cash.',
        'Blockchain and distributed ledger technology, such as Ethereum.',
        'Smart contracts that execute automatically.',
        'Open banking: third parties access bank data, with consent, to build connected services (in India, the RBI’s Account Aggregator framework).',
        'Insurtech, regtech (AML and KYC compliance), robo-advisers (such as Betterment).',
        'Services for the unbanked and underbanked.',
        'Cybersecurity.'
      ] },
      { type: 'p', text: 'Users: B2B for banks, business clients, B2C for small businesses, and consumers (mostly younger consumers). Businesses no longer need a bank or card-terminal infrastructure to raise funds or accept payments.' },
      { type: 'h', text: 'Regulation' },
      { type: 'list', items: [
        'Risks: hacking of digitised data, liability for breaches and misuse of personal data, and a “move fast and break things” culture colliding with risk-averse finance.',
        'Initial coin offerings let start-ups raise money from lay investors and have been fertile ground for fraud; regulators treat many tokens as securities.',
        'Responses: applying and adapting existing law, regulatory sandboxes, and data-protection laws such as the EU GDPR.',
        'India: UPI and the Account Aggregator framework; the RBI regulatory sandbox (since 2019) and Digital Lending Directions; the RBI’s e-rupee pilot (from December 2022); virtual digital assets taxed at a flat 30% with 1% TDS since 2022, and VDA service providers brought under the PMLA in March 2023. Crypto is not legal tender and remains largely unregulated as a currency.'
      ] }
    ]
  },
  {
    id: 'smcf-05-t13', title: 'Blockchain technology',
    key: 'A blockchain is a ledger of transactions grouped into blocks, each linked to the previous one by a cryptographic hash and copied across many computers, so that altering one record breaks every later link; its three pillars are decentralisation, transparency (pseudonymous but visible transactions) and immutability.',
    body: [
      { type: 'p', text: 'No single person owns the chain. Because each block’s hash depends on its contents and the previous hash, changing one record changes its hash and breaks the chain, and the change would have to be made on every copy held across the network.' },
      { type: 'list', items: [
        'Decentralisation: information is held by the whole network, not a central entity such as a bank; users transact directly.',
        'Transparency: identities are hidden behind public addresses, but every transaction by an address is visible, adding accountability.',
        'Immutability: hashing (Bitcoin uses SHA-256) turns input of any length into a fixed-length output; once recorded, data cannot be tampered with.'
      ] },
      { type: 'p', text: 'Uses: the backbone of Bitcoin and other cryptocurrencies, and increasingly retail, manufacturing and banking, removing middlemen, securing data, reducing corruption and speeding delivery. Public uses include land records, where every sale is a publicly visible block, and hallmarked gold traced on an open ledger. Business applications include smart contracts, the sharing economy, crowdfunding, governance, supply-chain auditing, decentralised storage, prediction markets, IP protection, IoT, neighbourhood microgrids, identity management, AML/KYC, data management, land title registration and stock trading.' },
      { type: 'p', text: 'Limits: volatile cryptocurrency prices due to light regulation; scalability, speed and data-protection hurdles; difficulty integrating with existing systems; legal uncertainty. Adoption should therefore be gradual. Platforms such as Uber and Airbnb could in theory be disintermediated if ride or stay transactions were encoded directly on a blockchain.' },
      { type: 'example', text: 'Block 101 records a land sale and stores the hash of block 100. If someone edits block 100 to change the seller, block 100’s hash changes, no longer matches the hash stored in block 101, and every node holding the true chain rejects the altered copy.' }
    ]
  }
];
LEARN.smcf['smcf-05'].cases = {};

/* ───────────── Chapter 6 · Managing the Multi-Business Firm and Analyzing Strategic Edge ───────────── */
LEARN.smcf['smcf-06'] = [
  {
    id: 'smcf-06-t01', title: 'Business process reengineering: meaning and origin',
    key: 'Business process reengineering is “the fundamental rethinking and radical redesign of business processes aimed at achieving radical improvements in essential contemporary measures of performance, such as cost, quality, service and speed” (Hammer and Champy, 1993); it seeks business reinvention, not marginal improvement, by asking why work is done at all and obliterating activities that add no value.',
    body: [
      { type: 'p', text: 'BPR (also called business process redesign, business transformation or process change management) rebuilds core processes on a large scale to raise output and quality or cut costs. It starts with basic questions: What do we do? Why do we do it? Why do we do it this way? Its primary aims are to remove redundant layers and to cut enterprise costs.' },
      { type: 'p', text: 'Hammer and Champy reject Adam Smith’s idea of breaking work into the simplest tasks for specialists. They define a business process as “a collection of activities that takes one or more kinds of input and creates an output that is of value to the customer”. BPR is therefore process innovation: quantum leaps, not marginal change.' },
      { type: 'h', text: 'Origin' },
      { type: 'list', items: [
        'Michael Hammer, then an MIT computer-science professor, published “Reengineering Work: Don’t Automate, Obliterate” in the Harvard Business Review in July–August 1990, examining how IT was changing business processes.',
        'Principle: eliminate work that adds no value, then automate what remains if possible; change is radical and fast, reaching job design, structure and management systems.',
        'Early adopters: Hallmark reengineered its new-product process; Kodak reengineered black-and-white film manufacturing and halved its response time to new orders. ERP systems, which connected processes electronically, spread BPR further.'
      ] }
    ]
  },
  {
    id: 'smcf-06-t02', title: 'BPR: objectives, typology, success factors and steps',
    key: 'BPR aims at higher quality and effectiveness, efficiency, long-run cost savings, more meaningful work, flexibility and growth; Earl classifies BPR projects as core, support, business-network and management processes; success depends on change management, management competence, structure, project management and IT infrastructure, and the steps are define objectives, identify customer needs, study the existing process, formulate the redesign and implement it.',
    body: [
      { type: 'h', text: 'Earl’s (1994) typology of BPR projects' },
      { type: 'list', items: [
        'Core processes: primary value-chain activities serving external customers, such as order fulfilment.',
        'Support processes: back-office activities serving internal customers, such as IT, finance and HR systems.',
        'Business network processes: processes extending to suppliers and customers.',
        'Management processes: planning, organising and controlling resources, such as strategy development.'
      ] },
      { type: 'h', text: 'Success and failure' },
      { type: 'p', text: 'Al-Mashari and Zairi list five success factors: change management, management competencies, organisational structure, BPR project management and IT infrastructure. BPR is a two-fold challenge, technical (radical design) and socio-cultural (employee reaction). It fails through employee resistance, communication breakdown and staff turnover during transition (Crowe et al.; Kotter).' },
      { type: 'h', text: 'Steps' },
      { type: 'list', items: [
        'Define objectives and framework in qualitative and quantitative terms and communicate the need for change to employees.',
        'Identify customer needs so the new process adds value for customers.',
        'Study the existing process, using a SWOT of its strengths and weaknesses.',
        'Formulate a redesigned plan, choosing the best alternative.',
        'Implement the redesign and ensure the team adopts it.'
      ] },
      { type: 'casestudy', text: 'Infosys redesigned an Australian bank-insurer’s commission process, which paid about A$90 million a year with leakage and overpayments.', ref: 'cs-01' },
      { type: 'casestudy', text: 'Ford reengineered accounts payable into an invoice-less process and cut the department’s headcount by 75%.', ref: 'cs-02' },
      { type: 'casestudy', text: 'Airbnb reengineered product development around one shared digital environment, outcome-based teams and embedded researchers.', ref: 'cs-03' }
    ]
  },
  {
    id: 'smcf-06-t03', title: 'Benchmarking: meaning, history and types',
    key: 'Benchmarking is “finding and implementing the best business practices” (Camp): comparing one’s processes and products with the best performers inside or outside the industry and adopting their practices; it evolved from reverse engineering to competitive, process (Xerox), strategic and global benchmarking, and its types are strategic, performance and process benchmarking.',
    body: [
      { type: 'p', text: 'A figure means little without comparison: an 85% customer-satisfaction rate looks good until the industry average turns out to be 95%. Benchmarking became a mainstream management tool in the late 1980s and 1990s, when Xerox introduced process benchmarking and AT&T and others followed.' },
      { type: 'list', items: [
        '1950–1975: reverse engineering.',
        '1976–1986: competitive benchmarking.',
        '1982–1986: process benchmarking.',
        '1988 onwards: strategic benchmarking.',
        '1993 onwards: global benchmarking.'
      ] },
      { type: 'h', text: 'Types (Tuominen; Bogan and English)' },
      { type: 'list', items: [
        'Strategic benchmarking: identifies winning strategies of successful companies, often outside the industry, and adopts them.',
        'Performance benchmarking: compares products and services on quality, features, price, speed, reliability, design and customer satisfaction, or any measurable metric.',
        'Process benchmarking: studies firms doing similar activities to adopt their best practices; usually follows performance benchmarking, which reveals the weak points to fix.'
      ] }
    ]
  },
  {
    id: 'smcf-06-t04', title: 'Benchmarking approaches, the benchmarking wheel and Xerox’s process',
    key: 'Benchmarking may be internal (between units of the same firm), external or competitive (against rivals and beyond), functional (against the best functional departments elsewhere) or generic (excellent work processes regardless of industry); the benchmarking wheel runs plan, find, collect, analyse, improve, and Xerox’s Robert Camp set out a 12-step process in five phases.',
    body: [
      { type: 'list', items: [
        'Internal: compares teams, units or divisions doing similar work in a large organisation and spreads the best practice.',
        'External or competitive: competitive benchmarking compares with rivals in the industry; external benchmarking looks inside and outside the industry.',
        'Functional: compares a function (marketing, finance, HR, operations) with the best such function in other companies.',
        'Generic: focuses on excellent work processes rather than a particular firm, as when studying a firm’s marketing reveals its big-data HR analytics worth copying.'
      ] },
      { type: 'h', text: 'Benchmarking wheel (five stages, distilled from over 20 models)' },
      { type: 'list', items: [
        'Plan: define what to compare and its metrics.',
        'Find: identify partners or sources.',
        'Collect: choose methods and gather data.',
        'Analyse: measure the performance gap and recommend.',
        'Improve: implement the changes.'
      ] },
      { type: 'casestudy', text: 'Xerox’s 12-step benchmarking process across planning, analysis, integration, action and maturity phases.', ref: 'cs-04' },
      { type: 'p', text: 'Advantages: easy to understand, low-cost with large gains, brings new ideas, shows how others work, raises awareness of relative cost and performance, encourages cooperation between units. Disadvantages: needs a willing partner, some processes are hard to measure, may need consultants, initial costs can be high, managers may resist change.' }
    ]
  },
  {
    id: 'smcf-06-t05', title: 'Total quality management: meaning and definitions',
    key: 'Total quality management is a management approach to long-term success through customer satisfaction, based on the participation of all members in improving processes, products, services and culture (ASQC); associated with Deming and developed in post-war Japan, it aims to “do the right things, right the first time, every time” across every process, job and person.',
    body: [
      { type: 'p', text: 'Quality is “a degree of excellence”: how far a product meets the performance, durability, maintainability and other attributes the customer expects. “Total” means every process, job, resource, output, person, time and place.' },
      { type: 'list', items: [
        'ASQC: “a management approach to long-term success through customer satisfaction”, drawing on Crosby, Deming, Feigenbaum, Ishikawa and Juran.',
        'ISO: “a management approach of an organization centered on quality, based on participation of all its members and aiming at long term benefits to all members of the organization and society.”',
        'Brockman (1992): a philosophy embracing all activities through which the needs of customers, the community and the organisation are satisfied, using the potential of all employees in a continuing drive for improvement.'
      ] },
      { type: 'p', text: 'TQM arose in the 1950s, helped Japanese industry rebuild after the Second World War, and spread in the West from the early 1980s. Once limited to manufacturing, it is now used in services and the public sector. Adopters include Ford, Philips Semiconductors, SGL Carbon, Motorola and Toyota.' },
      { type: 'h', text: 'TQM underpins' },
      { type: 'list', items: [
        'Commitment by senior management and all employees; line-management ownership.',
        'Meeting customer requirements; reducing cycle times and costs; just-in-time production.',
        'Improvement teams, employee involvement, empowerment, recognition and celebration.',
        'Challenging quantified goals, benchmarking, process focus and incorporation in strategic planning.'
      ] },
      { type: 'casestudy', text: 'Ford’s “Quality Is Job 1” revival of the 1980s and AtlantiCare’s TQM turnaround.', ref: 'cs-05' }
    ]
  },
  {
    id: 'smcf-06-t06', title: 'Principles and characteristics of TQM',
    key: 'TQM rests on eight principles: customer focus, total employee involvement, a process-centred approach, an integrated system, a strategic and systematic approach, continual improvement, fact-based decision-making and communication, together with management commitment (plan–do–check–act) and mutually beneficial supplier relationships.',
    body: [
      { type: 'list', items: [
        'Customer-focused: the customer ultimately decides whether quality efforts were worthwhile.',
        'Total employee involvement: common goals, fear driven out, empowerment, self-managed teams.',
        'Process-centred: steps that turn supplier inputs into customer outputs, defined and monitored for unexpected variation.',
        'Integrated system: horizontal processes connecting vertical departments are the focus.',
        'Strategic and systematic approach: a strategic plan with quality as a core component.',
        'Continual improvement: analytical and creative search for competitiveness.',
        'Fact-based decision-making: data on performance improves accuracy, consensus and prediction.',
        'Communication: strategy, method and timeliness maintain morale during change.'
      ] },
      { type: 'h', text: 'Tools linked to the principles' },
      { type: 'list', items: [
        'Management commitment: plan, do, check, act (the PDCA or Deming cycle).',
        'Employee empowerment: training, suggestion schemes, measurement and recognition, excellence teams.',
        'Fact-based decisions: statistical process control, design of experiments, FMEA, the seven statistical tools, team-oriented problem solving (Ford 8D).',
        'Continuous improvement: systematic measurement and focus on the cost of non-quality, cross-functional process management, attain–maintain–improve standards.',
        'Customer focus: supplier partnership, service relationships with internal customers, never compromising quality, customer-driven standards.'
      ] },
      { type: 'p', text: 'Continuous improvement covers both results and capabilities in five areas: demand generation, supply generation, technology, operations and people capability.' }
    ]
  },
  {
    id: 'smcf-06-t07', title: 'Implementing TQM',
    key: 'TQM implementation begins by assessing the organisation’s current reality — its history, needs, triggering events and quality of working life — through tools such as a management audit; the organisation should be basically healthy, a manageable crisis can create urgency, and a leader must articulate a vision, champion the change and create structures that institutionalise it.',
    body: [
      { type: 'list', items: [
        'A track record of responsiveness makes TQM easier; without one, expect scepticism and a shortage of change agents, so invest first in management and leadership development.',
        'Organisations with an unstable funding base, weak administrative systems, poor managerial skill or low morale should fix these before TQM.',
        'Some stress helps: a funding threat or customer demand for better quality creates a sense of urgency.',
        'A leader then sets a new vision, becomes the prime mover and puts in place action vehicles that institutionalise the change.'
      ] },
      { type: 'p', text: 'TQM encourages participation by shop-floor workers and managers alike. Deming, Juran and Ishikawa supply its core assumptions: quality results from all activities, all functions and employees take part, and organisations need both quality systems and a quality culture. A common barrier is middle managers who feel their authority challenged when front-line staff are encouraged to speak up.' }
    ]
  },
  {
    id: 'smcf-06-t08', title: 'Six Sigma: meaning and DMAIC',
    key: 'Six Sigma is a disciplined, statistical, data-driven method developed by Motorola in the mid-1980s and popularised by GE under Jack Welch that reduces process variation to no more than 3.4 defects per million opportunities; existing processes are improved through DMAIC — define, measure, analyse, improve, control.',
    body: [
      { type: 'p', text: 'Six Sigma is at once a business strategy, a vision of defect-free operation, a benchmark that can be raised again once a process stabilises, a goal, a statistical measure (sigma level) and a documented problem-solving method. Even partial progress from one sigma level to the next lowers cost and raises satisfaction. Typical targets: shorter cycle time, less scrap, fewer defects and reworks, higher customer satisfaction. It is used in manufacturing, offices, business processes and customer service.' },
      { type: 'h', text: 'DMAIC (for an existing process that is not working well)' },
      { type: 'list', items: [
        'Define: the problem and goals in terms of critical parameters from the voice of the customer; set project boundaries.',
        'Measure: the current state and a baseline; collect data on possible causes.',
        'Analyse: causes of variation and defects; find the root cause.',
        'Improve: reduce variation and remove root causes.',
        'Control: sustain the gains.'
      ] },
      { type: 'example', text: 'A pizza shop promises delivery within 30 minutes or a full refund. CTQ name: timely delivery; measure: minutes; specification: within 30 minutes of accepting the order; defect: any delivery over 30 minutes. To be a six sigma shop, 99.99966% of deliveries must be on time (3.4 late per million). After cutting average delivery from 60 to 45 minutes, the shop can run another project to reach 30: the improved level becomes the new benchmark.' }
    ]
  },
  {
    id: 'smcf-06-t09', title: 'Design for Six Sigma, belts and BPR versus Six Sigma',
    key: 'Where no process exists, Design for Six Sigma uses IDOV — identify, design, optimise, validate — and a DMAIC project may become DFSS if the old process must be scrapped; Six Sigma roles run from Champion through Yellow, Green and Black Belts to Master Black Belt; BPR is radical, top-down and consultant-led, while Six Sigma aligns and maintains processes through internal statistical experts.',
    body: [
      { type: 'h', text: 'IDOV' },
      { type: 'list', items: [
        'Identify goals from critical parameters, benchmarks and the voice of the customer.',
        'Design: list possible solutions and choose the best.',
        'Optimise with statistical modelling and simulation.',
        'Validate that the design meets the goals.'
      ] },
      { type: 'p', text: 'Six Sigma must look beyond product quality to customers and markets: Polaroid had sales above US$2 billion in 1988, became a Six Sigma company in 1997, and filed for bankruptcy in late 2001 because it perfected products while missing the shift to digital that customers wanted.' },
      { type: 'h', text: 'Roles' },
      { type: 'list', items: [
        'Champion: understands Six Sigma and sponsors projects; usually a senior executive rather than a project analyst.',
        'Yellow Belt: basic knowledge of Six Sigma, statistical tools and DMAIC; supports projects. (The module describes a Yellow Belt as someone who has passed the Green Belt exam but not completed a project; most certifying bodies treat it as a separate, introductory level.)',
        'Green Belt: works part-time on projects as a team member or leader of simpler projects; the “work horses”.',
        'Black Belt: highest statistical training; plans and leads cross-functional projects, directs and trains Green and Yellow Belts (control charts, histograms, root-cause analysis).',
        'Master Black Belt: mentors Black Belts and directs teams.'
      ] },
      { type: 'h', text: 'BPR versus Six Sigma' },
      { type: 'list', items: [
        'Tendency: radical redesign versus align and maintain.',
        'Drivers: recession and changing market needs versus service bundling and the internet.',
        'Goal: streamlining versus process alignment.',
        'Tools: process maps versus statistical analysis.',
        'Method: challenge process fundamentals versus prioritise by cost of poor quality and capability.',
        'Deployment: top-down versus top, bottom and middle; outside consultants versus internal experts.',
        'Impact: short and medium term versus short, medium and long term; risk/return high–low versus medium–high; technology an enabler in both.'
      ] },
      { type: 'casestudy', text: 'Ford’s Consumer-driven Six Sigma from 1999: thousands of projects and over US$2 billion of waste eliminated.', ref: 'cs-06' }
    ]
  },
  {
    id: 'smcf-06-t10', title: 'Strategic mindset cases: business models and marketing',
    key: 'Zara’s vertically integrated, fast-response model (designs to stores in weeks, small batches, frequent replenishment) and McDonald’s “Plan to Win” framework built on people, products, place, price and promotion with locally adapted menus show how a business model and marketing tactics create competitive edge.',
    body: [
      { type: 'casestudy', text: 'Zara: moderately priced fashion through vertical integration, design teams, nearby production and a 2–4 week design-to-store cycle.', ref: 'cs-07' },
      { type: 'casestudy', text: 'McDonald’s: Plan to Win, regional menu strategies, drive-thru and McCafé expansion and Olympic marketing.', ref: 'cs-08' },
      { type: 'h', text: 'Lessons' },
      { type: 'list', items: [
        'Speed can be a strategy: Zara’s short cycles cut markdowns and create scarcity that drives buying.',
        'Vertical integration gives control and speed but reduces flexibility and raises fixed costs.',
        'Global brands win by adapting locally (McDonald’s regional menus, local franchisees).',
        'Every marketing tactic should trace back to an explicit strategic framework.'
      ] }
    ]
  },
  {
    id: 'smcf-06-t11', title: 'Strategic mindset cases: SWOT and five forces in practice',
    key: 'Amul’s SWOT (technology, scale, quality, brand versus high operating cost, uneven portfolio success and legal disputes; opportunities in consumption, exports and new products; threats from competition and veganism) and McDonald’s five-forces analysis (high rivalry, buyer power and substitutes, moderate entry threat, low supplier power) show the tools applied; good SWOTs are short, specific, prioritised and multi-stakeholder.',
    body: [
      { type: 'casestudy', text: 'Amul (GCMMF): SWOT of India’s largest dairy cooperative brand, with the conclusion to go “glocal”.', ref: 'cs-09' },
      { type: 'casestudy', text: 'McDonald’s: five-forces intensities and recommendations.', ref: 'cs-12' },
      { type: 'h', text: 'Tips for a successful SWOT' },
      { type: 'list', items: [
        'Keep it short but specific (which skills make the staff a strength, and why).',
        'Prioritise factors from most to least significant.',
        'Get input from employees, suppliers, customers and partners.',
        'Apply it to a specific issue, then combine issue-level SWOTs.',
        'Look at where the business is and where it may be.',
        'Assess competitors realistically and consider critical success factors (after-sales service, free delivery, warranties).',
        'Use the business plan’s goals and objectives.'
      ] }
    ]
  },
  {
    id: 'smcf-06-t12', title: 'Strategic mindset cases: functional strategy, aims and objectives',
    key: 'A coffeehouse chain built superior returns from functional strategies — store design, staff training and benefits, owned stores and location analytics — selling an experience at a premium; Kellogg’s turned the aim of promoting a balanced lifestyle into SMART objectives (labelling, sponsorship, activity programmes, pack messaging) and communicated them internally and externally.',
    body: [
      { type: 'casestudy', text: 'A coffee retailer (Starbucks, which the module disguises and then names) grew from one store to 12,000 by selling a “third place” experience.', ref: 'cs-10' },
      { type: 'casestudy', text: 'Kellogg’s UK: “Get the Balance Right” aim, SMART objectives, GDA labelling, swimming sponsorship and breakfast clubs.', ref: 'cs-11' },
      { type: 'h', text: 'SMART objectives' },
      { type: 'list', items: [
        'Specific', 'Measurable', 'Achievable or agreed', 'Realistic', 'Time-related'
      ] },
      { type: 'p', text: 'A brand is a name, design, symbol or feature that identifies a firm’s products and instantly conveys information to consumers; product positioning emphasises the attributes that distinguish the brand in consumers’ minds. An aim is a broad statement of intent everyone can follow; objectives are the measurable steps that achieve it; strategy is the planned set of actions; communication makes it work.' }
    ]
  },
  {
    id: 'smcf-06-t13', title: 'Strategic mindset case: a purpose-driven Ayurvedic FMCG challenger',
    key: 'The module’s Ashwamedha Rudrapeeth case shows a purpose-driven challenger growing tenfold in under ten years through a founder-led captive community, franchisees drawn from that community, penetration pricing 15–30% below rivals, fast product launches, multiple channels and word-of-mouth promotion through yoga camps.',
    body: [
      { type: 'casestudy', text: 'Ashwamedha Rudrapeeth Limited: a disguised case of an Ayurvedic consumer-goods company that disrupted Indian FMCG.', ref: 'cs-13' },
      { type: 'h', text: 'Answering the case questions' },
      { type: 'list', items: [
        'A successful strategy combines purpose, target segment, product, price, distribution and communication that reinforce one another; here the founder’s values are the brand.',
        'SMART objectives: the revenue targets (about ₹10,500 crore and ₹21,000 crore by named years) are specific, measurable and time-bound; whether they are achievable and realistic depends on capacity and channels.',
        'Quality with reasonable prices works when distribution makes products easy to find; the firm paired penetration pricing with 2 lakh outlets, clinics, rural stores and modern retail.',
        'Communication: yoga camps, YouTube and a loyal community give high-credibility word of mouth at low cost, though dependence on one personality is a risk, and health claims in advertising must comply with the Drugs and Magic Remedies Act, 1954 and advertising codes.'
      ] },
      { type: 'p', text: 'Market data quoted: the Indian Ayurveda market of about ₹30,000 crore growing at roughly 16% a year; 77% of households using Ayurvedic products in 2019 against 69% in 2015; about 75% of revenue from products and 25% from services.' }
    ]
  }
];
LEARN.smcf['smcf-06'].cases = {
  'cs-01': { title: 'Infosys: reengineering a commissions process', citation: 'Infosys case study, as reproduced in the ICSI module', text: 'The client was an Australian group among the top ten banks and top five general insurers, with one of the highest cross-sell rates in the sector. Alliances and intermediaries drove its growth, so paying accurate and timely commissions was a competitive need and a weak spot in its back office.\n\nProblems: manual processes with “band-aid” systems, high cost and serious risk; about A$90 million a year in commissions (around 20% of profit before goodwill and tax), with significant losses from overpayment and leakage.\n\nInfosys studied the processes and recommended a centralised commission-management organisation and an integrated group commissions platform covering insurance, wealth and banking, multiple brands and intermediary types, consolidating legacy systems, integrating with product, payment (PeopleSoft) and CRM systems, and scaling to over 5,000 intermediaries and 400,000 transactions a month. It evaluated vendors (Callidus, Synygy, Centive, Trilogy, Siebel) on cost, project risk, timelines and functional fit, selected one, and built the business case and implementation plan.' },
  'cs-02': { title: 'Ford: reengineering accounts payable', citation: 'Classic BPR case (Hammer, 1990), as described in the ICSI module', text: 'Before: purchasing sent a purchase order to the vendor and a copy to accounts payable; the vendor shipped goods and sent an invoice; accounts payable matched purchase order, receiving document and invoice before paying. Ford employed about 500 people on this, while Mazda did the same work with about 100, even allowing for size.\n\nRather than tweak the process, Ford redesigned it around a shared database. Purchasing enters the order in the database; when goods arrive, the receiving clerk checks them against the database and, if they match, payment is triggered automatically without waiting for an invoice (“invoice-less processing”).\n\nResult: a 75% reduction in accounts-payable headcount and fewer discrepancies. The lesson is to question the process itself (why match invoices at all?) rather than automate the old steps.' },
  'cs-03': { title: 'Airbnb: reengineering product development', citation: 'As described in the ICSI module (from Wired and First Round reporting)', text: 'Airbnb’s designers, engineers and researchers worked in silos, entering the process at fixed points. Designers waited for engineers to code before mock-ups could be seen; engineers waited for researchers, who sometimes found at the end that assumptions were wrong. It was a process failure, not a people failure.\n\nUnder head of design Alex Schleifer, about 300 people spent nine months redesigning the process:\n1. Treat geographically dispersed resources as if centralised: one digital environment where designers and engineers work on the same live product with real data, instead of rounds of quasi-prototypes.\n2. Organise around outcomes, not tasks: teams were built around customer outcomes rather than features, discussing aspirations as well as code.\n3. Link parallel activities instead of integrating their results: researchers were embedded in product teams as equal partners, validating each stage instead of judging the finished product.' },
  'cs-04': { title: 'Xerox: the 12-step benchmarking process', citation: 'Robert C. Camp, Xerox, as described in the ICSI module', text: 'Xerox popularised benchmarking in the late 1970s and 1980s when Japanese rivals sold copiers for less than Xerox’s cost of making them. Robert Camp, the manager responsible, set out five phases and twelve steps:\n\nPlanning: 1. identify what to benchmark; 2. find benchmarking partners; 3. choose the data-collection method and collect data.\nAnalysis: 4. determine the current performance gap; 5. project future performance levels.\nIntegration: 6. communicate findings and gain acceptance; 7. establish functional goals.\nAction: 8. develop action plans; 9. implement specific actions and monitor progress; 10. recalibrate benchmarks.\nMaturity: 11. attain a leadership position; 12. fully integrate the practices into processes.\n\nA famous example is Xerox benchmarking its warehouse order-picking against the outdoor retailer L.L. Bean, a company outside its industry — generic benchmarking.' },
  'cs-05': { title: 'Ford and AtlantiCare: total quality management', citation: 'As described in the ICSI module', text: 'Ford: facing Japanese imports and US$3 billion of losses between 1979 and 1982, Ford adopted W. Edwards Deming’s philosophy under the slogan “Quality Is Job 1”. Successes such as the Taurus–Sable made it the most profitable US carmaker by 1986. Its reputation later suffered from the Explorer–Firestone tyre rollover controversy, recalls and launch delays, and surveys showed it lagging rivals, so in 1999 chief executive Jacques Nasser turned to Six Sigma, popularised by GE’s Jack Welch, as “a common language” for improvement.\n\nAtlantiCare: a New Jersey healthcare provider with about 5,000 employees at 25 locations used a plan–do–check–act cycle, which exposed communication gaps causing long waits and complaints. It opened feedback at every level, taught new staff its performance-excellence framework (quality, customer service, people and workplace, growth, financial performance) at orientation, and set benchmark goals for engagement and clinical communication. Repeat customers tripled, market share reached a six-year high and revenue rose from US$280 million to US$650 million. AtlantiCare won the US Baldrige National Quality Award in 2009.' },
  'cs-06': { title: 'Ford: Consumer-driven Six Sigma', citation: 'As described in the ICSI module', text: 'Ford, known for Fordism (standardisation and the assembly line) and the “Quality Is Job 1” vision, launched Consumer-driven Six Sigma in 1999 to improve vehicle quality and customer satisfaction; it was the first major carmaker to adopt Six Sigma on this scale. It estimated about 20,000 opportunities for defects in building a car and aimed at one defect per 14.8 vehicles.\n\nReasons: cost reduction, quality improvement, customer satisfaction and lower solvent use to reduce environmental impact.\nObstacles: employee commitment; time, money and productivity; and the data infrastructure the programme needed.\n\nResults reported: Ford moved from seventh in quality rankings in 2001 to third in 2003; more than US$2.19 billion of waste eliminated since 2001; over 9,500 projects saving US$1.7 billion worldwide, including US$731 million in 2003; and a five-point rise in internal customer-satisfaction scores.' },
  'cs-07': { title: 'Zara: a better business model for fashion', citation: 'As described in the ICSI module', text: 'Zara, Inditex’s flagship brand, opened its first store in Spain in 1975 and is headquartered in Galicia; the module cites over 2,600 stores in 73 countries (Inditex as a group now has about 5,500 stores across all its brands, Zara roughly 1,800).\n\nModel: “moderately priced, fashionable goods” through vertical integration of design, sourcing, production, distribution and retail; design teams rather than star designers; about 10,000 new designs a year; most fashion items produced in Spain, Portugal and nearby, with basic long-shelf-life items made in Asia; design to store in two to four weeks against 8–12 months for typical retailers.\n\nKey success factors: fast product development, small quantities per item, wide variety each season and heavy investment in ICT. Fabric is bought undyed (“grey”) for flexibility. Twice-weekly shipments reach European stores in 24–36 hours and others in about two days. Small batches create perceived scarcity, so customers buy at once and markdowns are few. It spends little on advertising and much on store locations.\n\nRisks: high fixed costs of owned factories and distribution centres, dependence on one logistics hub, and difficulty relocating.' },
  'cs-08': { title: 'McDonald’s: marketing tactics', citation: 'As described in the ICSI module (data from 2007–08)', text: 'McDonald’s ran over 30,000 restaurants in more than 100 countries; in 2007 revenue reached a record US$23 billion with sales up 6.8%. Its strength is “the System”: the company, franchisees and suppliers together.\n\n“Plan to Win” aims to be better rather than bigger, built on five drivers of customer experience: people, products, place, price and promotion. Strategy is planned by geography: in the US, breakfast, chicken, beverages and convenience (Southern Style Chicken, specialty coffee); in Europe, a tiered menu of premium, classic and value items; elsewhere, value, convenience and breakfast.\n\nTactics: drive-thrus in China and Russia and double lanes in the US and Canada; later opening hours; McCafé expansion (about 100 in Germany); new kitchen systems; renovating nearly 10,000 restaurants; about US$1.9 billion reinvested; moving towards a heavily franchised, less capital-intensive model; Happy Meals with milk, fruit or vegetables; local menu items at the 2008 Beijing Olympics; a public vote naming the Australian “Backyard Burger”; and the “i’m lovin’ it” campaign.' },
  'cs-09': { title: 'Amul (GCMMF): SWOT analysis', citation: 'As described in the ICSI module', text: 'The Gujarat Cooperative Milk Marketing Federation markets dairy products under the Amul brand, aiming to give farmers remunerative prices and consumers quality products. The module cites 61 sales offices, 10,000 dealers and 10 lakh retailers, and milk procurement of about 18 million litres a day (GCMMF now handles considerably more).\n\nStrengths: investment in technology; market leadership including standalone ice-cream parlours; production capacity; quality and transparency; brand value and the long-running Amul girl mascot; a large urban and rural customer base.\nWeaknesses: high operating cost from size and structure and rising farmer price demands; uneven success across a wide portfolio; legal disputes over comparative advertising.\nOpportunities: high and rising milk consumption; exports, especially to Indian expatriates in the Middle East and Asia; new products through R&D or acquisitions using its distribution network.\nThreats: competition from Mother Dairy, HUL (Kwality Wall’s), Havmor, Baskin Robbins and local players; a growing vegan trend.\n\nConclusion: maintain quality, invest in promotion and localise for foreign tastes — go “glocal”.' },
  'cs-10': { title: 'A coffee retailer: functional-level strategies', citation: 'As described in the ICSI module (a disguised Starbucks case)', text: 'The module disguises the company and its founder (the real figure is Howard Schultz) and adapts the dates, but names Starbucks partway through.\n\nA decade of growth took sales from US$700 million to US$8 billion and net profit from US$40 million to US$600 million, with a 25% return on invested capital. From one store selling premium roasted coffee, it became a global roaster and retailer with over 12,000 stores, about 3,000 of them in 40 foreign countries.\n\nFunctional strategies:\n• Marketing: after a trip to Italy, the marketing director created a “third place” between home and work, selling an experience at premium prices.\n• Operations: carefully designed, relaxed stores.\n• HR: the industry’s best hiring and training; stock options and health benefits even for part-time staff.\n• Ownership: company-owned stores rather than franchising, to control the experience.\n• Location: demographic analysis and rapid capture of premium sites, sometimes on opposite corners of the same street.\nCustomers visit about 20 times a month; the long-term goal was 40,000 stores, half of new openings abroad, starting with Japan.\n\nDiscussion: these functional strategies create distinctive competencies in experience and service; owning stores protects consistency; the advantage is fairly secure but open to imitation by rivals copying the format.' },
  'cs-11': { title: 'Kellogg’s: using aims and objectives to create strategy', citation: 'As described in the ICSI module (UK, mid-2000s)', text: 'Kellogg’s held 42% by value of the £1.1 billion UK breakfast-cereal market with 39 brands and a premium, high-quality position.\n\nAim: reinforce the importance of a balanced lifestyle — “Get the Balance Right” — and show corporate responsibility beyond legal requirements.\nObjectives (over three years): encourage physical activity across the population; sponsor activities and community programmes; strengthen the link between Kellogg’s and activity; use packs to carry the balance message; introduce labelling that helps consumers choose.\n\nActions: Guideline Daily Amount labels from May 2006, adopted with other manufacturers and retailers such as Tesco; main sponsor of swimming through the Amateur Swimming Association since 1997 (over 1.8 million awards a year); a link with Sustrans and the National Cycle Network; 675,000 free pedometers claimed in 2006, with about 70% of users walking further; the Corn Flakes Great Walk 2005 raising over £1 million; the Special K 10,000 Step Challenge; the Active Living Fund; over £500,000 since 1998 for ContinYou breakfast clubs serving 500,000 breakfasts a year.\nCommunication: external (the Jack and Aimee characters on packs, leaflets) and internal (house magazine, pedometers for staff).\n\nThe UK has since moved to “traffic-light” front-of-pack labels (2013), and the ASA now operates as Swim England.' },
  'cs-12': { title: 'McDonald’s: Porter’s five forces', citation: 'As described in the ICSI module', text: 'Rivalry — high: many firms from global chains to local outlets, aggressive marketing, low switching costs; rivals include Burger King, Wendy’s, Subway, Dunkin’ and Starbucks.\nBuyer power — high: low switching costs, many providers, many substitutes.\nSupplier power — low: many suppliers, little forward integration, abundant supply of flour, meat and other inputs.\nThreat of substitutes — high: kiosks, artisanal bakeries, ready meals and home cooking, with low switching costs and good performance-to-cost ratios.\nThreat of new entrants — moderate: low switching costs and low capital for small restaurants are offset by the high cost of building a strong brand.\n\nRecommendations: prioritise competition, customers and substitutes; build on strengths; innovate products more aggressively; raise quality standards; and use the marketing mix to win loyalty.' },
  'cs-13': { title: 'Ashwamedha Rudrapeeth Limited (ARL)', citation: 'Disguised case, as described in the ICSI module', text: 'ARL was founded by Rudra and a friend to combine Ayurvedic wisdom with modern industrial management and sell quality, tested, hygienic products at reasonable prices. Rudra, a yoga teacher without formal business training, is the brand’s face.\n\nGrowth engine: a captive, health-conscious, swadeshi-minded community built through yoga camps over 15 years bought first, spread word of mouth and became franchisees who also promoted the brand locally. Turnover reached about ₹7,000 crore, with targets of about ₹10,500 crore and ₹21,000 crore for the following two years; it grew more than tenfold in under ten years.\n\nMarketing mix: health-conscious buyers wanting value (selective specialisation), products for children and the elderly; prices 15–30% below rivals (penetration pricing) except premium cow ghee; star products (ghee, shampoo, hair and oral care) over ₹1,500 crore combined; very short concept-to-launch times from in-house R&D; plans for packaged milk, khadi and animal feed.\nChannels: 2 lakh outlets, 1,200 clinics (chikitsalayas), 2,500 arogya kendras, 7,000 village stores and 5,600 marketing vans, planned mega stores, tie-ups with modern retail chains and e-commerce.\nPromotion: yoga camps, a YouTube channel with over 1,000 videos and, later, more advertising. Established FMCG firms that ignored it lost share they find hard to regain.' }
};

/* ───────────── Chapter 7 · Sources of Corporate Funding ───────────── */
LEARN.smcf['smcf-07'] = [
  {
    id: 'smcf-07-t01', title: 'Corporate funding: equity, debt and the debt market',
    key: 'Corporate funding covers the sources of finance and capital structure through which managers maximise shareholder value; equity carries no repayment or charge on assets while debt carries repayment, security and finance cost, and the right mix gives the optimum capital structure; India’s debt market has a government-securities segment (G-secs, T-bills, zero-coupon and floating-rate bonds) and a corporate segment (FI and PSU bonds, debentures).',
    body: [
      { type: 'p', text: 'The capital market channels savings to investment through equity and debt instruments. Well-functioning markets let firms fund investment flexibly and at low cost to existing shareholders. Corporates increasingly use debt to finance expansion, mergers and new businesses.' },
      { type: 'p', text: 'Government securities dominate outstanding issues, market value and trading. Government securities trade through the RBI’s Negotiated Dealing System (NDS-OM), an electronic platform for dealing and primary auctions; RBI keeps holdings of banks and primary dealers, while NSDL and CDSL hold other securities in dematerialised form. Privately placed corporate bonds, once mostly unlisted, are now usually listed on BSE or NSE.' },
      { type: 'example', text: 'A company needing ₹500 crore can issue equity (no repayment, but dilution and a higher cost of capital), borrow (interest is tax-deductible but must be paid regardless of profit and usually needs security), or combine both, for example ₹200 crore equity and ₹300 crore debentures, to reach a debt–equity ratio that minimises its overall cost of capital.' }
    ]
  },
  {
    id: 'smcf-07-t02', title: 'Regulatory framework for share capital and debt securities',
    key: 'Share capital and debt are governed by the Companies Act, 2013 (s.43 kinds of share capital, s.55 preference shares, s.71 debentures) with the Companies (Share Capital and Debentures) Rules, 2014, the SEBI NCS Regulations, 2021, the SEBI LODR Regulations, 2015, the SEBI ICDR Regulations, 2018 for convertibles, and RBI rules for banks and NBFCs.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '43', name: 'Kinds of share capital', text: 'Share capital of a company limited by shares is of two kinds: (a) equity share capital — (i) with voting rights, or (ii) with differential rights as to dividend, voting or otherwise as prescribed; and (b) preference share capital.' },
      { type: 'list', items: [
        'Section 55 with Rules 9 and 10: issue and redemption of preference shares; redemption only out of distributable profits or a fresh issue made for the purpose; on redemption out of profits, an equal sum goes to the Capital Redemption Reserve.',
        'Section 71 with Rule 18: issue of debentures, including convertible debentures (conversion needs a special resolution).',
        'SEBI (Issue and Listing of Non-Convertible Securities) Regulations, 2021 (notified 9 August 2021, in force 16 August 2021): public issue and listing of debt securities and non-convertible redeemable preference shares, listing of privately placed non-convertible securities, and listing of commercial paper issued under RBI rules.',
        'SEBI LODR Regulations, 2015: continuing disclosure; Chapter V applies to entities with listed non-convertible securities.',
        'SEBI ICDR Regulations, 2018: convertible debt follows the disclosure norms for the equity it converts into.',
        'RBI: banks may raise Additional Tier 1 capital through perpetual non-cumulative preference shares and perpetual debt instruments that absorb loss by conversion or write-down at a pre-set trigger. NBFC prudential norms, once in the 2016 master directions for systemically and non-systemically important NBFCs, now sit in the RBI’s Scale-Based Regulation framework (base, middle, upper and top layers).'
      ] }
    ]
  },
  {
    id: 'smcf-07-t03', title: 'Equity shares and shares with differential rights',
    key: 'Equity share capital is all share capital that is not preference capital; equity shareholders are the owners, vote at all general meetings, share profits as dividend and bonus at the board’s discretion, and are paid last in winding up; under Rule 4 a company may issue equity with differential rights only if its articles permit, members approve (postal ballot if listed), DVR voting power does not exceed 74% of total voting power and it has no specified defaults.',
    body: [
      { type: 'h', text: 'Conditions under Rule 4, Companies (Share Capital and Debentures) Rules, 2014' },
      { type: 'list', items: [
        'Articles of association authorise the issue.',
        'Ordinary resolution at a general meeting; for a listed company, approval by postal ballot.',
        'Voting power of shares with differential rights not more than 74% of total voting power (limit set by the August 2019 amendment, replacing the earlier 26% of paid-up capital cap; the three-year distributable-profit condition was also dropped then).',
        'No default in filing financial statements and annual returns for the three preceding financial years; no subsisting default in dividends, deposits, redemption of preference shares or debentures, interest, term loans from PFIs, state institutions or scheduled banks, statutory employee dues or IEPF transfers. A company that defaulted may issue such shares five years after the end of the year in which the default was made good.',
        'Not penalised by a court or tribunal in the last three years under the RBI Act, SEBI Act, SCRA, FEMA or other special Act.',
        'Existing voting equity cannot be converted into DVRs or vice versa.',
        'Particulars entered in the register of members (s.88); DVR holders get bonus, rights and other equity entitlements subject to their differential rights.'
      ] },
      { type: 'example', text: 'Can ABC Private Limited issue shares with differential voting rights up to 40% of its share capital? Yes: Rule 4 caps the voting power of DVR shares at 74% of total voting power, not at a percentage of capital, so a 40% issue is within the limit provided the other conditions are met. (Private companies may also be exempted from some Rule 4 conditions by their articles under the 2015 exemption notification.)' },
      { type: 'p', text: 'Listed companies: SEBI does not allow already-listed companies to issue superior-voting shares; since 2019 only technology-intensive companies may list with superior-voting (SR) shares issued to founders before their IPO, under conditions in the ICDR Regulations.' }
    ]
  },
  {
    id: 'smcf-07-t04', title: 'Preference shares: meaning and types',
    key: 'Preference share capital carries a preferential right to a fixed dividend and to repayment of capital on winding up, and may also participate in surplus profits or assets; it may be cumulative or non-cumulative, convertible or non-convertible, participating or non-participating, and must be redeemable — irredeemable preference shares are barred by s.55 — normally within 20 years (up to 30 years for infrastructure companies with 10% redeemed yearly from the 21st year).',
    body: [
      { type: 'p', text: 'Institutions such as banks often prefer preference shares to avoid equity price swings, while companies use them to raise money without a loan. Private companies, public companies and banks may issue redeemable preference shares; NBFCs must also follow RBI directions.' },
      { type: 'list', items: [
        'Redeemable: repaid on a maturity date (redemption). Maximum 20 years; infrastructure-project companies up to 30 years, redeeming at least 10% a year from the 21st year (or earlier) proportionately, at the holders’ option.',
        'Irredeemable: repayable only on winding up; not permitted under s.55.',
        'Cumulative: unpaid dividends accumulate and are paid before equity dividends. Non-cumulative: an unpaid year’s dividend is lost.',
        'Convertible: may convert into equity on agreed terms. Non-convertible: no conversion right.',
        'Participating: share in surplus profits or assets beyond the fixed dividend. Non-participating: fixed dividend only.'
      ] },
      { type: 'p', text: 'Under the NCS Regulations, 2021, a non-convertible redeemable preference share is one redeemable under the Companies Act that is not convertible into or exchangeable for equity; listed NCRPS can be issued to the public.' },
      { type: 'example', text: 'A company issues 10% cumulative preference shares of ₹100 crore. It pays no dividend in year 1 and has profits in year 2. Before any equity dividend in year 2, it must pay ₹20 crore (₹10 crore arrears plus ₹10 crore current). Had the shares been non-cumulative, only ₹10 crore would be due.' }
    ]
  },
  {
    id: 'smcf-07-t05', title: 'Voting rights and equity versus preference shares',
    key: 'Under s.47 every equity shareholder votes on every resolution in proportion to paid-up equity, while a preference shareholder votes only on resolutions directly affecting preference rights, winding up, or repayment or reduction of capital — except that a class whose dividend is unpaid for two years or more votes on all resolutions.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '47', name: 'Voting rights', text: 'Subject to sections 43, 50(2) and 188(1), every equity member votes on every resolution, and on a poll in proportion to his share of paid-up equity capital. A preference member votes only on resolutions directly affecting his preference rights and on resolutions for winding up or for repayment or reduction of equity or preference capital, in proportion to his paid-up preference capital; the ratio of equity votes to preference votes follows the ratio of paid-up equity to paid-up preference capital. Where the dividend on a class of preference shares has not been paid for two years or more, that class votes on all resolutions.' },
      { type: 'list', items: [
        'Dividend: preference at a fixed rate, paid first, may be cumulative; equity varies with profit, paid after preference, not cumulative.',
        'Winding up: preference capital repaid before equity.',
        'Voting: preference restricted as above; equity on all matters.',
        'Bonus and rights shares: issued to equity holders, not preference holders.',
        'Redemption: redeemable preference shares are redeemed; equity is returned only through reduction of capital or buy-back.'
      ] }
    ]
  },
  {
    id: 'smcf-07-t06', title: 'Types of issues in the primary market',
    key: 'Under the SEBI ICDR Regulations, 2018 the main types of issue are the initial public offer (an unlisted issuer, including an offer for sale), further public offer (a listed issuer), rights issue (existing holders in a fixed ratio on a record date), preferential allotment (a select group, with pricing, disclosure and lock-in rules), qualified institutions placement (QIBs only, Chapter VI) and bonus issue (capitalising reserves at no cost to holders).',
    body: [
      { type: 'p', text: 'The primary market mobilises resources through new equity, preference and debt instruments issued by companies, governments, PSUs and statutory bodies such as port trusts.' },
      { type: 'list', items: [
        'IPO: offer of specified securities by an unlisted issuer to the public, including an offer for sale by existing holders.',
        'FPO: offer by a listed issuer to the public.',
        'Rights issue: offer to existing shareholders as on a record date in a predetermined ratio.',
        'Preferential allotment: issue by a listed issuer to a select group on a private-placement basis, with pricing, notice disclosures and lock-in under ICDR Chapter V and the Companies Act (s.62(1)(c), s.42).',
        'QIP: issue by a listed entity only to qualified institutional buyers under ICDR Chapter VI.',
        'Bonus issue: free additional shares to existing shareholders by capitalising reserves (s.63).'
      ] },
      { type: 'p', text: 'Lesson 8 covers equity issues in detail.' }
    ]
  },
  {
    id: 'smcf-07-t07', title: 'Debentures and their types',
    key: 'A debenture (s.2(30)) includes debenture stock, bonds and any other instrument evidencing a debt, whether or not it creates a charge on assets; debentures are classified by security (secured, unsecured), tenure (redeemable; irredeemable not now used), conversion (fully, partly, optionally convertible or non-convertible) and negotiability (registered; bearer debentures no longer exist in India).',
    body: [
      { type: 'p', text: 'A debenture acknowledges a debt, with repayment of principal after a set period or in instalments and interest at a fixed rate, usually half-yearly or yearly. Non-convertible debentures (NCDs) usually offer higher interest to attract investors. The government and regulators have taken steps to deepen the corporate bond market alongside bank credit.' },
      { type: 'list', items: [
        'Secured: a charge, usually on immovable property, protects holders. Unsecured (naked): no charge; higher interest, higher risk.',
        'Redeemable: repaid at par or premium after a fixed period. Under Rule 18, secured debentures must be redeemed within 10 years, with longer tenures (up to 30 years) allowed for infrastructure and certain other companies.',
        'Convertible: fully converted into equity after a set period. Non-convertible: redeemed in cash. Partly convertible: one portion converts, the rest is redeemed. Optionally convertible: holder chooses conversion or redemption.',
        'Bearer: transferable by delivery (not in existence in India). Registered: transferable only by an instrument of transfer registered by the company; not negotiable instruments; principal and interest paid to the registered holder.'
      ] },
      { type: 'p', text: 'Lesson 14 covers raising funds through debentures, including debenture trustees and the Debenture Redemption Reserve.' }
    ]
  },
  {
    id: 'smcf-07-t08', title: 'Green debt securities',
    key: 'A debt security is “green” under the SEBI NCS framework when its proceeds fund projects in specified categories — renewable energy, clean transport, climate adaptation, energy efficiency, sustainable waste and land use, biodiversity, pollution control, circular economy — and its sub-types include blue bonds (water and oceans), yellow bonds (solar) and transition bonds (shifting to sustainable operations in line with India’s NDCs).',
    body: [
      { type: 'list', items: [
        'Renewable and sustainable energy (wind, bioenergy, clean technology).',
        'Clean transportation, including mass transit.',
        'Climate adaptation, including resilient infrastructure, climate observation and early-warning systems.',
        'Energy efficiency, including green buildings.',
        'Sustainable waste management (recycling, waste to energy).',
        'Sustainable land use (forestry, agriculture, afforestation) and biodiversity conservation.',
        'Pollution prevention and control, including sectors in the India Cooling Action Plan.',
        'Circular-economy products, technologies and processes.',
        'Blue bonds: sustainable water management and maritime sector (clean water, sustainable shipping and fishing, ocean energy and mapping).',
        'Yellow bonds: solar generation and its upstream and downstream industries.',
        'Transition bonds: funds for transitioning to more sustainable operations in line with India’s climate targets under the Paris Agreement (COP21, 2015 and COP26, 2021).',
        'Any other category SEBI specifies.'
      ] },
      { type: 'p', text: 'Issuers must disclose the use of proceeds, project evaluation process and tracking, and guard against “greenwashing”; SEBI’s 2023 framework added these obligations. The Government of India has issued sovereign green bonds since January 2023.' }
    ]
  },
  {
    id: 'smcf-07-t09', title: 'Bonds: government, corporate, masala and municipal',
    key: 'A bond is a debt instrument with a fixed face value repaid at maturity and periodic coupon interest; Indian bonds include government, corporate, bank and FI, and tax-saving bonds; masala bonds are rupee-denominated bonds issued abroad, so investors bear the currency risk, and are treated as ECB; municipal bonds, first issued by Bangalore in 1997, are governed by SEBI’s 2015 regulations.',
    body: [
      { type: 'list', items: [
        'Government bonds: issued by the Government or PSUs; backed by the sovereign, so lower interest.',
        'Corporate bonds: secured or unsecured, higher interest (for example IIFL’s unsecured and Shriram City Union’s secured issues of September 2012).',
        'Bank and FI bonds: check credit ratings before investing.',
        'Tax-saving bonds: interest plus a tax benefit; listed on NSE and BSE.'
      ] },
      { type: 'h', text: 'Masala bonds' },
      { type: 'p', text: 'Because they are denominated in rupees, the Indian issuer bears no exchange risk; investors take that risk and are paid a higher coupon. Many firms that raised FCCBs in 2007 suffered when the rupee fell in the 2008 crisis. The RBI treats masala bonds (rupee-denominated bonds overseas) only as ECB. The module states a minimum maturity of 3 years for up to USD 50 million equivalent a year and 5 years above that, an all-in-cost ceiling of 300 basis points over G-sec yields, and investors from FATF-compliant jurisdictions who are not related parties; these parameters are revised periodically, so check the current RBI Master Direction on ECB.' },
      { type: 'h', text: 'Municipal bonds' },
      { type: 'p', text: 'Urban local bodies issue “muni bonds” for roads, water, transport and schools. Bangalore was first (1997), followed by Ahmedabad; interest faded until SEBI issued the Issue and Listing of Debt Securities by Municipalities Regulations, 2015. Pune’s 2017 issue revived the market, and several cities have since issued green municipal bonds.' }
    ]
  },
  {
    id: 'smcf-07-t10', title: 'Alternative Investment Funds',
    key: 'An AIF is a fund established in India as a trust, company, LLP or body corporate that privately pools money from Indian or foreign investors to invest under a defined policy and is not a mutual fund or collective investment scheme; under the SEBI AIF Regulations, 2012 it must register, raise money only by private placement of units, have a corpus of at least ₹20 crore, take at least ₹1 crore per investor and have no more than 1,000 investors.',
    body: [
      { type: 'p', text: 'SEBI’s Venture Capital Funds Regulations, 1996 were being used by private equity and real estate funds, and registration was optional, so many pools were unregulated. The AIF Regulations, notified on 21 May 2012, brought all private pools of capital under one framework.' },
      { type: 'h', text: 'Not AIFs' },
      { type: 'list', items: [
        'Family trusts for relatives; ESOP trusts; employee welfare or gratuity trusts.',
        'Holding companies (s.2(46)).',
        'SPVs not set up by fund managers, including regulated securitisation trusts.',
        'Funds of RBI-registered securitisation or reconstruction companies under SARFAESI.',
        'Pools directly regulated by another regulator.'
      ] },
      { type: 'h', text: 'Key rules' },
      { type: 'list', items: [
        'Investment strategy, purpose and method stated in the placement memorandum; a material change needs consent of two-thirds of unit holders by value.',
        'Minimum investment ₹1 crore (₹25 lakh for employees or directors of the AIF or manager); accredited investors may be exempt.',
        'Manager or sponsor’s continuing interest: lower of 2.5% of corpus or ₹5 crore (Categories I and II); lower of 5% or ₹10 crore (Category III).',
        'Category I: start-ups, SMEs, social ventures, infrastructure and other socially or economically desirable sectors (venture capital, angel, SME, social impact and infrastructure funds).',
        'Category II: everything not in I or III, such as private equity and debt funds; no leverage except for operational needs.',
        'Category III: diverse or complex trading strategies, including hedge funds, listed and unlisted; may use leverage up to twice NAV with investor consent.',
        'Concentration: Categories I and II not more than 25% of investable funds in one investee (directly or through other AIFs); Category III not more than 10% (20% in listed equity since 2023).',
        'Borrowing for Categories I and II: only for temporary needs, up to 30 days, not more than four times a year and not more than 10% of investable funds.',
        'Tenure: Categories I and II closed-ended, minimum three years, extendable by two years with two-thirds investor approval; Category III open- or closed-ended.'
      ] },
      { type: 'p', text: 'The module’s table attributes the 30-day, four-times-a-year, 10% borrowing limits to Category III; those limits in fact apply to Categories I and II, while Category III operates under a leverage cap. Lesson 11 covers AIFs in detail.' }
    ]
  },
  {
    id: 'smcf-07-t11', title: 'Venture capital, angel funds and private equity',
    key: 'A venture capital fund is a Category I AIF investing mainly in unlisted start-ups and early-stage firms with new products, services, technology or IP, including angel funds; venture capital funds stages from seed, start-up and second round to development, expansion, buy-out and turnaround finance; private equity invests in unlisted companies or takes listed ones private, often with leverage, through buy-outs, venture capital and growth capital.',
    body: [
      { type: 'p', text: 'Promoters give up some ownership and control for 3–5 years in exchange for capital. Venture capitalists seek capital appreciation of five to ten times their investment rather than interest. Favoured sectors include software, biotechnology, medical services, communications, media, health, agri-business and retail.' },
      { type: 'list', items: [
        'Early stage: seed capital and R&D; start-ups (the riskiest stage); second-round financing after launch but before profits.',
        'Later stage: development capital for profitable firms not yet able to go public; expansion finance; buy-outs separating a business from its owners; turnarounds of sick companies over three to five years.'
      ] },
      { type: 'h', text: 'Angel funds and angel investors' },
      { type: 'p', text: 'An angel fund is a sub-category of Category I venture capital fund raising money from angel investors under Chapter III-A of the AIF Regulations. The module defines an angel investor as an individual with net tangible assets of at least ₹2 crore (excluding the principal residence) who has early-stage investment experience, is a serial entrepreneur or is a senior professional with ten years’ experience; a body corporate with net worth of at least ₹10 crore; or a registered AIF or VCF. SEBI’s 2025 amendments moved angel funds to accept only accredited investors, so check the current Chapter III-A.' },
      { type: 'h', text: 'Private equity' },
      { type: 'list', items: [
        'Leveraged buy-outs of mature, cash-generating companies or units using heavy debt.',
        'Venture capital in less mature companies.',
        'Growth capital: mainly minority stakes to fund expansion, restructuring, new markets or acquisitions without change of control.'
      ] },
      { type: 'p', text: 'PE investors (pension funds, insurers, banks, funds of funds, wealthy individuals) commit large sums for long periods and exit through an IPO or a sale.' }
    ]
  },
  {
    id: 'smcf-07-t12', title: 'REITs, InvITs and bank finance',
    key: 'REITs and InvITs are listed trusts that pool investors’ money into income-producing real estate and infrastructure and distribute the cash flows; bank finance, the commonest corporate source, is secured or unsecured and fund-based (overdraft, cash credit, bills finance, hire purchase) or non-fund-based (letters of credit, standby LCs, bank guarantees), where the bank earns fees without an immediate outflow.',
    body: [
      { type: 'p', text: 'A REIT owns, operates or finances income-producing real estate and lets small investors share rental income and capital gains through units listed on BSE and NSE. InvITs, introduced in 2014, do the same for infrastructure. Lessons 9 and 10 cover them.' },
      { type: 'p', text: 'Most bank advances are secured; unsecured lending, mainly overdrafts and cash credit, is a small share (the module puts it at 11–15%).' },
      { type: 'list', items: [
        'Fund-based: overdraft, cash credit, bills finance, hire-purchase finance, term loans.',
        'Non-fund-based: letter of credit, standby letter of credit, bank guarantee.'
      ] }
    ]
  },
  {
    id: 'smcf-07-t13', title: 'Letter of credit and bank guarantee',
    key: 'A letter of credit is a bank’s undertaking, issued at the buyer’s request, to pay the seller when documents complying with its terms are presented, so it makes the transaction happen; a bank guarantee is a promise to pay the beneficiary if the customer fails to perform, so it covers loss when the transaction fails; guarantees may be financial, performance or deferred-payment.',
    body: [
      { type: 'example', text: 'An Indian wholesaler receives an order from a US company it does not know. It asks for a letter of credit. The buyer’s bank issues one; after shipment, the wholesaler presents the shipping documents, and the bank pays if they meet the LC terms (for example shipment by a set date). The bank’s credit substitutes for the buyer’s.' },
      { type: 'h', text: 'Types of bank guarantee' },
      { type: 'list', items: [
        'Financial guarantee: repayment of a debt or, for example, a guarantee in place of earnest money so a contractor can bid without depositing cash; invoked if the contractor walks away.',
        'Performance guarantee: assures that work will be completed on time and to contract; invoked on non-performance.',
        'Deferred payment guarantee: guarantees instalments for capital goods bought on credit (after a 10–15% margin, the rest over 1–5 years); the bank pays each bill on its due date and secures itself with a charge on the assets.'
      ] },
      { type: 'h', text: 'LC versus guarantee' },
      { type: 'list', items: [
        'LC: primary obligation to pay against documents; mainly international trade.',
        'Guarantee: secondary obligation triggered by default; common in real estate, construction and infrastructure. Both parties to a contract (say, a builder and a cement supplier) may give guarantees.',
        'Both reduce counterparty risk; the bank screens the customer and sets a monetary limit on its exposure.'
      ] }
    ]
  },
  {
    id: 'smcf-07-t14', title: 'Foreign funding: euro issues and depository receipts',
    key: 'Indian companies raise funds abroad as euro equity (ADRs and GDRs) or euro debt (ECB, FCCBs, FCEBs); depository receipts are governed by the Depository Receipts Scheme, 2014 (from 15 December 2014, on the Sahoo Committee’s advice) and s.41 of the Companies Act with the GDR Rules, 2014, while FCCBs remain under the 1993 Scheme; an ADR is issued in the US and traded only there, a GDR is issued outside India and traded in several markets.',
    body: [
      { type: 'p', text: 'International sources include commercial banks, international agencies and development banks, and international capital markets. A depository receipt is a foreign-currency instrument issued by an overseas depository to non-residents against the Indian company’s underlying shares.' },
      { type: 'section', act: 'Companies Act, 2013', sec: '41', name: 'Global depository receipt', text: 'A company may, after passing a special resolution in its general meeting, issue depository receipts in any foreign country in such manner and subject to such conditions as may be prescribed. Section 2(44): a global depository receipt is any instrument in the form of a depository receipt, by whatever name called, created by a foreign depository outside India and authorised by a company making an issue of such receipts.' },
      { type: 'list', items: [
        'ADR: issued by a US bank or depository against rupee shares of an Indian company; US-dollar denominated; traded in the US.',
        'GDR: issued by a depository outside India; traded on exchanges such as London or Luxembourg (and the US).',
        'The DR Scheme, 2014 replaced the 1993 Scheme for depository receipts and broadened permissible securities and jurisdictions; the 1993 Scheme still governs FCCBs. The module’s ADR/GDR definitions come from the FEMA (Transfer or Issue of any Foreign Security) Regulations, 2004, since replaced by the FEMA (Overseas Investment) Rules and Regulations, 2022; the operative definitions are now in the DR Scheme.'
      ] },
      { type: 'draft', title: 'Special resolution for issue of global depository receipts', lines: [
        '^SPECIAL RESOLUTION',
        '“RESOLVED THAT pursuant to section 41 and other applicable provisions of the Companies Act, 2013, the Companies (Issue of Global Depository Receipts) Rules, 2014, the Depository Receipts Scheme, 2014 and the Foreign Exchange Management Act, 1999, [[and subject to such approvals as may be necessary]], consent of the members be and is hereby accorded to the Board to issue Global Depository Receipts representing up to {{number}} equity shares of ₹{{face value}} each, [[in one or more tranches, to eligible foreign investors, at such price and on such terms as the Board may decide in accordance with applicable pricing norms]].',
        'RESOLVED FURTHER THAT the Board be and is hereby authorised to appoint an overseas depository, a domestic custodian, lead managers and other intermediaries, [[to list the GDRs on any overseas stock exchange]], and to do all such acts as may be necessary to give effect to this resolution.”',
        '>For {{Company name}}',
        '>{{Name}}',
        '>Company Secretary'
      ] }
    ]
  },
  {
    id: 'smcf-07-t15', title: 'FCCBs and FCEBs',
    key: 'Foreign currency convertible bonds are unsecured, fixed-coupon bonds in foreign currency convertible into the issuer’s own equity, governed by the 1993 Scheme and the ECB framework; foreign currency exchangeable bonds, under the FCEB Scheme, 2008, are issued by a promoter-group company and exchangeable into shares of another listed group company (the offered company), so they do not dilute the offered company.',
    body: [
      { type: 'h', text: 'FCCBs' },
      { type: 'p', text: 'A hybrid: regular coupon and principal like a bond, plus an option to convert into a fixed number of shares. Interest and redemption (if not converted) are payable in foreign currency, and proceeds must meet ECB end-use rules. Requirements cited in the module: maturity of at least 5 years, no call or put before 5 years, no attached warrants, issue expenses within 4% (2% for private placement).' },
      { type: 'list', items: [
        'Issuer benefits: lower coupon than pure debt; book-value accretive on conversion; no immediate dilution; no rating or security covenants needed; can be raised within a month; lower withholding-tax cost.',
        'Investor benefits: equity upside with debt downside protection; fixed coupon; guaranteed yield to maturity; arbitrage when conversion is at a discount to market price.',
        'Drawbacks: the issuer cannot plan its capital structure or cash outflow, because conversion is uncertain; if shares fall, it must repay in foreign currency, as many Indian issuers found after the 2008 crisis.'
      ] },
      { type: 'p', text: 'FCCB versus GDR: an FCCB is a convertible eurobond; a GDR is a negotiable depository receipt against shares already issued.' },
      { type: 'h', text: 'FCEBs' },
      { type: 'p', text: 'An FCEB is a foreign-currency bond, with principal and interest payable in foreign currency, issued by an issuing company, subscribed by a non-resident and exchangeable into equity shares of an offered company in the same promoter group. Parties: issuer, offered company, investor. (The module refers once to a “Scheme, 2018”; the scheme is the FCEB Scheme, 2008.)' },
      { type: 'example', text: 'ABC Ltd holds shares of XYZ Ltd, a listed company in the same promoter group. ABC issues FCEBs abroad exchangeable into its XYZ shares. On exchange, XYZ’s share count does not change; ABC simply transfers its existing XYZ shares to the bondholders, raising group finance without diluting XYZ.' }
    ]
  },
  {
    id: 'smcf-07-t16', title: 'ECB, FDI and FPI',
    key: 'External commercial borrowings are loans by eligible residents from recognised non-residents within limits on maturity, end-use and all-in cost, in foreign currency or rupees; FDI is investment by a non-resident in an unlisted Indian company or in 10% or more of a listed company’s post-issue paid-up equity on a fully diluted basis, through the automatic or government route; below 10% of a listed company is foreign portfolio investment by SEBI-registered FPIs in two categories.',
    body: [
      { type: 'h', text: 'ECB framework (merged tracks, 2019)' },
      { type: 'list', items: [
        'Foreign-currency ECB: loans, bonds, notes, non-fully-convertible debentures and preference shares, trade credit beyond three years, FCCBs, FCEBs and financial leases; available to all entities eligible for FDI, plus port trusts, SEZ units, SIDBI and EXIM Bank.',
        'Rupee ECB: the same forms plus rupee-denominated bonds overseas (masala bonds); also open to registered microfinance entities (not-for-profit companies, societies, trusts, cooperatives, NGOs).',
        'Parameters (minimum average maturity, end-uses, all-in-cost) apply together, not separately, and are revised by the RBI from time to time.'
      ] },
      { type: 'h', text: 'FDI' },
      { type: 'p', text: 'FDI brings non-debt capital, technology, management practice and jobs. Most sectors are open to 100% FDI under the automatic route (no prior RBI or government approval); others need government approval. An investment that falls below 10% of a listed company continues to count as FDI. Supporting measures include the National Infrastructure Pipeline, lower corporate tax and production-linked incentive schemes.' },
      { type: 'h', text: 'FPI (SEBI FPI Regulations, 2019)' },
      { type: 'list', items: [
        'Investment by a non-resident through capital instruments below 10% of a listed company’s post-issue paid-up capital (fully diluted) or below 10% of each series; the limit applies per FPI or investor group.',
        'Category I: governments and related investors (central banks, sovereign wealth funds, multilateral agencies, entities at least 75% owned by them), pension and university funds, regulated entities (insurers, banks, asset managers, advisers, portfolio managers, broker-dealers), regulated funds and certain entities from FATF member countries.',
        'Category II: all others, such as unregulated funds, endowments and foundations, charities, corporate bodies, family offices and individuals.'
      ] },
      { type: 'p', text: 'Lessons 15 and 16 cover foreign funding instruments and procedures.' }
    ]
  },
  {
    id: 'smcf-07-t17', title: 'Securitisation',
    key: 'Securitisation pools illiquid, homogeneous financial assets such as loans and receivables and sells them to a special purpose entity, which issues marketable securities backed by their cash flows; the originator gets liquidity and balance-sheet relief and investors get rated instruments; in India it is governed by SARFAESI, the SEBI Securitised Debt Instruments and Security Receipts Regulations, 2008 and the RBI’s securitisation directions.',
    body: [
      { type: 'list', items: [
        'A special purpose distinct entity (SPDE) is created to hold the assets.',
        'The originator sells existing or future assets to the SPDE.',
        'The SPDE, with an investment banker, issues securities to investors.',
        'The SPDE pays the originator from the issue proceeds.'
      ] },
      { type: 'p', text: 'Parties: originator (bank or FI), SPV, investors, obligor (the original borrower), rating agency, servicer or administrator. Assets securitised include residential and commercial mortgages, business and commercial loans, credit-card debt, auto loans and (in the US) student loans. The industry began in the US in 1970 with Ginnie Mae’s mortgage-backed securities; India’s first deal was between Citibank and GIC Mutual Fund in 1991 for ₹16 crore.' },
      { type: 'p', text: 'SARFAESI lets secured creditors, after a 60-day demand notice, take possession of secured assets, take over management or sell them, with a magistrate’s help if needed; Budget 2021-22 lowered the minimum loan size for SARFAESI recovery by NBFCs with assets of at least ₹100 crore from ₹50 lakh to ₹20 lakh. The RBI’s 2012 securitisation guidelines were replaced by the Master Direction on Securitisation of Standard Assets, 2021.' },
      { type: 'h', text: 'SEBI rules on securitised debt instruments' },
      { type: 'list', items: [
        'A public offer or listing needs an SPDE whose trustees are registered with SEBI (net worth at least ₹2 crore, two employees with five years’ combined experience); debenture trustees, ARCs, NHB, NABARD, scheduled banks (not RRBs) and public financial institutions are exempt from registration.',
        'An offer to 50 or more persons in a year is a public offer and must be listed, offered through newspaper advertisement for at least two days.',
        'Private placements must be rated, with all ratings (including unaccepted ones) disclosed in listing particulars.',
        'Security receipts of ARCs may be listed if privately placed to at most 200 persons a year, dematerialised, rated and independently valued within three months, with minimum allotment and trading lot of ₹10 lakh.'
      ] }
    ]
  },
  {
    id: 'smcf-07-t18', title: 'Loan against securities and loan against property',
    key: 'A loan against securities is an overdraft secured by pledged shares, debentures, mutual fund units, bonds, NSCs or insurance policies, with interest charged only on the amount drawn and the borrower keeping dividends and bonuses; a loan against property is a mortgage loan of typically 50–65% of the property’s value repayable over 10–15 years.',
    body: [
      { type: 'list', items: [
        'Secured loan; usual tenure one year; generally no prepayment charge.',
        'Loan-to-value depends on the security: about 50% for equity shares (the RBI caps NBFC lending against shares at 50% LTV), higher for debt funds and bonds.',
        'Interest and processing fees vary by lender (the module cites 12–15% interest and about 2% processing fees as illustrative); cheaper than a personal loan.'
      ] },
      { type: 'example', text: 'Zen Limited needs funds for a project. It pledges shares of Ten Limited worth ₹10 lakh to a bank through its depository, which records the pledge in the bank’s favour. The bank disburses the loan for one year; Zen continues to receive dividends on the shares. At the end of the year Zen repays principal and interest and the bank releases the pledge.' },
      { type: 'p', text: 'Loans against property may be taken on self-occupied or let-out residential or commercial property or land, for personal, business or consumption needs; the bank creates a mortgage in its favour.' }
    ]
  }
];
LEARN.smcf['smcf-07'].cases = {};

/* ───────────── Chapter 8 · Raising of Funds from Equity and Procedural Aspects – Public Funding ───────────── */
LEARN.smcf['smcf-08'] = [
  {
    id: 'smcf-08-t01', title: 'Public issue management and the ICDR Regulations, 2018',
    key: 'A public issue is run by lead managers with underwriters, brokers, registrars, bankers and advisers, in pre-issue and post-issue stages, and securities are issued only in demat form; SEBI took over issue regulation after the Capital Issues (Control) Act, 1947 was repealed, moving from the 1992 and 2000 DIP Guidelines to the ICDR Regulations, 2009 and then the ICDR Regulations, 2018 (notified 11 September 2018, in force 60 days later).',
    body: [
      { type: 'p', text: 'Pre-issue activities run from planning the capital issue to the opening of the subscription list; post-issue activities follow. The agencies include managers to the issue, underwriters, brokers, registrar, legal advisers, printers, advertising agents, auditors and authorities such as the ROC, RBI, stock exchanges and SEBI.' },
      { type: 'p', text: 'SEBI regulated issues first through the Guidelines for Disclosure and Investor Protection of 11 June 1992, then the DIP Guidelines, 2000 (from 27 January 2000), and from 26 August 2009 the ICDR Regulations, 2009. The ICDR Committee under Prithvi Haldea (June 2017) recommended a rewrite to simplify the language and reflect market changes; SEBI’s board approved the 2018 Regulations on 21 June 2018.' },
      { type: 'list', items: [
        'Chapter I Preliminary · II IPO on the Main Board · III Rights issue · IV Further public offer · V Preferential issue · VI Qualified institutions placement.',
        'VII IPO of Indian Depository Receipts · VIII Rights issue of IDRs · IX IPO by SMEs · X Innovators Growth Platform · X-A Social Stock Exchange · XI Bonus issue · XII Miscellaneous.'
      ] },
      { type: 'p', text: 'Primary-market products include IPOs, FPOs and rights issues (Main Board and SME), offers for sale, debt securities and NCRPS, municipal bonds, securitised debt, REITs and InvITs, mutual fund NFOs and the Innovators Growth Platform; the secondary market covers trading in equity, derivatives, bonds and units, and reverse book building for buy-backs and delisting.' }
    ]
  },
  {
    id: 'smcf-08-t02', title: 'IPO eligibility: who cannot issue and the profitability test',
    key: 'An issuer cannot make an IPO if it, its promoters, promoter group, directors or selling shareholders are debarred by SEBI, if a promoter or director is a wilful defaulter, fraudulent borrower or fugitive economic offender, or if convertible securities are outstanding (other than ESOPs and fully paid instruments converting before the RHP); under Regulation 6(1) it needs net tangible assets of ₹3 crore, average operating profit of ₹15 crore with profit in each year, and net worth of ₹1 crore, over the three preceding years.',
    body: [
      { type: 'regulation', act: 'SEBI (ICDR) Regulations, 2018', sec: '6(1)', name: 'Eligibility for an IPO', text: 'An issuer may make an IPO only if (a) it has net tangible assets of at least ₹3 crore, on a restated and consolidated basis, in each of the preceding three full years, of which not more than 50% are monetary assets (unless the excess is committed to the business, and not at all if the IPO is entirely an offer for sale); (b) it has an average operating profit of at least ₹15 crore over the preceding three years, with operating profit in each of them; (c) it has a net worth of at least ₹1 crore in each of the preceding three years; and (d) if it changed its name in the last year, at least 50% of the last full year’s revenue came from the activity indicated by the new name.' },
      { type: 'regulation', act: 'SEBI (ICDR) Regulations, 2018', sec: '6(2)', name: 'Issuers not meeting Regulation 6(1)', text: 'An issuer not satisfying Regulation 6(1) may make an IPO only through book building, allotting at least 75% of the net offer to qualified institutional buyers and refunding full subscription money if it fails to do so.' },
      { type: 'list', items: [
        'Debarment that has already expired by the date of filing the draft offer document does not disqualify.',
        'Net tangible assets exclude intangibles under AS 26 / Ind AS 38.',
        'Under 6(2) the QIB portion must be subscribed: an issue oversubscribed overall still fails if QIBs take less than 75%.',
        'Allocation if 6(1) is met: QIBs not more than 50%, retail at least 35%, non-institutional investors at least 15%. Under 6(2): QIBs at least 75%, retail not more than 10%, NIIs not more than 15%.'
      ] },
      { type: 'example', text: 'A company filing its draft offer document in August 2023 shows net tangible assets of ₹25.3 crore, ₹35.1 crore and ₹46.6 crore for FY 2021–23 with monetary assets of 4–9%; operating profits of ₹16.3 crore, ₹12.3 crore and ₹18.6 crore (average ₹15.76 crore, profit every year); and net worth of ₹25.8 crore, ₹36.0 crore and ₹47.0 crore. It meets all three tests and has not changed its name, so it is eligible under Regulation 6(1), even though one year’s profit was below ₹15 crore — the test is the average.' }
    ]
  },
  {
    id: 'smcf-08-t03', title: 'General conditions, objects of the issue and offers for sale',
    key: 'An IPO issuer must apply to stock exchanges and choose a designated one, sign up with a depository, hold promoter shares in demat, have no partly paid shares or unconverted convertibles, and tie up 75% of project finance outside the issue; general corporate purposes are capped at 25% of the issue and, with unidentified acquisitions, at 35%; shares offered for sale must have been held for one year before the draft offer document is filed.',
    body: [
      { type: 'list', items: [
        'In-principle approval from one or more stock exchanges; one chosen as the designated stock exchange.',
        'Agreement with a depository; all promoter holdings dematerialised before filing.',
        'Partly paid shares fully paid or forfeited; outstanding convertibles converted.',
        'Firm arrangements through verifiable means for 75% of the stated means of finance for a specific project, excluding the issue and identifiable internal accruals.',
        'General corporate purposes not more than 25% of the amount raised; general corporate purposes plus objects with unidentified acquisition or investment targets not more than 35%, and unidentified targets alone not more than 25%; the limits fall away if the target is identified and disclosed.',
        'An issuer that was a partnership firm or LLP, or a spun-off division, may count its earlier track record only if its accounts are recast in the Schedule III format and certified by a chartered accountant.'
      ] },
      { type: 'h', text: 'Offer for sale (Regulations 8 and 105)' },
      { type: 'list', items: [
        'Shares offered must be fully paid and held for at least one year before filing the draft offer document; for shares from conversion of fully paid compulsorily convertible securities, the holding periods are added together, and conversion must be completed before the RHP.',
        'The one-year rule does not apply to government companies or statutory bodies (or their SPVs) in infrastructure, to shares received under a court- or tribunal-approved scheme for a business existing for over a year, or to bonus shares on holdings of over a year not issued out of revaluation reserves or unrealised profits.',
        'Regulation 8A (issues under 6(2)): a holder of more than 20% (alone or with persons acting in concert) may sell at most 50% of its pre-issue holding; a holder of less than 20% at most 10% of the pre-issue capital; holders above 20% are subject to lock-in.'
      ] },
      { type: 'p', text: 'Warrants may be issued in an IPO or FPO with a tenure of not more than 18 months; the exercise price or formula is fixed upfront, at least 25% of the consideration is paid upfront, and it is forfeited if the option is not exercised within three months of payment.' }
    ]
  },
  {
    id: 'smcf-08-t04', title: 'Further public offer: eligibility and fast-track FPO',
    key: 'An FPO by a listed issuer faces the same debarment, wilful-defaulter and fugitive-offender bars as an IPO, and an issuer that changed its name in the last year must earn half its revenue from the new activity or else issue through book building with 75% to QIBs; a fast-track FPO skips SEBI’s draft review and the security deposit if the issuer has been listed for three years, has public-shareholding market cap of at least ₹1,000 crore, adequate turnover, clean compliance and no pending show-cause notices.',
    body: [
      { type: 'list', items: [
        'General conditions mirror the IPO: listing application, depository agreement, no partly paid shares, 75% firm finance, GCP and acquisition caps.',
        'Minimum promoter contribution does not apply where there is no identifiable promoter, or where shares have been frequently traded for three years, the issuer has redressed 95% of complaints and complied with LODR for three years.'
      ] },
      { type: 'h', text: 'Fast-track FPO (Regulation 155) — conditions on the reference date' },
      { type: 'list', items: [
        'Listed for at least three years; entire promoter-group holding in demat.',
        'Average market capitalisation of public shareholding at least ₹1,000 crore (₹250 crore for a rights issue).',
        'Annualised trading turnover over the last six months at least 2% of weighted average listed shares (of free float if public shareholding is under 15%); delivery-based turnover at least 10% of total turnover.',
        'Three years’ LODR compliance (a cured board-composition lapse, disclosed, is treated as compliance; exchange fines do not disqualify).',
        '95% investor complaints redressed; no pending SEBI show-cause notice (other than penalty proceedings) against the issuer, promoters or whole-time directors; settlements in the last three years disclosed.',
        'No suspension from trading as a disciplinary measure in three years; no conflict of interest with the lead manager; audit qualifications adjusted in restated accounts.'
      ] },
      { type: 'p', text: 'SEBI has since widened fast-track eligibility (for example lower market-capitalisation thresholds for rights issues), so check the current Regulation 99 and 155 thresholds.' }
    ]
  },
  {
    id: 'smcf-08-t05', title: 'Minimum promoters’ contribution',
    key: 'In an IPO the promoters must hold at least 20% of post-issue capital, and any shortfall up to 10% may be met by AIFs, FVCIs, scheduled banks, PFIs or insurers without becoming promoters; in an FPO they contribute 20% of the issue size or of post-issue capital; the contribution, including premium, must be brought in at least one day before the issue opens and kept in escrow.',
    body: [
      { type: 'list', items: [
        'Contribution may be in equity (including SR shares) or by subscribing to convertibles; if the conversion price is not fixed in the offer document, promoters must subscribe to the convertibles and undertake in writing to take the equity on conversion.',
        'For convertibles converting at different dates, a contribution in equity cannot be priced below the weighted average conversion price.',
        'IPO of convertible debt without a prior equity issue: promoters bring 20% of project cost in equity, and at least 20% of the issue size from their own funds.',
        'Where the contribution exceeds ₹100 crore and the issue is partly paid, at least ₹100 crore comes before opening and the rest pro rata before calls.',
        'Computed on post-issue expanded capital, assuming full conversion of convertibles and exercise of vested ESOPs.',
        'Not applicable where there is no identifiable promoter.'
      ] },
      { type: 'h', text: 'Securities ineligible for the contribution (Regulations 15 and 114)' },
      { type: 'list', items: [
        'Acquired in the last three years for consideration other than cash involving revaluation of assets or capitalisation of intangibles, or bonus shares out of revaluation reserves or unrealised profits.',
        'Acquired in the last year at a price below the IPO price (unless the difference is paid, or they came under an approved scheme, or the issuer is a government infrastructure entity).',
        'Allotted in the last year below the issue price on conversion of a firm or LLP (capital held continuously for over a year is eligible).',
        'Pledged with any creditor (for an FPO, other than for borrowings of the issuer or its subsidiaries).'
      ] }
    ]
  },
  {
    id: 'smcf-08-t06', title: 'Lock-in requirements',
    key: 'In an IPO the promoters’ minimum contribution is locked in for 18 months from allotment (three years where most of the proceeds fund capital expenditure), promoter holdings above the minimum for six months (one year in the capex case), and all other pre-issue capital for six months; locked-in securities carry a “non-transferable” marking, may be pledged only to specified lenders for specified loans, and may be transferred within the promoter group with the lock-in continuing.',
    body: [
      { type: 'p', text: 'The module’s heading speaks of a three-year lock-in while its text gives 18 months. Since the August 2021 amendment, 18 months is the general rule for the minimum contribution and three years applies only where the objects involve capital expenditure for a project above a set share of the issue.' },
      { type: 'list', items: [
        'SR equity shares stay locked in until converted into ordinary equity, or for the normal period, whichever is later.',
        'Not locked in: pre-IPO ESOP allotments (fully disclosed), shares held by an ESOP trust, and shares of Category I/II AIFs, VCFs or FVCIs held for at least six months from purchase (conversion periods counted together).',
        'Shares lent to the stabilising agent under a green shoe option are released from lock-in from lending until return, then locked in for the remaining period.',
        'Partly paid locked-in shares called up less than public shares: lock-in ends 18 months after they become pari passu.',
        'Pledge (not SR shares): only to a scheduled bank, PFI, systemically important NBFC or housing finance company; for the minimum-contribution lock-in, the loan must finance the objects of the issue and the pledge be a term of sanction. Lock-in continues with a transferee on invocation.',
        'Anchor investors: half their allotment locked in for 30 days and half for 90 days from allotment (since April 2022).'
      ] }
    ]
  },
  {
    id: 'smcf-08-t07', title: 'Intermediaries and the offer document',
    key: 'The issuer must appoint SEBI-registered merchant bankers as lead managers (at least one not an associate), a registrar connected to both depositories, syndicate members or bankers, and a compliance officer (for a listed entity, a qualified company secretary); the draft offer document goes to SEBI and the exchanges with the lead manager’s due-diligence certificate, is open for public comment for 21 days, and SEBI gives observations within 30 days of the latest trigger date.',
    body: [
      { type: 'list', items: [
        'Multiple lead managers: each one’s responsibilities predetermined and disclosed; an associate lead manager is limited to marketing.',
        'The issuer cannot be its own registrar; a lead manager handling post-issue work cannot be the registrar.',
        'Offer documents contain all material disclosures under the Companies Act and Part A of Schedule VI; financial information not more than six months old at issue opening.',
        'Filing: draft offer document with SEBI and the exchanges, with promoters’ PAN, bank account and passport (or company registration) details; lead manager certifies the agreement with the issuer and due diligence, and a debenture trustee certifies for convertible debt.',
        'SEBI’s 30 days run from the latest of receipt of the draft, satisfactory replies from lead managers, information from other regulators, or the exchanges’ in-principle approval.',
        'Within two days of filing, a public announcement in an English national daily, a Hindi national daily and a regional-language daily where the registered office is, inviting comments; lead managers then report the comments received to SEBI.',
        'Changes required by SEBI are made before filing with the ROC; the RHP or prospectus is then filed with SEBI and the exchanges.'
      ] }
    ]
  },
  {
    id: 'smcf-08-t08', title: 'Pricing: book building, price band and differential pricing',
    key: 'An issuer prices its issue with the lead manager either at a fixed price or through book building within a price band whose cap may not exceed 120% (and must be at least 105%) of the floor, with the floor not below face value; if the band is not in the RHP it is announced two working days before an IPO opens (one for an FPO); retail investors and employees may get a discount of up to 10%, but anchors cannot pay less than other investors.',
    body: [
      { type: 'example', text: 'A company offers 1,00,000 shares with a price band of ₹250–300. Bids: 10,000 shares at ₹250, 50,000 at ₹275 and 60,000 at ₹300. At ₹275 or above there are bids for 1,10,000 shares, enough to cover the issue, so the cut-off price is ₹275. Bidders at ₹250 get nothing and their money is unblocked; those at ₹275 and above are allotted in the ratio 10:11 (an applicant for 11 shares gets 10). A retail bidder who chose “cut-off” paid at ₹300 and gets the ₹25 difference back.' },
      { type: 'list', items: [
        'Face value is disclosed in the offer documents, advertisements and forms in the same font size as the price band.',
        'The prospectus filed with the ROC carries one price (or coupon rate).',
        'The price-band announcement includes financial ratios at both ends of the band and points investors to the “basis of issue price” section; exchanges host it and pre-fill it in application forms.',
        'Under the alternate book-building method, employees may get up to 10% below the floor price.',
        'In a composite FPO-cum-rights issue, the public and rights prices may differ with justification, and any discount is stated in rupees.'
      ] }
    ]
  },
  {
    id: 'smcf-08-t09', title: 'Minimum offer to the public and allocation in the net offer',
    key: 'Rule 19(2)(b) of the SCRR requires a minimum public offer of 25% for post-issue capital up to ₹1,600 crore, ₹400 crore worth up to ₹4,000 crore, 10% up to ₹1 lakh crore, and ₹5,000 crore plus 5% above that, with time to reach 25% public shareholding; in a book-built issue up to 60% of the QIB portion may go to anchor investors applying for at least ₹10 crore, and 5% of the net QIB portion is reserved for mutual funds.',
    body: [
      { type: 'list', items: [
        'Issuers at the ₹400 crore and 10% tiers must reach 25% public shareholding within three years; very large issuers must reach 10% within two years and 25% within five (per the module).',
        'Regulation 6(1) book-built issue: retail at least 35%, NIIs at least 15%, QIBs not more than 50%; unsubscribed retail or NII portions may spill over.',
        'Regulation 6(2) book-built issue: retail not more than 10%, NIIs not more than 15%, QIBs at least 75%.',
        'NII portion: one-third for applications above ₹2 lakh up to ₹10 lakh, two-thirds above ₹10 lakh, with spill-over between them; each NII gets at least the minimum application size, then proportionate allotment.',
        'Fixed-price issue: at least 50% to retail individual investors, the rest to other individuals and institutions.',
        'Anchor investor: a QIB applying for at least ₹10 crore in a Main Board book-built issue (₹2 crore in an SME issue).'
      ] },
      { type: 'p', text: 'Both rules have been revised since the module: the Government amended Rule 19(2)(b) in 2025 to lower the minimum public offer and extend the shareholding glide path for very large issuers, and SEBI revised the anchor book from 30 November 2025 to reserve a larger share for mutual funds, insurers and pension funds. Check the current figures before an exam answer that turns on them.' }
    ]
  },
  {
    id: 'smcf-08-t10', title: 'Reservations, ASBA and UPI, and other issue requirements',
    key: 'Reservations on a competitive basis may be made for employees (up to 5% of post-issue capital, ₹2 lakh each, extendable to ₹5 lakh if undersubscribed) and for shareholders of listed subsidiaries or promoter companies (up to 10% of the issue), never for intermediaries; all applications must use ASBA, with UPI for individual investors, and a 1% security deposit, an abridged prospectus with every form, no incentives to applicants and a monitoring agency for issues above ₹100 crore are required.',
    body: [
      { type: 'list', items: [
        'In an FPO, retail shareholders of the issuer may also get a reservation.',
        'Unsubscribed reserved portions can move between reserved categories and then to the net offer; net-offer shortfalls can draw from reserved categories.',
        'ASBA blocks the application money in the investor’s account until allotment instead of moving it to an escrow account. UPI was introduced in phases from 1 January 2019 and made mandatory for retail investors from 1 July 2019; rights issue applications have been ASBA-only since January 2020.',
        'Listing timeline: the module says listing remains at T+6 pending SEBI notification, but SEBI made T+3 listing (three working days after issue closure) voluntary from 1 September 2023 and mandatory from 1 December 2023.',
        'Security deposit: 1% of the issue size available to the public, with the stock exchange before the issue opens.',
        'IPO grading by a credit rating agency is optional.',
        'Monitoring agency: a SEBI-registered credit rating agency monitors use of proceeds where the fresh issue exceeds ₹100 crore, reporting quarterly until 100% is used; the board comments and the report is published within 45 days of each quarter end.',
        'Advertisements: pre-issue advertisement after filing the RHP or prospectus in English, Hindi and regional dailies; optional opening and closing advertisements; no advertisement during the issue suggesting it is fully or over-subscribed.'
      ] },
      { type: 'casestudy', text: 'SEBI’s informal guidance to Citigroup (October 2020): book-running lead managers, syndicate members and underwriters should not share standalone or aggregate bidding data with investors during the bidding period, even though the exchanges publish it.', ref: 'cs-01' }
    ]
  },
  {
    id: 'smcf-08-t11', title: 'Underwriting, opening, subscription and application rules',
    key: 'A book-built issue is underwritten by the lead managers and syndicate members, except the 75% QIB portion under Regulation 6(2); an issue opens within 12 months of SEBI’s observations and at least three working days after the RHP is filed, stays open three to ten working days, must receive 90% minimum subscription or refund, and takes applications between ₹10,000 and ₹15,000 minimum with at least 25% of the price payable on application.',
    body: [
      { type: 'list', items: [
        'Fixed-price issues may be underwritten by merchant bankers or stockbrokers at not less than the issue price; underwriting for rejected applications is required.',
        'Syndicate members who default are covered by the lead managers; the lead manager’s minimum underwriting obligation follows the Merchant Bankers Regulations; underwriters do not subscribe except to meet obligations, and underwriting must at least cover minimum subscription.',
        'Shelf prospectus: the first issue opens within three months of SEBI’s observations.',
        'Price-band revision or force majeure: the bidding period is extended by at least three working days.',
        'Minimum subscription: 90% of the offer (not for an offer for sale); in an IPO also the Rule 19(2)(b) public allotment. Refund within four days of closure if not received (the module’s figure; refunds now follow the T+3 timeline).',
        'No application in the net offer may exceed the shares offered to the public; NII applications may not exceed the issue less the QIB portion.',
        'Calls on partly paid shares within 12 months of allotment, failing which shares in arrears are forfeited (not required where a monitoring agency is appointed). For an offer for sale, the full price is paid on application.'
      ] },
      { type: 'example', text: 'Altas Limited offers 3 crore shares at ₹600: 2 crore to QIBs and 35 lakh to retail investors. Mr A cannot apply for more than the shares offered to the public. A non-institutional investor can apply for at most 3 crore − 2 crore = 1 crore shares.' }
    ]
  },
  {
    id: 'smcf-08-t12', title: 'Allotment, refunds and post-issue obligations',
    key: 'Allotment cannot exceed the offer except for rounding (up to 1% of the net offer), needs at least 1,000 allottees, gives each retail investor at least one minimum bid lot (by lottery if there are too few shares) with the rest proportionate, and must be done, along with refunds, electronically within SEBI’s timeline, failing which 15% interest is payable; lead managers stay responsible until listing and report within seven days.',
    body: [
      { type: 'example', text: 'Retail portion 35 lakh shares; minimum lot 20; 1 lakh retail applicants; retail bids total 140 lakh shares. Every applicant first gets 20 shares (20 lakh in all). The remaining 15 lakh are shared in proportion to the balance applied for: 15 lakh ÷ 120 lakh = 12.5%. An applicant for 320 shares gets 20 + 12.5% of 300 = 20 + 38 = 58 shares; for 120 shares, 20 + 13 = 33; for 20 shares, 20.\nIf instead 2 lakh retail investors apply and only 1,75,000 lots are available, applicants are chosen by lottery in each bid-lot band so that 1,75,000 get one lot each and 25,000 get nothing.' },
      { type: 'list', items: [
        'Other categories: proportionate, rounded to the nearest integer, subject to the minimum application size. The basis of allotment is finalised by the designated exchange with the lead manager and registrar.',
        'Post-issue advertisement within ten days giving subscription, basis of allotment, applications, refund or unblocking date and listing details.',
        'Lead managers coordinate the registrar and intermediaries, report intermediaries’ lapses to SEBI, issue devolvement notices to underwriters within ten days of closure, and file a final post-issue report with a due-diligence certificate within seven days of the basis of allotment.',
        'Release of funds only after listing and trading approvals (s.40(3) of the Companies Act). If listing is refused, money is refunded within four days, after which the issuer and directors in default pay 15% interest.',
        'Promoter-group trades between filing and closure reported to the exchanges within 24 hours.',
        'No further issue of specified securities (other than under ESOPs) between filing the draft offer document and listing or refund, unless disclosed.'
      ] }
    ]
  },
  {
    id: 'smcf-08-t13', title: 'Exit offer to dissenting shareholders',
    key: 'Where a company that made a public issue after 1 April 2014 changes the objects or varies contract terms stated in its offer document, the promoters or controlling shareholders must offer to buy out shareholders who voted against, if at least 10% of those voting dissented and less than 75% of the issue amount has been used; the exit price is the highest of four benchmarks.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '27', name: 'Variation in terms of contract or objects in prospectus', text: 'A company shall not vary the terms of a contract referred to in the prospectus, or the objects for which the prospectus was issued, except subject to the approval of, or except subject to an authority given by, the company in general meeting by way of special resolution; and the dissenting shareholders being those shareholders who have not agreed to the proposal shall be given an exit offer by promoters or controlling shareholders at such exit price, and in such manner and conditions as may be specified by SEBI. (Section 13(8) applies the same rule to a change in objects of a company that raised money from the public and has unutilised money.)' },
      { type: 'h', text: 'Exit price (Schedule XX) — the highest of' },
      { type: 'list', items: [
        'Volume-weighted average price paid by the promoters or persons acting in concert in the 52 weeks before the relevant date.',
        'The highest price they paid in the 26 weeks before it.',
        'The 60-trading-day volume-weighted average market price on the exchange with the highest volume, if frequently traded.',
        'If not frequently traded, a price set with a merchant banker using book value, comparable multiples and other customary parameters.'
      ] },
      { type: 'h', text: 'Process' },
      { type: 'list', items: [
        'The notice and explanatory statement for the special resolution state that an exit offer will be made.',
        'After the vote, the issuer files voting results and a compliance-officer-certified list of dissenting shareholders with the exchanges; a merchant banker fixes the price; the exchange publishes the offer within one working day.',
        'Escrow of the full consideration at least two working days before tendering opens; tendering starts within seven working days of the resolution and stays open ten working days; tenders may be withdrawn until closure.',
        'Payment within ten working days of the tendering period; the issuer reports results within two working days with the merchant banker’s report.',
        'If acceptances push promoters above the maximum non-public shareholding, they must restore 25% public shareholding within the SCRR timeline (Rule 19A: within 12 months).',
        'Not applicable where there are no identifiable promoters or controlling shareholders.'
      ] }
    ]
  },
  {
    id: 'smcf-08-t14', title: 'SME IPOs and the Innovators Growth Platform',
    key: 'An issuer with post-issue paid-up capital up to ₹10 crore must list on an SME platform (₹10–25 crore may choose), with no SEBI observations, a due-diligence certificate, 100% underwriting (15% by the lead manager), three years of compulsory market making and a minimum application and trading lot of ₹1 lakh; the Innovators Growth Platform lists technology-intensive start-ups with 25% of pre-issue capital held by QIBs or specified investors, an offer of at least ₹10 crore, ₹2 lakh minimum application and lot, and at least 50 allottees.',
    body: [
      { type: 'list', items: [
        'An SME may migrate to the Main Board by a special resolution passed through postal ballot with a majority of minority (non-promoter) votes, subject to Main Board eligibility.',
        'Innovators Growth Platform: listing with or without an IPO; SEBI issues observations in both cases; focus on IT, IP, data analytics, biotechnology and nanotechnology businesses.'
      ] },
      { type: 'p', text: 'SEBI tightened the SME framework in March 2025: issuers need operating profit (EBITDA) of at least ₹1 crore in two of the last three years, offers for sale are limited to 20% of the issue, general corporate purposes to 15% or ₹10 crore, minimum application is two lots (more than ₹2 lakh), and promoter lock-in above the minimum is released in stages. Check the current Chapter IX before relying on the module’s SME figures.' }
    ]
  },
  {
    id: 'smcf-08-t15', title: 'Documentation for an IPO or FPO',
    key: 'Documentation runs in three stages — in-principle approval (draft offer document, resolutions, financial statements, lead manager certificates, eligibility confirmations), basis of allotment (final prospectus, minutes, rejection lists, promoter-contribution certificate) and listing and trading approval (listing application, listing agreement, allotment resolution, lock-in confirmations, shareholding pattern, corporate governance compliance) — filed on a T+1 to T+3 day calendar after closure.',
    body: [
      { type: 'h', text: 'In-principle approval' },
      { type: 'list', items: [
        'Draft offer document and the SEBI filing acknowledgement; board and shareholders’ resolutions; five years’ financial statements; memorandum and articles.',
        'Lead manager undertaking that the document contains all material disclosures under the Companies Act and Schedule VI; due-diligence certificate (Form A of Schedule V), and Form B from the debenture trustee for convertible debt.',
        'Material contracts and inspection arrangements; designated exchange; DIR-12 for directors and company secretary; compliance officer’s contact details.',
        'Confirmations: eligibility under Regulations 5, 6 and 8; no restrictive articles; statutory compliance; corporate governance certificate; ESOP compliance; undertakings on the Delisting Regulations and SEBI’s 2017 circular on suspected shell companies.'
      ] },
      { type: 'h', text: 'Basis of allotment and listing' },
      { type: 'list', items: [
        'Final prospectus with ROC acknowledgement; basis-of-allotment minutes signed by the registrar, lead manager and issuer; technical rejection lists; auditor’s certificate on promoters’ contribution; MD/CS declaration of no injunction; QIB-category confirmations.',
        'Listing: letter of application, listing agreement, board allotment resolution, auditor or PCS certificate that allotment followed the approved basis and locked-in certificates are marked non-transferable, depository lock-in confirmations, pre- and post-issue shareholding pattern (Regulation 31 of LODR), LODR Regulations 17–27 compliance, listing fees, SCORES authentication, scrip symbol, CIN, PAN, TAN, GSTIN and DINs.',
        'Trading approval: registrar’s confirmation of dispatch and credit, depository confirmations, reconciliation of securities allotted and credited, basis-of-allotment advertisement.'
      ] },
      { type: 'p', text: 'The day-by-day schedule in the module (T+2, T+3, T+4, T+5) predates mandatory T+3 listing; the steps are the same but are now compressed into three working days after closure.' }
    ]
  },
  {
    id: 'smcf-08-t16', title: 'Rights issues',
    key: 'A rights issue offers specified securities to existing shareholders on a record date in a fixed ratio; the issuer must not be debarred and its promoters or directors must not be fugitive economic offenders, it must make 75% firm financing arrangements and respect the GCP caps, keep the issue open for 7 to 30 days, and credit dematerialised, tradeable rights entitlements before opening; wilful-defaulter promoters may renounce only within the promoter group.',
    body: [
      { type: 'list', items: [
        'Record date as per LODR; withdrawal after announcing it bars listing of any securities for 12 months.',
        'Lead manager and registrar appointed (issuer cannot be its own registrar); price fixed with the lead manager before the record date, not below face value.',
        'Reservation for holders of compulsorily convertible debt in proportion to the convertible part; employee reservation up to ₹2 lakh each (₹5 lakh if undersubscribed).',
        'Abridged letter of offer and application form dispatched at least three days before opening; plain-paper applications allowed (but then no renunciation, and both applications rejected if one is also made on the form).',
        '1% security deposit; underwriting only to the extent of non-promoter entitlements; advertisement at least two days before opening; closure announcement only after 90% subscription is certified.',
        'Part payment option: at least 25% on application.',
        'Rights entitlements (since January 2020) carry a separate ISIN, are credited before opening, trade on exchanges (T+2) from opening until four days before closure, and may be renounced on-market or off-market.'
      ] },
      { type: 'h', text: 'Procedure' },
      { type: 'list', items: [
        'Check authorised capital; board meeting on seven days’ notice, with two days’ notice to the exchange.',
        'Board decides the size and ratio, record date, lead managers and underwriters, and approves the draft letter of offer; exchanges informed immediately.',
        'File the draft letter of offer, obtain in-principle approval, dispatch the letter of offer, advertise, finalise allotment with the designated exchange, allot and apply for listing.'
      ] },
      { type: 'p', text: 'Updated: the module applies ICDR fully to rights issues of ₹50 crore or more, with smaller issues filed with SEBI only for information. SEBI’s 2025 rights-issue reforms (effective 7 April 2025) removed the draft-letter filing with SEBI — the letter of offer now goes to the stock exchanges for in-principle approval — made a lead manager optional, allowed allotment to specific investors from the unsubscribed portion, and required the issue to be completed within 23 working days of the board’s approval. Check current Chapter III before answering on rights issue timelines.' }
    ]
  },
  {
    id: 'smcf-08-t17', title: 'Documentation for a rights issue',
    key: 'A rights issue needs, before opening, an application for in-principle approval with the board and shareholders’ resolutions, promoters’ identity details, a wilful-defaulter undertaking, lead manager eligibility certificates and the draft letter of offer; before opening, the final letter of offer, ASBA fees and the 1% deposit; and after closing, the basis-of-allotment documents within ten days and the listing and trading approval documents.',
    body: [
      { type: 'list', items: [
        'Pre-issue: covering letter; certified board resolution (and shareholders’ resolution, including any increase in authorised capital); promoters’ PAN, bank and passport or company details; undertaking that neither the issuer nor promoters or directors are wilful defaulters (or disclosure where they are); lead manager certificates on eligibility and statutory compliance; Regulation 99 compliance for a fast-track issue; draft letter of offer; processing fee.',
        'Before opening: final letter of offer and composite application form, ASBA fees, 1% security deposit, request to activate rights renunciation trading.',
        'Basis of allotment (within ten days of closure): bid data of other exchanges, rejection lists, bank certificates, signed minutes, category-wise basis, round summary, the three-day post-issue monitoring report, undertakings, pre- and post-allotment shareholding pattern, ex-rights price calculation if not in the offer document.',
        'Listing: listing application, allotment resolution, shareholding pattern, approved basis of allotment, auditor or PCS certificate on allotment, demat and physical allotment details, MD/CO undertakings (Delisting Regulations, 2017 shell-company circular, statutory compliance, wilful defaulter), listing fees.',
        'Trading approval: registrar’s dispatch certificate, depository credit confirmations, basis-of-allotment advertisement.'
      ] }
    ]
  },
  {
    id: 'smcf-08-t18', title: 'Preferential issue: applicability, conditions and disclosures',
    key: 'A preferential issue is an issue of specified securities by a listed issuer to selected persons on a private-placement basis under ICDR Chapter V (not ESOPs, sweat equity, DRs or QIPs); it needs a special resolution, fully paid shares, demat holdings and PANs of allottees, LODR compliance and an in-principle application on the day the notice goes out, and cannot be made to anyone who sold shares in the 90 trading days before the relevant date.',
    body: [
      { type: 'list', items: [
        'Chapter V does not apply to conversion of loans or options under s.62(3)–(4), to court- or tribunal-approved schemes (but pricing applies if only a select group gets shares), or to QIPs; only lock-in applies to BIFR schemes and IBC resolution plans; pricing and lock-in do not apply to allotments to financial institutions under the RDB Act; conversion of lenders’ debt under RBI restructuring guidelines is exempt subject to two independent valuations and a one-year lock-in.',
        'If any promoter sold shares in the preceding 90 trading days, the whole promoter group is ineligible (except inter-se transfers under SAST 10(1)(a) or pledge invocation by specified lenders). Promoters who did not exercise earlier warrants are barred for one year.',
        'Ineligible if a promoter or director is a fugitive economic offender, or if dues to SEBI, exchanges or depositories are outstanding (unless under admitted appeal).',
        'Relevant date: 30 days before the shareholders’ meeting (moved to the preceding working day if it falls on a weekend or holiday); for convertibles, that date or 30 days before holders become entitled to convert; for stressed-asset resolutions, the date of approval of the plan.',
        'Convertibles: tenure not more than 18 months; equity allotted within 15 days of exercise.'
      ] },
      { type: 'example', text: 'Shareholders meet on 13 November 2018. The relevant date is 30 days earlier, 13 October 2018 — a Saturday — so it moves back to Friday, 12 October 2018.' },
      { type: 'h', text: 'Explanatory statement must disclose' },
      { type: 'list', items: [
        'Objects; maximum number of securities; whether promoters, directors, KMP or senior management will subscribe; pre- and post-issue shareholding pattern; time for completion.',
        'Ultimate beneficial owners of the allottees, their post-issue holding and any change in control; current and proposed promoter or non-promoter status of allottees.',
        'Undertakings to re-compute the price where required and to keep shares locked in until any shortfall is paid; wilful-defaulter disclosures.',
        'A practising company secretary’s certificate of compliance is placed before the meeting and hosted on the website. Issue for consideration other than cash is limited to a share swap backed by an independent registered valuer’s report.'
      ] },
      { type: 'draft', title: 'Special resolution for preferential issue of equity shares', lines: [
        '^SPECIAL RESOLUTION',
        '“RESOLVED THAT pursuant to sections 23, 42 and 62(1)(c) and other applicable provisions of the Companies Act, 2013, the rules made thereunder, Chapter V of the SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018 and the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015, [[and subject to the in-principle approval of the stock exchanges]], consent of the members be and is hereby accorded to the Board to create, offer, issue and allot up to {{number}} equity shares of ₹{{face value}} each, fully paid up, at a price of ₹{{price}} per share [[being not less than the floor price determined under Regulation 164 of the ICDR Regulations]], to the following proposed allottees on a preferential basis for cash:',
        '|Name of proposed allottee|Category|Number of equity shares',
        '|{{Allottee 1}}|{{Promoter / Non-promoter}}|{{number}}',
        '|{{Allottee 2}}|{{Promoter / Non-promoter}}|{{number}}',
        'RESOLVED FURTHER THAT the relevant date for determining the floor price is {{date}}, [[being the date thirty days prior to the date of this general meeting]].',
        'RESOLVED FURTHER THAT the equity shares shall be allotted in dematerialised form within fifteen days from the date of passing of this resolution, [[shall be subject to lock-in as provided in Chapter V of the ICDR Regulations]] and shall rank pari passu with the existing equity shares in all respects.',
        'RESOLVED FURTHER THAT the Board be and is hereby authorised to do all such acts, deeds and things as may be necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'smcf-08-t19', title: 'Preferential issue: pricing, lock-in and allotment',
    key: 'Frequently traded shares listed for 90 trading days or more are priced at not less than the higher of the 90-trading-day and 10-trading-day VWAP before the relevant date (or a higher price under the articles); allotment must be completed within 15 days of the special resolution; promoter allotments are locked in for 18 months (up to 20% of capital, the excess for six months) and others for six months from trading approval.',
    body: [
      { type: 'list', items: [
        'Listed for fewer than 90 trading days: not less than the higher of the IPO or scheme price, the average VWAP since listing, or the 10-trading-day VWAP average; re-computed after 90 trading days, with allottees paying any shortfall.',
        'Up to five QIBs: price not below the 10-trading-day VWAP; no allotment to QIBs that are promoters or related to them (a shareholders’ or voting agreement, veto rights or a nominee-director right makes a QIB related).',
        'Frequently traded: turnover in the 240 trading days before the relevant date at least 10% of the class. Infrequently traded shares: priced on book value, comparable multiples and similar parameters, certified by an independent merchant banker or registered valuer.',
        'Price adjusted for bonus issues, listed demergers, rights issues, consolidation, splits, reclassification or similar events.',
        'Stressed companies (Regulation 164A, 2020): price at least the 10-day VWAP if two of three conditions hold (90-day continuing payment default, an inter-creditor agreement, a “D” rating); allottees must be non-promoters and not insolvent, wilful defaulters, disqualified, debarred, fugitive or convicted; majority of public votes; no repayment of promoter loans; monitoring agency and audit committee oversight; three-year lock-in. Regulation 164B’s optional 12-week formula was a temporary window for allotments between 1 July and 31 December 2020.',
        'Unlisted convertibles or warrants: one-year lock-in from allotment. Pre-preferential holdings of allottees: locked in from the relevant date to 90 trading days after trading approval. Shares under an RBI or IBC resolution: one year (not to the extent needed for 10% public shareholding).',
        'Locked-in promoter shares may be transferred within the promoter group or to a new promoter, with the lock-in continuing; allotted securities cannot be transferred until trading approval from all exchanges.',
        'Payment: full consideration on allotment from the allottee’s own bank account; warrants need 25% upfront and the balance 75% on exercise (the module’s “70%” is a misprint), forfeited if not exercised.',
        'If allotment is not completed within 15 days (counted from any pending regulatory or SAST approval or the end of the open-offer period), a fresh special resolution and a new relevant date are required. Allotment only in demat form; the statutory auditor certifies compliance to the exchange.'
      ] },
      { type: 'casestudy', text: 'Shri Dinesh Mills (SEBI informal guidance, February 2020): locked-in promoter shares could be transferred to family trusts whose trustees and beneficiaries were promoters, since the trusts were part of the promoter group or new promoters; the balance lock-in continued with the trusts.', ref: 'cs-02' }
    ]
  },
  {
    id: 'smcf-08-t20', title: 'Documentation for a preferential issue',
    key: 'Before allotment the issuer applies for in-principle approval under LODR Regulation 28(1) with the board resolution, notice of meeting, valuation report or plan where relevant, issue particulars, pledge confirmations and the PCS or auditor’s compliance and pricing certificates; after allotment it applies for listing with the allotment resolution, demat credit confirmation, shareholding pattern and the auditor’s certificates on compliance and receipt of funds.',
    body: [
      { type: 'list', items: [
        'Pre-issue: covering letter; certified board resolution; notice of the general meeting; for non-cash consideration, the valuation report, shareholders’ agreements and FIPB/RBI approvals; for IBC, CDR or court schemes, the plan or order; for loan conversion, the loan agreement; brief particulars (company details, issue details, allottee details including ultimate beneficial owners, pre-preferential holdings and lock-in, pre- and post-issue shareholding pattern); pledge undertakings; MD/CS confirmation; compliance and pricing certificates; processing fee.',
        'Pre-preferential holdings in physical form must be dematerialised before allotment.',
        'Post-issue: application for listing; allotment resolution with depository credit confirmation; shareholders’ resolution and any increase in authorised capital; shareholding pattern under Regulation 31; auditor’s compliance certificate placed before the meeting; certificate of receipt of funds; MD/CS certificate; SCORES confirmation; any court, NCLT or CDR order; additional listing fee.'
      ] }
    ]
  },
  {
    id: 'smcf-08-t21', title: 'Qualified institutions placement',
    key: 'A QIP is an allotment of eligible securities (equity, convertibles other than warrants, or NCDs with warrants) by a listed issuer to qualified institutional buyers on a private-placement basis, needing a special resolution with allotment within 365 days, equity listed for at least a year, pricing at not less than the two-week average of weekly high and low closing prices (with up to 5% discount if approved), at least two allottees up to ₹250 crore and five above, no allottee above 50% and at least 10% to mutual funds.',
    body: [
      { type: 'p', text: 'QIBs include SEBI-registered mutual funds, VCFs, AIFs and FVCIs; FPIs other than individuals, corporate bodies and family offices; public financial institutions; scheduled commercial banks; multilateral and bilateral development finance institutions; state industrial development corporations; IRDAI-registered insurers; provident and pension funds with a corpus of at least ₹25 crore; the National Investment Fund; insurance funds of the armed forces and the Department of Posts; and systemically important NBFCs.' },
      { type: 'list', items: [
        'Relevant date: for equity, the date the board or its committee decides to open the issue; for convertibles, that date or the date holders become entitled to equity.',
        'No shareholder resolution is needed for an offer for sale by promoters to meet minimum public shareholding (promoters must not deal in the shares for 12 weeks before and after, except through OFS or open-market sales with a two-week gap).',
        'The one-year listing requirement counts a transferor’s listing under an approved scheme and does not apply to QIPs for minimum public shareholding; no promoter or director may be a fugitive economic offender; securities are listed where the equity is listed; at least two weeks between successive QIPs.',
        'Monitoring agency where the issue exceeds ₹100 crore (not for banks, PFIs or insurers).',
        'Lead managers: at least one not an associate; due-diligence certificate to each exchange with the preliminary placement document.',
        'Preliminary placement document and placement document are serially numbered, circulated only to select investors and hosted on the exchanges’ and issuer’s websites with a disclaimer that no public offer is made.',
        'No partly paid securities (warrants with NCDs may be partly paid until exercise); convertible tenure at most 60 months; allottees may not sell for one year except on an exchange; bids cannot be withdrawn or lowered after closure.',
        'Minimum allottees: two where the issue is up to ₹250 crore, five above ₹250 crore (the module’s figures are garbled); QIBs in the same group or under common control count as one.',
        'No allotment to promoters or QIBs related to them (shareholders’ or voting agreements, veto rights or nominee-director rights); a lender without shares is not related.'
      ] },
      { type: 'p', text: 'Documentation: prior in-principle approval (board resolution and the two-day prior intimation under LODR Regulation 29, shareholders’ notice and special resolution naming the QIP, discount and relevant date, draft placement document with the QIB-only disclaimer, merchant banker’s due-diligence certificate, MD/CS confirmations); hosting of the preliminary placement document; and listing approval (allotment resolution, list of allottees and those above 5%, shareholding pattern, PCA/PCS certificate on floor price and receipt of funds, final placement document).' }
    ]
  },
  {
    id: 'smcf-08-t22', title: 'Social Stock Exchange',
    key: 'A Social Stock Exchange is a separate segment of a recognised stock exchange on which Social Enterprises — not-for-profit organisations (charitable trusts, societies, section 8 companies) and for-profit social enterprises with primarily social objectives — register and raise funds; NPOs issue zero-coupon zero-principal instruments or take donations through mutual funds, while for-profit enterprises issue equity or debt.',
    body: [
      { type: 'list', items: [
        'Access: institutional and non-institutional investors (SEBI may widen it).',
        'Social intent shown by activities such as eradicating hunger, poverty and inequality; healthcare including mental health; sanitation and safe water; education and livelihoods; gender equality and empowerment of women and LGBTQIA+ communities; environmental sustainability and climate action; protection of heritage, art and culture.',
        'Ineligible: a social enterprise, or its promoters, directors or trustees, that is debarred by SEBI or by a ministry, charity commissioner or statutory body from raising funds, or is a wilful defaulter, fraudulent borrower or fugitive economic offender.',
        'Draft and final fund-raising documents with all material disclosures; the exchange may add requirements.'
      ] },
      { type: 'p', text: 'NSE and BSE launched their SSE segments in 2023, and the first ZCZP listing came in December 2023. SEBI has since cut the minimum ZCZP issue size and application size and widened eligible social enterprises, so check the current Chapter X-A figures.' }
    ]
  },
  {
    id: 'smcf-08-t23', title: 'Green shoe option',
    key: 'A green shoe option lets an issuer over-allot up to 15% of the issue through shares borrowed from promoters by a stabilising agent, park the proceeds in an escrow account, and use them to buy shares in the market if the price falls below the issue price during the stabilisation period; shares not bought back are allotted by the issuer to return the loan, and any surplus in escrow goes to SEBI’s Investor Protection and Education Fund.',
    body: [
      { type: 'p', text: 'The shareholders’ resolution authorising the public issue must also authorise allotment of further shares to the stabilising agent. SEBI recognised the green shoe in book-built issues in August 2003, and ICICI Bank was the first to use it. Stabilisation lasts up to 30 days from trading.' },
      { type: 'example', text: 'IPO of 1,00,000 shares at ₹100 with a green shoe of 15,000 shares borrowed from promoters, so 1,15,000 shares are allotted. ₹1 crore goes to the company and ₹15 lakh to the green shoe escrow.\n(1) Price falls and the agent buys back all 15,000 shares: they are returned to the promoters within two days of the stabilisation period.\n(2) Price stays above ₹100 and nothing is bought back: the company allots 15,000 new shares to the agent against the ₹15 lakh, and these are returned to the promoters.\n(3) The agent buys back 10,000: the company allots the other 5,000. In cases (2) and (3) the company applies for listing of the new shares, and any surplus left in escrow goes to the IPEF.' },
      { type: 'example', text: 'Subham Ltd issues 50 lakh shares at ₹200 with a green shoe. Maximum borrowing is 15% = 7.5 lakh shares, so the escrow holds 7.5 lakh × ₹200 = ₹15 crore. The agent buys back only 5 lakh shares at ₹180, spending ₹9 crore. The issuer must allot the shortfall of 2.5 lakh shares to the agent at ₹200, receiving ₹5 crore from the escrow, so the 7.5 lakh borrowed shares can be returned. Surplus: ₹15 crore − ₹9 crore − ₹5 crore = ₹1 crore, transferred to the Investor Protection and Education Fund (before any permitted expenses).' }
    ]
  }
];
LEARN.smcf['smcf-08'].cases = {
  'cs-01': { title: 'Informal guidance to Citigroup on sharing bidding data', citation: 'SEBI informal guidance, October 2020', text: 'Citigroup asked SEBI whether a book-running lead manager, syndicate member or underwriter could share the standalone or aggregate bidding data shown on stock exchange websites with investors who asked for it during the bidding period of an IPO, FPO or rights issue.\nSEBI noted that the exchanges publish the data in a standard format and may share it in investors’ interest, but that the ICDR Regulations bar entities connected with an issue from advertising anything that suggests the state of subscription during the issue period. Selective presentation of the data by intermediaries, even on request, could create information asymmetry and prejudice some investors.\nSEBI therefore said that lead managers, syndicate members and underwriters should not share bidding data with investors during the bidding period.' },
  'cs-02': { title: 'Shri Dinesh Mills: transfer of locked-in promoter shares to family trusts', citation: 'SEBI informal guidance, February 2020', text: 'Promoters of Shri Dinesh Mills Limited held shares locked in under Regulation 167(1) of the ICDR Regulations after a preferential issue. They proposed to transfer them to acquirer trusts whose trustees would control the company and whose trustees and ultimate beneficiaries were members of the promoter family.\nSEBI said that under Regulation 168(1) locked-in promoter shares may be transferred among promoters, to the promoter group or to a new promoter or person in control, subject to the Takeover Regulations. The trusts would control the company and in any case fell within the promoter group, so the transfer did not breach the ICDR Regulations.\nThe balance of the lock-in period would continue in the hands of the trusts.' }
};

/* ───────────── Chapter 9 · Real Estate Investment Trust ───────────── */
LEARN.smcf['smcf-09'] = [
  {
    id: 'smcf-09-t01', title: 'REITs: meaning, genesis and the Indian market',
    key: 'A REIT is a trust that pools investors’ money into completed, rent-yielding real estate and passes most of the income through to unit holders; born in the US in 1960 as a tax-transparent vehicle, it came to India through the SEBI (REIT) Regulations, 2014 notified on 26 September 2014, with the first listing — Embassy Office Parks REIT — in April 2019.',
    body: [
      { type: 'p', text: 'For developers and owners of completed assets, a REIT unlocks long-term domestic and foreign capital against issue of units; for investors it offers steady income, transparency and governance standards. Australia followed the US in the early 1970s, and Asian governments legislated for REITs from the late 1990s. India was the 31st country to enact REIT law.' },
      { type: 'p', text: 'SEBI first introduced real estate mutual funds on an AMFI committee’s advice, released draft REIT regulations in 2008 and again in 2013, and notified the final regulations after the 2014 Budget clarified tax treatment. The regulations have nine chapters and seven schedules and are amended frequently by notifications and circulars.' },
      { type: 'casestudy', text: 'Embassy Office Parks REIT, sponsored by Blackstone and Embassy Group, raised about ₹4,750 crore in India’s first REIT IPO in 2019; Mindspace Business Parks REIT (K Raheja Corp and Blackstone) followed in August 2020 with about ₹4,500 crore.', ref: 'cs-01' },
      { type: 'p', text: 'Update: listed REITs now also include Brookfield India Real Estate Trust (2021), Nexus Select Trust (May 2023, India’s first retail-mall REIT) and Knowledge Realty Trust (2025). Of the module’s March 2023 list, IIFL REIT and India Retail REIT were registered but had not listed. SEBI also created a separate framework for Small and Medium REITs (SM REITs) in March 2024 for assets of ₹50–500 crore.' }
    ]
  },
  {
    id: 'smcf-09-t02', title: 'How a REIT works, and REITs versus mutual funds',
    key: 'A REIT is set up as a trust under the Indian Trusts Act, 1882 with the deed registered under the Registration Act, 1908; the sponsor sets it up, an independent SEBI-registered trustee holds the assets for unit holders, and a manager runs the assets, usually through SPVs or a holdco; unlike a mutual fund it holds only real estate, its units trade like shares, and it is governed by the REIT Regulations rather than the Mutual Funds Regulations, 1996.',
    body: [
      { type: 'list', items: [
        'Investors subscribe to units; the REIT invests in income-generating offices, malls, warehouses, hotels and similar property directly or through SPVs and holdcos.',
        'Rental income flows up through the SPVs to the REIT and is distributed to unit holders; units are listed, so investors can exit on the exchange.',
        'Regulatory framework: REIT Regulations, 2014; SEBI guidelines for public issue of REIT units; LODR Regulations (governance norms applied through Regulation 26A); Indian Trusts Act, 1882; Registration Act, 1908; FEMA, 1999; and income-tax law.'
      ] },
      { type: 'h', text: 'REITs versus mutual funds' },
      { type: 'list', items: [
        'Investment: REITs invest directly in real estate (properties or mortgage-backed securities); mutual funds invest across stocks and bonds.',
        'Ticket size: direct real estate needs large sums; REIT units now trade in lots of one unit, and mutual funds accept small amounts.',
        'Diversification: a REIT is concentrated in real estate; a mutual fund can spread across sectors.',
        'Regulation: REIT Regulations, 2014 versus Mutual Funds Regulations, 1996.'
      ] },
      { type: 'p', text: 'SEBI decided in 2025 to classify REIT units as equity-related instruments for mutual fund investment purposes from 1 January 2026, which widens their place in equity schemes and indices.' }
    ]
  },
  {
    id: 'smcf-09-t03', title: 'Key definitions',
    key: 'A completed property is one with an occupancy certificate; an SPV is a company or LLP in which the REIT or holdco holds at least 50%, holding at least 80% of its assets directly in property and not investing in other SPVs; a holdco holds at least 50% of SPVs; NAV is REIT assets less external debt divided by units; “real estate” excludes notified infrastructure but includes hotels, hospitals and convention centres in composite projects and common infrastructure of industrial parks and SEZs.',
    body: [
      { type: 'list', items: [
        'Associate: as under the Companies Act or accounting standards, plus persons controlling or controlled by the person, the promoters of a body corporate and companies with the same promoters, and relatives of an individual.',
        'Change in control: for a listed body corporate, as under the Takeover Regulations; for an unlisted one, s.2(27) of the Companies Act; otherwise any change in legal form, ownership or controlling interest (at least 50% of voting rights).',
        'Follow-on offer: an offer of units of a listed REIT to the public, including an offer for sale.',
        'Rent-generating property: property leased or rented under an agreement. Real estate assets: properties held freehold or leasehold directly or through a holdco or SPV.',
        'Related party: as under the Companies Act or accounting standards, plus parties to the REIT, their promoters, directors and partners.',
        'Sponsor: the person who sets up the REIT and is designated as such in the application, including an inducted sponsor. Sponsor group: the sponsor and entities it controls or that control it; for an individual sponsor, immediate relatives and entities he controls.',
        'FSI: buildable area on a plot as specified by the authority. TDR: development rights granted in lieu of area surrendered or as an incentive.',
        'Valuer: a registered valuer under s.247 of the Companies Act.',
        'Independent director of the manager: a person of integrity and expertise with no sponsor, promoter, material pecuniary, employment, audit-firm, 2%-voting, supplier or major-donee links (within the last three years) to the REIT, its SPVs or the parties to the REIT, and at least 21 years old.'
      ] }
    ]
  },
  {
    id: 'smcf-09-t04', title: 'Registration and eligibility of the parties',
    key: 'No one may act as a REIT without SEBI registration; the trust deed must be registered with REIT activity as its main object, and the sponsor, manager and trustee must be separate; sponsors together need net worth of ₹100 crore (₹20 crore each) and five years’ real estate experience (two completed projects for a developer); the manager needs ₹10 crore net worth and five years’ experience with two key personnel; the trustee must be a SEBI-registered debenture trustee not associated with the sponsor or manager.',
    body: [
      { type: 'list', items: [
        'Sponsor: each sponsor holds at least 5% of units post-initial offer; sponsors together hold at least 15% for three years from listing, and any holding above the minimum for one year. Each sponsor group names at least one sponsor; only group entities holding interests in the assets or SPVs, holding units, or lending their experience may be sponsors.',
        'Manager: net worth (or net tangible assets for an LLP) of at least ₹10 crore; five years’ experience in fund management, advisory, property management or development; at least half the board (or governing board) independent and not directors of another REIT’s manager; an investment management agreement with the trustee.',
        'Trustee: registered under the SEBI (Debenture Trustees) Regulations, 1993, not an associate of the sponsor or manager, with adequate infrastructure and personnel.',
        'Units: no unit holder has superior rights and there is one class of units; subordinate units with inferior rights may be issued only to sponsors and their associates.',
        'SEBI also weighs the description of proposed activities, fit-and-proper status of the REIT and parties under the Intermediaries Regulations, any earlier rejection and any disciplinary action.'
      ] },
      { type: 'p', text: 'SEBI amendments since 2023 require sponsors to retain a minimum unit holding for the life of the REIT after the initial three-year lock-in, allow sponsor groups to be reclassified or declassified with unit holder approval, and give unit holders holding at least 10% the right to nominate a director to the manager’s board. Check the current Regulations 4, 11 and 22.' }
    ]
  },
  {
    id: 'smcf-09-t05', title: 'Initial offer of units',
    key: 'A REIT’s initial offer must be a public issue, made only after SEBI registration and when it owns assets worth at least ₹500 crore, with an offer size of at least ₹250 crore, at least 200 public unit holders and no outside investor holding more than 25%; public float is at least 25% below ₹1,600 crore post-issue capital, ₹400 crore up to ₹4,000 crore and 10% above that, rising to 25% within three years of listing.',
    body: [
      { type: 'list', items: [
        'The ₹500 crore asset value and ₹250 crore offer size may be met any time before allotment under a binding agreement, declared to SEBI and the exchanges and disclosed in the offer document.',
        'Units offered to sponsors, the manager and their related parties or associates do not count towards the public offer.',
        'Later issues may be by follow-on offer, preferential allotment, QIP, rights issue, bonus issue, offer for sale or any SEBI-specified route.',
        'A REIT that does not make its initial offer within three years of registration surrenders its registration (SEBI may extend by one year); it may re-apply later.'
      ] },
      { type: 'example', text: 'A REIT expects post-issue capital of ₹3,000 crore at the offer price. It falls in the ₹1,600–4,000 crore band, so it must offer units worth at least ₹400 crore to the public (about 13.3%), and then raise public holding to 25% within three years of listing. With post-issue capital of ₹1,200 crore it would instead have to offer at least 25% (₹300 crore), which also satisfies the ₹250 crore minimum offer size.' }
    ]
  },
  {
    id: 'smcf-09-t06', title: 'Offer document, subscription and allotment',
    key: 'The draft offer document goes through a merchant banker to SEBI and the designated exchanges at least 30 working days before the final document, with a filing fee of 0.1% (0.05% for rights), is open for comment for 21 days, and may be filed if SEBI gives no observations within 21 working days; the issue opens within a year of observations and at least five working days after filing, stays open up to 30 days, takes ₹10,000–15,000 minimum applications, needs 90% subscription and 200 public applicants, and allots or refunds within 12 working days.',
    body: [
      { type: 'list', items: [
        'Draft and final offer documents carry the lead merchant banker’s due-diligence certificate; SEBI’s comments are incorporated before filing.',
        'Fast-track rights issues need no draft filing with SEBI.',
        'Residents and foreign investors may subscribe, the latter subject to RBI and Government rules; every form carries an abridged offer document with risk factors.',
        'Oversubscription: proportionate allotment rounded to the nearest integer, subject to the minimum subscription; units only in demat form; price by book building or another SEBI-approved method.',
        'Refund to all if subscription does not exceed 90% of the fresh issue or if fewer than 200 public subscribers apply; refund of oversubscription beyond the retention disclosed (retention cannot exceed 25% of the issue size and cannot be used for general purposes).',
        'Delay in allotment, listing or refund: the manager pays 15% interest a year, not recoverable from the REIT as fees.',
        'Offer for sale: units held for at least one year before filing the draft offer document (holding of the underlying SPV or holdco shares counts).',
        'General purposes: not more than 10% of the amount raised.',
        'Advertisements must not mislead or go beyond the offer document, and must show risk factors as prominently as highlights.'
      ] }
    ]
  },
  {
    id: 'smcf-09-t07', title: 'Public issue guidelines: allocation, anchors and bidding',
    key: 'Under SEBI’s December 2016 guidelines institutional investors get not more than 75% of a REIT public issue and others at least 25%; up to 60% of the institutional portion may go to anchor investors applying for at least ₹10 crore, allocated discretionarily a day before opening (at least two anchors up to ₹250 crore, five above) and locked in for 30 days; bidding is ASBA-only on exchange platforms, the price band is announced two working days ahead, there is no differential pricing, and a security deposit of 0.5% of the public offer or ₹5 crore, whichever is lower, is kept with the exchange.',
    body: [
      { type: 'list', items: [
        'Pre-issue advertisement on the websites of the sponsor, manager and exchanges (newspapers optional).',
        'Anchor allocation and price disclosed on the exchange, sponsor, manager and merchant banker websites; anchors pay any difference within two days if the final price is higher.',
        'Merchant bankers and their associates cannot bid as anchors, except associated mutual funds, insurers, pension funds, AIFs and non-Category III FPIs.',
        'Issue opens at least five working days after filing the final offer document; open three to thirty days; a price-band revision extends bidding by at least one working day, within the 30-day limit, and the band may be revised at most twice.',
        'Bidding terminals show demand and bid prices, updated at least every 30 minutes; institutional bidding may close a day early if all categories have three days; bids cannot be withdrawn or lowered; institutional bidders’ identities (other than anchors) are not made public.',
        'Allotment: proportionate within categories (other than anchors), with spill-over of unsubscribed portions.',
        'No public issue if the REIT, a party to it, or their promoters or directors are debarred by SEBI or on the RBI wilful-defaulter list; the manager appoints a compliance officer.'
      ] }
    ]
  },
  {
    id: 'smcf-09-t08', title: 'Listing, trading and delisting of units',
    key: 'REIT units must be listed on a nationwide exchange after the initial offer (within six working days of closure under the April 2022 circular), trade in lots of one unit, and are redeemed only by buy-back or on delisting; pre-IPO non-sponsor holders are locked in for a year; the manager must apply to delist if public holding falls short, if no assets remain for six months, on SEBI’s or the exchange’s direction, or with unit holder approval.',
    body: [
      { type: 'list', items: [
        'Listing per the listing agreement with the designated exchange; if listing permission is refused or SEBI’s observation letter withdrawn, subscription money is refunded immediately with 15% interest from allotment.',
        'Trading, clearing and settlement under exchange bye-laws.',
        'Breach of minimum public holding: the trustee may give the manager six months to fix it, failing which the manager applies to delist.',
        'Delisting grounds also include sponsor or trustee requests approved by unit holders and applications by unit holders; SEBI may instead give more time, reject the application or act for violations.',
        'SEBI may require winding up and sale of assets to redeem units; after delisting the REIT surrenders registration, but it and its parties remain liable for past acts.'
      ] },
      { type: 'p', text: 'SEBI has since cut REIT and InvIT listing timelines further in line with T+3 for equity issues; check the current master circular for the exact number of days.' }
    ]
  },
  {
    id: 'smcf-09-t09', title: 'Investment conditions',
    key: 'A REIT may invest only in Indian holdcos, SPVs, properties, securities or TDR as its offer document states — never in vacant or agricultural land (except land contiguous to an existing staged project), other REITs’ units, or mortgages other than mortgage-backed securities; at least 80% of asset value must be in completed, rent- or income-generating properties and at least 51% of consolidated revenue must come from renting or leasing.',
    body: [
      { type: 'h', text: 'Up to 20% may be invested in' },
      { type: 'list', items: [
        'Under-construction properties (held three years after completion), including extensions of existing income-generating properties, and completed but not yet rent-generating properties (held three years from purchase).',
        'Listed or unlisted debt of real estate companies (not the REIT’s own holdcos or SPVs); mortgage-backed securities.',
        'Listed or unlisted equity of companies earning at least 75% of operating income from real estate.',
        'Government securities, money-market instruments and cash equivalents; unutilised FSI and TDR for projects where it has already invested.'
      ] },
      { type: 'h', text: 'SPVs and holdcos' },
      { type: 'list', items: [
        'The REIT holds a controlling interest and at least 50% of an SPV; through a holdco, its ultimate interest in an SPV must be at least 26%.',
        'Other shareholders or partners may not exercise rights that stop REIT compliance; the agreement provides for dispute resolution and the REIT Regulations prevail.',
        'The manager, with the trustee, appoints nominee directors in proportion to the holding and ensures the REIT votes at every SPV or holdco meeting.',
        'Only the portion of a holdco or SPV’s direct investment in completed properties counts towards the 80%.'
      ] },
      { type: 'h', text: 'Other conditions' },
      { type: 'list', items: [
        'Compliance tested at the offer document, half-yearly and on each acquisition; a breach due to market movements, tenant changes, lease expiry or sales must be cured within six months (extendable by six months with unit holder approval).',
        'Completed rent-generating property held for at least three years from purchase; sales of property or SPV interests above 10% of asset value in a year need unit holder approval.',
        'No lending except to its own holdcos and SPVs (investment in debt securities is not lending); no schemes under a REIT.',
        'For leasehold property, the manager weighs the remaining lease term and lease profile; co-investors get no better terms, no rights that block compliance, and the REIT gets at least pro-rata distributions.'
      ] }
    ]
  },
  {
    id: 'smcf-09-t10', title: 'Valuation and distribution policy',
    key: 'A REIT must have its assets fully valued yearly and updated half-yearly by a registered valuer and declare NAV within 15 days; SPVs distribute at least 90% of net distributable cash flows to the REIT or holdco, a holdco passes on 100% of SPV cash and 90% of its own, and the REIT distributes at least 90% of its net distributable cash flows to unit holders at least every six months, paid within 15 days of declaration or with 15% interest from the manager.',
    body: [
      { type: 'list', items: [
        'Sale proceeds: no distribution needed if reinvested in another property; if not reinvested within one year, at least 90% must be distributed.',
        'Unclaimed or unpaid distributions go to SEBI’s Investor Protection and Education Fund.',
        'Interest for late distribution is borne by the manager and not recovered from the REIT.'
      ] },
      { type: 'example', text: 'A REIT holds 100% of SPV A (net distributable cash flow ₹200 crore) and 60% of SPV B (₹100 crore). SPV A must pass at least ₹180 crore to the REIT and SPV B at least 90% of ₹100 crore, of which the REIT’s 60% share is ₹54 crore. If the REIT’s own net distributable cash flow after expenses is ₹230 crore, it must distribute at least ₹207 crore to unit holders, declared at least every six months and paid within 15 days of each declaration.' }
    ]
  },
  {
    id: 'smcf-09-t11', title: 'Borrowing, deferred payments and debt securities',
    key: 'Consolidated borrowings and deferred payments of the REIT, holdcos and SPVs, net of cash and cash equivalents, must never exceed 49% of REIT asset value (tenant security deposits excluded); once they pass 25%, every further borrowing needs a credit rating from a SEBI-registered agency and unit holder approval; a listed REIT may issue listed debt securities.',
    body: [
      { type: 'list', items: [
        'Overnight mutual fund investments count as cash equivalents; cash and cash equivalents are excluded from asset value for the test.',
        'A breach due to market movements must be reported to the trustee and cured within six months.',
        'SEBI issued guidelines for debt securities by REITs and InvITs on 13 April 2018; these are now in the NCS framework and the REIT master circular.'
      ] },
      { type: 'example', text: 'A REIT has assets of ₹10,000 crore (excluding cash), borrowings of ₹3,200 crore and cash of ₹400 crore. Net borrowing is ₹2,800 crore, or 28% of assets. It is within the 49% cap, but because it exceeds 25%, any further borrowing needs a credit rating and approval of unit holders by simple majority of votes cast.' },
      { type: 'draft', title: 'Resolution of unit holders approving further borrowing', lines: [
        '^RESOLUTION OF THE UNIT HOLDERS OF {{Name}} REIT',
        '“RESOLVED THAT pursuant to Regulation 20 and other applicable provisions of the SEBI (Real Estate Investment Trusts) Regulations, 2014 and the circulars issued thereunder, approval of the unit holders be and is hereby accorded to {{Name of Manager}}, acting as manager of the REIT, to borrow, [[whether at the level of the REIT, its holding company or special purpose vehicles]], such sums as may be required from time to time, provided that the aggregate consolidated borrowings and deferred payments, net of cash and cash equivalents, shall not exceed {{percentage}} per cent of the value of the REIT assets [[and in no case 49 per cent]].',
        'RESOLVED FURTHER THAT [[the REIT has obtained a credit rating of {{rating}} from {{credit rating agency}}, a credit rating agency registered with SEBI]], and the Manager be and is hereby authorised to negotiate and finalise the terms of such borrowings and to do all acts necessary to give effect to this resolution.”',
        '>For {{Name of Manager}}',
        '>(acting as Manager to {{Name}} REIT)',
        '>{{Name}}',
        '>Compliance Officer'
      ] }
    ]
  },
  {
    id: 'smcf-09-t12', title: 'Rights and meetings of unit holders',
    key: 'Unit holders are entitled to distributions as per the offer document and vote on 21 days’ notice (postal ballot and e-voting allowed), with related parties excluded; an annual meeting is held within 120 days of year end and not more than 15 months apart; ordinary matters need more votes for than against, special matters such as changing the manager, investment strategy or fees, or delisting need votes for at least 1.5 times those against, and change of sponsor or control needs 75% by value of unrelated unit holders.',
    body: [
      { type: 'list', items: [
        'The manager conducts meetings under the trustee’s oversight; the trustee runs meetings on the manager’s removal or change of control, and stays out of meetings about changing the trustee.',
        'Annual meeting business: annual accounts and performance, auditor and fees, valuation reports, appointment of valuer.',
        'Simple majority (for > against): approvals under investment conditions, related-party transactions and valuation; transactions (other than borrowing) worth 25% or more of assets; borrowing beyond limits; further issues of units; extending the compliance period to a year; declassifying a sponsor; other material matters.',
        'Special majority (for at least 1.5 × against): change or removal of the manager or change in its control; material change in strategy or management fees; sponsor or manager seeking delisting; matters outside the ordinary course; matters raised by unit holders, such as removing the manager, auditor or valuer, delisting, or changing a trustee acting against their interest.',
        'Unit holder requisition: at least 25% by value (excluding related parties) apply to the trustee; for changing the trustee, at least 60% by value apply to the manager.',
        'Acquisition above 25% of units by anyone other than sponsors and their related parties needs approval of 75% by value of unrelated unit holders; failing that, the acquirer gives dissenting holders an exit.',
        'Change in sponsor or control of the sponsor: prior 75% approval; otherwise the incoming sponsor (or the sponsor whose control changes) offers dissenting holders an exit. If public holders fall below 200 as a result, the trustee may give the manager a year to fix it before delisting.'
      ] }
    ]
  },
  {
    id: 'smcf-09-t13', title: 'Disclosures and governance norms',
    key: 'The manager files an annual report within three months of year end and a half-yearly report within 45 days of 30 September, and promptly discloses price-sensitive events such as acquisitions or disposals above 5% of asset value, borrowing that pushes the year’s additions above 5%, new issues, rating changes and legal proceedings; LODR governance norms apply through Regulation 26A, read with the manager as the listed entity, and its board must have at least six directors including a woman independent director.',
    body: [
      { type: 'list', items: [
        'Offer document disclosures as in Schedule II; annual and half-yearly report contents as in Schedule IV.',
        'Other event disclosures: matters needing unit holder approval, notices and results of meetings, breaches of the Regulations, and any material issue the manager or trustee thinks fit.',
        'LODR read-across: promoters → parties to the REIT; listed entity → manager; company secretary → compliance officer; board → manager’s board; subsidiary → holdco or SPV.',
        'Manager’s board quorum: one-third or three directors, whichever is higher, including one independent director (video attendance counts); quarterly review of compliance reports; minimum information placed before it; CEO, CFO and compliance officer certify compliance; the board states its recommendation in notices for special-majority items.',
        'Vigil mechanism and whistle-blower policy with direct access to the audit committee chair; an independent service provider may run it, reporting to the audit committee, which reviews it.',
        'Secretarial compliance report from a practising company secretary within 60 days of year end, annexed to the annual report; quarterly governance compliance report within 21 days of quarter end, signed by the compliance officer or CEO.',
        'Contraventions attract action under the SEBI Act, the REIT Regulations and the Intermediaries Regulations.'
      ] }
    ]
  },
  {
    id: 'smcf-09-t14', title: 'Strategic investors and regulatory sandbox relaxation',
    key: 'Under SEBI’s circular of 18 January 2018, strategic investors — infrastructure finance NBFCs, scheduled banks, multilateral and bilateral institutions, systemically important NBFCs, FPIs, insurers and mutual funds — may together commit at least 5% of a REIT’s offer size through a unit subscription agreement at not less than the public issue price, with a 180-day lock-in; SEBI may also exempt persons from the Regulations for up to 12 months to test innovations in a regulatory sandbox.',
    body: [
      { type: 'list', items: [
        'Holding bands in the module: strategic investors 5–25%; public (other than strategic investors and sponsors) at least 25%; sponsors 5–70%.',
        'Subscription money is kept in a separate account until the public issue opens.',
        'Units are locked in for 180 days from listing.',
        'A regulatory sandbox is a live testing environment where new products, processes, services or business models are offered to a limited set of eligible customers for a set period, subject to SEBI’s conditions, including continuous ones.'
      ] },
      { type: 'p', text: 'Why REITs attract investors: regular distributions of at least 90% of cash flows, exposure to institutional-grade commercial property with small tickets, listing and liquidity, independent trustees and valuation, and governance norms modelled on listed companies.' }
    ]
  }
];
LEARN.smcf['smcf-09'].cases = {
  'cs-01': { title: 'Embassy Office Parks REIT and Mindspace Business Parks REIT', citation: 'Initial public offers, 2019 and 2020', text: 'Embassy Office Parks REIT was a platform jointly owned by Blackstone and the Bengaluru developer Embassy Property Developments. Its portfolio of seven office parks and four office buildings was offered with an initial distribution yield of about 8.25%, and its IPO in 2019 raised about ₹4,750 crore. It became India’s first listed REIT, and its unit price rose about 34% in its first six months.\nMindspace Business Parks REIT, sponsored by K Raheja Corp with Blackstone, filed its draft offer document on 31 December 2019 and completed its IPO in August 2020, raising about ₹4,500 crore.\nThe two listings showed that Indian office assets leased to multinational tenants could be packaged into listed, income-distributing vehicles, and opened the way for later REITs, including the retail-mall REIT Nexus Select Trust in 2023.' }
};

/* ───────────── Chapter 10 · Infrastructure Investment Trust ───────────── */
LEARN.smcf['smcf-10'] = [
  {
    id: 'smcf-10-t01', title: 'InvITs: meaning, purpose and benefits',
    key: 'An Infrastructure Investment Trust is a collective investment vehicle, set up as a trust under the Indian Trusts Act, 1882 and registered with SEBI under the InvIT Regulations, 2014 (notified 26 September 2014), that pools money from individuals and institutions into income-generating infrastructure such as roads, power transmission, pipelines, telecom towers and renewables, and distributes most of the cash flow as returns.',
    body: [
      { type: 'p', text: 'Infrastructure projects take years to produce steady cash while developers keep paying interest on construction loans. By moving operating assets into an InvIT, a developer recycles capital into new projects, and long-term investors such as pension funds and insurers get stable, regulated yields. The Government amended tax law to give InvITs pass-through status, which made the structure workable.' },
      { type: 'p', text: 'In trust terms, the sponsor is the author of the trust, the trustee owns the assets, and the unit holders are the beneficiaries named in the trust deed. A project manager executes the projects under the investment manager’s oversight, and the trustee ensures that the InvIT, investment manager and project manager comply with SEBI law.' },
      { type: 'list', items: [
        'Long-term financing option for existing infrastructure projects.',
        'Frees developer capital for reinvestment in new projects.',
        'Low-risk investments that attract insurance and pension funds.',
        'Lets retail investors own a share of diversified infrastructure assets.',
        'Brings higher governance standards to infrastructure development and management.',
        'Growth potential for investors.'
      ] },
      { type: 'casestudy', text: 'IRB InvIT Fund and India Grid Trust listed in 2017 as India’s first InvITs; POWERGRID InvIT (2021) was the first public InvIT sponsored by a central public sector enterprise, and NHAI’s National Highways Infra Trust monetised toll roads through a privately placed InvIT.', ref: 'cs-01' }
    ]
  },
  {
    id: 'smcf-10-t02', title: 'InvIT units versus traditional investments, and REITs versus InvITs',
    key: 'InvIT units trade in one-unit lots for public issues, are freely transferable and professionally managed, and must distribute at least 90% of cash flows, whereas direct infrastructure investment needs very large sums and is illiquid; InvITs differ from REITs in their assets (roads, power, pipelines versus offices and malls), growth drivers (acquisitions and concessions versus development and leasing) and risk (usage, tariff and regulatory risk versus long leases).',
    body: [
      { type: 'h', text: 'InvIT units, direct investment and infrastructure shares' },
      { type: 'list', items: [
        'Ticket size: one unit for public InvITs; direct project investment rarely below ₹1 crore; one share for listed equity.',
        'Liquidity: InvIT units and shares are listed and freely transferable; direct investment is illiquid and opaque, with asset-management hassles and transaction costs.',
        'Returns: InvITs give capital appreciation plus mandatory 90% distributions; direct investment depends on a timely, profitable exit; shares give appreciation and discretionary dividends.',
        'Tax: investors must check whether they receive dividend, interest or rent, since each is taxed differently.'
      ] },
      { type: 'h', text: 'REITs versus InvITs' },
      { type: 'list', items: [
        'Assets: REITs own income-generating real estate (offices, malls, warehouses, healthcare buildings); InvITs own infrastructure such as roads, highways and transmission lines.',
        'Growth: REITs grow by redevelopment, acquisitions and new construction; InvITs mainly by acquiring assets and concessions.',
        'Income stability: REIT income is steadier because of long rental contracts; InvIT income depends on usage (traffic, power flows) and tariff scalability, so it is less certain.',
        'Risk: REITs are better insulated from regulatory and political risk; infrastructure reacts to policy and political interference.'
      ] }
    ]
  },
  {
    id: 'smcf-10-t03', title: 'Parties to an InvIT and the sponsor versus a promoter',
    key: 'The parties to an InvIT are the sponsor (a company, LLP or body corporate — never an individual — that sets up the trust and transfers the initial assets), the investment manager (runs the InvIT and takes investment decisions), the project manager (executes and operates projects) and the trustee (a SEBI-registered debenture trustee holding assets for unit holders); a sponsor is the author of the trust with lock-in duties, unlike a company promoter, who is defined by control.',
    body: [
      { type: 'list', items: [
        'Sponsor: sets up the InvIT, appoints the trustee, holds the minimum units, and for PPP projects may act through the project SPV.',
        'Investment manager: body corporate or LLP managing operations and investment decisions, ensuring clear title and valid contracts.',
        'Project manager: executes projects and meets milestones under the project documents or concession agreement; for under-construction projects, ensures progress, approvals and related matters.',
        'Trustee: independent SEBI-registered debenture trustee; ensures the investment manager pays distributions on time.',
        'Others: compliance officer, lead member (of a PPP concessionaire SPV), custodian (SEBI Custodian Regulations, 1996), merchant banker, auditor, valuer, SPVs and unit holders.'
      ] },
      { type: 'p', text: 'A sponsor transfers or undertakes to transfer the initial asset portfolio and carries out the formation transactions, and must lock in its minimum unit holding (15% of outstanding units under the current rules) for three years and any additional holding for one year. A promoter, by contrast, is a person who controls an issuer’s affairs or on whose advice the board is accustomed to act; financial institutions, banks, funds and insurers holding 20% or more are not promoters merely for that reason.' },
      { type: 'p', text: 'Since September 2020 SEBI has allowed units of InvITs and REITs from permissible jurisdictions (the US, Japan, South Korea, UK, France, Germany and Canada exchanges listed by SEBI) to be listed and traded on stock exchanges in International Financial Services Centres, in currencies other than the rupee.' }
    ]
  },
  {
    id: 'smcf-10-t04', title: 'Key definitions under the InvIT Regulations',
    key: 'A completed and revenue-generating project has reached its commercial operations date, has all approvals and has earned operating revenue for at least a year; a pre-COD project has not reached COD but is at least 50% built (certified by an independent engineer) or has spent at least 50% of its capital cost; an InvIT’s holdco and SPVs need a controlling interest and at least 51% ownership, and an SPV must hold at least 90% of its assets directly in infrastructure.',
    body: [
      { type: 'list', items: [
        'Eligible infrastructure project: for PPP projects, a completed and revenue-generating project, a post-COD project without a year’s revenue, or a pre-COD project; for non-PPP projects, one that has all approvals to begin construction.',
        'Under-construction project: one that has not reached COD, or has reached it without a year of revenue.',
        'Infrastructure: the sub-sectors in the Finance Ministry’s harmonised list of 7 October 2013, as amended.',
        'Concession agreement and concessioning authority: the agreement with, and the public authority granting, a PPP concession; infrastructure developer means the lead member of the concessionaire SPV.',
        'PPP project: a project between a public concessioning authority and a private SPV concessionaire selected by open competitive bidding or under an MoU with the authorities.',
        'Institutional investor: a QIB, or a family trust, systemically important NBFC or SEBI intermediary with net worth above ₹500 crore.',
        'Parties to the InvIT: sponsor, investment manager, project manager and trustee. Related parties include them and their promoters, directors and partners.',
        'Inducted sponsor: a company, LLP or body corporate inducted as a sponsor under Regulation 22(7).',
        'Value of InvIT assets: as assessed by the valuer, covering infrastructure and other assets held directly or through holdcos and SPVs.',
        'Independent director of the investment manager, change in control and senior management are defined as for REITs.'
      ] },
      { type: 'p', text: 'Where a concession agreement bars the InvIT from holding 51% of a PPP SPV, the ownership condition gives way to the concession terms.' }
    ]
  },
  {
    id: 'smcf-10-t05', title: 'Registration and eligibility',
    key: 'No one may act as an InvIT without SEBI registration, applied for by the sponsor on behalf of a trust whose registered deed has InvIT activity as its main object; the sponsor needs net worth of ₹100 crore (net tangible assets for an LLP), five years’ infrastructure experience and two completed projects; the investment manager needs ₹10 crore net worth, five years’ experience (or 30 years combined among its people), two key personnel and a sub-sector specialist, a half-independent board and an office in India.',
    body: [
      { type: 'list', items: [
        'Investment manager: independent directors not on the board of another InvIT’s manager; an investment management agreement with the trustee setting out its duties.',
        'Project manager: identified and to be appointed under a project implementation or management agreement filed with the draft offer document or placement memorandum.',
        'Trustee: SEBI-registered, not an associate of the sponsor or investment manager, with adequate infrastructure and personnel, holding the assets in trust for unit holders.',
        'One class of units with equal rights; subordinate units with inferior rights only for sponsors and associates.',
        'SEBI also considers the proposed activities, fit-and-proper status, earlier rejections and disciplinary actions.'
      ] },
      { type: 'p', text: 'The module says “net intangible assets” of ₹100 crore and ₹10 crore for an LLP; the Regulations mean net tangible assets.' }
    ]
  },
  {
    id: 'smcf-10-t06', title: 'Offer of units: thresholds and private placement',
    key: 'An InvIT’s initial offer needs SEBI registration, assets of at least ₹500 crore and an offer of at least ₹250 crore, with a minimum public offer of 25%, ₹400 crore or 10% depending on post-issue capital and 25% public holding within three years; a privately placed InvIT raises money only from institutional investors and bodies corporate through a placement memorandum, with a minimum investment of ₹1 crore (₹25 crore if 80% of assets are completed and revenue-generating) from 5 to 1,000 investors.',
    body: [
      { type: 'list', items: [
        'Asset value and offer size may be met before allotment under a binding agreement, declared to SEBI and the exchanges and disclosed.',
        'Units offered to the sponsor, investment manager, project manager or their related parties and associates do not count towards the public offer.',
        'Private placement: placement memorandum filed with SEBI at least five days before opening, and opening within three months of in-principle listing approval; final placement memorandum filed within ten working days of listing.',
        'No investor other than sponsors and their related parties may take more than 25% of the units in the initial offer (the module’s private-placement text says “not less than 25%” — a misprint).',
        'An InvIT that makes no offer (public or private) within three years of registration surrenders registration (SEBI may extend by a year).'
      ] },
      { type: 'p', text: 'SEBI has since revised the private-placement framework, including allowing privately placed unlisted InvITs and lowering minimum investment and trading lots for privately placed InvITs; check the current Regulation 14 and master circular for the figures.' }
    ]
  },
  {
    id: 'smcf-10-t07', title: 'Public issue of units',
    key: 'A public InvIT raises money by an IPO and later by follow-on offers, preferential allotment, QIP, rights or bonus issues or offers for sale; the draft offer document is filed at least 30 working days before the final one and open for 21 days’ comment, the issue opens within a year of observations, stays open up to 30 days, takes ₹10,000–15,000 minimum applications and must reach 90% subscription, with allotment or refund within 12 working days and 15% interest for delay.',
    body: [
      { type: 'list', items: [
        'If SEBI issues no observations within 21 working days of a satisfactory reply from the merchant banker or manager, the InvIT may file the offer document; it is filed with the exchanges and SEBI at least five working days before opening.',
        'Due-diligence certificate by the lead merchant banker on the draft and final documents; abridged offer document with risk factors on each form.',
        'Resident and foreign investors may subscribe (foreign investment subject to RBI and Government rules); units in demat only; price by book building or as SEBI allows; proportionate allotment on oversubscription.',
        'Refund: to all if subscription is below 90% of the fresh issue or if public subscribers are too few (the module gives 20 for InvITs, against 200 for REITs); oversubscription beyond the disclosed retention (at most 25% of the issue, not for general purposes) is refunded.',
        'General purposes capped at 10% of the amount raised.',
        'Guidelines of 11 May 2016: institutional investors not more than 75%, others at least 25%; up to 60% of the institutional portion to anchors (minimum ₹10 crore each, at least two up to ₹250 crore, five above, allocated the day before opening); anchors pay any upward price difference within two days.',
        'Anchor lock-in: 30 days, but one year for strategic investors investing as anchors. Merchant bankers and their related persons cannot bid as anchors, except mutual funds, insurers and pension funds.',
        'Security deposit of 0.5% of the public offer or ₹5 crore, whichever is lower; opening at least five working days after filing; open three to thirty days, extended by at least a day on price-band revision; price band announced two working days ahead; no differential pricing; ASBA-only electronic bidding; bids cannot be withdrawn or lowered; QIB bidding may close a day early.',
        'No public issue if the InvIT, its sponsor, investment manager or trustee is debarred or on the RBI wilful-defaulter list; a compliance officer is appointed.'
      ] }
    ]
  },
  {
    id: 'smcf-10-t08', title: 'Preferential issue of units',
    key: 'A listed InvIT may make a preferential issue only to institutional investors, under a unit holders’ resolution, with units of the same class listed for at least six months, to between 2 and 1,000 investors a year, at not less than the two-week average of weekly high and low closing prices before the relevant date (the date the manager’s board decides to open the issue); allotment is completed within 12 days and allottees may not sell for a year except on an exchange.',
    body: [
      { type: 'list', items: [
        'Issue completed within 12 months of the unit holders’ resolution; units in demat form only; same minimum subscription and trading lot as the initial offer.',
        'Placement document with prescribed disclosures, serially numbered, circulated only to select investors, filed with the exchange with a merchant banker’s or auditor’s compliance certificate, and hosted on the exchange and InvIT websites with a disclaimer that no public offer is made.',
        'No partly paid units; price adjusted for rights issues or similar events.',
        'No allotment to parties to the InvIT or their related parties, except to the sponsor to meet its minimum holding; mutual funds, insurers and pension funds are not treated as related parties.',
        'Bids cannot be withdrawn after closure.'
      ] },
      { type: 'draft', title: 'Board resolution of the investment manager to open a preferential issue', lines: [
        '^EXTRACT OF THE MINUTES OF THE MEETING OF THE BOARD OF DIRECTORS OF {{Name of Investment Manager}} HELD ON {{date}}',
        '“RESOLVED THAT pursuant to the SEBI (Infrastructure Investment Trusts) Regulations, 2014, the guidelines for preferential issue of units issued thereunder and the approval of the unit holders of {{Name}} InvIT obtained on {{date}}, the Board, acting as investment manager of the InvIT, hereby decides to open the preferential issue of up to {{number}} units [[to institutional investors as defined in the InvIT Regulations]], and this date shall be the relevant date for the purpose of pricing.',
        'RESOLVED FURTHER THAT the issue price shall be ₹{{price}} per unit, [[being not less than the average of the weekly high and low of the closing prices of the units on the stock exchange with the highest trading volume during the two weeks preceding the relevant date]].',
        'RESOLVED FURTHER THAT the placement document be circulated only to the identified investors, that allotment be completed within 12 days, and that {{Name}}, Compliance Officer, be authorised to apply to the stock exchanges for in-principle approval and listing and to do all acts incidental thereto.”',
        '>Certified true copy',
        '>For {{Name of Investment Manager}}',
        '>{{Name}}',
        '>Compliance Officer'
      ] }
    ]
  },
  {
    id: 'smcf-10-t09', title: 'Listing, trading and delisting of units',
    key: 'All InvIT units, public or privately placed, must be listed (unless the initial offer fails its minimum subscription or subscriber count): public units within 12 working days of closure (the module’s figure) in one-unit lots, privately placed units within 30 working days of allotment in lots of ₹1 crore (₹2 crore if 80% of assets are completed and revenue-generating); at all times there must be at least 20 public unit holders (five for a privately placed InvIT), and the manager must apply to delist if public holding or unit holder numbers fall short, assets run out, or regulators or unit holders require it.',
    body: [
      { type: 'list', items: [
        'Refused listing or withdrawn observation letter: refund immediately with 15% interest from allotment.',
        'Units redeemed only through buy-back or delisting; non-sponsor pre-IPO holders locked in for one year from listing.',
        'Delisting triggers: public holding or unit holder numbers below limits (the trustee may give six months to fix it), no assets for six months with no plan to invest (extendable by six months with unit holder approval), SEBI or exchange direction, trustee and investment manager request approved by unit holders, or unit holder application. For PPP projects, delisting is subject to the concession agreement.',
        'SEBI may approve, reject, give more time or act for violations; after delisting the InvIT surrenders registration but its parties stay liable for past acts.'
      ] },
      { type: 'p', text: 'SEBI has since shortened listing timelines for public REIT and InvIT issues in line with the T+3 regime for equity; check the current master circular.' }
    ]
  },
  {
    id: 'smcf-10-t10', title: 'Investment conditions',
    key: 'An InvIT invests only in Indian holdcos, SPVs, infrastructure projects or securities per its offer document, must use a holdco or SPV for PPP projects, and must place at least 80% of asset value in completed and revenue-generating projects; not more than 20% may go into under-construction projects (capped at 10%), infrastructure debt, listed infrastructure equity (80% of income from infrastructure), government securities, money-market instruments, liquid funds or cash.',
    body: [
      { type: 'list', items: [
        'Through SPVs: no other shareholder may exercise rights that block compliance (an agreement to that effect, with dispute resolution, signed before investing; the Regulations prevail); the investment manager, with the trustee, appoints a majority of the SPV board and ensures the InvIT votes at every meeting.',
        'Through holdcos: the InvIT’s ultimate interest in each SPV must be at least 26%, with the same blocking-rights, board-majority and voting conditions.',
        'Only the portion of a holdco or SPV’s direct investment in completed projects counts towards the 80%; completed phases of staged projects count, the rest falls in the 20%.',
        'A breach must be cured within six months, extendable to one year with unit holder approval; conditions apply from the offer document onwards.',
        'Infrastructure assets held for at least three years from purchase (not for securities of non-SPV infrastructure companies).',
        'No investment in other InvITs’ units; no lending except to its own holdcos and SPVs (debt securities are not lending); no schemes under an InvIT.',
        'Co-investors get no better terms or blocking rights, and the InvIT is entitled to at least pro-rata distributions.'
      ] },
      { type: 'p', text: 'Compared with REITs: InvIT SPVs and holdcos need 51% (REITs 50%), SPVs must hold 90% of assets in infrastructure (REITs 80% in property), and InvIT managers must appoint a board majority (REIT managers appoint in proportion to the holding).' }
    ]
  },
  {
    id: 'smcf-10-t11', title: 'Distribution policy and borrowing',
    key: 'SPVs must distribute at least 90% of net distributable cash flows to the InvIT or holdco, a holdco passes on all SPV cash and 90% of its own, and the InvIT distributes at least 90% to unit holders — at least every six months for public InvITs and yearly for private ones — within 15 days of declaration, or the investment manager pays 15% interest; consolidated borrowing net of cash is capped at 49% of asset value (up to 70% with an AAA rating, a distribution track record and 75% unit holder approval).',
    body: [
      { type: 'list', items: [
        'Sale proceeds need not be distributed if reinvested in another infrastructure asset; if not reinvested within a year, they must be distributed.',
        'Unclaimed distributions go to SEBI’s Investor Protection and Education Fund; late-payment interest is borne by the manager, not the InvIT.',
        'Borrowing above 25% of asset value needs a credit rating and unit holder approval; the module notes that borrowing up to the higher limit in Regulation 20(3)(b) needs approval of 75% of unit holders by value.'
      ] },
      { type: 'p', text: 'The 70% limit was introduced in 2019 for InvITs with a AAA rating, at least six continuous distributions and borrowing used for acquiring or developing infrastructure; SEBI has refined these conditions since, so check the current Regulation 20.' },
      { type: 'example', text: 'An InvIT owns 100% of a road SPV that generates net distributable cash flow of ₹300 crore. The SPV must pass at least ₹270 crore to the InvIT. If the InvIT’s own net distributable cash flow, after interest and trust expenses, is ₹250 crore, it must distribute at least ₹225 crore to unit holders, declared at least every six months and paid within 15 days of each declaration; distributions may be part interest, part dividend and part repayment of SPV debt, each taxed differently in investors’ hands.' }
    ]
  },
  {
    id: 'smcf-10-t12', title: 'Rights and meetings of unit holders',
    key: 'InvIT unit holders receive distributions, periodic disclosures and votes on acquisitions, borrowing, related-party deals and changes of manager or sponsor; meetings need 21 days’ notice, related parties cannot vote, the annual meeting is held within 120 days of year end, ordinary matters pass by more votes for than against, special matters need votes for at least 1.5 times those against, and a change of sponsor or of its control needs 75% by value of unrelated unit holders with an exit for dissenters.',
    body: [
      { type: 'list', items: [
        'Investment manager runs meetings under the trustee’s oversight; the trustee runs meetings on the manager’s removal or change of control and stays out of meetings on changing the trustee; postal ballot and e-voting allowed.',
        'Annual meeting: accounts and performance, auditor and fees, valuation reports, appointment of valuer.',
        'Simple majority: approvals on investment conditions, related-party transactions and valuation; non-borrowing transactions of 25% or more of assets; borrowing within the specified limits; further issues of units; extending the compliance period to one year; declassifying a sponsor; other material matters.',
        'Special majority (1.5 times): change or removal of the investment manager or change in its control; material change in strategy or fees; delisting sought by the trustee or manager; matters outside the ordinary course; matters raised by unit holders (removing the manager, auditor or valuer, delisting, acts detrimental to them, changing the trustee).',
        'Acquisition of units beyond the regulatory threshold by a person other than sponsors needs 75% approval of unrelated unit holders, failing which dissenters get an exit (the module gives the threshold as 75% for InvITs, against 25% for REITs).'
      ] }
    ]
  },
  {
    id: 'smcf-10-t13', title: 'Maintenance of records',
    key: 'The investment manager keeps records of investments and divestments with their rationale, agreements, appointments, insurance, the investment management agreement, issue and listing documents, distributions, reports and disclosures, valuation reports, accounts, audit reports, board papers and unit holder grievances; the trustee keeps the registration certificate, trust deed, registration application, asset titles (copies where originals are with lenders), meeting notices, minutes and disclosures; electronic records that must be signed are digitally signed.',
    body: [
      { type: 'list', items: [
        'Investment manager’s records include insurance policies for infrastructure assets, placement memorandum and offer documents, in-principle approvals, listing agreement, subscription and allotment details, annual and half-yearly reports, valuation methodology, books of accounts and financial statements, reports placed before its board, and correspondence with unit holders and SEBI.',
        'Trustee’s records include notices and agendas sent to unit holders, minutes and resolutions, periodical reports received from the investment manager, and disclosures made to SEBI, unit holders and exchanges.',
        'The investment manager submits valuation reports to the exchanges within 15 days of receiving them.'
      ] }
    ]
  },
  {
    id: 'smcf-10-t14', title: 'Governance norms and minimum information for the manager’s board',
    key: 'LODR governance norms apply to InvITs through Regulation 26G, read with the investment manager as the listed entity and its board as the board; the board needs at least six directors including a woman independent director, a quorum of one-third or three (with one independent director), quarterly compliance reviews, a vigil mechanism, a secretarial compliance report within 60 days of year end and a quarterly governance report within 21 days, and must receive minimum information such as budgets, results, committee minutes, material notices, accidents, defaults and material sales.',
    body: [
      { type: 'list', items: [
        'Read-across: promoters → parties to the InvIT; listed entity → InvIT or its investment manager; company secretary → compliance officer; subsidiary → holdco or SPV.',
        'CEO, CFO and compliance officer certify compliance to the board; the board states its recommendation on each special-majority item in notices to unit holders.',
        'Vigil mechanism with whistle-blower safeguards and direct access to the audit committee chair; may be run by an independent service provider reporting to the audit committee.',
        'Minimum information: annual operating plans, budgets and capital budgets; quarterly results; audit and committee minutes; recruitment and remuneration of senior officers including the CFO and compliance officer; material show-cause, demand, prosecution and penalty notices; fatal or serious accidents and pollution problems; material defaults by or to the InvIT, holdco or SPVs; substantial public or product liability issues and adverse judgments; joint ventures; significant labour issues; material sales of investments or assets outside the normal course; foreign exchange exposure; regulatory or listing non-compliance; and reports of tabletop exercises on risks and vulnerabilities.',
        'SEBI may relax the Regulations for up to 12 months for innovations tested in a regulatory sandbox, subject to conditions.'
      ] },
      { type: 'p', text: 'The module’s governance section refers in places to REITs where it means InvITs (for example “annexed with the annual report of the REIT”); the rules are parallel and apply to InvITs under their own Regulations.' }
    ]
  }
];
LEARN.smcf['smcf-10'].cases = {
  'cs-01': { title: 'India’s early InvITs: IRB, IndiGrid, POWERGRID and NHAI', citation: 'InvIT listings, 2017–2021', text: 'IRB InvIT Fund, sponsored by the road developer IRB Infrastructure, and India Grid Trust, a power transmission InvIT sponsored by Sterlite Power, completed India’s first InvIT IPOs in 2017. Their sponsors moved operating toll roads and transmission lines into the trusts and used the money to pay down debt and fund new projects. Early unit prices fell below the issue price as investors learned how to value distributions made up of interest, dividend and capital repayment.\nIn 2021 POWERGRID Infrastructure Investment Trust became the first public InvIT sponsored by a central public sector enterprise, monetising inter-state transmission assets under the Government’s National Monetisation Pipeline. NHAI’s National Highways Infra Trust used a privately placed InvIT to monetise completed toll roads, later raising money from retail investors through listed non-convertible debentures.\nThe module lists 20 InvITs registered as of March 2023, including road, power, renewable, telecom-fibre, data and logistics trusts. Its list includes “IRB Infrastructure Developers Limited”, which is the sponsor company rather than an InvIT; IRB also sponsors a second, privately placed trust.' }
};

/* ───────────── Chapter 11 · Raising of Funds – Private Funding ───────────── */
LEARN.smcf['smcf-11'] = [
  {
    id: 'smcf-11-t01', title: 'Private capital and the move from VCF to AIF Regulations',
    key: 'Private equity and venture capital reach Indian companies mainly through Alternative Investment Funds, which SEBI regulates under the SEBI (Alternative Investment Funds) Regulations, 2012 (notified 21 May 2012); they replaced the SEBI (Venture Capital Funds) Regulations, 1996, under which registration was optional and the venture route was being used by PE and real estate funds without investment restrictions.',
    body: [
      { type: 'p', text: 'Entrepreneurs need private equity and private debt for growth, restructuring, turnarounds and start-ups. That capital is scarce in India, so the policy and regulatory setting matters. SEBI regulates AIFs; the Finance Ministry, RBI and the pension and insurance regulators also shape the market, because they decide tax treatment and whether institutions may invest in AIFs.' },
      { type: 'p', text: 'Under the 1996 VCF Regulations, funds that registered got tax and regulatory exemptions, while funds that did not register faced no investment limits at all. Private equity funds, real estate funds and others used the VCF route, and many funds stayed outside regulation. SEBI responded with a single framework: every privately pooled fund investing in Indian securities must register as an AIF in one of three categories. Funds already registered as VCFs continue under the 1996 Regulations until their existing schemes are wound up.' },
      { type: 'list', items: [
        'An AIF is a privately pooled vehicle that collects money from sophisticated Indian or foreign investors and invests it under a defined investment policy for their benefit.',
        'An AIF may not invite the public to subscribe: its constitution must prohibit public solicitation, and it raises money only by private placement through a placement memorandum.',
        'Investors can complain about AIFs on SEBI’s SCORES portal; the AIF must also set up arbitration or another agreed dispute mechanism with its investors.'
      ] },
      { type: 'h', text: 'The EU Alternative Investment Fund Managers Directive' },
      { type: 'p', text: 'The EU’s AIFMD regulates managers of hedge funds, private equity and real estate funds: marketing, remuneration, risk monitoring, reporting and accountability. The module says it came just before the 2007–08 crisis; it was in fact adopted in 2011 as a response to that crisis. After the UK left the EU on 31 January 2020, the Union Cabinet approved SEBI signing an updated AIFMD memorandum of understanding with the UK Financial Conduct Authority so that cross-border fund cooperation could continue.' }
    ]
  },
  {
    id: 'smcf-11-t02', title: 'What is and is not an AIF; accredited investors',
    key: 'An AIF is a fund set up in India as a trust, company, LLP or body corporate that pools money privately for a defined investment policy and is not a mutual fund or collective investment scheme; family trusts, ESOP and employee welfare trusts, holding companies, regulated securitisation SPVs, ARC funds and pools regulated by other regulators are excluded; accredited investors are those certified by an accreditation agency against income or net-worth thresholds, with governments, QIBs, Category I FPIs, sovereign wealth funds and multilaterals deemed accredited.',
    body: [
      { type: 'list', items: [
        'Excluded from the AIF definition: family trusts for relatives under the Companies Act; ESOP trusts; employee welfare and gratuity trusts; holding companies under s.2(46); SPVs not set up by fund managers, such as securitisation trusts under their own framework; funds managed by RBI-registered securitisation or reconstruction companies under s.3 of the SARFAESI Act; and any pool directly regulated by another Indian regulator.',
        'Most AIFs are trusts; companies, LLPs and other bodies corporate are also allowed. A company AIF must also follow the Companies Act.'
      ] },
      { type: 'h', text: 'Accredited investor' },
      { type: 'list', items: [
        'Individual, HUF, family trust or sole proprietor: annual income of at least ₹2 crore; or net worth of at least ₹7.5 crore, of which at least ₹3.75 crore is financial assets; or annual income of at least ₹1 crore plus net worth of at least ₹5 crore, of which at least ₹2.5 crore is financial assets.',
        'Body corporate, or a trust other than a family trust: net worth of at least ₹50 crore.',
        'Partnership firm: each partner must qualify independently.',
        'Deemed accredited, without a certificate: Central and State Governments and their development agencies and funds, QIBs, Category I FPIs, sovereign wealth funds and multilateral agencies.',
        'Accreditation agency: a subsidiary of a recognised stock exchange or depository, or another entity SEBI specifies.'
      ] },
      { type: 'p', text: 'A Large Value Fund for Accredited Investors is an AIF or scheme in which every investor, other than the manager, sponsor and their employees or directors, is an accredited investor investing at least ₹70 crore. LVFs get lighter rules: no SEBI comments on the placement memorandum, longer tenure extensions and higher concentration limits. SEBI cut the LVF minimum to ₹25 crore in 2025; check the current Regulation 2(1)(pa).' }
    ]
  },
  {
    id: 'smcf-11-t03', title: 'Types of fund defined in the Regulations',
    key: 'The AIF Regulations define venture capital funds (unlisted securities of start-ups and early-stage ventures, including angel funds), SME funds, social impact funds, infrastructure funds, private equity funds (mainly equity of investee companies), debt funds (mainly debt) and hedge funds (complex trading strategies including derivatives); corpus is the money investors commit in writing, and investable funds are corpus net of estimated administration and management expenses over the fund’s tenure.',
    body: [
      { type: 'list', items: [
        'Venture capital fund: invests mainly in unlisted securities of start-ups and emerging or early-stage venture capital undertakings in new products, services, technology, IP or new business models; includes angel funds.',
        'Venture capital undertaking: a domestic company that is unlisted when the investment is made.',
        'Start-up: a private company or LLP meeting DPIIT’s start-up criteria (notification G.S.R. 127(E) of 19 February 2019, as updated).',
        'SME fund: invests mainly in unlisted SMEs (as defined in the MSMED Act, 2006) or in companies listed or to be listed on an SME exchange.',
        'Infrastructure fund: invests mainly in unlisted securities, partnership interests, listed debt or securitised debt of companies or SPVs that operate, develop or hold infrastructure projects.',
        'Social impact fund: invests mainly in social ventures or social enterprises and meets the social performance norms it sets; it may issue social units, for which investors accept only social returns.',
        'Social venture: a public charitable trust, charitable society, Section 8 company, microfinance institution or similar body formed to promote social welfare. Social enterprise and Social Stock Exchange take their meaning from ICDR Regulation 292A.',
        'Private equity fund: invests mainly in equity, equity-linked instruments or partnership interests. Debt fund: invests mainly in debt securities or securitised debt.',
        'Hedge fund: uses diverse or complex trading strategies and trades securities with diverse risks or complex products, including listed and unlisted derivatives.',
        'Sponsor: the person who sets up the AIF, including the promoter of a company and the designated partner of an LLP. Manager: the person appointed to manage investments, who may also be the sponsor.',
        'Tenure: from the date of first close to the last day of the term stated in the fund documents.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t04', title: 'The three categories of AIF',
    key: 'Category I AIFs invest in areas the Government or regulators see as socially or economically desirable (venture capital, SME, social impact, infrastructure and special situation funds) and may get incentives; Category II covers funds that fit neither I nor III and do not borrow except for day-to-day needs (private equity and debt funds); Category III uses complex trading strategies and may use leverage, including through derivatives (hedge funds and short-term trading funds).',
    body: [
      { type: 'list', items: [
        'Category I: generally seen as having a positive spill-over on the economy. Those formed as trusts or companies are treated as venture capital funds or companies under s.10(23FB) of the Income-tax Act, 1961 (the Income-tax Act, 2025 replaces the 1961 Act from 1 April 2026 with equivalent provisions).',
        'Category II: no specific incentives or concessions; leverage only for temporary operational needs.',
        'Category III: may be open-ended or close-ended; no specific incentives; regulated through SEBI directions on operational standards, conduct, prudential norms, redemption limits and conflicts of interest.'
      ] },
      { type: 'p', text: 'Categories I and II have pass-through tax status for most income, so investors are taxed as if they held the investments directly. Category III is taxed at the fund level, which is why it is less tax-efficient for investors.' }
    ]
  },
  {
    id: 'smcf-11-t05', title: 'Registration, change of category and investment strategy',
    key: 'No one may act as an AIF without a SEBI certificate in one of the three categories, applied for online through the SEBI Intermediary Portal; the certificate lasts until the AIF is wound up or the certificate is cancelled, several schemes may run under one registration, a category can be changed only with SEBI approval and only before any investment is made (circular of 7 August 2013), and a change in investment strategy needs consent of two-thirds of unit holders by value.',
    body: [
      { type: 'list', items: [
        'An entity that does not apply for a certificate within the time allowed must stop acting as an AIF.',
        'The placement memorandum must state the investment strategy, purpose and methodology.',
        'Registration applications, compliance reports and other requests go through SEBI’s online system only.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t06', title: 'Investing in an AIF: corpus, minimum ticket and sponsor commitment',
    key: 'An AIF raises money only by issuing units through private placement to Indian, foreign or NRI investors; each scheme needs a corpus of at least ₹20 crore (₹5 crore for social impact funds), each investor must put in at least ₹1 crore (₹25 lakh for employees and directors of the AIF or its manager), a scheme may have at most 1,000 investors, and the manager or sponsor must keep a continuing interest of the lower of 2.5% of corpus or ₹5 crore (Category III: lower of 5% or ₹10 crore), not through waived fees.',
    body: [
      { type: 'list', items: [
        'The manager or sponsor must disclose its own investment in the AIF to investors.',
        'Accredited investors are exempt from the ₹1 crore minimum.',
        'A social impact fund investing only in not-for-profit organisations on a Social Stock Exchange may accept individual investments as low as ₹2 lakh (SEBI has since lowered this further for SSE-focused funds; check the current figure).',
        'If an open-ended scheme’s corpus falls below ₹20 crore after a redemption request, the AIF tells SEBI within 2 days, restores the corpus within 3 months, or else redeems all investors; repeated breaches attract action.'
      ] },
      { type: 'h', text: 'Foreign investors' },
      { type: 'list', items: [
        'The investor must be resident in a country whose securities regulator signs the IOSCO multilateral MoU or a bilateral MoU with SEBI.',
        'Neither the investor nor its underlying investors holding 25% or more, or with control, may be on the UN Security Council sanctions list.',
        'The investor may not be resident in a country FATF lists as having strategic AML/CFT deficiencies subject to countermeasures, or one not making progress on its FATF action plan.'
      ] },
      { type: 'example', text: 'A Category II private equity scheme closes with a corpus of ₹400 crore. Its sponsor’s continuing interest must be the lower of 2.5% × ₹400 crore = ₹10 crore and ₹5 crore, so ₹5 crore. Had it been a Category III scheme of the same size, the requirement would be the lower of 5% × ₹400 crore = ₹20 crore and ₹10 crore, so ₹10 crore. In both cases the sponsor must invest the money; waiving its management fee does not count.' }
    ]
  },
  {
    id: 'smcf-11-t07', title: 'Placement memorandum and launching schemes',
    key: 'The placement memorandum must give all material information an investor needs, including the manager and key team, fees and expenses, tenure, redemption limits, strategy, risk tools, service providers, the investment committee, conflicts of interest, disciplinary history and winding-up; a scheme is launched only after the memorandum is filed with SEBI through a SEBI-registered merchant banker at least 30 days before launch with a ₹1 lakh scheme fee, and SEBI’s comments are incorporated first (LVFs are exempt).',
    body: [
      { type: 'list', items: [
        'Also disclosed: targeted investors, the terms on which the manager offers services, its affiliations with other intermediaries, and the procedure for identifying and handling conflicts.',
        'No scheme fee for an AIF’s first scheme, except for angel funds.',
        'The merchant banker independently verifies the disclosures and files a due-diligence certificate with the draft memorandum on the SEBI portal; its details appear in the memorandum; it may not be an associate of the AIF, sponsor, manager or trustee.',
        'Changes to the memorandum are reported to SEBI on a consolidated basis within a month of each financial year end, again through a merchant banker with a due-diligence certificate.',
        'Changes must be told to all unit holders within 7 days. A change that significantly affects whether investors would stay invested requires an exit option for dissenting investors.'
      ] },
      { type: 'h', text: 'Exit option on a material change' },
      { type: 'list', items: [
        'Open-ended scheme: the manager, or someone it arranges, buys the units at a value based on the market price of the underlying assets, or the units are redeemed by selling underlying assets.',
        'Close-ended scheme: the manager, or someone it arranges, buys the units at not less than the average of two independent valuations; the trustee (or sponsor, if the AIF is not a trust) oversees the process.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t08', title: 'Tenure and listing of AIF units',
    key: 'Category I and II AIFs are close-ended with a minimum tenure of three years, Category III may be open- or close-ended, and a close-ended fund may extend its tenure by up to two years with two-thirds of unit holders by value (LVFs may extend further under their documents); without consent the fund must fully liquidate within one year after tenure ends; close-ended units may be listed only after final close, with a minimum trading lot of ₹1 crore.',
    body: [
      { type: 'list', items: [
        'SEBI specifies how tenure is calculated and modified for close-ended schemes.',
        'Since 2024 SEBI also allows a dissolution period and in-specie distribution of unsold investments with investor consent; check the current master circular for the conditions.',
        'Angel fund units cannot be listed.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t09', title: 'General investment conditions and overseas investment',
    key: 'Category I and II AIFs may put at most 25% of investable funds into one investee company (50% for LVFs) and Category III at most 10% (20% for LVFs, and for listed equity either investable funds or NAV may be the base); co-investment by the manager or sponsor may not be on better terms and must exit on identical terms; investing in associates or in AIFs run by the same manager or sponsor needs 75% of investors by value; and overseas investment is allowed within a combined AIF/VCF limit of US$1,500 million.',
    body: [
      { type: 'list', items: [
        'The concentration limits apply to direct investment and investment through other AIFs.',
        'An AIF allowed to invest in other AIFs may not offer its own units to other AIFs, so fund-of-fund layers do not stack.',
        'Un-invested funds and proceeds awaiting distribution may sit in liquid mutual funds, bank deposits, treasury bills, TREPS, commercial paper and certificates of deposit.',
        'An AIF may act as a nominated investor in SME issues, taking up unsubscribed shares or making a market. The module cites Regulation 106N of the ICDR Regulations, 2009; the current provision is in Chapter IX of the ICDR Regulations, 2018.',
        'Category I and II investments in companies listed on the institutional trading platform after the 2015 ICDR amendment are treated as unlisted investments.'
      ] },
      { type: 'h', text: 'Overseas investment by AIFs and VCFs' },
      { type: 'list', items: [
        'The fund applies to SEBI for a share of the overseas limit in the prescribed format.',
        'The investee company must have an Indian connection.',
        'The investee’s country must have signed the IOSCO MoU or a bilateral MoU with SEBI and must not be on FATF’s high-risk lists.',
        'When an overseas investment is sold, the amount originally invested returns to the common limit for all AIFs and VCFs, including the seller.',
        'Overseas holdings may be sold only to entities eligible to invest overseas under FEMA.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t10', title: 'Investment conditions for Category I AIFs',
    key: 'Category I AIFs invest in investee companies, venture capital undertakings, SPVs, LLPs, units of other Category I AIFs of the same sub-category or Category II AIFs; they may hedge, including through credit default swaps, but may borrow only for temporary needs (up to 30 days, four times a year, 10% of investable funds); and each sub-category must put at least 75% of investable funds into its target area by the end of its life.',
    body: [
      { type: 'list', items: [
        'Venture capital fund: 75% in unlisted equity or equity-linked instruments of venture capital undertakings, or companies listed or to be listed on an SME exchange.',
        'SME fund: 75% in unlisted securities or partnership interests of SMEs, SME-exchange companies, or Category II AIFs that invest mainly in such companies.',
        'Infrastructure fund: 75% in unlisted securities, units or partnership interests of infrastructure companies or SPVs, or Category II AIFs investing in them; it may also hold listed debt and securitised debt of such entities.',
        'Social impact fund: 75% in unlisted securities or partnership interests of social ventures, their units, or securities of social enterprises; an existing fund may put the rest into not-for-profit organisations on a Social Stock Exchange with 75% investor consent; a fund launched only for SSE not-for-profits may invest 100% there.',
        'Social impact funds may accept grants of at least ₹10 lakh (no minimum for accredited investors), used only for social ventures, with no return to the grantor; they may also make grants to social ventures if the memorandum discloses it.'
      ] },
      { type: 'h', text: 'SME exchange investments' },
      { type: 'p', text: 'VC and SME funds (and Category II AIFs) may underwrite or make a market in SME issues under Chapter IX of the ICDR Regulations. They are exempt from the PIT Regulations’ bar on communicating and trading on UPSI (Regulations 3(1), 3(2) and 4(1)) for SME-exchange companies they have done due diligence on, if they disclose any trade to the exchange within two trading days and lock the investment in for one year.' }
    ]
  },
  {
    id: 'smcf-11-t11', title: 'Category II and III conditions, leverage and reporting',
    key: 'Category II AIFs invest mainly in unlisted companies, directly or through other Category I or II AIFs, may hedge and trade credit default swaps, and borrow only for temporary needs; Category III may invest in listed or unlisted securities, derivatives, other AIFs and complex products and may use leverage with investor consent, capped at two times NAV, with leverage measured as total exposure (longs plus shorts after permitted offsets) divided by NAV.',
    body: [
      { type: 'list', items: [
        'Category III may also hold goods received on physical settlement of commodity derivatives and buy or sell credit default swaps.',
        'Category III must disclose its overall leverage, leverage from cash borrowing and from derivatives, and its main source of leverage to investors and SEBI, and report end-of-day leverage to its custodian by the next working day.',
        'Leveraged Category III AIFs need an independent risk management function, a strong compliance function, trade records available to SEBI, and full disclosure of conflicts of interest.',
        'Reporting: Category I, II and unleveraged Category III AIFs report to SEBI quarterly; leveraged Category III AIFs report monthly.',
        'Open-ended Category III schemes must maintain a liquidity management policy so that asset liquidity matches redemption obligations.'
      ] },
      { type: 'example', text: 'A Category III long-short fund has NAV of ₹100 crore, long positions of ₹150 crore and short positions of ₹80 crore, of which ₹40 crore offset against matching longs under SEBI’s rules. Exposure after offsetting = (150 − 40) + (80 − 40) = ₹150 crore, so leverage = 150 ÷ 100 = 1.5 times, within the 2-times cap. The fund could not take exposure beyond ₹200 crore without first raising NAV.' }
    ]
  },
  {
    id: 'smcf-11-t12', title: 'Angel funds',
    key: 'An angel fund is a sub-category of Category I venture capital fund that raises money only from angel investors (individuals with ₹2 crore of net tangible assets excluding their home plus investment, entrepreneurial or 10 years’ senior management experience; bodies corporate with ₹10 crore net worth; or registered AIFs/VCFs), needs a ₹5 crore corpus, takes at least ₹25 lakh per angel over up to five years, and invests ₹25 lakh to ₹10 crore per start-up with a one-year lock-in.',
    body: [
      { type: 'list', items: [
        'Schemes are launched by filing a term sheet with SEBI; no scheme may have more than 200 angel investors.',
        'Start-ups invested in must not be promoted by, sponsored by or related to an industrial group with turnover above ₹300 crore, and must not have a family connection with any investing angel (for individuals: promoted by them or a relative, a relative is a director, or 15% control; for bodies corporate: group companies or 15% control).',
        'An angel fund may not invest in associates or put more than 25% of total investments under all schemes into one start-up, measured at the end of its tenure; it may invest overseas within RBI and SEBI limits.',
        'The manager or sponsor keeps a continuing interest of the lower of 2.5% of corpus or ₹50 lakh, and must get each angel’s written approval before investing in a start-up.',
        'Records of assets, valuation policies, strategy, investors and investment rationale are kept for five years after winding up. Units are never listed.',
        'Seed funding, the small early capital that founders, friends, family or angels provide, is treated as venture capital and falls under the angel fund rules.'
      ] },
      { type: 'p', text: 'SEBI overhauled angel funds in 2025: they now raise money only from accredited investors, the investment band per start-up was widened (as low as ₹10 lakh and up to ₹25 crore) and the 200-investor cap was raised. Check the current Chapter III-A before relying on the older figures above.' }
    ]
  },
  {
    id: 'smcf-11-t13', title: 'Special situation funds',
    key: 'A special situation fund is a Category I AIF that invests only in special situation assets — stressed loans under RBI’s 2021 Transfer of Loan Exposures Directions or an IBC resolution plan, ARC security receipts, and securities of companies that are stressed, in CIRP or in continuing default for 90 days — and may act as a resolution applicant under the IBC; each scheme needs ₹100 crore corpus and investors put in at least ₹10 crore (₹5 crore if accredited, ₹25 lakh for employees and directors) under SEBI’s circular of 27 January 2022.',
    body: [
      { type: 'list', items: [
        'Special situation assets also include securities of companies whose borrowings carry ARC security receipts, and companies that have disclosed payment defaults on bank loans or debt securities continuing for at least 90 days.',
        'It may accept money from other AIFs only if they are special situation funds.',
        'It may not invest in associates, in units of AIFs other than special situation funds, or in special situation funds run by its own manager, sponsor or their associates.',
        'When it bids as a resolution applicant it must meet IBC eligibility, including s.29A.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t14', title: 'Compliance test report and investor protection',
    key: 'At each financial year end the manager prepares a compliance test report on the AIF Regulations and circulars and sends it within 30 days to the trustee and sponsor (or to the sponsor alone if the AIF is not a trust); the trustee or sponsor comments within 30 days, the manager responds within 15 days, and any violation found is reported to SEBI as soon as possible.',
    body: [
      { type: 'list', items: [
        'The placement memorandum must disclose fees and charges in detail and the disciplinary history of the AIF, sponsor, manager, their directors, partners, promoters and associates.',
        'SEBI’s KYC, anti-money-laundering and outsourcing guidelines apply to AIFs, and the manager is responsible for compliance.',
        'Since 2024 SEBI also requires AIF units to be held in demat form and managers, sponsors and AIFs to carry out due diligence on investors and investments so that AIFs are not used to get around RBI and other regulators’ rules; check the current master circular.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t15', title: 'Private equity',
    key: 'Private equity is investment in assets not traded on a stock exchange, or in listed companies with a view to taking them private; funds raised from institutions and wealthy investors over long horizons buy stakes in companies, often using high-yield debt to boost returns, and exit through an IPO or sale; the main types are leveraged buyouts, venture capital and growth capital.',
    body: [
      { type: 'list', items: [
        'Leveraged buyout: buying a company, unit or assets from existing shareholders mostly with borrowed money; targets are mature businesses with steady operating cash flow to service the debt.',
        'Venture capital: equity in less mature companies for launch, early development or expansion.',
        'Growth capital: usually minority stakes in companies expanding, restructuring, entering new markets or making a major acquisition, without a change of control.'
      ] },
      { type: 'p', text: 'PE money can fund new technology, working capital, acquisitions or balance-sheet repair. Investors include angels, pension funds, insurers, banks and funds of funds. Holding periods are long because returns come from a turnaround or a liquidity event such as an IPO or a sale to a listed company.' }
    ]
  },
  {
    id: 'smcf-11-t16', title: 'Venture capital: features and stages of financing',
    key: 'Venture capital is early-stage equity in privately held, high-growth companies, in which the promoter gives up some ownership and control for a limited period (typically three to five years) and the investor seeks capital appreciation of five to ten times rather than interest; venture firms finance both early stages (seed and R&D, start-up, second round) and later stages (development, expansion, buyouts, replacement capital and turnarounds) to balance risk and return.',
    body: [
      { type: 'p', text: 'Venture investors include pension funds, insurers, foundations, corporations and individuals. Favoured sectors are biotechnology, medical services, communications, electronics and software; in India software has drawn the most, along with media, health and pharmaceuticals, agri-business and retail.' },
      { type: 'h', text: 'Early-stage financing' },
      { type: 'list', items: [
        'Seed capital and R&D: small sums to turn an idea into a product; risk rises as research moves into development and testing.',
        'Start-up: launching the business after R&D, the riskiest stage because the product is untested in the market.',
        'Second round: the product is on the market but not yet profitable enough to attract new investors; larger sums, sometimes as debt, over three to seven years.'
      ] },
      { type: 'h', text: 'Later-stage financing' },
      { type: 'list', items: [
        'Development capital: profitable but not ready to go public; equipment, distribution, new regions; one to three years, medium risk.',
        'Expansion finance: bigger plant, new products or markets, or acquisitions; one to three years, low risk; often the last round before a planned exit.',
        'Management buyout: the existing management buys the business or product line with VC backing.',
        'Management buy-in: an outside team buys the company; riskier than an MBO because outsiders cannot easily judge the target, so it usually targets weaker firms.',
        'Replacement capital: buying out existing owners’ shares (personal need, family dispute or bringing in a known name); one to three years, low risk.',
        'Turnaround: buying control of a sick company, often rescheduling debt and changing management; three to five years, medium to high risk, with a hands-on investor who may appoint the chair or nominee directors.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t17', title: 'Foreign venture capital investors',
    key: 'A foreign venture capital investor is an investor incorporated outside India and registered with SEBI under the FVCI Regulations, 2000 to invest in Indian venture capital funds or undertakings; it must disclose its strategy and fund life, may put all its money into one VCF or AIF, must invest at least two-thirds of investable funds in unlisted equity of venture capital undertakings or investee companies, and keeps books for eight years.',
    body: [
      { type: 'list', items: [
        'Up to one-third may go into IPOs of venture capital undertakings to be listed, debt of companies it already holds equity in, preferential allotments of listed companies with a one-year lock-in, and SPVs set up to facilitate investment.',
        'The investment conditions must be met by the end of the fund’s life cycle.',
        'It appoints a domestic custodian, which monitors its Indian investments and reports to SEBI, and an RBI-approved bank branch as designated bank for foreign currency or special non-resident rupee accounts.',
        'It tells SEBI where its books are kept.'
      ] }
    ]
  },
  {
    id: 'smcf-11-t18', title: 'Listing AIF units: process and documents',
    key: 'A close-ended AIF lists units in three steps: it seeks in-principle approval from the stock exchange, then SEBI’s approval, then applies to the exchange for listing and trading; the in-principle stage needs the draft placement memorandum, SEBI registration and fund agreements, a trustee, board or partner resolution approving listing and a compliance undertaking, and the listing stage needs the final memorandum, SEBI’s observations, the unit holding pattern, depository and RTA confirmations and the listing agreement.',
    body: [
      { type: 'list', items: [
        'In-principle documents (certified copies): draft placement memorandum (hard and soft copy); and for a first listing, the investment management agreement, SEBI registration certificate, custodian and registrar agreements, trust deed or memorandum and articles.',
        'Listing documents: application letter; applicant and issue details; SEBI’s observations; final placement memorandum; unit holding pattern (scheme, option, ISIN, symbol, allotment date, units, face value, issue price, redemption date); CEO or compliance officer confirmations on allotment and on compliance with the AIF Regulations; collection statement; listing agreement under LODR (first listing).',
        'Depository and registrar confirmations: ISIN activation from NSDL and CDSL, the RTA’s split of units between the depositories, credit confirmations, any switch undertaking and dispatch of statements.',
        'Annual listing fee plus taxes. The exchange may ask for more.'
      ] },
      { type: 'draft', title: 'Resolution of the trustee approving listing of units of a close-ended AIF scheme', lines: [
        '^{{NAME OF TRUSTEE COMPANY}}',
        '^Trustee to {{Name}} Alternative Investment Fund (SEBI Registration No. {{number}})',
        '^EXTRACT OF THE RESOLUTION PASSED AT THE MEETING OF THE BOARD OF DIRECTORS HELD ON {{date}} AT {{place}}',
        '“RESOLVED THAT pursuant to the SEBI (Alternative Investment Funds) Regulations, 2012 and the circulars issued thereunder, and [[the final close of {{Name of Scheme}}, a close-ended scheme of the Fund, having taken place on {{date}}]], approval be and is hereby accorded to the listing of the units of the said scheme on {{name of stock exchange}}, [[subject to a minimum tradable lot of ₹1 crore]].',
        'RESOLVED FURTHER THAT {{Name}}, Compliance Officer of {{Name of Investment Manager}}, be authorised to apply to the stock exchange for in-principle approval and listing, to file the required documents and undertakings, [[to give the undertaking that the Fund complies with the AIF Regulations and all other applicable laws]], and to do all acts necessary to give effect to this resolution.”',
        '>Certified true copy',
        '>For {{Name of Trustee Company}}',
        '>{{Name}}',
        '>Director (DIN {{number}})'
      ] }
    ]
  }
];
LEARN.smcf['smcf-11'].cases = {};

/* ───────────── Chapter 12 · Raising of Funds – Non Fund Based ───────────── */
LEARN.smcf['smcf-12'] = [
  {
    id: 'smcf-12-t01', title: 'Bonus shares: meaning, purpose and effect',
    key: 'A bonus issue gives existing shareholders free, fully paid shares in proportion to their holding on a record date, by capitalising free reserves, securities premium or capital redemption reserve; it brings in no money, leaves each holder’s percentage stake unchanged, and simply turns accumulated profits into share capital.',
    body: [
      { type: 'p', text: 'A prosperous company that has built up large reserves may convert them into capital to bring paid-up capital closer to the assets it actually employs. Members pay nothing. Rights in the bonus shares vest only when the shares are allotted, not earlier. Because capital grows, the company must earn more afterwards to keep the same earnings and dividend per share.' },
      { type: 'list', items: [
        'Cash flow is not affected: no money leaves or enters the company.',
        'The share price falls in proportion to the ratio (after a 1:1 bonus, roughly halves), which makes the shares more affordable and often more liquid. The module says the market value “comes down to nominal value”; it only adjusts by the bonus ratio.',
        'Shareholders hold more shares; the total value of their holding is broadly unchanged on the day, though the market often reads a bonus as a sign of confidence.',
        'Receiving bonus shares is not taxed as income; the shares have a nil cost of acquisition, so the gain is taxed when they are sold.',
        'Paid-up share capital increases; reserves fall by the same amount.'
      ] },
      { type: 'example', text: 'Mr X holds 300 shares of ABC Ltd. On a 1:1 bonus he gets 300 free shares and holds 600. On a 4:1 bonus (four new for each one held) he gets 1,200 and holds 1,500. If he held 400 shares and the ratio were 1:4 (one new for every four held), he would get 100 and hold 500. If ABC has paid-up capital of ₹10 crore, a 1:1 bonus needs ₹10 crore of free reserves, securities premium or capital redemption reserve to be capitalised.' }
    ]
  },
  {
    id: 'smcf-12-t02', title: 'Bonus issue under the Companies Act, 2013',
    key: 'Under s.63 a company may issue fully paid bonus shares only out of free reserves, securities premium or capital redemption reserve — never out of revaluation reserves — and only if its articles authorise it, the general meeting approves on the Board’s recommendation, it has not defaulted on deposits, debt securities or employees’ statutory dues, and any partly paid shares have been made fully paid; bonus shares may not be issued in lieu of dividend, and once the Board announces a bonus it cannot withdraw it (Rule 14).',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '63', name: 'Issue of bonus shares', text: '(1) A company may issue fully paid-up bonus shares to its members out of its free reserves, the securities premium account or the capital redemption reserve account; no bonus shares shall be issued by capitalising reserves created by revaluation of assets. (2) No company shall capitalise its profits or reserves for bonus shares unless it is authorised by its articles, it is authorised in general meeting on the recommendation of the Board, it has not defaulted in payment of interest or principal on fixed deposits or debt securities, it has not defaulted on statutory dues of employees such as provident fund, gratuity and bonus, and partly paid shares outstanding on the date of allotment are made fully paid. (3) Bonus shares shall not be issued in lieu of dividend.' },
      { type: 'p', text: 'Rule 14 of the Companies (Share Capital and Debentures) Rules, 2014 adds that a company which has announced its Board’s decision recommending a bonus issue may not later withdraw it. The general meeting resolution is an ordinary resolution unless the articles require a special one; if the articles must first be altered to permit capitalisation, that alteration needs a special resolution.' }
    ]
  },
  {
    id: 'smcf-12-t03', title: 'Bonus issue by listed companies under ICDR Chapter XI',
    key: 'A listed issuer may make a bonus issue (ICDR Regulations 293–295) if its articles permit capitalisation (or are amended to), it has listing approval for all its securities, it has not defaulted on deposits, debt securities or employees’ dues, partly paid shares are made fully paid and no promoter or director is a fugitive economic offender; it must reserve shares for holders of compulsorily convertible instruments, use only genuine profits or premium collected in cash, allot only in demat form, never in lieu of dividend, and implement within 15 days of Board approval (two months if shareholders must approve).',
    body: [
      { type: 'list', items: [
        'Convertible holders: shares of the same class are reserved for holders of outstanding fully or partly compulsorily convertible debt instruments in proportion to the convertible part, and issued to them on conversion on the same terms, so the bonus does not dilute their rights.',
        'Revaluation reserves cannot be capitalised; securities premium counts only if it was collected in cash.',
        'Superior-voting (SR) shares: a bonus on SR shares carries the same voting ratio as the existing SR shares, and those bonus SR shares convert to ordinary shares together with the existing SR shares.',
        'Implementation means the date trading in the bonus shares begins. SEBI levies a per-day fine if the 15-day or two-month deadline is missed.',
        'Once announced, a bonus issue cannot be withdrawn.'
      ] },
      { type: 'p', text: 'SEBI’s circular of 16 September 2024 now requires listed companies to credit bonus shares and start trading on T+2, where T is the record date, for bonus issues announced from 1 October 2024; the company must also apply for in-principle approval within five working days of the Board meeting. Check the current master circular for the exact timeline.' }
    ]
  },
  {
    id: 'smcf-12-t04', title: 'LODR requirements, check points and procedure for a bonus issue',
    key: 'A listed company gives the exchange at least two working days’ notice of the Board meeting that will consider a bonus (LODR Regulation 29), discloses the outcome within 30 minutes of the meeting’s close (Regulation 30) and intimates the record date (Regulation 42); before the issue it checks its articles, authorised capital, defaults, partly paid shares, the source of reserves and convertible reservations, then runs Board meeting, general meeting, MGT-14 for any alteration, listing approval, allotment, PAS-3 within 30 days and depository credit.',
    body: [
      { type: 'h', text: 'Check points' },
      { type: 'list', items: [
        'Articles permit capitalisation; if not, alter them by special resolution.',
        'Enlarged capital fits within authorised capital; if not, increase it first.',
        'Existing securities are listed; no default on deposits, debt securities or employees’ statutory dues; partly paid shares made fully paid; no promoter or director is a fugitive economic offender.',
        'Bonus comes from free reserves out of genuine profits or premium collected in cash; no revaluation reserves; not in lieu of dividend.',
        'Shares reserved for outstanding convertible instruments; issue implemented within 15 days or two months; no withdrawal once announced.'
      ] },
      { type: 'h', text: 'Procedure' },
      { type: 'list', items: [
        'Notice of Board meeting to directors at least 7 days ahead; prior intimation to the exchange at least 2 working days ahead (excluding the dates of intimation and meeting).',
        'Board meeting recommends the bonus, fixes the record date and calls a general meeting; outcome disclosed within 30 minutes.',
        'Notice of general meeting at least 21 clear days ahead; pass the resolution; file MGT-14 within 30 days for any special resolution.',
        'Obtain RBI or FEMA clearance for non-resident shareholders where the issue is not under the automatic route.',
        'Obtain in-principle approval; allot at a Board meeting; file PAS-3 within 30 days of allotment; apply for listing and trading; credit shares through NSDL and CDSL; issue any physical certificates within 60 days (the Companies Act now gives two months).'
      ] },
      { type: 'draft', title: 'Ordinary resolution for issue of bonus shares', lines: [
        '“RESOLVED THAT pursuant to section 63 and other applicable provisions of the Companies Act, 2013, the Companies (Share Capital and Debentures) Rules, 2014, Chapter XI of the SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018, the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015, Article {{number}} of the Articles of Association of the Company, and on the recommendation of the Board of Directors, consent of the members be and is hereby accorded to capitalise a sum of ₹{{amount}} [[standing to the credit of the free reserves and/or securities premium account of the Company as on 31 March {{year}}]] for the issue of {{number}} fully paid-up equity shares of ₹{{face value}} each as bonus shares [[in the proportion of {{ratio}} new equity share(s) for every {{ratio}} existing equity share(s) held by the members as on the record date fixed by the Board]].',
        'RESOLVED FURTHER THAT the bonus shares shall rank pari passu in all respects with the existing equity shares, [[shall not be issued in lieu of dividend]], and shall be allotted only in dematerialised form; [[equity shares of the same class shall be reserved for the holders of outstanding compulsorily convertible instruments in proportion to the convertible part thereof]].',
        'RESOLVED FURTHER THAT the Board be authorised to allot the bonus shares, apply for their listing and admission to trading, and do all acts, deeds and things necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'smcf-12-t05', title: 'Documents for listing bonus shares',
    key: 'For in-principle approval under LODR Regulation 28(1) the company files the Board resolution, general meeting notice with explanatory statement and resolution (and any increase in authorised capital), an auditor’s, CA’s or CS’s certificate of compliance with ICDR Chapter XI, a bonus entitlement statement, the amended MoA and AoA, confirmations, fee and annual report; for final listing it files the application, allotment resolution, shareholding pattern before and after, a compliance certificate and an explanation of any delay beyond Regulation 295.',
    body: [
      { type: 'list', items: [
        'In-principle stage: certified Board resolution; notice and explanatory statement; shareholders’ resolution; compliance certificate from the statutory auditor, practising CA or practising CS; statement of total entitlement, shares to be allotted and shares kept in abeyance (signed by the company secretary); amended memorandum and articles or confirmation that none were needed; confirmation by the MD or CS; processing fee; latest audited annual report; contact details.',
        'Listing stage: letter of application; certified allotment resolution; particulars of the new shares; shareholding pattern under Regulation 31 before and after the bonus; ICDR compliance certificate; dates of Board and shareholder approval, the Regulation 295 deadline and days of delay if any; MD or CS confirmation; listing fee details.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t06', title: 'SEBI (SBEB and Sweat Equity) Regulations, 2021: origin and scope',
    key: 'The SEBI (Share Based Employee Benefits and Sweat Equity) Regulations, 2021, in force from 13 August 2021, merged the Sweat Equity Regulations, 2002 and the SBEB Regulations, 2014 on an expert group’s advice; they apply to listed companies that issue sweat equity or run a scheme dealing in their securities that is set up, funded, guaranteed, controlled or managed by the company or its group — covering ESOS, ESPS, SARs, general employee benefit schemes and retirement benefit schemes — and ICDR’s preferential-issue rules do not apply to shares issued under them.',
    body: [
      { type: 'p', text: 'Companies use equity to attract and keep people: options, discounted purchases, appreciation rights, or sweat equity for know-how. Because the two older regulations covered overlapping ground, SEBI set up an expert group to revisit both, reconcile the sweat equity rules with the Companies Act and draft a combined code. The SEBI Board approved the merged regulations on 6 August 2021.' },
      { type: 'list', items: [
        'Covered schemes: employee stock option schemes, employee stock purchase schemes, stock appreciation rights schemes, general employee benefits schemes and retirement benefit schemes, plus sweat equity.',
        'Covered companies: equity listed on a recognised Indian exchange, with a scheme that deals in, subscribes to or purchases the company’s securities directly or indirectly.',
        'Not covered: unlisted companies, which follow s.62(1)(b) and Rule 12 (ESOPs) and s.54 and Rule 8 (sweat equity) of the Companies Act.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t07', title: 'Key definitions: employees, schemes and the option life cycle',
    key: 'An “employee” for share-based schemes is a designated employee working exclusively for the company in India or abroad, or a director other than an independent director (including non-executive directors outside the promoter group), or such a person in a group, associate or holding company — but never a promoter, promoter-group member or a director holding over 10% of equity; an option is granted, vests after the vesting period, and is exercised within the exercise period at the exercise price.',
    body: [
      { type: 'list', items: [
        'Contractual staff qualify if the employer designates them as employees and they work exclusively for the company or its group.',
        'ESOS: options granted directly or through a trust. ESPS: shares offered to employees, in a public issue or otherwise, or through a trust that may buy in the market.',
        'SAR: a right to the appreciation on a number of shares, settled in cash or shares; the Regulations cover only equity-settled SARs. Appreciation is the market price on exercise or vesting minus the SAR price.',
        'GEBS: a scheme dealing in the company’s (or listed holding company’s) shares for welfare such as healthcare, sickness, accident, disability, death or scholarships. RBS: such a scheme for retirement benefits.',
        'Grant: the issue of options, SARs, shares or benefits; grant date is when the compensation committee approves it.',
        'Vesting: when the employee becomes entitled to the benefit; vesting period is the time over which that happens.',
        'Exercise: applying for shares or cash appreciation against vested options or SARs; exercise period is the window after vesting; exercise price is what the employee pays.',
        'Relevant date: the compensation committee meeting date for a grant; the date of notice of exercise for an exercise.',
        'Market price: the latest closing price on the exchange on the day before the relevant date. Secondary acquisition: the trust buying existing shares on an exchange for cash.',
        'Secretarial auditor: the practising company secretary appointed under Rule 8 of the Meetings of Board Rules for the Regulation 24A audit.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t08', title: 'Implementing schemes through an employee welfare trust',
    key: 'A company may run schemes directly or through an irrevocable trust, decided when shareholders approve the scheme (changeable only by fresh special resolution); a trust is compulsory if the scheme uses secondary acquisition or gifts; trustees may not vote the trust’s shares, the trust may not trade derivatives, secondary acquisition is capped at 2% of paid-up capital a year and 5% in total (2% for GEBS and RBS), shares bought must be held six months, and the trust’s holding is shown as “non-promoter non-public”.',
    body: [
      { type: 'list', items: [
        'One trust may run several schemes but keeps separate books and records for each.',
        'The trust deed contains the Schedule I Part A minimum provisions (name, objects, settlor, schemes, sources and use of funds, beneficiaries, trustees’ powers, dissolution, a duty to act for employee beneficiaries) and is filed with the exchanges.',
        'Trustees cannot be directors, KMP or promoters of the company or its group, their relatives, or anyone holding 10% or more of capital or votes. Individual or one-person-company trustees: at least two; a corporate trustee may act alone.',
        'The company may lend to the trust under the Companies Act and Share Capital Rules to buy shares by fresh issue or secondary acquisition.',
        'Shares held by the trust do not count towards the 25% minimum public shareholding.',
        'Unappropriated shares bought for ESOS, ESPS or SAR schemes must be appropriated to grants by the end of the next financial year (or the year after, with compensation committee approval).',
        'Off-market transfers only to employees under the schemes, or in an open offer, buy-back, delisting or similar exit.',
        'Market sales only to fund an employee’s exercise price and tax, on vesting or exercise of SARs, in emergencies for GEBS or RBS (reasons recorded), in exits offered to all shareholders, to repay the loan when stock is not appropriated in time, on winding up, or with SEBI approval on an application with a ₹1 lakh fee.',
        'The trust follows the PIT Regulations’ disclosure duties applicable to insiders and promoters.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t09', title: 'Compensation committee, shareholder approval and variation',
    key: 'A compensation committee (constituted like the LODR Regulation 19 nomination and remuneration committee, which may itself be designated) decides eligibility, frames the detailed terms and anti-insider-trading safeguards and delegates administration to any trust; no scheme may be offered without a special resolution with Schedule I Part C disclosures, and separate resolutions are needed for secondary acquisition, for top-ups after capital expansion, for grants to subsidiary or holding company employees, and for grants to any employee of 1% or more of issued capital in a year.',
    body: [
      { type: 'list', items: [
        'Detailed terms (Schedule I Part B): number of options or benefits per employee and in total, kinds of benefit, vesting conditions and lapse on termination for misconduct, the exercise period and lapse of unexercised options.',
        'Explanatory statement (Part C): description of the scheme, total options or benefits, classes of eligible employees, vesting requirements and maximum vesting period, exercise or purchase price or pricing formula, and other particulars.',
        'Nominee directors of institutions may take grants only if their nominating contract allows it, they do not renounce the grant to the institution, and the contract is filed with the company and the exchanges.',
        'Variation: by special resolution, if not prejudicial to employees, with full details, rationale and beneficiaries in the notice; changes needed only to meet regulatory requirements need no shareholder approval.',
        'Repricing of unexercised options, SARs or shares, vested or not, is allowed if a fall in the share price has made the scheme unattractive, the repricing is not detrimental to employees and shareholders approve by special resolution.',
        'Winding up: surplus money or shares in the trust go to repay the loan, to employees, or (with shareholder approval) to another scheme, as the compensation committee recommends.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t10', title: 'Rights of employees: non-transferability, death, exit and transfer',
    key: 'Options, SARs and other benefits are personal: they cannot be transferred, pledged or otherwise alienated and only the grantee may benefit; on death in service everything granted vests at once in the legal heirs or nominees, on permanent incapacity it vests in the employee that day, on resignation or termination unvested grants lapse while vested ones may be kept under the committee’s terms, and grants continue on transfer to an associate or under a scheme of arrangement.',
    body: [
      { type: 'list', items: [
        'For ESOS and SARs the company or trustee may fund, or let empanelled brokers fund, the exercise price, tax and expenses, recovered from the sale of some of the shares (a “cashless exercise”).',
        'The treatment of grants of employees moving under a merger, demerger or arrangement is set out in that scheme and must not prejudice the employee.',
        'SEBI’s FAQs say grants to directors who retire continue to vest on schedule, subject to company policy.',
        'Option holders have no dividend or voting rights until shares are issued on exercise.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t11', title: 'Listing, pre-IPO schemes, certificates and accounting',
    key: 'Shares newly issued under a scheme are listed at once on every exchange where existing shares trade, after the company files the SEBI-format statement and takes in-principle approval before granting options or SARs; a company may make fresh grants under a pre-IPO scheme only after shareholders ratify it post-IPO, may not vary pre-IPO grants without a special resolution, appoints a merchant banker until in-principle approval, and places a secretarial auditor’s certificate of compliance before every AGM.',
    body: [
      { type: 'list', items: [
        'Shares from options granted before an IPO are listed on exercise, subject to ICDR and the in-principle approval requirement.',
        'Corporate-action adjustments to pre-IPO grants need no fresh approval.',
        'When a holding company grants benefits to a subsidiary’s employees, the cost is disclosed in the subsidiary’s notes to accounts; any reimbursement is disclosed by both companies.',
        'The Board discloses scheme details as SEBI specifies, in addition to Companies Act disclosures.',
        'Companies follow the accounting standards under s.133 (Ind AS 102, share-based payment) and the ICAI Guidance Note on employee share-based payments.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t12', title: 'Administering ESOS, ESPS, SAR, GEBS and RBS',
    key: 'ESOS and SAR schemes need disclosures to grantees, a minimum vesting period of one year (waived on death or permanent incapacity, and credited for time held under a merged company’s scheme) and give no shareholder rights until shares are issued; the company sets the exercise or purchase price freely within accounting rules; ESPS shares are locked in for at least one year; and GEBS and RBS may hold the company’s shares only up to 10% of the scheme’s total assets (lowest of book, market or fair value), certified by the secretarial auditor.',
    body: [
      { type: 'list', items: [
        'ESOS: if options are not exercised in time, money paid may be forfeited; if they fail to vest because conditions were not met, it may be refunded. The company may also set a lock-in on shares issued on exercise.',
        'ESPS: shares under the scheme carry a minimum lock-in of one year from allotment, adjusted for lock-in already served under a merged company’s scheme and lifted on death or permanent incapacity.',
        'SAR: may be cash-settled or equity-settled at the company’s choice (only equity-settled SARs fall under the Regulations); fractional shares are paid in cash.',
        'GEBS and RBS: must state their benefits and operation; RBS must also comply with retirement-benefit laws.'
      ] },
      { type: 'example', text: 'An employee holds 1,000 vested equity-settled SARs with a SAR price of ₹200. On exercise the market price is ₹290. Appreciation = (290 − 200) × 1,000 = ₹90,000. Settled in shares at ₹290, that is 90,000 ÷ 290 = 310.34 shares: the employee receives 310 shares and ₹98.60 in cash for the 0.34 fraction. Had the grant been options with an exercise price of ₹200, the employee would instead pay ₹2,00,000 to receive 1,000 shares worth ₹2,90,000.' }
    ]
  },
  {
    id: 'smcf-12-t13', title: 'LODR provisions and stock exchange formalities for employee schemes',
    key: 'Under LODR Regulation 17(6) shareholders approve fees and compensation of non-executive directors, including limits on stock options to them each year and in total, and grants under ESOP or ESPS schemes are disclosed under Regulation 30 if material; before granting, a company seeks in-principle approval with the scheme, the Regulation 10(b) statement, notice and special resolution, secretarial auditor’s and merchant banker’s certificates, lists of large grantees and the trust deed, and after each exercise it applies for listing with the Regulation 10(c) statement, allotment resolution, money-receipt certificate, allottee list and undertakings.',
    body: [
      { type: 'list', items: [
        'Regulation 30 disclosure covers options granted, the pricing formula, options vested, exercised and lapsed, money realised, shares arising, variations and diluted EPS (SEBI circular of 9 September 2015).',
        'The module gives the Regulation 30 deadline as 24 hours. Since the July 2023 amendment it is 30 minutes for Board decisions, 12 hours for events arising within the company and 24 hours for events from outside.',
        'Pre-issue also lists: promoters, employees granted more than 5% of the year’s grants or 1% or more of issued capital, annual report, specimen certificate, company confirmation, SEBI undertakings, reconciliation, disclosure document (ESOS and SAR) and fee.',
        'Post-issue also needs: depository credit confirmation from the RTA, an auditor’s certificate of compliance and lock-in, a reconciliation of shares approved, allotted and outstanding, and an undertaking that the company has complied, is not restrained, has received the money and is not in breach of the Delisting Regulations or SEBI’s 2017 restrictions. The money-receipt certificate may be filed quarterly for schemes other than ESPS.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t14', title: 'Procedure for an ESOP by a listed company',
    key: 'A listed company drafts the plan under the Companies Act and SBEB Regulations, passes a Board resolution approving it, appointing a merchant banker and calling a general meeting, passes a special resolution (filing MGT-14 within 30 days for each resolution), obtains in-principle approval, issues grant letters and option certificates, lets options vest after at least a year, receives exercise letters, allots shares at a Board meeting, credits them to demat accounts and lists them.',
    body: [
      { type: 'list', items: [
        'Board notice at least 7 days ahead; general meeting notice at least 21 clear days ahead.',
        'Grant letter with acceptance form; option certificates issued on acceptance and any upfront payment.',
        'Vesting letter with exercise form; allotment at Board meetings held at intervals during the exercise period.',
        'Independent directors cannot receive stock options (s.149(9) of the Companies Act and the SBEB definition of employee).'
      ] },
      { type: 'draft', title: 'Special resolution approving an employee stock option scheme', lines: [
        '“RESOLVED THAT pursuant to section 62(1)(b) and other applicable provisions of the Companies Act, 2013, the rules made thereunder, the SEBI (Share Based Employee Benefits and Sweat Equity) Regulations, 2021 and the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015, approval of the members be and is hereby accorded to the {{Name}} Employee Stock Option Scheme {{year}} (“the Scheme”) and to the Board, [[acting through its Nomination and Remuneration Committee designated as the Compensation Committee]], to create, grant, offer and allot from time to time to eligible employees of the Company, [[excluding promoters, members of the promoter group, independent directors and directors holding more than ten per cent of the outstanding equity shares]], not more than {{number}} options exercisable into not more than {{number}} equity shares of ₹{{face value}} each.',
        'RESOLVED FURTHER THAT [[the options shall vest not earlier than one year and not later than {{number}} years from the date of grant]], shall be exercisable within {{number}} years from vesting at an exercise price of ₹{{price}} per share [[or such price as the Committee may determine in accordance with the applicable accounting standards]], and the Scheme shall be implemented [[directly by the Company / through the {{Name}} Employee Welfare Trust]].',
        'RESOLVED FURTHER THAT the shares allotted on exercise shall rank pari passu with the existing equity shares, [[the number of options and the exercise price shall be adjusted fairly for corporate actions such as bonus, split or rights issues]], and the Board be authorised to obtain in-principle approval and listing of the shares and to do all acts necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'smcf-12-t15', title: 'Sweat equity under the Companies Act',
    key: 'Sweat equity shares (s.2(88)) are equity shares issued to directors or employees at a discount or for non-cash consideration for know-how, intellectual property rights or value additions; under s.54 they must be of an existing class, authorised by special resolution stating the number, market price, consideration and the classes of recipients, rank pari passu with other equity, and — for unlisted companies — follow Rule 8: a registered valuer’s price and valuation, a cap of 15% of paid-up capital a year and 25% in total (50% for start-ups within ten years of incorporation) and a three-year lock-in.',
    body: [
      { type: 'list', items: [
        'Any company may issue sweat equity: one-person, private, public, Section 8, listed or unlisted.',
        'ESOP versus sweat equity: an option vests no earlier than a year after grant and the employee pays the exercise price; sweat equity is allotted at once with no vesting, as a reward for a contribution already made or committed.',
        'Employee under Rule 8: a permanent employee working in India or abroad, a director (whole-time or not), or such a person of a subsidiary or holding company.',
        'Value additions: actual or expected economic benefits from an expert or professional’s know-how or IP, not already paid for or included in normal remuneration.',
        'The gist of the valuation report is sent to members with the notice. The special resolution is valid for 12 months.',
        'Sweat equity is not a preferential issue: ICDR Regulation 2(1)(nn) and Rule 8(13) exclude it.'
      ] },
      { type: 'section', act: 'Companies Act, 2013', sec: '54', name: 'Issue of sweat equity shares', text: '(1) A company may issue sweat equity shares of a class of shares already issued if (a) the issue is authorised by a special resolution; (b) the resolution specifies the number of shares, the current market price, the consideration if any, and the class or classes of directors or employees to whom they are to be issued; and (d) in the case of a listed company, they are issued in accordance with SEBI’s regulations, and otherwise in accordance with the prescribed rules. (2) The rights, limitations, restrictions and provisions applicable to equity shares apply to sweat equity shares, whose holders rank pari passu with other equity shareholders.' },
      { type: 'p', text: 'Whether sweat equity may go to an independent director is not settled expressly: s.149(9) bars only stock options, and both the Rules and the SBEB Regulations define employee for sweat equity to include any director. In practice it would sit uneasily with independence, since the shares must reward know-how or IP the director contributes.' }
    ]
  },
  {
    id: 'smcf-12-t16', title: 'Sweat equity by listed companies under the SBEB Regulations',
    key: 'A listed company may issue sweat equity to employees and directors for know-how, IP or value additions up to 15% of paid-up capital a year and 25% in total (IGP companies 15% a year and 50% in total for ten years from incorporation), priced as a preferential issue to non-QIBs, with each issue approved by a separate special resolution valid for 12 months carrying Schedule II disclosures, promoter recipients approved also by a majority of non-promoter votes, the IP valued by a merchant banker with a CA’s certificate, and lock-in as for preferential issues.',
    body: [
      { type: 'list', items: [
        'Employee for sweat equity: an employee working in India or abroad, or a director, whole-time or not.',
        'Schedule II disclosures: number of shares; current market price; valuation of the know-how, IP or value addition with the report or its basis; names of recipients and their relationship to the company; consideration; issue price; effect on the managerial-remuneration ceiling; adherence to SEBI’s accounting policies; diluted EPS.',
        'Promoters and promoter group: approved by a simple majority of shareholders, with postal ballot or e-voting, and promoters may not vote.',
        'Valuation: by a merchant banker, who may consult experts and must obtain an independent CA’s certificate that the valuation follows accounting standards.',
        'Accounting: non-cash consideration that is a depreciable or amortisable asset is capitalised; otherwise it is expensed.',
        'Managerial remuneration: sweat equity to a director or manager for non-cash consideration that cannot be capitalised counts towards the limits under ss.196 and 197.',
        'If the company later makes a public issue, ICDR lock-in and promoters’ contribution rules apply; acquisitions of sweat equity are subject to the Takeover Regulations.',
        'Within 7 days of issue the company tells the exchanges the number, price, amount received, recipients and the change in capital and shareholding; the secretarial auditor’s certificate of compliance is placed before the next general meeting.',
        'Unlisted companies going public after issuing sweat equity must comply with ICDR.'
      ] }
    ]
  },
  {
    id: 'smcf-12-t17', title: 'Procedure for issuing sweat equity shares',
    key: 'The company settles the number, market price, consideration and recipients, holds a Board meeting (7 days’ notice) to approve the proposal and call a general meeting (filing MGT-14), passes a special resolution at a meeting called on 21 clear days’ notice and files MGT-14, allots within 12 months by Board resolution, files PAS-3 within 30 days, obtains listing approval if listed, and places the secretarial auditor’s certificate before the next general meeting.',
    body: [
      { type: 'list', items: [
        'Listed companies issuing to promoters: simple majority with postal ballot, promoters abstaining, a separate resolution for each issue.',
        'Unlisted companies: registered valuer’s fair price and IP valuation report addressed to the Board; gist sent with the notice; three-year lock-in.',
        'The module’s check-point list mixes the listed and unlisted rules; for listed companies the lock-in follows ICDR’s preferential-issue rules and the IP is valued by a merchant banker.'
      ] }
    ]
  }
];
LEARN.smcf['smcf-12'].cases = {};

/* ───────────── Chapter 13 · Listing and Issuance of Securities in IFSC ───────────── */
LEARN.smcf['smcf-13'] = [
  {
    id: 'smcf-13-t01', title: 'Why list in an IFSC',
    key: 'An International Financial Services Centre such as GIFT City lets Indian and foreign issuers raise money from global investors in foreign currency from Indian soil; s.23(3) of the Companies Act, notified on 28 September 2020, allows Indian public companies to list equity in permissible foreign jurisdictions including the IFSC, and the IFSC has its own stock exchanges, clearing corporations and depositories regulated by the International Financial Services Centres Authority.',
    body: [
      { type: 'p', text: 'International capital drives growth, and the IFSC is meant to tap global flows for India’s needs while giving international issuers a competitive platform. Before IFSCA existed, equity listing in the IFSC was governed by a patchwork: SEBI’s IFSC Guidelines, 2015, parts of the ICDR Regulations, the Companies Act and the depository receipts scheme. IFSCA, set up under the IFSCA Act, 2019, replaced this with a single code built on global practice and ease of doing business.' },
      { type: 'list', items: [
        'Cross-border listing lets a company pick an exchange that suits its financing needs beyond its home market.',
        'IFSCA allowed start-ups to list (to build a fintech ecosystem) and SPACs to list (so sponsors can raise money for acquisitions).',
        'It enabled listing of green, social, sustainability and sustainability-linked bonds, to make the IFSC a centre for sustainable finance in line with the Paris Agreement and the SDGs.',
        'Market infrastructure institutions in GIFT-IFSC: two international stock exchanges (India INX and NSE IFSC), their clearing corporations, and depositories.'
      ] },
      { type: 'casestudy', text: 'Dr. Reddy’s Laboratories made the first listing of depository receipts in the IFSC in December 2020, and IRFC listed US$500 million of green bonds exclusively on IFSC exchanges in January 2022.', ref: 'cs-01' },
      { type: 'p', text: 'In 2024 the Government notified the Companies (Listing of equity shares in permissible jurisdictions) Rules and amended the FEMA non-debt rules so that Indian public companies, listed or unlisted, can list equity directly on IFSC exchanges. IFSCA has also replaced the 2021 Regulations described in this chapter with the IFSCA (Listing) Regulations, 2024; check the current thresholds before relying on the figures below.' }
    ]
  },
  {
    id: 'smcf-13-t02', title: 'The IFSCA (Issuance and Listing of Securities) Regulations, 2021',
    key: 'Notified on 16 July 2021, the Regulations are a single framework for issuing and listing specified securities and debt securities by companies incorporated in the IFSC, in India or in a foreign jurisdiction, with dedicated chapters for start-ups, SMEs, SPACs and ESG debt; an MCA notification of 5 August 2021 under s.393A exempts foreign companies from the prospectus rules of ss.387–392 for offers in the IFSC, which made foreign listings possible.',
    body: [
      { type: 'list', items: [
        'Specified securities: equity shares and convertible securities. SR equity shares carry superior voting rights.',
        'Debt securities: non-convertible instruments that create or acknowledge debt, including debentures and bonds.',
        'Depository receipt: a negotiable instrument representing underlying securities of a company listed in another jurisdiction.',
        'Foreign jurisdiction: a country other than India whose securities regulator signs the IOSCO multilateral MoU (Appendix A) or a bilateral MoU with IFSCA, and which is not on FATF’s high-risk or non-cooperating lists.',
        'SPAC: a company with no operating business formed mainly to effect a business combination, that is, a merger, amalgamation or acquisition of shares or assets of operating companies.',
        'Key managerial personnel: the core management team one level below the executive directors, functional heads, KMP under the Companies Act and anyone the issuer declares.',
        'Listed company: one whose specified securities or DRs are listed on an IFSC exchange. Lead manager: the merchant banker managing the issue and running the book.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t03', title: 'Applicability and who may list',
    key: 'The Regulations cover IPOs and FPOs of specified securities, listing by start-ups and SMEs, secondary listings, SPAC IPOs, rights and preferential issues, depository receipts, debt securities and ESG debt; any issuer must be validly incorporated, operate under its constitution and list in line with its home law, and is barred if it or its promoters, promoter group, controlling shareholders, directors or selling shareholders are debarred from the capital market, wilful defaulters or fugitive economic offenders.',
    body: [
      { type: 'p', text: 'Securities to be listed must be freely transferable and held in demat form. IFSCA may add other securities to the list of what can be issued and listed.' }
    ]
  },
  {
    id: 'smcf-13-t04', title: 'Initial public offer in the IFSC',
    key: 'An issuer may make an IPO if it has operating revenue of at least US$20 million in the preceding year or an average consolidated pre-tax profit of at least US$1 million over three years, and has been in business at least three years before filing; the issue must be at least US$15 million, and it succeeds only if at least 75% is subscribed by at least 200 subscribers.',
    body: [
      { type: 'p', text: 'The module’s round-up lists the three conditions with “or”; the Regulations read the revenue and profit tests as alternatives, with the three-year business history required in addition.' },
      { type: 'example', text: 'A Singapore fintech with operating revenue of US$18 million last year and pre-tax profits of US$0.8 million, US$1.1 million and US$1.4 million over three years, in business for five years, plans a US$40 million IPO on an IFSC exchange. It fails the revenue test but its average profit is US$1.1 million, so it qualifies. The issue clears the US$15 million minimum; it will succeed only if bids reach US$30 million (75%) from at least 200 investors.' }
    ]
  },
  {
    id: 'smcf-13-t05', title: 'Follow-on offers, fast track and rights or preferential issues',
    key: 'A listed issuer may make a follow-on offer with merchant bankers as lead managers and full, true disclosures; shares offered for sale must have been held for a year before filing (with exceptions for merger shares and bonus shares on year-old holdings); a fast-track FPO is open to issuers listed 18 months with three years’ clean compliance, no pending IFSCA show-cause notice, no qualified audit opinions and no disclosed material irregularities; rights and preferential issues follow exchange and IFSCA requirements.',
    body: [
      { type: 'list', items: [
        'Holding period counts time held as convertible securities or DRs before conversion.',
        'Bonus shares count only if issued out of free reserves and premium existing at the end of the year before filing, not revaluation reserves or unrealised profits.',
        'If the issuer has been listed less than three years, the clean-compliance and audit-opinion tests run from listing.',
        'The offer document contains a summary, risk factors, general information, capital structure and other material disclosures; IPO rules on timing, size, pricing, offer period, subscription, underwriting, allotment, listing, post-issue reports and the ban on incentives apply to FPOs.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t06', title: 'Listing by start-ups and SMEs',
    key: 'A start-up may list with or without a public offer if it files within ten years of incorporation, its turnover has never exceeded US$20 million in any year, and it is innovating or has high potential for jobs or wealth creation; an SME may list if its turnover has never exceeded US$50 million; public issues are US$2–15 million with reservations of up to 20% for employees, directors and shareholders of listed group companies, and need 75% subscription from at least 50 subscribers.',
    body: [
      { type: 'list', items: [
        'In-principle approval: the exchange decides within 30 days of complete information; with several exchanges, one is chosen as designated exchange.',
        'Listing without a public offer: an information document filed with IFSCA (with fee) and the exchanges, with the lead manager’s due-diligence certificate.',
        'Reservations are on a competitive basis and disclosed in the offer document.'
      ] },
      { type: 'p', text: 'The module’s test question describes a start-up whose turnover exceeded US$20 million in a year. Because the test is “any of the financial years since incorporation”, that start-up is not eligible under the start-up route even though it filed within ten years; it could consider the SME route if its turnover never exceeded US$50 million.' }
    ]
  },
  {
    id: 'smcf-13-t07', title: 'Special purpose acquisition companies: concept and eligibility',
    key: 'A SPAC is a shell company with no operating business that raises money through an IPO, keeps it in escrow and then acquires an operating business; a SPAC from the IFSC, India or a foreign jurisdiction may list in the IFSC if no target has been identified before the IPO, it has redemption and liquidation provisions, and its sponsor has a disclosed track record in SPACs, business combinations, fund management or merchant banking; the IPO must be at least US$50 million and sponsors hold 15–20% of post-issue capital.',
    body: [
      { type: 'p', text: 'SPACs boomed in the US as an alternative to a traditional IPO. The parties are the sponsors or founders, investors, underwriters and institutional PIPE investors who add money at the acquisition. The cycle runs: formation, IPO, proceeds into escrow, search for a target, shareholder vote on the combination, and liquidation if no deal closes within 36 months of listing.' },
      { type: 'list', items: [
        'Sponsors must also subscribe, before or with the IPO, at least the lower of 2.5% of the issue size or US$10 million.',
        'Minimum application US$100,000; at least 75% subscribed by at least 50 subscribers; no applicant allotted more than 10% of post-issue capital; allotment proportionate or discretionary as disclosed.',
        'The IPO may be underwritten; at least half the underwriting commission is deferred into escrow until the combination succeeds and is forfeited if the SPAC liquidates.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t08', title: 'SPAC investor protection: escrow, vote, redemption and liquidation',
    key: 'All SPAC IPO proceeds sit in an interest-bearing escrow controlled by an independent custodian, invested only in short-term investment-grade liquid instruments; the business combination needs approval of a majority of non-sponsor shareholders after a detailed prospectus, dissenters and holders on a change of control can redeem for their pro rata share of escrow, the target must be worth at least 80% of escrow, there may be no related-party link with sponsors, the deal must close within 36 months, and sponsors’ and the target’s insiders are locked in for a year.',
    body: [
      { type: 'list', items: [
        'Escrow interest may be withdrawn only for taxes and, with a special resolution of non-sponsor shareholders, for working capital.',
        'The 80% test excludes deferred underwriting commission and taxes on escrow income.',
        'If no combination closes in time, the escrow is liquidated and returned; sponsors do not share in the liquidation proceeds.',
        'The resulting company must meet IFSC listing eligibility within 180 days and then follows the continuing listing obligations.',
        'Lock-in of one year from closing applies to the sponsors and to the resulting company’s promoters, promoter group, controlling shareholders, directors and KMP.'
      ] },
      { type: 'example', text: 'A SPAC raises US$100 million. The underwriters’ commission is US$4 million, of which US$2 million is deferred into escrow; escrow interest has created US$0.5 million of tax liability. The target must have a fair value of at least 80% × (100 − 2 − 0.5) = US$78 million. If holders of 30% of the shares vote against the deal, they can redeem and receive about US$29.25 million (30% of the US$97.5 million net escrow), so the SPAC may need PIPE money to complete the purchase.' }
    ]
  },
  {
    id: 'smcf-13-t09', title: 'Secondary listing',
    key: 'A company already listed in India (outside the IFSC) or in a foreign jurisdiction may list its specified securities on an IFSC exchange without a public offer by applying in the manner the exchange specifies and meeting its and IFSCA’s requirements, or with a public offer, in which case the IPO rules on lead managers, in-principle approval, offer document, pricing, size, subscription, underwriting, allotment and listing apply.',
    body: [
      { type: 'p', text: 'Secondary listing lets a company already trading at home reach investors who prefer to deal in dollars in GIFT City without moving its primary listing. Without an offer, no new money is raised: existing shares or DRs simply become tradable on the IFSC exchange. With an offer, the company raises fresh capital and must meet the full IPO process, including a lead manager’s due diligence on the offer document.' },
      { type: 'list', items: [
        'Eligible: companies with specified securities listed in India outside the IFSC, or in a foreign jurisdiction as defined.',
        'Without public offer: application in the exchange’s format and compliance with the exchange’s and IFSCA’s requirements.',
        'With public offer: IPO provisions on lead managers, in-principle approval, offer document, timing, disclosures, pricing, offer period, size, minimum subscription, underwriting, allotment, listing, post-issue report and the ban on incentives apply as they would to an IPO.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t10', title: 'Depository receipts in the IFSC',
    key: 'A company incorporated in India (outside the IFSC) or a foreign jurisdiction may issue DRs if it is authorised to and its home law permits; the underlying securities must be freely transferable, in demat, fully paid, free of liens, ranking pari passu and listed at home before the DRs list; an IPO of DRs must be at least US$700,000, priced with the lead manager or by book building, open three to ten working days, with allotment, payment and refunds within five working days; DRs already listed elsewhere may list without an offer.',
    body: [
      { type: 'list', items: [
        'All DRs are freely negotiable.',
        'The issuer signs a dematerialisation agreement with the depository for the DRs.',
        'Listing is permitted only if subscriptions reach US$700,000; DRs list within the period the exchange sets.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t11', title: 'Listing debt securities in the IFSC',
    key: 'IFSC exchanges may list debt (standalone issues or medium-term note programmes) issued by IFSC entities, by Indian or foreign issuers in any currency other than the rupee, by supranational, multilateral or statutory bodies, by municipalities and government-notified SPVs (for example for smart cities), by sovereign-guaranteed issuers, and masala bonds; IFSC-incorporated issuers must list their debt, private placements need a minimum of US$100,000 per investor, ratings may come from IFSCA-registered, Indian or foreign agencies and must be disclosed if obtained.',
    body: [
      { type: 'list', items: [
        'Public issues require compliances such as a trustee and a debenture redemption reserve, as IFSCA or the exchange specifies.',
        'Exchanges may relax requirements for supranational and multilateral bodies, sovereign-guaranteed issuers and others IFSCA specifies.',
        'Masala bonds are rupee-denominated bonds sold abroad and settled in foreign currency, so investors, not the issuer, bear the currency risk.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t12', title: 'ESG debt securities',
    key: 'Green bonds fund projects with environmental benefits, social bonds fund projects for groups such as the poor, marginalised, unemployed, women, disabled and displaced, sustainability bonds combine both, and sustainability-linked bonds tie the coupon to the issuer’s performance on set KPIs while the money may go to general purposes; labels must align with ICMA principles, the Climate Bonds Standard, ASEAN or EU standards, an Indian authority’s framework or other international standards, and an independent external reviewer is mandatory.',
    body: [
      { type: 'list', items: [
        'Reviewer: independent of the issuer, its directors, senior management, KMP and advisers; paid so as to avoid conflicts; expert in ESG debt.',
        'Green, social and sustainability bonds disclose in the offer document the ESG objectives, how projects are evaluated and selected, the use of proceeds and how deployment will be tracked; after listing they report annually, until fully allocated, on utilisation, allocation and impact.',
        'Sustainability-linked bonds disclose the rationale and fit with the issuer’s sustainability and business strategy, and follow the pre- and post-issue duties of the standard they align with.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t13', title: 'Listing obligations in the IFSC',
    key: 'An IFSC-listed entity must prepare information under applicable accounting standards with an independent, qualified auditor, give exchanges and investors timely, accurate, plain-language and non-misleading information through channels with equal access, file periodic and event-based reports on time, and appoint a qualified company secretary as compliance officer responsible for conformity, coordination with IFSCA, exchanges and depositories, and the correctness of filings.',
    body: [
      { type: 'list', items: [
        'The listed entity must ensure its KMP, directors, promoters, controlling shareholders and others dealing with it meet the conditions the Regulations place on them.',
        'Periodic reports must let investors track performance over time and judge the entity’s current position.',
        'Disclosures follow the spirit as well as the letter of the rules, in the interest of all stakeholders.'
      ] }
    ]
  },
  {
    id: 'smcf-13-t14', title: 'Sustainable finance and fund management at the IFSC',
    key: 'IFSCA has a strategy for sustainable finance across capital markets, banking, insurance and fintech, helped by the IFSC’s cost and tax advantages — ESG-labelled debt listed on IFSC exchanges reached US$5,234 million in 2021–22 — and it replaced the SEBI-derived rules for AIFs, REITs, InvITs and portfolio managers with a single IFSCA (Fund Management) Regulations, 2022, based on the report of an expert committee chaired by Nilesh Shah submitted on 31 January 2022.',
    body: [
      { type: 'p', text: 'Funds in the IFSC were first governed by the SEBI AIF Regulations, with separate IFSCA frameworks later issued for REITs, InvITs and portfolio management, and nothing yet for funds aimed at non-institutional investors. The expert committee recommended a unified fund-management regime in line with other global centres. The module says the draft was approved in March 2022; the Regulations were notified in April 2022 and took effect on 1 May 2022, and IFSCA replaced them with the IFSCA (Fund Management) Regulations, 2025. Check the current version for registration categories and scheme thresholds.' }
    ]
  }
];
LEARN.smcf['smcf-13'].cases = {
  'cs-01': { title: 'First listings at GIFT-IFSC: Dr. Reddy’s DRs and IRFC green bonds', citation: 'NSE IFSC, 9 December 2020; IFSC exchanges, 24 January 2022', text: 'Dr. Reddy’s Laboratories, whose equity shares trade on BSE and NSE and whose American Depositary Receipts trade on the New York Stock Exchange, listed its depository receipts on NSE IFSC on 9 December 2020 as a secondary listing without a fresh offer. It was the first DR listing in the IFSC since the centre opened in 2015, and showed that an Indian company already listed abroad could add an IFSC line for international investors trading in dollars from GIFT City.\nOn 24 January 2022 Indian Railway Finance Corporation listed US$500 million of green bonds exclusively on IFSC exchanges, the first central public sector enterprise to list offshore bonds only in the IFSC rather than in London or Singapore. The issue sat within IFSCA’s ESG debt framework, which requires alignment with an international standard, an external review and annual reports on allocation and impact.' }
};

/* ───────────── Chapter 14 · Raising of Funds from Debt and Procedural Aspects ───────────── */
LEARN.smcf['smcf-14'] = [
  {
    id: 'smcf-14-t01', title: 'Why India needs a corporate bond market',
    key: 'A deep corporate bond market supplements bank credit with long-term money, steadies financing when equity markets are volatile, lets firms match asset and liability maturities and makes the economy less exposed to volatile capital flows; it gained urgency as banks’ bad loans rose and infrastructure needs grew, and regulators have added partial credit enhancement by banks, information repositories, electronic book building, tighter rating standards, ISIN consolidation, tri-party repo and removal of the 1% security deposit for public debt issues.',
    body: [
      { type: 'p', text: 'Banks remain India’s main lenders, but top-rated firms increasingly borrow through bonds. Infrastructure in particular needs very long-dated money that banks, funded by short-term deposits, cannot comfortably provide. A debenture or bond lets a company borrow directly from investors for a fixed term at a coupon; non-convertible debentures usually pay higher rates than convertible ones because they carry no equity upside.' },
      { type: 'list', items: [
        'Partial credit enhancement lets banks guarantee part of a bond so that it earns a higher rating.',
        'Exchanges and depositories run repositories of primary issues and secondary trades.',
        'Electronic book building brings transparency to private placements.',
        'Consolidating ISINs (fewer, larger issues) concentrates liquidity.',
        'Tri-party repo in corporate bonds on exchanges improves liquidity and price discovery.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t02', title: 'The debt market and its segments',
    key: 'India’s debt market has a government securities segment (Central and State Government securities, treasury bills, zero coupon and floating rate bonds), which dominates outstanding issues and trading, and a corporate segment of financial-institution bonds, PSU bonds and corporate debentures; government securities trade on the RBI’s Negotiated Dealing System, while corporate bonds, mostly privately placed, are now usually listed on BSE or NSE and held in demat with NSDL or CDSL.',
    body: [
      { type: 'list', items: [
        'Any legal entity may issue fixed income securities: governments, public bodies, statutory corporations, banks, institutions and companies.',
        'Holdings of government securities of banks, primary dealers and institutions are kept by the RBI; others hold through depositories.',
        'The Negotiated Dealing System is an electronic platform for government securities and money market dealing, including bids in RBI auctions, linked to the Securities Settlement System.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t03', title: 'Regulatory framework for debt securities',
    key: 'Debentures are governed by s.71 of the Companies Act with Rule 18 of the Share Capital and Debentures Rules; convertible debt follows ICDR disclosure norms for the equity it converts into; listed non-convertible securities follow Chapter V (Regulations 49–62) of LODR; and issue and listing follow the SEBI (Issue and Listing of Non-Convertible Securities) Regulations, 2021, notified 9 August 2021, which merged the 2008 debt securities and 2013 NCRPS regulations, with a single operational circular (first 10 August 2021, revised since) and the Debenture Trustee Regulations, 1993 alongside RBI rules.',
    body: [
      { type: 'list', items: [
        'The NCS Regulations cover debt securities, non-convertible redeemable preference shares, perpetual debt instruments and perpetual non-cumulative preference shares (and similar non-equity regulatory capital of banks and NBFCs), and commercial paper; together these are “non-convertible securities”.',
        'Debt securities: non-convertible instruments with a fixed maturity that create or acknowledge debt, secured or not, but not security receipts, securitised debt, RBI-regulated money market instruments or government bonds.',
        'The listing agreement between issuer and exchange is now replaced by LODR obligations.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t04', title: 'Main reforms under the NCS Regulations',
    key: 'The NCS Regulations let even a newly incorporated entity (other than an unlisted REIT or InvIT) list privately placed debt if it issues only to QIBs on the EBP platform; removed the AA- rating and three-year tenure floors for public NCRPS, the four-issue cap per shelf prospectus and the ₹100 crore minimum for public debt; cut the abridged prospectus to about ten pages; made debenture trustees and their due diligence mandatory even for private placements; allowed call and put options in private placements with a 12-month exercise gap; and made EBP compulsory for private placements of ₹50 crore or more a year.',
    body: [
      { type: 'list', items: [
        'Earlier, an issuer needed a three-year track record to tap the listed bond market; the new route helps infrastructure SPVs, new NBFCs and listed REITs and InvITs.',
        'Roll-over of debt securities may now be approved by e-voting as well as postal ballot.',
        'Risk factors must follow set parameters covering risks of the issuer and the instrument.',
        'An issuer that has cured a payment default at least 30 days before filing may file a shelf prospectus.',
        'Security may be created over assets of the issuer, its subsidiaries, holding or associate companies, in line with the Companies Act.',
        'NBFCs and housing finance companies give asset-liability management disclosures even in private placements.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t05', title: 'Debentures under the Companies Act and their types',
    key: 'A debenture (s.2(30)) includes debenture stock, bonds and any instrument evidencing a company’s debt, secured or not; under s.71 convertible debentures need a special resolution, debentures cannot carry votes, a debenture redemption reserve is created where the Rules require, debenture trustees are mandatory when offering to the public or more than 500 members, and the Tribunal can restrain further borrowing or order redemption; debentures are classed by security, tenure, convertibility and negotiability.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '71', name: 'Debentures', text: '(1) A company may issue debentures with an option to convert them into shares, wholly or partly, at redemption, if approved by special resolution. (2) No debentures shall carry voting rights. (4) A debenture redemption reserve shall be created out of profits available for dividend, to be used only for redemption. (5) No prospectus or offer to the public or to more than 500 members shall be made unless debenture trustees are appointed. (7) A clause exempting a trustee from liability for breach of trust where he fails to show due care is void, subject to exemptions agreed by holders of three-fourths in value. (9) If the trustee concludes that assets are or may become insufficient, it may petition the Tribunal to restrict further liabilities. (10) On failure to redeem or pay interest, the Tribunal may order immediate redemption. (11) A contract to take up and pay for debentures may be enforced by specific performance.' },
      { type: 'list', items: [
        'Security: secured debentures carry a charge, usually on immovable property; unsecured (“naked”) debentures carry higher interest and higher risk.',
        'Tenure: redeemable within 10 years under Rule 18 (up to 30 years for infrastructure companies), at par or premium; the module calls irredeemable debentures by the heading of convertibility, but Indian companies cannot issue perpetual debentures except as regulated capital of banks and NBFCs.',
        'Convertibility: fully convertible, non-convertible, partly convertible (a convertible and a redeemable part) and optionally convertible at the holder’s choice.',
        'Negotiability: bearer debentures pass by delivery; registered debentures pass only by registered transfer and are paid to the registered holder. Listed debentures today are held in demat.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t06', title: 'Market-linked debentures',
    key: 'Market-linked debentures return the principal with a coupon tied to equity indices, derivatives, MIBOR, inflation or other benchmarks rather than a fixed rate; only principal-protected instruments count as debt securities under the NCS Regulations, the issuer needs net worth of at least ₹100 crore, ratings carry the prefix “PP-MLD”, and the offer document must show a scenario analysis, model-risk and credit-risk warnings, annualised returns, valuation sources, distributor commissions and premature redemption terms.',
    body: [
      { type: 'p', text: 'A plain NCD pays a fixed coupon and repays principal at maturity. An MLD is a structured product: when the market does well it can beat an NCD; when it does badly the return can be nil, although the principal remains protected (subject to the issuer’s credit). Investors therefore take model risk, because the payoff depends on derivative hedges that may not behave as the models predict.' },
      { type: 'p', text: 'Since the Finance Act, 2023, gains on MLDs are taxed as short-term capital gains whatever the holding period, which removed their earlier tax advantage, and SEBI has since tightened the framework further (including higher minimum ticket sizes and independent valuation). Check the current operational circular.' }
    ]
  },
  {
    id: 'smcf-14-t07', title: 'Bonds: kinds and risks',
    key: 'A bond is a debt instrument under which the issuer repays the face value at maturity and pays a coupon, usually half-yearly or yearly; kinds include fixed-rate, floating-rate, inflation-indexed, perpetual, callable and puttable, zero-coupon, convertible, green, municipal, secured or unsecured bonds and government securities; investors face interest rate, credit, inflation, reinvestment and liquidity risk.',
    body: [
      { type: 'list', items: [
        'Callable bonds pay a higher coupon because the issuer may redeem early when rates fall; puttable bonds pay less because the investor may demand early repayment.',
        'Zero-coupon bonds are issued at a discount and redeemed at par.',
        'Government securities are treated as risk-free and are the benchmark for pricing other bonds.',
        'Interest rate risk: when market rates rise, existing bond prices fall. Reinvestment risk: when rates fall, coupons and principal are reinvested at lower yields.'
      ] },
      { type: 'example', text: 'A company holds a 3-year bond of face value ₹1,000 with an 8% annual coupon. If market yields on similar bonds rise to 9%, the bond’s price falls to about 80/1.09 + 80/1.09² + 1,080/1.09³ ≈ ₹974.7, because a buyer can now get 9% elsewhere. If yields fall to 7%, the price rises to about ₹1,026.2. Selling before maturity therefore exposes the holder to interest rate risk; holding to maturity returns the full ₹1,000.' }
    ]
  },
  {
    id: 'smcf-14-t08', title: 'Online bond platform providers',
    key: 'Under SEBI’s circular of 14 November 2022 and Regulation 51A of the NCS Regulations, anyone running an electronic platform (other than an exchange or EBP) on which listed or to-be-listed debt is offered must be an Indian company registered as a stock broker in the debt segment and approved by an exchange, may offer only listed debt and debt being listed through a public issue, and must have a CS as compliance officer, two experienced KMP, SCORES access, robust technology and risk management, and redress complaints within 30 days.',
    body: [
      { type: 'list', items: [
        'It must follow the advertisement code, disclose conflicts with related parties, keep data secure and retrievable, and have procedures for suspensions, cancellations and system failures.',
        'Minimum disclosures for each bond: issuer, security name and ISIN; secured or unsecured; seniority; mode and date of issue; rating, agency, date and rationale; face value and clean and dirty price; coupon type, rate and frequency; maturity; debenture trustee; current yield and yield to maturity with calculation; offer documents.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t09', title: 'Electronic Book Provider mechanism: who and what',
    key: 'Most corporate bonds are privately placed, and before 2016 they were negotiated by telephone with little transparency; SEBI’s circular of 21 April 2016 created the Electronic Book Provider platform for online bidding and allotment, now compulsory for private placements of debt and NCRPS of ₹50 crore or more in a year (single, shelf or cumulative issues, including green shoe), for all placements by issuers under three years old, and for regulatory capital instruments of banks and NBFCs; QIBs and non-QIBs authorised by the issuer may bid.',
    body: [
      { type: 'list', items: [
        'Smaller issues, municipal debt, commercial paper and certificates of deposit may use the platform voluntarily.',
        'The issuer complies with s.42 of the Companies Act, counting non-QIBs bidding through arrangers towards the private-placement limits.',
        'The placement memorandum and term sheet go to the EBP at least two working days before opening (five for a first-time issuer) and state the issue size and green shoe (not more than five times the base), coupon type, bid dates, minimum bid lot, open or closed bidding, uniform or multiple yield allotment, settlement route and T+1 or T+2 cycle.',
        'An estimated cut-off yield may be given to the EBP at least an hour before bidding opens; it stays secret unless the issuer withdraws because the actual cut-off is higher.',
        'After closing, the issuer posts allotment details by investor category.',
        'Participants enrol once with KYC through SEBI-registered KYC agencies; no bots or algorithms; a participant may bid through arrangers up to the lower of ₹100 crore or 5% of the base issue; arrangers disclose proprietary, client and consolidated bids.'
      ] },
      { type: 'p', text: 'The module cites the 2021 and October 2022 operational circulars; SEBI issued a fresh master circular for NCS issues in 2024 and has amended EBP rules since. Check the current version for thresholds.' }
    ]
  },
  {
    id: 'smcf-14-t10', title: 'EBP bidding, allotment, settlement and withdrawal',
    key: 'Bidding runs 9 a.m. to 5 p.m. on exchange working days for at least an hour, announced a working day ahead; bids are anonymous and in price, coupon (four decimals) or spread; in the last ten minutes bids may only improve; allotment follows price-time or yield-time priority on a uniform or multiple yield basis, pro rata on ties; an anchor portion up to 30% of the base issue may be allotted at the issuer’s discretion; pay-in is T+1 or T+2 via clearing corporation or escrow; defaulting bidders are barred for 30 days, and an issuer that withdraws without good reason for seven days.',
    body: [
      { type: 'list', items: [
        'Bid timing may be changed at most twice, at least a day before bidding.',
        'Coupon fixed by issuer: bids are in price. Coupon discovered: bids are in coupon or spread.',
        'Open bidding shows cumulative demand at each level in real time; closed bidding shows it after closing.',
        'Issuer withdrawal is penalty-free if the base issue is not fully bid, bidders default so the base cannot be met, or the cut-off yield exceeds the disclosed estimate (which the EBP then publishes).',
        'Escrow route: the escrow bank confirms receipts to the RTA, the RTA reconciles with the EBP and informs the issuer, the issuer initiates the corporate action, and the RTA then tells the bank to release funds. Pay-in from an unregistered account cancels the bid.',
        'Arrangers whose clients default three times are barred for seven days.',
        'The EBP provides the platform, publishes documents at once, keeps backups and audit trails, prevents fat-finger errors, handles bidding grievances, standardises procedures with other EBPs and is audited by a CISA at least yearly.'
      ] },
      { type: 'example', text: 'An NBFC places ₹200 crore of 3-year NCDs with the coupon to be discovered. Bids: A ₹80 crore at 8.10%, B ₹70 crore at 8.15%, C ₹60 crore at 8.20%. Sorted by yield, A and B fill ₹150 crore and C gets the remaining ₹50 crore, so the cut-off is 8.20%. Under uniform yield allotment, all three receive an 8.20% coupon and pay face value. Under multiple yield allotment, each pays a price adjusted to its own bid, so A, having bid 8.10%, pays a little above face value for an 8.20% coupon.' }
    ]
  },
  {
    id: 'smcf-14-t11', title: 'Request for Quote platform for secondary trades',
    key: 'Corporate bonds trade mostly over the counter, negotiated bilaterally and reported for settlement; since February 2020 BSE and NSE run Request for Quote platforms on which an initiator, named or anonymous, seeks quotes from one counterparty or all participants, deals are agreed on screen with an audit trail and settled straight through, and SEBI requires mutual funds, AIFs and portfolio managers (and IRDAI requires insurers) to route a set share of their corporate bond trades through RFQ.',
    body: [
      { type: 'list', items: [
        'Eligible securities: non-convertible securities, securitised debt, municipal debt, commercial paper, certificates of deposit, government securities, state development loans, treasury bills and others the exchanges specify.',
        'One-to-one mode sends a quote request to an identified counterparty; one-to-many sends it to all.',
        'Debt-segment stock brokers may bid on behalf of clients as well as on their own account.',
        'The aim is pre-trade transparency, pooled liquidity and better price discovery in a fragmented market.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t12', title: 'Issue compliances under the NCS Regulations and the CS’s role',
    key: 'For listed NCS issues — especially private placements, where no merchant banker is compulsory — the company secretary as compliance officer ensures in-principle approval, ISIN and depository arrangements, a debenture trustee and trust deed, a registrar, at least one credit rating, a recovery expense fund of 0.01% of the issue (up to ₹25 lakh), SEBI fees, working-day payments on an actual/actual basis, DRR or CRR, security and DLT-based covenant monitoring, EBP use, eligibility checks on promoters and directors, fair treatment of applicants, true and complete disclosures, honest advertising and no incentives.',
    body: [
      { type: 'list', items: [
        'Eligibility: no promoter or director is a wilful defaulter, fugitive economic offender, debarred or disqualified.',
        'Regulation 23: SCORES registration, fair and equitable treatment, no fraudulent device in issue or distribution.',
        'Regulations 27, 28 and 45: all material, true and adequate disclosures; audited financials in a placement memorandum not older than six months; the compliance officer’s name and contact details on the cover.',
        'Regulation 30: advertisements truthful and based on the offer document. Regulation 31: no incentive to apply except fees for services.',
        'The company secretary also tracks the large-corporate borrowing framework and LODR Chapter V.'
      ] },
      { type: 'draft', title: 'Board resolution for private placement of listed secured NCDs through EBP', lines: [
        '“RESOLVED THAT pursuant to sections 42, 71 and 179(3)(c) of the Companies Act, 2013, the Companies (Prospectus and Allotment of Securities) Rules, 2014, the Companies (Share Capital and Debentures) Rules, 2014, the SEBI (Issue and Listing of Non-Convertible Securities) Regulations, 2021 and the operational circular issued thereunder, and [[within the limits approved by the members by special resolution passed on {{date}} under section 42 read with Rule 14(1) and section 180(1)(c)]], the Board hereby approves the issue of up to {{number}} secured, rated, listed, redeemable non-convertible debentures of face value ₹{{amount}} each, aggregating up to ₹{{amount}} crore with a green shoe option of up to ₹{{amount}} crore, on private placement basis [[through the electronic book provider platform of {{stock exchange}}]], at a coupon to be discovered through bidding.',
        'RESOLVED FURTHER THAT the debentures shall be secured by [[a first ranking pari passu charge on the identified receivables of the Company with a security cover of at least {{number}} times]], that {{Name}} be appointed as debenture trustee and {{Name}} as registrar, and that the Company shall [[obtain a credit rating, deposit 0.01% of the issue size in the recovery expense fund and apply to the stock exchange for listing]].',
        'RESOLVED FURTHER THAT {{Name}}, Company Secretary and Compliance Officer, be authorised to finalise the placement memorandum and term sheet, make the bidding announcement, execute the debenture trust deed and do all acts necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'smcf-14-t13', title: 'Green debt securities: definition',
    key: 'Regulation 2(1)(q) of the NCS Regulations, as revised from February 2023, defines a green debt security as debt raised for renewable and sustainable energy, clean transport, climate adaptation, energy efficiency and green buildings, sustainable waste management, sustainable land use, biodiversity, pollution prevention (including India Cooling Action Plan sectors), circular economy products, blue bonds for water and the sustainable maritime economy, yellow bonds for solar energy and its supply chain, and transition bonds for moving to more sustainable operations in line with India’s NDCs.',
    body: [
      { type: 'p', text: 'Under the earlier framework, fifteen green issues raised about ₹4,539 crore over five years for renewable energy, low-carbon transport, sustainable land use, water and waste management, adaptation, efficiency and biodiversity.' },
      { type: 'p', text: 'The module quotes India’s 2015 pledges (33–35% lower emissions intensity of GDP and 40% non-fossil power by 2030). India’s updated NDC of August 2022 raised these to a 45% cut in emissions intensity from 2005 levels and 50% of installed electricity capacity from non-fossil sources by 2030, with the forest carbon sink of 2.5–3 billion tonnes of CO₂ equivalent unchanged. India crossed 50% non-fossil installed capacity in 2025.' }
    ]
  },
  {
    id: 'smcf-14-t14', title: 'Disclosures and duties for green debt issuers',
    key: 'SEBI’s circular of 6 February 2023 requires a green debt issuer to disclose its environmental objectives, project selection process and taxonomies, tracking system, projects (including refinancing) and financing/refinancing split, temporary use of unallocated money, and environmental and social risks with mitigation; after listing it reports utilisation verified by an external auditor, unutilised proceeds, project lists, impact metrics and BRSR Principle 6 data; it appoints an independent third-party reviewer, and uses proceeds only for the stated green purposes.',
    body: [
      { type: 'list', items: [
        'Transition bond issuers also show alignment with India’s NDCs.',
        'The annual report lists funded projects and amounts, qualitative and, where feasible, quantitative impact indicators with methods and assumptions (or why impact cannot be measured), and progress on the risk mitigation plan.',
        'Impact reporting is project by project, naming the reporting standards used.',
        'Third-party reviewers cover pre-issue processes and post-issue use of proceeds, tracking and impact reporting. The requirement was “comply or explain” for two years from February 2023, so it is now expected in full.',
        'The issuer keeps a decision-making process for continuing eligibility and ensures funded projects meet the stated objectives.'
      ] },
      { type: 'p', text: 'SEBI extended a similar framework to social bonds, sustainability bonds and sustainability-linked bonds in 2025; check the current NCS master circular.' }
    ]
  },
  {
    id: 'smcf-14-t15', title: 'Greenwashing and transition bonds',
    key: 'Greenwashing means false, misleading, unsupported or incomplete claims about sustainability; SEBI’s dos and don’ts of 3 February 2023 require green issuers to keep checking that their transition path actually reduces harm, never use green bond money for non-green purposes (disclosing any misuse and, if a majority of holders want, redeeming early), avoid misleading labels, hidden trade-offs and cherry-picked data, quantify negative externalities and never falsely claim third-party certification; transition bonds, under SEBI’s circular of 4 May 2023, carry the label “GB-T” and a published transition plan.',
    body: [
      { type: 'list', items: [
        'The transition plan sets interim targets with timelines (including how much emissions will fall), the implementation strategy, the technology used and the mechanism (such as a committee) to oversee use of funds.',
        'GB-T appears on the offer document cover, the term sheet and the centralised database for corporate bonds.',
        'Revisions to the plan are disclosed to the exchanges with reasons; the annual report shows the plan and progress.',
        'Transition finance helps carbon-intensive sectors such as steel and cement decarbonise; the module put the global market at about US$3.5 billion.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t16', title: 'Municipal bonds',
    key: 'Municipal debt securities are non-convertible debt of municipalities constituted under Article 243Q of the Constitution, issued under the SEBI (Issue and Listing of Municipal Debt Securities) Regulations, 2015, which set eligibility for public issues, listing for public and private issues, trading conditions and duties of issuers and intermediaries; since 2017 about a dozen city issues have raised roughly ₹2,000 crore for water supply, sewage treatment, waste and housing projects, and a municipality may issue a green bond if it meets the NCS green definition.',
    body: [
      { type: 'list', items: [
        'Taxes, fees and grants are not enough for urban infrastructure, so bonds offer an additional source of funds.',
        'Issuers include Pune (₹200 crore, June 2017), Greater Hyderabad, Indore, Bhopal, Visakhapatnam, Ahmedabad, Surat, Lucknow, Ghaziabad and Vadodara.',
        'Indore Municipal Corporation’s ₹244 crore issue in February 2023 was the first municipal green bond under SEBI’s framework.',
        'In January 2023 SEBI launched an information database for municipal issuers on its website (with a QR code): rules, FAQs, checklists, sample certificates, agreement templates and a due-diligence questionnaire for merchant bankers.'
      ] },
      { type: 'p', text: 'The module’s table of municipal issues has shifted rows (amounts and coupons do not line up with the issuers). Use it only as a general picture.' }
    ]
  },
  {
    id: 'smcf-14-t17', title: 'Inter-corporate and public deposits',
    key: 'Inter-corporate deposits are unsecured, largely unregulated loans between companies at rates above bank rates; public deposits by companies are governed by ss.73–76 of the Companies Act and the Acceptance of Deposits Rules, 2014, which define deposit widely but exclude listed categories, and allow only eligible public companies (net worth of ₹100 crore or turnover of ₹500 crore, with a special resolution filed with the ROC) to invite deposits from the public, for six to 36 months, with a deposit repayment reserve of 20% of next year’s maturities.',
    body: [
      { type: 'list', items: [
        'Not deposits: money from governments or government-guaranteed sources; foreign banks, governments and multilaterals; banks, public financial institutions and insurers; other companies; commercial paper; share application money allotted within 60 days (or refunded within 15 days after); employee security deposits up to a year’s salary; non-interest amounts held in trust; money from a director declaring it is not borrowed; secured debentures and bonds; promoters’ unsecured loans stipulated by lenders; Nidhi deposits; trade advances (property, capital goods, goods or services appropriated within 365 days, security deposits, warranties, publication subscriptions); chit subscriptions; CIS money; and convertible notes of ₹25 lakh or more in one tranche received by a start-up, convertible or repayable within ten years.',
        'Companies accepting deposits within the s.180(1)(c) borrowing limit may use an ordinary resolution.',
        'Section 73 does not apply to banks, RBI-registered NBFCs and companies the Government notifies.',
        'Conditions: circular to members with financial statements, credit rating, number of depositors and amounts due; filed with the ROC 30 days before issue; repayment reserve deposited in a scheduled bank by 30 April; no default (or five years since a default was cured); security for secured deposits.'
      ] },
      { type: 'p', text: 'The module garbles the tenure rule as “less than 6 months or more than 36 months”; Rule 3(1) actually bars deposits repayable earlier than six months or later than 36 months from acceptance or renewal (short-term deposits of three months are allowed only within a small limit).' }
    ]
  },
  {
    id: 'smcf-14-t18', title: 'NBFCs: definition, registration and RBI powers',
    key: 'An NBFC is a company whose principal business is lending, investing in securities, leasing, hire-purchase, insurance or chits (or receiving deposits, for residuary NBFCs), not agriculture, industry, trading in goods, services or real estate; principal business means financial assets above 50% of total assets and financial income above 50% of gross income; it needs RBI registration under s.45-IA and net owned funds now being raised to ₹10 crore by March 2027; unlike banks, it cannot take demand deposits, issue cheques on itself or offer DICGC insurance.',
    body: [
      { type: 'list', items: [
        'Glide path for NOF: investment and credit companies ₹5 crore by March 2025 and ₹10 crore by March 2027; microfinance and factoring companies ₹7 crore and ₹10 crore (lower in the North East).',
        'Section 45-IA allows RBI to set NOF up to ₹100 crore, differing by category; NBFCs regulated by other regulators are exempt from registration.',
        'RBI may remove directors of private NBFCs (s.45-ID, added in 2019), supersede boards (s.45-IE), resolve NBFCs, inspect group companies and act against auditors (s.45MAA).',
        'Categories: investment and credit companies, microfinance institutions, infrastructure finance companies, factors, housing finance companies, core investment companies, account aggregators, peer-to-peer lending platforms, infrastructure debt funds and mortgage guarantee companies.',
        'There were about 9,700 NBFCs with assets of some ₹43 lakh crore in January 2023; they are vital to financial inclusion and filled the gap when banks were stressed after 2015.'
      ] }
    ]
  },
  {
    id: 'smcf-14-t19', title: 'Scale-based regulation, asset classification and governance of NBFCs',
    key: 'From 1 October 2022 RBI regulates NBFCs in four layers — base (non-deposit NBFCs under ₹1,000 crore, P2P, account aggregators, holding companies, NBFCs without public funds), middle (deposit-takers, non-deposit NBFCs of ₹1,000 crore or more, CICs, IFCs, HFCs, primary dealers, IDFs), upper (the top ten by size plus others RBI identifies) and an empty top layer — with layer-wise governance, a ₹1 crore cap per borrower on IPO financing, a risk management committee, a director with banking or NBFC experience, loan-to-director policies, ICAAP, core financial systems and NPA recognition tightened to 90 days for base-layer NBFCs by March 2026.',
    body: [
      { type: 'list', items: [
        'Government-owned NBFCs sit only in the base or middle layer for now.',
        'Provisioning (as tabled in the module): standard assets 0.40% (0.25% for smaller non-deposit NBFCs); sub-standard 10%; doubtful 100% of the unsecured part plus 20%, 30% or 50% of the secured part depending on age; loss assets written off.',
        'NPA glide path for base-layer NBFCs: more than 150 days overdue by March 2024, 120 days by March 2025, 90 days by March 2026; other layers were already at 90 days.',
        'Older corporate governance directions (2015) required audit, nomination and risk management committees, an IS audit every two years, fit-and-proper policies with declarations, deeds of covenant and quarterly reports, disclosure of registrations, ratings, penalties and asset-liability data, and rotation of the audit partner every three years.'
      ] },
      { type: 'p', text: 'RBI consolidated these rules in the Master Direction on Scale Based Regulation (October 2023), and separate 2021 guidelines now govern NBFC statutory auditors (a three-year term for the audit firm for larger NBFCs). In 2025 RBI also raised its limits on bank and NBFC lending against shares and for IPO financing; check the current directions.' }
    ]
  },
  {
    id: 'smcf-14-t20', title: 'Bank finance: fund-based facilities',
    key: 'Banks lend through fund-based facilities that pay out cash at once and earn interest or discount — term loans, overdrafts (clean or secured), cash credit against pledge or hypothecation of stock and receivables up to drawing power, bills purchased or discounted, and finance to leasing companies — and through non-fund facilities such as guarantees and letters of credit that earn commission; banks may give non-fund facilities to customers borrowing from no bank only with similar appraisal and reporting to credit bureaus.',
    body: [
      { type: 'list', items: [
        'Overdraft: drawing beyond the credit balance in a current account; temporary overdrafts (including drawing against cheques in clearing) rest on creditworthiness, secured overdrafts on deposits, policies, NSCs or shares.',
        'Cash credit: a running account for up to a year, renewable, limited to the lower of the sanctioned limit and drawing power (stock value less margin). Key cash credit means goods are pledged in a godown whose key the bank holds; hypothecation leaves goods with the borrower.',
        'Bills: demand bills are purchased, usance bills discounted, bills under LC negotiated. Documentary bills are D/P (documents against payment) or D/A (documents against acceptance); D/A bills become clean once delivered, so banks look at the drawee’s credit too.',
        'Leasing finance: banks finance leasing companies against hypothecated new equipment, repaid from rentals over up to five years or the asset’s life, for productive (not consumer) assets.',
        'Hire purchase versus hypothecation: under hire purchase the financier owns the asset until the hirer buys it; under hypothecation (defined in the SARFAESI Act) the borrower owns and holds it subject to the bank’s charge. Banks use hypothecation because owning, say, a bus would put them in the transport business and expose them to accident claims.'
      ] },
      { type: 'p', text: 'The module says cash credit is about 70% of bank credit. That was true decades ago; after RBI’s 2019 loan-system rules for large borrowers, working capital demand loans now form much of large companies’ bank credit.' }
    ]
  },
  {
    id: 'smcf-14-t21', title: 'Export and import finance',
    key: 'Under RBI’s export credit scheme (since 1967) exporters get pre-shipment (packing) credit to buy, make and pack goods, usually for up to 360 days at concessional rates, and post-shipment credit from shipment until proceeds arrive, by purchase, discount or negotiation of export bills or advances against bills or incentives, in rupees or foreign currency (PCFC and PSCFC); deemed exports to aid-funded projects, SEZs and the like qualify too; importers may use buyers’ credit from overseas banks, suppliers’ credit from the seller, or ECBs.',
    body: [
      { type: 'list', items: [
        'Packing credit not liquidated by export documents within 360 days loses the concessional rate.',
        'Post-shipment credit repays the packing credit and is itself repaid from export proceeds, for the period FEDAI specifies.',
        'For deemed exports the date of supply is the date of export and value is on a free-on-rail basis rather than free-on-board.',
        'PCFC runs up to 360 days and is liquidated by discounting export bills under the Export Bills Rediscounting scheme; PSCFC usually covers usance bills up to 180 days.',
        'Buyers’ credit costs a little more because an overseas bank lends; suppliers’ credit is cheaper because the seller lends against a down payment and instalments. Both must fit the DGFT’s foreign trade policy.'
      ] },
      { type: 'example', text: 'XYZ Ltd receives a UK order for 1,00,000 cotton shirts. Its bank grants packing credit to buy cloth and pay for cutting, stitching, checking, labelling and packing. After shipment XYZ submits the shipping and commercial documents; the bank purchases or discounts the export bill, uses the money to close the packing credit, and the post-shipment advance is closed when the UK importer’s bank pays.' }
    ]
  },
  {
    id: 'smcf-14-t22', title: 'Loans against securities and property, and credit default swaps',
    key: 'A loan against securities is a secured overdraft against pledged shares, mutual fund units, bonds, NSCs or insurance policies, usually for a year, with interest only on the amount used and the borrower keeping dividends and bonuses (equity at about 50% of value); a loan against property lends 50–65% of a property’s value under a mortgage for 10–15 years; a credit default swap transfers credit risk from a protection buyer, who pays a premium, to a protection seller, who compensates for loss on a credit event, now under RBI’s Credit Derivatives Directions, 2022.',
    body: [
      { type: 'list', items: [
        'LAS features: secured, typical rates in the module 12–15%, about 2% processing fee, rarely any prepayment charge.',
        'CDS Directions, 2022 versus 2013 guidelines: retail users may now buy protection to hedge; non-retail users (including corporates with ₹500 crore net worth) may hedge or trade; reference obligations include CP, CDs, NCDs, rated and some unrated bonds, but not ABS, MBS, credit-enhanced, convertible or option-embedded bonds, nor loans; only single-name CDS; HFCs, NABARD, SIDBI, EXIM Bank and NHB may be market makers; exchange-traded CDS are cash settled, non-retail OTC CDS physically settled, with auction settlement where the Determination Committee decides.'
      ] },
      { type: 'example', text: 'Zen Ltd pledges shares of Ten Ltd worth ₹10,00,000 through its depository to a bank for one year. At a 50% margin it may draw up to ₹5,00,000 as an overdraft and pays interest only on what it uses. It keeps receiving Ten Ltd’s dividends and bonus shares. If the share price falls so that the security no longer covers twice the outstanding amount, the bank will ask for more security or a repayment; at the end of the year Zen repays with interest and the pledge is released.' }
    ]
  },
  {
    id: 'smcf-14-t23', title: 'Bill discounting, forfaiting and factoring',
    key: 'Bill discounting turns an accepted trade bill into cash at once, less interest; forfaiting is non-recourse discounting of medium- and long-term export receivables (three to ten years), usually co-accepted (“avalised”) by the importer’s bank, which EXIM Bank facilitates; factoring is the sale of short-term receivables to a factor that typically advances 70–90% at once and pays the balance less charges on collection, with recourse, non-recourse, maturity, advance, undisclosed and invoice-discounting variants.',
    body: [
      { type: 'list', items: [
        'The Indian bill market stayed shallow because of stamp duty, buyers’ reluctance to accept bills, the dominance of cash credit and paperwork; first-class bills need acceptance by reputed companies or co-acceptance by banks. RBI’s bill market scheme dates from 1942 and its rediscounting scheme from 1970.',
        'Forfaiting steps: contract, shipment, documents in the forfaiter’s format co-accepted by the importer’s bank, discounting without recourse after commitment, discount and documentation fees, and the forfaiter collects at maturity.',
        'Factoring parties: seller, buyer and factor. The seller notifies buyers of the factor (their consent is not needed); the factor verifies invoices, advances funds and later returns the reserve less its fee.',
        'Factoring advantages: immediate cash, collection and paperwork handled by the factor, no added debt on the balance sheet, other assets left free, approval based on buyers’ credit.',
        'Factoring versus forfaiting: domestic or international versus international only; receivables versus negotiable instruments; short versus medium or long term; 80–90% versus up to 100%; ordinary goods versus capital goods; recourse or non-recourse versus almost always non-recourse.'
      ] },
      { type: 'p', text: 'The module’s factoring process mentions “UCC filings”, a US practice; in India factors register the assignment of receivables with the Central Registry (CERSAI) under the Factoring Regulation Act, 2011, and MSME invoices are increasingly factored on RBI’s TReDS platforms.' }
    ]
  },
  {
    id: 'smcf-14-t24', title: 'Assessing working capital needs',
    key: 'Working capital is current assets less current liabilities, needed to finance the operating cycle from buying materials to collecting receivables; banks assess it by the operating cycle method, the Nayak Committee turnover method (25% of projected turnover for limits up to ₹5 crore for small units, of which the borrower brings 5% and the bank lends 20%), the Tandon Committee’s maximum permissible bank finance (three methods), the Chore Committee’s mandate of Tandon’s second method, and cash budgets for seasonal businesses.',
    body: [
      { type: 'list', items: [
        'Operating cycle: raw material storage + conversion time + finished goods storage + collection period (often less credit received from suppliers).',
        'Nayak: if the borrower’s net working capital exceeds 5% of turnover, bank finance is 25% of turnover less that net working capital.',
        'Tandon method 1: bank finances 75% of the working capital gap (current assets less current liabilities other than bank borrowing). Method 2: 75% of current assets less other current liabilities, giving a minimum current ratio of 1.33:1. Method 3: as method 2 but core current assets are first financed from long-term funds.',
        'Chore Committee (1979): method 2 compulsory except for sick units.',
        'Cash budget: for tea, sugar, construction, film and service businesses with seasonal peaks.'
      ] },
      { type: 'example', text: 'XYZ Ltd projects sales of ₹20,00,000, with current assets ₹7,40,000, creditors ₹3,00,000 and bank borrowing ₹3,30,000. Nayak: requirement 25% × 20,00,000 = ₹5,00,000. Net working capital = 7,40,000 − (3,00,000 + 3,30,000) = ₹1,10,000, more than the 5% margin of ₹1,00,000, so bank finance = 5,00,000 − 1,10,000 = ₹3,90,000. Tandon, for comparison: working capital gap = 7,40,000 − 3,00,000 = ₹4,40,000; method 1 gives 75% = ₹3,30,000; method 2 gives 75% × 7,40,000 − 3,00,000 = ₹2,55,000; if core current assets were ₹1,00,000, method 3 would give 75% × 6,40,000 − 3,00,000 = ₹1,80,000.' }
    ]
  },
  {
    id: 'smcf-14-t25', title: 'Letters of credit: types, parties and documents',
    key: 'A letter of credit is a bank’s undertaking, issued at the buyer’s request, to pay the seller against documents that strictly comply with its terms; credits may be sight or usance (acceptance), irrevocable (the default; revocable credits are no longer recognised under UCP 600), confirmed, back-to-back, transferable (once), red clause (advance before shipment), green clause (advance plus warehousing and insurance), standby or revolving; the parties are applicant, issuing, advising, confirming, negotiating and reimbursing banks and the beneficiary; banks deal only in documents.',
    body: [
      { type: 'list', items: [
        'Sight credit pays on presentation; acceptance credit pays a usance bill at maturity, and documents of title are released on acceptance.',
        'A confirming bank takes the same liability as the issuing bank; only irrevocable credits can be confirmed.',
        'Banks have five banking days to examine documents; under UCP 600 the beneficiary must present within 21 days of shipment and within the credit’s validity.',
        'Documents: bill of exchange drawn on the issuing bank quoting the LC number; commercial invoice matching the LC description and Incoterms; transport document (bill of lading, airway bill, lorry or railway receipt, or multimodal document), clean and properly endorsed; insurance for 110% of CIF value against all risks, in the LC currency, dated no later than shipment; certificate of origin, packing list and others required.'
      ] },
      { type: 'example', text: 'Pen maker DNP Ltd sells to Mr Pankaj, who gives DNP a letter of credit instead of paying cash. To make the pens, DNP buys raw material from CS Ltd and, instead of paying, arranges through its bank for a second credit in CS Ltd’s favour backed by the first. CS Ltd is assured of payment; this is a back-to-back credit. (The module describes it as “transferring” the original LC by changing the beneficiary, which is really a transferable credit; a back-to-back credit is a separate new LC.)' }
    ]
  },
  {
    id: 'smcf-14-t26', title: 'Bank guarantees, standby credits and appraising non-fund limits',
    key: 'A bank guarantee is the bank’s promise to pay a beneficiary if its customer fails to perform — financial guarantees in place of earnest money or deposits, performance guarantees for contracts and warranties, and deferred payment guarantees for instalments on capital goods — normally for no more than ten years without a Board policy; a standby LC is a more formal, guarantee-like credit paid on proof of default; an LC makes sure a deal proceeds, while a guarantee pays only if it fails; banks appraise LC and guarantee limits like fund-based limits.',
    body: [
      { type: 'list', items: [
        'Invoked guarantees must be paid at once whatever the reason; on expiry the bank notifies the beneficiary that its liability is discharged, though claims may be made while limitation runs.',
        'Deferred payment guarantee: the buyer pays 10–15% upfront; the bank guarantees or co-accepts bills for the balance over one to five years, secured by a charge on the asset.',
        'Guarantee appraisal looks at need and link to business, one-time or recurring, financial or performance, capacity to pay on invocation, past invocations, existing guarantees, margin and collateral.',
        'Financial SBLCs guarantee payment (for example, a buyer’s 30-day credit); performance SBLCs guarantee work (for example, finishing construction in 90 days).'
      ] },
      { type: 'example', text: 'LC limit: a company consumes raw material worth ₹12 crore a year, ₹9 crore of it bought under LCs, so ₹0.75 crore a month. With a 3-month usance and 1-month lead time, total time is 4 months and the LC limit is 0.75 × 4 = ₹3 crore. Guarantee limit: guarantees outstanding per the last balance sheet ₹5 crore, plus ₹3 crore needed in the year, less ₹2 crore expiring, gives a requirement of ₹6 crore.' }
    ]
  }
];
LEARN.smcf['smcf-14'].cases = {};

/* ───────────── Chapter 15 · Foreign Funding – Institutions ───────────── */
LEARN.smcf['smcf-15'] = [
  {
    id: 'smcf-15-t01', title: 'International agencies and development banks',
    key: 'Development banks and international agencies, set up by governments at national, regional and global levels, finance projects and stabilise economies; the main ones for Indian companies and the Indian state are the International Finance Corporation (private-sector lending and investment), the Asian Development Bank (regional loans, grants and equity), the International Monetary Fund (balance-of-payments support and surveillance) and the World Bank (development loans to governments).',
    body: [
      { type: 'list', items: [
        'Multilateral development banks lend at long tenors and below commercial risk premiums because their shareholders are governments and their bonds are rated AAA.',
        'They also mobilise other lenders (co-financing, syndications), give technical and policy advice, and impose environmental and social standards on what they fund.',
        'For an Indian company, IFC and ADB’s private sector arm are the institutions that lend directly; IBRD, IDA and the IMF deal with governments.'
      ] }
    ]
  },
  {
    id: 'smcf-15-t02', title: 'IFC: history and mission',
    key: 'The International Finance Corporation, founded in 1956 with US$100 million of capital as a member of the World Bank Group, is the largest global development institution focused exclusively on the private sector in developing countries; its mission is to advance economic development by encouraging private enterprise, it coined the term “emerging markets”, works in more than 100 countries, is owned by member governments but is financially autonomous, and invests without taking part in management.',
    body: [
      { type: 'p', text: 'IFC’s first investment, in September 1957, was a US$2 million, 15-year loan to the Brazilian affiliate of Siemens. Early loans followed for steel plants in India and Pakistan, textiles in El Salvador and cement in Thailand; its first African investment (1960) was a US$2.8 million package for Kilombero Sugar in Tanzania. It has since delivered roughly US$250 billion to businesses in emerging markets.', ref: 'cs-01' },
      { type: 'casestudy', ref: 'cs-01', text: 'IFC’s first deals (Siemens Brazil 1957; Kilombero Sugar 1960) show its model: lending alongside a private sponsor to build local industrial capacity, so that a demonstration effect draws in other investors.' },
      { type: 'list', items: [
        'Invests in companies through loans, equity, debt securities and guarantees.',
        'Mobilises capital from other lenders through loan participations and parallel loans.',
        'Advises businesses and governments to improve the investment climate.',
        'The World Bank Group’s twin goals have been ending extreme poverty and promoting shared prosperity; since its 2023 “evolution roadmap” the Group’s mission adds “on a livable planet”.'
      ] }
    ]
  },
  {
    id: 'smcf-15-t03', title: 'IFC: functions and financial products',
    key: 'IFC offers loans for its own account (A-loans), syndicated loans in which commercial banks lend under its umbrella (B-loans), equity and quasi-equity, risk management products and partial credit guarantees, often channelled through financial intermediaries that on-lend to small and medium enterprises, plus advisory services funded with donor partners; financing and advice are tailored to each project, but most of the money and all management responsibility stay with the private owners.',
    body: [
      { type: 'list', items: [
        'A-loan: IFC lends from its own balance sheet.',
        'B-loan: IFC is lender of record, but participating banks fund the loan; they share IFC’s preferred-creditor treatment, which lowers their country risk.',
        'Quasi-equity: subordinated loans, convertibles and preference shares that sit between debt and equity.',
        'Since 2009 IFC has targeted sustainable agriculture, health and education, access to finance for micro and small businesses, infrastructure, small-business growth and climate.',
        'It assesses clients’ environmental and social impact under its Sustainability Framework and Performance Standards.'
      ] },
      { type: 'example', text: 'An Indian renewable energy company needs US$300 million for a solar park. IFC lends US$100 million as an A-loan and arranges a US$150 million B-loan from international banks; the sponsor contributes US$50 million of equity, and IFC may also subscribe for a small equity stake. The banks rely on IFC’s due diligence and its standing with the host government, and the project must meet IFC’s environmental and social Performance Standards.' }
    ]
  },
  {
    id: 'smcf-15-t04', title: 'How IFC funds itself: bonds and notes',
    key: 'IFC raises money as a triple-A issuer through global benchmark bonds (US dollar, SOFR floating-rate, Australian dollar, sterling, New Zealand dollar), discount notes (since June 2009, in US dollars and renminbi, for trade and short-term local-currency finance), green bonds (programme since 2010), social bonds (since 2017, aligned with ICMA’s Social Bond Principles), medium-term and structured notes (minimum US$3 million, one to 30 years), uridashi notes, private placements and local-currency bonds that help develop domestic markets.',
    body: [
      { type: 'list', items: [
        'Green bond proceeds finance renewable energy and energy-efficiency projects; IFC was among the earliest green bond issuers.',
        'Social bond proceeds fund projects under Banking on Women and Inclusive Business, reaching women and low-income communities, with no extra credit risk to investors beyond IFC’s own.',
        'Structured notes may be linked to interest rates, currencies, equity indices or commodities, and may be callable (Bermudan or European).',
        'Local-currency bonds, such as IFC’s rupee “masala” bonds first issued in London in 2014, finance local-currency lending and deepen domestic bond markets.',
        'Both programmes follow the Green Bond Principles and Social Bond Principles, the most referenced market frameworks.'
      ] }
    ]
  },
  {
    id: 'smcf-15-t05', title: 'IFC and the Sustainable Development Goals',
    key: 'IFC aims to “create markets”: show innovative business models others can copy, increase competition, improve business regulation and build skills, so its impact reaches beyond its own balance sheet; under the World Bank Group’s Maximizing Finance for Development approach, with the World Bank and MIGA, it mobilises private capital to save scarce public money, and it measures contribution to the SDGs through project outcomes (direct, indirect and environmental and social effects) and market creation.',
    body: [
      { type: 'list', items: [
        'Project outcomes: effects on customers, suppliers, government and community; value added and jobs in the wider economy; environmental and social impact.',
        'Market creation: enabling new markets or systemic improvements in how markets work.',
        'IFC rates projects before investment for expected impact and tracks them during the investment.'
      ] }
    ]
  },
  {
    id: 'smcf-15-t06', title: 'Asian Development Bank: role and areas of work',
    key: 'The Asian Development Bank, conceived in the early 1960s and set up in 1966 with headquarters in Manila, works for a prosperous, inclusive, resilient and sustainable Asia and the Pacific while continuing to fight extreme poverty; it gives loans, technical assistance, grants and equity investments through public and private operations, and maximises impact through policy dialogue, advisory services and co-financing from official, commercial and export credit sources; the module puts its membership at 68 (49 regional, 19 non-regional).',
    body: [
      { type: 'list', items: [
        'India is a founder member and one of ADB’s largest borrowers.',
        'Sovereign operations lend to governments; nonsovereign operations finance private and state-owned firms without a sovereign guarantee.',
        'ADB adopted Strategy 2030 in 2018 and a revised capital framework in 2023 that sharply increased its lending capacity.'
      ] }
    ]
  },
  {
    id: 'smcf-15-t07', title: 'ADB private sector financing: loans and fees',
    key: 'ADB’s nonsovereign operations finance private, state-owned or sub-sovereign entities without a government guarantee (or with one that does not let ADB cross-default the sovereign’s other loans) through loans, guarantees and equity; its loans may be senior, subordinated or mezzanine, in hard or (selectively) local currency, floating at a spread over SOFR or Euribor or fixed at the swap equivalent, with a front-end fee, a commitment fee on undisbursed amounts, a due-diligence fee, reimbursement of out-of-pocket costs and appropriate security.',
    body: [
      { type: 'list', items: [
        'Pricing reflects market rates in the country and sector plus country and transaction risk.',
        'ADB catalyses private investment through direct finance, credit enhancement and risk mitigation.',
        'Political risk guarantees and partial credit guarantees improve a deal’s risk profile so that foreign and local commercial lenders join.',
        'B-loans, complementary financing schemes and parallel loans bring in commercial banks, impact investors, institutional investors and other DFIs.'
      ] },
      { type: 'p', text: 'The module’s “Euro interbank rate” is Euribor; floating-rate US dollar lending moved from LIBOR to SOFR after LIBOR ended in 2023.' }
    ]
  },
  {
    id: 'smcf-15-t08', title: 'ADB equity, guarantees and blended finance',
    key: 'ADB takes direct equity (ordinary, preferred or convertible shares, often before an IPO) without seeking control or management responsibility, but usually keeps a board nominee or observer, voting rights and detailed reporting, and exits at fair value preferably to host-country nationals; it also invests in private equity funds within exposure limits, guarantees risks lenders cannot absorb where it is already involved, syndicates loans, and blends donors’ concessional money with commercial finance under five DFI principles.',
    body: [
      { type: 'list', items: [
        'Exit routes: listing on a stock exchange, trade sale or buyback agreement; ADB consults partners but keeps sole discretion.',
        'Fund investments: a seat on the advisory board, quarterly reports on investment and divestment, monitoring of NAV, and staying invested for the fund’s life.',
        'Blended concessional finance principles: (i) rationale for using it, (ii) crowding-in and minimum concessionality, (iii) commercial sustainability, (iv) reinforcing markets, (v) high standards.',
        'ADB also monitors development indicators and compliance with its environmental and social safeguards.'
      ] }
    ]
  },
  {
    id: 'smcf-15-t09', title: 'IMF: purpose, mission and objectives',
    key: 'The International Monetary Fund, created at Bretton Woods in 1944 after the Depression by 44 countries (29 at its 1945 founding) and now with 191 members, exists to keep the international monetary system of exchange rates and payments stable; since 2012 its mandate covers all macroeconomic and financial-sector issues bearing on global stability, and it works through surveillance of the global and member economies, lending to countries with balance-of-payments problems, and capacity development.',
    body: [
      { type: 'list', items: [
        'Objectives: promote monetary cooperation, secure financial and exchange-rate stability, facilitate balanced trade, promote high employment and sustainable growth, and reduce poverty.',
        'Capacity development (technical assistance and training) is one of its three core functions and takes about a third of its spending.',
        'The module’s objective “eliminating or minimising the exchange rate stability” should read exchange rate instability.'
      ] },
      { type: 'p', text: 'The module counts 190 members; Liechtenstein joined in October 2024, making 191.' }
    ]
  },
  {
    id: 'smcf-15-t10', title: 'IMF lending and why countries need it',
    key: 'IMF loans give a country breathing room to adjust in an orderly way when it faces a balance-of-payments crisis (it cannot pay for essential imports or service external debt), a financial crisis (illiquid or insolvent institutions) or a fiscal crisis (excessive deficits and debt), whether caused by domestic policy errors such as an overvalued fixed exchange rate or by external shocks such as commodity swings, disasters, capital-flow reversals or COVID-19; it also gives precautionary credit lines to prevent crises, with conditions on policy.',
    body: [
      { type: 'list', items: [
        'Domestic causes: loose fiscal or monetary policy, large current account and fiscal deficits, high public debt, a misaligned exchange rate, weak banks, political instability.',
        'External causes: natural disasters, commodity price swings, sudden shifts in market sentiment.',
        'Policies tied to the loan depend on the cause: a country hit by a fall in export prices may need help while widening its export base; one facing capital flight may need higher rates, fiscal consolidation or bank reform.'
      ] },
      { type: 'example', text: 'In 1991 India had foreign exchange reserves for barely two weeks of imports. It pledged gold and borrowed from the IMF under a stand-by arrangement, and in return began reforms: devaluing the rupee, cutting the fiscal deficit, opening trade and dismantling industrial licensing. The crisis loan bought time; the reforms restored confidence. India repaid the IMF early and has not borrowed from it since.' }
    ]
  },
  {
    id: 'smcf-15-t11', title: 'IMF resources: quotas, NAB and bilateral borrowing',
    key: 'The IMF’s money comes first from member quotas, set by each country’s relative economic weight and reviewed periodically (the 14th review, effective 2016, took quotas to SDR 477 billion; India holds about 2.75% of quotas and 2.63% of votes), then from the New Arrangements to Borrow as a second line of defence, and bilateral borrowing agreements as a third, each activated with support of 85% of participating creditors.',
    body: [
      { type: 'list', items: [
        'Quotas also decide each member’s voting power and how much it can borrow.',
        'The 15th review ended in February 2020 without an increase. The 16th review concluded in December 2023 with a 50% equal-proportion increase, which takes effect only after enough members consent; it did not realign shares, so India’s share stays unchanged for now.',
        'NAB participants are certain members and institutions ready to lend more; bilateral agreements have been signed in rounds since the 2008 crisis.'
      ] }
    ]
  },
  {
    id: 'smcf-15-t12', title: 'The World Bank Group and its five institutions',
    key: 'The World Bank, headquartered in Washington and affiliated with the UN, is the largest source of development finance; its Group has five parts: IBRD (market-rate loans to middle-income and creditworthy poorer countries), IDA (interest-free or very low-cost long-term credits and grants to the poorest), IFC (private sector), MIGA (guarantees for foreign investors against non-commercial risks such as expropriation, war or currency inconvertibility) and ICSID (conciliation and arbitration of investor–state disputes).',
    body: [
      { type: 'list', items: [
        '“World Bank” strictly means IBRD and IDA; “World Bank Group” adds IFC, MIGA and ICSID.',
        'With the IMF and the WTO, it shapes economic policy and institutional reform in developing countries.',
        'India is one of IBRD’s largest borrowers and graduated from IDA in 2014.'
      ] },
      { type: 'p', text: 'The module says the Bank supervises “free-market reforms” on behalf of creditors. That reflects the 1980s–90s structural adjustment era; its lending today is mostly project, programme and policy finance tied to development outcomes.' }
    ]
  },
  {
    id: 'smcf-15-t13', title: 'World Bank Group priorities',
    key: 'The Group’s priorities include climate change (it is the largest multilateral funder of climate investment in developing countries), food security (resilient food systems, nutrition-sensitive agriculture and food safety) and human capital, through the Human Capital Project, which helps countries invest in nutrition, health, education, jobs and skills (86 countries were taking part by October 2022).',
    body: [
      { type: 'list', items: [
        'Human capital is the knowledge, skills and health people build over their lives, which lets them be productive members of society.',
        'Climate, poverty and inequality are treated as linked problems.',
        'In 2023 the Group reframed its mission as ending extreme poverty and boosting shared prosperity on a livable planet, and set a target of 45% of annual financing for climate by financial year 2025.'
      ] }
    ]
  }
];
LEARN.smcf['smcf-15'].cases = {
  'cs-01': {
    title: 'IFC’s first investments: Siemens Brazil and Kilombero Sugar',
    citation: 'IFC, 1957 and 1960',
    text: 'In September 1957 IFC made its first investment: a US$2 million, 15-year loan to the Brazilian affiliate of the German electrical equipment maker Siemens to build Brazil’s first integrated assembly plant supplying local utilities.\nLoans followed for steel plants in India and Pakistan, textiles in El Salvador and cement in Thailand. In 1960 IFC entered Africa with a US$2.8 million loan package for the new Kilombero Sugar Company in Tanzania.\nThe pattern was set early: IFC lends or invests alongside a private sponsor, leaves management to the sponsor, and relies on the demonstration effect to draw other investors into markets they would otherwise avoid.'
  }
};

/* ───────────── Chapter 16 · Foreign Funding – Instruments, Laws and Procedures ───────────── */
LEARN.smcf['smcf-16'] = [
  {
    id: 'smcf-16-t01', title: 'Raising money abroad: euro equity and euro debt',
    key: 'Indian companies may raise foreign currency from commercial banks, international agencies and development banks, and international capital markets; money raised abroad in foreign currency is called euro equity (shares listed abroad, usually through ADRs and GDRs) or euro debt (ECBs, FCCBs and FCEBs), and each instrument has its own Indian framework under FEMA, RBI’s ECB directions, the Depository Receipts Scheme, 2014, the FCCB Scheme, 1993, the FCEB Scheme, 2008, the Companies Act and SEBI rules.',
    body: [
      { type: 'list', items: [
        'Euro issue: any mode by which an Indian company raises funds outside India in foreign currency.',
        '“Euro” here means offshore, not the European currency; a eurobond is issued outside the jurisdiction of its currency.',
        'Raising abroad widens the investor base, raises the company’s international profile and can be cheaper, but brings currency risk and foreign disclosure duties.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t02', title: 'ECB framework: forms, borrowers and lenders',
    key: 'External commercial borrowings are commercial loans that eligible residents raise from recognised non-residents, within limits on maturity, end-use and all-in cost that apply together; since 2019 there are two tracks — foreign currency ECB (loans, notes, bonds, non-convertible or optionally convertible preference shares, trade credit beyond three years, FCCBs, FCEBs, financial leases) and rupee ECB (the same, plus rupee-denominated “masala” bonds issued abroad); any entity eligible to receive FDI may borrow, plus port trusts, SEZ units, SIDBI and EXIM Bank, and registered microfinance entities for rupee ECB.',
    body: [
      { type: 'list', items: [
        'Fully and compulsorily convertible instruments are equity (FDI), not ECB.',
        'Recognised lenders: residents of FATF- or IOSCO-compliant countries; multilateral and regional institutions of which India is a member; individuals only if they are foreign equity holders or subscribe to bonds listed abroad; foreign branches and subsidiaries of Indian banks for foreign currency ECB (not FCCBs or FCEBs).',
        'Indian banks’ overseas branches may arrange, underwrite or make markets in masala bonds, but may not underwrite issues by Indian banks.',
        'Investment by registered FPIs in NCDs issued in India is portfolio investment, not ECB.'
      ] },
      { type: 'p', text: 'The module says LLPs cannot raise ECB because they cannot receive FDI. Since 2015 LLPs may receive FDI under the automatic route in sectors open to 100% automatic FDI without performance conditions, so this needs checking against RBI’s current ECB master direction and FAQs.' }
    ]
  },
  {
    id: 'smcf-16-t03', title: 'Minimum maturity of ECBs',
    key: 'The minimum average maturity is 3 years, with no call or put exercisable earlier; it is 1 year for manufacturing companies borrowing up to US$50 million a year; 5 years for ECB from a foreign equity holder for working capital, general corporate purposes or repaying rupee loans, and for working capital or general corporate purposes (or NBFC on-lending for them); 7 years for repaying domestic rupee loans taken for capital expenditure; and 10 years for repaying rupee loans taken for other purposes; for the 5-, 7- and 10-year categories, foreign branches of Indian banks may not lend and the maturity is absolute.',
    body: [
      { type: 'example', text: 'A borrower takes a US$30 million ECB repayable in three equal instalments at the end of years 2, 4 and 6. Average maturity = (10 × 2 + 10 × 4 + 10 × 6) ÷ 30 = 4 years. That satisfies the 3-year floor for, say, capital expenditure, but not the 5-year floor if the money is for working capital, or the 7-year floor if it repays a rupee capex loan. Restructuring the repayments to years 6, 7 and 8 gives an average of 7 years, which would qualify for refinancing a rupee capex loan.' }
    ]
  },
  {
    id: 'smcf-16-t04', title: 'All-in cost, end-use and hedging',
    key: 'The all-in-cost ceiling for new foreign currency ECBs is the benchmark rate plus 500 basis points (550 bps for older LIBOR loans moved to an alternative rate) and for rupee ECBs the benchmark plus 450 bps, with prepayment or penal charges of up to 2% outside the ceiling; ECB money may not be used for real estate, capital market or equity investment, or (except in the permitted maturity categories) working capital, general corporate purposes or rupee loan repayment; infrastructure companies must hedge 70% of ECBs with average maturity under five years, principal and coupon, from day one, with at least one-year rolling hedges.',
    body: [
      { type: 'list', items: [
        'All-in cost includes interest, fees and expenses in foreign currency, but not commitment fees or withholding tax payable in rupees.',
        'A temporary extra 100 bps for investment-grade borrowers expired on 31 December 2022.',
        'A natural hedge counts only for projected revenues in the matching currency, net of other outflows, within the same accounting year.',
        'Change of currency from one foreign currency to another or to rupees is free; rupee ECB cannot switch into a foreign currency.',
        'For rupee ECB, foreign lenders may hedge their rupee exposure with AD banks in India or through overseas branches of Indian banks.'
      ] },
      { type: 'example', text: 'A company borrows a foreign currency ECB when the benchmark (SOFR) is 4.30%. The ceiling for a new ECB is 4.30% + 5.00% = 9.30%. A lender quoting SOFR + 3.60% with a 1% upfront fee amortised over five years (about 0.20% a year) gives an all-in cost of roughly 4.30 + 3.60 + 0.20 = 8.10%, inside the ceiling. A 2% default penalty would sit outside the ceiling.' }
    ]
  },
  {
    id: 'smcf-16-t05', title: 'ECB limits, guarantees, security and parking',
    key: 'Under the automatic route an eligible borrower may raise up to US$750 million a year (the temporary US$1.5 billion expired with 2022), and ECB from a direct foreign equity holder is capped at seven times equity unless total ECB is within US$5 million; Indian banks, financial institutions and NBFCs may not guarantee ECBs or invest in FCCBs or FCEBs; AD banks may allow charges over immovable, movable and financial assets and guarantees for overseas lenders; proceeds for foreign spending may be parked abroad in highly rated liquid assets, and rupee spending must be repatriated, with term deposits in India allowed for up to 12 months.',
    body: [
      { type: 'list', items: [
        'Charge on immovable property does not let the foreign lender acquire it; on enforcement it is sold only to a resident and the proceeds repaid.',
        'Pledges of promoters’ shares and other securities, and charges over current assets and rupee escrow or debt service reserve accounts, are allowed; invocation follows FDI rules on sectoral caps and pricing.',
        'Corporate guarantees need a board resolution naming the signatories; personal guarantees need a specific request from the individual; overseas guarantors must themselves be recognised lenders.',
        'Parking abroad: deposits or CDs with banks rated AA- (or Aa3) or better, one-year treasury bills of similar rating, or deposits with overseas branches of Indian banks.'
      ] },
      { type: 'p', text: 'In October 2025 RBI proposed a broad revamp of the ECB rules (a borrowing limit tied to net worth, market-determined pricing in place of the cost ceiling, wider lists of borrowers and lenders and fewer end-use restrictions). Check whether the amended regulations have been notified before relying on the limits above.' }
    ]
  },
  {
    id: 'smcf-16-t06', title: 'ECB procedure, reporting and powers of AD banks',
    key: 'ECBs within the framework go through the automatic route by filing Form ECB with the designated AD Category I bank, which forwards it to RBI for a Loan Registration Number before any drawdown; others go to RBI (via an Empowered Committee above set thresholds); changes are reported within seven days by revised Form ECB, actual transactions monthly in Form ECB 2 within seven working days of month-end, and delays are regularised by a late submission fee; the borrower is primarily responsible for compliance, and AD banks can approve changes of lender, bank, terms, refinancing and conversion to equity.',
    body: [
      { type: 'list', items: [
        'Untraceable entities: borrowers unreachable for at least two quarters after six or more reminders, not operating at the registered office and without auditor certificates for two years are reported as “UNTRACEABLE ENTITY”, the debt is written off India’s external debt statistics, no fresh ECB is processed and the Directorate of Enforcement is told.',
        'Refinancing: allowed if the borrower is still eligible, the new all-in cost is lower and residual maturity is not shortened; Indian banks may refinance only AAA corporates and Maharatna or Navratna PSUs.',
        'Conversion to equity: lender’s consent, no extra cost, within FDI sectoral caps and pricing, exchange rate of the agreement date or lower, reported in Form FC-GPR (and ECB 2 marked “partially” or “fully converted”).',
        'Cancellation of LRN is allowed if nothing has been drawn and all ECB 2 returns are filed.',
        'Circumventing the guidelines through disguised structures attracts penalties under FEMA.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t07', title: 'Special ECB windows: oil marketing companies and startups',
    key: 'Public sector oil marketing companies may raise ECB for working capital with a 3-year average maturity from all recognised lenders under the automatic route, without mandatory hedging or individual limits, within an overall US$10 billion ceiling and with a board-approved forex risk policy; startups recognised by the Central Government may borrow up to US$3 million a year from lenders in FATF-compliant countries, as loans or non-convertible, optionally or partly convertible preference shares, in any convertible currency or rupees, with a 3-year minimum maturity, freely agreed cost, any business end-use, any security and free conversion into equity.',
    body: [
      { type: 'list', items: [
        'For startups, foreign branches of Indian banks and overseas entities in which the Indian startup has invested cannot lend.',
        'Indian banks, financial institutions and NBFCs may not give guarantees, standby LCs, letters of undertaking or comfort.',
        'Leverage and ECB-to-equity ratios do not apply; startups outside the government definition may still use the general ECB route if they can receive FDI.',
        'Startups borrowing in foreign currency carry currency risk and should have a risk management policy.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t08', title: 'Depository receipts: meaning and kinds',
    key: 'A depository receipt is a negotiable foreign-currency instrument issued abroad by a foreign depository against securities of an Indian issuer deposited with a domestic custodian — an ADR if issued in the US, a GDR more generally; DRs are sponsored (under an agreement with the issuer, either capital-raising on fresh securities or non-capital-raising on existing holders’ securities) or unsponsored (deposited by any holder without the issuer), and listed or unlisted.',
    body: [
      { type: 'list', items: [
        'Capital raising: the issuer issues new shares to the custodian; the depository sells DRs and the issuer gets the money.',
        'Non-capital raising: existing holders deposit shares; the proceeds go to them.',
        'Unsponsored: no agreement with the issuer; proceeds go to the holders.',
        'ADRs are dollar-denominated and trade only in the US; GDRs may trade in London, Luxembourg, New York and elsewhere.',
        'FEMA defines an ADR as a security issued by a US bank or depository, and a GDR as one issued by a bank or depository outside India, in each case against rupee shares of an Indian company.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t09', title: 'Depository Receipts Scheme, 2014',
    key: 'The DR Scheme, notified on 21 October 2014 and in force from 15 December 2014 on the Sahoo Committee’s advice, took DRs out of the 1993 Scheme (which still governs FCCBs) and lets any Indian company, listed or unlisted, private or public, any other issuer and any holder of “permissible securities” (SCRA securities and similar demat instruments of private companies that foreigners may acquire) deposit them with a foreign depository in a “permissible jurisdiction” (FATF member with an IOSCO-member regulator, including IFSC since 2019), unless barred from the capital market.',
    body: [
      { type: 'list', items: [
        'Unsponsored DRs on listed securities are allowed only if holders can give voting instructions and the DRs are listed on an international exchange.',
        'DRs may be issued by public offer, private placement or any method allowed in the jurisdiction; holders may transfer securities to the depository on an exchange, bilaterally or by tender.',
        'Limit: securities given to foreign depositories plus other non-resident holdings cannot exceed the FEMA foreign holding limit; DRs may be converted to shares and back within that limit.',
        'Approval needed for issuing securities to non-residents applies equally to DRs; no other approval is needed.',
        'DR money is treated as FDI.'
      ] },
      { type: 'example', text: 'Foreign investment in a company is normally allowed up to 24% but could go to 49% with shareholders’ approval, which has not been given. Foreign investors already hold 20%. DRs, sponsored or unsponsored, may therefore be created on at most 4% more of the shares until the general meeting raises the limit.' }
    ]
  },
  {
    id: 'smcf-16-t10', title: 'DR pricing, voting and duties of custodians',
    key: 'Securities may not be issued to a foreign depository below the price for the corresponding domestic route (for a listed company, the ICDR preferential or QIP floor); the foreign depository votes on the underlying securities, on holders’ instructions or otherwise; underlying shares count as public shareholding only if DR holders can instruct voting and the DRs are listed internationally, in which case they also bear a shareholder’s obligations; the domestic custodian monitors issue and cancellation, reports to Indian depositories and regulators, and files the offer terms with SEBI, while the depositories publish the remaining headroom.',
    body: [
      { type: 'example', text: 'XYZ Ltd makes a QIP whose ICDR floor price is ₹60 a share. If it also issues the same class of shares to a foreign depository for GDRs, it cannot price them below ₹60, and the ICDR pricing rules for QIPs apply.' },
      { type: 'p', text: 'The module describes reporting in Form DR within 30 days and Form DR-Quarterly. Under the current FEMA reporting master direction, issues of DRs are reported by the domestic custodian in Form DRR on RBI’s FIRMS portal within 30 days of closure; check the current form names.' }
    ]
  },
  {
    id: 'smcf-16-t11', title: 'GDRs under the Companies Act: s.41 and the 2014 Rules',
    key: 'Section 41 lets a company issue depository receipts abroad after a special resolution (a special resolution under s.62 for the underlying shares also counts); under the Companies (Issue of Global Depository Receipts) Rules, 2014, the Board authorises the issue, an overseas depository bank issues the DRs against shares held by a domestic custodian, a merchant banker or practising CA, cost accountant or company secretary oversees compliance and reports to the Board (or a committee with an independent director), holders vote only after converting, proceeds go to an Indian bank account (or an IFSC banking unit), and Companies Act public-issue rules and prospectus rules do not apply.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '41', name: 'Global depository receipt', text: 'A company may, after passing a special resolution in its general meeting, issue depository receipts in any foreign country in such manner, and subject to such conditions, as may be prescribed.' },
      { type: 'list', items: [
        'Section 2(44) defines a GDR as a depository receipt created by a foreign depository outside India and authorised by the issuing company.',
        'Underlying shares are allotted in the name of the overseas depository bank, which is entered in the register of members until redemption (overriding s.88).',
        'Until conversion, the depository votes as agreed among the depository, DR holders and the company.',
        'A practising company secretary can be the compliance professional, which makes this a CS practice area.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t12', title: 'Sponsored issues and fungibility',
    key: 'In a sponsored ADR/GDR issue the company invites resident shareholders to tender their shares, on which DRs are issued abroad, and the sale proceeds come back to the tendering shareholders (who may keep them in RFC(D) accounts), which is a form of disinvestment abroad; one-way fungibility lets DR holders cancel receipts and sell the shares in India but not reconvert; limited two-way fungibility lets SEBI-registered brokers buy shares in India on overseas investors’ instructions to be reconverted into DRs, up to the number already redeemed.',
    body: [
      { type: 'list', items: [
        'Fungibility links the price of DRs abroad to the share price in India, narrowing arbitrage gaps.',
        'Under the 2014 Scheme, conversion in both directions is allowed within the FEMA foreign holding limit, which makes the old two-way fungibility cap largely historical.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t13', title: 'ADR/GDR issue: approvals and intermediaries',
    key: 'An ADR/GDR issue needs a board resolution stating purposes, size, market and timing and authorising a director or committee; a special resolution of shareholders; in-principle listing approval for the underlying shares from Indian exchanges; and consent of lending institutions under loan covenants; Ministry of Finance approval has not been needed since January 2000 (automatic route); the intermediaries are lead manager, co-managers, overseas depository bank, domestic custodian, listing agent, legal advisers, printers, auditors (with GAAP reconciliations and comfort letters) and underwriters.',
    body: [
      { type: 'list', items: [
        'The lead manager structures the issue, advises on public or private placement, pricing and coupon, and charges a fee as a percentage of the issue.',
        'The domestic custodian holds the underlying shares, which are registered in the depository’s name while beneficial interest is with investors.',
        'Underwriters take up part of the issue and line up investors for the rest.',
        'Government approval is still needed where the sector requires it under the FDI policy (now through the Foreign Investment Facilitation Portal, since the FIPB was abolished in 2017).'
      ] },
      { type: 'draft', title: 'Board resolution approving a GDR issue and constituting an issue committee', lines: [
        '“RESOLVED THAT pursuant to sections 41, 42, 62 and 179 of the Companies Act, 2013, the Companies (Issue of Global Depository Receipts) Rules, 2014, the Depository Receipts Scheme, 2014, the Foreign Exchange Management (Non-Debt Instruments) Rules, 2019 and the SEBI (ICDR) Regulations, 2018, and [[subject to the approval of the members by special resolution and in-principle approval of the stock exchanges]], the Board hereby approves the issue of global depository receipts representing up to {{number}} equity shares of ₹{{amount}} each, for an aggregate amount not exceeding US${{amount}} million, [[to be listed on {{overseas exchange}}]], for the purposes of {{purposes}}.',
        'RESOLVED FURTHER THAT a Euro Issue Committee comprising {{names}}, [[of whom {{Name}} is an independent director]], be constituted and authorised to appoint the lead managers, overseas depository bank, domestic custodian, listing agent, legal advisers and other intermediaries, approve the offering circular, fix the issue price in accordance with applicable pricing norms, determine the timing and size of the issue, and allot the underlying shares to the overseas depository bank.',
        'RESOLVED FURTHER THAT {{Name}}, Practising Company Secretary, be appointed under Rule 4 to oversee compliance relating to the issue, and that the compliance report be placed before the Committee at its meeting held immediately after the closure of the issue.',
        'RESOLVED FURTHER THAT the notice convening an extraordinary general meeting on {{date}} to approve the issue by special resolution be and is hereby approved.”'
      ] }
    ]
  },
  {
    id: 'smcf-16-t14', title: 'Euro issue documents',
    key: 'The main documents are the subscription agreement (managers severally agree to buy the GDRs at the offer price, subject to conditions, with a lock-up on similar issues and a green shoe for over-allotment), the depository agreement (terms of the receipts and the depository’s rights and duties; holders are bound but are not parties and have no contractual claim against the company), the custodian agreement (custodian answerable only to the depository), and, for FCCBs, an agency agreement with paying and conversion agents and a trust deed with the bondholders’ trustee.',
    body: [
      { type: 'list', items: [
        'The depository has no duty to enforce the agreement for holders; holders may have to prove citizenship, residence, approvals and tax compliance.',
        'The company usually indemnifies the depository and custodian against liabilities from the issue.',
        'The depository keeps copies of the agreement and the company’s notices and reports for inspection.',
        'The depository may replace the custodian after consulting the company and must tell holders.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t15', title: 'Launching the issue: due diligence to investor relations',
    key: 'A euro issue runs through a board sub-committee with full powers, syndicate selection, due diligence by the lead manager’s legal, technical and financial team, overseas listing (and Indian listing of underlying shares), a full offering circular, research reports, pre-marketing, decisions on timing, price and size (larger issues mean lower prices), roadshows and book building, closing and allotment to the overseas depository bank, and a continuing investor relations programme.',
    body: [
      { type: 'list', items: [
        'Offering circular contents include company and promoter background, capital structure, use of proceeds, financial track record, group investments, investment considerations, terms of the DRs, Indian economic and regulatory policy, the Indian securities market, market prices, dividends, exchange control, tax, approvals, GAAP differences, auditor’s report, selling and transfer restrictions; copies go to the ROC, SEBI and Indian exchanges for record.',
        'Pre-marketing tests investor appetite, valuation and geography; roadshows present the company in financial centres and book indicative orders.',
        'Pricing depends on earnings prospects, industry and country fundamentals, investor sentiment, country rating, interest rates and exit routes.',
        'Launch when fundamentals and the Indian share price are strong and avoid clashing with other big issues.'
      ] }
    ]
  },
  {
    id: 'smcf-16-t16', title: 'Foreign currency convertible bonds',
    key: 'FCCBs are unsecured bonds in a convertible foreign currency, with a fixed (usually low) coupon and an option to convert into a fixed number of the issuer’s shares; they are governed by the 1993 Scheme, FEMA and, since August 2005, the ECB rules (including end-use), with a minimum five-year maturity, no call or put before five years, no warrants attached, and issue expenses capped at 4% (2% for private placements); issuers gain a cheaper coupon and delayed dilution, investors get debt protection with equity upside, but the issuer cannot be sure of conversion and may face a large redemption.',
    body: [
      { type: 'list', items: [
        'Issuer benefits: lower cost than straight debt, book-value accretive on conversion, no rating or covenants usually needed, quick to raise, lower withholding tax because coupons are small.',
        'Investor benefits: fixed coupon and guaranteed yield to maturity, upside from share price rises, and a debt floor.',
        'Drawback: if the share price falls below the conversion price, investors redeem and the company must find cash. Many Indian FCCBs issued in 2006–07 faced exactly this after 2008.',
        'Restructuring that changes the conversion price is not allowed; other restructuring needs RBI approval.',
        'Refinancing outstanding FCCBs by fresh ECB or FCCB is automatic if the new amount does not exceed the redemption value, it is raised no earlier than six months before maturity, and the AD bank monitors end-use; above US$500 million it goes to RBI.'
      ] },
      { type: 'example', text: 'A company issues US$100 million of five-year FCCBs at a 1% coupon, convertible at ₹500 a share when the share trades at ₹400 (a 25% premium), with redemption at 130% of face value if not converted. If the share rises to ₹700, holders convert and the company issues shares instead of repaying. If the share stays at ₹350, holders redeem and the company must pay US$130 million, a 30% premium that works out to about a 6.4% annual yield, far above the coupon it budgeted for.' }
    ]
  },
  {
    id: 'smcf-16-t17', title: 'Foreign currency exchangeable bonds',
    key: 'Under the FCEB Scheme, 2008, a promoter-group company (the issuing company) may issue foreign currency bonds to non-residents, exchangeable into shares it holds in a listed group company (the offered company), so the group raises money without diluting the offered company; the offered company must be in an FDI-eligible sector and able to raise ECB or FCCB; issuance needs RBI approval under the ECB approval route; the exchange price is not below the higher of six-month and two-week averages of weekly highs and lows; maturity is at least five years; exchange is by delivery only; and proceeds go overseas or to group companies for ECB end-uses, never capital markets or Indian real estate.',
    body: [
      { type: 'list', items: [
        'Issuers barred from the securities market by SEBI cannot issue, and entities barred from dealing cannot subscribe.',
        'Subscribers must comply with FDI policy and sectoral caps (with government approval where needed; the module still refers to the FIPB, abolished in 2017).',
        'Interest and issue expenses must stay within the ECB all-in-cost ceiling.',
        'The issuing company must ensure end-use and give RBI an audit trail certified by the AD bank.',
        'The module once calls it the “2018” scheme; the scheme is of 2008.'
      ] },
      { type: 'example', text: 'ABC Ltd, a promoter-group company, holds shares of listed XYZ Ltd and issues FCEBs exchangeable into them. If XYZ’s average of weekly highs and lows is ₹420 over the past six months and ₹445 over the past two weeks, the exchange price cannot be below ₹445. When holders exchange, ABC delivers its XYZ shares; XYZ issues no new shares, so there is no dilution, only a change in who owns them.' }
    ]
  },
  {
    id: 'smcf-16-t18', title: 'Stock exchange formalities for GDR, ADR and FCCB issues',
    key: 'Before the issue a listed company seeks in-principle approval under Regulation 28(1) of LODR with certified board and shareholder resolutions, the notice to shareholders, the draft offering circular, the MD’s or company secretary’s confirmation and a processing fee; after the issue (or each FCCB conversion) it applies for listing the underlying shares with the allotment resolution, list of allottees or DR holders, shareholding pattern under Regulation 31, listing fee, the overseas listing approval, the resolution opening the issue, an auditor’s certificate on floor price and receipt of funds, and the final offering circular.',
    body: [
      { type: 'list', items: [
        'Documents 9–13 (overseas listing letter, opening resolution, auditor’s certificate, final offering circular, valuation report for any acquisition) are needed only on the first application for an offer document.',
        'For FCCB conversions only the post-allotment distribution schedule is needed with the application.',
        'Every page is numbered, stamped and certified by an authorised signatory.'
      ] }
    ]
  }
];
LEARN.smcf['smcf-16'].cases = {};

/* ───────────── Chapter 17 · Role of Intermediaries in Fund Raising ───────────── */
LEARN.smcf['smcf-17'] = [
  {
    id: 'smcf-17-t01', title: 'Market intermediaries and why SEBI regulates them',
    key: 'Intermediaries link issuers, investors and regulators and make the securities market work; SEBI registers, supervises, inspects and disciplines them in every segment under regulations made under the SEBI Act, 1992 and the Depositories Act, 1996 — including the Investment Advisers Regulations, 2013, Merchant Bankers Regulations, 1992, Portfolio Managers Regulations, 2020 and the common Intermediaries Regulations, 2008 — with three aims: protect client assets from an intermediary’s failure, ensure fair and diligent dealing, and reduce conflicts of interest.',
    body: [
      { type: 'list', items: [
        'Tools: entry (qualifying) standards, prudential standards such as net worth, internal controls and risk management, and an enforceable code of conduct.',
        'Primary market intermediaries include merchant bankers, registrars to an issue, bankers to an issue and self-certified syndicate banks, underwriters, debenture trustees, credit rating agencies, depositories and their participants, and stock brokers.',
        'Investment advisers and portfolio managers deal mainly with investors but shape demand for new issues.',
        'The Intermediaries Regulations, 2008 set common registration rules, the fit-and-proper test and the procedure for action on default.'
      ] }
    ]
  },
  {
    id: 'smcf-17-t02', title: 'Investment advisers: who needs registration',
    key: 'An investment adviser is anyone who, for consideration, is in the business of advising clients on investing in, buying, selling or dealing in securities or investment products, or on portfolios containing them, including financial planning, or who holds out as an adviser; no one may act as one without SEBI registration under the 2013 Regulations, but advice in widely available newspapers or broadcasts, advice only on products regulated by other regulators, and incidental advice by regulated professionals are outside or exempt.',
    body: [
      { type: 'list', items: [
        'Exempt: general comments in good faith on market trends that name no security; insurance agents and brokers, pension advisers and mutual fund distributors giving incidental advice; advocates and law firms; members of ICAI, ICSI, ICMAI, the Institute of Actuaries and similar bodies; registered stock brokers, portfolio managers and merchant bankers advising incidentally (who still follow the general obligations in Chapter III); fund managers of mutual funds and AIFs; and advisers serving only clients outside India (other than NRIs and PIOs).',
        'An insurance agent or mutual fund distributor who expands into advice on other products or financial planning must register for that part.',
        'Unregistered advice for a fee can lead to action under the SEBI Act; SEBI has acted repeatedly against social media “finfluencers” giving paid tips.',
        'About 1,324 advisers were registered in June 2022.'
      ] }
    ]
  },
  {
    id: 'smcf-17-t03', title: 'Duties of an investment adviser',
    key: 'An investment adviser is a fiduciary: it must disclose conflicts as they arise, take payment only from the client and not from product makers, keep advisory work at arm’s length from and segregated from other activities, keep client information confidential, not trade against its own advice for 15 days, not sell to or buy from clients on its own account, follow KYC and the Third Schedule code of conduct, obtain SEBI approval before a change in control, file reports, maintain qualifications and resolve grievances promptly (through SCORES, arbitration or an ombudsman where applicable).',
    body: [
      { type: 'list', items: [
        'Grievances about the products bought on advice go to that product’s regulator.',
        'SEBI warned in October 2021 that advisers dealing in unregulated products such as digital gold breach s.12(1) of the SEBI Act and the IA Regulations.',
        'An adviser that breaks the rules, gives false information, fails to file returns, does not cooperate with inspections or fails to resolve complaints is dealt with under the Intermediaries Regulations, 2008.'
      ] }
    ]
  },
  {
    id: 'smcf-17-t04', title: 'Risk profiling, suitability and disclosure',
    key: 'Before advising, an adviser collects the client’s age, objectives and horizon, income, assets, liabilities and risk appetite, and assesses both willingness and capacity to bear loss without over-weighting any single answer; every recommendation must suit that profile under a documented selection process, with a reasonable basis that the client can bear the risk and understand it (especially for complex products); and the adviser discloses its business, disciplinary history, terms, affiliations, holdings in recommended securities, conflicts, key product features and track record, and product warnings.',
    body: [
      { type: 'p', text: 'Institutional and corporate clients may be treated as sophisticated and need not be risk-profiled, except for advice on derivatives or complex structured products.' },
      { type: 'example', text: 'A 62-year-old retired teacher with ₹40 lakh of savings, a pension covering basic expenses, no loans and a goal of funding her grandchild’s education in four years says she is “comfortable with risk”. Her capacity to absorb loss is limited (short horizon, no earned income), so a suitable adviser weights capacity over stated appetite: mostly short-duration debt and some balanced funds, not small-cap equity or structured products. Recommending a complex market-linked product would fail the suitability test however willing she sounded.' }
    ]
  },
  {
    id: 'smcf-17-t05', title: 'Investment adviser reforms: 2020 and 2024',
    key: 'The 2020 amendments (from 30 September 2020) split advice from distribution (individual advisers may not distribute; non-individuals segregate at client and group level), allowed execution services through direct plans without any fee, made written agreements compulsory, capped fees (₹1.25 lakh a year per family fixed, or 2.5% of assets under advice), raised net worth to ₹5 lakh for individuals and ₹50 lakh for others, required a postgraduate qualification with five years’ experience, and forced individuals with more than 150 clients to become non-individuals; BSE Administration & Supervision Ltd has administered advisers since June 2021.',
    body: [
      { type: 'list', items: [
        'Other rules: no free trials, fees in advance for at most two quarters, no cash fees, complaint status on the website, records of client interactions, and a principal officer for non-individual advisers.',
        'BASL, as the Investment Adviser Administration and Supervisory Body, handles grievances, periodic reporting, administrative action and the adviser database.'
      ] },
      { type: 'p', text: 'SEBI amended the IA Regulations again in December 2024: graduates with NISM certification may register (experience requirement dropped for individuals), net worth was replaced by a deposit with a bank scaled to client numbers, the individual client limit before re-registering rose to 300, the fee cap of about ₹1.51 lakh per family a year applies only to individual and HUF clients, fixed fees may be taken up to a year in advance if the client agrees, and advisers must disclose any use of AI tools. Check SEBI’s current master circular for figures.' }
    ]
  },
  {
    id: 'smcf-17-t06', title: 'Merchant bankers: registration and categories',
    key: 'A merchant banker is anyone in the business of issue management — arranging the selling, buying or subscribing of securities, or acting as manager, consultant or adviser on an issue — and must be a body corporate (an LLP qualifies, a sole proprietor does not) registered with SEBI under the 1992 Regulations; the module describes four categories (I: full issue management; II: co-manager and adviser; III: underwriter and adviser; IV: adviser only) and a ₹5 crore net worth, with SEBI’s prior approval needed for a change in control.',
    body: [
      { type: 'list', items: [
        'Category I activities: preparing the prospectus, determining the financial structure, tying up financiers, final allotment and refunds, and acting as adviser, manager, underwriter or portfolio manager.',
        'About 219 merchant bankers were registered in June 2022.'
      ] },
      { type: 'p', text: 'The categories are being replaced. SEBI’s Merchant Bankers (Amendment) Regulations of December 2024 create just two categories — Category I with net worth of ₹50 crore, able to manage main-board issues, and Category II with ₹10 crore, limited mainly to SME issues — add minimum revenue tests and require non-permitted business to be moved into separate entities, with existing bankers given time to comply. Check the current regulations.' }
    ]
  },
  {
    id: 'smcf-17-t07', title: 'The merchant banker’s role in an IPO',
    key: 'In a book-built issue the merchant bankers are the book running lead managers and the nodal point for everything: overall transaction management and structure, timeline and execution, due diligence and drafting of the DRHP, RHP and prospectus, liaison with SEBI and exchanges, research briefings, pre-marketing, roadshows and marketing, running the book and advising on price and allocation, coordinating all other intermediaries and post-issue formalities; their track record is disclosed in the offer document and advertisements and strongly influences investors.',
    body: [
      { type: 'list', items: [
        'Issuer’s domestic counsel: compliance advice, approvals, due diligence and drafting of offer document sections, escrow and syndicate agreements, legal opinions and closing.',
        'Underwriters’ domestic counsel: reviews the offer document, drafts the underwriting agreement, gives opinions.',
        'International counsel: business, MD&A and risk factor sections, international selling restrictions and “wraps”, comfort letter negotiation.',
        'Statutory auditors: audit report, certificates and comfort letter. Printers: documents and forms.',
        'Registrar: analyses the electronic book, settles the basis of allotment after technical rejections, handles refunds and demat credits.',
        'Advertising agency, depositories (tripartite agreements, demat credit), escrow banks (anchor money) and SCSBs (blocking and unblocking ASBA funds, ASBA complaints).'
      ] }
    ]
  },
  {
    id: 'smcf-17-t08', title: 'Obligations of merchant bankers',
    key: 'Merchant bankers follow the Schedule III code of conduct, may carry on only securities-market business, keep books, records and financial statements for at least five years, file half-yearly unaudited results when SEBI asks (to monitor capital adequacy) and periodic reports, sign an underwriting agreement with each issuer they underwrite and take no benefit beyond the agreed commission, and tell SEBI of their responsibilities, changes in particulars and the issues they have managed.',
    body: [
      { type: 'list', items: [
        'Due diligence certificates filed with SEBI make lead managers answerable for the accuracy and adequacy of the offer document.',
        'SEBI has barred lead managers from new mandates for failures of due diligence, for example over disclosures in SME IPOs.'
      ] }
    ]
  },
  {
    id: 'smcf-17-t09', title: 'IPO timeline and the BRLM’s activities',
    key: 'An indicative IPO runs about four months from the board decision (day X): appointment of the BRLM, information requests and auditor work, draft RHP and drafting sessions (weeks 1–4), shareholder approval and appointment of other intermediaries, filing the DRHP with SEBI and exchanges (about X+37), in-principle approval and SEBI observations (about X+52 to X+72), pre-marketing, filing the RHP with the ROC, roadshows, book opening and closing (about X+87 to X+96), pricing and QIB allocation, prospectus filing, basis of allotment, allotment, refunds, listing (about X+115) and the post-issue report (about X+120).',
    body: [
      { type: 'list', items: [
        'The BRLM advises on pricing, timing, structure and allocation; appoints other advisers; coordinates the syndicate; prepares the prospectus with counsel; sets the price band; develops the equity story; and assists with listing applications, regulatory reports and due diligence.',
        'The module’s timeline still includes FIPB approval (abolished in 2017; any government approval now goes through the Foreign Investment Facilitation Portal) and paper forms, CANs and refund cheques.',
        'Since 1 December 2023 listing must happen within three working days of the issue closing (T+3), so the post-issue part of this timeline now takes days, not weeks.'
      ] },
      { type: 'draft', title: 'Board resolution appointing intermediaries for an IPO', lines: [
        '“RESOLVED THAT pursuant to sections 23, 62 and 179 of the Companies Act, 2013 and the SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018, and further to the resolution of the Board dated {{date}} approving the initial public offer of equity shares of the Company, the Board hereby approves the appointment of {{names}} as book running lead managers, [[{{Name}} as registrar to the offer, {{Name}} as legal counsel to the Company as to Indian law and {{Name}} as international legal counsel]], on the terms of their respective engagement letters placed before the Board.',
        'RESOLVED FURTHER THAT the IPO Committee be authorised to appoint the bankers to the offer, sponsor bank, syndicate members, monitoring agency, advertising agency and any other intermediaries, to negotiate and execute the offer agreement, registrar agreement, cash escrow and sponsor bank agreement, syndicate agreement and underwriting agreement, and [[to approve the draft red herring prospectus, red herring prospectus and prospectus for filing]].',
        'RESOLVED FURTHER THAT {{Name}}, Company Secretary and Compliance Officer, be authorised to coordinate with the intermediaries, SEBI, the stock exchanges and the Registrar of Companies and to sign and file all documents necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'smcf-17-t10', title: 'Portfolio managers: definition and registration',
    key: 'A portfolio manager is a body corporate that, under a contract, advises, directs or manages a client’s portfolio of securities, goods or funds; a discretionary manager decides investments individually and independently for each client, while a non-discretionary manager acts on the client’s directions; it needs registration under the SEBI (Portfolio Managers) Regulations, 2020, a net worth of at least ₹5 crore, a custodian for client securities, and a minimum investment of ₹50 lakh (cash or securities) per client.',
    body: [
      { type: 'list', items: [
        'Clients onboarded before 21 January 2020 (when the minimum rose from ₹25 lakh) must top up to ₹50 lakh when they next add money.',
        'Partial withdrawals are allowed if the portfolio stays above ₹50 lakh; a fall below it from market movements does not need a top-up.',
        'About 442 portfolio managers were registered in June 2022.',
        'Records, including balance sheets, P&L, auditor’s reports and financial statements, are kept for at least five years.'
      ] }
    ]
  },
  {
    id: 'smcf-17-t11', title: 'Portfolio managers: investment rules, fees and reporting',
    key: 'A portfolio manager invests only as the written agreement allows and in related-party securities only with the client’s prior consent; discretionary money goes into listed securities, money market instruments, direct plans of mutual funds and other permitted securities, while non-discretionary clients may also hold up to 25% in unlisted securities; fees may be fixed, performance-based or both, never upfront; there is no lock-in (only agreed exit fees) and no guaranteed returns; client reports are due at least every three months; and performance is reported on a time-weighted basis for three years.',
    body: [
      { type: 'list', items: [
        'Unlisted securities include unlisted AIF, REIT and InvIT units, debt, shares and warrants; discretionary portfolios may not hold unlisted OTC-traded bonds.',
        'An active breach of the 25% limit (such as subscribing to a rights issue) is non-compliance; a passive breach (such as a bonus raising value) is not.',
        'Reports show composition and value, transactions, income and corporate benefits, expenses, risks, any defaults or downgrades in debt held, and commissions paid to distributors.',
        'Disclosure Document: fees for each activity, risks, related-party transactions, performance and three years’ audited financials; filed with SEBI before use and within 7 working days of a material change. SEBI does not approve the services or certify the document.',
        'General duties: fiduciary role, separate accounts for each client’s securities, client money in a separate scheduled bank account, no benefit from client assets, no borrowing for clients, no lending of client securities except as permitted, and responsibility for distributors’ conduct.'
      ] },
      { type: 'example', text: 'A client invests ₹1 crore with a discretionary PMS on a 1% annual fixed fee plus 15% of returns above a 10% hurdle. In a year the portfolio grows to ₹1.20 crore before fees. Fixed fee: about ₹1 lakh. Return above the hurdle: ₹20 lakh − ₹10 lakh = ₹10 lakh, so the performance fee is ₹1.5 lakh. Total fees ₹2.5 lakh leave the client with a net gain of about ₹17.5 lakh. The fee structure must be set out in the Disclosure Document and agreement; no fee can be charged upfront.' }
    ]
  },
  {
    id: 'smcf-17-t12', title: 'The company secretary in a public or rights issue',
    key: 'Regulation 6 of LODR requires a listed entity to appoint a qualified company secretary as compliance officer, so a company planning an IPO appoints one first; the CS coordinates the merchant bankers, auditors, lawyers, rating agency, debenture trustee, bankers, registrar, printers, brokers and advertising agencies, and supports due diligence across the Companies Act, Depositories Act, SCRA, SEBI Act, ICDR, NCS, LODR, intermediaries, SBEB and insider trading rules, tax and sector laws that bear on litigation disclosure.',
    body: [
      { type: 'list', items: [
        'Typical CS tasks: board and shareholder resolutions, increase in authorised capital, alteration of articles, conversion to a public company, demat of promoter shares, lock-in and promoter-contribution records, litigation and material-creditor disclosures, ROC filings, listing applications and post-issue compliance.',
        'The CS also checks that any intermediary roles the company or its group plays (adviser, merchant banker, portfolio manager) comply with their own regulations.'
      ] }
    ]
  }
];
LEARN.smcf['smcf-17'].cases = {};

/* ───────────── Chapter 18 · Project Evaluation ───────────── */
LEARN.smcf['smcf-18'] = [
  {
    id: 'smcf-18-t01', title: 'Project evaluation and why a CS needs it',
    key: 'Project evaluation is a systematic, objective assessment of an ongoing or completed project to judge its relevance, achievement of objectives, effectiveness, efficiency, impact and sustainability, and to feed lessons back into decisions; because companies raise money for specific projects, the company secretary, as key managerial personnel, should understand cost estimation, appraisal, feasibility and risk so as to advise the Board on using the funds raised.',
    body: [
      { type: 'list', items: [
        'Appraisal happens before money is committed (should we do it?); evaluation runs during and after (is it working, what did we learn?).',
        'Projects are collaborative, so promoters, lenders, government and contractors share responsibility for outcomes.',
        'A practising company secretary can prepare project reports, handle approvals and charges, and support lenders’ due diligence.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t02', title: 'Factors affecting the cost of a project',
    key: 'Cost estimation forecasts every resource a project needs within its scope; for construction the main drivers are materials (steel and concrete cost more than wood), labour wages and skills, the construction method (traditional versus modular), variation orders that change scope after work starts, delays that bring overtime, storage costs and penalties, site conditions (soil, buried utilities, heritage sites, water bodies), the complexity of the structure, the quality standard, regulatory approvals and insurance, and sheer size.',
    body: [
      { type: 'list', items: [
        'Delay is the commonest cause of cost overrun: interest during construction keeps running while revenue has not started.',
        'Variation orders need a clear contractual mechanism for pricing, or they become disputes.',
        'Contingency provisions in the project cost exist to absorb these risks, but lenders check that they are realistic, not padded.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t03', title: 'Determining the project cost',
    key: 'Total project cost for a manufacturing unit is built up head by head — land, site development, civil works, plant and machinery (indigenous and imported separately), erection, electrification including any captive power plant, other manufacturing assets (dies, moulds, handling equipment, effluent treatment plant), technical know-how fees, deposits, other fixed assets, preliminary and pre-operative expenses and contingencies, giving total capital cost — plus margin money for working capital, each split between cost already incurred and cost still to be incurred.',
    body: [
      { type: 'example', text: 'A packaging unit estimates: land ₹1.00 crore, site development ₹0.20 crore, buildings ₹2.30 crore, plant and machinery ₹5.50 crore, erection and electrification ₹0.60 crore, other assets ₹0.40 crore, preliminary and pre-operative expenses (including interest during construction) ₹0.50 crore and contingencies at 5% of buildings and machinery ₹0.39 crore, giving capital cost of ₹10.89 crore. Add margin money for working capital of ₹1.11 crore and the total project cost is ₹12.00 crore. The promoters have already spent ₹1.20 crore on land and site work, so ₹10.80 crore is still to be incurred.' },
      { type: 'p', text: 'Margin money is the promoters’ share of working capital that banks will not finance (see the Tandon methods in Chapter 14); including it ensures the unit can actually operate once built.' }
    ]
  },
  {
    id: 'smcf-18-t04', title: 'Project appraisal and its importance',
    key: 'Project appraisal is the structured review of a proposal — defining the need, generating alternatives, selecting the most feasible one, testing its feasibility and identifying everyone affected — to approve or reject it; lenders use it to test creditworthiness and the report’s cost and profit assumptions, and they look at five things: management (can promoters run it and bring equity?), technical (are resources available?), marketing (will it sell against competition?), financial (will it earn enough to service debt?) and social benefit (does it meet society’s expectations?).',
    body: [
      { type: 'list', items: [
        'Lenders also weigh the promoters’ background, suitability of technology, raw materials, market scope, cost structure, employment and environmental impact, effect on foreign exchange, compliance with government policy, political, economic, technological and legal risk, and greenfield or brownfield and ESG and tax implications.',
        'The project report then becomes the benchmark for monitoring implementation.',
        'Appraisal is the first step of the planning phase: going ahead without it is financially and technically unreasonable.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t05', title: 'Feasibility studies and due diligence',
    key: 'There are five classic feasibility tests — legal (does the plan conform to law and ethics?), economic (cost-benefit), technical (can the resources turn the idea into a working system?), operational (does it solve the problem?) and scheduling (is the timeline reasonable?) — and project-finance due diligence moves through promoter background, business model, legal review, financial statements and capital structure, major risks, tax, credit analysis and loan terms, and valuation.',
    body: [
      { type: 'example', text: 'A hospital considering a new wing tests labour and material cost, the change in revenue, disruption to staff and patients, the local community’s views and stakeholders’ responses, then ranks pros and cons before deciding. A family restaurant tests the market (number of families, income), location (traffic, parking), competition and its saturation, industry health, the economic climate and recent closures, menu-level costs and suppliers, and the owner’s management skill, plus licences and logistics.' }
    ]
  },
  {
    id: 'smcf-18-t06', title: 'Legal feasibility and legal due diligence',
    key: 'Legal due diligence checks that the project is procured and structured lawfully by analysing the applicable framework (enabling project law, procurement rules, foreign investment, property and labour law, land use and environment, dispute resolution, IP, transfer of public assets, revenue rights), confirming that the authority promoting it has legal power to do so, and examining the project’s main legal issues — public support and guarantees, user charges, collateral businesses, lenders’ step-in rights and security, FDI and repatriation, foreign staff, environmental clearances, tax and import regimes, and land title and rights of way.',
    body: [
      { type: 'list', items: [
        'The review should list every legal requirement that feeds the technical and commercial studies, and flag any change in law needed, how it would be made and how long it would take.',
        'Land is often the hardest issue: competing ownership claims, rights of other users (pipelines, power lines), resettlement of people in the right of way, and reclassification of public land before it can be handed to a concessionaire.',
        'In India, land acquisition for public purposes follows the Right to Fair Compensation and Transparency in Land Acquisition, Rehabilitation and Resettlement Act, 2013, whose consent and social impact requirements often drive project timelines.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t07', title: 'Technical feasibility: process, capacity and location',
    key: 'Technical appraisal confirms that the project is properly designed, engineered to accepted standards and able to make the product with available inputs (lenders often appoint their own consultant for a techno-economic viability study); the report explains the manufacturing process with a flow chart covering every machine (and any outsourced steps), the technology and its supplier’s credentials, installed capacity matched to suppliers’ quotations and the year-wise capacity build-up, and a location chosen on raw materials, markets, infrastructure and state incentives.',
    body: [
      { type: 'list', items: [
        'Technical due diligence also covers infrastructure performance, architectural peer review, compliance with standards, equipment capability, proof-of-concept tests, supporting facilities and data, operational risk and systems integration.',
        'Capacity utilisation rises gradually (for example 60%, 70%, 80% in the first three years); revenue and costs in the profitability estimates follow that build-up.',
        'Location is irreversible; compare transport costs of raw materials against those of finished goods.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t08', title: 'Technical feasibility: inputs, utilities, manpower and environment',
    key: 'The report lists every raw material above 10% of consumption with source, quantity, rate, wastage and quotations (imported and indigenous separately); power demand based on machines, initial heating load and realistic maximum demand, plus water, steam and fuel; manpower by category with statutory benefits; and environmental safeguards, since a unit needs Consent to Establish from the State Pollution Control Board before construction and Consent to Operate before production.',
    body: [
      { type: 'list', items: [
        'Overstating connected load raises connection charges and deposits; a captive power plant’s cost goes into project cost with a cost-benefit analysis.',
        'Manpower cost must cover minimum wages and statutory contributions such as PF, ESI and bonus (now under the Labour Codes in force from 21 November 2025).',
        'Large or sensitive projects also need prior environmental clearance under the EIA Notification, 2006.',
        'Other items: carbon credits and recycling, certification costs (ISO, BIS), patents and licences, imported technicians and transfer-pricing effects.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t09', title: 'Means of finance and the debt-equity pattern',
    key: 'The project cost is funded by promoters’ equity (lenders usually want at least 25% of the cost, not withdrawable during the loan), internal accruals, interest-free unsecured loans from promoters treated as quasi-equity (typically 15–25% of the promoters’ contribution), government capital subsidy (counted only if received during implementation), term loans repayable over 5–10 years with a moratorium, and deferred-payment credit for imported machines; lenders now look for debt-equity of 1:1 to 2:1 (3:1 was once normal) or apply a 25–40% margin on assets.',
    body: [
      { type: 'example', text: 'For the ₹12 crore packaging project, the bank accepts debt-equity of 2:1. Term loan ₹8 crore; promoters’ contribution ₹4 crore, of which the bank allows 25% (₹1 crore) as interest-free unsecured loans from promoters that must stay in the business until the loan is repaid, so ₹3 crore must come as share capital. A state capital subsidy of ₹0.50 crore expected two years after commissioning is mentioned in the report but not counted in the means of finance.' }
    ]
  },
  {
    id: 'smcf-18-t10', title: 'Profitability estimates, projected balance sheet and cash flows',
    key: 'Financial feasibility rests on projections prepared, until the term loan is repaid, in the banks’ Credit Monitoring Arrangement (CMA) format: profitability estimates at each year’s capacity utilisation (sales, raw materials, power, manpower, stores, other manufacturing, depreciation, administrative and selling costs, interest on term and working capital loans, tax and net profit, cash profit, repayments and DSCR), a projected balance sheet (net worth, liabilities, assets, current ratio, TOL/TNW, net working capital) and a cash or fund flow statement showing that obligations can be met on time.',
    body: [
      { type: 'list', items: [
        'Book depreciation follows Schedule II of the Companies Act; tax is computed on Income-tax Act depreciation, so a reconciliation is often attached.',
        'Expense details go in annexures so that the bank can verify them.',
        'Using short-term funds for long-term purposes is not always a red flag: if the current ratio stays above 1.33, surplus liquidity may fund expansion.',
        'The module mentions MAT; companies opting for the concessional regime under s.115BAA are outside MAT, and the Income-tax Act, 2025 replaces the 1961 Act from 1 April 2026.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t11', title: 'Financial risk: ratios and DSCR',
    key: 'Lenders test projections with ratio analysis — cost components against profitability, a current ratio of about 1.33 (1.20–1.25 for micro and small units) and total outside liabilities to net worth below 4 — and above all the debt service coverage ratio, (profit after tax + depreciation + interest on term loans) ÷ (interest on term loans + term loan principal), calculated each year: an average of 2 or more is comfortable, 1.5–2 depends on promoters and security, and below 1.5 means the loan must shrink or equity rise.',
    body: [
      { type: 'example', text: 'In year 3 a project expects profit after tax of ₹60 lakh, depreciation of ₹40 lakh and term-loan interest of ₹30 lakh, while ₹50 lakh of principal falls due. DSCR = (60 + 40 + 30) ÷ (30 + 50) = 130 ÷ 80 = 1.63. If average DSCR across the loan is similar, the bank will look hard at the promoters and collateral; restructuring the repayment to ₹40 lakh a year over a longer period would raise year 3 DSCR to 130 ÷ 70 = 1.86.' }
    ]
  },
  {
    id: 'smcf-18-t12', title: 'Break-even, sensitivity, payback, IRR and SWOT',
    key: 'Lenders also test the break-even point (sales at which fixed and variable costs are just covered; lower means a bigger margin of safety), sensitivity of profits and DSCR to adverse changes in raw material, power and wage costs or selling price, payback period (simple but ignores time value and later cash flows, hence discounted payback and NPV), internal rate of return compared with the required return, and a SWOT analysis with mitigation for each weakness and threat.',
    body: [
      { type: 'example', text: 'A unit sells at ₹1,000 a unit with variable cost of ₹700, so contribution is ₹300 a unit. Fixed costs including depreciation and interest are ₹60 lakh a year. Break-even = 60,00,000 ÷ 300 = 20,000 units, or 40% of a 50,000-unit capacity. At a projected 70% utilisation (35,000 units) the margin of safety is 15,000 units. Sensitivity: if variable cost rises 10% to ₹770, contribution falls to ₹230 and break-even jumps to about 26,100 units (52% of capacity), showing how exposed the project is to input prices.' }
    ]
  },
  {
    id: 'smcf-18-t13', title: 'Role of the company secretary in project finance',
    key: 'A practising company secretary gathers the promoters’ information through a questionnaire (general, management, technical, marketing, revenue and cost, implementation schedule, risks), urges full disclosure of negatives, drafts the project report and works through formation (DIN, name, MoA and AoA, incorporation), registration and licences (Udyam, IEM, industrial licence), fund raising (feasibility report, liaison with lenders, credit rating, capital market or venture funding), other services (collaboration and shareholders’ agreements, FEMA advice, due diligence, environmental clearance) and corporate compliance (capital increase, deposits and debentures, allotment, loan documents, charge creation and satisfaction, search reports).',
    body: [
      { type: 'list', items: [
        'Activity flow: initial discussion, agree scope and fees in writing, explain financing norms, send the questionnaire, draft and discuss the report, brief promoters so their statements to lenders match the report, approach more than one lender for in-principle clearance, arrange meetings, follow the appraisal note and negotiate unfavourable terms, meet the sanctioning authority if possible, check disbursement conditions, pay processing fees, and comply with sanction terms and execute documents.',
        'After sanction the CS ensures charges are registered with the ROC within the time allowed (s.77).'
      ] },
      { type: 'draft', title: 'Board resolution accepting a term loan sanction', lines: [
        '“RESOLVED THAT pursuant to sections 179(3)(d) and 180(1)(a) and (c) of the Companies Act, 2013 [[and within the limits approved by the members by special resolution passed on {{date}}]], the Board hereby accepts the sanction letter dated {{date}} issued by {{Name of Bank}} for a rupee term loan of ₹{{amount}} crore and a working capital facility of ₹{{amount}} crore for the Company’s project at {{location}}, on the terms and conditions set out therein.',
        'RESOLVED FURTHER THAT the Company do create [[a first charge by way of equitable mortgage on its land and buildings at {{location}} and hypothecation of its present and future movable fixed assets and current assets]] in favour of the Bank, and that the common seal, if any, be affixed to the loan documents in accordance with the Articles of Association.',
        'RESOLVED FURTHER THAT {{Name}}, Managing Director, and {{Name}}, Director, be severally authorised to execute the loan agreement, deed of hypothecation, memorandum of entry for mortgage and other documents, and that {{Name}}, Company Secretary, be authorised to file Form CHG-1 with the Registrar of Companies within the time specified under section 77 and to do all acts necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'smcf-18-t14', title: 'Project viability and social cost-benefit analysis',
    key: 'A project is viable if it can be completed with the available time, money and resources; financially it is viable when, in present-value terms, NPV is positive, IRR exceeds the discount rate, cash balances stay positive every year and payback falls within the concession period; economic viability, judged through social cost-benefit analysis, asks whether benefits to society exceed economic costs including externalities and environmental effects.',
    body: [
      { type: 'list', items: [
        'Viability check: define scope, analyse the market, prepare the financial plan, assess risks, write up the results and take stakeholders’ feedback.',
        'The viability review covers financing, permits, engineering, procurement, construction, interconnection, commissioning, operations, fuel and water supply, discharges, labour agreements and site control.'
      ] },
      { type: 'example', text: 'The module’s toll road illustration: a ₹5,000 crore road built 2016–2019 by an SPV with ₹2,000 crore equity and ₹3,000 crore debt (debt-equity 3:2) at 12%, so ₹360 crore of interest a year; toll revenue starts at 8% of cost (₹400 crore) and grows 10% a year to 2028 and 5% thereafter; O&M is 2.5% of cost; tax 34%; straight-line depreciation over 20 years; the loan is repaid in five instalments from the 16th year. The module concludes that at a 12% discount rate the project is not viable (NPV negative, project IRR about 1.5%, negative equity IRR, payback of about 21.9 years). Its worked figures are internally inconsistent (the NPV line, the profitability index and a stray “₹2,500 crore” outlay do not reconcile, and the sensitivity question says maintenance rises 50% while the answer uses 20%), but the conclusion stands: toll revenue starting at 8% of cost cannot carry 12% debt.' }
    ]
  },
  {
    id: 'smcf-18-t15', title: 'Regulators and approvals for a new project',
    key: 'India’s financial regulators are SEBI (securities), RBI (banking), IRDAI (insurance), PFRDA (pensions) and MCA (companies), with AMFI as the mutual fund industry body; a new unit typically needs incorporation by the ROC, Udyam registration or an Industrial Entrepreneurs Memorandum or licence from DPIIT, land allotment and land-use permission, pollution consents and environmental clearance, building plan and factory approvals, power connection, explosives, drugs and boiler licences where relevant, tax registration, mining approvals, BIS marking, labour registrations, weights and measures, and an Importer-Exporter Code from the DGFT.',
    body: [
      { type: 'list', items: [
        'Regulators exist to check anti-competitive practice, prevent market failure, protect the public interest and support orderly industrial development.',
        'The module’s table (from an OECD source) predates GST: state sales tax, state excise on non-alcohol goods and central excise registrations have been replaced since 1 July 2017 by GST registration (excise survives mainly for petroleum products and alcohol).',
        'Its reference to State Financial Corporations for loans and IDBI, ICICI and IFCI for loans above ₹1.5 crore is historical; ICICI and IDBI are now banks, and project loans come mainly from banks, NBFCs and specialised lenders such as NaBFID, IREDA and PFC.',
        'Many states now offer single-window clearance portals and the National Single Window System.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t16', title: 'Risk assessment and mitigation in projects',
    key: 'Project risk is anything that threatens time, cost or quality, and risk level = probability × impact; risks may be external or site-related (ground conditions, weather, permits, government action), economic and financial (inflation, delayed payments, interest rates), technical and contractual (poor cost control, defective or changed design, uncompensated variations, late drawings) or managerial (defective work, low productivity, poor programming, shortages of labour, materials or equipment), and each is identified early, ranked and allocated to the party best able to bear it.',
    body: [
      { type: 'p', text: 'A ₹382.12 crore state highway widening on a DBFOT basis illustrates the approach.', ref: 'cs-01' },
      { type: 'casestudy', ref: 'cs-01', text: 'Highway DBFOT project: vital risks (traffic, toll collection, construction cost, O&M, land acquisition) were mitigated by an independent traffic study and sensitivity tests, a fixed-price fixed-time EPC contract, an experienced O&M contractor and a major maintenance reserve; DSCRs stayed acceptable even with lower traffic, slower growth, higher interest and higher O&M costs.' },
      { type: 'list', items: [
        'Other risk types: static or dynamic, physical, personnel, safety, political and regulatory, legal.',
        'Safety risks such as noise and manual handling are controlled through documented risk assessments, protective equipment and training records.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t17', title: 'Credit risk management in project finance',
    key: 'Credit risk, in RBI’s words the possibility of losses from deterioration in the credit quality of borrowers or counterparties, includes default, concentration, country, downgrade and institutional risk; lenders judge it through the five Cs (character or credit history, capacity, capital, conditions, collateral), quantify expected loss as probability of default × loss given default × exposure at default, use internal and external ratings (AAA to D long term, A1 to D short term), demand due diligence, collateral and guarantees, and execute properly stamped documents and register charges.',
    body: [
      { type: 'list', items: [
        'Good practice: clean data aggregation, a sound scoring model, realistic limits, streamlined onboarding, clear contracts and automated monitoring.',
        'Higher internal ratings earn lower interest rates; external ratings from CRISIL, ICRA, CARE, India Ratings (Fitch), Acuité (formerly SMERA), Brickwork and others strengthen the borrower’s bargaining position.',
        'Personal guarantees are usually taken from promoters and major family shareholders (often 10% and above, and holders of at least 51% together), and corporate guarantees from corporate promoters.',
        'Due diligence may be market, technical, legal, systems, financial, tax or environmental.'
      ] },
      { type: 'example', text: 'A bank lends ₹100 crore to a project. Its model gives a 3% probability of default over the year and, given the collateral, expects to lose 40% of the exposure if default occurs. Expected loss = 0.03 × 0.40 × ₹100 crore = ₹1.2 crore, which it prices into the spread and provides for; unexpected loss above that is covered by capital.' },
      { type: 'p', text: 'The module says CGTMSE covers collateral-free loans to micro and small enterprises up to ₹200 lakh. The ceiling was raised to ₹5 crore from April 2023 and to ₹10 crore from April 2025.' }
    ]
  },
  {
    id: 'smcf-18-t18', title: 'The detailed project report: purpose and first sections',
    key: 'A detailed project report is the blueprint of a project — its programme, roles, activities, resources and the data on which it was appraised — and since sanctioning authorities often decide on the report alone, it should be complete, self-contained (with annexures summarised in the text), honest about weaknesses with a SWOT and solutions, and cover general information, promoters’ background, technical feasibility, marketing, financial feasibility, social cost-benefit, implementation schedule and risks.',
    body: [
      { type: 'list', items: [
        'General information: name, address, constitution, incorporation and registration, size, licences, products and by-products (such as molasses from sugar), capacity, and the finance sought (term loans in rupees or foreign currency, fund-based working capital, LC and BG limits).',
        'Promoters: track record, qualifications, experience in the activity, performance of associate concerns, bankers’ reports, resources, organisation and awards; none should appear in RBI defaulter lists or credit bureau reports.',
        'Associate concerns: name, address, partners or directors, year of establishment, activity, bankers, limits, and three years’ sales, PBDIT, depreciation, interest, tax, PAT, cash accruals, capital, reserves and liabilities.',
        'A good DPR helps control the budget, reduce risk and track progress.',
        'Limitations: no uniform loan application, report format or appraisal process across lenders, and assumptions change as the project unfolds.'
      ] }
    ]
  },
  {
    id: 'smcf-18-t19', title: 'DPR for infrastructure projects',
    key: 'For public infrastructure, a DPR also covers the sector background and objective, project scope (land owned and unencumbered, physical components, EIA and environmental management plan, surveys, utility shifting, clearances, disaster risk), capital cost by component with stated assumptions, the institutional framework and private sector role, financial structure (equity, grant, debt, PPP through an SPV, BOT/BOOT, management or lease contracts, paid by user charges or annuities), phasing, O&M and tariff plans, financial viability (NPV and IRR overall and for O&M, cash flows, DSCR, debt-equity, 20-year SPV forecasts) and a social cost-benefit analysis of benefits and adverse impacts.',
    body: [
      { type: 'list', items: [
        'Cost heads include land and site development, component costs, environmental compliance, surveys, utility shifting, design, supervision and quality assurance consultancy, statutory costs, interest during construction and contingency (put “0” where not applicable; O&M is shown separately).',
        'Banks rarely lend for more than about eight years to such projects, so bonds and specialist lenders (HUDCO, LIC, IIFCL, NaBFID, state infrastructure institutions) fill the gap.',
        'Phasing: schedules for procurement of contractors and consultants, clearances and utility shifting, shown on a bar chart.',
        'O&M: the operating institution, billing and collection, performance metrics, scope for private, community or NGO involvement, annual manpower, energy and spares, tariff models and unit costs for 20 years.',
        'Social benefits: access, continuity, time and cost savings, safety, environment, service quality, jobs. Adverse impacts: pollution, loss of green cover, supply interruptions during construction, displacement, lost livelihoods, haphazard development nearby.'
      ] }
    ]
  }
];
LEARN.smcf['smcf-18'].cases = {
  'cs-01': {
    title: 'Risk management in a four-lane state highway on DBFOT basis',
    citation: 'Illustrative project, ICSI module',
    text: 'A state highway was to be widened to four lanes on a Design, Build, Finance, Operate and Transfer basis at an estimated cost of ₹382.12 crore, funded by ₹69.00 crore of equity, ₹191.03 crore of debt and a ₹122.09 crore government grant. The scope included three toll plazas, road furniture, pedestrian and cyclist facilities, landscaping and replacement planting under an environmental management plan, bus bays, vehicular underpasses for cattle crossings, lighting, an O&M base camp of at least 300 sq m, eight major bridges, twenty minor bridges and a road over bridge.\nVital risks were traffic disruption during construction, lower toll collection from thin traffic, rising material costs, higher O&M costs from delay, and delays in land acquisition. Lesser risks included utilities not being shifted in time, noise, and material and manual handling.\nMitigation: base traffic was taken from an independent Public Works Department report and stress-tested with a 5% fall; traffic growth was tested at 4% against the assumed 5%; the government had fixed toll rates for the whole concession; a fixed-price, fixed-time EPC contract shifted material-cost risk to the contractor; an experienced O&M contractor was lined up and a major maintenance reserve was to be built from internal accruals; and fuel and power backups, noise risk assessments and handling training addressed site risks.\nWith base traffic 5% lower, growth at 4%, interest 1% higher and O&M 10% higher, the minimum and average DSCRs remained acceptable. The lesson is that identifying, ranking and allocating risks early, and testing the financial model against them, is what makes a toll project bankable.'
  }
};
