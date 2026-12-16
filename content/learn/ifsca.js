/* content/learn/ifsca.js — IFSCA (Regulations, Listing and Compliances), CS Professional Group 1 Paper 4.
   Source: ICSI study material, CS Professional. Shape documented in content/learn/index.js. */
LEARN.ifsca = LEARN.ifsca || {};

/* ───────────── Chapter 1 · International Financial Services Centres: An Introduction ───────────── */
LEARN.ifsca['ifsca-01'] = [
  {
    id: 'ifsca-01-t01', title: 'What an IFSC is and why India built one',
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
    id: 'ifsca-01-t02', title: 'GIFT City: developer, zones and business focus',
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
    id: 'ifsca-01-t03', title: 'Domestic Tariff Area and SEZ area compared',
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
    id: 'ifsca-01-t04', title: 'How IFSCs evolved and why they matter',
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
    id: 'ifsca-01-t05', title: 'Legal foundation and authorities of GIFT SEZ and IFSC',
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
    id: 'ifsca-01-t06', title: 'Sectoral regulations, supervision and global alignment',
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
    id: 'ifsca-01-t07', title: 'Setting up an IFSC business unit: eight steps',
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
    id: 'ifsca-01-t08', title: 'Setting up a non-IFSC (SEZ) unit',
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
    id: 'ifsca-01-t09', title: 'Financial activities permitted in an IFSC',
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
    id: 'ifsca-01-t10', title: 'Tax benefits and incentives in GIFT IFSC',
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
    id: 'ifsca-01-t11', title: 'Companies Act relaxations for IFSC companies',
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
    id: 'ifsca-02-t01', title: 'From many regulators to one: the road to IFSCA',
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
    id: 'ifsca-02-t02', title: 'The Authority: establishment and composition',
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
    id: 'ifsca-02-t04', title: 'Powers of IFSCA over financial products, services and institutions',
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
    id: 'ifsca-02-t05', title: 'Functions of IFSCA',
    key: 'Section 13 makes it IFSCA’s duty to develop and regulate financial products, services and institutions in IFSCs, covering what earlier regulators had already permitted, anything else the Central Government notifies, recommending new products and institutions to that Government, and any other prescribed function.',
    body: [
      { type: 'section', act: 'International Financial Services Centres Authority Act, 2019', sec: '13', name: 'Functions of Authority', text: 'It is the duty of the Authority to develop and regulate the financial products, financial services and financial institutions in the International Financial Services Centres. Its powers and functions include regulating (a) those already permitted by any regulator before the Act commenced, and (b) such others as the Central Government notifies; (c) recommending to the Central Government further products, services and institutions that may be permitted; and (d) such other functions as may be prescribed.' },
      { type: 'p', text: 'The dual mandate is the point to remember: unlike most domestic regulators, IFSCA is charged by statute with developing the market as well as regulating it, which is why it issues incentive schemes, sandboxes and consultation papers alongside its rulebooks.' }
    ]
  },
  {
    id: 'ifsca-02-t06', title: 'Business segments in GIFT IFSC',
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
    id: 'ifsca-02-t07', title: 'IFSCA and sustainable economic growth',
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
    id: 'ifsca-02-t08', title: 'Powers taken over from RBI, SEBI, IRDAI and PFRDA',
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
    id: 'ifsca-02-t09', title: 'Key IFSCA regulations by sector',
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
    id: 'ifsca-02-t10', title: 'FinTech, innovation and the regulatory sandbox',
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
    id: 'ifsca-02-t11', title: 'Market infrastructure institutions in GIFT IFSC',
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
    id: 'ifsca-02-t12', title: 'Investor protection and complaint handling',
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
    id: 'ifsca-02-t13', title: 'Enforcement powers, penalties and appeals',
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
    id: 'ifsca-03-t01', title: 'Fund management and the FME',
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
    id: 'ifsca-03-t02', title: 'Three categories of FME',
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
    id: 'ifsca-03-t03', title: 'Registration conditions: track record, net worth, fit and proper',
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
    id: 'ifsca-03-t06', title: 'Venture Capital Schemes',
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
    id: 'ifsca-03-t07', title: 'Restricted (non-retail) schemes',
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
    id: 'ifsca-03-t08', title: 'Retail schemes',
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
    id: 'ifsca-03-t10', title: 'Valuation of scheme assets',
    key: 'FMEs and fiduciaries must value scheme assets under the Sixth Schedule norms through an independent service provider, such as a fund administrator, custodian, IFSCA-registered credit rating agency or IBBI-registered valuer, except for a fund of funds whose underlying regulated schemes are already independently valued.',
    body: [
      { type: 'p', text: 'Independent valuation protects investors because NAV drives subscriptions, redemptions, performance fees and disclosures. The manager cannot value its own portfolio; the valuer must be independent, and the fiduciaries oversee compliance with the valuation norms.' }
    ]
  },
  {
    id: 'ifsca-03-t11', title: 'Investment Trusts (REITs and InvITs) in the IFSC',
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
    id: 'ifsca-03-t12', title: 'General obligations of an FME',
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
    id: 'ifsca-03-t14', title: 'Third-party fund management, SPVs and co-investment',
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
    id: 'ifsca-03-t15', title: 'ESG obligations and the IFSCA Stewardship Code',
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
    id: 'ifsca-03-t16', title: 'Taxation of funds and investors in the IFSC',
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
    id: 'ifsca-04-t01', title: 'Listing in the IFSC: regulations, scope and general conditions',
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
    id: 'ifsca-04-t02', title: 'IPO eligibility, SR shares and offer for sale',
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
    id: 'ifsca-04-t03', title: 'IPO process: lead manager, exchange approval and offer document',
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
    id: 'ifsca-04-t04', title: 'IPO terms: pricing, offer period, public float, subscription and allotment',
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
    id: 'ifsca-04-t05', title: 'Green shoe option and lock-in',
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
    id: 'ifsca-04-t06', title: 'Follow-on public offers, including fast track',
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
    id: 'ifsca-04-t07', title: 'Secondary listing and listing without a public offer',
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
    id: 'ifsca-04-t08', title: 'SPACs: eligibility, issue structure and escrow',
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
    id: 'ifsca-04-t10', title: 'Rights issue, preferential issue and QIP frameworks',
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
    id: 'ifsca-04-t11', title: 'Depository receipts and debt securities',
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
    id: 'ifsca-04-t12', title: 'ESG-labelled debt securities',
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
    id: 'ifsca-04-t13', title: 'Transition bonds framework',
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
    id: 'ifsca-04-t14', title: 'Greenwashing and IFSCA’s five principles',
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
    id: 'ifsca-04-t15', title: 'Listing obligations: principles, compliance officer and event disclosure',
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
    id: 'ifsca-04-t17', title: 'Direct listing of Indian companies in GIFT IFSC',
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
    id: 'ifsca-05-t01', title: 'Insurance, reinsurance and the IFSC Insurance Office',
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
    id: 'ifsca-05-t02', title: 'Regulatory framework and IFSCA’s role in insurance',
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
    id: 'ifsca-05-t03', title: 'Who may apply, and MGAs and Lloyd’s',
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
    id: 'ifsca-05-t04', title: 'Eligibility conditions for an IIO',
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
    id: 'ifsca-05-t05', title: 'Registration procedure and commencement',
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
    id: 'ifsca-05-t06', title: 'Permissible activities and business from the DTA',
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
    id: 'ifsca-05-t07', title: 'Capital, NOF and solvency requirements',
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
    id: 'ifsca-05-t09', title: 'Re-insurance strategy and programme (RSRP)',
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
