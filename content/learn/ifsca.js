/* content/learn/ifsca.js — IFSCA (Regulations, Listing and Compliances), CS Professional Group 1 Paper 4.
   Source: ICSI study material, CS Professional. Shape documented in content/learn/index.js. */
LEARN.ifsca = LEARN.ifsca || {};

/* ───────────── Chapter 1 · International Financial Services Centres: An Introduction ───────────── */
LEARN.ifsca['ifsca-01'] = [
  {
    id: 'ifsca-01-t01', title: 'Introduction',
    key: 'An International Financial Services Centre is a separate jurisdiction inside India that offers banking, insurance, capital-market, fund and fintech services mainly in foreign currency to non-residents and residents, under a legal, tax and regulatory regime comparable with London, Singapore, Dubai or Hong Kong; India built one to bring “onshore” the offshore business its firms used to route through those hubs.',
    body: [
      { type: 'p', text: 'An IFSC sits physically in India but is treated for most financial purposes as if it were abroad. Institutions there deal largely in foreign currency, serve clients across borders and plug the domestic system into global markets without being tied to rupee or domestic-jurisdiction limits.' },
      { type: 'list', items: [
        'Purpose: integrate the domestic financial system with global markets and enable cross-border capital flows.',
        'Problem it solves: before GIFT IFSC, Indian companies and investors routed international deals through Singapore, Dubai and similar centres because of their liberal frameworks; the fees, jobs and tax went with them.',
        'Answer: a domestic IFSC with a comparable ecosystem, so high-value financial transactions and employment stay in India.',
        'India’s first and so far only operational IFSC is in Gujarat International Finance Tec-City (GIFT City), Gandhinagar, regulated by a single authority, the IFSCA.'
      ] },
      { type: 'example', text: 'An Indian conglomerate wants a five-year US-dollar loan from a syndicate of banks. Earlier it would have borrowed through a Singapore branch of a bank. Today an IFSC Banking Unit of an Indian or foreign bank in GIFT City can book the same dollar loan, with the documentation, interest and fees earned inside India.' }
    ]
  },
  {
    id: 'ifsca-01-t02', title: 'GIFT city',
    key: 'GIFT City near Gandhinagar is India’s first operational smart city and its IFSC, developed by Gujarat International Finance Tec-City Company Ltd (GIFTCL) on a “walk-to-work” plan, and split into a Domestic Tariff Area for Indian business and a multi-services Special Economic Zone that contains the IFSC.',
    body: [
      { type: 'p', text: 'GIFT City was conceived as a business district where offices, homes, schools, leisure and green spaces sit within walking distance. It is promoted by the Government of Gujarat through its agencies, Gujarat Urban Development Company, Gujarat Maritime Board and Gujarat Industrial Development Corporation, working through GIFTCL, which plans and builds the infrastructure.' },
      { type: 'list', items: [
        'Business areas: offshore banking, capital markets, asset management, insurance (domestic and international) and professional services such as law, accounting and consulting; also IT/ITeS, BPO and KPO operations.',
        'Builders and anchor occupants named in the module include Hiranandani, Prestige and Brigade groups, SBI, LIC, the BSE Brokers Forum, the World Trade Center (Viridian group) and STT Global Data Centres.',
        'Two zones: the Domestic Tariff Area (DTA) and the GIFT Multi-Services SEZ. The IFSC lies inside the SEZ.',
        'Ready office space comes with high-speed connectivity, district cooling, utility tunnels and smart city services.'
      ] }
    ]
  },
  {
    id: 'ifsca-01-t03', title: 'DTA area',
    key: 'The DTA in GIFT City serves Indian promoters and Indian customers under ordinary domestic tax and regulation, while the multi-services SEZ is treated as outside India’s customs territory, hosts export-oriented units that must stay net foreign-exchange positive and contains the IFSC, whose regulated entities get special tax and regulatory benefits.',
    body: [
      { type: 'list', items: [
        'DTA: for businesses whose promoters and customers are in India (manufacturing support, IT, financial services, consulting). Normal Indian tax and regulatory rules apply; the attraction is the city’s infrastructure and access to the domestic market.',
        'SEZ: a separate jurisdiction for inbound and outbound flows, open to export-oriented service units (including IT and professional services) that maintain positive net foreign exchange (NFE).',
        'IFSC inside the SEZ: financial and ancillary services regulated by IFSCA, with tax incentives for regulated entities and specific benefits for non-resident and OCI investors.'
      ] },
      { type: 'p', text: 'The module says SEZ units get the section 10AA tax holiday if they began operations before 31 March 2021. Under section 10AA of the Income-tax Act, 1961 the cut-off is units that began manufacture or services on or before 31 March 2020, so new SEZ units no longer get the 10AA holiday. IFSC units have their own deduction under section 80LA (see the tax topic). From 1 April 2026 the Income-tax Act, 2025 replaces the 1961 Act; carried-over provisions keep their substance under new section numbers.' }
    ]
  },
  {
    id: 'ifsca-01-t04', title: 'Evolution and importance of IFSCs',
    key: 'IFSCs grew out of post-war globalisation: London and New York first, Singapore and Hong Kong as Asian gateways in the 1970s–80s, and purpose-built centres such as DIFC, Qatar Financial Centre and Astana IFC from the 2000s, each competing for cross-border finance with liberal rules, foreign-currency operations, tax incentives and independent courts or arbitration.',
    body: [
      { type: 'list', items: [
        'Traditional centres (London, New York): deep capital markets, strong banks and long-established legal systems.',
        '1970s–80s: Singapore and Hong Kong offered liberal regulation, foreign-currency business and tax incentives to become Asia’s gateways.',
        '1990s–2000s: Dubai International Financial Centre, Qatar Financial Centre and Astana International Financial Centre were built with independent regulators and international arbitration to win investor confidence; DIFC became the model for blending global practice with regional goals.',
        'Today IFSCs are strategic tools for job creation, capital formation and transfer of knowledge and technology.'
      ] },
      { type: 'p', text: 'For India the IFSC matters because it keeps business that used to migrate offshore, deepens capital markets, earns foreign exchange, lets new products be tested and, through a single regulator, cuts the cost of dealing with RBI, SEBI, IRDAI and PFRDA separately.' }
    ]
  },
  {
    id: 'ifsca-01-t05', title: 'Legal Foundation',
    key: 'GIFT IFSC rests on two statutes, the Special Economic Zones Act, 2005 (with the SEZ Rules, 2006) for the zone and the International Financial Services Centres Authority Act, 2019 for financial regulation, and three bodies run it: IFSCA as unified financial regulator, the Development Commissioner for SEZ administration, and GIFTCL as developer.',
    body: [
      { type: 'section', act: 'Special Economic Zones Act, 2005', sec: '18', name: 'International Financial Services Centre', text: 'The Central Government may approve the setting up of an International Financial Services Centre in a Special Economic Zone and may prescribe the requirements for setting it up; GIFT IFSC was approved under this provision and notified as India’s first IFSC in 2015.' },
      { type: 'list', items: [
        'IFSCA Act, 2019: created IFSCA as the single regulator, taking over in the IFSC the powers RBI, SEBI, IRDAI and PFRDA exercise under their own Acts.',
        'IFSCA: set up on 27 April 2020, head office in GIFT City; regulates banking, capital markets, insurance, pensions and fund management in the IFSC and aims for a global ecosystem, regulatory clarity and alignment with international benchmarks.',
        'Development Commissioner, GIFT SEZ: administers SEZ policy, approves non-IFSC SEZ units, monitors physical and fiscal performance and oversees customs and export operations. For IFSC units, the Administrator (IFSCA) now performs the SEZ approval role.',
        'GIFTCL: developer and operator of the city and the SEZ infrastructure (utilities, connectivity, facilities).'
      ] },
      { type: 'p', text: 'The module calls the Development Commissioner “the SEZ Authority”. Strictly, the SEZ Act also creates a separate SEZ Authority for each zone; approvals of units come from the Unit Approval Committee (UAC).' }
    ]
  },
  {
    id: 'ifsca-01-t06', title: 'Sectoral Regulations within IFSC',
    key: 'Each IFSC sector has its own IFSCA regulations, including Banking Regulations 2020, Capital Market Intermediaries Regulations 2025, Listing Regulations 2024, Registration of Insurance Business and Insurance Intermediary Regulations 2021, and Fund Management Regulations 2025, supervised through onsite inspection, offsite surveillance and risk-based supervision, with AML/KYC aligned to FATF and rules modelled on IOSCO, IAIS and BIS standards.',
    body: [
      { type: 'list', items: [
        'Banking: IFSCA (Banking) Regulations, 2020, which cover IFSC Banking Units and representative offices of foreign banks; activities include offshore lending, foreign-currency business, derivatives and trade finance.',
        'Capital markets: IFSCA (Capital Market Intermediaries) Regulations, 2025 and IFSCA (Listing) Regulations, 2024, which cover cross-border listing, foreign-currency trading and international fund management.',
        'Insurance: IFSCA (Registration of Insurance Business) Regulations, 2021 and IFSCA (Insurance Intermediary) Regulations, 2021, which cover global insurance and reinsurance.',
        'Funds: IFSCA (Fund Management) Regulations, 2025, which cover mutual funds, private equity, venture capital and ESG funds for global investors.',
        'Supervision: onsite inspection, offsite surveillance, risk-based supervision and annual compliance audits; fit-and-proper criteria; AML and KYC to FATF standards.',
        'Innovation: FinTech and regulatory sandboxes and an innovation hub.'
      ] }
    ]
  },
  {
    id: 'ifsca-01-t07', title: 'Setting up an IFSC Business Unit',
    key: 'An IFSC unit is set up by identifying space in the SEZ, incorporating the company or LLP if a new entity is used, obtaining a Provisional Letter of Allotment from the developer, applying in Form FA to the Administrator (IFSCA) and to IFSCA for the licence (now one application on the SWIT portal), receiving the Letter of Approval from the Unit Approval Committee chaired by the Administrator, signing the lease, and starting business once IFSCA grants registration.',
    body: [
      { type: 'list', items: [
        'Step 1: identify office space within the SEZ part of GIFT City that fits operational, financial and regulatory needs.',
        'Step 2: incorporate the entity (company or LLP) through MCA if the unit is not a branch of an existing entity; the new entity becomes the applicant.',
        'Step 3: the developer issues a Provisional Letter of Allotment (PLoA) reserving the premises subject to approvals.',
        'Step 4: application in Form FA to the Administrator (IFSCA), the SEZ authority for IFSC units, with activities, investment plan and space needs.',
        'Step 5: application to IFSCA for the activity licence (banking, insurance, fund management, fintech, broking and so on); IFSCA examines the business model, financial soundness, governance and compliance readiness.',
        'Steps 4 and 5 are now combined in one filing on the Single Window IT System (SWIT) portal.',
        'Step 6: Final Letter of Approval (LoA) from the Unit Approval Committee chaired by the Administrator (IFSCA).',
        'Step 7: finalise the space and execute the lease or allotment agreement with the developer.',
        'Step 8: on IFSCA’s final registration or licence, complete staffing and infrastructure and commence business.'
      ] },
      { type: 'draft', title: 'Board resolution approving the set-up of an IFSC unit', lines: [
        '^EXTRACT OF THE RESOLUTION PASSED AT THE MEETING OF THE BOARD OF DIRECTORS OF {{name of company}} HELD ON {{date}} AT {{place}}',
        '“RESOLVED THAT the consent of the Board be and is hereby accorded to set up a unit in the International Financial Services Centre at GIFT Multi-Services SEZ, Gandhinagar, [[to carry on the business of {{permitted activity, e.g. fund management}} in accordance with the International Financial Services Centres Authority Act, 2019 and the regulations made thereunder]].',
        'RESOLVED FURTHER THAT [[the Company do apply through the Single Window IT System for a Letter of Approval under the Special Economic Zones Act, 2005 and for registration with the International Financial Services Centres Authority]], and do accept the Provisional Letter of Allotment issued by {{name of developer}} for premises admeasuring {{area}} sq. ft. at {{building}}.',
        'RESOLVED FURTHER THAT {{name}}, Director, and {{name}}, Company Secretary, be and are hereby severally authorised to [[sign and file the applications, undertakings and declarations, execute the lease deed and the Bond-cum-Legal Undertaking, and do all acts necessary to give effect to this resolution]].”',
        '>Certified true copy',
        '>For {{name of company}}',
        '>{{signature}}',
        '>{{name}}, Company Secretary, Membership No. {{number}}'
      ] }
    ]
  },
  {
    id: 'ifsca-01-t08', title: 'Setting up a Non-IFSC (SEZ) Unit',
    key: 'A non-IFSC unit in GIFT SEZ, which offers export services such as IT and not financial services, is approved under the SEZ Act and Rules: provisional allotment from the developer, Form F to the Unit Approval Committee chaired by the Development Commissioner, Letter of Approval, lease deed, customs registration with a Bond-cum-Legal Undertaking, and operations with periodic reports and positive net foreign exchange.',
    body: [
      { type: 'list', items: [
        'Step 1: identify space in the notified SEZ; discuss a provisional space allotment.',
        'Step 2: apply to the developer or co-developer with business details, activities, space, investment and employment projections; get a Provisional Allotment Letter.',
        'Step 3: apply in Form F (SEZ Rules, 2006) through the developer, with company details, activities, foreign-exchange earnings and outgo, employment plan and infrastructure needs.',
        'Step 4: the Approval Committee chaired by the Development Commissioner checks that the activity is allowed in an SEZ, the NFE projections, space needs and environmental compliance.',
        'Step 5: Letter of Approval (LoA), the unit’s licence, stating validity, permitted activities and conditions.',
        'Step 6: lease deed or space allotment agreement with the developer.',
        'Step 7: registration with SEZ customs; executing the Bond-cum-Legal Undertaking (BLU); the premises become a bonded area.',
        'Step 8: start operations: duty-free import of capital goods, hiring and business, followed by quarterly and annual performance reports and positive NFE.'
      ] },
      { type: 'p', text: 'IFSC unit compared with a non-IFSC unit:' },
      { type: 'list', items: [
        'Regulator: IFSCA for the IFSC unit; the Development Commissioner and customs for the SEZ unit.',
        'Activity: financial services in foreign currency for the IFSC unit; non-financial or technology services for the SEZ unit.',
        'Law: IFSCA Act, 2019 together with the SEZ Act, 2005 for the IFSC unit; the SEZ Act and SEZ Rules for the SEZ unit.',
        'Currency: mainly foreign currency for the IFSC unit; rupees or foreign currency, as approved, for the SEZ unit.',
        'Benefits: the IFSC tax holiday and transaction-tax exemptions for the IFSC unit; SEZ export incentives and duty-free imports for the SEZ unit.'
      ] }
    ]
  },
  {
    id: 'ifsca-01-t09', title: 'Financial activities permitted in IFSCs',
    key: 'IFSCA permits the whole spectrum of cross-border finance, including banking (lending, trade finance, derivatives, aircraft leasing, ODIs), capital markets (exchanges, clearing, depositories, listing in foreign currency), insurance and reinsurance, fund management, fintech, intermediaries, aircraft and ship leasing, global in-house centres and sustainable finance, each under its own regulations or framework.',
    body: [
      { type: 'list', items: [
        'Banking units (IFSCA (Banking) Regulations, 2020): loans, trade finance, acceptances, guarantees, credit enhancement and portfolio sales; inter-bank borrowing and lending; investments; foreign-currency post-shipment export credit, factoring and forfaiting; equipment and aircraft leasing; derivatives; acting as a foreign portfolio investor; issuing offshore derivative instruments (ODIs).',
        'Capital markets (Listing Regulations, 2024; CMI Regulations, 2025): exchanges, clearing corporations and depositories; listing and trading of securities in foreign currency; issue management; portfolio management and investment advice; derivatives and commodities; private placements; research reports.',
        'Insurance (Registration of Insurance Business and Insurance Intermediary Regulations, 2021): insurers, reinsurers, captives; offshore cover of foreign risks; broking; aircraft and ship insurance; alternative risk transfer and insurance-linked securities.',
        'Funds (Fund Management Regulations, 2025): AIFs, venture capital, private equity, portfolio management, family offices, ETFs, ESG and infrastructure funds.',
        'FinTech (FinTech Incentive Scheme, 2022; regulatory sandbox): fintech start-ups, digital banking, robo-advice, algorithmic trading.',
        'Intermediaries and ancillary services (CMI Regulations, 2025): broking, clearing, custody, DPs, registrars, credit rating, research, legal, accounting and risk support.',
        'Leasing and finance (aircraft leasing framework; Finance Company Regulations, 2021): aircraft and ship leasing, factoring, forfaiting, structured finance.',
        'Global In-House Centres (GIC Regulations, 2025): group treasury, accounting, compliance, analytics and back office for global groups.',
        'Sustainable finance: green and sustainability-linked bonds and loans, ESG funds, climate finance.'
      ] }
    ]
  },
  {
    id: 'ifsca-01-t10', title: 'Tax benefits & incentives in GIFT city',
    key: 'IFSC units get a 100% income-tax deduction for any 10 consecutive years out of 15, MAT at 9% of book profit, no STT, CTT or stamp duty on IFSC exchange trades, tax-free interest to non-residents on loans to IFSC units, capital-gains exemption for non-residents on specified securities listed in the IFSC, GST and customs relief, and Gujarat state subsidies.',
    body: [
      { type: 'section', act: 'Income-tax Act, 1961', sec: '80LA', name: 'Deduction for IFSC units', text: 'A unit of an International Financial Services Centre may deduct 100% of specified income for any ten consecutive assessment years, at its option, out of the fifteen years beginning with the year in which it obtained permission under the SEZ Act or the relevant regulatory law.' },
      { type: 'list', items: [
        'Income tax: the 10-out-of-15-years holiday above.',
        'Transaction taxes: no STT or CTT, and no stamp duty, on trades on IFSC exchanges.',
        'MAT: 9% of book profits for IFSC units, with exceptions for certain companies (check the current MAT and new-regime rules before advising).',
        'Interest: interest paid to non-residents on money lent to IFSC units is exempt.',
        'Capital gains: transfers by non-residents of specified securities listed on IFSC exchanges are exempt.',
        'GST and customs: services received by IFSC units and services to offshore clients get exemptions or relief.',
        'State subsidies under Gujarat’s IT/ITeS policy: capital expenditure, operating expenditure, provident fund contributions and employee upskilling.',
        'Other incentives: single-window clearance, free repatriation of capital and profits, foreign-currency operations, sandbox and fintech grants.'
      ] },
      { type: 'p', text: 'The module says IFSC units are “exempt from FEMA”. That overstates it: under the foreign exchange framework, financial institutions in an IFSC are treated as persons resident outside India, so their dealings with the rest of India are cross-border transactions under FEMA, while their dealings with non-residents are free of most FEMA restrictions. Indian residents may invest in IFSC funds and entities within the Liberalised Remittance Scheme and overseas investment rules.' },
      { type: 'p', text: 'Most IFSC tax concessions are tied to a sunset date for commencing operations, which the Finance Act, 2025 extended to 31 March 2030. Check the current Finance Act before relying on a cut-off.' }
    ]
  },
  {
    id: 'ifsca-01-t11', title: 'Provisions/ exemptions under companies act, 2013 for companies set up in IFSC',
    key: 'Under section 462 the MCA notified exemptions for IFSC private companies (G.S.R. 08(E)) and IFSC public companies (G.S.R. 09(E)), both dated 4 January 2017, and the module cites a further notification, G.S.R. 811(E) of 3 November 2025; the relief covers name and office rules, longer filing deadlines, lighter meeting, minutes, audit and loan rules, and a five-year CSR holiday.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '462', name: 'Power to exempt class or classes of companies', text: 'The Central Government may, in the public interest, by notification direct that any provision of the Act shall not apply, or apply with such exceptions, modifications and adaptations as specified, to any class of companies; the draft notification must be laid before both Houses of Parliament for 30 days.' },
      { type: 'list', items: [
        'Financial year (s.2(41)): an IFSC subsidiary of a foreign company may follow its holding company’s year without Tribunal approval.',
        'Form and name (s.3(2), s.4(1)(a), 4(1)(c)): an IFSC private company must be limited by shares; its name must contain “International Financial Services Company” or “IFSC”; its objects must state the licensed financial activities.',
        'Registered office (s.12): must be in the IFSC; 60 days instead of 30 days and 15 days for the filings in s.12(2) and 12(4); it may be shifted within the IFSC on a Board resolution, but never outside it.',
        'Private placement (s.42): s.42(3) and 42(7) do not apply; s.42(6) allotment period is 90 days instead of 60.',
        'Sweat equity (s.54(1)(c)) does not apply; certificates (s.56(4)) are due within 60 days.',
        'Charges (s.82(1)): the Registrar may allow registration within 300 days with additional fees.',
        'Annual return (s.92(3)) does not apply; s.89(6), s.117(1) and s.170(2) filings get 60 days instead of 30.',
        'Meetings (s.100, s.173): an EGM may be held anywhere in India or abroad with all members’ consent; the first Board meeting is due within 60 days, then one in each half of the calendar year.',
        'Minutes (s.118): may be prepared and signed at or before the next meeting; s.118(10) does not apply.',
        'Board’s report (s.134(3)): need not repeat what the financial statements already show.',
        'CSR (s.135): not applicable for the first five years from commencement of business.',
        'Audit (ss.138–140): internal audit only if the articles require it; rotation provisos of s.139(2) do not apply; removal of an auditor is deemed approved if the Central Government does not reply in 60 days.',
        'Directors (ss.149(3), 161(3), 168(1), 174(3)): the resident-director rule applies only after the first financial year; nominee directors may be appointed under law, agreement or government holding; resignation filing by the director is optional; an interested director may take part after disclosing the interest.',
        'Loans and investments (ss.185–186): loans to certain private companies are allowed with a special resolution where there is no shareholding link; s.186(1) does not apply; s.186(2)–(3) do not apply with a Board resolution passed at a meeting or by circulation; s.186(11) excludes IFSCA-registered finance companies.',
        'Foreign companies operating from the IFSC (s.384): the s.92 and Chapter VI relaxations extend to them.'
      ] },
      { type: 'p', text: 'The exemptions apply only to companies licensed by IFSCA and located in an IFSC within an approved multi-services SEZ, and the memorandum and articles should state that the company operates as an IFSC entity.' }
    ]
  }
];
LEARN.ifsca['ifsca-01'].cases = {};

/* ───────────── Chapter 2 · IFSCA Ecosystem & Regulatory Framework ───────────── */
LEARN.ifsca['ifsca-02'] = [
  {
    id: 'ifsca-02-t01', title: 'Chronological journey and establishment of IFSCA',
    key: 'GIFT City was announced in 2007 and notified as India’s first IFSC in 2015, when RBI, SEBI, IRDAI and PFRDA each regulated their own slice of it; the overlap and delay led Parliament to pass the IFSCA Act, 2019, and IFSCA was set up on 27 April 2020 at GIFT City as the single regulator to which those powers passed.',
    body: [
      { type: 'list', items: [
        '2007: the Government of India announced GIFT City as a world-class financial hub inside India, developed as an SEZ with an IFSC area.',
        '2015: GIFT City notified as India’s first IFSC; each domestic regulator issued its own IFSC rules (RBI for banking units, SEBI for exchanges and intermediaries, IRDAI for insurance offices).',
        'Problem: overlapping regulators, inconsistent rules and slow approvals, which put off global firms used to a single regulator in Singapore or Dubai.',
        'Expert groups recommended a unified regulator; Parliament passed the IFSCA Act, 2019 (Act 50 of 2019).',
        '27 April 2020: IFSCA established, head office at GIFT City, Gandhinagar; regulatory powers over IFSC entities passed from the four regulators and existing entities came under its supervision.',
        'Since then: sector-specific regulations for banking, capital markets, insurance and funds; fintech and sandbox frameworks; market infrastructure; sustainable finance. IFSCA acts as a development authority as well as a regulator.'
      ] }
    ]
  },
  {
    id: 'ifsca-02-t02', title: 'Establishment of Authority',
    key: 'IFSCA is a body corporate with perpetual succession and a common seal, established by Central Government notification, and has nine members: a whole-time chairperson; one ex officio nominee each of RBI, SEBI, IRDAI and PFRDA; two Finance Ministry officials ex officio; and two members, whole-time or part-time, appointed on a Selection Committee’s recommendation.',
    body: [
      { type: 'section', act: 'International Financial Services Centres Authority Act, 2019', sec: '4', name: 'Establishment and incorporation of Authority', text: 'The Central Government shall, by notification, establish the International Financial Services Centres Authority, a body corporate with perpetual succession and a common seal, with power to contract, to acquire, hold and dispose of movable and immovable property, and to sue and be sued. Its head office is at the place the Central Government notifies, and with that Government’s prior approval it may open offices elsewhere in India or abroad.' },
      { type: 'section', act: 'International Financial Services Centres Authority Act, 2019', sec: '5', name: 'Composition of Authority', text: 'The Authority consists of (a) a Chairperson; (b) one Member each nominated, ex officio, by the Reserve Bank of India, the Securities and Exchange Board of India, the Insurance Regulatory and Development Authority of India and the Pension Fund Regulatory and Development Authority; (c) two Members from among officials of the Ministry dealing with Finance, nominated ex officio by the Central Government; and (d) two other Members appointed on the recommendation of a Selection Committee. The Chairperson is whole-time; the (d) Members may be whole-time or part-time. Members must be persons of ability, integrity and standing with experience in finance, law, economics, accountancy, administration or another useful discipline.' }
    ]
  },
  {
    id: 'ifsca-02-t03', title: 'Term, removal and meetings of the Authority',
    key: 'Members hold office for three years and can be reappointed, the chairperson only up to 65 and whole-time members up to 62; they may resign on three months’ notice; non-ex-officio members face a two-year cooling-off before taking government or IFSC jobs; removal grounds include insolvency, incapacity, moral-turpitude convictions, conflicting interest and abuse of position; and decisions are taken by majority with the chair holding a casting vote.',
    body: [
      { type: 'list', items: [
        'Term: three years from taking office, with reappointment allowed; age limits of 65 for the chairperson and 62 for whole-time members.',
        'Resignation: written notice of at least three months to the Central Government.',
        'Cooling-off: for two years after leaving office, a member other than an ex officio member may not, without Central Government approval, take employment under the Central or a State Government or with any financial institution in an IFSC.',
        'Removal grounds: adjudged insolvent; physically or mentally incapable; convicted of an offence involving moral turpitude; acquired a financial or other interest likely to prejudice functions; abused the position against the public interest. The last two need a reasonable opportunity of being heard.'
      ] },
      { type: 'list', items: [
        'Meetings: procedure and quorum are set by regulations. If the chairperson is absent, the members present choose one of themselves to preside.',
        'Voting: by majority of members present and voting; the chairperson, or the person presiding, has a casting vote.',
        'Conflict: a member with a direct or indirect interest must disclose it in writing, have it recorded, and stay out of deliberation and decision.',
        'Validity: no act is invalid merely because of a vacancy or defect in constitution or appointment.',
        'Administration: the chairperson has general superintendence and direction; the Authority appoints its officers, whose terms are set by regulations.'
      ] }
    ]
  },
  {
    id: 'ifsca-02-t04', title: 'Powers of Authority in relation to financial products, financial services and financial institutions',
    key: 'Section 12 gives IFSCA, inside IFSCs and notwithstanding any other law, all the powers the “appropriate regulator” has under the Acts in the First Schedule, with those Acts’ procedures for registration, inspection, investigation, adjudication, settlement, compounding, appeals and penalties applying with necessary changes; penalties are collected in foreign currency at RBI’s reference rate and credited in rupees to the Consolidated Fund of India.',
    body: [
      { type: 'section', act: 'International Financial Services Centres Authority Act, 2019', sec: '12', name: 'Powers of Authority', text: 'Notwithstanding anything in any other law, all powers exercisable by an appropriate regulator under the Acts specified in the First Schedule shall, in International Financial Services Centres, be exercised by the Authority so far as they relate to the regulation of financial products, financial services or financial institutions. The Central Government may by notification add regulators and laws to, or omit them from, the First Schedule; each such notification is laid before both Houses of Parliament.' },
      { type: 'list', items: [
        'Procedures borrowed from the parent Acts, with necessary changes: applications for recognition or registration and its withdrawal; information and reports; inspection, investigation and prosecution; settlement of civil and administrative proceedings; compounding and adjudication; appeals; fees, fines and penalties and their recovery.',
        'Currency: penalties, fines, fees and settlement amounts are collected in the foreign-currency equivalent at the RBI reference rate on the date of the order.',
        'Accounting: all penalties and fines realised are credited to the Consolidated Fund of India in rupees.',
        'The First Schedule lists the RBI Act, Banking Regulation Act, SEBI Act, Securities Contracts (Regulation) Act, Depositories Act, Insurance Act, PFRDA Act, FEMA, Payment and Settlement Systems Act and others as later notified (e.g. the Factoring Regulation Act, 2011).'
      ] },
      { type: 'example', text: 'A broker-dealer in GIFT IFSC breaches a trading rule. IFSCA uses the adjudication procedure of the SEBI Act, issues a show-cause notice and imposes a penalty of ₹10 lakh. The broker pays the US-dollar equivalent at RBI’s reference rate on the order date, and the amount is credited to the Consolidated Fund of India in rupees.' }
    ]
  },
  {
    id: 'ifsca-02-t05', title: 'Functions of Authority',
    key: 'Section 13 makes it IFSCA’s duty to develop and regulate financial products, services and institutions in IFSCs, covering what earlier regulators had already permitted, anything else the Central Government notifies, recommending new products and institutions to that Government, and any other prescribed function.',
    body: [
      { type: 'section', act: 'International Financial Services Centres Authority Act, 2019', sec: '13', name: 'Functions of Authority', text: 'It is the duty of the Authority to develop and regulate the financial products, financial services and financial institutions in the International Financial Services Centres. Its powers and functions include regulating (a) those already permitted by any regulator before the Act commenced, and (b) such others as the Central Government notifies; (c) recommending to the Central Government further products, services and institutions that may be permitted; and (d) such other functions as may be prescribed.' },
      { type: 'p', text: 'The dual mandate is the point to remember: unlike most domestic regulators, IFSCA is charged by statute with developing the market as well as regulating it, which is why it issues incentive schemes, sandboxes and consultation papers alongside its rulebooks.' }
    ]
  },
  {
    id: 'ifsca-02-t06', title: 'Key business activities at IFSCA',
    key: 'GIFT IFSC hosts banking (Indian and foreign banks, representative offices), capital markets (exchanges, clearing, depository, broker-dealers, custodians), asset management (fund managers, AIFs, portfolio managers), insurance (insurers, reinsurers, intermediaries, web aggregators), niche institutions (bullion exchange, finance companies, global treasury and in-house centres, aircraft and ship leasing) and emerging businesses (foreign universities, TechFin, ancillary and payment service providers, BATF providers).',
    body: [
      { type: 'list', items: [
        'Banking: IFSC Banking Units of Indian and foreign banks; representative offices.',
        'Capital market: stock exchanges, clearing corporations, an international depository, broker-dealers, clearing members, custodians, depository participants, investment bankers, investment advisers, distributors.',
        'Asset management: fund management entities, alternative investment funds, portfolio managers, global administrative offices.',
        'Insurance: Indian and foreign insurers and reinsurers, insurance intermediaries, insurance web-aggregators.',
        'Niche institutions: India International Bullion Exchange, finance companies, global treasury centres, global in-house centres, the ITFS (International Trade Finance Services) platform, aircraft and ship leasing and financing.',
        'Emerging businesses: foreign universities, TechFin firms, ancillary service providers, payment service providers, and BATF service providers (book-keeping, accounting, taxation and financial crime compliance).'
      ] }
    ]
  },
  {
    id: 'ifsca-02-t07', title: 'Role of IFSCA in sustainable economic growth',
    key: 'IFSCA supports long-term, resource-efficient and resilient growth through a single-window regulator, global capital channelled into infrastructure and priority sectors, deep markets for price discovery and hedging, responsible fintech, green and ESG-linked finance, prudential norms that limit systemic risk, skilled jobs, and a stronger place for India in global finance.',
    body: [
      { type: 'list', items: [
        'Single-window regulation cuts complexity and compliance cost, improves ease of doing business and gives the predictability long-term investors need.',
        'Global capital flows: offshore banking, funds, insurance and capital-market activity bring foreign money into infrastructure and priority sectors and reduce reliance on offshore centres.',
        'Market depth: international exchanges, the India International Bullion Exchange (IIBX), clearing corporations and depositories improve price discovery, liquidity and risk management.',
        'Innovation: fintech frameworks and sandboxes for AI and digital finance, which improve inclusion and efficiency without risking stability.',
        'Sustainable finance: green, social, sustainability and sustainability-linked bonds and loans, and ESG funds, which direct money to climate goals.',
        'Stability: capital, governance and risk-management norms reduce systemic risk.',
        'People: skilled jobs in finance, law and technology, and transfer of knowledge from global institutions.',
        'Position: India gains a role in global financial governance and loses less business to offshore jurisdictions.'
      ] }
    ]
  },
  {
    id: 'ifsca-02-t08', title: 'Powers delegated by SEBI, RBI, IRDAI, and PFRDA',
    key: 'Inside the IFSC, IFSCA exercises RBI’s powers over banking units, foreign-currency dealings, treasury, lending and payment systems; SEBI’s over exchanges, clearing corporations, depositories, intermediaries, funds and securities; IRDAI’s over insurers, reinsurers, intermediaries and solvency; and PFRDA’s over pension funds and retirement products.',
    body: [
      { type: 'list', items: [
        'From RBI: regulation and supervision of IFSC banking units (earlier offshore banking units); foreign-currency transactions in the IFSC; treasury and lending; payment systems in the IFSC.',
        'From SEBI: stock and international exchanges; clearing corporations and depositories; brokers, fund managers and investment advisers; funds, AIFs and portfolio managers; derivatives and debt securities.',
        'From IRDAI: insurers and reinsurers in the IFSC; insurance intermediaries; cross-border insurance products; capital, solvency and governance norms.',
        'From PFRDA: pension funds and retirement products; pension fund managers and intermediaries; international pension schemes.'
      ] },
      { type: 'p', text: 'The result is a single regulator for all financial services in the IFSC: fewer overlaps and delays, clearer rules, faster approvals and a more competitive centre. Strictly, the powers are vested in IFSCA by section 12 of the Act rather than “delegated” by the four regulators, which no longer regulate IFSC entities.' }
    ]
  },
  {
    id: 'ifsca-02-t09', title: 'Key regulations issued by IFSCA for banking, insurance, capital markets, and asset management',
    key: 'The main rulebooks are the IFSCA (Banking) Regulations 2020; for insurance offices the Registration of Insurance Business Regulations 2021 and Re-insurance Regulations 2023, and for intermediary offices the Insurance Intermediary Regulations 2021; for capital markets the Capital Market Intermediaries Regulations 2025 and Market Infrastructure Institutions Regulations 2021 (revised 2025); and for asset management the Fund Management Regulations 2025.',
    body: [
      { type: 'list', items: [
        'Banking: IFSCA (Banking) Regulations, 2020.',
        'Insurance, IFSC Insurance Office (IIO): IFSCA (Registration of Insurance Business) Regulations, 2021; IFSCA (Re-insurance) Regulations, 2023.',
        'Insurance, IFSC Insurance Intermediary Office (IIIO): IFSCA (Insurance Intermediary) Regulations, 2021.',
        'Capital markets: IFSCA (Capital Market Intermediaries) Regulations, 2025; IFSCA (Market Infrastructure Institutions) Regulations, 2021, comprehensively revised in 2025; IFSCA (Listing) Regulations, 2024.',
        'Bullion: separate bullion market regulations for IIBX, issued in 2025.',
        'Asset management: IFSCA (Fund Management) Regulations, 2025, replacing the 2022 regulations.'
      ] }
    ]
  },
  {
    id: 'ifsca-02-t10', title: 'Fintech & innovations',
    key: 'IFSCA regulates fintech in a principles-based, technology-neutral and proportionate way, lets entities test products with limited customers under temporary relaxations in its regulatory sandbox, encourages digital banking, DLT, AI, RegTech, SupTech, cross-border payments and tokenisation, and guards against cyber, data, consumer and systemic risks.',
    body: [
      { type: 'list', items: [
        'Why fintech matters for an IFSC: lower transaction costs, cross-border services, transparency, better risk management and compliance.',
        'Approach: principles-based and facilitative; technology-neutral rules; risk-based supervision; proportionate compliance; emphasis on governance and data security.',
        'Regulatory sandbox: live testing of new products, services or business models in a controlled environment with temporary relaxations, limited customers and lower entry cost, so the regulator learns alongside the innovator.',
        'Innovation areas: digital and neo-banks; blockchain and DLT; AI and machine learning for risk and fraud; RegTech and SupTech; cross-border payments and remittances; WealthTech and InsurTech; tokenisation of assets.',
        'Who can operate: fintech service providers, technology companies offering financial solutions, ancillary service providers, global in-house centres.',
        'Support: the IFSCA FinTech Incentive Scheme, 2022 (grants), sandbox access and help with global market access.',
        'Safeguards: cybersecurity, data privacy, consumer protection and operational and systemic risk controls.'
      ] }
    ]
  },
  {
    id: 'ifsca-02-t11', title: 'IFSC exchanges, clearing corporations, and depositories',
    key: 'Exchanges, clearing corporations and depositories (MIIs) are governed by the IFSCA (Market Infrastructure Institutions) Regulations, 2021, revised in 2025; GIFT IFSC has two exchanges (India INX, NSE IX), two clearing corporations (India ICC, NSE ICC), one depository (India International Depository IFSC) and the India International Bullion Exchange, trading mostly in US dollars.',
    body: [
      { type: 'list', items: [
        'Exchanges: electronic platforms open to global investors and non-residents, trading in foreign currency (mainly USD) in equity and equity derivatives, bonds, currency, interest-rate and commodity derivatives and depository receipts, which supports price discovery and capital raising.',
        'Clearing corporations: the central counterparty; they confirm trades, compute obligations, guarantee settlement, collect margins and manage defaults, removing counterparty risk.',
        'Depositories: hold securities in dematerialised form and transfer them by book entry through depository participants, custodians and clearing members, which removes the risks of loss and forgery.',
        'IFSCA recognises MIIs and sets their governance, operational and risk-management rules in line with international standards.',
        'Unique intermediaries include Remote Trading Participants, who trade on IFSC exchanges from outside India without a local presence.'
      ] },
      { type: 'example', text: 'GIFT Nifty, the US-dollar Nifty 50 derivative formerly listed on SGX as “SGX Nifty”, moved to NSE IX on 3 July 2023 under the NSE–SGX connect. Orders from SGX members are routed to NSE IX and the trades are cleared by NSE ICC, which makes it the most heavily traded contract in GIFT IFSC.' },
      { type: 'p', text: 'The module lists “SGX Nifty derivatives” among IFSC products and says equity trading is “commencing soon”. The contract now trades as GIFT Nifty on NSE IX. Direct listing of Indian companies’ shares on IFSC exchanges was enabled by the Companies (Listing of Equity Shares in Permissible Jurisdictions) Rules, 2024 and the FEMA amendments of January 2024, but take-up has been limited.' }
    ]
  },
  {
    id: 'ifsca-02-t12', title: 'Investor protection and grievance redressal',
    key: 'IFSCA protects investors through disclosure, fit-and-proper, governance and conduct rules, investor education and a time-bound complaint system: under its circular of 2 December 2024, effective 1 April 2025, every regulated entity must have a grievance mechanism and officer, and complaints against trading or clearing members, depository participants and bullion members go first to the relevant MII before IFSCA.',
    body: [
      { type: 'list', items: [
        'Framework: disclosure norms for issuers and intermediaries; fit-and-proper criteria; corporate governance; risk and compliance requirements; codes of conduct.',
        'Education: awareness of products and risks, clear information, responsible selling and advice.',
        'Regulated entities must set up an internal grievance mechanism, appoint a grievance officer, keep complaint records and report grievance data to IFSCA.',
        'Escalation: complaints against a trading member, clearing member, depository participant, bullion trading member or bullion clearing member are first taken to the relevant market infrastructure institution, which deals with them in about 21 days, before the complainant goes to IFSCA.',
        'IFSCA monitors resolution and can inspect, direct corrective action, impose penalties and suspend or cancel registration.',
        'Beyond complaints: arbitration through MII mechanisms and ordinary legal remedies are available.'
      ] },
      { type: 'draft', title: 'Complaint to a regulated entity in GIFT IFSC', lines: [
        '>{{date}}',
        'To',
        'The Grievance Redressal Officer',
        '{{name of regulated entity}}',
        '{{address}}, GIFT City, Gandhinagar, Gujarat',
        'Subject: Complaint regarding {{nature of complaint, e.g. delay in redemption}} in account no. {{number}}',
        'Dear Sir/Madam,',
        'I hold {{account / folio no.}} with you. [[On {{date}} I submitted a redemption request for {{number}} units of {{scheme}}; the proceeds, due within the period stated in the offering document, have not been credited to my account to date]].',
        '[[I request you to credit the redemption proceeds together with interest for the period of delay and to confirm the action taken within the timeline prescribed by the International Financial Services Centres Authority]].',
        '[[If the complaint is not resolved within that period, I shall escalate it to the International Financial Services Centres Authority without further notice]].',
        'Copies of the redemption request and the account statement are enclosed.',
        'Yours faithfully,',
        '{{name}}',
        '{{address, e-mail and telephone}}'
      ] },
      { type: 'p', text: 'The module says the MII step must be taken “within 21 days”; read the circular for the exact timelines at each level, as IFSCA revises them from time to time.' }
    ]
  },
  {
    id: 'ifsca-02-t13', title: 'Enforcement powers and penalties',
    key: 'IFSCA can inspect, investigate, call for records, issue directions, warnings and deficiency letters, adjudicate and levy monetary penalties, suspend or cancel registration, disqualify key personnel, debar entities and prosecute, following show-cause notice, hearing and a reasoned order; appeals go to the appellate forum of the parent Act.',
    body: [
      { type: 'list', items: [
        'Source: the IFSCA Act, 2019 (s.12 imports the enforcement machinery of the First Schedule Acts) and IFSCA’s regulations, circulars and directions.',
        'Reach: all IFSC banking units, capital-market intermediaries, insurers, pension entities and fintech firms.',
        'Supervisory tools: inspections, audits and examinations; calls for information; investigations; appointment of officers or agencies to examine compliance.',
        'Corrective steps first: directions and advisories, corrective action plans, temporary restrictions, warnings and deficiency letters.',
        'Punitive steps: monetary penalties; suspension or cancellation of registration; restrictions on business; disqualification of key managerial personnel; debarment from IFSC markets; prosecution.',
        'Process: show-cause notice, a hearing in line with natural justice, and a reasoned order communicated to the party.',
        'Appeal: to the appellate forum under the relevant parent Act, e.g. the Securities Appellate Tribunal for securities matters, and then onward as the law provides.',
        'Philosophy: development-oriented enforcement that encourages voluntary compliance and keeps penalties for serious breaches.'
      ] }
    ]
  }
];
LEARN.ifsca['ifsca-02'].cases = {};

