/* content/learn/crvi.js — CRVI (Corporate Restructuring, Valuation and Insolvency).
   Source: ICSI study material, CS Professional. Shape documented in content/learn/index.js. */
LEARN.crvi = LEARN.crvi || {};

/* ───────────── Chapter 1 · Types of Corporate Restructuring ───────────── */
LEARN.crvi['crvi-01'] = [
  {
    id: 'crvi-01-t01', title: 'Corporate restructuring: meaning, organic and inorganic growth',
    key: 'Corporate restructuring is the significant redesign of a company’s business model, assets and liabilities, ownership, management or financial structure to meet challenges and raise shareholder value; growth is organic when it comes from within without changing the corporate entity, and inorganic when it comes through mergers, acquisitions, takeovers, demergers and similar moves that change the entity, which lets a firm skip rungs on the growth ladder.',
    body: [
      { type: 'p', text: 'The Oxford dictionary describes restructuring as reorganising a company to achieve greater efficiency and profit or to adapt to a changing market. In practice it means rearranging assets, liabilities, businesses and people so that future cash flows grow, market share and brand strengthen, and synergies are captured. Organic growth can itself involve internal capital or business restructuring; inorganic growth brings an instant jump in workforce, customers, infrastructure and revenues.' },
      { type: 'list', items: [
        'Restructuring helps achieve economies of scale, global competitiveness, the right size, and lower operating and administrative costs.',
        'Triggers: competition, an adverse economic climate, technology change, or a decision to move in a new direction.',
        'Peter Drucker saw the biggest change in corporate culture as relationships based on partnership rather than ownership, which is why alliances and joint ventures sit alongside mergers in the restructuring toolkit.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t02', title: 'How restructuring developed in India',
    key: 'Before liberalisation, mergers were rare and mostly friendly because the MRTP Act, 1969 imposed a burdensome approval process and industrial licensing restricted business; Swraj Paul’s unsuccessful hostile bids for Escorts and DCM in the early 1980s were early takeover attempts; after the 1991 Industrial Policy relaxed licensing, foreign investment and technology transfer, Indian companies began restructuring to reach global scale.',
    body: [
      { type: 'list', items: [
        'The module dates the Swraj Paul bids to 1988; they were launched in 1983, using the NRI portfolio investment route, and were blocked by the companies’ refusal to register the transfers.',
        'The MRTP Act was replaced by the Competition Act, 2002, whose merger control (combination) provisions came into force on 1 June 2011.',
        'SEBI’s first takeover regulations came in 1994, replaced in 1997 and again by the 2011 Takeover Regulations.',
        'Corporate restructuring now runs under the Companies Act, 2013 (with NCLT), SEBI regulations, the Competition Act, FEMA, tax law and the IBC.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t03', title: 'Need, scope and motives of restructuring',
    key: 'Restructuring aims to raise shareholder value, move surplus cash from one business to finance growth in another, exploit inter-dependence between businesses, reduce risk, build core competencies, gain tax advantages (such as setting off a loss-making company’s losses), compete globally and gain market share; financial motives include lower risk, better asset values, access to capital and tax benefits, while others include better marketing and management, new products, synergy, eliminating competition and reviving sick or insolvent companies.',
    body: [
      { type: 'list', items: [
        'Focus on core business, synergy, lower operating costs and better use of managerial talent.',
        'Diversification can lower business risk and protect a minimum return.',
        'Merging a sick unit into a healthy one can let unabsorbed depreciation and accumulated losses be set off, subject to tax law conditions.',
        'Restructuring lets a company exploit strategic assets such as monopolies, goodwill and exclusive licences.'
      ] },
      { type: 'example', text: 'ABC Ltd has surplus cash but no viable projects; XYZ Ltd has viable projects but no money. Merging them puts ABC’s cash to work on XYZ’s projects: ABC’s shareholders earn a return on idle funds, XYZ avoids costly borrowing, and the combined company is worth more than the two apart.' }
    ]
  },
  {
    id: 'crvi-01-t04', title: 'Types of restructuring: financial, market, technological, organisational',
    key: 'Financial restructuring reorganises the capital base and funding, through equity restructuring (buy-back, alteration and reduction of capital) and debt restructuring, often to revive a distressed firm without liquidation; market restructuring decides which product-market segments to serve on core competencies; technological restructuring responds to new technology, often through alliances, retraining and some lay-offs; organisational restructuring changes internal structures and processes, expanding or eliminating departments.',
    body: [
      { type: 'list', items: [
        'Financial restructuring is driven by poor performance, competition, loss of market share or new opportunities.',
        'Joint ventures, strategic alliances and franchising are common tools of market and technological restructuring.',
        'TCS refocused on cloud, agile and automation; Disney reorganised its technology and parks divisions, cutting some roles and creating others.',
        'Organisational change needs cooperation at every level of the workforce.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t05', title: 'Legal framework and Chapter XV of the Companies Act',
    key: 'Restructuring is governed mainly by Chapter XV of the Companies Act, 2013 (ss.230–240) with the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016, Chapter IV and the Share Capital and Debentures Rules, 2014 (buy-back), the NCLT reduction of capital rules, the Income-tax Act, accounting standards, FEMA, the Competition Act, stamp laws, SEBI regulations, the IBC and intellectual property law.',
    body: [
      { type: 'list', items: [
        's.230 compromise or arrangement with creditors and members; s.231 Tribunal’s power to enforce it.',
        's.232 merger and amalgamation; s.233 fast-track merger of small, start-up and holding–wholly owned subsidiary companies; s.234 cross-border mergers.',
        's.235 acquisition of shares of dissenting shareholders after a 90% approved scheme or contract; s.236 purchase of minority shareholding by a 90% holder.',
        's.237 Central Government’s power to amalgamate companies in public interest.',
        's.238 registration of offers of schemes involving share transfers; s.239 preservation of books of amalgamated companies; s.240 liability of officers for offences committed before the merger.',
        'The Income-tax Act, 2025 replaces the 1961 Act from 1 April 2026; tax definitions cited in this chapter (amalgamation, demerger, slump sale) carry over in renumbered sections.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t06', title: 'Mergers and acquisitions: why companies do them',
    key: 'M&A transfers or combines ownership of companies or business units so that the combined value exceeds the sum of the parts (synergy through higher revenues and lower costs); motives include growing faster than organic growth allows, pre-empting competitors, dominating a sector (subject to competition law), tax benefits, economies of scale, acquiring technology and widening market reach and investor visibility; deals are done by buying assets, buying shares, or exchanging shares for assets or for shares.',
    body: [
      { type: 'list', items: [
        'Transactions include mergers, acquisitions, amalgamations, consolidations, tender offers, purchases of assets and management buy-outs.',
        'An acquisition may be a business transfer (slump sale or itemised sale) or a share purchase (primary or secondary); a merger route may be an amalgamation or a demerger.',
        'M&A tends to come in waves, because one rival’s move prompts others to respond.',
        'Success depends on actually capturing the promised synergy; many deals fail on integration.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t07', title: 'Merger and amalgamation',
    key: 'Neither term is defined in the Companies Act; a merger is the fusion of companies in which one or more lose their identity into a single company, while an amalgamation blends undertakings into a new or existing company (absorption) so that the amalgamating companies dissolve and their shareholders become shareholders of the amalgamated company; for tax, s.2(1B) of the Income-tax Act, 1961 treats it as an amalgamation only if all property and all liabilities pass and holders of at least three-fourths in value of shares become shareholders of the amalgamated company.',
    body: [
      { type: 'section', act: 'Income-tax Act, 1961', sec: '2(1B)', name: 'Amalgamation', text: 'Amalgamation, in relation to companies, means the merger of one or more companies with another company or the merger of two or more companies to form one company in such a manner that (i) all the property of the amalgamating company or companies immediately before the amalgamation becomes the property of the amalgamated company; (ii) all the liabilities of the amalgamating company or companies immediately before the amalgamation become the liabilities of the amalgamated company; (iii) shareholders holding not less than three-fourths in value of the shares in the amalgamating company or companies (other than shares already held by the amalgamated company or its nominee or subsidiary) become shareholders of the amalgamated company, otherwise than as a result of the acquisition of property by purchase or by distribution on winding up.' },
      { type: 'list', items: [
        'Transferor (amalgamating) company: the one that merges and dissolves. Transferee (amalgamated) company: the one that survives or is formed.',
        'Amalgamation in the nature of merger: A and B are wound up without liquidation and a new company C takes over both; absorption: existing A takes over B, which is dissolved; external reconstruction: a new company X takes over existing Y.',
        'Accounting: the module cites AS 14; companies on Ind AS apply Ind AS 103 (business combinations, including Appendix C for common control).',
        'Reasons: cash resources, eliminating competition, tax, scale, shareholder value, diversification, managerial effectiveness, reviving weak units, survival and sustained growth.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t08', title: 'Types of merger',
    key: 'A horizontal merger combines direct competitors in the same products and markets for scale and market power; a vertical merger combines firms at different stages of the same supply chain; a conglomerate merger combines unrelated businesses; a congeneric merger combines related businesses sharing customers, functions or technology but with different product lines; and a reverse merger runs the other way to the usual direction (a private company taking over a listed one, a smaller or loss-making company absorbing a bigger or profitable one, or a parent merging into its subsidiary).',
    body: [
      { type: 'list', items: [
        'Horizontal: Facebook’s US$1 billion purchase of Instagram (2012) in photo sharing; PVR and INOX (announced 2022, effective February 2023) combining multiplex chains. The module lists PVR–INOX under congeneric, but two cinema chains are a textbook horizontal merger.',
        'Vertical: a shoemaker merging with its long-standing leather supplier to cut costs.',
        'Conglomerate: a watch maker buying a cement company; the main aim is size or diversification.',
        'Congeneric: a computer maker combining with a UPS maker; Citicorp and Travelers (1998, US$70 billion) forming Citigroup, banking with insurance.',
        'HDFC Ltd–HDFC Bank, announced April 2022 and effective 1 July 2023, joined a housing finance company and a bank: related financial services with different products, and also a reverse merger of a parent into its subsidiary.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t09', title: 'Reverse merger',
    key: 'A reverse merger lets a private company become listed by merging into a listed shell without an IPO, or, in the wider Indian usage, describes a smaller, weaker or loss-making company absorbing a larger or profitable one, or a parent merging into its subsidiary; reasons include carrying forward tax losses, scale and marketing benefits, and preserving licences, trademarks and other rights held by the surviving entity.',
    body: [
      { type: 'p', text: 'Indian examples include ICICI into ICICI Bank (2002), Godrej Soaps into loss-making Gujarat Godrej Innovative Chemicals, and HDFC Ltd into HDFC Bank (2023).', ref: 'cs-01' },
      { type: 'casestudy', ref: 'cs-01', text: 'HDFC Ltd–HDFC Bank: the parent merged into its subsidiary because the bank held the banking licence the combined business needed; the deal created a balance sheet of over ₹40 lakh crore and required RBI, SEBI, CCI, IRDAI, PFRDA and NCLT approvals.' },
      { type: 'list', items: [
        'Where the listed shell is used to list a private company, SEBI scrutinises the scheme closely; under the SEBI master circular on schemes, an unlisted company merging into a listed one must meet conditions so that the route is not used to bypass IPO rules.',
        'The module also cites Cairn India’s merger into Vedanta (2017); that was a subsidiary merging into its parent, so it is not a reverse merger in the parent-into-subsidiary sense.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t10', title: 'Acquisition, takeover and other M&A forms',
    key: 'An acquisition is the purchase of another entity’s shares, equity interests or assets so that control changes while both companies keep their separate identity (a takeover if hostile); a consolidation forms a new company whose shares go to both sets of shareholders; a tender offer is a direct offer to shareholders at a set price; an asset purchase buys assets (common in bankruptcy); a management buy-out is purchase of the business by its managers; and under the IBC a resolution applicant may acquire an insolvent company through an approved resolution plan.',
    body: [
      { type: 'list', items: [
        'Acquisitions cited: Snapdeal–Freecharge (about US$400 million), Flipkart–Myntra (about US$300–330 million), Ola–TaxiForSure (about US$200 million).',
        'Merger versus acquisition: in a merger two firms of comparable size combine and the old entities give way to one; in an acquisition one usually larger firm buys another and no new company emerges. Commercially the distinction is often blurred.',
        'A stock swap exchanges target shares for acquirer shares at a ratio based on careful valuation of both.',
        'The module gives Facebook–Instagram and Disney–Fox as consolidations; both were acquisitions in which the buyer survived. Citicorp–Travelers forming Citigroup is the better consolidation example.',
        'A successful MBO needs a profitable business with good prospects, a committed and balanced team, a willing seller at a realistic price, and a deal that future cash flows can fund.',
        'Tata Steel acquired Bhushan Steel under the IBC for about ₹35,200 crore in 2018.'
      ] },
      { type: 'example', text: 'ABC Ltd’s shares trade at ₹150. An investor offers shareholders ₹180 a share, conditional on acquiring at least 51%. That is a tender offer: the bid goes directly to shareholders, and the 20% premium is the price of control. In India, such an offer for a listed company would have to follow the SEBI Takeover Regulations, which require an open offer for at least 26% once 25% is crossed.' }
    ]
  },
  {
    id: 'crvi-01-t11', title: 'Recent Indian M&A deals',
    key: 'Major deals include Tata’s purchase of Air India from the Government (January 2022) and Air India’s merger with Vistara (completed November 2024), Adani’s acquisition of Ambuja Cements and ACC (September 2022), the Vodafone India–Idea Cellular merger (completed August 2018 after SEBI, CCI, DoT and NCLT approvals), and Flipkart’s acquisition of eBay India (2017).',
    body: [
      { type: 'p', text: 'The Vodafone–Idea merger shows the approvals a large scheme needs.', ref: 'cs-02' },
      { type: 'casestudy', ref: 'cs-02', text: 'Vodafone India and Idea Cellular combined in August 2018 to create India’s largest telecom operator by subscribers (about 408 million, 35% market share), needing stock exchange, SEBI, CCI, FDI, DoT and NCLT approvals; its later financial distress shows that size alone does not guarantee success.' },
      { type: 'list', items: [
        'Adani became India’s second-largest cement maker after UltraTech.',
        'eBay invested US$500 million in Flipkart in exchange for its India business; after Walmart bought control of Flipkart in 2018, eBay exited and relaunched its own India site briefly.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t12', title: 'Demerger',
    key: 'A demerger transfers one or more undertakings of a company (the demerged company) to another company (the resulting company), usually with the demerged company’s shareholders getting proportionate shares in the resulting company; for tax neutrality, s.2(19AA) of the Income-tax Act requires a scheme under ss.230–232, transfer of all property and liabilities of the undertaking at book values, proportionate issue of shares, at least three-fourths in value of shareholders becoming shareholders of the resulting company, and transfer as a going concern.',
    body: [
      { type: 'list', items: [
        '“Undertaking” includes a part, unit, division or business activity taken as a whole, but not individual assets or liabilities that do not make up a business.',
        'Liabilities transferred include those arising from the undertaking’s operations, specific loans used solely for it, and a share of general borrowings in the ratio of assets transferred to total assets.',
        'Under s.72A(4), losses and unabsorbed depreciation directly relatable to the transferred undertaking move to the resulting company; others are apportioned in the ratio of assets transferred and retained.',
        'Contracts of the demerged undertaking pass automatically unless the contract restricts transfer.',
        'Examples: the Reliance group demerger (2005–06) into four resulting companies; Whitbread’s demerger plan for Costa Coffee (eventually sold to Coca-Cola in 2019); the Haldiram FMCG demerger approved by CCI in April 2023.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t13', title: 'Forms of demerger: divestiture, spin-off, split-up, split-off, carve-out',
    key: 'A divestiture sells a business or assets, usually for cash; a spin-off distributes shares of a new company carrying a division to the parent’s shareholders pro rata; a split-up divides the whole company into new companies and the parent is liquidated; a split-off gives some shareholders shares of the separated unit in exchange for their parent shares; and an equity carve-out sells part of a subsidiary’s shares to the public so that it lists separately.',
    body: [
      { type: 'list', items: [
        'Spin-offs let focused businesses unlock value; the spun-off shares may be volatile at first as unwilling holders sell.',
        'A split-off does not require pro rata distribution; shareholders choose to exchange.',
        'Carve-out examples: Indiabulls’ commercial office business; L&T’s asset-light strategy of selling stakes in subsidiaries; the Government’s 10% sale of Coal India through an offer for sale in 2017 (strictly a disinvestment rather than a carve-out).',
        'In April 2023 CCI approved the demerger of the FMCG businesses of Haldiram Snacks (Delhi family) and Haldiram Foods (Nagpur family) into a new company, Haldiram Snacks Food, owned 56:44 by their shareholders.',
        'Pfizer’s sale of its infant nutrition business to Nestlé (2012) is a divestiture.'
      ] },
      { type: 'example', text: 'Parent Ltd has 10 crore shares and three divisions. In a spin-off of its chemicals division into Chem Ltd, every shareholder gets one Chem share for each Parent share and keeps the Parent shares, so ownership of both companies mirrors the old ownership. In a split-off, shareholders who want Chem must surrender some Parent shares, so after the exchange the two shareholder groups differ. In a split-up, Parent would transfer all three divisions to three new companies, distribute their shares and be dissolved.' }
    ]
  },
  {
    id: 'crvi-01-t14', title: 'Slump sale',
    key: 'A slump sale, under s.2(42C) of the Income-tax Act, is the transfer of one or more undertakings for a lump sum consideration without values being assigned to individual assets and liabilities; it is widely used to sell or reorganise a division as a going concern, and under the Companies Act the sale or lease of the whole or substantially the whole of an undertaking needs a special resolution under s.180(1)(a).',
    body: [
      { type: 'list', items: [
        'Since the Finance Act, 2021, s.2(42C) covers any “transfer”, not just a “sale”, so transfers for shares or other non-cash consideration also count; this overrides the old distinction drawn in R.R. Ramakrishna Pillai.',
        'For s.180, an undertaking is one in which investment exceeds 20% of net worth or which generates 20% of total income in the previous year; “substantially the whole” means 20% or more of the undertaking’s value.',
        'Reasons: shed poor performers, strengthen finances, remove negative synergy and gain tax or regulatory advantages.'
      ] },
      { type: 'caselaw', ref: 'cs-03', text: 'CIT v R.R. Ramakrishna Pillai (SC, 1967): a transfer of business assets to a company in return for its shares is an exchange, not a sale, because the consideration is not money.' }
    ]
  },
  {
    id: 'crvi-01-t15', title: 'Divestiture, joint ventures and strategic alliances',
    key: 'Divestiture sells or closes a business, usually for cash rather than shares, to free resources for core operations, typically because of losses, negative cash flow, poor fit, weak competitiveness, better alternatives or legal pressure; a joint venture pools resources of two or more parties for a specific project, either through a separate company (equity JV) or by contract (non-equity JV); a strategic alliance shares resources for a mutually beneficial project without forming a new entity.',
    body: [
      { type: 'list', items: [
        'Nestlé sold its US chocolate brands (Butterfinger, Baby Ruth, Crunch) to Ferrero for US$2.8 billion in 2018 to focus on healthier, faster-growing products.',
        'Equity JVs: Tata SIA Airlines (Vistara, merged into Air India in November 2024) and Tata Starbucks.',
        'Non-equity JVs: technical service, franchise, brand-use, management and construction contracts.',
        'Alliances: Nike and Boeing outsource much production to partners; ICICI Bank and Vodafone launched m-pesa; Etihad’s 24% stake in Jet Airways (2013). Jet stopped flying in 2019 and the Supreme Court ordered its liquidation in November 2024.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t16', title: 'Financial restructuring and debt restructuring',
    key: 'Financial restructuring is any substantial change in a company’s capital structure, ownership or business portfolio designed to raise firm value; internal reconstruction reduces liabilities by negotiation with banks, creditors, debenture holders and shareholders; debt restructuring reduces or reschedules secured and unsecured long-term debt and renegotiates short-term borrowings, and a debt-equity swap converts debt into shares.',
    body: [
      { type: 'p', text: 'Gammon India shows lenders converting debt into control and then breaking up the company.', ref: 'cs-04' },
      { type: 'casestudy', ref: 'cs-04', text: 'Gammon India (2015–16): sixteen banks led by ICICI Bank invoked Strategic Debt Restructuring and converted debt into 63.07% equity, but finding no buyer for the whole company they split it into power T&D, EPC and residual businesses and sold parts to different buyers.' },
      { type: 'p', text: 'RBI withdrew SDR, CDR, S4A and the other restructuring schemes by its circular of 12 February 2018; restructuring of stressed loans now follows the Prudential Framework for Resolution of Stressed Assets of 7 June 2019 (an inter-creditor agreement within a 30-day review period), and insolvency under the IBC.' }
    ]
  },
  {
    id: 'crvi-01-t17', title: 'Alteration of share capital',
    key: 'Under s.61 a limited company with share capital may, if its articles allow, alter its memorandum by ordinary resolution in general meeting to increase authorised capital, consolidate and divide shares into larger units (with Tribunal approval if voting percentages change), convert fully paid shares into stock and back, sub-divide shares (keeping the paid/unpaid proportion), or cancel shares never taken up (which is not a reduction of capital).',
    body: [
      { type: 'list', items: [
        'Authorised (nominal) capital, s.2(8): the maximum share capital the memorandum authorises.',
        'Notice of alteration goes to the ROC in Form SH-7 within 30 days (s.64).',
        'Equity restructuring covers alteration, reduction and buy-back; it is heavily regulated because it changes how residual cash flows are shared.'
      ] },
      { type: 'example', text: 'A company with 10,00,000 shares of ₹10 each, ₹8 paid, sub-divides them into shares of ₹5 each. Each holder now has 20,00,000 shares of ₹5 with ₹4 paid on each, keeping the same 80% paid-up proportion; the paid-up capital stays ₹80 lakh.' }
    ]
  },
  {
    id: 'crvi-01-t18', title: 'Reduction of share capital: modes and exceptions',
    key: 'Under s.66 a company limited by shares (or by guarantee with share capital) may, if its articles allow, by special resolution and with NCLT confirmation, reduce its share capital in any way, in particular by extinguishing or reducing liability on unpaid capital, cancelling paid-up capital that is lost or unrepresented by assets, or paying off capital in excess of its needs; surrender and forfeiture of shares, cancellation of unissued shares, redemption of preference shares and lawful buy-backs reduce capital without NCLT confirmation.',
    body: [
      { type: 'list', items: [
        'Reasons: returning surplus to shareholders, writing off losses that block dividends, or as part of a scheme of arrangement.',
        'Reduction is barred if the company is in arrears in repaying deposits or interest on them.',
        'Surrender is valid only if the articles allow it and forfeiture would be justified, or in exchange for new shares of equal value; shares transferred to the company’s nominee instead are not a reduction (Collector of Moradabad v Equity Insurance Co).',
        'Forfeiture is at the company’s initiative; surrender at the member’s.',
        'The module’s round-up attributes reduction to s.61; the power is in s.66.'
      ] },
      { type: 'example', text: 'Three ways to reduce: (1) shares of ₹125 with ₹100 paid become fully paid shares of ₹100, releasing holders from the ₹25 uncalled liability; (2) fully paid shares of ₹100 backed by only ₹75 of assets are reduced to ₹75 each, writing off the lost ₹25 against accumulated losses; (3) fully paid shares of ₹100 are reduced to ₹75 by paying ₹25 a share back to shareholders out of surplus cash.' }
    ]
  },
  {
    id: 'crvi-01-t19', title: 'Reduction of capital: creditors, confirmation and registration',
    key: 'The company petitions NCLT after the special resolution; NCLT notifies the Central Government, ROC, SEBI (for listed companies) and creditors, whose representations within three months are considered (silence means no objection); where creditors are entitled to object, they must consent or be paid or secured; NCLT confirms only if the accounting treatment complies with the accounting standards, with an auditor’s certificate; and the reduction takes effect when the ROC registers the order and minute, which must be filed within 30 days.',
    body: [
      { type: 'list', items: [
        'NCLT considers whether the reduction is fair and equitable to creditors, shareholders and the public.',
        'The ROC’s certificate is conclusive that the requirements were met (Re Walker & Smith; Ladies’ Dress Association v Pulbrook).',
        'Members are liable afterwards only up to the difference between what is paid and the reduced nominal amount; but if a creditor omitted from the list through ignorance is later unpaid, those who were members on registration may be made to contribute as in a winding up.',
        'An officer who conceals a creditor or misrepresents a debt is liable for fraud under s.447.',
        'A reduction may be part of a scheme under s.230, without separate s.66 formalities, if the petition expressly seeks confirmation of the reduction and members approved it (Maneckchowk and Ahmedabad Mfg; the module’s reference to “section 100” is to the 1956 Act).'
      ] },
      { type: 'caselaw', ref: 'cs-05', text: 'British and American Trustee and Finance Corporation v Couper (HL, 1894): the court’s only fixed limit on confirming a reduction is that creditors entitled to object must have consented or been paid or secured.' },
      { type: 'caselaw', ref: 'cs-06', text: 'Reckitt Benckiser (India) Ltd (Delhi HC, 2005): a reduction to cancel public shareholders’ shares was opposed as unnecessary and discriminatory; it was approved after the company let the objectors stay on as shareholders.' }
    ]
  },
  {
    id: 'crvi-01-t20', title: 'Buy-back under the Companies Act: sources and limits',
    key: 'Under s.68 a company may buy back its shares or other specified securities out of free reserves, securities premium or the proceeds of a different kind of security, provided the articles authorise it; the Board may approve up to 10% of paid-up equity capital plus free reserves, a special resolution up to 25% (and equity bought back in a year may not exceed 25% of paid-up equity capital); post-buy-back debt may not exceed twice paid-up capital plus free reserves; securities must be fully paid; there must be a one-year gap after the previous offer; and s.70 bars buy-backs through subsidiaries or investment companies, while in default on deposits, debentures, preference shares, dividends or bank loans (until three years after a default is cured), or while in default of ss.92, 123, 127 or 129.',
    body: [
      { type: 'list', items: [
        'Listed companies must take shareholders’ approval by postal ballot and follow the SEBI Buy-back Regulations, 2018; unlisted companies follow Rule 17.',
        'Methods: proportionately from existing holders, from the open market, or from employees under ESOP or sweat equity schemes.',
        'On buy-back out of free reserves or securities premium, the nominal value bought back goes to a capital redemption reserve (s.69), usable only for fully paid bonus shares.',
        'Advantages: returns surplus cash without NCLT, lifts EPS and return ratios, gives an exit in thin markets, consolidates promoters’ stakes, deters takeovers and supports the share price.',
        'Recent examples: Infosys, TCS, Wipro (tender offer of up to about 27 crore shares in June 2023), HCL Technologies.'
      ] },
      { type: 'example', text: 'A company has paid-up equity of ₹100 crore (10 crore shares of ₹10), free reserves of ₹300 crore and debt of ₹580 crore. Board limit: 10% × 400 = ₹40 crore; special resolution limit: 25% × 400 = ₹100 crore, and at most 2.5 crore shares in the year. It buys 20 lakh shares at ₹500 = ₹100 crore. Afterwards: share capital ₹98 crore; free reserves 300 − 98 (premium element) − 2 (transferred to CRR) = ₹200 crore. Debt ÷ (98 + 200) = 580 ÷ 298 = 1.95, inside the 2:1 limit. Had debt been ₹620 crore, the ratio would be 2.08 and the buy-back would have to be smaller.' }
    ]
  },
  {
    id: 'crvi-01-t21', title: 'Buy-back procedure for unlisted companies (Rule 17)',
    key: 'An unlisted company passes the Board or special resolution with an explanatory statement covering the necessity, class, amount, price and its basis, sources, promoter and director holdings and dealings, no-default confirmation, the Board’s solvency opinion and an auditor’s report; it files a letter of offer in SH-8 and a declaration of solvency in SH-9, sends the offer within 21 days, keeps it open 15–30 days (less if all members agree), accepts proportionately, verifies within 15 days, pays within 7 days from a separate bank account, extinguishes shares within 7 days, keeps a register in SH-10, files a return in SH-11 with an SH-15 certificate within 30 days, and completes the buy-back within a year.',
    body: [
      { type: 'list', items: [
        'Accounts used for the calculation must be no older than six months, or else unaudited accounts reviewed by the auditors.',
        'From the special resolution to closure, no new shares (including bonus) may be issued except on existing conversions; the offer cannot be withdrawn; borrowed money cannot fund it.',
        'After completion, no fresh issue of the same kind for six months except bonus, conversions, ESOPs and sweat equity (s.68(8)).',
        'Default: fine of ₹1 lakh to ₹3 lakh on the company and each officer in default (s.68(11)).'
      ] },
      { type: 'draft', title: 'Special resolution for buy-back of equity shares (unlisted company)', lines: [
        '“RESOLVED THAT pursuant to Article {{number}} of the Articles of Association and sections 68, 69 and 70 of the Companies Act, 2013 read with Rule 17 of the Companies (Share Capital and Debentures) Rules, 2014, the consent of the members be and is hereby accorded to the Company to buy back up to {{number}} fully paid-up equity shares of ₹{{amount}} each, [[representing {{percentage}}% of the total paid-up equity capital]], at a price of ₹{{amount}} per share, for an aggregate amount not exceeding ₹{{amount}}, [[being within 25% of the aggregate of the paid-up equity capital and free reserves as per the audited financial statements for the year ended {{date}}]], out of [[the free reserves and/or securities premium account]] of the Company, from the existing shareholders on a proportionate basis.',
        'RESOLVED FURTHER THAT the buy-back shall be completed within one year from the date of this resolution, [[the post buy-back ratio of debt to paid-up capital and free reserves shall not exceed 2:1]], and a sum equal to the nominal value of the shares bought back shall be transferred to the capital redemption reserve account.',
        'RESOLVED FURTHER THAT the Board be authorised to file the letter of offer in Form SH-8 and the declaration of solvency in Form SH-9 with the Registrar, open a separate bank account, accept the shares tendered, extinguish them and file the return in Form SH-11, and to do all acts necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'crvi-01-t22', title: 'Buy-back of listed securities under SEBI regulations',
    key: 'Listed companies follow both s.68 and the SEBI (Buy-back of Securities) Regulations, 2018: a tender offer to all holders on a proportionate basis (with 15% reserved for small shareholders) or, within limits, an open market buy-back; resolutions are filed with SEBI and exchanges, a public announcement is made within two working days, a letter of offer is filed through an independent merchant banker, an escrow account is funded, the tender offer is open for five working days, payment and return of unaccepted shares happen within days, and shares are extinguished within seven working days of the buy-back period.',
    body: [
      { type: 'list', items: [
        'Board resolution filed within two working days, and a special resolution within seven days, with SEBI and the exchanges.',
        'Schedule I disclosures: board date, necessity, maximum amount and percentage, maximum price and basis, number, method, promoter holdings and six months’ dealings, promoters’ intention to tender, no-default and solvency confirmations, auditor’s report, and lenders’ consent for covenant breaches.',
        'Not allowed: buy-back through negotiated or spot deals, or to delist; open market buy-back of 15% or more of capital and free reserves.',
        'Offer opens within four working days of dispatch; small shareholders are identified by clubbing accounts with the same PAN sequence.',
        'SEBI’s 2023 amendments shortened timelines, raised the escrow and tightened promoters’ participation, and phased out open market buy-backs through the stock exchange route from 1 April 2025, leaving tender offers as the main route; check the current regulations.',
        'Extinguishment is certified by the registrar (or merchant banker), two directors and the secretarial auditor.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t23', title: 'Tax on buy-back',
    key: 'The module states that buy-back proceeds are taxed in shareholders’ hands as capital gains under s.46A; that rule was overtaken by the company-level buy-back tax under s.115QA (from 2013 for unlisted and 2019 for listed companies), and since 1 October 2024 the whole buy-back payment is taxed as a deemed dividend in the shareholder’s hands, with the cost of the shares treated as a capital loss.',
    body: [
      { type: 'list', items: [
        'From 1 October 2024 the company pays no s.115QA tax and deducts TDS on the deemed dividend.',
        'The shareholder can set off the capital loss (cost of shares bought back) against other capital gains.',
        'The Income-tax Act, 2025 continues this treatment in renumbered provisions from 1 April 2026.',
        'Non-residents may claim treaty rates on the dividend; the module’s FII and NOC procedures relate to the old capital-gains regime.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-01'].cases = {
  'cs-01': {
    title: 'HDFC Ltd merges into HDFC Bank',
    citation: 'Scheme effective 1 July 2023',
    text: 'In April 2022 Housing Development Finance Corporation Ltd (HDFC), India’s largest housing finance company, announced that it would merge into its own subsidiary, HDFC Bank, India’s largest private sector bank.\nThe parent merged into the subsidiary because the bank held the banking licence, deposit franchise and branch network the combined business needed; HDFC’s shareholders received 42 HDFC Bank shares for every 25 HDFC shares, and HDFC’s stake in the bank was cancelled.\nThe scheme needed approvals from RBI, SEBI, the stock exchanges, CCI, IRDAI, PFRDA, NHB and NCLT, and took effect on 1 July 2023, creating an entity with a balance sheet of over ₹40 lakh crore. It is the leading Indian example of a reverse merger of a parent into its subsidiary.'
  },
  'cs-02': {
    title: 'Vodafone India and Idea Cellular merger',
    citation: 'Completed August 2018',
    text: 'Vodafone India and Idea Cellular agreed to merge to form India’s largest telecom operator, with about 408 million customers, roughly 35–42% customer market share and about a third of industry revenue, under joint control of Vodafone and the Aditya Birla Group.\nThe scheme needed clearance from the stock exchanges, SEBI, CCI, FDI approval, the Department of Telecommunications as licensor and NCLT, and was completed in August 2018. The merged company, Vodafone Idea Ltd, aimed to fight Reliance Jio’s price war through scale.\nThe merger shows the many regulators a large scheme must satisfy. Its later history (heavy losses, the 2019 AGR dues judgment and the Government converting dues into a large equity stake) shows that scale and synergy on paper do not guarantee success.'
  },
  'cs-03': {
    title: 'CIT v R.R. Ramakrishna Pillai',
    citation: '(1967) 66 ITR 725 (SC)',
    text: 'The assessee transferred the assets of his business to a company and received shares of that company as consideration. The question was whether the transfer was a sale, so that the profit was taxable.\nThe Supreme Court distinguished sale from exchange. Where assets are transferred for a money price, and that price is then settled in money or other assets, there are two transactions and the first is a sale. Where assets are transferred directly for other assets (here, shares), it is an exchange and not a sale.\nThe case mattered for slump sales because s.2(42C) originally referred to a “sale”; the Finance Act, 2021 replaced it with “transfer”, so slump exchanges for shares are now covered too.'
  },
  'cs-04': {
    title: 'Gammon India and strategic debt restructuring',
    citation: 'SDR invoked 2015–16',
    text: 'Gammon India, a large construction company, could not service its loans. Sixteen banks led by ICICI Bank invoked RBI’s Strategic Debt Restructuring scheme and converted part of their loans into 63.07% of the company’s equity, giving them power to replace management.\nThe banks could not find a single buyer for the whole company. They restructured it into three parts — power transmission and distribution, engineering procurement and construction, and the residual business — and sold the EPC assets to Thailand’s GP Group and a stake in T&D to Ajanma Holdings.\nGammon was one of about two dozen SDR cases (with Alok Industries, Monnet Ispat, IVRCL and others). Most failed to find buyers, and RBI withdrew SDR in February 2018 in favour of the IBC and, later, the June 2019 prudential framework.'
  },
  'cs-05': {
    title: 'British and American Trustee and Finance Corporation v Couper',
    citation: '[1894] AC 399 (HL)',
    text: 'The company proposed to reduce capital by returning part of it to shareholders. The question was how far the court could refuse to confirm a reduction properly resolved.\nThe House of Lords held that the only fixed limit on the court’s power to confirm a reduction is that creditors entitled to object must have consented or been paid or secured; beyond that, the court looks at whether the reduction is fair and equitable between shareholders and does not harm the public.\nThe principle carries into s.66 of the Companies Act, 2013, under which NCLT confirms a reduction only when objecting creditors are satisfied and the scheme is fair.'
  },
  'cs-06': {
    title: 'Reckitt Benckiser (India) Ltd, In re',
    citation: '(2005) Delhi High Court',
    text: 'Reckitt Benckiser (India) proposed to reduce its capital by cancelling the shares held by public shareholders and paying them out, which would have left only the promoter group as members.\nSome public shareholders objected that the reduction was unnecessary and discriminatory, since it targeted one class of shareholders. The company then offered to let the objecting shareholders remain, and the High Court confirmed the reduction on that basis.\nThe case is often cited for selective reduction as a route to squeeze out minority holders, and for the court’s concern that such reductions be fair to the minority. Selective reductions of listed companies now draw close SEBI and NCLT scrutiny.'
  }
};

/* ───────────── Chapter 2 · Acquisition of Company/Business ───────────── */
LEARN.crvi['crvi-02'] = [
  {
    id: 'crvi-02-t01', title: 'Takeover and acquisition: meaning, objects and kinds',
    key: 'A takeover is the acquisition of shares with the aim of gaining control or management of a target company; it may be friendly (negotiated with the target’s board), hostile (pursued against management’s wishes, usually directly with shareholders) or a bail-out (a healthy company taking over a sick one, often at a low price because lenders want to recover); for listed companies it is governed by the SEBI (Substantial Acquisition of Shares and Takeovers) Regulations, 2011, alongside the LODR Regulations, the Companies Act and, for foreign acquirers, FEMA.',
    body: [
      { type: 'list', items: [
        'Neither “takeover” nor “substantial” is defined in the Regulations; what is substantial differs from company to company, so the Regulations use fixed thresholds instead.',
        'The acquirer usually pays a premium over the market price to persuade shareholders to sell.',
        'Objects: savings in overheads, product development, diversification, higher productivity, shareholder value, economies of scale, better access to capital and raw materials, joint R&D, and entry to new markets.',
        'Swraj Paul’s 1983 bids for Escorts and DCM were India’s first well-known hostile attempts.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t02', title: 'Takeovers under the Companies Act',
    key: 'Acquisitions of shares by a company must respect the inter-corporate investment limits of s.186; s.230(11) allows a scheme of compromise or arrangement to include a takeover offer (for listed companies, only as per SEBI regulations) and s.230(12) lets an aggrieved party of an unlisted company approach NCLT over a takeover offer; ss.235 and 236 provide for acquiring the shares of dissenting and minority shareholders.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '230(11)', name: 'Takeover offer in a scheme', text: 'Any compromise or arrangement may include takeover offer made in such manner as may be prescribed: Provided that in case of listed companies, takeover offer shall be as per the regulations framed by the Securities and Exchange Board.' },
      { type: 'list', items: [
        'Under s.186 a company may, without a special resolution, invest in other bodies corporate only up to 60% of paid-up capital, free reserves and securities premium or 100% of free reserves and securities premium, whichever is more.',
        'Unlisted company takeovers under s.230(11) follow Rule 3(6) of the CAA Rules: the offer is open only to members holding at least three-fourths of the shares, at a price backed by a registered valuer’s report.',
        'The Explanation to s.230 provides that s.66 does not apply to a reduction of capital effected under an NCLT order sanctioning a scheme.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t03', title: 'Acquiring dissenting shareholders’ shares: section 235',
    key: 'Where a scheme or contract to transfer shares of a transferor company to a transferee company is approved within four months by holders of at least nine-tenths in value of the shares involved, the transferee may, within the next two months, give notice in Form CAA.14 to dissenting shareholders that it wants their shares; it is then entitled and bound to buy them on the same terms unless NCLT orders otherwise on an application by a dissenter within one month.',
    body: [
      { type: 'list', items: [
        'The offer and the directors’ recommendation must be approved by the boards and must say how the cash will be found; a false circular is punishable with fine.',
        'Once the transfer of at least 90% is registered, the transferor company tells dissenters within one month and holds the price they are due in a separate bank account in trust.',
        'Two safeguards against expropriation: a very large majority must approve, and NCLT can refuse compulsory acquisition.',
        'The route is optional: an acquirer confident of getting all the shares need not use it.',
        'Because the transferor company survives, the acquisition is not an amalgamation for tax purposes, so its losses and unabsorbed depreciation do not pass to the acquirer.',
        'A minority below 10% cannot requisition a general meeting under s.100 or apply for oppression relief under s.241 (s.244 requires 10% or 100 members), so ss.235–236 give them a fair exit.',
        'The module says notice is given “within 4 months”; the Act gives four months for approval and a further two months for the notice.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t04', title: 'Purchase of minority shareholding: section 236 and Rule 26A',
    key: 'An acquirer (with persons acting in concert) who becomes the registered holder of 90% or more of a company’s issued equity, through amalgamation, share exchange, conversion or otherwise, must notify the company of its intention to buy the minority’s shares at a price fixed by a registered valuer, and deposit the price with the company; for dematerialised shares Rule 26A lets the company, after verification and a one-month notice of a cut-off date, have the depository transfer the shares that minority holders did not hand over themselves.',
    body: [
      { type: 'list', items: [
        'Within two weeks of receiving the money the company verifies the demat holders, then notifies them of a cut-off date at least one month later, by post, courier or e-mail.',
        'The notice is published in an English and a vernacular newspaper in the district of the registered office and on the website.',
        'The company informs the depository with declarations that the action is under s.236, holders were informed, they will be paid immediately, and disputes are the company’s responsibility; the company secretary (or other authorised person) does this.',
        'On the cut-off date the depository moves the shares to the company’s designated demat account; the company pays each holder (net of stamp duty, which it pays on their behalf) and then has the shares moved to the acquirer.',
        'Shares under a court or regulator’s restraint, or pledged, are not moved.'
      ] },
      { type: 'example', text: 'Hold Ltd owns 92% of unlisted Sub Ltd. A registered valuer values Sub’s shares at ₹240. Hold notifies Sub of its intention under s.236, deposits ₹240 × the 8% minority’s shares with Sub, and Sub verifies the demat holders within two weeks, sends notices fixing a cut-off date at least a month away and publishes them. Holders who have not transferred by then have their shares moved by the depository, and Sub pays them ₹240 each less stamp duty.' }
    ]
  },
  {
    id: 'crvi-02-t05', title: 'Development of the Takeover Regulations',
    key: 'SEBI first regulated takeovers by its 1994 regulations, replaced them in 1997 on the Bhagwati Committee’s report (amended heavily in 2002), and replaced those with the 2011 Regulations on the report of the Takeover Regulations Advisory Committee chaired by C. Achuthan, notified on 23 September 2011 and effective 22 October 2011; the 2011 Regulations raised the open offer trigger from 15% to 25%, the offer size from 20% to 26%, introduced volume-weighted average market price pricing, set creeping acquisitions at 5% a year up to 75%, dropped separate non-compete fees and required published recommendations by independent directors.',
    body: [
      { type: 'list', items: [
        'Breaches can lead to SEBI directions (including to sell shares or not to dispose of them), adjudication penalties and prosecution under s.24 of the SEBI Act.',
        'Exemptions were reorganised into those available when there is a change of control and those available only without one.',
        'TRAC recommended that the agreement triggering an offer may be completed during the offer if 100% of the consideration is in escrow, which became Regulation 22(2).',
        'SEBI has since consulted on a wider review of the Regulations (2024–25); check the current text before applying any threshold or timeline.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t06', title: 'Key definitions: acquirer, persons acting in concert, target, shares',
    key: 'An acquirer is anyone who directly or indirectly acquires or agrees to acquire shares, voting rights or control of a target, alone or with persons acting in concert (PACs) — those who, with a common objective of acquiring shares or control, cooperate under any formal or informal agreement or understanding; a target company is a listed company or body corporate; shares means equity carrying voting rights, including depository receipts; acquisition includes agreeing to acquire; and the maximum permissible non-public shareholding is normally 75%, because listed companies must keep 25% public shareholding.',
    body: [
      { type: 'list', items: [
        'Certain persons are deemed to act in concert unless shown otherwise, such as a company with its holding company, subsidiaries and directors, immediate relatives, and funds with their sponsors and managers.',
        'Minimum public shareholding comes from Rules 19(2)(b) and 19A of the Securities Contracts (Regulation) Rules, 1957 and Regulation 38 of LODR; public sector companies and companies on the Innovators Growth Platform have special treatment.',
        '“Promoter” takes its meaning from the ICDR Regulations and includes the promoter group.',
        '“Offer period” runs from the agreement or public announcement to payment, or withdrawal of the offer; “tendering period” is the window for shareholders to tender.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t07', title: 'Open offer triggers: 25%, creeping 5% and control',
    key: 'Under Regulation 3(1) an acquirer whose holding with PACs would reach 25% or more of the voting rights must make a public announcement of an open offer; under Regulation 3(2) one already holding 25% or more but below the maximum permissible non-public shareholding may acquire no more than 5% more in a financial year without an offer, counting gross acquisitions and dilution-adjusted allotments; Regulation 3(3) applies the thresholds to an individual acquirer even if the group total does not change; and Regulation 4 requires an offer whenever control is acquired, whatever the shareholding.',
    body: [
      { type: 'list', items: [
        'For the 5% limit, gross acquisitions count regardless of interim sales or dilution; on a fresh issue the difference between pre- and post-allotment percentages counts.',
        'No acquirer may go beyond the maximum permissible non-public shareholding under the creeping route.',
        'A one-time relaxation let promoters acquire up to 10% in 2020–21 through preferential issues; it has lapsed.',
        'Acquisitions under an IBC resolution plan are exempt from the creeping limit.',
        'For companies listed on the Innovators Growth Platform, 25% reads as 49%.',
        'Control means the right to appoint a majority of directors or control management or policy decisions, by shareholding, management rights, shareholders’ agreements or otherwise.'
      ] },
      { type: 'example', text: 'A promoter group holds 58% of a listed company. On 1 May it buys 3% in the market (61%), on 1 August sells 1% (60%), and on 1 November buys another 2.5%. Gross acquisitions in the year are 3% + 2.5% = 5.5%, ignoring the sale, so the November purchase breaches the 5% creeping limit and needs an open offer, even though the net increase is only 4.5%.' }
    ]
  },
  {
    id: 'crvi-02-t08', title: 'Indirect acquisition',
    key: 'Acquiring shares or control of any company or entity that enables a person to exercise voting rights or control over a listed target beyond the thresholds is an indirect acquisition and triggers an open offer; if the target’s proportionate net asset value, sales turnover or market capitalisation exceeds 80% of the entity or business being acquired (the deemed direct acquisition test), it is treated as a direct acquisition for timing, pricing and all other purposes.',
    body: [
      { type: 'list', items: [
        'Thresholds are measured on voting rights or control obtained in the target, not pro rata through the chain.',
        'Market capitalisation for the 80% test uses the 60-trading-day VWAP before the earlier of the date the primary acquisition is contracted or announced.',
        'Where the target exceeds 15% of the business acquired on any of the three tests, the acquirer must compute and disclose the per-share value attributed to the target and the method.',
        'For indirect acquisitions that are not deemed direct, the offer price is increased by 10% a year for the period from the primary acquisition to the detailed public statement (if longer than five working days).'
      ] },
      { type: 'example', text: 'X buys 40% of Y with majority control; Y holds 70% of listed Z with control. X now indirectly controls Z and must make an open offer to Z’s shareholders. If X later buys another 10% of Y, it gains no further control over Z, so no new offer is needed; it is wrong to treat this as 10% × 70% = 7% of Z. If A and B jointly control X and B exits so that A gets sole control of X, A indirectly gains sole control of Z and an open offer is triggered.' }
    ]
  },
  {
    id: 'crvi-02-t09', title: 'Delisting through an open offer (Regulation 5A)',
    key: 'An acquirer who triggers an open offer may combine it with a delisting offer if the intention to delist was declared in the public announcement and the detailed public statement (in the DPS alone for indirect acquisitions that are not deemed direct); the offer states both the open offer price and an indicative delisting price (at least book value, with a premium and full justification); if the delisting threshold is met all tendering shareholders get the indicative price, otherwise they get the open offer price.',
    body: [
      { type: 'list', items: [
        'The acquirer must not, in the previous two years, have been a promoter or person in control, associated with them, or a holder of more than 25%, and may not take joint control with existing promoters.',
        'If delisting fails (no shareholder approval, no in-principle exchange approval, or threshold missed), the acquirer announces this within two working days and completes the ordinary open offer.',
        'A competing offer ends the delisting option; tendering shareholders may withdraw within five working days and no interest is payable for the delay.',
        'If delisting fails but the acquirer crosses the maximum non-public holding, it may try once more within 12 months (needing the delisting threshold and 50% of the residual public), at a floor of the higher of the earlier indicative price, the current delisting floor price and book value; otherwise it must restore minimum public shareholding within a further 12 months.',
        'The module refers to the Delisting Regulations, 2009; these were replaced by the SEBI (Delisting of Equity Shares) Regulations, 2021, which were amended in September 2024 to allow fixed-price delisting and a lower counter-offer threshold.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t10', title: 'Voluntary open offer and ineligible acquirers',
    key: 'A holder (with PACs) of 25% or more but below the maximum permissible non-public shareholding may make a voluntary open offer for at least 10% more, if it has not acquired shares in the preceding 52 weeks without an offer; it may not acquire shares outside the offer during the offer period or for six months after it (except through another voluntary offer or a competing offer); a person below 25% may also make a voluntary offer, but for at least 26%; wilful defaulters may not make offers (except competing offers) and fugitive economic offenders may not make any offer or acquisition.',
    body: [
      { type: 'list', items: [
        'A voluntary offer by an existing 25%+ holder cannot take its holding above the maximum non-public limit; an offer by a person below 25% can be for the whole share capital.',
        'Bonus shares and stock splits do not break the 52-week or six-month restrictions.',
        'A wilful defaulter is one classified as such by a bank, financial institution or consortium under RBI guidelines, and includes one whose director, promoter or partner is so classified.',
        'An offer made within 15 working days of another acquirer’s DPS is a competing offer, not a voluntary offer.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t11', title: 'Offer size',
    key: 'A mandatory open offer under Regulations 3 or 4 must be for at least 26% of total shares as of the tenth working day after the tendering period closes, counting all increases contemplated at the public announcement (and increased proportionately for later, uncontemplated increases); a voluntary offer must be for at least 10%; if acceptances take the acquirer above the maximum non-public holding, it must reduce to the permitted level within the SCRR time limit or, if it announced upfront that it intends to keep the listing, proportionately scale down the underlying acquisition.',
    body: [
      { type: 'list', items: [
        'The offer is to all shareholders other than the acquirer, PACs and parties to the underlying agreement.',
        'A voluntary offeror may increase its offer size within 15 working days of a competing offer, after which the offer is treated as made under Regulation 3(2).',
        'The scale-down option is not available to an acquirer that was a promoter, connected to one or held over 25% in the previous two years, or that takes joint control with a promoter.',
        'Where a preferential allotment is scaled down, the 15-day allotment period of ICDR Regulation 170 runs from closure of the tendering period.',
        'An acquirer exceeding the limit after an offer may not make a voluntary delisting offer for 12 months, except under Regulation 5A.'
      ] },
      { type: 'example', text: 'An acquirer agrees to buy 55% of a target from its promoters and triggers an open offer for 26%. If 26% is fully tendered it would hold 81%, above the 75% maximum. Having announced that it wants to keep the listing, it may scale down the promoter purchase to 49%, so that 49% + 26% = 75%; otherwise it must sell 6% within the time allowed under the SCRR to restore 25% public shareholding.' }
    ]
  },
  {
    id: 'crvi-02-t12', title: 'Offer price',
    key: 'For a direct acquisition (or a deemed direct indirect one) the offer price must be at least the highest of: the highest negotiated price under the triggering agreement; the volume-weighted average price paid by the acquirer or PACs in the 52 weeks before the public announcement; the highest price paid in the preceding 26 weeks; the 60-trading-day volume-weighted average market price if the shares are frequently traded; a valuation-based price if they are not; and, where applicable, the disclosed per-share value of the target in an indirect deal.',
    body: [
      { type: 'list', items: [
        'Frequently traded: turnover in the 12 calendar months before the announcement month of at least 10% of the shares of that class.',
        'The 60-day VWAP test does not apply to Government disinvestment of a PSU involving a change of control.',
        'For indirect acquisitions, the reference dates are the earlier of the primary acquisition being contracted or announced, and the highest price paid until the public announcement also counts.',
        'Price includes any control premium or non-compete fee paid under any collateral agreement; conversion prices of acquirer’s convertible instruments also count.',
        'Any purchase during the offer period at a higher price raises the offer price; no purchases are allowed from three working days before the tendering period until it ends.',
        'Purchases in the 26 weeks after the tendering period at a higher price (other than ordinary on-market or delisting purchases) require paying the difference to all who tendered, within 60 days.',
        'Prices may be adjusted for rights, bonus, splits, demergers and capital reduction with record dates before the tendering period; dividends only if more than 50% above the three-year average.',
        'SEBI may require an independent valuation by a merchant banker or a chartered accountant with ten years’ experience, at the acquirer’s cost.'
      ] },
      { type: 'example', text: 'Acquirer A agrees to buy 30% of T from its promoters at ₹420. In the past 52 weeks A bought shares at a volume-weighted average of ₹390, the highest price it paid in the past 26 weeks was ₹410, and T’s 60-trading-day VWAP is ₹435 (shares frequently traded). The minimum offer price is the highest of ₹420, ₹390, ₹410 and ₹435, that is ₹435.' }
    ]
  },
  {
    id: 'crvi-02-t13', title: 'Mode of payment and special pricing cases',
    key: 'The offer price may be paid in cash, listed shares of the acquirer or a PAC, investment-grade listed secured debt, convertible debt convertible into listed shares, or a mix; if more than 10% of the target’s voting rights were bought for cash in the previous 52 weeks, shareholders must be offered a cash option; shares used as consideration must be frequently traded, listed for two years, with 95% of complaints redressed, materially compliant with listing rules, with small audit qualifications and no SEBI bar.',
    body: [
      { type: 'list', items: [
        'Different prices may be set for cash and securities options, with justification in the DPS and letter of offer.',
        'If approvals for issuing securities are not in place by the tendering period, the whole consideration must be paid in cash.',
        'Listed securities offered are valued at the highest of six-month and two-week average weekly highs and lows and the 60-day VWAP; the exchange ratio needs certification by an independent merchant banker or chartered accountant.',
        'Partly paid shares get the offer price less calls in arrears; shares with differential voting rights are priced with justification, at least at the same premium as the full-voting shares receive over their 60-day VWAP.',
        'Foreign-currency price parameters are converted at the exchange rate of the day before the public announcement.',
        'The module’s reference to “section 81(1A)” for the relevant date is to the 1956 Act; the equivalent is s.62(1)(c) of the 2013 Act.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t14', title: 'General exemptions from open offers (Regulation 10)',
    key: 'Regulation 10 exempts, among others, inter se transfers among qualifying persons (immediate relatives, promoters named for three years, group companies under common control, and PACs disclosed for three years) at a price not more than 25% above the 60-day VWAP; acquisitions by underwriters, brokers, merchant bankers, market makers, escrow banks and pledgee banks in the ordinary course; schemes of arrangement involving the target; acquisitions under an IBC resolution plan, SARFAESI, delisting, transmission or inheritance; and lender debt conversions under RBI guidelines.',
    body: [
      { type: 'list', items: [
        'Schemes not directly involving the target qualify only if cash is under 25% of the consideration and holders of at least 33% of the combined entity are the same persons who held all the voting rights before.',
        'Buy-backs: a holder pushed over 25% by a buy-back is exempt if it reduces below the threshold within 90 days; a creeping increase is exempt if it did not vote for the buy-back, voting was by postal ballot and it gains no control.',
        'Rights issues are exempt up to entitlement, and beyond it if no entitlement was renounced and the price is not above the theoretical ex-rights price.',
        'Other exemptions: voting rights on preference shares under s.47(2), calls-in-arrears restrictions under s.106(1), forfeiture, conversion of superior voting shares, and preferential issues to stressed companies under ICDR Regulation 164A.',
        'Notice to exchanges four working days before an inter se transfer; a report within four working days after any exempt acquisition; and for specified exemptions a report to SEBI within 21 working days with a fee of ₹1.5 lakh.',
        'The module still lists schemes under the Sick Industrial Companies Act, 1985, which was repealed in 2016, and cites the ICDR Regulations, 2009, now replaced by the ICDR Regulations, 2018.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t15', title: 'Exemptions and relaxations by SEBI (Regulation 11)',
    key: 'SEBI may, for reasons recorded in writing, exempt an acquirer from making an open offer on conditions in the interest of investors, and may relax procedural requirements for a target whose board has been superseded by the Government or a regulator, if the new board runs a transparent, fair and competitive sale process; applications go with an affidavit and a non-refundable fee of ₹5 lakh, may be referred to an expert panel, and SEBI’s reasoned order is published on its website.',
    body: [
      { type: 'list', items: [
        'Exemption applications are filed by the acquirer; relaxation applications by the target company.',
        'Typical exemption cases include rescues of stressed companies and restructurings with no change in public shareholders’ interests.',
        'The relaxation route was designed for cases like Satyam Computer Services (2009), where a Government-appointed board ran a competitive bid and Tech Mahindra won.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t16', title: 'Open offer process and timeline',
    key: 'The acquirer appoints an unassociated merchant banker as manager to the offer; makes the public announcement to the exchanges on the day of agreeing to acquire (with copies to SEBI and the target within one working day); creates the escrow at least two working days before the detailed public statement, published within five working days in national and regional dailies; files the draft letter of offer with SEBI within five working days; dispatches the letter within seven working days of SEBI’s comments; opens the ten-working-day tendering period within twelve working days of SEBI’s comments; pays within ten working days of closure; and publishes a post-offer advertisement within five working days.',
    body: [
      { type: 'list', items: [
        'Special timings: before placing the market order that crosses a threshold; on the date the board authorises a preferential issue; two working days before fixed-date conversion; within four working days for indirect acquisitions that are not deemed direct; within 90 days of a buy-back that pushes a holder over a threshold without exemption.',
        'SEBI comments within 15 working days (extended if it seeks clarification); filing fee is ₹5 lakh up to ₹10 crore of consideration, 0.5% from ₹10 crore to ₹1,000 crore, and ₹5 crore plus 0.125% of the excess above ₹1,000 crore.',
        'The DPS appears in an English and a Hindi national daily, a regional daily where the registered office is, and a regional daily where the exchange with most trading is.',
        'Upward revisions of price or size are allowed until one working day before the tendering period, with matching escrow top-ups and announcements.',
        'An advertisement with the final schedule appears one working day before tendering opens; tendered shares cannot be withdrawn; tendering and settlement run through the stock exchange mechanism.',
        'Interest at 10% a year is payable for payment delays unless SEBI waives it for reasons beyond the acquirer’s control.'
      ] },
      { type: 'example', text: 'Sample timeline (T = day the share purchase agreement is signed): T public announcement; T + 3 working days escrow funded; T + 5 DPS published; T + 10 draft letter of offer filed; SEBI comments at about T + 25; letter dispatched by T + 32; tendering opens by T + 37 and runs ten working days to about T + 46; payment by T + 56; post-offer advertisement by T + 61. Actual dates depend on when SEBI comments.' }
    ]
  },
  {
    id: 'crvi-02-t17', title: 'Escrow and payment of consideration',
    key: 'The escrow must hold 25% of the first ₹500 crore of consideration plus 10% of the balance (100% of the minimum-acceptance consideration or 50% of the total, whichever is higher, in cash for conditional offers; 100% for indirect acquisitions announced after the primary deal), in cash, an AAA bank guarantee in favour of the manager, or approved securities with at least 1% in cash; before payment the acquirer funds a special escrow account with a registered banker to the issue to cover the full consideration, drawing up to 90% of the cash escrow into it.',
    body: [
      { type: 'list', items: [
        'Bank guarantees must remain valid through the offer period plus 30 days after payment; the escrow is released only 30 days after payment is complete.',
        'If the acquirer defaults, SEBI may forfeit the escrow: after intermediaries’ expenses, one-third to the target, one-third to the Investor Protection and Education Fund and one-third to accepting shareholders.',
        'Unclaimed amounts in the special escrow account go to the Investor Protection and Education Fund after seven years.',
        'Escrow must be topped up before any upward revision.'
      ] },
      { type: 'example', text: 'An offer for 26% of a target with 20 crore shares at ₹300 means consideration of 5.2 crore × ₹300 = ₹1,560 crore. Escrow = 25% × ₹500 crore + 10% × ₹1,060 crore = ₹125 crore + ₹106 crore = ₹231 crore. If it is mostly a bank guarantee, at least 1% × ₹1,560 crore = ₹15.6 crore must be in cash. To close the underlying share purchase before the offer ends under Regulation 22(2), the acquirer must place the full ₹1,560 crore in cash or AAA bank guarantee in escrow and wait 21 working days after the DPS.' }
    ]
  },
  {
    id: 'crvi-02-t18', title: 'Conditional and competing offers',
    key: 'An offer may be conditional on a minimum level of acceptance, in which case the underlying agreement must lapse if the level is not reached and the acquirer may buy no other shares during the offer period; any other person may make a competing offer within 15 working days of the first DPS, for at least as many shares as the first acquirer would end up with; all competing offers then run on identical timelines and may be improved until one working day before tendering opens.',
    body: [
      { type: 'list', items: [
        'In a conditional offer the acquirer may state a lower fallback price (not below the regulatory minimum) at which it will still buy all acceptances if the minimum is not reached.',
        'A competing offer cannot be conditional unless the first offer was.',
        'After the 15-day window and until the offer period ends, no one may make another offer or trigger one.',
        'No competing offers are allowed against a PSU disinvestment offer or an offer under a Regulation 11(2) relaxation.',
        'The module’s FAQ says bidders can revise prices up to three working days before opening; the Regulation says one working day.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t19', title: 'Completion of acquisition and withdrawal',
    key: 'The acquirer may not complete the triggering acquisition until the offer period ends, unless it puts 100% of the offer consideration in escrow in cash (or an AAA bank guarantee) and 21 working days have passed since the DPS; it may acquire through a preferential issue or market settlement if the shares are held in escrow without voting; it must complete the agreed acquisition within 26 weeks of the offer period; and it may withdraw only if statutory approvals are refused, the individual acquirer dies, a disclosed condition outside its control fails and the agreement is rescinded, or SEBI permits.',
    body: [
      { type: 'list', items: [
        'In a delisting-cum-open offer, the triggering acquisition completes only after the success of the delisting is announced.',
        'An offer triggered by a preferential issue cannot be withdrawn even if the issue fails.',
        'Withdrawal is announced within two working days in the same newspapers, with reasons, and notified to SEBI, the exchanges and the target.',
        'SEBI may extend the 26-week completion period for extraordinary circumstances.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t20', title: 'Obligations of the acquirer, target and manager',
    key: 'The acquirer must have firm financial arrangements before announcing, ensure all documents are true, fair and adequate, not sell target shares during the offer period, and not dispose of material target assets for two years without having disclosed the intention (or a special resolution by postal ballot); the target’s board must run the business in the ordinary course and, without a special resolution by postal ballot, may not sell material assets, borrow materially, issue voting securities, buy back, or change material contracts; a committee of independent directors publishes reasoned recommendations two working days before tendering opens; and the manager certifies due diligence and reports within 15 working days after tendering closes.',
    body: [
      { type: 'list', items: [
        'No acquirer nominee may join the target’s board during the offer period, except after 15 working days from the DPS with 100% cash in escrow; none at all in a conditional offer or while competing offers are pending.',
        'An acquirer’s existing nominee director may not participate in board discussions on the offer.',
        'The target may still issue shares on pre-existing conversions, a public issue whose red herring prospectus was filed, or a rights issue whose record date was announced, before the offer.',
        'The target may not fix record dates from three working days before tendering until it ends, and must give the acquirer the shareholder list within two working days of the identified date.',
        'The target must give competing acquirers equal information and register transfers promptly.',
        'The manager may not deal in target shares during the offer period and must use only SEBI-registered intermediaries.'
      ] },
      { type: 'draft', title: 'Recommendations of the Committee of Independent Directors', lines: [
        '^RECOMMENDATIONS OF THE COMMITTEE OF INDEPENDENT DIRECTORS OF {{target company name}}',
        '^on the open offer made by {{acquirer name}} together with persons acting in concert',
        '|Particulars|Details',
        '|Date|{{date}}',
        '|Name of the target company|{{target company name}}',
        '|Details of the offer|Open offer for acquisition of up to {{number}} equity shares of ₹{{amount}} each, representing 26% of the expanded voting share capital, at ₹{{amount}} per share, made under Regulations 3(1) and 4 of the SEBI (SAST) Regulations, 2011',
        '|Names of the acquirer and PACs|{{names}}',
        '|Manager to the offer|{{merchant banker}}',
        '|Members of the committee|{{chairperson}} (Chairperson); {{member}}; {{member}}',
        '|Relationship of committee members with the target company|[[None of the members holds any shares or has any contract or relationship with the target company other than as an independent director]]',
        '|Relationship with the acquirer|[[None of the members holds any shares in, or has any relationship with, the acquirer or persons acting in concert]]',
        '|Recommendation on the offer|[[The offer price is fair and reasonable]]',
        '|Summary of reasons|[[The offer price of ₹{{amount}} is in line with Regulation 8(2), being the highest of the negotiated price, the 52-week and 26-week acquisition prices and the 60-trading-day volume-weighted average market price; the committee has reviewed the public announcement, the detailed public statement and the letter of offer; shareholders may tender their shares or remain invested, keeping in mind the market price at the time of tendering]]',
        '|Disclosure of voting pattern|[[The recommendations were unanimously approved by the members of the committee present]]',
        '|Details of independent advisors, if any|{{advisor}}',
        '|Any other matter to be highlighted|None',
        '[[To the best of our knowledge and belief, after making proper enquiry, the information contained in or accompanying this statement is, in all material respects, true and correct and not misleading, whether by omission of any information or otherwise, and includes all the information required to be disclosed by the target company under the SEBI (SAST) Regulations, 2011.]]',
        '>For and on behalf of the Committee of Independent Directors of {{target company name}}',
        '>{{name}}, Chairperson',
        '{{place}}'
      ] }
    ]
  },
  {
    id: 'crvi-02-t21', title: 'Disclosure of shareholding (Regulations 29 to 31)',
    key: 'Anyone who, with PACs, acquires 5% or more of a target’s shares or voting rights must disclose the aggregate holding, and a holder of 5% or more must disclose every change of more than 2% since the last disclosure (even if it falls below 5%), within two working days, to the stock exchanges and the target; convertible securities count as shares; pledges and other encumbrances count as acquisitions and their release as disposals, except for banks, public financial institutions, large housing finance companies and systemically important NBFCs taking pledges in the ordinary course; and promoters must separately disclose encumbrances on their shares.',
    body: [
      { type: 'list', items: [
        'For companies on the Innovators Growth Platform, the thresholds read as 10% and 5%.',
        '“Encumbrance” covers pledges, liens, negative liens, non-disposal undertakings and any restriction on free title.',
        'Exchanges disseminate the disclosures immediately.',
        'The annual shareholding disclosures under Regulation 30 were dropped in 2022, since exchanges now compile holdings from depository data; check the current text.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t22', title: 'Takeover bids and defences',
    key: 'A takeover bid is an offer to non-promoter shareholders to buy their shares at a stated price within a stated time, and may be friendly or hostile, mandatory or competing; classic defences include issuing shares to friendly parties, selling the “crown jewel”, the scorched-earth approach, the Pac-Man counter-bid, targeted buy-backs, golden parachutes and “shark repellents” such as supermajority rules, staggered boards, special voting stock and poison pills, but in India Regulation 26 freezes most such actions during the offer period without a special resolution by postal ballot.',
    body: [
      { type: 'list', items: [
        'Crown jewel and scorched earth: selling the whole or substantially the whole undertaking also needs a special resolution under s.180(1)(a).',
        'Golden parachutes: s.202 limits compensation for loss of office to managing and whole-time directors and managers, and caps it, so broad management payouts are not available.',
        'Staggered boards: s.152(6) requires at least two-thirds of directors to retire by rotation (one-third of them each year), and s.169 lets members remove any director by ordinary resolution, so permanent entrenchment is impossible.',
        'Shares with differential voting rights are restricted by Rule 4 of the Share Capital Rules and SEBI rules; superior voting shares are allowed only for certain tech-founder companies before IPO.',
        'Poison pills, common in the US, have no clear basis in Indian company law.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t23', title: 'Cross-border takeovers',
    key: 'Indian companies acquire abroad to expand, diversify, gain technology, consolidate markets and spread risk; cross-border bids are complex because of differing company law, market rules, tax treatment and information gaps, which can create execution risk even in friendly deals.',
    body: [
      { type: 'list', items: [
        'Early examples: Reliance’s purchase of FLAG Telecom (2003), Tata Motors’ purchase of Daewoo Commercial Vehicle (2004), Tata Steel’s purchase of NatSteel (2005); later, Tata Steel–Corus (2007) and Tata Motors–Jaguar Land Rover (2008).',
        'Outbound acquisitions follow the FEMA (Overseas Investment) Rules and Regulations, 2022 (ODI); inbound acquisitions follow FDI rules under the NDI Rules, 2019, and Press Note 3 (2020) for investors from countries sharing a land border with India.',
        'Large deals may need approval from the Competition Commission of India and foreign competition authorities.',
        'Tax uncertainty sometimes calls for advance rulings or special arrangements with tax authorities.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t24', title: 'SEBI orders on takeover triggers',
    key: 'SEBI orders show that thresholds apply to each acquirer individually as well as to the group: an inter se transfer that pushes one promoter over 25% (Patels Airtemp) or an individual over the 5% creeping limit (Kesar Petroproducts) needs an open offer even if the group holding is unchanged; a conversion of convertible debentures raising a promoter’s stake by more than 5% in a year triggers an offer (Praxis Home Retail); and a late public announcement on an indirect acquisition can be settled (Automotive Axles).',
    body: [
      { type: 'p', text: 'Read the four orders in the Cases section.', ref: 'cs-01' },
      { type: 'caselaw', ref: 'cs-01', text: 'Kesar Petroproducts (SEBI, 2020): a promoter company transferred 48.16% to two children of a promoter; group holding was unchanged, but each child’s individual acquisition exceeded 5% while the group held over 25%, so Regulation 3(3) with the creeping limit applied.' },
      { type: 'caselaw', ref: 'cs-02', text: 'Patels Airtemp (SEBI, 2018): an inter se transfer of 0.30% took one promoter from 24.74% to 25.04%; promoters buying from each other do not share a common objective of acquisition, so they were not PACs for this purpose and an open offer with 10% interest was ordered.' },
      { type: 'caselaw', ref: 'cs-03', text: 'Praxis Home Retail (SEBI, 2023): conversion of CCDs raised promoter FCRL’s stake from 47.43% to 53.13%, a 5.71% increase, which exceeded the creeping limit and required an open offer.' },
      { type: 'caselaw', ref: 'cs-04', text: 'Automotive Axles (SEBI settlement, 2023): Cummins’ indirect acquisition of 35.52% was contracted in February 2022 but the open offer was announced 227 days late; the matter was settled.' }
    ]
  }
];
LEARN.crvi['crvi-02'].cases = {
  'cs-01': {
    title: 'In the matter of Kesar Petroproducts Ltd',
    citation: 'SEBI order, 9 March 2020',
    text: 'A promoter company of Kesar Petroproducts transferred 48.16% of the target’s shares to the two children of an individual promoter, so that each child held just under 25%. The promoter group’s total holding and its control over the company did not change.\nSEBI held that the acquirers together with their PACs already held more than 25%, and that each child’s individual acquisition was far above 5% in the financial year. Under Regulation 3(3), thresholds apply to each individual acquirer even if the aggregate holding of the group is unchanged, so the creeping acquisition limit in Regulation 3(2) was breached.\nThe order shows that intra-group restructurings need to be checked against both the inter se transfer exemption (with its conditions and notices) and the individual thresholds.'
  },
  'cs-02': {
    title: 'In the matter of Patels Airtemp (India) Ltd',
    citation: 'SEBI order, 25 July 2018',
    text: 'One promoter bought 0.30% of the target from another promoter. The buyer’s own holding rose from 24.74% to 25.04%, crossing 25%, although the promoter group’s total stayed at about 45%.\nThe buyer argued that an inter se transfer within the promoter group, with no change in the group’s holding, could not trigger Regulation 3(1) or 3(3). SEBI rejected this: persons acting in concert must share a common objective of acquiring shares or control, but here one promoter was buying and the other selling, so they were acting in opposite directions and were not PACs for that acquisition.\nBecause the buyer’s individual holding crossed 25% and no exemption had been claimed and met, SEBI directed it to make an open offer and pay interest at 10% a year with the offer price.'
  },
  'cs-03': {
    title: 'In the matter of Praxis Home Retail Ltd',
    citation: 'SEBI order, 28 April 2023',
    text: 'Praxis Home Retail allotted 30 lakh equity shares to its promoter entity Future Corporate Resources Pvt Ltd (FCRL) on conversion of 3,180 of the 7,500 compulsorily convertible debentures earlier issued to it.\nAs a result FCRL’s holding rose from 47.43% (December 2019 quarter) to 53.13% by 11 February 2020, an increase of 5.71% in the financial year.\nSEBI noted that an increase of more than 5% in a financial year by a holder already above 25% breaches the creeping acquisition limit in Regulation 3(2), and that conversion of convertible securities counts as an acquisition, so FCRL and its PACs were required to make a public announcement of an open offer.'
  },
  'cs-04': {
    title: 'In the matter of Automotive Axles Ltd',
    citation: 'SEBI settlement order, 8 May 2023',
    text: 'Cummins indirectly acquired 35.52% of Automotive Axles Ltd through a transaction contracted on 21 February 2022. Because the indirect acquisition crossed the open offer thresholds, Cummins was required to make a public announcement of an open offer.\nThe public announcement was made 227 days late. Cummins filed a settlement application under the SEBI settlement procedure, and the proceedings were settled on payment of the settlement amount.\nThe case shows that indirect acquisitions abroad that pass through to Indian listed companies must be tracked carefully: the announcement is due within four working days of the primary deal (or on the same day for deemed direct acquisitions).'
  }
};

/* ───────────── Chapter 3 · Planning & Strategy ───────────── */
LEARN.crvi['crvi-03'] = [
  {
    id: 'crvi-03-t01', title: 'Strategy and planning in M&A',
    key: 'A merger or acquisition succeeds only if it follows a clear strategy — growth, scale, synergy, new markets, technology, or a clean exit or downsizing — and is planned with legal, tax, financial and integration advice, because the legal, tax and commercial terms decide whether the promised value is actually captured.',
    body: [
      { type: 'list', items: [
        'Benefits sought: economies of scale, operating synergies, access to new markets, products and businesses, and access to foreign capital.',
        'M&A also serves sellers: divesting an underperforming subsidiary cuts costs and lets the group focus.',
        'Skills needed: strategic assessment, industry knowledge, due diligence, post-merger integration and operational improvement.',
        'Indian law affecting deals has been overhauled in recent years: Companies Act, Takeover and Delisting Regulations, Ind AS, competition law, tax and FEMA rules for inbound and outbound investment.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t02', title: 'Primary factors before a merger or acquisition',
    key: 'Before a deal the parties should settle the structure (transfer to an existing or a new entity) and sign heads of terms with confidentiality and exclusivity; carry out legal, commercial, tax and financial due diligence; identify third-party and regulatory consents; fix the tax-efficient structure and form of consideration; allocate risk through warranties, indemnities and caps; check loan covenants and existing charges, guarantees, licences, supply contracts and intellectual property.',
    body: [
      { type: 'list', items: [
        'Charges: obtain copies of mortgages, charges and debentures and plan their discharge; get non-crystallisation or release certificates for floating charges; check pledges on shares; obtain a search report from a practising company secretary.',
        'Guarantees: list guarantees and indemnities given or received and plan how the business keeps their benefit.',
        'Licences: confirm the buyer will hold every licence needed to run the business.',
        'Supply contracts: decide which transfer and which end, and how.',
        'IP: list trademarks, patents, designs, domain names and copyright, and run searches through an IP attorney.',
        'Financing: check whether new borrowing would breach existing loan documents or the articles, and that nothing restricts the sale of the target or its assets.'
      ] },
      { type: 'draft', title: 'Heads of terms for acquisition of shares (non-binding)', lines: [
        '^HEADS OF TERMS',
        '^Proposed acquisition of the entire issued share capital of {{target company}}',
        '|Clause|Terms',
        '|Parties|{{buyer}} (“Buyer”); {{sellers}} (“Sellers”); {{target company}} (“Company”)',
        '|Transaction|[[Acquisition by the Buyer of 100% of the issued and paid-up equity share capital of the Company from the Sellers]]',
        '|Consideration|[[₹{{amount}} on a cash-free, debt-free basis, assuming a normal level of working capital, subject to adjustment on completion accounts]]',
        '|Payment|[[{{percentage}}% on completion; {{percentage}}% held in escrow for {{number}} months as security for warranty claims]]',
        '|Due diligence|[[Completion of legal, financial, tax and commercial due diligence to the Buyer’s satisfaction within {{number}} days]]',
        '|Conditions|[[Approval of the Competition Commission of India, if required; consent of the Company’s lenders; no material adverse change before completion]]',
        '|Warranties and indemnities|[[Customary title, capacity, financial, tax and litigation warranties; specific indemnity for identified tax demands; aggregate liability capped at {{percentage}}% of the consideration]]',
        '|Exclusivity|[[The Sellers shall not negotiate with any other party for {{number}} days from signing]]',
        '|Confidentiality|[[Terms of the non-disclosure agreement dated {{date}} continue to apply]]',
        '|Employees|[[Key managers named in the annexure to enter into new service agreements on completion]]',
        '|Costs|Each party bears its own costs',
        '|Governing law|Laws of India; courts at {{city}}',
        '|Status|[[These heads of terms are not legally binding, except the clauses on exclusivity, confidentiality, costs and governing law]]',
        '>For {{buyer}} — {{name}}, {{designation}}',
        '>For the Sellers — {{name}}',
        '{{date}}'
      ] }
    ]
  },
  {
    id: 'crvi-03-t03', title: 'Sources of funds and cash versus stock deals',
    key: 'An acquisition can be funded from internal accruals (retained earnings and free reserves), borrowings (bank and institutional loans, debentures, ECBs) or fresh securities (equity, preference shares and others); in a cash deal the acquirer’s shareholders bear the whole risk that the synergies built into the premium do not arrive, while in a stock deal the risk is shared with the target’s shareholders in proportion to their stake in the combined company.',
    body: [
      { type: 'list', items: [
        'A premium over market price persuades target shareholders to sell, and the target’s price often rises on announcement.',
        'An acquirer short of cash can raise it through an IPO, a preferential issue or borrowing.',
        'The module says an all-stock offer is a taxable event; it means an all-cash offer, where shareholders pay capital gains tax on the gain.',
        'In India, shares received in exchange under an amalgamation scheme are exempt from capital gains (s.47(vii) of the Income-tax Act, 1961), but a share swap outside a scheme is generally a taxable transfer.'
      ] },
      { type: 'example', text: 'Acquirer A (value ₹800 crore) buys target T (value ₹200 crore) for ₹300 crore, paying a ₹100 crore premium for expected synergies of ₹120 crore. In cash, A’s shareholders own 100% of the combined ₹1,120 crore less ₹300 crore cash paid, i.e. ₹820 crore; if synergies turn out to be zero they own ₹700 crore and bear the full ₹100 crore loss. In stock, A issues shares worth ₹300 crore, so T’s shareholders own 300 ÷ 1,100 = 27.3% of the combined company; if synergies are zero the combined value is ₹1,000 crore and A’s shareholders own 72.7% = ₹727 crore, so they bear only 72.7% of the shortfall.' }
    ]
  },
  {
    id: 'crvi-03-t04', title: 'Funding through equity shares and preferential allotment',
    key: 'Equity is permanent capital with no fixed return, but a public issue is slow and costly, so acquirers often use a preferential allotment under s.62(1)(c) read with Rule 13 of the Share Capital Rules and the private placement rules under s.42 and Rule 14 — an issue to a select group, approved by special resolution — and listed companies must also follow Chapter V of the ICDR Regulations, 2018, or may raise funds from qualified institutional buyers through a QIP.',
    body: [
      { type: 'list', items: [
        'Preferential issue excludes public, rights, bonus, ESOP, sweat equity and depository receipt issues and QIPs.',
        'ICDR conditions: special resolution; all existing shares of allottees in demat form; compliance with listing conditions; PAN of allottees.',
        'Allottees must not have sold shares in the 90 trading days before the relevant date (the module says six months, the pre-2022 rule).',
        'Allotment within 15 days of the special resolution (or of the last regulatory approval).',
        'Pricing for frequently traded shares: at least the higher of the 90-trading-day and 10-trading-day VWAPs before the relevant date (2022 rule); lock-ins of 18 months for promoters (3 years above 20% of capital) and 6 months for others.',
        'ICDR applies to public issues, rights issues of ₹50 crore or more (raised from ₹50 lakh in 2020), preferential issues, bonus issues, QIPs and IDRs.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t05', title: 'Funding through preference shares',
    key: 'Preference shares carry a fixed dividend, so the acquirer must be sure the combined business can pay it; under s.55 and Rules 9–10 no irredeemable preference shares may be issued, redemption must be within 20 years (up to 30 years for Schedule VI infrastructure projects, redeeming at least 10% a year from the 21st year), issue needs authority in the articles and a special resolution, and redemption must be out of distributable profits (with a transfer to capital redemption reserve) or a fresh issue.',
    body: [
      { type: 'list', items: [
        'The resolution must state priority for dividend and capital, participation in surplus and in surplus assets on winding up, cumulative or non-cumulative dividend, convertibility, voting rights and redemption.',
        'The explanatory statement covers size, number and face value, nature (cumulative, participating, convertible), objects, manner of issue, price and its basis, terms of dividend and redemption (including premium and conversion), modes of redemption, current shareholding and expected dilution.',
        'No issue while in default on redeeming earlier preference shares or paying their dividend.',
        'Shares must be fully paid before redemption; redemption only on the terms of issue or as varied under s.48; it may be at a fixed time or event, at the company’s option or at the holder’s option.',
        'If unable to redeem or pay dividend, the company may, with consent of three-fourths in value of the holders and NCLT approval, issue further redeemable preference shares for the amount due, including dividend.',
        'Redemption and fresh issue for redemption are not treated as reduction or increase of capital.',
        'Schedule VI infrastructure covers transport, agriculture storage, water, telecom, industrial parks, SEZs, tourism, education and hospital buildings, power, oil and gas, housing, mining and others.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t06', title: 'Options, derivatives and variation of class rights',
    key: 'Companies may raise funds through options, derivatives and shares with differential rights; an option gives the right but not the obligation to buy (call) or sell (put) at a fixed price, “derivative” is defined in s.2(ac) of the Securities Contracts (Regulation) Act, 1956 and options in securities have been lawful since s.20 of that Act was omitted in 1995; rights attached to a class of shares may be varied under s.48 with written consent of three-fourths of that class or a special resolution at its separate meeting, and holders of 10% of the class who did not consent may ask NCLT to cancel the variation.',
    body: [
      { type: 'list', items: [
        'A put is bought when the price is expected to fall, a call when it is expected to rise.',
        'Derivative (SCRA s.2(ac)): a security derived from debt, shares, loans, risk instruments or contracts for differences; a contract deriving value from prices or an index of underlying securities; commodity derivatives; and others notified.',
        '“Option in securities” (s.2(d)) includes teji, mandi, teji mandi, galli, put, call and put-and-call.',
        'Variation under s.48 needs a provision in the memorandum or articles or, failing that, must not be prohibited by the terms of issue; if another class is affected, three-fourths of that class must also consent.',
        'An NCLT application under s.48 suspends the variation until confirmed; the company files the order with the ROC within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t07', title: 'Equity shares with differential rights',
    key: 'Under Rule 4 of the Share Capital Rules, a company may issue equity shares with differential rights as to dividend or voting if its articles allow, members approve by ordinary resolution (postal ballot if listed), the shares do not exceed 74% of total post-issue paid-up equity, and it has a clean record: no default in filings for three years, in dividends, deposits, debentures, preference shares, term loans, employee dues or IEPF transfers (or five years since such default was cured), and no penalty under RBI, SEBI, SCRA, FEMA or sectoral laws in three years.',
    body: [
      { type: 'list', items: [
        'Existing voting equity cannot be converted into differential voting shares or vice versa.',
        'Holders keep all other rights such as bonus and rights shares, subject to the differential rights.',
        'The Board’s report and the register of members must give particulars.',
        'For listed companies, SEBI permits only superior voting rights shares issued by eligible tech companies before IPO (2019 framework); a listed company cannot issue new DVRs.',
        'The 74% cap replaced the earlier 26% cap in August 2019, when the requirement of three years’ distributable profits was also dropped.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t08', title: 'Stock swaps',
    key: 'In a stock-for-stock merger the target’s shareholders receive shares of the acquirer in place of their shares, at a share exchange ratio fixed by both boards on the basis of a valuation report by a registered valuer; besides normal deal risks, a swap carries the risk that a large move in either share price after announcement upsets the agreed ratio and forces the deal to be re-examined.',
    body: [
      { type: 'list', items: [
        'Swap ratios are usually fixed with reference to fair value, not just market price, and listed companies also need a fairness opinion from a merchant banker.',
        'Fixed ratios move value between the two sets of shareholders when prices move; collars or walk-away rights can limit this.',
        'No cash leaves the acquirer, which suits large deals and preserves borrowing capacity.'
      ] },
      { type: 'example', text: 'Acquirer A’s shares are valued at ₹600 and target T’s at ₹240. The fair swap ratio is 240 ÷ 600 = 0.4, i.e. 2 A shares for every 5 T shares. If T has 50 lakh shares, A issues 20 lakh shares. If A’s price falls to ₹480 before completion, T’s holders still get 20 lakh A shares, now worth only ₹96 crore instead of ₹120 crore, which is why parties sometimes agree a price collar.' }
    ]
  },
  {
    id: 'crvi-03-t09', title: 'Funding through ECBs and depository receipts',
    key: 'External commercial borrowings are loans from recognised non-resident lenders to eligible Indian borrowers under the automatic or approval route, in foreign currency or rupees (including masala bonds), subject to minimum average maturity, end-use and all-in-cost limits; the 2019 framework merged the old Tracks I–III into foreign-currency and rupee ECB, extended eligibility to all FDI-eligible entities and set a general three-year average maturity; depository receipts are issued by a foreign depository on Indian securities under the Depository Receipts Scheme, 2014.',
    body: [
      { type: 'list', items: [
        'ECB forms: loans (including from equity holders), floating and fixed rate notes and bonds, non-convertible or partly convertible preference shares and debentures, trade credit, financial leases, FCCBs and FCEBs (FCEBs only under the approval route).',
        'Lenders must be from FATF- or IOSCO-compliant countries; multilateral institutions, individuals and foreign branches of Indian banks also qualify.',
        'MAMP: 3 years generally; 5 years for ECB from foreign equity holders for working capital, general purposes or repaying rupee loans; 1 year for manufacturers up to US$50 million a year.',
        'Masala bonds became part of the ECB framework from 3 October 2017; proceeds cannot go into real estate (except townships and affordable housing), capital markets, FDI-prohibited activities, on-lending for these, or land.',
        'Delays in reporting can be regularised by a late submission fee.',
        'DRs: any listed or unlisted company or holder of permissible securities not barred by SEBI may issue or transfer; unsponsored DRs on listed securities must carry voting instructions and be listed abroad; limits follow FEMA foreign holding limits; price not below the domestic issue price for the same mode.',
        'RBI revised the ECB framework again in 2025; check the current Master Direction before relying on limits or maturity rules.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t10', title: 'Funding through banks, institutions and rehabilitation finance',
    key: 'Banks and financial institutions offer both advisory services (target search, synergy analysis, valuation, pricing, documents, negotiation and closing) and loans of fixed tenure, which give certainty of funds but carry high interest, so they suit only deals sure to generate enough return; the IBC has made stressed-asset acquisitions a major source of deals, with resolution applicants using borrowings or internal accruals as rehabilitation finance.',
    body: [
      { type: 'list', items: [
        'Before borrowing, place full financial and managerial information before lenders, and weigh capital gains tax, stamp duty and carry-forward of losses in choosing the route.',
        'RBI allows banks to fund acquisitions by Indian companies abroad and, in limited cases, domestic acquisitions; acquisition finance for domestic share purchases has traditionally been restricted, though RBI allowed it in 2025 subject to limits; check current directions.',
        'SICA was repealed from 1 December 2016; BIFR and AAIFR were dissolved and pending cases abated, with companies allowed to approach NCLT under the IBC within 180 days without fee.',
        'Part II of the IBC (ss.4–77) governs insolvency resolution and liquidation of corporate persons; Tata Steel’s purchase of Bhushan Steel and JSW Steel’s of Bhushan Power are leading resolution-plan acquisitions.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t11', title: 'Leveraged buy-outs',
    key: 'A leveraged buy-out is an acquisition paid for mostly with borrowed money, usually through a special purpose vehicle whose debt is serviced from the target’s cash flows and secured on its assets, so that a small equity cheque earns a high return if the target performs; good LBO targets have stable, strong cash flows, low existing debt, non-cyclical business, durable competitive moats, good management and a large asset base.',
    body: [
      { type: 'list', items: [
        'Debt often mixes prepayable bank facilities with high-yield bonds placed publicly or privately.',
        'Distressed companies in good industries can also be LBO targets.',
        'Tata Motors bought Jaguar Land Rover from Ford for US$2.3 billion in 2008 using a US$3 billion bridge loan from a bank consortium, later refinanced through rights issues, bonds and asset sales.',
        'Nirma bought Lafarge’s India cement business for about ₹9,400 crore (US$1.4 billion) in 2016, borrowing about ₹7,500 crore — roughly 80% debt.',
        'The risk is that a downturn leaves the target unable to service the debt, as happened with several global LBOs in 2008–09.'
      ] },
      { type: 'casestudy', ref: 'cs-01', text: 'Tata Tea–Tetley (2000): Tata Tea bought the UK’s Tetley for £271 million through an SPV capitalised at £70 million, borrowing the rest against Tetley’s cash flows — India’s first leveraged buy-out and then its largest cross-border deal.' }
    ]
  },
  {
    id: 'crvi-03-t12', title: 'Minority interest and the oppression remedy',
    key: 'The Act does not define minority, but gives members who do not control the company collective rights; under ss.241–242 a member may apply to NCLT if the company’s affairs are conducted in a manner oppressive to any member, prejudicial to the company or to public interest, or if a material change in management or control is likely to prejudice members; under s.244 the applicants must be at least 100 members or one-tenth of members (whichever is less) or holders of one-tenth of the issued capital (one-fifth of members for companies without share capital), though NCLT may waive these requirements.',
    body: [
      { type: 'list', items: [
        'Joint holders count as one member; one or more members may apply on behalf of all with their consent.',
        'NCLT may regulate future conduct, order purchase of shares by other members or the company (with consequent reduction of capital), restrict share transfers or allotments, and terminate or modify agreements with directors, managers or others, among other orders.',
        'The module describes mismanagement as any change in management not in members’ interest; s.241(1)(b) covers a material change in management or control (not brought about by creditors) that makes it likely the affairs will be conducted prejudicially.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Shanti Prasad Jain v Kalinga Tubes (SC, 1965): oppression means conduct that is burdensome, harsh and wrongful, lacking probity and fair dealing towards a member’s proprietary rights; mere loss of confidence between majority and minority is not enough.' },
      { type: 'caselaw', ref: 'cs-03', text: 'Needle Industries v Needle Industries Newey (SC, 1981): an illegal act is not by itself oppressive unless it is mala fide or harsh and wrongful, but a series of illegal acts can show an oppressive course of conduct.' },
      { type: 'caselaw', ref: 'cs-04', text: 'V.S. Krishnan v Westfort Hi-Tech Hospital (SC, 2008): the test is not illegality but lack of probity, mala fides or a collateral purpose, even where the ultimate aim is said to be in the company’s interest.' }
    ]
  },
  {
    id: 'crvi-03-t13', title: 'Tata Sons v Cyrus Mistry',
    key: 'In Tata Consultancy Services v Cyrus Investments (SC, 2021) the Supreme Court held that removing Cyrus Mistry as Executive Chairman of Tata Sons was not oppressive or prejudicial to the Shapoorji Pallonji minority, reversed NCLAT’s order reinstating him, and held that winding up Tata Sons — majority owned by charitable trusts — would not be just and equitable, so the oppression remedy was not available.',
    body: [
      { type: 'p', text: 'The judgment sets the modern Indian standard for oppression petitions.', ref: 'cs-05' },
      { type: 'caselaw', ref: 'cs-05', text: 'Tata Consultancy Services v Cyrus Investments (SC, 2021): removal of a director, even if abrupt, is not oppression unless it shows conduct prejudicial to members’ proprietary rights, and relief under s.242 requires facts that would justify winding up on the just and equitable ground.' },
      { type: 'list', items: [
        'The Court also held that NCLT/NCLAT cannot reinstate a director whose term has expired or rewrite the articles beyond what the petition seeks.',
        'Affirmative voting rights of the Tata Trusts’ nominees in the articles were upheld as valid.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t14', title: 'Class action under section 245',
    key: 'Section 245, in force from 1 June 2016, lets a specified number of members or depositors sue on behalf of all of them before NCLT to restrain the company from ultra vires acts, breaches of its constitution or resolutions, or misstatements, and to claim damages or compensation from the company, its directors, auditors, experts or advisers for fraudulent, unlawful or wrongful acts; it was introduced after the Satyam fraud, when Indian investors could not recover losses while US investors won a class action.',
    body: [
      { type: 'list', items: [
        'Thresholds under s.245(3) and Rule 84 of the NCLT Rules: at least 100 members or 5% of members, whichever is less, or members holding 5% of issued capital (unlisted) or 2% (listed); for depositors, 100 depositors or 5% of them, or those owed 5% of deposits.',
        'Unlike s.242, the remedy includes damages and compensation, and depositors can use it; s.242 orders focus on regulating affairs, buying out shares and removing management.',
        'Banking companies are excluded.',
        'Class actions have been rare in India so far.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t15', title: 'Minority shareholders in schemes and takeovers',
    key: 'A scheme under s.230 must be approved at meetings ordered by NCLT, by a majority in number representing three-fourths in value of those voting in each class, after notice in Form CAA.2 with an explanatory statement under Rule 6, and is advertised; the proviso to s.230(4) allows objections only by those holding at least 10% of shares or 5% of outstanding debt, to stop frivolous objections, though NCLT can still hear any affected person; s.232(3)(e) lets NCLT provide for dissenters.',
    body: [
      { type: 'list', items: [
        'Notices also go to the Central Government, ROC, Official Liquidator, income-tax authorities, RBI, SEBI, CCI and sectoral regulators (Form CAA.3).',
        'In takeovers, SEBI can investigate complaints and act on its own; under s.235 even a single dissenting shareholder may apply to NCLT, and the acquisition then awaits its decision.',
        'Under s.230(12), a grievance about a takeover offer of an unlisted company can go to NCLT.',
        'The module says the scheme must be approved by shareholders “before it is filed with NCLT”; in practice the first motion application is filed first and NCLT orders the meetings.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t16', title: 'Squeeze-out price under section 236 and Rule 27',
    key: 'A 90% holder must offer the minority a price fixed by a registered valuer: for listed companies, as per SEBI regulations; for unlisted and private companies, considering the acquirer’s highest purchase price in the last 12 months and a fair price based on return on net worth, book value, EPS, P/E against the industry and other customary parameters, with a reasoned report to the board; the money is deposited in a separate account run by the company for at least a year and paid within 60 days.',
    body: [
      { type: 'list', items: [
        'Minority holders may themselves offer their shares to the majority at the same price.',
        'The company acts as transfer agent; undelivered physical certificates are deemed cancelled and replaced.',
        'Holders who have died or whose heirs are not on record keep the right to sell for three years.',
        'If holders of 75% of the minority get a higher price from the majority without disclosure, the majority must share the excess pro rata with the rest.',
        'The section keeps applying to residual minority even after delisting or after the one-year period.',
        'The Explanation to s.236 still refers to the SAST Regulations, 1997 for “acquirer” and “person acting in concert”.',
        'Because it is doubtful whether s.236 by itself compels unwilling holders to sell, acquirers often exit a residual minority through a selective reduction of capital under s.66 instead.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t17', title: 'Arrangement and class: judicial meaning',
    key: '“Arrangement” in s.230 is wider than compromise: it covers any agreement affecting the rights of members or creditors even without a dispute, including reorganisation of share capital by consolidation or division of classes; a “class” for voting must be homogeneous, with a common interest, so that groups offered different terms or treated differently vote as separate classes.',
    body: [
      { type: 'list', items: [
        'Navjivan Mills (Guj HC, 1972): an arrangement is something the parties agree to do even if there is no dispute.',
        'Investment Corporation of India (Bom HC, 1987): the definition is inclusive and not limited to share-capital reorganisation.',
        'Bank of India v Ahmedabad Mfg. & Calico Printing (Bom HC, 1972): any scheme affecting the rights of creditors or members, other than a compromise or reconstruction, is an arrangement.',
        'Hindusthan Commercial Bank v Hindusthan General Electrical (Cal HC, 1960): arrangement includes consolidating and dividing classes of shares.',
        'State Bank of India v Engineering Majdoor Sangh (Guj HC, 2000): those offered substantially different terms form different classes.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t18', title: 'Sections 231 to 234: enforcement, merger, fast track, cross-border',
    key: 'Section 231 lets NCLT supervise a sanctioned scheme, modify it to make it workable, and wind up the company if it cannot be worked; s.232 governs mergers and demergers and requires NCLT to be satisfied that the scheme is fair, reasonable and lawful; s.233 provides a fast-track merger for small companies, holding and wholly owned subsidiary companies and other prescribed classes, approved by the Regional Director; s.234 (from 13 April 2017) allows mergers between Indian companies and foreign companies in notified jurisdictions, with RBI approval.',
    body: [
      { type: 'list', items: [
        'Bhavnagar Vegetable Products (Guj HC, 1984): the power to give directions may be used both when sanctioning a scheme and afterwards.',
        'S.K. Gupta v K.P. Jain (SC, 1979): “modification” means additions or omissions solely to make the scheme workable.',
        'Inland Steam Navigation Workers’ Union (Cal HC, 1968): whether a scheme is a reconstruction or an amalgamation depends on the scheme read as a whole.',
        'Lotus Nikko Hotels v Ashok Chopra (Del HC, 2017): a sanctioned demerger scheme binds all creditors, consenting or not.',
        'Fast-track approvals are delegated to the Regional Directors; the route was widened in September 2024 (inbound mergers of a foreign holding company into its Indian wholly owned subsidiary) and again in 2025 to more classes of unlisted companies; see Chapter 4.'
      ] },
      { type: 'caselaw', ref: 'cs-06', text: 'Sesa Industries v Krishna H. Bajaj (SC, 2011): a court cannot sanction a scheme merely because the majority voted for it; it must check that the scheme is fair, just and reasonable to the members concerned and not against law or public policy.' },
      { type: 'caselaw', ref: 'cs-07', text: 'Wiki Kids v Avantel (NCLAT, 2018): a scheme merging a promoter-owned shell with no business into a listed company, giving the promoters shares worth about ₹12 crore, was rejected as against public interest.' }
    ]
  },
  {
    id: 'crvi-03-t19', title: 'Sections 235 to 240 and the Central Government’s merger power',
    key: 'Section 237 lets the Central Government order the amalgamation of two or more companies by notification where essential in the public interest; s.238 requires circulars about share-transfer schemes to be registered with the ROC and carry prescribed information (CAA.15); s.239 bars disposal of the books of an amalgamated or acquired company without Central Government permission; and s.240 keeps officers of a transferor company liable for offences committed before the merger.',
    body: [
      { type: 'list', items: [
        'Under s.235, the four months is the maximum time to obtain approval, not a minimum period the offer must stay open (Western Manufacturing (Reading), Ch D, 1957, as the module notes — an English, not a Chandigarh, decision).',
        'Radhey Shyam Agarwal v Bank of Rajasthan (Raj HC, 2013): once a bank’s amalgamation under s.44A of the Banking Regulation Act was approved by RBI and upheld by the Supreme Court, a petition to investigate the transferor bank became infructuous.',
        'Under s.239 the Government may appoint someone to examine the books for evidence of offences before allowing disposal.'
      ] },
      { type: 'caselaw', ref: 'cs-08', text: '63 Moons Technologies v Union of India (SC, 2019): the Central Government’s order amalgamating NSEL into its parent FTIL under s.396 of the 1956 Act was set aside, because merging a solvent parent to pay a subsidiary’s liabilities was not “essential in the public interest”; the Bombay High Court had upheld it, as the module reports.' }
    ]
  },
  {
    id: 'crvi-03-t20', title: 'Tribunal’s role: fair and reasonable schemes',
    key: 'NCLT does not merely count votes: it forms an independent judgment on whether the scheme is fair, reasonable and made in good faith, but it will sanction a scheme that sensible business people could reasonably approve, even if faults can be found, unless it is patently unfair; minority objectors have sometimes stopped schemes, but objections that are frivolous or meant only to delay are overruled.',
    body: [
      { type: 'list', items: [
        'Mafatlal Industries (Guj HC, 1995): the court’s role is supervisory and pragmatic, including modifying the scheme so that it works; the Supreme Court in Miheer H. Mafatlal v Mafatlal Industries (1996) set out the matters the court must check (procedure, majority acting bona fide, fairness to the class, no violation of law or public policy).',
        'Sussex Brick Co (Ch D, 1960): a scheme must be obviously unfair, “unfair to the meanest intelligence”, to be rejected.',
        'Kami Cement (Bom HC, 1937): no scheme is foolproof; provision for dissenters is not a precondition to sanctioning a fair scheme.',
        'Tainwala Polycontainers: a single minority shareholder alleging suppression of facts and mala fides forced the merger with Tainwala Chemicals to be dropped.',
        'Parke-Davis and Pfizer (2003): minority objections over the statutory majority led to a Bombay High Court stay, but the Supreme Court dismissed their petition and the merger went ahead.',
        'Tomco and Hindustan Lever (Hindustan Lever Employees’ Union v Hindustan Lever, SC 1995): a larger market share after merger is not by itself unlawful.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t21', title: 'The rule in Foss v Harbottle and its exceptions',
    key: 'Under Foss v Harbottle (1843) a wrong done to a company must be redressed by the company itself, acting by majority; a minority may sue in its own name only in exceptional cases — ultra vires or illegal acts, fraud on the minority, and where the wrongdoers control the company and keep its property — while courts also refuse to let a minority push the company into litigation the majority opposes.',
    body: [
      { type: 'list', items: [
        'Dhaneswari Cotton Mills v Nilkamal Chakravarthy (Cal HC, 1937): for ultra vires acts, a shareholder may sue without first consulting the majority.',
        'Cook v Deeks (PC, 1916): directors who diverted a contract to themselves committed a fraud on the minority that the majority could not ratify.',
        'Menier v Hooper’s Telegraph Works (CA, 1874): where the majority appropriates company property, an individual shareholder may sue.',
        'LIC v Escorts (SC, 1986): a minority in control of the board cannot pursue litigation that the majority opposes.',
        'Sangramsingh P. Gaekwad v Shantadevi P. Gaekwad (SC, 2005): oppression proceedings are for extraordinary situations, with illegality pleaded and proved precisely; ordinary breaches of rights go to a civil court.',
        'Section 245 class actions now provide a statutory route that softens the rule.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t22', title: 'Forms used in compromises, arrangements and mergers',
    key: 'The CAA Rules prescribe Forms CAA.1 to CAA.16: CAA.1 creditors’ responsibility statement; CAA.2 notice and advertisement of meetings; CAA.3 notice to authorities; CAA.4 chairperson’s report; CAA.5 petition for sanction; CAA.6 and CAA.7 sanction orders; CAA.8 annual statement to ROC; CAA.9 to CAA.13 fast-track merger forms; CAA.14 notice to dissenting shareholders; CAA.15 information with share-transfer circulars; and CAA.16 declaration for schemes with companies from countries sharing a land border with India.',
    body: [
      { type: 'list', items: [
        'CAA.1: s.230(2)(c)(i), Rule 4. CAA.2: s.230(3), Rules 6–7. CAA.3: s.230(5), Rule 8. CAA.4: Rules 13(2) and 14. CAA.5: s.230, Rule 15(1). CAA.6: s.230(7), Rule 17(3). CAA.7: s.232, Rule 20. CAA.8: s.232(7), Rule 21.',
        'CAA.9 notice inviting objections (Rule 25(1)); CAA.10 declaration of solvency (Rule 25(2)); CAA.11 notice of approval (Rule 25(4)); CAA.12 confirmation order (Rule 25(5)); CAA.13 Central Government application to NCLT (Rule 25(6)).',
        'CAA.14: s.235(1), Rule 26. CAA.15: s.238(1), Rule 28. CAA.16: Rule 25A(4), added to match Press Note 3 (2020).',
        'The certified copy of the sanction order is filed with the ROC in Form INC-28 within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t23', title: 'Family holdings and succession through trusts',
    key: 'Succession can make or break a family business, and most do not survive the third generation, so families increasingly hold their businesses through a trust structure — typically a master trust consolidating ownership and control with discretionary family sub-trusts — which gives continuity of vision, a route to professional management, agreed protocols for decisions and deadlocks, ring-fencing of assets and simpler holding across heirs and jurisdictions.',
    body: [
      { type: 'list', items: [
        'Continuity: the founder sets a long-term vision binding on later generations.',
        'Generational change: professionals and the next generation bring new ideas while governance stays rigorous.',
        'Conflict management: the trust deed sets decision rules and deadlock procedures, so the business does not suffer when family members disagree.',
        'Asset protection: trust assets are insulated from creditors and from claims on divorce, partition or disability.',
        'Pooling: avoids probate and lets heirs benefit without fragmenting control.',
        'A family constitution and family council often accompany the trust.',
        'Transfers of shares into a private trust need checks under the SAST inter se exemption (SEBI has given exemptions for family trust restructurings), stamp duty and tax rules.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-03'].cases = {
  'cs-01': {
    title: 'Tata Tea acquires Tetley',
    citation: 'Leveraged buy-out, 2000',
    text: 'In 2000 Tata Tea bought Tetley, the UK tea brand, for £271 million — at the time the largest cross-border acquisition by an Indian company and the first leveraged buy-out by one.\nTata Tea set up a special purpose vehicle, Tata Tea (Great Britain), capitalised at £70 million. Tata Tea contributed £60 million, including £45 million raised through a GDR issue, and its US subsidiary contributed £10 million. The rest of the price was borrowed by the SPV from banks, secured on Tetley’s brands and cash flows, so that Tetley’s own profits serviced the debt.\nThe structure let a company much smaller than its target buy it without risking its balance sheet, and became a template for later Indian outbound deals such as Tata Steel–Corus and Tata Motors–Jaguar Land Rover.'
  },
  'cs-02': {
    title: 'Shanti Prasad Jain v Kalinga Tubes Ltd',
    citation: 'AIR 1965 SC 1535',
    text: 'Disputes arose among three groups who had agreed to run Kalinga Tubes together. The appellant’s group alleged that the others had excluded it and were conducting the company’s affairs oppressively, and sought relief under s.397 of the 1956 Act.\nThe Supreme Court held that oppression requires conduct that is burdensome, harsh and wrongful, involving a lack of probity and fair dealing towards a member in respect of his proprietary rights as a shareholder. A mere lack of confidence between majority and minority is not enough unless it springs from oppression in the management of the company’s affairs, and the conduct must be continuing.\nThe test remains the starting point for oppression petitions under s.241 of the 2013 Act.'
  },
  'cs-03': {
    title: 'Needle Industries (India) Ltd v Needle Industries Newey (India) Holding Ltd',
    citation: '(1981) 3 SCC 333',
    text: 'The Indian directors of Needle Industries issued rights shares in a way that reduced the foreign holding company’s majority. The foreign shareholder alleged oppression.\nThe Supreme Court held that an illegal act is not by itself oppressive; it must be accompanied by mala fides or be harsh, burdensome and wrongful. But a series of illegal acts directed against a member may show that they form part of the same oppressive design. Directors issuing shares must act for the company’s benefit and not for a collateral purpose such as altering control.\nOn the facts, the Court declined to set aside the rights issue but directed the Indian group to buy out the foreign shareholder at a fair price.'
  },
  'cs-04': {
    title: 'V.S. Krishnan v Westfort Hi-Tech Hospital Ltd',
    citation: '(2008) 3 SCC 363',
    text: 'Minority shareholders of a hospital company complained that the majority had issued further shares to themselves and taken decisions that diluted the minority.\nRelying on Needle Industries, the Supreme Court held that the test of oppression is not whether an act is illegal but whether it lacks probity and good conduct, or is mala fide, harsh, burdensome and wrongful, or done for a collateral purpose.\nIt added that even where the ultimate aim is said to be the company’s interest, an act whose immediate purpose is to give some shareholders an advantage over others can be oppressive.'
  },
  'cs-05': {
    title: 'Tata Consultancy Services Ltd v Cyrus Investments Pvt Ltd',
    citation: '(2021) 9 SCC 449',
    text: 'Cyrus Mistry was removed as Executive Chairman of Tata Sons by the board in October 2016 and later as a director of Tata Sons and group companies. Two Shapoorji Pallonji group companies, holding about 18% of Tata Sons, alleged oppression and mismanagement. NCLT dismissed the petition; NCLAT allowed it and ordered his reinstatement.\nThe Supreme Court reversed NCLAT. It held that the removal of an executive chairman, however abrupt, did not amount to oppressive or prejudicial conduct towards the minority’s proprietary rights; that relief under s.242 requires facts that would justify winding up on the just and equitable ground, and winding up Tata Sons — about two-thirds owned by philanthropic trusts — would only harm the trusts; and that the tribunals cannot reinstate a director or rewrite the articles beyond the pleadings.\nThe Court also upheld the affirmative voting rights in Tata Sons’ articles and the conversion of Tata Sons into a private company.'
  },
  'cs-06': {
    title: 'Sesa Industries Ltd v Krishna H. Bajaj',
    citation: '(2011) 3 SCC 218',
    text: 'A scheme of amalgamation of Sesa Industries with Sesa Goa was challenged by a minority shareholder who argued that the swap ratio was unfair.\nThe Supreme Court held that the court before which a scheme is placed is not a rubber stamp: it cannot approve a scheme merely because the statutory majority voted for it. Since the sanctioned scheme binds dissenting members and creditors, the court must examine it in all its aspects to see that it is fair, just and reasonable to the members concerned and not contrary to law or public policy.\nThe principle carries into s.232 of the 2013 Act and the NCLT’s sanction process.'
  },
  'cs-07': {
    title: 'Wiki Kids Ltd v Avantel Ltd',
    citation: 'NCLAT, 2018',
    text: 'Wiki Kids, an unlisted company, proposed to amalgamate into Avantel, a listed company. The scheme had been approved by Avantel’s shareholders on the High Court’s directions before the matter moved to NCLT.\nNCLT found that Avantel’s promoters held 99.9% of Wiki Kids, which had no business and little net worth, yet under the swap ratio about 4 lakh Avantel shares worth around ₹12.4 crore would go to Wiki Kids’ shareholders — in effect the common promoters.\nNCLT refused to sanction the scheme as against public interest, and NCLAT upheld the refusal, holding that a scheme designed to confer an undue benefit on promoters at the cost of public shareholders cannot be sanctioned even if it is procedurally compliant.'
  },
  'cs-08': {
    title: '63 Moons Technologies Ltd v Union of India',
    citation: 'Supreme Court, 30 April 2019',
    text: 'After a payment default of about ₹5,600 crore on the National Spot Exchange (NSEL) in 2013, the Central Government ordered the amalgamation of NSEL into its parent, Financial Technologies (India) Ltd (later 63 Moons), under s.396 of the 1956 Act, so that the parent’s assets would be available to NSEL’s creditors. The Bombay High Court upheld the order in 2017.\nThe Supreme Court set the order aside. It held that “essential in the public interest” under s.396 (now s.237) requires a public purpose that the amalgamation itself serves; using the power to make a solvent parent answer for its subsidiary’s liabilities, piercing the corporate veil without a finding of fraud and while other remedies were available, did not meet that standard, and the order was disproportionate.\nThe module reports only the Bombay High Court decision; the Supreme Court’s reversal is the governing law.'
  }
};

/* ───────────── Chapter 4 · Process of M&A Transactions ───────────── */
LEARN.crvi['crvi-04'] = [
  {
    id: 'crvi-04-t01', title: 'The M&A process and its prerequisites',
    key: 'An M&A transaction runs through strategy, cost–benefit analysis, due diligence, valuation, deal structuring, approvals, stamp duty and post-merger integration; it may be done by a business or share purchase agreement or by a scheme of arrangement sanctioned by NCLT, and a sanctioned scheme filed with the ROC is effectively irreversible because it carries a judicial stamp binding on everyone.',
    body: [
      { type: 'list', items: [
        'Due diligence: every party’s own duty to investigate, like a buyer checking the expiry date before paying.',
        'Business valuation: present and future value of the target, considering history, structure, market share, distribution, culture, strengths and credibility.',
        'Exit planning: the seller decides when and how to exit, full or partial sale, and how to reinvest.',
        'Structuring the deal: form of consideration, tax, approvals and the post-deal business plan.',
        'Integration: documentation, signing, negotiation and the future relationship of the two businesses.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t02', title: 'Changes made by the Companies Act, 2013',
    key: 'The 2013 Act brought single-window NCLT jurisdiction, a ban on the transferee holding treasury shares after a merger, objections only by holders of 10% of shares or 5% of outstanding debt, deemed no objection if regulators do not respond in 30 days, a fast-track route without NCLT for small companies and holding–wholly owned subsidiary mergers, cross-border mergers with notified jurisdictions, and voting by postal ballot and e-voting.',
    body: [
      { type: 'list', items: [
        'Treasury shares: shares of the transferee held by the transferor, or by a trust on the company’s behalf, must be cancelled (ss.232(3)(b) and 233(10)).',
        'Notice goes to the Central Government, income-tax authorities, RBI, SEBI, ROC, exchanges, Official Liquidator, CCI and sectoral regulators.',
        'Accounting treatment in every scheme must be certified by the auditor as conforming to s.133 accounting standards.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t03', title: 'Due diligence: meaning and types',
    key: 'Due diligence is the measure of care a reasonable and prudent person would exercise in the circumstances — in M&A, the investigation of a target before signing, to confirm material facts and uncover risks; its main types are legal, tax, intellectual property, operational, commercial, IT and HR due diligence, alongside financial due diligence.',
    body: [
      { type: 'list', items: [
        'Legal: constitution, minutes, employment and other contracts, property titles, licences, IP documents and compliance status.',
        'Tax: past liabilities arising from mistakes or concealment that the buyer might inherit.',
        'IP: patents, copyrights, trademarks, licences, assignments and dependence on others’ IP.',
        'Operational: whether existing facilities plus planned capex can deliver the business plan.',
        'Commercial: market size and growth, competitive position, and views of key customers.',
        'IT: scalability, ERP, infrastructure, documentation, legal compliance and ease of integration.',
        'HR: headcount, skills, pay, processes, disputes, sales force effectiveness and culture.',
        'The concept grew out of the US Securities Act, 1933, which gave underwriters a due diligence defence.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t04', title: 'Conducting due diligence',
    key: 'Due diligence depends on the seller’s cooperation, so it is easiest in friendly deals: the buyer does a preliminary review from public sources, makes a provisional offer, and then gets access to documents, records and premises (usually in a data room under a confidentiality agreement); a team of legal, financial, tax and technical experts under a senior coordinator collects and analyses the information, and the buyer proceeds with regulatory steps only if the deal remains feasible.',
    body: [
      { type: 'list', items: [
        'Data collected: corporate records, promoter and shareholder information, material contracts (IP, sales, purchase, IT), compliance record, HR records, financial records and ERP access, litigation, insurance, leases.',
        'In hostile situations only external information is available, which increases risk and usually lowers the price offered.',
        'Findings feed into price adjustments, specific indemnities, conditions precedent and warranties.'
      ] },
      { type: 'example', text: 'A buyer agrees an enterprise value of ₹500 crore for a target. Due diligence finds (i) a disputed GST demand of ₹18 crore likely to go against the target, (ii) gratuity under-provided by ₹6 crore per the actuary, and (iii) a key customer contract worth 20% of revenue that can be terminated on change of control. The buyer reduces the price by ₹24 crore for the quantifiable items, asks for a specific indemnity for the GST demand in case it exceeds ₹18 crore, and makes the customer’s consent a condition precedent to completion.' }
    ]
  },
  {
    id: 'crvi-04-t05', title: 'Due diligence checklist',
    key: 'A full checklist covers industry (competition, growth, barriers, brand), management and HR (key people, labour relations, disputes, benefits, labour-law compliance), finance (five years of audited accounts, auditor letters, forecasts, ratios, debts and contingent liabilities, assets and leases, internal controls, insurance), IP, taxes (returns, assessments, disputes), marketing, manufacturing, legal compliance and litigation.',
    body: [
      { type: 'list', items: [
        'Financial checks: qualifications in the audit report; profitability and dividend record; ratios against past years and industry; fictitious assets; revaluations; net worth and cash flows; whether bank loans are standard assets; capital versus revenue items; penalties by tax authorities, exchanges, SEBI, CCI or under FEMA; pending litigation; contingent liabilities.',
        'Ratios: return on assets, return on net worth, gross to net profit, debt–equity, expense ratio, debt-service coverage.',
        'Debtors: customer profile and concentration, collection cycle, credit terms, sales strategy.',
        'Creditors: who supplies, on what credit terms, and whether supply depends on a single source.',
        'Material contracts: loans and guarantees, customer and supplier contracts, leases, indemnities, licences, franchises, distribution, non-compete and union agreements, and any contract whose termination would have a material adverse effect.',
        'People: organisation chart, labour disputes, related-party dealings, three years of pay for directors and key staff, benefit plans, policies, criminal or major civil cases, gratuity actuarial reports.',
        'Regulatory: tax returns and assessments, unpaid penalties, ROC filings and sector-specific compliance.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t06', title: 'The due diligence report',
    key: 'The report should cover management and organisation, key managerial and technical people, marketing efforts, liabilities and commitments not shown in the audited accounts, departures from accepted accounting policies, major costs, critical customers and suppliers, tax and statutory compliance with litigation status and impact, benefits the seller enjoys that the buyer may lose (and vice versa), and a list of adjustments to the latest financial statements that affect the price.',
    body: [
      { type: 'list', items: [
        'It should also list the number and type of litigations and the key assets and customers that may be lost.',
        'Findings are usually graded (red, amber, green) so that the buyer can decide which to price in, which to cover by indemnity and which to make conditions.',
        'The report is shared with lenders and insurers (warranty and indemnity insurance) where relevant.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t07', title: 'Regulatory framework for mergers',
    key: 'Mergers in India are governed by Chapter XV of the Companies Act (ss.230–240), the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016 (Rules 3 to 29) read with the NCLT Rules, 2016, the Income-tax Act (tax neutrality and carry-forward of losses), the LODR Regulations (Regulations 11, 37 and 38 and SEBI’s master circular on schemes), the stamp laws, the Competition Act, 2002 and sector regulators’ approvals.',
    body: [
      { type: 'list', items: [
        'Income-tax: check conditions for carrying forward losses and depreciation, especially when a loss-making company merges or a loss-making division is hived off (s.72A of the 1961 Act; equivalent provisions of the Income-tax Act, 2025 from 1 April 2026).',
        'Stamp duty is payable under state stamp laws on the NCLT order transferring property; several states have specific entries for amalgamation orders.',
        'The module cites the CCI combination regulations of 2011; these were replaced by the Competition Commission of India (Combinations) Regulations, 2024 from 10 September 2024.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Hindustan Lever v State of Maharashtra (SC, 2004): a High Court order sanctioning an amalgamation is an “instrument” transferring property and attracts stamp duty under the state stamp law.' }
    ]
  },
  {
    id: 'crvi-04-t08', title: 'Section 230: application and disclosures',
    key: 'A company, creditor, member or liquidator may apply to NCLT for a compromise or arrangement with creditors or members or any class of them, and NCLT orders meetings; the applicant must disclose on affidavit all material facts (latest financial position, latest audit report, pending investigations or proceedings), any reduction of capital in the scheme, and for corporate debt restructuring consented to by 75% of secured creditors in value, a creditors’ responsibility statement (CAA.1), safeguards for other creditors, an auditor’s liquidity report, any RBI-guideline basis and a registered valuer’s report.',
    body: [
      { type: 'list', items: [
        'Arrangement includes reorganising share capital by consolidating or dividing shares into different classes.',
        'A scheme can apply to a company being wound up, and can take it out of winding up.',
        'Under Rule 3, the application is filed in Form NCLT-1 with notice of admission (NCLT-2), affidavit (NCLT-6), the scheme and fee; related companies may file a joint application; the basis on which classes were identified must be disclosed.',
        'Where the company is not the applicant, it must be served at least 14 days before the hearing.',
        'Corporate debt restructuring means any scheme varying the company’s debt obligations to creditors (Rule 4).'
      ] }
    ]
  },
  {
    id: 'crvi-04-t09', title: 'Takeover offer through a scheme (Rule 3(5) and (6))',
    key: 'A member who, with other members, holds at least three-fourths of an unlisted company’s shares may apply under s.230(11) for an arrangement to acquire the remaining shares by a takeover offer; the application must include a registered valuer’s report taking into account the highest price paid in the past 12 months and a fair price based on return on net worth, book value, EPS and P/E against the industry, and proof of a separate bank account holding at least half the consideration.',
    body: [
      { type: 'list', items: [
        'Shares include depository receipts and other securities carrying voting rights.',
        'The rule does not apply to transfers or transmission by contract, arrangement, succession or under statutory requirement.',
        'Listed companies must make takeover offers only under the SEBI SAST Regulations.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t10', title: 'Notice of meetings and explanatory statement (Rule 6)',
    key: 'Notice in Form CAA.2 is sent individually to every creditor and member at least one month before the meeting, with the scheme and a statement giving the NCLT order, company details (CIN, PAN, incorporation, type, registered office, objects, changes in the last five years, listing, capital, promoters and directors), relationships between the companies, the board vote, parties, appointed and effective dates, swap ratio, valuation summary, capital or debt restructuring, rationale and benefits, amounts due to unsecured creditors, the effect on directors, KMP, promoters, non-promoters, depositors, creditors, debenture holders, trustees and employees, pending investigations, documents for inspection and regulatory approvals.',
    body: [
      { type: 'list', items: [
        'Members may vote in person, by proxy, by postal ballot or electronically within one month of the notice.',
        'Notices and documents also go on the company’s website and, for listed companies, to SEBI and the exchanges.',
        'Rule 7: the notice is advertised in Form CAA.2 in an English and a vernacular newspaper in the state of the registered office, and placed on the websites at least 30 days before the meeting.',
        'Posted notices are deemed served 48 hours after posting.',
        '“Interest” extends beyond shareholding to any interest in the scheme.',
        'The Rule allowed valuation by a merchant banker or ten-year chartered accountant until registered valuers were prescribed; registered valuers under s.247 and the 2017 Valuation Rules are now required.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t11', title: 'Notice to regulators, majority and sanction',
    key: 'Notice in Form CAA.3 goes to the Central Government, ROC and income-tax authorities in every case, and to RBI, SEBI, CCI, the exchanges and sector regulators where applicable, who have 30 days to make representations to NCLT (silence means none); the scheme is approved if a majority in number representing three-fourths in value of each class present and voting agrees; NCLT may dispense with a creditors’ meeting if creditors holding 90% in value consent by affidavit; and the sanctioned scheme binds the company, all members and creditors of the class and any liquidator.',
    body: [
      { type: 'list', items: [
        'NCLT’s order may give converting preference shareholders the option of cash or equity for arrears of dividend, protect any class of creditors, give effect to variations of rights under s.48, and provide exit offers to dissenting shareholders.',
        'A scheme involving buy-back must comply with s.68 (s.230(10)).',
        'The NCLT order is filed with the ROC within 30 days.',
        'Section 230(7)(d), on abatement of BIFR proceedings, is of no effect now that SICA has been repealed.',
        'Meeting of members of listed companies: public shareholders also vote through e-voting and the scheme needs more votes cast by public shareholders in favour than against, where SEBI’s master circular requires it.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t12', title: 'Section 232: mergers and demergers',
    key: 'Where a scheme involves transferring the undertaking, property or liabilities of a transferor company to a transferee, or dividing them among companies, the merging companies must also circulate the draft scheme, confirmation that it was filed with the ROC, a directors’ report on its effect on each class of shareholders, KMP, promoters and non-promoters (with the swap ratio and any valuation difficulties), the expert’s valuation report, and a supplementary accounting statement if the last accounts are more than six months old; NCLT’s order then provides for transfer of property and liabilities, allotment of shares, continuation of proceedings, dissolution of the transferor without winding up, dissenters, non-resident holders, employees and fees.',
    body: [
      { type: 'list', items: [
        'If a listed transferor merges into an unlisted transferee, the transferee stays unlisted until listed, and shareholders who opt out must be paid at least the SEBI-specified price.',
        'Fees paid by the transferor on its authorised capital are set off against the transferee’s fees on increased authorised capital.',
        'The order transfers property and liabilities by operation of law and may free property from charges.',
        'Certified copy filed with the ROC within 30 days (Form INC-28); failure attracts a penalty of ₹20,000 plus ₹1,000 a day, up to ₹3 lakh, on the company and each officer in default.',
        'Until the scheme is fully implemented, an annual statement in Form CAA.8 certified by a CA, cost accountant or CS in practice is filed with the ROC.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t13', title: 'Appointed date and effective date',
    key: 'Under s.232(6) a scheme must state an appointed date from which it takes effect; MCA General Circular 9/2019 clarifies that it may be a calendar date or tied to an event (such as a licence), is also the acquisition date for Ind AS 103, may precede the filing date but needs justification if more than a year earlier, and if it is an event after filing the order with the ROC, the company must inform the ROC within 30 days; the effective date is when the order is filed with the ROC and the scheme becomes operative.',
    body: [
      { type: 'caselaw', ref: 'cs-02', text: 'Marshall Sons & Co. v ITO (SC, 1997): every scheme must specify a transfer date, which can precede the court’s sanction and filing; once sanctioned, the amalgamation takes effect from that date, and income from then on is the transferee’s.' },
      { type: 'list', items: [
        'Equitas Housing Finance and Equitas Micro Finance (Mad HC, 2016): the appointed date can be tied to an event such as obtaining a banking licence and need not be a calendar date.',
        'Between the appointed and effective dates, the transferor carries on business in trust for the transferee.'
      ] },
      { type: 'example', text: 'Board meetings on 15 May 2026 approve a merger with an appointed date of 1 April 2026. The first motion is filed in June, meetings are held in September, NCLT sanctions the scheme on 20 January 2027 and the order is filed with the ROC on 5 February 2027 (effective date). The transferee’s accounts treat the merger as from 1 April 2026; profits of the transferor from that date belong to the transferee. Had the appointed date been 1 January 2025 (more than a year before filing), the scheme would need to justify the backdating.' }
    ]
  },
  {
    id: 'crvi-04-t14', title: 'Fast-track merger under section 233',
    key: 'Two or more small companies, a holding company and its wholly owned subsidiary, two or more start-ups, a start-up and a small company, and other prescribed classes may merge without NCLT: each company invites objections from the ROC, Official Liquidator and affected persons for 30 days (CAA.9), files a declaration of solvency (CAA.10), gets approval of members holding 90% of total shares and of creditors holding nine-tenths in value (at a meeting on 21 days’ notice or in writing), and files the scheme with the Regional Director, ROC and OL (CAA.11); the RD confirms it (CAA.12) or, if it is against public or creditors’ interest, applies to NCLT within 60 days (CAA.13).',
    body: [
      { type: 'list', items: [
        'Small company: a private company with paid-up capital up to ₹4 crore and turnover up to ₹40 crore (limits raised in September 2022; MCA is reported to have raised them again in December 2025 to ₹10 crore and ₹100 crore — check the current rule), not a holding or subsidiary company, section 8 company or company under a special Act.',
        'Start-up: a private company recognised by DPIIT (notification of 19 February 2019); the start-up classes were added in 2021.',
        'The ROC or OL may object within 30 days; silence means no objection; silence of the Central Government means it has no objection.',
        'Registration dissolves the transferor without winding up, transfers property and liabilities, continues charges and proceedings, and makes unpaid amounts to dissenters the transferee’s liability.',
        'The transferee cannot hold its own shares; it files for revised authorised capital with set-off of fees.',
        'The September 2024 amendment set timelines for the Regional Director (confirmation within about 15 days where no objections, with deemed approval if no order within 60 days) and allowed a foreign holding company to merge into its Indian wholly owned subsidiary under this route; in 2025 the route was widened further to certain unlisted companies with limited borrowings and to group companies. Check the current Rule 25 before relying on any class.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t15', title: 'Cross-border mergers and the Central Government’s powers',
    key: 'Under s.234, Chapter XV applies to mergers between Indian companies and companies in notified jurisdictions, with RBI’s prior approval (deemed if compliant with the FEMA Cross Border Merger Regulations, 2018), and consideration may be cash, depository receipts or both; under s.237 the Central Government may amalgamate companies by notified order where essential in public interest, preserving members’ and creditors’ interests with compensation (appealable to NCLT within 30 days), after sending a draft order and allowing at least two months for objections, and laying the order before Parliament.',
    body: [
      { type: 'list', items: [
        'Foreign company means any body corporate incorporated outside India, with or without an Indian place of business.',
        'Rule 25A sets out the jurisdictions (FATF and IOSCO/BIS compliant) and requires a valuation by a valuer who is a member of a recognised professional body, per internationally accepted standards.',
        'Section 238: circulars containing share-transfer offers under s.235 must contain prescribed information, state how the cash will be found, and be registered with the ROC before issue (refusal within 30 days is appealable to NCLT); issuing an unregistered circular attracts a ₹1 lakh penalty on the director.',
        'Section 239: books of an amalgamated company may not be destroyed without Central Government permission; s.240: officers stay liable for pre-merger offences.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t16', title: 'Approvals needed in a scheme',
    key: 'A scheme needs internal authorisations (appointing advisers and valuers, audit committee review of the valuation), board approval of both companies (also authorising an officer to apply to NCLT and agree changes), member and creditor approval at NCLT-ordered meetings (unless dispensed), stock exchange observation letters for listed companies, consent of lenders and debenture trustees, lessors where leases require it, NCLT sanction (each bench where the companies are registered), RBI approval for issues to non-residents where needed, and CCI approval for notifiable combinations.',
    body: [
      { type: 'list', items: [
        'Process: first motion, chairperson’s and scrutiniser’s reports on the meetings, second motion, notices to stakeholders and the public.',
        'Notice of every application goes to the Central Government (Regional Director).',
        'CCI: a combination crossing asset or turnover thresholds — or, since 10 September 2024, a deal value above ₹2,000 crore where the target has substantial business operations in India — must be notified and approved before completion; CCI must form a prima facie view within 30 days and decide within 150 days.',
        'Sector regulators: RBI for banks and NBFCs, IRDAI for insurers, DoT for telecom licences and others.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t17', title: 'Filings with ROC, SEBI and exchanges',
    key: 'Special resolutions (to alter objects, increase authorised capital, authorise allotment to transferor’s shareholders, or commence the transferor’s business) are filed with the ROC in MGT-14 within 30 days; listed companies give prior notice of the board meeting and disclose the board’s decision and swap ratio to the exchanges, and file all meeting notices and minutes; NCLT orders are filed in INC-28; and the return of allotment is filed in PAS-3 within 30 days of allotment.',
    body: [
      { type: 'list', items: [
        'Board decisions on schemes are disclosed to exchanges within 30 minutes of the meeting ending under LODR Regulation 30 (the module says 24 hours, the older limit).',
        'Board resolutions approving a scheme are filed with the ROC by public companies under s.117(3)(g) read with s.179(3)(i).',
        'Notice of every application under ss.230–240 is given to the Central Government; no fresh notice is needed when NCLT dissolves the transferor.',
        'The original certified copy of the NCLT order may need to be produced at the ROC with INC-28.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t18', title: 'Steps 1–3: board, committees and exchange filing',
    key: 'The process starts with a board meeting giving in-principle approval, choosing the NCLT bench and appointing the registered valuer and advisers; for listed companies the committee of independent directors and the audit committee then recommend the scheme (the audit committee commenting on need, rationale, synergies, impact on shareholders and cost–benefit, based on the valuation report); a second board meeting approves the swap ratio, valuation and scheme; and the draft scheme is filed with the exchanges under Regulation 37 of LODR with the valuation report, committee reports, fairness opinion, shareholding patterns, unlisted entity’s financials, auditor’s certificate, compliance report and report on unpaid dues.',
    body: [
      { type: 'list', items: [
        'The same documents are put on the company’s website.',
        'A designated stock exchange with nationwide terminals is chosen.',
        'The complaints report is filed within seven days after the 21-day period for comments ends.',
        'Exchanges forward the draft to SEBI and issue an observation letter, which must be obtained before the first motion; SEBI’s master circular of 20 June 2023 consolidates these requirements.',
        'A scheme that only merges a wholly owned subsidiary into its holding company needs no observation letter; it is filed with the exchanges for disclosure only (Regulation 37(6)).'
      ] },
      { type: 'draft', title: 'Board resolution approving a scheme of amalgamation', lines: [
        '^EXTRACT OF THE MINUTES OF THE MEETING OF THE BOARD OF DIRECTORS OF {{transferee company name}} HELD ON {{date}} AT {{place}}',
        '“RESOLVED THAT pursuant to sections 230 to 232 and other applicable provisions of the Companies Act, 2013, the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016, Regulation 37 of the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015 and the SEBI master circular on schemes of arrangement, and subject to the sanction of the Hon’ble National Company Law Tribunal, {{bench}} Bench, and the approval of the shareholders, creditors, stock exchanges, SEBI and other authorities as may be required, the draft Scheme of Amalgamation of {{transferor company name}} (“Transferor Company”) with {{transferee company name}} (“Transferee Company”) and their respective shareholders and creditors, [[with the appointed date of 1 April {{year}}]], as placed before the Board and initialled by the Chairperson for identification, be and is hereby approved.',
        'RESOLVED FURTHER THAT [[the share exchange ratio of {{number}} equity shares of ₹{{amount}} each of the Transferee Company for every {{number}} equity shares of ₹{{amount}} each of the Transferor Company]], as recommended in the valuation report dated {{date}} of {{registered valuer}}, Registered Valuer, and found fair in the fairness opinion dated {{date}} of {{merchant banker}}, and as recommended by the Audit Committee and the Committee of Independent Directors at their meetings held today, be and is hereby approved.',
        'RESOLVED FURTHER THAT [[the shares held by the Transferor Company in the Transferee Company shall stand cancelled and the Transferee Company shall not hold any shares in its own name or in the name of any trust]].',
        'RESOLVED FURTHER THAT {{name}}, Managing Director, and {{name}}, Company Secretary, be and are hereby severally authorised to file the draft Scheme with the stock exchanges and the Registrar of Companies, make applications and petitions to the Tribunal, sign and verify affidavits, engage counsel and advocates, agree to any modifications required by the Tribunal or any authority, and do all acts, deeds and things necessary to give effect to this resolution.”',
        '>Certified true copy',
        '>For {{transferee company name}}',
        '>{{name}}, Company Secretary, Membership No. {{number}}'
      ] }
    ]
  },
  {
    id: 'crvi-04-t19', title: 'Steps 4–7: first motion and meetings',
    key: 'The first motion application (NCLT-1 with NCLT-2 and NCLT-6) attaches the scheme, board resolutions, valuation report, auditor’s accounting certificate, financial statements, constitution, lists of shareholders and creditors (with consent affidavits if dispensation is sought) and a creditors’ responsibility statement where relevant; NCLT then fixes meetings (date, venue, chairperson, scrutiniser, quorum, reporting time) or dispenses with them; notices go to members, creditors and authorities (CAA.2 and CAA.3) and are advertised; and the chairperson reports the result in CAA.4 within the time fixed, or three days after the meeting.',
    body: [
      { type: 'list', items: [
        'The application sets out the companies, jurisdiction, limitation, facts, rationale and specific prayers for each meeting to be dispensed with or held.',
        'Unlisted companies often obtain dispensation of members’ meetings on consent affidavits of all or most members; NCLT is cautious about dispensing with creditors’ meetings without 90% consent.',
        'Listed companies’ public shareholders vote by postal ballot and e-voting.',
        'The NCLT order convening meetings is filed with the ROC within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t20', title: 'Steps 8–13: second motion to implementation',
    key: 'Within seven days of the chairperson’s report (or the dispensation order) the company files the second motion petition in CAA.5; NCLT fixes a hearing, advertised at least ten days before in NCLT-3A with an affidavit of compliance three days before; the Regional Director, ROC and Official Liquidator report; at the final hearing NCLT sanctions the scheme (order in CAA.7); the order is filed in INC-28 within 30 days; shares are allotted, listing applied for and trading started; and CAA.8 is filed every year until the scheme is implemented.',
    body: [
      { type: 'list', items: [
        'If the company fails to present the petition, any member or creditor may do so with NCLT’s leave at the company’s cost.',
        'After sanction: board notes the order, fixes the record date and allots shares; PAS-3 and SH-7 filed; name changes, reclassification, consolidation or reduction completed; certificates dispatched or demat credits made.',
        'For listed resulting companies: listing application within 30 days of the order, an advertisement before trading in English, Hindi and regional newspapers, and trading to commence within 45 days of the order.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t21', title: 'Post-merger integration: structure, people and policies',
    key: 'Integration decides whether a merger delivers: the new organisation chart must remove duplicate departments and reset reporting lines (built from scratch, adopting one side’s structure or combining the best of both), and change usually passes through awareness, acceptance and adoption; pay, benefits, policies, accounting systems and databases must be aligned without making employees’ terms less favourable, and records of the merging company must be preserved and centralised.',
    body: [
      { type: 'list', items: [
        'Before the merger, compare both structures with the new company’s mission and appoint an integration team that consults core employees.',
        'SBI’s merger of its associate banks (April 2017) relocated or closed branches and realigned regional and zonal offices and officers’ responsibilities.',
        'Courts generally require transferred employees’ terms to be no less favourable than before.',
        'Banks typically move the acquired bank onto their core banking software and policies (deposit, loan, recovery), but may keep popular products for a while to retain customers.',
        'Records: statutory and non-statutory registers, original forms and returns, approvals, litigation and property records must be kept, and s.239 bars disposal without Central Government permission.'
      ] },
      { type: 'casestudy', ref: 'cs-03', text: 'ICICI Bank–Bank of Rajasthan (2010): Bank of Rajasthan’s staff on IBA-linked pay had to move to ICICI’s compensation system, and many took voluntary retirement, while customers kept old charges and products for a time to keep their confidence.' }
    ]
  },
  {
    id: 'crvi-04-t22', title: 'Human and cultural aspects',
    key: 'The human side is the most neglected part of a merger: employees of the absorbed company often feel treated as second class — transferred, demoted or pushed into voluntary retirement — and good people leave; cultures, meaning what people habitually do and do not do, set behaviour patterns that can block integration, so a pre-merger culture survey and deliberate efforts to familiarise each side with the other’s culture are needed for lasting success.',
    body: [
      { type: 'list', items: [
        'A merger that succeeds financially and legally may fail later if cultural issues are ignored.',
        'Communicate early, explain what changes mean for each employee, and keep key talent with retention plans.',
        'Many employees of Bank of Rajasthan and of SBI’s associate banks opted for voluntary retirement after the mergers.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t23', title: 'Measuring post-merger success',
    key: 'A merger is judged by whether earnings and cash flows rise as expected: return on total assets and on net worth, higher and sustained profits, capitalisation and dividend record, growth of the larger organisation, comparison with similar companies on sales, assets, profit, EPS and share price, and realised synergies; share price alone is a poor measure because many other factors move it.',
    body: [
      { type: 'list', items: [
        'Edith Penrose (the module spells it Perirose): a successful merger creates a larger organisation that provides a basis for growth.',
        'Arthur Dewing: larger net profit than before, higher return on total funds, and sustained increase in earnings.',
        'L. Shaw: earnings on capitalisation and dividend record.',
        'Late-1960s studies looked for scale economies and superior management; later studies used stock market, labour productivity and total factor productivity measures.',
        'Key indicators: financial outcomes; component measures (revenues, costs, working capital, capex); organisational indicators (customers, employees, operations), all tracked against benchmarks to catch value leakage.',
        'Questions to ask: are hypothesised synergies being realised, are integration milestones on track, what issues need attention, and what lessons apply to the next deal?',
        'Expected gains come from operating economies, financial economies, growth and diversification, and managerial effectiveness.',
        'Fair market value — the price between a willing, informed buyer and seller under no compulsion — is used in valuations, with five years of statements, segment data, IP records and company history.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-04'].cases = {
  'cs-01': {
    title: 'Hindustan Lever v State of Maharashtra',
    citation: '(2004) 9 SCC 438',
    text: 'Tata Oil Mills Company (TOMCO) amalgamated with Hindustan Lever under a scheme sanctioned by the Bombay High Court. The State of Maharashtra demanded stamp duty on the High Court’s order, under an entry in the Bombay Stamp Act covering orders sanctioning amalgamations.\nHindustan Lever argued that a court order is not an instrument and that the transfer happened by operation of law. The Supreme Court rejected this: the scheme is founded on the consent of the parties, and the court’s order sanctioning it is an instrument by which property passes from the transferor to the transferee, so the state can levy stamp duty on it.\nThe decision is why stamp duty planning (including the state where property is located and caps in state stamp laws) is part of every scheme.'
  },
  'cs-02': {
    title: 'Marshall Sons & Co. (India) Ltd v Income Tax Officer',
    citation: '(1997) 2 SCC 302; 223 ITR 809 (SC)',
    text: 'A scheme of amalgamation specified a transfer date of 1 January 1982, but the court sanctioned it only later. The tax officer sought to tax the transferor company separately on income earned between the transfer date and the date of sanction.\nThe Supreme Court held that every scheme must specify a date from which the amalgamation takes effect, which may precede the court’s sanction, the filing of the order and the allotment of shares. Once the court sanctions the scheme without changing that date, the amalgamation is effective from the transfer date, and the transferor carries on business in the interim for the transferee, whose income it is.\nThe principle underlies s.232(6) of the 2013 Act and MCA General Circular 9/2019 on the appointed date.'
  },
  'cs-03': {
    title: 'ICICI Bank and Bank of Rajasthan',
    citation: 'Amalgamation under s.44A of the Banking Regulation Act, 2010',
    text: 'Bank of Rajasthan, an old private bank with governance problems, was amalgamated with ICICI Bank in August 2010 under s.44A of the Banking Regulation Act, with RBI’s approval.\nBank of Rajasthan’s employees had been on pay linked to Indian Banks’ Association settlements, while ICICI Bank had its own compensation system. To keep pay consistent, the merged staff were moved to ICICI’s structure; many found the change and the new work culture difficult and opted for voluntary retirement.\nOn the customer side, ICICI kept Bank of Rajasthan’s service charges and some product schemes for a period to win customers’ confidence before moving them fully onto its own products and systems. The case is a standard illustration of the human, policy and systems issues in post-merger integration.'
  }
};

/* ───────────── Chapter 5 · Documentation – Merger & Amalgamation ───────────── */
LEARN.crvi['crvi-05'] = [
  {
    id: 'crvi-05-t01', title: 'Why documentation decides a merger',
    key: 'A merger succeeds legally only if its documents meet every obligation: the volume depends on the company’s size, debt and creditor profile, foreign collaborators’ agreements, secured and unsecured lenders seeking protection, and regulators such as RBI, SEBI and the exchanges; the petition prays for orders under ss.230 to 232, and the scheme itself is the central document from which every later filing follows.',
    body: [
      { type: 'list', items: [
        'Core documents: the scheme, board resolutions, valuation report and fairness opinion, auditor’s accounting certificate, NCLT application and petition, notices and explanatory statements, chairperson’s report, NCLT order, ROC filings and annual compliance statements.',
        'Foreign collaborators’ and joint-venture agreements often require consent before a change of control or transfer of the undertaking.',
        'Debenture trustees and lenders usually want their security and covenants confirmed in the scheme.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t02', title: 'The eight stages of a merger',
    key: 'A merger under the 2013 Act runs through eight stages: drafting the scheme; board approval of each company; stock exchange approval for listed companies; application to NCLT to convene meetings; meetings of shareholders and creditors; representations or no objection from the Regional Director and Official Liquidator; the final petition; and NCLT’s order sanctioning the scheme.',
    body: [
      { type: 'list', items: [
        'Stages 1–3 are internal and regulatory preparation; stages 4–5 are the first motion; stages 6–8 the second motion.',
        'Ideally both companies’ objects clauses permit amalgamation; the absence of such a clause is not fatal but an express power avoids objections.',
        'The whole process typically takes 8 to 14 months, longer if regulators or creditors object.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t03', title: 'Documents filed with the application',
    key: 'For each applicant company the first motion attaches the memorandum and articles, latest audited balance sheet, board resolution approving the scheme, list of shareholders, auditor’s certificates on the number of secured and unsecured creditors, consent affidavits of shareholders and creditors where dispensation is sought, and the auditor’s certificate on accounting treatment; common documents are the scheme, the valuation report (or a certificate that none is needed), the fairness opinion and, for listed companies, the exchanges’ observation letters.',
    body: [
      { type: 'list', items: [
        'A valuation report may be unnecessary where no shares are issued, as in the merger of a wholly owned subsidiary into its holding company.',
        'Listed companies also file the undertakings required by SEBI; the module cites SEBI circular CIR/CFD/CMD/16/2015 of 30 November 2015, now consolidated in the SEBI master circular on schemes of arrangement of 20 June 2023.',
        'Lists of creditors are usually certified by the statutory auditor or a practising chartered accountant as at a recent date.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t04', title: 'Who files, and before which bench',
    key: 'The transferor and transferee companies apply to NCLT under ss.230–232, and may file a joint application where more than one company is involved; jurisdiction lies with the bench for the state of each company’s registered office, so companies in different states must file before each bench unless they first move their registered offices into one jurisdiction.',
    body: [
      { type: 'list', items: [
        'Moving the registered office from one state to another needs a special resolution and confirmation by the Regional Director under s.13(4) (the module refers to s.12, which covers shifts within a state or city).',
        'Several NCLT benches now hear connected schemes together, or one bench takes the lead, but separate petitions are still filed.',
        'Members or creditors may also apply under s.230(1), and a liquidator where the company is being wound up.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t05', title: 'Structure of a scheme of amalgamation',
    key: 'A scheme has an introductory part (parties, incorporation, CIN, registered office, objects, business, share capital and relationship, rationale), an operating part (definitions, appointed date, transfer of undertaking, assets, liabilities, licences, employees, contracts, proceedings, consideration, authorised capital, accounting treatment, conduct of business until the effective date, dissolution) and general terms (conditions, modifications, non-receipt of approvals, costs).',
    body: [
      { type: 'list', items: [
        'The preamble states the rationale: eliminating multiple entities, administrative convenience, cost savings, economies of scale, better use of capital and stronger competitive position.',
        'Schemes are usually divided into parts: definitions and share capital; transfer and vesting; consideration; accounting treatment and dividends; dissolution and general terms.',
        'The scheme must also state that it is drawn up to qualify as an amalgamation under the tax law (s.2(1B) of the Income-tax Act, 1961, and its equivalent under the Income-tax Act, 2025 from 1 April 2026), and that the scheme yields to the tax law if inconsistent.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t06', title: 'Definitions: appointed date, effective date and undertaking',
    key: 'The definitions clause fixes the appointed date (from which the scheme takes effect, under s.232(6)), the effective date (usually the last date on which certified copies of NCLT’s order are filed with the ROC), the NCLT bench, the record date, and the “undertaking”, defined widely to cover every asset, liability, right, licence, employee, record and tax benefit of the transferor so that nothing is left behind.',
    body: [
      { type: 'draft', title: 'Definitions clause of a scheme of amalgamation (extract)', lines: [
        '^PART A — DEFINITIONS AND SHARE CAPITAL',
        '1. Definitions. In this Scheme, unless repugnant to the context, the following expressions shall have the meanings given below:',
        '1.1 “Act” means the Companies Act, 2013 and the rules and regulations made thereunder, including any statutory modification or re-enactment for the time being in force.',
        '1.2 “Appointed Date” means [[the opening of business hours on 1 April {{year}}, or such other date as the Tribunal may direct]].',
        '1.3 “Effective Date” means the last of the dates on which certified copies of the order of the Tribunal sanctioning this Scheme are filed with the Registrar of Companies, {{state}}, by the Transferor Company and the Transferee Company.',
        '1.4 “Record Date” means the date fixed by the Board of the Transferee Company for determining the shareholders of the Transferor Company entitled to New Equity Shares.',
        '1.5 “Tribunal” means the National Company Law Tribunal, {{city}} Bench.',
        '1.6 “Undertaking” means the whole of the undertaking and business of the Transferor Company as a going concern, including [[all assets and properties, whether movable or immovable, tangible or intangible, all liabilities including contingent liabilities, all contracts, licences, approvals, registrations, intellectual property, tax credits and benefits, records and data, and all employees in service on the Effective Date]].',
        '1.7 Words not defined in this Scheme have the meanings given in the Act, the Securities Contracts (Regulation) Act, 1956, the Depositories Act, 1996 and other applicable laws.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t07', title: 'Transfer and vesting of the undertaking',
    key: 'The vesting clause transfers the whole undertaking to the transferee as a going concern from the appointed date, by virtue of NCLT’s order and without any further deed, subject to existing charges; movables pass by delivery or endorsement, debts and receivables vest automatically (with optional notice to debtors), subsidiaries and investments pass, and licences, approvals, incentives and tax benefits vest on the same terms and are mutated in the transferee’s name.',
    body: [
      { type: 'list', items: [
        'Assets acquired between the appointed and effective dates also vest; no onerous asset may be acquired in that period without the transferee’s consent.',
        'Licences that are personal to the holder (some telecom, banking or mining licences) may still need the regulator’s fresh approval despite the vesting clause.',
        'Stamp duty is payable on the NCLT order under state stamp law where immovable property is transferred.'
      ] },
      { type: 'draft', title: 'Vesting clause (extract)', lines: [
        '4. Transfer of Undertaking',
        '4.1 Upon the coming into effect of this Scheme and with effect from the Appointed Date, the Undertaking shall, pursuant to the sanction of this Scheme by the Tribunal under sections 230 to 232 of the Act and without any further act, instrument or deed, stand transferred to and vested in the Transferee Company as a going concern, so as to become the undertaking of the Transferee Company.',
        '4.2 Such of the assets of the Transferor Company as are movable in nature or capable of transfer by delivery or endorsement shall be so transferred and shall become the property of the Transferee Company without any separate conveyance.',
        '4.3 [[All licences, permits, registrations, incentives, subsidies, tax deferrals and other benefits enjoyed by the Transferor Company shall vest in the Transferee Company on the same terms and conditions, and the authorities concerned shall mutate them in its favour.]]',
        '4.4 The transfer and vesting shall be subject to the charges subsisting on the assets of the Transferor Company, which shall not extend to any other assets of the Transferee Company.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t08', title: 'Liabilities, encumbrances and inter-company balances',
    key: 'All debts, liabilities and obligations of the transferor, whether or not recorded in its books, pass to the transferee from the appointed date on the same terms, without the consent of counterparties; existing charges continue to attach only to the assets they covered before (they neither spread to the transferee’s assets nor do the transferee’s charges spread to the transferred assets); and loans, guarantees and balances between the two companies are cancelled.',
    body: [
      { type: 'list', items: [
        'Liabilities discharged by the transferor between the appointed and effective dates are treated as discharged on the transferee’s behalf.',
        'Charges registered against the transferor are modified at the ROC (CHG-1) to show the transferee as chargor.',
        'The clause operates notwithstanding anything in any security document, which is deemed modified.',
        'Lenders often ask for the scheme to state that no term of their facility is changed except as required by law.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t09', title: 'Contracts, legal proceedings and concluded transactions',
    key: 'Contracts, deeds, bonds and other instruments of the transferor continue in full force for and against the transferee as if it had been a party (the transferee may sign confirmations or novations where needed); pending suits and appeals do not abate but continue against the transferee; and transactions concluded by the transferor between the appointed and effective dates are adopted by the transferee as done on its behalf.',
    body: [
      { type: 'list', items: [
        'Section 232(3)(c) and s.233(9)(c) give statutory backing to the continuation of proceedings.',
        'Contracts with change-of-control or anti-assignment clauses should be reviewed in due diligence; the scheme cannot always override a counterparty’s termination right.',
        'Under s.240, officers of the transferor remain liable for offences committed before the merger.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Saraswati Industrial Syndicate v CIT (SC, 1990): on amalgamation the transferor company ceases to exist and loses its identity; the transferee is a different entity, so a liability of the transferor remitted after amalgamation was not taxable in the transferee’s hands as its own remission.' }
    ]
  },
  {
    id: 'crvi-05-t10', title: 'Employees and their funds',
    key: 'All employees of the transferor in service on the effective date become employees of the transferee without a break in service and on terms no less favourable; provident fund, gratuity, superannuation and other funds pass to the transferee and are either continued separately or merged with its funds; agreements with unions are honoured; but transferred staff do not automatically get the transferee’s own schemes (such as ESOPs) unless its board decides.',
    body: [
      { type: 'draft', title: 'Employees clause (extract)', lines: [
        '8. Staff, Workmen and Employees',
        '8.1 Upon the coming into effect of this Scheme, all permanent employees of the Transferor Company in service on the Effective Date shall become employees of the Transferee Company without any break or interruption in service and on terms and conditions not less favourable than those applicable to them immediately before the Effective Date.',
        '8.2 [[The provident fund, gratuity fund and superannuation fund of the Transferor Company and the investments made out of them shall be transferred to the Transferee Company and, at its option and subject to the necessary approvals, continued as separate funds or merged with its corresponding funds.]]',
        '8.3 For the purposes of all such funds and of any law, the service of such employees with the Transferor Company shall be treated as continuous service with the Transferee Company.',
        '8.4 The Transferee Company shall abide by every agreement or settlement validly entered into by the Transferor Company with any recognised union or employee.'
      ] },
      { type: 'list', items: [
        'Under the Code on Social Security, 2020 and the Industrial Relations Code, 2020 (in force from 21 November 2025), continuity of service on transfer of an undertaking protects gratuity and retrenchment rights.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t11', title: 'Conduct of business before the effective date',
    key: 'From the appointed date to the effective date the transferor carries on business in trust for the transferee, so its profits, losses, taxes paid and rights exercised are treated as the transferee’s; from the filing of the scheme it must act with prudence and must not, outside the ordinary course or without the transferee board’s consent, borrow, give guarantees, encumber or sell assets, start or stop businesses, change its capital structure, declare dividends or vary employees’ terms.',
    body: [
      { type: 'draft', title: 'Conduct of business clause (extract)', lines: [
        '7. Conduct of Business',
        '7.1 With effect from the Appointed Date and up to the Effective Date, the Transferor Company shall carry on its business and hold its Undertaking for and on account of, and in trust for, the Transferee Company, and all its profits, income, expenditure, losses and taxes shall be treated as those of the Transferee Company.',
        '7.2 From the date of filing this Scheme with the Tribunal, the Transferor Company shall not, except in the ordinary course of business, as permitted by this Scheme or with the prior written consent of the Board of the Transferee Company, [[borrow any amount, issue any guarantee or letter of comfort, create any charge over or dispose of any part of its Undertaking, undertake any new business or discontinue any existing business]].',
        '7.3 The Transferor Company shall not make any change in its capital structure, by fresh issue, bonus, reduction, reclassification, sub-division or consolidation, which may affect the Share Exchange Ratio, except with the mutual consent of the Boards of both companies.',
        '7.4 The Transferor Company shall not declare any dividend without the prior written consent of the Board of the Transferee Company.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t12', title: 'Consideration: share exchange and cross-holdings',
    key: 'On the effective date the transferee allots new equity shares to the transferor’s shareholders on the record date at the share exchange ratio, credited in demat form where held so; the transferor’s shares are cancelled without surrender; fractions are consolidated and issued to a trustee who sells them and distributes the proceeds; new shares rank pari passu and are listed; and shares held by the transferee in the transferor are cancelled with no allotment, as is any holding of the transferor in the transferee (no treasury shares under s.232(3)(b)).',
    body: [
      { type: 'list', items: [
        'Where the transferor is a wholly owned subsidiary, no shares are issued: the transferee’s investment in it is simply cancelled.',
        'Shareholders’ approval of the scheme is deemed approval for the issue under ss.42 and 62, and for alterations of the memorandum and articles.',
        'For listed transferees, new shares remain frozen in the depository system until listing and trading approval, and no change in capital structure that affects the exchange’s approval may be made until then.'
      ] },
      { type: 'example', text: 'The transferor has 76,69,700 shares, of which the transferee holds 26,05,000; the exchange ratio is 45 transferee shares for every 100 transferor shares. The transferee’s 26,05,000 shares are cancelled. The other holders own 50,64,700 shares and are entitled to 50,64,700 × 45 ÷ 100 = 22,79,115 new shares. A holder of 1,050 shares is entitled to 472.5 shares: they get 472 shares, and the half-share goes into the fractional pool. The board allots the consolidated fractional shares to a trustee, who sells them on the exchange and pays each holder their share of the net proceeds.' }
    ]
  },
  {
    id: 'crvi-05-t13', title: 'Authorised capital and alteration of the memorandum',
    key: 'The scheme usually provides that the transferor’s authorised capital is combined with the transferee’s on the effective date, without fresh filing fees or stamp duty because the transferor’s fees are set off (s.232(3)(i)), that the capital clause of the transferee’s memorandum stands altered, and that the members’ approval of the scheme counts as approval under ss.13, 14, 61 and 64.',
    body: [
      { type: 'example', text: 'Transferee authorised capital: 4,98,00,000 equity shares of ₹10 (₹49.80 crore) and 32,00,000 preference shares of ₹10 (₹3.20 crore). Transferor authorised capital: 1,00,00,000 equity shares of ₹10 (₹10 crore). After the merger the combined equity capital is 5,98,00,000 shares (₹59.80 crore) and the new capital clause reads: “The authorised share capital of the Company is ₹63,00,00,000 divided into 5,98,00,000 equity shares of ₹10 each and 32,00,000 preference shares of ₹10 each.” The transferee files SH-7 and pays no extra fee for the ₹10 crore that came from the transferor, whose fees are set off.' },
      { type: 'list', items: [
        'Check every figure: a scheme whose combined capital does not add up will be returned by the ROC or questioned by NCLT (the module’s first sample scheme contains such a mismatch).'
      ] }
    ]
  },
  {
    id: 'crvi-05-t14', title: 'Accounting treatment clause',
    key: 'The scheme states how the transferee will account for the merger, and NCLT will not sanction it without the auditor’s certificate that the treatment conforms to the s.133 accounting standards: for entities under common control, Appendix C of Ind AS 103 requires the pooling of interests method (book values, reserves retained in the same form, investments and inter-company balances cancelled, policies aligned); for other business combinations Ind AS 103 requires the acquisition method (fair values, with goodwill or capital reserve); companies not on Ind AS use AS 14.',
    body: [
      { type: 'list', items: [
        'Pooling of interests: assets and liabilities at carrying amounts; the identity of reserves is preserved; the difference between the investment cancelled and the share capital of the transferor goes to capital reserve.',
        'Acquisition method: identifiable assets and liabilities at fair value on the acquisition date (which, per MCA Circular 9/2019, is the appointed date); excess consideration is goodwill, any shortfall is a bargain-purchase gain in OCI and accumulated in capital reserve.',
        'Differences in accounting policies are adjusted under Ind AS 8 (or in capital reserve for AS companies) so that the combined accounts use one set of policies.',
        'Clauses that let the board account “in any manner it deems fit” are risky; auditors and NCLT expect the treatment to be specific.'
      ] },
      { type: 'example', text: 'A holding company carries its investment in a wholly owned subsidiary at ₹5 crore; the subsidiary’s share capital is ₹5 crore and its general reserve ₹12 crore. Under pooling of interests, the holding company records the subsidiary’s assets and liabilities at book values, adds ₹12 crore to its general reserve (identity preserved), and cancels the ₹5 crore investment against the subsidiary’s ₹5 crore share capital, leaving no difference to take to capital reserve.' }
    ]
  },
  {
    id: 'crvi-05-t15', title: 'Tax clauses',
    key: 'The tax clauses make all taxes, refunds, credits, advance tax, TDS, MAT credit, unabsorbed losses and depreciation of the transferor the transferee’s from the appointed date, permit the transferee to revise its returns, and state that the scheme complies with the definition of amalgamation in s.2(1B) of the Income-tax Act so that the transfer is tax-neutral under s.47, with carry-forward of losses under s.72A where its conditions are met.',
    body: [
      { type: 'list', items: [
        'Section 2(1B): all property and liabilities of the transferor pass to the transferee, and holders of at least three-fourths in value of the transferor’s shares (excluding those already held by the transferee) become its shareholders.',
        'From 1 April 2026 the Income-tax Act, 2025 replaces the 1961 Act; schemes filed after that date should cite the corresponding provisions.',
        'Sample schemes in the module still refer to excise, CENVAT, service tax, VAT and wealth tax: wealth tax was abolished from assessment year 2016–17, and the indirect taxes were subsumed in GST from 1 July 2017, so a current scheme should deal with GST input tax credit transfer (ITC-02 under s.18(3) of the CGST Act) and GST registrations instead.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t16', title: 'Conditions, modifications, failure and costs',
    key: 'The general terms make the scheme conditional on the requisite approvals of members and creditors, NCLT sanction, regulatory consents and filing of the order with the ROC; let the boards agree to modifications required by NCLT or authorities and resolve difficulties; provide that if approvals are not obtained the scheme lapses and each party bears its own costs; allocate costs to the transferee once sanctioned; and dissolve the transferor without winding up.',
    body: [
      { type: 'draft', title: 'General terms clause (extract)', lines: [
        '17. Conditionality of the Scheme. This Scheme is conditional upon:',
        '17.1 approval by the requisite majorities of the members and creditors of the Transferor Company and the Transferee Company as directed by the Tribunal;',
        '17.2 [[receipt of the observation letters of the stock exchanges and the approval of the Competition Commission of India, if applicable]];',
        '17.3 sanction of this Scheme by the Tribunal under sections 230 to 232 of the Act; and',
        '17.4 filing of certified copies of the order of the Tribunal with the Registrar of Companies.',
        '18. Modification. The Boards of the Transferor Company and the Transferee Company may agree to any modification of this Scheme, or to any condition that the Tribunal or any authority may impose, and may resolve all doubts and difficulties in giving effect to it.',
        '19. Non-receipt of approvals. If any of the approvals above is not obtained, or the Tribunal does not sanction this Scheme, it shall become null and void and each company shall bear its own costs.',
        '20. Dissolution. On the Scheme becoming effective, the Transferor Company shall stand dissolved without being wound up.',
        '21. Costs. All costs, charges, taxes and stamp duty in connection with this Scheme shall be borne by the Transferee Company.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t17', title: 'Formal requirements for NCLT applications',
    key: 'An application or petition must be within the bench’s territorial jurisdiction, typed in English in double spacing on one side of the paper with prescribed margins, paginated, indexed and bound with a memo of parties; filed in Form NCLT-1 with the fee by an authorised representative or advocate; titled “Before the National Company Law Tribunal” with the bench named; set out in numbered paragraphs, each a separate fact; signed at the foot; give full addresses, phone and email; initial every correction; and be verified by affidavit in NCLT-6.',
    body: [
      { type: 'list', items: [
        'Annexures are serially numbered and certified by the filer; documents not in English are filed with certified translations.',
        'A vakalatnama or memorandum of appearance is filed for the advocate or professional appearing.',
        'Fees are paid online on NCLT’s e-filing portal; e-filing is now the normal mode, with hard copies only where the bench requires them.',
        'The general heading of all proceedings, notices and advertisements is in Form NCLT-4; notices to opposite parties go in NCLT-5; interlocutory applications are filed in NCLT-1 with NCLT-3.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t18', title: 'Notice of meeting and explanatory statement',
    key: 'The notice in Form CAA.2 goes individually to every member, creditor and debenture holder at least one month before the meeting, from the chairperson (or the company if NCLT so directs), by post, courier, email or hand; it is accompanied by the scheme, an explanatory statement and all disclosures required by Rule 6 and s.232(2) (directors’ report on the swap ratio, valuation report, supplementary accounts if the last accounts are over six months old, confirmation of ROC filing), and is placed on the company’s website and, for listed companies, sent to SEBI and the exchanges.',
    body: [
      { type: 'draft', title: 'Notice convening a meeting of equity shareholders (Form CAA.2)', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, {{city}} BENCH',
        '^Company Application No. {{number}} of {{year}}',
        '^In the matter of the Companies Act, 2013 and sections 230 to 232 thereof',
        '^And in the matter of the Scheme of Amalgamation of {{transferor company}} with {{transferee company}} and their respective shareholders and creditors',
        '^NOTICE CONVENING THE MEETING OF THE EQUITY SHAREHOLDERS OF {{transferee company}}',
        'To the equity shareholders of {{transferee company}}:',
        'NOTICE is hereby given that by an order dated {{date}} the National Company Law Tribunal, {{city}} Bench, has directed that a meeting of the equity shareholders of the Company be held at {{venue}} on {{date}} at {{time}}, for the purpose of considering and, if thought fit, approving with or without modification the Scheme of Amalgamation of {{transferor company}} with the Company.',
        'TAKE FURTHER NOTICE that [[the shareholders may vote at the meeting in person or by proxy, and may also vote through remote e-voting from {{date}} to {{date}}; a proxy form must reach the registered office not less than 48 hours before the meeting]].',
        'Copies of the Scheme and of the statement under sections 230(3) and 232(2) read with rule 6 of the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016 may be obtained free of charge at the registered office of the Company or from its website {{website}}.',
        'The Tribunal has appointed {{name}} as Chairperson and {{name}} as Scrutiniser of the meeting. The Scheme, if approved by the meeting, will be subject to the subsequent approval of the Tribunal.',
        '>{{name}}',
        '>Chairperson appointed for the meeting',
        'Place: {{place}}   Date: {{date}}'
      ] },
      { type: 'list', items: [
        'Explanatory statement: parties; appointed and effective dates; share exchange ratio; summary of the valuation report and fairness opinion; capital or debt restructuring; rationale; benefits to company, members and creditors; amount due to unsecured creditors; effect on directors, KMP, promoters, non-promoters, depositors, creditors, debenture holders, trustees and employees; pending investigations; documents for inspection; regulatory approvals.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t19', title: 'Principles of drafting pleadings',
    key: 'NCLT pleadings follow the Code of Civil Procedure: under Order 6 Rule 2 a pleading states only material facts concisely, not evidence, law or argument, in numbered paragraphs with dates, sums and numbers in figures and words; Order 6 Rule 4 requires full particulars (dates and specifics) of any misrepresentation, fraud, breach of trust, wilful default or undue influence; and Order 6 Rule 14 requires signature by the party and its pleader, or by a person authorised by board resolution or power of attorney.',
    body: [
      { type: 'list', items: [
        'Documents such as agreements, letters, emails and deeds are referred to and annexed, not reproduced at length.',
        'Before drafting, gather all facts and documents from the client: party details, board and shareholder records, appointments and cessations of directors, share transfers; public records can be obtained from the MCA portal and, for public authorities, under the RTI Act, 2005.',
        'Practitioners should know the CPC, Limitation Act, contract and sale of goods law, and the evidence and criminal procedure laws — now the Bharatiya Sakshya Adhiniyam, 2023 and the Bharatiya Nagarik Suraksha Sanhita, 2023, which replaced the Indian Evidence Act and CrPC from 1 July 2024.',
        'Petitions follow the prescribed form, describe each petitioner and respondent briefly and narrate the facts under headings; a deficient petition is returned by the registry and not listed.',
        'The module cites Mayar (H.K.) Ltd v Owners and Parties, Vessel M.V. Fortune Express (2006) and Ramesh Kumar Agarwal v Rajmala Exports (2012) for the rule that pleadings must state material facts.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t20', title: 'Chairperson’s report and the second motion petition',
    key: 'The chairperson reports the result of each meeting to NCLT in Form CAA.4 within the time fixed, or within three days of the meeting; the company then files the petition for sanction in Form CAA.5 within seven days of the report, praying for orders under ss.230 to 232; NCLT fixes a hearing, directs advertisement at least ten days before it and notice to the Regional Director, ROC, Official Liquidator and regulators.',
    body: [
      { type: 'draft', title: 'Petition for sanction of a scheme (Form CAA.5) — prayer', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, {{city}} BENCH',
        '^Company Petition No. {{number}} of {{year}}',
        '^Connected with Company Application No. {{number}} of {{year}}',
        '{{transferor company}} ... Petitioner Company No. 1',
        '{{transferee company}} ... Petitioner Company No. 2',
        '1. The Petitioner Companies are companies incorporated under the Companies Act, 1956, having their registered offices within the jurisdiction of this Hon’ble Tribunal.',
        '2. By order dated {{date}}, this Hon’ble Tribunal directed meetings of the equity shareholders and unsecured creditors of the Petitioner Companies [[and dispensed with the meetings of secured creditors, all of whom had given consent affidavits]].',
        '3. [[The meetings were held on {{date}}; the Scheme was approved by the requisite majority of members representing {{percentage}}% in value and of unsecured creditors representing {{percentage}}% in value, as recorded in the Chairperson’s reports dated {{date}} filed in Form CAA.4.]]',
        '4. The statutory auditors have certified that the accounting treatment proposed in the Scheme is in conformity with the accounting standards prescribed under section 133 of the Act.',
        'PRAYER: The Petitioner Companies therefore pray that this Hon’ble Tribunal may be pleased to:',
        '(a) sanction the Scheme of Amalgamation annexed as Annexure {{number}} so as to be binding on the Petitioner Companies and all their members and creditors;',
        '(b) order that the Undertaking of Petitioner Company No. 1 be transferred to and vest in Petitioner Company No. 2 with effect from the Appointed Date;',
        '(c) order the dissolution of Petitioner Company No. 1 without winding up; and',
        '(d) pass such further orders as this Hon’ble Tribunal may deem fit.',
        '>For {{transferor company}}   For {{transferee company}}',
        '>{{name}}, Authorised Signatory   {{name}}, Authorised Signatory',
        'Place: {{place}}   Date: {{date}}'
      ] },
      { type: 'list', items: [
        'If the company does not present the petition, any member or creditor may do so with NCLT’s leave at the company’s cost.',
        'Notice of hearing is advertised in Form NCLT-3A and an affidavit of compliance filed at least three days before the hearing.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t21', title: 'Final order and its limits',
    key: 'At the final hearing NCLT checks that meetings were held and disclosures made as prescribed and that the auditor’s accounting certificate is on record, then sanctions the scheme (order in Form CAA.6 for a compromise or arrangement and CAA.7 for a merger) with any directions or modifications; it supervises implementation and may order winding up if the scheme cannot work and the company cannot pay its debts as the scheme requires; it does not substitute its own commercial judgement for the informed majority’s.',
    body: [
      { type: 'caselaw', ref: 'cs-01', text: 'Miheer H. Mafatlal v Mafatlal Industries (SC, 1996): the court sanctioning a scheme acts like an umpire, not an appellate body over the majority’s commercial wisdom; it checks compliance with the statutory procedure, full disclosure, bona fide voting of a fairly represented majority, and that the scheme is just, fair and not contrary to law or public policy.' },
      { type: 'list', items: [
        'Objections at the sanction stage can be raised only by holders of 10% of shares or 5% of outstanding debt (s.230(4)).',
        'Regional Director and Official Liquidator objections are usually dealt with by undertakings recorded in the order.',
        'The order is filed with the ROC in INC-28 within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t22', title: 'Statement of compliance (CAA.8)',
    key: 'Every company to which a sanction order relates files a statement in Form CAA.8 with the ROC within 210 days from the end of each financial year until the scheme is fully implemented, certified by a chartered accountant, cost accountant or company secretary in practice, stating whether the scheme is being complied with as NCLT ordered.',
    body: [
      { type: 'list', items: [
        'Typical items checked: allotment and listing of shares, transfer of assets and registrations, charge modifications, employee transfers, payments to dissenters and any NCLT directions.',
        'A practising company secretary certifying CAA.8 should keep working papers showing evidence for each item.',
        'Once all actions are complete, the last CAA.8 records that the scheme has been fully implemented.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-05'].cases = {
  'cs-01': {
    title: 'Miheer H. Mafatlal v Mafatlal Industries Ltd',
    citation: '(1997) 1 SCC 579 (SC, decided 1996)',
    text: 'Mafatlal Industries proposed a scheme of amalgamation with Mafatlal Fine Spinning and Manufacturing. A shareholder from the promoter family objected that the scheme was unfair to minority shareholders, that the explanatory statement did not disclose his interest and that the exchange ratio was wrong.\nThe Supreme Court upheld the sanction. It explained the limits of the company court’s role: the court must see that the statutory procedure was followed, that all material facts were disclosed, that the meeting was fairly represented and the majority acted bona fide and did not coerce the minority, and that the scheme is one a reasonable person of business would approve, and is not unfair, unconscionable or contrary to law or public policy.\nOnce these are met, the court does not sit in appeal over the commercial wisdom of the majority or recompute the exchange ratio. The test is still applied by NCLT under ss.230–232.'
  },
  'cs-02': {
    title: 'Saraswati Industrial Syndicate Ltd v Commissioner of Income-tax',
    citation: '1990 Supp SCC 675; (1990) 186 ITR 278 (SC)',
    text: 'Indian Sugar Company amalgamated with Saraswati Industrial Syndicate. After the amalgamation, an amount that the transferor had earlier claimed as a deduction was written back, and the tax department sought to tax it in the transferee’s hands under s.41(1) as a remission of liability.\nThe Supreme Court held that on amalgamation the transferor company ceases to exist: the two companies are blended and the transferor loses its identity, while the transferee is a different person. Since s.41(1) applied only to the same assessee that had obtained the deduction, the remission could not be taxed in the transferee’s hands.\nThe case is cited for the nature of amalgamation as the merger of identities, and it led to later legislative amendments extending such provisions to successors in amalgamation.'
  }
};
