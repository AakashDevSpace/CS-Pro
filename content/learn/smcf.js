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