/* ───────────── Chapter 3 · Fund Management Services ───────────── */
LEARN.ifsca['ifsca-03'] = [
  {
    id: 'ifsca-03-t01', title: 'Introduction to fund management',
    key: 'Fund management is pooling investors’ money and investing it professionally across assets to earn returns within an accepted risk, chiefly through diversification; in an IFSC it is done by a Fund Management Entity (FME) registered with IFSCA under the IFSCA (Fund Management) Regulations, 2025, which can run many kinds of funds and services under one registration.',
    body: [
      { type: 'p', text: 'Most investors lack the time or skill to follow markets daily. A fund manager analyses trends, assesses risk, selects investments and monitors them; investors hold units in proportion to their money. Pooled vehicles include mutual funds, AIFs, venture capital funds, hedge funds and investment trusts.' },
      { type: 'list', items: [
        'Diversification: spreading money across sectors, companies and asset classes so a loss in one is offset by gains in another.',
        'In the IFSC, the regulator supervises the manager directly, not each fund in isolation, in line with global practice.',
        'One FME registration covers AIFs, venture capital schemes, retail schemes, portfolio management, investment-trust management and other permitted services, subject to its category.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t02', title: 'Fund Management Entity',
    key: 'An Authorised FME runs venture capital schemes for accredited or large-ticket investors and single-family investment funds; a Registered FME (Non-Retail) also runs restricted schemes, portfolio management (including multi-family offices) and privately placed REITs and InvITs; a Registered FME (Retail) also runs retail schemes and ETFs and manages publicly offered REITs and InvITs.',
    body: [
      { type: 'list', items: [
        'Authorised FME: pools money from accredited investors or investors above a threshold by private placement for start-ups and early-stage ventures through Venture Capital Schemes; or is set up by a single family to manage its Family Investment Fund.',
        'Registered FME (Non-Retail): pools money from accredited or large-ticket investors by private placement through restricted schemes; may also offer portfolio management services (including for multi-family offices) and act as investment manager for privately placed investment trusts; may do everything an Authorised FME does.',
        'Registered FME (Retail): pools money from all investors or a section of them through retail schemes; manages publicly offered REITs and InvITs; may launch ETFs; may do everything the other two categories do.'
      ] },
      { type: 'list', items: [
        'Legal form: a company, LLP, branch or another permitted form. A Retail FME cannot be an LLP or a branch.',
        'Branch: allowed only for an entity already regulated for similar activity in India or abroad; the parent must ring-fence the branch and keep earmarked minimum capital for it in its home jurisdiction.',
        'The memorandum or LLP agreement must permit fund management.',
        'A Retail FME needs at least four directors, at least half of them independent and unconnected with the FME.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t03', title: 'Registration of Fund Management Entity (FME)',
    key: 'No one may run fund management in an IFSC without IFSCA registration as an FME; the applicant needs a sound track record (for a Retail FME, five years managing at least USD 200 million for over 25,000 investors, or a 25% controller with five years’ experience on USD 50 million for 1,000 investors plus USD 2 million net worth), net worth of USD 75,000, 500,000 or 1 million by category, and fit-and-proper status for itself and its people.',
    body: [
      { type: 'list', items: [
        'Application: form, declarations, undertakings, documents and fee; an incomplete application may be rejected.',
        'Track record (Retail FME): (i) the FME, its holding company or their subsidiaries have at least five years of experience collectively managing AUM of at least USD 200 million with more than 25,000 investors; or (ii) persons in control holding at least 25% have at least five years of fund-related activity (portfolio or wealth management, distribution, advice) for at least 1,000 investors on at least USD 50 million, and the FME has net worth of at least USD 2 million. IFSCA may set other criteria to admit innovative fintech firms.',
        'Track record (Non-Retail and Authorised FMEs): employees with relevant experience.'
      ] },
      { type: 'regulation', act: 'IFSCA (Fund Management) Regulations, 2025', sec: '', name: 'Minimum net worth of FMEs', text: 'Authorised FME: USD 75,000. Registered FME (Non-Retail): USD 500,000. Registered FME (Retail): USD 1,000,000, or such other amount as IFSCA specifies. A branch maintains the requirement at parent level and ensures adequate funds for the branch. The requirement is separate from, and additional to, net worth needed for any other activity inside or outside the IFSC.' },
      { type: 'p', text: 'Fit and proper: the applicant, principal officer, directors or partners, KMPs and controlling shareholders must at all times have financial integrity, good reputation and honesty, and must not suffer disqualifications such as:' },
      { type: 'list', items: [
        'a conviction for moral turpitude, an economic offence or a securities-law offence; a pending charge sheet or framed charges in an economic offence;',
        'pending recovery proceedings by a financial regulator; a winding-up order for malfeasance; undischarged insolvency;',
        'a regulator’s debarment order in force, or any other material order passed in the last three years;',
        'unsoundness of mind; financial unsoundness or classification as a wilful defaulter; being a fugitive economic offender.'
      ] },
      { type: 'p', text: 'A person declared not fit and proper by a regulator cannot apply for registration until the criteria are met again. Once satisfied, IFSCA grants a certificate of registration in the appropriate category on payment of the fee.' }
    ]
  },
  {
    id: 'ifsca-03-t04', title: 'Principal officer and key managerial personnel',
    key: 'Every FME needs an IFSC-based principal officer; Registered FMEs also need a compliance officer; a Retail FME needs a dedicated fund-management KMP before filing its first retail scheme or ETF, and any FME with AUM of USD 1 billion or more (ignoring fund-of-funds AUM) must appoint one within six months of the year end; KMPs need a relevant qualification and five years’ experience, with ICSI’s IFSC fund certification for core staff.',
    body: [
      { type: 'list', items: [
        'Principal officer: responsible for the whole FME, including fund management, risk and compliance.',
        'Compliance officer (Registered FMEs): responsible for regulatory compliance and the risk-management policies.',
        'Fund-management KMP: compulsory for a Retail FME before its first retail scheme or ETF filing, and for any FME whose AUM, excluding fund-of-funds schemes, is at least USD 1 billion at a year end (appointed within six months). It may be dropped if AUM stays below USD 1 billion for two consecutive years with no near-term expectation of crossing it. Not required where government-related investors (central banks, sovereign funds, multilaterals, or entities at least 75% owned by them) are the sole contributors.',
        'Location: the principal officer and KMPs must be based in the IFSC, and portfolio proposals must be initiated by a person in the IFSC office.'
      ] },
      { type: 'list', items: [
        'Qualification: a professional qualification or postgraduate degree or diploma (at least one year) in finance, law, accountancy, management, commerce, economics, capital markets, banking, insurance or actuarial science, or CFA or FRM. A principal officer with 15 years’ fund-related experience needs only a graduate degree.',
        'Experience: five years in related securities-market or financial-product activity in an eligible institution; three years for a compliance officer with a professional qualification. Alternatives: two years’ post-qualification experience plus IFSCA-specified certification for the compliance officer, or three years plus certification for the other KMPs.',
        'Certification: KMPs and staff doing core fund management must complete ICSI’s course “Regulatory Framework for Fund Management in IFSC: AIFs and Retail Schemes”.',
        'Other staff in proportion to the business; changes in KMPs only as IFSCA specifies.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t05', title: 'Constituting a scheme: fiduciaries',
    key: 'Before filing a scheme document, an FME must appoint fiduciaries (the board for a company scheme, designated partners for an LLP, trustees for a trust), all fit and proper, bound by the Third Schedule code of conduct, with IFSCA’s prior approval for retail-scheme fiduciaries, and the fiduciary may not also provide administration, valuation, audit or lending to that scheme.',
    body: [
      { type: 'list', items: [
        'Company scheme: board of directors. LLP scheme: designated partners. Trust scheme: trustees (or the board of a trustee company).',
        'All fiduciaries must meet fit-and-proper requirements and follow the code of conduct in Part B of the Third Schedule.',
        'Retail schemes: IFSCA’s prior approval is needed for each fiduciary appointed.',
        'Independence: an entity acting as fiduciary, or its associate, cannot provide fund administration, valuation, audit, or lending or financing to the same scheme.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t06', title: 'Part A: Venture Capital Schemes',
    key: 'Venture Capital Schemes are close-ended private funds (minimum tenure three years) that invest mainly in unlisted start-ups and early-stage ventures, filed under the green channel and treated as Category I venture capital funds, with at most 50 investors each putting in at least USD 250,000 (USD 60,000 for the FME’s own people, no floor for accredited investors), a corpus of USD 3–200 million and at least 80% in companies under ten years old.',
    body: [
      { type: 'list', items: [
        'Meaning: schemes investing primarily in unlisted securities of start-ups, emerging or early-stage undertakings with new products, services, technology, IP or business models, or in other schemes that do; includes angel funds. They are treated as Category I AIF “venture capital funds” for income-tax and FEMA purposes.',
        'Filing: private placement memorandum filed with IFSCA under the green channel; open for subscription as soon as IFSCA confirms it has been taken on record, and that communication counts as a certificate of registration for income-tax purposes. IFSCA’s later comments must be incorporated.',
        'Validity: 12 months to declare first close at the minimum corpus, extendable by six months at a time on application while still valid.',
        'Investors: at most 50; minimum ticket USD 250,000 (USD 60,000 for employees, directors or designated partners of the FME); accredited investors exempt; joint investors each meet the minimum, except that an investor with a spouse, parent or child may together invest USD 250,000. A Registered FME wanting more than 50 investors or a USD 150,000 ticket must use a restricted scheme.',
        'Structure: close-ended only; tenure at least three years; extension up to two years with approval of two-thirds of investors by value; any further extension only for willing investors with an exit for dissenters; constituted in the IFSC as a company, LLP or trust.'
      ] },
      { type: 'list', items: [
        'Permitted investments (IFSC, India or abroad): unlisted and listed securities, money-market and debt instruments, securitised debt, units of other venture capital, retail or restricted schemes and AIFs (with disclosure), LLPs; idle money in CDs, liquid or overnight funds and deposits.',
        'Corpus: at least USD 3 million and not more than USD 200 million.',
        'At least 80% of the corpus in investee companies not more than ten years from incorporation (or schemes meeting that test).',
        'Associates: investing in an associate, or buying or selling securities with associates, other schemes of the FME or an investor committed to at least 50% of the corpus, needs prior approval of 75% of investors by value, with the conflicted investor excluded from the vote (not needed for disclosed fund-of-funds structures).',
        'Disclosure: placement memorandum covering objective, target investors, corpus, strategy, tenure, fees, risk management and KMPs; NAV at least yearly; portfolio at least yearly within one month of year end; material events immediately.'
      ] },
      { type: 'example', text: 'A Venture Capital Scheme has a corpus of USD 20 million. At least USD 16 million (80%) must go into companies incorporated within the last ten years. A founder’s family wanting to invest jointly (husband and wife) may put in USD 125,000 each, because the pair together reaches the USD 250,000 minimum.' }
    ]
  },
  {
    id: 'ifsca-03-t07', title: 'Part B: Restricted Schemes (Non-Retail Schemes)',
    key: 'Registered FMEs launch restricted schemes by private placement under the green channel as Category I (start-up, SME, social, infrastructure, ESG, special situation), Category III (complex or derivative strategies, open or close-ended) or Category II (everything else) AIFs, for up to 1,000 investors with a USD 150,000 minimum (USD 40,000 for the FME’s people), a USD 3 million corpus, and a one-year minimum tenure if close-ended.',
    body: [
      { type: 'list', items: [
        'Category I: start-ups, early-stage, social ventures, SMEs, infrastructure and other socially or economically desirable areas, including venture capital funds, SME funds, impact funds, infrastructure funds, ESG funds and special situation funds. A venture capital fund in this form need not meet the Venture Capital Scheme conditions.',
        'Category III: diverse or complex trading strategies, including listed or unlisted derivatives; may be open-ended or close-ended.',
        'Category II: anything not in Category I or III; Categories I and II are close-ended.',
        'Each category is treated as the matching AIF category for income-tax and FEMA purposes.'
      ] },
      { type: 'list', items: [
        'Filing: placement memorandum under the green channel, valid 12 months for first close, with a one-time six-month extension on paying 50% of the fresh filing fee.',
        'Investors: at most 1,000 (or as IFSCA specifies); minimum USD 150,000, USD 40,000 for employees, directors and designated partners of the FME; accredited investors exempt; up to two related individuals (spouse, parent, child) may together meet USD 150,000.',
        'Tenure (close-ended): at least one year; extension up to two years with two-thirds of investors by value; beyond that only for willing investors with an exit for dissenters.',
        'Investments: as for venture capital schemes, plus derivatives including commodity derivatives (with disclosure); a close-ended scheme may put up to 20% in physical assets such as real estate, bullion or art.',
        'Open-ended schemes: no more than 25% in unlisted securities, and only after reaching the USD 3 million corpus; may begin investing at USD 1 million and must reach USD 3 million within 12 months (extendable six months at a time).',
        'Associates: same 75%-by-value approval rule as venture capital schemes.',
        'Disclosure: strategy changes need consent of two-thirds of investors by value; NAV monthly for open-ended and half-yearly for close-ended schemes; portfolio quarterly within one month.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t08', title: 'Part C: Retail Schemes',
    key: 'Only a Registered FME (Retail) may launch retail schemes, filing a draft offer document at least 21 working days before launch; each scheme needs at least 20 investors with no one above 25%, a USD 3 million minimum size, a company or trust form, and must observe limits such as 15% in unlisted securities (open-ended), 10% per company (15% with fiduciaries’ approval), 25% per sector (50% for financial services) and 25% in associates.',
    body: [
      { type: 'list', items: [
        'Filing: draft offer document with fee at least 21 working days before launch; IFSCA’s comments must be incorporated before launch; the offer document must first be approved by the fiduciaries; validity 12 months (counts as a registration certificate for income tax).',
        'Investors: at least 20, none holding more than 25%, achieved within six months of the offer closing.',
        'Structure: open-ended or close-ended; close-ended tenure at least three years, extendable up to two years with two-thirds of investors by value and IFSCA’s approval; constituted as a company or trust (not an LLP).',
        'Strategies: social ventures, infrastructure, ESG, sectoral, thematic, asset-class (equity, debt) and solution-oriented (retirement, children’s education) schemes.',
        'Investments: listed and unlisted securities, money-market and debt instruments, securitised debt, units of other schemes, and derivatives only for hedging.'
      ] },
      { type: 'list', items: [
        'Unlisted securities: an open-ended scheme may hold at most 15% of AUM; a close-ended scheme at most 50%, and if it holds more than 15% the minimum ticket is USD 10,000 (limits do not apply to regulated retail-eligible open-ended funds abroad).',
        'Single company: 10% of AUM, or 15% with fiduciaries’ prior approval; for sectoral, thematic or index schemes, the company’s index weight or 15%, whichever is higher.',
        'Single sector: 25% of AUM, 50% for financial services; not applicable to sectoral, thematic or index schemes.',
        'Associates: at most 25% of AUM (disclosed fund-of-funds exempt).',
        'Size: USD 3 million minimum; an open-ended scheme may begin at USD 1 million and must reach USD 3 million in 12 months, with a one-time six-month extension at 50% of the fee.',
        'Disclosure: everything material in the offer document; strategy changes need two-thirds consent by value; NAV daily for open-ended and weekly for close-ended schemes; portfolio quarterly within one month.'
      ] },
      { type: 'example', text: 'An open-ended retail equity scheme has AUM of USD 40 million. It may hold up to USD 6 million (15%) in unlisted securities, up to USD 4 million (10%) in any one company (USD 6 million with fiduciaries’ approval), up to USD 10 million (25%) in one sector, and up to USD 20 million (50%) in financial services.' }
    ]
  },
  {
    id: 'ifsca-03-t09', title: 'Special Situation Funds',
    key: 'A Registered FME may launch a Special Situation Fund by private placement under the green channel; it must be close-ended with a minimum three-year tenure (extendable two years with two-thirds approval), formed as a company, LLP or trust in the IFSC, and invest only in special situation assets such as stressed loans and securities, with corpus, investor and investment conditions set by IFSCA.',
    body: [
      { type: 'list', items: [
        'Filing: placement memorandum with fee under the green channel; valid 12 months for first close; one-time six-month extension at 50% of the fee.',
        'Structure: close-ended only; tenure at least three years; extension up to two years with two-thirds of investors by value; further extension only with willing investors’ consent and an exit for dissenters.',
        'Investments: only special situation assets (in practice, stressed loans, security receipts and securities of companies under resolution).',
        'Minimum corpus, eligible investors and extra investment conditions are specified by IFSCA.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t10', title: 'Valuation for fund managers',
    key: 'FMEs and fiduciaries must value scheme assets under the Sixth Schedule norms through an independent service provider, such as a fund administrator, custodian, IFSCA-registered credit rating agency or IBBI-registered valuer, except for a fund of funds whose underlying regulated schemes are already independently valued.',
    body: [
      { type: 'p', text: 'Independent valuation protects investors because NAV drives subscriptions, redemptions, performance fees and disclosures. The manager cannot value its own portfolio; the valuer must be independent, and the fiduciaries oversee compliance with the valuation norms.' }
    ]
  },
  {
    id: 'ifsca-03-t11', title: 'Investment trust in IFSCs',
    key: 'A REIT or InvIT in the IFSC must register with IFSCA through its sponsor and may raise money by a listed public issue, a listed private placement or an unlisted private placement; sponsors hold at least 5% and have USD 15 million net worth (REIT: USD 3 million each, USD 15 million together), the trustee is unconnected, and an initial offer needs assets of at least USD 75 million and an issue of at least USD 35 million.',
    body: [
      { type: 'list', items: [
        'Trust: created under Indian law (in or outside the IFSC) or foreign law; its deed has the REIT or InvIT activity as main object; sponsor, investment manager and trustee are separate entities.',
        'Sponsor: holds at least 5% of units after the initial offer (restored within one year if it falls); net worth of USD 15 million (or net tangible assets of USD 15 million for an LLP); for a REIT, USD 3 million each and USD 15 million collectively; five years’ track record in real estate, infrastructure or related fund management, and, if a developer, at least two completed projects.',
        'Investment manager: any Registered FME for private placements; only a Registered FME (Retail) for public issues.',
        'Trustee: registered as a trustee with IFSCA or another securities regulator, not an associate of the sponsor or manager, with adequate infrastructure and staff.',
        'Registration: application by the sponsor with fee; IFSCA may seek information, call for personal representation and appoint a person to take charge of records to protect investors.',
        'Listed trusts also follow the framework of the recognised stock exchange on offer documents, continuing disclosure and trading.'
      ] },
      { type: 'list', items: [
        'Initial offer: trust assets of at least USD 75 million and offer size of at least USD 35 million.',
        'Minimum public offer: post-issue capital below USD 240 million: at least 25% of units; USD 240–600 million: at least USD 60 million; USD 600 million or more: at least 10%. Units offered to the sponsor, manager, project manager and their related parties do not count.',
        'Listed private placement: in-principle approval from the exchange (valid six months); placement memorandum filed at least five working days before opening; investors accredited or at least USD 150,000 (USD 1 million if less than 80% is in completed, revenue-generating assets); between 2 and 1,000 investors; final memorandum within ten working days of listing.',
        'Unlisted private placement: draft memorandum at least five working days before opening (issue to open within three months); accredited investors or at least USD 250,000; no more than 50 investors; final memorandum within ten working days of allotment. An unlisted trust may surrender its registration but remains liable for past acts.'
      ] },
      { type: 'example', text: 'An IFSC InvIT plans a listed public issue with post-issue capital of USD 400 million. It must offer at least USD 60 million of units to the public; units taken by the sponsor or investment manager are excluded from that count.' }
    ]
  },
  {
    id: 'ifsca-03-t12', title: 'General obligations and responsibilities',
    key: 'Every FME must follow the Third Schedule code of conduct; keep books for each scheme for eight years and scheme records for five years after winding up; report to IFSCA as required; keep a business continuity plan reviewed annually; maintain cyber-resilience, risk management and internal controls; offer no guaranteed returns unless fully guaranteed and disclosed; get IFSCA’s prior approval for a change in control; and follow the advertisement code and fee-disclosure rules.',
    body: [
      { type: 'list', items: [
        'Books for eight years (electronically retrievable): balance sheet, profit and loss account, auditor’s report, quarterly net worth statement, AML/CFT records, client account-opening and authority documents.',
        'Records for five years after a scheme is wound up: assets, valuation policies, strategies, investor particulars and contributions, and the rationale for investments.',
        'Information: accurate and timely reports to IFSCA; IFSCA may call for records from the FME and its service providers.',
        'Business continuity plan for emergencies; update on material change; annual review.',
        'Cyber security and cyber resilience framework as IFSCA specifies; a sound risk-management system and internal controls, including over outsourced work.',
        'Guaranteed returns: only if fully guaranteed by the FME and the guarantee and how it will be met are stated in the offer document or PMS agreement.',
        'Change in control: IFSCA’s prior approval (a branch whose home regulator approves it need only inform IFSCA within 15 days).',
        'Fees payable to IFSCA (annual, filing and others); advertisements must follow the Fifth Schedule advertisement code.',
        'Scheme fees and expenses: identified and charged separately for each scheme; maximum fees and each expense item disclosed as a line item.',
        'Investment committee: optional; its members share the FME’s and fund managers’ responsibilities.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t13', title: 'Scheme life cycle: custody, reports, audit and winding up',
    key: 'Retail schemes, open-ended restricted schemes and any scheme above USD 70 million AUM need an independent custodian, normally in the IFSC; schemes send IFSCA an annual report within four months of year end and investors an abridged one; accounts are audited by an independent auditor appointed by the fiduciaries; and a scheme is wound up at the end of its tenure, on a 75%-by-value investor resolution, on failing to reach minimum corpus, or by IFSCA’s direction.',
    body: [
      { type: 'list', items: [
        'Custodian: independent; based in the IFSC unless local law of the issuing jurisdiction requires a local regulated custodian. Not compulsory for a fund of funds whose underlying schemes have independent custodians. The module notes a 24-month window from the IFSCA (Fund Management) (Amendment) Regulations, 2026 during which a regulated custodian in India or abroad may be used.',
        'Merger, demerger or restructuring of schemes: only on IFSCA’s conditions and prior approval.',
        'Close-ended schemes: fully redeemed at maturity unless the tenure is validly extended.',
        'Annual report and abridged summary: to IFSCA within four months of the year end; abridged summary to investors within four months; full report within 15 days of an investor’s request.',
        'Audit: by an auditor in no way associated with the FME, appointed by the fiduciaries, who report to the fiduciaries; the report forms part of the annual report.',
        'Investor statements: holdings at the end of every month, and within ten working days on request; fiduciaries disclose anything that may adversely affect investments.',
        'Business restrictions: no other business without IFSCA’s prior approval; a branch reports home-regulator approvals within 15 days; prior intimation to IFSCA before opening a marketing branch or representative office abroad.'
      ] },
      { type: 'list', items: [
        'Winding up is compulsory when (a) the tenure ends; (b) 75% of investors by value resolve at a meeting to wind up; (c) money was raised but the minimum corpus was not reached within the (extended) validity and no extension was filed; or (d) the FME chooses to close a scheme that has no investors and no money.',
        'IFSCA may, in investors’ interest, direct an FME to wind up a scheme, merge schemes or manage schemes of other FMEs.'
      ] },
      { type: 'draft', title: 'Resolution of investors extending the tenure of a close-ended scheme', lines: [
        '^{{NAME OF SCHEME}}',
        '^(A close-ended restricted scheme managed by {{name of FME}}, a Registered FME (Non-Retail) in GIFT IFSC)',
        '^RESOLUTION PASSED BY THE INVESTORS AT THE MEETING HELD ON {{date}} THROUGH {{video conference / at venue}}',
        '“RESOLVED THAT [[the tenure of the Scheme, which expires on {{date}}, be and is hereby extended by a further period of {{one year}}, that is up to {{date}}, in accordance with the IFSCA (Fund Management) Regulations, 2025 and the placement memorandum of the Scheme]].',
        'RESOLVED FURTHER THAT [[the terms of the Scheme, including the management fee and the waterfall set out in the placement memorandum, shall continue to apply during the extended tenure]].',
        'RESOLVED FURTHER THAT {{name of FME}} be authorised to [[intimate the extension to the International Financial Services Centres Authority and to the investors and to do all acts necessary to give effect to this resolution]].”',
        '|Particulars of voting|Value of commitments (USD)',
        '|Investors voting in favour|{{amount}}',
        '|Investors voting against|{{amount}}',
        '|Percentage in favour by value|{{at least 66.67%}}',
        '>For and on behalf of the Trustees of {{name of scheme}}',
        '>{{signature}}',
        '>{{name}}, Authorised Signatory'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t14', title: 'Third-party fund management services, SPVs and co-investments, ESG funds at IFSC',
    key: 'A Registered FME may, with IFSCA’s authorisation and an extra USD 500,000 net worth, manage restricted schemes of up to USD 50 million on behalf of a regulated third-party fund manager from India, the IFSC or abroad, with a dedicated principal officer per scheme and full liability for the third party’s acts; schemes may co-invest through SPVs or segregated portfolios on no better terms than the main portfolio.',
    body: [
      { type: 'list', items: [
        'Meaning: the Registered FME runs schemes for a “third-party fund manager”, an entity regulated for fund or portfolio management or advice in its home country, which uses the IFSC FME’s platform.',
        'Authorisation from IFSCA; legal form a company or LLP whose charter permits third-party services; compliance resources proportionate to the business.',
        'People: a dedicated principal officer for each third-party scheme; a Non-Retail FME may share its compliance officer, but a Retail FME needs a separate compliance officer for retail schemes; third-party AUM counts towards the USD 1 billion fund-management-KMP trigger.',
        'Net worth: an additional USD 500,000 over all other requirements.',
        'Schemes: restricted schemes only, corpus up to USD 50 million; the third party is deemed an associate of the FME.',
        'Eligible third party: incorporated in India, the IFSC or abroad; adequately resourced; experienced; fit and proper (even if its parent is not in fund management).',
        'Disclosure in a separate prominent section: the third party and its people, the split of responsibilities, conflicts and how they are handled.',
        'Risk controls: a risk framework for third-party conflicts, segregation of funds, the same complaint mechanism, periodic internal audits reported to fiduciaries.',
        'FME duties: check eligibility, treat the schemes as its own, monitor and instruct the third party, keep a right to terminate, review services and share reports with fiduciaries, take an indemnity; the FME stays liable for all acts and omissions of the third party, whatever the indemnity says.'
      ] },
      { type: 'list', items: [
        'SPV: a company, LLP or approved structure in which the investment trust or holdco holds control and at least 51% (unless barred under a PPP concession), which holds at least 80% of its assets directly in infrastructure or property, does not invest in other SPVs and does nothing but hold and develop them.',
        'Co-investment: through an SPV under IFSCA’s framework, or through a segregated portfolio by issuing a separate class of units, never on terms more favourable than the common portfolio and with disclosure in the placement memorandum.',
        'Leverage at SPV level only as disclosed in the placement memorandum.'
      ] }
    ]
  },
  {
    id: 'ifsca-03-t15', title: 'Ethics and governance in fund management – the stewardship code of IFSCA',
    key: 'FMEs with AUM above USD 3 billion must have a governance policy on material sustainability risks and disclose in the annual report how they identify and manage them and build them into strategy; every scheme document states whether sustainability risks are considered; and all FMEs and institutional investors in the IFSC should adopt the seven-principle IFSCA Stewardship Code or an equivalent code.',
    body: [
      { type: 'list', items: [
        'Large FMEs (AUM above USD 3 billion at a year end): policy on governance of material sustainability risks and opportunities; annual-report disclosure of how they are identified, assessed and managed and factored into investment processes, with data and methods.',
        'ESG schemes: full disclosure of objective, policy, strategy, material risks and benchmark.',
        'Every scheme document: say whether sustainability risks are incorporated in decisions and how; if not, a negative statement.'
      ] },
      { type: 'p', text: 'The Stewardship Code applies to all FMEs and institutional investors, including AIFs and retail funds. An entity may adopt IFSCA’s code (Annexure A of the circular), its home regulator’s code, a SEBI, IRDAI or PFRDA code, or one issued by a statutory professional body such as ICSI, provided it substantially reflects IFSCA’s principles:' },
      { type: 'list', items: [
        '1. Stewardship policy: public, covering investment philosophy, governance approach and oversight.',
        '2. Monitoring of investee companies: business model, performance, ESG issues, governance.',
        '3. Intervention and escalation framework.',
        '4. Conflicts of interest: a policy to identify, mitigate and disclose them, always acting for clients.',
        '5. Voting policy: transparent, long-term and not a rubber stamp for management.',
        '6. Collaboration with other investors.',
        '7. Disclosure and reporting: annual report of stewardship activities, outcomes and deviations.'
      ] },
      { type: 'p', text: 'The adopted code is communicated to IFSCA and published on the website, with regular reporting and periodic review; a fund of funds may disclose the underlying fund’s code. IFSCA supervises funds onsite and offsite, focusing on conduct, AML/CFT, operational risk, prudential resilience and new risks such as AI and climate change.' }
    ]
  },
  {
    id: 'ifsca-03-t16', title: 'Taxation of funds in the IFSC',
    key: 'Non-resident investors in an IFSC Category III AIF are exempt on their income from it (s.10(23FBC)), the fund itself is exempt on specified IFSC-exchange and foreign-sourced income (s.10(4D)) and pays concessional s.115AD rates on the rest, and an AIF that qualifies as an IFSC unit can claim the s.80LA holiday on business income for 10 of 15 years; the module’s capital-gains rate tables pre-date the July 2024 changes.',
    body: [
      { type: 'section', act: 'Income-tax Act, 1961', sec: '10(4D)', name: 'Income of specified IFSC funds', text: 'Income of a specified fund (a Category III AIF in an IFSC whose units are held by non-residents, other than the sponsor or manager, among other conditions), to the extent attributable to non-resident unitholders, is exempt where it arises from: transfer on an IFSC recognised exchange of bonds, GDRs, rupee-denominated bonds or derivatives for consideration in convertible foreign exchange; transfer of securities other than shares of an Indian company; securities issued by a non-resident where the income does not otherwise accrue in India; and income from a securitisation trust, subject to conditions.' },
      { type: 'list', items: [
        'Investors (s.10(23FBC)): income of a non-resident unitholder from units of such a specified fund is exempt.',
        'Other income of the fund attributable to non-residents (dividends, interest, gains on Indian shares) is taxed at the concessional s.115AD rates; the module quotes 10% on dividends and interest from securities.',
        'Business income: taxed in the fund (company or LLP rate, or maximum marginal rate for a trust), but a fund that is an IFSC “unit” may claim the s.80LA 100% deduction for any 10 of 15 years from its IFSCA registration.',
        'Non-residents: capital gains on specified securities listed on IFSC exchanges are exempt; interest paid by an IFSC unit on its borrowings or bonds is not taxable in their hands.',
        'Residents investing in IFSC funds are taxed at ordinary rates on dividends and interest and at the normal capital-gains rates.'
      ] },
      { type: 'p', text: 'The module’s tables use the rates before the Finance (No. 2) Act, 2024. For transfers on or after 23 July 2024: long-term gains on listed equity and equity-fund units under s.112A are taxed at 12.5% above ₹1.25 lakh (earlier 10% above ₹1 lakh); short-term gains under s.111A at 20% (earlier 15%); other long-term gains at 12.5% without indexation (earlier 20% with indexation, or 10% for some non-resident and listed cases); and FPI (s.115AD) long-term gains at 12.5% and s.111A short-term gains at 20%. Market-linked debentures and specified mutual funds remain deemed short-term under s.50AA. From 1 April 2026 these provisions sit in the Income-tax Act, 2025. Verify the current rates before advising.' }
    ]
  }
];
LEARN.ifsca['ifsca-03'].cases = {};

/* ───────────── Chapter 4 · Listing and Issuance of Securities ───────────── */
LEARN.ifsca['ifsca-04'] = [
  {
    id: 'ifsca-04-t01', title: 'Introduction of listing at IFSCA',
    key: 'The IFSCA (Listing) Regulations, 2024 govern IPOs and FPOs of specified securities, SPAC IPOs, rights issues, preferential issues and QIPs, depository receipts, debt securities, secondary listings and listing of CPs, CDs and other products on IFSC exchanges; every issuer must be validly formed in the IFSC, India or abroad, be free of debarment, wilful-default or fugitive status, and list freely transferable, dematerialised securities in a specified foreign currency.',
    body: [
      { type: 'p', text: 'Listing means admission of a security to trading on a recognised stock exchange. In the IFSC this happens on India INX and NSE IX, in foreign currency, under rules benchmarked to global practice that aim at ease of doing business, investor protection and fair, efficient and transparent markets.' },
      { type: 'list', items: [
        'Principles: true, correct and adequate disclosure in the offer document; full, accurate and timely disclosure of results, risks and material non-financial information; fair and equal treatment of all holders; directors acting in the interest of all stakeholders.',
        'Eligible issuer: incorporated or set up in the IFSC, India or a foreign jurisdiction under its home law; operating within its constitution; legally able to issue the securities. A public Indian company listing equity must also satisfy the FEM (Non-debt Instruments) Rules, 2019 and the Companies (Listing of Equity Shares in Permissible Jurisdictions) Rules, 2024.',
        'Debt-only issuers also eligible: supranational, multilateral and statutory institutions; municipalities; sovereign-debt issuers.',
        'Ineligible: issuer, promoter, controlling shareholder, director or selling shareholder who is debarred from the capital market, a wilful defaulter or a fugitive economic offender (as defined in the home jurisdiction).',
        'Form: freely transferable and dematerialised; debt may be held through an international central securities depository.',
        'Currency: a specified foreign currency.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t02', title: 'Initial Public Offer (IPO)',
    key: 'An IPO issuer needs consolidated operating revenue of at least USD 20 million and pre-tax profit of at least USD 1 million (last year or three-year average) and post-issue market capitalisation of at least USD 25 million; issuers with SR equity shares may list ordinary shares if the SR shares were approved in general meeting and held three months before filing; shares in an offer for sale must have been held one year, with exceptions for merger and bonus shares.',
    body: [
      { type: 'regulation', act: 'IFSCA (Listing) Regulations, 2024', sec: '', name: 'Eligibility for an initial public offer', text: 'An issuer may make an IPO of specified securities only if (a) its consolidated audited operating revenue is at least USD 20 million in the last financial year or on average over the last three; (b) its consolidated audited pre-tax profit is at least USD 1 million in the last financial year or on average over the last three; (c) its post-issue market capitalisation is at least USD 25 million; and (d) it meets any other criteria IFSCA specifies.' },
      { type: 'list', items: [
        'Superior-voting (SR) equity shares: the ordinary shares may be offered if the SR shares were authorised by a general-meeting resolution and held for at least three months before the draft offer document is filed.',
        'Offer for sale: shares held for at least one year before filing; for shares from conversion, the holding period of the convertible or depository receipt counts, conversion must be complete before filing and its terms disclosed.',
        'One-year rule does not apply to shares received under a merger or amalgamation for a business that existed for over a year, or bonus shares on holdings of at least one year issued out of free reserves and securities premium as at the end of the preceding year (not revaluation reserves or unrealised profits).'
      ] },
      { type: 'example', text: 'A Singapore-incorporated fintech has revenue of USD 14 million, 22 million and 30 million over three years (average USD 22 million) and pre-tax profit of USD 1.4 million last year. It expects a post-issue market capitalisation of USD 120 million. It meets all three IPO tests, on revenue using either the last year or the average.' }
    ]
  },
  {
    id: 'ifsca-04-t03', title: 'Filing of Offer Document',
    key: 'The issuer appoints lead managers, gets in-principle approval from the exchange (granted or refused within 15 days), and files a draft offer document with a due-diligence certificate; issues above USD 50 million are put out for seven working days of public comment and IFSCA gives observations within 21 working days, and the offer must open within 12 months of observations (or of filing, for issues up to USD 50 million).',
    body: [
      { type: 'list', items: [
        'Lead managers and other intermediaries are appointed in consultation with the lead managers; one designated lead manager coordinates with IFSCA; responsibilities are allocated in a schedule disclosed in the offer document and continue before and after the issue.',
        'In-principle approval: application to a recognised exchange (one chosen as designated exchange if several); decision within 15 days of a complete application.',
        'Issue of USD 50 million or less: draft offer document with fee and due-diligence certificate filed with IFSCA and hosted on the websites of IFSCA, the exchanges, the issuer and the lead managers.',
        'Issue above USD 50 million: the same, plus seven working days of public comments; the lead managers report material comments and resulting changes; IFSCA issues observations within 21 working days of the latest of filing, satisfactory replies, information from other regulators, and the exchange’s in-principle approval; the issuer incorporates them and files the updated offer document before opening.',
        'Offer timing: within 12 months of IFSCA’s observations (or of IFSCA’s receipt of the document for issues up to USD 50 million); otherwise a fresh filing is needed.',
        'No incentives: no one connected with the issue may give or take any inducement for an application, other than fees or commission for services.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t04', title: 'Offer period',
    key: 'Pricing is fixed-price or book-built; the offer stays open 1–10 working days (or matches a simultaneous foreign offer); Indian-incorporated issuers follow SCRR public-float norms and foreign issuers offer and keep at least 10% public; minimum subscription applies only to the fresh issue; anchor investors, underwriting and a monitoring agency are optional; allotment, payments and refunds finish within eight working days, and the post-issue report is due within ten working days.',
    body: [
      { type: 'list', items: [
        'Reservations (optional, disclosed): employees, directors, and shareholders (other than controlling ones) of listed group entities.',
        'Pricing: fixed price or book building with the lead managers; a public Indian company also follows Schedule XI of the FEM (Non-debt Instruments) Rules, 2019.',
        'Offer period: at least one and at most ten working days, or the same period as a simultaneous offer elsewhere.',
        'Minimum public offer: Indian (including IFSC) companies follow the Securities Contracts (Regulation) Rules, 1957 on minimum offer and minimum public shareholding; foreign companies offer at least 10% of post-issue capital and keep 10% public at all times.',
        'Minimum subscription: as disclosed, for the fresh issue only, not the offer-for-sale part.',
        'Anchor investors: allowed with disclosure of names, maximum allocation, lock-in and pricing. Underwriting: allowed with disclosure.',
        'Monitoring agency (optional): an IFSCA-registered credit rating agency, or a globally recognised one registered in India or abroad; its report is published within 45 days of each quarter end.',
        'Allotment: proportionate or discretionary, as disclosed; allotment, payment and refunds within eight working days of closure.',
        'Listing within the exchange’s timeline, on the same day as a simultaneous foreign listing.',
        'Post-issue report to the exchanges within ten working days of closure: applications, allotments, basis, subscription, credits, refunds and listing-application date.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t05', title: 'Price stabilisation through green shoe option',
    key: 'An IPO issuer must provide a green shoe option of up to 15% of issue size borrowed from pre-issue shareholders, run by a stabilising agent for up to 90 days from listing, with any shortfall in buy-backs met by fresh allotment at the issue price; promoters’ and controlling shareholders’ pre-issue holdings are locked in for 180 days, and SR shares until the later of conversion or one year.',
    body: [
      { type: 'list', items: [
        'Disclosure of the green shoe option in the draft offer document; an IFSCA-registered investment banker or broker-dealer acts as stabilising agent.',
        'Over-allotment: up to 15% of the issue size, borrowed from pre-issue shareholders.',
        'Stabilisation period: up to 90 days from trading approval.',
        'Accounts: a special bank account with an IFSC Banking Unit for over-allotment money and a special demat account for shares bought in the market.',
        'Return: shares bought in the market go back to the lenders within two working days after the period ends.',
        'Shortfall: if the agent could not buy back enough, the issuer allots the balance at the issue price within five working days, lists them, and the agent returns them to the lenders; leftover money (after paying the issuer and expenses) goes to the lending shareholders.'
      ] },
      { type: 'list', items: [
        'Lock-in: pre-issue holdings of promoters and controlling shareholders for 180 days from IPO allotment (not while lent to the stabilising agent).',
        'SR equity shares: locked in until the later of conversion into ordinary shares and one year from IPO allotment.',
        'Locked-in shares may be pledged; on invocation the lock-in continues and the transferee cannot sell until it expires.'
      ] },
      { type: 'example', text: 'An IPO of 10 million shares at USD 10 includes a green shoe of 1.5 million shares (15%) borrowed from the promoter. After listing the price dips, and the stabilising agent buys 1 million shares in the market with the over-allotment money. At the end of 90 days it returns those 1 million shares to the promoter; the issuer allots the remaining 0.5 million at USD 10 within five working days, and the agent returns them to the promoter too.' }
    ]
  },
  {
    id: 'ifsca-04-t06', title: 'Follow-On Public Offer or Further Public Offer (FPO)',
    key: 'A listed entity may make an FPO under the IPO rules, with the same offer-for-sale holding rule; a fast-track FPO, filed directly without the draft-document stage, is open to issuers listed for at least 18 months with three years of clean compliance, no pending show-cause notice against them or their promoters, controlling shareholders or whole-time directors, no modified audit opinions and no disclosed material irregularities.',
    body: [
      { type: 'list', items: [
        'Fast-track conditions: (a) equity listed on a recognised IFSC exchange for at least 18 months; (b) compliance with IFSCA and exchange requirements for the preceding three years; (c) no pending show-cause notice from IFSCA or any financial regulator against the issuer, promoters, controlling shareholders or whole-time directors; (d) no adverse, disclaimer or qualified audit opinion on the issuer or material subsidiaries or associates in three years; (e) no disclosure of material irregularities by a director, KMP or compliance officer. For issuers listed under three years, (b) and (d) run from listing.',
        'Fast-track filing: offer document, fee and due-diligence certificate filed with IFSCA and simultaneously with the exchanges and hosted on the websites, with no draft-document observations stage.',
        'Others file a draft offer document as for an IPO.',
        'Offer timing, pricing, period, minimum subscription, anchors, underwriting, monitoring, allotment, listing, post-issue report and lead-manager duties follow the IPO rules.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t07', title: 'Listing of Specified Securities without Public Offer',
    key: 'An issuer already listed outside the IFSC may list the same securities on an IFSC exchange without a public offer by filing a listing application and following the exchange’s rules, or through a public offer under the IPO provisions, referring to its recent prospectus for disclosures; Indian listed companies may also make QIPs in the IFSC as IFSCA specifies.',
    body: [
      { type: 'list', items: [
        'Listing without public offer: allowed in the manner IFSCA specifies.',
        'Secondary listing without offer: listing application and compliance with exchange and IFSCA requirements.',
        'Secondary listing with a public offer: IPO provisions apply with necessary changes (lead manager, approvals, offer document, pricing, public float, green shoe, lock-in and so on), and initial disclosures may refer to the issuer’s recent prospectus or filings elsewhere.',
        'A public Indian company with dual listing in India and the IFSC meets any additional IFSCA requirements.',
        'Continuing duties of secondary-listed issuers: stay listed at home and follow home rules; release all disclosures in English to the IFSC exchange at the same time as at home.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t08', title: 'Listing Of Special Purpose Acquisition Companies (SPAC)',
    key: 'A SPAC may list in the IFSC only if it has not identified its target before the IPO, provides for redemption and liquidation, and has a sponsor with a sound track record; the fixed-price issue must be at least USD 50 million with a USD 100,000 minimum application, sponsors hold 15–20% of post-issue capital after investing the lower of USD 10 million or 2.5% of the issue, and all IPO proceeds stay in an escrow account with an independent custodian.',
    body: [
      { type: 'list', items: [
        'Ineligible if the SPAC or any sponsor is debarred, a wilful defaulter or a fugitive economic offender. “Sponsor” includes anyone holding SPAC securities before the IPO.',
        'Process: IPO rules on lead manager, in-principle approval and offer-document filing apply; the offer must open within 12 months of IFSCA’s observations.',
        'Size: issue at least USD 50 million; sponsors hold at least 15% and at most 20% of post-issue capital; before the IPO, sponsors subscribe the lower of USD 10 million or 2.5% of the issue size.',
        'Fixed price only; open 1–10 working days; minimum application USD 100,000; allotment, payment and refunds within eight working days.',
        'Underwriting is compulsory; at least 50% of the underwriting commission is deferred into escrow until the business combination, and the underwriter loses it on liquidation.',
        'Escrow: all IPO proceeds held in an interest-bearing escrow account controlled by an independent custodian, invested only in short-term investment-grade liquid instruments; the interest may be withdrawn only for taxes and, with a special resolution of non-sponsor shareholders, for working capital.'
      ] },
      { type: 'example', text: 'A SPAC raises USD 100 million. Its sponsors must have invested at least USD 2.5 million before the IPO (2.5% of the issue, which is lower than USD 10 million) and must end up with 15–20% of the post-issue capital. The full USD 100 million sits in escrow.' }
    ]
  },
  {
    id: 'ifsca-04-t09', title: 'SPAC business combination, redemption and warrants',
    key: 'A SPAC must complete its business combination within the disclosed period, not more than 36 months from listing, with a target worth at least 80% of the escrow (net of deferred commission and taxes); the deal needs a majority of non-sponsor shareholders and a detailed prospectus, dissenters can redeem for their share of the escrow, sponsors cannot sell before completion or share in a liquidation, and warrants cannot be exercised before the combination.',
    body: [
      { type: 'list', items: [
        'Approval: majority of shareholders other than sponsors, after a detailed prospectus to the exchange covering the target (industry, structure, board, management, major shareholders, three years’ audited accounts, litigation, conflicts), the transaction and its valuation methods, the process and approvals, and the resulting company.',
        'Redemption: a non-sponsor shareholder voting against may convert into a pro rata share of the escrow, net of taxes; the SPAC may deny redemption to those who did not vote. A change in control of the SPAC also triggers a redemption option.',
        'Deadline: as disclosed, at most 36 months from listing; otherwise the escrow is liquidated and the securities delisted, and sponsors take nothing from the liquidation.',
        'Sponsors may not transfer their securities before the combination.',
        'Size test: the target’s aggregate fair market value is at least 80% of the escrow, excluding deferred underwriting commission and taxes on escrow income.',
        'No related-party link between the sponsors or their associates and the target.',
        'Warrants: at most one warrant per share in a unit; exercise price not below the IPO share price; tradeable separately; not exercisable before the combination; they lapse on liquidation and have no claim on the escrow.'
      ] },
      { type: 'example', text: 'Escrow holds USD 100 million, of which USD 2 million is deferred underwriting commission and USD 0.5 million is tax payable on escrow income. The base is USD 97.5 million, so the target must be worth at least USD 78 million (80%).' }
    ]
  },
  {
    id: 'ifsca-04-t10', title: 'Rights issue, preferential issue, qualified institutional placement',
    key: 'For entities listed only on IFSC exchanges, IFSCA’s 22 April 2026 frameworks (as the module dates them) allow a rights issue (price fixed before the record date, offer letter sent three days before opening, open at least seven days, allotment in eight working days, post-issue report in 15), a preferential issue priced by an independent valuer with a practising CS certificate, six-month promoter lock-in and allotment within 30 days, and a QIP run by an IFSCA-registered investment banker with allotment within a year.',
    body: [
      { type: 'list', items: [
        'Scope: issuers whose specified securities are listed solely on IFSC exchanges; not secondary-listed issuers.',
        'Rights issue: barred if shares are suspended as a disciplinary measure; eligibility checked when filing the draft and final letter of offer; issue price fixed before the record date; letter of offer and forms sent electronically at least three days before opening; demat allotment only; open at least seven days; allotment, payment and refunds within eight working days; post-issue report within 15 working days.',
        'Indicative rights timeline (working days from the first board meeting, T): in-principle application T+1; approval T+3; second board meeting fixing record date, price and ratio T+4; letter of offer filed T+5 to T+7; record date T+8; rights entitlements credited T+9; dispatch T+10; opening and start of RE trading T+14; RE trading ends T+17; off-market RE transfers end T+19; closing T+20.',
        'Preferential issue and QIP (common): no allotment to anyone who sold shares in the 30 trading days before the relevant date; issuer barred if it owes dues to IFSCA, the exchange or depository (unless under appeal); shares fully paid; special resolution and in-principle approval; convertible tenure up to 18 months (preferential) or 60 months (QIP); warrants need 25% upfront and 75% on exercise.',
        'Preferential issue: explanatory statement with objects, promoter or director intention, timeline, ultimate beneficial owners of allottees, pre- and post-issue shareholding and change in control; price from a valuation report by an IBBI-registered valuer, an IFSCA-registered independent service provider or credit rating agency; a practising company secretary’s compliance certificate placed before the general meeting and hosted on the website; promoter allotments locked in for six months from trading approval; allotment within 30 days of the resolution (or of the later regulatory approval).',
        'QIP: IFSCA-registered investment bankers as lead managers; preliminary and final placement documents; allotment within one year of the resolution.'
      ] },
      { type: 'p', text: 'The module dates both frameworks to an IFSCA circular of 22 April 2026. Check the current circular before relying on the timelines.' }
    ]
  },
  {
    id: 'ifsca-04-t11', title: 'Listing of depository receipts',
    key: 'A non-IFSC issuer may list depository receipts in the IFSC if its home law allows them and the underlying shares are dematerialised, fully paid and unencumbered; a public DR offer must be at least USD 700,000, filed like an IPO, open 1–10 working days and allotted in eight; debt securities, standalone or under an MTN programme, list on application with the offer document, need at least one IFSCA-registered credit rating, and public issues need a trustee and debenture redemption reserve.',
    body: [
      { type: 'list', items: [
        'DR offer size and minimum subscription: USD 700,000 (or as IFSCA specifies); pricing fixed or book-built; listing within the exchange’s timeline.',
        'Secondary listing of DRs already listed abroad: by listing application to the exchange.',
        'DR-listed entities: annual audited accounts within three months and half-year accounts within 45 days; IFRS, US GAAP, Ind AS or home standards reconciled to IFRS; material events immediately; quarterly shareholding within 15 working days; prior approval of the exchange to change the depository bank and disclosure within 24 hours of the change; record date three working days ahead; DR holders vote under the depository agreement.'
      ] },
      { type: 'list', items: [
        'Debt listing: standalone or a series of issues such as a medium-term note programme; listing application with the offer document or information memorandum to the exchange, with the regulatory fee passed on to IFSCA.',
        'Private placement: the minimum subscription per investor must be disclosed.',
        'Credit rating: at least one from an IFSCA-registered agency; more may come from globally recognised agencies registered abroad; all ratings disclosed.',
        'Public issue: trustee, debenture redemption reserve and other requirements of IFSCA and the exchange.',
        'Exempt issuers: the exchange may relax requirements for supranational, multilateral or statutory bodies, sovereign-guaranteed issuers and others IFSCA specifies.',
        'Continuing duties: material events immediately, including redemption, floating-rate interest payments, buy-backs or put exercises, payment delays and changes in terms; annual audited accounts within three months; annual report within six months; immediate disclosure of rating revisions; timely record dates.',
        'Other products: funds and investment trusts list under the Fund Management Regulations, 2025; commercial paper, certificates of deposit and other products as IFSCA specifies.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t12', title: 'Environmental, social and governance (ESG) labelled debt securities',
    key: 'Green, social and sustainability bonds in the IFSC must finance projects aligned with a recognised standard (ICMA principles, Climate Bonds Standard, ASEAN, EU or an Indian regulator’s framework), and sustainability-linked bonds with recognised standards or IFSCA criteria; an independent external reviewer (second-party opinion, verification, certification or rating) is compulsory, and issuers disclose objectives, project selection, use and tracking of proceeds upfront and allocation and impact at least annually.',
    body: [
      { type: 'list', items: [
        'Scope: green, social, sustainability, sustainability-linked and other IFSCA-specified labels, in addition to the general debt-listing rules.',
        'Recognised standards for use-of-proceeds labels: ICMA Principles and Guidelines; Climate Bonds Standard; ASEAN Standards; EU Standards; any framework of an Indian competent authority or financial regulator; others IFSCA allows case by case.',
        'External reviewer: independent of the issuer, its directors, management and advisers; paid so as to avoid conflicts; expert in ESG debt. Forms recognised by ICMA: second-party opinion, verification, certification, scoring or rating. A credit rating agency or ESG rating provider registered with IFSCA, an Indian regulator or a foreign regulator also qualifies. Reviewer details must be disclosed.',
        'Offer document (use-of-proceeds bonds): ESG objectives; project evaluation and selection process; proposed use of proceeds with project details; systems to track deployment.',
        'Offer document (sustainability-linked bonds): rationale and fit with the issuer’s strategy; pre- and post-issue obligations under the chosen standard, e.g. the five core components of ICMA’s Sustainability-Linked Bond Principles (KPI selection, calibration of sustainability performance targets, bond characteristics, reporting, verification).',
        'Annual disclosure until proceeds are fully used (use-of-proceeds bonds): utilisation; allocation by project (aggregated where confidentiality requires); impact, with qualitative and, where feasible, quantitative indicators, methods and assumptions, or reasons why impact cannot be measured.',
        'Annual disclosure (sustainability-linked bonds), and at each test date: KPI performance against baselines, information on the ambition of targets, and an external verification report on performance and its effect on coupon or structure.'
      ] },
      { type: 'example', text: 'A sustainability-linked bond pays a 5.00% coupon with a step-up of 25 basis points if the issuer fails to cut Scope 1 and 2 emission intensity by 30% by 2028. The verifier reports a 22% cut, so the coupon rises to 5.25% from the next period, and the issuer discloses the verification report to the exchange.' }
    ]
  },
  {
    id: 'ifsca-04-t13', title: 'Transition bond framework - IFSC',
    key: 'IFSCA’s Framework for Transition Bonds (29 July 2025) lets issuers from hard-to-abate sectors such as steel, cement, chemicals, aviation and shipping raise money in GIFT IFSC against four pillars: a credible Paris-aligned entity-level transition plan, alignment with a recognised international taxonomy or technology roadmap, a compulsory independent external review, and detailed disclosure at issue and annually.',
    body: [
      { type: 'p', text: 'Green finance in India has flowed mostly to renewables and electric mobility (about 53% of tracked green finance in FY 2021–22, per the Climate Policy Initiative), leaving “brown” industries that need to become greener with little access to capital. Estimates cited in the module put steel’s decarbonisation need at about USD 251 billion and cement’s at about USD 141 billion for 2022–2030. Transition bonds are meant to fund the upgrade of what exists rather than only new green assets.' },
      { type: 'list', items: [
        'Pillar 1: transition plan with measurable emission-reduction targets aligned with the Paris Agreement.',
        'Pillar 2: taxonomy alignment. Because India’s Climate Finance Taxonomy was still in draft (released May 2025), issuers may use the EU, Japan, Singapore-Asia, ASEAN or Australian taxonomies, or Japan METI and IEA roadmaps.',
        'Pillar 3: independent external review (second-party opinion, certification or verification).',
        'Pillar 4: disclosures modelled on ICMA’s Climate Transition Finance Handbook: transition plan and board oversight; business-model materiality and Scope 3 timeline; science-based strategy (SBTi, ACT, IEA scenarios); implementation (capex roadmap, phase-out of incompatible activities, locked-in emissions).',
        'Link with domestic policy: the Greenhouse Gases Emission Intensity Target Rules, 2025 under the Carbon Credit Trading Scheme set intensity targets from 2025–26, so a transition-bond issuer can earn carbon credits by beating its target, adding a revenue stream to long-payback projects.',
        'Barriers: no final national taxonomy, no sector roadmaps or technical screening criteria, and technology, stranding and payback risks.'
      ] },
      { type: 'p', text: 'Global context from the module: ISSB’s IFRS S2 requires disclosure of transition plans where material; the EU CSRD and the UK Transition Plan Taskforce are moving transition plans into regulation; Singapore’s taxonomy has an “amber” transition category; ICMA published Climate Transition Bond Guidelines in November 2025. India announced net zero by 2070 at COP26 (November 2021).' }
    ]
  },
  {
    id: 'ifsca-04-t14', title: 'Greenwashing',
    key: 'Greenwashing is making unsubstantiated, exaggerated or misleading sustainability claims about a product, fund or issuer; IFSCA’s circular of 21 November 2024 sets five principles for ESG-labelled debt in the IFSC: be true to label, screen the green, walk the talk on use of proceeds, quantify negative externalities, and keep monitoring and disclosing impact.',
    body: [
      { type: 'p', text: 'Climate finance reached about USD 1.46 trillion in 2022 and the green, social, sustainability and sustainability-linked bond market about USD 5.4 trillion by Q3 2024 (figures cited in the module). Growth brought fragmented rules, poor data, inconsistent ratings and weak definitions, which together let greenwashing thrive. Greenwashing erodes trust, slows the flow of capital to genuine projects and invites regulatory backlash.' },
      { type: 'casestudy', ref: 'cs-01', text: 'DWS, Deutsche Bank’s asset manager, marketed itself as a leader in ESG integration while, according to a whistle-blower and the SEC, it did not follow its own ESG policies; it paid USD 19 million to settle the SEC’s greenwashing charges in 2023.' },
      { type: 'casestudy', ref: 'cs-02', text: 'Barclays counted a USD 10 billion revolving credit facility to Shell towards its sustainable-finance target, which critics called greenwashing given Shell’s continued oil and gas expansion.' },
      { type: 'list', items: [
        'IOSCO: report on supervisory practices against greenwashing (December 2023) and good sustainable finance practices (November 2022), focused on product naming, labels, objectives and monitoring.',
        'SEBI: green debt securities framework, plus “Dos and don’ts relating to green debt securities to avoid occurrences of greenwashing” (circular of 3 February 2023).',
        'FCA (UK): anti-greenwashing rule for authorised firms: sustainability claims must be consistent with the product and clear, fair and not misleading (with guidance FG24/3).',
        'ICMA (October 2023): four concerns: lack of ambition, strategic inconsistency, mismanagement of wider sustainability risks, deception.',
        'ASIC (Information Sheet 271, June 2022): ties greenwashing to disclosure and consumer law.'
      ] },
      { type: 'list', items: [
        'A. Be true to label: align with recognised frameworks; avoid misleading terms; explain how proceeds serve sustainability goals.',
        'B. Screen the green: disclose ESG objectives, project-selection methodology and allocation plans; no vague screening statements.',
        'C. Walk the talk: procedures and internal controls ensuring proceeds go only to the stated projects.',
        'D. Overall impact: quantify negative externalities, such as residual environmental harm or risks.',
        'E. Be alert: monitor and disclose environmental impact continuously.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t15', title: 'Listing obligations and disclosure requirements under IFSCA (listing) regulations, 2024',
    key: 'A listed entity in the IFSC must disclose accurately, adequately and promptly under governing principles, appoint a qualified company secretary (or equivalent for a foreign company) as compliance officer, disclose material or price-sensitive events “immediately”, meaning within 24 hours, under a board-approved materiality policy, give two working days’ prior notice of specified board meetings, and promptly report changes in directors, KMPs, auditors, auditor resignation reasons and encumbrances.',
    body: [
      { type: 'list', items: [
        'Principles: accounting standards applied in letter and spirit; independent audit; no misleading information; adequate, timely, explicit and simple disclosures; equal and cost-efficient access; directors acting in good faith for members, employees, society and the environment; compliance with home law, securities law, IFSCA and exchange requirements; filings on time and enough to track performance.',
        'Compliance officer: a qualified company secretary (company secretary or equivalent for a foreign-incorporated entity), responsible for compliance, coordinating with IFSCA, exchanges and depositories, and the correctness of filings.',
        'Materiality test: omission would alter publicly available information or cause a significant market reaction if later revealed; otherwise the board’s opinion. Policy approved by the board and on the website.',
        'Board meetings: at least two working days’ prior notice (excluding the notice and meeting dates) for dividends, buy-back, fund-raising or capital change, results, voluntary delisting, material acquisitions, demergers or asset sales, and material litigation; outcome disclosed immediately.',
        'Immediate disclosures: amendments to the memorandum or articles; proceedings of AGMs and EGMs; changes in director, KMP, auditor or compliance officer; adverse, disclaimer or qualified audit opinions (on the entity or materially on subsidiaries); appointment and findings of any person IFSCA or the exchange requires to investigate.',
        'Auditor resignation: reasons given by the auditor disclosed within one working day of receipt. A resigning director, KMP or compliance officer aware of material irregularities informs the exchange within one working day.',
        'Encumbrances: promoters and controlling shareholders disclose creation, invocation or release within two working days to the exchange and the entity, which disseminates it immediately.'
      ] },
      { type: 'draft', title: 'Intimation of outcome of board meeting to an IFSC exchange', lines: [
        '^{{NAME OF LISTED ENTITY}}',
        '^Registered office: {{address}}, GIFT City, Gandhinagar, Gujarat',
        '>{{date}}',
        'To',
        'The Listing Department',
        '{{India International Exchange (IFSC) Limited / NSE International Exchange}}',
        'GIFT City, Gandhinagar',
        'Subject: Outcome of the meeting of the Board of Directors held on {{date}}',
        'Ref.: Scrip code {{code}}; ISIN {{ISIN}}',
        'Dear Sir/Madam,',
        'Pursuant to the IFSCA (Listing) Regulations, 2024, we inform you that the Board of Directors at its meeting held today, which commenced at {{time}} and concluded at {{time}}, has:',
        '1. [[approved the audited standalone and consolidated financial statements for the financial year ended {{date}}, together with the auditor’s report thereon, which carries an unmodified opinion]];',
        '2. [[recommended a final dividend of USD {{amount}} per equity share, subject to approval of the shareholders at the ensuing annual general meeting]];',
        '3. [[fixed {{date}} as the record date for determining the shareholders entitled to the dividend]].',
        'A copy of the financial statements and the auditor’s report is enclosed. [[The information is also available on the website of the Company at {{URL}}]].',
        'Kindly take the above on record.',
        '>For {{name of listed entity}}',
        '>{{signature}}',
        '>{{name}}',
        '>Company Secretary and Compliance Officer'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t16', title: 'Periodic filings, governance and shareholder rights',
    key: 'Primary-listed entities file quarterly shareholding patterns within 15 working days, half-yearly results within 45 days and audited annual results within three months under IFRS, US GAAP, Ind AS or reconciled home standards, publish an annual report with MD&A and governance and, if market cap is USD 50 million or more, a sustainability report within six months; they report quarterly deviations in use of proceeds within 45 days, give record dates three working days ahead, and provide remote e-voting, results within two working days, proxies, AGM webcasts, a whistle-blower mechanism and a functional website.',
    body: [
      { type: 'list', items: [
        'Shareholding pattern: quarterly, within 15 working days of quarter end.',
        'Financial statements: audited standalone and consolidated annual accounts immediately after board approval and within three months of year end; half-yearly within 45 days of the half-year end; IFRS, US GAAP, Ind AS or home standards with an IFRS reconciliation.',
        'Annual report: submitted immediately on finalisation and on the website, containing audited accounts, directors’ report, management discussion and analysis, corporate-governance practices, a sustainability report where applicable, and anything the home law requires.',
        'Statement of deviation or variation in use of public-issue proceeds: quarterly, after audit-committee review and within 45 days of quarter end, until fully used; explanation in the directors’ report.',
        'Corporate governance: described per home law, plus IFSCA’s norms.',
        'Sustainability report: within six months of year end on GRI, ISSB, TCFD, BRSR or IFSCA-specified standards; not required below USD 50 million market capitalisation.',
        'Corporate actions (splits, consolidation, dividends, bonus): advance notice; record date at least three working days ahead.',
        'Meetings: remote e-voting on all resolutions; voting results within two working days; proxy forms allowing for or against on each resolution; one-way live webcast of AGMs.',
        'Whistle-blower mechanism for directors, employees and others, with protection against victimisation.',
        'Website: business, board, KMPs, compliance officer, financial statements, grievance e-mail and annual reports. Exchanges disseminate disclosures immediately.'
      ] }
    ]
  },
  {
    id: 'ifsca-04-t17', title: 'Direct listing of equity shares of companies incorporated in India on international exchanges scheme',
    key: 'Since January 2024, public Indian companies, listed or unlisted, may issue or offer equity shares directly on IFSC international exchanges under the Direct Listing Scheme in the FEM (Non-debt Instruments) Rules, 2019 and the Companies (Listing of Equity Shares in Permissible Jurisdictions) Rules, 2024, within sectoral caps, to non-resident permissible holders (land-border-country holders need government approval), with the shares in demat form ranking pari passu with those listed in India.',
    body: [
      { type: 'p', text: 'The Finance Minister announced direct listing of Indian companies on GIFT IFSC exchanges on 28 July 2023. The Ministry of Finance then amended the FEM (Non-debt Instruments) Rules and notified the Direct Listing Scheme, and the MCA notified the Companies (Listing of Equity Shares in Permissible Jurisdictions) Rules, 2024. Before this, Indian companies could reach foreign equity investors only through depository receipts.' },
      { type: 'list', items: [
        'Conditions: shares listed on a specified international exchange (India INX and NSE IX); prohibited sectors and sectoral caps observed; demat form; pari passu with shares listed in India; government approval where required.',
        'Permissible holder: a person resident outside India (including the beneficial owner). Citizens or entities of a country sharing a land border with India, or entities whose beneficial owner is from one, need Central Government approval. Holders may trade within the foreign portfolio investment limits.',
        'Scheme eligibility (para 3): the company, its promoters, promoter group, directors or selling shareholders are not debarred; no promoter or director is a promoter or director of a debarred company; no wilful defaulter; the company is not under inspection or investigation under the Companies Act; no fugitive economic offender among promoters or directors.',
        'MCA Rules (rule 5) exclude: section 8 companies and Nidhis; companies limited by guarantee with share capital; companies with outstanding public deposits; negative net worth; defaults to banks, financial institutions, NCD holders or secured creditors (unless cured two years earlier); pending winding-up or IBC proceedings; defaults in filing annual returns (s.92) or financial statements (s.137).',
        'Compliance: the Scheme, SCRA, SEBI Act, Depositories Act, FEMA, PMLA and Companies Act; a listed Indian company also follows SEBI’s norms.',
        'Filing: an unlisted public company files the prospectus with the Registrar in e-Form LEAP-1 within seven days of finalising it and filing it with the international exchange (rule 4(4)).'
      ] },
      { type: 'p', text: 'The module cites rule 4(4) of the Rules as of “2023”; the Rules were notified in 2024. Take-up of direct listing has been slow, and listed Indian companies still need SEBI’s operational framework for a simultaneous listing in the IFSC.' }
    ]
  }
];
LEARN.ifsca['ifsca-04'].cases = {
  'cs-01': { title: 'DWS Investment Management Americas', citation: 'US SEC settled order, 25 September 2023', text: 'DWS, the asset-management arm of Deutsche Bank, advertised that ESG integration was part of its investment process across its funds. Its former head of sustainability, Desiree Fixler, alleged in 2021 that ESG factors were barely considered. The SEC found that from 2018 to 2021 DWS failed to implement its own policies on integrating ESG factors into research and investment recommendations for products it marketed as ESG-integrated, and so made materially misleading statements. DWS paid a USD 19 million penalty on the greenwashing charges (with a separate USD 6 million penalty for anti-money-laundering failures), which the SEC described as its largest greenwashing penalty against an asset manager. Lesson: a fund’s ESG label must match what its investment process actually does, and the manager must be able to prove it.' },
  'cs-02': { title: 'Barclays–Shell revolving credit facility', citation: 'Market controversy, 2023', text: 'Barclays counted its share of a USD 10 billion revolving credit facility for Shell towards its target of providing USD 150 billion of social and environmental financing. Environmental groups called this greenwashing because the facility was for general corporate purposes and Shell was expanding oil and gas production while targeting only a modest cut (9–13% by 2025) in the carbon intensity of the energy it sold. The episode shows the risk of counting general-purpose lending to high-emitting companies as sustainable finance without tying the money to specific green projects or credible transition targets, which is exactly what IFSCA’s use-of-proceeds and transition-bond rules try to prevent.' }
};

/* ───────────── Chapter 5 · Insurance & Reinsurance ───────────── */
LEARN.ifsca['ifsca-05'] = [
  {
    id: 'ifsca-05-t01', title: 'Insurance & reinsurance - key concepts',
    key: 'Insurance or reinsurance in an IFSC may be done only by an IFSC Insurance Office (IIO) registered with IFSCA under the IFSCA (Registration of Insurance Business) Regulations, 2021, which may be a place of business of an Indian insurer, a branch of a foreign insurer or reinsurer, a managing general agent (MGA) or Lloyd’s IFSC, and which may write life, general, health or reinsurance business.',
    body: [
      { type: 'list', items: [
        'IIO: a financial institution, that is a unit in an IFSC rendering financial services, registered with IFSCA for permitted insurance or reinsurance business.',
        'Forms: place of business of an Indian insurer; branch office of a foreign insurer or reinsurer; MGA; Lloyd’s IFSC entity.',
        'Insurance: an insurer’s promise of financial protection against specified risks for a premium; in the IFSC, life, general and health business.',
        'Reinsurance: insurance of part of one insurer’s risk by another for an agreed premium, used to spread risk, steady the insurer’s finances and increase underwriting capacity. The insurer that passes on risk is the cedent; a reinsurer passing it on again “retrocedes”.'
      ] },
      { type: 'list', items: [
        'Domestic Tariff Area (DTA): the whole of India, including territorial waters and the continental shelf, excluding SEZs.',
        'Net Owned Fund (NOF): paid-up equity capital plus free reserves and securities premium, less accumulated losses and the book value of intangibles, computed on the last audited balance sheet (capital raised later is ignored).',
        'Assigned capital: capital of at least USD 1.5 million (in a freely convertible currency) earmarked by a branch-type applicant for its IIO.',
        'Available solvency margin: the excess of assets over life-insurance liabilities and other liabilities of the policyholders’ and shareholders’ funds.'
      ] },
      { type: 'example', text: 'A company has paid-up capital of USD 60 million, free reserves of USD 25 million and securities premium of USD 15 million, accumulated losses of USD 8 million and intangibles of USD 2 million on its last audited balance sheet. Its NOF is 60 + 25 + 15 − 8 − 2 = USD 90 million. A USD 10 million rights issue after the balance-sheet date does not count.' }
    ]
  },
  {
    id: 'ifsca-05-t02', title: 'Role of IFSCA in Insurance and Reinsurance',
    key: 'IFSCA, exercising IRDAI’s powers inside the IFSC, registers and supervises IIOs under the Registration of Insurance Business Regulations 2021, the Insurance Intermediary Regulations 2021 and the Re-insurance Regulations 2023, aiming at a predictable regime that draws global insurers while securing capital adequacy, solvency, governance, AML/CFT compliance and alignment with IAIS standards.',
    body: [
      { type: 'list', items: [
        'Functions: registering insurers and reinsurers; regulating IIO operations; ensuring soundness, solvency and governance; checking compliance with international practice; protecting policyholders and the market.',
        'Entities covered: Indian and foreign insurers and reinsurers, MGAs, Lloyd’s and Lloyd’s IFSC, public companies and wholly owned subsidiaries of insurers, insurance co-operative societies and other eligible bodies corporate.',
        'Registration is compulsory before any insurance or reinsurance business begins.',
        'Objectives: transparency and predictability; global participation; capital adequacy and solvency; high governance standards; prevention of money laundering and terrorist financing; alignment with international standards.',
        'Powers: inspection and investigation; calls for information; guidelines and circulars; disciplinary action including suspension or cancellation; permitting surrender of registration on conditions.'
      ] },
      { type: 'p', text: 'Lloyd’s, Lloyd’s IFSC and the service companies of Lloyd’s IFSC are dealt with in the Second Schedule of the 2021 Regulations; MGAs and the foreign insurers or reinsurers behind them in the Third Schedule.' }
    ]
  },
  {
    id: 'ifsca-05-t03', title: 'Applicant',
    key: 'Eligible applicants are IRDAI-registered Indian insurers, foreign insurers and reinsurers, the Society of Lloyd’s for its members, IRDAI-registered foreign-reinsurer branches and Lloyd’s India, Indian public companies or wholly owned subsidiaries of insurers, MGAs with a binding agreement with a foreign insurer or reinsurer, non-private foreign bodies corporate and insurance co-operative societies.',
    body: [
      { type: 'list', items: [
        'Indian insurers and reinsurers registered with IRDAI.',
        'Foreign insurers and foreign reinsurers.',
        'Society of Lloyd’s on behalf of its members.',
        'Branch office of a foreign insurer, or Lloyd’s India, registered by IRDAI.',
        'A public company, or a wholly owned subsidiary of an insurer or reinsurer, formed under the Companies Act, 2013.',
        'Managing General Agents with a valid binding agreement with a foreign insurer or reinsurer.',
        'A body corporate incorporated outside India that is not in the nature of a private company.',
        'Insurance co-operative societies.'
      ] },
      { type: 'list', items: [
        'MGA: a foreign body corporate, or a company under the Companies Act, 2013, authorised under a binding agreement with a foreign insurer or reinsurer to underwrite insurance or reinsurance on its behalf. Capital, NOF and solvency obligations rest on the foreign insurer or reinsurer it represents.',
        'Lloyd’s: the society of underwriters incorporated in the UK. Lloyd’s IFSC is the branch of Lloyd’s registered by IFSCA; syndicates write business through registered service companies of Lloyd’s IFSC.'
      ] }
    ]
  },
  {
    id: 'ifsca-05-t04', title: 'Eligibility Conditions for Registration',
    key: 'An Indian insurer needs IRDAI registration and an IRDAI no-objection certificate; a foreign insurer, reinsurer, MGA or Lloyd’s needs a home licence and home-regulator NOC, a DTAA-country base, three years of at least “good” international credit rating and, for reinsurance, the Insurance Act NOF; all give board undertakings to meet the IIO’s liabilities and capital and solvency rules, and all owners must be fit and proper and from FATF-compliant jurisdictions.',
    body: [
      { type: 'list', items: [
        'Indian insurer or reinsurer (place of business, unincorporated): registered with IRDAI; IRDAI no-objection certificate; board-submitted reporting structure; satisfactory compliance record; board undertakings to meet all IIO liabilities and to comply with assigned capital, solvency and other IFSCA requirements.',
        'Foreign insurer, reinsurer, MGA or Lloyd’s (branch, unincorporated): licensed at home; NOC from the home regulator; NOF under the Insurance Act, 1938 if writing reinsurance; board undertakings on capital, solvency and liabilities; satisfactory compliance record at home and in every country of operation; home country has a Double Taxation Avoidance Agreement with India; reporting structure; credit rating showing at least good financial security from an internationally recognised agency for the last three years; any further information IFSCA requires.',
        'IRDAI-registered branch of a foreign reinsurer or Lloyd’s India: NOC from its home regulator; board undertakings on capital, solvency and liabilities; reporting structure.',
        'Public company or wholly owned subsidiary of an insurer or reinsurer: a company limited by shares under the Companies Act, 2013.',
        'Insurance co-operative society: registered under the Co-operative Societies Act, 1912, a State co-operative law or the Multi-State Co-operative Societies Act (the module cites 1984; the current Act is of 2002).',
        'Foreign body corporate (not private): establishes a place of business in the IFSC under the Companies Act, 2013 and is from a DTAA country.'
      ] },
      { type: 'list', items: [
        'Fit and proper: IFSCA may examine the applicant, promoters, principal officer, directors, partners and KMPs.',
        'FATF: the applicant, its promoters, partners and controlling shareholders must be from FATF-compliant jurisdictions and follow FATF standards.',
        'IFSCA may add conditions for a class of applicants or relax any condition for reasons recorded in writing.'
      ] }
    ]
  },
  {
    id: 'ifsca-05-t05', title: 'Procedure for registration',
    key: 'An applicant, including Lloyd’s, applies in the specified form; IFSCA grants a certificate valid until revoked, or first gives 30 days to cure deficiencies and a chance to make written submissions before refusing with reasons; the IIO must commence business within 12 months, extendable by the Chairperson on an application made at least 30 days before expiry, but never beyond 18 months from registration.',
    body: [
      { type: 'list', items: [
        'Application in the form specified by IFSCA.',
        'Grant: certificate of registration on the conditions in the regulations and any others IFSCA imposes; valid unless revoked or cancelled.',
        'Deficiencies: communicated to the applicant with 30 days to rectify.',
        'Refusal: only after the applicant has had an opportunity to make written submissions, and with reasons communicated.',
        'Commencement: within 12 months of registration; an extension application goes to the Chairperson of IFSCA before the deadline and at least 30 days in advance; the decision is in writing; the outer limit is 18 months from registration.'
      ] },
      { type: 'example', text: 'An IIO is registered on 1 July 2026. It must start business by 30 June 2027. If it needs more time, it must apply to the Chairperson by 31 May 2027 (at least 30 days before expiry), and the latest date the Chairperson can allow is 31 December 2027 (18 months from registration).' }
    ]
  },
  {
    id: 'ifsca-05-t06', title: 'Permissible activities',
    key: 'An IIO may write life, general, health or reinsurance business as permitted (a branch only what its home regulator permits), only in freely convertible foreign currency, and only the business it is registered for; direct insurance may come from the IFSC, other SEZs and abroad but from the DTA only as the Insurance Act allows, while reinsurance may be accepted from the IFSC, other SEZs and abroad, and from DTA insurers under IRDAI’s order of preference for cessions.',
    body: [
      { type: 'list', items: [
        'Classes: life, general, health and reinsurance, as IFSCA permits; a place of business or branch may write only what its home regulator allows.',
        'At application, the IIO opts for the category under the IRDAI reinsurance regulations in which it will take reinsurance from the DTA.',
        'Currency: any freely convertible foreign currency other than the rupee, with persons resident in India or abroad as IFSCA permits.',
        'No other business than that registered.',
        'Direct insurance: risks in the IFSC, other SEZs and abroad; DTA risks only in accordance with the Insurance Act, 1938.',
        'Reinsurance: from cedents in the IFSC, risks from other SEZs and business from outside India; from DTA insurers in the order of preference set by IRDAI.',
        'Other insurance-related services only with IFSCA’s prior approval.'
      ] },
      { type: 'p', text: 'The module refers to the IRDAI (Re-insurance) Regulations, 2018. IRDAI replaced them with the IRDAI (Re-insurance) Regulations, 2024 as part of its 2024 overhaul; the order-of-preference system for cessions by Indian insurers continues in the new regulations. Check the current categories before advising.' }
    ]
  },
  {
    id: 'ifsca-05-t07', title: 'Basic regulatory and governance requirements',
    key: 'A branch-type IIO (Indian insurer’s place of business, foreign insurer or reinsurer, MGA or Lloyd’s) keeps assigned capital of at least USD 1.5 million earmarked at home and the solvency margin its home regulator sets, backed by unencumbered assets and certified quarterly by its appointed actuary; foreign reinsurer branches also meet the Insurance Act NOF; incorporated IIOs meet Insurance Act paid-up capital and IFSCA-set solvency.',
    body: [
      { type: 'list', items: [
        'NOF: a foreign reinsurer operating a branch in the IFSC meets the Insurance Act, 1938 NOF requirement, which may be shown in any convertible currency and must be kept throughout registration; for an MGA the foreign principal complies; for applicants other than public companies IFSCA sets the NOF.',
        'Assigned capital: at least USD 1.5 million in a convertible currency for an Indian insurer’s place of business or a branch of a foreign insurer, reinsurer, MGA or Lloyd’s; earmarked and held in the home country; invested as the home regulator requires; kept at all times, with any additional amount IFSCA mandates; the foreign principal complies for an MGA.',
        'Paid-up equity capital: public companies, wholly owned subsidiaries, co-operatives and bodies corporate meet the Insurance Act requirement.',
        'Solvency (branch-type): as stipulated by the home regulator, maintained in the home country, backed by assets invested per home rules and unencumbered, with a quarterly certificate from the appointed actuary that the IIO’s assets, liabilities and solvency margin are maintained at head office.',
        'Solvency (incorporated IIOs): as IFSCA specifies.'
      ] }
    ]
  },
  {
    id: 'ifsca-05-t08', title: 'People, records, reporting and shareholding changes',
    key: 'With IFSCA’s prior permission an IIO appoints a principal officer plus officers for underwriting and for finance and accounts (incorporated IIOs: a CEO, CFO and chief underwriting officer), all directly employed, resident in India and fit and proper; it keeps prescribed books, follows IFSCA’s KYC/AML rules, reports to IFSCA in US dollars, may keep a rupee account for local expenses, and a public-company IIO needs prior approval for any shareholding change above 5%.',
    body: [
      { type: 'list', items: [
        'Branch-type IIO (other than Lloyd’s): principal officer; officer in charge of underwriting; officer in charge of finance and accounts, both with relevant experience.',
        'Lloyd’s IFSC: principal officer and a finance and accounts officer, who also covers the service companies. Service company of Lloyd’s IFSC: principal officer and an underwriting officer.',
        'Other (incorporated) IIOs: at least a CEO, a CFO and a chief underwriting officer, plus any further KMPs IFSCA specifies.',
        'All of them: in direct employment of the IIO (or service company), resident in India, fit and proper; appointed with IFSCA’s prior permission.'
      ] },
      { type: 'list', items: [
        'Reinsurance and retrocession requirements as IFSCA specifies.',
        'Books, records and documents in the form IFSCA specifies.',
        'KYC and AML guidelines issued by IFSCA.',
        'Reporting: information on operations as specified; all financial reporting in US dollars unless IFSCA says otherwise.',
        'Fees and charges to IFSCA; an INR account funded from foreign currency for administrative and statutory expenses.',
        'Shareholding: a public-company IIO needs IFSCA’s prior approval for any change above 5% of paid-up equity (transfer or fresh issue); smaller changes need prior intimation.',
        'Other prudential norms as IFSCA specifies.'
      ] }
    ]
  },
  {
    id: 'ifsca-05-t09', title: 'Re-insurance strategy and objectives of re-insurance programme',
    key: 'Under the IFSCA (Re-insurance) Regulations, 2023 every IIO must document a Re-insurance Strategy and Re-insurance Programme as part of its underwriting and risk strategy, covering risk tolerance, retention limits, choice of reinsurers, concentrations, brokers, credit, liquidity and legal risk, and monitoring; senior management builds and runs it, the board approves it for each accounting year (the parent does so for a branch), and IFSCA may call for it.',
    body: [
      { type: 'list', items: [
        'Content: policies and procedures for choosing and monitoring reinsurance; management responsibilities and controls; reinsurance management systems; documented risk-concentration levels and cession or retrocession limits matching risk appetite.',
        'Senior management (the core team one level below executive directors, including functional heads, of the IIO or its parent) must develop, implement and maintain the RSRP, ensure resources, and write operating procedures.',
        'Methodology must cover: (i) tolerance to risk; (ii) segment-wise retention against that tolerance; (iii) the reinsurer panel, with diversification and creditworthiness; (iv) concentrations by industry, region, product or single insured; (v) the role of reinsurance brokers; (vi) monitoring, review and updating; (vii) credit and liquidity risk; (viii) legal risk in reinsurance contracts.',
        'Internal controls to keep business within the RSRP and reporting systems that meet the board’s needs.',
        'Approval: by the IIO’s board for each accounting year within IFSCA’s timelines; for an unincorporated IIO, the parent provides the RSRP designed for it. Submitted to IFSCA when directed.'
      ] },
      { type: 'example', text: 'An IIO writing marine cargo sets its retention at USD 2 million per vessel and buys a USD 18 million excess-of-loss treaty above that from a panel of four reinsurers, none taking more than 35% and each rated at least A–. Its RSRP records these limits, an aggregate cap on any single port, and a quarterly review of reinsurer ratings.' },
      { type: 'draft', title: 'Board resolution approving the RSRP of an IFSC Insurance Office', lines: [
        '^{{NAME OF IIO}}',
        '^EXTRACT OF THE MINUTES OF THE MEETING OF THE BOARD OF DIRECTORS HELD ON {{date}}',
        '“RESOLVED THAT [[the Re-insurance Strategy and Re-insurance Programme of the Company for the accounting year {{year}}, as placed before the Board and initialled by the Chairperson for identification, including the retention limits, cession and retrocession limits, risk-concentration limits and the panel of re-insurers set out therein, be and is hereby approved in terms of the IFSCA (Re-insurance) Regulations, 2023]].',
        'RESOLVED FURTHER THAT [[the senior management of the Company shall implement the Programme, monitor the creditworthiness of the re-insurers on the panel at least quarterly and report any breach of the approved limits to the Risk Management Committee at its next meeting]].',
        'RESOLVED FURTHER THAT the Principal Officer be authorised to [[submit the approved Programme to the International Financial Services Centres Authority as and when directed]].”',
        '>Certified true copy',
        '>For {{name of IIO}}',
        '>{{signature}}',
        '>{{name}}, Company Secretary'
      ] }
    ]
  }
];
LEARN.ifsca['ifsca-05'].cases = {};

/* ───────────── Chapter 6 · Banking Services and Finance Companies in IFSC ───────────── */
LEARN.ifsca['ifsca-06'] = [
  {
    id: 'ifsca-06-t01', title: 'Basic concepts',
    key: 'Banking and non-bank finance in the IFSC rest on the IFSCA (Banking) Regulations 2020, Finance Company Regulations 2021, Payment Services Regulations 2024, the ITFS Guidelines 2024, the AML/CFT/KYC Guidelines 2022 and the treasury-centre framework; banks work through an IFSC Banking Unit (branch) or IFSC Banking Company (subsidiary), finance companies lend and invest without taking public deposits, and payment service providers move money across borders, all mainly in foreign currency.',
    body: [
      { type: 'list', items: [
        'IFSC: an area in an SEZ treated, for financial services, as outside the domestic economy (approved under SEZ Act s.18).',
        'Banking Units: an IFSC Banking Unit (IBU) is a branch of the parent bank; an IFSC Banking Company (IBC) is a subsidiary incorporated in the IFSC. “Parent bank” means an Indian or a foreign bank, or both.',
        'Finance company: a separately incorporated institution doing permitted financial activities other than banking; it takes no public deposits and is not registered as a Banking Unit. Its activities are core (lending, credit support, securitisation, derivatives, investment, trade finance, treasury) or non-core (merchant banking, leasing, distribution, support services and similar).',
        'Foreign currency: business is in freely convertible currencies such as USD, EUR or GBP; rupee-denominated dealings settle in foreign currency.',
        'KYC/AML/CFT: compulsory for every bank, finance company and PSP.',
        'Payment service providers: authorised for cross-border transfers, e-money, merchant acquiring and escrow.',
        'ITFS platform: an electronic marketplace connecting exporters, importers and financiers for invoice financing, bill discounting and supply-chain finance.'
      ] }
    ]
  },
  {
    id: 'ifsca-06-t02', title: 'Setting up of a banking unit at IFSC',
    key: 'A parent bank applies to IFSCA; an IBU (branch) needs USD 20 million of capital kept with the parent, a no-objection letter from the home regulator and a liquidity-support undertaking, and an IBC (subsidiary) needs USD 50 million and a home-regulator no-objection letter; IFSCA gives 30 days to answer objections before rejecting with reasons, an IBU may convert into an IBC with approval, and representative or global administrative offices are also allowed.',
    body: [
      { type: 'list', items: [
        'Application by the parent bank in IFSCA’s form; it may be withdrawn any time before grant.',
        'IBU: minimum capital USD 20 million (or more as IFSCA specifies), maintained with the parent bank as specified; no-objection letter from the home regulator for a branch in the IFSC; undertaking to provide liquidity whenever the IBU needs it.',
        'IBC: minimum capital USD 50 million (or more); home-regulator no-objection letter for a subsidiary in the IFSC.',
        'Foreign banks with no presence in India meet extra conditions IFSCA specifies.',
        'Grant: licence or permission on the conditions in the Banking Regulations and any further conditions.',
        'Refusal: IFSCA states the grounds and allows 30 days for written explanations; if still not satisfied it rejects, in writing with reasons, within 30 days.',
        'Conversion of an existing IBU into an IBC needs IFSCA’s prior approval.',
        'A parent bank may also open a representative office or a global administrative office in the IFSC.'
      ] }
    ]
  },
  {
    id: 'ifsca-06-t03', title: 'Prudential Regulatory Requirements',
    key: 'Banking Units follow IFSCA’s prudential norms, and an IBU also its home regulator’s unless IFSCA says otherwise; they must maintain the Liquidity Coverage Ratio and, once applied, the Net Stable Funding Ratio (an IBU’s parent may keep them with approval), observe leverage and exposure limits, keep reserves only on individuals’ deposits (IBU) or under the BR and RBI Acts (IBC), and have no lender-of-last-resort support.',
    body: [
      { type: 'list', items: [
        'General: IFSCA’s prudential norms apply to both IBUs and IBCs; IBUs also follow home-regulator rules unless IFSCA specifies otherwise.',
        'Liquidity Coverage Ratio: survives a short-term (30-day) liquidity stress; an IBU’s parent may maintain it with IFSCA’s prior approval.',
        'Net Stable Funding Ratio: stable long-term funding for assets and off-balance-sheet items, applicable from when IFSCA notifies it; parent maintenance possible with approval.',
        'Leverage ratio: a non-risk-based cap on debt relative to capital.',
        'Exposure ceilings: limits on credit to a single borrower or group.',
        'Reserves: an IBU’s liabilities other than deposits from individuals (resident or not) are exempt from CRR; individuals’ deposits may attract reserve ratios set by IFSCA. An IBC keeps reserves under the Banking Regulation Act, 1949 and the RBI Act, 1934, as domestic banks do.',
        'No lender of last resort: neither RBI nor any other central bank gives emergency liquidity to Banking Units, so they must manage liquidity themselves.'
      ] },
      { type: 'p', text: 'The module calls IBCs “International Branches of Indian Banks” in one place. Under the 2020 Regulations an IBC is a subsidiary company, not a branch; the IBU is the branch.' }
    ]
  },
  {
    id: 'ifsca-06-t04', title: 'Permissible activities',
    key: 'A Banking Unit may do anything not prohibited by IFSCA (or, for an IBU, by its home regulator), including referral services, in foreign currency with residents and non-residents as IFSCA permits (rupee deals settle in foreign currency); it may open cashless foreign-currency current, savings and term accounts for individuals and current and term accounts for others, and residents may hold accounts for transactions permitted under the Liberalised Remittance Scheme.',
    body: [
      { type: 'list', items: [
        'Currency: specified foreign currencies; INR business with eligible persons only if settled in foreign currency.',
        'Who: persons resident in India or outside, as IFSCA specifies.',
        'Accounts: individuals may have current, savings and term deposit accounts; corporates and institutions current and term deposit accounts.',
        'Residents: may open foreign-currency accounts with a Banking Unit for current or capital account transactions permitted under RBI’s Liberalised Remittance Scheme.',
        'No cash: foreign-currency accounts operate only through transfers, remittances and other non-cash modes.',
        'Scope: any activity not expressly prohibited by IFSCA or the IBU’s home regulator, following IFSCA’s rules on design, execution and risk management. Referral services for fees are expressly allowed.'
      ] },
      { type: 'example', text: 'A Mumbai resident wants to hold US dollars for a child’s future university fees abroad. Under LRS (up to USD 250,000 a financial year) she remits USD 50,000 to a savings or term deposit account with an IBU in GIFT City. She cannot withdraw dollar cash there; payments go out by transfer.' }
    ]
  },
  {
    id: 'ifsca-06-t05', title: 'Know your customer (KYC) and anti-money laundering (AML)',
    key: 'Banking Units must follow IFSCA’s AML, CFT and KYC Guidelines, 2022 (verify customers, monitor and report suspicious transactions, assess risk, keep records), report to IFSCA in US dollars, keep books in the foreign currencies declared at application, may hold an INR account for expenses and statutory payments, and must have nostro accounts separate from those of the parent’s other Indian branches.',
    body: [
      { type: 'list', items: [
        'KYC/AML/CFT: identify and verify customers before dealing; monitor transactions for unusual patterns; report suspicious activity; assess money-laundering and terrorist-financing risk; keep identity, transaction and risk records.',
        'Reporting: information on operations in the format and frequency IFSCA specifies, in USD unless told otherwise.',
        'Books: in the specified foreign currencies declared in the application.',
        'INR account: for administrative expenses, statutory payments and other permitted purposes.',
        'Nostro accounts: the Banking Unit’s own accounts with correspondent banks, separate from those of the parent’s domestic branches, so its transactions stay segregated.'
      ] }
    ]
  },
  {
    id: 'ifsca-06-t06', title: 'Payment service providers (PSPs) in the IFSC',
    key: 'Anyone providing payment services in or from the IFSC needs a certificate of authorisation under the IFSCA (Payment Services) Regulations, 2024, unless it is an IBU/IBC or licensed card issuer; an IFSC-incorporated company may offer account issuance (including e-money accounts), e-money issuance, escrow, cross-border money transfer and merchant acquisition, and becomes a Significant PSP once its monthly average volume tops USD 2 million for one service or USD 4 million for two or more, or average daily e-money exceeds USD 3 million.',
    body: [
      { type: 'list', items: [
        'Authorisation: application with a non-refundable fee; IFSCA tries to decide within six months; the certificate is valid until revoked or surrendered; IFSCA may require a security deposit and may modify conditions.',
        'Exempt: IBCs and IBUs; persons licensed to issue credit cards in the IFSC; others IFSCA specifies.',
        'Legal form: a company with its registered office in the IFSC.',
        'Services: account issuance (including e-money accounts); e-money issuance; escrow; cross-border money transfer; merchant acquisition. One PSP may offer several.',
        'Significant PSP: (a) monthly average over a calendar year of transactions above USD 2 million for any one service, or above USD 4 million for two or more services (excluding e-money account issuance); (b) average daily e-money stored in its payment accounts above USD 3 million; or (c) average daily e-money issued above USD 3 million. Significant PSPs face closer supervision.',
        'Nodal bank: each PSP names an IBU or IBC as its nodal bank, with that bank’s concurrence, and reports material changes in its particulars.'
      ] },
      { type: 'example', text: 'A Regular PSP offers cross-border transfers and merchant acquiring. Over the calendar year its combined transactions average USD 4.6 million a month. Because it provides two services and exceeds USD 4 million, it becomes a Significant PSP and must reach USD 250,000 net worth within 90 days of designation.' }
    ]
  },
  {
    id: 'ifsca-06-t07', title: 'Minimum Net worth requirement',
    key: 'A Regular PSP needs USD 100,000 net worth at commencement and USD 200,000 by the end of its third financial year, and a Significant PSP USD 250,000 within 90 days of designation and USD 500,000 by the end of the third year; it must start within six months (one extension of up to three months on a board-approved application two months ahead), safeguard and segregate customer funds, keep transaction logs for ten years, secure its IT, resolve complaints within 30 days and use online conciliation or arbitration for disputes.',
    body: [
      { type: 'list', items: [
        'Net worth is continuous; any increase IFSCA prescribes on review must be met within 180 days; IFSCA may introduce prompt corrective action and require stress tests.',
        'Commencement: within six months of authorisation; an extension application, authorised by a board resolution, at least two months before the deadline, giving reasons, duration and remedial steps; IFSCA may extend once, by up to three months.',
        'Duty to protect “applicable funds”: safeguard them and keep them segregated from the PSP’s other funds.',
        'AML: follow the IFSCA AML/CFT/KYC Guidelines, 2022 and the PMLA; keep an updated list of agents, include them in AML programmes and answer for their acts; keep a log of all transactions for at least ten years.',
        'Comply with Indian law and the law of every jurisdiction where it serves users.',
        'Co-operate with IFSCA: report significant events and major changes to products or structure; prior approval for mergers, schemes, reorganisations or amalgamations; assist audits of the PSP and its third-party service providers.',
        'Users: clear, fair information that does not mislead; disclosure requirements.',
        'IT security: protect systems from unauthorised access; written security policy; follow IFSCA directions and give independent compliance certificates when asked.',
        'Grievances: staff at the IFSC office to resolve complaints within 30 days; several channels (web, IVR, app, call centre, SMS, office); unresolved disputes go to online conciliation or arbitration; records of complaints kept.',
        'Default: enforcement action for breach of the regulations, directions or orders.'
      ] },
      { type: 'draft', title: 'Board resolution for extension of time to commence payment services', lines: [
        '^{{NAME OF COMPANY}}',
        '^CERTIFIED TRUE COPY OF THE RESOLUTION PASSED BY THE BOARD OF DIRECTORS AT ITS MEETING HELD ON {{date}}',
        '“WHEREAS the Company was granted a Certificate of Authorisation No. {{number}} dated {{date}} by the International Financial Services Centres Authority to provide {{cross-border money transfer and merchant acquisition}} services, and is required to commence operations by {{date}};',
        'AND WHEREAS [[the onboarding of the Company with its Nodal Bank and the security audit of its payment platform could not be completed in time owing to {{reason}}]];',
        'RESOLVED THAT [[the Company do apply to the International Financial Services Centres Authority under the IFSCA (Payment Services) Regulations, 2024 for an extension of {{three months}} for commencing operations]], setting out the reasons for the delay, the duration of extension sought and the steps taken to overcome it.',
        'RESOLVED FURTHER THAT {{name}}, Principal Officer, be authorised to [[sign and file the application at least two months before the last date of commencement, furnish any information the Authority may require and do all acts necessary to give effect to this resolution]].”',
        '>For {{name of company}}',
        '>{{signature}}',
        '>{{name}}, Director, DIN {{number}}'
      ] }
    ]
  },
  {
    id: 'ifsca-06-t08', title: 'Finance companies in IFSC',
    key: 'A finance company or finance unit in the IFSC takes no public deposits and is not a Banking Unit; its core activities are lending and credit support (loans, guarantees, credit enhancement, securitisation, financial leasing, portfolio trades), factoring and forfaiting, investment, derivatives and global or regional treasury centres, and its non-core activities include merchant banking, advisory, PMS, operating leases, the ITFS platform, distribution and exchange membership, each run in a separate department behind firewalls.',
    body: [
      { type: 'list', items: [
        'Core: loans, commitments, guarantees, credit enhancement, securitisation, financial leasing, sale and purchase of portfolios; factoring (buying short-term trade receivables) and forfaiting (financing medium and long-term export receivables, usually without recourse); subscribing to, holding and transferring securities; interest-rate, currency, credit and commodity derivatives; global or regional corporate treasury centres; others IFSCA permits.',
        'Non-core (registration where needed): merchant banking; authorised person; registrar and share transfer agent; trusteeship; investment advisory; portfolio management; operating leases of aircraft, ships and equipment; ITFS platform; distribution of mutual funds and insurance; trading or clearing membership of IFSC exchanges; asset-management support services; facilitation; other customer-free activities with approval; SPV leasing or financing.',
        'A non-core-only company may invest for liquidity and balance-sheet management without that counting as a core activity.',
        'Conditions for non-core activities: each through a separately identifiable department; firewalls against conflicts; a board-approved grievance and customer compensation policy.',
        'Residents: business with and funds from residents are allowed subject to FEMA.',
        'Derivatives by non-core entities only for hedging; no speculative transactions by any finance company or unit.'
      ] }
    ]
  },
  {
    id: 'ifsca-06-t09', title: 'Setting up of a finance company',
    key: 'A finance company (subsidiary, joint venture or new company, or for non-core work even an LLP or trust) or a finance unit (branch of an incorporated foreign or Indian entity, which for core activities must itself be a regulated financial firm with a home NOC) needs IFSCA registration, the highest owned fund its activities require, FATF-compliant promoters, a capital ratio of 8%, an LCR, a 25% single-counterparty exposure cap, and prior approval for a change in control of 20% or more.',
    body: [
      { type: 'list', items: [
        'Registration before starting; a fresh registration is not needed for an activity already covered by another IFSCA registration.',
        'Finance company: subsidiary, joint venture or new company under the Companies Act, 2013 (or another permitted form); a parent regulated at home obtains a home-regulator NOC where applicable.',
        'Finance unit: the applicant is incorporated in its home jurisdiction; for core activities it must be a financial-services firm regulated at home with an NOC (not required for a treasury-centre unit).',
        'Owned fund: the higher of the requirements for each activity or framework; a finance unit keeps it unimpaired at all times.',
        'Applicant and promoters from FATF-compliant jurisdictions.',
        'Process: provisional registration with more time to meet conditions is possible; deficiencies get 30 days to fix; refusal only after a chance of written submissions, with reasons.'
      ] },
      { type: 'list', items: [
        'Capital ratio: regulatory capital at least 8% of risk-weighted assets.',
        'Liquidity Coverage Ratio on a standalone basis (a unit’s parent may keep it with approval).',
        'Exposure ceiling: total exposure to one counterparty or connected group not above 25% of eligible capital without IFSCA’s approval.',
        'KYC/AML as for Banking Units; corporate governance and disclosure guidelines (finance-company governance circular of 9 August 2021).',
        'Change in control: a merger, acquisition, takeover or management change giving control of at least 20% of share capital, or of business decisions by agreement, needs IFSCA’s prior approval; changes at a finance unit’s parent are intimated within 15 days.',
        'Reporting to IFSCA in USD; suspension or cancellation for default after a hearing.'
      ] },
      { type: 'example', text: 'A finance company has eligible capital of USD 40 million and risk-weighted assets of USD 300 million. Its capital ratio is 13.3%, above the 8% minimum. Its exposure to any single borrower group may not exceed USD 10 million (25%) without IFSCA’s approval.' }
    ]
  },
  {
    id: 'ifsca-06-t10', title: 'International trade finance services (ITFS) platform in IFSC',
    key: 'An ITFS platform, under IFSCA’s 2024 Guidelines, is an electronic marketplace in the IFSC where exporters and importers obtain factoring, reverse factoring, bill discounting under LCs, supply-chain finance, pre-shipment credit and forfaiting from financiers with at least USD 5 million of loans or AUM and USD 5 million of capital; the operator runs transparent anonymous bidding, takes no credit risk, needs annual IT audits, and needs payment-system authorisation to settle funds.',
    body: [
      { type: 'list', items: [
        'Products: factoring, reverse factoring, bill discounting under letters of credit, supply-chain finance, pre-shipment credit, forfaiting, and secondary trading in them; other activities need IFSCA’s prior permission.',
        'Rulebook: onboarding, suspension and exit; roles; liability for breaches; order processing; risk management and controls.',
        'Financier eligibility: gross loans and advances (current or previous year) or AUM of at least USD 5 million; capital of at least USD 5 million; debt-recovery capability; incorporated and in the factoring business; financier and any holder above 10% not from an FATF “call for action” jurisdiction.',
        'Bidding: transparent and competitive; other bidders see bid details but not names; participants may choose one-time bidding on their whole turnover instead of invoice-by-invoice.',
        'Credit risk: the operator assumes none; defaults are pursued by financiers directly and legal proceedings are outside the platform.',
        'Links with other platforms inside or outside the IFSC need prior approval; complaint handling per the IFSCA circular; compliance with Indian and foreign law and the AML Guidelines, 2022.',
        'Technology: reliable, scalable and secure systems; business continuity and disaster recovery; IT/IS audit every year within 30 days of year end and before major changes, by a CERT-In empanelled auditor or a CISA, CISM, GSNA or CISSP holder; retrievable data.',
        'Settlement of funds requires authorisation as a payment system operator under the IFSCA (Payment and Settlement Systems) Regulations, 2024.',
        'Risk management framework and a board-approved corporate governance policy.'
      ] }
    ]
  },
  {
    id: 'ifsca-06-t11', title: 'Ship leasing as finance company',
    key: 'Under the Finance Company Regulations, an operating lease of a ship is a non-core activity needing owned funds of USD 200,000, and a financial or hybrid lease is a core activity needing USD 3 million; lessors register through SWIT, may be companies, LLPs, trusts or branches with FATF-compliant promoters, may also do charters, sale-and-leaseback and asset-management support for group assets, and must follow Indian shipping law.',
    body: [
      { type: 'list', items: [
        'Ship lease: operating lease, or a hybrid of operating and financial lease, of a ship or ocean vessel, its engines or parts.',
        'Financial lease transfers substantially all risks and rewards of ownership; an operating lease does not (classification under Ind AS 116).',
        'Ocean vessel: any watercraft usable at sea, from ships and barges to drilling units, including inland and coastal vessels, excluding fishing and sailing craft. Ship: self-propelled watercraft, excluding fishing and sailing craft.',
        'Lessor: a finance company or finance unit registered under the framework; set up as a company, LLP, trust or branch (including a branch of a wholly owned subsidiary); promoter, partners or trustees in FATF-compliant jurisdictions.',
        'Registration via SWIT with fee; entities already registered for other activities apply separately.',
        'Operating-lease activities: operating leases; voyage charters, contracts of affreightment, shipping pools and other employment of ships (if the lessor owns or leases the ship); asset-management support for its own or group assets in the IFSC; sale and leaseback, purchase, novation and assignment; other activities with approval.',
        'Financial-lease activities: financial and hybrid leases plus the permitted activities above.',
        'Owned fund: USD 200,000 (operating lease) or USD 3 million (financial lease), always maintained, with extra capital if IFSCA requires. Owned fund = paid-up capital + free reserves + securities premium + capital reserves from sale of assets (not revaluation reserves), less accumulated losses, intangibles and deferred revenue expenditure.',
        '“Group entities” are linked by subsidiary, joint venture, associate or related-party relationships, a common brand, or an equity holding of 20% or more.'
      ] },
      { type: 'p', text: 'The module requires compliance with the Merchant Shipping Act, 1958. Parliament replaced it with the Merchant Shipping Act, 2025; check which provisions are in force.' }
    ]
  },
  {
    id: 'ifsca-06-t12', title: 'Aircraft leasing as a finance company',
    key: 'Aircraft, helicopter, engine, ground-support-equipment and simulator leasing in the IFSC is done by finance companies or units registered through SWIT: operating leases are non-core with owned funds of USD 200,000, financial and hybrid leases are core with USD 3 million; asset-management support for others needs a separate ancillary-services authorisation, and an IFSC entity leasing only through wholly owned subsidiaries is itself treated as a lessor.',
    body: [
      { type: 'list', items: [
        'Lessor: provides aircraft or helicopters, their engines or parts, ground support equipment or aviation training simulators on operating, financial or hybrid lease.',
        'Form: company, LLP or trust (or another permitted form); promoters, partners or trustees from FATF-compliant jurisdictions.',
        'Registration via SWIT with fee; no lessor activity without the certificate.',
        'Operating-lease activities: operating leases of aircraft, ground equipment and simulators; asset-management support for its own or group assets in the IFSC; sale and leaseback, purchase, novation, transfer and assignment; other activities with approval.',
        'Financial-lease activities: financial or hybrid leases of the same assets, related transfers and permitted activities.',
        'Owned fund: USD 200,000 for operating lessors and USD 3 million for financial lessors, plus any additional capital IFSCA requires.'
      ] },
      { type: 'example', text: 'An Irish lessor sets up a GIFT City subsidiary to lease two A320neo aircraft to an Indian airline on operating leases. It needs owned funds of only USD 200,000. If it later structures a finance lease, which transfers substantially all risks and rewards to the airline under Ind AS 116, it must raise its owned funds to USD 3 million.' },
      { type: 'p', text: 'Repossession risk has held back aircraft leasing to Indian airlines (as in the Go First insolvency of 2023, when the IBC moratorium stopped lessors from taking back aircraft). Parliament passed the Protection of Interests in Aircraft Objects Act, 2025 to give the Cape Town Convention force of law in India; check its commencement before advising.' }
    ]
  },
  {
    id: 'ifsca-06-t13', title: 'Global/regional corporate treasury centre (GRCTC)',
    key: 'A group may run its treasury from the IFSC by registering a finance company or unit as a GRCTC: a company or branch with at least five qualified IFSC-based staff (including the head of treasury and compliance officer), owned funds of USD 200,000 (which a unit may keep at parent level), a parent outside FATF call-for-action lists, serving group entities in or outside India, starting within six months, with board-approved governance, risk and activity policies.',
    body: [
      { type: 'list', items: [
        'Conditions: infrastructure in the IFSC; at least five qualified IFSC-based staff before starting; ability to meet owned funds; parent not from an FATF call-for-action jurisdiction; fit and proper relevant persons; no refusal by IFSCA in the past year.',
        'Application through SWIT with a list of service recipients (which may grow later); legal form a company or a branch of an Indian or foreign company.',
        'Registration valid until suspended, withdrawn, cancelled or surrendered; the GRCTC must also hold a valid SEZ Letter of Approval; deficiencies get 30 days; cancellation only after a written reply opportunity.',
        'Service recipients: group entities, the parent’s group entities and their branches, resident or non-resident, registered in their home jurisdictions; dealings with residents follow FEMA.',
        'Activities: raising equity; borrowing, including inter-company deposits; credit arrangements; investing in instruments in or outside the IFSC; OTC and exchange derivatives; foreign exchange; factoring and forfaiting; re-invoicing; liquidity management; bank relationships; managing insurance and pension obligations; financial-risk, funding and capital-market advice; acting as a holding company.',
        'Commencement within six months; one extension of up to three months on an application two months ahead with a board resolution.',
        'Governance: board-approved corporate governance, risk management and activity policies (approvals, delegation, limits, oversight), reviewed periodically; change in control of 20% or more needs prior approval, and changes at a unit’s parent are intimated within 15 days.'
      ] },
      { type: 'example', text: 'An Indian pharmaceutical group with subsidiaries in the US, Germany and Brazil sets up a GRCTC in GIFT City. The centre pools surplus cash from subsidiaries, lends to those that need funds, hedges the group’s euro and real exposures and re-invoices exports, all in foreign currency. Its dealings with the Indian parent follow FEMA.' }
    ]
  }
];
LEARN.ifsca['ifsca-06'].cases = {};

/* ───────────── Chapter 7 · BATF and TechFin and Ancillary Services (TAS) ───────────── */
LEARN.ifsca['ifsca-07'] = [
  {
    id: 'ifsca-07-t01', title: 'IFSCA (book-keeping, accounting, taxation and financial crime compliance services) regulations, 2024',
    key: 'The IFSCA (Book-keeping, Accounting, Taxation and Financial Crime Compliance Services) Regulations, 2024 license BATF service providers in the IFSC to build a professional-services hub while blocking round-tripping: book-keeping records transactions (not payroll or tax), accounting prepares, compiles and reviews statements without attestation or audit, taxation covers advice, planning and returns for all taxes, and FCC covers AML/CFT and FATF compliance.',
    body: [
      { type: 'list', items: [
        'Aims: a regulated ecosystem for BATF services; rules on registration, operations and governance; real economic activity in the IFSC; strong AML/CFT safeguards; no round-tripping.',
        'Book-keeping: classifying and recording transactions, including payroll ledgers, in books of account. Payroll processing and taxation are not book-keeping.',
        'Accounting: reviewing annual and interim statements without attestation or assurance; compiling statements from client data; preparing and analysing statements; related support including valuation support. Auditing is excluded.',
        'Taxation: tax consultation, preparation and planning, including advice and filing returns of every kind; “taxes” covers direct and indirect taxes, cesses, duties and levies.',
        'Financial crime compliance: services for AML/CFT measures and FATF recommendations, and related activities.',
        'Group entities: parent–subsidiary, joint venture, associate, common brand, 20% or more equity or capital contribution, or membership of a network (firms pooling resources under uniform policies and presenting as one unit, with a lead firm acting for members).'
      ] },
      { type: 'example', text: 'A Big Four network firm’s GIFT City entity prepares the IFRS accounts and US tax returns of a European fund. Because the work involves no audit opinion, it is “accounting” and “taxation” under the BATF Regulations and needs IFSCA registration; an audit of the same fund would be outside this framework.' }
    ]
  },
  {
    id: 'ifsca-07-t02', title: 'Setting up of a BATF service provider, registration process, exception',
    key: 'Only an IFSCA-registered company or LLP may provide BATF services in the IFSC: it applies with a fee, gets 30 days to cure deficiencies and a hearing before rejection, and holds a certificate valid until cancelled or surrendered with IFSCA’s approval; it must not be formed by splitting, reconstructing or reorganising an existing Indian business, nor take over existing contracts or work arrangements from Indian group entities.',
    body: [
      { type: 'list', items: [
        'Reg 4: no BATF services in the IFSC without a certificate of registration (existing ancillary service providers follow the transition route).',
        'Legal form: company or limited liability partnership set up in the IFSC.',
        'Process (regs 5–6): application in the prescribed form with a non-refundable fee; incomplete applications rejected; IFSCA may approve, allow 30 days to rectify, or reject after an opportunity to reply.',
        'Certificate: valid until surrendered or cancelled; surrender takes effect only on IFSCA’s approval; material changes in ownership, address and other particulars must be reported.',
        'Reg 8 safeguard: the IFSC business must not be set up by splitting up, reconstructing or reorganising a business already existing in India.',
        'Reg 9 safeguard: no BATF services by transferring or receiving existing contracts or work arrangements from group entities in India.'
      ] },
      { type: 'p', text: 'Regs 8 and 9 mirror the conditions for tax-holiday units in s.80LA and the SEZ rules: the IFSC should create new export business, not relabel work already done in India to get tax benefits.' }
    ]
  },
  {
    id: 'ifsca-07-t03', title: 'Special Case: Ancillary Service Providers',
    key: 'Ancillary service providers already doing BATF work had 60 days from commencement to tell IFSCA they wished to continue; after a letter of continuation they may keep their existing legal form for three years, ring-fencing BATF work and complying with regs 8, 9 and 14 (but not for contracts, staff and assets deployed before commencement), and must appoint IFSC-based officers and meet office-space norms within six months.',
    body: [
      { type: 'list', items: [
        'Willingness to operate under the BATF Regulations communicated within 60 days of commencement.',
        'Until a letter of continuation: no splitting or reconstruction of Indian business; no transfer of existing contracts from Indian group entities.',
        'Second Schedule: after the letter, continue in the existing legal form for three years from commencement; ring-fence BATF operations from other IFSC operations.',
        'Regs 8 and 9 do not bite on contracts, manpower or assets deployed before commencement, or on migration of BATF services into a new entity incorporated under reg 5(4).',
        'Within six months: reg 11 (Principal Officer and Compliance Officer based in the IFSC) and reg 12 (minimum office space), plus fees.'
      ] }
    ]
  },
  {
    id: 'ifsca-07-t04', title: 'Appointment of principal officer (PO) and compliance officer (CO)',
    key: 'A BATF provider names an IFSC-based Principal Officer (five years’ experience, plus an FCC qualification if it offers FCC services) and Compliance Officer (three years), each a CA, CS, CMA, CPA, CFA or holder of a relevant postgraduate or law degree; it, its officers, directors and controlling shareholders must stay fit and proper, it reports to IFSCA in US dollars, and it files a CA, CS or CMA compliance certificate covering regs 8 and 9 within 90 days of each year end.',
    body: [
      { type: 'list', items: [
        'Principal Officer: responsible for overall IFSC activities.',
        'Compliance Officer: reports to the board or head of the organisation; responsible for policies, procedures, records and compliance with the regulations and other laws.',
        'Qualifications: CA, CS, CMA, CPA, CFA or equivalent, or a postgraduate degree in finance, accountancy, management, commerce, economics or taxation, or a law degree, from a recognised institution in India or abroad.',
        'Experience: Principal Officer at least five years; Compliance Officer at least three years, in the relevant field.'
      ] },
      { type: 'h', text: 'Fit and proper (reg 7)' },
      { type: 'list', items: [
        'Record of integrity, reputation, character and honesty.',
        'Disqualifications: conviction for moral turpitude or an economic offence; pending recovery proceedings by a regulator; winding-up order for malfeasance; undischarged insolvency; a debarment order, until three years after it expires; any other regulatory order, for three years; unsound mind; financial unsoundness or wilful default; fugitive economic offender; others IFSCA specifies.'
      ] },
      { type: 'h', text: 'Reporting (reg 14)' },
      { type: 'list', items: [
        'Operational information to IFSCA as specified; financial reporting in USD unless otherwise specified.',
        'Annual certificate from an independent practising CA, CS or CMA on compliance with the regulations, including regs 8 and 9, within 90 days of the end of each financial year.'
      ] },
      { type: 'draft', title: 'Annual compliance certificate under regulation 14 of the BATF Regulations', lines: [
        '^{{NAME OF PRACTISING COMPANY SECRETARY}}',
        '^Company Secretary in Practice, Membership No. {{number}}, C.P. No. {{number}}',
        '^{{address}}',
        '^CERTIFICATE OF COMPLIANCE',
        'To,',
        'The International Financial Services Centres Authority',
        'GIFT City, Gandhinagar, Gujarat',
        'I have examined the books, records, registers, agreements and other documents of {{name of BATF Service Provider}}, a {{company/LLP}} registered with the Authority under Certificate of Registration No. {{number}}, for the financial year ended {{31 March 20XX}}.',
        'Based on my examination and the information and explanations given to me, I certify that during the year the entity [[has complied with the International Financial Services Centres Authority (Book-keeping, Accounting, Taxation and Financial Crime Compliance Services) Regulations, 2024]], and in particular that:',
        '(a) [[its business in the IFSC was not set up by splitting up, reconstructing or reorganising a business already in existence in India (regulation 8)]];',
        '(b) [[it has not provided BATF services by transferring or receiving existing contracts or work arrangements from its Group Entities in India (regulation 9)]];',
        '(c) [[its Principal Officer and Compliance Officer were based in the IFSC and met the qualification and experience requirements of regulation 11]]; and',
        '(d) [[it furnished the reports required under regulation 14 within the specified time]].',
        'This certificate is issued under regulation 14 within ninety days from the close of the financial year.',
        'Place: {{place}}',
        'Date: {{date}}',
        '>{{signature}}',
        '>{{name}}',
        '>UDIN: {{UDIN}}'
      ] }
    ]
  },
  {
    id: 'ifsca-07-t05', title: 'IFSCA TechFin and ancillary services (TAS) regulations, 2025',
    key: 'The IFSCA TechFin and Ancillary Services Regulations, 2025 require every provider of technology services (AI, cybersecurity, data analytics and the like) or ancillary services (legal, compliance support, fund administration, trusteeship and others) that supports IFSC financial services to register before starting, serving only non-residents from non-call-for-action jurisdictions, and residents only for setting up in the IFSC or abroad; existing providers had twelve months to register, extendable to 24 months in all.',
    body: [
      { type: 'list', items: [
        'Ancillary services: services that directly or indirectly help arrange any financial service listed in s.3(1)(e)(i)–(xi) of the IFSCA Act.',
        'TechFin services: technology solutions doing the same.',
        'Examples given: AI and machine learning, cybersecurity, big data and analytics, compliance management support, fund administration, legal services, trusteeship.',
        'Registration (reg 4): no operations without a certificate; existing providers within twelve months of commencement, extendable by the Chairperson in writing up to 24 months in aggregate; registration may be granted on a compliance declaration.',
        'Legal form (reg 5): company or LLP in the IFSC; branch of a company or LLP incorporated outside the IFSC; or a partnership firm under the Indian Partnership Act, 1932 whose partners are all members of a statutory professional body. Promoters or partners must not be from FATF call-for-action jurisdictions.',
        'Procedure (reg 6): SWIT application with fees; 30 days to fix deficiencies; hearing by written submissions before rejection; in-principle approval, then 180 days (extendable) to comply; certificate valid until suspended, cancelled or surrendered (surrender effective on acceptance); material changes reported at once.',
        'Clients (reg 10): intermediaries or non-resident service recipients from jurisdictions not on the FATF call-for-action list; residents only for setting up their office in the IFSC or overseas.'
      ] },
      { type: 'p', text: 'The TAS Regulations replace the earlier ancillary-services framework and the separate TechFin framework with one registration. A firm doing a regulated activity, such as fund management or broking, still needs that activity’s own registration (reg 8(5)).' }
    ]
  },
  {
    id: 'ifsca-07-t06', title: 'Fit and Proper requirements [Regulation 7]',
    key: 'A TAS provider, its officers, directors and controlling shareholders must be fit and proper (a stricter test that also bars pending economic-offence charge sheets and convictions under IFSCA Act laws within five years); it must report material changes, tell IFSCA within ten business days if a promoter’s or beneficial owner’s jurisdiction goes on the FATF call-for-action list, keep adequate staff in the IFSC, appoint full-time IFSC-based principal and compliance officers, report in USD and submit to inspection.',
    body: [
      { type: 'list', items: [
        'Fit and proper (reg 7) adds to the BATF list: conviction under the IFSCA Act or First Schedule laws in the last five years; a pending charge sheet by an Indian or foreign enforcement agency in an economic-offence matter; charges framed in such matters; debarment orders while in force; other material orders for three years (materiality decided by IFSCA). A person declared not fit and proper cannot apply until they meet the test.',
        'Code of conduct (reg 8): follow Central Government rules and IFSCA instructions; report material changes; notify FATF listing of a promoter’s or significant beneficial owner’s home jurisdiction within ten business days; adequate manpower and infrastructure; separate registration for regulated activities.',
        'Officers (reg 9): a principal officer (optional, with approval, for a provider serving only its IFSC group entities) and a compliance officer reporting to the board; both full-time employees based in the IFSC.',
        'Reporting (reg 12) in USD unless otherwise specified.',
        'Inspection (reg 18): IFSCA may appoint inspecting authorities, suo motu or on a complaint, to inspect books, records, infrastructure and systems.',
        'Default (reg 19): action only after a hearing by written submissions.'
      ] }
    ]
  },
  {
    id: 'ifsca-07-t07', title: 'Framework for Trust and Company Services Providers (TCSPs)',
    key: 'A TCSP is a TAS provider registered to form and administer trusts, companies and LLPs for IFSCA-permitted leasing, acting or arranging trustees, directors, company secretaries, nominee shareholders and partners and providing registered offices; it must be an IFSC company or LLP with a governing body, internal audit, complete records of every entity it administers, segregation of duties, a distinct business line, and principal and compliance officers with professional qualifications (five years’ experience for the principal officer).',
    body: [
      { type: 'list', items: [
        'Services: agent for forming trusts, companies, LLPs and other bodies; acting as (or arranging) trustee, director, company secretary, nominee shareholder, partner or designated partner; providing registered office, business or correspondence addresses; other services IFSCA permits.',
        'Form: company or LLP in the IFSC; promoters or partners not from FATF call-for-action jurisdictions.',
        'Governance: a governing body with a framework proportionate to risk; internal audit or independent review of governance, AML/CFT/KYC, records and scope (IFSCA may order special external audits).',
        'Records: each legal person or arrangement administered; directors, trustees, protectors, partners and nominee shareholders; trust deeds, constitutions and shareholders’ agreements; services, agreements and engagement periods.',
        'Controls: no single function or person controls client acceptance, service delivery, execution and compliance end to end; TCSP work run as a distinct, resourced business line.',
        'Officers: IFSC-based, full-time; professional or postgraduate qualification in finance, law, commerce or a related field; the principal officer with five years’ post-qualification financial-services experience. A compliance officer appointed under another law may be redesignated if qualified.'
      ] },
      { type: 'example', text: 'An aircraft lessor wants a separate IFSC SPV for each aircraft it leases. A TCSP incorporates the SPVs, provides their registered office, supplies a resident director and company secretary, and keeps their constitutional documents and director details on file for IFSCA inspection.' },
      { type: 'p', text: 'FATF Recommendation 22 treats trust and company service providers as “designated non-financial businesses and professions” because shell structures are a common laundering route. Hence the stress on records of beneficial owners and nominees.' }
    ]
  },
  {
    id: 'ifsca-07-t08', title: 'Foreign university framework at the IFSC',
    key: 'Under the IFSCA International Branch Campuses and Offshore Education Centres Regulations, 2022, a foreign university in the QS world top 500 (overall or subject) may open an International Branch Campus, and a reputed foreign educational institution an Offshore Education Centre, in GIFT IFSC for financial management, fintech and STEM courses; registration lasts five years and is renewable, and students must be protected if a course closes.',
    body: [
      { type: 'list', items: [
        'Permitted subjects (reg 4): financial management, fintech, science, technology, engineering and mathematics, including research and executive education.',
        'Eligibility (reg 5): foreign university in the top 500 of the latest QS World University Rankings (overall or subject); foreign educational institution reputed at home; financial capability; undertaking to provide infrastructure.',
        'Application (reg 6): with a governing-body resolution; details of infrastructure, faculty, fees, academic plan and funds for at least five years; alternative arrangements for students if courses stop; undertaking that degrees awarded in GIFT IFSC are recognised and equivalent at home; latest quality-assurance audit report.',
        'Procedure (reg 7): appraisal by GIFTCL’s Committee of Experts; in-principle approval with 180 days to set up; extension of up to 90 days by the Chairperson on an application at least seven days before expiry, beyond that only with Board approval; registration for five years, renewable for five years at a time; cancellation or refusal of renewal with reasons after a hearing.',
        'Non-permissible (reg 9): the campus must not act as a representative office promoting the parent’s programmes elsewhere.',
        'Students (reg 13): no closure or suspension of approved courses without IFSCA’s prior written approval; the parent must provide alternatives, including reallocation, if a course is disrupted.'
      ] },
      { type: 'p', text: 'Australia’s Deakin University and University of Wollongong opened the first foreign university campuses in India under this framework in GIFT City in 2024. Campuses outside GIFT IFSC come under the UGC (Setting up and Operation of Campuses of Foreign Higher Educational Institutions in India) Regulations, 2023 instead.' }
    ]
  },
  {
    id: 'ifsca-07-t09', title: 'IFSCA (KYC registration agency) regulations, 2025',
    key: 'Under the IFSCA (KYC Registration Agency) Regulations, 2025 a KRA must be an IFSC company (or a SEBI-registered KRA’s subsidiary or ring-fenced branch) that is a wholly owned subsidiary of a stock exchange, depository or regulated KRA, free of conflicts, with net worth of USD 1 million at all times, and a separate IFSC-based Principal Officer (ten years’ experience) and Compliance Officer (five years), who reports non-compliance directly to IFSCA.',
    body: [
      { type: 'list', items: [
        'Application (reg 3) with fees; legal form (reg 4) a company in the IFSC, or for a SEBI-registered KRA-type entity a wholly owned subsidiary or branch.',
        'Net worth (reg 5): at least USD 1 million at all times, earmarked and ring-fenced where the KRA is a branch.',
        'Eligible categories (reg 9): a wholly owned subsidiary of a stock exchange or depository regulated in India, the IFSC or abroad; a wholly owned subsidiary of a KRA-type entity regulated by SEBI or abroad; or a branch of a SEBI-regulated KRA-type entity. No conflict between the KRA role and other activities of the applicant or its group.',
        'Fit and proper (reg 6): as for TAS providers.',
        'Officers (reg 7): a Principal Officer and a separate Compliance Officer, both in the IFSC. Qualification: professional qualification (ICAI, ICSI, ICMAI or foreign equivalent), a postgraduate degree or one-year diploma in finance, law, accountancy, management, commerce, economics, capital markets, banking, insurance or actuarial science, CFA or FRM; any graduate with fifteen years in financial services; a law graduate may be Compliance Officer.',
        'Experience: Principal Officer ten years, Compliance Officer five years, in financial services. The Compliance Officer reports non-compliance to IFSCA immediately and independently.',
        'Process: 30 days to fix deficiencies; refusal with reasons after written submissions; withdrawal of registration after a hearing; changes in Principal Officer, Compliance Officer or KMP intimated within 15 days.'
      ] }
    ]
  },
  {
    id: 'ifsca-07-t10', title: 'Code of Conduct [Regulation 12]',
    key: 'A KRA must protect clients, keep KYC data confidential, give no investment advice, avoid false markets and UPSI leaks, and run automated validated systems; each regulated entity does the client’s first KYC, uploads it to the KRA within three working days, keeps the physical documents, downloads and verifies records for clients KYC’d elsewhere, updates changes, never uses KRA data for other purposes, and remains ultimately responsible for its clients’ KYC.',
    body: [
      { type: 'list', items: [
        'KRA conduct (reg 12): integrity and due diligence; disclose adverse regulatory or financial changes on its website; client confidentiality except where law requires; no unfair competition; timely grievance redressal; no misleading information or false statements to IFSCA; report proceedings against it; no investment advice in public media and no recommendations to clients; fit and proper staff; internal controls against theft and fraud; responsibility for employees; independence for the Compliance Officer; an internal code of conduct; no part in false markets, price rigging or passing UPSI; mail records; automated systems with validation; no manipulation of KYC data.',
        'Regulated entity duties (reg 25): initial KYC and due diligence; upload KYC with authentication and scanned documents within three working days; retain physical documents; for an existing KRA record, verify and download it; upload changes in KYC details; no use of KRA data for other purposes or sharing for gain, even with affiliates; enhanced KYC according to risk; system integration with the KRA.',
        'IFSCA may exempt classes of regulated entities; breaches lead to suspension or cancellation after a hearing (reg 31).'
      ] },
      { type: 'example', text: 'A US investor completes KYC with a GIFT City broker, which uploads the record to the KRA on day 2. A month later the investor opens an account with an IFSC fund manager. The fund manager downloads and verifies the KRA record instead of collecting documents again, but it still applies enhanced checks if the investor is high-risk, because responsibility for KYC stays with each regulated entity.' }
    ]
  }
];
LEARN.ifsca['ifsca-07'].cases = {};

/* ───────────── Chapter 8 · India International Bullion Exchange (IIBX) ───────────── */
LEARN.ifsca['ifsca-08'] = [
  {
    id: 'ifsca-08-t01', title: 'IFSCA (bullion market) regulations 2025',
    key: 'The IFSCA (Bullion Market) Regulations, 2025, made under the IFSCA Act with the SCRA and Depositories Act, govern bullion exchanges, bullion clearing corporations, bullion depositories and vault managers in the IFSC; IIBX, India’s first international bullion exchange in GIFT City, is the market infrastructure through which qualified jewellers, banks and global suppliers trade and import gold and silver.',
    body: [
      { type: 'list', items: [
        'Aim: a transparent, efficient and globally competitive bullion market in India’s IFSCs, with fair price discovery and stronger links to global precious-metal markets.',
        'Covers recognition, ownership, governance, net worth, clearing and settlement, vaulting, custody and consumer protection for each market institution.',
        'IIBX began trading on 29 July 2022; it is owned through a holding company by India’s market infrastructure institutions (NSE, BSE, MCX, NSDL and CDSL).',
        'Depository: India International Depository IFSC Ltd (IIDIL) holds bullion in electronic form as Bullion Depository Receipts (BDRs).',
        'The 2025 Regulations replace the IFSCA (Bullion Exchange) Regulations, 2020 and the separate bullion frameworks issued under them.'
      ] },
      { type: 'p', text: 'The module reports that IFSCA, by press release dated 25 March 2026, gave IIBX Qualifying Central Counterparty (QCCP) status to work as both bullion exchange and bullion clearing corporation. QCCP status lets banks dealing through IIBX hold lower capital against their exposures under Basel rules. Check the press release for the details.' }
    ]
  },
  {
    id: 'ifsca-08-t02', title: 'Role of india international bullion exchange (IIBX)',
    key: 'IIBX must protect consumers and regulate bullion contracts, run trading, surveillance and IT with business continuity and cyber resilience, register and supervise members, handle defaults, arbitration and grievances, clear and settle trades, publish its rules and market information, keep a consumer education and protection fund, and follow IOSCO and PFMI governance principles.',
    body: [
      { type: 'list', items: [
        'Consumer protection and market development: work with industry associations and global bodies for growth and transparency, and take measures IFSCA directs.',
        'Trading infrastructure: trading facilities, IT for core and critical functions, trade records and disclosure, business continuity and disaster recovery, cyber security.',
        'Regulatory functions: member registration, surveillance and investigation, risk management, compliance monitoring, enforcement, member defaults, admission of product issuers, arbitration and grievance redressal.',
        'Post-trade: clearing and settlement, accurate records, the same IT and resilience standards.',
        'Information: publish everything the regulations require, host all rules, bye-laws and guidance with amendments, and explain membership processes.',
        'Consumer education and protection fund: for education and to compensate consumers if bullion trading members default.',
        'Governance: IOSCO principles and the CPMI–IOSCO Principles for Financial Market Infrastructures.'
      ] }
    ]
  },
  {
    id: 'ifsca-08-t03', title: 'Market participants',
    key: 'Market participants are everyone the bullion ecosystem needs — trading and clearing members, qualified jewellers, banks, clearing corporations, vault managers, depositories, regulators and service providers — while “players” are the subset that trades directly (traders and brokers, qualified jewellers, bullion dealers, trading banks and market makers) and so drives liquidity and price discovery.',
    body: [
      { type: 'list', items: [
        'Trading members place orders; clearing members settle trades and meet financial obligations.',
        'Qualified jewellers buy (and import) bullion through the exchange after meeting net worth, GST and turnover tests.',
        'Banks act as settlement banks, liquidity providers or intermediaries and give credit lines.',
        'Clearing corporations guarantee settlement and manage counterparty risk.',
        'Vault managers keep bullion, verify purity and weight, and deliver.',
        'Depositories record ownership electronically, so title moves without moving metal.',
        'Regulators ensure compliance, monitor trading and prevent manipulation.',
        'Service providers: technology, cyber security, legal, audit and risk.'
      ] },
      { type: 'list', items: [
        'Players are market participants who trade directly: traders and brokers, qualified jewellers buying for manufacture, inventory or hedging, wholesale bullion dealers, banks trading for customers, and market makers quoting continuous bids and offers.',
        'They create liquidity, narrow bid-ask spreads, reduce arbitrage gaps and set real-time prices. All players are participants; not all participants are players.'
      ] }
    ]
  },
  {
    id: 'ifsca-08-t04', title: 'Prescribed norms for jeweller',
    key: 'A jeweller qualifies to import gold through IIBX if it deals in ITC(HS) Chapter 71 gold and jewellery goods, has filed all GST returns, earns at least 60% of turnover from those goods in each of the last three years and the current year (or 90% in the last full year and current year), and has net worth of ₹15 crore, each certified by a practising CS, CA or cost accountant; SEZ jewellery exporters need 35% turnover, ₹5 crore net worth and ₹5 crore of jewellery exports a year, and DGFT Advance Authorisation holders may also apply.',
    body: [
      { type: 'list', items: [
        'Business: dealing in goods under ITC(HS) 7106–7108, 7113, 7114 and 7118 (gold unwrought or semi-manufactured, jewellery, goldsmiths’ and silversmiths’ wares, coins other than gold coins).',
        'GST: all returns filed up to the month or quarter before applying.',
        'Turnover certificate: 60% of annual turnover in each of the last three financial years and the current year to date, or 90% in the previous full year and the current year to date, from those goods.',
        'Net worth: at least ₹15 crore on the latest audited (or audited, unaudited or reviewed interim) statements, certified by a practising professional. Net worth = paid-up capital + reserves from profits + securities premium ± profit and loss balance, less accumulated losses and unwritten-off deferred and miscellaneous expenditure; excludes revaluation, depreciation write-back and amalgamation reserves.',
        'SEZ units with jewellery export in their Letter of Approval: 35% of turnover from 7113, 7114 and 7118 goods; net worth ₹5 crore; export turnover of at least ₹5 crore in 7113 goods in each of the last three years.',
        'Holders of a valid DGFT Advance Authorisation may apply through IIBX to be notified as qualified jewellers.',
        'Continuing: net worth maintained at all times and reviewed by IIBX half-yearly; SEZ units keep ₹5 crore of jewellery exports each year; all criteria met throughout; fit and proper at all times.'
      ] },
      { type: 'p', text: 'The module lists the codes as 7106–7108 in one place and as 7106 and 7108 (omitting 7107) in the certificate wording. Heading 7107 covers base metals clad with silver, so the certificate list is probably the operative one. Check the current IFSCA circular.' },
      { type: 'example', text: 'A jeweller’s turnover was ₹200 crore, ₹240 crore and ₹260 crore in the last three years, of which gold and jewellery goods were ₹130 crore, ₹150 crore and ₹170 crore. Those are 65%, 62.5% and 65.4%, so it meets the 60% test, provided the current year to date is also at least 60% and its net worth is ₹15 crore or more.' }
    ]
  },
  {
    id: 'ifsca-08-t05', title: 'Fit and Proper criteria',
    key: 'Qualified jewellers must stay fit and proper under the Bullion Market Regulations; IIBX verifies their dealings through the GST portal as part of KYC and onboards them under its SOPs as a client of a bullion trading member, as a trading member through an IFSC branch or subsidiary, or, without an IFSC presence, as a limited-purpose trading member trading only on its own account; IIBX reports their transactions and imports to IFSCA monthly.',
    body: [
      { type: 'list', items: [
        'Fit and proper: integrity, reputation and honesty; disqualifications include conviction for moral turpitude, economic or securities offences; winding-up order; undischarged insolvency of the person or its whole-time directors or managing partners; debarment from the securities or bullion market, until three years after it ends; other orders bearing on the bullion market, for three years; pending recovery by a financial regulator; unsound mind; financial unsoundness or wilful default; fugitive economic offender.',
        'Onboarding: IIBX checks “dealing in goods and services” on the GST portal; SOPs set out the KYC steps.',
        'Client: register with a bullion trading member.',
        'Trading member: set up a branch or subsidiary in the IFSC and apply under the Regulations and IIBX rules.',
        'Limited-purpose trading member: an Indian jeweller without IFSC presence may trade only proprietarily; no clients.',
        'IIBX reports monthly to IFSCA on qualified jewellers’ trades: products, quantity, value and gold imported.'
      ] },
      { type: 'draft', title: 'Certificate of turnover and net worth for notification as a Qualified Jeweller', lines: [
        '^{{NAME OF PRACTISING COMPANY SECRETARY}}',
        '^Company Secretary in Practice, Membership No. {{number}}, C.P. No. {{number}}',
        '^CERTIFICATE',
        'To,',
        'India International Bullion Exchange IFSC Limited',
        'GIFT City, Gandhinagar, Gujarat',
        'At the request of {{name of applicant}}, GSTIN {{GSTIN}}, having its registered office at {{address}}, I have examined its audited financial statements, GST returns and books of account for the financial years {{20XX-XX, 20XX-XX and 20XX-XX}} and for the current financial year up to {{date}}.',
        'On the basis of that examination and the information and explanations given to me, I certify that:',
        '1. [[the applicant has filed all GST returns due up to the {{month/quarter}} preceding the date of this application]];',
        '2. [[the turnover from dealing in goods falling under ITC(HS) codes 7106, 7108, 7113, 7114 and 7118 of Chapter 71 was at least sixty per cent of its annual turnover in each of the said years and in the current year to date]], as follows:',
        '|Financial year|Total turnover (₹ crore)|Turnover in specified goods (₹ crore)|Percentage',
        '|{{year}}|{{amount}}|{{amount}}|{{%}}',
        '|{{year}}|{{amount}}|{{amount}}|{{%}}',
        '|{{year}}|{{amount}}|{{amount}}|{{%}}',
        '|{{current year to date}}|{{amount}}|{{amount}}|{{%}}',
        '3. [[the net worth of the applicant, computed as required by the Authority and excluding reserves created out of revaluation of assets, write-back of depreciation and amalgamation, was ₹{{amount}} crore as on {{date}}]], which is not less than ₹15 crore.',
        'This certificate is issued for submission to the India International Bullion Exchange for notification of the applicant as a Qualified Jeweller and may not be used for any other purpose.',
        'Place: {{place}}',
        'Date: {{date}}',
        '>{{signature}}',
        '>{{name}}',
        '>UDIN: {{UDIN}}'
      ] }
    ]
  },
  {
    id: 'ifsca-08-t06', title: 'Qualified supplier process flow',
    key: 'A foreign company, LLC or LLP may supply bullion to IIBX as a QS-Client of a trading member (buying and selling) or as a QS-Limited Purpose Trading Member that only sells directly; a QS-LPTM needs five years in the precious-metals supply business, USD 10 million of net worth and five years’ membership of LBMA, COMEX, SGEI, DMCC or Borsa Istanbul, and its bars, once lodged in an IIDIL-linked IFSCA-registered vault, become BDRs it can sell on IIBX.',
    body: [
      { type: 'list', items: [
        'QS-Client: opens a client account with a bullion trading member, supplies bullion and trades BDRs, both buy and sell; onboarding per IIBX and IIDIL processes.',
        'QS-LPTM eligibility: five years supplying precious metals; net worth of USD 10 million on the latest audited statements; cumulative and continuous five-year membership of LBMA, CME (COMEX), Shanghai Gold Exchange International, DMCC, Borsa Istanbul or another specified body; interest-free security deposit as IIBX specifies.',
        'Onboarding: common IIBX–IIDIL application form with fees; SOP by IIBX and IIDIL; IIDIL due diligence for the BDR account; IFSCA KYC/AML/CFT rules apply.',
        'Participation: direct access to the trading system; clearing through a clearing member; IIBX runs live surveillance of all participants; IIBX code of conduct.'
      ] },
      { type: 'h', text: 'From bar to BDR and back' },
      { type: 'list', items: [
        'Bullion brought after customs clearance into an IIDIL-empanelled vault of an IFSCA-registered vault manager in GIFT IFSC or another SEZ, in physically segregated space.',
        'The QS-LPTM informs IIDIL and the vault manager; bars must meet IIBX good-delivery standards.',
        'The vault manager sends IIDIL: beneficial owner, vault, refiner, bar serial numbers, purity (e.g. 995, 999, 999.9 parts per 1000) and weight.',
        'IIDIL creates BDRs in electronic form and tracks the beneficial owner until extinguishment.',
        'The QS-LPTM may only sell BDRs for bullion it brought (and cancel or modify sell orders); trades settle through its clearing member; daily statements go to beneficial owners.',
        'To take metal out unsold, the QS-LPTM surrenders BDRs; IIDIL extinguishes them and the bars are rematerialised and removed from the vault.'
      ] },
      { type: 'example', text: 'A Swiss refinery that is an LBMA member lodges 100 one-kilogram 999.9 bars in a GIFT City vault. IIDIL creates 100 BDRs in its account. It sells 60 on IIBX to a bank buying for an Indian qualified jeweller; the buyer takes delivery and pays import duty when the gold leaves the IFSC for India. The refinery later surrenders the other 40 BDRs and ships those bars to Dubai.' }
    ]
  },
  {
    id: 'ifsca-08-t07', title: 'Eco system',
    key: 'IIBX sits at the centre of an ecosystem in which the bullion clearing corporation acts as central counterparty, vault managers store and assay metal, the bullion depository records ownership as BDRs, qualified suppliers bring global bullion, qualified jewellers and special category client banks buy it for India, members provide access, assayers and refiners guarantee quality, and IFSCA regulates the whole chain.',
    body: [
      { type: 'list', items: [
        'Bullion exchange: regulated platform for gold and silver, international-standard price discovery, rules and membership, spot trading with physical delivery.',
        'Bullion clearing corporation: central counterparty to every trade, guarantees settlement of funds and bullion, manages risk through margins and collateral.',
        'Vault managers: receive bullion from suppliers, store it in high-security IFSC vaults, check purity through accredited assayers, deliver after trades, keep audit trails.',
        'Bullion depository: electronic ownership records, transfer without movement, integrated with clearing and vaults.',
        'Qualified suppliers: bullion banks, international refiners, global traders and IFSC-based suppliers bringing LBMA-standard metal.',
        'Qualified jewellers: buy bullion for manufacture and export.',
        'Trading members, clearing members, trading-cum-clearing members and professional clearing members.',
        'Special category client (SCC) banks: domestic and foreign banks permitted to import bullion through IIBX for distribution.',
        'Assayers and refineries; IFSCA; technology providers; transport, security, insurance, audit, data and payment services.'
      ] },
      { type: 'p', text: 'Imports of gold into India under the tariff-rate quota of the India–UAE Comprehensive Economic Partnership Agreement are routed through IIBX, which made the exchange the channel for concessional UAE gold from 2023. Check the current DGFT notification for the quota and eligible importers.' }
    ]
  },
  {
    id: 'ifsca-08-t08', title: 'Recognition of Bullion Exchange',
    key: 'IFSCA recognises a bullion exchange under s.4 of the SCRA if it is a demutualised company limited by shares with fit and proper directors and shareholders, the required ownership, governance and net worth, and the capability to run screen-based trading, real-time surveillance, BDR listing, member connectivity, grievance and arbitration mechanisms, real-time data to at least two information vendors and a disaster recovery site; renewal follows the same rules and withdrawal follows s.5 SCRA after a hearing.',
    body: [
      { type: 'list', items: [
        'Application with fee, memorandum, articles, bye-laws and other documents for regulating bullion contracts.',
        'Basic conditions: company limited by shares; demutualised; fit and proper applicant, directors and shareholders; ownership and governance norms; net worth; financial capacity, expertise and infrastructure.',
        'Operational conditions: infrastructure for orderly trading; online screen-based trading; real-time surveillance of positions, prices and volumes; infrastructure to list BDRs; a network of trading members and the means to admit and regulate them; connectivity with members and the clearing corporation; grievance redressal and arbitration; real-time dissemination of trades and quotes to at least two information vending networks; business continuity plan and DR site; experienced staff.',
        'Grant under s.4 SCRA with any additional conditions; renewal on the same provisions; withdrawal under s.5 SCRA after a hearing.',
        'From the start of operations the exchange must clear and settle through a bullion clearing corporation.'
      ] },
      { type: 'h', text: 'Measures an exchange may adopt' },
      { type: 'list', items: [
        'Regulating bullion contracts and the working of trading members and other intermediaries.',
        'Good-delivery standards; quality, quantity and verification standards; vaulting and transport standards with the depository.',
        'Prohibiting fraudulent and unfair practices; consumer education and intermediary training.',
        'Information calls, inspections, inquiries and audits of members; fees.',
        'Contracts between members, or with consumers, must be in writing and are enforced under the exchange’s rules and bye-laws.'
      ] }
    ]
  },
  {
    id: 'ifsca-08-t09', title: 'Net Worth of Bullion Exchange',
    key: 'A bullion exchange needs net worth of USD 10 million at all times (more if IFSCA says), may pay no dividends until it has it, and files an auditor’s net-worth certificate by 30 September each year; it must be at least 26% owned by a recognised bullion or stock exchange, or at least 51% by a joint venture of market infrastructure institutions, and no other person may hold more than 25%, alone or with persons acting in concert.',
    body: [
      { type: 'list', items: [
        'Net worth: minimum USD 10 million at all times; higher if IFSCA specifies as a risk measure; no profit distribution until achieved; audited certificate by the statutory auditor by 30 September for the previous financial year.',
        'Anchor shareholder: a bullion or stock exchange recognised in India or abroad with at least 26% of paid-up equity; or',
        'a joint venture of market infrastructure institutions recognised in India, an IFSC or abroad holding at least 51%.',
        'Everyone else: at most 25%, directly or indirectly, individually or with persons acting in concert.'
      ] },
      { type: 'example', text: 'A joint venture of five Indian MIIs holds 60% of a bullion exchange. A Dubai commodity exchange wants 30%. It is not the 26% anchor (the JV already meets the 51% route) and as “any other person” it may hold only 25%, so it must cut its stake to 25%.' }
    ]
  },
  {
    id: 'ifsca-08-t10', title: 'Governance of Bullion Exchange',
    key: 'The governing board, following IOSCO and PFMI norms, has non-independent directors (including the MD and any employee directors) and at least as many public interest directors, one of whom is elected chair with IFSCA’s approval and has a casting vote; no trading or clearing member or its associates in any IFSC may sit on it, and both quorum and valid voting need public interest directors at least equal to non-independent directors.',
    body: [
      { type: 'list', items: [
        'Members: non-independent directors, public interest directors and the managing director (counted as non-independent); employees may also be directors, as non-independent directors.',
        'Public interest directors must be at least equal in number to non-independent directors.',
        'Chairperson elected by the board from the public interest directors, with IFSCA’s prior approval; casting vote on a tie.',
        'Bar: no trading member, clearing member, or their associates and agents in an IFSC, whichever exchange they belong to. A person is a trading member if a director of a trading-member entity or if associates are trading members, except directors on boards of public financial institutions or scheduled commercial banks and independent directors of their majority-owned associates.',
        'The exchange must keep checking that no director becomes associated with a trading member.',
        'Quorum: public interest directors present at least equal to non-independent directors.',
        'Voting: a decision is valid only if public interest directors voting are at least equal to non-independent directors voting.',
        'Expertise on the board: bullion and securities markets, finance and accounts, law and regulation, technology, risk management and administration; at least one public interest director qualified in each of bullion markets, securities markets, finance and accountancy, law and regulation, and technology.'
      ] }
    ]
  },
  {
    id: 'ifsca-08-t11', title: 'Appointment of Key Officers in a Bullion Exchange and Bullion Clearing Corporation',
    key: 'A bullion exchange appoints a Compliance Officer (immediate independent reporting of breaches and quarterly reports within 45 days), a Chief Risk Officer (half-yearly risk reports within 90 days), a Chief Legal Officer unless an MII parent provides legal support, and a CISO separate from the CTO reporting to the MD or CEO; it must run a consumer protection fund, use profits only as IFSCA allows, give fair and equal access, and have a data-sharing policy and membership bye-laws.',
    body: [
      { type: 'list', items: [
        'Compliance Officer: monitors compliance with the Act, rules, regulations and directions; handles customer grievances; reports non-compliance to IFSCA immediately and independently; quarterly compliance report within 45 days of quarter end.',
        'Chief Risk Officer: identifies, monitors and mitigates risks; oversees the risk framework; half-yearly risk report within 90 days of each half-year.',
        'Chief Legal Officer: required unless the exchange is a subsidiary or JV of MIIs that gives it legal support; IFSCA may require one for large exchanges. Duties: drafting and vetting bye-laws and amendments, vetting cross-border arrangements, other legal tasks.',
        'CISO: separate from the CTO; oversees cyber security; reports directly to the MD or CEO.'
      ] },
      { type: 'list', items: [
        'Consumer education and protection fund for education and compensation on trading-member defaults.',
        'Profits and investments per IFSCA norms; no other fund deployment without approval, except treasury investments under a board-approved policy; unrelated activities only through a separate entity with approval.',
        'Equal, unrestricted, transparent and fair access, with no bias towards associates.',
        'Data-sharing policy: means and types of sharing, escalation matrix, a digital log of what is shared with whom and why, technology-based monitoring and audits, and individual accountability for breaches.',
        'Membership bye-laws: organisation form and staff qualifications, financial ratios and net worth by category, disqualifications, application processing, conflicts of interest and conduct.'
      ] }
    ]
  }
];
LEARN.ifsca['ifsca-08'].cases = {};

/* ───────────── Chapter 9 · Overview of FinTech and Service Providers in IFSC ───────────── */
LEARN.ifsca['ifsca-09'] = [
  {
    id: 'ifsca-09-t01', title: 'Legal structure and pre-requisites for FinTech in GIFT IFSC',
    key: 'A FinTech entity must have an identifiable presence in the IFSC (a company, or a branch or subsidiary of an Indian or foreign entity) and must show it is from a FATF-compliant jurisdiction, offers a genuinely innovative solution linked to IFSCA-regulated services, is technically ready, manages risk, has fit and proper management, can comply with IFSCA rules, works in foreign currency, and can scale beyond testing.',
    body: [
      { type: 'list', items: [
        'Form: a company incorporated in the IFSC; a branch of an Indian or foreign entity; a subsidiary of an Indian or foreign company; or other approved forms for technology and ancillary providers.',
        'Eligibility: Indian or foreign entity from a FATF-compliant jurisdiction, offering fintech solutions for IFSCA-regulated products and able to meet compliance and reporting duties.',
        'Innovation: a unique solution adding value to the IFSC, a business model tied to regulated services, and clear difference from existing services.',
        'Readiness: some prior testing or proof of concept, technical readiness, clear test objectives, adequate technology, people and money.',
        'Risk: no threat to financial stability, consumers or market integrity; safeguards for operational, cyber and technology risks and for failures during testing.',
        'People: promoters and key managers fit and proper — integrity, financial soundness, clean regulatory record, competence.',
        'Compliance capability: IFSCA rules, reporting, data protection, AML/CFT and sector rules (payments, capital markets, insurance, funds).',
        'Currency: business in freely convertible foreign currency; INR only for administrative expenses or as permitted.',
        'Scale: ability to deploy widely, a transition and exit plan from the sandbox, and a business roadmap.'
      ] }
    ]
  },
  {
    id: 'ifsca-09-t02', title: 'FinTech/TechFin entities — who can apply',
    key: 'Under IFSCA’s Framework for FinTech Entities (27 April 2022), a FinTech creates new financial business models, processes or products and a TechFin supplies technology that supports financial institutions without being one; Indian applicants may be DPIIT fintech start-ups, Indian companies or LLPs, their IFSC branches or entities in the RBI, SEBI, IRDAI or PFRDA ecosystem, foreign applicants must avoid FATF call-for-action jurisdictions, and full authorisation needs revenue in one of the last three years.',
    body: [
      { type: 'list', items: [
        'FinTech: financial-technology solutions that result in new business models, processes, applications or products in IFSCA-regulated financial services.',
        'TechFin: advanced or emerging technology that aids financial products, institutions or services (e.g. technology vendors, infrastructure providers) without itself being a financial institution.',
        'Indian applicants: DPIIT-registered fintech start-up; company or LLP incorporated in India; IFSC branch of an Indian company or LLP; entity working in the ecosystem regulated by RBI, SEBI, IRDAI or PFRDA.',
        'Foreign applicants: from any jurisdiction not on the FATF “call for action” (black) list, doing a permissible activity.',
        'Full authorisation (as opposed to sandbox use) requires a revenue-earning record in at least one of the last three financial years.',
        'Grant: authorisation as a FinTech Entity on condition that it incorporates an entity, or sets up a branch or subsidiary, in the IFSC; deficiencies get 30 days, then refusal.'
      ] },
      { type: 'p', text: 'TechFin providers now register under the IFSCA (TechFin and Ancillary Services) Regulations, 2025 (Chapter 7). The sandbox framework asks applicants to consider those Regulations first, so the FE Framework is mainly the route for fintechs that need authorisation or sandbox testing.' }
    ]
  },
  {
    id: 'ifsca-09-t03', title: 'Permissible activities for FinTech entities under FE framework',
    key: 'The FE Framework lists fintech areas by sector: banking (remittances and payments, digital lending, BNPL, crowd lending, neo-banks, open banking), capital markets and fund management (crowdfunding, personal finance, wealth tech, robo-advice, sustainable finance, alternative trading platforms) and insurance (insurtech, underwriting and claims technology, global health cover, commercial and cyber insurance, open and embedded insurance, inter-insurer settlement platforms).',
    body: [
      { type: 'list', items: [
        'Banking: remittance and payments; digital lending; buy now pay later; crowd lending; digital banks (neo or challenger banks); open banking.',
        'Capital markets and funds: crowdfunding; personal finance; wealth tech; robo-advisory; sustainable finance; alternative trading platforms.',
        'Insurance: insurtech; technology across the insurance life cycle (underwriting, claims for life and health); digital global health cover; commercial insurance innovation; digital settlement of balances between insurers; open insurance; embedded insurance; cyber insurance.',
        'Any other technology-led activity across services IFSCA regulates.'
      ] },
      { type: 'example', text: 'A Bengaluru start-up has built a robo-advisory app for non-resident Indians that builds portfolios of IFSC-listed ETFs. Robo-advisory is a permissible capital-markets activity. If it has earned revenue in one of the last three years it can seek full authorisation; if not, it can start with a regulatory sandbox.' }
    ]
  },
  {
    id: 'ifsca-09-t04', title: 'Sandbox process – general conditions',
    key: 'A FinTech Sandbox Entity gets a Limited Use Authorisation to test in the FinTech Regulatory Sandbox (live, limited real customers, possible regulatory relaxations), the FinTech Innovation Sandbox (off-market, with data from IFSC institutions), the Inter-Operable Regulatory Sandbox (hybrid products under several regulators) or a FinTech Bridge with an overseas regulator; it files a preliminary application on SWIT (decided in 30 days), then a final application with fee, gets in-principle approval within 60 days and must meet its conditions, often including a testing partner, within 30 days.',
    body: [
      { type: 'list', items: [
        'Eligibility: innovative technology in a core product, business, distribution or method for services IFSCA regulates or may regulate, or that aids them; potential to improve services significantly and a genuine need to test.',
        'Indian applicants: company, LLP or partnership firm; IFSC branch of one; DPIIT fintech start-up; entity regulated by a domestic financial regulator; or individuals affiliated with recognised research or academic institutions, incubators or accelerators.',
        'Foreign applicants: from a jurisdiction not on the FATF call-for-action list; a legal person or affiliated individuals.',
        'Proposal: benefits to users or the ecosystem and risk-management strategies; check first whether the TAS Regulations, 2025 fit the product.',
        'Process: preliminary application via SWIT, examined within 30 days; on acceptance, final application with fee; relaxations sought must be stated with documents (IFSCA may grant, refuse or modify).',
        'In-principle approval within 60 days of the final application; conditions met within 30 days unless extended; one condition may be at least one testing partner; failure can lead to revocation after written submissions.',
        'Limited Use Authorisation at IFSCA’s discretion, with boundary conditions.',
        'Entities holding limited use authorisations under the 2022 framework continue under it until those authorisations expire.'
      ] }
    ]
  },
  {
    id: 'ifsca-09-t05', title: 'Testing Stage',
    key: 'Testing lasts up to 12 months, extendable by six, within boundary conditions; users must receive written risk disclosures and compensation terms and consent in writing (except in the innovation sandbox), material changes need prior approval, the authorisation and any relaxations lapse at the end of testing, early exit needs IFSCA’s permission, and revocation for false information, risk failures, insolvency, security breaches or non-compliance requires notice and written submissions, after which the entity runs its exit plan and reports within 30 days.',
    body: [
      { type: 'list', items: [
        'Testing stage: operate within boundary conditions; disclose to users what is being tested and its key risks; obtain acknowledgment before onboarding; disclose compensation for losses and obtain express written consent (not for the innovation sandbox).',
        'Duration: up to 12 months, extendable by six months on a written request.',
        'Material changes: prior written approval.',
        'Exit: the limited use authorisation and exemptions expire at the end of testing; early exit only with permission and reasons; obligations to users settled first.',
        'Revocation grounds: wrong or incomplete information at application; no risk mitigation; false reports; legal breaches affecting operations; reputational damage affecting users; insolvency or liquidation order against it or its parent; compromising digital security; business detrimental to users; recurring disruptions or frauds from unfixed defects; ignoring directions; non-compliance.',
        'Procedure: prior notice and written submissions; interim suspension without notice where public interest needs it.',
        'After revocation: implement exit plan and stop use; notify users of exit and grievance rights; meet obligations; dispose of confidential and personal data collected; report actions to IFSCA within 30 days; follow directions.'
      ] }
    ]
  },
  {
    id: 'ifsca-09-t06', title: 'Types of sandbox',
    key: 'In the FinTech Regulatory Sandbox an entity may test remotely but must be physically present in the IFSC if it holds customer funds needing an IBU account; in the Innovation Sandbox it can test remotely with no IFSC presence; in the Inter-Operable Regulatory Sandbox IFSCA is principal regulator for hybrid products also under domestic regulators, which act as associate regulators; and FinTech Bridges run under IFSCA’s agreements with overseas regulators.',
    body: [
      { type: 'list', items: [
        'FRS: live testing with real customers; remote testing allowed, but physical presence in the IFSC is needed where testing involves holding customer funds in an IFSC Banking Unit account or IFSCA so directs.',
        'FIS: testing in isolation from the live market using market data from IFSC institutions; remote, no physical presence needed.',
        'IoRS: for domestic fintechs going global and foreign fintechs entering India whose product falls under IFSCA and one or more domestic regulators. IFSCA is principal regulator and the others associate regulators; applications come through the IoRS co-ordination group (under the Inter-Regulatory Technical Group on FinTech) and go through the FRS screening; after exit, the entity seeks authorisation from IFSCA and/or the associate regulators.',
        'Overseas Regulatory Referral / FinTech Bridge: governed by IFSCA’s MoUs or FinTech Co-operation Agreements with overseas regulators, helping sandbox entities enter each other’s markets.'
      ] },
      { type: 'p', text: 'IFSCA has signed FinTech Bridge or co-operation arrangements with regulators such as the Monetary Authority of Singapore and the UK’s Financial Conduct Authority; check the IFSCA website for the current list.' }
    ]
  },
  {
    id: 'ifsca-09-t07', title: 'IFSCA FinTech incentive scheme, 2022',
    key: 'The FinTech Incentive Scheme, 2022 gives grants to Indian and foreign fintechs entering or growing through the IFSC: start-up up to ₹15 lakh, proof of concept up to ₹50 lakh, sandbox up to ₹30 lakh, green fintech up to ₹75 lakh, accelerator up to ₹10 lakh and listing support up to ₹15 lakh, paid on reimbursement against milestones; recipients must operate from the IFSC, set up there after the programme, not use the solution elsewhere for three years, and refund with 8% simple interest on breach.',
    body: [
      { type: 'list', items: [
        'Open to: domestic fintechs going overseas or listing on IFSC exchanges; foreign fintechs entering the IFSC or India through the IoRS; domestic fintechs extending to the IFSC by authorisation, registration or sandbox.',
        'Indian applicants: DPIIT fintech start-up; Indian company or LLP; IFSC branch; resident citizen individual; entity in the RBI, SEBI, IRDAI or PFRDA ecosystem. Foreign: non-resident individual or entity from a FATF-compliant country; a foreign body corporate must be more than 51% held by non-resident individuals.',
        'Technology must be core to the product or model; no earlier Central or State grant for the same scope (prize money and founder allowances do not count); separate proposals for separate projects.'
      ] },
      { type: 'list', items: [
        'Start-up grant: up to ₹15 lakh to turn an idea into a minimum viable product.',
        'Proof-of-concept grant: up to ₹50 lakh for a PoC in India or abroad.',
        'Sandbox grant: up to ₹30 lakh for sandbox experiments.',
        'Green FinTech grant: up to ₹75 lakh for sustainable and ESG-linked finance solutions.',
        'Accelerator grant: up to ₹10 lakh for accelerators in the IFSC.',
        'Listing support grant: up to ₹15 lakh for domestic fintechs listing on IFSC exchanges (road shows, travel, listing costs).'
      ] },
      { type: 'list', items: [
        'Process: application with fee; due diligence (KYC-AML, disclosure, governance); Evaluation Committee recommendation; sanction letter and agreement; Internal Committee monitors milestones and end use.',
        'Conditions: an authorised representative; team operates from the IFSC during the sandbox or accelerator period; incorporate in the IFSC and seek authorisation after the programme; no implementation of the funded solution in another jurisdiction for three years; refund with 8% simple interest on breach.',
        'Disbursement: on reimbursement against milestones and documents, normally within 30 working days; advances only in exceptional cases.'
      ] },
      { type: 'example', text: 'A fintech receives a ₹40 lakh proof-of-concept grant and two years later launches the solution from Singapore instead of GIFT City. That breaks the three-year condition, so it must refund ₹40 lakh with 8% simple interest: for two years, ₹6.4 lakh, a total of ₹46.4 lakh.' }
    ]
  },
  {
    id: 'ifsca-09-t08', title: 'Ancillary service providers – framework at glance',
    key: 'IFSCA’s 2021 framework for ancillary services let IFSC entities and branches or subsidiaries of Indian or foreign firms provide legal, compliance and secretarial; audit, accounting, book-keeping and tax; professional and management consulting; and administration, asset-management support and trusteeship services to IFSC units, foreign financial firms and Indian firms setting up in the IFSC or abroad, for foreign currency, with annual statements and compliance confirmations to IFSCA.',
    body: [
      { type: 'list', items: [
        'Legal: opinions, drafting including pleadings, representation before IFSCA or its regulated entities, non-judicial research and post-litigation work; preparation and certification of documents; other legal advice including escrow and settlement services.',
        'Compliance and secretarial: advice and assistance for legal compliance; secretarial services under any law, Indian or foreign.',
        'Accounting and audit: financial audit; review (lower assurance than audit); compilation (no assurance), including bundled tax returns; attestations, valuations, pro forma statements; book-keeping; tax planning, preparation, review and representation.',
        'Professional and management consulting: advice to IFSC entities, foreign entities on India or IFSC business, and Indian entities on business abroad or in the IFSC; general, financial and marketing management consulting.',
        'Administration (safeguarding and administering financial assets of others), asset-management support to AMCs and physical-asset maintenance, and trusteeship (debentures, bonds, private trusts, ECBs, facility and escrow agency, safe keeping).',
        'Recipients: IFSC entities; foreign financial firms for IFSC or related overseas work; Indian entities setting up in the IFSC or abroad, if paid in foreign currency.',
        'Operations: foreign currency only, with an INR account for admin expenses; books in the declared currency; annual financial statements, compliance confirmation and material regulatory actions reported, in USD; action after written submissions.'
      ] },
      { type: 'p', text: 'This 2021 circular has been overtaken: BATF services now need registration under the BATF Regulations, 2024, and other ancillary services under the TechFin and Ancillary Services Regulations, 2025 (Chapter 7). Note that audit was an ancillary service under the 2021 framework but is excluded from “accounting services” under the BATF Regulations.' }
    ]
  },
  {
    id: 'ifsca-09-t09', title: 'Payment services providers – process flow for authorisation',
    key: 'A PSP authorisation under the Payment Services Regulations, 2024 runs from application with fee by an IFSC-incorporated company, through net worth and fit and proper checks and an evaluation of experience, infrastructure, past refusals and user protection, to in-principle approval and a certificate (target six months); refusal follows 30 days to cure and a hearing, and a fresh application may be made six months after refusal or withdrawal.',
    body: [
      { type: 'list', items: [
        'Evaluation covers: relevant persons’ experience, including authorisation for similar services elsewhere; office, equipment, communications and staff; net worth and financial soundness; fit and proper status; earlier refusals of the applicant or group by IFSCA; pending IFSCA proceedings; protection of payment service users and fair terms.',
        'In-principle approval with conditions, then a Certificate of Authorisation; nodal bank (IBU or IBC); security deposit if required; material changes reported (net worth and duties: Chapter 6).',
        'Refusal: deficiencies notified, 30 days to fix, hearing, refusal; fresh application after six months.'
      ] },
      { type: 'h', text: 'Business opportunities named in the module' },
      { type: 'list', items: [
        'Cross-border remittances for the diaspora and trade; merchant acquiring and payment gateways; multi-currency e-money wallets; non-bank payment accounts; escrow for e-commerce, trade and investment.',
        'Payment initiation and account information services; payment switching and routing; clearing and settlement systems; FX-linked payments; DLT rails, tokenised transfers, fraud analytics and RegTech.'
      ] },
      { type: 'p', text: 'Only the five services in the Regulations (account issuance, e-money issuance, escrow, cross-border money transfer and merchant acquisition) can be authorised for a PSP. Payment initiation and account information services, switching and clearing are possible future areas: clearing and settlement systems need separate authorisation under the IFSCA (Payment and Settlement Systems) Regulations, 2024.' }
    ]
  },
  {
    id: 'ifsca-09-t10', title: 'Global in house centre (GIC) – GIC in IFSC',
    key: 'Under the IFSCA (Global In-House Centres) Regulations, 2025 a financial institution group (or a third party it authorises) may register a GIC unit in the IFSC as a company, LLP or branch to serve its non-resident group entities outside FATF call-for-action jurisdictions, with Indian group entities capped at 10% of revenue; it may not be formed by moving existing contracts from India, needs IFSC-based full-time principal and compliance officers, works in a specified foreign currency and reports in USD.',
    body: [
      { type: 'list', items: [
        'GIC: services relating to financial products and services delivered by a GIC unit to its financial institution group (banks, NBFCs, intermediaries, insurers, reinsurers, brokers, funds, exchanges, clearing corporations, depositories, custodians and the like).',
        'Operating models: captive centre, build-operate-transfer, joint venture, hybrid or other permitted models.',
        'Group: parent–subsidiary (Ind AS 110/AS 21), joint venture (Ind AS 28/AS 27), associate (Ind AS 28/AS 23), common brand, 20% or more equity or capital, network membership, or another permitted arrangement.',
        'Applicant: only a financial institution group entity, or a third-party provider with the group’s written prior authorisation; a branch’s parent must not be from a FATF call-for-action jurisdiction.',
        'Legal form: company or LLP in the IFSC, or branch of a company or LLP incorporated outside the IFSC; promoters and partners outside call-for-action jurisdictions.',
        'Clients: non-resident group entities outside call-for-action jurisdictions; Indian group entities only up to 10% of the unit’s revenue in a year; an overseas entity already serving Indian group entities may move that work to the IFSC with approval.',
        'No transfer of existing contracts or work arrangements from Indian group entities to set up the unit.',
        'Fit and proper, principal officer and compliance officer as under the TAS Regulations: full-time and based in the IFSC.',
        'Currency: operations and balance sheet in a specified foreign currency; INR account for administrative and statutory expenses; reporting in USD.'
      ] },
      { type: 'example', text: 'A UK bank’s GIC unit in GIFT City earns USD 20 million in a year, mostly from processing trades for its London and Hong Kong entities. Its work for the bank’s Indian branch may earn no more than USD 2 million (10%).' },
      { type: 'p', text: 'The module says supervisory staff of up to 20% may be relocated from a domestic unit to the IFSC GIC with prior approval. Check this against the 2025 Regulations, which bar transferring existing work arrangements from Indian group entities.' }
    ]
  }
];
LEARN.ifsca['ifsca-09'].cases = {};

/* ───────────── Chapter 10 · Capital Market Intermediaries ───────────── */
LEARN.ifsca['ifsca-10'] = [
  {
    id: 'ifsca-10-t01', title: 'Overview of IFSCA (capital market intermediaries) regulations, 2025',
    key: 'The IFSCA (Capital Market Intermediaries) Regulations, 2025 bring eleven kinds of intermediary under one registration framework — broker-dealers, clearing members, credit rating agencies, custodians, debenture trustees, depository participants, distributors, ESG ratings and data products providers, investment advisers, investment bankers and the newly added research entities — dropping account aggregators, with a unified registration for units doing several activities.',
    body: [
      { type: 'list', items: [
        'Broker-dealers: trading access to IFSC exchanges and order execution.',
        'Clearing members: clearing and settlement, margins and guarantees.',
        'Credit rating agencies: ratings of instruments, issuers and sovereigns.',
        'Custodians: safekeeping, settlement, corporate actions and reporting.',
        'Debenture trustees: protect debenture holders and monitor issuers.',
        'Depository participants: demat accounts linking investors to the depository, daily reconciliation.',
        'Distributors: sell funds, bonds and other products for issuers for fees or commission.',
        'ESG ratings and data products providers (ERDPPs): ESG scores and datasets.',
        'Investment advisers: advice, asset allocation and financial planning.',
        'Investment bankers: capital raising, IPOs and bond issues, underwriting, M&A advice.',
        'Research entities: research reports, buy/hold/sell recommendations, price targets, sector and macro research.'
      ] },
      { type: 'p', text: 'The 2025 Regulations replace the IFSCA (Capital Market Intermediaries) Regulations, 2021. Distributors and ERDPPs, earlier run under circulars, are now regulated categories; research entities are new; the account aggregator category is removed. All intermediaries share common duties on conduct, records, grievances, continuity, cyber security, risk and audit.' }
    ]
  },
  {
    id: 'ifsca-10-t02', title: 'Eligibility & Net Worth',
    key: 'A CMI may be a company, LLP or body corporate in the IFSC, or a branch whose net worth is kept and earmarked at the parent; minimum net worth is USD 1.5 million for a debenture trustee, USD 1 million for a custodian, USD 200,000 for a credit rating agency, USD 100,000 for an investment banker, USD 50,000 for a distributor and USD 25,000 for an investment adviser, research entity or ERDPP, while broker-dealers, clearing members and DPs follow their exchange, clearing corporation or depository; a multi-category entity keeps the highest figure.',
    body: [
      { type: 'list', items: [
        'Net worth: paid-up capital or capital contribution + reserves from profits + securities premium ± profit and loss, less accumulated losses and unwritten-off deferred and miscellaneous expenditure; excludes revaluation, depreciation write-back and amalgamation reserves.',
        'For broker-dealers, clearing members and investment bankers, net worth means liquid assets: cash and bank balances, fixed deposits, government securities and other specified instruments.',
        'Branch: net worth may be kept at the parent in its home jurisdiction, earmarked for the IFSC branch.',
        'Net worth is separate from and additional to requirements for other activities in or outside the IFSC.',
        'Several CMI categories: maintain the highest applicable requirement unless IFSCA specifies otherwise.'
      ] },
      { type: 'list', items: [
        'Broker-dealer: as specified by the recognised stock exchange.',
        'Clearing member: as specified by the recognised clearing corporation.',
        'Depository participant: as specified by the depository.',
        'Debenture trustee: USD 1.5 million.',
        'Custodian: USD 1 million.',
        'Credit rating agency: USD 200,000.',
        'Investment banker: USD 100,000.',
        'Distributor: USD 50,000.',
        'Investment adviser, research entity, ERDPP: USD 25,000 each.'
      ] },
      { type: 'example', text: 'A firm registers in the IFSC as an investment adviser, a distributor and a research entity. The requirements are USD 25,000, USD 50,000 and USD 25,000; it keeps the highest, USD 50,000, not the total of USD 100,000.' }
    ]
  },
  {
    id: 'ifsca-10-t03', title: 'Fit and Proper requirements [Regulation 8]',
    key: 'A CMI, its principal officer, directors or designated partners, key managerial personnel and controlling shareholders must be fit and proper at all times: of proven integrity, reputation and honesty, and free of convictions for moral turpitude, economic or securities offences, pending economic-offence charge sheets or framed charges, pending regulatory recovery, malfeasance orders, undischarged insolvency, debarment orders in force, other material orders within three years, unsound mind, wilful default and fugitive status.',
    body: [
      { type: 'list', items: [
        'Record of fairness and integrity: financial integrity, good reputation and character, honesty.',
        'Disqualifications (reg 8): conviction for moral turpitude, an economic offence or a securities-law offence; pending charge sheet by an Indian enforcement agency in an economic-offence matter; charges framed by a court in such a matter; pending recovery by a financial regulator; malfeasance order; undischarged insolvency; debarment from financial products or services, while in force; other orders with material bearing on the securities market, for three years (materiality decided by IFSCA); unsound mind; financial unsoundness or wilful default; fugitive economic offender; others specified.',
        'A person declared not fit and proper by a regulator cannot apply for registration until the test is met.'
      ] },
      { type: 'p', text: 'The test keeps dishonest or financially weak people out of positions of control, preventing fraud and misuse of client money and information.' }
    ]
  },
  {
    id: 'ifsca-10-t04', title: 'Appointment of Principal Officer, Compliance Officer and other human resources [Regulation 9]',
    key: 'Every CMI designates a Principal Officer and a separate Compliance Officer in the IFSC, each with a professional qualification (ICAI, ICSI, ICMAI or foreign equivalent), a postgraduate degree or one-year diploma in a relevant field, CFA or FRM (or any graduate with ten years in financial services; LLB for compliance officers; graduate plus CFP for principal officers of distributors, advisers and research entities); the principal officer needs three years’ financial-services experience and the compliance officer two.',
    body: [
      { type: 'list', items: [
        'Relevant fields: finance, law, accountancy, business management, commerce, economics, capital markets, banking, insurance, actuarial science, fintech, science, technology, engineering or mathematics; from Indian government-recognised or foreign institutions.',
        'Alternatives: any graduate with ten years in financial services; LLB for a compliance officer; for principal officers of distributors, investment advisers or research entities, any graduate with CFP certification from the Financial Planning Standards Board.',
        'Experience: principal officer three years in financial services (one year in ESG functions suffices for an ERDPP); compliance officer two years in financial services, or two years in a corporate compliance role.',
        'Staff certification courses as IFSCA specifies; manpower adequate to the business.',
        'The principal officer is responsible for overall operations and for other employees’ compliance.',
        'Multiple registrations: a separate principal officer for each, except that one person may cover broker-dealer, clearing member, DP, investment adviser, research entity, custodian and distributor registrations, or CRA and ERDPP together; a separate vertical head for distribution; one compliance officer may cover all activities.'
      ] },
      { type: 'p', text: 'The module expands ERDPP as “Environmental, Risk Disclosure, and Pricing Platform” in one place. In the Regulations ERDPP means ESG Ratings and Data Products Provider.' }
    ]
  },
  {
    id: 'ifsca-10-t05', title: 'General obligations and responsibilities [Chapter III]',
    key: 'Every CMI follows the code of conduct, keeps records electronically for eight years, reports material changes and changes in key officers within 15 days, redresses grievances, uses IFSCA’s dispute resolution mechanism, keeps an annually reviewed business continuity plan, cyber resilience and risk controls, obtains prior approval for a change in control (a branch only intimates within 15 days), pays fees, and files an annual compliance audit by a CA, CS or CMA by 30 September.',
    body: [
      { type: 'list', items: [
        'Records (reg 16): books, records and documents in electronically retrievable form for at least eight years.',
        'Information (reg 17): material changes affecting registration; change of principal officer, compliance officer or KMP within 15 days; periodic reports and returns.',
        'Grievances (reg 18) and disputes with clients (reg 19) under IFSCA’s mechanisms.',
        'Business continuity plan (reg 20): proportionate to the business, updated on material change, reviewed every year.',
        'Cyber security and cyber resilience framework (reg 21).',
        'Risk management and internal controls, including over outsourced work (reg 22).',
        'Change in control (reg 23): an IFSC-incorporated CMI needs IFSCA’s prior approval for any direct or indirect change; a branch intimates IFSCA (and its exchange or clearing corporation) within 15 days.',
        'Fees (reg 24): annual, turnover-based and others.',
        'Annual compliance audit (reg 25): by a member of ICAI, ICSI or ICMAI or a person authorised to audit abroad; report to IFSCA by 30 September; trading members, clearing members and DPs also send it to their exchange, clearing corporation or depository; additional audits as specified.'
      ] }
    ]
  },
  {
    id: 'ifsca-10-t06', title: 'Code of Conduct [Regulation 15]',
    key: 'The common code requires every CMI to put investors first and advise in their interest, act with integrity, diligence and independent judgment, avoid manipulation, false markets, rumours and collusion, keep client information confidential, disclose and manage conflicts, compete fairly without discriminating, never exaggerate, recommend only suitable products, maintain controls and an outsourcing policy, be truthful with the regulator, and make senior management answerable for compliance.',
    body: [
      { type: 'list', items: [
        'Investor first: protect investors and give the best possible advice for their needs.',
        'Integrity, fairness, professionalism, promptness and good faith.',
        'Due diligence and independent professional judgment.',
        'No manipulative, fraudulent or deceptive transactions or rumours; no false markets alone or with others.',
        'Client confidentiality except where law requires disclosure.',
        'Conflicts avoided, or disclosed and managed.',
        'No unfair competition; no discrimination between clients except on ethical and commercial grounds.',
        'No exaggerated or misleading claims about qualifications, services or achievements.',
        'Suitability: a reasonable assessment of the client’s profile before recommending.',
        'Adequate operational and financial capability, internal controls, risk management and infrastructure.',
        'A written outsourcing policy, especially for work outsourced outside the IFSC.',
        'Fit and proper key persons; no suppression of material facts before the regulator.',
        'Senior management primarily responsible for compliance; compliance officer given freedom and authority; no insider trading or misuse of privileged information; prompt disclosure of regulatory actions and adverse financial changes.'
      ] }
    ]
  },
  {
    id: 'ifsca-10-t07', title: 'Broker dealers and Clearing members [Regulation 26]',
    key: 'Broker-dealers and clearing members follow their exchange’s or clearing corporation’s bye-laws, and any CMI dealing in foreign securities follows IFSCA’s global access norms; custodians segregate custody from other business, sign a custody agreement with each client and guard records; DPs keep a separate account for each beneficial owner, never mix client and own securities, protect data integrity and reconcile with the depository daily.',
    body: [
      { type: 'list', items: [
        'Broker-dealer (reg 26): exchange bye-laws, rules and regulations. Clearing member: clearing corporation bye-laws.',
        'Global access (reg 27): a broker-dealer or other CMI dealing in securities in foreign jurisdictions meets IFSCA’s norms on client eligibility, disclosures, transaction limits and records.',
        'Custodian (reg 29): segregates custodial activities; mechanisms to review controls and safeguards; a written agreement with each client on custody of securities or funds; controls against manipulation, theft and natural hazards.',
        'Depository participant (reg 31): depository bye-laws; separate account for each beneficial owner; client securities kept apart from each other’s and from the DP’s own; review of internal accounting controls; data-processing integrity; daily reconciliation with the depository.'
      ] },
      { type: 'example', text: 'Through an IFSC broker-dealer’s global access service, an NRI client buys US-listed shares. The broker routes the order to a US broker under IFSCA’s global access norms, and must meet IFSCA’s client-eligibility, disclosure and record requirements for the trade as well as US rules.' }
    ]
  },
  {
    id: 'ifsca-10-t08', title: 'Credit rating agencies [Regulation 28]',
    key: 'A CRA signs a written agreement with each client, informs it of the rating, monitors and reviews ratings continuously, withdraws a rating while obligations are outstanding only on winding up or merger, non-cooperation or non-payment, the issuer’s request (unless it would avoid an imminent change) or events beyond its control, announces changes and withdrawals by press release and to exchanges, publishes definitions, rationale and process, decides through qualified rating committees, and never rates its own or its group’s securities.',
    body: [
      { type: 'list', items: [
        'Written agreement with each client covering rights, liabilities and fees; the client must co-operate fully.',
        'Inform the client of the rating; continuous monitoring and periodic review until withdrawal.',
        'Withdrawal only: issuer wound up, merged or amalgamated; non-cooperation or unpaid fees; issuer’s request, unless it might avoid an imminent rating change; events beyond the CRA’s control. Reasons stated in the press release.',
        'Rating changes published promptly by press release and simultaneously to IFSC exchanges where the instrument is listed.',
        'Rating definitions and symbols published, with a statement that ratings are not recommendations to buy, hold or sell.',
        'Rationale published, analysing the underlying factors; rating process filed with IFSCA.',
        'Decisions only by professional rating committees of qualified members; due diligence for fair ratings.',
        'No rating of securities issued by itself or any group entity.',
        'Procedures against trading on UPSI obtained in assignments.'
      ] },
      { type: 'draft', title: 'Press release on withdrawal of a rating at the issuer’s request', lines: [
        '^{{NAME OF CREDIT RATING AGENCY}}',
        '^PRESS RELEASE',
        '>{{date}}',
        '{{Name of issuer}}: Rating withdrawn',
        '|Instrument|Amount (USD million)|Rating action',
        '|{{Senior unsecured notes due 20XX}}|{{amount}}|[[{{AA (Stable)}}; reaffirmed and withdrawn]]',
        '{{Name of CRA}} has reaffirmed its rating of {{AA (Stable)}} on the {{notes}} of {{name of issuer}} and has simultaneously withdrawn it.',
        'Reason for withdrawal: [[the rating has been withdrawn at the request of the issuer, following the redemption in full of the notes on {{date}}, as confirmed by the debenture trustee]]. [[The withdrawal is not intended to avoid any imminent change in the rating.]]',
        'Rationale: [[The rating reflected the issuer’s strong market position, moderate leverage and adequate liquidity until redemption.]] A detailed rationale is available on our website.',
        'Ratings are opinions on credit quality and are not recommendations to buy, hold or sell any security. Rating definitions and symbols are published at {{website}}.',
        'This press release is being disseminated simultaneously to {{name of recognised stock exchange in IFSC}}, on which the notes were listed.',
        'Analytical contacts: {{name, designation, email}}',
        '>For {{name of CRA}}',
        '>{{signature}}',
        '>{{name}}, Chief Ratings Officer'
      ] }
    ]
  },
  {
    id: 'ifsca-10-t09', title: 'Debenture trustees [Regulation 30]',
    key: 'A debenture trustee must sign an agreement with the issuer before the issue opens and may not be an associate or conflicted; it accepts only a trust deed free of prejudicial covenants, monitors quarterly reports, fund use, security cover, DRR and recovery expense fund, tells holders of defaults, appoints a nominee director after two consecutive interest defaults or a security or redemption default, enforces security, checks encumbrances before charge creation, reports breaches to IFSCA and cannot quit until replaced.',
    body: [
      { type: 'list', items: [
        'Agreement with the issuer before the subscription list opens; no appointment if an associate of the issuer or conflicted.',
        'Trust deed with standard and issue-specific details, consistent with the issue terms, with no covenants prejudicial to holders.',
        'Periodic reports from the issuer within seven days of the board meeting or 45 days of the quarter end, whichever is earlier; reports on use of funds; progress reports from the lead bank.',
        'Communicate defaults in interest or redemption and actions taken; remedy breaches and inform holders at once.',
        'Nominee director on the issuer’s board after two consecutive interest defaults, or default in creating security or in redemption.',
        'Ensure: security created as agreed, debenture redemption reserve and recovery expense fund; assets of issuer and guarantors sufficient and unencumbered; debentures credited to demat accounts; interest and redemption paid; conversion or redemption per terms.',
        'Enforce security, take possession of trust property, convene holders’ meetings, inspect issuer’s books and the trust property, report breaches to IFSCA immediately.',
        'Independent due diligence before creating a charge: security unencumbered, or consent of existing charge-holders.',
        'No relinquishment until the issuer appoints a successor trustee.'
      ] },
      { type: 'example', text: 'An IFSC-listed bond issuer misses its interest payment in March and again in June. After the second consecutive default, the trustee informs bondholders and IFSCA and appoints a nominee director on the issuer’s board, and it may enforce the security for the bondholders.' }
    ]
  },
  {
    id: 'ifsca-10-t10', title: 'Distributors [Regulation 32]',
    key: 'A distributor may sell products of regulated entities from India, the IFSC or listed comparable jurisdictions to any client in the IFSC or abroad, and products of any issuer to sophisticated investors; into India it may sell regulated products from the IFSC or listed jurisdictions to anyone and others only to sophisticated investors; an ERDPP does only ESG ratings and data (other services need approval), follows the IOSCO-based code on a comply-or-explain basis, publishes methodology and all ratings, and segregates ESG work.',
    body: [
      { type: 'list', items: [
        'Distribution to any client in the IFSC or abroad: products of regulated financial entities from India, the IFSC or jurisdictions in G.S.R. 882(E) of 28 November 2019 (or others IFSCA specifies).',
        'To sophisticated investors in the IFSC or abroad: products of any issuer or provider from India, the IFSC or anywhere.',
        'To any client in India: products of regulated entities from the IFSC or the listed jurisdictions.',
        'To sophisticated investors in India: products of any issuer from the IFSC or abroad.',
        'For retail distribution, the product must be authorised or approved for all investors by its home regulator. A “regulated financial entity” is an issuer or provider licensed for asset or fund management, investment advice, portfolio management or similar activity.',
        'Comply with the laws of the issuer’s, provider’s and client’s jurisdictions.'
      ] },
      { type: 'list', items: [
        'ERDPP scope: ESG ratings and ESG data products in an IFSC or abroad; no other service without prior approval.',
        'Code of conduct, on a comply-or-explain basis disclosed on its website: good governance; quality through written policies; independence and management of conflicts; transparency of methodologies and processes; confidentiality of non-public information; efficient engagement with rated entities and responses to issues they flag.',
        'Rating criteria and methodology on its website; all ESG ratings disclosed on its website; ESG activities segregated from others.'
      ] },
      { type: 'p', text: 'G.S.R. 882(E) notifies the jurisdictions whose investors and funds may use certain IFSC and Indian routes (broadly FATF member, IOSCO MMoU-signatory jurisdictions). The ERDPP code follows IOSCO’s November 2021 recommendations on ESG ratings and data products providers.' }
    ]
  },
  {
    id: 'ifsca-10-t11', title: 'Investment advisers [Regulation 34]',
    key: 'An investment adviser acts as a fiduciary: it discloses its business, disciplinary history, holdings, conflicts and product features, takes pay only from the client, keeps advice at arm’s length from distribution through a separate department and client-level segregation, profiles risk and gives only suitable advice, does not trade against its advice for 15 days (unless it gives clients a revised view 24 hours ahead) or deal as principal with clients, and may offer optional implementation services with disclosed fees.',
    body: [
      { type: 'list', items: [
        'Before engagement: disclose business, disciplinary history, terms, affiliations with intermediaries and other material information.',
        'To clients: its holdings in recommended products; conflicts from links with issuers; material features and track record; warnings and disclaimers.',
        'Fiduciary duty; conflicts disclosed as they arise.',
        'No consideration from anyone other than the client for the products advised on.',
        'Arm’s length from other activities; advice and distribution kept apart through a separately identifiable department with separate staff and client-level segregation.',
        'No own-account trade contrary to advice for 15 days after it, unless the situation has changed and the revised assessment is sent to clients at least 24 hours before trading.',
        'No knowingly selling securities to or buying them from a client on its own account.',
        'Risk profiling: collect information, assess willingness and ability to take risk, tell the client the profile, update periodically; recommend only suitable investments consistent with objectives and finances.',
        'Implementation services allowed with disclosed conflicts and fees under an agreement; clients need not use them.'
      ] },
      { type: 'example', text: 'An adviser recommends clients sell an IFSC-listed bond fund on 1 March. It cannot buy that fund for its own book until 16 March. If news on 5 March changes its view, it must send clients the revised assessment and wait at least 24 hours before buying.' }
    ]
  },
  {
    id: 'ifsca-10-t12', title: 'Investment Bankers [Regulation 35]',
    key: 'An investment banker signs an issue agreement, demarcates duties among lead bankers, only markets issues of its promoter or associate, never trades on UPSI, reports its own acquisitions of a client issuer’s securities within 15 days, and may underwrite up to twenty times its net worth; a research entity keeps research independent and conflicts managed, controls analysts’ personal trading and pay, promises no favourable coverage, and discloses financial interests, holdings of 1% or more and business links in the past twelve months.',
    body: [
      { type: 'list', items: [
        'Investment banker (reg 35): agreement with the issuer on roles; clear division of responsibilities among lead bankers; if a promoter or associate of the issuer or offeror, only marketing; no dealing on UPSI by it, its officers, directors, partners, managers, associates or relatives; particulars of any acquisition of the issuer’s securities to IFSCA within 15 days.',
        'Underwriting: agreement on amount, commission, duties and timelines; total underwriting obligations never above twenty times net worth.'
      ] },
      { type: 'list', items: [
        'Research entity (reg 36): written policies on employee dealing to manage conflicts, keep research objective and prevent manipulation, proportionate to the business; independence from other businesses and robust barriers with group entities.',
        'Personal trading of analysts and their associates monitored, recorded and approved where needed; no trading against outstanding recommendations except with prior written approval for each trade in special circumstances.',
        'Analysts’ pay structured to avoid bias; no promise of favourable coverage for business or compensation.',
        'Disclose in each report: material financial interest in the subject company; beneficial ownership of 1% or more by the entity, analyst, associates or relatives; material business relationship in the past twelve months; other material conflicts.',
        'Facts from reliable sources with documentary basis; defined recommendation terms used consistently; rating systems explained with time horizon and benchmarks.'
      ] },
      { type: 'example', text: 'An investment banker with liquid net worth of USD 2 million may carry total underwriting obligations of up to USD 40 million across all issues. To underwrite a further USD 15 million when it already has USD 30 million outstanding, it needs net worth of at least USD 2.25 million.' }
    ]
  }
];
LEARN.ifsca['ifsca-10'].cases = {};

/* ───────────── Open-book aids (Paper 4.6 is an open-book elective) ─────────────
   Adds quick-reference tables, past-question boxes and tips to existing topics,
   an answering-strategy topic at the start of Chapter 1 and an “Open-book kit”
   at the end of every chapter. Past questions: ICSI guideline answers, June 2026
   (the first sitting of this elective). */
(function () {
  var L = LEARN.ifsca;
  function add(id, blocks) {
    var ch = id.slice(0, 8);
    var t = (L[ch] || []).filter(function (x) { return x.id === id; })[0];
    if (t) t.body = t.body.concat(blocks);
  }
  function J26(marks, q, a) { return { type: 'pyq', session: 'June 2026', marks: marks, q: q, a: a }; }

  /* ── Chapter 1 ── */
  L['ifsca-01'].unshift({
    id: 'ifsca-01-t00', title: 'The open-book exam: how to prepare and how to answer',
    key: 'Paper 4.6 is an open-book elective built almost entirely on case studies, so marks come from naming the exact IFSCA regulation and its number, quoting the limit or timeline, applying it to every fact in the question and ending with a clear advice; carry the IFSCA Act, the sector regulations and your own one-page finders, and answer as issue → regulation → requirement → application → conclusion.',
    body: [
      { type: 'p', text: 'The June 2026 paper (the first sitting of this elective) had six questions, each a case study split into 5-mark parts, with alternatives at Questions 4A and 6A. Almost every part asked you to test facts against a number: a net worth of USD 380,000 against USD 500,000, a filing on the 75th day against a 60-day window, 65 investors against a cap of 50, an upload after eight days against three working days. The guideline answers reward the regulation’s name and number, the exact threshold, and a line-by-line comparison with the facts.' },
      { type: 'h', text: 'What to carry and how to tab it' },
      { type: 'list', items: [
        'International Financial Services Centres Authority Act, 2019 (ss.4, 5, 12, 13 and the First Schedule) and SEZ Act, 2005 s.18.',
        'Companies Act relaxations for IFSC companies: G.S.R. 08(E) and 09(E) of 4 January 2017 (and later amendments) under s.462.',
        'Sector regulations, one tab each: Banking 2020; Finance Company 2021; Payment Services 2024; Fund Management 2025; Listing 2024; Capital Market Intermediaries 2025; Market Infrastructure Institutions 2021; Registration of Insurance Business 2021 and Re-insurance 2023; Bullion Market 2025; BATF 2024; TechFin and Ancillary Services 2025; KYC Registration Agency 2025; Global In-House Centres 2025; International Branch Campuses and Offshore Education Centres 2022.',
        'Frameworks and circulars: FinTech Entity framework 2022 and Incentive Scheme 2022; ITFS Guidelines 2024; AML/CFT/KYC Guidelines 2022; complaint-handling circular (2 December 2024); ESG-labelled debt, greenwashing (21 November 2024) and transition bonds (29 July 2025); Direct Listing Scheme with the Companies (Listing of Equity Shares in Permissible Jurisdictions) Rules, 2024.',
        'The “Open-book kit” at the end of each chapter in this app: provision finder, numbers and past questions, ready to print and put at the front of your file.'
      ] },
      { type: 'h', text: 'A five-step answer frame' },
      { type: 'list', items: [
        'Issue: one line (“Whether SFML meets the net worth required for a Registered FME (Non-Retail)”).',
        'Regulation: name it with its year and number (“Regulation 5 read with the net worth table, IFSCA (Fund Management) Regulations, 2025”).',
        'Requirement: state the threshold, time limit or condition exactly — a small table helps where there are several.',
        'Application: compare each fact with each condition and show any arithmetic (USD 500,000 − 380,000 = shortfall of USD 120,000).',
        'Conclusion and advice: compliant or not, the consequence, and what the entity should do now (top up net worth, refile, stop the activity, seek approval).'
      ] },
      { type: 'tip', label: 'Which law applies', text: 'ICSI applies amendments up to 30 November of the previous year for June exams and up to 31 May for December exams. IFSCA replaces its regulations often (Fund Management 2022 → 2025, CMI 2021 → 2025, Bullion 2020 → 2025), so check the cut-off date and cite the version in force then. The June 2026 guideline answer on compliance audits still cited the CMI Regulations, 2021; the rule is the same in reg 25 of the 2025 Regulations.' },
      { type: 'tip', label: 'Computation questions', text: 'Net worth questions turn on what is left out: revaluation reserves, write-back of depreciation and amalgamation reserves are excluded; accumulated losses, deferred expenditure and miscellaneous expenditure not written off are deducted. Set the working out as a two-column table and state the threshold underneath.' }
    ]
  });

  add('ifsca-01-t11', [
    { type: 'table', label: 'Quick reference', title: 'Relaxations most often tested', rows: [
      ['Provision', 'General rule', 'IFSC company'],
      ['s.173(1) first Board meeting', 'Within 30 days of incorporation; four a year', 'Within 60 days; then one in each half of the calendar year'],
      ['s.135 CSR', 'Applies once thresholds are met', 'Not applicable for the first five years from commencement of business'],
      ['s.168(1) director’s resignation', 'Director may forward a copy to the Registrar', 'Filing by the director is optional'],
      ['s.92(3) extract of annual return', 'Applies', 'Does not apply'],
      ['s.12 registered office filings', '30 / 15 days', '60 days; shift within the IFSC on a Board resolution'],
      ['s.42(6) private placement allotment', '60 days', '90 days'],
      ['s.82(1) charge registration', '30 days (extendable)', 'Registrar may allow up to 300 days with additional fees'],
      ['s.118 minutes', 'Within 30 days', 'At or before the next meeting']
    ] },
    J26(5, 'Skybridge Capital IFSC Ltd, licensed by IFSCA and commenced on 1 April 2023, held its first Board meeting 72 days after commencement, set up a CSR committee and policy in its first year believing CSR was mandatory, and its CS filed an independent director’s resignation with the ROC as a mandatory compliance. Explain the governance relaxations the Board and CS overlooked.', [
      'Conditions for the exemptions: company licensed by IFSCA, located in an IFSC in an SEZ, engaged in permitted financial services, and its MoA/AoA disclose that it is an IFSC entity.',
      's.173(1): first Board meeting within 60 days, then at least one in each half of the calendar year.',
      's.135: CSR not applicable for the first five years from commencement of business.',
      's.168(1): filing of a director’s resignation (DIR-11) is optional for the director, not a mandatory compliance.',
      'Conclusion: the company acted with excess caution; none of the three steps was compulsory.'
    ])
  ]);

  L['ifsca-01'].push({
    id: 'ifsca-01-t12', title: 'Open-book kit: Chapter 1',
    key: 'A one-page finder for GIFT City, IFSC set-up, tax benefits and Companies Act relaxations.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Provision'],
        ['Setting up an IFSC in an SEZ', 's.18 SEZ Act, 2005; SEZ Rules, 2006'],
        ['Unified regulator', 'IFSCA Act, 2019'],
        ['IFSC unit approval', 'Form FA through the SWIT portal; Unit Approval Committee'],
        ['Non-IFSC (SEZ) unit', 'Form F; Development Commissioner'],
        ['Tax holiday for IFSC units', 's.80LA Income-tax Act'],
        ['SEZ unit holiday (closed to new units)', 's.10AA (units starting by 31 March 2020)'],
        ['Companies Act relaxations', 's.462; G.S.R. 08(E) (private) and 09(E) (public), 4 January 2017, as amended']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Tax holiday', '100% for any 10 consecutive years out of 15'],
        ['MAT for IFSC units', '9% of book profit'],
        ['First Board meeting (IFSC company)', 'Within 60 days'],
        ['CSR holiday', 'First 5 years from commencement'],
        ['Private placement allotment', '90 days'],
        ['Charge registration', 'Up to 300 days with fees'],
        ['Registered office filings', '60 days']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 1 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'Companies Act relaxations for an IFSC company (Board meeting, CSR, resignation filing)', '5']
      ] }
    ]
  });

  /* ── Chapter 2 ── */
  add('ifsca-02-t02', [
    { type: 'table', label: 'Section 5', title: 'Composition of IFSCA (nine members)', rows: [
      ['Member', 'Number', 'How appointed'],
      ['Chairperson', '1', 'Central Government, on Selection Committee recommendation'],
      ['Nominees of RBI, SEBI, IRDAI, PFRDA', '4', 'Ex officio, one each'],
      ['Ministry of Finance officers', '2', 'Ex officio'],
      ['Other members (whole-time or part-time)', '2', 'On Selection Committee recommendation']
    ] }
  ]);
  add('ifsca-02-t12', [
    J26(5, 'Vantage Trade Finance IFSC Ltd had investor complaints alleging mis-selling pending for over 60 days without acknowledgment and had never framed a Board-approved grievance redressal or customer compensation policy. Explain the core elements of IFSCA’s investor protection framework and its time-bound grievance redressal mechanism.', [
      'Protection framework: disclosure norms; fit and proper criteria; corporate governance standards; risk management and compliance requirements; codes of conduct for institutions and intermediaries.',
      'Grievance mechanism: investors may complain against regulated entities (mis-selling, non-disclosure, delays, unfair practices); entities must resolve within prescribed timelines; IFSCA monitors resolution (complaint-handling circular of 2 December 2024, effective 1 April 2025).',
      'Application: 60-day pendency without acknowledgment breaches the time-bound mandate; Vantage must adopt a Board-approved policy at once or face enforcement and a fit and proper review.'
    ])
  ]);
  L['ifsca-02'].push({
    id: 'ifsca-02-t14', title: 'Open-book kit: Chapter 2',
    key: 'A one-page finder for the IFSCA Act, the Authority, its powers and market infrastructure.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'IFSCA Act, 2019', rows: [
        ['Issue', 'Section'],
        ['Establishment of the Authority', 's.4'],
        ['Composition', 's.5'],
        ['Term, resignation, removal, meetings', 'ss.6–10 (check numbering in your bare act)'],
        ['Powers of the Authority (appropriate regulator’s powers)', 's.12'],
        ['Functions of the Authority', 's.13'],
        ['Acts whose powers IFSCA exercises', 'First Schedule (RBI Act, BR Act, SEBI Act, SCRA, Depositories Act, Insurance Act, PFRDA Act, FEMA and others)']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Members of IFSCA', '9'],
        ['Term of office', '3 years, reappointment allowed'],
        ['Age limit', '65 (Chairperson), 62 (whole-time members)'],
        ['Resignation notice', '3 months'],
        ['Cooling-off for non-ex-officio members', '2 years'],
        ['IFSCA established', '27 April 2020'],
        ['Complaint-handling circular', '2 December 2024, effective 1 April 2025']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 2 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'Investor protection framework and time-bound grievance redressal', '5']
      ] }
    ]
  });

  /* ── Chapter 3 ── */
  add('ifsca-03-t03', [
    { type: 'table', label: 'FM Regulations 2025', title: 'FME categories at a glance', rows: [
      ['Category', 'Net worth', 'May run'],
      ['Authorised FME', 'USD 75,000', 'Venture capital schemes; family investment funds'],
      ['Registered FME (Non-Retail)', 'USD 500,000', 'Above + restricted schemes, portfolio management, privately placed REITs and InvITs'],
      ['Registered FME (Retail)', 'USD 1,000,000', 'Above + retail schemes, ETFs, public REITs and InvITs (track record needed)']
    ] },
    J26(5, 'Skybridge Fund Management IFSC Pvt Ltd applied for registration as a Registered FME (Non-Retail), disclosing net worth of USD 380,000, which its management believed comfortably exceeded the threshold. Evaluate whether it meets the requirement.', [
      'Define an FME and its three categories under the IFSCA (Fund Management) Regulations, 2025.',
      'Net worth table: Authorised USD 75,000; Registered (Non-Retail) USD 500,000; Registered (Retail) USD 1,000,000; maintained at all times.',
      'Application: USD 380,000 falls short of USD 500,000 by USD 120,000; the application is ineligible until net worth is raised.'
    ])
  ]);
  add('ifsca-03-t11', [
    { type: 'table', label: 'Compare', title: 'Investment trust private placements', rows: [
      ['Point', 'Listed private placement', 'Unlisted private placement'],
      ['Exchange approval', 'In-principle approval (valid 6 months)', 'Not applicable'],
      ['Draft memorandum to IFSCA', 'At least 5 working days before opening', 'At least 5 working days before opening'],
      ['Opening deadline', '—', 'Within 3 months of IFSCA taking the memorandum on record'],
      ['Investors', 'Accredited or at least USD 150,000 (USD 1 million if under 80% in completed assets)', 'Accredited or at least USD 250,000; not more than 50'],
      ['Final memorandum', '—', 'Within 10 working days of allotment']
    ] },
    J26(5, 'SFML planned an unlisted InvIT in the IFSC: 65 investors of USD 250,000 each; draft placement memorandum filed three working days before opening; issue to open four months after IFSCA took the memorandum on record; final memorandum within fifteen working days of allotment. Outline the procedural compliances it has missed.', [
      'Unlisted private placement conditions: draft memorandum with fee at least 5 working days before opening; opening within 3 months of IFSCA’s communication; investors of at least USD 250,000 or accredited; not more than 50 investors; final memorandum within 10 working days of allotment.',
      'Failures: 3 working days instead of 5; 4 months instead of 3; 65 investors instead of at most 50; 15 working days instead of 10.',
      'Also note the FME itself fails the USD 500,000 net worth test, so it cannot yet manage a privately placed InvIT.'
    ])
  ]);
  L['ifsca-03'].push({
    id: 'ifsca-03-t17', title: 'Open-book kit: Chapter 3',
    key: 'A one-page finder for fund management: categories, schemes, limits and timelines.',
    body: [
      { type: 'table', label: 'Numbers', title: 'Schemes compared', rows: [
        ['Point', 'Venture capital', 'Restricted', 'Retail'],
        ['Who may launch', 'Any FME', 'Registered FMEs', 'Registered FME (Retail)'],
        ['Filing', 'Green channel', 'Green channel', 'Draft offer document 21 working days before launch'],
        ['Investors', 'Max 50', 'Max 1,000', 'Min 20; none above 25%'],
        ['Minimum ticket', 'USD 250,000 (USD 60,000 own staff)', 'USD 150,000 (USD 40,000 own staff)', 'None (USD 10,000 if close-ended holds >15% unlisted)'],
        ['Corpus', 'USD 3–200 million', 'USD 3 million', 'USD 3 million'],
        ['Tenure', 'Close-ended, ≥3 years', 'Close-ended ≥1 year, or open-ended', 'Close-ended ≥3 years, or open-ended'],
        ['Key limit', '80% in companies ≤10 years old', '25% unlisted (open-ended); 20% physical assets (close-ended)', '15% unlisted (open-ended); 10%/15% per company; 25% per sector']
      ] },
      { type: 'table', label: 'Numbers', title: 'Other figures to remember', rows: [
        ['Item', 'Figure'],
        ['Fund-management KMP compulsory', 'AUM ≥ USD 1 billion (appoint within 6 months)'],
        ['Independent custodian compulsory', 'Retail, open-ended restricted, or AUM > USD 70 million'],
        ['Annual report to IFSCA', 'Within 4 months of year end'],
        ['Books / records after winding up', '8 years / 5 years'],
        ['Winding up by investors', '75% by value'],
        ['Tenure extension', 'Up to 2 years with two-thirds by value'],
        ['Third-party fund management', 'Extra USD 500,000 net worth; schemes up to USD 50 million'],
        ['ESG governance policy', 'AUM > USD 3 billion'],
        ['Investment trust sponsor', '≥5% units; USD 15 million net worth'],
        ['Investment trust initial offer', 'Assets ≥ USD 75 million; offer ≥ USD 35 million']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 3 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'Net worth of a Registered FME (Non-Retail)', '5'],
        ['June 2026', 'Unlisted InvIT private placement: timelines and investor cap', '5']
      ] },
      { type: 'tip', text: 'Fund questions usually hide two or three breaches in one paragraph (net worth, investor count, filing days, opening deadline). List each condition as a numbered line and mark it met or not met before writing the conclusion.' }
    ]
  });

  /* ── Chapter 4 ── */
  add('ifsca-04-t13', [
    J26(5, 'Vantage’s Board explored issuing transition bonds for steel and cement but found little institutional interest; a study blamed the absence of a final Indian climate finance taxonomy and of sector roadmaps. Identify the main barriers to using IFSCA’s Transition Bond framework.', [
      'Taxonomy: India’s draft Climate Finance Taxonomy (May 2025) names hard-to-abate sectors but was still a draft, creating regulatory uncertainty.',
      'Sector roadmaps: no defined transition pathways, technical screening criteria or sunset dates; investors used to binary green/non-green labels hesitate.',
      'Risk perception: technology risk (CCS, green hydrogen), stranded-asset risk and long payback periods.',
      'Conclusion: regulatory ambiguity and investor caution limit uptake until definitions are standardised; green bonds still dominate (over 60% of ESG-labelled issuance).'
    ])
  ]);
  add('ifsca-04-t15', [
    J26(5, 'Zulfik Fintech Solutions Ltd, a Singapore company listed on NSE IFSC, appointed a CFA charterholder as compliance officer because no company secretary was available. Shareholding-pattern filings he authorised had errors, and he did not escalate a creeping acquisition by the controlling shareholder. Evaluate the appointment and the obligations breached.', [
      'IFSCA (Listing) Regulations, 2024: a listed entity must appoint a qualified company secretary as compliance officer; a foreign-incorporated entity a company secretary or equivalent.',
      'Compliance officer’s duties: conformity with the regulations in letter and spirit; coordination with and reporting to IFSCA, exchanges and depositories; correct procedures for accurate, authentic and complete filings.',
      'Application: a CFA is not a company secretary or equivalent, so the appointment is invalid; inaccurate shareholding filings and failure to disclose the creeping acquisition are breaches by the entity.'
    ])
  ]);
  add('ifsca-04-t17', [
    J26(5, 'Bharat Precision Engineering Ltd, an unlisted public company, wants a direct listing on NSE IFSC. It has ₹4.2 crore of public deposits outstanding; a promoter is also a promoter of a company under a SEBI debarment order; it cleared a bank loan default 18 months ago; net worth is positive and filings are current. Advise on eligibility.', [
      'Direct Listing Scheme para 3: issuer, promoters, promoter group, directors not debarred; no promoter or director is a promoter or director of another debarred company; no wilful defaulter; not under inspection or investigation; no fugitive economic offender.',
      'Companies (Listing of Equity Shares in Permissible Jurisdictions) Rules, 2024, rule 5: not section 8 or Nidhi; not limited by guarantee with share capital; no outstanding public deposits; no negative net worth; no default to banks, FIs, NCD holders or secured creditors unless made good and two years have passed; no winding-up or IBC proceedings; no default in filing annual return or financial statements.',
      'Application: three bars — outstanding deposits; promoter linked to a debarred company; only 18 of the required 24 months since the default was made good. Advise deferring the listing.'
    ])
  ]);
  L['ifsca-04'].push({
    id: 'ifsca-04-t18', title: 'Open-book kit: Chapter 4',
    key: 'A one-page finder for listing in the IFSC: eligibility, timelines, SPACs, debt and continuing obligations.',
    body: [
      { type: 'table', label: 'Numbers', title: 'Issue-stage figures', rows: [
        ['Item', 'Figure'],
        ['IPO eligibility', 'Revenue ≥ USD 20 million, pre-tax profit ≥ USD 1 million (last year or 3-year average), post-issue market cap ≥ USD 25 million'],
        ['SR shares / offer for sale holding', 'Held 3 months / 1 year before filing'],
        ['Exchange in-principle decision', '15 days'],
        ['Public comments (issue > USD 50 million)', '7 working days'],
        ['IFSCA observations', '21 working days'],
        ['Offer must open', 'Within 12 months of observations'],
        ['Offer period / allotment', '1–10 working days / 8 working days'],
        ['Foreign issuer public float', '10%'],
        ['Green shoe', 'Up to 15%; stabilisation 90 days'],
        ['Promoter lock-in', '180 days'],
        ['Fast-track FPO', 'Listed 18 months; 3 years’ clean compliance'],
        ['SPAC', 'Issue ≥ USD 50 million; application ≥ USD 100,000; sponsors 15–20%; combination ≤ 36 months; target ≥ 80% of escrow'],
        ['Depository receipts', 'Offer ≥ USD 700,000'],
        ['Direct listing: default cooling-off', '2 years after making good'],
        ['LEAP-1 to Registrar', 'Within 7 days']
      ] },
      { type: 'table', label: 'Numbers', title: 'Continuing obligations', rows: [
        ['Item', 'Figure'],
        ['Material events', 'Immediately (within 24 hours)'],
        ['Notice of specified Board meetings', '2 working days'],
        ['Auditor resignation reasons', '1 working day'],
        ['Encumbrance disclosure', '2 working days'],
        ['Shareholding pattern', 'Quarterly, 15 working days'],
        ['Half-yearly / annual results', '45 days / 3 months'],
        ['Sustainability report', 'Within 6 months, if market cap ≥ USD 50 million'],
        ['Voting results', '2 working days']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 4 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'Barriers to the Transition Bond framework', '5'],
        ['June 2026', 'Compliance officer of a listed entity (CFA appointed)', '5'],
        ['June 2026', 'Direct listing eligibility of an Indian public company', '5']
      ] },
      { type: 'tip', text: 'Direct listing has two sets of bars: para 3 of the scheme (debarment, wilful defaulter, investigation, fugitive offender) and rule 5 of the 2024 Rules (deposits, net worth, defaults with a two-year cooling-off, winding up, filing defaults). Check the facts against both.' }
    ]
  });

  /* ── Chapter 5 ── */
  add('ifsca-05-t03', [
    J26(5, 'Viksol Re IFSC Ltd began reinsurance underwriting in GIFT City without IFSCA registration, relying on its Singapore parent’s standing. Apex MGA Services IFSC gave Hartwell Re (Bermuda) binding authority to underwrite IFSC risks through Apex without checking any registration need. Advise both.', [
      'Reg 4, IFSCA (Registration of Insurance Business) Regulations, 2021: no insurance or reinsurance business in the IFSC without IFSCA registration.',
      'Applications (including by Lloyd’s) in the specified forms; Second Schedule — Lloyd’s, Lloyd’s IFSC and its service company; Third Schedule — MGAs and the foreign insurers or reinsurers they act for.',
      'Advice: Viksol Re must stop and apply for registration (penalties possible); the Apex–Hartwell binding authority is not valid until both are registered under the Third Schedule — suspend it and file the forms.'
    ])
  ]);
  L['ifsca-05'].push({
    id: 'ifsca-05-t10', title: 'Open-book kit: Chapter 5',
    key: 'A one-page finder for IFSC insurance offices: who may apply, registration, capital and reinsurance.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Source'],
        ['Registration required', 'Reg 4, Registration of Insurance Business Regulations, 2021'],
        ['Lloyd’s and Lloyd’s IFSC', 'Second Schedule'],
        ['MGAs and their foreign insurers or reinsurers', 'Third Schedule'],
        ['Intermediaries', 'IFSCA (Insurance Intermediary) Regulations, 2021'],
        ['Re-insurance strategy and programme', 'IFSCA (Re-insurance) Regulations, 2023']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Assigned capital (branch-type IIO)', 'USD 1.5 million'],
        ['Credit rating of foreign applicant', 'At least “good” for 3 years'],
        ['Time to cure deficiencies', '30 days'],
        ['Commencement', '12 months; extension applied for ≥30 days before; outer limit 18 months'],
        ['Shareholding change needing approval', 'Above 5% of paid-up equity'],
        ['Solvency certification', 'Quarterly, by appointed actuary']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 5 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026 (Q 4A)', 'Unregistered reinsurer; MGA binding authority with a foreign reinsurer', '5']
      ] }
    ]
  });

  /* ── Chapter 6 ── */
  add('ifsca-06-t02', [
    { type: 'table', label: 'Compare', title: 'IFSC Banking Unit vs IFSC Banking Company', rows: [
      ['Point', 'IBU', 'IBC'],
      ['Form', 'Branch of parent bank', 'Subsidiary'],
      ['Minimum capital', 'USD 20 million (kept with parent)', 'USD 50 million'],
      ['Home regulator', 'No-objection letter', 'No-objection letter'],
      ['Parent support', 'Undertaking to provide liquidity', '—'],
      ['Prudential norms', 'IFSCA’s, and home regulator’s unless IFSCA says otherwise', 'IFSCA’s']
    ] },
    { type: 'pyq', session: 'June 2026 (Q 6A)', marks: 15, q: 'XYZ International Ltd, a Singapore financial services company, plans an IFSC Banking Unit in GIFT City offering multi-currency accounts and trade finance to overseas corporates, with digital KYC through a KYC Registration Agency and clients from high-risk countries. Advise on (i) steps to set up, (ii) capital and governance, (iii) AML/CFT, (iv) KRA integration, (v) foreign currency reporting (3 marks each).', a: [
      '(i) Meet minimum capital, home-regulator no-objection letter and parent undertaking; apply with profile, business plan, capital and risk systems and governance; IFSCA reviews readiness; comply with the Banking Regulations 2020, PMLA and IFSCA KYC guidelines.',
      '(ii) Capital: parent provides at least USD 20 million. Governance: risk management framework, internal control and assurance (compliance, internal audit), governing body, Chief Compliance Officer and AML officer.',
      '(iii) AML/CFT/KYC Guidelines, 2022: risk-based approach, customer risk rating, CDD, enhanced due diligence and monitoring for high-risk clients, suspicious transaction reporting.',
      '(iv) KRA: customer consent; fetch and verify records; digital onboarding records; risk categorisation; trigger-based updates; extra checks for cross-border clients.',
      '(v) Foreign currency operations subject to IFSCA prudential and AML rules and applicable FEMA provisions; records and periodic returns to IFSCA; STRs to FIU-IND; wire-transfer and KYC records kept for the prescribed period.'
    ] }
  ]);
  add('ifsca-06-t04', [
    J26(5, 'Skybridge Banking Unit IFSC proposed to Flience Air Group: leasing three aircraft, issuing ODIs to foreign investors for synthetic exposure to Flience, post-shipment export credit in foreign currency to its cargo arm, and investing as an FPI in its listed debt abroad. Flience’s counsel doubted these were within an IBU’s mandate. Advise.', [
      'IFSCA (Banking) Regulations, 2020 permit: loans, trade finance, guarantees, credit enhancement; inter-bank borrowing and lending; investments; post-shipment export credit in foreign currency, factoring and forfaiting; equipment leasing including aircraft leasing; derivatives; acting as an FPI; issuing ODIs.',
      'Application: all four limbs are permissible; ensure fit and proper checks on ODI subscribers and observe exposure limits.',
      'Recommendation: proceed with the term sheet, with ODIs backed by permissible underlying assets.'
    ])
  ]);
  add('ifsca-06-t08', [
    J26(5, 'Vantage, a finance company, launched forex advisory and investment advisory (non-core activities) through one shared team with no firewalls or conflict protocols, and had no Board-approved grievance redressal or compensation policy. Examine the structural requirements for non-core activities.', [
      'Finance Company Regulations, 2021: an entity registered only for non-core activities may invest for liquidity and balance-sheet management without that being treated as a core activity.',
      'Conditions for non-core activities: (a) each through a separately identifiable department; (b) firewalls between non-core activities so no conflict of interest arises; (c) Board-approved grievance redressal and customer compensation policy; plus the framework IFSCA specifies for each activity.',
      'Application: the unified desk breaches (a) and (b), and the missing policy breaches (c).'
    ])
  ]);
  add('ifsca-06-t10', [
    J26(5, 'Vantage, an ITFS operator, had not started its annual IT/IS audit for the year ended 31 March 2026, upgraded its transaction-matching engine in February 2026 without any audit, left its DR site untested for 18 months and archived data in a proprietary format readable only by discontinued software. Outline the audit timelines and auditor eligibility and Vantage’s failures.', [
      'Technology: robust, reliable, scalable and secure systems; BCP with contingency and disaster recovery.',
      'IT/IS audit of the ITFS platform every year within 30 days of the close of the financial year, and before major technical changes.',
      'Auditor: CERT-In empanelled, or holding CISA, CISM, GSNA or CISSP; all transaction data kept in easily retrievable form.',
      'Failures: annual audit missed; no audit before the February upgrade; untested DR and stale BCP; data not easily retrievable. Appoint an eligible auditor at once.'
    ])
  ]);
  L['ifsca-06'].push({
    id: 'ifsca-06-t14', title: 'Open-book kit: Chapter 6',
    key: 'A one-page finder for banking units, payment service providers, finance companies, ITFS, leasing and treasury centres.',
    body: [
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['IBU / IBC capital', 'USD 20 million / USD 50 million'],
        ['Reply to IFSCA’s objections', '30 days'],
        ['LRS limit for resident accounts', 'USD 250,000 a year'],
        ['Significant PSP', 'Monthly average > USD 2 million (one service) or > USD 4 million (two or more)'],
        ['PSP net worth', 'Regular USD 100,000 → 200,000 by year 3; Significant USD 250,000 in 90 days → 500,000 by year 3'],
        ['PSP commencement', '6 months; one extension up to 3 months (apply 2 months ahead)'],
        ['PSP complaints / transaction logs', '30 days / 10 years'],
        ['Finance company capital ratio', '8% of risk-weighted assets'],
        ['Single counterparty exposure', '25% of eligible capital'],
        ['Change in control needing approval', '20%'],
        ['ITFS financier', 'Loans or AUM ≥ USD 5 million; capital ≥ USD 5 million'],
        ['ITFS IT/IS audit', 'Within 30 days of year end and before major changes'],
        ['Ship or aircraft leasing owned fund', 'USD 200,000 (operating) / USD 3 million (financial)'],
        ['GRCTC', '≥5 IFSC staff; owned fund USD 200,000; start within 6 months']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 6 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'Permissible activities of an IFSC Banking Unit (aircraft leasing, ODIs, export credit, FPI)', '5'],
        ['June 2026', 'ITFS IT/IS audit timelines and auditor eligibility', '5'],
        ['June 2026', 'Non-core activities of a finance company: departments and firewalls', '5'],
        ['June 2026 (Q 6A)', 'Setting up an IBU: approval, capital, AML, KRA, foreign currency', '15']
      ] },
      { type: 'tip', text: 'For “can a banking unit do X?” questions, start from the list of permitted activities in the Banking Regulations, 2020 and the rule that a unit may do anything IFSCA (or, for an IBU, its home regulator) does not prohibit; then add conditions such as exposure limits and KYC.' }
    ]
  });

  /* ── Chapter 7 ── */
  add('ifsca-07-t01', [
    J26(5, 'Clearwater Audit Associates IFSC LLP was engaged by an IFSC fund to audit its annual accounts, review interim statements, compile annual statements with the business tax return for one fee, and do daily book-keeping. An independent director doubted the bundled arrangement. Classify each assignment and assess her concern.', [
      'Ancillary services framework — accounting and auditing services: financial auditing (opinion on true and fair view); accounting review (lower assurance than audit); compilation of financial statements (no assurance), which includes preparing business tax returns when bundled for a single fee; other accounting services.',
      'Book-keeping services (except tax returns): classifying and recording transactions in the books.',
      'Conclusion: all four are permissible; the bundle is expressly covered by “compilation”, so the concern is unfounded. (Under the BATF Regulations, 2024, attestation and audit are outside “accounting”; check which framework the question cites.)'
    ])
  ]);
  add('ifsca-07-t03', [
    J26(5, 'Trident Ancillary Services IFSC Ltd, an existing ancillary service provider, told IFSCA it wished to continue BATF services on the 75th day after the BATF Regulations began, and onboarded clients by transferring existing contracts from its Indian parent LLP. Examine compliance.', [
      'Reg 4: no BATF services without registration, except an existing ancillary service provider that communicates willingness within 60 days of commencement.',
      'Until it gets a letter of continuation it must not set up by splitting, reconstructing or reorganising an existing Indian business (reg 8), and must not take over existing contracts or work arrangements from Indian group entities (reg 9).',
      'Application: 75 days exceeds the 60-day window; transferring the parent’s contracts breaches reg 9; Trident has no valid letter of continuation.'
    ])
  ]);
  add('ifsca-07-t08', [
    { type: 'pyq', session: 'June 2026 (Q 6)', marks: 15, q: 'Deakin University opened an IBC in GIFT City in 2023 for business analytics, cyber security and fintech master’s programmes. In 2026 it launched a BA in Sociology and Media Studies without approval, charged fees in US dollars, taught a Master of FinTech curriculum thinner than at its Australian campus, and had foreign faculty on business visas. Discuss (a) IBCs, eligibility and unrelated programmes, (b) foreign-currency fees and academic equivalence, (c) visas and promotion of the parent’s courses (5 marks each).', a: [
      '(a) IBC: a branch campus of a foreign university in GIFT IFSC delivering accredited courses in permitted subjects. Eligibility: QS top 500 (overall or subject) for universities; reputed at home for institutions; financial capability; infrastructure undertaking. Only financial management, fintech and STEM are permitted, so the sociology programme without approval is non-compliant; IFSCA may require approval or discontinuance.',
      '(b) All IBC/OEC transactions are in freely convertible foreign currency, so dollar fees are lawful if disclosed before admission. Courses must be identical in all respects to the parent’s, with the same degree conferred by the parent; substantial differences need curriculum revision and may draw a quality audit.',
      '(c) The 2022 Regulations do not displace immigration law; faculty on business visas must be regularised on employment visas. Reg 9: an IBC or OEC must not act as a representative office promoting the parent’s programmes outside GIFT IFSC.'
    ] }
  ]);
  add('ifsca-07-t10', [
    J26(5, 'Peridian Securities IFSC Ltd completed a client’s KYC on 14 March 2025 but uploaded it to the KRA only on 22 March (eight working days later) owing to a system migration, and shared his KYC data with its associate for cross-selling without his knowledge. Polaris Clearing later downloaded his record from the KRA. Examine Peridian’s conduct.', [
      'IFSCA (KYC Registration Agency) Regulations, 2025 — regulated entity duties: initial KYC; upload with authentication and scanned documents within 3 working days; retain physical documents; later entities download and verify; upload changes; never use KRA data for other purposes or share it for commercial gain, including with affiliates or associates; ultimate responsibility with enhanced KYC by risk; system integration with the KRA.',
      'Application: upload after 8 working days breaches the 3-day rule (system migration is no excuse); sharing with the associate breaches the data-use bar. Polaris acted correctly in downloading from the KRA.'
    ])
  ]);
  L['ifsca-07'].push({
    id: 'ifsca-07-t11', title: 'Open-book kit: Chapter 7',
    key: 'A one-page finder for BATF, TechFin and ancillary services, TCSPs, foreign universities and KRAs.',
    body: [
      { type: 'table', label: 'Provision finder', title: 'Where to look', rows: [
        ['Issue', 'Source'],
        ['BATF registration; splitting bar; contract-transfer bar', 'BATF Regulations 2024, regs 4, 8, 9'],
        ['BATF fit and proper; officers; annual certificate', 'Regs 7, 11, 14'],
        ['Existing providers', 'Second Schedule, BATF Regulations'],
        ['TechFin and ancillary services', 'TAS Regulations 2025, regs 4–10, 12, 18, 19'],
        ['IBC/OEC subjects, eligibility, non-permissible activities, students', 'IBC/OEC Regulations 2022, regs 4, 5, 9, 13'],
        ['KRA registration; net worth; officers; duties of regulated entities', 'KRA Regulations 2025, regs 3–7, 12, 25']
      ] },
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Existing BATF provider: willingness', 'Within 60 days of commencement'],
        ['Continue in existing legal form', '3 years'],
        ['Officers in IFSC (transition)', 'Within 6 months'],
        ['BATF Principal / Compliance Officer experience', '5 / 3 years'],
        ['Annual compliance certificate', 'Within 90 days of year end (CA, CS or CMA)'],
        ['Existing TAS providers to register', '12 months (up to 24 in all)'],
        ['FATF listing of promoter’s jurisdiction', 'Tell IFSCA within 10 business days'],
        ['Foreign university ranking', 'QS top 500'],
        ['IBC in-principle approval / extension', '180 days / up to 90 days'],
        ['KRA net worth', 'USD 1 million'],
        ['KRA Principal / Compliance Officer experience', '10 / 5 years'],
        ['KYC upload to KRA', '3 working days']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 7 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'BATF transition: 60-day window and transfer of group contracts', '5'],
        ['June 2026', 'KYC upload delay and sharing KRA data with an associate', '5'],
        ['June 2026', 'Classifying audit, review, compilation and book-keeping services', '5'],
        ['June 2026 (Q 6)', 'Foreign university campus: subjects, fees, equivalence, visas, promotion', '15']
      ] },
      { type: 'tip', text: 'Group-entity rules recur across BATF, TAS and GIC: no splitting or reconstructing an Indian business, and no transfer of contracts from Indian group entities. Learn the “group” definition once (20% holding, common brand, network) and reuse it.' }
    ]
  });

  /* ── Chapter 8 ── */
  add('ifsca-08-t04', [
    { type: 'table', label: 'Worked computation', title: 'Net worth for a Qualified Jeweller (June 2026)', rows: [
      ['Item', '₹ crore', 'Treatment'],
      ['Paid-up share capital', '8.00', 'Included'],
      ['General reserves', '9.00', 'Included (out of profits)'],
      ['Securities premium', '2.00', 'Included'],
      ['Revaluation reserve', '—', 'Excluded (not out of profits)'],
      ['Debit balance of profit and loss (accumulated losses)', '(1.50)', 'Deducted'],
      ['Deferred expenditure not written off', '(0.50)', 'Deducted'],
      ['Net worth', '17.00', 'Above ₹15 crore: eligible']
    ] },
    J26(5, 'Kurentis Jewels Pvt Ltd, a gold-jewellery exporter (ITC(HS) 7113), seeks to trade on IIBX. Its balance sheet shows share capital ₹8 crore, general reserves ₹9 crore, securities premium ₹2 crore, revaluation reserve ₹3 crore, accumulated losses ₹1.50 crore and deferred expenditure ₹0.50 crore. Compute net worth and assess eligibility.', [
      'Eligibility: deals in ITC(HS) 7108, 7113, 7114 or 7118 goods; net worth at least ₹15 crore on latest audited statements, certified by a practising CS, CA or cost accountant; maintained at all times and reviewed half-yearly by IIBX.',
      'Definition: paid-up capital + reserves out of profits + securities premium ± P&L balance, less accumulated losses, deferred and miscellaneous expenditure not written off; excludes revaluation, write-back of depreciation and amalgamation reserves.',
      'Computation: 8 + 9 + 2 − 1.5 − 0.5 = ₹17 crore (revaluation reserve ignored) — eligible; the PCS may certify.'
    ])
  ]);
  add('ifsca-08-t06', [
    J26(5, 'Goldstream International DMCC, a Dubai supplier with nine years in bullion, net worth USD 8.2 million and six years’ DMCC membership, applied as a QS-LPTM on IIBX but gave no evidence of the interest-free security deposit. Assess eligibility.', [
      'QS-LPTM conditions: 5 years supplying precious metals; net worth of USD 10 million on latest audited statements; 5 years’ cumulative and continuous membership of LBMA, COMEX, SGEI, DMCC, Borsa Istanbul or another specified body; minimum interest-free security deposit as IIBX specifies; further documents on request.',
      'Onboarding: common application form to IIBX and IIDIL; SOPs; IIDIL due diligence for the BDR account with a linked vault manager; IFSCA KYC/AML rules apply.',
      'Application: experience and membership met; net worth short (USD 8.2 million < 10 million) and no security deposit — not eligible yet.'
    ])
  ]);
  add('ifsca-08-t11', [
    J26(5, 'Aurex Bullion Exchange IFSC Ltd, independent of any MII, decided against a Chief Legal Officer on cost grounds and sent bye-law amendments to IFSCA without legal review; IFSCA questioned its legal governance. Is a director’s view that no CLO is required correct?', [
      'Reg 33, IFSCA (Bullion Market) Regulations, 2025: a bullion exchange or clearing corporation that is not a subsidiary of an MII or a joint venture of MIIs must appoint a Chief Legal Officer.',
      'CLO functions: manage legal risk; draft and vet bye-laws and amendments before submission to IFSCA; vet cross-border legal documents; other functions set by the board or IFSCA.',
      'Conclusion: the view is wrong; Aurex must appoint a CLO.'
    ])
  ]);
  L['ifsca-08'].push({
    id: 'ifsca-08-t12', title: 'Open-book kit: Chapter 8',
    key: 'A one-page finder for IIBX: qualified jewellers, suppliers, exchange ownership and officers.',
    body: [
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Qualified jeweller HS codes', '7108, 7113, 7114, 7118'],
        ['Qualified jeweller turnover test', '60% in each of last 3 years and current year, or 90% in last year and current year'],
        ['Qualified jeweller net worth', '₹15 crore (SEZ units ₹5 crore, 35% turnover, ₹5 crore exports)'],
        ['Net worth review by IIBX', 'Half-yearly'],
        ['QS-LPTM', '5 years’ business; USD 10 million net worth; 5 years’ membership; security deposit'],
        ['Bullion exchange net worth', 'USD 10 million; auditor’s certificate by 30 September'],
        ['Ownership', 'Anchor ≥26% (exchange) or ≥51% (MII JV); others ≤25%'],
        ['Compliance Officer report', 'Quarterly, within 45 days'],
        ['Chief Risk Officer report', 'Half-yearly, within 90 days'],
        ['Chief Legal Officer', 'Compulsory unless MII subsidiary or MII joint venture (reg 33)']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 8 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'Chief Legal Officer of an independent bullion exchange', '5'],
        ['June 2026', 'Net worth computation for a jeweller trading on IIBX', '5'],
        ['June 2026 (Q 4A)', 'QS-LPTM eligibility (net worth, security deposit)', '5']
      ] },
      { type: 'tip', text: 'Eligibility tests in this chapter are cumulative: a supplier meeting experience and membership still fails on net worth or a missing security deposit. State each condition, then say which ones fail.' }
    ]
  });

  /* ── Chapter 9 ── */
  add('ifsca-09-t06', [
    J26(5, 'NewPay IFSC Ltd asked IFSCA to refer it to the UK FCA under a FinTech Bridge; PaySphere (Singapore) was referred to IFSCA by MAS. Do the terms of the outbound and inbound referrals mirror each other?', [
      'FinTech Bridge: a formal partnership between IFSCA and an overseas regulator giving access to each other’s ecosystems, knowledge sharing, cross-border testing and regulatory support.',
      'Overseas Regulatory Referral Mechanism: IFSCA refers IFSC fintechs abroad or receives referrals from abroad.',
      'Any applicant is governed strictly by the MoU or special arrangement between IFSCA and that regulator; each bridge has its own terms.',
      'Conclusion: they do not mirror — NewPay follows the IFSCA–FCA arrangement, PaySphere the IFSCA–MAS one.'
    ])
  ]);
  add('ifsca-09-t10', [
    J26(5, 'Crestline IFSC Services Ltd, a subsidiary of a UK-regulated financial group, applied for a captive GIC unit serving its non-resident group entities, but its plan also offered data processing to an Indian associate that is not a group entity. Advise.', [
      'GIC unit: set up in the IFSC by an entity of a financial institution group (directly or through a third party) under a permitted model — captive, build-operate-transfer, joint venture, hybrid or other.',
      'Eligibility: group regulated in a FATF-compliant jurisdiction; support services for financial products; serves non-resident entities; SEZ approvals.',
      'Application: serving a resident entity outside the group breaches the GIC scope; remove the domestic service from the business plan. (The 2025 Regulations allow Indian group entities up to 10% of revenue, but an associate outside the group definition is not covered.)'
    ])
  ]);
  L['ifsca-09'].push({
    id: 'ifsca-09-t11', title: 'Open-book kit: Chapter 9',
    key: 'A one-page finder for fintech entities, sandboxes, incentives, PSPs and GICs.',
    body: [
      { type: 'table', label: 'Numbers', title: 'Figures to remember', rows: [
        ['Item', 'Figure'],
        ['Full FE authorisation', 'Revenue in at least 1 of last 3 years'],
        ['Sandbox preliminary application examined', 'Within 30 days'],
        ['In-principle approval / conditions', '60 days / 30 days'],
        ['Testing period', '12 months + 6'],
        ['Report after revocation', 'Within 30 days'],
        ['Grants (₹ lakh)', 'Start-up 15; PoC 50; sandbox 30; green 75; accelerator 10; listing 15'],
        ['Grant condition', 'No use in another jurisdiction for 3 years; refund with 8% simple interest'],
        ['Grant disbursement', 'About 30 working days'],
        ['PSP fresh application after refusal', '6 months'],
        ['GIC: Indian group entities', 'Up to 10% of revenue']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 9 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'FinTech Bridge and overseas referrals: separate MoU terms', '5'],
        ['June 2026 (Q 4A)', 'GIC unit serving a domestic non-group associate', '5']
      ] }
    ]
  });

  /* ── Chapter 10 ── */
  add('ifsca-10-t05', [
    J26(5, 'Meridian Capital Markets IFSC Ltd, a CMI and trading member, had its FY 2024-25 compliance audit done by a practising advocate, filed the report with IFSCA on 15 October 2025, and did not file it with its exchange. Assess the lapses.', [
      'Reg 25 (CMI Regulations; the guideline answer cites the 2021 Regulations): annual compliance audit by a member of ICAI, ICSI or ICMAI or a person authorised to audit abroad; report to IFSCA by 30 September; trading members, clearing members and DPs also file with their exchange, clearing corporation or depository.',
      'Lapses: ineligible auditor (advocate); late filing (15 October); no copy to the exchange.'
    ])
  ]);
  L['ifsca-10'].push({
    id: 'ifsca-10-t13', title: 'Open-book kit: Chapter 10',
    key: 'A one-page finder for capital market intermediaries: net worth, officers, obligations and category rules.',
    body: [
      { type: 'table', label: 'Numbers', title: 'Net worth by category', rows: [
        ['Category', 'Net worth'],
        ['Debenture trustee', 'USD 1.5 million'],
        ['Custodian', 'USD 1 million'],
        ['Credit rating agency', 'USD 200,000'],
        ['Investment banker', 'USD 100,000'],
        ['Distributor', 'USD 50,000'],
        ['Investment adviser, research entity, ERDPP', 'USD 25,000'],
        ['Several registrations', 'Highest single requirement, not the total']
      ] },
      { type: 'table', label: 'Numbers', title: 'Other figures to remember', rows: [
        ['Item', 'Figure'],
        ['Principal Officer / Compliance Officer experience', '3 / 2 years'],
        ['Records', '8 years'],
        ['Change of key officers; branch change in control', 'Intimate within 15 days'],
        ['Compliance audit report', 'By 30 September (also to exchange, CC or depository if a member/DP)'],
        ['Investment adviser contrary trade bar', '15 days (revised view to clients 24 hours before)'],
        ['Underwriting limit', '20 × net worth'],
        ['Research disclosure', 'Holding of 1% or more'],
        ['Issuer reports to debenture trustee', '7 days of Board meeting or 45 days of quarter end']
      ] },
      { type: 'table', label: 'Past questions', title: 'Chapter 10 in recent papers', rows: [
        ['Session', 'Asked', 'Marks'],
        ['June 2026', 'Annual compliance audit: auditor, deadline, filing with exchange', '5']
      ] }
    ]
  });
})();
