/* content/learn/drafting.js — DPA (Drafting, Pleading & Appearance).
   Source: ICSI study material, CS Professional. Shape documented in content/learn/index.js.
   Drafts and formats use { type: 'draft', title, lines[] }: [[…]] = a sentence that must carry specific detail,
   {{…}} = a fill-in field (never compared), leading ^ centre · > right · ~ indent. */
LEARN.drafting = LEARN.drafting || {};

/* ───────────── Chapter 1 · Types of Documents ───────────── */
LEARN.drafting['drafting-01'] = [
  {
    id: 'drafting-01-t01', title: 'What the law calls a “document”',
    key: 'There is no single definition: s.3(18) General Clauses Act defines a document as any matter written, expressed or described on any substance by letters, figures or marks meant to record that matter; the Companies Act (s.2(36)) and Income-tax Act (s.2(22AA)) widen it to electronic records.',
    body: [
      { type: 'p', text: 'In everyday language a document is one or more official pieces of paper with writing on them (Collins Dictionary). In law the word is so broad and so important that different statutes define it differently, each to suit the purpose of that statute. Most of these definitions are inclusive: they say what a document “includes” rather than closing the list, so the meaning keeps stretching as technology and practice change.' },
      { type: 'section', name: 'Definition of “document”', text: 'General Clauses Act, 1897 — s.3(18): “document” shall include any matter written, expressed or described upon any substance by means of letters, figures or marks, or by more than one of those means, which is intended to be used, or which may be used, for the purpose of recording that matter.' },
      { type: 'p', text: 'Three things make something a document under the General Clauses Act: there is a matter (some content), it is written, expressed or described on a substance (paper, metal, stone, a disk), and it is meant to be used or may be used to record that matter. The means can be letters, figures or marks, or a mix of them.' },
      { type: 'section', name: 'Definition of “document”', text: 'Companies Act, 2013 — s.2(36): “document” includes summons, notice, requisition, order, declaration, form and register, whether issued, sent or kept in pursuance of this Act or under any other law for the time being in force or otherwise, maintained on paper or in electronic form.' },
      { type: 'p', text: 'The Companies Act definition is built for corporate practice. It lists the papers a company deals with every day (summons, notices, requisitions, orders, declarations, forms and registers) and expressly covers both paper and electronic form, and documents kept under any other law as well.' },
      { type: 'section', name: 'Definition of “document”', text: 'Income-tax Act, 1961 — s.2(22AA): “document” includes an electronic record as defined in s.2(1)(t) of the Information Technology Act, 2000. Under the IT Act, “electronic record” means data, record or data generated, image or sound stored, received or sent in an electronic form or micro film or computer generated micro fiche.' },
      { type: 'h', text: 'Business documents' },
      { type: 'p', text: 'In business, documents include deeds, agreements, contracts, circulars, public notices, tenders, letters of credit, guarantees, bye-laws, show cause notices, standing orders and bonds. Each of these is taken up in this chapter.' },
      { type: 'p', text: 'Why documents matter: they create and convey evidence of an event or transaction, which lets a business function smoothly. A written record reduces misunderstanding and vagueness in day-to-day operations, and it is what a court or regulator will look at later if anything is disputed.' },
      { type: 'example', text: 'A notice of a board meeting sent by email, the register of members kept in software, and a scanned copy of a signed purchase order are all “documents” under s.2(36) of the Companies Act, because the definition expressly covers electronic form.' }
    ]
  },
  {
    id: 'drafting-01-t02', title: 'Deeds',
    key: 'A deed is a solemn, formal, non-testamentary writing that creates, declares, confirms, assigns, limits or extinguishes a right, title or interest; it is signed, sealed and delivered, and operates as a present grant. Deeds are instruments, but not all instruments are deeds.',
    body: [
      { type: 'p', text: 'In the legal sense a deed is a solemn document. “Deed” is the word normally used for all instruments by which two or more persons agree to effect any right or liability. Familiar examples are the Gift Deed, Sale Deed, Deed of Partition, Partnership Deed, Deed of Family Settlement, Lease Deed and Mortgage Deed. Old English cases have even held a power of attorney to be a deed, and a bond also falls within the wide compass of the term.' },
      { type: 'p', text: 'Because deeds cover such a wide field, a neat definition is hard. A workable one: a deed is a formal writing of a non-testamentary character which purports or operates to create, declare, confirm, assign, limit or extinguish some right, title or interest. “Non-testamentary” matters: a will speaks only on death, a deed operates now.' },
      { type: 'h', text: 'Norton’s definition (the most comprehensive)' },
      { type: 'list', items: [
        'A writing on paper, vellum or parchment,',
        'sealed, and',
        'delivered,',
        'whereby an interest, right or property passes, or an obligation binding on some person is created, or which is in affirmance of some act whereby an interest, right or property has been passed.'
      ] },
      { type: 'h', text: 'Halsbury’s Laws of England' },
      { type: 'p', text: 'Halsbury defines a deed as an instrument written on parchment or paper expressing the intention or consent of some person or corporation named in it to make (otherwise than by will), confirm or concur in some assurance of an interest in property or of a legal or equitable right, title or claim; or to undertake an obligation, duty or agreement enforceable at law or in equity; or to do or concur in some other act affecting the legal relations of a party or another person. It must be sealed with the seal of the party and delivered as that party’s act and deed to the person intended to be affected.' },
      { type: 'h', text: 'Features to remember' },
      { type: 'list', items: [
        'A deed is a present grant, not a mere promise to be performed in the future.',
        'Deeds are in writing, signed, sealed and delivered.',
        'Deeds are instruments, but all instruments are not deeds.'
      ] },
      { type: 'example', text: 'A Sale Deed transfers ownership of a flat on execution: the buyer gets title now. An agreement to sell the same flat only promises a transfer later, so it is not itself a conveyance.' }
    ]
  },
  {
    id: 'drafting-01-t03', title: 'Agreements and how to draft them',
    key: 'An agreement is the written instrument by which two or more parties freely agree to do or not do something; when it is enforceable at law it is a contract. Draft so the parties’ intention is explicit, in simple, definite words, avoiding loose terms like “proper” or “reasonable”.',
    body: [
      { type: 'p', text: 'An agreement enforceable at law is a contract, and when a contract is reduced to writing the document itself is usually called an agreement. There can be no agreement without at least two parties agreeing to perform certain acts or to refrain from doing something, either unilaterally or bilaterally. The purpose of the instrument is to bind the parties to the terms and conditions they have agreed.' },
      { type: 'p', text: 'A company signs a great many commercial agreements in the course of business. The skill of concluding them precisely, comprehensively and unambiguously is simple to learn but rare in practice, which is why certain drafting points should always be kept in view, especially for commercial and international trade contracts.' },
      { type: 'h', text: 'Drafting rules for agreements' },
      { type: 'list', items: [
        'Set out the intention of the parties explicitly, leaving no room for doubt or future controversy.',
        'Use simple language; the words should be definite and precise.',
        'Avoid loose expressions such as “proper” or “reasonable” as far as possible.',
        'Study ss.2 to 30 of the Indian Contract Act, 1872 (the essentials and legality of agreements) so that nothing is introduced or left out that would make the agreement void.',
        'Draft agreements as deeds between the parties; the old practice of drafting them as deeds poll should be discouraged.'
      ] },
      { type: 'caselaw', text: 'Ramchandra v. Chinnubhai (AIR 1945 Mad. 10): if the material terms of an agreement are clear and specific, leaving out details that the parties can work out by consent, or that a court can settle, does not invalidate the agreement.', ref: 'cl-01' },
      { type: 'p', text: 'The lesson of Ramchandra is about balance. The draftsman must nail down the material terms (parties, subject matter, price, obligations, time) with precision. Minor working details need not defeat the agreement if they can be settled later, but leaving material terms vague is exactly what invites a dispute.' },
      { type: 'p', text: 'A deed poll is a deed made by one party only, expressing his own intention. Agreements bind two or more parties to each other, so the module advises drafting them as deeds inter partes (between the parties), each of whom signs and is bound.' },
      { type: 'example', text: 'Weak: “The supplier shall deliver the goods within a reasonable time in proper condition.” Better: “The Supplier shall deliver 500 units at the Buyer’s Pune warehouse on or before 31 March 2027, packed as per Annexure B.”' }
    ]
  },
  {
    id: 'drafting-01-t04', title: 'Types of agreements a business signs',
    key: 'Nine common business agreements: sale/purchase, commercial agency, collaboration, arbitration, hypothecation, outsourcing, assignment, shareholders’ and employment agreements — each named by the purpose it serves.',
    body: [
      { type: 'p', text: 'A business enters into agreements with many parties and executes documents in favour of clients, banks, financial institutions, employees and others. The module lists nine types and the purpose each serves.' },
      { type: 'list', items: [
        'Sale/Purchase Agreement: for transfer of property; it ensures the property is legally transferred and conveyed to the other party without dispute.',
        'Commercial Agency Agreement: where business is done through independent agents who locate customers for the principal’s goods and, in some conditions, have implied authority to deal with the goods, allow credit and receive payment on the principal’s behalf.',
        'Collaboration Agreement: where two parties join hands to exchange technical know-how, designs and drawings, train technical staff in manufacturing or R&D, or continuously provide technical, administrative or managerial services. (The module, by a slip, says commercial agency contracts are used here; the instrument is the collaboration agreement.)',
        'Arbitration Agreement: an agreement to submit to arbitration all or certain disputes that have arisen or may arise in respect of a defined legal relationship, contractual or not. It may be a clause in a contract or a separate agreement.',
        'Hypothecation Agreement: legal property in goods passes to the lender, but possession does not pass.',
        'Outsourcing Agreement: contracting out non-core, non-revenue producing activities to specialists. Unlike plain contracting, outsourcing is a strategic tool that restructures the organisation around its core competencies.',
        'Agreement for Assignment: a transfer of property, commonly of an actionable claim, a debt or a beneficial interest in movable property; central to IP (assignment of patents, trade marks, copyrights, business and goodwill).',
        'Shareholders’ Agreement (SHA): a contract between shareholders on how the company is to be operated and their inter-se rights and obligations; common in family companies, JVs, venture capital, private equity and strategic alliances.',
        'Employment Agreement: secures the availability of manpower for the organisation.'
      ] },
      { type: 'p', text: 'Notice how each agreement is defined by what it does. In the exam, when asked to name the right instrument, start from the purpose: transferring goods title without possession points to hypothecation; settling future disputes privately points to arbitration; transferring a trade mark points to assignment.' },
      { type: 'example', text: 'A bank lends ₹50 lakh against a trader’s stock. The trader keeps the stock in his godown and goes on selling it in the ordinary course, but the bank holds a charge over it. That is a hypothecation agreement: the bank has the security interest, the trader keeps possession.' },
      { type: 'example', text: 'A venture capital fund invests in a start-up and wants a board seat, a veto on new share issues and a tag-along right. These are written into a shareholders’ agreement among the founders, the fund and the company.' }
    ]
  },
  {
    id: 'drafting-01-t05', title: 'Contracts, and deeds vs agreements vs contracts',
    key: 'Every promise or set of promises forming consideration for each other is an agreement (s.2(e)); an agreement enforceable by law is a contract. So every contract is an agreement, but not every agreement is a contract — social and domestic arrangements lack the intention to create legal relations.',
    body: [
      { type: 'p', text: 'An agreement gives birth to a contract. The Indian Contract Act builds it up in steps: a proposal, when the person to whom it is made signifies assent, is accepted (s.2(b)); an accepted proposal becomes a promise; and every promise and every set of promises forming the consideration for each other is an agreement (s.2(e)). So an agreement comes into existence when one party makes an offer and the other signifies assent.' },
      { type: 'section', name: 'Definitions: acceptance and promise', text: 'Indian Contract Act, 1872 — s.2(b): when the person to whom the proposal is made signifies his assent thereto, the proposal is said to be accepted; a proposal, when accepted, becomes a promise. s.2(e): every promise and every set of promises, forming the consideration for each other, is an agreement.' },
      { type: 'p', text: 'Every contract is an agreement, but not the other way round. Where the idea of a bargain is absent and there is no intention to create legal relations, the agreement is not a contract.' },
      { type: 'example', text: 'Agreements that are not contracts: (1) agreements on social matters, such as going together to the cinema or for a walk; (2) domestic arrangements between husband and wife.' },
      { type: 'h', text: 'Deeds, agreements and contracts compared' },
      { type: 'list', items: [
        'Meaning: a deed is any instrument by which two or more persons agree to effect a right or liability; an agreement is every promise or set of promises forming consideration for each other; a contract is an agreement enforceable by law.',
        'Mode: a deed is preferably in writing; an agreement may be oral or in writing; a contract is preferably in writing.',
        'Purpose: a deed effects a right or liability; an agreement records agreement on a certain act or omission; a contract makes agreements enforceable according to law.',
        'Creation of records: yes for a deed; not necessary for an agreement; yes for a contract.',
        'Relation: a deed may be an agreement and a contract; agreements are not necessarily deeds or contracts; a contract succeeds an agreement.',
        'Examples: sale deed, lease deed; non-disclosure agreement, joint venture agreement; agreements reduced to writing and enforceable under any law.'
      ] },
      { type: 'p', text: 'The exam question “Agreements and contracts may be used interchangeably but they are not the same — comment” is answered from this topic: define both, show that a contract needs enforceability (and the intention to create legal relations), give the social and domestic examples, and close with “every contract is an agreement, but every agreement is not a contract”.' }
    ]
  },
  {
    id: 'drafting-01-t06', title: 'Circulars',
    key: 'A circular is a letter or notice sent to a large number of people to disseminate information and create a permanent record; a good one names the issuing authority, addressees, subject, reference to earlier communications, the main information, source of authority and is signed.',
    body: [
      { type: 'p', text: 'The Cambridge Dictionary defines a circular as a letter or notice sent to a large number of people. Its purpose is to disseminate information widely. Circulars are generally written, so they create a permanent record that people can consult now and later. Today most are issued electronically (on a website, by email), though printed or typed copies are still circulated.' },
      { type: 'p', text: 'Circulars are issued by many kinds of issuers: a company to its employees (to disseminate a Board-approved policy), directors to shareholders, or the Central Government to clarify a point of law or give information to the public at large.' },
      { type: 'h', text: 'Seven points to cover when drafting a circular' },
      { type: 'list', items: [
        'Issuing authority: name it, to show the position and authority of the sender; it reduces confusion and improves observance.',
        'Details of addressees: by name, designation etc., since they must comply.',
        'Subject: so the circular receives the attention it needs.',
        'Reference to preceding information: mention earlier circulars on the matter so the addressee understands it completely.',
        'Main information: complete and in understandable language, leaving no ambiguity.',
        'Source of authority: the power under which the signatory issues it; this emphasises observance.',
        'Signature: makes the circular more reliable.'
      ] },
      { type: 'h', text: 'Advantages of circulars' },
      { type: 'list', items: [
        'Ease of dissemination: information reaches people easily, which helps the business run smoothly.',
        'Economical: large numbers can be reached at low cost.',
        'Expeditious: important information goes out quickly, saving time and effort.',
        'Less effort: issuing a circular takes little effort and produces good results.',
        'Develops consciousness: regular, systematic use makes addressees alert and improves effectiveness.'
      ] },
      { type: 'draft', title: 'Specimen general circular (Ministry clarification on AGMs through VC/OAVM)', lines: [
        "^General Circular No. {{number}}",
        "^F. No. {{file reference}}",
        "^Government of India",
        "^{{Name of the Ministry}}",
        "^{{Address}}",
        ">Dated: {{date}}",
        "To,",
        "The DGCoA, Government of India",
        "All Regional Directors",
        "All Registrars of Companies",
        "All Stakeholders",
        "Subject: [[Clarification on holding of Annual General Meeting (AGM) through Video Conference (VC) or Other Audio Visual Means (OAVM) – reg.]]",
        "Sir/Madam,",
        "~1. [[In continuation of this Ministry’s General Circular No. 20/2020 dated 05.05.2020 and General Circular No. 02/2022 dated 05.05.2022, and after due examination, it has been decided to allow companies whose AGMs are due in the year 2023 to conduct their AGMs through VC or OAVM on or before 30th September, 2023, in accordance with the requirements laid down in para 3 and para 4 of General Circular No. 20/2020 dated 05.05.2020.]]",
        "~2. [[It is clarified that this General Circular shall not be construed as conferring any extension of time for holding of AGMs by companies under the Companies Act, 2013, and companies which have not adhered to the relevant timelines shall be liable to legal action under the appropriate provisions of the Act.]]",
        "~3. [[This issues with the approval of the Competent Authority.]]",
        ">Yours faithfully,",
        ">({{Name}})",
        ">{{Designation}}"
      ] },
      { type: 'p', text: 'Read the specimen against the seven points: issuing authority and number at the top, addressees, a precise subject, reference to the earlier circulars (20/2020 and 02/2022), the main decision, the clarification that limits it, the source of authority (Competent Authority) and the signature.' }
    ]
  },
  {
    id: 'drafting-01-t07', title: 'Public notices',
    key: 'A public notice announces an event of public interest to the public at large (by website, newspaper etc.) and improves transparency; draft it with the issuer’s name and details, a clear title, comprehensive details, the statutory provision if it is a compliance notice, date and place, and the issuer’s designation.',
    body: [
      { type: 'p', text: 'Public notices convey information to a large body of receivers, the public. They announce the happening of an event of public interest and may be issued by a government agency, an individual or an organisation. Typical reasons: a change in law, names of companies struck off by the Registrar, status of complaints before an authority, calls for information on unclaimed non-convertible securities, and notices by companies. They are published on websites, in newspapers or in any other prevalent way. As the public has grown more vigilant and technology has spread, public notices have become a key tool of transparency.' },
      { type: 'h', text: 'How to draft a public notice' },
      { type: 'list', items: [
        'Name of the issuer: start with the organisation’s name so it stands out and draws attention.',
        'Details of the issuer: everything a reader may need to act or seek details (CIN, registered office, contact, email, website).',
        'Title heading: clear words that state the purpose, to catch the readers concerned.',
        'Comprehensive details: all relevant details, balanced against advertisement space and cost.',
        'Statutory/regulatory requirement: if published to comply with a law, cite the provision and the statute.',
        'Date and place of issue.',
        'Designation of the issuer (the name of the authority may also be given).'
      ] },
      { type: 'draft', title: 'Public notice: extract of standalone unaudited financial results', lines: [
        "^{{NAME OF THE COMPANY}} LIMITED",
        "^CIN: {{CIN}}",
        "^Registered Office: {{registered office address}}",
        "^Tel.: {{telephone}} | E-mail: {{e-mail}} | Website: {{website}}",
        "^[[EXTRACT OF STANDALONE UNAUDITED FINANCIAL RESULTS FOR THE QUARTER AND NINE MONTHS ENDED 31ST DECEMBER, {{year}}]]",
        ">(₹ in lakh, except per share data)",
        "| Sr. No. | Particulars | Quarter ended 31.12.{{year}} (Unaudited) | Quarter ended 30.09.{{year}} (Unaudited) | Quarter ended 31.12.{{previous year}} (Unaudited) | Nine months ended 31.12.{{year}} (Unaudited) | Nine months ended 31.12.{{previous year}} (Unaudited) | Year ended 31.03.{{year}} (Audited)",
        "| 1 | Total income from operations | | | | | |",
        "| 2 | Net Profit / (Loss) for the period (before tax, exceptional and/or extraordinary items) | | | | | |",
        "| 3 | Net Profit / (Loss) for the period before tax (after exceptional and/or extraordinary items) | | | | | |",
        "| 4 | Net Profit / (Loss) for the period after tax (after exceptional and/or extraordinary items) | | | | | |",
        "| 5 | Total comprehensive income for the period [comprising profit / (loss) for the period (after tax) and other comprehensive income (after tax)] | | | | | |",
        "| 6 | Paid-up equity share capital (face value ₹{{face value}} each) | | | | | |",
        "| 7 | Reserves (excluding revaluation reserve) as shown in the audited balance sheet of the previous year | | | | | |",
        "| 8 | Earnings per share (of ₹{{face value}} each) (not annualised): Basic and Diluted | | | | | |",
        "Notes:",
        "~1. [[The above is an extract of the detailed format of quarterly and nine months ended unaudited financial results filed with the stock exchanges under Regulation 33 of the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015.]] [[The full format of the results is available on the websites of the stock exchanges ({{exchange websites}}) and on the Company’s website ({{website}}).]]",
        "~2. [[The above results were reviewed by the Audit Committee and approved by the Board of Directors at their respective meetings held on {{date}}, and have been subjected to a limited review by the Statutory Auditors.]]",
        ">For and on behalf of the Board of Directors",
        ">{{Name of the Company}} Limited",
        ">({{Name}})",
        ">{{Managing Director}} · DIN: {{DIN}}",
        "Place: {{place}}",
        "Date: {{date}}"
      ] },
      { type: 'draft', title: 'Specimen public notice by a stock exchange (expelled member declared defaulter)', lines: [
        "^{{NAME OF THE STOCK EXCHANGE}}",
        "^{{Address of the Exchange}}",
        "^PUBLIC NOTICE",
        "[[Notice is hereby given that the following Trading Member of the Exchange has been expelled from the membership of the Exchange under Rules 1 and 2 of Chapter IV of the Bye-laws of the Exchange and declared a defaulter:]]",
        "| Sr. No. | Name of the Trading Member | SEBI Registration No. | Date of declaration as defaulter | Date of expulsion",
        "| 1 | {{name of member}} | {{registration no.}} | {{date}} | {{date}}",
        "[[The constituents of the above-mentioned member are hereby advised to lodge claims, if any, in the prescribed claim form against the above-mentioned member within three months from the date of this notice.]]",
        "[[All claims submitted by investors will be considered for processing if found due and payable in accordance with the Rules, Bye-laws and Regulations of the Exchange and the circulars and Regulations of SEBI, subject to the maximum compensation limit of ₹25 lakh per investor out of the Investor Protection Fund.]]",
        "[[The claim can be lodged online on the Exchange portal {{portal}}, where the relevant documents can be uploaded.]] A sample claim form and FAQs are available on the website of the Exchange, {{website}}. Claimants who have already submitted Form A need not file a separate claim against the said member.",
        "Alternatively, the claim form, duly filled in and signed, together with the relevant documents, may be sent in physical form to the Defaulters’ Section of the Exchange at {{address}}. Claimants are encouraged to use the online facility for better tracking of their claims.",
        "For any queries, claimants may contact the Exchange on {{telephone}} or on the toll-free number {{number}}.",
        ">For {{Name of the Stock Exchange}}",
        ">({{Name}})",
        ">Chief Manager, Defaulters’ Section",
        "Place: {{place}}",
        "Date: {{date}}"
      ] },
      { type: 'p', text: 'Note from the module: updated formats notified or approved by the concerned authority should be used wherever applicable. In the exam (“Draft a public notice publishing the extract of unaudited results of XYZ Limited; assume necessary facts”), the marks lie in the heading, the Regulation 33 reference, where the full results are available, and the Board’s authorisation.' }
    ]
  },
  {
    id: 'drafting-01-t08', title: 'Standard bids and tenders',
    key: 'A tender is an invitation to offer (bid) to supply goods or do a job at an agreed price; it ensures competitive prices and binds the parties once awarded. The issuer sets the terms freely, but they must be lawful, not unreasonable or arbitrary — courts interfere only on Wednesbury unreasonableness (Tata Cellular).',
    body: [
      { type: 'p', text: 'The Cambridge Dictionary defines a tender as a written or formal offer to supply goods or do a job for an agreed price. In practice, inviting tenders is an invitation to offer: the organisation asks eligible parties to bid. Organisations use tendering for large projects because an open process brings in all eligible bidders, secures competitive prices and makes resources available on time.' },
      { type: 'p', text: 'Tendering is formal, and it legally binds the person who enters into the contract once the tender is awarded. The tender-issuing authority may finalise its terms and conditions independently, but those conditions must comply with statutory and regulatory requirements and must not be unreasonable or arbitrary.' },
      { type: 'caselaw', text: 'Tata Cellular v. Union of India: the terms of an invitation to tender are in the realm of contract and are not normally open to judicial scrutiny; decisions are reached through negotiation across several tiers, often by experts. But conditions so arbitrary that they fail the Wednesbury test of unreasonableness are irrational and liable to be struck down under Article 14.', ref: 'cl-02' },
      { type: 'h', text: 'What a tender document should contain' },
      { type: 'list', items: [
        'Name and address of the organisation on the first page.',
        'Subject of the tender, stated clearly and comprehensively.',
        'Index of the documents, for the bidder’s convenience.',
        'Important dates and information: publication date, last date for pre-bid queries, cost of tender, Earnest Money Deposit (EMD), pre-bid meeting, last date and address for bids, opening of technical and financial bids, contact details.',
        'Disclaimer clause on reservations or observations on the tender documents.',
        'Detailed job description, so bidders can evaluate and prepare bids.',
        'Division into two parts: Technical Bid and Financial Bid.',
        'Fees and deposits matching the nature and size of the work: cost of the tender document, EMD and Security Deposit.',
        'Conditions for forfeiture of EMD.',
        'Pre-bid meeting, to clarify queries.',
        'Detailed scope of work.',
        'Technical and administrative requirements, comprehensively, so the job does not stall later.',
        'Eligibility criteria (essential requirements).',
        'Necessary forms and documents: formats of technical and financial bids, past experience, tender acceptance letter, standard terms of agreement, and a list of documents to attach.'
      ] },
      { type: 'h', text: 'When EMD is forfeited' },
      { type: 'list', items: [
        'The bidder withdraws its bid;',
        'the selected bidder delays or does not accept the purchase/work order;',
        'the selected bidder fails to supply goods/services per the tender or fails to execute the purchase/work order.'
      ] },
      { type: 'example', text: 'XYZ Limited wants a vendor to supply telephone instruments from time to time. Its tender document should name XYZ and its address, state the subject (“supply of telephone instruments under a rate contract”), set the dates and EMD, ask for technical and financial bids separately, describe the instruments and delivery, state eligibility (turnover, past supply experience), and say when the EMD is forfeited.' }
    ]
  },
  {
    id: 'drafting-01-t09', title: 'Letter of credit: what it is, parties, documents',
    key: 'A letter of credit (documentary credit) is a payment mechanism, mainly in international trade, where the buyer’s bank undertakes to pay the seller on production of the documents the LC stipulates; the four main parties are the applicant, issuing bank, beneficiary and advising bank.',
    body: [
      { type: 'p', text: 'A Letter of Credit (LC), also called a documentary credit, is a payment mechanism used especially in international trade. The buyer’s bank undertakes to pay the seller when the seller produces the documents stipulated in the LC. Exporters usually do not know foreign importers personally; if they ship goods and draw bills on the importer, they risk heavy loss if the importer refuses to accept or pay. So exporters ask importers to arrange an LC from their bank in the exporter’s favour, and ship against it.' },
      { type: 'h', text: 'The four main parties' },
      { type: 'list', items: [
        'Applicant (opener): the buyer/importer, at whose request the bank opens the LC. (The module heads this “Applicant Bank”, but the applicant is the customer.)',
        'Issuing bank: opens the LC and undertakes to pay the beneficiary on submission of documents as per the LC.',
        'Beneficiary: the seller/exporter in whose favour the LC is opened.',
        'Advising bank: the bank through which the LC is advised to the beneficiary, normally in the seller’s country.'
      ] },
      { type: 'h', text: 'Other parties that may be involved' },
      { type: 'list', items: [
        'Confirming bank: adds its own undertaking to pay, in addition to the issuing bank; needed when the exporter does not know the issuing bank and wants a reputed bank in his own country to confirm.',
        'Negotiating bank: negotiates the documents under the LC.',
        'Paying (nominated) bank: authorised by the issuing bank to pay; it presents the documents to the issuing or reimbursing bank and credits the beneficiary.',
        'Reimbursing bank: where the issuing bank keeps its foreign currency (NOSTRO) account; it honours the negotiating bank’s reimbursement claim.'
      ] },
      { type: 'h', text: 'Documents under an LC' },
      { type: 'list', items: [
        'Financial: bill of exchange, co-accepted draft — the basic document, drawn by the beneficiary strictly as per the LC.',
        'Commercial: invoice, packing list — addressed to the buyer, signed by the seller, with quantity, rate, specification and amount.',
        'Shipping: bill of lading, airway bill, lorry/truck receipt, railway receipt — a document of title and proof of dispatch.',
        'Official: licence, certificate of origin, inspection or health certificate, as the LC specifies.',
        'Insurance: policy or certificate (not a cover note), for the amount and risks the LC specifies, signed by the insurer.'
      ] },
      { type: 'example', text: 'An Indian textile exporter ships to a buyer in Germany. The German buyer (applicant) asks its bank (issuing bank) to open an LC in favour of the exporter (beneficiary); a bank in Mumbai (advising bank) passes it on. The exporter ships, presents the bill of exchange, invoice, bill of lading, certificate of origin and insurance certificate, and is paid against those documents.' }
    ]
  },
  {
    id: 'drafting-01-t10', title: 'Types of letters of credit and why they help',
    key: 'LCs are documentary or clean, fixed or revolving, revocable or irrevocable, confirmed or unconfirmed, with or without recourse, transferable, back-to-back, red/green clause, and instalment credits; an irrevocable confirmed LC gives the beneficiary absolute security.',
    body: [
      { type: 'list', items: [
        'Documentary vs clean: documentary if payment is conditional on documents of title such as a bill of lading; clean if there is no such clause.',
        'Fixed vs revolving: fixed credit sets the amount up to which bills may be drawn within a time and ends when exhausted; revolving credit sets the amount that may be outstanding at a time and reinstates automatically as the importer pays, without renewal within the period.',
        'Revocable vs irrevocable: under a revocable LC the opening bank may cancel or modify at any moment without notice to the beneficiary; an irrevocable LC is a definite undertaking that cannot be cancelled or amended without the consent of the interested parties (beneficiary and negotiating bank).',
        'Confirmed vs unconfirmed: when the advising bank adds its confirmation to an irrevocable LC at the opening bank’s request, it becomes the confirming bank with liability like the issuing bank; the LC is “irrevocable and confirmed” and gives absolute security. Without confirmation the advising bank has no such obligation.',
        '“With” and “without recourse”: with recourse, the bank holding the bill can recover from the drawer if the drawee fails to pay; without recourse, the issuing bank has no recourse to the exporter, and liability ends once the bill is negotiated.',
        'Transferable: lets an intermediary beneficiary transfer the credit to the actual supplier.',
        'Back-to-back: on the security of a non-transferable LC received, the beneficiary has a new LC opened in favour of another (say a local supplier), on identical terms except a lower amount and earlier validity.',
        'Red clause / green clause: a red clause (printed in red ink) authorises the advising/negotiating bank to grant packing-credit advances to the beneficiary up to a limit, recovered when documents are negotiated; a green clause extends this to advances for warehousing the goods.',
        'Instalment credit: issued for the full value but requiring part-shipments of set quantities within set periods; credit is not available for a missed shipment and those after it unless the LC permits.'
      ] },
      { type: 'h', text: 'Advantages to exporter and importer' },
      { type: 'list', items: [
        'Enables trade between parties who do not know each other and are in different countries.',
        'The beneficiary is assured of payment as long as it complies with the LC terms.',
        'The credit risk is borne by the issuing bank, not the applicant.',
        'Speeds up receivables and reduces collection time.',
        'Removes the beneficiary’s exchange risk when the LC is in the seller’s currency.',
        'The exporter can obtain bank advances against the LC to procure or manufacture the goods.',
        'The buyer is enabled to import, and is assured that bills are honoured only when they strictly match the LC and the documents are duly submitted.'
      ] },
      { type: 'example', text: 'A trading house in Dubai receives a non-transferable LC from a buyer in Kenya for ₹1 crore. It asks its bank to open a back-to-back LC for ₹90 lakh in favour of the Indian manufacturer, valid a month earlier, so the manufacturer is paid before the trading house must present documents under the original LC.' }
    ]
  },
  {
    id: 'drafting-01-t11', title: 'Specimen letter of credit and form of demand',
    key: 'A standby LC is drafted as the issuing bank’s unconditional, irrevocable undertaking: definitions, terms (face value, partial drawings, pay on demand without demur, automatic reinstatement), term and expiry, payments, delivery of demand, governing law and jurisdiction; the beneficiary draws by a written Form of Demand.',
    body: [
      { type: 'p', text: 'The specimen in the module is an irrevocable, revolving, standby letter of credit used to secure payments under a commercial agreement. Its architecture is worth learning, because almost every bank undertaking follows it: parties and face value, definitions, the bank’s undertakings, term and expiry, payment mechanics, how demands are made, and the governing law and jurisdiction. Grey, underlined lines are the operative sentences you must be able to write; fill-in fields are not tested.' },
      { type: 'draft', title: 'Irrevocable revolving standby letter of credit', lines: [
        "^IRREVOCABLE REVOLVING STANDBY LETTER OF CREDIT No. {{number}}",
        ">Date: {{date}}",
        "To,",
        "{{Name of the Beneficiary}}",
        "{{Address}}",
        "[[At the request of {{Name and address of the Applicant}} (the “Applicant”), we, {{Name and address of the Issuing Bank}} (the “Issuing Bank”), hereby issue this irrevocable, revolving, standby Letter of Credit in favour of {{Name and address of the Beneficiary}} (the “Beneficiary”) for {{amount}} (the “Face Value”), covering amounts owed to the Beneficiary under the Agreement, on the following terms and conditions:]]",
        "1. Definitions",
        "~“Agreement” means the agreement titled {{title}} dated {{date}} between the Beneficiary and the Applicant, including their successors and permitted assigns.",
        "~“Banking Day” means a day on which commercial banks are open for general business in {{city}}.",
        "~[[“Demand” means a demand for payment under this Letter of Credit in the form set out in the Schedule, duly supported by the documents prescribed in Clause 5.]]",
        "2. Terms and Conditions",
        "~(a) [[The Issuing Bank unconditionally and irrevocably undertakes to the Beneficiary that this Letter of Credit shall cover the Face Value.]]",
        "~(b) [[This Letter of Credit shall also cover requests for partial payment and multiple drawings.]]",
        "~(c) [[On the day of receipt of a Demand, the Issuing Bank shall honour the claim without demur and pay the Beneficiary the amount requested in that Demand.]]",
        "~(d) [[Following any payment pursuant to a Demand, the Issuing Bank shall automatically and immediately reinstate the value of this Letter of Credit by the amount paid, so as to restore it to the Face Value, and shall notify the Beneficiary accordingly.]]",
        "~(e) This Letter of Credit is available for negotiation directly with the Issuing Bank or through the Beneficiary’s banker, without recourse to the Applicant.",
        "~(f) [[If payment pursuant to any Demand is not made at sight, interest at the {{Bank}} Base Rate plus 6.25% per annum shall be payable from the date of the Demand until the date of actual payment.]]",
        "~(g) [[This Letter of Credit shall not be discharged by any change in the constitution of the Issuing Bank, the Beneficiary or the Applicant, or in the applicable laws of India.]]",
        "~(h) All charges for opening, renewal, reinstatement, amendment and negotiation shall be borne by the Applicant; non-payment of such charges shall not affect the obligations of the Issuing Bank.",
        "~(i) [[If, at least {{number}} days before expiry, the Applicant fails to replace or renew this Letter of Credit, the Beneficiary shall be entitled to draw down its full value as security for amounts payable by the Applicant.]]",
        "~(j) [[The Issuing Bank undertakes not to amend any term of this Letter of Credit during its validity without the prior written consent of the Beneficiary.]]",
        "~(k) Payment shall be made immediately on presentation of a copy of any invoice, provisional invoice, debit note, statement of claim or demand letter within the validity period.",
        "3. Term, Extension and Expiry",
        "~[[This Letter of Credit is issued for an initial term of {{number}} calendar months and shall be renewed not later than {{number}} days before its expiry.]] [[On expiry, the obligations of the Issuing Bank shall cease, save in respect of any Demand validly presented on or before the Expiry Date that remains unpaid.]]",
        "4. Payments",
        "~[[All payments shall be made for full value in immediately available funds, without set-off, withholding or deduction, on the day of receipt of a Demand, through RTGS or telegraphic transfer.]]",
        "5. Delivery of Demand and Supporting Documents",
        "~[[Each Demand shall be in writing and received by the Issuing Bank at {{address}}; electronic communication bearing an electronic signature shall be treated as writing. Each Demand shall be supported by a copy of the invoice and/or debit note issued under the Agreement.]]",
        "6. Governing Law",
        "~[[This Letter of Credit shall be governed by and construed in accordance with the laws of India.]]",
        "7. Jurisdiction",
        "~[[The courts and tribunals at {{place}} shall have exclusive jurisdiction.]]",
        ">Yours faithfully,",
        ">For {{Name of the Issuing Bank}}",
        ">({{Authorised Signatory}})"
      ] },
      { type: 'draft', title: 'Form of demand under the letter of credit', lines: [
        "^SCHEDULE: FORM OF DEMAND",
        ">Date: {{date}}",
        "To,",
        "{{Name and address of the Issuing Bank}}",
        "Subject: Irrevocable Revolving Standby Letter of Credit No. {{number}} issued in favour of {{Beneficiary}} (the “Letter of Credit”)",
        "Sir/Madam,",
        "[[We refer to the above Letter of Credit. Terms defined in the Letter of Credit shall have the same meaning when used in this Demand.]]",
        "~1. [[We certify that the sum of ₹{{amount}} is due to us under the Agreement as on {{date}} against Invoice No. {{number}} dated {{date}} and/or Debit Note No. {{number}} dated {{date}}. We accordingly demand payment of ₹{{amount}} together with interest as provided in the Letter of Credit.]]",
        "~2. [[All documents prescribed under the Letter of Credit are enclosed.]]",
        "~3. Payment may be made to the following account: Account name {{account name}}, Account No. {{number}}, {{Bank and branch}}, IFSC {{IFSC}}.",
        "~4. [[The date of this Demand is not later than the Expiry Date.]]",
        ">Yours faithfully,",
        ">For {{Name of the Beneficiary}}",
        ">({{Authorised Signatory}})"
      ] },
      { type: 'p', text: 'The module’s note: the terms, conditions, details and coverage of an LC must be prepared diligently, considering all requirements, and may differ case to case. The clauses that carry the security are the unconditional undertaking, payment without demur, reinstatement, no discharge on change of constitution, and draw-down if not renewed.' }
    ]
  },
  {
    id: 'drafting-01-t12', title: 'Bank guarantee and performance guarantee',
    key: 'A bank guarantee is a non-fund-based facility: a tripartite arrangement (bank, beneficiary, applicant) where the bank undertakes to pay a specified amount if the applicant defaults on a financial obligation (financial guarantee) or on performing a task (performance guarantee, e.g. bid bonds, retention money).',
    body: [
      { type: 'p', text: 'A bank guarantee is a non-fund-based facility that borrowers ask for: the bank does not lend money up front, it undertakes to pay if needed. It ensures that the debtor’s liabilities will be met if he fails to fulfil his contractual obligations. It involves three parties: the bank, the beneficiary and the applicant who seeks the guarantee. The bank’s undertaking assures the beneficiary that it will pay the specified amount on the applicant’s default in a “financial” or “performance” obligation.' },
      { type: 'h', text: 'Two types' },
      { type: 'list', items: [
        'Financial guarantee: the bank guarantees that the applicant will meet a financial obligation, and pays if he fails — e.g. revenue dues, taxes and duties, disputed liabilities in pending litigation, credit enhancement, repayment of financial securities.',
        'Performance guarantee: issued for honouring a particular task and completing it in the agreed manner — e.g. bid bonds, retention money guarantees.'
      ] },
      { type: 'p', text: 'LC vs performance guarantee (a favourite exam question): an LC is a payment mechanism — the bank pays the seller when conforming documents are presented, in the normal course of the trade. A performance guarantee is a security — the bank pays the beneficiary only if the applicant fails to perform. The LC is meant to be drawn; the guarantee is meant not to be drawn.' },
      { type: 'draft', title: 'Specimen contract performance bank guarantee', lines: [
        "^CONTRACT PERFORMANCE BANK GUARANTEE",
        "Bank Guarantee No. and date: {{number and date}}",
        "Amount of Guarantee: ₹{{amount}}",
        "To,",
        "{{Name and address of the authority to which the guarantee is addressed}}",
        "[[THIS DEED OF GUARANTEE is made on this {{day}} day of {{month, year}} between {{Bank}} (hereinafter called “the Bank”) of the one part and {{Purchaser}} of the other part.]]",
        "[[WHEREAS {{Purchaser}} (hereinafter called “the Purchaser”, which expression shall, unless repugnant to the context, include its successors, administrators and assigns) has awarded to {{Name of the Vendor}} (hereinafter called “the Contractor”, which expression shall include its successors, administrators, executors and assigns) a contract by Purchase Order No. {{number}} dated {{date}} for {{contract sum in figures and words}}, and the Contractor has agreed to furnish a Contract Performance Guarantee for the faithful performance of the entire contract equivalent to {{percentage}} per cent of the basic value of the work under the said Purchase Order;]]",
        "[[NOW, THEREFORE, at the request of the Contractor, we, {{Bank}}, having our registered office at {{address}}, do hereby unconditionally undertake to pay the amount payable under this guarantee without any demur, merely on a demand from the Purchaser stating that the Contractor has committed a breach of the contract.]]",
        "[[Any such demand in writing made on the Bank by the Purchaser shall be conclusive as regards the amount due and payable by the Bank under this guarantee. However, our liability under this guarantee shall be restricted to an amount not exceeding ₹{{amount}}.]]",
        "[[We, the Bank, further agree that this guarantee shall remain in full force and effect until the work order is completely executed. Unless a demand or claim under this guarantee is made on us in writing on or before {{date}}, we shall be discharged from all liability under this guarantee thereafter.]]",
        "[[We, the Bank, undertake not to revoke this guarantee during its currency except with the previous consent of the Purchaser in writing.]]",
        "[[We, the Bank, also agree that this guarantee shall not be discharged by any change in the constitution of the Bank or of the Purchaser.]]",
        "Notwithstanding anything contained herein:",
        "~(i) [[Our liability under this Bank Guarantee shall not exceed ₹{{amount}} (Rupees {{in words}} only).]]",
        "~(ii) [[This Bank Guarantee shall be valid up to {{date}} and shall, at the request of the Purchaser, be extended from time to time and kept valid until completion of the work order.]]",
        "~(iii) [[We are liable to pay the guaranteed amount or any part thereof only if you serve upon us a written claim or demand on or before {{date}}.]]",
        "[[IN WITNESS WHEREOF the Bank, through its authorised officer, has set its hand and stamp on this {{day}} day of {{month, year}} at {{place}}.]]",
        ">For {{Bank}}",
        ">({{Name}})",
        ">{{Designation}} (with Bank stamp)",
        ">{{Official address}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}"
      ] },
      { type: 'p', text: 'The module’s note applies here too: the terms, conditions and coverage must be prepared diligently and may differ case to case. The heart of a performance guarantee is in four sentences: pay on demand without demur, the demand is conclusive, the cap on liability, and the claim period after which the bank is discharged.' }
    ]
  },
  {
    id: 'drafting-01-t13', title: 'Bye-laws',
    key: 'A bye-law is a law made by a local authority or body that applies only in its area; it is “law” under Art.13(3)(a) and “Indian law” under s.3(29) GCA, and under s.22 GCA a power to make bye-laws may be exercised after an Act is passed but they take effect only when the Act commences.',
    body: [
      { type: 'p', text: 'Collins Dictionary defines a bye-law as a law made by a local authority that applies only in its area. Many organisations frame bye-laws for their effective functioning. Bye-laws are legal tools that regulate a particular subject or area to achieve its orderly development. Whether a bye-law is mandatory or directory depends on its subject matter and on the language used in the enactment that empowers it. The power to frame bye-laws generally comes from a legislative enactment that the organisation must comply with.' },
      { type: 'h', text: 'Legal recognition' },
      { type: 'section', name: 'Definition of “law”', text: 'Constitution of India — Art.13(3)(a): “law” includes any Ordinance, order, bye-law, rule, regulation, notification, custom or usage having in the territory of India the force of law.' },
      { type: 'section', name: 'Definition of “Indian law”', text: 'General Clauses Act, 1897 — s.3(29): “Indian law” means any Act, Ordinance, Regulation, rule, order, bye-law or other instrument which, before the commencement of the Constitution, had the force of law in any Province of India or part thereof, or thereafter has the force of law in any Part A State or Part C State, but does not include any Act of the UK Parliament or Order in Council made under it.' },
      { type: 'p', text: 'So a bye-law is law, recognised by the Constitution and by statute.' },
      { type: 'section', name: 'Making of rules or bye-laws between passing and commencement of an Act', text: 'General Clauses Act, 1897 — s.22: where a Central Act or Regulation that is not to come into force immediately confers a power to make rules or bye-laws or issue orders (on its application, establishing a court or office, appointing a judge or officer, or the person, time, place, manner or fees for anything under it), that power may be exercised at any time after the Act is passed; but the rules, bye-laws or orders so made shall not take effect till the Act commences.' },
      { type: 'h', text: 'Examples of bye-laws' },
      { type: 'list', items: [
        'New Delhi Municipal Council Solid Waste Management Bye-Laws, 2017',
        'Bye-laws of the National Stock Exchange of India Limited and of the Bombay Stock Exchange',
        'Bye-laws of a Multi State Cooperative Society',
        'Bye-laws of ICSI Institute of Insolvency Professionals; ICSI Registered Valuers Organisation bye-laws',
        'Bye-laws made by bodies for arbitration proceedings'
      ] },
      { type: 'draft', title: 'Specimen bye-laws of a society', lines: [
        "^BYE-LAWS OF {{NAME OF THE SOCIETY}}",
        "^I. PRELIMINARY",
        "~1. Name: The name of the Society is {{name}} (hereinafter referred to as “the Society”).",
        "~2. Registration and office: [[The Society is registered under the Delhi Cooperative Societies Act, 2003, and its registered office is situated at {{address}}.]]",
        "~3. Amendment: [[These bye-laws shall not be amended except with the approval of the competent authority.]]",
        "^II. DEFINITIONS",
        "~4. (1) In these bye-laws, unless the context otherwise requires: (a) “authorisation for assignment” means an authorisation to undertake an assignment; (b) “certificate of membership” means the certificate of membership granted under these bye-laws; (c) [[“electronic mode” means video conferencing or other audio-visual means, and such other means as may be recognised under the Information Technology Act, 2000;]] (d) “Governing Board” means the Board of the Society; (e) “relative” has the meaning assigned to it in the Income-tax Act, 1961.",
        "~(2) [[Words and expressions used and not defined in these bye-laws shall have the meanings respectively assigned to them in the Delhi Cooperative Societies Act, 2003.]]",
        "^III. OBJECTS",
        "~5. The objects of the Society are: (1) to produce and provide safe and healthy food; (2) to develop an ecosystem that helps identify adulterated food; (3) [[to carry on such functions as the Board may decide for the purposes of (1) and (2).]] [[The Society shall not carry on any function other than those specified, or which is inconsistent with the discharge of its functions.]]",
        "^IV. DUTIES OF THE SOCIETY",
        "~6. (1) [[The Society shall maintain high ethical and professional standards in the regulation of its members.]] (2) The Society shall: (a) ensure compliance with statutory enactments; (b) employ fair, reasonable, just and non-discriminatory practices for the enrolment and regulation of its members; and (c) be accountable to the Board in relation to all bye-laws and directions issued to its members.",
        "^V. COMMITTEES",
        "~7. (1) The Board may constitute an Advisory Committee of members to advise it on matters pertaining to the objects of the Society. (2) [[The Board shall constitute a Finance Committee of not less than ten members of the Society.]] (3) [[The Board shall constitute a Disciplinary Committee of not less than ten members of the Society.]] (4) The Committees shall meet at such places and times as the Board may provide.",
        "^VI. MEMBERSHIP",
        "~8. Eligibility for enrolment: [[An individual may be enrolled as a member on payment of an enrolment fee of ₹10,000.]]",
        "~9. Membership fee: The Society may require members to pay a fixed sum as annual membership fee.",
        "~10. Surrender of membership: (1) A member who wishes to surrender membership may apply to the Society. (2) [[Upon acceptance, and on completion of thirty days from the date of acceptance, the member’s name shall be struck off the registers of the Society and the Board shall be informed.]]",
        "^VII. DISCIPLINARY PROCEEDINGS",
        "~11. Initiation: [[The Disciplinary Committee may initiate disciplinary proceedings against a member by issuing a show cause notice (a) on a reference made by the Board; (b) on directions of the Board or of any court of law; or (c) suo motu, on any information received by it.]]",
        "~12. Expulsion: [[A member shall stand expelled (a) on expiry of thirty days from the order of the Disciplinary Committee, unless the order is set aside or stayed by a competent court; (b) on non-payment of the membership fee despite not less than two notices in writing; (c) on cancellation of membership by the Board; or (d) on the order of any court of law.]]"
      ] }
    ]
  },
  {
    id: 'drafting-01-t14', title: 'Show cause notice (SCN)',
    key: 'An SCN summarises the alleged matter and gives the other party a chance to explain before any adverse order — natural justice, audi alteram partem; it must be written, dated, name the issuer, state brief facts, the specific law violated and charges, the proposed action, a reasonable time to reply, and the mode of representation.',
    body: [
      { type: 'p', text: 'A show cause notice is a document delivered to another party asking it to represent its side of a matter. It summarises the alleged matter and gives the other party an occasion to explain itself. Courts, government, quasi-judicial authorities, employers and others issue SCNs for many reasons.' },
      { type: 'p', text: 'Authorities prefer the SCN because it observes the principle of natural justice, audi alteram partem (“hear the other side”): no one should be condemned unheard. Before an order prejudicial to a person is passed, he must be told the charges against him and given an opportunity to explain. The SCN gives the receiver a chance to counter a potentially harmful claim. It may take any form, depending on the information and explanation being called for.' },
      { type: 'h', text: 'Essentials of a show cause notice' },
      { type: 'list', items: [
        'The name of the issuer.',
        'Issued in writing.',
        'Written in clear language, to avoid ambiguity.',
        'Correct and brief facts.',
        'Where a law is violated, the provision specifically mentioned.',
        'Charges levelled specifically; they should not be vague or contradict the information in the SCN. (The module’s text drops the “not”.)',
        'The proposed action — penalty, legal action, suspension etc.',
        'The time limit for the receiver, and it should be adequate unless a law prescribes otherwise.',
        'References and annexures, wherever required.',
        'The mode of representation — in person, or a meeting online or face to face.',
        'The address of the authority.',
        'The date.'
      ] },
      { type: 'draft', title: 'Specimen show cause notice (Government inspection)', lines: [
        "^GOVERNMENT OF INDIA",
        "^MINISTRY OF {{MINISTRY}}",
        "^{{Office address}}",
        "^Tel.: {{telephone}} | E-mail: {{e-mail}}",
        "No. {{number}}",
        ">Dated: {{date}}",
        "To,",
        "M/s {{Name of the company}}",
        "{{Registered office address}}",
        "Subject: [[Show cause notice for violation of the provisions of {{Rules}} – reg.]]",
        "Sir/Madam,",
        "[[During the inspection of the registered office of your company conducted by the undersigned on {{date}}, the following violations of Rule {{number}} of the {{Rules}} were observed:]]",
        "~1. {{violation}}",
        "~2. {{violation}}",
        "~3. {{violation}}",
        "[[The above violations constitute an offence punishable under {{penal provision}}.]]",
        "[[You are, therefore, hereby called upon to show cause, within thirty days from the date of issue of this notice, why action should not be initiated against the company and its officers in default under the said provisions.]]",
        "[[If no reply is received within the said period, it shall be presumed that you have nothing to submit, and the matter shall be proceeded with without any further notice.]]",
        ">Yours faithfully,",
        ">({{Name}})",
        ">{{Designation}}"
      ] },
      { type: 'p', text: 'Test the specimen against the essentials: issuer and address, number and date, a specific subject, brief facts (inspection on a date), specific violations, the penal provision, a reply period (30 days), and a closing warning. A stronger draft would also state the proposed action and the mode of representation.' }
    ]
  },
  {
    id: 'drafting-01-t15', title: 'Standing orders',
    key: 'Standing orders define conditions of employment (classification, hours, leave, discipline, termination) under the Industrial Employment (Standing Orders) Act, 1946, for establishments with 100 or more workmen; the employer submits five copies of draft orders to the Certifying Officer, who invites objections (15 days), certifies, and they take effect 30 days after authenticated copies are sent.',
    body: [
      { type: 'p', text: 'Standing orders define the conditions of recruitment, discharge, disciplinary action, holidays, leave and the like, and go a long way in minimising friction between management and workers in industrial undertakings. The Industrial Employment (Standing Orders) Act, 1946 requires employers in industrial establishments to define conditions of employment clearly by issuing standing orders duly certified. It applies to every industrial establishment where 100 or more workmen are employed, or were employed on any day in the preceding twelve months.' },
      { type: 'p', text: 'The object: once the employer has made the conditions of employment known, he cannot change them to the workers’ detriment or prejudice. Because the conditions are express and written, a prospective worker can accept them and join knowing where he stands. Model standing orders under the Act deal with classification of workmen, holidays, shifts, payment of wages, leave, termination and so on.' },
      { type: 'h', text: 'How standing orders are made and certified' },
      { type: 'list', items: [
        'The employer submits five copies of the draft standing orders to the Certifying Officer.',
        'The draft must conform to the Model Standing Orders, if any, and cover every matter in the Schedule applicable to the establishment.',
        'It is accompanied by a statement of prescribed particulars of the workmen, including the name of their trade union, if any.',
        'The Certifying Officer (or appellate authority) adjudicates on the fairness or reasonableness of the provisions.',
        'The Certifying Officer forwards a copy to the trade union (or the workmen) with a notice inviting objections within 15 days, hears the workmen and the employer, makes any amendments needed, and certifies.',
        'Copies of the certified standing orders go to the employer and the workers’ association within seven days of certification.',
        'The Certifying Officer files a copy in a register in the prescribed form and gives copies to anyone on payment of the fee.',
        'They come into operation 30 days after authenticated copies are sent; if appealed, 7 days after copies of the appellate order are sent.',
        'The certified text is posted prominently in English and in the language of the majority of workmen, on special boards at or near the entrance used by most workmen and in all departments.'
      ] },
      { type: 'h', text: 'Matters a standing order provides for' },
      { type: 'list', items: [
        'Classification of workmen: permanent, temporary, apprentices, probationers, badlis.',
        'How workmen are told the periods and hours of work, holidays, pay-days and wage rates.',
        'Shift working; attendance and late coming.',
        'Leave and holidays: conditions, procedure and the granting authority.',
        'Entry by certain gates and liability to search.',
        'Closing and reopening of sections, temporary stoppages, and the resulting rights and liabilities.',
        'Termination of employment and the notice to be given by either side.',
        'Suspension or dismissal for misconduct, and what acts or omissions are misconduct.',
        'Means of redress for workmen against unfair treatment or wrongful exactions.',
        'Any other matter prescribed under the Act.'
      ] },
      { type: 'draft', title: 'Model standing orders on additional items (extract)', lines: [
        '(1) SERVICE RECORD',
        '~(i) Service card: [[Every industrial establishment shall maintain a service card for each workman in the form appended, recording his particulars with his knowledge, duly attested by an authorised officer with the date.]]',
        '~(ii) Certification of service: [[Every workman shall be entitled to a service certificate specifying the nature of work (designation) and the period of employment, at the time of discharge, termination, retirement or resignation.]]',
        '~(iii) Residential address: [[A workman shall notify his residential address on engagement and promptly communicate any change; if he does not, his last known address shall be treated as his address for any communication.]]',
        '~(iv) Record of age: [[Every workman shall state his exact date of birth on entering service; the employer may ask for a matriculation or school leaving certificate, a certified copy from the register of births, failing which a certificate from a Government Medical Officer not below the rank of Assistant Surgeon at the employer’s cost, or failing that an affidavit before a First Class Magistrate or Oath Commissioner.]] [[The date of birth once entered in the service card is the sole evidence of age for all service matters, including retirement, and recording must be finalised within three months of appointment.]] Where only the year of birth is known, 1st July of that year is taken as the date of birth.',
        '(2) CONFIRMATION: [[The employer shall confirm an eligible workman as per the letter of appointment, issue a letter of confirmation, and enter it in the service card within thirty days of confirmation.]]',
        '(3) AGE OF RETIREMENT: [[Retirement shall be at the age agreed between the employer and the workman, or specified in a binding settlement or award; where there is no agreed age, on completion of 58 years.]]',
        '(4) TRANSFER: [[A workman may be transferred according to exigencies of work, provided his wages, grade, continuity of service and other conditions are not adversely affected,]] he is transferred to a job he is capable of doing, an inter-State transfer is made only with his consent or under his letter of appointment, reasonable notice and joining time are given, and travelling allowance with fifty per cent for incidentals is paid.',
        '(5) MEDICAL AID IN CASE OF ACCIDENTS: [[Where a workman meets with an accident in the course of or arising out of employment, the employer shall, at its expense, arrange immediate medical aid and further treatment if the attending doctor considers it necessary.]]',
        '(6) MEDICAL EXAMINATION: Where recruitment rules require it, the employer shall arrange the medical examination at its expense by a registered medical practitioner.',
        '(7) SECRECY: [[No workman shall take any papers, drawings, documents or other property of the establishment out of the premises without written permission of his immediate superior, nor disclose any information on manufacturing processes, trade secrets or confidential documents to any unauthorised person without the employer’s written permission.]]',
        '(8) EXCLUSIVE SERVICE: [[A workman shall not work against the interest of the establishment or take up any additional employment that may adversely affect the employer’s interest.]]'
      ] }
    ]
  },
  {
    id: 'drafting-01-t16', title: 'Bonds and the bail bond',
    key: 'A bond is a formal document by which a person undertakes to perform a certain act, as security for that act or omission; types include surety, financial-instrument, judicial, guarantee and saving bonds; a bail bond is an accused’s undertaking to appear for trial or forfeit a stated sum. A bond also falls within the term deed.',
    body: [
      { type: 'p', text: 'A bond is a formal document by which a person undertakes to perform a certain act. Bonds come in many types: surety bonds, bonds as financial instruments, judicial bonds, guarantee bonds, saving bonds and so on, and the purpose differs with each. Whatever the type, the purpose of a bond is to secure the act or omission for which it is given; it works as a security.' },
      { type: 'list', items: [
        'Surety bonds: provide security in case an agreed act is not done.',
        'Financial instrument bonds: evidence a debt due by the issuing organisation.',
        'Bail bond: an undertaking by an accused to appear for trial, or to pay the sum stated in it on non-compliance.'
      ] },
      { type: 'p', text: 'A bond is also included within the wide compass of the term “deed” (see the topic on deeds): it is a formal writing by which an obligation binding on a person is created.' },
      { type: 'draft', title: 'Specimen bond and bail bond for attendance before court', lines: [
        '^BOND AND BAIL BOND FOR ATTENDANCE BEFORE COURT',
        '[[I, {{name}}, of {{place}}, having been arrested or detained without warrant by the Officer in charge of {{police station}} police station (or having been brought before the Court of {{court}}), charged with the offence of {{offence}}, and required to give security for my attendance before such Officer or Court,]] [[on condition that I shall attend such Officer or Court on every day on which any investigation or trial is held with regard to such charge,]] [[and in case of my making default herein, I bind myself to forfeit to Government the sum of rupees {{amount}}.]]',
        'Dated this {{day}} day of {{month, year}}.',
        '>(Signature) {{signature}}'
      ] },
      { type: 'p', text: 'The three operative parts of a bail bond are always the same: the facts that make security necessary (arrest or production and the charge), the condition (attendance on every day of investigation or trial), and the penalty (forfeiture of a stated sum to the Government on default).' }
    ]
  }
];

LEARN.drafting['drafting-01'].cases = {
  'cl-01': { title: 'Ramchandra v. Chinnubhai', citation: 'AIR 1945 Mad. 10', text: 'The question was whether an agreement fails because some of its details were left unsettled. The court held that where the material terms of an agreement are clear and specific, the omission of certain details that can be worked out by the consent of the parties, or failing that settled by the court, does not invalidate the agreement.\n\nDrafting lesson: the draftsman must study the essentials and legality of agreements under ss.2 to 30 of the Indian Contract Act, 1872 and must not introduce or leave out anything that would make the agreement void. Material terms must be precise; minor working details can be left to be settled.' },
  'cl-02': { title: 'Tata Cellular v. Union of India', citation: '(1994) 6 SCC 651; with Associated Provincial Picture Houses Ltd v. Wednesbury Corporation, (1948) 1 KB 223 and Om Kumar v. Union of India, (2001) 2 SCC 386', text: 'The Supreme Court considered how far courts may review the terms and award of a government tender. It observed that the terms of an invitation to tender are in the realm of contract and are not open to judicial scrutiny in the ordinary course. The decision to accept a tender or award a contract is normally reached through negotiation across several tiers, and is often made qualitatively by experts.\n\nAs laid down in Tata Cellular and the New Horizons case, tender conditions cannot ordinarily be subjected to judicial scrutiny. But if the conditions are so arbitrary that no procedure is prescribed for evaluating the standards, or they fail the Wednesbury principle of unreasonableness (Associated Provincial Picture Houses v. Wednesbury Corporation, followed and explained in Om Kumar v. Union of India), they are deemed irrational and, as a necessary corollary, arbitrary, and are liable to be invalidated under Article 14 of the Constitution.\n\nDrafting lesson: the tender-issuing authority may set its own terms, but they must comply with statute and regulation and must not be unreasonable or arbitrary.' }
};

/* ───────────── Chapter 2 · General Principles of Drafting ───────────── */
LEARN.drafting['drafting-02'] = [
  {
    id: 'drafting-02-t01', title: 'Why a company executive needs drafting skills',
    key: 'A company executes documents with clients, banks, institutions and employees, so its executives need drafting and conveyancing knowledge for three reasons: obtaining legal consultations, carrying out documentation departmentally, and interpreting documents.',
    body: [
      { type: 'p', text: 'A company enters into many kinds of agreements and executes many documents in favour of clients, banks, financial institutions, employees and other constituents. That is why knowledge of drafting and conveyancing matters for its executives, and the module gives three specific reasons.' },
      { type: 'list', items: [
        'For obtaining legal consultations.',
        'For carrying out documentation departmentally.',
        'For interpreting documents.'
      ] },
      { type: 'h', text: 'Legal consultations' },
      { type: 'p', text: 'An executive who understands drafting interacts better with lawyers. He can explain what must go into the document, help decide its coverage and lay down the rights and obligations of the parties. Advance knowledge improves communication, draws out more information, leads to workable solutions and makes it easier to settle the draft, engross it and execute it.' },
      { type: 'h', text: 'Departmental documentation' },
      { type: 'p', text: 'Many documents are prepared in-house. An executive who knows all the facts and can judge the relevance and importance of each aspect can produce a better document than an outsider working from a brief.' },
      { type: 'h', text: 'Interpretation' },
      { type: 'p', text: 'Executives must study and interpret many documents. India has no legislation on conveyancing, so knowledge of the important rules of interpretation becomes essential: to put the right language into documents, give the right meaning to words and phrases, and carry the will and intention of the parties into the text.' },
      { type: 'example', text: 'Before meeting the company’s lawyer on a warehouse lease, the CS lists the points the company needs: lock-in period, escalation, who pays property tax, fit-out rights, and exit on six months’ notice. The lawyer drafts faster and the first draft needs fewer rounds, because the brief was clear.' }
    ]
  },
  {
    id: 'drafting-02-t02', title: 'What drafting is',
    key: 'Drafting is preparing legal documents; Stanley Robinson calls it “the synthesis of law and fact in a language form”. It works on two planes, conceptual and verbal — first thinking, then composing — and needs a grasp of the nexus between law, facts and language.',
    body: [
      { type: 'p', text: 'In the legal sense, drafting means preparing legal documents such as agreements, contracts and deeds. Stanley Robinson (Drafting: Its Application to Conveyancing and Commercial Documents, 1980) defines it as the synthesis of law and fact in a language form. That is the essence of the process.' },
      { type: 'p', text: 'Put another way, legal drafting is the crystallisation and expression, in definitive form, of a legal right, privilege, function, duty or status. It covers the preparation of constitutions, statutes, regulations, ordinances, contracts, wills, conveyances, indentures, trusts and leases.' },
      { type: 'h', text: 'Two planes' },
      { type: 'p', text: 'Drafting operates on two planes: the conceptual and the verbal. Besides finding the right words, the draftsman must find the right concepts. So drafting is first thinking and second composing.' },
      { type: 'p', text: 'A proper understanding of drafting needs the nexus between law, facts and language. The draftsman must know the facts and the law well enough to put the facts in a systematic sequence that correctly presents the legal status, privileges, rights and duties of the parties; obligations arising from mutual understanding, customs, social norms or business conventions; terms and conditions; breaches and remedies — all in a self-contained, self-explanatory form without patent or latent ambiguity.' },
      { type: 'p', text: 'Collecting, consolidating and co-ordinating these facts into a document takes serious thought followed by prompt action. The result must carry a legal meaning that, when a court interprets it, yields the same sense and intention with which the parties prepared, adopted and signed it.' },
      { type: 'example', text: 'True or false: good drafting is needed only for agreements and contracts. False — drafting is needed across business documentation and all kinds of legal documents, from board resolutions to notices to bye-laws.' }
    ]
  },
  {
    id: 'drafting-02-t03', title: 'Conveyancing and “conveyance”',
    key: 'Conveyancing is technically the art of drafting deeds by which land or an interest in land is transferred, but it is commonly taken to include commercial documents; a conveyance is any instrument transferring property inter vivos (s.2(10) Stamp Act). India has no law on conveyancing; its forms follow English forms.',
    body: [
      { type: 'p', text: 'Technically, conveyancing is the art of drafting deeds and documents by which land or an interest in land (immovable property) is transferred from one person to another. In common usage it also includes drafting commercial and other documents.' },
      { type: 'p', text: 'Mitra’s Legal and Commercial Dictionary defines “conveyance” as the action of conveyancing, a means of conveying, an instrument by which title to property is transferred, and even a means of transport or vehicle.' },
      { type: 'section', name: 'Definition of “conveyance”', text: 'Law of Property Act, 1925 (England) — s.205: “conveyance” includes mortgage, charge, lease, assent, vesting declaration, vesting instrument, disclaimer, release and every other assurance of property or of any interest therein by any instrument, except a will.' },
      { type: 'section', name: 'Definition of “conveyance”', text: 'Indian Stamp Act, 1899 — s.2(10): “conveyance” includes a conveyance on sale and every instrument by which property, whether movable or immovable, is transferred inter vivos and which is not otherwise specifically provided for by Schedule I.' },
      { type: 'p', text: 'Section 5 of the Transfer of Property Act, 1882 also uses “conveyance” in this wider sense. So a conveyance is the transfer of any property, movable or immovable, from one person to another, as permitted by custom, convention and law. A deed of transfer is a conveyance deed.' },
      { type: 'p', text: 'Under the Transfer of Property Act, transfer may be by sale, lease, gift, exchange, or by will. Acquisition by inheritance is not a transfer in the strict legal sense.' },
      { type: 'p', text: 'Two points to remember: forms of conveyancing in India are based on present English forms, and no legislation on the law of conveyancing has ever been passed in India.' },
      { type: 'example', text: 'What is conveyed in conveyancing? Rights and interest in property, passed by one person to another through the document.' }
    ]
  },
  {
    id: 'drafting-02-t04', title: 'Drafting vs conveyancing, and “documentation”',
    key: 'Drafting and conveyancing are related but not interchangeable: conveyancing stresses documents transferring property, while drafting means preparing any document; Indian businesses and banks now use “documentation” for the whole activity, including finalisation and execution.',
    body: [
      { type: 'p', text: 'The two terms convey a similar idea but are not interchangeable. Conveyancing concentrates on documents concerned with transfer of property from one person to another. Drafting has a general meaning: the preparation of any document. “Document” here includes documents of transfer and every other document within s.3(18) of the General Clauses Act.' },
      { type: 'p', text: 'What counts as a document depends on who is using it. For a banker it means loan agreements, mortgage deeds, charges, pledges and guarantees. For a trader, a “document of title to goods” has a statutory meaning.' },
      { type: 'section', name: 'Definition of “document of title to goods”', text: 'Sale of Goods Act, 1930 — s.2(4): “document of title to goods” includes a bill of lading, dock-warrant, warehouse-keeper’s certificate, wharfinger’s certificate, railway receipt, multimodal transport document, warrant or order for the delivery of goods, and any other document used in the ordinary course of business as proof of the possession or control of goods, or authorising the possessor to transfer or receive the goods it represents, by endorsement or delivery.' },
      { type: 'p', text: 'Add the Companies Act definition (s.2(36): summons, notice, requisition, order, declaration, form and register, on paper or electronic) and it is clear that drafting covers every type of business document.' },
      { type: 'h', text: 'Documentation' },
      { type: 'p', text: 'In India, commercial houses, banks and financial institutions use the word “documentation” in place of “drafting and conveyancing”. Documentation is the whole activity of preparing documents, including finalising and executing them.' },
      { type: 'example', text: 'Do drafting and conveyancing both create documents? Yes — both produce documents, but the purpose differs: conveyancing transfers property; drafting may serve any purpose, from a contract to a circular.' }
    ]
  },
  {
    id: 'drafting-02-t05', title: 'Conveyance vs contract',
    key: 'A contract remains to be performed and specific performance can be sought; a conveyance passes title. A contract to sell or mortgage does not transfer any interest, but the completed (and, where required, registered) deed does — and is governed by the Transfer of Property Act rather than the Contract Act.',
    body: [
      { type: 'p', text: 'Before studying the requirements of a deed of transfer, separate conveyance from contract. A conveyance is not a contract.' },
      { type: 'list', items: [
        'A contract remains to be performed, and its specific performance may be sought. A conveyance passes the title to property to another person.',
        'A conveyance does not create a right of action; it alters the ownership of an existing right.',
        'Contracts are governed by the Indian Contract Act, 1872; transfers of immovable property by the Transfer of Property Act, 1882.',
        'A mere contract to mortgage or sell does not transfer any interest in the property; the deed of mortgage or sale operates as the conveyance of that interest.',
        'Once the document transferring immovable property is completed and registered as the law requires, the transaction becomes a conveyance, governed by the Transfer of Property Act.'
      ] },
      { type: 'p', text: 'Some transactions are both. A lease creates obligations (rent, repairs, use) and at the same time transfers possession of the property from lessor to lessee.' },
      { type: 'example', text: 'Asha signs an agreement to sell her flat to Ravi for ₹80 lakh, completion in 90 days. Ravi has a contract: if Asha backs out, he can sue for specific performance. Only when the sale deed is executed and registered does title pass — that deed is the conveyance.' }
    ]
  },
  {
    id: 'drafting-02-t06', title: 'General principles: facts, law and authority first',
    key: 'The draftsman first ascertains the parties’ names, descriptions and addresses, all necessary particulars and the parties’ intentions; then checks the intentions can be carried out without breaking any law (including, for a company, its memorandum and who is authorised to execute); and follows accepted forms, logical order, precise language intelligible to laymen.',
    body: [
      { type: 'p', text: 'Drafting is a skilled job. In the first instance the draftsman must ascertain the names, descriptions and addresses of the parties, obtain particulars of every matter that must form part of the instrument, and note any special directions or stipulations to be incorporated. His duty is to express the intention of the parties clearly and concisely in technical language, so he must first form a clear idea of what those intentions are.' },
      { type: 'p', text: 'Having digested the facts, he considers whether the intentions can be given effect without offending any law. So he reads the introductory note or, time permitting, the literature on the subject, and notes the legal requirements the instrument must meet. Validity cannot be ignored, and facts that should be disclosed cannot be suppressed. Nothing is to be omitted or admitted at random. Knowledge of the general law and of any special enactments that apply is essential.' },
      { type: 'h', text: 'When a company is a party' },
      { type: 'list', items: [
        'Check that the company has power under its memorandum to enter into the transaction — a company can do only what its memorandum authorises.',
        'A company, being a legal entity, acts only through authorised agents, so the deed should be executed by a person authorised by a board resolution or by power of attorney.'
      ] },
      { type: 'h', text: 'Form and language (Piesse and Gilchrist Smith, The Elements of Drafting)' },
      { type: 'list', items: [
        'Follow the format in vogue in the business community or in ordinary legal transactions; any change of form should still use juridical and technical language.',
        'Generally avoid statements of negatives.',
        'Keep the order of the draft strictly logical.',
        'Make legal language as precise and accurate as possible.',
        'Make the draft readily intelligible to laymen.',
        'Keep an eye on the rules of interpretation and case law on particular words, and choose phraseology to fit them.',
        'Support the document with the schedules, enclosures or annexures it refers to.'
      ] },
      { type: 'example', text: 'Before drafting a deed for XYZ Ltd to buy land, the CS checks the object clause covers acquiring property, obtains a board resolution authorising a named director to sign, and confirms any approvals needed under the Companies Act. A deed signed by an unauthorised officer is open to challenge.' }
    ]
  },
  {
    id: 'drafting-02-t07', title: 'Fowler’s five rules and the drafting process',
    key: 'Fowler: be direct, simple, brief, vigorous and lucid — prefer the familiar word to the far-fetched, the concrete to the abstract, the single word to the circumlocution, the short to the long, the Saxon to the Roman; then conceive the whole design first (Davidson), make a skeleton draft and self-appraise, take special care with title documents, and get experts to vet reusable forms.',
    body: [
      { type: 'p', text: 'Fowler: anyone who wishes to become a good writer should endeavour, before he allows himself to be tempted by more showy qualities, to be direct, simple, brief, vigorous and lucid. In vocabulary this becomes five rules.' },
      { type: 'list', items: [
        'Prefer the familiar word to the far-fetched — familiar words are readily understood.',
        'Prefer the concrete word to the abstract — concrete words make the meaning clear and precise.',
        'Prefer the single word to the circumlocution — a single word gives direct meaning without adverbs and adjectives.',
        'Prefer the short word to the long — it is easily grasped.',
        'Prefer the Saxon word to the Roman — Roman (Latin-derived) words can make it harder for an ordinary person to get the sense.'
      ] },
      { type: 'h', text: 'Sketch the scheme first (Davidson)' },
      { type: 'p', text: 'Davidson, a celebrated authority on conveyancing, says the first rule is that the whole design of the draft must be conceived before it is begun. Without a settled design the draft will be confused and incoherent: things will be done that ought not to be, and things left undone that ought to be, and the draftsman will be puzzled at every step because he does not know his own object.' },
      { type: 'h', text: 'Skeleton draft and self-appraisal' },
      { type: 'p', text: 'Once the scheme is conceived, the draftsman notes briefly the points he will incorporate — a “skeleton draft” — and fills it in as he proceeds. When the draft is ready he appraises it against the facts, the applicable law, logical presentation, simple language intelligible to a layman, avoidance of repetition and conceivable misinterpretation, elimination of ambiguity, and Fowler’s rules.' },
      { type: 'h', text: 'Special attention and expert opinion' },
      { type: 'list', items: [
        'Make sure contractual obligations are not contrary to law.',
        'Where immovable property is transferred, ensure the transferor’s perfect title by investigation and searches through competent lawyers at the Registrar of Assurances, local authorities and the Registrar of Companies (if the vendor is a company).',
        'Plan and recite the permissions needed under the Income-tax Act, land ceiling laws, the Companies Act, the lessor’s consent for leasehold land, and other Central, State or personal laws.',
        'A draft prepared for the first time, to be reused with modifications, should be vetted by experts for suitability and legal fitness.'
      ] },
      { type: 'example', text: 'Fowler in practice: “in the event that” → “if”; “prior to” → “before”; “make payment of” → “pay”; “the commencement of” → “the start of”.' }
    ]
  },
  {
    id: 'drafting-02-t08', title: 'Principles to keep in mind, and do’s and don’ts',
    key: 'Documents should be self-explanatory, clear to anyone competent and intelligible to a layman; avoid random omissions and negatives, use juridical language, numbered self-explanatory paragraphs, schedules and the active voice. Don’ts: same-sounding words (employer/employee), “less than/more than” (use “not exceeding”), bare “either” (say “either or both”).',
    body: [
      { type: 'h', text: 'Ten principles to bear in mind' },
      { type: 'list', items: [
        'Documents should be self-explanatory as far as possible.',
        'Begin by being sure you know what you mean to say.',
        'A well-drafted document is clear to anyone with competent knowledge of the subject.',
        'The draft must be readily intelligible to a layman.',
        'Avoid imperfection from saying too much or too little, ambiguity, or failing to provide for circumstances the draftsman never contemplated.',
        'Nothing is to be omitted or admitted at random; negative statements should generally be avoided.',
        'Use juridical language.',
        'Divide the text into self-explanatory paragraphs, marked with numbers or letters for clauses and sub-clauses.',
        'Use schedules for supplementary matter that forms part of the document — clearly and conveniently, not in the body.',
        'Prefer the active voice unless the passive makes the meaning clearer (Sir Roland Burrows, Interpretation of Documents).'
      ] },
      { type: 'h', text: 'Do’s' },
      { type: 'list', items: [
        'Reduce a group of words to a single word; use a simple verb for a group of words.',
        'Avoid roundabout construction and unnecessary repetition.',
        'Write shorter sentences; express ideas in fewer words.',
        'Prefer the active voice; choose the right word and know exactly what it means.',
        'Put yourself in the reader’s place and check the content, interpretation and sense.'
      ] },
      { type: 'h', text: 'Don’ts' },
      { type: 'list', items: [
        'Avoid words of the same sound, such as “Employer” and “Employee”.',
        'When clauses are numbered, refer to them by a single number (“in clause 2 above”).',
        'Use negatives in successive phrases very carefully.',
        'Avoid “less than” or “more than”; use “not exceeding”.',
        'Where two events may each happen without the other and also together, “either” is not enough: write “either or both”.'
      ] },
      { type: 'p', text: 'Typing slips to watch for: “and”/“or”, “any”/“my”, “know”/“now”, “appointed”/“applied”, and present/past tense.' },
      { type: 'example', text: 'Weak: “The lessee shall not keep more than two vehicles.” Better: “The Lessee may park vehicles not exceeding two in number.”' }
    ]
  },
  {
    id: 'drafting-02-t09', title: 'Deeds, documents and kinds of deeds',
    key: 'All deeds are documents but not all documents are deeds: a sealed document that is not delivered (a will, an award, a share certificate, a sealed agreement signed by directors) is not a deed. Corpus Juris Secundum lists kinds of deeds: good, good and sufficient, inclusive, latent, lawful, pretended, voluntary, warranty and special warranty.',
    body: [
      { type: 'p', text: 'A deed is a solemn document: a formal, non-testamentary writing that creates, declares, confirms, assigns, limits or extinguishes a right, title or interest. Norton’s definition requires it to be written on paper, vellum or parchment, sealed and delivered; Halsbury adds that it is delivered as the party’s act and deed. A deed is a present grant, and deeds are signed, sealed and delivered. (See Chapter 1, Deeds.)' },
      { type: 'h', text: 'Document' },
      { type: 'p', text: 'Under s.3(18) GCA a document is any matter expressed or described on any substance by letters, figures or marks, intended or likely to be used to record that matter. Illustrations:' },
      { type: 'list', items: [
        'A writing is a document; so are words printed, lithographed or photographed, a map or plan, an inscription on a metal plate or stone, even a caricature.',
        'A document is a paper or other material thing affording information, proof or evidence of anything.',
        'All deeds are documents, but not all documents are deeds. A document under seal is not a deed if it remains undelivered — e.g. a will, an award, a certificate of admission to a learned society, a share certificate or share warrant to bearer, an agreement signed by directors under the company’s seal, a licence to use a patented article.',
        'Documentary evidence is an important piece of evidence of which courts and tribunals take judicial cognizance.'
      ] },
      { type: 'h', text: 'Kinds of deeds (Corpus Juris Secundum)' },
      { type: 'list', items: [
        'Good deed: conveys a good title, not merely good in form.',
        'Good and sufficient deed: a marketable deed that will pass good title to the land.',
        'Inclusive deed: contains within its boundaries lands excepted from its operation.',
        'Latent deed: kept for twenty years or more in a man’s escritoire or strong box.',
        'Lawful deed: conveys a good or lawful title.',
        'Pretended deed: apparently or prima facie valid.',
        'Voluntary deed: given without valuable consideration, on a “good” consideration such as generosity and affection.',
        'Warranty deed: contains a covenant of warranty.',
        'Special warranty deed: warrants title only against those claiming by, through or under the grantor.'
      ] },
      { type: 'example', text: 'A gift deed of a flat from a father to his daughter, made out of love and affection with no price paid, is a voluntary deed.' }
    ]
  },
  {
    id: 'drafting-02-t10', title: 'Deed pool, deed poll, indenture, cyrographum, escrow',
    key: 'Deed pool: as many copies as parties; deed poll: executed by one party (e.g. power of attorney), clean-cut edge, usually in the first person; indenture: two or more parties, once cut with a wavy edge; cyrographum: the word written across the copies and cut through; escrow: a writing delivered on condition, not a deed until the condition is met — it operates from the date it is last signed.',
    body: [
      { type: 'list', items: [
        'Deed pool: a deed between two or more parties made in as many copies as there are parties, so that each may possess a copy.',
        'Deed poll: a deed made and executed by a single party, e.g. a power of attorney. In olden times it was “polled” — cut level at the top, with a clean-cut edge. Used for powers of attorney, exercising powers of appointment, or setting out an arbitrator’s award; usually drawn in the first person.',
        'Indenture: a deed with two or more parties. It was written in duplicate on one piece of parchment and the parts severed along an indented or wavy edge, making forgery very difficult. The practice has ended; today an indenture simply means a deed between two or more parties, importing an executed contract of conveyance.',
        'Cyrographum: an older type of indenture — the word “Cyrographum” was written between the copies and the parchment cut in a jagged line through the word, so a fraudulent substitute could not be made to fit. Long obsolete, though deeds by more than one party are still called indentures in England.',
        'Deed escrow: a deed signed by one party and delivered to another as an “escrow” is not a perfect deed but a mere writing (scriptum) until signed by all parties and dated when the last party signs; it operates from that date. Escrow means a writing that does not become the deed of the person bound until some condition is performed (Halsbury, 3rd Edn., Vol. II, p.348).'
      ] },
      { type: 'p', text: 'Ties to the rest of the course: Chapter 1 advised drafting agreements as deeds between the parties (indentures) rather than deeds poll, because agreements bind two or more parties.' },
      { type: 'example', text: 'A shareholder signs a share transfer deed and hands it to the company secretary to hold until the buyer pays. Until the condition (payment) is met, it is held in escrow and is not yet an operative deed.' }
    ]
  },
  {
    id: 'drafting-02-t11', title: 'Components of a deed (1): title, date and place, parties',
    key: 'A deed opens with its title in capitals (“THIS DEED OF SALE”), then the place and date of execution (date in words and figures; registration within 4 months, s.23 Registration Act), then full descriptions of parties — transferor first, confirming party next, transferee last — with reference labels in brackets.',
    body: [
      { type: 'p', text: 'Deeds of transfer of property (sale, mortgage, lease, gift) are the most common deeds. A deed is divided into parts, each in simple, intelligible language; a part that does not apply is left out.' },
      { type: 'h', text: '1. Title' },
      { type: 'p', text: 'The deed begins with its correct name in capital letters: “THIS DEED OF SALE”, “THIS DEED OF MORTGAGE”, “THIS DEED OF LEASE”. Where several transactions are covered and no single name fits, write “THIS DEED”. The title signals the nature of the deed, but naming does not control its nature: whether a document is a conveyance depends on the intention of the parties read from its language, and on consideration. If a condition precedent must be performed before title passes, the document is not a conveyance until it is.' },
      { type: 'h', text: '2. Place and date of execution' },
      { type: 'p', text: 'The date of execution follows the title. It matters for limitation, maturity, registration and the passing of title. Strictly, a deed is valid even if undated or bearing an impossible date (30 February), and oral evidence can prove the date, but given its importance treat it as essential. A deed must be presented for registration within 4 months of execution (s.23 Registration Act). If parties sign on different dates, the last date is the date of the deed. Write the date in words and figures to avoid mistakes and forgery. The place determines jurisdiction for registration, remedies and stamp duty, which differs from State to State.' },
      { type: 'h', text: '3. Description of parties' },
      { type: 'list', items: [
        'Describe all proper parties fully to prevent difficulty in identification: name, surname, address, then s/o, w/o, d/o; caste is no longer needed, but profession may help (Company Secretary, Advocate).',
        'Order: transferor first, confirming party next, transferee last.',
        'Companies and societies: name, the Act of incorporation and the registered office.',
        'An idol: through its Poojari or Sewadar.',
        'Minors and persons under disability: through the guardian, stating the guardian’s authority (court order or natural guardianship).',
        'Give each party a label in brackets (“Lessor”, “Lessee”) to avoid repeating full details.'
      ] },
      { type: 'draft', title: 'Opening of a lease deed: individuals as parties', lines: [
        '[[THIS LEASE DEED is made at {{place}} on {{day}}, the {{date}} day of {{month, year}}]]',
        '^BETWEEN',
        '[[Shri {{name}} s/o {{father’s name}}, resident of {{address}} (hereinafter called the ‘Lessor’, which term shall, unless repugnant to the context or meaning thereof, mean and include his heirs, legal representatives and assigns) of the ONE PART;]]',
        '^AND',
        '[[Shri {{name}} s/o {{father’s name}}, resident of {{address}} (hereinafter called the ‘Lessee’, which term shall, unless repugnant to the context or meaning thereof, mean and include his heirs, legal representatives and assigns) of the OTHER PART.]]'
      ] },
      { type: 'draft', title: 'Opening of a lease deed: a company and an LLP as parties', lines: [
        '[[THIS LEASE DEED is made at {{place}} on {{day}}, the {{date}} day of {{month, year}}]]',
        '^BETWEEN',
        '[[{{Company name}} Limited, a public limited company incorporated under the Companies Act, 2013, having its registered office at {{address}}, represented through {{name}}, Company Secretary (which term or expression shall, unless repugnant to the context or meaning thereof, be deemed to include its successors and permitted assigns), hereinafter referred to as “{{short name}}”, of the FIRST PART;]]',
        '^AND',
        '[[{{LLP name}} LLP, a limited liability partnership formed under the Limited Liability Partnership Act, 2008, having its office at {{address}}, represented through {{name}}, Managing Partner (which term or expression shall, unless repugnant to the context or meaning thereof, be deemed to include its successors and permitted assigns), hereinafter referred to as “{{short name}}”, of the SECOND PART.]]'
      ] }
    ]
  },
  {
    id: 'drafting-02-t12', title: 'Components of a deed (2): recitals, testatum, consideration, receipt, operative clause',
    key: 'Recitals (“WHEREAS”) tell the short story of the property — narrative recitals of title in chronological order, then introductory recitals of the motive — and can operate as estoppel (Ram Charan v. Girija Nandini); the testatum (“NOW THIS DEED WITNESSES”) states consideration and its receipt; then come the operative words.',
    body: [
      { type: 'h', text: '4. Recitals' },
      { type: 'p', text: 'Recitals give the short story of the property up to its vesting in the transferor; keep them short and intelligible. Narrative recitals set out the past history and the facts and instruments showing title — how the property was acquired and came to the transferor, and the extent of his interest — in chronological order. Introductory recitals follow and explain the motive or intention behind the deed.' },
      { type: 'p', text: 'Insert recitals with great caution: they precede and explain the operative part. They are good evidence of the facts recited, help interpret an ambiguous operative part, and can operate as estoppel against the parties and those claiming under them.' },
      { type: 'caselaw', text: 'Ram Charan v. Girija Nandini (1965) 3 SCR 841: recitals carry evidentiary importance in a deed; they are evidence against the parties to the instrument and those claiming under them, and may operate as estoppel.', ref: 'cl-01' },
      { type: 'p', text: 'Recitals generally begin with “WHEREAS”. Where there are several, write “WHEREAS” once and number the recitals 1, 2, 3.' },
      { type: 'h', text: '5. Testatum' },
      { type: 'p', text: 'The witnessing clause refers to the introductory recitals, states the consideration and acknowledges its receipt. It usually begins “NOW THIS DEED WITNESSES”; where there are several points, “NOW THIS DEED WITNESSES AS UNDER”, followed by numbered paragraphs.' },
      { type: 'h', text: '6. Consideration and 7. Receipt' },
      { type: 'p', text: 'Consideration must be expressed — among other reasons, to assess stamp duty under the Indian Stamp Act. Not mentioning it does not invalidate the document, but reduces its evidentiary value and the document may be inadequately stamped and attract penalty. The transferor acknowledges receipt of the consideration.' },
      { type: 'h', text: '8. Operative clause' },
      { type: 'p', text: 'Then come the operative words, which vary with the property and transaction — for a mortgage, “transfer by way of simple mortgage”. The parcels (technical description of the property) follow the operative words, and the exact interest transferred is shown by expressing it or by the habendum.' },
      { type: 'draft', title: 'Recitals and testatum of a sale deed', lines: [
        '[[WHEREAS the Vendor is the absolute owner of the property described in the Schedule hereto, having acquired it by sale deed dated {{date}} registered as document No. {{number}} with the Sub-Registrar, {{office}};]]',
        '[[AND WHEREAS the Vendor has agreed to sell the said property to the Purchaser, free from all encumbrances, for a consideration of ₹{{amount}};]]',
        '[[NOW THIS DEED WITNESSES that in pursuance of the aforesaid agreement and in consideration of the sum of ₹{{amount}} (Rupees {{in words}} only) paid by the Purchaser to the Vendor before the execution hereof (the receipt of which the Vendor hereby acknowledges),]] [[the Vendor hereby conveys and transfers by way of sale unto the Purchaser ALL THAT property described in the Schedule hereto.]]'
      ] },
      { type: 'p', text: 'Note: the module’s illustration has the transferee acknowledging receipt; the receipt is the transferor’s (vendor’s) acknowledgement, as the text above it states.' }
    ]
  },
  {
    id: 'drafting-02-t13', title: 'Components of a deed (3): property, parcels, exceptions, habendum, reddendum, covenants',
    key: 'Describe the property fully (schedule if long); the parcels clause (“ALL THAT…”) is now short because s.8 TPA passes all interest and incidents; exceptions and reservations (“subject to”) must not offend law (s.10 TPA voids absolute restraints); the habendum (“TO HAVE AND TO HOLD”) states the interest taken; the reddendum (“rendering or paying”) fixes rent in a lease; then covenants.',
    body: [
      { type: 'h', text: '9. Description of property' },
      { type: 'p', text: 'Registration law requires a full description of the property in a document presented for registration. It helps locate the property in government records and verify it is free from encumbrances. A short description goes in the body; a long one in a schedule — area, measurements of sides, location, permitted use, survey number.' },
      { type: 'h', text: '10. Parcels clause' },
      { type: 'p', text: 'The parcels are the methodical, brief description of the property, usually beginning “ALL THAT…”. A non-testamentary document containing a map or plan is not accepted for registration unless accompanied by a true copy. Old words like messuages, tenements and hereditaments are now unnecessary because of s.8 TPA, which has shortened deeds.' },
      { type: 'section', name: 'Operation of transfer', text: 'Transfer of Property Act, 1882 — s.8: unless a different intention is expressed or necessarily implied, a transfer of property passes forthwith to the transferee all the interest which the transferor is then capable of passing in the property and in its legal incidents — e.g. for land, the easements, rents accruing after transfer and things attached to the earth; for machinery attached to the earth, its movable parts; for a house, the easements, rent accruing after transfer, and locks, keys, bars, doors and windows; for a debt, the securities for it but not interest arrears accrued before transfer; for income-yielding property, income accruing after the transfer.' },
      { type: 'h', text: '11. Exceptions and reservations' },
      { type: 'p', text: 'These admit rights the transferor will keep over the property, agreed by the transferee. They follow the parcels and operative words, and must not be uncertain, repugnant or contrary to law. A condition opposing s.8 is void, and under s.10 TPA a condition absolutely restraining the transferee from disposing of his interest is void. The clause is signalled by “subject to”; it is advisable for both parties to sign to show specific consent.' },
      { type: 'h', text: '12. Premises and habendum' },
      { type: 'p', text: 'The habendum states the interest the purchaser takes and can define how long it lasts; it begins “TO HAVE AND TO HOLD”. Historically in England a gratuitous transferee did not get the beneficial estate unless the deed said “to the use of”. Everything before the habendum is the premises. Encumbrances are referred to in the habendum; covenants come after it. In India “to have and to hold” and “to the use of” can be avoided except in voluntary transfers.' },
      { type: 'h', text: '13. Reddendum' },
      { type: 'p', text: 'Peculiar to leases: it states the amount of rent and the mode and time of payment, beginning “rendering” or “paying”.' },
      { type: 'h', text: '14. Covenants and undertakings' },
      { type: 'p', text: 'A covenant is an agreement under seal by which parties stipulate for the truth of certain facts (Wharton: an agreement or promise by deed, signed, sealed and delivered, by which one party pledges to another that something is or shall be done). Covenants include undertakings and may be express or implied. Where they are mixed: “The parties hereto hereby mutually agree with each other as follows:”.' },
      { type: 'draft', title: 'Parcels, habendum and reddendum of a lease', lines: [
        '[[ALL THAT the commercial premises bearing No. {{number}}, {{floor}} floor, {{building, street}}, admeasuring {{area}} sq. ft., more particularly described in the Schedule hereto,]]',
        '[[TO HOLD the said premises unto the Lessee for a term of {{number}} years commencing from {{date}},]] [[subject to the right of way reserved to the Lessor over the common passage,]]',
        '[[YIELDING AND PAYING therefor during the said term the monthly rent of ₹{{amount}}, payable in advance on or before the {{date}} day of each English calendar month.]]'
      ] }
    ]
  },
  {
    id: 'drafting-02-t14', title: 'Components of a deed (4): testimonium, signature and attestation, supplemental deed, schedules',
    key: 'The testimonium (“IN WITNESS WHEREOF…”) closes the deed; executants sign (a company through its authorised person), the transferee need not sign unless there is a special covenant; mortgage, gift and sale need attestation by at least two witnesses animo attestandi; a supplemental deed adds new facts to an existing deed; schedules give the property particulars.',
    body: [
      { type: 'h', text: '15. Testimonium' },
      { type: 'p', text: 'The last clause, signifying that the parties have signed. It marks the close of the deed and is essential. Usual form: “In witness whereof the parties hereto have hereunto set their respective hands and seals the date and year first above written.” Where seals are not used: “IN WITNESS WHEREOF the parties hereto have signed this DEED on the date above written.” It presupposes that the proper parties are signing.' },
      { type: 'h', text: '16. Signature and attestation' },
      { type: 'list', items: [
        'Executants sign, then witnesses attest. A juristic person signs through someone competent: a company or co-operative society through the person authorised by its articles, rules or resolution, with its seal if applicable.',
        'In India the transferee need not sign the deed of transfer, though named as a party; he is bound by its covenants if he accepts it. If the deed contains a special covenant by, or reservation for, the transferee, have him sign too.',
        'Attestation is required for some transfers — mortgage, gift, sale and revocation of a will — and is always safer.',
        'At least two witnesses, each of whom saw the executant sign or received his personal acknowledgement of the signature; they need not be present at the same time.',
        'No particular form, but the witness must sign animo attestandi — intending to attest.',
        'Practice: executant signs at the end on the right, witnesses on the left; if both parties sign on one line, transferor on the right, transferee on the left, witnesses below.'
      ] },
      { type: 'h', text: '17. Supplemental deed' },
      { type: 'p', text: 'A deed between the parties on the same subject as an existing, operative deed, to add new facts that cannot be added by endorsement. Short additions can be endorsed on the prior deed (e.g. a lessee transferring his rights); altering the terms of a lease needs a supplemental deed. Which to use is a matter of convenience. It is described as “Supplemental to a deed of … dated … made between … (hereinafter called the principal deed)”, or the principal deed is referred to in the first recital. If supplemental to several deeds, recite each. Stamp it according to the transaction it evidences.' },
      { type: 'h', text: '18. Annexures or schedules' },
      { type: 'p', text: 'A deed is incomplete without the particulars that registration law requires about the land or property, given in a schedule supplementing the parcels: a site or map plan with revenue, mutation, municipal, survey, street and plot numbers and ward, village, taluka and district, so the property can be traced easily.' },
      { type: 'draft', title: 'Testimonium, execution and attestation', lines: [
        "[[IN WITNESS WHEREOF the parties hereto have signed this Deed on the day, month and year first above written.]]",
        "^SCHEDULE",
        "^(Description of the property)",
        "[[All that piece and parcel of land bearing Survey No. {{number}}, admeasuring {{area}}, situated at {{village, taluka, district}}, and bounded as follows: on the North by {{boundary}}; on the South by {{boundary}}; on the East by {{boundary}}; and on the West by {{boundary}}.]]",
        ">[[SIGNED AND DELIVERED by the within named Vendor]]",
        ">{{signature}}",
        ">[[SIGNED AND DELIVERED by the within named Purchaser]]",
        ">{{signature}}",
        "[[In the presence of:]]",
        "~1. {{Name, address and signature of witness}}",
        "~2. {{Name, address and signature of witness}}"
      ] }
    ]
  },
  {
    id: 'drafting-02-t15', title: 'Important terms in commercial agreements',
    key: 'No form is prescribed for trade contracts beyond the essentials of a valid contract (and writing/registration where required), but they should cover: parties, legal nature, licences, taxes, quality/quantity/inspection (10–15% tolerance), packing, shipment, insurance, documentation, guarantee, passing of property and risk, payment and exchange rate, force majeure, proper law, and ADR.',
    body: [
      { type: 'p', text: 'No particular form is prescribed for trade contracts, except that they must meet all the essentials of a valid contract under the applicable law; if the law requires writing or registration, comply. A contract may be handwritten, typed or printed, and as brief or detailed as the transaction demands. But precise, comprehensive terms are essential in domestic and international contracts — in sale-purchase contracts, quality and quantity, shipment period, price (CIF/C&F/FOB), delivery, ports, packing and marking, payment, insurance and commission; in international contracts also applicable law, licences, taxes and duties, and exchange rate.' },
      { type: 'list', items: [
        'Parties: names, status and address; father’s name for individuals; registered office for companies; particulars of the persons representing firms and companies.',
        'Legal nature: say in the title or introduction whether it is a sale-purchase, commercial agency, technical assistance, or construction contract.',
        'Licences and permits: who obtains export/import licences and the effect of delay, refusal or withdrawal; usually each party in its own country.',
        'Taxes, duties and charges: usually the seller bears those in the export country, the buyer those in the import country; provide for changes in rates after the contract.',
        'Quality, quantity and inspection: the commonest source of disputes; inspection in the seller’s country before shipment or the buyer’s after delivery; a tolerance of 10 to 15% in quantity, and the price for any extra.',
        'Packing: suited to the goods (fragile, inflammable, humidity); and legal specifications on packing material — the buyer should inform the seller, and loss from lack of that information is not the seller’s responsibility.',
        'Shipment: time, date and port, ship particulars, permitted delay and any penalty for delay.',
        'Insurance: which party insures and what cover.',
        'Documentation: whether technical documents become the buyer’s property or are returned, and confidentiality.',
        'Guarantee: the seller is responsible for defects during the guarantee period, usually with the option to repair or replace; replaced goods usually get a fresh guarantee.',
        'Passing of property and risk: the exact moment each passes, to fix responsibility for loss in transit.',
        'Amount, mode and currency of payment: D/A, D/P, LC; and the exchange rate, so devaluation or fluctuation does not leave liability unclear.',
        'Force majeure: list the events beyond the seller’s control (strike, lockout, riot, civil commotion, government prohibition) that excuse delay or non-performance, plus similar unavoidable events.',
        'Proper law: essential in international contracts, where the parties are under different legal systems.',
        'Settlement of disputes through ADR: an ADR clause with the mode of appointment and the venue.'
      ] },
      { type: 'draft', title: 'Force majeure and proper law clauses', lines: [
        '[[Force Majeure: Neither party shall be liable for any delay in or failure of performance caused by strike, lockout, riot, civil commotion, fire, flood, epidemic, war or prohibition by any Government authority,]] [[or any other event of a similar nature beyond its reasonable control which could not have been avoided with due diligence,]] [[provided that the affected party notifies the other in writing within {{number}} days of the occurrence.]]',
        '[[Proper Law: This Agreement shall be governed by and construed in accordance with the laws of India.]]',
        '[[Dispute Resolution: Any dispute arising out of or in connection with this Agreement shall be referred to arbitration by a sole arbitrator appointed by mutual consent, and the venue of arbitration shall be {{city}}.]]'
      ] }
    ]
  },
  {
    id: 'drafting-02-t16', title: 'Agreement to sell: points needing special attention',
    key: 'In an agreement to sell, describe the parties fully (a stranger cannot sue for specific performance; representative capacity and authority must be stated), state the price precisely (no price = void for incompleteness), describe the property and all encumbrances, and state whether time is of the essence and the consequences of delay.',
    body: [
      { type: 'h', text: '1. Contracting parties' },
      { type: 'p', text: 'Describe the vendor and purchaser sufficiently even if they know each other. There must be reciprocity of interest between the person enforcing and the person against whom it is enforced; a stranger to the agreement has no enforceable claim to specific performance, though it may be enforced against a person claiming title under a party. If a party acts in a representative capacity, disclose the capacity precisely and make his authority part of the agreement.' },
      { type: 'p', text: 'Legal representatives can require or are bound by specific performance unless the obligation is personal. Obligations cannot be assigned without the promisee’s consent; rights are assignable unless the contract is personal or assignment is barred by law or agreement. It is usual to state that the parties include their executors, administrators, heirs, legal representatives and assigns.' },
      { type: 'h', text: '2. Consideration' },
      { type: 'p', text: 'Price is the essence of a sale. Unless it is clearly stated there is no enforceable contract: for immovable property the law does not imply a reasonable price as it does for goods, so a contract with price neither ascertained nor ascertainable is void for incompleteness. Price need not be money — any lawful consideration. State any earnest money and the consequences of breach: forfeiture of the deposit if the purchaser defaults, a fixed sum payable by the vendor if he does.' },
      { type: 'h', text: '3. Subject matter' },
      { type: 'p', text: 'Any property may be sold subject to the TPA and other laws; transferability is the rule. Describe the property in detail with its precise situation and the extent of interest. State charges, easements, encumbrances, restrictions and covenants; the vendor must not conceal any material particular the purchaser has a right to know.' },
      { type: 'h', text: '4. Time for performance' },
      { type: 'p', text: 'If time is of the essence, say so clearly and state the consequences of non-performance within that time.' },
      { type: 'draft', title: 'Key clauses of an agreement to sell', lines: [
        '[[The Vendor agrees to sell and the Purchaser agrees to purchase the property described in the Schedule, free from all encumbrances, for a total consideration of ₹{{amount}} (Rupees {{in words}} only).]]',
        '[[The Purchaser has paid ₹{{amount}} as earnest money on the signing of this Agreement, the receipt of which the Vendor acknowledges; the balance shall be paid at the time of execution and registration of the sale deed.]]',
        '[[The sale shall be completed on or before {{date}}, and time shall be of the essence of this Agreement.]]',
        '[[If the Purchaser fails to complete the purchase within that time, the earnest money shall stand forfeited; if the Vendor fails to complete the sale, he shall refund the earnest money together with a further sum of ₹{{amount}} as liquidated damages.]]',
        '[[The parties hereto shall include their respective heirs, executors, administrators, legal representatives and assigns.]]'
      ] }
    ]
  },
  {
    id: 'drafting-02-t17', title: 'Choosing words, and the meaning of “instrument”',
    key: 'Use a standard dictionary for general words, a legal dictionary (Wharton, Stroud, Mitra) for legal terms, current meanings backed by case law, technical words only once fully understood, and Maxwell for interpretation. “Instrument” means any document creating, transferring, modifying or extinguishing a right or liability (s.2(14) Stamp Act; s.2(b) Notaries Act), and its scope depends on the statute.',
    body: [
      { type: 'h', text: 'Six guidelines for words and phrases' },
      { type: 'list', items: [
        'General words: an ordinary dictionary — Oxford, Webster or another standard one.',
        'Legal terms: a legal dictionary — Wharton’s Law Lexicon, or English lexicographers such as Sweet, Cowel, Byrne, Stroud, Jowitt, Mozley and Whiteley, Osborn; in India Mitra’s Legal and Commercial Dictionary is sufficient.',
        'Use current meanings; cite case law where a word has been discussed, if necessary.',
        'Use technical words only after ascertaining their full meaning and appropriateness in context.',
        'Choose words that convey the executant’s intention to readers in the same sense he intends.',
        'Use recognised works on interpretation, such as Maxwell’s Interpretation of Statutes.'
      ] },
      { type: 'h', text: '“Instrument”' },
      { type: 'section', act: 'Notaries Act, 1952 · Indian Stamp Act, 1899', sec: 'Sections 2(b) and 2(14)', name: 'Definition of “instrument”', text: '“instrument” includes every document by which any right or liability is, or purports to be, created, transferred, modified, limited, extended, suspended, extinguished or recorded.' },
      { type: 'p', text: 'The word signifies a deed inter partes, a charter, a record or other formal writing. Its meaning must be read with the particular Act, as the cases show.' },
      { type: 'caselaw', text: 'Mohan Chowdhary v. Chief Commissioner (AIR 1964 SC 173): under the General Clauses Act, “instrument” includes a formal legal writing such as an order made by the President in exercise of constitutional powers.', ref: 'cl-02' },
      { type: 'list', items: [
        'Purshottam v. Potdar: “instrument” includes awards made by industrial courts (cited in the module as AIR 1996 SC 856).',
        'V.P. Sugar Works v. C.I. of Stamps, U.P. (AIR 1968 SC 102): “instrument” does not include Acts of Parliament unless a statute so defines it.',
        'Bishun v. Suraj Mukhi (AIR 1966 All. 563): a will is an instrument.',
        'Savitribai v. Radhakishna (AIR 1948 Nag. 49): “instrument” in s.1 of the Interest Act is wide enough to cover a decree.'
      ] },
      { type: 'p', text: 'Because the meaning shifts with context, use words with a specific meaning unless the context requires otherwise.' }
    ]
  },
  {
    id: 'drafting-02-t18', title: 'Words that cause trouble in deeds',
    key: '“At” signifies nearness, less definite than “in” or “on”; “in the vicinity” is near but not adjoining; “adjoining” implies contiguity (a common corner suffices), “adjacent” is not “abutting”; “and” is conjunctive, “or” disjunctive; “subject to” qualifies the estate; “excepting/reserving” are read by intention; “more or less”, “about”, “estimated” cover small inaccuracies; compass words mean “due” north etc.',
    body: [
      { type: 'list', items: [
        '“At”, “near”, “on”: “at” applied to a place is less definite than “in” or “on” and primarily signifies nearness — a relative term. “Near” signifies relativity in a greater or lesser degree; it may mean “at” or “along” (“along the sea shore”). “On”, describing land by a geographical feature, may mean “in the vicinity of”. “In the vicinity” imports nearness but not adjoining or abutting; “immediate vicinity” may mean adjoining.',
        '“Adjoining”, “adjacent”, “contiguous”: descriptive words are read in their proper, generally known sense rather than a technical one, unless the deed shows otherwise. “Adjoining” implies contiguity, not that boundaries are coterminous — it applies even where one boundary is shorter. A common corner makes two tracts “contiguous”. “Adjacent” is not a synonym for “abutting”; it may imply contiguity but is often relative to the circumstances.',
        '“Lot”: used unqualified (especially with a range), it means a lot in a township as laid out by the original proprietors; a numbered lot refers to the original plan of the city or town; a fractional part of a lot refers to the portion for private use and does not include the street it abuts.',
        '“And”, “or”: “and” is ordinarily conjunctive, “or” disjunctive (alternative). “And” may be read as “or” and vice versa, but never to supply an intention not otherwise appearing.',
        '“Subject to”: words of qualification of the estate granted. “Subject to a specified encumbrance” ordinarily means only the equity of redemption passes, but may be ambiguous; then all circumstances are considered to give effect to the parties’ intention. A later grant neither abridges nor enlarges the rights of an earlier grantee.',
        '“Excepting”, “reserving”: distinct in law but used interchangeably, so the label is not conclusive; the clause is given a fair interpretation from the whole instrument, and construed where possible to give it validity.',
        '“More or less”, “about”, “estimated”: words of precaution covering unimportant inaccuracies in area; they describe the land and are not of the essence; the buyer generally takes the risk of quantity absent fraud, but relief may be had for a considerable, material discrepancy. A conveyance of the whole of a designated tract is not defeated by a difference between recited and actual area.',
        'Compass points: “north”, “south” mean due north, due south unless qualified; “easterly”, “westerly” alone mean due east, due west. Where “West half” of a lot is ambiguous because a north-south line cuts it diagonally, parol evidence can identify the land.'
      ] },
      { type: 'example', text: '“Plot of land situated at Lonavala, admeasuring 2 acres more or less” — if the survey shows 1.95 acres, the sale stands; if it shows 1.2 acres, the shortfall is material and the buyer may seek relief.' }
    ]
  },
  {
    id: 'drafting-02-t19', title: 'Interpretation of deeds and documents',
    key: 'Informal agreements: reasonable expectation. Formal ones: the deed is primary evidence (s.91 Evidence Act) and cannot be varied by oral evidence (s.92, except provisos 2 and 6); clear words prevail; the later executed contract prevails over the preliminary one; a later clause destroying an earlier obligation is rejected; mercantile documents are read liberally; recitals are looked at only if the operative part is unclear; handwritten additions prevail over print; a material unauthorised alteration voids the deed prospectively.',
    body: [
      { type: 'p', text: 'India has no legislation on conveyancing or on interpreting documents; courts rely on Maxwell’s Interpretation of Statutes and principles evolved from it.' },
      { type: 'p', text: 'Informal agreements are read by reasonable expectation: in the sense in which the party using the words should reasonably have expected the other party to understand them. A party who expresses himself ambiguously, knowing the words may bear more than one meaning, is bound by the meaning the other party reasonably took.' },
      { type: 'h', text: 'Formal written agreements: key rules' },
      { type: 'list', items: [
        'A deed is the primary evidence of the terms of a contract, grant or disposition (s.91 Evidence Act); no extrinsic evidence may contradict, add to, subtract from or vary it, though it may explain an ambiguity (s.92). So the document should contain all terms, preceded by recitals of material facts.',
        'In uncertainty, proviso 6 to s.92 lets the court examine surrounding facts; proviso 2 admits a separate oral agreement on which the document is silent and which is consistent with it.',
        'Clear, unambiguous words prevail over supposed intention; only if unclear is the intention gathered from the whole tenor, and then surrounding circumstances, social milieu and conditions of the country are relevant.',
        'Where an executory contract is followed by an executed one, the later prevails.',
        'A later clause that destroys an earlier obligation altogether is rejected as repugnant; the earlier prevails.',
        'Words take their popular, natural, ordinary sense unless the contract shows otherwise or the conventional meaning differs from the legal one.',
        'Hardship is irrelevant unless it amounts to absurdity proving the parties could not have meant it.',
        'Mercantile documents get a liberal, common-sense construction, not a pedantic one; no clause is treated as superfluous; long-accepted constructions are not departed from; trade or local meanings are applied.',
        'Grammar yields to context; antecedent correspondence and deleted words are irrelevant (but see standard forms below); acts done shortly after the deed can show intention.',
        'Interpretations of other documents bind only if the language is identical.',
        'If the main clause is clear and the proviso’s contingency does not arise, the proviso is not used to contradict it.',
        'An unauthorised clause does not void the whole deed unless it cannot be severed.',
        'Recitals are ignored if the operative part is clear; looked at only when it is ambiguous; reference to an earlier deed does not incorporate its terms unless intended.',
        'Standard forms: read the clause without the deleted words first; look at them only to resolve ambiguity. Handwritten or typed additions prevail over print.',
        'A material alteration after execution by one party without the consent of the party liable makes the deed void, prospectively; an immaterial alteration does not.'
      ] },
      { type: 'h', text: 'Legal implications of poor drafting' },
      { type: 'list', items: [
        'Double and doubtful meanings; inherent ambiguity and difficulty in interpretation;',
        'difficulty in implementing the document’s objectives;',
        'increased litigation and loss of time, money and human resources;',
        'misinterpretation leading to wrong judgments; harm to innocent persons.'
      ] }
    ]
  },
  {
    id: 'drafting-02-t20', title: 'Endorsements and supplemental deeds in practice',
    key: 'An endorsement is writing on the back or face of a document to add new facts — common for negotiable instruments, part payments and acknowledgements of debt; it begins “The parties to the within written deed hereby agree…”, refers to the original as “within” and to earlier endorsements as “above”, and is stamped by the nature of the transaction (some are exempt).',
    body: [
      { type: 'p', text: 'To endorse is to write on the back or face of a document in relation to its contents. The term is most used for negotiable instruments: signing one’s name on the back of a cheque to obtain cash is an endorsement under the Negotiable Instruments Act, 1881. An endorsement adds new facts to a document — inscribing a title or memorandum, offering to another, acknowledging receipt of a sum, or approving the document — and may alter its scope. Under the Registration Act, 1908, “endorsement” means the Registering Officer’s entry on a rider or covering slip.' },
      { type: 'p', text: 'In conveyancing, common endorsements needing no supplemental deed relate to part payment or acknowledgement of a debt. An endorsement should show the parties’ intention. For negotiating instruments, transferring bills, insurance policies or Government securities there is no prescribed form; custom, trade practice and banking norms are followed.' },
      { type: 'h', text: 'Form of an endorsement' },
      { type: 'list', items: [
        'Begin: “This deed made on … between the within named … and the within named …” or directly, “The parties to the within written deed hereby agree as follows:”.',
        'The operative part follows, usually without recitals unless needed for clarity.',
        'Refer to the original as “within”: “the within named Lessor”, “within mentioned covenants”, “the garden described in the schedule of the within written deed”.',
        'For a later endorsement on a deed that already has one, refer to the earlier endorsement as “above” instead of “within”.',
        'End with the usual testimonium, signatures of executants and witnesses if necessary.'
      ] },
      { type: 'draft', title: 'Endorsement on a lease deed extending the term', lines: [
        "[[THIS DEED is made on this {{date}} day of {{month, year}} between the within named Lessor and the within named Lessee.]]",
        "[[The parties to the within written deed hereby agree as follows:]]",
        "~1. [[The term of the lease granted by the within written deed shall stand extended by a further period of {{number}} years from {{date}}, on the same terms and conditions as are contained in the within written deed,]] [[save that the monthly rent shall be ₹{{amount}} with effect from {{date}}.]]",
        "~2. [[All other covenants and conditions of the within written deed shall continue to bind the parties.]]",
        "[[IN WITNESS WHEREOF the parties hereto have signed this endorsement on the date first above written.]]",
        ">LESSOR {{signature}}",
        ">LESSEE {{signature}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}"
      ] },
      { type: 'h', text: 'Stamp duty' },
      { type: 'p', text: 'Endorsements are stamped according to the transaction they evidence: a receipt as a receipt, an agreement as an agreement. Some endorsements are exempt — e.g. receipt of mortgage money endorsed on the mortgage deed, and transfer of a bill of exchange, insurance policy or Government of India security by endorsement.' }
    ]
  },
  {
    id: 'drafting-02-t21', title: 'Approval, engrossment and stamping; e-stamping',
    key: 'The parties approve the draft (a company by board or committee resolution authorising execution); it is engrossed on non-judicial stamp paper of the value chargeable under the Stamp Act, or, if on plain paper, adjudicated by the Collector of Stamps who endorses payment; e-stamping (SHCIL as Central Record Keeping Agency) replaces physical stamp paper and franking.',
    body: [
      { type: 'p', text: 'The draft must be approved by the parties. For a company, approval is by the Board of Directors at a meeting, or by a duly constituted committee, through a resolution approving the document and authorising its execution.' },
      { type: 'p', text: 'After approval the document is engrossed — copied fair — on non-judicial stamp paper of the value chargeable under the Indian Stamp Act. If it was drafted on plain paper and approved without changes, it can be lodged with the Collector of Stamps for adjudication of stamp duty; the Collector endorses a certificate of payment on its face, and it is ready for execution.' },
      { type: 'h', text: 'E-stamping' },
      { type: 'p', text: 'E-stamping is a computer-based, secure electronic way to pay non-judicial stamp duty, replacing physical stamp paper and franking. The Stock Holding Corporation of India Limited (SHCIL) is the Central Record Keeping Agency (CRA).' },
      { type: 'list', items: [
        'Less time-consuming and easily accessible;',
        'saves cost;',
        'the e-stamp certificate is tamper-proof and carries a Unique Identification Number;',
        'secure and user-friendly.'
      ] },
      { type: 'example', text: 'XYZ Ltd’s board approves a 9-year lease of an office and authorises the CS to sign. The CS buys an e-stamp certificate for the duty payable in that State, has the lease printed on it, gets it signed and attested, and presents it for registration within 4 months of execution.' }
    ]
  }
];

LEARN.drafting['drafting-02'].cases = {
  'cl-01': { title: 'Ram Charan v. Girija Nandini', citation: '(1965) 3 SCR 841', text: 'The Supreme Court considered the weight to be given to recitals in a deed. It held that recitals carry evidentiary importance: they are evidence against the parties to the instrument and those claiming under them, and may operate as estoppel.\n\nDrafting lesson: recitals precede and explain the operative part, so insert them with great caution, keep them short and accurate, and narrate events in chronological order. A careless recital can bind the party who made it.' },
  'cl-02': { title: 'Mohan Chowdhary v. Chief Commissioner, Tripura', citation: 'AIR 1964 SC 173', text: 'The question was the meaning of “instrument” under the General Clauses Act. The Supreme Court held that, in that context, “instrument” includes a reference to a formal legal writing such as an order made under constitutional or statutory authority — including an order made by the President in exercise of his constitutional powers.\n\nRelated holdings collected in the module: awards of industrial courts are instruments (Purshottam v. Potdar); Acts of Parliament are not, unless a statute so defines (V.P. Sugar Works v. C.I. of Stamps, AIR 1968 SC 102); a will is an instrument (Bishun v. Suraj Mukhi, AIR 1966 All. 563); “instrument” in the Interest Act covers a decree (Savitribai v. Radhakishna, AIR 1948 Nag. 49).\n\nDrafting lesson: the meaning of a word depends on the statute and context, so use words with a specific meaning.' }
};

/* ───────────── Chapter 3 · Laws relating to Drafting and Conveyancing ───────────── */
LEARN.drafting['drafting-03'] = [
  {
    id: 'drafting-03-t01', title: 'The six laws behind every drafted document',
    key: 'Six statutes govern drafting and conveyancing: the Contract Act, 1872, Specific Relief Act, 1963, Transfer of Property Act, 1882, Registration Act, 1908, Indian Stamp Act, 1899 and Powers-of-Attorney Act, 1882.',
    body: [
      { type: 'p', text: 'A draftsman cannot write a valid deed on language skills alone. Every agreement, conveyance or authority he prepares must satisfy the law that decides whether it binds, how it can be enforced, whether it transfers property, whether it must be registered, what stamp it needs and who can sign it. This chapter collects the parts of six statutes that a company secretary meets most often in drafting work.' },
      { type: 'list', items: [
        'Indian Contract Act, 1872 — whether the agreement is a contract at all.',
        'Specific Relief Act, 1963 — how a contract or a right to property is enforced in specie.',
        'Transfer of Property Act, 1882 — sale, mortgage, lease, gift and actionable claims.',
        'Registration Act, 1908 — which documents must or may be registered, where, and within what time.',
        'Indian Stamp Act, 1899 — which instruments carry duty, adjudication and the effect of not stamping.',
        'Powers-of-Attorney Act, 1882 — execution of documents through an attorney.'
      ] },
      { type: 'h', text: 'The Contract Act in outline' },
      { type: 'p', text: 'The Contract Act was enacted “to define and amend certain parts of the law relating to contract”. It is not exhaustive. Sections 1–75 lay down general principles that apply to every contract whatever its nature. Sections 124–238 deal with special contracts: indemnity and guarantee, bailment, pledge and agency. Partnership, sale of goods, negotiable instruments and insurance are governed by separate Acts.' },
      { type: 'p', text: 'For drafting, the critical parts are formation (offer, communication, acceptance and revocation), the essentials of a valid contract and contingent contracts.' },
      { type: 'example', text: 'A company buying a warehouse touches all six laws: the agreement to sell must be a valid contract; if the seller backs out the company sues for specific performance; the sale deed transfers ownership under the TPA; it must be registered within four months; it must bear the correct stamp duty; and the company’s authorised officer signs it under a power of attorney.' }
    ]
  },
  {
    id: 'drafting-03-t02', title: 'Proposal (offer) and its kinds',
    key: 'Under s.2(a), a person makes a proposal when he signifies to another his willingness to do or abstain from doing anything, with a view to obtaining the other’s assent; it needs at least two persons and must not be for an illegal act.',
    body: [
      { type: 'section', name: 'Definition of “proposal”', text: 'Indian Contract Act, 1872 — s.2(a): When one person signifies to another his willingness to do or to abstain from doing anything, with a view to obtaining the assent of that other to such act or abstinence, he is said to make a proposal.' },
      { type: 'p', text: 'A proposal is also called an offer. The person who makes it is the proposer or offeror; the person to whom it is made is the offeree.' },
      { type: 'h', text: 'Essentials of a proposal' },
      { type: 'list', items: [
        'There must be at least two persons.',
        'One person expresses willingness to do or abstain from doing an act.',
        'The purpose is to obtain the other’s assent to the same thing.'
      ] },
      { type: 'p', text: 'If all three are present there is a valid proposal, provided it is not for an illegal act or abstinence.' },
      { type: 'example', text: 'A sends an email expressing his willingness to sell a farm land to B at a certain price. A is the proposer, B the offeree, and the email is the proposal or offer.' },
      { type: 'h', text: 'Kinds of offers' },
      { type: 'p', text: 'The module counts seven kinds of offers and tests them through three problems. The commonly recognised kinds are: express offer, implied offer, specific offer, general offer, cross offer, counter offer and standing (continuing) offer.' },
      { type: 'list', items: [
        'Akshar offers his motorcycle to Bineet for ₹50,000; Bineet offers to buy it for ₹40,000 — a counter offer (it rejects the original offer).',
        'XYZ Ltd’s tender for annual maintenance of computers “as and when the need arises”, with the contract concluded only on each order — a standing or continuing offer.',
        'Rajan’s newspaper advertisement to buy 5,000 mobile phones from the first person who can supply them within 7 days — a general offer to the world at large.'
      ] }
    ]
  },
  {
    id: 'drafting-03-t03', title: 'Rules governing offers; invitation to offer',
    key: 'An offer must be clear, definite, complete and final, and must be communicated; a shop display, auctioneer’s request for bids, price catalogue or statement of intention is only an invitation to offer.',
    body: [
      { type: 'h', text: 'Rules for a valid offer' },
      { type: 'list', items: [
        'It must be clear, definite, complete and final, not vague. A promise to pay more for a horse “if it proves lucky” is too vague to bind.',
        'It must be communicated to the offeree, so he has the chance to accept or reject it. It is effective only on communication.',
        'Communication may be express (oral or written) or implied by conduct.',
        'It may be specific (to a particular person, who alone can accept) or general (to the world at large).'
      ] },
      { type: 'h', text: 'Invitation to offer' },
      { type: 'p', text: 'An invitation to offer (invitation to treat) only invites others to make offers. Accepting it does not create a contract.' },
      { type: 'list', items: [
        'An auctioneer’s request for bids — the bids are the offers.',
        'Goods displayed in a shop window or a self-service store with prices marked, and a shopkeeper’s catalogue of prices.',
        'A mere statement of intention, such as announcing a coming auction sale.',
        'A communication of information during negotiation, such as the price at which one would consider selling a piece of land.'
      ] },
      { type: 'p', text: 'A properly communicated offer continues until it lapses, is revoked by the offeror, or is rejected or accepted by the offeree.' },
      { type: 'example', text: 'A company’s tender notice inviting bids for a canteen contract is an invitation to offer. Each bid is an offer, and the contract arises only when the company accepts one bid.' }
    ]
  },
  {
    id: 'drafting-03-t04', title: 'Communication and revocation (ss.3–5)',
    key: 'A proposal is communicated when it reaches the offeree’s knowledge; acceptance is complete against the proposer when posted beyond the acceptor’s power, and against the acceptor when it reaches the proposer’s knowledge.',
    body: [
      { type: 'section', name: 'Communication, acceptance and revocation of proposals', text: 'Indian Contract Act, 1872 — s.3: The communication of proposals, the acceptance of proposals, and the revocation of proposals and acceptances are deemed to be made by any act or omission of the party proposing, accepting or revoking by which he intends to communicate it, or which has the effect of communicating it.' },
      { type: 'p', text: 'Section 3 therefore covers four incidents: communication of the proposal, acceptance of the proposal, revocation of the proposal and revocation of the acceptance. Each needs an act or omission that is intended to, or has the effect of, communicating it.' },
      { type: 'h', text: 'When communication is complete' },
      { type: 'list', items: [
        'Proposal: when it comes to the knowledge of the offeree.',
        'Acceptance, as against the proposer: when it is put in course of transmission to him, so as to be out of the acceptor’s power.',
        'Acceptance, as against the acceptor: when it comes to the knowledge of the proposer.',
        'Revocation, as against the person making it: when put in course of transmission so as to be out of his power.',
        'Revocation, as against the person to whom it is made: when it comes to his knowledge.'
      ] },
      { type: 'h', text: 'Time limits for revocation' },
      { type: 'p', text: 'A proposal may be revoked any time before communication of its acceptance is complete as against the proposer. An acceptance may be revoked any time before communication of the acceptance is complete as against the acceptor.' },
      { type: 'example', text: 'Ankush emails Baman proposing to sell his factory. Baman accepts by a letter sent by post. Ankush may revoke his proposal before or at the moment Baman posts the letter, but not afterwards. Baman may revoke his acceptance before or at the moment the letter reaches Ankush, but not afterwards.' }
    ]
  },
  {
    id: 'drafting-03-t05', title: 'Acceptance (ss.7–8)',
    key: 'To turn a proposal into a promise, acceptance must be absolute and unqualified and expressed in a usual and reasonable manner (or the prescribed manner); performing the conditions of a proposal is also acceptance (s.8).',
    body: [
      { type: 'p', text: 'A proposal, when accepted, becomes a promise; every promise or set of promises forming consideration for each other is an agreement. So acceptance deserves careful drafting.' },
      { type: 'section', name: 'Acceptance must be absolute', text: 'Indian Contract Act, 1872 — s.7: In order to convert a proposal into a promise, the acceptance must (1) be absolute and unqualified; (2) be expressed in some usual and reasonable manner, unless the proposal prescribes the manner in which it is to be accepted.' },
      { type: 'p', text: 'If the proposal prescribes a manner and the acceptance is not made in that manner, the proposer may, within a reasonable time after the acceptance is communicated to him, insist that his proposal be accepted in the prescribed manner and not otherwise. If he fails to do so, he accepts the acceptance.' },
      { type: 'section', name: 'Acceptance by performing conditions or receiving consideration', text: 'Indian Contract Act, 1872 — s.8: Performance of the conditions of a proposal, or the acceptance of any consideration for a reciprocal promise which may be offered with a proposal, is an acceptance of the proposal.' },
      { type: 'example', text: 'A supplier’s quotation says “accept by signing and returning this purchase order”. The buyer instead sends a WhatsApp message saying “OK”. The supplier may, within a reasonable time, insist on a signed purchase order; if it keeps silent and supplies, the acceptance stands.' },
      { type: 'p', text: 'Drafting point: an acceptance that adds or changes terms (“we accept, subject to 60 days’ credit”) is not acceptance at all but a counter offer. Letters of acceptance should accept the offer as made and refer to it by date and reference number.' }
    ]
  },
  {
    id: 'drafting-03-t06', title: 'Essentials of a valid contract (s.10) and free consent',
    key: 'Under s.10 an agreement is a contract if made by free consent of competent parties, for lawful consideration and lawful object, and not expressly declared void; consent is free when not caused by coercion, undue influence, fraud, misrepresentation or mistake.',
    body: [
      { type: 'section', name: 'What agreements are contracts', text: 'Indian Contract Act, 1872 — s.10: All agreements are contracts if they are made by the free consent of parties competent to contract, for a lawful consideration and with a lawful object, and are not hereby expressly declared to be void.' },
      { type: 'list', items: [
        'A valid agreement — s.2(e).',
        'Free consent of the parties.',
        'Competence of the parties.',
        'Valid consideration.',
        'Lawful object.',
        'Agreement not declared void.'
      ] },
      { type: 'h', text: 'Consent and free consent' },
      { type: 'p', text: 'Section 13: two or more persons consent when they agree upon the same thing in the same sense (consensus ad idem). Section 14: consent is free when it is not caused by coercion (s.15), undue influence (s.16), fraud (s.17), misrepresentation (s.18) or mistake (ss.20–22). Consent is “so caused” when it would not have been given but for that element.' },
      { type: 'h', text: 'Coercion (s.15)' },
      { type: 'p', text: 'Committing or threatening to commit any act forbidden by the Indian Penal Code, or unlawfully detaining or threatening to detain any property, to the prejudice of any person, with the intention of causing any person to enter into an agreement.' },
      { type: 'example', text: 'A threatens to inflict grievous hurt on B’s son unless B contracts to perform at A’s restaurant. A has used coercion.' },
      { type: 'h', text: 'Undue influence (s.16)' },
      { type: 'p', text: 'A contract is induced by undue influence where the relations between the parties let one dominate the will of the other, and he uses that position to obtain an unfair advantage. A person is deemed able to dominate where he holds real or apparent authority over the other, stands in a fiduciary relation, or contracts with a person whose mental capacity is affected by age, illness or mental or bodily distress. If the transaction looks unconscionable, the burden of proving there was no undue influence lies on the dominant party (s.16(3)), without affecting s.111 of the Evidence Act.' },
      { type: 'example', text: 'Ajith lent ₹10 lakh to his son Binay during his minority. On Binay attaining majority, Ajith misused parental influence to take a bond for ₹1 crore for that loan. Ajith employed undue influence. Likewise, if Amantha, in debt to the village money-lender Bikrant, takes a fresh loan on unconscionable terms, Bikrant must prove there was no undue influence.' }
    ]
  },
  {
    id: 'drafting-03-t07', title: 'Fraud, misrepresentation, mistake and their effect',
    key: 'Consent caused by coercion, undue influence, fraud or misrepresentation makes the contract voidable at the option of the party misled; a bilateral mistake of essential fact makes the agreement void, but a mistake of Indian law does not.',
    body: [
      { type: 'h', text: 'Fraud (s.17)' },
      { type: 'p', text: 'Fraud covers acts committed by a party, with his connivance or by his agent, with intent to deceive the other party or to induce him to contract:' },
      { type: 'list', items: [
        'Suggesting as a fact what is not true, by one who does not believe it to be true.',
        'Active concealment of a fact by one who knows or believes it.',
        'A promise made without any intention of performing it.',
        'Any other act fitted to deceive.',
        'Any act or omission the law specially declares fraudulent.'
      ] },
      { type: 'p', text: 'Mere silence about facts that may affect the other’s willingness is not fraud, unless there is a duty to speak or the silence is equivalent to speech.' },
      { type: 'h', text: 'Misrepresentation (s.18)' },
      { type: 'list', items: [
        'Positive assertion, not warranted by the maker’s information, of what is untrue, though he believes it true.',
        'A breach of duty which, without intent to deceive, gains an advantage by misleading another to his prejudice.',
        'Causing, however innocently, a party to make a mistake about the substance of the thing agreed upon.'
      ] },
      { type: 'h', text: 'Mistake (ss.20–22)' },
      { type: 'p', text: 'Where both parties are mistaken about a matter of fact essential to the agreement, the agreement is void. An erroneous opinion about the value of the subject-matter is not a mistake of fact. A mistake about a law in force in India does not make a contract voidable; a mistake about a foreign law has the same effect as a mistake of fact. A unilateral mistake of fact does not make the contract voidable.' },
      { type: 'h', text: 'Consequences' },
      { type: 'list', items: [
        'Coercion, fraud or misrepresentation: the contract is voidable at the option of the party whose consent was so caused. A party misled by fraud or misrepresentation may instead insist on performance and be put where he would have been had the representation been true.',
        'No avoidance if the party could have discovered the truth with ordinary diligence (misrepresentation or fraudulent silence), or if the fraud did not actually cause the consent.',
        'Undue influence: voidable; the court may set it aside absolutely or, if the party received a benefit, on just terms.'
      ] }
    ]
  },
  {
    id: 'drafting-03-t08', title: 'Competence to contract',
    key: 'A person is competent if he has attained majority (18; 21 if a guardian is appointed or under a Court of Wards), is of sound mind when contracting, and is not disqualified by law (alien enemies, foreign sovereigns and ambassadors, disqualified proprietors).',
    body: [
      { type: 'p', text: 'Every person is competent to contract who is of the age of majority according to the law to which he is subject, is of sound mind and is not disqualified from contracting by any law to which he is subject (s.11). Three categories are therefore incompetent: minors, persons of unsound mind and persons disqualified by law.' },
      { type: 'h', text: 'Majority' },
      { type: 'p', text: 'Under the Indian Majority Act, 1875, a minor is a person, male or female, who has not completed 18 years. Where a guardian has been appointed or the minor is under a Court of Wards, he remains a minor until he completes 21 years.' },
      { type: 'h', text: 'Sound mind' },
      { type: 'p', text: 'A person is of sound mind for contracting if, when he makes the contract, he can understand it and form a rational judgment about its effect on his interests. A person usually of unsound mind but occasionally sound may contract when sound; one usually sound but occasionally unsound may not contract when unsound.' },
      { type: 'h', text: 'Disqualified by law' },
      { type: 'list', items: [
        'Alien enemies: an alien friend usually has the contractual capacity of an Indian citizen, but on a declaration of war between his country and India he becomes an alien enemy, and a contract with him becomes unenforceable on the outbreak of war.',
        'Foreign sovereigns and ambassadors: they cannot be sued in Indian courts unless they voluntarily submit to jurisdiction. Foreign governments may contract through agents residing in India, who then become personally responsible for performance.',
        'Disqualified proprietors under the Oudh Land Revenue Act cannot alienate their property.'
      ] },
      { type: 'example', text: 'Before a company signs a land purchase from a family, the CS checks the title chain for any minor co-owner. If one exists, the deed must be executed through the court-appointed or natural guardian with the court’s permission where required; otherwise the minor’s share is not validly conveyed.' }
    ]
  },
  {
    id: 'drafting-03-t09', title: 'Consideration (s.2(d)) and its exceptions (s.25)',
    key: 'Consideration is an act, abstinence or promise done at the promisor’s desire by the promisee or any other person; in India it may move from a stranger (Chinnaya v. Ramaya), and an agreement without it is void except in the three s.25 cases.',
    body: [
      { type: 'section', name: 'Definition of “consideration”', text: 'Indian Contract Act, 1872 — s.2(d): When, at the desire of the promisor, the promisee or any other person has done or abstained from doing, or does or abstains from doing, or promises to do or to abstain from doing, something, such act or abstinence or promise is called a consideration for the promise.' },
      { type: 'p', text: 'Consideration must be at the desire of the promisor. It may be past, present (executed) or future (executory). In English law consideration must move from the promisee; in India it may move from the promisee or any other person.' },
      { type: 'caselaw', text: 'Chinnaya v. Ramaya (1882) 4 Mad. 137: a mother gifted property to her daughter on condition she pay an annuity to the mother’s brother; the daughter promised in writing to pay, then refused. The uncle could sue, because the consideration from the mother was enough even though none moved from him.', ref: 'cl-01' },
      { type: 'p', text: 'Privity of consideration is not strictly applied in India. Privity of contract (only parties can sue) does apply, with exceptions such as trusts, covenants running with land and family settlements.' },
      { type: 'h', text: 'Rules governing consideration' },
      { type: 'list', items: [
        'Every contract must be supported by valuable consideration, subject to exceptions.',
        'It may be an act, abstinence or promise.',
        'There must be mutuality: each party does or agrees to do something.',
        'It must be real, not vague or illusory — a son’s promise to “stop being a nuisance” is no consideration.',
        'It must have some value but need not be adequate.',
        'It must be lawful.',
        'It must be more than what the promisee is already bound to do for the promisor.'
      ] },
      { type: 'h', text: 'Section 25: no consideration, yet valid' },
      { type: 'list', items: [
        'Written and registered, made out of natural love and affection between parties in a near relation.',
        'A promise to compensate a person who has already voluntarily done something for the promisor, or something the promisor was legally compellable to do.',
        'A written promise, signed by the person to be charged or his agent, to pay a time-barred debt wholly or in part.'
      ] },
      { type: 'p', text: 'Inadequate consideration does not make an agreement void where consent was freely given, but the court may consider inadequacy in deciding whether consent was free.' }
    ]
  },
  {
    id: 'drafting-03-t10', title: 'Lawful object and void agreements',
    key: 'Under s.23 consideration or object is unlawful if forbidden by law, defeats any law, is fraudulent, injures person or property, or is immoral or against public policy; ss.11–30 and s.56 list the agreements that are void.',
    body: [
      { type: 'section', name: 'What considerations and objects are lawful, and what not', text: 'Indian Contract Act, 1872 — s.23: The consideration or object of an agreement is lawful, unless it is forbidden by law; or is of such a nature that, if permitted, it would defeat the provisions of any law; or is fraudulent; or involves or implies injury to the person or property of another; or the Court regards it as immoral, or opposed to public policy. Every agreement of which the object or consideration is unlawful is void.' },
      { type: 'example', text: 'Anantha agrees to sell his factory to Brajesh for ₹10,00,000. Each promise is consideration for the other, and both are lawful. But if A, B and C agree to divide gains they acquire by fraud, the agreement is void because its object is unlawful.' },
      { type: 'h', text: 'Agreements declared void' },
      { type: 'list', items: [
        'By or with a minor, a person of unsound mind or a disqualified person — s.11.',
        'Under a mutual mistake of fact material to the agreement — s.20.',
        'With unlawful consideration or object — s.23.',
        'Where any part of a single consideration, or of several considerations for a single object, is unlawful — s.24.',
        'Without consideration, subject to the three exceptions — s.25.',
        'In restraint of marriage — s.26.',
        'In restraint of trade — s.27.',
        'In restraint of legal proceedings — s.28.',
        'Uncertain in meaning and not capable of being made certain — s.29.',
        'By way of wager — s.30.',
        'An agreement to enter into an agreement in future.',
        'To do an act impossible in itself — s.56(1).'
      ] },
      { type: 'p', text: 'An agreement not enforceable by law is void ab initio.' },
      { type: 'p', text: 'Drafting point: a clause that offends one of these sections can make the whole agreement void if it is part of a single consideration (s.24). Non-compete and exclusivity clauses must be tested against s.27, and dispute clauses must not shut out legal remedies altogether (s.28).' }
    ]
  },
  {
    id: 'drafting-03-t11', title: 'Contingent contracts (s.31)',
    key: 'A contingent contract is one to do or not do something if an event collateral to the contract does or does not happen; goods whose acquisition depends on such an event are contingent goods, which can only be the subject of an agreement to sell.',
    body: [
      { type: 'section', name: '“Contingent contract” defined', text: 'Indian Contract Act, 1872 — s.31: A “contingent contract” is a contract to do or not to do something, if some event, collateral to such contract, does or does not happen.' },
      { type: 'example', text: 'Anantha contracts to pay Brajesh ₹2,00,000 if Brajesh constructs a house within one month. This is a contingent contract.' },
      { type: 'h', text: 'Contingent goods' },
      { type: 'p', text: 'In a sale of goods, goods whose acquisition by the seller depends on a contingency that may or may not happen are contingent goods. They are a class of future goods. If A agrees to sell a TV set provided he can get it from its present owner, it is an agreement to sell contingent goods; if the contingency fails without the seller’s fault, he is not liable for damages.' },
      { type: 'p', text: 'An actual sale can take place only of specific goods, where property passes at the time of contract if the goods are deliverable and the contract unconditional. For future or contingent goods there can only be an agreement to sell.' },
      { type: 'p', text: 'Drafting point: conditions precedent in share purchase or asset purchase agreements (regulatory approvals, lender consents, a clean due-diligence report) make them contingent contracts. Draft each condition precisely, set a long-stop date, and say what happens if the event does not occur.' }
    ]
  },
  {
    id: 'drafting-03-t12', title: 'Recovery of specific property (SRA ss.5–8)',
    key: 'Specific relief means relief in specie: a person entitled may recover immovable (s.5) or movable (s.7) property under the CPC; a person dispossessed without consent may sue under s.6 within six months, not against the Government, with no appeal.',
    body: [
      { type: 'p', text: 'The Specific Relief Act, 1963 provides relief in specie — the thing itself rather than money damages. This chapter covers the parts dealing with recovery of property and enforcement of contracts.' },
      { type: 'h', text: 'Immovable property' },
      { type: 'p', text: 'Section 5: a person entitled to possession of specific immovable property may recover it in the manner provided by the Code of Civil Procedure, 1908.' },
      { type: 'p', text: 'Section 6: if a person is dispossessed of immovable property without his consent, otherwise than in due course of law, he or anyone claiming through him may sue to recover possession, notwithstanding any other title set up in the suit. No such suit lies after six months from dispossession, or against the Government. No appeal or review lies from an order or decree in a s.6 suit, but a regular suit to establish title and recover possession is not barred.' },
      { type: 'h', text: 'Movable property' },
      { type: 'p', text: 'Section 7: a person entitled to possession of specific movable property may recover it under the CPC. A trustee may sue for movables in which his beneficiary is entitled; a special or temporary right to present possession is enough.' },
      { type: 'p', text: 'Section 8: a person in possession or control of a particular movable article, not as owner, may be compelled to deliver it to the person entitled to immediate possession when:' },
      { type: 'list', items: [
        'he holds it as agent or trustee of the plaintiff;',
        'money compensation would not be adequate relief;',
        'actual damage from its loss would be extremely difficult to ascertain;',
        'its possession was wrongfully transferred from the plaintiff.'
      ] },
      { type: 'p', text: 'For the second and third cases the court presumes, until the contrary is proved, that money is inadequate and damage hard to ascertain.' },
      { type: 'example', text: 'A company’s former director keeps the common seal, minute books and statutory registers after resigning. The company can sue under s.8 for their specific delivery: he holds them as its agent, and money cannot replace them.' }
    ]
  },
  {
    id: 'drafting-03-t13', title: 'Specific performance and part performance (ss.10–13)',
    key: 'Specific performance is enforceable subject to ss.11(2), 14 and 16; a trustee’s contract beyond his powers cannot be enforced, and under s.12 the court may order performance of part where the unperformed part is small and compensable in money.',
    body: [
      { type: 'p', text: 'Where relief is claimed under Chapter II of Part II for a contract, the defendant may plead any defence available under the law of contracts. Specific performance of a contract is enforced by the court subject to s.11(2), s.14 and s.16. It is also enforceable when the act agreed to be done is in performance, wholly or partly, of a trust; but a contract made by a trustee in excess of his powers or in breach of trust cannot be specifically enforced (s.11(2)).' },
      { type: 'h', text: 'Part performance — s.12' },
      { type: 'list', items: [
        'Small unperformed part, compensable in money: at the suit of either party, the court may order performance of what can be performed and award compensation for the deficiency.',
        'Considerable unperformed part, or one not compensable in money: the defaulting party gets no decree, but at the other party’s suit the court may order him to perform what he can, if the other party pays the agreed consideration (reduced for the unperformed part, or in full without abatement as the case may be) and relinquishes all claims to the rest and to compensation.',
        'An independent part that can and ought to be performed may be ordered separately.'
      ] },
      { type: 'p', text: 'A party is deemed unable to perform the whole if part of the subject-matter existing at the date of the contract has ceased to exist at the time of performance.' },
      { type: 'example', text: 'X contracts to supply 500 printers to Y. Local conditions beyond X’s control force him to shut his factory, leaving 475 printers in his warehouse. Either party may sue, and the court may order delivery of the 475 printers and award compensation for the rest.' },
      { type: 'h', text: 'Purchaser or lessee against a vendor with imperfect title — s.13' },
      { type: 'list', items: [
        'If the vendor or lessor later acquires an interest, he can be compelled to make good the contract out of it.',
        'He can be compelled to procure the concurrence or conveyance of others needed to validate title.',
        'If he professed to sell unencumbered property that is mortgaged for no more than the price, he can be compelled to redeem and obtain a discharge.',
        'If his own suit fails for want of title, the defendant gets his deposit back with interest and costs, and a lien on the vendor’s interest.'
      ] },
      { type: 'p', text: 'These rules also apply to contracts for sale or hire of movable property.' }
    ]
  },
  {
    id: 'drafting-03-t14', title: 'Contracts not specifically enforceable; who may sue (ss.14–19)',
    key: 'Section 14 bars specific performance where substituted performance was obtained, a continuous duty needs supervision, personal qualifications are material, or the contract is determinable; s.15 says who may sue, s.16 who may not, s.19 against whom it lies.',
    body: [
      { type: 'h', text: 'Not specifically enforceable — s.14' },
      { type: 'list', items: [
        'Where a party has obtained substituted performance under s.20.',
        'A contract involving a continuous duty the court cannot supervise.',
        'A contract so dependent on personal qualifications that the court cannot enforce its material terms.',
        'A contract which is in its nature determinable.'
      ] },
      { type: 'example', text: 'Y agrees to work in X’s restaurant as marketing manager and expand the business. The court cannot supervise this continuously, so the contract falls within s.14 and will not be specifically enforced.' },
      { type: 'h', text: 'Who may obtain specific performance — s.15' },
      { type: 'p', text: 'Any party; the representative in interest or principal of a party (but not where learning, skill, solvency or personal quality is material or assignment is barred, unless already performed or accepted); beneficiaries of a marriage settlement or family compromise; a remainderman; reversioners in possession or remainder; the new LLP or company formed on amalgamation; and a company, for a pre-incorporation contract by promoters warranted by its incorporation, once the company has accepted it and communicated acceptance.' },
      { type: 'h', text: 'Personal bars — s.16' },
      { type: 'p', text: 'Not in favour of a person who has obtained substituted performance; who has become incapable of performing, violates an essential term, acts in fraud of the contract or wilfully subverts it; or who fails to prove he has performed or has always been ready and willing to perform his essential terms. He need not actually tender money unless directed by the court.' },
      { type: 'h', text: 'Sections 17–19' },
      { type: 'list', items: [
        's.17: a vendor or lessor who knowingly had no title, or cannot give a title free from reasonable doubt at completion, cannot enforce the contract.',
        's.18: where the defendant sets up a variation (by fraud, mistake or misrepresentation; a different legal result intended; or a later variation), the plaintiff gets performance only with the variation.',
        's.19: performance lies against the parties; later claimants under them (except a bona fide transferee for value without notice); prior titles the defendant could have displaced; the amalgamated LLP or company; and a company that accepted a promoters’ contract.'
      ] }
    ]
  },
  {
    id: 'drafting-03-t15', title: 'Substituted performance, compensation and related reliefs (ss.20–24)',
    key: 'On breach the injured party may get the contract performed by a third party or himself after 30 days’ written notice and recover the costs (s.20); compensation (s.21) and possession or refund of earnest money (s.22) must be claimed in the plaint.',
    body: [
      { type: 'h', text: 'Substituted performance — s.20' },
      { type: 'p', text: 'Unless the parties agree otherwise, where a contract is broken by non-performance, the injured party may have it performed through a third party or his own agency and recover the expenses and costs actually incurred from the party in breach.' },
      { type: 'list', items: [
        'He must first give at least 30 days’ written notice calling on the defaulter to perform.',
        'He recovers costs only after actually getting the contract performed.',
        'Having done so, he cannot also claim specific performance.',
        'He may still claim compensation.'
      ] },
      { type: 'p', text: 'Section 20A(1): no injunction shall be granted in a suit involving a contract relating to an infrastructure project specified in the Schedule where it would impede or delay the project.' },
      { type: 'h', text: 'Compensation — s.21' },
      { type: 'p', text: 'In a suit for specific performance the plaintiff may also claim compensation for breach, in addition to or in place of performance. The court is guided by s.73 of the Contract Act. No compensation is awarded unless claimed in the plaint, but the court shall allow the plaint to be amended at any stage to include it.' },
      { type: 'h', text: 'Possession, partition, refund — s.22' },
      { type: 'p', text: 'A plaintiff suing for specific performance of a contract to transfer immovable property may ask for possession, or partition and separate possession, and for any other relief, including refund of earnest money or deposit if performance is refused. These too must be specifically claimed (amendment allowed).' },
      { type: 'h', text: 'Liquidated damages — s.23; bar of suit — s.24' },
      { type: 'p', text: 'A sum named in the contract as payable on breach does not bar specific performance if the court is satisfied it was named only to secure performance, not to give the defaulter an option to pay instead. If performance is decreed, the named sum is not also decreed. Dismissal of a suit for specific performance bars a suit for compensation for that breach, but not other reliefs.' },
      { type: 'p', text: 'Drafting point: a notice-to-perform clause in supply and works contracts should mirror the 30-day notice of s.20, and a liquidated-damages clause should state that it secures performance and is not an option to pay in lieu.' }
    ]
  },
  {
    id: 'drafting-03-t16', title: 'Declaratory decrees (ss.34–35)',
    key: 'A person entitled to a legal character or a right in property may sue anyone denying it for a declaration, without further relief; but no declaration is made if he could seek further relief and omits it, and it binds only the parties and those claiming through them.',
    body: [
      { type: 'section', name: 'Discretion of court as to declaration of status or right', text: 'Specific Relief Act, 1963 — s.34: Any person entitled to any legal character, or to any right as to any property, may institute a suit against any person denying, or interested to deny, his title to such character or right, and the court may in its discretion make therein a declaration that he is so entitled, and the plaintiff need not in such suit ask for any further relief.' },
      { type: 'p', text: 'The proviso is important: no court shall make such a declaration where the plaintiff, being able to seek further relief than a mere declaration of title, omits to do so. A trustee of property is a “person interested to deny” a title adverse to that of a person not yet in existence for whom he would be trustee.' },
      { type: 'p', text: 'Section 35: a declaration binds only the parties to the suit, persons claiming through them and, where any party is a trustee, the persons for whom such parties would be trustees if in existence at the date of the declaration.' },
      { type: 'example', text: 'A company is in possession of land and a neighbour publicly claims part of it. The company may sue for a declaration of title. But if the neighbour has actually taken possession, the company must also claim possession; asking only for a declaration would fail under the proviso.' },
      { type: 'p', text: 'Importance: a declaratory decree removes a cloud on title or status before it causes loss, which is why it matters to draftsmen dealing with title deeds and family settlements.' }
    ]
  },
  {
    id: 'drafting-03-t17', title: 'Sale and contract for sale (TPA s.54)',
    key: 'Sale is transfer of ownership for a price paid, promised or part-paid and part-promised; tangible immovable property worth ₹100 or more (or any reversion or intangible thing) passes only by registered instrument, below ₹100 by registered instrument or delivery.',
    body: [
      { type: 'p', text: 'The Transfer of Property Act, 1882 amends the law of transfer of property by act of parties. It excludes transfers by operation of law (sale in execution, forfeiture, insolvency, intestate succession) and testamentary succession: it covers transfers inter vivos only.' },
      { type: 'section', name: '“Sale” defined', text: 'Transfer of Property Act, 1882 — s.54: “Sale” is a transfer of ownership in exchange for a price paid or promised or part-paid and part-promised.' },
      { type: 'p', text: 'Two elements make a document a sale: ownership passes from one person to another, and it is supported by a price paid, promised or partly each.' },
      { type: 'h', text: 'How a sale is made' },
      { type: 'list', items: [
        'Tangible immovable property of ₹100 and upwards, or a reversion or other intangible thing: only by a registered instrument.',
        'Tangible immovable property below ₹100: by registered instrument or by delivery of the property, as the parties choose.'
      ] },
      { type: 'p', text: 'Delivery of tangible immovable property takes place when the seller places the buyer, or a person he directs, in possession.' },
      { type: 'h', text: 'Contract for sale' },
      { type: 'p', text: 'A contract for the sale of immovable property is a contract that a sale shall take place on terms settled between the parties. It does not, of itself, create any interest in or charge on the property. That is why the buyer under an agreement to sell protects himself by specific performance and, under s.53A, part performance — and why such agreements must now be registered to claim s.53A protection.' },
      { type: 'draft', title: 'Operative clause of a sale deed', lines: [
        '[[NOW THIS DEED WITNESSES that in consideration of the sum of ₹{{amount}} (Rupees {{in words}} only) paid by the Purchaser to the Vendor, the receipt of which the Vendor hereby admits and acknowledges,]]',
        '[[the Vendor doth hereby grant, convey, sell and transfer unto the Purchaser by way of absolute sale ALL THAT the property described in the Schedule hereunder written,]]',
        '[[TO HAVE AND TO HOLD the same unto the Purchaser absolutely and for ever, free from all encumbrances, charges and liens.]]',
        '[[The Vendor has this day put the Purchaser in vacant and peaceful possession of the said property.]]'
      ] }
    ]
  },
  {
    id: 'drafting-03-t18', title: 'Mortgage and its six types (s.58)',
    key: 'A mortgage is transfer of an interest in specific immovable property to secure payment of a loan, a debt or an engagement giving rise to pecuniary liability; s.58 names six kinds: simple, conditional sale, usufructuary, English, deposit of title-deeds and anomalous.',
    body: [
      { type: 'section', name: '“Mortgage” defined', text: 'Transfer of Property Act, 1882 — s.58(a): A mortgage is the transfer of an interest in specific immoveable property for the purpose of securing the payment of money advanced or to be advanced by way of loan, an existing or future debt, or the performance of an engagement which may give rise to a pecuniary liability.' },
      { type: 'p', text: 'The transferor is the mortgagor, the transferee the mortgagee; the principal and interest secured are the mortgage-money; and the instrument, if any, is the mortgage-deed.' },
      { type: 'h', text: 'Types' },
      { type: 'list', items: [
        'Simple mortgage: no possession is delivered; the mortgagor binds himself personally to pay and agrees that on default the mortgagee may cause the property to be sold and apply the proceeds.',
        'Mortgage by conditional sale: the mortgagor ostensibly sells, on condition that on default the sale becomes absolute, or on payment it becomes void or the buyer re-transfers. The condition must be in the same document that effects the sale.',
        'Usufructuary mortgage: possession is delivered (or agreed to be delivered); the mortgagee keeps it until payment and takes rents and profits in lieu of interest or towards the mortgage-money.',
        'English mortgage: the mortgagor binds himself to repay on a certain date and transfers the property absolutely, subject to a proviso for re-transfer on repayment.',
        'Mortgage by deposit of title-deeds (equitable mortgage): in Kolkata, Chennai, Mumbai or a notified town, a person delivers documents of title to a creditor or his agent with intent to create security.',
        'Anomalous mortgage: any mortgage that is none of the above.'
      ] },
      { type: 'example', text: 'Banks commonly take a mortgage by deposit of title-deeds for corporate loans: the company deposits its title deeds with the bank, records the deposit in a memorandum or board resolution, and registers the charge with the ROC. No mortgage-deed needs to be executed for the mortgage itself.' }
    ]
  },
  {
    id: 'drafting-03-t19', title: 'Lease and licence',
    key: 'A lease transfers a right to enjoy immovable property for a time, for premium or rent; leases from year to year, over one year or reserving yearly rent need a registered deed signed by both parties; a licence creates no interest and is revocable (Associated Hotels v. R.N. Kapoor).',
    body: [
      { type: 'section', name: '“Lease” defined', text: 'Transfer of Property Act, 1882 — s.105: A lease of immoveable property is a transfer of a right to enjoy such property, made for a certain time, express or implied, or in perpetuity, in consideration of a price paid or promised, or of money, a share of crops, service or any other thing of value, to be rendered periodically or on specified occasions to the transferor by the transferee, who accepts the transfer on such terms.' },
      { type: 'p', text: 'The transferor is the lessor, the transferee the lessee, the price the premium, and the periodic money, crops or service the rent.' },
      { type: 'h', text: 'Form (s.107)' },
      { type: 'p', text: 'A lease from year to year, for any term exceeding one year, or reserving a yearly rent can be made only by a registered instrument. Other leases may be by registered instrument or by oral agreement with delivery of possession. A registered lease (each instrument, if several) must be executed by both lessor and lessee.' },
      { type: 'h', text: 'Lease v. licence' },
      { type: 'p', text: 'A licence is a right to do something in or upon the grantor’s immovable property that would otherwise be unlawful. It transfers no interest, gives no right to possession and can be revoked at any time; a lease transfers an interest followed by possession for a period and cannot be revoked at will. If I sell you the fruit of my garden, you get a licence to enter and take it.' },
      { type: 'caselaw', text: 'Associated Hotels of India v. R.N. Kapoor: if a document creates an interest in property it is a lease; if it only permits use while legal possession stays with the owner, it is a licence. Substance, not the label the parties choose, decides.', ref: 'cl-02' },
      { type: 'p', text: 'Drafting point: calling a document a “leave and licence agreement” does not make it a licence. If it gives exclusive possession for a fixed term in return for rent, courts may treat it as a lease, with registration and tenancy consequences.' }
    ]
  },
  {
    id: 'drafting-03-t20', title: 'Gift and onerous gifts',
    key: 'A gift is a voluntary transfer of existing property without consideration, accepted in the donor’s lifetime; immovables need a registered instrument signed by the donor and attested by at least two witnesses; a gift revocable at the donor’s mere will is void.',
    body: [
      { type: 'section', name: '“Gift” defined', text: 'Transfer of Property Act, 1882 — s.122: “Gift” is the transfer of certain existing moveable or immoveable property made voluntarily and without consideration, by one person, called the donor, to another, called the donee, and accepted by or on behalf of the donee.' },
      { type: 'p', text: 'Acceptance must be made during the donor’s lifetime and while he is still capable of giving. If the donee dies before acceptance, the gift is void.' },
      { type: 'h', text: 'How a gift is made (s.123)' },
      { type: 'list', items: [
        'Immovable property: by registered instrument signed by or on behalf of the donor and attested by at least two witnesses.',
        'Movable property: by such a registered instrument or by delivery.'
      ] },
      { type: 'h', text: 'Rules' },
      { type: 'list', items: [
        'A gift of existing and future property is void as to the future property (s.124).',
        'A gift to two or more donees, one of whom does not accept, is void as to his share (s.125).',
        'Donor and donee may agree that the gift be suspended or revoked on a specified event not depending on the donor’s will; but a gift revocable at the donor’s mere will is void wholly or in part (s.126).',
        'A gift may also be revoked in any case (except want or failure of consideration) in which a contract could be rescinded. Otherwise it cannot be revoked, and transferees for consideration without notice are protected.'
      ] },
      { type: 'h', text: 'Onerous gifts (s.127)' },
      { type: 'p', text: 'Where a single transfer of several things includes one burdened with an obligation, the donee takes nothing unless he accepts the whole. Where there are separate and independent transfers, he may accept the beneficial ones and refuse the onerous. A donee not competent to contract who accepts burdened property is not bound, but becomes bound if, after becoming competent and aware of the obligation, he keeps the property.' },
      { type: 'draft', title: 'Operative part of a gift deed', lines: [
        "[[NOW THIS DEED WITNESSES that in consideration of the natural love and affection which the Donor bears towards the Donee,]] [[the Donor doth hereby grant and transfer by way of gift unto the Donee ALL THAT the property described in the Schedule hereto, TO HOLD the same unto the Donee absolutely.]]",
        "[[The Donee doth hereby accept the said gift, in token whereof the Donee has signed this deed.]]",
        "[[IN WITNESS WHEREOF the Donor and the Donee have signed this deed on the day, month and year first above written, in the presence of the witnesses below.]]",
        ">DONOR {{signature}}",
        ">DONEE {{signature}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}"
      ] }
    ]
  },
  {
    id: 'drafting-03-t21', title: 'Transfer of actionable claims (s.130)',
    key: 'An actionable claim is transferred only by a written instrument signed by the transferor or his authorised agent; the transferee may sue in his own name but takes subject to all liabilities and equities; ss.130–136 do not apply to shares, debentures or negotiable instruments.',
    body: [
      { type: 'p', text: 'The transfer of an actionable claim, with or without consideration, must be effected only by an instrument in writing signed by the transferor or his duly authorised agent. It is complete on execution: all the transferor’s rights and remedies then vest in the transferee, whether or not notice of the transfer is given.' },
      { type: 'p', text: 'But until the debtor is a party to the transfer or receives express notice of it, his dealings with the transferor (for example, paying him) remain valid against the transferee. Hence the drafting habit of serving notice of assignment on the debtor.' },
      { type: 'list', items: [
        'The transferee may sue in his own name without the transferor’s consent and without joining him.',
        'He takes subject to all liabilities and equities to which the transferor was subject at the date of transfer.',
        'Where the transferor warrants the debtor’s solvency, the warranty (unless otherwise agreed) applies only to solvency at the time of transfer and, for a transfer for consideration, is limited to the consideration.',
        'Sections 130–136 do not apply to stocks, shares, debentures, negotiable instruments or mercantile documents of title to goods.'
      ] },
      { type: 'example', text: 'A company assigns its book debts to a factoring company under a written deed of assignment. The factor can sue the customers directly, but any customer who paid the company before receiving notice of the assignment gets a good discharge.' }
    ]
  },
  {
    id: 'drafting-03-t22', title: 'Compulsory registration (Registration Act s.17)',
    key: 'Section 17 compulsorily requires registration of gifts of immovables, non-testamentary instruments creating or extinguishing rights of ₹100 or more in immovables, receipts for such consideration, leases from year to year or over a year, and assignments of such decrees; s.53A agreements too since 2001.',
    body: [
      { type: 'p', text: 'Registration means recording the contents of a document with a Registering Officer and preserving its copies. A registered document is more authentic and trusted. It is the document that is registered, not the transaction.' },
      { type: 'h', text: 'Documents compulsorily registrable — s.17(1)' },
      { type: 'list', items: [
        '(a) Instruments of gift of immovable property.',
        '(b) Other non-testamentary instruments that create, declare, assign, limit or extinguish any right, title or interest of ₹100 or more in immovable property, present or future, vested or contingent.',
        '(c) Non-testamentary instruments acknowledging receipt or payment of consideration for such a transaction.',
        '(d) Leases of immovable property from year to year, for any term exceeding one year, or reserving a yearly rent.',
        '(e) Non-testamentary instruments transferring or assigning a decree, order or award that creates such a right of ₹100 or more.'
      ] },
      { type: 'p', text: 'Section 17(1A): contracts to transfer immovable property for consideration, for the purposes of s.53A TPA (part performance), executed on or after the Registration and Other Related Laws (Amendment) Act, 2001 must be registered; otherwise they have no effect for s.53A.' },
      { type: 'h', text: 'Exemptions from clauses (b) and (c) — s.17(2)' },
      { type: 'list', items: [
        'Composition deeds.',
        'Instruments relating to shares in a joint stock company, even if its assets are immovable property.',
        'Debentures not creating an interest in immovables (except security under a registered trust deed), and endorsements or transfers of debentures.',
        'Documents that merely create a right to obtain another document (other than s.17(1A) documents).',
        'Decrees or orders of court, except compromise decrees comprising immovable property outside the subject-matter of the suit.',
        'Government grants of immovable property; partitions by a Revenue Officer; certificates of sale in public auction by a Civil or Revenue Officer.',
        'Loan orders and collateral security under the Land Improvement and Agriculturists’ Loans Acts; orders under the Charitable Endowments Act.',
        'Endorsements on a mortgage-deed acknowledging payment, and receipts not purporting to extinguish the mortgage.'
      ] },
      { type: 'example', text: 'X and Y execute and sign a lease deed for 5 years. It is a lease for a term exceeding one year, so it is compulsorily registrable.' }
    ]
  },
  {
    id: 'drafting-03-t23', title: 'Optional registration; time and place',
    key: 'Section 18 lets parties register instruments below ₹100, leases up to one year, movable-property instruments and wills; documents (other than wills) must be presented within four months of execution in the Sub-Registrar’s office where the property lies.',
    body: [
      { type: 'h', text: 'Optional registration — s.18' },
      { type: 'list', items: [
        'Instruments (other than gifts and wills) creating rights of less than ₹100 in immovable property.',
        'Receipts of consideration for such transactions.',
        'Leases of immovable property for not more than one year, and leases exempted under s.17.',
        'Assignments of decrees, orders or awards creating rights below ₹100.',
        'Instruments (other than wills) creating rights in movable property.',
        'Wills.',
        'All other documents not required by s.17 to be registered.'
      ] },
      { type: 'h', text: 'Time for presentation' },
      { type: 'list', items: [
        'Any document other than a will: within four months from execution. A copy of a decree or order: four months from its date or, if appealable, from when it becomes final.',
        'Several executants at different times: within four months of each execution.',
        'Delay by urgent necessity or unavoidable accident: the Registrar may accept it if the delay does not exceed four further months, on a fine up to ten times the registration fee.',
        'Executed out of India: accepted if presented within four months of its arrival in India, on payment of the proper fee.',
        'Re-registration where a person not duly empowered presented the document: within four months of first becoming aware that the registration is invalid.',
        'A will may be presented or deposited at any time.'
      ] },
      { type: 'h', text: 'Place of registration — s.28 and after' },
      { type: 'p', text: 'Documents affecting immovable property (s.17(1)(a)–(e), s.17(2) so far as it affects immovables, s.18(a)–(c) and (cc)) go to the Sub-Registrar within whose sub-district the whole or some part of the property lies. Other documents may be presented where executed or at any other Sub-Registrar’s office in the State chosen by all executants and claimants. A copy of a decree goes where the decree was made, or, if it does not affect immovables, anywhere all claimants choose. A Registrar may register any document registrable by his Sub-Registrars, and on special cause the officer may attend a person’s residence to accept a document or will.' }
    ]
  },
  {
    id: 'drafting-03-t24', title: 'Effect of registration and non-registration (ss.49–50)',
    key: 'An unregistered compulsorily registrable document does not affect the immovable property or confer a power to adopt and is not evidence of the transaction, but may be evidence of a contract in a specific performance suit or of a collateral transaction; a registered document prevails over unregistered ones.',
    body: [
      { type: 'p', text: 'Section 49: no document required by s.17 or by the TPA to be registered shall, unless registered:' },
      { type: 'list', items: [
        'affect any immovable property comprised in it;',
        'confer any power to adopt; or',
        'be received as evidence of any transaction affecting such property or conferring such power.'
      ] },
      { type: 'p', text: 'Proviso: such an unregistered document may still be received as evidence of a contract in a suit for specific performance, or as evidence of a collateral transaction not required to be effected by registered instrument.' },
      { type: 'p', text: 'Section 50: documents under s.17(1)(a)–(d) and s.18(a)–(b), if duly registered, take effect against every unregistered document relating to the same property (other than a decree or order), whether of the same nature or not.' },
      { type: 'casestudy', text: 'XYZ Pvt. Ltd and DEF Co. LLP contract for the sale of plant and machinery for ₹50 crore; one party signs in Mumbai, the other in Delhi. A dispute arises over identifying the property. Is registration compulsory, where, within what time, and what if it is not registered?', ref: 'cs-01' },
      { type: 'p', text: 'Drafting point: always state in the execution clause where and when each party signs. The four-month clock runs from each execution, and the place of registration depends on where the property lies.' }
    ]
  },
  {
    id: 'drafting-03-t25', title: 'Instruments chargeable with stamp duty (Stamp Act ss.3–6)',
    key: 'Section 3 charges duty on Schedule I instruments executed in India from 1 July 1899, foreign bills and notes negotiated in India, and instruments executed abroad relating to Indian property and received in India; ss.4–6 deal with several instruments, several matters and several descriptions.',
    body: [
      { type: 'p', text: 'The Indian Stamp Act, 1899 is a fiscal statute that levies duty on instruments. A draftsman must know which instruments carry duty, because an unstamped instrument cannot be admitted in evidence or acted upon.' },
      { type: 'h', text: 'Section 3' },
      { type: 'list', items: [
        'Every Schedule I instrument, not previously executed, executed in India on or after 1 July 1899.',
        'Every bill of exchange payable otherwise than on demand, or promissory note, drawn or made out of India on or after that date and accepted, paid, presented, endorsed or negotiated in India.',
        'Every Schedule I instrument (other than a bill or note), not previously executed, executed out of India on or after that date, relating to property situated or anything done or to be done in India, and received in India.'
      ] },
      { type: 'p', text: 'No duty is chargeable on instruments executed by, on behalf of or in favour of the Government where the Government would otherwise pay, or on instruments for sale, transfer or mortgage of a ship or vessel registered under the Merchant Shipping Act, 1894 or the older ship registration Acts.' },
      { type: 'h', text: 'Sections 4–6' },
      { type: 'list', items: [
        's.4: where several instruments complete a single sale, mortgage or settlement, only the principal instrument bears the Schedule I duty and each other bears ₹1. The parties choose the principal instrument, but it must bear the highest duty chargeable on any of them. For issue, sale or transfer of securities, the instrument chargeable under s.9A is the principal one and others bear no duty.',
        's.5: an instrument relating to several distinct matters bears the aggregate of the duties for separate instruments.',
        's.6: an instrument falling under two or more Schedule I descriptions bears only the highest duty. A counterpart or duplicate of a duly stamped instrument bears no more than ₹1.'
      ] },
      { type: 'example', text: 'A sale of a factory is completed by an agreement to sell, a sale deed and a deed of confirmation by a co-owner. Only the principal instrument (normally the sale deed) bears the full conveyance duty; the others pay ₹1 each.' }
    ]
  },
  {
    id: 'drafting-03-t26', title: 'Adjudication and certificate by the Collector (ss.31–32)',
    key: 'Any instrument, executed or not, may be taken to the Collector to determine its duty on a fee of 50 paise to ₹5; once the duty is paid he endorses a certificate, and the instrument is then treated as duly stamped, if brought within one month of execution in India (three months of arrival if executed abroad).',
    body: [
      { type: 'section', name: 'Adjudication as to proper stamp', text: 'Indian Stamp Act, 1899 — s.31(1): When any instrument, whether executed or not and whether previously stamped or not, is brought to the Collector, and the person bringing it applies for his opinion as to the duty with which it is chargeable and pays a fee (not exceeding five rupees and not less than fifty naye paise), the Collector shall determine the duty (if any) with which, in his judgment, the instrument is chargeable.' },
      { type: 'p', text: 'The Collector may call for an abstract of the instrument and an affidavit or other evidence that all facts affecting duty are fully and truly set out, and may refuse to proceed until they are furnished. Evidence furnished cannot be used against the person in civil proceedings except an inquiry into duty, and a person who pays the full duty is relieved of penalties for omitting facts from the instrument.' },
      { type: 'h', text: 'Certificate — s.32' },
      { type: 'list', items: [
        'If the instrument is chargeable and already fully stamped, or the determined duty (or the balance) has been paid, the Collector certifies by endorsement that full duty, stating the amount, has been paid.',
        'If it is not chargeable, he certifies that.',
        'An endorsed instrument is deemed duly stamped (or not chargeable): it is receivable in evidence, may be acted upon and registered as if originally duly stamped.'
      ] },
      { type: 'p', text: 'The Collector cannot endorse an instrument executed in India and brought after one month from execution; one executed abroad and brought after three months from first receipt in India; or one with duty not exceeding ten naye paise, or a bill or note, brought after execution on paper not duly stamped.' },
      { type: 'example', text: 'XYZ Ltd intends to sign an agreement to sell but does not know the duty. It may take the draft (unexecuted) agreement to the Collector under s.31, pay the fee, obtain his determination, pay the duty and get the s.32 endorsement. The executed agreement is then conclusively treated as duly stamped.' }
    ]
  },
  {
    id: 'drafting-03-t27', title: 'Unstamped instruments in evidence and payment of duty (ss.35–37, 61, 10–11, 24)',
    key: 'An unduly stamped instrument is not admitted in evidence or acted upon, but may be admitted on paying the deficit with a penalty of ₹5 or ten times the deficit, whichever is more; once admitted its admission cannot be questioned except under s.61.',
    body: [
      { type: 'section', name: 'Instruments not duly stamped inadmissible in evidence', text: 'Indian Stamp Act, 1899 — s.35: No instrument chargeable with duty shall be admitted in evidence for any purpose by any person having by law or consent of parties authority to receive evidence, or shall be acted upon, registered or authenticated by any such person or by any public officer, unless such instrument is duly stamped.' },
      { type: 'h', text: 'Provisos to s.35' },
      { type: 'list', items: [
        'Admitted on payment of the duty (or deficit) plus a penalty of ₹5, or ten times the duty or deficit if that is more.',
        'An unstamped receipt given by a person who could have been asked for a stamped one is admitted against him on a penalty of ₹1.',
        'A contract made by correspondence of two or more letters is duly stamped if any one letter bears the proper stamp.',
        'Criminal proceedings (other than Chapters XII and XXXVI of the CrPC, 1898) are not barred.',
        'Instruments executed by or for the Government, or bearing the Collector’s s.32 certificate, are admissible.'
      ] },
      { type: 'h', text: 'Sections 36, 37 and 61' },
      { type: 'list', items: [
        's.36: once admitted in evidence, admission cannot be questioned at any later stage of the same suit on the ground of insufficient stamp, except under s.61.',
        's.37: State rules may allow an instrument with a stamp of sufficient amount but improper description to be certified as duly stamped from execution, on payment of duty.',
        's.61: the appellate or revisional court may, of its own motion or on the Collector’s application, review an order admitting an instrument, declare the proper duty, impound the instrument and send it to the Collector, who may prosecute — but not where the duty and penalty are paid, unless the offence was intended to evade duty.'
      ] },
      { type: 'h', text: 'Paying the duty' },
      { type: 'p', text: 'Duty is paid and shown on the instrument by stamps, as the Act provides or as State rules direct; the rules may regulate the description of stamps, the number of impressed stamps and the paper size for bills and notes (s.10). Adhesive stamps may be used for instruments with duty not exceeding ten naye paise, bills and notes drawn out of India, entry as an advocate on a High Court roll, notarial acts, and transfers of shares by endorsement (s.11).' },
      { type: 'p', text: 'Section 24: where property is transferred in consideration of a debt, or subject to payment or transfer of money or stock (whether a charge on the property or not), that debt, money or stock is treated as consideration for ad valorem duty. This does not apply to certificates of sale under Article 18 of Schedule I.' }
    ]
  },
  {
    id: 'drafting-03-t28', title: 'Powers-of-Attorney Act, 1882',
    key: 'A power-of-attorney is any instrument empowering a specified person to act for and in the name of the executant (s.1A, inserted 1982 w.e.f. 22 Oct 1980); the donee may execute in his own name and signature, and acts done in good faith without knowledge of the donor’s death, insanity, insolvency or revocation are protected.',
    body: [
      { type: 'p', text: 'The original 1882 Act had no definition of power-of-attorney. Section 1A was inserted by Act 55 of 1982 with retrospective effect from 22 October 1980: a power-of-attorney includes any instrument empowering a specified person to act for and in the name of the person executing it.' },
      { type: 'p', text: 'A company is a legal person that can contract, own property and sue, but it acts only through human beings, so it often executes powers of attorney. Other entities and individuals use them for agencies, legal representation and similar purposes.' },
      { type: 'h', text: 'Execution under a power-of-attorney — s.2' },
      { type: 'p', text: 'The person giving authority is the donor; the person in whose favour it is made is the donee. The donee may execute any instrument or do anything in and with his own name, signature and seal, by the donor’s authority, and it is as effectual as if done in the donor’s name, signature and seal.' },
      { type: 'h', text: 'Protection of good-faith acts — s.3' },
      { type: 'p', text: 'A person making a payment or doing an act in good faith under a power-of-attorney is not liable merely because the donor had, before then, died, become of unsound mind or insolvent, or revoked the power, if he did not know of it. But the person interested in money so paid keeps the same remedy against the payee as he would have had against the payer.' },
      { type: 'h', text: 'Deposit of originals — s.4' },
      { type: 'list', items: [
        'An instrument creating a power-of-attorney, with execution verified by affidavit, statutory declaration or other evidence, may be deposited in the High Court or District Court within whose jurisdiction it is.',
        'A separate file is kept; anyone may search and inspect it and obtain a certified copy.',
        'A copy presented and stamped or marked becomes a certified copy.',
        'A certified copy is sufficient evidence, without further proof, of the contents and the deposit.',
        'The High Court may make rules and, with the State Government’s concurrence, prescribe fees.'
      ] },
      { type: 'p', text: 'Section 5: a married woman of full age may, as if unmarried, appoint an attorney by a non-testamentary instrument to execute any non-testamentary instrument or do any act she could herself do.' },
      { type: 'example', text: 'Companies prefer a power of attorney over a mere board resolution because its execution is easy to prove; a resolution would require producing the minute books. Section 22 of the Companies Act, 2013 lets a company, by writing under its common seal (if any), empower any person, generally or for specified matters, as its attorney to execute deeds on its behalf in or outside India.' },
      { type: 'draft', title: 'Operative part of a company’s specific power of attorney', lines: [
        "^SPECIFIC POWER OF ATTORNEY",
        "[[KNOW ALL MEN BY THESE PRESENTS that {{Name of the Company}} Limited, a company incorporated under the Companies Act, 2013 and having its registered office at {{address}} (the “Company”),]] [[acting through its Board of Directors pursuant to a resolution passed at its meeting held on {{date}},]] [[doth hereby nominate, constitute and appoint Shri {{name}}, {{designation}} of the Company, as its true and lawful attorney,]]",
        "[[for and in the name and on behalf of the Company, to sign, execute and present for registration the sale deed in respect of the property described in the Schedule hereto, and to admit execution thereof before the Sub-Registrar, {{office}}.]]",
        "[[AND the Company hereby agrees to ratify and confirm all acts lawfully done by the said attorney by virtue of these presents.]]",
        "[[IN WITNESS WHEREOF the Company has caused this power of attorney to be executed on {{date}} by its authorised signatory in the presence of the witnesses below.]]",
        ">For {{Name of the Company}} Limited",
        ">({{Authorised Signatory}})",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}"
      ] }
    ]
  }
];
LEARN.drafting['drafting-03'].cases = {
  'cl-01': { title: 'Chinnaya v. Ramaya', citation: '(1882) 4 Mad. 137', text: 'A lady gifted certain property to her daughter by a deed of gift, directing her to pay an annuity to the donor’s brother, as the donor herself had been doing. On the same day the daughter executed a writing in favour of her uncle agreeing to pay the annuity. Later she refused, arguing that no consideration had moved from him.\n\nThe Madras High Court held that the uncle could sue. Although no part of the consideration received by the niece moved from him, the consideration from her mother was sufficient.\n\nPrinciple: under s.2(d) of the Contract Act, consideration may move from “the promisee or any other person”. Unlike English law, Indian law does not insist that consideration move from the promisee.\n\nDrafting lesson: where a deed confers a benefit on a third person, record in the recitals who provides the consideration and the beneficiary’s undertaking, so the obligation is clearly enforceable.' },
  'cl-02': { title: 'Associated Hotels of India Ltd v. R.N. Kapoor', citation: 'AIR 1959 SC 1262 (the module cites it as A.I.R. (1956) S.C. 1962)', text: 'The question was whether an arrangement letting a person occupy rooms in a hotel building was a lease or a licence.\n\nThe Supreme Court laid down the test: if the document creates an interest in the property, it is a lease; if it only permits another to make use of the property, while legal possession continues with the owner, it is a licence. The question is one of substance, not of words; the label the parties put on the transaction is relevant but not decisive.\n\nDrafting lesson: a “leave and licence” title will not save a document that in substance gives exclusive possession for a term in return for rent. If a licence is intended, keep legal possession and control with the owner, avoid exclusive possession, and make the permission revocable.' },
  'cs-01': { title: 'Registration of a ₹50 crore contract for plant and machinery', citation: 'Module case study', text: 'XYZ Pvt. Ltd and DEF Co. LLP contract for the sale of plant and machinery for ₹50 crore. XYZ’s Managing Director signs in Mumbai and sends it to DEF in Delhi, where its partner signs. A dispute arises over identification of the property.\n\n1. Is registration compulsory? Plant and machinery that is not permanently attached to the earth is movable property. Under s.18(d), instruments creating rights in movable property are optionally registrable, so registration is not compulsory. (If the machinery were permanently embedded so as to be immovable, s.17(1)(b) would make it compulsory, since the value exceeds ₹100.)\n\n2. Where? A document not affecting immovable property may be presented at the Sub-Registrar’s office where it was executed (Mumbai or Delhi), or any other Sub-Registrar’s office in the State where all executing and claiming parties wish it registered.\n\n3. Time? Within four months from execution. With two executions at different times, within four months from each execution.\n\n4. Effect of non-registration? For an optionally registrable document, non-registration does not affect validity. But a registered document under s.18(a)–(b) takes effect against unregistered ones, and registration gives authentic evidence of the description of the machinery — useful in the identification dispute.\n\nThe answer is our reading of the module’s provisions; the module itself poses the questions without answers.' }
};

LEARN.drafting['drafting-04'] = [
  {
    id: 'drafting-04-t01', title: 'Why agreements are reduced to writing',
    key: 'A contract may be oral, written or implied, but a written instrument fixes the bargain, ends disputes over who promised what and is easier to prove; some transactions, such as an assignment of copyright, must be in writing to be enforceable.',
    body: [
      { type: 'p', text: 'Drafting is the ability to set down a thought process in writing so precisely that it can bear the weight of a legal relationship. No profession depends on this skill more than the legal profession. A document speaks for its maker when the maker is not in the room: every written word can advocate, inform, instruct or persuade, and every careless word can be turned against the client.' },
      { type: 'p', text: 'A commercial agreement is not written for the academic satisfaction of its author. Once signed, it must survive the scrutiny of the client, the other party, the other party’s advisers and, if a dispute arises, the court or arbitral tribunal. It must therefore protect the client’s interest to the fullest extent, comply with the law, and be intelligible to everyone who reads it. Good drafting also strengthens negotiation: a clause that is clearly expressed leaves the other side little room for objection.' },
      { type: 'h', text: 'Benefits of a written contract' },
      { type: 'list', items: [
        'Writing the terms down and signing them compels both parties to think about, and be precise about, the obligations they are undertaking. Under an oral bargain it is easy to say “yes” and have second thoughts later.',
        'Parties to an oral contract often remember the terms differently, much as two witnesses to the same accident give different accounts.',
        'A written agreement removes disputes over who promised what.',
        'Certain transactions must be in writing to be enforceable. Under the Copyright Act, 1957, an assignment of copyright or an exclusive licence must be in writing.',
        'If the contract has to be enforced in court, the party relying on it carries the burden of proof; a written instrument sharply narrows the controversy about its terms.'
      ] },
      { type: 'p', text: 'The statutes that shape the documents in this chapter are the Indian Evidence Act, 1872, the General Clauses Act, 1897, the Indian Contract Act, 1872, the Powers-of-Attorney Act, 1882, the Income-tax Act, 1961, the Transfer of Property Act, 1882, the Limitation Act, 1963, the Registration Act, 1908, the Arbitration and Conciliation Act, 1996 and the Negotiable Instruments Act, 1881.' },
      { type: 'example', text: 'A supplier agrees on a telephone call to deliver 500 units “by month-end at the usual rate”. When the buyer refuses delivery on the 31st, saying the agreed date was the 25th and the usual rate was the previous quarter’s, the supplier has only its own recollection to rely on. A one-page purchase agreement stating the quantity, the date and the price would have closed the dispute before it began.' }
    ]
  },
  {
    id: 'drafting-04-t02', title: 'Principles of sound drafting',
    key: 'Prepare an outline, divide the subject on one principle, arrange it logically under headings, and write for the reader in short, active, positive and concrete sentences, keeping related words together and placing emphasis at the end.',
    body: [
      { type: 'p', text: 'An agreement is built before it is written. The draftsman first decides the structure, then the sequence, and only then the words. The following principles, applied consistently, separate a professional instrument from a collection of clauses.' },
      { type: 'h', text: 'Structure' },
      { type: 'list', items: [
        'Prepare an outline before drafting.',
        'Establish a single principle of division and use it to divide the subject matter into major topics.',
        'Arrange the items in a logical sequence.',
        'Give each part an appropriate heading.'
      ] },
      { type: 'h', text: 'Language' },
      { type: 'list', items: [
        'Keep the audience in mind throughout.',
        'Write clearly; use concrete words and be concise.',
        'Avoid gender-specific words as far as possible.',
        'Write in short sentences and punctuate properly.',
        'Prefer the active voice: it is more direct and vigorous than the passive, and it names the person who must act.',
        'Put statements in positive form and make definite assertions; avoid hesitating and non-committal language.',
        'Express co-ordinate ideas in similar form.',
        'Keep related words together, since the position of words is the principal means of showing their relationship.',
        'In summaries keep to one tense, preferably the present.',
        'Place the emphatic words of a sentence at its end.'
      ] },
      { type: 'example', text: 'Weak: “Payment of the invoice may be made by the Buyer, it is expected, within a reasonable period.” Sound: “The Buyer shall pay each invoice within 30 days of its receipt.” The second version is active, positive and definite, names the person bound, fixes the time and puts the operative period at the end of the sentence.' }
    ]
  },
  {
    id: 'drafting-04-t03', title: 'What the law treats as a “document”',
    key: 'The Evidence Act (s.3), the General Clauses Act (s.3(18)) and the IPC (s.29) define a document in almost identical terms: any matter expressed or described on any substance by letters, figures or marks, intended to be used, or which may be used, to record that matter.',
    body: [
      { type: 'p', text: 'Ordinarily, a document is a textual record. In law the word is used far more widely. Three statutes define it in nearly the same words, and together they show that the form or the material is irrelevant: what matters is that something has been recorded so that it can be used later.' },
      { type: 'section', act: 'Indian Evidence Act, 1872', sec: '3', name: 'Definition of “document”', text: '“Document” means any matter expressed or described upon any substance by means of letters, figures or marks, or by more than one of those means, intended to be used, or which may be used, for the purpose of recording that matter.' },
      { type: 'list', items: [
        'A writing is a document.',
        'Words printed, lithographed or photographed are documents.',
        'A map or plan is a document.',
        'An inscription on a metal plate or stone is a document.',
        'A caricature is a document.'
      ] },
      { type: 'section', act: 'General Clauses Act, 1897', sec: '3(18)', name: '“Document” defined', text: '“Document” shall include any matter written, expressed or described upon any substance by means of letters, figures or marks, or by more than one of those means, which is intended to be used, or which may be used, for the purpose of recording that matter.' },
      { type: 'section', act: 'Indian Penal Code, 1860', sec: '29', name: '“Document”', text: 'The word “document” denotes any matter expressed or described upon any substance by means of letters, figures or marks, or by more than one of those means, intended to be used, or which may be used, as evidence of that matter.' },
      { type: 'p', text: 'The term therefore covers instruments, deeds and agreements of every kind, and it extends to electronic records. Note the one difference in emphasis: the Evidence Act and the General Clauses Act speak of recording the matter, while the Penal Code speaks of using it as evidence of the matter, which is why forgery and falsification offences attach to it.' }
    ]
  },
  {
    id: 'drafting-04-t04', title: 'Ten steps to draft a document',
    key: 'Fix the title, identify the parties fully, record the transaction and its consideration, the mode of payment and every term, then provide for execution, attestation, correct stamp duty, registration where required and the number of copies.',
    body: [
      { type: 'p', text: 'A legal document is, at bottom, an orderly statement of the transaction and of every term on which the parties have agreed. Ten steps, followed in sequence, ensure that nothing material is left out.' },
      { type: 'list', items: [
        'Title: choose a title that describes the nature of the transaction in brief.',
        'Parties: identify the parties, or the persons executing on their behalf, with particulars such as father’s or husband’s name, residential or official address, age and, for a company, its date of incorporation.',
        'Transaction and consideration: note down the transaction and the consideration involved.',
        'Payment: state the mode and manner in which the consideration is to be paid.',
        'Terms: set out every term and condition. These define the rights and liabilities of each party and must be in language so precise that only one interpretation is possible. No condition may be left out.',
        'Execution: the document ends with the signatures of the executing parties, with stamp or seal where necessary, and the date and place of execution.',
        'Attestation: where required, the document is witnessed by an independent person who is not a party.',
        'Stamp: a document required to be executed on stamp paper must bear stamp of the value prescribed in the State concerned.',
        'Registration: a document requiring registration must be presented before the appropriate authority within the time allowed after execution.',
        'Copies: the necessary number of copies is prepared, on stamp paper of appropriate value where so required.'
      ] },
      { type: 'example', text: 'For a five-year lease of office premises: title “Lease Deed”; lessor and lessee described in full; rent of ₹2,00,000 a month with a security deposit; payment by the seventh of each month by bank transfer; covenants on use, repairs and sub-letting; signatures of both parties with the date and place; two attesting witnesses; stamp duty as fixed by the State; and registration, which is compulsory because the term exceeds one year.' }
    ]
  },
  {
    id: 'drafting-04-t05', title: 'The range of agreements a professional drafts',
    key: 'Agreements fall into ten working families: business, entity formation, ADR, property, intellectual property, cyber law, banking and finance, labour and employment, private equity funding, and other legal documents such as affidavits, plaints, written statements and notices.',
    body: [
      { type: 'p', text: 'A company secretary in practice is asked to draft or vet documents across the whole life of a business. It helps to know the families into which they fall, because documents in the same family share a structure and a set of standard covenants.' },
      { type: 'list', items: [
        'Business agreements: acquisition, agency, advertising, consultancy, construction, distribution, franchise, foreign collaboration, hire purchase, investment, joint venture, service, shareholders’, stock purchase, technology sharing, sole selling agency, underwriting of shares and debentures, brokerage, dealership, and deeds of indemnity.',
        'Formation of an entity: memorandum and articles of association, partnership deed, LLP incorporation document and LLP agreement, trust deed, conversion of a firm into a company, association of persons agreement, section 8 company documents, and the memorandum and rules of a society.',
        'Alternative dispute resolution: reference to a sole or common arbitrator, model arbitration, conciliation and mediation clauses, mediation agreement, appointment of a sole arbitrator on the other party’s default, reference between partners.',
        'Property: agreement to sell, sale or conveyance deed, leave and licence, lease (building, agricultural land, furnished house), sub-lease, surrender and renewal of lease, development agreement, power of attorney, gift, partition, settlement, relinquishment, simple mortgage, mortgage by conditional sale, mortgage by deposit of title deeds, deed creating a charge.',
        'Intellectual property: patent and technology agreements, licensing, know-how, joint development, software development, copyright licence, trade mark use.',
        'Cyber law: software services, internet services, privacy policy and user agreement, software escrow, website development, payment gateway merchant agreement.',
        'Banking and finance: loan agreement, bank guarantee, promissory note, letter of credit and reimbursement agreement, indemnities to a bank.',
        'Labour and employment: employment agreement, non-disclosure, compensation, collective bargaining, wage agreement, contract labour, appointment of a managing director, on-the-job training.',
        'Private equity funding: business plan, term sheet, warranties and indemnities, disclosure letter, shareholders’ or subscription agreement.',
        'Other legal documents: affidavit, plaint, written statement and notices.'
      ] }
    ]
  },
  {
    id: 'drafting-04-t06', title: 'Power of attorney: general and special',
    key: 'A power of attorney is an instrument by which the donor empowers a person to act for him and in his name; it is a form of agency governed by ss.182–238 of the Contract Act and the Powers-of-Attorney Act, 1882, and is general or special according to whether it covers acts generally or a specified act.',
    body: [
      { type: 'p', text: 'A power of attorney (“PoA”) is an instrument by which one or more specified persons are empowered to act for, and in the name of, the person who executes it, called the donor. The person empowered is the attorney or donee. Many statutes refer to powers of attorney expressly or incidentally, but the instrument is fundamentally a species of agency.' },
      { type: 'section', act: 'Indian Contract Act, 1872', sec: 'Sections 182 to 238', name: 'Agency (Chapter X)', text: 'Chapter X of the Contract Act contains the general law of agency in India: the appointment and authority of agents, the delegation of authority, revocation of authority, the agent’s duty to the principal, the principal’s duty to the agent, and the effect of agency on contracts with third persons. The law of powers of attorney forms part of this general law.' },
      { type: 'p', text: 'The specific statutory provisions on powers of attorney are in the Powers-of-Attorney Act, 1882, which deals with the execution of instruments by attorneys, payments made in good faith under a power that has been revoked, and the deposit of original instruments in court.' },
      { type: 'h', text: 'General and special powers' },
      { type: 'list', items: [
        'General power of attorney: executed generally for certain acts, so that the attorney may act in more than one transaction in the name of the principal. “General” refers to the subject matter: the power must be general in respect of it.',
        'Special power of attorney: executed for a specified act or acts, so that the attorney acts in a single or specified transaction in the name of the principal.'
      ] },
      { type: 'example', text: 'A non-resident who owns flats in Pune and Delhi and holds shares in several companies executes a general power of attorney in favour of his brother, empowering him to manage the properties, collect rent, deal with banks and attend company meetings. The same person later executes a special power of attorney in favour of a cousin solely to sell the Pune flat, receive the price and present the sale deed for registration.' }
    ]
  },
  {
    id: 'drafting-04-t07', title: 'Drafting a general power of attorney',
    key: 'A general power of attorney recites the donor’s properties and interests and the reason for appointing an attorney, appoints the attorney, lists the powers under headings (commercial, property, banking, litigation), ratifies all lawful acts, and is signed before witnesses and a notary.',
    body: [
      { type: 'p', text: 'A general power of attorney has four parts. The preamble identifies the donor and the attorney. The recitals describe the donor’s properties and interests, usually by reference to schedules, and explain why an attorney is needed. The operative part appoints the attorney and lists the powers conferred, grouped under headings so that the scope of each power is clear. The closing part contains the ratification clause, the testimonium and the execution.' },
      { type: 'p', text: 'The ratification clause is essential. By it the donor, for himself and his heirs, executors, administrators and legal representatives, agrees to ratify and confirm everything that the attorney or his substitutes lawfully do under the instrument. Third parties dealing with the attorney rely on this clause.' },
      { type: 'draft', title: 'General Power of Attorney', lines: [
        "^GENERAL POWER OF ATTORNEY",
        "TO ALL TO WHOM THESE PRESENTS SHALL COME:",
        "[[I, {{name}}, son of {{father’s name}}, permanently resident of {{address}} and at present residing at {{address abroad}}, do hereby appoint {{name of attorney}}, son of {{father’s name}}, residing at {{address}}, to be my attorney for me, in my name and on my behalf.]]",
        "[[WHEREAS I own movable and immovable properties in various parts of India described in Schedule I hereto, and have interests as partner, proprietor, shareholder, member, trustee or beneficiary in the firms, companies, associations of persons, trusts and societies described in Schedule II hereto;]]",
        "[[AND WHEREAS I am presently residing outside India and am personally unable to attend to my day-to-day affairs, and it is necessary that I appoint an attorney and confer upon him the powers hereinafter stated;]]",
        "NOW KNOW ALL BY THESE PRESENTS THAT I, the said {{name}}, do hereby nominate, constitute and appoint Shri {{name of attorney}} as my lawful attorney to do, execute and perform all or any of the following acts, deeds and things, namely:",
        "1. Commercial",
        "~1.1 To transact business: [[to commence, transact, manage, carry on and close down any of my businesses and to do all things necessary or connected therewith, including correspondence with any person or authority.]]",
        "~1.2 To buy and sell: [[to buy, receive, store and hold, and to sell, pledge, hypothecate, give on hire or otherwise deal with any goods or movable property.]]",
        "~1.3 To contract: [[to enter into, sign, execute, vary, alter, terminate, suspend and repudiate any contracts.]]",
        "~1.4 Partnership business: [[to act as partner in any firm in which I am or may become a partner, and to commence, carry on, close, dissolve or retire from any such business, including banking operations and the execution of partnership, retirement and dissolution deeds.]]",
        "2. Property",
        "~2.1 To acquire and transfer: [[to purchase, take on lease or mortgage, and to sell, mortgage, charge, lease, grant tenancy of or otherwise deal with any immovable property or any interest therein.]]",
        "~2.2 To manage and maintain: [[to hold, defend possession of, manage and maintain the properties described in Schedule I and any property hereafter acquired by me.]]",
        "~2.3 To receive rents: [[to demand, recover and receive rents, mesne profits, licence fees and other sums receivable in respect of my properties, and to take all necessary steps, by action or otherwise, to recover arrears.]]",
        "~2.4 To pay outgoings: [[to pay all taxes, rates, assessments, charges and other outgoings payable on account of my properties, and to insure them.]]",
        "[[AND I do hereby, for myself, my heirs, executors, administrators and legal representatives, agree to ratify and confirm all and whatsoever my said attorney or his substitute or substitutes shall lawfully do or cause to be done by virtue of these presents.]]",
        "IN WITNESS WHEREOF I, {{name}}, have hereunto set my hand this {{day}} day of {{month}}, {{year}}.",
        ">Signed and delivered by the within-named",
        ">{{Donor}}",
        "WITNESSES:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "Identified by me: {{Advocate}}",
        ">Before me",
        ">Advocate and Notary Public",
        "^SCHEDULE I (Properties)",
        "^SCHEDULE II (Interests in firms, companies and other bodies)"
      ] }
    ]
  },
  {
    id: 'drafting-04-t08', title: 'Special power of attorney to execute a sale deed',
    key: 'A special power of attorney confers authority for one transaction: here, to negotiate and sell a named property, receive the consideration and give receipts, deliver possession, apply for mutation, and execute and present the sale deed for registration.',
    body: [
      { type: 'p', text: 'Because a special power covers a single transaction, its drafting turns on precision. Each power is stated as a separate numbered clause, so that the attorney can show any registering officer or purchaser exactly what he is authorised to do, and nothing beyond it can be implied.' },
      { type: 'p', text: 'A power to sell immovable property must be clear on four points: the property, the authority to fix the price and terms, the authority to receive the consideration and give a valid discharge, and the authority to execute the conveyance and admit its execution before the Sub-Registrar.' },
      { type: 'draft', title: 'Power of Attorney to Execute Sale Deed', lines: [
        "^POWER OF ATTORNEY TO EXECUTE SALE DEED",
        "[[BY THIS POWER OF ATTORNEY, I, {{name}}, son of {{father’s name}}, residing at {{address}}, do hereby appoint {{name of attorney}}, son of {{father’s name}}, residing at {{address}}, to be my attorney for me, in my name and on my behalf:]]",
        "~1. [[To negotiate and sell my property situated at {{address of property}} to any purchaser, at such price and at such time as my said attorney may in his absolute discretion think proper, and for that purpose to execute any document or deed, to present the same for registration and to admit its execution.]]",
        "~2. [[To receive from the purchaser the consideration money for the said property and to give receipts and discharges for the same.]]",
        "~3. [[To deliver physical possession of the said property to the purchaser or the purchaser’s nominee, in such manner as the circumstances of the property permit.]]",
        "~4. [[To apply to the Municipal Corporation of {{city}} for mutation of the said property in the name of the purchaser or his nominee, and to execute all deeds and assurances and do all acts necessary to give full effect to the sale.]]",
        "[[I hereby agree and undertake to ratify all acts, deeds and assurances done, given or executed by my said attorney under the powers conferred by this instrument as if they had been done by me personally.]]",
        "IN WITNESS WHEREOF I, {{name}}, have hereunto set my hand this {{day}} day of {{month}}, {{year}}.",
        ">Signed and delivered by the within-named",
        ">{{Donor}}",
        "WITNESSES:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "Identified by me: {{Advocate}}",
        ">Before me",
        ">Advocate and Notary Public"
      ] }
    ]
  },
  {
    id: 'drafting-04-t09', title: 'Lease: meaning, how made and essentials',
    key: 'Under s.105 TPA a lease transfers a right to enjoy immovable property for a certain time, or in perpetuity, for a premium or rent; a lease from year to year, for more than a year or reserving a yearly rent can be made only by a registered instrument.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '105', name: 'Lease defined', text: 'A lease of immovable property is a transfer of a right to enjoy such property, made for a certain time, express or implied, or in perpetuity, in consideration of a price paid or promised, or of money, a share of crops, service or any other thing of value, to be rendered periodically or on specified occasions to the transferor by the transferee, who accepts the transfer on such terms.\nThe transferor is called the lessor, the transferee is called the lessee, the price is called the premium, and the money, share, service or other thing to be so rendered is called the rent.' },
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '107', name: 'Leases how made', text: 'A lease of immovable property from year to year, or for any term exceeding one year, or reserving a yearly rent, can be made only by a registered instrument.\nAll other leases of immovable property may be made either by a registered instrument or by oral agreement accompanied by delivery of possession.\nWhere a lease of immovable property is made by a registered instrument, such instrument shall be executed by both the lessor and the lessee.' },
      { type: 'h', text: 'Essential elements of a lease' },
      { type: 'list', items: [
        'Parties: the lessor (landlord) and the lessee (tenant).',
        'Subject matter: immovable property. This includes not only land and buildings but benefits arising out of land, such as the right to collect the fruit of a garden, to extract coal or minerals, and rights of ferries, fisheries and market dues. A contract for the right of grazing is not a lease; a mining lease is a lease and not a sale of minerals.',
        'Duration: the right to enjoy must be transferred for a certain time, express or implied, or in perpetuity. The lease may begin now, on a future date or on a contingency bound to happen. It may be dated from a past day for computing the term, but no interest passes to the lessee before execution. In India a lease may be in perpetuity.',
        'Consideration: premium, rent or both. A premium is the price paid for being let into possession (such as salami), even if payable in instalments; rent is the periodic consideration.',
        'Sub-lease: the lessee may transfer the whole or part of his interest by sub-lease unless the contract restrains him. The sub-lessee takes subject to the covenants of the head lease.'
      ] },
      { type: 'example', text: 'An eleven-month lease at a monthly rent can be made orally with delivery of possession, or by a registered instrument. A three-year lease of the same premises can be made only by a registered instrument executed by both parties; an unregistered three-year lease deed does not create the lease it describes.' }
    ]
  },
  {
    id: 'drafting-04-t10', title: 'The lease deed and its covenants',
    key: 'A lease deed demises the premises with fixtures and rights of access, fixes the term, rent, deposit and advance rent, and then sets out the lessee’s covenants, the lessor’s covenants (including quiet enjoyment), the right of re-entry on default and the allocation of stamp duty.',
    body: [
      { type: 'p', text: 'The operative words of a lease deed are “the Lessor hereby demises unto the Lessee”. Everything that follows defines the bargain: what is demised, for how long, for what rent, and on what mutual covenants. A well-drawn lease separates the covenants of each party so that a court can see at once who promised what.' },
      { type: 'list', items: [
        'Lessee’s covenants: to pay rent and electricity charges; not to make structural alterations without written consent; to use the premises only for the stated purpose; not to keep dangerous or offensive materials; not to sub-let or part with possession; to allow the lessor to inspect; to carry out minor repairs up to a stated amount; and to hand back peaceful possession on expiry in the condition received.',
        'Lessor’s covenants: quiet enjoyment without interruption by the lessor or anyone claiming under him; structural and external repairs; upkeep of common areas; payment of rates, taxes and cesses on the premises.',
        'Default: if rent is two months in arrears or a covenant is broken, the lessor may serve notice; if the default continues for one month after notice, the lessee’s rights determine and the lessor may re-enter.',
        'Set-off: if the lessor fails to pay taxes or carry out repairs, the lessee may, after one month’s written notice, do so and set off the cost against rent.'
      ] },
      { type: 'draft', title: 'Lease Deed', lines: [
        "^LEASE DEED",
        "[[This Lease Deed is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[Shri {{name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the LESSOR”, which expression shall, unless repugnant to the context, include his heirs, successors, administrators and assigns) of the ONE PART;]]",
        "^AND",
        "[[Shri {{name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the LESSEE”, which expression shall, unless repugnant to the context, include his heirs, successors, administrators and assigns) of the OTHER PART.]]",
        "WHEREAS",
        "~1. [[The Lessor is in complete possession of the building bearing Municipal No. {{number}}, situated at {{address}} and more particularly described in Schedule I below.]]",
        "~2. [[At the request of the Lessee, the Lessor has agreed to grant a lease of the demised premises for a term of {{number}} years in the manner hereinafter stated.]]",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "1. [[In consideration of the rent hereby reserved and of the covenants hereinafter contained, THE LESSOR HEREBY DEMISES UNTO THE LESSEE ALL THAT the building bearing Municipal No. {{number}} (the “demised premises”), TOGETHER WITH the fixtures and fittings listed in Schedule II and the electrical installations, and the right in common with the Lessor to use the entrances, staircases, landings and passages for ingress and egress.]]",
        "~(i) [[The term shall be {{number}} years commencing on {{date}} and ending on {{date}}.]]",
        "~(ii) [[The Lessee shall pay a monthly rent of ₹{{amount}}, payable by the seventh day of each succeeding calendar month.]]",
        "~(iii) [[The Lessee has paid a security deposit of ₹{{amount}} and advance rent of ₹{{amount}}, the receipt of which the Lessor acknowledges. The deposit shall be refunded on determination of the lease after deducting the cost of damage, if any, other than reasonable wear and tear.]]",
        "2. The Lessee covenants with the Lessor:",
        "~(a) [[to pay the rent on the days and in the manner aforesaid;]]",
        "~(b) [[to pay the charges for electricity consumed in the demised premises;]]",
        "~(c) [[not to make any structural alteration or addition to the demised premises without the previous written consent of the Lessor;]]",
        "~(d) [[to use the demised premises only as the office of the Lessee;]]",
        "~(e) [[not to sub-let, assign or part with possession of the demised premises or any part thereof;]]",
        "~(f) [[to permit the Lessor and his authorised agents to enter at all reasonable times to view the condition of the premises and to carry out repairs;]]",
        "~(g) [[on the expiry or sooner determination of the term, to hand over peaceful possession of the demised premises with the Lessor’s fixtures and fittings in as good condition as received.]]",
        "3. The Lessor covenants with the Lessee:",
        "~(a) [[that the Lessee shall peaceably hold and enjoy the demised premises during the term without interruption by the Lessor or any person lawfully claiming under him;]]",
        "~(b) [[to keep the structure, exterior and drainage of the demised premises in good and tenantable repair;]]",
        "~(c) [[to pay all rates, taxes, cesses and outgoings imposed on the demised premises.]]",
        "4. [[If the rent or any part of it is in arrears for two months, or the Lessee commits a breach of any covenant, the Lessor may serve notice on the Lessee; and if the default is not remedied within one month of such notice, all rights of the Lessee shall determine and the Lessor may re-enter upon the demised premises.]]",
        "5. [[The stamp duty and registration charges on this deed shall be borne by the Lessee.]]",
        "^SCHEDULE I (The demised premises)",
        "^SCHEDULE II (Fixtures and fittings)",
        "| Signed by the Lessor | Signed by the Lessee",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t11', title: 'Leave and licence, and how it differs from a lease',
    key: 'A licence under s.52 of the Easements Act is a personal permission to do something on another’s land that would otherwise be unlawful; unlike a lease under s.105 TPA it transfers no interest in the property, cannot be transferred (s.56) and is terminable by the licensor.',
    body: [
      { type: 'p', text: 'Premises may be let in two ways: by a lease or by a leave and licence agreement. Tenants are best protected by a lease; owners generally prefer a licence. The reason lies in the nature of the right created. A lease, governed by section 105 of the Transfer of Property Act, creates an interest in the property for the lessee during the term, which strengthens a tenant’s ability to hold on even after the term ends. A licence, governed by section 52 of the Indian Easements Act, 1882, creates no title or interest at all.' },
      { type: 'section', act: 'Indian Easements Act, 1882', sec: '52', name: '“Licence” defined', text: 'Where one person grants to another, or to a definite number of other persons, a right to do, or continue to do, in or upon the immovable property of the grantor, something which would, in the absence of such right, be unlawful, and such right does not amount to an easement or an interest in the property, the right is called a licence.' },
      { type: 'section', act: 'Indian Easements Act, 1882', sec: '56', name: 'Licence not transferable', text: 'Unless a different intention is expressed or necessarily implied, a licence to attend a particular place or to do or continue to do a particular act cannot be transferred by the licensee or exercised by his servants or agents.' },
      { type: 'h', text: 'Lease and licence compared' },
      { type: 'list', items: [
        'A lease transfers an interest in the property; a licence transfers none and gives only a personal right to enter and use.',
        'A lessee is entitled to exclusive possession; a licence is ordinarily created where the grantee uses the premises without exclusive possession, the owner retaining possession and control.',
        'A lease right is a right in rem; a licence is a personal privilege, not exercisable by servants or agents and not transferable.',
        'A lease ends only in the manner the law provides; a licence can be terminated by the licensor, after which he may deal with his property as he likes.'
      ] },
      { type: 'p', text: 'The label the parties use does not decide the question. A licence is found where the grantee is allowed to use the premises without becoming entitled to exclusive possession, or where the circumstances and conduct show that only a personal privilege with no legal interest was intended. A person in exclusive possession is prima facie a tenant, but not where the circumstances negative an intention to create a tenancy.' },
      { type: 'caselaw', text: 'Chandulal v. Delhi Municipal Corporation, AIR 1978 Del 174 (FB): a lease transfers an interest in the demised property and creates a right in rem; a licence only makes lawful what would otherwise be unlawful and transfers no interest. After the licence ends, the licensor may resist the licensee as he would a trespasser, using necessary and reasonable force, without a decree of court.', ref: 'cl-01' }
    ]
  },
  {
    id: 'drafting-04-t12', title: 'Drafting a leave and licence agreement',
    key: 'A leave and licence agreement grants permission to use and occupy defined premises for a fixed period for a licence fee, declares the fee to be the standard fee, restricts use and transfer, places utility charges on the licensee, and requires vacant possession at the end.',
    body: [
      { type: 'p', text: 'Every clause of a leave and licence agreement must be consistent with the grant of a personal permission rather than an interest. The licensor grants a licence “to use and occupy”, never a demise. The consideration is a licence fee or compensation, not rent. The licensee may not sub-let, assign or permit anyone else to occupy, because a licence is personal.' },
      { type: 'list', items: [
        'Grant: a licence to use and occupy identified premises, excluding any portion retained by the licensors.',
        'Duration: a fixed period, here two years, from the date the licensee is put in possession.',
        'Licence fee: a monthly sum, which may be paid in advance for the whole period, expressly declared to be the standard licence fee. If the licensee challenges it as not being the standard fee, the agreement ends and the licensee must vacate at once.',
        'Charges: electricity, telephone and similar charges borne directly by the licensee.',
        'Licensee’s covenants: office use only; premises kept in good order, reasonable wear and tear excepted; licensors not liable for theft, fire or other loss; no sub-licensing or parting with occupation; vacant and peaceful possession at the end.'
      ] },
      { type: 'draft', title: 'Leave and Licence Agreement', lines: [
        "^LEAVE AND LICENCE AGREEMENT",
        "[[THIS AGREEMENT OF LEAVE AND LICENCE is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[Shri {{name}} and Shri {{name}}, residing at {{address}} (hereinafter called “the LICENSORS”, which expression shall, unless repugnant to the context, include their heirs, successors, administrators and assigns) of the ONE PART;]]",
        "^AND",
        "[[{{Name of the Licensee}}, having its office at {{address}} (hereinafter called “the LICENSEE”) of the OTHER PART.]]",
        "[[WHEREAS the Licensors are the absolute owners of the office premises described below and are entitled to use, occupy and enjoy the same;]]",
        "[[AND WHEREAS the Licensee has requested the Licensors to permit it to use the said premises on leave and licence basis, which the Licensors have agreed to do on the terms recorded below;]]",
        "NOW THIS AGREEMENT WITNESSETH AND IT IS HEREBY AGREED AS UNDER:",
        "1. [[The Licensors grant to the Licensee, and the Licensee accepts, a licence to use and occupy office premises No. {{number}} on the {{floor}} floor of the building known as {{name}}, {{address}}, save and except one cabin retained by the Licensors (the “licensed premises”).]]",
        "2. [[The licence shall be for a period of two years commencing from the date on which the Licensors put the Licensee in possession of the licensed premises.]]",
        "3. [[The Licensee shall pay to the Licensors a licence fee of ₹{{amount}} per month for the use of the licensed premises, the whole of which, amounting to ₹{{amount}}, shall be paid in advance on the execution of this Agreement. The said fee shall be deemed to be the standard licence fee. If the Licensee challenges the said fee before any court or forum as not being the standard licence fee, this Agreement shall forthwith come to an end and the Licensee shall immediately hand over vacant and peaceful possession.]]",
        "4. [[In addition, the Licensee shall pay directly the charges for electricity consumed in the licensed premises as per the separate meter installed for the purpose.]]",
        "5. The Licensee covenants with the Licensors:",
        "~(a) [[to use the licensed premises as an office only and for no other purpose;]]",
        "~(b) [[to keep the licensed premises in good order and condition, reasonable wear and tear excepted;]]",
        "~(c) [[not to hold the Licensors responsible for any loss or damage from theft, fire or other cause to the licensed premises or to property brought into them;]]",
        "~(d) [[not to sub-let, give on leave and licence or otherwise permit anyone to use or occupy the licensed premises or any part thereof;]]",
        "~(e) [[on the expiry or earlier termination of this licence, to hand over the licensed premises to the Licensors in the same condition as when possession was received.]]",
        "6. [[Nothing in this Agreement shall be construed as creating a lease or any interest in the licensed premises in favour of the Licensee, whose right is a bare personal licence to use them.]]",
        "| Signed by the Licensors | Signed by the Licensee",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t13', title: 'Mortgage: meaning and the six kinds',
    key: 'A mortgage transfers an interest in specific immovable property to secure a loan, a debt or performance of an engagement giving rise to pecuniary liability; s.58 TPA recognises simple, conditional sale, usufructuary, English, deposit of title deeds and anomalous mortgages.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(a)', name: '“Mortgage”, “mortgagor”, “mortgagee” defined', text: 'A mortgage is the transfer of an interest in specific immovable property for the purpose of securing the payment of money advanced or to be advanced by way of loan, an existing or future debt, or the performance of an engagement which may give rise to a pecuniary liability.\nThe transferor is called a mortgagor, the transferee a mortgagee; the principal money and interest of which payment is secured for the time being are called the mortgage-money, and the instrument (if any) by which the transfer is effected is called a mortgage-deed.' },
      { type: 'h', text: 'The six kinds of mortgage' },
      { type: 'list', items: [
        'Simple mortgage: without delivering possession, the mortgagor binds himself personally to pay the mortgage-money and agrees, expressly or impliedly, that on default the mortgagee may cause the property to be sold and the proceeds applied in payment.',
        'Mortgage by conditional sale: the mortgagor ostensibly sells the property on condition that on default of payment on a certain date the sale becomes absolute, or on payment the sale becomes void, or on payment the buyer re-transfers the property to the seller.',
        'Usufructuary mortgage: the mortgagor delivers possession, or binds himself to do so, and authorises the mortgagee to retain it until payment and to receive the rents and profits in lieu of interest, in payment of the mortgage-money, or partly in each way.',
        'English mortgage: the mortgagor binds himself to repay on a certain date and transfers the property absolutely to the mortgagee, subject to a proviso that he will re-transfer it on payment as agreed.',
        'Mortgage by deposit of title deeds (equitable mortgage): a person delivers to a creditor or his agent documents of title to immovable property with intent to create a security on it. It may be made only in towns notified by the State Government in the Official Gazette.',
        'Anomalous mortgage: any mortgage that is not one of the above.'
      ] },
      { type: 'example', text: 'A company borrowing ₹5 crore from a bank deposits the title deeds of its Mumbai factory with the bank’s branch in Mumbai, a notified town. No mortgage deed is executed; the deposit with intent to create security is itself the mortgage. The bank records the transaction in a memorandum of deposit and the company files the charge with the Registrar of Companies.' }
    ]
  },
  {
    id: 'drafting-04-t14', title: 'Simple mortgage deed and mortgage by conditional sale',
    key: 'A simple mortgage deed records the loan, the mortgagor’s personal covenant to repay with interest, the property charged and the mortgagee’s right to have it sold on default; a deed of mortgage by conditional sale is framed as a sale that becomes absolute on default or void on repayment.',
    body: [
      { type: 'p', text: 'The two deeds look different because the transactions are different. In a simple mortgage the mortgagor keeps possession and gives a personal covenant to pay; the security is the mortgagee’s right to have the property sold through the court. In a mortgage by conditional sale the transaction is drawn as an ostensible sale with a condition; the condition must be embodied in the same document for the transaction to be a mortgage rather than a sale with an option to repurchase.' },
      { type: 'draft', title: 'Simple Mortgage Deed', lines: [
        "^SIMPLE MORTGAGE DEED",
        "[[This Deed of Mortgage is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[{{Name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the MORTGAGOR”) of the ONE PART]]",
        "^AND",
        "[[{{Name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the MORTGAGEE”) of the OTHER PART.]]",
        "[[WHEREAS the Mortgagor is the absolute owner of the property described in the Schedule hereto, free from all encumbrances;]]",
        "[[AND WHEREAS the Mortgagor has requested the Mortgagee to lend him ₹{{amount}}, which the Mortgagee has agreed to do on the Mortgagor repaying the same with interest and securing it by a mortgage of the said property;]]",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "1. [[In consideration of ₹{{amount}} paid by the Mortgagee to the Mortgagor (the receipt of which the Mortgagor acknowledges), the Mortgagor covenants to repay the said sum with interest at {{rate}} per cent per annum on or before {{date}}.]]",
        "2. [[For securing the said repayment, the Mortgagor hereby mortgages to the Mortgagee the property described in the Schedule hereto.]]",
        "3. [[If the Mortgagor fails to repay the mortgage-money with interest as aforesaid, the Mortgagee shall be entitled to cause the mortgaged property to be sold and to apply the sale proceeds towards the mortgage-money, and if the proceeds are insufficient, to recover the balance from the Mortgagor personally.]]",
        "4. [[The Mortgagor shall not sell, mortgage or otherwise encumber the mortgaged property until the mortgage-money is repaid.]]",
        "^THE SCHEDULE ABOVE REFERRED TO",
        "| Signed by the Mortgagor | Signed by the Mortgagee",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] },
      { type: 'draft', title: 'Operative part of a deed of mortgage by conditional sale', lines: [
        "^DEED OF MORTGAGE BY CONDITIONAL SALE",
        "NOW THIS DEED WITNESSETH AS UNDER:",
        "1. [[In consideration of ₹{{amount}} paid by the Mortgagee to the Mortgagor, the Mortgagor hereby sells to the Mortgagee the property described in the Schedule hereto, subject to the condition that if the Mortgagor repays the said sum with interest at {{rate}} per cent per annum on or before {{date}}, this sale shall become void.]]",
        "2. [[If the Mortgagor fails to repay the said sum with interest on or before the said date, the sale shall become absolute.]]",
        "3. [[Until default, the Mortgagor shall remain in possession of the mortgaged property.]]",
        "^THE SCHEDULE ABOVE REFERRED TO"
      ] }
    ]
  },
  {
    id: 'drafting-04-t15', title: 'Gift: definition and essential elements',
    key: 'Under s.122 TPA a gift is the voluntary transfer of existing movable or immovable property without consideration by a donor to a donee who accepts it during the donor’s lifetime and while he is still capable of giving; if the donee dies before acceptance the gift is void.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '122', name: '“Gift” defined', text: '“Gift” is the transfer of certain existing movable or immovable property made voluntarily and without consideration, by one person, called the donor, to another, called the donee, and accepted by or on behalf of the donee.\nSuch acceptance must be made during the lifetime of the donor and while he is still capable of giving. If the donee dies before acceptance, the gift is void.' },
      { type: 'h', text: 'Essential elements' },
      { type: 'list', items: [
        'Voluntary: the transfer must be the donor’s free act. A gift procured by undue influence is voidable, and a suit to set it aside lies within three years under the Limitation Act, 1963.',
        'Without consideration: the complete absence of consideration is essential. Where any benefit measurable in money moves in return, the transaction ceases to be a gift.',
        'Donor: any person who is sui juris may give any property in which he is absolutely entitled.',
        'Donee: any person, sui juris or not, may receive a gift. A minor may accept a gift that is not onerous.',
        'Competence: the donor must be competent to contract. A gift by a minor is void.',
        'Subject matter: any property, real or personal, corporeal or incorporeal, that is existing. Future property and a mere expectancy, such as the chance of succeeding to a living person’s estate, cannot be gifted.',
        'Transfer: the donor must transfer the property voluntarily and without consideration.',
        'Acceptance: express, or inferred from the donee’s possession of the property or of the gift deed. A minor’s guardian may accept for him. If the donor dies after acceptance but before registration, the gift may be completed by registration after his death.'
      ] },
      { type: 'caselaw', text: 'Shakuntala v. State of Haryana: one of the essential requirements of a gift is that it is made by the donor without consideration.', ref: 'cl-02' },
      { type: 'caselaw', text: 'N.M. Thakker v. P.M. Thakker: execution of a registered gift deed, acceptance of the gift and delivery of the property together make the gift complete.', ref: 'cl-03' }
    ]
  },
  {
    id: 'drafting-04-t16', title: 'How a gift is made, and drafting gift deeds',
    key: 'Under s.123 TPA a gift of immovable property must be made by a registered instrument signed by or for the donor and attested by at least two witnesses; a gift of movables may be made either by such an instrument or by delivery.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '123', name: 'Transfer how effected', text: 'For the purpose of making a gift of immovable property, the transfer must be effected by a registered instrument signed by or on behalf of the donor, and attested by at least two witnesses.\nFor the purpose of making a gift of movable property, the transfer may be effected either by a registered instrument signed as aforesaid or by delivery. Such delivery may be made in the same way as goods sold may be delivered.' },
      { type: 'p', text: 'A gift of immovable property is therefore compulsorily registrable under the Registration Act, 1908. Intention alone, however clearly expressed, does not complete it.' },
      { type: 'caselaw', text: 'Gomtibai v. Mattula: a mere intention to give away property does not effect the transfer; a registered gift deed is necessary for the gift to be complete in law.', ref: 'cl-04' },
      { type: 'h', text: 'Gift of movables' },
      { type: 'p', text: 'Where a movable is gifted by delivery, the donor must have done everything in his power to put the subject of the gift within the donee’s power to take possession. Gifts of actionable claims, such as shares and insurance policies, by gift deed have been upheld. Mere book entries in favour of a wife, or a bank deposit where the donor keeps the certificate, are not gifts because nothing is delivered; a transfer from the donor’s account to the donee’s account is a valid gift.' },
      { type: 'draft', title: 'Deed of Gift of Movable Property', lines: [
        "^DEED OF GIFT OF MOVABLE PROPERTY",
        "[[I, {{name}}, residing at {{address}}, do hereby make a gift of the ornaments and jewellery specified in the Schedule hereunder written to my daughter, Miss {{name}}, out of natural love and affection, on the occasion of her marriage, and I have this day delivered the same into her possession.]]",
        "^SCHEDULE (Ornaments and jewellery)",
        "| Signed by the Donor | Accepted by the Donee",
        "| {{signature}} | {{signature}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] },
      { type: 'draft', title: 'Deed of Gift of Immovable Property', lines: [
        "^DEED OF GIFT",
        "[[THIS DEED OF GIFT is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[Mr. {{name}}, son of {{father’s name}}, residing at {{address}} (hereinafter called “the DONOR”) of the ONE PART]]",
        "^AND",
        "[[Mr. {{name}}, son of {{father’s name}}, residing at {{address}} (hereinafter called “the DONEE”) of the OTHER PART.]]",
        "[[WHEREAS the Donor is the absolute owner of the property described in the Schedule hereto, free from all encumbrances;]]",
        "[[AND WHEREAS the Donee is the son of the Donor, and the Donor, out of natural love and affection for him, is desirous of making a gift of the said property to him;]]",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "1. [[In consideration of natural love and affection, the Donor hereby transfers by way of gift to the Donee ALL THAT the property described in the Schedule hereto, TO HOLD the same unto the Donee absolutely.]]",
        "2. [[The Donor has this day delivered possession of the said property to the Donee.]]",
        "3. [[The Donee hereby accepts the said gift, in token whereof he has signed this deed.]]",
        "4. [[The market value of the property for the purpose of stamp duty is ₹{{amount}}.]]",
        "^THE SCHEDULE ABOVE REFERRED TO",
        "| Signed by the Donor | Accepted and signed by the Donee",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses (attesting):",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t17', title: 'Sale deed and agreement to sell',
    key: 'An agreement to sell records the terms on which property will be sold; the sale deed (conveyance deed), executed after those terms are complied with, transfers absolute ownership, must be attested by at least two witnesses and is compulsorily registrable.',
    body: [
      { type: 'p', text: 'A sale of immovable property is usually completed in two stages. First the parties sign an agreement to sell, which fixes the price, the earnest money, the date for completion and the conditions each party must satisfy. Then, once those conditions are met, the seller executes the sale deed. The agreement creates obligations; the sale deed transfers ownership.' },
      { type: 'p', text: 'The sale deed is the principal evidence of the sale and of the buyer’s ownership. It is also the root of title for any later sale by the buyer, which is why it is often called the conveyance deed.' },
      { type: 'h', text: 'Before the sale deed is executed' },
      { type: 'list', items: [
        'The buyer verifies the seller’s title.',
        'The buyer checks for any charge or encumbrance and verifies the encumbrance status at the Sub-Registrar’s office. Unless the buyer agrees to take subject to it, the seller repays the loan and clears the title.',
        'Subject to the agreement, the seller pays all statutory and periodic dues up to the date of sale: cess, property tax, water and electricity charges, society and maintenance charges.',
        'The seller obtains every clearance, approval and permission needed to transfer the property.'
      ] },
      { type: 'h', text: 'Execution' },
      { type: 'p', text: 'All parties execute the deed and sign every page. At least two witnesses attest it, giving their full names, signatures and addresses. A sale deed of immovable property must be registered at the Sub-Registrar’s office having jurisdiction.' },
      { type: 'example', text: 'Priya agrees in March to buy a flat for ₹80 lakh, paying ₹8 lakh as earnest money, with completion fixed for June. In April the encumbrance search shows a housing loan on the flat. The seller repays the loan, obtains the bank’s no-dues letter and the release of the original title deeds, and the sale deed is executed and registered in June. Until registration, Priya has a contractual right, not ownership.' }
    ]
  },
  {
    id: 'drafting-04-t18', title: 'Agreement for sale of a house',
    key: 'An agreement for sale identifies the property by boundaries and area, records the price and earnest money, fixes the date for the sale deed, requires the seller to prove marketable title and deliver it free of encumbrances, apportions outgoings and provides compensation for default.',
    body: [
      { type: 'p', text: 'The agreement for sale is drawn to protect both sides during the interval before completion. The purchaser needs the right to inspect the title and recover the earnest money if the title fails. The seller needs certainty about the balance price and the completion date. Each clause below answers one of those needs.' },
      { type: 'draft', title: 'Agreement for Sale of House', lines: [
        "^AGREEMENT FOR SALE OF HOUSE",
        "[[This Agreement is made at {{place}} on this {{day}} day of {{month}}, {{year}}]]",
        "^BETWEEN",
        "[[{{Name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the SELLER”) of the ONE PART]]",
        "^AND",
        "[[{{Name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the PURCHASER”) of the OTHER PART.]]",
        "NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:",
        "1. [[The Seller agrees to sell and the Purchaser agrees to purchase, for ₹{{amount}} (Rupees {{in words}} only), House No. {{number}}, owned and possessed by the Seller as absolute owner, situated at {{address}}, admeasuring {{area}} square metres, together with all buildings, structures, outhouses, rights, easements and privileges, and bounded as follows:]]",
        "| North | South | East | West",
        "| {{boundary}} | {{boundary}} | {{boundary}} | {{boundary}}",
        "2. [[The Purchaser has paid ₹{{amount}} as earnest money by cheque/demand draft No. {{number}} dated {{date}} drawn on {{bank}}, and the balance of ₹{{amount}} shall be paid at the time of execution of the sale deed before the registering officer.]]",
        "3. [[The sale deed shall be executed on or before {{date}}, whereupon the Purchaser shall be entitled to immediate possession of the property.]]",
        "4. [[The Seller guarantees his sole and absolute title to the property and shall enter into all the usual covenants.]]",
        "5. [[The property is free from all encumbrances.]]",
        "6. [[Within two days from today the Seller shall produce all title deeds of the property for inspection by the Purchaser or his nominee at {{place}}. If the Seller is unable to prove a marketable title, the Purchaser may cancel this Agreement and the Seller shall immediately refund the earnest money.]]",
        "7. [[All taxes and outgoings up to the date of completion shall be borne by the Seller and thereafter by the Purchaser; all rents and profits up to that date shall belong to the Seller and thereafter to the Purchaser.]]",
        "8. [[If the Seller defaults in performing any condition of this Agreement, he shall pay ₹{{amount}} to the Purchaser as compensation; and if the Purchaser defaults, the earnest money shall stand forfeited.]]",
        "IN WITNESS WHEREOF the parties have signed this Agreement on the day and year first above written.",
        "| Signed by the Seller | Signed by the Purchaser",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t19', title: 'Agreement to sell patent rights',
    key: 'An agreement to assign patent rights records the patentee’s rights, the consideration, the patentee’s promise to execute a deed of assignment and communicate later improvements, and the assignee’s promise not to cause revocation, with liquidated compensation if it does.',
    body: [
      { type: 'p', text: 'The same two-stage pattern as a sale of land applies to intellectual property. The agreement to sell fixes the bargain; a separate deed of assignment vests the patent in the assignee. Two covenants are characteristic: the patentee promises to pass on improvements to the invention, so that the assignee is not left with an outdated patent, and the assignee promises not to do anything that leads to revocation, since the patentee may still have money to receive.' },
      { type: 'draft', title: 'Agreement to Sell Patent Rights', lines: [
        "^AGREEMENT TO SELL PATENT RIGHTS",
        "[[THIS AGREEMENT is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[{{Name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the PATENTEE”, which expression shall include his successors, executors, administrators, legal representatives and assigns) of the ONE PART]]",
        "^AND",
        "[[{{Name}}, son of {{father’s name}}, resident of {{address}} (hereinafter called “the ASSIGNEE”, which expression shall include his successors, executors, administrators, legal representatives and assigns) of the OTHER PART.]]",
        "WHEREAS",
        "~1. [[The Patentee is the inventor of {{invention}} and holds the patent rights described in Schedule I hereto for the exclusive manufacture and marketing of products made by the patented process.]]",
        "~2. [[The Assignee has offered to purchase all the rights and interests of the Patentee in the said patent, and the Patentee has agreed to sell them on the terms appearing below.]]",
        "NOW IT IS HEREBY AGREED AS FOLLOWS:",
        "1. Agreement to assign. [[In consideration of ₹{{amount}} paid by the Assignee (the receipt of which the Patentee acknowledges) and a further sum of ₹{{amount}} payable on execution of the deed of assignment, the Patentee shall assign to the Assignee all his rights and interests in the said patent.]]",
        "2. Deed of assignment. [[The Patentee shall execute a deed of assignment and do all things necessary to vest the said patent in the Assignee.]]",
        "3. Patentee’s covenant. [[The Patentee shall communicate to the Assignee every improvement made by him in the said invention and shall assist the Assignee in obtaining a patent for each improvement, which shall vest in the Assignee on the same terms as if it had formed part of the original invention.]]",
        "4. Assignee’s covenant. [[The Assignee shall not do anything that results in revocation of the said patent and, if revocation occurs by reason of his act, shall pay to the Patentee ₹{{amount}} as liquidated damages.]]",
        "IN WITNESS WHEREOF the parties have signed this Agreement on the day and year first above written.",
        "^SCHEDULE I (Patent rights)",
        "| The Patentee | The Assignee",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t20', title: 'Alternative dispute resolution: arbitration, conciliation and mediation',
    key: 'ADR settles disputes without courts or a trial through a neutral third party; in arbitration the tribunal makes a binding award with little room for appeal, in conciliation the conciliator proposes terms that bind only once both sides sign, and in mediation the parties themselves decide.',
    body: [
      { type: 'p', text: 'Alternative dispute resolution (ADR) is the settlement of disputes, or their resolution to an amicable result, without the intervention of judicial institutions and without a trial. It is available for civil, commercial, industrial and family matters, and is particularly useful where the parties cannot begin negotiations on their own.' },
      { type: 'p', text: 'ADR is non-adversarial: the parties work together to reach the best resolution for everyone, usually with the help of a neutral third party who helps them communicate and discuss their differences. It reduces the burden on courts, preserves co-operation and allows creative, collaborative bargaining that “expands the pie” to meet the interests behind each side’s demands.' },
      { type: 'h', text: 'The three forms compared' },
      { type: 'list', items: [
        'Arbitration: the dispute is submitted to an arbitral tribunal, which makes a decision called an award. The award is ordinarily binding. The procedure is less formal than a trial and the rules of evidence are relaxed. There is generally no appeal on the merits and, apart from interim measures, very little scope for judicial intervention.',
        'Conciliation: a non-binding procedure in which an impartial conciliator assists the parties to reach a mutually satisfactory settlement. The parties may accept or reject the conciliator’s recommendations, but once both sign the settlement agreement drawn up by the conciliator, it is final and binding on them.',
        'Mediation: an impartial mediator helps the parties communicate so that they can settle the dispute themselves. The mediator does not decide anything; control of the outcome stays with the parties.'
      ] },
      { type: 'example', text: 'A franchisor and franchisee fall out over royalty calculations. If their agreement contains an arbitration clause, an arbitrator decides and the award binds both. Under a conciliation clause, the conciliator would propose terms that bind only when both sign the settlement. Under a mediation clause, the mediator would help them negotiate, but either may walk away and the mediator imposes nothing.' }
    ]
  },
  {
    id: 'drafting-04-t21', title: 'Reference to arbitration and model arbitration clauses',
    key: 'An existing dispute is sent to arbitration by an agreement of reference naming the arbitrator and the points in dispute; future disputes are covered by an arbitration clause in the main contract, which may name an arbitrator, an appointing authority or an institution’s rules.',
    body: [
      { type: 'p', text: 'Two kinds of document bring a dispute to arbitration. A clause in the main contract covers disputes that may arise in future. An agreement of reference is made after a dispute has arisen; it names the arbitrator, sets out the points of dispute and may regulate the procedure, the time for the award and costs. Both are governed by the Arbitration and Conciliation Act, 1996.' },
      { type: 'draft', title: 'Agreement of Reference to Common Arbitrator', lines: [
        "^AGREEMENT OF REFERENCE TO COMMON ARBITRATOR",
        "[[THIS AGREEMENT is made at {{place}} on this {{day}} day of {{month}}, {{year}} between Mr. {{A}}, son of {{father’s name}}, residing at {{address}} (the “Party of the First Part”), and Mr. {{B}}, son of {{father’s name}}, residing at {{address}} (the “Party of the Second Part”).]]",
        "[[WHEREAS by a building contract dated {{date}} the Party of the First Part entrusted to the Party of the Second Part the construction of a building on his plot at {{address}};]]",
        "[[AND WHEREAS the construction has reached the first-floor level, the Party of the Second Part is pressing for further payments which the Party of the First Part disputes, and the work has come to a standstill;]]",
        "[[AND WHEREAS disputes have arisen on the interpretation of the said contract, the quality of construction and delay, and the contract provides for reference of disputes to a common arbitrator under the Arbitration and Conciliation Act, 1996;]]",
        "NOW IT IS AGREED AS FOLLOWS:",
        "1. [[The following points of dispute arising out of the said contract are referred to the sole arbitration of Mr. {{name}}, Architect:]]",
        "~(a) [[whether the work has been carried out according to the sanctioned plans and specifications;]]",
        "~(b) [[whether the Party of the Second Part has delayed the construction;]]",
        "~(c) [[whether the Party of the Second Part has been overpaid for the work done;]]",
        "~(d) [[whether the Party of the First Part is bound to make any further payment for work actually done;]]",
        "~(e) [[all other claims of either party against the other arising out of the said contract.]]",
        "2. [[The Arbitrator shall allow the parties to file their claims, contentions and documents within such reasonable time as he directs, and shall hear them in person or through advocates, but shall not be bound to take oral evidence or permit cross-examination.]]",
        "3. [[The Arbitrator shall make his award within four months of service of a copy of this Agreement on him, with power to extend the time with the consent of both parties. He shall not make any interim award.]]",
        "4. [[The Arbitrator may award costs of and incidental to the arbitration as he thinks fit.]]",
        "5. [[Subject to the Arbitration and Conciliation Act, 1996, the award shall be binding on the parties.]]",
        "IN WITNESS WHEREOF the parties have signed this Agreement on the day and year first above written.",
        "| Signed by Mr. {{A}} | Signed by Mr. {{B}}",
        "| {{signature}} | {{signature}}",
        "In the presence of:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] },
      { type: 'h', text: 'Model arbitration clauses' },
      { type: 'draft', title: 'Model arbitration clauses', lines: [
        "1. Named arbitrator, with fall-back. [[Every dispute, difference or question which may at any time arise between the parties or any person claiming under them, touching or arising out of this Agreement or its subject matter, shall be referred to the arbitration of {{name}}, or if he is unable or unwilling to act, to an arbitrator agreed between the parties, or failing agreement, nominated by {{appointing authority}}; and the decision of the arbitrator shall be final and binding on the parties.]]",
        "2. Institutional arbitration. [[Any dispute, difference or question arising out of or in respect of this Agreement, any breach of its terms or the compensation payable for it, shall be referred to arbitration by the {{name of Chamber of Commerce or Association}} under its rules, and the award so made shall be binding on the parties.]]",
        "3. Partnership deed. [[All disputes between the partners as to the interpretation, operation or effect of any clause of this deed, or any other difference between them which cannot be resolved mutually, shall be referred to the arbitration of {{name}}, failing whom to an arbitrator chosen by the partners in writing, whose decision shall bind the partners.]]"
      ] }
    ]
  },
  {
    id: 'drafting-04-t22', title: 'Conciliation and mediation clauses; the mediation agreement',
    key: 'A conciliation clause refers disputes to a conciliator under the Arbitration and Conciliation Act, 1996; a mediation clause makes mediation a condition precedent to other remedies, fixes time limits for the session and for appointing a mediator, and shares the costs equally.',
    body: [
      { type: 'draft', title: 'Model conciliation clauses', lines: [
        "1. [[Where, in the event of a dispute arising out of or relating to this contract, the parties wish to seek an amicable settlement of that dispute by conciliation, the conciliation shall take place in accordance with the Arbitration and Conciliation Act, 1996 as in force at present.]]",
        "2. [[If any dispute arises between the parties out of or relating to this contract or any defined legal relationship associated with it, the parties shall refer it to a sole conciliator for amicable settlement. The conciliator shall be appointed by mutual consent, failing which by {{person or institution}}. The conciliation shall be conducted in accordance with the rules of conciliation under the Arbitration and Conciliation Act, 1996.]]"
      ] },
      { type: 'p', text: 'A mediation clause differs according to whether the mediator or institution is identified in advance. Where it is, the clause commits the parties to mediate under that institution’s procedure before pursuing other remedies. Where it is not, the clause must supply the machinery: a written notice to begin, a time within which the session must be held, a time within which the parties must agree on a mediator, and an appointing body if they fail. In both, the costs of mediation are shared equally, excluding each party’s own counsel fees.' },
      { type: 'draft', title: 'Mediation clause where no mediator is named', lines: [
        "Agreement to mediate disputes. [[If any dispute arises between the parties in relation to or out of this Agreement and is not resolved by negotiation, the parties shall submit it to mediation, and participation in mediation shall be a condition precedent to any party pursuing any other remedy.]] [[Any party may give written notice to the other of its desire to commence mediation, and a mediation session shall take place within {{30}} days of such notice.]] [[If the parties are unable to agree on a mediator within {{7}} days of the notice, any party may apply to {{mediation organisation}} for the appointment of a mediator.]] [[The parties shall share equally the costs of the mediation, which shall not include the costs incurred by a party for representation by counsel.]]"
      ] },
      { type: 'h', text: 'The mediation agreement' },
      { type: 'p', text: 'Once a mediator is chosen, the parties and the mediator sign a mediation agreement. Its core terms are: the nature of mediation (an agreement-reaching process in which the mediator has no power to decide, cannot give individual legal advice and works for all parties); the scope of the mediation, settled by the parties with the mediator’s concurrence early in the process; and its voluntary character, under which any party may withdraw or suspend at any time and the mediator may suspend or terminate if an impasse is reached, the process threatens an unreasonable result, or the mediator can no longer perform the facilitative role.' }
    ]
  },
  {
    id: 'drafting-04-t23', title: 'Employment agreements',
    key: 'An employment agreement records the parties, start date, job title and description, place and hours of work, probation, salary, restrictive covenants, holidays and terms such as deductions, expenses and notice; it should be fair, comply with State laws and incorporate the policies it refers to.',
    body: [
      { type: 'p', text: 'An employment agreement is made between employer and employee. It describes the job, its title and the duties expected, so that the employee knows his place in the organisation and what is required of him. An agreement that is just and fair produces committed employees; one that is vague produces disputes. Many contracts refer loosely to “the policies and procedures by which the employee will be bound”; the employer should give the employee every policy and document the contract refers to.' },
      { type: 'h', text: 'Usual contents' },
      { type: 'list', items: [
        'Names of the parties.',
        'Starting date of employment.',
        'Title and description of the job.',
        'Location of work and hours of work.',
        'Probationary period.',
        'Salary.',
        'Restrictive terms, such as non-compete and confidentiality.',
        'Holidays.',
        'Other terms: deductions, permissible expenses, notice period.'
      ] },
      { type: 'h', text: 'Before finalising' },
      { type: 'list', items: [
        'Identify the long-term staffing requirement.',
        'Distinguish employees who are “workmen” from those who are not, since labour laws apply differently.',
        'Bear in mind the local laws of the State.',
        'Issue appointment letters that define the terms and conditions clearly.',
        'Where necessary, put in place contracts with clauses for wages, benefits, non-compete, confidentiality, term and termination.',
        'Use fixed-term contracts for workmen where the requirement is for a fixed period.'
      ] },
      { type: 'draft', title: 'Core clauses of an employment agreement', lines: [
        "^AGREEMENT FOR EMPLOYMENT",
        "1. Appointment. [[The Company appoints the Employee as {{designation}} with effect from {{date}}, and the Employee accepts the appointment on the terms of this Agreement.]]",
        "2. Probation. [[The Employee shall be on probation for {{six}} months, which the Company may extend, and shall be confirmed in writing on satisfactory completion.]]",
        "3. Place and hours. [[The Employee shall work at {{location}}, or at such other place as the Company may require, during the hours fixed by the Company from time to time.]]",
        "4. Remuneration. [[The Company shall pay the Employee a gross salary of ₹{{amount}} per month, subject to deduction of tax at source and other statutory deductions.]]",
        "5. Confidentiality. [[The Employee shall not, during or after employment, disclose any confidential information of the Company to any person except in the proper performance of his duties.]]",
        "6. Exclusive service. [[During employment the Employee shall devote his whole time to the Company and shall not engage in any other business or employment without its prior written consent.]]",
        "7. Termination. [[Either party may terminate this Agreement by giving {{one month’s}} notice in writing or salary in lieu of notice.]]",
        "| For the Company | The Employee",
        "| {{Authorised signatory}} | {{signature}}",
        "In the presence of:",
        "~1. {{Name, designation and address}}",
        "~2. {{Name, designation and address}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t24', title: 'Settlement agreements and the family arrangement',
    key: 'A settlement agreement resolves a dispute by one party doing or paying something in return for the other’s promise to end proceedings; it must state whether it settles all present and future claims or one claim, whether liability is admitted, the payment terms and the time for performance.',
    body: [
      { type: 'p', text: 'A settlement agreement is a contract by which the parties to a dispute agree its outcome, so that a long court case is avoided and time and money are saved. Settlements are usually reached through negotiation or mediation rather than trial; where proceedings are pending, the court approves the settlement. Typically one party performs an act or pays a sum in exchange for the other party’s promise to stop legal proceedings.' },
      { type: 'list', items: [
        'Typical uses: property damage claims, mediation or conciliation settlements, corporate settlements, family business settlements and employment disputes.',
        'Negotiation comes first, often with a mediator to agree a factual account.',
        'In corporate settlements a party may settle only on terms that no wrongdoing or liability is admitted.',
        'Conditions, such as the time allowed for performing obligations, must be stated.',
        'The parties must decide whether the agreement resolves all current and future claims or only a single claim or suit.',
        'In an insured claim, settlement usually means payment in exchange for a release of liability; the draft must settle whether payment is a lump sum or by instalments, and the scope of the claims released.'
      ] },
      { type: 'h', text: 'Family arrangement' },
      { type: 'p', text: 'A family arrangement divides a family business and properties among its members to prevent dispute. The recitals carry the weight: they explain how the business was built, what each member contributed and why each is entitled to the share allotted, so that the arrangement is seen as a bona fide settlement of claims rather than a transfer for no reason.' },
      { type: 'draft', title: 'Deed of Family Arrangement', lines: [
        "^DEED OF FAMILY ARRANGEMENT",
        "[[This Deed of Family Arrangement is executed on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[{{AB}}, son of {{MN}}, aged {{age}} years, {{occupation}}, residing at {{address}} (hereinafter called “the FIRST PARTY”)]]",
        "^AND",
        "[[{{CD}}, son of {{XM}}, aged {{age}} years, {{occupation}}, residing at {{address}} (hereinafter called “the SECOND PARTY”).]]",
        "WHEREAS",
        "~(1) [[The First Party started and carried on the business described in Schedule A by his own initiative, efforts and capital.]]",
        "~(2) [[The Second Party is the son of the pre-deceased son of the First Party, has lived under his care, and has assisted in the business for a share in its profits, contributing his labour and skill to its development and thereby becoming entitled to an equal share in it.]]",
        "~(3) [[The movable and immovable properties described in Schedule A were acquired by the First Party out of the funds of the said business.]]",
        "~(4) [[To avoid future disputes, the parties have decided to divide the business and properties between them as set out below.]]",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "1. [[The First Party shall hold and own, as full and absolute owner, the business and properties described in Schedule B, and the Second Party relinquishes all his rights in them.]]",
        "2. [[The Second Party shall hold and own, as full and absolute owner, the business and properties described in Schedule C, which the First Party hereby grants, transfers and assigns to him, without any claim by the First Party on any account whatsoever.]]",
        "3. [[Neither party shall interfere with the business or properties allotted to the other.]]",
        "^SCHEDULE A · SCHEDULE B · SCHEDULE C",
        "IN WITNESS WHEREOF the parties have signed this deed in the presence of the witnesses below.",
        "| Signature of the First Party | Signature of the Second Party",
        "| {{signature}} | {{signature}}",
        "Witnesses:",
        "~1. {{Name, designation and address}}",
        "~2. {{Name, designation and address}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t25', title: 'Societies: formation, memorandum and rules',
    key: 'Seven or more persons may form a society under the Societies Registration Act, 1860 for the purposes listed in s.20 (eight persons from seven States for a national society); its instruments are the memorandum of association and the rules and regulations, and on registration it becomes a legal person.',
    body: [
      { type: 'p', text: 'A society is an association of persons united by mutual consent to deliberate, determine and act jointly for a common purpose. When a charitable organisation wants open participation by a large number of people in its functioning and decision-making, it is registered as a society. Compared with a public charitable trust, a society has a broad-based membership and a more democratic and transparent structure.' },
      { type: 'section', act: 'Societies Registration Act, 1860', sec: '20', name: 'Societies that may be registered', text: 'Charitable societies, military orphan funds or societies established at the several presidencies of India, societies established for the promotion of science, literature or the fine arts, for instruction, the diffusion of useful knowledge, the diffusion of political education, the foundation or maintenance of libraries or reading rooms for general use among the members or open to the public, or public museums and galleries of paintings and other works of art, collections of natural history, mechanical and philosophical inventions, instruments or designs.' },
      { type: 'h', text: 'Formation' },
      { type: 'list', items: [
        'Minimum seven adult persons; for a national-level society, eight persons from seven different States as promoters.',
        'Eligible members: individuals (including foreigners but not minors), partnership firms, companies and registered societies.',
        'An authorised promoter applies to the Registrar, preferably with three alternative names.',
        'Registration is at State level (Registrar of Societies) or district level (District Magistrate or the local office of the Registrar).',
        'Every promoter signs each page of the memorandum, and the signatures are witnessed by competent officers or professionals with stamp and full address.'
      ] },
      { type: 'h', text: 'The two instruments' },
      { type: 'list', items: [
        'Memorandum of association: name, registered office, area of operation, aims and objects, names of the members of the governing body, and names of the promoters desirous of forming the society.',
        'Rules and regulations: membership and its termination, powers and duties of office-bearers, meetings and quorum, operation of the bank account, financial year, dissolution or merger, and other rules for management.'
      ] },
      { type: 'h', text: 'Effect of registration' },
      { type: 'p', text: 'A registered society is a legal person distinct from its members, though without physical existence. It can acquire and hold property and can sue and be sued. On registration the society and its members are bound as if each member had signed the memorandum. A society must confine its activities to its objects. An unregistered society cannot claim benefits under the Income-tax Act.' },
      { type: 'draft', title: 'Memorandum of Association of a charitable society (outline)', lines: [
        "^MEMORANDUM OF ASSOCIATION OF {{NAME}} CHARITABLE SOCIETY",
        "1. Name. [[The name of the Society shall be {{name}}.]]",
        "2. Registered office. [[The registered office of the Society shall be in the State of {{State}}, at present at {{address}}.]]",
        "3. Aims and objects. [[The aims and objects for which the Society is established are: (a) {{object}}; (b) {{object}}; (c) {{object}}.]]",
        "4. Governing body. [[The names, addresses, occupations and designations of the present members of the governing body, to whom the management of the Society is entrusted as required by the Societies Registration Act, 1860, are:]]",
        "| S. No. | Name (in full, in capitals) | Address | Occupation | Designation in Society",
        "| 1. | {{name}} | {{address}} | {{occupation}} | President",
        "| 2. | {{name}} | {{address}} | {{occupation}} | Secretary",
        "| 3. | {{name}} | {{address}} | {{occupation}} | Treasurer",
        "5. [[We, the undersigned, are desirous of forming a society named “{{name}}” under the Societies Registration Act, 1860 in pursuance of this Memorandum of Association.]]",
        "| S. No. | Name (in full, in capitals) | Address | Occupation | Signature",
        "| 1. | {{name}} | {{address}} | {{occupation}} | {{signature}}",
        "| 7. | {{name}} | {{address}} | {{occupation}} | {{signature}}",
        "Witness to the signatures: {{Name, designation, stamp and address}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t26', title: 'Standing orders: the law and its machinery',
    key: 'Employers of industrial establishments with 100 or more workmen (50 in Delhi) must define conditions of employment by certified standing orders, which have the force of law; Deputy Labour Commissioners certify them, Industrial Tribunal-I hears appeals, and failure to submit a draft attracts a fine up to ₹5,000.',
    body: [
      { type: 'p', text: 'The Industrial Employment (Standing Orders) Act, 1946 obliges employers of industrial establishments employing 100 or more workmen to define the conditions of employment clearly by standing orders or service rules and make them known to the workmen. In the National Capital Territory of Delhi the Act applies where 50 or more workmen are, or were in the preceding twelve months, employed.' },
      { type: 'p', text: 'The employer prepares draft standing orders and submits them to the Certifying Officer for certification. Thereafter the employer must deal with workmen in conformity with the certified standing orders, which have the force of law like any other enactment.' },
      { type: 'list', items: [
        'Certifying Officers: the Deputy Labour Commissioners of the Labour Department, each for the area under his control.',
        'Appellate authority: Industrial Tribunal-I.',
        'Failure to submit draft standing orders: fine up to ₹5,000.',
        'Contravention of standing orders: fine up to ₹100, and up to ₹25 for each day the contravention continues.'
      ] },
      { type: 'p', text: 'Under the Industrial Relations Code, 2020, the Central Government has framed the Model Standing Orders for Service Sector, 2020. They extend to industrial establishments in the service sector employing three hundred or more workers, under the control of the Central or a State Government, and come into force on publication in the Official Gazette. An employer who adopts the model standing orders must intimate the Certifying Officer electronically of the date of adoption; the adoption then extends to all units of the establishment wherever located.' },
      { type: 'example', text: 'An IT services company with 450 employees adopts the Model Standing Orders for Service Sector, 2020 from 1 April. It informs the Certifying Officer electronically. If the company also runs a small hardware-repair unit, the Certifying Officer may, within thirty days, direct it to include provisions relevant to that activity, and the company must comply within thirty days of the direction.' }
    ]
  },
  {
    id: 'drafting-04-t27', title: 'Model Standing Orders: classes of workers and working conditions',
    key: 'Workers are classified as permanent, temporary, apprentices, probationers, badlis and fixed-term; probation is six months (extendable by three), a fixed-term worker gets parity with permanent workers and gratuity after one year, and timings, holidays, pay days and wage bands must be published.',
    body: [
      { type: 'h', text: 'Classification of workers' },
      { type: 'list', items: [
        'Permanent: engaged on a permanent basis, including one who has satisfactorily completed six months’ probation, counting breaks for sickness, accident, leave, lock-out, legal strike or involuntary closure.',
        'Temporary: engaged for work of an essentially temporary nature likely to be finished within a limited period.',
        'Apprentice: undergoing training under a contract of apprenticeship under the Apprentices Act, 1961.',
        'Probationer: provisionally employed to fill a permanent vacancy who has not completed six months in it. Probation may be extended by up to three months after assessment. A permanent employee on probation in a new post may be reverted to his old post at any time during probation.',
        'Badli: appointed against the post of a permanent worker or probationer who is temporarily absent.',
        'Fixed term employment: engaged under a written contract for a fixed period.'
      ] },
      { type: 'h', text: 'Fixed term employment' },
      { type: 'list', items: [
        'Hours, wages, allowances and other benefits not less than those of a permanent worker doing the same or similar work.',
        'All statutory benefits of a permanent worker, proportionate to the period served, even if the period is shorter than the statutory qualifying period.',
        'Gratuity if the worker renders one year of service under the contract.',
        'For every completed year, or part exceeding six months, gratuity at fifteen days’ wages on the last drawn wage.',
        'Termination on completion of the fixed term is not “retrenchment” under section 2(zh) of the Industrial Relations Code, 2020.'
      ] },
      { type: 'h', text: 'Working conditions' },
      { type: 'list', items: [
        '“Habitual” misconduct: found guilty three or more times in the preceding twelve months.',
        'Identity card: issued to every worker with name, employee number, blood group, mobile number and photograph; worn during working hours; not transferable; surrendered on leaving or suspension.',
        'Working hours, holidays, pay days and wage bands: displayed on the notice board or electronic notice board and the HR portal, in Hindi, English and the local language of the majority. In the IT sector, hours are as agreed in the terms of appointment.',
        'Shift working: twenty-one days’ written notice before starting, altering or discontinuing a shift, except by agreement, in an emergency in consultation with the Grievance Redressal Committee, or under Government orders, a settlement or an award. Notice is in Form II, displayed and, where a registered union exists, served on its secretary.',
        'Work from home may be allowed, subject to the terms of appointment or agreement.',
        'Attendance: a worker failing to attend without written permission is deemed absent; late coming and habitual absence attract deductions under the Code on Wages, 2019.'
      ] }
    ]
  },
  {
    id: 'drafting-04-t28', title: 'Model Standing Orders: leave, wages, service record, retirement and transfer',
    key: 'Leave is not a right and is applied for seven days ahead; casual leave is up to ten days a year and three at a time; wages are paid electronically before the seventh day after the wage period; the recorded date of birth is final; retirement is at 58 unless agreed otherwise.',
    body: [
      { type: 'h', text: 'Leave' },
      { type: 'list', items: [
        'Holidays with pay are as provided in the Occupational Safety, Health and Working Conditions Code, 2020; leave cannot be claimed as of right.',
        'Application at least seven days in advance; the order is issued within a week or two days before the leave begins, whichever is earlier. For leave starting within three days of application, reasons for the delay must be given and the order issued the same day. Refusal or postponement, with reasons, is communicated in writing.',
        'No worker on leave may take up any employment or vocation for profit.',
        'Casual leave: up to ten days in a calendar year, not more than three at a time except for sickness, intended for unforeseen circumstances.'
      ] },
      { type: 'h', text: 'Wages' },
      { type: 'list', items: [
        'Paid by credit to the worker’s bank account electronically, with intimation by SMS, e-mail, messaging application or slip.',
        'Paid on a working day before the expiry of the seventh day after the last day of the wage period.',
        'Unpaid wages are paid on a weekly unclaimed-wage pay day.'
      ] },
      { type: 'h', text: 'Service record' },
      { type: 'list', items: [
        'A service card in Form I for each worker, kept electronically or manually (manual entries attested by an officer).',
        'A service certificate stating the nature of work, designation and period of employment on discharge, termination, retirement or resignation.',
        'Date of birth: supported by matriculation or school-leaving certificate, birth register extract, or Aadhaar; failing these, a certificate from a Government Medical Officer not below Assistant Surgeon at the employer’s cost; failing that, an affidavit before a First Class Magistrate or Oath Commissioner. Once entered it is the sole evidence of age, including for retirement. If only the year is known, 1 July of that year is taken.',
        'Confirmation is entered in the service card within thirty days.'
      ] },
      { type: 'h', text: 'Retirement and transfer' },
      { type: 'list', items: [
        'Retirement at the age agreed in writing or fixed by a settlement or award; otherwise on completing fifty-eight years.',
        'Transfer under a transfer policy available on the HR portal, without adverse effect on wages, grade, continuity of service or conditions; only to a job the worker is capable of doing; inter-State only with consent or where the appointment letter and policy provide; with reasonable notice, joining time, travelling allowance and fifty per cent for incidentals.'
      ] },
      { type: 'h', text: 'Health, secrecy and exclusive service' },
      { type: 'list', items: [
        'Medical aid at the employer’s expense for accidents in the course of employment; medical examination on first appointment and at any time to ascertain fitness.',
        'A worker with an infectious disease must report it and stay away until permitted; deliberate suppression is misconduct.',
        'No papers, documents or property, physical or electronic, may be taken out, nor trade secrets disclosed, without written permission.',
        'A worker may not work against the employer’s interest or take additional employment without prior permission.'
      ] }
    ]
  },
  {
    id: 'drafting-04-t29', title: 'Model Standing Orders: stoppage, termination and discipline',
    key: 'Detention beyond one hour in a stoppage is paid; a permanent worker gets one month’s notice or wages in lieu; suspension pending enquiry carries subsistence allowance of 50% for the first 90 days and 75% thereafter; appeals lie within 21 days and are decided within 15.',
    body: [
      { type: 'h', text: 'Stoppage of work' },
      { type: 'list', items: [
        'On fire, catastrophe, machinery breakdown, power failure, disaster, pandemic, epidemic, civil commotion or any cause beyond his control, the employer may stop any section without notice.',
        'Workers are not ordinarily detained more than two hours. Detention up to one hour is unpaid; if it exceeds one hour, wages are paid for the whole period. For piece-rated workers, the previous month’s average daily earning is the daily wage.',
        'Short lay-offs are treated as compulsory leave with or without pay; for an indefinitely long stoppage, services may be terminated with notice or pay in lieu.'
      ] },
      { type: 'h', text: 'Termination' },
      { type: 'list', items: [
        'Applies to establishments (other than seasonal or intermittent) with an average of three hundred or more workers in the preceding twelve months.',
        'A permanent worker: one month’s notice or wages in lieu.',
        'Temporary, probationer, badli or fixed-term workers whose engagement ends or is not renewed: no notice or pay in lieu; but a temporary worker may not be terminated as a punishment without an opportunity to explain the charges.',
        'Wages and dues are paid before the expiry of the second working day after termination.'
      ] },
      { type: 'h', text: 'Misconduct' },
      { type: 'p', text: 'Misconduct includes theft, fraud or dishonesty; bribery; wilful insubordination; habitual late attendance or absence; drunkenness or disorderly behaviour on duty; habitual neglect of work; wilful damage; sleeping on duty; malingering or slowing down; accepting gifts from subordinates; conviction for an offence involving moral turpitude; continuous absence without permission for more than ten days; false information at engagement; leaving work without permission; threatening or assaulting a superior or co-worker; inciting violence; abetment; an illegal strike without fourteen days’ notice; disclosure of confidential information; refusal to accept a charge-sheet; failure to use protective equipment; false reimbursement claims; unauthorised access to IT systems; and sexual harassment as defined in the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.' },
      { type: 'h', text: 'Suspension, enquiry and penalty' },
      { type: 'list', items: [
        'Suspension by written order pending enquiry or criminal proceedings; reasons supplied within a week.',
        'Investigation and enquiry ordinarily completed within ninety days of suspension.',
        'Subsistence allowance: fifty per cent of wages for the first ninety days; seventy-five per cent thereafter if the delay is not attributable to the worker; payable only if he takes no other employment.',
        'The worker may be represented by an office-bearer of his trade union or a co-worker; proceedings are recorded in Hindi, English or the State language, as the worker prefers.',
        'Penalties: dismissal, suspension, fine, stoppage of increment or reduction in rank, after a reasonable opportunity to represent on the proposed penalty. On dismissal, the suspension period is treated as absence but subsistence allowance paid is not recovered. On a lesser penalty, or if the worker is found not guilty, the suspension period is treated as duty and full wages are paid less the subsistence allowance.',
        'The authority considers the gravity of the misconduct, the previous record and any extenuating or aggravating circumstances, and supplies a copy of the order.',
        'Appeal within twenty-one days of receipt of the order to the appellate authority specified by the employer, who decides within fifteen days after hearing the worker.',
        'Sexual harassment complaints are enquired into by a complaint committee chaired by a woman, with a member from an NGO or similar body; it reports annually to the appropriate Government.'
      ] },
      { type: 'p', text: 'Grievances arising out of employment go to the manager or a designated person, with appeal to the employer. The employer is responsible for faithful observance of the standing orders, and copies are displayed in Hindi, English and the language of the majority.' }
    ]
  },
  {
    id: 'drafting-04-t30', title: 'Replying to a show cause notice',
    key: 'A reply to a court’s show cause notice must be given top priority and filed within the time allowed; it should give a proper explanation at the earliest, be brief, show awareness of the gravity of the matter, offer a reasonable excuse and be humble in tone.',
    body: [
      { type: 'p', text: 'A show cause notice from a court calls on a person to explain why action should not be taken against him. It must never be taken lightly. A well-drafted reply can avert criminal charges and the liabilities that would follow from them; a careless or late reply can invite them.' },
      { type: 'h', text: 'Points to keep in mind' },
      { type: 'list', items: [
        'Give a proper explanation at the earliest.',
        'Keep the reply as brief as possible.',
        'Write it so that the court is satisfied that the person understands the gravity of the situation.',
        'Offer a reasonable excuse, one that a layman reading the reply would also find reasonable.',
        'Be humble in tone and express regret where appropriate.',
        'File the reply within the time limit stated in the notice.'
      ] },
      { type: 'caselaw', text: 'Meenakshi v. State of Haryana: where the petitioner had been given an opportunity of being heard by filing a reply to the show cause notice under section 340 CrPC, and the complaint followed only because her apology was not accepted, there was no illegality or miscarriage of justice; the petition was dismissed.', ref: 'cl-05' },
      { type: 'draft', title: 'Reply to show cause notice issued by court', lines: [
        "^IN THE COURT OF {{designation}}, {{place}}",
        "^{{Case title and number}}",
        "^REPLY ON BEHALF OF {{name}} TO THE SHOW CAUSE NOTICE DATED {{date}}",
        "Most respectfully showeth:",
        "1. [[The respondent has received the show cause notice dated {{date}} and is fully conscious of the seriousness of the matter set out in it.]]",
        "2. [[The respondent was unable to {{state the default}} on {{date}} because {{state the reason briefly}}, as shown by the documents annexed hereto.]]",
        "3. [[The default was neither wilful nor intended to show any disrespect to this Hon’ble Court, and the respondent sincerely regrets it.]]",
        "4. [[The respondent undertakes that such a default shall not recur.]]",
        "PRAYER: [[It is therefore most respectfully prayed that this Hon’ble Court may be pleased to accept this explanation and discharge the show cause notice.]]",
        ">{{Respondent}}",
        ">Through counsel",
        "Place: {{place}}",
        "Date: {{date}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t31', title: 'Cheque dishonour: section 138 and the demand notice',
    key: 'Dishonour of a cheque issued for a legally enforceable debt for insufficiency of funds is an offence under s.138 NI Act punishable with up to two years’ imprisonment, fine up to twice the cheque amount, or both, provided the cheque was presented in time, a written demand was sent within 30 days of the bank’s intimation and payment was not made within 15 days of the notice.',
    body: [
      { type: 'section', act: 'Negotiable Instruments Act, 1881', sec: '138', name: 'Dishonour of cheque for insufficiency, etc., of funds in the account', text: 'Where any cheque drawn by a person on an account maintained by him with a banker for payment of any amount of money to another person from out of that account for the discharge, in whole or in part, of any debt or other liability, is returned by the bank unpaid, either because the amount of money standing to the credit of that account is insufficient to honour the cheque or that it exceeds the amount arranged to be paid from that account by an agreement made with that bank, such person shall be deemed to have committed an offence and shall, without prejudice to any other provision of this Act, be punished with imprisonment for a term which may be extended to two years, or with fine which may extend to twice the amount of the cheque, or with both.\nProvided that nothing contained in this section shall apply unless (a) the cheque has been presented to the bank within a period of six months from the date on which it is drawn or within the period of its validity, whichever is earlier; (b) the payee or the holder in due course makes a demand for the payment of the said amount by giving a notice in writing to the drawer within thirty days of the receipt of information by him from the bank regarding the return of the cheque as unpaid; and (c) the drawer fails to make the payment within fifteen days of the receipt of the said notice.\nExplanation: “debt or other liability” means a legally enforceable debt or other liability.' },
      { type: 'p', text: 'The statutory notice is therefore the hinge of the prosecution. It must be sent within thirty days of the bank’s return memo, must demand payment of the cheque amount, and must give the drawer fifteen days from receipt to pay. The offence is complete only when that period expires without payment. A notice that is late, that demands a different sum without separating the cheque amount, or that is not properly served, weakens the complaint.' },
      { type: 'h', text: 'Structure of the notice' },
      { type: 'list', items: [
        'Advocate’s letterhead, date and the drawer’s full address; mode of dispatch.',
        'Statement that the notice is issued on the instructions of the named client.',
        'The underlying debt: the relationship, the transaction and the amount due.',
        'The cheque: number, date, amount and drawee bank and branch.',
        'Presentation and dishonour: date of presentation, the return memo and the reason (“funds insufficient”).',
        'The demand: payment of the cheque amount within fifteen days of receipt of the notice.',
        'Consequence: prosecution under section 138, at the drawer’s cost and risk.'
      ] },
      { type: 'draft', title: 'Legal notice under section 138', lines: [
        "^LEGAL NOTICE",
        ">{{Advocate’s name and address}}",
        ">Date: {{date}}",
        "By Registered Post A.D. / Speed Post",
        "To,",
        "{{Name of drawer}}",
        "{{Address}}",
        "Sub: [[Notice of demand under section 138 of the Negotiable Instruments Act, 1881 for dishonour of cheque No. {{number}} dated {{date}} for ₹{{amount}}]]",
        "Sir,",
        "[[Under instructions from and on behalf of my client, {{name}}, son of {{father’s name}}, residing at {{address}}, I serve upon you the following notice:]]",
        "1. [[You and my client have had business dealings for the last nine years. Between July and October {{year}} you purchased goods from my client on credit of ₹6,00,000 (Rupees six lakh only).]]",
        "2. [[Despite repeated requests, you did not pay. Towards part discharge of the said liability you paid ₹1,00,000 in cash and issued cheque No. {{number}} dated {{date}} for ₹1,00,000 drawn on {{bank and branch}} in favour of my client.]]",
        "3. [[With your consent my client presented the said cheque on {{date}} through his banker, {{bank and branch}}. The cheque was returned unpaid with the remark “Funds Insufficient” by return memo dated {{date}}, received by my client on {{date}}.]]",
        "4. [[You are hereby called upon to pay to my client the said cheque amount of ₹1,00,000 (Rupees one lakh only) within fifteen days of receipt of this notice, failing which my client shall institute criminal proceedings against you under section 138 of the Negotiable Instruments Act, 1881, entirely at your cost and risk.]]",
        "[[A copy of this notice has been retained in my office for further action.]]",
        ">{{Advocate}}",
        ">Counsel for {{client}}"
      ] },
      { type: 'example', text: 'The bank’s return memo reaches the payee on 10 March. The notice must go out by 9 April. If it is received on 15 April, the drawer has until 30 April to pay; a complaint can be filed only after that date, and within one month of it.' }
    ]
  },
  {
    id: 'drafting-04-t32', title: 'Replying to a section 138 notice',
    key: 'A reply to a cheque-bounce notice opens with preliminary objections that set out the drawer’s version (for example, that no debt existed and the cheque was given blank as security and misused), then answers the notice paragraph by paragraph, and calls on the sender to withdraw.',
    body: [
      { type: 'p', text: 'The drawer’s principal defence under section 138 is that the cheque was not issued for a legally enforceable debt or liability. The reply is the first place to record that defence, and it will later be compared with what the drawer says in court. It must therefore be consistent, specific and complete.' },
      { type: 'list', items: [
        'Preliminary submissions: the drawer’s own account of the transaction, stated positively and in full.',
        'Reply on merits: each paragraph of the notice admitted, denied or denied for want of knowledge, with reference back to the preliminary submissions.',
        'Conclusion: a call to withdraw the notice and a statement that any proceedings will be contested and counter-proceedings taken, at the sender’s cost and risk.'
      ] },
      { type: 'draft', title: 'Reply to legal notice under section 138', lines: [
        ">{{Advocate’s name and address}}",
        ">Date: {{date}}",
        "To,",
        "Shri {{name}}, Advocate,",
        "{{address}}",
        "Sub: [[Reply to your legal notice dated {{date}} under section 138 of the Negotiable Instruments Act, 1881]]",
        "Dear Sir,",
        "[[Your notice dated {{date}} on behalf of your client has been placed before me by my client, Shri {{name}}, of {{address}}, on whose instructions I reply as under:]]",
        "Preliminary submissions",
        "A. [[The notice is based on false and concocted facts and deserves to be withdrawn, as no claim lies against my client.]]",
        "B. [[My client never placed any order for machines with your client. To dispose of his old and outdated stock, your client requested my client to display the machines at his shop for sale, on the condition that payment would be made only after they were sold. The machines were outdated and mechanically faulty and remain unsold with my client; your client may take them back on two days’ notice.]]",
        "C. [[The cheque in question was handed over blank, to be used only on my client’s instructions after the machines were sold. It is not filled in my client’s handwriting. Your client has misused it and is liable to be proceeded against under the relevant provisions of law.]]",
        "D. [[It is denied that the cheque was issued in discharge of any debt or liability.]]",
        "Reply on merits",
        "1. [[Paragraph 1 is wrong and denied. My client did not purchase any machines; he only allowed your client to keep them at his premises for sale.]]",
        "2. [[Paragraph 2 is denied for want of knowledge. It is reiterated that my client never issued the cheque in the manner alleged.]]",
        "3. [[In reply to paragraph 3, what is stated above is reiterated. Your client was not entitled to present the cheque for encashment.]]",
        "4. [[Paragraphs 4 and 5 are denied for want of knowledge, and it is denied that the cheque was issued in discharge of any liability.]]",
        "5. [[Paragraph 6 needs no comment, save that it is denied that my client has committed any offence.]]",
        "[[You are therefore advised to have your client withdraw the said notice and refrain from dragging my client into frivolous litigation, failing which my client shall contest any proceedings and shall also proceed against your client under the relevant provisions of law, at your client’s cost and risk. A copy of this reply is retained for record.]]",
        ">Yours faithfully,",
        ">{{Advocate}}"
      ] }
    ]
  },
  {
    id: 'drafting-04-t33', title: 'Six habits that improve legal drafting',
    key: 'Write for the reader, outline the points before writing, replace legalese with plain words, keep sentences short and to the point, prefer the active voice, and edit and proofread without mercy.',
    body: [
      { type: 'list', items: [
        'Keep the reader in mind. The tone and purpose of the document should match what its readers need; find out their expectations before writing.',
        'Jot down the points before writing. Organisation is the key to an effective document. List every relevant point and use the list as the skeleton of the draft.',
        'Avoid legalese. Words such as aforementioned, herein, wherein and hereto make writing stilted and detached. Replace them with concise, plain words.',
        'Keep to the point. Every word should earn its place; keep sentences short and remove extraneous words. Long, complex sentences hide redundancies.',
        'Use the active voice. The passive voice obscures who acts. Write “XYZ terminated the employees”, not “the employees were terminated”.',
        'Edit carefully. Good writing needs ruthless editing: cut unnecessary words, rewrite unclear passages and proofread for grammar, punctuation and spelling. Errors cost a professional credibility with the court and the client.'
      ] },
      { type: 'example', text: 'Before: “The aforementioned premises shall be delivered hereunder by the party of the first part to the party of the second part at the expiry of the term hereinbefore mentioned.” After: “The Lessor shall deliver the premises to the Lessee when the term ends.” The meaning is unchanged; the second version is half the length and impossible to misread.' }
    ]
  }
];
LEARN.drafting['drafting-04'].cases = {
  'cl-01': { title: 'Chandulal v. Delhi Municipal Corporation', citation: 'AIR 1978 Del 174 (FB)', text: 'A Full Bench of the Delhi High Court examined the difference between a lease and a licence.\n\nThe Court held that a lease is not a mere contract: it transfers an interest in the demised property and creates a right in favour of the lessee in rem. A licence only makes lawful an act that would otherwise be unlawful; it transfers no interest in the property.\n\nA licensee has something less than a right to enjoy the property. The licence cannot be exercised by servants and agents and is terminable. A bare licensee has only a personal privilege. Once the licence ends, the licensor may deal with his property as he likes, as an owner in possession, without obtaining a decree of court, and may resist a trespassing former licensee with necessary and reasonable force. Excessive force may expose him to prosecution, but he infringes no right of the licensee.\n\nA person in exclusive possession is prima facie a tenant, but will not be held to be one where the circumstances negative any intention to create a tenancy.\n\nPrinciple: the decisive question is whether an interest in the property passes. Drafting lesson: a leave and licence agreement must keep possession and control with the owner, avoid words of demise and rent, and expressly negative any intention to create a tenancy.' },
  'cl-02': { title: 'Shakuntala v. State of Haryana', citation: 'Supreme Court of India', text: 'The Supreme Court stated that it is one of the essential requirements of a gift that it is made by the donor without consideration.\n\nPrinciple: a gift under section 122 of the Transfer of Property Act is a gratuitous transfer. Where any benefit measurable in money moves from the donee in return, the transaction ceases to be a gift and must be treated, and stamped, as a sale or exchange.\n\nDrafting lesson: a gift deed states its consideration as “natural love and affection” and must not impose obligations on the donee that amount to a price.' },
  'cl-03': { title: 'N.M. Thakker v. P.M. Thakker', citation: '', text: 'The question was when a gift of property becomes complete.\n\nIt was held that the execution of a registered gift deed, the acceptance of the gift and the delivery of the property together make the gift complete.\n\nPrinciple: section 123 of the Transfer of Property Act requires a registered instrument signed by or on behalf of the donor and attested by two witnesses; section 122 requires acceptance during the donor’s lifetime. When these coincide with delivery, the donor cannot afterwards revoke the gift at will.\n\nDrafting lesson: record in the deed itself that possession has been delivered and that the donee accepts the gift, and have the donee sign the deed in token of acceptance.' },
  'cl-04': { title: 'Gomtibai v. Mattula', citation: '', text: 'The donor had expressed an intention to give away immovable property, but no registered gift deed had been executed.\n\nIt was held that a mere intention to give away property does not effect the transfer. There must be a registered gift deed for the gift to be complete in the eyes of law.\n\nPrinciple: under section 123 of the Transfer of Property Act a gift of immovable property can be made only by a registered instrument signed by or on behalf of the donor and attested by at least two witnesses. Oral declarations, letters or unregistered writings do not suffice.\n\nDrafting lesson: a gift of land, a house or a flat must always be reduced to a deed, attested by two witnesses and presented for registration.' },
  'cl-05': { title: 'Meenakshi v. State of Haryana', citation: 'Punjab and Haryana High Court, per Inderjit Singh J.', text: 'A complaint had been filed against the petitioner under section 340 of the Code of Criminal Procedure, which deals with offences affecting the administration of justice. Before the complaint was made, she had been issued a show cause notice and had filed a reply seeking forgiveness.\n\nConsidering the chain of facts and the reply filed to the notice, the Court held that there was nothing illegal in the proceedings and no miscarriage of justice. The petitioner had been given an opportunity of being heard by being allowed to reply to the show cause notice. The complaint followed only because the forgiveness she sought was not accepted. The petition was dismissed as without merit.\n\nPrinciple: the opportunity to reply to a show cause notice satisfies the requirement of a hearing; the reply is the party’s chance to be heard, and its contents may decide what follows.\n\nDrafting lesson: a reply to a show cause notice must carry a genuine explanation, not only an apology, because an apology alone may not be accepted.' }
};

/* ───────────── Chapter 5 · Drafting of Commercial Contracts ───────────── */
LEARN.drafting['drafting-05'] = [
  {
    id: 'drafting-05-t01', title: 'What a commercial contract must achieve',
    key: 'A commercial contract records a business bargain so that it can be enforced; it must advance and protect each party’s interests and, just as important, must not unsettle the commercial arrangement the parties have struck.',
    body: [
      { type: 'p', text: 'Once a business begins to buy and sell goods and services with other businesses, every significant bargain needs a proper commercial contract. A commercial contract is a legally enforceable agreement between two or more parties that governs a commercial activity. It records the transaction, the payment terms, the goods or services exchanged, the dates and the price, and it gives each party something to hold the other to if the deal goes wrong. Commercial contracts keep parties to their word and make transactions flow smoothly.' },
      { type: 'p', text: 'The terms of a commercial agreement are usually formal and vary with every organisation and transaction, so no two contracts are identical. What they share is a set of drafting principles and a core of standard clauses. Every well-drawn commercial contract identifies the parties, defines the deliverables, sets out a clear plan for what happens if either side fails to perform, and names the law that applies.' },
      { type: 'h', text: 'Two objectives' },
      { type: 'list', items: [
        'It must simultaneously advance and protect the business interests of the parties.',
        'It should not unduly disturb or endanger the commercial arrangement that the two contracting parties have struck. This second objective is the one most often overlooked: a draftsman who loads the contract with one-sided protections can wreck the very deal the client wanted.'
      ] },
      { type: 'h', text: 'Common commercial contracts' },
      { type: 'list', items: [
        'Joint venture agreement',
        'Shareholders’ agreement',
        'Business purchase agreement',
        'Purchase and supply agreement',
        'Franchise agreement',
        'Non-disclosure agreement',
        'Employment contracts',
        'Intellectual property licence and assignment',
        'Partnership agreement',
        'Loan and finance agreement'
      ] },
      { type: 'p', text: 'The statutes that frame the agreements in this chapter are the Limited Liability Partnership Act, 2008, the Companies Act, 2013, the Arbitration and Conciliation Act, 1996, the Transfer of Property Act, 1882 and the Indian Contract Act, 1872. Electronic contracts bring in the Information Technology Act, 2000 and the Indian Evidence Act, 1872 as well.' },
      { type: 'example', text: 'A manufacturer appoints a distributor for Western India. A draft that lets the manufacturer terminate at will, change prices without notice and reject any order gives the distributor no reason to invest in warehouses and sales staff, and the arrangement collapses within a year. A balanced draft protects the manufacturer’s brand and receivables while giving the distributor a defined territory, a notice period and a fair exit, and so keeps the commercial arrangement alive.' }
    ]
  },
  {
    id: 'drafting-05-t02', title: 'Seven clauses every commercial contract needs',
    key: 'Confidentiality, dispute resolution, jurisdiction and governing law, termination, indemnity, liquidated damages and force majeure are the core protective clauses of any commercial contract.',
    body: [
      { type: 'p', text: 'Whatever the transaction, certain clauses decide how well a commercial contract protects its parties when something goes wrong. The draftsman should check every commercial agreement for each of them before it is finalised.' },
      { type: 'list', items: [
        'Confidentiality clause: prevents unauthorised disclosure of confidential information exchanged under the contract.',
        'Dispute resolution clause: states how disputes arising from the transaction will be handled, for example negotiation first and arbitration thereafter.',
        'Jurisdiction and governing law: names the court that will have jurisdiction over matters arising from the transaction and the law that governs the contract. This is especially important in cross-border transactions, where two legal systems could otherwise apply.',
        'Termination clause: details how either party can opt out of the arrangement and the conditions on which the contract will end.',
        'Indemnity clause: protects a party from liabilities caused by a breach of contract by the other party or by negligent acts of third parties.',
        'Liquidated damages clause: specifies in advance the damages payable on breach.',
        'Force majeure clause: removes liability for failure to perform a contractual obligation caused by unforeseen and unavoidable circumstances.'
      ] },
      { type: 'p', text: 'These clauses travel across every agreement in this chapter. The LLP agreement carries an arbitration clause and indemnities; the joint venture agreement adds an exit mechanism; the outsourcing specimen contains a full force majeure clause with a 21-day notice and a 180-day consultation trigger; the NDA carries injunctive relief and survival terms. A draftsman who knows the seven core clauses can assemble any commercial contract around the commercial terms the client has negotiated.' },
      { type: 'example', text: 'A supply contract between an Indian buyer and a Singapore seller says nothing about governing law or the forum. When a shipment is rejected, the seller sues in Singapore under Singapore law and the buyer sues in Mumbai. Two sets of proceedings, two sets of lawyers and the risk of conflicting judgments all follow from one missing clause.' }
    ]
  },
  {
    id: 'drafting-05-t03', title: 'The LLP agreement: what it is and when it is filed',
    key: 'An LLP agreement is the written contract among the partners, or between the LLP and its partners, fixing their mutual rights and duties; it must be filed with the MCA within 30 days of incorporation, and where it is silent the First Schedule to the LLP Act applies.',
    body: [
      { type: 'p', text: 'A limited liability partnership is governed by the Limited Liability Partnership Act, 2008, which was brought into force in 2009 (the module prints 2008). The LLP agreement is a written contract between the partners of the LLP, or between the LLP and its designated partners. It establishes the rights and duties of the partners towards each other and towards the LLP.' },
      { type: 'p', text: 'The agreement must be executed and filed with the Ministry of Corporate Affairs within 30 days of the incorporation of the LLP. It is the foundation for the smooth running of the LLP: it settles how decisions are taken, how a new partner is admitted, how an existing partner leaves and how roles change. A well-structured LLP agreement is the backbone of the firm.' },
      { type: 'section', act: 'Limited Liability Partnership Act, 2008', sec: '23(4)', name: 'Default rules where the agreement is silent', text: 'In the absence of agreement as to any matter, the mutual rights and duties of the partners and the mutual rights and duties of the limited liability partnership and the partners shall be determined by the provisions relating to that matter as are set out in the First Schedule.' },
      { type: 'p', text: 'This is why the drafting matters. Anything the partners do not write down is decided for them by the First Schedule, whose defaults may not suit the business: equal sharing of capital and profits regardless of contribution, no remuneration for working partners, and so on. A careful draft either deals with each matter expressly or states that the First Schedule will not apply.' },
      { type: 'example', text: 'Three partners contribute ₹50 lakh, ₹30 lakh and ₹20 lakh to an LLP but never sign an LLP agreement. Under the First Schedule they share profits equally, one-third each, and the partner who manages the business full-time cannot claim a salary. A signed agreement fixing a 50:30:20 ratio and remuneration for the working partner would have avoided both results.' }
    ]
  },
  {
    id: 'drafting-05-t04', title: 'Contents of an LLP agreement',
    key: 'An LLP agreement sets out the name, date and parties, definitions, place of business, business activity, duration, accounts and audit, contributions, records and banking, profit allocation, dissociation, partners’ rights to records, management and fiduciary duty, arbitration and other provisions.',
    body: [
      { type: 'p', text: 'The LLP agreement is the internal constitution of the firm. Fifteen heads of content are expected in it.' },
      { type: 'list', items: [
        'Name of the LLP: it must end with “LLP” or “Limited Liability Partnership” as required by the LLP Act, 2008.',
        'Date of the agreement and parties: executed within 30 days of incorporation, between all the partners and the designated partners, stating the date on which it is entered into.',
        'Introductory provisions: the definitions of terms used in the agreement.',
        'Place of business: the registered office of the LLP.',
        'Business activity: the activities to be carried on, of the same nature as approved by the MCA at the time of incorporation.',
        'Duration: if the LLP is formed for a specific period or object, that period or object, after which it is dissolved or closed; otherwise, until it is terminated with the consent of the partners.',
        'Accounting and auditing: cash or accrual basis, when a partner may access the books, and whether an audit is mandatory or follows the rules in the Act.',
        'Partners’ contribution and method of contribution: the capital ratio, interest on contribution, profit sharing ratio and the period after which capital may be withdrawn.',
        'Record keeping and bank arrangements: maintenance, storage and recording of books and documents.',
        'Allocation and distribution: profit sharing and interim or final distribution in the agreed ratio.',
        'Dissociation of a partner: when a partner may withdraw, and the partner’s rights, including rights in assets, after dissociation. This is one of the vital clauses.',
        'Partners’ rights to records: each partner may inspect the records, which guards against misappropriation.',
        'Management and fiduciary duty: liability of management and the person responsible for confidential information.',
        'Arbitration and general provisions: reference of disputes to an arbitrator whose award binds both sides.',
        'Other provisions: admission of new partners and their rights, changes in designation, the right to take part in the business, title and interest in assets, the right to carry on an independent business, recovery of debts, transfer of a partner’s rights, meetings, decision-making, agenda, voting, readmission, cross purchase and redemption of a partner’s rights.'
      ] },
      { type: 'example', text: 'Exam answer plan for “What should an LLP agreement contain?”: list the fifteen heads, then single out three that most often cause disputes (contribution and profit sharing, dissociation of a partner, and meetings and voting) and explain why each must be drafted expressly rather than left to the First Schedule.' }
    ]
  },
  {
    id: 'drafting-05-t05', title: 'The First Schedule: defaults when the LLP agreement is silent',
    key: 'Without agreement, partners share capital, profits and losses equally, may all take part in management, get no remuneration, cannot admit a partner without unanimous consent, decide by majority (one partner one vote) except a change of business, and cannot expel a partner without an express power.',
    body: [
      { type: 'p', text: 'The First Schedule to the LLP Act, 2008 is the fall-back rule book. It applies, matter by matter, wherever the LLP agreement says nothing. Knowing it tells the draftsman what will happen if a clause is left out, and which defaults the partners will usually want to change.' },
      { type: 'list', items: [
        'Mutual rights and duties are governed by the LLP agreement and, in its absence on any matter, by the Schedule.',
        'All partners are entitled to share equally in the capital, profits and losses of the LLP.',
        'The LLP shall indemnify each partner for payments made and personal liabilities incurred in the ordinary and proper conduct of its business, or in anything necessarily done to preserve its business or property.',
        'Every partner shall indemnify the LLP for any loss caused by his fraud in the conduct of its business.',
        'Every partner may take part in the management of the LLP.',
        'No partner is entitled to remuneration for acting in the business or management of the LLP.',
        'No person may be introduced as a partner without the consent of all the existing partners.',
        'Matters are decided by a resolution passed by a majority in number of the partners, each partner having one vote; but no change may be made in the nature of business without the consent of all partners.',
        'Decisions must be recorded in the minutes within thirty days and kept at the registered office.',
        'Each partner shall render true accounts and full information of all things affecting the LLP to any partner or his legal representatives.',
        'A partner who, without consent, carries on a competing business of the same nature must account for and pay over to the LLP all profits made in it.',
        'Every partner shall account to the LLP for any benefit derived without its consent from any transaction concerning the LLP, or from any use of its property, name or business connection.',
        'No majority of partners can expel a partner unless a power to do so has been conferred by express agreement.',
        'Disputes arising out of the LLP agreement which cannot be resolved under it are referred to arbitration under the Arbitration and Conciliation Act, 1996.'
      ] },
      { type: 'p', text: 'The specimen LLP agreement therefore contains a clause excluding the First Schedule altogether, and then deals expressly with each matter the Schedule would otherwise govern: profit sharing in the ratio of capital, remuneration and interest for partners, admission of new partners and an express power of expulsion for fraud.' },
      { type: 'example', text: 'Two of three partners in an LLP want to remove the third for persistent absence. If the agreement contains no power of expulsion, the Schedule bars them: no majority can expel a partner without an express power in the agreement. The clause must be drafted at the outset, when relations are good.' }
    ]
  },
  {
    id: 'drafting-05-t06', title: 'Specimen LLP agreement: formation, capital and partners’ rights',
    key: 'The specimen opens with the date, three parties and recitals, then fixes the name, registered office, capital contribution and profit sharing ratio, objects, common seal, admission of partners, exclusion of the First Schedule, remuneration and interest, and the partners’ rights, including perpetual succession.',
    body: [
      { type: 'p', text: 'The first half of the specimen settles how the LLP is constituted and what each partner puts in and takes out. Note the clause excluding the First Schedule: once it is in, every matter must be dealt with in the agreement itself.' },
      { type: 'draft', title: 'Limited Liability Partnership Agreement (Part 1)', lines: [
        "^LIMITED LIABILITY PARTNERSHIP AGREEMENT",
        "[[THIS AGREEMENT of Limited Liability Partnership is made at {{place}} on this {{day}} day of {{month}}, {{year}}]]",
        "^BETWEEN",
        "(1) {{Name of company}}, [[a company registered under the Companies Act, 2013, having its Registered Office at {{address}}, through its authorised representative {{name}}, which expression shall, unless repugnant to the subject or context, include its successors, nominees and permitted assignees]], hereinafter called the FIRST PARTY;",
        "(2) {{Name}}, s/o, d/o, w/o {{name}}, r/o {{address}}, [[which expression shall, unless repugnant to the subject or context, include his/her legal heirs, successors, nominees and permitted assignees]], hereinafter called the SECOND PARTY; and",
        "(3) {{Name}}, s/o, d/o, w/o {{name}}, r/o {{address}}, [[which expression shall, unless repugnant to the subject or context, include his/her legal heirs, successors, nominees and permitted assignees]], hereinafter called the THIRD PARTY.",
        "(The First Party, the Second Party and the Third Party are collectively referred to as the PARTNERS.)",
        "WHEREAS the First Party is {{description}};",
        "WHEREAS the Second Party is {{description}};",
        "WHEREAS the Third Party is {{description}};",
        "[[NOW the Parties are interested in forming a Limited Liability Partnership under the Limited Liability Partnership Act, 2008 and intend to record the terms and conditions of the said LLP as below.]]",
        "IT IS HEREBY AGREED BY AND BETWEEN THE PARTIES AS FOLLOWS:",
        "Name of the LLP",
        "~1. [[The Limited Liability Partnership shall be carried on in the name and style of M/s {{name}} LLP, hereinafter called the LLP.]]",
        "Registered Office",
        "~2. [[The LLP shall have its Registered Office at {{address}} and/or at such other place or places as shall be agreed to by the majority of the Partners from time to time.]]",
        "Capital Contribution",
        "~3. [[The Capital Contribution of the LLP shall be ₹{{amount}} (Rupees {{in words}} only), contributed by the Partners in the following proportions:]]",
        "| Partner | Share | Amount (₹)",
        "| First Party | {{ }}% | {{amount}}",
        "| Second Party | {{ }}% | {{amount}}",
        "| Third Party | {{ }}% | {{amount}}",
        "~[[Any further contribution required by the LLP shall be brought in by the Partners in their profit sharing ratio.]]",
        "Profit Sharing Ratio",
        "~4. [[The Partners shall share the profits and losses of the LLP in the ratio of their respective Capital Contribution. The net profits and losses shall be arrived at after providing for remuneration to the Designated and working Partners and interest on Partners’ contribution or on loans given by them to the LLP.]]",
        "Business and Objects",
        "~5. [[The business of the LLP shall be: (a) {{object}}; (b) {{object}}; and other incidental and ancillary business more particularly described in Schedule A, or any other business as may be decided by the majority of the Partners.]]",
        "Common Seal",
        "~6. The LLP shall have a common seal, to be affixed on documents as decided by the Partners under the signature of any of the Designated Partners.",
        "~7. [[Immovable properties purchased by the LLP shall be clear, marketable and free from all encumbrances.]]",
        "Admission of New Partner",
        "~8. [[No person shall be introduced as a new partner without the consent of all the existing Partners. The incoming partner shall give prior consent to act as a Partner of the LLP.]]",
        "~9. [[The contribution of a new partner may be tangible, intangible, movable or immovable property, subject to a minimum contribution of ₹{{amount}}.]]",
        "~10. The profit sharing ratio of the incoming partner shall be in proportion to his capital contribution.",
        "First Schedule not to apply",
        "~11. [[The provisions of the First Schedule to the Limited Liability Partnership Act, 2008 shall not apply to the LLP, which shall be governed by the terms of this Agreement.]]",
        "Remuneration and Interest",
        "~12. [[The LLP shall pay such remuneration to the Designated Partners and working Partners for their services as may be decided by the majority of the Partners.]]",
        "~13. The LLP shall pay such interest on capital contribution as may be decided by the majority of the Partners.",
        "~14. [[Any sum advanced by a Partner over and above his capital contribution shall be a debt due from the LLP to that Partner and shall carry simple interest at {{rate}}% per annum or such other rate as the Partners may decide.]]",
        "Rights of the Partners",
        "~15. All Partners shall have rights, title and interest in all the assets and properties of the LLP in the proportion of their capital contribution.",
        "~16. All Partners shall be working Partners and shall give such time and attention as may be required for the business of the LLP.",
        "~17. Every Partner shall have access to, and may inspect and take copies of, any of the books of the LLP.",
        "~18. [[Each Partner may carry on a separate and independent business, provided that he intimates the LLP before commencing it, obtains the written consent of the LLP where the business directly or indirectly competes with that of the LLP, and does not use the name of the LLP in it.]]",
        "~19. [[The LLP shall have perpetual succession, and the death, retirement or insolvency of any Partner shall not dissolve the LLP.]]",
        "~20. On retirement, a Partner shall be entitled to full payment in respect of all his rights, title and interest in the LLP; on insolvency, his rights, title and interest shall come to an end.",
        "~21. [[On the death of a Partner, any one of his heirs shall be admitted as a Partner in his place, and his heirs, executors and administrators shall be paid in full for the right, title and interest of the deceased Partner.]]",
        "~22. If the heirs of a deceased Partner opt not to become Partners, the surviving Partners shall have the option to purchase the contribution of the deceased Partner."
      ] },
      { type: 'p', text: 'Clauses 19 to 22 reflect the corporate character of an LLP. Unlike a firm under the Indian Partnership Act, 1932, an LLP is a body corporate with perpetual succession, so a partner’s death, retirement or insolvency affects only that partner’s interest; the agreement must say what happens to that interest.' }
    ]
  },
  {
    id: 'drafting-05-t07', title: 'Specimen LLP agreement: duties, meetings and exit',
    key: 'The second half binds partners to account for benefits, act faithfully and indemnify for fraud; offers a partner’s share first to the others on 15 days’ notice; lists acts needing written consent; fixes meetings on 15 days’ notice with minutes in 30 days; and provides for designated partners, accounts, banking, indemnity, arbitration, 30 days’ resignation notice, expulsion only for fraud, and winding up by consent.',
    body: [
      { type: 'p', text: 'The second half of the specimen governs conduct: what partners owe the LLP, how decisions are taken, who answers for compliance, and how a partner leaves.' },
      { type: 'draft', title: 'Limited Liability Partnership Agreement (Part 2)', lines: [
        "Duties of the Partners",
        "~23. [[Every Partner shall account to the LLP for any benefit derived by him without the consent of the LLP from any transaction concerning the LLP, or from any use by him of the property, name or any business connection of the LLP.]]",
        "~24. Each Partner shall be just and faithful to the other Partners in the conduct of the business and all transactions of the LLP.",
        "~25. [[Every Partner shall indemnify the LLP and the other Partners for any loss caused to it by his fraud in the conduct of the business of the LLP.]]",
        "~26. Each Partner shall render true accounts and full information of all things affecting the LLP to any Partner or his legal representatives.",
        "~27. [[A Partner desiring to transfer or assign his interest in the LLP shall first offer it to the remaining Partners by giving 15 days’ notice; in the absence of any response, he may transfer or assign it in the market.]]",
        "~28. [[No Partner shall, without the written consent of the LLP:]]",
        "~(a) engage or dismiss any employee of the LLP, except for gross misconduct;",
        "~(b) employ any money, goods or effects of the LLP or pledge its credit, except in the ordinary course of business and for the benefit of the LLP;",
        "~(c) lend money or give credit on behalf of the LLP, or deal with any person whom the LLP has in writing forbidden it to deal with, any loss so incurred to be made good by that Partner;",
        "~(d) enter into any bond, become bail, guarantor or surety, or do anything whereby the property of the LLP may be seized or endangered;",
        "~(e) assign, mortgage or charge his share in the LLP or any of its assets, or make any other person a partner or sub-partner;",
        "~(f) compromise, compound, release or discharge any debt due to the LLP, except upon payment in full;",
        "~(g) engage directly or indirectly in any business competing with that of the LLP.",
        "Meetings of Partners",
        "~29. [[Matters listed in Schedule B shall be decided by a resolution passed by a majority in number of the Partners, each Partner having one vote.]]",
        "~30. [[A meeting of the Partners may be called by 15 days’ prior notice to every Partner at his residential address or e-mail ID; a meeting may be called at shorter notice if a majority of the Partners agree in writing, before or after the meeting.]]",
        "~31. Meetings shall ordinarily be held at the Registered Office or at any other convenient place.",
        "~32. With the written consent of all Partners, a meeting may be conducted through tele-conferencing or video-conferencing.",
        "~33. [[The LLP shall record its decisions in the minutes within thirty days of taking them and keep them at its Registered Office.]]",
        "Designated Partners",
        "~34. [[The authorised representatives of the First Party and the Second Party shall act as the Designated Partners of the LLP in terms of the Limited Liability Partnership Act, 2008.]]",
        "~35. [[The Designated Partners shall be responsible for all acts required to be done by the LLP for compliance with the Act, including filing every document, return and statement.]]",
        "~36. The Designated Partners shall be responsible for all acts and deeds arising out of this Agreement.",
        "~37. Each Partner shall pay his separate debts and indemnify the other Partners and the LLP against any loss arising from them.",
        "Books of Account and Bank Accounts",
        "~38. The books of account shall be kept at the Registered Office for access, inspection and copying by all Partners.",
        "~39. [[The accounting year shall be the financial year from 1st April to 31st March; the first accounting year shall run from the date of commencement of the LLP till 31st March of the subsequent year.]]",
        "~40. The bankers of the LLP shall be {{Bank}}, {{Branch}}, or such other bank as the Partners may agree.",
        "~41. [[Bank accounts, loans and credit limits of the LLP may be opened and operated by the Designated Partners and other Partners singly or jointly as the Partners may agree.]]",
        "Extent of Liability of the LLP",
        "~42. [[The LLP is not bound by anything done by a Partner in dealing with a person if the Partner has no authority to act for the LLP in that act, and the person knows that he has no authority or does not know or believe him to be a Partner.]]",
        "Indemnity",
        "~43. The LLP shall indemnify each Partner for payments made and personal liabilities incurred in the ordinary and proper conduct of its business, or in anything necessarily done to preserve its business or property.",
        "~44. [[The LLP shall indemnify and defend its Partners and officers against all liability arising out of their performance as Partners and officers, except for gross negligence or wilful misconduct of the person seeking indemnity.]]",
        "Arbitration",
        "~45. [[All disputes between the Partners, or between the Partners and the LLP, arising out of this Agreement which cannot be resolved under it shall be referred to arbitration under the Arbitration and Conciliation Act, 1996.]]",
        "Cessation of Partners",
        "~46. [[A Partner may cease to be a Partner by giving not less than 30 days’ notice in writing to the other Partners of his intention to resign.]]",
        "~47. [[No majority of Partners may expel a Partner except where he has been found guilty of carrying on the business of the LLP with a fraudulent purpose.]]",
        "Winding up",
        "~48. The LLP may be wound up with the consent of all the Partners, subject to the Limited Liability Partnership Act, 2008.",
        "[[IN WITNESS WHEREOF the Parties have set and subscribed their respective hands and seals on the day and year first above written.]]",
        "| First Party | Second Party | Third Party",
        "| {{Name, signature and details}} | {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}",
        "^SCHEDULE A",
        "^Incidental, ancillary or other business of the LLP",
        "^SCHEDULE B",
        "^Matters to be decided by a resolution passed by a majority in number of the Partners"
      ] },
      { type: 'p', text: 'Three clauses carry most marks in an exam draft: the restrictive list in clause 28, the meetings and minutes clauses (15 days’ notice, minutes within 30 days), and the exit clauses (30 days’ resignation notice; expulsion only for fraud, which supplies the express power the First Schedule would otherwise require).' }
    ]
  },
  {
    id: 'drafting-05-t08', title: 'Joint ventures: meaning, structures and key clauses',
    key: 'A joint venture pools the resources of two or more businesses for a project or an ongoing purpose; it may be contractual, a de facto partnership, or a new company (SPV), and its agreement must cover parties, purpose, structure, contributions, shares, management, finance, confidentiality, warranties, indemnity, non-compete, dispute resolution, force majeure and exit.',
    body: [
      { type: 'p', text: 'A joint venture (JV) is a strategic arrangement between two or more businesses in which resources are pooled to work together on a specific project or on an ongoing basis. It lets businesses combine different areas of expertise. Each participant shares in the profits, losses and costs, yet the venture is its own undertaking, separate from the participants’ other business interests.' },
      { type: 'p', text: 'The parties must define their roles and responsibilities early, and decide how they will work together to reach the venture’s targets. Before going far, they should settle four questions: is the deal short-term or long-term; should a separate company be set up; is it only a loose collaboration; and is a merger or acquisition contemplated later?' },
      { type: 'h', text: 'Three structures' },
      { type: 'list', items: [
        'Contractual joint venture: two or more parties collaborate on a specific project, share the costs of research and development, or share knowledge and expertise on an ongoing basis, without forming a new entity.',
        'Partnership: where two or more parties work together and carry on a business in common with a view to profit, they form a de facto partnership, even if they are unaware of it.',
        'Limited liability company: for a high-cost project, such as developing a new product or service, where both parties put in capital, they may form a new company for the purpose, sometimes called a special purpose vehicle (SPV).'
      ] },
      { type: 'h', text: 'Important clauses of a JV agreement' },
      { type: 'list', items: [
        'Parties to the joint venture',
        'Business object and purpose of the joint venture',
        'Structure of the joint venture',
        'Contribution and obligations of the parties',
        'Distribution of shares',
        'Management',
        'Financial arrangements',
        'Rights and confidentiality',
        'Representations and warranties',
        'Indemnity clause',
        'Non-compete clause',
        'Dispute resolution',
        'Force majeure',
        'Exit mechanism and termination'
      ] },
      { type: 'p', text: 'Compatibility of the parties is essential to any JV in India. The venture should have a distinct objective, and its conditions should be spelled out in the JV agreement.' },
      { type: 'example', text: 'A Japanese electronics maker and an Indian component manufacturer want to make inverters in Pune. Because the project needs a new plant and both will invest capital, they incorporate an SPV, hold 50:50, and sign a JV agreement covering board seats, technology contribution, a five-year lock-in on shares, a right of first refusal and an exit by valuation if either wants out.' }
    ]
  },
  {
    id: 'drafting-05-t09', title: 'Specimen joint venture agreement with a foreign company',
    key: 'The specimen forms a new Indian private company owned equally by the foreign and Indian parties, records each side’s contribution (cash, plant and IP from the foreign party; technical assistance and property from the Indian party), locks in shares for five years with a right of first offer at a valued price, and makes the agreement subject to Government approvals.',
    body: [
      { type: 'p', text: 'The specimen is a JV through a new company: a US computer maker and an Indian software company set up an Indian private company in equal shares. Note how contributions in kind are converted into shares, how share transfers are restricted, and how Government approval is made a condition.' },
      { type: 'draft', title: 'Joint Venture Agreement (with a foreign company)', lines: [
        "^JOINT VENTURE AGREEMENT",
        "[[THIS JOINT VENTURE AGREEMENT is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[AMCO INC., incorporated under the laws of the United States of America, having its office at {{address}}]] (hereinafter referred to as “AMCO”) of the ONE PART;",
        "^AND",
        "[[INCO LTD., a company registered under the Companies Act, 2013, having its registered office at {{address}}]] (hereinafter referred to as “INCO”) of the OTHER PART.",
        "WHEREAS AMCO carries on business as manufacturer of, dealer in and exporter of computers, computer hardware and software, has a worldwide market and intends to extend its market in India and elsewhere;",
        "AND WHEREAS INCO carries on business as manufacturer of, dealer in and exporter of computer software and intends to expand its business in India and abroad;",
        "[[AND WHEREAS AMCO and INCO intend to co-operate in manufacturing, dealing in and exporting computers, hardware and software in India and abroad for mutual benefit by setting up a new company.]]",
        "NOW THESE PRESENTS WITNESS and the parties hereby agree as follows:",
        "~1. [[A company shall be incorporated under the Companies Act, 2013 under the name and style of Indo-American Company Private Limited, having its Registered Office at {{address}}.]]",
        "~2. AMCO and three of its nominees and INCO and three of its nominees shall be the subscribers to the Memorandum and Articles of Association of the new company.",
        "~3. [[The share capital of the new company shall be held by AMCO and INCO in equal proportions.]]",
        "~4. The Memorandum and Articles of Association of the new company shall be settled in mutual consultation and shall govern the rights and obligations of AMCO and INCO in relation to it.",
        "~5. [[AMCO shall be allotted shares partly for cash and partly in consideration of the plant, machinery and equipment supplied by it, the assignment of its patent rights, trade marks, trade names and licences to the new company, and the transfer of technical formulae, inventions, secret processes and technical information for the manufacture, development, servicing and improvement of the products.]]",
        "~6. INCO shall furnish technical assistance and expertise to the new company for assembly, installation, start-up and the smooth running of manufacturing and selling.",
        "~7. INCO shall furnish all other technical assistance and advice on the operation and repair of plant and machinery, testing, training and research and development facilities.",
        "~8. [[Neither AMCO nor INCO shall transfer the shares allotted to it within five years from the date of allotment; thereafter a party intending to transfer any share shall first offer it to the other party at a price determined by a valuer appointed by mutual agreement or, failing agreement, on application to the Indian Chamber of Commerce.]]",
        "~9. The new company shall manufacture computers, hardware, software and allied products, market them in India and export them under the trade or brand name made available by AMCO or any other name, and shall obtain new trade marks and patents.",
        "~10. [[AMCO shall buy 75% of the products of the new company for export through its own organisations or outlets at a remunerative price not below the price at which the products are sold in India.]]",
        "~11. Neither party shall carry on its own business in a manner that directly and adversely affects the business and profitability of the new company.",
        "~12. The expenses of setting up and promoting the new company shall be shared equally by AMCO and INCO.",
        "~13. [[INCO shall pay for its shares in cash and in kind, including by transfer of immovable property for the factory and office accommodation, valued by mutual agreement.]]",
        "~14. [[Any dispute arising in relation to this Agreement, its construction, validity, performance or breach shall be referred to the Indian Chamber of Commerce for settlement by arbitration or conciliation at Kolkata, and the decision shall be final and binding on both parties.]]",
        "~15. [[This Agreement is subject to the approval of the Government of India and other concerned authorities.]]",
        "~16. [[Any additions or alterations required by conditions imposed by the Government of India or any approving authority shall be incorporated by a supplemental agreement, and the Memorandum and Articles of the new company shall be brought into conformity with them.]]",
        "[[IN WITNESS WHEREOF the parties have signed, sealed and delivered these presents on the day, month and year first above written.]]",
        "| For AMCO INC. | For INCO LTD.",
        "| {{Name}}, pursuant to the Board resolution dated {{date}} | {{Name}}, pursuant to the Board resolution dated {{date}}",
        "Signed in the presence of:",
        "~1. {{Name and details of witness}}",
        "~2. {{Name and details of witness}}"
      ] },
      { type: 'p', text: 'Note the authority line under each signature: a company executes through a person authorised by a Board resolution, and the date of that resolution is recorded in the execution block.' }
    ]
  },
  {
    id: 'drafting-05-t10', title: 'Foreign collaboration agreements and the Government guidelines',
    key: 'A foreign collaboration is co-operation between an Indian and a foreign party for technical know-how, training or services; the guidelines require equity in cash, lump sums in three instalments, royalty of about 3–5% on net ex-factory price with no minimum guarantee, a normal term of 8 (maximum 10) years, free exports and sub-licensing, Indian consultants first, no compulsory foreign brand, Indian law and Central Government approval.',
    body: [
      { type: 'p', text: 'When two parties join hands to exchange technical know-how, designs and drawings, to train one party’s technical personnel in the other’s manufacturing or research divisions, or to provide continuing technical, administrative or managerial services, they are collaborating. In practice “collaboration” means co-operation between a party in India and a party abroad, and the agreements between them are called foreign collaboration agreements. Indian entrepreneurs have used them to obtain know-how in agriculture, mining, oil exploration, power generation and many other fields.' },
      { type: 'example', text: 'A owns a plot and B is a builder. They agree that B will construct four floors on the plot at his own cost; A will take two floors and B will keep the other two in lieu of the construction cost. Neither pays the other; each uses the other’s resource. This is a collaboration contract, the domestic counterpart of the arrangement discussed in this topic.' },
      { type: 'p', text: 'To ensure quick and uniform processing, the Central Government issued guidelines for prospective collaborators. A collaboration agreement must be drafted to comply with them.' },
      { type: 'list', items: [
        'Investment: where equity participation is involved, the value of shares to be acquired should be brought in cash.',
        'Lump sum payment for technology transfer: one-third after Central Government approval of the agreement, one-third on transfer of the technical documents, and one-third on commencement of commercial production.',
        'Royalty: calculated on the net ex-factory selling price less excise duties and the cost of imported components; normally 3% to 5%, depending on the technology. A fixed royalty is preferred in certain cases. There should be no minimum guaranteed royalty regardless of production.',
        'Duration: normally eight years, subject to a maximum of ten. Approval is usually for five years from the agreement or from commencement of commercial production, the total not exceeding eight years from the agreement.',
        'Renewal or extension: the Central Government may consider it on merit.',
        'Remittances: allowed only at prevailing exchange rates.',
        'Sub-licensing: no restriction should normally be imposed on sub-licensing the know-how to other Indian parties, on mutually agreed terms and subject to Central Government approval.',
        'Exports: no restriction on free export to all countries, except where the foreign collaborator has licensing arrangements in specified countries.',
        'Procurement: no restriction on the Indian party’s procurement of capital goods, components, spares and raw materials; the Indian party must control pricing and selling arrangements.',
        'Technicians: the number, terms and remuneration of technicians deputed either way are subject to Reserve Bank of India approval.',
        'Training: adequate facilities must be provided for training Indian technicians in research and development.',
        'Indian patents: the royalty or lump sum should compensate for use of a patent until its expiry, and the Indian company should be free to manufacture the item after the agreement expires without further payment.',
        'Consultancy: consultancy should be obtained from an Indian company; if foreign consultancy is essential, the prime consultant should still be Indian.',
        'Brand name: no insistence on foreign brand names for products sold in India; foreign brands may be used on exports.',
        'Indian laws: every collaboration agreement shall be subject to Indian law.',
        'Approval: every foreign collaboration agreement shall be approved by the Central Government.'
      ] },
      { type: 'p', text: 'Two clauses must therefore appear in every foreign collaboration agreement: “The agreement shall be subject to Indian laws” and “The agreement shall be subject to the approval of the Government of India.” These guidelines belong to the approval-based regime under which collaborations were cleared case by case; today most technology transfer and royalty payments fall under the automatic route of the foreign exchange framework, but the guidelines remain the reference for drafting answers.' }
    ]
  },
  {
    id: 'drafting-05-t11', title: 'Specimen foreign collaboration agreement',
    key: 'The UK party supplies know-how, drawings, advice, technicians and training; the Indian company pays a lump sum in thirds (on approval, on supply of drawings within 15 days, and the rest in three annual instalments after production); the term is 5 years extendable by 5 with approval; exports and procurement are free; secrecy, return of data, patent compensation, Indian law and Government approval close it.',
    body: [
      { type: 'p', text: 'The specimen shows how the guidelines are turned into covenants: phased lump sum, freedom to export and buy inputs, no compulsory foreign brand, patent compensation, and the two mandatory clauses at the end.' },
      { type: 'draft', title: 'Foreign Collaboration Agreement', lines: [
        "^FOREIGN COLLABORATION AGREEMENT",
        "[[This Foreign Collaboration Agreement is executed on this {{day}} day of {{month}}, {{year}}]]",
        "^BETWEEN",
        "[[M/s {{name}}, a foreign company incorporated in the United Kingdom and having its registered office at {{address}}]] (hereinafter called the “U.K. company”) of the ONE PART;",
        "^AND",
        "[[M/s {{name}}, a company incorporated in India under the Companies Act, 2013 and having its registered office at {{address}}]] (hereinafter called the “Indian company”) of the OTHER PART.",
        "WHEREAS the Indian company has been incorporated with the object of manufacturing {{products}} and has constructed factory buildings, installed plant and machinery and commenced production;",
        "AND WHEREAS the Indian company, to improve quality and increase production, desires to procure the latest technique and know-how and has requested the U.K. company, which is engaged in the same line of manufacture, to extend technical assistance;",
        "[[AND WHEREAS the U.K. company has agreed to furnish know-how in the form of designs, plans, engineering drawings and technical advice, to supply technicians, and to train Indian personnel, on the terms set out below.]]",
        "NOW THIS AGREEMENT WITNESSES AS FOLLOWS:",
        "~1. [[In consideration of the remuneration hereinafter provided, the U.K. company shall:]]",
        "~(a) supply technical advice and know-how for improving the existing factories and installing additional plant and machinery for the manufacture of {{products}};",
        "~(b) supply plans, factory designs and layouts, charts, drawings, documentation and other technical know-how for that purpose;",
        "~(c) advise on the purchase of further plant and machinery;",
        "~(d) lend the services of its technicians for improving the factories and installing additional plant;",
        "~(e) provide technicians from its own staff at the Indian factory whenever necessary;",
        "~(f) impart technical training to selected Indian personnel at its works in England or in associated companies; and",
        "~(g) advise the Indian company promptly on any technical or manufacturing problem referred to it during the continuance of this Agreement.",
        "~2. [[For the know-how and data so supplied, the Indian company shall pay the U.K. company a lump sum of ₹{{amount}}, payable: (a) one-third on approval of this Agreement by the Central Government; (b) one-third on the U.K. company supplying the charts, plans, drawings, documentation and know-how, which shall be done within 15 days of such approval; and (c) the balance one-third in three equal annual instalments after commencement of production.]]",
        "~3. [[This Agreement shall be in force for five years in the first instance, extendable by a further five years by mutual agreement and subject to the approval of the Central Government.]]",
        "~4. The Indian company may, but shall not be bound to, use foreign brand names on its products for internal sale or export.",
        "~5. [[There shall be no restriction on the Indian company exporting its products to foreign countries.]]",
        "~6. The Indian company shall not pledge, mortgage, assign or sub-license the know-how, data, designs or layouts to any other party without the written consent of the U.K. company.",
        "~7. There shall be no restraint on the Indian company’s own arrangements for procurement of raw materials, spares and components, or for pricing and selling its products.",
        "~8. Technicians deputed by the U.K. company shall be paid their salary, travelling expenses and boarding and lodging by the Indian company.",
        "~9. The Indian company shall likewise bear all expenses of its personnel sent to the U.K. company for training.",
        "~10. Each party shall inform the other of any new development in design or methods of manufacture applicable to the products of the Indian company.",
        "~11. [[The Indian company shall maintain the utmost secrecy about the technical data supplied and shall keep all data on manufacturing processes under lock and key.]]",
        "~12. [[The payment to the U.K. company includes compensation for use of the patent rights for their duration, and the Indian company shall have the right to manufacture the products even after the expiry of this Agreement.]]",
        "~13. During the continuance of this Agreement, the Indian company shall refer technical problems only to the U.K. company, as its sole technical consultant.",
        "~14. [[On expiry or termination of this Agreement, the Indian company shall return all information, data and material received from the U.K. company and shall not communicate any of it to any person.]]",
        "~15. [[This Agreement shall be subject to Indian laws.]]",
        "~16. [[This Agreement shall be subject to the approval of the Government of India.]]",
        "[[IN WITNESS WHEREOF the parties have signed this Agreement on the day and year first above written in the presence of the following witnesses.]]",
        "| For the Indian company | For the U.K. company",
        "| {{Name}}, pursuant to the Board resolution dated {{date}} | {{Name}}, pursuant to the Board resolution dated {{date}}",
        "Signed in the presence of:",
        "~1. {{Name and details of witness}}",
        "~2. {{Name and details of witness}}"
      ] },
      { type: 'p', text: 'Compare clause 2 with the guideline: the specimen pays the last third in three annual instalments after production begins, which keeps the collaborator interested in the success of the plant, while the guideline pays it on commencement of production. Clause 13, making the U.K. company the sole technical consultant, sits uneasily with the guideline preferring Indian consultants; in a live draft, the client’s freedom on consultancy should be preserved.' }
    ]
  },
  {
    id: 'drafting-05-t12', title: 'Joint development agreements',
    key: 'In a JDA the landowner contributes land and the developer builds, obtains approvals and markets the project, paying the owner a lump sum, a share of revenue or a share of the built area; the developer avoids the land cost and the owner gets a better price than an outright sale.',
    body: [
      { type: 'p', text: 'Real estate has developed its own form of collaboration: the joint development arrangement, in which the landowner and the developer combine their resources and efforts. In a Joint Development Agreement (JDA), the landowner contributes the land for a real estate project and the developer undertakes the development of the property, obtaining approvals, launching and marketing the project. In return the developer pays a lump sum, a percentage of the sales revenue, or a share of the newly constructed area, as the parties agree.' },
      { type: 'p', text: 'Land is a substantial part of the total cost of a real estate project. Under a JDA the developer need not invest in buying land at the outset and can apply its expertise with limited resources. The landowner, who may lack the experience to develop the land, gets a better price than an outright sale would fetch. It is a commercial arrangement of convenience, a win-win in which both sides exploit their resources without much financial investment.' },
      { type: 'p', text: 'A JDA that hands the developer possession in part performance of a contract for transfer of the land should be registered: section 53A of the Transfer of Property Act, 1882 protects a transferee in possession under such a contract, and section 17(1A) of the Registration Act, 1908 requires the contract to be registered for that protection to be available. (The module says the JDA is to be registered “under Section 53A”; registration itself is under the Registration Act.)' },
      { type: 'p', text: 'Joint development is not confined to real estate. With the expansion of technology, two businesses may enter into a JDA for a new product or technology, where the emphasis is on research and development and on the intellectual property it produces. Such an agreement is also called a strategic alliance agreement.' },
      { type: 'example', text: 'An owner of a 1,000 sq. yd. plot in Delhi signs a JDA with a builder. The builder pays a refundable security of ₹50 lakh, bears the entire cost of construction and approvals, and builds basement plus three floors. The owner keeps the basement and ground floor with 50% undivided land rights; the builder keeps the first and second floors with the other 50% and sells them. Neither pays the other for land or construction beyond the agreed consideration.' }
    ]
  },
  {
    id: 'drafting-05-t13', title: 'Twelve points to watch when drafting a JDA',
    key: 'A JDA must settle when ownership passes (capital gains), what possession the developer gets, who sells the units, how and when the owner is paid, whether the land can be mortgaged, when buyers get title, what other documents go with it, whether an AOP, agency or partnership arises, indirect tax and stamp duty, conversion of land into business asset, and dispute resolution and exit.',
    body: [
      { type: 'p', text: 'Drafting a JDA is a specialised job. Each side must build in safeguards for its interests, and the document must offer clarity of terms, protection for both parties, legal enforceability, and a fair exit route in case of dispute, with an eye on the tax consequences. The following points have legal and tax implications of wide ramifications:' },
      { type: 'list', items: [
        'In what manner and at what point of time ownership rights in the land pass from the owner to the developer, which decides the owner’s capital gains liability.',
        'Whether possession is handed over only as a licence to enter and develop, or whether the developer enjoys possession beyond that; and whether ownership or beneficial rights are transferred within the meaning of the Transfer of Property Act, 1882.',
        'Whether the developer gets exclusive rights to sell the developed units and to sign buyers’ agreements, under the JDA or under a separate document.',
        'How the consideration for the land is fixed and paid: in money, in kind (built-up area) or both, and when.',
        'Whether the developer may mortgage the land to raise bank finance.',
        'In what manner and when buyers acquire legal title to the developed units.',
        'What other documents, such as a power of attorney, supplementary agreement or memorandum of understanding, are executed alongside the JDA and how they alter rights, obligations and tax liability.',
        'Whether the terms create a separate entity or joint venture, such as an Association of Persons (AOP).',
        'Whether a principal-agent or partnership relationship arises, so that one party’s acts bind the other.',
        'Liability under other tax laws: GST, stamp duty and the like.',
        'Whether the terms convert the land in the owner’s hands from a capital asset into a business asset, altering the tax treatment altogether.',
        'Whether there is an adequate dispute resolution mechanism and exit route if the project does not take off.'
      ] },
      { type: 'p', text: 'Two of these points are answered expressly in the specimen JDA: the developer gets only a licence, personal to it, to enter and develop the land, and the agreement declares that it does not constitute a partnership or an agreement to sell the plot to the developer. Both are drafted to keep the owner’s tax position and title secure.' }
    ]
  },
  {
    id: 'drafting-05-t14', title: 'Specimen joint development agreement',
    key: 'The developer pays security adjustable against consideration in stages, bears all construction and approval costs, builds to annexed specifications using full FAR, receives only a personal licence to develop, and shares the building floor-wise with 50% undivided land rights each; default allows termination and forfeiture after written demand; delay attracts monthly compensation; the deed is not a partnership or sale.',
    body: [
      { type: 'p', text: 'The specimen is a collaboration for construction of a residential building on a leasehold plot. Notice the protections on each side: the owner’s right to terminate for non-payment after a written demand, the developer’s licence rather than ownership, the floor-wise sharing, and the allocation of construction risk to the developer.' },
      { type: 'draft', title: 'Joint Development Agreement', lines: [
        "^JOINT DEVELOPMENT AGREEMENT",
        "[[This Joint Development Agreement is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "{{Name}} s/o {{name}} r/o {{address}}, hereinafter called the OWNER, the First Party;",
        "^AND",
        "M/s {{name}}, acting through its Director {{name}} s/o {{name}} r/o {{address}}, hereinafter called the DEVELOPER, the Second Party.",
        "(The expressions Owner and Developer shall include their respective heirs, executors, administrators and assigns unless repugnant to the context.)",
        "[[WHEREAS the Owner is the recorded owner and in possession of the leasehold Plot No. {{number}}, admeasuring {{area}} sq. yards, registered as Document No. {{no.}}, Book No. {{no.}}, Vol. No. {{no.}}, pages {{from–to}}, dated {{date}}, bounded on the East by {{ }}, West by {{ }}, South by {{ }} and North by {{ }};]]",
        "[[AND WHEREAS the Owner desires to erect a structure of basement, ground, first and second floors and terrace according to plans to be sanctioned, is not equipped to do so, and has approached the Developer, which, on the Owner’s assurance that the property is self-acquired and free from all encumbrances, charges, attachments, claims and disputes, has agreed to construct on the terms below.]]",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "~1. [[The Developer shall pay ₹{{amount}} as security for due performance and completion, adjustable against the consideration on completion of the building, as follows: (a) ₹{{amount}} on signing, by cheque no. {{no.}} dated {{date}} drawn on {{bank}}; (b) ₹{{amount}} on handing over physical possession for the limited purpose of development, after sanction of plans or before {{date}}, whichever is earlier; and (c) ₹{{amount}} on completion and on signing the sale documents for the Developer’s floors, making a total consideration of ₹{{amount}}.]]",
        "~2. [[If the Developer defaults in any payment, the Owner may, after a written demand, terminate this Agreement and forfeit all moneys paid; the licence shall stand revoked and the Developer shall remove its structures and materials within one month, failing which they shall vest in the Owner without compensation. The Owner may instead extend time on payment of interest at {{rate}}% per annum, and shall not terminate if the Developer pays with interest within {{number}} days of the demand.]]",
        "~3. The Owner shall sign all documents needed by the Developer to obtain permissions and sanctions.",
        "~4. [[The Owner has executed powers of attorney by separate documents in favour of the Developer for applications, sanctions and allotments; the Developer undertakes not to misuse those powers or contravene any law.]]",
        "~5. The Developer shall prepare plans at its cost and obtain the Owner’s concurrence before final submission.",
        "~6. [[The entire cost of construction, including materials, labour, time-extension charges, clearances and the architect’s fees, shall be borne by the Developer.]]",
        "~7. [[The construction shall conform to the specifications in Annexure 1, and the Developer shall use the full F.A.R. available for the property.]]",
        "~8. Property tax up to the date of this deed shall be paid by the Owner, and thereafter by the Developer until the flats are ready.",
        "~9. [[The Owner grants the Developer a licence to enter upon the property and carry out its development. The licence is personal to the Developer, who shall not assign it without the Owner’s prior written consent, but may contract in its own name with builders, architects and others at its own risk and cost.]]",
        "~10. [[The built-up property shall be owned as follows: (a) the Owner: basement, ground floor, two car parks, two servant quarters, the rear terrace, the right to construct on the terrace and all future FAR, with 50% undivided rights in the land; (b) the Developer: first and second floors, two car parks, two servant quarters and the front terrace, with 50% undivided rights in the land; (c) each party may sell, mortgage or otherwise deal with its own portion at its own risk.]]",
        "~11. The Owner shall join as confirming party in conveying the Developer’s floors to its purchasers after completion and full payment, without remuneration, at the cost of the Developer or purchaser.",
        "~12. [[The building shall be completed within {{number}} months and the Owner’s share handed over within {{number}} months of sanction of plans or handing over of the plot, except for reasons beyond the Developer’s control such as strikes, war, riots, natural calamities or changes in law.]]",
        "~13. [[If the Developer fails to deliver the Owner’s portion within the stipulated period, it shall pay ₹{{amount}} per month as compensation.]]",
        "~14. The Owner shall not obstruct the construction, but shall have access at all reasonable times and may point out defects, which the Developer shall rectify.",
        "~15. [[This Agreement shall not constitute a partnership between the parties or an agreement for sale of the plot to the Developer.]] The Developer alone shall be liable for the construction, and each party shall bear the outgoings of its own portion from possession.",
        "~16. [[The Developer shall be fully responsible for any accident during construction, including under the Employees’ Compensation Act, and shall compensate the Owner for any order passed against him.]]",
        "~17. All costs of stamping, engrossing and registration shall be borne by the Developer.",
        "~18. Building materials and equipment shall remain at the Developer’s risk.",
        "~19. The Developer shall be responsible for any damage to adjoining properties until completion.",
        "~20. [[The Owner declares that the property is free from all encumbrances and shall keep it so until completion and registration of the respective portions, and shall make good all losses to the Developer if it is proved otherwise.]]",
        "~21. No change in this Agreement shall be made without the written consent of both parties.",
        "~22. The Developer shall be responsible for structural defects and shall obtain completion forms and electricity, water and sewer connections at its cost.",
        "~23. On assessment of house tax, each party shall pay for its own portion.",
        "~24. The Owner shall hand over the original title documents to the Developer on execution, to be returned on completion and possession of the Developer’s portion.",
        "[[IN WITNESS WHEREOF the parties have set their hands on the date first above written in the presence of the following witnesses.]]",
        "| Owner | Developer",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}",
        "^ANNEXURE 1",
        "^Specifications"
      ] },
      { type: 'p', text: 'In clause 23 the module’s specimen says the Developer pays for “his share, that is the basement and ground floor”, which is the Owner’s portion; read with clause 15, each party pays tax on its own portion, and the clause is drafted that way here.' }
    ]
  },
  {
    id: 'drafting-05-t15', title: 'Service agreements: what they must contain',
    key: 'A service contract should be a complete, plain-language code covering the period of service, remuneration and perquisites, duties and powers, leave, grounds and modes of termination, and restrictive covenants, without contracting out of labour laws or restraining trade after employment (s.27).',
    body: [
      { type: 'p', text: 'Service contracts are drafted like other agreements, but the terms of employment should be fixed definitely and expressed clearly, with nothing left to presumption. They are both affirmative, describing the acts and duties to be performed, and negative, restricting what the employee may do during and after employment.' },
      { type: 'p', text: 'Because employer and employee may not know the law, a service contract should be as explicit as possible and intelligible to a layman. Unlike other legal documents, which need not repeat what the law implies, a service agreement should state even those matters, so that it becomes a complete code of the rights and duties of each party. In Government service no formal contract is usually executed: an appointment order issues and statutory rules govern the service. The same is true of statutory corporations.' },
      { type: 'h', text: 'Necessary provisions' },
      { type: 'list', items: [
        'Period of service: definite or indefinite. If no period is fixed, or the period is “so long as the parties please”, the contract is terminable by reasonable notice, which varies from 15 days to six months with the employment and custom. Always fix the notice period in the agreement.',
        'Remuneration: fixed monthly salary, fees or commission, or a combination, sometimes with a share of profits, and perquisites such as allowances, a rent-free house and conveyance.',
        'Duties and powers of the employee.',
        'Leave: the grounds, the period and the allowance payable during leave. For Government servants on contract, the applicable leave rules should be referred to clearly or embodied in the agreement.',
        'Determination of employment: the grounds, usually misconduct, negligence or want of medical fitness, and termination by notice without ground. For misconduct no notice is needed, but provision may be made for charges and a defence. Since wrongful dismissal attracts damages, this clause needs careful wording.',
        'Restrictive covenants: for example, not to undertake other work, not to divulge the employer’s secrets or misuse trade secrets.'
      ] },
      { type: 'section', act: 'Indian Contract Act, 1872', sec: '27', name: 'Agreement in restraint of trade void', text: 'Every agreement by which any one is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void. A restrictive covenant that operates after the employment ends must therefore be confined to protecting confidential information and trade secrets; a bare post-employment ban on working elsewhere is void and should not be inserted.' },
      { type: 'p', text: 'Labour laws also limit the draftsman. The Factories Act, the Industrial Employment (Standing Orders) Act, the Payment of Wages Act, the Employees’ Compensation Act and the State laws governing teachers and employees of schools, colleges and universities must be kept in view. A term contrary to these statutes is void, because an employee cannot contract out of protections that the legislature has provided for him.' },
      { type: 'example', text: 'A clause stating that a sales manager “shall not, for three years after leaving, work for any company dealing in pharmaceuticals anywhere in India” is void under section 27. A clause stating that he “shall not, during or after his employment, disclose or use the Company’s customer lists, pricing or formulations” is enforceable.' }
    ]
  },
  {
    id: 'drafting-05-t16', title: 'Specimen manager’s employment agreement and renewal',
    key: 'The manager serves for a fixed term with whole-time attention, keeps books and pays over moneys, earns monthly salary plus 5% of gross sales (or net profits) with pro-rata payment on early exit, gets a rent-free furnished house, tour expenses and leave (1/11th of service on full pay plus 15 days’ half-pay sick leave), may be terminated on three months’ notice or pay in lieu, or without notice for neglect, and must furnish two sureties within three months.',
    body: [
      { type: 'p', text: 'The specimen for a manager of a business concern shows a complete code of employment terms. A short renewal agreement follows, which either restates new terms or incorporates the old agreement by reference.' },
      { type: 'draft', title: 'Agreement of Employment of a Manager of a Business Concern', lines: [
        "^AGREEMENT OF EMPLOYMENT",
        "[[THIS AGREEMENT is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "{{Name of employer}}, acting through its Managing Director {{name}}, hereinafter called the EMPLOYER, the First Party;",
        "^AND",
        "{{Name}} s/o {{name}} r/o {{address}}, hereinafter called the MANAGER, the Second Party.",
        "WHEREAS the Employer wishes to appoint a suitable person as manager of its business, and the Manager has agreed to serve as such;",
        "NOW THIS AGREEMENT WITNESSES as follows:",
        "~1. [[The Manager shall serve for a term of {{number}} years from {{date}} at {{place}} or any other place as the Employer may direct.]]",
        "~2. [[The Manager shall give his whole time and attention to the business, use his best endeavours to improve and expand it, obey all lawful orders of the Employer, and shall not without consent divulge any secret or dealing of the business.]]",
        "~3. [[The Manager shall keep at the place of business proper books of account of all goods and moneys received, delivered and disbursed, account for all moneys of the Employer coming into his hands, and pay them forthwith to the Employer or its bankers, except such sums as he is authorised to retain for immediate requirements.]]",
        "~4. [[The Employer shall pay the Manager a salary of ₹{{amount}} per month on the first day of every calendar month, subject only to deductions required under the Income-tax law, and at the end of each year a further sum equal to 5 per cent of the gross sales (or of the net profits) of the business for that year. If the engagement ends by death or termination before the term expires, the Employer shall pay a due proportion of the salary for the current month and a proportionate part of the percentage, calculated on the average of the past three years.]]",
        "~5. The Employer shall provide the Manager with a suitable furnished house, free of rent, rates and taxes (except his own electricity and extra water charges), in which the Manager shall reside.",
        "~6. [[The Manager shall make such tours as the business requires or the Employer directs, and the Employer shall pay all reasonable expenses actually incurred (or a travelling allowance and a halting allowance of ₹{{amount}} per day for a halt of not less than 8 hours).]]",
        "~7. [[The Manager shall be entitled to leave on full pay equal to one-eleventh of the period of service rendered, and to a further 15 days’ leave on half pay in a year in case of illness or incapacity proved to the satisfaction of the Employer.]]",
        "~8. [[Either party may terminate the engagement before the term expires by three calendar months’ notice in writing, given personally or by registered post; the Employer may instead terminate at any time on payment of three months’ salary in lieu of notice.]]",
        "~9. [[If the Manager wilfully neglects or refuses, or from illness or other cause becomes unable, to perform his duties, the Employer may suspend his salary and percentage during such period and may terminate the engagement forthwith without notice or payment in lieu.]]",
        "~10. [[The Manager shall at his own expense provide two respectable sureties of ₹{{amount}} each for his good conduct and due performance; if he fails to do so within three months, the Employer may terminate his services forthwith.]]",
        "[[IN WITNESS WHEREOF the parties have set their hands on the date first above written in the presence of the following witnesses.]]",
        "| Employer | Manager",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] },
      { type: 'draft', title: 'Service Renewal Agreement (on old or new terms)', lines: [
        "^SERVICE RENEWAL AGREEMENT",
        "[[THIS SERVICE RENEWAL AGREEMENT is made on this {{day}} day of {{month}}, {{year}} at {{place}}]] BETWEEN {{Employer}}, acting through its Managing Director {{name}}, the EMPLOYER, AND {{name}} s/o {{name}} r/o {{address}}, the MANAGER.",
        "[[WHEREAS the Manager has served the Employer under an agreement dated {{date}}, the term of which expired on {{date}}, and it has been agreed that the Employer shall re-engage the Manager upon the terms hereinafter appearing (or upon the terms of the said agreement).]]",
        "NOW THESE PRESENTS WITNESS as follows:",
        "~1. [[The Manager shall serve the Employer as Manager for one year from {{date}}.]]",
        "~2. [[The terms and conditions of the agreement dated {{date}} shall, so far as applicable, govern the employment under this Agreement and shall be deemed to be incorporated in it.]] (Or set out the new terms.)",
        "[[IN WITNESS WHEREOF the parties have set their hands on the date first above written.]]",
        "| Employer | Manager",
        "| {{Name, signature and details}} | {{Name, signature and details}}",
        "Witnesses:",
        "~1. {{Name, signature and details}}",
        "~2. {{Name, signature and details}}"
      ] }
    ]
  },
  {
    id: 'drafting-05-t17', title: 'Dealership agreements and a specimen',
    key: 'A dealership agreement governs the relationship between a supplier or distributor and a dealer who resells locally; it covers purpose, tenure, obligations, supply and return of goods, promotion and training, invoices and payment, restrictions and termination.',
    body: [
      { type: 'p', text: 'A dealership agreement sets out the terms between a distributor or vendor and a dealer, or between a general dealer and a vendor. In law a dealership agreement may be oral or written, express or implied, under which a dealer is granted the right to sell, distribute or service a supplier’s goods, whether or not they carry the supplier’s trade mark, and which evidences a continuing commercial relationship. With a large manufacturer the agreement may run long, covering the dealer’s facilities, the dealer’s sales staff, and statements and sales reporting.' },
      { type: 'h', text: 'Common sections' },
      { type: 'list', items: [
        'Purpose of the agreement',
        'Tenure of the agreement',
        'Obligations of the parties',
        'Procedure for supply and return of goods',
        'Promotion and training',
        'Invoices and mode of payment',
        'Restrictions on the parties',
        'Termination of the dealership'
      ] },
      { type: 'draft', title: 'Dealership Agreement', lines: [
        "^DEALERSHIP AGREEMENT",
        "[[THIS AGREEMENT is made on the {{day}} day of {{month}}, {{year}}]]",
        "^BETWEEN",
        "[[ABC Ltd., a company incorporated under the Companies Act, 2013, having its Registered Office at {{address}} and its manufacturing unit at {{address}}, acting through its Company Secretary]] (hereinafter called “the Company”) of the one part;",
        "^AND",
        "[[M/s {{name}}, a partnership firm comprising {{names of partners}}, having its main place of business at {{address}} and branches at {{places}}]] (hereinafter called “the Firm”, which includes its partners, their heirs, executors, administrators and assigns) of the other part.",
        "WHEREAS the Company manufactures {{products}};",
        "AND WHEREAS the Firm has its own marketing network, sells goods of various brands, and wishes to sell the Company’s goods at a new sales outlet recently taken on rent by it;",
        "AND WHEREAS the Company has agreed to appoint the Firm as its dealer on the terms below.",
        "NOW THIS AGREEMENT WITNESSETH as under:",
        "~1. [[The Company appoints the Firm as its dealer to sell the products specified in the Schedule in the areas defined in the Schedule.]]",
        "~2. [[This Agreement shall remain in force for one year from {{date}} and shall be renewable for similar periods on agreed terms.]]",
        "~3. [[The Firm shall keep a minimum stock of {{number}} pieces of each product, to be reviewed every quarter in the light of sales and market trends.]]",
        "~4. [[The Company shall supply its products on fifteen days’ credit from the date of invoice, and shall charge interest at {{rate}}% per annum from the sixteenth day till payment.]]",
        "~5. The Company shall supply sufficient publicity and advertisement material for display and distribution.",
        "~6. [[The Company shall bear 50% of the cost of maintaining the Firm’s sales outlet, including rent, subject to a maximum of 5% of the invoice value of the Company’s products sold by the Firm, credited quarterly to the Firm’s running account.]]",
        "~7. The parties shall settle their accounts every six months.",
        "~8. [[If the Company forms the opinion on the basis of sale records that the Firm is not properly performing as dealer, it may terminate this Agreement by one month’s notice in writing, and accounts shall be settled within seven days of termination.]]",
        "~9. [[If the Company fails to supply ordered goods within fifteen days of receipt of a purchase order, the Firm may terminate this Agreement by one month’s notice in writing, and accounts shall be settled within seven days of termination.]]",
        "~10. [[The Firm shall not sell any product at a price higher than that indicated by the Company from time to time.]]",
        "~11. The Firm may appoint sub-dealers, salesmen and commission agents, so long as they act in accordance with this Agreement and do nothing detrimental to the interests of the Company or the Firm.",
        "[[IN WITNESS WHEREOF the parties have signed this Agreement in the presence of the witnesses.]]",
        "^SCHEDULE OF PRODUCTS",
        "~1. {{product}}  2. {{product}}  3. {{product}}  4. {{product}}",
        "| For ABC Ltd. | For M/s {{name}}",
        "| {{Name}}, Company Secretary | {{Names}}, Partners",
        "Witnesses:",
        "~1. {{Name, father’s name, address and signature}}",
        "~2. {{Name, father’s name, address and signature}}"
      ] },
      { type: 'p', text: 'Note the balance in clauses 8 and 9: each side has a termination right tied to the other’s performance (poor sales on one side, failure to supply on the other), each on one month’s notice with settlement of accounts in seven days.' }
    ]
  },
  {
    id: 'drafting-05-t18', title: 'Distributorship agreements and how they differ from dealership',
    key: 'A distributor buys from the manufacturer and resells to dealers or consumers in a territory, exclusively or non-exclusively; it is a wholesaler with wider territory and larger investment, while a dealer buys from the distributor and sells locally to the public.',
    body: [
      { type: 'p', text: 'A distributorship agreement is a binding contract between a supplier and a distributor under which the distributor buys the supplier’s goods and resells them to retailers or directly to consumers. The distributor holds no stake in the supplier’s business. The agreement describes the parties’ rights, expenses, area and obligations in distributing the products, and confers on the distributor the right to supply the manufacturer’s goods within one or more regions.' },
      { type: 'p', text: 'Its basic elements are the term, the conditions of supply and the sales territories, together with remuneration, insurance, transportation and risk, duration and legal matters. The manufacturer must also decide whether the distributorship will be exclusive, making the distributor the sole seller in a region, or non-exclusive, leaving the manufacturer free to supply other distributors, sometimes competing in the same market.' },
      { type: 'h', text: 'Checklist for a distribution contract' },
      { type: 'list', items: [
        'Exclusive distributor or distributors',
        'Terms and conditions of sale',
        'Term for which the contract is in effect, and its duration',
        'Marketing rights',
        'Trade mark licensing',
        'Geographical territory covered',
        'Performance',
        'Reporting',
        'Returned goods credits and costs',
        'Defects and returns provisions',
        'Circumstances in which the contract may be terminated'
      ] },
      { type: 'h', text: 'Distributor versus dealer' },
      { type: 'list', items: [
        'Parties: a distributorship agreement is between the manufacturer and a distributor; a dealership agreement is between a distributor or vendor and a dealer.',
        'Position in the chain: dealers, such as retailers or value-added resellers, buy from distributors and resell to consumers; the distributor is the intermediary between supplier and dealers.',
        'Territory: distributors are often given territorial rights over one or several States; dealers usually operate within a city or local community.',
        'Investment: a distributorship needs considerably more investment than a dealership.',
        'Content: a dealership agreement typically sets out the conditions of sale for items bought from the distributor, the dealer’s obligations, and when the agreement may be cancelled.'
      ] },
      { type: 'example', text: 'A paint manufacturer appoints one distributor for Gujarat on an exclusive basis. The distributor stocks paint in Ahmedabad and supplies 300 hardware shops across the State; each shop that signs up as an authorised outlet is a dealer, buying from the distributor and selling to homeowners in its own town.' }
    ]
  },
  {
    id: 'drafting-05-t19', title: 'Specimen distributorship agreement: the key clauses',
    key: 'The specimen makes the relationship principal-to-principal, keeps the supplier free to appoint other distributors, makes every order subject to acceptance at the price ruling on dispatch, caps resale at MRP, requires payment against dispatch with a 6.5% interest-bearing security deposit, gives the supplier a lien and trust over unpaid goods, limits quality claims to 7 days, and allows termination on 30 days’ notice.',
    body: [
      { type: 'p', text: 'The specimen protects a supplier selling through wholesale distributors. Its most important clause is the one declaring that the relationship is buyer and seller, not principal and agent: the supplier is not liable for the distributor’s acts, and the distributor cannot hold itself out as the supplier’s agent.' },
      { type: 'draft', title: 'Distributorship Agreement (principal clauses)', lines: [
        "^MEMORANDUM OF AGREEMENT",
        "[[This MEMORANDUM OF AGREEMENT is entered into on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[{{Name}}, a company incorporated under the Companies Act, 2013, having its registered office at {{address}}]] (hereinafter referred to as “A”, which expression shall include its successors and permitted assigns);",
        "^AND",
        "[[M/s {{name}}, represented by its Sole Proprietor / authorised Managing Partner {{name}}, s/o, d/o, w/o {{name}}, aged {{age}} years, having permanent address at {{address}}]] (hereinafter called the “DISTRIBUTOR”, which includes the heirs, executors, administrators and legal representatives of the sole proprietor) of the Other Part.",
        "WHEREAS A is engaged in the business of {{business}} and appoints distributors for sale of its products through wholesale outlets; the Distributor is a trader with experience and a sound financial background, registered with the tax authority under certificate no. {{number}}, and has approached A for appointment; and A has agreed to appoint it on the terms below.",
        "NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:",
        "~1. Appointment. [[A appoints the Distributor for the products listed in the Schedule; A may add products to or remove products from the Schedule.]]",
        "~2. Basis of the Agreement. [[The relationship between the parties shall be that of seller and buyer and not of principal and agent, on a principal-to-principal basis. The Distributor shall not hold himself out as an agent of A, and A shall not be responsible for any act or omission of the Distributor.]]",
        "~3. Other distributors. A may appoint other distributors for all or any of the products in the Distributor’s town and may sell the products to any other person there.",
        "~4. Orders. [[All orders shall be subject to acceptance by A. Receipt of remittance shall not imply acceptance or a price other than that ruling on the date of dispatch. Each lot dispatched shall be a separate contract, and an order is accepted only on dispatch and only for the goods actually dispatched.]]",
        "~5. Terms. Sales shall be subject to this Agreement and to the conditions on A’s official order forms.",
        "~6. Price. [[Products shall be invoiced at A’s prices ruling on the date of dispatch, which shall bind the Distributor without notice; A may vary prices up to the date of dispatch.]]",
        "~7. Maximum retail price. [[The Distributor shall not charge more than the MRP suggested by A, but may charge less.]]",
        "~8. Payment. [[Goods shall be sold against payment by RTGS, demand draft or cheque as A may require; payment against dispatch is of the essence. The Distributor shall keep a continuing security deposit of ₹{{amount}}, carrying interest at 6.50% per annum paid yearly and refundable on termination.]]",
        "~9. Goods in trust. [[Where the price is paid by cheque, the Distributor shall hold the goods or their value in trust for A until the cheque is realised.]]",
        "~10. Lien. A shall have a lien over the goods, their value and other stocks in the Distributor’s possession until payment.",
        "~11. Unpaid cheque. [[A cheque returned unpaid shall be replaced by RTGS or demand draft within seven days of intimation, failing which A may initiate legal action and terminate this Agreement.]]",
        "~12–14. Dispatch and delivery. Goods shall be dispatched by rail, road or water at A’s discretion; delivery is complete on sending the railway receipt, lorry receipt, bill of lading or delivery order; if the Distributor fails to take delivery and pay, A may sell the goods at the Distributor’s risk by auction or private sale without notice.",
        "~15. Quality claims. [[No claim regarding quality shall be entertained unless written notice is given within seven days after the goods arrive at destination; otherwise the goods shall be deemed to conform to the contract.]]",
        "~16–19. Service, promotion, stock and records. The Distributor shall serve its territory promptly, support A’s promotions and schemes, follow A’s norms on stock rotation and damaged stock, and furnish sales and market data in specified formats.",
        "~20. Statutory obligations. The Distributor shall discharge all statutory obligations, including indirect tax, and A may recover any consequential liability from it.",
        "~21. Confidentiality. All information arising under this Agreement shall be kept confidential by the Distributor and its employees.",
        "~22–23. Term and termination. [[This Agreement shall continue until terminated by either party without reason on 30 days’ written notice, on breach, or by mutual consent. A may also terminate on the death of the proprietor, a change in ownership or constitution, or, for a firm, a change in partners or management without notice to A.]]",
        "~24. Trade marks. The Distributor shall not use A’s trade name, logo, trade mark, design or copyright except as authorised in writing, nor in any manner injurious to A.",
        "~25. Staff. All staff employed by the Distributor shall remain its own employees.",
        "~26. Return of property. On termination the Distributor shall return all books, documents, software and other property of A.",
        "~27. No waiver. [[Any indulgence shown or failure by A to enforce any provision shall not be a waiver of it or affect A’s right to enforce it later.]]",
        "~28. Jurisdiction. [[The place of sale is {{place}}, and suits under this Agreement shall be tried only by a competent court in the city of {{city}}, to whose jurisdiction the Distributor submits.]]",
        "~29. Disputes. Disputes shall first be resolved by mutual discussion and, failing that, referred to a mutually appointed sole arbitrator.",
        "~31–33. Entire agreement, duplicate and headings. This Agreement supersedes all previous communications; it is executed in duplicate, the original with A and the duplicate with the Distributor; headings are for convenience and shall not affect interpretation.",
        "[[IN WITNESS WHEREOF the parties have executed these presents on the day, month and year first above written.]]",
        "| Signed, sealed and delivered by A, through its authorised representative | Signed, sealed and delivered by the Distributor, through its Sole Proprietor / Managing Partner",
        "| {{Name and signature}} | {{Name and signature}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}"
      ] },
      { type: 'p', text: 'Clauses 9 and 10 give the supplier real security when it accepts cheques: the goods are held in trust until the cheque clears, and the supplier has a lien over the distributor’s stock. The no-waiver clause preserves rights the supplier chooses not to enforce on a particular occasion, such as a late payment it lets pass.' }
    ]
  },
  {
    id: 'drafting-05-t20', title: 'Franchise agreements and how they differ from distributorship',
    key: 'A franchise agreement licenses the franchisee to run a site under the franchisor’s brand, methods and supply sources, in return for an initial fee and continuing royalty, under the franchisor’s close control; a distributor buys and resells under its own identity with far less supplier control.',
    body: [
      { type: 'p', text: 'A franchise agreement is a legally enforceable contract between a franchisor and a franchisee. It authorises the franchisee to open a franchise site and to use franchise-specific resources such as the brand, business methods and supplier sources. It defines the limits within which the franchisee may operate and the financial commitments owed to the franchisor. Franchise agreements usually protect the franchisor more than the franchisee and are often one-sided in form, because a primary aim is to protect the franchise system as a whole: the brand, the integrity of the operating system and the conduct of the franchisees in it.' },
      { type: 'h', text: 'What a standard franchise agreement includes' },
      { type: 'list', items: [
        'Basis of the agreement',
        'Grant of the franchise',
        'Duration',
        'Franchise fee',
        'Operations management',
        'Services provided by the franchisor',
        'Protection of intellectual property',
        'Training',
        'Advertising',
        'Limitations relating to defaults and damages',
        'Obligations on expiry',
        'Royalties',
        'Quality assurance',
        'Indemnification',
        'Geographic restrictions',
        'Insurance',
        'Restrictions and non-compete covenants'
      ] },
      { type: 'h', text: 'Franchise versus distributorship' },
      { type: 'list', items: [
        'Method of operation: the franchisee is allowed and encouraged to use the franchisor’s trade marks, brand name and business procedures, and must follow precise standards in promoting and selling; the franchisor also gives advertising and training support. A distributor may not use the company’s trade mark as its own business name; it trades under its own identity as a reseller and does not do business on the manufacturer’s behalf.',
        'Degree of control: the franchisor has far more influence over the franchisee and its management, for example through continuous quality control by operations manuals, marketing strategies and inspections to keep brand standards uniform across the network. A supplier has much less influence over a distributor’s operations.',
        'Payments: a franchisee pays an initial fee and a continuing royalty for the right to operate under the franchisor’s name. A distributor simply pays for the goods it buys from the supplier.'
      ] },
      { type: 'example', text: 'A café chain lets an entrepreneur in Indore open an outlet under its name. The entrepreneur pays a ₹15 lakh franchise fee and 6% of monthly sales as royalty, fits out the outlet to the chain’s design, buys coffee only from approved roasters and follows the chain’s operations manual, with surprise audits. That is a franchise. If the same entrepreneur merely bought the chain’s packaged coffee in bulk and resold it to grocers under his own trade name, he would be a distributor.' }
    ]
  },
  {
    id: 'drafting-05-t21', title: 'Specimen franchise agreement: the key clauses',
    key: 'The specimen appoints a brand franchisee for one showroom selling only the franchisor’s garments, pays a sales margin with turnover incentives, requires daily deposit of sale proceeds (24% interest after 3 days, default after 7), keeps ownership of stock with the franchisor, demands a ₹7 lakh security deposit and post-dated cheques, locks the franchisee in for 3 years, and fixes MRP, insurance, stock audits, arbitration and jurisdiction.',
    body: [
      { type: 'p', text: 'The specimen is a garment brand’s franchise for a single showroom, worked on a consignment model: the franchisor owns the stock until it is sold, and the franchisee earns a margin. It shows how much control a franchisor keeps over premises, staff, cash and stock.' },
      { type: 'draft', title: 'Franchise Agreement (principal clauses)', lines: [
        "^FRANCHISE AGREEMENT",
        "[[This Agreement is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[M/s ABC Pvt. Ltd., through its Director {{name}}, having its registered office at {{address}} and corporate office at {{address}}]] (hereinafter called the Company, or the party of the First Part);",
        "^AND",
        "[[M/s {{name}}, through its proprietor {{name}}, residing at {{address}}]] (hereinafter called the party of the Second Part).",
        "WHEREAS the Company manufactures and markets readymade garments under the brand “{{brand}}” and other brands, and the Second Part wishes to open a showroom for them;",
        "NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:",
        "~1. Appointment. [[The Company appoints the Second Part as its Operational Brand Franchisee to retail all “{{brand}}” and other brand products through its showroom at {{address}}.]]",
        "~2. Exclusivity. [[The Second Part shall not sell products of any other brand in the showroom.]]",
        "~3. Supply. Goods shall be supplied from {{date}} on F.O.R. basis by road transport at the Company’s cost; air freight, if chosen, shall be borne by the Second Part less the road freight.",
        "~4–5. Margin and incentives. [[The Second Part shall receive a net sales margin of 10% of net realisation, calculated monthly, with additional incentives on annual net sales above ₹{{amount}}, determined at the end of the year.]]",
        "~5(a). Daily deposit. [[The Second Part shall deposit the total net realisation value of goods sold with the Company daily. Delay beyond 3 working days shall attract interest at 24% per annum, and delay beyond 7 days shall make the Second Part a defaulter.]] A monthly statement of sales and deposits showing a nil balance shall reach the Company before the 5th of the following month; the Company may withhold the margin until all dues are deposited.",
        "~6–7. Premises. The store shall have a minimum covered area of 500 sq. ft., furnished by the Second Part at its own cost to the Company’s design.",
        "~8. Operating expenses and staff. [[The Second Part shall bear all rates, taxes, rent, wages, running and computer expenses, and shall employ at least one salesperson per 300 sq. ft., who shall never be employees of the Company.]] It shall use only stationery and signage approved by the Company and shall advertise only in the form the Company approves in writing.",
        "~10. Insurance of stock. Stock shall be insured against all risks (earthquake, fire, riots) with the Company as beneficiary, at the Company’s cost.",
        "~14. Ownership of goods. [[The Company shall at all times remain the sole and exclusive owner of the products supplied, whether in the showroom or in transit. The Second Part shall have no right, title, interest or lien in them, shall not pledge, hypothecate, gift or otherwise deal with them, and shall keep them in safe custody. The Company may verify stock and books at any time, and any shortage shall be made good at MRP less margin with interest at 2% per month.]]",
        "~15. Loss. The Second Part shall bear loss from pilferage, theft, burglary or robbery, but not from fire, riots or natural calamities covered by insurance.",
        "~16. Security deposit. [[The Second Part shall give a refundable, interest-free security deposit of ₹7,00,000, refundable on termination by the Company if no dues are outstanding.]]",
        "~17. Security cheques. [[The Second Part shall keep four undated cheques of ₹2,50,000 each (₹10 lakh in all) as security, which the Company may present in accordance with law on default.]]",
        "~19. Records. The Second Part shall maintain books and stock records and send a monthly sales and stock statement with a trial balance by the 7th of the following month.",
        "~20–21. Term, lock-in and exit. [[This Agreement is valid for 3 years from {{date}}, with a lock-in of 3 years. If the Second Part terminates earlier, it shall bear the cost of in-store branding, signage, software, 50% of advertising, transport and a re-shelving fee of 10% of goods returned. On termination by the Company, it shall buy back non-saleable stock at invoice price.]] The Company may terminate and forfeit the deposit if daily sales data and deposits are not sent for more than one month.",
        "~25–26. Pricing. [[The Second Part shall not sell above the maximum retail price, may offer discounts only under the Company’s policies, and shall make no sales to dealers or wholesalers.]]",
        "~29. Termination for breach. Any violation of these terms gives the Company the right to terminate; the Second Part shall then hand over all stock and render full accounts.",
        "~30. Arbitration. [[Disputes shall be settled amicably or referred to arbitration by {{name}}, the pre-approved arbitrator, under the Arbitration and Conciliation Act, 1996, with proceedings at Delhi; the competent court at Delhi alone shall have jurisdiction.]]",
        "~32. Counterparts. [[Two identical copies are executed on non-judicial stamp papers nos. {{no.}} and {{no.}}; if they differ, the copy on stamp paper no. {{no.}} shall prevail.]]",
        "[[IN WITNESS WHEREOF the parties have caused their respective seals to be affixed on this Agreement on the date first above written.]]",
        "| For ABC Pvt. Ltd. (Franchisor) | For M/s {{name}} (Franchisee)",
        "| (Authorised Signatory) | (Authorised Signatory)",
        "In the presence of:",
        "~1. {{Witness}}",
        "~2. {{Witness}}"
      ] },
      { type: 'p', text: 'The module’s specimen prints the incentive slabs inconsistently (“exceeds ₹50 lacs but is less than ₹50 lacs … 2% (one percent)”); in a draft, express each slab once, in figures and words that agree, for example: 1% of annual net sales between ₹50 lakh and ₹80 lakh, and a further 1% above ₹80 lakh.' }
    ]
  },
  {
    id: 'drafting-05-t22', title: 'Outsourcing agreements',
    key: 'Outsourcing contracts out a company’s non-core activities to specialists (IT, BPO, KPO); the agreement must map both parties’ duties and cover security and confidentiality, compliance, fees, proprietary and audit rights, governing law, term, defaults, dispute resolution, non-compete and survival after termination.',
    body: [
      { type: 'p', text: 'Outsourcing is the contracting out of a company’s activities to specialists. It differs from ordinary contracting because it is a strategic management tool: the organisation restructures itself around what it does best, its core competencies, and hands the rest to providers.' },
      { type: 'list', items: [
        'Information Technology (IT) outsourcing.',
        'Business Process Outsourcing (BPO): accounting, human resources, benefits, payroll and finance functions.',
        'Knowledge Process Outsourcing (KPO): legal, paralegal and other highly skilled activities.'
      ] },
      { type: 'p', text: 'A good outsourcing agreement is a comprehensive road map of the duties and obligations of the outsourcer and the service provider. It reduces complications when a dispute arises. Terms should be discussed and negotiated thoroughly before signing, preferably with professional advice, because outsourcing agreements are often drafted with too little care.' },
      { type: 'h', text: 'Factors to address before signing' },
      { type: 'list', items: [
        'Duties and obligations of the outsourcer and of the service receiver',
        'Security and confidentiality',
        'Legal compliance',
        'Fees and payment terms',
        'Proprietary rights',
        'Auditing rights',
        'Applicable law',
        'Term of the agreement',
        'Events of default and how they are addressed',
        'Dispute resolution: time limits, location and number of arbitrators, interim measures, rules applicable, appeal and enforcement',
        'Privacy, non-compete and confidentiality agreements',
        'Local peculiarities',
        'Survival of terms after termination'
      ] },
      { type: 'p', text: 'Typical outsourcing contracts also deal with pricing, transfer of assets, information security, intellectual property, monitoring, service levels and termination. Every outsourcing agreement should be adapted to its circumstances; no single form fits all.' },
      { type: 'example', text: 'A bank outsources its credit-card call centre. The agreement fixes service levels (calls answered within 20 seconds, 95% of the time), data-security standards with the bank’s right to audit, ownership of customer data by the bank, penalties for missed service levels, a transition-out obligation on termination, and confidentiality that survives the contract.' }
    ]
  },
  {
    id: 'drafting-05-t23', title: 'Specimen outsourcing agreement: converting a book to CD',
    key: 'A publisher awards digitisation of its book to a web services company after a tender: the vendor digitises at 99.9% accuracy, builds a search engine licensed perpetually to the publisher, completes in 100 days, trains the publisher’s staff, gets no advance but 25% on the master CD, indemnifies the publisher, and is subject to termination on three months’ notice, force majeure (21-day notice, 180-day consultation), arbitration and exclusive jurisdiction.',
    body: [
      { type: 'p', text: 'The specimen outsources a single project after a tender. Note that the outsourcer keeps all the intellectual property in the output, controls payment by milestones and retains the option of doing future updates itself.' },
      { type: 'draft', title: 'Outsourcing Agreement for converting hard copies of a book into a CD', lines: [
        "^OUTSOURCING AGREEMENT",
        "[[This Agreement for the conversion of the book titled “{{title}}” is executed on the {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BY AND BETWEEN",
        "[[The Silvername Law Publishing Co. Pvt. Ltd., having its office at {{address}}, represented by {{name}}, Manager]] (hereinafter “SLP”);",
        "^AND",
        "[[M/s Redwell Web Services Pvt. Ltd., a company registered under the Companies Act, having its office at {{address}}, represented by {{name}}, Director]] (hereinafter “Redwell”).",
        "[[WHEREAS SLP has published the said book and has decided to convert it into a soft-copy version on a CD with a search engine, floated a tender closing on {{date}}, and after evaluating the bids has awarded the project to Redwell on the following terms:]]",
        "~1. [[Redwell shall digitise the portions marked for digitisation, including data punching or scanning, OCR validation, proof-reading at an accuracy level of 99.9%, tagging by search parameters, linking and indexing.]]",
        "~2. [[Redwell shall develop a search engine to SLP’s requirements and license it to SLP for perpetual use, which SLP may use for any purpose without additional payment.]]",
        "~3. [[The copyright in the contents of the CD, the marketing rights and all other rights in the CD shall vest solely in SLP.]]",
        "~4. [[Redwell shall complete the assignment within 100 days of the execution of this Agreement.]]",
        "~5. Redwell shall train SLP’s staff, including on the technical features of the search engine, to SLP’s satisfaction.",
        "~6. Redwell shall hand over the digitised contents to SLP on completion.",
        "~7. [[The project cost shall be: (a) development of the search engine ₹{{amount}}; (b) digitisation ₹{{amount}} per page of hard copy; (c) conversion ₹{{amount}} per page of soft copy; (d) each CD with manual, jewel case, packing, printing and security features ₹{{amount}}. The original lot shall be 750 CDs. A page with 50% or more coverage counts as a full page; less than 50% is ignored.]]",
        "~8. [[No advance shall be paid. Redwell shall be paid 25% of the total project cost on completion of the master CD, subject to SLP’s satisfaction.]]",
        "~9. Redwell shall keep the hard copies in good shape, but may mark portions for search tagging.",
        "~10. SLP may update the CD itself or assign the updating to Redwell or any other agency; if assigned to Redwell, at ₹{{amount}} per annum for content assimilation, upgrades and maintenance, ₹{{amount}} per page for conversion and ₹{{amount}} per CD (minimum lot of 1,000 CDs).",
        "~11. Both parties shall abide by the remaining terms of SLP’s tender document.",
        "~12. Notices shall be given to the Director of Redwell and the Manager of SLP at the addresses stated.",
        "~13. [[Redwell shall indemnify and keep SLP indemnified against all loss, damage, costs, charges and expenses that SLP may suffer from Redwell’s failure or neglect to carry out its obligations.]]",
        "~14. [[SLP may terminate this Agreement by three months’ notice in writing for failure to adhere to time schedules, unsatisfactory conversion or quality, inadequate training or any other reasonable cause; the project shall continue during the notice period.]]",
        "~15. Force Majeure. [[If performance by either party is prevented or delayed by war, hostility, civil commotion, sabotage, fire, flood, explosion, epidemic, quarantine, strike, lockout, power failure or act of God, and notice is given within 21 days of its occurrence, neither party may terminate or claim damages for that reason, and performance shall resume as soon as practicable; if the event continues for more than 180 days, the parties shall consult on termination on equitable terms or another course.]]",
        "~16. [[All disputes shall be referred to a sole arbitrator appointed by the Chief Manager of SLP, under the Arbitration and Conciliation Act, 1996; the award shall be final and binding; the place of arbitration shall be {{place}}.]]",
        "~17. The courts at {{place}} alone shall have jurisdiction.",
        "~18. [[Any term may be varied only by a supplementary agreement in writing signed by the authorised representatives of both parties.]]",
        "[[IN WITNESS WHEREOF the parties have set their hands on the day, month and year mentioned above.]]",
        "| On behalf of Redwell Web Services Pvt. Ltd. | On behalf of SLP",
        "| Name: {{ }} · Designation: {{ }} · Place: {{ }} | Name: {{ }} · Designation: {{ }} · Place: {{ }}",
        "In the presence of:",
        "~1. {{Witness}}",
        "~2. {{Witness}}"
      ] },
      { type: 'p', text: 'One caution for live drafting: clause 16 lets one party’s officer appoint the sole arbitrator. After the 2015 amendment to the Arbitration and Conciliation Act and the Supreme Court’s decisions in Perkins Eastman Architects v. HSCC (2019) and Central Organisation for Railway Electrification v. ECI-SPIC-SMO-MCML (JV) (2024), unilateral appointment by an interested party is open to challenge; appointment by mutual agreement or by an arbitral institution is safer.' }
    ]
  },
  {
    id: 'drafting-05-t24', title: 'Non-disclosure agreements',
    key: 'An NDA (confidentiality agreement) creates a binding confidential relationship; its key elements are the parties, the definition of confidential information, the scope of the receiving party’s obligation, the exclusions, and the term, usually with need-to-know disclosure, return or destruction, injunctive relief and survival after termination.',
    body: [
      { type: 'p', text: 'A non-disclosure agreement (NDA), also called a confidentiality agreement, is a legally binding contract that establishes a confidential relationship. The signing party or parties agree that sensitive information they obtain will not be made available to others. NDAs are commonly signed when two companies begin discussing a business deal and want to protect their own interests and the details of the potential deal.' },
      { type: 'h', text: 'Key elements' },
      { type: 'list', items: [
        'Identification of the parties',
        'Definition of what is deemed confidential',
        'Scope of the confidentiality obligation of the receiving party',
        'Exclusions from confidential treatment',
        'Term of the agreement'
      ] },
      { type: 'draft', title: 'Non-Disclosure Agreement', lines: [
        "^NON-DISCLOSURE AGREEMENT",
        "[[THIS NON-DISCLOSURE AGREEMENT (“Agreement”) is made and entered into on this {{day}} day of {{month}}, {{year}}]]",
        "^BY AND BETWEEN",
        "(1) [[{{Name}}, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (“Company”); and",
        "(2) [[{{Name}}, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (“Corporation”).",
        "(Company and Corporation are referred to collectively as the “Parties” and individually as a “Party”.)",
        "[[WHEREAS the Parties wish to pursue discussions for a potential business arrangement in relation to {{subject}} (“Proposed Transaction”), and may exchange information about each other’s business, assets, financial condition, operations, plans and prospects which each regards as proprietary and confidential, solely to determine their mutual interest in the Proposed Transaction.]]",
        "NOW THE PARTIES AGREE AS FOLLOWS:",
        "~1. [[“Confidential Information” means any information disclosed by one Party (the Disclosing Party) to the other (the Receiving Party), directly or indirectly, in writing, orally or by inspection of tangible objects, including trade secrets, know-how, network information, trade marks, business and marketing plans, financial and operational information and all other non-public information, and any analyses, compilations or summaries of it; it includes information disclosed by third parties on behalf of the Disclosing Party.]]",
        "~2. [[The Receiving Party shall not disclose, reproduce, summarise or distribute Confidential Information except in connection with the Proposed Transaction.]]",
        "~3. Each Party shall protect the other’s Confidential Information as it protects its own information of a similar nature, and shall take reasonable measures at its own expense to restrain its representatives from unauthorised disclosure or use.",
        "~4. Confidential Information shall remain the property of the Disclosing Party and shall not be copied without its prior written consent.",
        "~5. [[Within seven days of a written request, or on expiry or termination, the Receiving Party shall return or destroy all originals, copies and summaries of Confidential Information and certify in writing that it has done so.]]",
        "~6. [[The Receiving Party may disclose Confidential Information only to its employees and consultants on a need-to-know basis, who shall be bound by written agreements sufficient to enforce this Agreement.]]",
        "~7. [[Confidential Information does not include information which the Receiving Party can show: (i) is or comes into the public domain otherwise than by its breach; (ii) was already in its possession free of restriction; (iii) was independently developed without use of the Confidential Information; or (iv) has been approved for release by the Disclosing Party in writing.]]",
        "~8. [[If the Receiving Party is required by law, regulation or legal process to disclose Confidential Information, it shall promptly notify the Disclosing Party, disclose only what is required, and co-operate, at the Disclosing Party’s expense, in challenging or limiting the request.]]",
        "~9. Neither Party shall use the other’s name or trade marks in any publication or marketing material without prior written approval.",
        "~10. [[Each Party acknowledges that a breach would cause irreparable injury for which damages are not an adequate remedy, and that the other Party shall be entitled to injunctive relief in addition to its other remedies.]]",
        "~11. The Receiving Party shall indemnify the Disclosing Party for all costs, expenses and damages, including reasonable legal fees, resulting from a breach, and the non-breaching Party may seek specific performance or injunctive relief.",
        "~12. Neither Party shall be liable for special, consequential, incidental or exemplary damages or lost profits.",
        "~13. Neither Party is obliged to disclose any particular Confidential Information.",
        "~14. [[This Agreement is effective from execution and continues until either Party terminates the Proposed Transaction by thirty days’ notice. Its provisions shall survive for five years after expiry or termination. If a binding agreement is executed for the Proposed Transaction, these terms shall form part of it and continue for {{number}} years after its termination or expiry, whichever is earlier.]]",
        "~15. Each Party warrants that it has authority to enter into this Agreement.",
        "~16. [[If any provision is held invalid or unenforceable, the remainder shall not be affected, and the invalid provision shall be replaced by a valid one that most nearly reflects its intent.]]",
        "~17. This Agreement may be executed in two counterparts, each an original, together constituting one agreement.",
        "~18. The relationship is principal-to-principal; nothing creates an agency or partnership, and neither Party’s employees shall be treated as the other’s.",
        "~19. [[This Agreement is governed by the laws of India, and the courts at {{city}} shall have exclusive jurisdiction. Disputes shall be settled by arbitration under the Arbitration and Conciliation Act, 1996 before a sole arbitrator appointed mutually, seated at {{city}}, in English.]]",
        "~20. There are no oral agreements; modifications shall be in writing.",
        "~21. This Agreement and the rights under it may not be assigned without the written consent of the other Party.",
        "[[IN WITNESS WHEREOF the Parties have executed this Agreement in duplicate through their authorised representatives as of the date first above written.]]",
        "| Disclosing Party | Receiving Party",
        "| Signature: {{ }} · Name: {{ }} · Designation: {{ }} | Signature: {{ }} · Name: {{ }} · Designation: {{ }}",
        "| Place: {{ }} · Date: {{ }} | Place: {{ }} · Date: {{ }}",
        "Witness: {{Name, address and signature}}"
      ] },
      { type: 'p', text: 'In an exam draft (“Draft a specimen of a non-disclosure agreement”), the marks lie in the definition of Confidential Information, the four exclusions, need-to-know disclosure, return or destruction on request, compelled disclosure, injunctive relief, and the survival period.' }
    ]
  },
  {
    id: 'drafting-05-t25', title: 'Electronic contracts: meaning, law and essentials',
    key: 'An e-contract is formed and executed electronically, between people, a person and an electronic agent, or two electronic agents; the Contract Act governs its formation, the IT Act (ss.4, 11, 12, 13, 15) covers electronic records, attribution, acknowledgement, dispatch and secure signatures, and the Evidence Act (ss.85A, 85B, 85C, 88A) supplies presumptions.',
    body: [
      { type: 'p', text: 'E-commerce, the buying and selling of goods and services using technology, has become part of daily life, and with it the electronic contract. An e-contract is any contract formed in the course of e-commerce by the interaction of two or more individuals using electronic means such as e-mail, by the interaction of an individual with an electronic agent such as a computer program, or by the interaction of at least two electronic agents programmed to recognise the existence of a contract. Traditional contract principles and remedies apply to it.' },
      { type: 'p', text: 'E-contracts grew out of the need for speed, convenience and efficiency. An Indian exporter and an American importer could exchange signed paper copies by courier, or meet to sign. Electronically, the whole transaction is completed in seconds, both parties affixing digital signatures to an electronic copy, with no courier delays or travel costs.' },
      { type: 'h', text: 'Legal framework' },
      { type: 'list', items: [
        'Indian Contract Act, 1872: contracts formed through electronic media are treated as ordinary contracts, and their formation and acceptance are governed by this Act. Within its framework, parties are free to contract on any terms they choose, subject to its limiting factors.',
        'Information Technology Act, 2000: addresses the peculiar issues of formation and authentication that the Contract Act does not, including legal recognition of electronic records (s.4), attribution (s.11), acknowledgement of receipt (s.12), time and place of dispatch and receipt (s.13), and secure electronic signatures (s.15).',
        'Indian Evidence Act, 1872: presumptions as to electronic records, so that they can be proved in a dispute (ss.85A, 85B, 85C and 88A). These provisions are now carried into the Bharatiya Sakshya Adhiniyam, 2023.'
      ] },
      { type: 'h', text: 'Essentials of an e-contract' },
      { type: 'list', items: [
        'An offer by one party and its acceptance by another, resulting in agreement (consensus ad idem).',
        'An intention to create legal relations.',
        'Lawful consideration.',
        'Parties legally capable of contracting.',
        'Genuine consent.',
        'A lawful object and consideration not opposed to public policy.',
        'Certainty of terms.',
        'Possibility of performance.'
      ] },
      { type: 'p', text: 'In short, a valid contract needs an agreement, based on the genuine consent of competent parties, supported by consideration and made for a lawful object. The bargaining process must produce mutual assent, expressing the parties’ intent to contract, and sufficiently definite terms; offer and acceptance are the mechanics by which both are reached.' }
    ]
  },
  {
    id: 'drafting-05-t26', title: 'Types of e-contracts',
    key: 'The four basic forms are click-wrap (type-and-click or icon-clicking “I agree”, a take-it-or-leave-it contract), shrink-wrap (terms read only after opening the product, with a right to return), electronic data interchange between computers, and online shopping agreements.',
    body: [
      { type: 'h', text: 'Click-wrap or web-wrap agreements' },
      { type: 'p', text: 'These are the “I agree” and “I disagree” screens met while browsing, and most often during installation of software. They are also called click-through agreements or click-wrap licences. Two forms are common:' },
      { type: 'list', items: [
        'Type and click: the user must type “I accept” or other specified words in a box and then click “Submit” or a similar button. The user cannot download or view the target information without doing so.',
        'Icon clicking: the user must click “OK” or “I agree” on a dialog box or pop-up window, and rejects by clicking “Cancel” or closing the window, after which the product or service cannot be used or bought.'
      ] },
      { type: 'p', text: 'A click-wrap contract is a take-it-or-leave-it contract: the user has no bargaining power over its terms.' },
      { type: 'h', text: 'Shrink-wrap agreements' },
      { type: 'p', text: 'Shrink-wrap contracts are licence agreements or terms that the consumer can read and accept only after opening the product, such as a software CD-ROM whose terms are printed on the cover. Further terms may appear on screen when the software is installed. The user has the right to return the product if the terms are not acceptable.' },
      { type: 'h', text: 'Electronic data interchange (EDI)' },
      { type: 'p', text: 'EDI contracts are used in trade, where data passes from one computer to another so that each step of the trading cycle, from receipt of an order from an overseas buyer through the preparation and lodging of export documents to shipment, is processed with virtually no paperwork. Unlike the other forms, the contract is formed between two computers, not between an individual and a computer.' },
      { type: 'h', text: 'Online shopping agreements' },
      { type: 'p', text: 'An online marketplace must contract with every customer before an order is placed. The agreement outlines the platform’s scope of services, restricts its liability for defects in products sold through it, sets out the customer’s duties, grants the customer a licence to use the website, and restricts the liability of the product suppliers for loss caused through the website.' },
      { type: 'example', text: 'Installing a tax-filing app, a user ticks “I have read and accept the Terms” before the Install button activates: a click-wrap (icon clicking). A boxed antivirus disc whose licence is printed inside the sealed pack, with a refund if the buyer rejects it on opening: a shrink-wrap. A car maker’s system placing purchase orders automatically on a tyre supplier’s system when stock falls below a level: EDI.' }
    ]
  },
  {
    id: 'drafting-05-t27', title: 'What an online shopping agreement must say',
    key: 'The terms must bind the customer on use and require “I accept”, assert the site’s copyright, list the customer’s duties and prohibitions, grant only a limited revocable licence, police reviews and take a licence of user content, shift risk on handing to the courier, explain pricing, fix governing law and jurisdiction, limit liability, exclude warranties (“as is”), and set out termination.',
    body: [
      { type: 'p', text: 'Suppose X Ltd. runs a marketplace selling books, toys and clothes from many manufacturers, some stocked in its warehouses and some with the manufacturers, and lets visitors post reviews and photos. Its online agreement should address the following points.' },
      { type: 'list', items: [
        'Relationship: by using the website the customer becomes subject to a legal agreement with X, and must be of legal age to contract.',
        'Acceptance: the customer cannot use the website without agreeing to the terms, indicated by clicking an “I Accept” link or checking an “I Accept” box.',
        'Copyright: all content on the website, including text, graphics, logos, icons, images, audio, downloads, data compilations and software, is the property of X.',
        'Customer’s duties: not to overload X’s systems, not to download or modify the website, not to collect product listings, descriptions or prices, not to copy account information with data-extraction tools, not to frame X’s marks or pages, and not to use meta tags or hidden text containing X’s name or marks.',
        'Licence: a limited, revocable, non-exclusive right to link to X’s home page without portraying X falsely or offensively; and a personal, worldwide, royalty-free, non-assignable, non-exclusive licence to use X’s software solely to use the website, with no copying, modifying, creating derivative works, reverse engineering or decompiling, and no assignment or sub-licensing.',
        'Reviews and comments: posted content must not be illegal, obscene, threatening, defamatory, invasive of privacy, infringing or otherwise injurious, nor carry viruses, political campaigning, commercial solicitation, chain letters, mass mailings or spam; the customer grants X a non-exclusive, royalty-free, perpetual, irrevocable, fully sub-licensable right to use it worldwide, and indemnifies X against claims arising from it.',
        'Risk of loss: X’s liability ends once the products are handed to the courier company.',
        'Pricing: how listed prices are computed, whether the full retail price on the product, the manufacturer’s suggested price, a price estimated by industry practice, or the estimated retail value of comparable items.',
        'Prohibitions: deep-linking, page-scraping, robots or spiders; reproducing or circumventing the site’s navigation or presentation; unauthorised access; harvesting user identities; probing or testing vulnerabilities; tracing other users; interfering with the service; and any unlawful use.',
        'Applicable law: the city, State and country whose law governs, the courts with exclusive jurisdiction, and any arbitration terms.',
        'Limitation of liability: no liability for access delays, loss of registration or orders, unauthorised use of accounts, mishandled e-mails, errors in processing orders, any direct, indirect, incidental, special, consequential or exemplary damages, loss of profit, goodwill or data, dealings with advertisers, changes in or cessation of services, or the customer’s failure to keep passwords secure.',
        'Exclusion of warranties: use is at the customer’s sole risk and the services are provided “as is” and “as available”, with no warranty that they will meet the customer’s requirements, be uninterrupted, timely, secure or error-free, provide accurate information, or that defects will be corrected.',
        'Termination: the customer may terminate by closing the account; X may terminate on breach, on conduct showing an intention to breach, where required by law, or where providing the service is no longer commercially viable.'
      ] },
      { type: 'p', text: 'Two later statutes now cut into the widest of these exclusions: the Consumer Protection Act, 2019 and its E-Commerce Rules, 2020 impose duties on marketplaces towards consumers, and the Digital Personal Data Protection Act, 2023 governs the personal data collected. A modern online agreement must be drafted within their limits.' }
    ]
  }
];
LEARN.drafting['drafting-05'].cases = {};

/* ───────────── Chapter 6 · Documents under Companies Act, 2013 ───────────── */
LEARN.drafting['drafting-06'] = [
  {
    id: 'drafting-06-t01', title: 'Arrangement, reconstruction and amalgamation',
    key: 'Sections 230 to 240 provide for company reorganisation; “arrangement” is the widest term and includes reorganising share capital, reconstruction transfers an undertaking to a company with substantially the same shareholders, and amalgamation blends two or more undertakings into one so that each company’s shareholders become shareholders of the company carrying it on.',
    body: [
      { type: 'p', text: 'Sections 230 to 240 of the Companies Act, 2013 provide several methods of reorganising or reconstructing a company. The terms used, arrangement, reconstruction, amalgamation, merger and take-over, are distinct but overlap to a great extent.' },
      { type: 'section', act: 'Companies Act, 2013', sec: '230(1) Explanation', name: '“Arrangement”', text: 'For the purposes of this sub-section, arrangement includes a reorganisation of the company’s share capital by the consolidation of shares of different classes or by the division of shares into shares of different classes, or by both of those methods.' },
      { type: 'p', text: '“Arrangement” is of wide import and includes reconstruction and amalgamation. “Reconstruction” is not defined in the Act. It normally means transferring an undertaking to another company, consisting substantially of the same shareholders, so that the transferee continues the business. It is used:' },
      { type: 'list', items: [
        'to raise fresh capital, by issuing partly paid shares in the new company in exchange for fully paid shares in the old and calling up the balance when needed;',
        'to extend the company’s objects;',
        'to reorganise the capital structure and the rights of members among themselves; and',
        'to effect a compromise with creditors, or allot them shares or debentures in settlement of their claims.'
      ] },
      { type: 'p', text: 'A reconstruction may also happen without a new company, by a compromise with members altering the rights of each class, usually with a writing down of share capital (a reduction of capital is a special form of reconstruction), and by a compromise with creditors, including debenture holders.' },
      { type: 'p', text: 'Amalgamation covers the case where two or more companies join forces, either under the name of one of them or in a new company formed for the purpose. It is a blending of two or more existing undertakings into one, the shareholders of each blending company becoming substantially the shareholders of the company that carries on the blended undertakings. It may take place by transfer of two or more undertakings to a new company, or by transfer of one or more undertakings to an existing company. The successor inherits the assets and liabilities of its constituents.' },
      { type: 'caselaw', text: 'Speedline Agencies v. T. Stanes & Co. Ltd.: from the effective date, proceedings by or against the transferor company continue by or against the transferee as if the scheme had not been made; a transferor’s right under an eviction decree devolves on the transferee.', ref: 'cl-01' },
      { type: 'example', text: 'A Ltd. and B Ltd., two cement companies, transfer their undertakings to a newly formed C Ltd.; their shareholders receive C Ltd.’s shares and both companies are dissolved without winding up. That is amalgamation by a new company. If instead B Ltd. transfers its undertaking to A Ltd. and B’s shareholders receive A’s shares, it is amalgamation into an existing company, commonly called a merger.' }
    ]
  },
  {
    id: 'drafting-06-t02', title: 'Deed of amalgamation and transfer of undertaking',
    key: 'The deed recites the scheme under ss.230–232 and its rationale, makes it effective on filing the NCLT order with the RoC but operative from the Appointed Date, vests the whole undertaking in the transferee without further deed, transfers all debts and liabilities, fixes consideration in cash and shares, values property for stamp duty, and treats the transferor as holding assets in trust in the interim.',
    body: [
      { type: 'p', text: 'An amalgamation takes effect through a scheme sanctioned by the National Company Law Tribunal (NCLT) under sections 230 to 232, read with the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016. The deed between the companies records the scheme’s rationale and its operative terms. Two dates must be kept apart: the Effective Date, when the certified copy of the NCLT order is filed with the Registrar of Companies, and the Appointed Date, from which the scheme operates.' },
      { type: 'draft', title: 'Deed of Amalgamation and Transfer of Undertaking', lines: [
        "^DEED OF AMALGAMATION AND TRANSFER OF UNDERTAKING",
        "[[THIS DEED is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[ABS NGA COMPANY LIMITED, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (hereinafter the “Transferor Company”, which expression includes its successors and permitted assigns);",
        "^AND",
        "[[MST SERVICES LIMITED, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (hereinafter the “Transferee Company”, which expression includes its successors and substitutes).",
        "WHEREAS:",
        "~a. [[This Scheme of Arrangement provides for the amalgamation of the Transferor Company with the Transferee Company under sections 230 to 232 of the Companies Act, 2013, read with the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016.]]",
        "~b. The Transferor Company, CIN {{CIN}}, with its registered office at {{address}}, is engaged in the business of {{business}}.",
        "~c. The Transferee Company, CIN {{CIN}}, with its registered office at {{address}}, carries on the business of {{business}}.",
        "~d. [[The Scheme envisages consolidation of companies with a similar business profile, simplification of structure and strengthening of the Transferee Company’s financial position, and will: consolidate operations and give impetus to growth; reduce overheads and administrative expenditure; secure more efficient and economical control; eliminate duplication of functions and records; reduce the multiplicity of legal and regulatory compliances; and yield synergy benefits.]]",
        "NOW IT IS HEREBY AGREED AS FOLLOWS:",
        "~1. [[The Scheme shall be effective from the latest date on which certified copies of the order of the NCLT under sections 230 to 232 of the Companies Act, 2013 are filed with the Registrar of Companies (the “Effective Date”).]]",
        "~2. [[Though effective from the Effective Date, the Scheme shall operate from the Appointed Date, namely {{date}}.]]",
        "~3. [[With effect from the Appointed Date, the whole of the undertaking of the Transferor Company, including all movable and immovable property, tangible and intangible assets, investments, deposits, receivables, cash and bank balances, licences, permits, approvals, leases and tenancy rights, patents, trade marks, know-how and other intellectual property, contracts, rights and powers of every kind, shall, under sections 230 to 232 and the order of the NCLT, without any further act, instrument or deed, but subject to the charges affecting them on the Effective Date, be transferred to and vested in the Transferee Company.]]",
        "~4. [[From the Appointed Date, the Transferee Company shall be liable for all debts and liabilities of the Transferor Company and shall perform all its engagements, shall indemnify the Transferor Company against all claims and demands, and shall defend all proceedings against it.]]",
        "~5. All transactions between the Transferor and the Transferee Company from the Appointed Date shall be treated as intra-company transactions.",
        "~6. [[The Transferee Company shall pay ₹{{amount}} as consideration, of which ₹{{amount}} shall be paid by bank transfer and the balance of ₹{{amount}} by allotment of {{number}} equity shares of ₹{{face value}} each, credited as fully paid.]]",
        "~7. The Transferee Company shall create and issue the said shares and pass the necessary resolution under its Articles and the Companies Act, 2013.",
        "~8. [[For stamp duty, the immovable properties of the Transferor Company are valued at ₹{{amount}}, and the goodwill, contracts, securities, debts, stock, fittings and all other property at ₹{{amount}}.]]",
        "~9. [[From the Appointed Date until the Effective Date, the Transferor Company shall hold all its properties and assets for and on account of, and in trust for, the Transferee Company, with utmost prudence.]]",
        "~10. On completion, the Transferor Company shall execute all documents and give all assurances necessary to vest the property in the Transferee Company.",
        "[[IN WITNESS WHEREOF the parties have set their hands on the day and year first above written.]]",
        "| For the Transferor Company | For the Transferee Company",
        "| {{Authorised signatory}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}"
      ] },
      { type: 'p', text: 'Clause 3 is the heart of the deed: property vests “without further act, instrument or deed” because the NCLT order itself operates as the transfer. Clause 9 protects the transferee during the gap between the Appointed Date and the Effective Date, which may be many months while sanction is awaited.' }
    ]
  },
  {
    id: 'drafting-06-t03', title: 'Mortgage: definition and the six kinds',
    key: 'Section 58 TPA defines a mortgage as the transfer of an interest in specific immovable property to secure money advanced or to be advanced, an existing or future debt, or an engagement giving rise to pecuniary liability; it recognises simple, conditional sale, usufructuary, English, deposit of title deeds and anomalous mortgages.',
    body: [
      { type: 'p', text: 'Companies borrow against their property constantly, so the company secretary must be able to draft each kind of mortgage. In simple words a mortgage is a transaction between a borrower and a lender in which the borrower’s property stands as security.' },
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(a)', name: '“Mortgage”, “mortgagor”, “mortgagee”, “mortgage-money” and “mortgage-deed” defined', text: 'A mortgage is the transfer of an interest in specific immovable property for the purpose of securing the payment of money advanced or to be advanced by way of loan, an existing or future debt, or the performance of an engagement which may give rise to a pecuniary liability. The transferor is called a mortgagor, the transferee a mortgagee; the principal money and interest of which payment is secured for the time being are called the mortgage-money, and the instrument (if any) by which the transfer is effected is called a mortgage-deed.' },
      { type: 'list', items: [
        'Simple mortgage (s.58(b)): no possession; personal covenant to pay; right to have the property sold.',
        'Mortgage by conditional sale (s.58(c)): ostensible sale that becomes absolute on default or void on payment; condition in the same document.',
        'Usufructuary mortgage (s.58(d)): possession and rents and profits to the mortgagee in lieu of interest or principal; no personal liability.',
        'English mortgage (s.58(e)): personal covenant to repay on a fixed date and absolute transfer, with a proviso for re-transfer on payment.',
        'Mortgage by deposit of title deeds (s.58(f)): delivery of documents of title, in notified towns, with intent to create security; the equitable mortgage.',
        'Anomalous mortgage (s.58(g)): any mortgage that is not one of the above.'
      ] },
      { type: 'p', text: 'Every mortgage except a mortgage by deposit of title deeds, where the principal money secured is ₹100 or more, can be effected only by a registered instrument signed by the mortgagor and attested by at least two witnesses (s.59). A company mortgaging the whole or substantially the whole of an undertaking also needs a special resolution under section 180(1)(a) of the Companies Act, 2013, and every charge must be registered with the Registrar under section 77.' },
      { type: 'example', text: 'Exam tip on “Distinguish simple mortgage and English mortgage”: in both the mortgagor is personally liable, but in a simple mortgage no interest beyond the right of sale passes and possession stays with the mortgagor, while in an English mortgage the property is transferred absolutely, subject only to re-transfer on repayment.' }
    ]
  },
  {
    id: 'drafting-06-t04', title: 'Simple mortgage and its deed',
    key: 'In a simple mortgage the mortgagor keeps possession, binds himself personally to pay, and agrees that on default the property may be sold; the security is two-fold: the personal covenant and the property.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(b)', name: 'Simple mortgage', text: 'Where, without delivering possession of the mortgaged property, the mortgagor binds himself personally to pay the mortgage-money, and agrees, expressly or impliedly, that, in the event of his failing to pay according to his contract, the mortgagee shall have a right to cause the mortgaged property to be sold and the proceeds of sale to be applied, so far as may be necessary, in payment of the mortgage-money, the transaction is called a simple mortgage and the mortgagee a simple mortgagee.' },
      { type: 'list', items: [
        'The mortgagor binds himself personally to repay the loan.',
        'To secure it, he transfers to the mortgagee the right to have the specific property sold on default.',
        'Possession is not delivered to the lender.',
        'The security is two-fold: the personal obligation and the property.'
      ] },
      { type: 'caselaw', text: 'Ram Narayan Singh v. Adhindra Nath (PC, 1916): mentioning immovable property as security does not displace the mortgagor’s personal liability to repay with interest.', ref: 'cl-02' },
      { type: 'draft', title: 'Deed of Simple Mortgage', lines: [
        "^DEED OF SIMPLE MORTGAGE",
        "[[THIS DEED OF MORTGAGE is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "^BETWEEN",
        "[[ABS NGA COMPANY LIMITED, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (hereinafter the “Mortgagor”, which expression includes its successors and permitted assigns);",
        "^AND",
        "[[MST SERVICES LIMITED, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (hereinafter the “Mortgagee”, which expression includes its successors and substitutes).",
        "[[WHEREAS the Mortgagor is absolutely seized and possessed of the property described in the Schedule, free from all encumbrances and attachments;]]",
        "[[AND WHEREAS the Mortgagee has agreed to lend ₹{{amount}} to the Mortgagor on repayment being secured as hereinafter expressed.]]",
        "[[NOW THIS DEED WITNESSES that in consideration of ₹{{amount}} paid by the Mortgagee to the Mortgagor on the execution of these presents (the receipt whereof the Mortgagor acknowledges), the Mortgagor covenants to pay the Mortgagee on or before {{date}} the said sum with interest at {{rate}}% per annum, payable monthly on the 10th day of each following month.]]",
        "AND THIS DEED FURTHER WITNESSES AS FOLLOWS:",
        "~1. The Mortgagor is the sole owner of the property in the Schedule and in absolute possession of it, and no one else has any right, title or interest in it.",
        "~2. [[The Mortgagor binds itself personally to repay the loan with interest at the rate and within the period aforesaid.]]",
        "~3. [[By way of simple mortgage, the Mortgagor transfers to the Mortgagee the right to cause the property described in the Schedule to be sold in the event of default, as security for repayment of the said sum with interest. On payment in full, the Mortgagee shall at the request and cost of the Mortgagor release the property from this mortgage.]]",
        "~4. [[On default in repayment of the principal or interest, the Mortgagee may, after notice to the Mortgagor, sue for sale of the mortgaged property and apply the proceeds towards the mortgage-money, and recover any balance from the Mortgagor personally.]]",
        "~5. The Mortgagor shall not part with possession of, or create any further charge on, the mortgaged property during the continuance of this security without the Mortgagee’s written consent.",
        "~6. The Mortgagor shall bear the stamp duty, registration charges and other expenses of this deed and of its release.",
        "[[IN WITNESS WHEREOF the parties have set their hands on the day and year first above written.]]",
        "| Mortgagor | Mortgagee",
        "| {{Authorised signatory}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "^SCHEDULE",
        "^(Description of the mortgaged property)"
      ] },
      { type: 'p', text: 'Clause 4 corrects the module’s specimen, which lets a simple mortgagee sell “without intervention of the Court, under section 69”. The statutory power of sale out of court under section 69 is confined to English mortgages between specified persons, mortgages to Government, and mortgages of property in notified towns where the deed confers the power; a simple mortgagee realises the security by a suit for sale.' }
    ]
  },
  {
    id: 'drafting-06-t05', title: 'Mortgage by conditional sale and its deed',
    key: 'The mortgagor ostensibly sells the property on condition that the sale becomes absolute on default, or void (or reconveyable) on payment; the condition must be in the same document, there is no personal liability, and the mortgagee’s remedy is foreclosure.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(c)', name: 'Mortgage by conditional sale', text: 'Where the mortgagor ostensibly sells the mortgaged property on condition that on default of payment of the mortgage-money on a certain date the sale shall become absolute, or on condition that on such payment being made the sale shall become void, or on condition that on such payment being made the buyer shall transfer the property to the seller, the transaction is called a mortgage by conditional sale and the mortgagee a mortgagee by conditional sale. Provided that no such transaction shall be deemed to be a mortgage, unless the condition is embodied in the document which effects or purports to effect the sale.' },
      { type: 'list', items: [
        'There is an ostensible sale of immovable property: one that appears to be a sale but is not really so.',
        'The sale is conditional: on non-payment it becomes absolute; on payment it becomes void, or the buyer must re-transfer.',
        'The condition must be embodied in the same document. A separate agreement to reconvey makes the transaction a sale with a repurchase option, not a mortgage.'
      ] },
      { type: 'caselaw', text: 'Rama v. Samiyappa (Madras, 1881): on default the transaction closes and the security becomes the mortgagee’s property; there is no personal liability, and the right of redemption is lost only by a decree for foreclosure.', ref: 'cl-03' },
      { type: 'draft', title: 'Deed of Mortgage by Conditional Sale', lines: [
        "^DEED OF MORTGAGE BY CONDITIONAL SALE",
        "[[THIS DEED OF MORTGAGE is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "BETWEEN {{Mortgagor company, CIN and registered office}} (the “Mortgagor”) AND {{Mortgagee company, CIN and registered office}} (the “Mortgagee”).",
        "WHEREAS:",
        "~1. The Mortgagor is the owner of, and fully seized of, the plot of land at {{location}} described in the Schedule.",
        "~2. [[The Mortgagor, carrying on the business of {{business}}, wishes to borrow ₹{{amount}}, which the Mortgagee has agreed to lend with interest at {{rate}}% per annum on the security of a mortgage of the said property.]]",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "~1. [[In consideration of ₹{{amount}} borrowed (the receipt whereof the Mortgagor acknowledges), the Mortgagor shall pay the Mortgagee the said sum in {{number}} half-yearly / quarterly / monthly instalments, the first falling due on {{date}}, with interest at {{rate}}% per annum from the date of this deed until repayment (the “mortgage-money”).]]",
        "~2. [[As security, the Mortgagor hereby sells and delivers vacant possession of the property in the Schedule (the “mortgaged property”) to the Mortgagee on condition that if the mortgage-money is not paid on {{date}} the sale shall become absolute, and that if it is so paid the sale shall become void and the Mortgagee shall reconvey the mortgaged property to the Mortgagor free from all encumbrances.]]",
        "~3. The Mortgagor declares that it is the absolute owner of the mortgaged property and that it is free from all encumbrances and charges.",
        "~4. [[If the Mortgagor defaults in payment of the mortgage-money, the Mortgagee shall be entitled to foreclose the Mortgagor’s equity of redemption.]]",
        "~5. The cost of stamp duty, registration and other expenses of this deed shall be borne by the Mortgagor.",
        "[[IN WITNESS WHEREOF the parties have set their hands on the day and year first above written.]]",
        "| Mortgagor | Mortgagee",
        "| {{Authorised signatory}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "^SCHEDULE",
        "^(Description of the mortgaged property)"
      ] }
    ]
  },
  {
    id: 'drafting-06-t06', title: 'Usufructuary mortgage and its deed',
    key: 'The mortgagee takes possession and keeps the rents and profits in lieu of interest or principal until the debt is paid; there is no personal liability, no fixed time for payment, and the mortgagee can neither foreclose nor sue for sale; “once a mortgage, always a mortgage” keeps redemption open.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(d)', name: 'Usufructuary mortgage', text: 'Where the mortgagor delivers possession or expressly or by implication binds himself to deliver possession of the mortgaged property to the mortgagee, and authorises him to retain such possession until payment of the mortgage-money, and to receive the rents and profits accruing from the property or any part of such rents and profits and to appropriate the same in lieu of interest, or in payment of the mortgage-money, or partly in lieu of interest or partly in payment of the mortgage-money, the transaction is called an usufructuary mortgage and the mortgagee an usufructuary mortgagee.' },
      { type: 'list', items: [
        'Possession is delivered, or the mortgagor binds himself to deliver it.',
        'The mortgagee enjoys the property until his dues are paid off.',
        'One incident of ownership passes to the mortgagee: the right to possession and to the usufruct (rents and profits).',
        'There is no personal liability of the mortgagor.',
        'The mortgagee cannot foreclose or sue for sale.',
        'No time limit is fixed for payment.'
      ] },
      { type: 'caselaw', text: 'Harminder Singh v. Surjit Kaur (SC, 2022): a 1921 usufructuary mortgage remained redeemable after more than 30 years; once a mortgage, always a mortgage, and the mortgagor may redeem at any time (following Singh Ram v. Sheo Ram).', ref: 'cl-04' },
      { type: 'draft', title: 'Deed of Usufructuary Mortgage', lines: [
        "^DEED OF USUFRUCTUARY MORTGAGE",
        "[[THIS DEED OF MORTGAGE is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "BETWEEN {{Mortgagor company, CIN and registered office}} (the “Mortgagor”) AND {{Mortgagee company, CIN and registered office}} (the “Mortgagee”).",
        "WHEREAS:",
        "~1. The Mortgagor is the owner of, and fully seized of, the plot of land at {{location}} more specifically described in the Schedule.",
        "~2. [[The Mortgagor wishes to borrow ₹{{amount}} for its business, and the Mortgagee has agreed to lend it with interest at {{rate}}% per annum on a mortgage of the said property.]]",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "~1. [[In consideration of ₹{{amount}} borrowed (the receipt whereof the Mortgagor acknowledges), the Mortgagor delivers possession of the mortgaged property to the Mortgagee, who shall retain possession and receive the rents and profits, appropriating them first towards interest and then towards the principal, until the principal and interest are paid off; whereupon the Mortgagee shall execute and register a release of the mortgaged property in favour of the Mortgagor and restore possession.]]",
        "~2. [[The Mortgagee shall not do or suffer anything whereby the value of the property in its possession may be diminished or its title prejudiced, and shall keep true accounts of the rents and profits received.]]",
        "~3. [[The Mortgagor shall pay the Government revenue and municipal taxes on the property; if it fails, the Mortgagee may pay them, and the sums so paid shall be added to the principal and carry interest at the agreed rate.]]",
        "~4. [[The Mortgagor may redeem the property at any time by paying the balance of the mortgage-money remaining after the appropriation of rents and profits; the Mortgagor shall not be personally liable for the mortgage-money.]]",
        "[[IN WITNESS WHEREOF the parties have set their hands on the day and year first above written in the presence of the witnesses.]]",
        "| Mortgagor | Mortgagee",
        "| {{Authorised signatory}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "^SCHEDULE",
        "^(Description of the mortgaged property)"
      ] },
      { type: 'p', text: 'Clause 4 departs from the module’s specimen, which makes the conveyance “absolute” on default and lets the mortgagee foreclose. That clause would turn the deed into something other than a usufructuary mortgage: section 67 of the Transfer of Property Act bars a usufructuary mortgagee from suing for foreclosure or sale, and a clog on the equity of redemption is void. When asked to note “conditions to be kept in mind while drafting a usufructuary mortgage deed”, list: possession delivered, appropriation of rents and profits, no personal covenant, no fixed date, mortgagee’s duty to manage and account, and the mortgagor’s unfettered right to redeem.' }
    ]
  },
  {
    id: 'drafting-06-t07', title: 'English mortgage and its deed',
    key: 'The mortgagor covenants to repay on a fixed date and transfers the property absolutely to the mortgagee, subject to a proviso to re-transfer on payment; both sides know exactly when redemption or enforcement can happen.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(e)', name: 'English mortgage', text: 'Where the mortgagor binds himself to repay the mortgage-money on a certain date, and transfers the mortgaged property absolutely to the mortgagee, but subject to a proviso that he will re-transfer it to the mortgagor upon payment of the mortgage-money as agreed, the transaction is called an English mortgage.' },
      { type: 'list', items: [
        'The mortgagor binds himself to repay the debt on a certain date.',
        'The property is transferred absolutely to the mortgagee.',
        'The transfer is subject to a proviso that the mortgagee will re-transfer the property on payment on that date.',
        'The mortgagee knows with certainty when the mortgagor is to redeem, or when he may proceed to enforce the security.'
      ] },
      { type: 'caselaw', text: 'Narayana v. Venkataramana (Madras FB, 1902): an English mortgage has three ingredients: a personal covenant to repay on a fixed day, an absolute transfer, and a proviso for reconveyance on payment on that day.', ref: 'cl-05' },
      { type: 'p', text: 'The statutory power of sale without the intervention of the court (s.69) is available to an English mortgagee only where neither the mortgagor nor the mortgagee is a Hindu, Muslim or Buddhist or a member of a class notified by the State Government. Most Indian parties may create an English mortgage but cannot rely on that power, so the deed provides for a suit for sale and a receiver.' },
      { type: 'draft', title: 'Deed of English Mortgage', lines: [
        "^DEED OF ENGLISH MORTGAGE",
        "[[THIS DEED OF MORTGAGE is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "BETWEEN {{Mortgagor company, CIN and registered office}} (the “Mortgagor”) AND {{Mortgagee company, CIN and registered office}} (the “Mortgagee”).",
        "WHEREAS the Mortgagor, the owner of the plot of land at {{location}}, wishes to borrow ₹{{amount}} for its business of {{business}}, and the Mortgagee has agreed to lend it with interest at {{rate}}% per annum on the security of a mortgage of the property.",
        "NOW THIS DEED WITNESSETH AS FOLLOWS:",
        "~1. [[In consideration of ₹{{amount}} paid this day by the Mortgagee to the Mortgagor (the receipt whereof the Mortgagor acknowledges), the Mortgagor covenants to pay the Mortgagee on the {{day}} day of {{month}}, {{year}} the said sum with interest at {{rate}}% per annum from the date of this deed, interest being paid monthly on the 15th of every month.]]",
        "~2. [[As security for the loan, the Mortgagor hereby transfers absolutely to the Mortgagee the property described in the Schedule (the “mortgaged property”), to hold the same unto the Mortgagee.]]",
        "~3. [[Provided that on payment of the mortgage-money with interest on the day and in the manner stated above, the Mortgagee shall re-transfer the mortgaged property to the Mortgagor and hand over this deed and all other title documents in its possession.]]",
        "~4. The Mortgagor declares that it is the absolute owner of the mortgaged property and that it is free from all encumbrances and charges.",
        "~5. [[The Mortgagor covenants that it has good right, full power and indefeasible title to transfer the mortgaged property to the Mortgagee, and that it and all persons claiming under it shall execute all further assurances reasonably required for perfecting the security.]]",
        "~6. [[If the Mortgagor defaults in payment of the principal on the due date, or of any three instalments of interest, whether demanded or not, the Mortgagee may institute a suit for sale of the mortgaged property and have a Receiver appointed over it.]]",
        "~7. The cost of stamp duty, registration and other expenses shall be borne by the Mortgagor.",
        "[[IN WITNESS WHEREOF the parties have set their hands on the day and year first above written in the presence of the witnesses.]]",
        "| Mortgagor | Mortgagee",
        "| {{Authorised signatory}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "^SCHEDULE",
        "^(Description of the mortgaged property)"
      ] }
    ]
  },
  {
    id: 'drafting-06-t08', title: 'Mortgage by deposit of title deeds (equitable mortgage)',
    key: 'An equitable mortgage is created by delivering title deeds in a notified town with intent to create security; no deed is needed, it covers present and future advances, neither ownership nor possession passes, and banks prefer it because it saves time, stamp duty and keeps the debt confidential; a memorandum records it.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(f)', name: 'Mortgage by deposit of title-deeds', text: 'Where a person in any of the following towns, namely, the towns of Calcutta, Madras and Bombay, and in any other town which the State Government concerned may, by notification in the Official Gazette, specify in this behalf, delivers to a creditor or his agent documents of title to immovable property, with intent to create a security thereon, the transaction is called a mortgage by deposit of title-deeds.' },
      { type: 'p', text: 'English law calls this an equitable mortgage. It is essentially an oral transaction: no mortgage deed is executed and no written acknowledgement is required. It is prudent, however, to record the transaction, so the mortgagee usually prepares a memorandum of deposit of title deeds stating the money secured.' },
      { type: 'list', items: [
        'Present and future advances are covered; other kinds of mortgage do not ordinarily cover future advances.',
        'The deeds must be delivered in Kolkata, Chennai, Mumbai or another town notified by the State Government; the property need not be in that town, nor the company’s registered office.',
        'A company may make the deposit through a duly authorised nominee or agent.',
        'The intent to create security must exist at the time of the deposit.',
        'Neither ownership nor possession passes to the mortgagee.'
      ] },
      { type: 'h', text: 'Why lenders and companies prefer it' },
      { type: 'list', items: [
        'It saves the time and inconvenience of documentation and registration.',
        'It minimises the cost of creating the mortgage, and so the cost of borrowing, by saving stamp duty.',
        'It keeps the debt transaction confidential.',
        'For a company, it is still a charge requiring registration with the Registrar under section 77, and a special resolution under section 180(1)(a) where the whole or substantially the whole undertaking is encumbered.'
      ] },
      { type: 'caselaw', text: 'K.J. Nathan v. S.V. Maruthi Rao (SC, 1965): deeds delivered outside a notified town, but the intention to hold them as security formed later inside one, created a valid equitable mortgage; intention is a question of fact.', ref: 'cl-06' },
      { type: 'draft', title: 'Memorandum of Deposit of Title Deeds', lines: [
        "^MEMORANDUM OF DEPOSIT OF TITLE DEEDS",
        "[[THIS MEMORANDUM is executed on this {{day}} day of {{month}}, {{year}}]]",
        "BY [[ABS NGA COMPANY LIMITED, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (the “Mortgagor”)",
        "IN FAVOUR OF [[{{Name}} Bank, a banking company having its registered office at {{address}} and a branch at {{address}}]] (the “Mortgagee”, which includes its successors and assigns),",
        "[[in respect of the property described in the Schedule, to secure the loan borrowed by M/s {{borrower}} on {{date}}.]]",
        "[[The Mortgagor has on {{date}} deposited the documents of title listed below with the Mortgagee at its {{branch}} Branch, with intent to create an EQUITABLE MORTGAGE over the property to which they relate, to secure repayment of all amounts owing under advances made and to be made by the Mortgagee to M/s {{borrower}}, of ₹{{amount}} and above, with interest and other charges.]]",
        "| Sr. No. | Date | Description of the document of title",
        "| 1 | {{date}} | {{document}}",
        "| 2 | {{date}} | {{document}}",
        "[[The Mortgagor declares that the documents deposited were in its possession and control, and that the property is not charged or encumbered in any way.]]",
        "[[IN WITNESS WHEREOF the Mortgagor has subscribed its signature at {{place}} on the day, month and year first above written.]]",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        ">For ABS NGA Company Limited",
        ">{{Authorised signatory}}",
        ">(Mortgagor)",
        "^SCHEDULE",
        "^(Description of the property)"
      ] },
      { type: 'p', text: 'Keep the memorandum a record of a completed deposit, in the past tense. If it is drafted as the operative instrument that creates the mortgage, it becomes compulsorily registrable and the stamp-duty saving is lost.' }
    ]
  },
  {
    id: 'drafting-06-t09', title: 'Anomalous mortgage and the deed of reconveyance',
    key: 'Any mortgage that is not one of the five named kinds is anomalous, and the parties’ intention is read from the instrument as controlled by the Act; when the debt is repaid, the mortgagee executes a deed of redemption or reconveyance releasing the property to the mortgagor.',
    body: [
      { type: 'section', act: 'Transfer of Property Act, 1882', sec: '58(g)', name: 'Anomalous mortgage', text: 'A mortgage which is not a simple mortgage, a mortgage by conditional sale, an usufructuary mortgage, an English mortgage or a mortgage by deposit of title-deeds within the meaning of this section is called an anomalous mortgage.' },
      { type: 'p', text: 'Anomalous mortgages usually combine features of two kinds, for example a usufructuary mortgage with a personal covenant to pay, or a simple mortgage with possession given later on default. Their rights and remedies depend on the terms of the deed.' },
      { type: 'caselaw', text: 'Madho Rao v. Gulam Mohiuddin (PC, 1919): in an anomalous mortgage, the parties’ intention is gathered from the terms of the instrument as controlled by the provisions of the Act.', ref: 'cl-07' },
      { type: 'h', text: 'Redemption and reconveyance' },
      { type: 'p', text: 'When the mortgage-money is repaid, the mortgagor is entitled to have the property released (s.60). Where the mortgagee holds title, as in an English mortgage or a mortgage by conditional sale, a deed of reconveyance re-vests it; in other cases a deed of release or redemption records the discharge. Exam questions ask for this deed directly.' },
      { type: 'draft', title: 'Deed of Redemption or Reconveyance of Mortgaged Property', lines: [
        "^DEED OF RECONVEYANCE",
        "[[THIS DEED OF RECONVEYANCE is made on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "BETWEEN [[{{Mortgagee company}}, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (hereinafter “A”, the Mortgagee) of the one part;",
        "AND [[{{Mortgagor company}}, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (hereinafter “B”, the Mortgagor) of the other part.",
        "[[WHEREAS by a mortgage deed dated {{date}}, registered as document no. {{no.}} in the office of the Sub-Registrar, {{place}}, the property described in the Schedule was mortgaged by B in favour of A to secure ₹{{amount}} with interest at {{rate}}% per annum;]]",
        "[[AND WHEREAS all principal money and interest secured by the said mortgage deed have been paid to A, the receipt whereof A hereby acknowledges.]]",
        "NOW THIS DEED OF RECONVEYANCE WITNESSETH:",
        "[[In consideration of the premises, A as mortgagee hereby reconveys and releases unto B all the property comprised in the said mortgage deed, to hold the same unto B as absolute owner, discharged from all principal money and interest secured by, and from all claims and demands under, the said mortgage deed.]]",
        "[[A shall forthwith hand over to B the said mortgage deed and all title documents relating to the property, and shall file the satisfaction of charge with the Registrar of Companies where required.]]",
        "[[IN WITNESS WHEREOF the parties have set their hands on the day and year first above written.]]",
        "| For A (Mortgagee) | For B (Mortgagor)",
        "| {{Authorised signatory}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "^SCHEDULE",
        "^(Description of the property)"
      ] },
      { type: 'p', text: 'The satisfaction of charge is filed in Form CHG-4 within 30 days of payment under section 82 of the Companies Act, 2013; the reconveyance deed is the evidence that supports it.' }
    ]
  },
  {
    id: 'drafting-06-t10', title: 'Debentures and debenture trustees',
    key: 'A debenture is the company’s acknowledgement of debt with interest, part of loan capital and not share capital; a debenture trustee protects the holders, is appointed before the offer document is issued, and the trust deed in Form SH-12 is executed within 60 days of allotment and open to inspection like the register of members.',
    body: [
      { type: 'p', text: 'A debenture is an instrument of debt executed by a company acknowledging its obligation to repay a sum at a specified time with interest. It is one of the methods of raising loan capital. A debenture is like a certificate of loan or a loan bond: the money raised becomes part of the company’s capital structure but never part of its share capital.' },
      { type: 'p', text: 'A debenture trustee is the trustee of a trust deed securing an issue of debentures. It must take steps to protect the interests of the debenture holders and redress their grievances under the prescribed rules.' },
      { type: 'list', items: [
        'Appointment: the company appoints the debenture trustee before issuing the prospectus or letter of offer for the debentures (s.71(5)).',
        'Trust deed: the company executes a debenture trust deed in Form SH-12, or as near to it as possible, in favour of the trustee within sixty days of allotment (rule 18(5) of the Companies (Share Capital and Debentures) Rules, 2014; earlier, three months from closure of the issue).',
        'Inspection: the trust deed is open to inspection by any member or debenture holder in the same manner and on the same fees as the register of members.',
        'Copies: a copy is sent to any member or debenture holder on request, on payment of the fee, within seven days.'
      ] },
      { type: 'p', text: 'The debenture trust deed is a written instrument conveying or charging property to a trustee to secure the loan. It names the trustees, identifies the beneficiaries and the trust property, and sets out the trustees’ powers and duties, constituting them guardians of the rights and interests of the debenture holders.' },
      { type: 'example', text: 'A company allots secured non-convertible debentures of ₹200 crore on 1 July. The debenture trustee must have been appointed before the information memorandum was issued; the trust deed must be executed by 30 August (60 days); the charge must be registered with the Registrar within 30 days of its creation; and any debenture holder may inspect the deed and obtain a copy within seven days of asking.' }
    ]
  },
  {
    id: 'drafting-06-t11', title: 'Form SH-12: describing the issue, the charge and the trustee',
    key: 'The trust deed must describe the issue (purpose, amount, tenure, coupon, redemption, conversion), the charge (nature, rank, security cover, assets, valuation, inspection, future assets, enforceability, negative pledge), and the trustee’s appointment, resignation, removal by holders of three-fourths in value, fees, rights and duties.',
    body: [
      { type: 'p', text: 'Form SH-12, prescribed under section 71(13) of the Companies Act, 2013, lists the contents of a debenture trust deed under six heads. The first three are set out here.' },
      { type: 'h', text: '1. Description of the debenture issue' },
      { type: 'list', items: [
        'Purpose of raising finance through the issue.',
        'Amount, tenure, interest or coupon rate, periodicity and mode of payment, and period of redemption.',
        'An undertaking by the company to pay interest and principal to the holders as and when due under the terms of the offer.',
        'Terms of conversion or redemption, options available, and debt-equity and debt service coverage ratios where applicable.'
      ] },
      { type: 'h', text: '2. Details of the charge (secured debentures)' },
      { type: 'list', items: [
        'Nature of the charge and examination of title.',
        'Rank of the charge: first, second, pari passu, residual and so on.',
        'Minimum security cover required.',
        'Complete details of the charged assets: description, nature, title, location, value and basis of valuation.',
        'Methods of preserving the charged assets.',
        'Other particulars: period of the charge, rate of interest, name of the charge holder.',
        'Provision for subsequent valuation.',
        'Procedure for inspection of charged assets and books by the trustee or its nominee.',
        'Charging of future assets, and the time within which future security will be created.',
        'Circumstances in which the security may be disposed of or leased with the trustee’s approval.',
        'Enforceability of the security and the events in which it becomes enforceable.',
        'The company’s obligation not to create a further charge on the trust property without the trustee’s prior approval.'
      ] },
      { type: 'h', text: '3. Appointment of the debenture trustee' },
      { type: 'list', items: [
        'Conditions and procedure for appointment.',
        'Procedure for resignation and appointment of a new trustee.',
        'A provision that the trustee shall not relinquish office until another trustee has been appointed.',
        'Removal by the debenture holders on a resolution passed by holders of not less than three-fourths in value of the debentures.',
        'Fees, commission and expenses payable to the trustee.',
        'Rights of the trustee, including the right to inspect and copy the company’s registers and to appoint a nominee director.',
        'Duties of the trustee.'
      ] }
    ]
  },
  {
    id: 'drafting-06-t12', title: 'Form SH-12: events of default, company’s obligations and miscellaneous',
    key: 'Security becomes enforceable on two consecutive interest defaults, cessation of business, a winding-up order or resolution, breach of the prospectus or deed, an unauthorised charge, or jeopardy in the trustee’s opinion; the company must keep registers and books, allow inspection, insure, pay taxes, not pay dividends while instalments are unpaid, create DRR, inform the trustee of changes and report periodically.',
    body: [
      { type: 'h', text: '4. Events of default' },
      { type: 'p', text: 'The events in which the security becomes enforceable must include:' },
      { type: 'list', items: [
        'two consecutive defaults in the payment of interest due under the terms of the issue;',
        'the company ceasing, or giving notice of its intention to cease, to carry on business without the consent of the debenture holders;',
        'an order of the Tribunal, or a special resolution of the members, for winding up the company;',
        'any breach of the terms of the prospectus or of the covenants of the deed;',
        'the company creating, or attempting to create, a charge on the mortgaged premises without the prior approval of the trustees or debenture holders; and',
        'the trustees forming the opinion that the security of the debenture holders is in jeopardy.'
      ] },
      { type: 'p', text: 'The deed must also state the steps the trustee will take on default, when the security may be disposed of or leased with the trustee’s approval, and a covenant that the company may hold and enjoy the mortgaged premises and carry on its business until the security becomes enforceable.' },
      { type: 'h', text: '5. Obligations of the company' },
      { type: 'list', items: [
        'Maintain a register of debenture holders with addresses, transfers and changes of ownership.',
        'Keep proper books open to inspection by the trustee.',
        'Permit the trustee to enter the premises and inspect the charged assets.',
        'Furnish information, reports, balance sheets and profit and loss accounts that the trustee needs.',
        'Keep the charged property insured and in proper condition, and pay taxes, cesses and premiums on time.',
        'Declare no dividend in any year until instalments of principal and interest due on the debentures are paid or provided for.',
        'Create the debenture redemption reserve, and convert debentures into equity under the terms of issue where applicable.',
        'Inform the trustee before any change in the nature of business, of significant changes in the Board, and of any proposed amalgamation, merger or reconstruction, and keep it informed of orders affecting the charged assets.',
        'Create no further charge on the trust property without the trustee’s approval.',
        'Send periodical reports to the trustee: an updated list of holders, interest due but unpaid with reasons, grievances received, resolved and unresolved, and a statement that the secured assets are sufficient to discharge the holders’ claims.',
        'Comply with regulatory directions on the issue and submit information the trustee requires.'
      ] },
      { type: 'h', text: '6. Miscellaneous' },
      { type: 'list', items: [
        'Conditions on which the deed or the terms of the debentures may be modified.',
        'Mode of service of notices on the company, the trustee and the holders.',
        'The company’s responsibility for stamp duty on the deed and the debentures.',
        'Meetings of debenture holders.',
        'Redressal of debenture holders’ grievances.'
      ] }
    ]
  },
  {
    id: 'drafting-06-t13', title: 'Specimen debenture trust deed',
    key: 'The specimen recites Board (s.179(3)(c)) and member (s.180(1)(c)) approvals, defines the terms, creates a pari passu series secured by a specific charge on plant and a floating charge convertible by notice, lets the company enjoy the premises until default, lists events of default with 30 days’ cure for interest, sets the order of applying sale proceeds, and binds the company to covenants including no dividend while dues are unpaid and a nominee director.',
    body: [
      { type: 'draft', title: 'Debenture Trust Deed (principal clauses)', lines: [
        "^DEBENTURE TRUST DEED",
        "[[This DEBENTURE TRUST DEED is executed on this {{day}} day of {{month}}, {{year}} at {{place}}]]",
        "BETWEEN [[ABS COMPANY LIMITED, a company incorporated under the Companies Act, 2013, with CIN {{CIN}}, having its registered office at {{address}}]] (the “Company”) AND [[MST SERVICES LIMITED, with CIN {{CIN}}, having its registered office at {{address}}]] (the “Trustee”).",
        "WHEREAS:",
        "~A. The Company is engaged in the business of {{business}}, and its authorised and paid-up capital as on 31 March {{year}} is as stated in the Annexure.",
        "~B. [[The Company has, pursuant to the resolution of its Board under section 179(3)(c) of the Companies Act, 2013 dated {{date}}, the resolution of its committee of directors dated {{date}}, and the special resolution of its members under section 180(1)(c) dated {{date}}, issued and allotted Debentures of an aggregate nominal amount of up to ₹{{amount}} under the Offer Letter and Information Memorandum.]]",
        "~C. [[The Company has appointed the Trustee as debenture trustee, which has consented to act for the Debenture Holders under the Debenture Trustee Agreement.]]",
        "~D. [[The Debentures are secured debentures under the Companies (Share Capital and Debentures) Rules, 2014, and the Company is required to execute this Deed within 60 days from the date of allotment.]]",
        "NOW THE PARTIES AGREE AS FOLLOWS:",
        "~1. Definitions. [[“Debentures” means the debentures of the Company in the form in the First Schedule for the time being outstanding; “Debenture Holders” means the holders for the time being entered in the register of debenture holders; “Mortgaged Premises” means the property described in the Second Schedule; “Act” means the Companies Act, 2013.]]",
        "~2. [[The Debentures shall consist of a series of {{number}} debentures of ₹{{amount}} each, aggregating ₹{{amount}}, ranking pari passu without preference by reason of date of issue or otherwise, and secured by the mortgage hereby created.]]",
        "~3. [[The Company covenants to pay the Debenture Holders the amounts secured on {{date}}, or earlier if they become payable under clause 7, and meanwhile to pay interest on {{date}} in each year.]]",
        "~4. Payments shall be made by cheque or warrant encashable without deduction at the Company’s bankers in {{city}} or elsewhere in India as the Trustee may require.",
        "~5. [[The Company, as beneficial owner, mortgages to the Trustee its fixed plant, machinery and fixtures, present and future, at its factory described in Part A of the Second Schedule, by way of specific charge, and the property in Part B by way of floating charge, as security for the principal, interest and all other dues. The Trustee may by written notice convert the floating charge into a specific charge on any asset that it considers in danger of being seized or sold.]]",
        "~6. [[The Company may hold and enjoy the Mortgaged Premises and carry on its business until the security becomes enforceable; thereafter the Trustee may, and on the written request of holders of {{fraction}} of the Debentures shall, enter upon and take possession of, and sell, the Mortgaged Premises by public auction or private contract.]]",
        "~7. [[The principal shall become immediately payable and the security enforceable if: (a) the Company defaults in paying any interest; (b) it ceases, or gives notice to cease, its business without the Debenture Holders’ consent; (c) a winding-up order is made or a special resolution for winding up is passed; (d) it contravenes clause {{no.}} of its Articles; (e) a chartered accountant qualified to be its auditor certifies that its liabilities exceed its assets; (f) it creates or attempts to create a charge on the Mortgaged Premises without approval; or (g) in the Trustee’s opinion the security is in jeopardy. On an interest default, the Company’s right to enjoy the premises shall not end until it has failed for 30 days to comply with the Trustee’s notice to pay the arrears.]]",
        "~8–10. On enforcement, the Trustee shall take possession and consult the Debenture Holders whether the business shall continue or the premises be realised; until an event of default it shall not interfere in management; if the holders resolve to realise the security, the Trustee shall do so after 30 days’ written notice to the Company.",
        "~11. [[Proceeds shall be applied: first, in the costs of sale and of the trust, including the Trustee’s remuneration; secondly, in interest due on the Debentures; thirdly, in principal due; and lastly, the surplus to the Company. If insufficient, the moneys shall be paid rateably, without preference, according to the face value of the Debentures, all interest being paid before any principal.]]",
        "~12. On payment of all moneys secured, the Trustee shall at the Company’s request and cost reconvey and release the Mortgaged Premises.",
        "~13. The Trustee may consent to a sale or other dealing with any part of the Mortgaged Premises, outside the ordinary course of business, if satisfied that the security is not prejudiced.",
        "~14. [[The moneys secured shall be a first charge on the Mortgaged Premises ranking ahead of all later borrowings, and the Company shall keep the premises in repair and insured against fire, riot, civil commotion and war risks.]]",
        "~15. The Company shall pay the Trustee remuneration of ₹{{amount}} per annum and all its costs and expenses, and indemnify it for anything done without wilful default.",
        "~16–17. [[The Debenture Holders may remove the Trustee by resolution; a Trustee may retire with the consent of the directors and of a majority of the holders. A new Trustee appointed by the directors shall take office only after approval by the Debenture Holders.]]",
        "~18–19. The Trustee and the directors may modify this Deed where the Trustee is satisfied it is in the holders’ interest; a lost Debenture may be replaced on payment of a fee and indemnity.",
        "~21. [[The Company covenants, while the security continues: to conduct its business efficiently and keep the premises insured; to keep proper books open to the Trustee’s inspection; to give the Trustee such information as it requires; not to effect any amalgamation, merger or reconstruction while Debentures are outstanding; not to use the proceeds for any other purpose; not to make material changes in management; not to declare any dividend until instalments of principal and interest due are paid or provided for; and to allow the Debenture Holders to appoint a nominee director, not liable to retire by rotation, amending its Articles if necessary.]]",
        "[[IN WITNESS WHEREOF the Company has caused its common seal (if any) to be affixed and the Trustee has set its hand on the day and year first above written.]]",
        "| For ABS Company Limited | For MST Services Limited (Trustee)",
        "| {{Authorised signatory}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}",
        "Annexures: First Schedule (form of Debenture); Second Schedule (Mortgaged Premises, Parts A and B)"
      ] },
      { type: 'p', text: 'Two points to align with Form SH-12 in a live draft: SH-12 makes two consecutive interest defaults an event of default (the specimen’s single default is softened by the 30-day cure in clause 7), and it requires removal of the trustee by holders of not less than three-fourths in value of the debentures, which clause 16 should state in place of an ordinary resolution.' }
    ]
  }
,
  {
    id: 'drafting-06-t14', title: 'Share purchase agreements',
    key: 'An SPA is the contract between the seller and buyer of a target company’s shares fixing the number, kind and price of shares, approvals, rights, warranties, dispute resolution and governing law; it usually follows a term sheet and, since the buyer takes over liabilities too, due diligence.',
    body: [
      { type: 'p', text: 'A share purchase agreement (SPA) is a contract between the seller (vendor) and the buyer (purchaser) of shares of a target company, stating the specific number of shares and the price. It proves that the sale and its terms were mutually agreed. SPAs are typically used in mergers and acquisitions, where the buyer acquires about 50% or more of the target’s share capital, often the whole or substantially the whole of the undertaking. The buyer then takes over not only the company’s assets but also its liabilities, so it must take proper stock of the company, by due diligence, before signing.' },
      { type: 'p', text: 'Before drafting the SPA, the parties should negotiate a term sheet setting out its key terms. With the material terms already agreed, drafting and negotiation of the SPA become far easier.' },
      { type: 'h', text: 'Advantages' },
      { type: 'list', items: [
        'Shares specified: a specific proportion of shares is allocated to the buyer.',
        'Rights and liabilities: the parties’ rights and liabilities are drawn specifically, and the SPA is the first point of reference on any breach.',
        'Warranties: the parties are covered by specific warranties that none can escape.',
        'No third-party involvement: only the named parties are bound.'
      ] },
      { type: 'h', text: 'Key contents' },
      { type: 'list', items: [
        'Details of the buyer, the seller and the company.',
        'Liabilities and obligations of the parties.',
        'Permissions and authorisations needed before the transfer.',
        'Number and kind of shares purchased.',
        'Price at which the shares are sold.',
        'Rights given to the buyer as shareholder.',
        'Dispute resolution and arbitration.',
        'Jurisdiction and applicable law.'
      ] },
      { type: 'example', text: 'A listed FMCG company agrees to buy 76% of a family-owned snacks company. A term sheet fixes the price at ₹380 crore, subject to due diligence. The diligence finds an unpaid GST demand of ₹6 crore, so the SPA adds a specific indemnity for it, a condition precedent that the founders’ guarantee to the bank is released, and a closing date three months out.' }
    ]
  },
  {
    id: 'drafting-06-t15', title: 'Specimen share purchase agreement: structure and key clauses',
    key: 'The SPA is built in sections: definitions; sale of shares free of encumbrances against the purchase price with execution-date deliverables; conditions precedent for each side; interim-period covenants; closing deliverables (SH-4, Board approval, register entries); representations and warranties repeated at closing; indemnity; and confidentiality, amendments, governing law, arbitration and supremacy over the charter documents.',
    body: [
      { type: 'draft', title: 'Share Purchase Agreement (structure and principal clauses)', lines: [
        "^SHARE PURCHASE AGREEMENT",
        "[[This SHARE PURCHASE AGREEMENT (“Agreement”) is entered into on this {{day}} day of {{month}}, {{year}}]]",
        "^BETWEEN",
        "(1) [[{{Name}}, a company incorporated under the Companies Act, 2013, having its registered office at {{address}}]] (the “Company”) of the FIRST PART;",
        "(2) {{Name}} s/o {{name}} r/o {{address}} (the “Acquirer”) of the SECOND PART; and",
        "(3) {{Name}} d/o {{name}} r/o {{address}} (the “Seller”) of the THIRD PART.",
        "RECITALS",
        "~A. The Company is a private limited company engaged in the business of {{business}}.",
        "~B. Its authorised share capital is ₹{{amount}} divided into {{number}} equity shares of ₹{{amount}} each, and its paid-up capital is ₹{{amount}}.",
        "~C. [[The Seller holds {{number}} equity shares constituting {{ }}% of the share capital, and has agreed to sell and the Acquirer to buy them, free from all encumbrances, for the Purchase Price, representing {{ }}% of the share capital on a Fully Diluted Basis.]]",
        "SECTION 1. DEFINITIONS",
        "~[[Key terms: “Closing Date” (on or before {{date}}); “Conditions Precedent”; “Effective Date” (date of execution); “Fully Diluted Basis” (all shares, options, warrants and convertibles on an as-if-converted basis); “Purchase Price” (₹{{amount}}); “Sale Shares”; “Transaction Documents” (this Agreement and the Shareholders’ Agreement); and “Transfer” (any sale, pledge, encumbrance or other disposal).]]",
        "SECTION 2. PURCHASE AND SALE OF SHARES",
        "~2.1 [[Subject to the satisfaction or waiver of the Conditions Precedent, on the Closing Date the Seller shall sell, as legal and beneficial owner, and the Acquirer shall buy, the Sale Shares free from all encumbrances with all rights attaching, for the Purchase Price.]]",
        "~2.2 Title to the Sale Shares shall pass to the Acquirer on receipt of the Purchase Price.",
        "~2.3 On execution, the Company shall deliver a certified copy of the Board resolution approving the Transaction Documents, and the share transfer form (SH-4), duly stamped, shall be executed.",
        "SECTION 3. CONDITIONS PRECEDENT",
        "~3.1 [[The Acquirer’s obligation to buy is subject to: the Seller and the Company having performed all pre-closing obligations and obtained all approvals; no change in capital structure or shareholding; no Material Adverse Effect; Board approval; and execution of all other Transaction Documents.]]",
        "~3.2 The Seller’s obligation to sell is subject to the Acquirer having performed its obligations, obtained all consents and executed the Transaction Documents.",
        "~3.3 The parties shall co-operate in good faith, and each shall notify the others promptly of anything that may prevent a Condition Precedent being satisfied before the Long Stop Date.",
        "SECTION 4. PRE-CLOSING ACTIONS",
        "~4.1 [[Between the Effective Date and Closing, the Company and the Seller shall not, without the Acquirer’s written consent: negotiate with any other person for the shares or assets; do anything that may dilute the Acquirer’s shareholding; pass any inconsistent resolution; carry on business otherwise than in the ordinary course; breach any law; or amend the Memorandum or Articles.]]",
        "~4.2–4.3 They shall report any event likely to have a Material Adverse Effect, and give the Acquirer reasonable access to properties, books and records.",
        "SECTION 5. CLOSING",
        "~5.1–5.2 [[At Closing, the Acquirer shall pay the Purchase Price by banking channel, and the Seller shall deliver the share certificates with duly stamped and executed Form SH-4; the Board shall take the transfer on record and approve it; the Company shall make the filings and enter the transfer in its register of members.]]",
        "~5.3 The Company shall deliver certified Board resolutions, extracts of the register of members and transfer register, certificates that the warranties are true at Closing, and the share certificates endorsed in the Acquirer’s name.",
        "SECTION 6. REPRESENTATIONS AND WARRANTIES",
        "~[[The Seller and the Company represent and warrant that each statement in this Section is true at the Effective Date and will be true at Closing, including that this Agreement has been duly authorised and creates valid and binding obligations.]]",
        "SECTION 7. INDEMNIFICATION",
        "~[[Each defaulting party shall indemnify and hold harmless the non-defaulting party and its affiliates, officers and employees against all losses, liabilities, penalties, claims, taxes and costs, including reasonable legal fees, suffered by reason of the default.]]",
        "SECTION 8. MISCELLANEOUS",
        "~8.1 Confidentiality: no disclosure without the others’ approval, except as required by law on 10 Business Days’ prior notice.",
        "~8.2–8.4 Amendments only in writing signed by all parties; rights cumulative; time of the essence unless extended in writing.",
        "~8.5 Governing law: the laws of India; the courts at {{place}} shall have jurisdiction.",
        "~8.6 [[Disputes shall first be settled amicably and, failing that, finally resolved by arbitration under the Arbitration and Conciliation Act, 1996.]]",
        "~8.7 [[In case of inconsistency between this Agreement and the charter documents, this Agreement shall prevail between the parties, who shall amend the charter documents accordingly.]]",
        "[[IN WITNESS WHEREOF the parties have executed this Agreement as of the date first written above.]]",
        "| ACQUIRER | SELLER | COMPANY",
        "| {{signature}} | {{signature}} | {{Authorised signatory}}",
        "Witnesses:",
        "~1. {{Name, address and signature}}",
        "~2. {{Name, address and signature}}"
      ] },
      { type: 'p', text: 'The conditions precedent and the interim-period covenants protect the buyer between signing and closing; the warranties “repeated at Closing” make the seller answerable for the company as it stands on the day the money changes hands, not only on the day of signing.' }
    ]
  },
  {
    id: 'drafting-06-t16', title: 'Shareholders’ agreements and the Articles',
    key: 'A shareholders’ agreement is a private, flexible contract among shareholders and the company on rights, share ownership, management, voting and protective provisions; the Articles are the mandatory public constitution, so the two must be complementary, and an SHA may carry a supremacy clause with an obligation to amend the Articles.',
    body: [
      { type: 'p', text: 'A shareholders’ agreement (SHA) is a contract between the shareholders of a company and the company itself. It binds the shareholders to rules agreed in advance on matters likely to become contentious: their rights and obligations, ownership of shares, privileges, management of the company, voting and other protective provisions.' },
      { type: 'h', text: 'SHA and Articles of Association compared' },
      { type: 'list', items: [
        'Nature: the Articles are the company’s constitution, mandatory and standard in form; an SHA has no fixed format and can be as flexible and extensive as the shareholders need.',
        'Focus: the Articles bind the company and its members as members, set out directors’ responsibilities, how members control the Board and the kind of business; an SHA gives priority to protecting the shareholders.',
        'Publicity: the Articles are a public document filed with the Registrar; an SHA is private because it contains confidential internal information.',
        'Disputes: an SHA is an inexpensive way to reduce the risk of disputes, because it specifies how decisions are taken and sets a framework for resolving disagreements.'
      ] },
      { type: 'p', text: 'The Articles and the SHA must be complementary. An SHA may contain a supremacy clause so that it prevails over the Articles in case of inconsistency, coupled with the shareholders’ obligation to amend the Articles. That obligation matters: Indian courts have generally held that restrictions in an SHA bind the company only when they are carried into its Articles, so the draftsman should provide for the Articles to be amended to mirror the SHA.' },
      { type: 'example', text: 'Three founders sign an SHA giving each a right of first refusal and requiring 90% approval for issuing new shares. If the company’s Articles say nothing about either, a share transfer registered in breach of the SHA may still be valid as against the company. The SHA should therefore oblige the founders to vote to amend the Articles to include both provisions immediately after signing.' }
    ]
  },
  {
    id: 'drafting-06-t17', title: 'Specimen shareholders’ agreement: the protective clauses',
    key: 'The specimen binds partners to vote as a bloc with a two-thirds majority, requires 90% for capital changes, new issues, convertibles and sale of the business, imposes non-compete during and 12 months after an active role with a 10%-of-value forced sale as sanction, locks in shares for 36 months, gives a 12-month buy-back, tag-along and drag-along rights, a market-value mechanism, and an order of interpretation putting the SHA above the Articles.',
    body: [
      { type: 'p', text: 'The specimen is a founders’ agreement for a start-up (based on a Startup India template). Its clauses are the ones examiners expect in any SHA: voting, reserved matters, non-compete, lock-in, exit, tag-along and drag-along.' },
      { type: 'draft', title: 'Shareholders’ Agreement (principal clauses)', lines: [
        "^SHAREHOLDERS’ AGREEMENT",
        "[[THIS SHAREHOLDERS’ AGREEMENT (“Agreement”) is entered into on this {{day}} day of {{month}}, {{year}}]] among AB Private Limited, a private limited company incorporated under the Companies Act, 2013, having its registered office at {{address}} (the “Company”), and the following Partners: (a) {{name, address, ID}}; (b) {{name, address, ID}}; (c) {{name, address, ID}}.",
        "~1. Ownership of shares.",
        "| Shareholder | Number of shares | %",
        "| {{Partner}} | {{number}} | {{ }}",
        "| {{Partner}} | {{number}} | {{ }}",
        "| {{Partner}} | {{number}} | {{ }}",
        "~2. Background and spirit. [[This Agreement sets out the principles of co-operation among the Partners to develop the Company into {{target}}. Its purpose is to protect the Partners’ interests, not to punish a Partner who unintentionally breaches it and stops after notice; in that spirit, the Partners shall not sell shares to outsiders where this Agreement restricts it.]]",
        "~3. General commitments. All intellectual and other property created in the course of the Company’s business shall belong to the Company unless all Partners agree otherwise in writing. Roles: {{Partner}} – {{role and responsibilities}}.",
        "~4. Proceedings. [[Each Partner may vote freely, except that: (a) where Partners holding more than two-thirds of the Partners’ shares support a course, all Partners shall vote with that majority; and (b) the following require Partners holding at least 90% of the Partners’ shares, failing which all shall vote against: increase or reduction of share capital; issue of new shares; issue of convertible loans or options; sale of all or a major part of the business; and authorising the Board to do any of these.]] Any Partner may call a Partners’ meeting on two weeks’ notice to settle a common voting position, and all shall attend shareholders’ meetings in person or by instructed proxy.",
        "~5. Competition restriction. [[Partners with an active role (employee, director, adviser or consultant) shall not compete, directly or indirectly, with the Company’s business; a Partner ceasing to have such a role shall not compete for {{12}} months thereafter; and every Partner shall not compete for the first {{6}} months after signing.]] A change in the Company’s strategy that creates competition is not a breach. [[A Partner who materially breaches this clause and does not cure within {{30}} days of notice shall sell his shares to the other Partners pro rata at 10% of fair market value and pay ₹{{amount}} to the Company, the breach being documented by the Board and shown to be harmful.]] Existing interests listed in Exhibit B are consented to.",
        "~6. Lock-in and buy-back. [[No Partner shall transfer shares to a third party within {{36}} months of first signing, unless Partners holding at least 90% of the shares agree in writing.]] A Partner intending to transfer shall inform the others. The Partners may buy back the shares of a resigning Partner for {{12}} months from resignation.",
        "~7. Exit. On a Liquidation Event, the net consideration shall be distributed pro rata among the shareholders.",
        "~8. Share disposal. [[Tag-along: a Selling Partner negotiating a transfer shall give a Tag-Along Notice, and each other Partner may require that all, or the same proportion, of its shares be bought on the same terms, by notice within {{30}} days. Drag-along: where holders of a majority of the shares receive a bona fide offer for all the shares, they may require the other Partners to sell on the same terms, by notice at least {{30}} days before completion.]] A transferee must simultaneously accede to this Agreement.",
        "~9. Market value. [[Where the Partners cannot agree, market value shall be fixed by an arm’s-length third-party offer or, failing that, by a reputable financial adviser or investment bank appointed by the Board.]]",
        "~10. Order of interpretation. [[If this Agreement, other agreements among the Partners and the Articles of Association are inconsistent, they shall be interpreted in this order: (1) this Agreement; (2) other agreements among the Partners; (3) the Articles.]] Modifications shall be in writing signed by all.",
        "~11–15. Other shareholder agreements of Partners; confidentiality of this Agreement and of the Company’s affairs (save public information or disclosure required by law, regulation, stock exchange rules or court order); written notices in English; each party bears its own costs; no assignment without the others’ written consent.",
        "~16. Governing law and disputes. This Agreement is governed by the laws of {{country}}, and disputes shall be resolved by {{court or arbitration}} at {{city}}.",
        "~17. Term. [[This Agreement binds each Partner while he holds shares and terminates on a trade sale or IPO; the competition restriction, lock-in, share-disposal and dispute clauses survive a Partner’s exit.]]",
        "~18. Ancillary. Amendments and waivers only in writing; no waiver by delay; remedies cumulative; severability; entire agreement; counterparts; executed in {{number}} identical originals, every page initialled.",
        "| {{Partner, title/role}} | {{Partner, title/role}} | {{Partner, title/role}}",
        "| {{signature}} | {{signature}} | {{signature}}",
        "For AB Private Limited: By {{name}}, {{title}}, Authorised Signatory"
      ] },
      { type: 'p', text: 'The specimen’s 10%-of-value forced sale is a deliberately sharp sanction. In a live draft check it against section 74 of the Indian Contract Act, 1872: a sum stipulated as a penalty is reduced to reasonable compensation, and a post-exit non-compete is tested against section 27.' }
    ]
  },
  {
    id: 'drafting-06-t18', title: 'Underwriting and brokerage agreements',
    key: 'Underwriting is taking on the risk of a venture, investment, loan or insurance for a premium; in a securities issue the underwriters commit to take up any unsubscribed portion so that the issuer raises the full amount, and the underwriting agreement fixes the terms on which they buy and distribute the securities.',
    body: [
      { type: 'p', text: 'Underwriting is a central function of finance in which a person or institution takes on the risk of a venture, an investment or a loan in return for a premium. The word comes from the early practice of risk-takers writing their names under the total risk they accepted. Underwriters work in banking, insurance and the securities market.' },
      { type: 'list', items: [
        'Securities market: underwriting involves assessing the risk and price of a security, most visibly in initial public offerings, where investment banks underwrite the issue and sell the securities on. The issuer is assured of raising the full amount; the underwriter earns a commission. An underwriter holding a large block, or acting as market maker, provides liquidity and price stability.',
        'Banking: underwriters appraise the creditworthiness of a prospective borrower, from its financial record, statements and the value of collateral, and decide whether to lend.',
        'Insurance: underwriters decide whether to insure a client, how much cover to give and at what premium.'
      ] },
      { type: 'p', text: 'The underwriting agreement sets out the terms on which the underwriters will purchase the offered securities and distribute them to the public. Both the issuer’s and the underwriters’ counsel negotiate its key provisions, which significantly affect the offering. A brokerage agreement, by contrast, engages brokers only to procure subscriptions for a commission, without any obligation to take up a shortfall.' },
      { type: 'p', text: 'The essential terms of an underwriting agreement are the number and value of securities underwritten; the date by which the prospectus is filed; the right to sub-underwrite; the mechanism for notifying and taking up the shortfall; how applications procured by underwriters reduce their liability; how a shortfall is shared among several underwriters; the commission; and the validity of the offer.' }
    ]
  },
  {
    id: 'drafting-06-t19', title: 'Specimen underwriting agreement (letter form)',
    key: 'The underwriters’ letter to the Board records the shares underwritten, prospectus filing, the right to sub-underwrite, notice of shortfall within 14 days and take-up within 21 days in proportion to the amounts underwritten, liability capped at the amount underwritten and reduced by applications they procure, allotment and certificates, and commission of 2.5% payable within 14 days.',
    body: [
      { type: 'draft', title: 'Underwriting Agreement (letter form)', lines: [
        ">{{Name and address of the firm of brokers acting as underwriters}}",
        "Ref. No. {{ }}",
        ">Date: {{date}}",
        "The Board of Directors",
        "{{Name and address of the issuer company}}",
        "Dear Sirs,",
        "^Re: Proposed Public Issue of Equity Shares",
        "[[We record below the terms on which we (the “Underwriters”) have agreed to underwrite {{number}} equity shares of an aggregate nominal value of ₹{{amount}} out of the total issue of {{number}} equity shares to be offered to the public at ₹{{price}} each for cash at par.]]",
        "~1. [[The prospectus, as approved by the Underwriters, will be delivered to the Registrar of Companies, {{state}}, on or before {{date}} for registration under the Companies Act, 2013.]]",
        "~2. Sufficient copies of the prospectus and application forms shall be printed and made available to the Underwriters, brokers and the public as soon as possible thereafter.",
        "~3. [[The Underwriters may arrange sub-underwriting of their commitments, for their own account, on terms at their discretion.]]",
        "~4. [[If by the closing date of the subscription list the shares offered are not fully subscribed and paid for, you will within 14 days, or such extended time as the Underwriters agree, notify the Underwriters in writing of the number of shares not subscribed; the Underwriters shall within 21 days of receipt of that intimation apply for and subscribe, or procure subscription for, the unsubscribed shares and pay the application money, in the proportion that the amount underwritten by each bears to the total.]]",
        "~5. [[In determining the shares to be taken up: (a) no Underwriter shall be liable for more than the amount underwritten by it; (b) applications made before closing by the Underwriters, or on forms bearing their stamp, and not withdrawn, shall reduce their liability pro tanto; (c) the total shortfall shall first be allocated among underwriters who have not fulfilled their quota, in proportion to the amounts underwritten; and (d) credit for applications from the public shall be given to such underwriters proportionately, any excess over a commitment being shared by the others.]]",
        "~6. Subject to the prospectus, you will allot shares against applications received as soon as possible and dispatch share certificates within six months of allotment.",
        "~7. [[In consideration of the underwriting, you will pay the Underwriters, within 14 days of their fulfilling their obligation, a commission of two and a half per cent on the issue price of the shares underwritten.]]",
        "~8. Our offer is valid subject to your subscription list opening on or before {{date}}.",
        "Please acknowledge receipt of this letter and convey your acceptance of the above terms.",
        "Thanking you,",
        "Yours faithfully,",
        ">For {{Name of the firm}}",
        ">{{Partner / Authorised signatory}}"
      ] },
      { type: 'p', text: 'Note for live drafting: underwriting commission is regulated by section 40(6) of the Companies Act, 2013 and rule 13 of the Companies (Prospectus and Allotment of Securities) Rules, 2014 (up to 5% of the issue price for shares, or the rate authorised by the Articles, whichever is less); allotments today are in dematerialised form, so “share certificates within six months” is replaced by credit to demat accounts within the timelines SEBI prescribes.' }
    ]
  },
  {
    id: 'drafting-06-t20', title: 'Resolutions: how a company decides',
    key: 'A company, though a separate legal person, acts only through resolutions of its Board and of its members; ordinary resolutions need more votes for than against (s.114(1)), special resolutions need votes for at least three times those against with the intention stated in the notice (s.114(2)), and Board resolutions may be passed by circulation under s.175.',
    body: [
      { type: 'p', text: 'A resolution is an official decision made after a group or organisation has voted. When a resolution is proposed it is called a motion; once passed, the company is bound to act on it. A company is an artificial juridical person: it can contract, own property, sue and be sued in its own name, but it cannot think for itself. It expresses its will through natural persons acting collectively, its directors or its members, and the instrument of that collective will is the resolution.' },
      { type: 'list', items: [
        'Board of Directors: manages, controls and directs the business. A written record of a binding corporate action taken by the Board is a Board resolution, a formal legal document binding on the company.',
        'General body of members: the ultimate owners of the company, who decide by ordinary or special resolution.'
      ] },
      { type: 'section', act: 'Companies Act, 2013', sec: '114(1)', name: 'Ordinary resolution', text: 'A resolution is an ordinary resolution if the notice required under the Act has been duly given and it is passed by the votes cast, whether on a show of hands, electronically or on a poll, in favour of the resolution, including the casting vote, if any, of the Chairman, by members entitled to vote in person or, where proxies are allowed, by proxy or by postal ballot, exceeding the votes, if any, cast against it.' },
      { type: 'section', act: 'Companies Act, 2013', sec: '114(2)', name: 'Special resolution', text: 'A resolution is a special resolution when (a) the intention to propose it as a special resolution has been duly specified in the notice calling the general meeting or other intimation to members; (b) the notice required under the Act has been duly given; and (c) the votes cast in favour by members entitled to vote, in person, by proxy or by postal ballot, are not less than three times the number of votes, if any, cast against it.' },
      { type: 'list', items: [
        'Ordinary resolution: simple majority of votes cast.',
        'Special resolution: three-fourths majority of votes cast, and the notice must say it is a special resolution.',
        'Unanimous resolution: approval of all members present and voting, without a single vote against.',
        'Resolution by circulation (s.175): a draft, with the necessary papers, is circulated to all directors or committee members at their registered addresses in India by hand, courier, post, e-mail or fax, and is passed when approved by a majority of the directors entitled to vote. It must be noted at the next Board meeting and recorded in its minutes. If not less than one-third of the directors require it, the chairperson must put the resolution to a Board meeting instead.'
      ] },
      { type: 'p', text: 'Some powers can be exercised only at a meeting of the Board, never by circulation: the powers in section 179(3), such as making calls, authorising buy-back, issuing securities, borrowing, investing funds, granting loans, approving financial statements and the Board’s report, approving amalgamation or takeover, and diversifying the business.' }
    ]
  },
  {
    id: 'drafting-06-t21', title: 'Drafting a resolution: rules and form',
    key: 'A resolution must state all essential facts, cite the sections and rules, identify documents approved, state any approval needed from Government or the Tribunal, say when it takes effect, deal with one subject, be crisp and logically paragraphed, and be understandable on its own; it begins “RESOLVED THAT pursuant to…” and ends by authorising someone to act.',
    body: [
      { type: 'p', text: 'Resolutions embody the decisions of meetings, so however simple, they must be drafted in clear and distinct terms. The following rules apply to Board and general meeting resolutions alike.' },
      { type: 'list', items: [
        'Include all essential facts.',
        'Leave out surplus and meaningless words.',
        'Identify clearly any document approved, e.g. the re-appointment of a managing director “on the terms and conditions in the draft agreement placed before the meeting and initialled by the Chairman for identification”.',
        'Cite the sections of the Act and the Rules under which the resolution is passed.',
        'State any approval of the Central Government or confirmation of the NCLT that is required.',
        'State when the resolution will take effect.',
        'Confine each resolution to one subject; two distinct matters should not be combined.',
        'Keep it crisp, concise and precise, yet flexible enough to cover eventualities.',
        'Divide a lengthy resolution into paragraphs arranged in logical order.',
        'Draft it so that anyone not present, or reading it later, knows exactly what was decided without referring to any other document.'
      ] },
      { type: 'h', text: 'Form' },
      { type: 'list', items: [
        'Resolutions are written within quotation marks.',
        'They begin “RESOLVED THAT …”.',
        'They cite the authority: “RESOLVED THAT pursuant to the provisions of section 161 of the Companies Act, 2013 and the rules made thereunder, and other applicable provisions of law for the time being in force, …”.',
        'Where further approval is needed, they say so: “RESOLVED THAT subject to the approval of the Central Government under section … , …”.',
        'For a general meeting, the notice must state whether the resolution is ordinary or special.',
        'They end by authorising a person to file forms and act: “RESOLVED FURTHER THAT Mr. {{name}}, Director (DIN {{DIN}}), be and is hereby authorised to sign and file the necessary forms with the Registrar of Companies and to do all acts, deeds and things necessary to give effect to this resolution.”'
      ] },
      { type: 'example', text: 'Weak: “Resolved that Mr. Rao be made a director.” Sound: “RESOLVED THAT pursuant to section 161(1) of the Companies Act, 2013 and Article 92 of the Articles of Association, Mr. K. Rao (DIN 01234567) be and is hereby appointed as an Additional Director of the Company with effect from 1 April 2027, to hold office up to the date of the next Annual General Meeting. RESOLVED FURTHER THAT the Company Secretary be and is hereby authorised to file Form DIR-12 with the Registrar of Companies.”' }
    ]
  },
  {
    id: 'drafting-06-t22', title: 'Resolutions appointing key managerial personnel',
    key: 'Board resolutions appoint a Managing Director/CEO (ss.196, 197, 203, Schedule V, for up to five years, remuneration revisable by the Board or committee), a CFO and a whole-time Company Secretary (s.203, with ICSI membership number), each authorising a director to file the forms with the RoC.',
    body: [
      { type: 'p', text: 'Every listed company and every public company with paid-up capital of ₹10 crore or more must appoint whole-time key managerial personnel (KMP): a managing director, CEO or manager (or a whole-time director), a company secretary and a chief financial officer (s.203 with rule 8 of the Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014). Appointments are made by Board resolution, and an MD’s appointment and remuneration also need the members’ approval at the next general meeting (s.196(4)).' },
      { type: 'draft', title: 'Board resolution: appointment of Managing Director / CEO', lines: [
        "[[“RESOLVED THAT pursuant to the provisions of sections 196, 197 and 203 read with Schedule V and other applicable provisions of the Companies Act, 2013 and the Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014, as amended from time to time, Mr. {{name}} (DIN {{DIN}}) be and is hereby appointed as Managing Director / Chief Executive Officer (whole-time Key Managerial Personnel) of the Company with effect from {{date}}, for a period not exceeding five years from that date, at a monthly remuneration of ₹{{amount}}, to perform such duties as the Board may assign from time to time, subject to the approval of the members at the next general meeting;]]",
        "[[RESOLVED FURTHER THAT the remuneration payable to Mr. {{name}} may be revised from time to time by the Board or the Nomination and Remuneration Committee, within the limits of Schedule V;]]",
        "[[RESOLVED FURTHER THAT any Director of the Company be and is hereby authorised to sign the letter of appointment and other documents, file the necessary e-forms with the Registrar of Companies, and do all acts, deeds and things necessary in this regard.”]]"
      ] },
      { type: 'draft', title: 'Board resolution: appointment of Chief Financial Officer', lines: [
        "[[“RESOLVED THAT pursuant to section 203 of the Companies Act, 2013 read with the Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014 and other applicable provisions, Mr. {{name}} be and is hereby appointed as Chief Financial Officer and designated as whole-time Key Managerial Personnel of the Company with effect from {{date}}, on such remuneration and terms as may be finalised by the Board;]]",
        "[[RESOLVED FURTHER THAT Mr. {{name}} and Mr. {{name}}, Directors, be and are hereby authorised to file the necessary forms and returns with the Registrar of Companies and to take all further action in this regard.”]]"
      ] },
      { type: 'draft', title: 'Board resolution: appointment of whole-time Company Secretary', lines: [
        "[[“RESOLVED THAT pursuant to section 203 of the Companies Act, 2013 read with the Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014 and other applicable provisions, Mr. {{name}}, an Associate / Fellow Member of the Institute of Company Secretaries of India holding Membership No. {{number}}, who possesses the requisite qualification and is eligible, be and is hereby appointed as Company Secretary of the Company with effect from {{date}}, on such remuneration and terms as may be finalised by the Board;]]",
        "[[RESOLVED FURTHER THAT the Company Secretary be and is hereby authorised to sign documents on behalf of the Company and do all acts incidental to the position, under proper instructions from the management;]]",
        "[[RESOLVED FURTHER THAT Mr. {{name}} and Mr. {{name}}, Directors, be and are hereby authorised to file the necessary forms and returns with the Registrar of Companies and to take all further action in this regard.”]]"
      ] },
      { type: 'p', text: 'The appointment is filed in Form DIR-12 within 30 days. Exam questions such as “Draft a resolution appointing Mr. D as Company Secretary under section 203” or “Draft a Board resolution appointing Mr. S as Managing Director of RST Ltd.” reward the citation, the effective date, the ICSI membership number for a CS, the five-year cap for an MD, and the authorisation to file.' }
    ]
  },
  {
    id: 'drafting-06-t23', title: 'Approving and adopting the financial statements',
    key: 'The Board approves the balance sheet, profit and loss statement, cash flow statement and notes under Schedule III and authorises signatories before sending them to the auditors; the members adopt the audited (and consolidated) statements with the auditor’s and Board’s reports by ordinary resolution at the AGM.',
    body: [
      { type: 'p', text: 'Financial statements pass through two bodies. The Board approves them at a meeting (s.134(1); this power cannot be exercised by circulation) and authorises who will sign them; after the audit, the members adopt them at the annual general meeting as ordinary business.' },
      { type: 'draft', title: 'Board resolution: approval of annual financial statements', lines: [
        "[[“RESOLVED THAT the Annual Financial Statements of the Company for the financial year ended 31st March {{year}}, comprising the Balance Sheet as at 31st March {{year}}, the Statement of Profit and Loss and the Cash Flow Statement for the year ended on that date, together with the schedules and notes as required by Schedule III to the Companies Act, 2013, be and are hereby approved;]]",
        "[[RESOLVED FURTHER THAT Mr. {{name}} and Mr. {{name}}, Directors, and Mr. {{name}}, Company Secretary, be and are hereby authorised on behalf of the Board to sign the financial statements for the financial year ended 31st March {{year}}, and that the same be forwarded to the Statutory Auditors for their report.”]]"
      ] },
      { type: 'draft', title: 'Ordinary resolution: adoption of financial statements and reports at the AGM', lines: [
        "[[“RESOLVED THAT the audited Financial Statements for the year ended 31st March {{year}}, comprising the Balance Sheet as at that date, the Statement of Profit and Loss and the Cash Flow Statement for the year ended on that date, including the Consolidated Financial Statements of the Company and its subsidiaries, with the notes thereto and the Auditors’ Reports thereon, and the Board’s Report with its annexures, including the CSR report, the Management Discussion and Analysis Report and the Corporate Governance Report, as circulated and laid before this meeting, be and are hereby received, considered, approved and adopted.”]]"
      ] },
      { type: 'p', text: 'Section 134(1) requires the financial statements to be signed by the chairperson where authorised by the Board, or by two directors one of whom is the managing director, and by the CEO, the CFO and the company secretary where appointed. The Board’s authorisation should name signatories who satisfy that rule.' }
    ]
  },
  {
    id: 'drafting-06-t24', title: 'Dividend resolutions: recommend, declare and interim',
    key: 'The Board recommends a final dividend under s.123 with a record date and authorises a bank account and joint signatories; the members declare it by ordinary resolution at the AGM (not exceeding the recommendation); the Board itself declares an interim dividend, deposits it in a separate account within five days and pays it within thirty days.',
    body: [
      { type: 'p', text: 'Dividend is paid out of profits under section 123. A final dividend is recommended by the Board and declared by the members; an interim dividend is declared by the Board. In both cases the amount is deposited in a separate bank account within five days of declaration (s.123(4)) and paid within thirty days (s.127).' },
      { type: 'draft', title: 'Board resolution recommending final dividend', lines: [
        "[[“RESOLVED THAT in accordance with section 123 and other applicable provisions of the Companies Act, 2013 and the rules made thereunder, the Board hereby recommends a dividend of ₹{{amount}} ({{rate}} per cent) per equity share out of the profits of the Company for the year ended 31st March {{year}} on the {{number}} fully paid-up equity shares, absorbing ₹{{amount}};]]",
        "[[RESOLVED FURTHER THAT, subject to declaration by the members at the ensuing Annual General Meeting, the dividend be paid to the holders whose names appear on the Register of Members on {{date}}, being the Record Date;]]",
        "[[RESOLVED FURTHER THAT, subject to such declaration, Mr. {{name}}, Director, and Mr. {{name}}, Company Secretary, be and are hereby jointly authorised to open a dividend account with {{bank}}, {{branch}}, complete all formalities, and arrange payment of the dividend at par within thirty days of declaration;]]",
        "[[RESOLVED FURTHER THAT the said Director and Company Secretary be and are hereby authorised to sign the dividend warrants jointly, and the bank be authorised to honour warrants so signed.”]]"
      ] },
      { type: 'draft', title: 'Ordinary resolution declaring dividend at the AGM', lines: [
        "[[“RESOLVED THAT a dividend of ₹{{amount}} ({{rate}} per cent) per equity share of ₹{{face value}} each fully paid up be and is hereby declared for the financial year ended 31st March {{year}}, and that the same be paid, as recommended by the Board of Directors, out of the profits of the Company for that year.”]]"
      ] },
      { type: 'draft', title: 'Board resolution declaring interim dividend', lines: [
        "[[“RESOLVED THAT an interim dividend of ₹{{amount}} ({{rate}} per cent) on each fully paid-up equity share of ₹{{face value}}, amounting to ₹{{amount}}, be paid out of the profits of the Company for the half-year ended {{date}} to the members whose names appear on the Register of Members on {{date}}, being the Record Date;]]",
        "[[RESOLVED FURTHER THAT a separate bank account be opened in the name of the Company with {{bank}}, {{branch}}, and ₹{{amount}}, being the total interim dividend, be deposited in it within five days from the date of declaration;]]",
        "[[RESOLVED FURTHER THAT Mr. {{name}}, Director, and Mr. {{name}}, Company Secretary, be and are hereby jointly authorised to open the said account and arrange payment of the interim dividend at par within thirty days of declaration, and to sign the dividend warrants jointly, which the bank is authorised to honour.”]]"
      ] },
      { type: 'p', text: 'Members may declare a dividend equal to or lower than the Board’s recommendation, never higher. Today dividends are mostly paid by electronic transfer; warrant language is kept for members whose bank details are not registered.' }
    ]
  },
  {
    id: 'drafting-06-t25', title: 'CSR resolutions I: registration, policy, agencies and action plan',
    key: 'Implementing agencies register through Form CSR-1 under rule 4(2) on a Board (or trustees’) resolution taking on record their 12A and 80G registrations; the Board adopts the CSR policy on the CSR Committee’s recommendation, identifies implementing agencies with allocations, and approves the annual action plan under rule 5(2).',
    body: [
      { type: 'p', text: 'Section 135 and the Companies (Corporate Social Responsibility Policy) Rules, 2014 generate a steady stream of resolutions. Before a company can route CSR funds through an implementing agency, the agency must register with the Ministry of Corporate Affairs in Form CSR-1.' },
      { type: 'draft', title: 'Board resolution of a section 8 company for filing Form CSR-1', lines: [
        "[[“RESOLVED THAT pursuant to section 135 of the Companies Act, 2013 read with rule 4(2) of the Companies (Corporate Social Responsibility Policy) Rules, 2014, as amended, the approval of the Board of Directors of {{name of section 8 company}} be and is hereby accorded for filing e-form CSR-1 on the portal of the Ministry of Corporate Affairs;]]",
        "[[RESOLVED FURTHER THAT the Board hereby takes on record the valid registration certificates granted under sections 12A and 80G of the Income-tax Act, 1961 for receiving CSR funds and filing e-form CSR-1;]]",
        "RESOLVED FURTHER THAT the Directors be and are hereby severally authorised to do all acts, deeds and things necessary to file e-form CSR-1.”"
      ] },
      { type: 'p', text: 'Where the implementing agency is a trust or society (a non-corporate entity), the resolution is passed by its trustees or governing body, authorising any one trustee to finalise and file the CSR-1 application and taking on record the 12A and 80G registrations in the same way.' },
      { type: 'draft', title: 'Board resolution approving and adopting the CSR Policy', lines: [
        "[[“RESOLVED THAT pursuant to section 135 of the Companies Act, 2013 and on the recommendation of the CSR Committee, the Board of Directors hereby approves and adopts the CSR Policy of the Company;]]",
        "RESOLVED FURTHER THAT the CSR Policy be signed by Mr./Ms. {{name}}, Director;",
        "[[RESOLVED FURTHER THAT the Directors be and are hereby severally authorised to do all acts necessary to ensure compliance with the CSR Policy, including disclosing its contents on the website of the Company.”]]"
      ] },
      { type: 'draft', title: 'Board resolution identifying implementing agencies and allocating CSR amount', lines: [
        "[[“RESOLVED THAT pursuant to section 135 of the Companies Act, 2013 read with the Companies (Corporate Social Responsibility Policy) Rules, 2014 and on the recommendation of the CSR Committee, the Board hereby identifies and approves the following implementing agencies for the CSR projects of the Company, with an allocation of ₹{{amount}} as CSR expenditure for the financial year {{year}}:]]",
        "| Sl. No. | Implementing agency | Purpose | Nature of project (one-time / multi-year) | CSR spend allocated (₹)",
        "| 1 | {{agency}} | {{purpose}} | {{nature}} | {{amount}}",
        "| | Total | | | {{amount}}",
        "RESOLVED FURTHER THAT Mr./Ms. {{name}} ({{Director / KMP / CSR Head}}) be and is hereby authorised to convey the approval to the agencies and to do all acts incidental thereto.”"
      ] },
      { type: 'draft', title: 'Board resolution approving the annual action plan', lines: [
        "[[“RESOLVED THAT pursuant to section 135 of the Companies Act, 2013 read with rule 5(2) of the Companies (Corporate Social Responsibility Policy) Rules, 2014 and on the recommendation of the CSR Committee, the Board hereby approves the annual action plan of the Company for the financial year {{year}}, to be signed by Mr./Ms. {{name}}, Director;]]",
        "[[RESOLVED FURTHER THAT the Board takes note of the matters included in the plan: (a) the list of approved CSR projects or programmes; (b) the manner of their execution; (c) the modalities of utilisation of funds and implementation schedules; (d) the monitoring and reporting mechanism; and (e) details of need and impact assessment, if any;]]",
        "[[RESOLVED FURTHER THAT the plan shall remain valid until altered by the Board during the year on reasonable grounds on the recommendation of the CSR Committee, and the Directors be severally authorised to ensure its implementation.”]]"
      ] }
    ]
  },
  {
    id: 'drafting-06-t26', title: 'CSR resolutions II: unspent amounts and impact assessment',
    key: 'Unspent CSR money for ongoing projects goes to an “Unspent CSR Account” within 30 days of year-end and is spent within three years; other unspent amounts go to a Schedule VII fund within six months of year-end; projects of ₹1 crore or more completed at least a year earlier need an independent impact assessment, whose cost may be booked within the prescribed cap.',
    body: [
      { type: 'p', text: 'Section 135(5) and (6) deal with CSR money not spent in the year. Ongoing projects (multi-year projects of up to three years, or projects extended beyond a year) carry their unspent allocation into a special bank account; all other unspent money is surrendered to a fund named in Schedule VII.' },
      { type: 'draft', title: 'Board resolution opening the Unspent CSR Account', lines: [
        "[[“RESOLVED THAT a bank account in the name and style of “Unspent CSR Account of M/s {{company}}” be opened with {{bank}}, {{branch}}, and the signatories named below be authorised to open and operate it, within the limits stated:]]",
        "| Limit | Signatories",
        "| {{limit}} | {{names}}",
        "[[RESOLVED FURTHER THAT the bank be authorised to honour all cheques and instruments drawn, and instructions given, by the said signatories in that manner, including through internet banking, and the signatories be authorised to apply for and operate the internet banking facility;]]",
        "RESOLVED FURTHER THAT this resolution shall remain in force until superseded by a resolution of the Board, and the Directors be severally authorised to issue extracts of it to the bank.”"
      ] },
      { type: 'draft', title: 'Board resolution approving ongoing projects and transfer to the Unspent CSR Account', lines: [
        "[[“RESOLVED THAT pursuant to section 135 of the Companies Act, 2013 read with the Companies (Corporate Social Responsibility Policy) Rules, 2014 and the approved annual action plan for {{year}}, the Board hereby takes on record and approves the following CSR projects, not originally approved as multi-year projects but whose duration now exceeds one year and is less than three years on account of extension of scope, as ongoing projects:]]",
        "| Sl. No. | Project | Implementing agency | Duration | Justification | Amount allocated (₹)",
        "| 1 | {{project}} | {{agency}} | {{duration}} | {{reason}} | {{amount}}",
        "[[RESOLVED FURTHER THAT ₹{{amount}}, remaining unspent for {{year}} in respect of these ongoing projects, be transferred to the Unspent CSR Account of the Company with {{bank}} within thirty days from the end of the financial year, and be spent over three financial years from the end of that year as the Board may determine.”]]"
      ] },
      { type: 'draft', title: 'Board resolution transferring unspent CSR amount to a Schedule VII fund', lines: [
        "[[“RESOLVED THAT pursuant to section 135(5) of the Companies Act, 2013 read with rule 10 of the Companies (Corporate Social Responsibility Policy) Rules, 2014, the CSR Policy and the recommendation of the CSR Committee, the Board hereby approves the transfer of ₹{{amount}}, being the unspent CSR amount for {{year}} not relating to any ongoing project, to the following fund specified in Schedule VII to the Act within six months of the expiry of the financial year:]]",
        "| Fund specified in Schedule VII | Amount (₹)",
        "| {{fund}} | {{amount}}",
        "RESOLVED FURTHER THAT the Directors be severally authorised to give effect to this resolution.”"
      ] },
      { type: 'draft', title: 'Board resolution appointing an independent agency for impact assessment', lines: [
        "[[“RESOLVED THAT pursuant to section 135 of the Companies Act, 2013 read with rule 8(3) of the Companies (Corporate Social Responsibility Policy) Rules, 2014 and on the recommendation of the CSR Committee, M/s {{agency}} be and is hereby appointed as an independent agency to conduct an impact assessment of the following CSR projects undertaken in {{year}}, each having an outlay of ₹1 crore or more and completed not less than one year before the assessment:]]",
        "| Sl. No. | Implementing agency | Purpose | Project outlay (₹) | Date of completion",
        "| 1 | {{agency}} | {{purpose}} | {{amount}} | {{date}}",
        "[[RESOLVED FURTHER THAT Mr./Ms. {{name}} be authorised to finalise the terms of appointment, including fees and expenses, which shall not exceed two per cent of the total CSR expenditure for the year or ₹50 lakh, whichever is higher, and to do all acts necessary to give effect to this resolution.”]]"
      ] }
    ]
  },
  {
    id: 'drafting-06-t27', title: 'Special resolutions for borrowing, inter-corporate loans and investments, and creating security',
    key: 'Members authorise the Board by special resolution to borrow beyond paid-up capital, free reserves and securities premium (s.180(1)(c)), to make loans, guarantees, securities and investments beyond the s.186 limits, and to create charges over the whole or substantially the whole undertaking (s.180(1)(a)), each subject to a stated ceiling.',
    body: [
      { type: 'p', text: 'The Board’s powers to borrow, lend and encumber the undertaking are capped by the Act. Beyond those caps the members must approve by special resolution, and the resolution fixes a ceiling within which the Board may act.' },
      { type: 'draft', title: 'Special resolution: borrowing under section 180(1)(c)', lines: [
        "[[“RESOLVED THAT pursuant to section 180(1)(c) and other applicable provisions of the Companies Act, 2013 and the rules made thereunder, consent of the members be and is hereby accorded to the Board of Directors to borrow from time to time any sum or sums of money, notwithstanding that the money to be borrowed together with the money already borrowed (apart from temporary loans obtained from the Company’s bankers in the ordinary course of business) may exceed the aggregate of the paid-up share capital, free reserves and securities premium of the Company, provided that the total amount so borrowed shall not exceed ₹{{1,000}} crore (Rupees {{One Thousand}} crore only);]]",
        "RESOLVED FURTHER THAT the Board be and is hereby authorised to do all acts, deeds and things necessary to give effect to this resolution.”"
      ] },
      { type: 'draft', title: 'Special resolution: loans, guarantees, security and investments under section 186', lines: [
        "[[“RESOLVED THAT pursuant to section 186 and other applicable provisions of the Companies Act, 2013 and the Companies (Meetings of Board and its Powers) Rules, 2014, consent of the members be and is hereby accorded to the Board (including any committee or person authorised by it) to make loans, give guarantees or provide security in connection with loans to, and acquire by subscription, purchase or otherwise the securities of, any subsidiary or other body corporate in India or abroad, in one or more tranches, in excess of the limits prescribed in section 186, subject to a maximum of ₹{{1,000}} crore (Rupees {{One Thousand}} crore only);]]",
        "[[RESOLVED FURTHER THAT the Board be and is hereby authorised to negotiate and finalise the terms of such loans, guarantees, security and investments, execute all documents, and do all things necessary to give effect to this resolution.”]]"
      ] },
      { type: 'draft', title: 'Special resolution: creating security under section 180(1)(a)', lines: [
        "[[“RESOLVED THAT pursuant to section 180(1)(a) and other applicable provisions of the Companies Act, 2013 and the Articles of Association, consent of the members be and is hereby accorded to the Board to create mortgages, charges, hypothecations or other security, in such form and manner as the Board thinks fit, on the movable or immovable properties of the Company, present and future, comprising the whole or substantially the whole of the undertaking(s) of the Company, in favour of lenders, to secure borrowings made within the limit approved under section 180(1)(c), together with interest, compound interest, liquidated damages, costs and other charges;]]",
        "[[RESOLVED FURTHER THAT the Board be and is hereby authorised to settle the terms of the security, execute all deeds and documents, resolve any difficulty, and delegate these powers to any committee, the Managing Director, a whole-time director or any officer of the Company.”]]"
      ] },
      { type: 'p', text: 'Section 186 limits a company’s loans, guarantees, security and investments to 60% of paid-up capital, free reserves and securities premium, or 100% of free reserves and securities premium, whichever is more; beyond that a special resolution is needed. The section 180(1)(c) limit is the aggregate of paid-up capital, free reserves and securities premium, excluding temporary loans from bankers in the ordinary course of business.' }
    ]
  },
  {
    id: 'drafting-06-t28', title: 'Related party transactions: member approval and omnibus approval',
    key: 'Transactions with a related party (s.2(76)) above the rule 15 thresholds need members’ approval under s.188, stating the party, nature, ceiling and arm’s-length basis; the Audit Committee may give an omnibus approval for repetitive transactions under s.177 within annual limits per party.',
    body: [
      { type: 'p', text: 'Section 188 requires the Board’s consent at a meeting for specified contracts with related parties, and the members’ approval where the transaction exceeds the thresholds in rule 15 of the Companies (Meetings of Board and its Powers) Rules, 2014. Transactions in the ordinary course of business and at arm’s length are exempt. A member who is a related party cannot vote on the resolution.' },
      { type: 'draft', title: 'Ordinary resolution: approval of related party transactions under section 188', lines: [
        "[[“RESOLVED THAT pursuant to section 188 and other applicable provisions of the Companies Act, 2013 read with rule 15 of the Companies (Meetings of Board and its Powers) Rules, 2014 and the Company’s policy on related party transactions, approval of the members be and is hereby accorded to the Board of Directors to enter into contracts, arrangements or transactions with M/s ABC Ltd., a related party within the meaning of section 2(76) of the Act, for the purchase of {{goods}}, on such terms as the Board may deem fit, up to a maximum aggregate value of ₹{{500}} crore (being {{15}}% of the turnover of the Company) for the financial year {{year}}, provided that such transactions shall be carried out at arm’s length;]]",
        "[[RESOLVED FURTHER THAT the Board be and is hereby authorised to delegate all or any of its powers under this resolution to any committee of directors and to do all acts necessary to give effect to it.”]]"
      ] },
      { type: 'draft', title: 'Audit Committee resolution: omnibus approval of related party transactions', lines: [
        "[[“RESOLVED THAT pursuant to sections 2(76), 177 and 188 of the Companies Act, 2013 read with the rules made thereunder, and subject to the approval of the Board and the members wherever applicable, the omnibus approval of the Audit Committee be and is hereby accorded for the following transactions relating to purchase, sale, loans, interest, remuneration, professional charges, rent and reimbursement of expenses proposed to be entered into with related parties during the financial year {{year}}, as per the respective agreements:]]",
        "| Name of the related party | Maximum amount per transaction | Overall limit in the year (₹)",
        "| {{party}} | {{amount}} | {{amount}}",
        "[[RESOLVED FURTHER THAT the Board be authorised to approve such transactions case by case within the approved limits and do all acts necessary to give effect to this resolution.”]]"
      ] },
      { type: 'p', text: 'For a listed company, Regulation 23 of the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015 adds its own tests: material related party transactions (above ₹1,000 crore or 10% of consolidated turnover, whichever is lower) need prior approval of the shareholders, and related parties may not vote to approve them.' }
    ]
  }
];
LEARN.drafting['drafting-06'].cases = {
  'cl-01': { title: 'Speedline Agencies v. T. Stanes & Co. Ltd.', citation: 'Supreme Court of India', text: 'The question was what happens to litigation and decrees in favour of a company that is dissolved on amalgamation. The transferor company held a decree for eviction, and on amalgamation it ceased to exist.\n\nThe Supreme Court held that from the effective date all proceedings to which the transferor company was a party are continued, prosecuted and enforced by or against the transferee company in the same manner and to the same extent as they would have been by or against the transferor, as if the scheme had not been made. Where the transferor stands dissolved, with or without winding up, its right under the eviction decree devolves on the transferee.\n\nPrinciple: on amalgamation the transferee steps into the shoes of the transferor for all pending proceedings and decrees.\n\nDrafting lesson: a scheme and the deed of amalgamation should expressly provide that legal proceedings by or against the transferor shall be continued by or against the transferee.' },
  'cl-02': { title: 'Ram Narayan Singh v. Adhindra Nath', citation: 'AIR 1916 PC 119', text: 'A borrower had mentioned certain immovable property as security for the repayment of a loan. The question was whether, by pointing to the property, the borrower had limited the lender to the property alone.\n\nThe Privy Council held that the mention of immovable property as security for repayment does not displace the personal liability of the mortgagor to repay the loan with interest.\n\nPrinciple: in a simple mortgage the security is two-fold, the personal covenant and the property; the lender may look to both.\n\nDrafting lesson: a simple mortgage deed should contain an express personal covenant to pay on a fixed date, separate from the clause charging the property.' },
  'cl-03': { title: 'Rama v. Samiyappa', citation: 'ILR (1881) 4 Mad 179', text: 'The Madras High Court considered the nature of a mortgage by conditional sale.\n\nIt held that the essence of this form of mortgage is that on default of payment the transaction is closed and the mortgaged property becomes the absolute property of the mortgagee. There is no personal liability on the mortgagor to repay the debt. The mortgagor’s right of redemption is lost only by a decree for foreclosure.\n\nPrinciple: a mortgagee by conditional sale looks only to the property, and must sue for foreclosure to extinguish the equity of redemption.\n\nDrafting lesson: the condition (sale absolute on default, void or reconveyable on payment) must appear in the same document, and the deed should provide for foreclosure, not a personal claim, as the remedy.' },
  'cl-04': { title: 'Harminder Singh v. Surjit Kaur', citation: 'Supreme Court of India, 27 April 2022', text: 'In 1921 Gulab Singh mortgaged his share of land with possession to Rajinder Singh. The mortgagee’s rights passed to his widow, who in 1979 sold them to the plaintiff. Since the mortgage had not been redeemed for more than 30 years, the plaintiff sued for a declaration that she had become owner on extinguishment of the mortgagor’s rights. The High Court, in second appeal, held that the mortgagor’s heirs could still redeem.\n\nThe Supreme Court dismissed the plaintiff’s appeal. Once a usufructuary mortgage is created, the mortgagor has a right to redeem at any time, on the principle “once a mortgage, always a mortgage”. It followed its earlier judgment in Singh Ram v. Sheo Ram.\n\nPrinciple: lapse of time does not convert a usufructuary mortgagee into an owner; the right of redemption continues until the mortgage-money is paid.\n\nDrafting lesson: a usufructuary mortgage deed should not fix a date after which redemption is barred or the mortgagee becomes owner; such a term is a clog on redemption.' },
  'cl-05': { title: 'Narayana v. Venkataramana', citation: 'ILR (1902) 25 Mad 220 (FB)', text: 'A Full Bench of the Madras High Court set out the essentials of an English mortgage.\n\nIt held that an English mortgage has three ingredients: first, the mortgagor binds himself to repay the mortgage-money on a certain day; secondly, the property is transferred absolutely to the mortgagee; and thirdly, the transfer is subject to a proviso that the mortgagee will reconvey the property to the mortgagor on payment of the mortgage-money on the date fixed.\n\nPrinciple: absent any one of the three ingredients, the transaction is not an English mortgage.\n\nDrafting lesson: an English mortgage deed must contain a dated personal covenant, words of absolute transfer, and an express proviso for reconveyance.' },
  'cl-06': { title: 'K.J. Nathan v. S.V. Maruthi Rao', citation: 'AIR 1965 SC 430', text: 'Title deeds had been physically delivered outside the towns notified under section 58(f) of the Transfer of Property Act. Later, inside a notified town, the parties formed the intention that the deeds would be held as security for the money advanced.\n\nThe Supreme Court held that an equitable mortgage by deposit of title deeds had been created. There must be a bona fide intention that the creditor holds the title deeds by way of security for the money advanced, and that intention may arise after delivery. Whether such an intention existed is a question of fact, not of law.\n\nPrinciple: what creates the mortgage is delivery coupled with intent to create security, within a notified town.\n\nDrafting lesson: the memorandum of deposit should record the date and place of deposit and the intention to create security, because these facts decide whether a mortgage exists.' },
  'cl-07': { title: 'Madho Rao v. Gulam Mohiuddin', citation: 'AIR 1919 PC 121', text: 'The Privy Council considered how to construe a mortgage that did not fall within any of the named forms in section 58.\n\nIt held that in an anomalous mortgage the intention of the parties must be gathered from the terms of the instrument, as controlled by the provisions of the Transfer of Property Act.\n\nPrinciple: the rights and remedies under an anomalous mortgage depend on its terms, read subject to the Act.\n\nDrafting lesson: where parties combine features of different mortgages, the deed must spell out possession, personal liability and remedies expressly, since the court will look to its words.' }
};

/* ───────────── Chapter 7 · Art of Opinion Writing ───────────── */
LEARN.drafting['drafting-07'] = [
  {
    id: 'drafting-07-t01', title: 'What a legal opinion is',
    key: 'A legal opinion is an expert’s written professional judgment on how the law applies to given facts, in business usually an opinion letter predicting how the highest court of the relevant jurisdiction would decide the issue on that date; it is never a guarantee of outcome.',
    body: [
      { type: 'p', text: 'A professional opinion on any subject, issue or matter is a written statement by an expert based on that expert’s professional understanding of the matter. A person may want to know the correct legal position on a matter of interest, or the likelihood of winning a case if he starts proceedings on the information he has supplied. A client (the querist) may, for example, ask its counsel for a tax opinion to provide a basis for avoiding penalties if the tax treatment of a transaction is later challenged.' },
      { type: 'p', text: 'The word “opinion” takes its meaning from context. In business transactions, a legal opinion on a particular issue is customarily presented in an opinion letter and is widely understood to express the opinion giver’s professional understanding of the legal principles generally applicable to the transaction, or to a particular aspect of it. Many commentators describe an opinion letter as giving the recipient the opinion giver’s professional judgment about how the highest court of the jurisdiction whose law is addressed would resolve the issues covered, on the date of the opinion.' },
      { type: 'p', text: 'It is widely recognised that neither an opinion letter nor any opinion expressed in it is a guarantee of a particular outcome. The opinion predicts; it does not insure. That distinction runs through the whole chapter: it explains why opinion givers qualify their conclusions, decline open-ended requests and refuse to confirm facts.' },
      { type: 'h', text: 'Beyond pure law' },
      { type: 'list', items: [
        'Companies may seek opinions from evaluation and monitoring experts on the effectiveness of projects funded from their CSR obligations under the Companies Act, 2013.',
        'ESG is a growing area in which companies seek the written opinion of outside experts.',
        'Company Secretaries form and express opinions in secretarial and other audits, governed by the Company Secretaries Auditing Standard on forming an opinion (CSAS-3).'
      ] },
      { type: 'p', text: 'Terms used throughout: the querist is the person who seeks the opinion; the opinion giver is the professional who renders it; the opinion recipient is the person to whom it is addressed and who may rely on it. In a transaction the querist and the recipient may differ, for instance where the borrower’s counsel gives an opinion to the lender.' },
      { type: 'example', text: 'Before investing ₹200 crore, a foreign fund asks the Indian company’s counsel for an opinion that the company is duly incorporated, that the share issue has been validly authorised, and that the investment agreement is enforceable under Indian law. The fund is the recipient; the company is the client; counsel’s letter tells the fund how an Indian court would likely treat each point, without promising that no one will ever challenge them.' }
    ]
  },
  {
    id: 'drafting-07-t02', title: 'Why opinions are sought',
    key: 'Opinions are sought to test the lawfulness or consequences of an action, answer a confused client or another professional, meet a regulatory or contractual requirement, plan compliance, show absence of mens rea, complete due diligence, and sometimes, improperly, to collect a favourable view that misleads.',
    body: [
      { type: 'p', text: 'A sound legal opinion shows where a party stands on a given set of facts when viewed through the law, and can save the time and money spent on futile litigation. Business-savvy clients do not litigate, defend or enter into transactions without a written opinion from at least one legal expert. The common purposes are these:' },
      { type: 'list', items: [
        'Lawfulness of an action: whether a proposed act is lawful.',
        'Legal consequences: whether a transaction will produce the legal consequences the party wants.',
        'Answering questions: guidance for a confused client, or an authoritative basis for other professionals who lack the competence to judge a legal point, such as an opinion on Indian law given to foreign counsel.',
        'Regulatory requirements: the law sometimes mandates the opinion of an outside legal expert.',
        'Compliance: assessing what a regulatory regime requires so that the querist can comply.',
        'Protective shield: an expert’s opinion used as evidence of lack of mens rea in later proceedings.',
        'Designed to mislead: promoters of unscrupulous schemes sometimes collect opinions from many experts and use the one that favours them.',
        'Contractual requirements: a commercial contract may require an expert’s opinion, such as issuer’s counsel’s opinion to investors on a sale of securities, or borrower’s counsel’s opinion to the lender under a loan agreement.',
        'Due diligence: the reason most often given for requesting opinion letters in business transactions.'
      ] },
      { type: 'p', text: 'The “designed to mislead” purpose is a warning, not a service. A professional must not render an opinion that he knows would mislead, or one built on factual assumptions he knows to be false; where the querist is shopping for a favourable view, the opinion should say plainly what the law is and set out the assumptions on which it rests, so that it cannot be quoted out of context.' },
      { type: 'example', text: 'A director facing a show-cause notice for a delayed filing obtains, before replying, an opinion that the delay arose from a bona fide reading of an ambiguous rule. The opinion does not change the law, but it is evidence that the director acted on professional advice: the protective-shield purpose.' }
    ]
  },
  {
    id: 'drafting-07-t03', title: 'Types of legal opinions',
    key: 'Opinions are of four kinds: advice on a transaction (part of due diligence, not a substitute for it), advice on law (reason up from the cases, not down from a preferred conclusion), opinions on facts (prospects depend on whose witnesses are believed), and advice on evidence; avoid over-certainty and give damages as a range.',
    body: [
      { type: 'list', items: [
        'Advice on a transaction: due diligence is the principal reason for opinion letters in business transactions. An opinion letter may be one component of a party’s due diligence, but it is not normally a substitute for the diligence performed by the recipient and its own counsel.',
        'Advice on law: the client wants to know how the law applies to a given situation. This needs in-depth knowledge and research.',
        'Opinion on facts: the opinion turns mainly on facts. The giver receives statements and documents and is asked whether, on that material, there are reasonable prospects of prosecuting or defending a claim.',
        'Advice on evidence: a special brief advising what evidence is needed and how it should be marshalled.'
      ] },
      { type: 'h', text: 'Reasoning on law' },
      { type: 'p', text: 'The proper method is to start with the cases and work through to a deduction about the principle that covers the situation. Quite often, however, one forms a value judgment about what the conclusion ought to be, from first principles and moral feeling, and then searches for authorities to support it. This top-down reasoning should be avoided, because it selects the authorities to fit the answer rather than letting the authorities produce it.' },
      { type: 'h', text: 'Opinions on facts' },
      { type: 'p', text: 'In a simple personal-injury case the law may be well settled; the real question is whether one’s witnesses will be believed. The difficulty is that one seldom knows what the other side’s witnesses will say, often knows little of the quality of one’s own witnesses and nothing of the opposition’s. The opinion giver must search the material supplied for what is relevant and then estimate the probabilities of success or failure.' },
      { type: 'h', text: 'Caution' },
      { type: 'list', items: [
        'When advising on fact or law, do not be too positive.',
        'On the quantum of damages one can never be sure, so give a range rather than a precise figure.',
        'Where the law is in a state of flux or doubtful, draw attention to it and explain why one cannot be more positive.'
      ] },
      { type: 'example', text: 'Asked what a client may recover for a breach of supply contract, an opinion giver writes: “On the material supplied, the client is likely to recover damages in the range of ₹18 lakh to ₹26 lakh. The lower figure assumes the court accepts only the invoiced loss; the higher includes the cost of substitute procurement, which depends on proof that the client mitigated reasonably.”' }
    ]
  },
  {
    id: 'drafting-07-t04', title: 'Quality of writing',
    key: 'An opinion exists to communicate advice, so it must be in plain, precise English without archaic legalese, planned into a logical structure, concise but never at the cost of completeness, with technical terms used only where they carry the exact meaning, and with the client’s questions reframed clearly.',
    body: [
      { type: 'p', text: 'The primary purpose of a legal opinion is to communicate advice to a lay or professional client. It must therefore be clear and in plain, understandable English. Every word should be chosen because it communicates precisely the advice the writer intends to convey.' },
      { type: 'list', items: [
        'Plain English: avoid archaic language and legalese. Plain English means saying what needs to be said in the clearest way and avoiding verbosity; it does not mean leaving out detail the advice requires.',
        'Technical terms: use them where they carry the precise meaning of the advice; do not shy away from them.',
        'Accuracy of language: perfect grammar, punctuation and precision are essential.',
        'Clarity: an opinion often has to sort a complicated set of facts into specific legal issues defined in legal terms. Clarity comes only from thorough planning and thought.',
        'Structure: a thorough plan produces a logical structure. Any opinion conveys a particular point, but that point will usually need to be broken into sections.',
        'Conciseness: once a point has been made, nothing more need be said. Conciseness is not brevity, and it never ranks above full, precise and accurate advice.'
      ] },
      { type: 'h', text: 'Framing the questions' },
      { type: 'p', text: 'Clients often approach the expert with an unclear question. When drafting the questions in the opinion, the expert must make them sensible, phrasing them so that they communicate the client’s real issues more clearly while still being recognisably the client’s questions.' },
      { type: 'example', text: 'A client writes: “Can the bank just take my flat because the company did not pay?” The opinion frames it as: “Question 1: Whether the bank may enforce the mortgage over the querist’s flat, given as security for the company’s term loan, under the SARFAESI Act, 2002 without first proceeding against the company. Question 2: Whether the querist, as guarantor, is personally liable for the shortfall, if any.” The client’s worry survives; the legal issues are now answerable.' }
    ]
  },
  {
    id: 'drafting-07-t05', title: 'Form of the opinion letter: coverage and introductory matters',
    key: 'No form is prescribed, but opinion letters customarily cover introductory matters, references to documents and assumptions, legal conclusions with qualifications, matters peculiar to the opinion, and the signature; the introduction gives title, date (the opinion speaks as of that date) and a clearly identified addressee, who alone may rely on it.',
    body: [
      { type: 'p', text: 'No law or rule prescribes the form of a legal opinion, but repeated use has given opinion letters a certain uniformity. In general an opinion covers:' },
      { type: 'list', items: [
        'Introductory matters: the date, the identity of the recipient, the role of the opinion giver and the purpose of the opinion.',
        'References: a general or specific recital of the documents and other factual and legal matters reviewed, sometimes with a statement of reliance on factual assumptions.',
        'Legal conclusions and qualifications: the conclusions expressed and any qualifications to them.',
        'Peculiar matters: matters special to the opinion, such as opinions of local counsel in other jurisdictions and specific limits on its use.',
        'Signature of the opinion giver.'
      ] },
      { type: 'p', text: 'Clients resist a high fee for a short opinion, and the expert’s work may not be obvious, so very short opinions are rare. The essential elements are set out in this and the following topics.' },
      { type: 'h', text: 'Introductory matters' },
      { type: 'list', items: [
        'Title: the document should be headed OPINION or ADVICE and carry the title of the case in the heading.',
        'Date: the opinion speaks as of the date on the letter and need not state an effective date separately. If a conclusion is reached as of an earlier date, the giver may say so.',
        'Addressee: the opinion is addressed to a specified party in an individual capacity, to a party representing a larger group, or to an identified class of persons. Customary practice is that the recipient is clearly identified.'
      ] },
      { type: 'h', text: 'Who may rely' },
      { type: 'p', text: 'Generally only the persons to whom the letter is addressed may rely on it, and no further limitation need be stated. As a matter of prudence many professionals add a closing sentence:' },
      { type: 'draft', title: 'Reliance limitation', lines: [
        "[[The opinions set forth herein are rendered solely for your use in connection with the above transaction and may not be relied upon, delivered to or quoted by any other person or for any other purpose without our prior written consent.]]"
      ] },
      { type: 'p', text: 'Sometimes an opinion is meant to be relied on by persons other than the addressee: an opinion to an underwriter on the validity of a share issue that the issuer’s transfer agent will also rely on, or a local counsel’s opinion on which the principal opinion giver relies. The letter then names specifically who, besides the addressee, may rely on it.' }
    ]
  },
  {
    id: 'drafting-07-t06', title: 'Introduction, framing the questions and definitions',
    key: 'The first paragraph sets out the salient facts and the questions; the expert must untangle a confused querist’s thinking into material questions that still resemble the originals and confirm them with the querist before proceeding; principal terms are defined, statutory terms used as in the statute and agreement terms adopted by reference.',
    body: [
      { type: 'p', text: 'The first paragraph introduces the opinion: it lays out the salient facts and what the expert has been asked to advise on. The questions must be set out clearly and unambiguously.' },
      { type: 'p', text: 'If the querist is confused, his questions will be equally confused. It is the expert’s duty to unravel that tangled thinking, identify the material issues on which the relief he wants depends, and frame them as questions. They must still resemble the original questions; otherwise the querist will feel he has not been answered.' },
      { type: 'p', text: 'Where the querist is unclear about the subject matter, the expert should, once the queries are framed from the briefing, check with the querist that they are correctly framed and proceed only after receiving his go-ahead. Otherwise, after delivery, the querist may say the questions were not framed according to his briefing. Such confused briefings are rare; most querists bring specific, precise questions.' },
      { type: 'h', text: 'Definitions' },
      { type: 'p', text: 'For brevity and clarity, define the principal terms. Where a term derives from statute, the opinion customarily uses the statutory term or gives an express definition. Terms defined in the underlying agreement are usually given the same meaning, either term by term or by reference:' },
      { type: 'draft', title: 'Definitions by reference', lines: [
        "[[The terms used in this opinion letter that are defined in the Agreement have the same definitions when used herein, unless otherwise defined herein.]]"
      ] },
      { type: 'example', text: 'A querist asks: “My partner left; can I keep the firm’s name and stop him using our client list?” After a call, the expert frames and e-mails the questions for confirmation: (1) whether the continuing partner may carry on business under the firm name after the retirement of a partner; (2) whether the retiring partner may be restrained from soliciting the firm’s clients, and for how long. The querist confirms both in writing before the opinion is drafted.' }
    ]
  },
  {
    id: 'drafting-07-t07', title: 'Stating the facts and the documents examined',
    key: 'Begin by setting out the facts supplied or presumed, never facts not supplied, and flag inferences as one’s own; the giver must have reviewed or assumed enough facts to support every conclusion, and either lists the documents examined (a long-form opinion, preferred by lenders and underwriters) or uses a general statement of examination.',
    body: [
      { type: 'p', text: 'The duty to exercise diligence in determining the factual and legal bases of an opinion is implicit in every opinion letter. The first rule is to begin by setting out the facts given, or presumed from the instructions.' },
      { type: 'list', items: [
        'Setting out the facts crystallises them in the giver’s mind, shows gaps on which further instructions or assumptions are needed and, where facts are in issue, points to areas needing attention.',
        'A fact not supplied should not be included. Any inference or presumption drawn from the facts must be included and stated to be the giver’s own.',
        'Facts should be stated so that they bring out the material that will answer the questions, whether yes or no.',
        'If the conclusion proves wrong because the facts were wrong, the fault lies with the client who supplied them, and the recital shows it.'
      ] },
      { type: 'p', text: 'The giver must be satisfied that he has reviewed or assumed, expressly or implicitly, sufficient facts to support each conclusion. In business transactions, most opinions can be supported by examining documents (originals, or copies identified to the giver’s satisfaction) or certificates of public officials or of the company’s officers on factual matters.' },
      { type: 'h', text: 'Long form or general statement' },
      { type: 'p', text: 'Some givers list in detail the documents and certificates examined, with either a statement that they made such further legal and factual investigation as they considered necessary, or a disclaimer that they made no other examination. Others prefer a general statement:' },
      { type: 'draft', title: 'General statement of documents examined', lines: [
        "[[We have been furnished with and have examined originals or copies, certified or otherwise identified to our satisfaction, of all such records of the Company, agreements and other instruments, certificates of officers and representatives of the Company, certificates of public officials and other documents as we have considered necessary to provide a basis for the opinions hereinafter expressed. We have not independently established the facts stated therein.]]"
      ] },
      { type: 'p', text: 'The choice is sometimes dictated by the recipient: lending institutions and securities underwriters often want the long-form letter with a list, for comfort that the giver reviewed those documents. Otherwise it is the giver’s preference. If the giver means to limit the opinion to the listed documents, the letter must say so expressly.' }
    ]
  },
  {
    id: 'drafting-07-t08', title: 'Certificates and documentary assumptions',
    key: 'Opinions on incorporation, existence and good standing rest on certificates of public officials of reasonably recent date; officers’ certificates verify documents (e.g. a secretary’s certificate of the articles and resolutions) or certify facts not readily verifiable; and the giver customarily assumes genuine signatures, conforming copies and authentic public certificates.',
    body: [
      { type: 'h', text: 'Certificates of public officials' },
      { type: 'p', text: 'Opinions usually include conclusions on the corporate nature and existence of the company, its capacity to do business and its standing in other jurisdictions. These customarily rest on certificates of public officials. The principal one is the certified copy of the incorporation document with amendments, which is conclusive evidence of formation and prima facie evidence of existence for all purposes.' },
      { type: 'p', text: 'Other certificates may be needed from government agencies; in a loan secured by a mortgage of immovable property, for instance, certificates of title to the property. Many agencies publish such information online, and it can be relied on as current only to the extent the agency specifies. Because public certificates bear a date before the opinion is delivered, the giver must decide what further verification, if any, is needed. Customary practice does not require every certificate to be updated; recipients accept opinions based partly on certificates of reasonably recent date.' },
      { type: 'h', text: 'Officers’ certificates' },
      { type: 'list', items: [
        'Certificates verifying the authenticity of documents: for example, a certificate of the company secretary that the attached copies of the Articles, bye-laws and minutes or resolutions relating to the transaction are true copies.',
        'Certificates of factual matters that the giver cannot verify, or can verify only at considerable cost: for example, where the giver opines that the transaction will not breach any loan agreement of the client, he can review loan agreements but needs an officers’ certificate identifying which agreements the client is party to.'
      ] },
      { type: 'p', text: 'The giver must use his own judgment on when, and how far, reliance on factual matters in certificates is justified, and which matters should reasonably be supported by an officers’ certificate.' },
      { type: 'h', text: 'Documentary assumptions' },
      { type: 'p', text: 'Opinion givers customarily assume that signatures are genuine, that copies conform to the originals and that the documents bind the other parties. By customary usage these assumptions are implicit, but they are often stated:' },
      { type: 'draft', title: 'Documentary assumptions', lines: [
        "[[In rendering this opinion, we have assumed the authenticity of all documents submitted to us as originals; the conformity to originals of all documents submitted to us as copies; and the accuracy, completeness and authenticity of all certificates of public officers.]]"
      ] },
      { type: 'example', text: 'In an Indian loan transaction, counsel opines that the borrower is a company duly incorporated and validly existing, relying on its certificate of incorporation and a master-data printout from the MCA portal dated three days earlier, and that the borrowing is duly authorised, relying on a certificate of the Company Secretary attaching the Board resolution under section 179(3) and the members’ special resolution under section 180(1)(c).' }
    ]
  },
  {
    id: 'drafting-07-t09', title: 'Research: statutes and case law',
    key: 'After the facts comes the analysis: set out the applicable provisions (checking they are in force), then the binding precedents with full citations in order of importance, apply each authority back to the facts, never cite an overruled judgment, and confine a transaction opinion to law a diligent lawyer would recognise as applicable.',
    body: [
      { type: 'p', text: 'Once the facts are set out, the giver begins the analysis on which the opinion depends. There is no need to set out basic principles the recipient knows. Otherwise, authorities should be cited for propositions of law, with full citations.' },
      { type: 'list', items: [
        'Prioritise the authorities in order of importance to the point.',
        'If a case is central to the reasoning, set out fully the basis on which it was decided. A direct quotation may be appropriate, though paraphrasing its effect usually suffices.',
        'Always relate the case back to the facts in the opinion.',
        'Cite the most authoritative case on the point. There is no point citing a High Court judgment overruled by the Supreme Court.'
      ] },
      { type: 'p', text: 'An easy method is to set out first the law and the provisions applicable, then summarise the binding precedents (judgments of the Supreme Court and of the High Court with jurisdiction over the subject matter) with full citations. If the extracts are chosen precisely enough, the opinion almost writes itself from them.' },
      { type: 'h', text: 'Statutes' },
      { type: 'p', text: 'The same applies to statute. If a provision deals directly with the subject, state it clearly and explain its effect fully. Check that every provision cited is in force on the date of the opinion: amendments, substitutions, new codes and notifications that bring provisions into force must all be checked.' },
      { type: 'p', text: 'In business transactions, an opinion letter covers only the law that a lawyer exercising customary professional diligence would reasonably be expected to recognise as applicable to the client, the transaction or the agreement.' },
      { type: 'example', text: 'An opinion on unilateral appointment of arbitrators that relied only on a 2016 High Court judgment upholding such a clause would be defective: the Supreme Court later held otherwise in TRF Ltd. (2017) and Perkins Eastman (2019), and a Constitution Bench addressed the issue in CORE v. ECI-SPIC-SMO-MCML (2024). The most authoritative and latest decision must lead.' }
    ]
  },
  {
    id: 'drafting-07-t10', title: 'Expressing the opinion and its qualifications',
    key: 'Build a legal framework into which the facts slot (e.g. duty, breach, causation and damages in negligence), open with “Based on the foregoing and upon such further investigation as we have considered necessary, it is our opinion that”, answer each question shortly with cross-references to numbered paragraphs, and confine qualifications to the opinion they affect or set them out separately.',
    body: [
      { type: 'p', text: 'Once the facts are organised, a legal framework must be constructed into which they slot logically. A personal-injury opinion, for example, rests on negligence and is structured around duty, breach, damages, causation, foreseeability and contributory negligence. In such an opinion, the level of damages the client can expect to receive or pay is at the forefront of the client’s mind and must be assessed.' },
      { type: 'p', text: 'The substantive portion usually begins with an introductory statement referring to the matters relied on, phrased so as not to limit the giver’s investigation to those matters:' },
      { type: 'draft', title: 'Operative introduction', lines: [
        "[[Based on the foregoing and upon such further investigation as we have considered necessary, it is our opinion that:]]"
      ] },
      { type: 'p', text: 'The opinion may be a summary of conclusions or, where discrete questions were asked, precise answers to each. If the argument has been properly conducted, the answers may well be monosyllabic: “Yes”, “No” or “Does not arise”. Where that is not possible, keep the answers short and to the point. To “Is the transaction a valid mortgage?” the answer may be “Yes” or “No”, followed by “in view of paragraphs … of the facts and paragraphs … of the analysis”. To “Why is this not a valid mortgage?” the giver must explain, still by reference to the analysis.' },
      { type: 'h', text: 'Qualifications' },
      { type: 'p', text: 'Opinions are frequently qualified by assumptions or exceptions, or as to scope, particularly in specialised areas of law. A short qualification that affects only one opinion is usually placed within its operative words: “subject to …” or “except …”. A long one, or one that affects several opinions, is set out separately, introduced by phrases such as:' },
      { type: 'list', items: [
        '“Our opinion in paragraph … is subject to …”',
        '“We express no opinion on the effect of …”',
        '“In rendering our opinion in paragraph … we have assumed that …”'
      ] },
      { type: 'p', text: 'Number every paragraph. Cross-references then replace repetition, and the answers can point precisely to the facts and analysis on which they rest.' }
    ]
  },
  {
    id: 'drafting-07-t11', title: 'Special matters, signature and disclaimers',
    key: 'For foreign law the principal giver relies expressly on local counsel (and is then responsible only for choosing them with reasonable care, unless he “concurs”), a non-specialist refers specialised points to special counsel, the letter is signed in the firm’s name, and disclaimers tie the opinion to the law and the documents as at its date.',
    body: [
      { type: 'h', text: 'Foreign law and local counsel' },
      { type: 'p', text: 'The principal opinion giver in a business transaction usually covers the laws of the State and applicable Central laws, and states that limitation. If asked to opine on the law of another country, the giver would likely be held to the standard of a lawyer competent in that jurisdiction, unless the opinion describes the limited nature of the review, so in most cases he obtains the opinion of local counsel. Opining on foreign law exposes the giver to liability for a negligent interpretation of it.' },
      { type: 'p', text: 'Where the principal giver opines on the same matters as the local lawyer, he customarily states his reliance rather than restating the local opinion:' },
      { type: 'draft', title: 'Reliance on local counsel', lines: [
        "[[In rendering the opinions expressed in paragraphs {{ }} and {{ }}, we have relied [solely] on the opinion of {{local counsel}}, in so far as such opinions relate to the laws of {{jurisdiction}}, and we have made no independent examination of the laws of that jurisdiction.]]"
      ] },
      { type: 'list', items: [
        'With express reliance, the principal giver’s sole responsibility is reasonable care in selecting local counsel (if he selected them). He need not verify the foreign law.',
        'If he states that he “concurs” with local counsel’s opinion, or that it is satisfactory in substance, he assumes a broader responsibility to examine the foreign statute and case law.',
        'The preferred modern practice is for local counsel to address its letter directly to the recipient of the principal opinion, and for the principal giver not to opine on that subject at all.'
      ] },
      { type: 'h', text: 'Special counsel' },
      { type: 'p', text: 'The same considerations apply to special counsel. A lawyer without expertise in a specialised matter should not opine on it but refer it to a qualified specialist. The principal giver normally does not opine on the same matters as the specialist, even in reliance on him, because the specialist was engaged precisely because the principal lacked the expertise.' },
      { type: 'h', text: 'Signature' },
      { type: 'p', text: 'Most firms sign the opinion letter manually in the firm’s name. Some use forms such as “XY&Z, by A, a partner” or “A on behalf of XY&Z”.' },
      { type: 'h', text: 'Disclaimers' },
      { type: 'p', text: 'Disclaimers can protect the giver from a malpractice claim if the opinion proves wrong. They state that the opinion is based on the law as at the date of drafting and on the documents and facts provided, which may be listed.' },
      { type: 'draft', title: 'Standard disclaimer', lines: [
        "[[Disclaimer: The opinions expressed herein are given to you solely for your use and may not be relied upon by any other person or entity or for any purpose whatsoever without our prior written consent. The opinions herein are provided as legal opinions only, and not as representations of fact. The opinions expressed herein are as of the date of this letter and we have no obligation to update these opinions for any period following the date of this letter.]]"
      ] }
    ]
  },
  {
    id: 'drafting-07-t12', title: 'Where givers and recipients disagree',
    key: 'Friction arises over cost, scope, factual matters, legal uncertainty and “negative assurance”: a giver may refuse open-ended opinions that seek insurance rather than assurance, should decline to confirm facts or predict litigation, must qualify or give a “reasoned” opinion on uncertain law, must never mislead or stray beyond competence, and should qualify an urgent opinion rather than give one by telephone.',
    body: [
      { type: 'p', text: 'Differences between opinion givers and recipients generally arise over: (1) the time and expense of opining on a matter peripheral to the recipient’s concerns; (2) the appropriate scope of an opinion; (3) whether it will cover essentially factual matters; (4) whether it will cover matters of recognised legal uncertainty; and (5) requests for “comfort opinions”, more properly called negative assurances.' },
      { type: 'list', items: [
        'Cost-effectiveness: givers are held to standards of skill and care and must not mislead recipients about the scope and depth of their investigation, so even a straightforward opinion is costly. The giver weighs the cost of the opinion against its benefit to the client.',
        'Inappropriate scope: some requests are beyond the giver’s competence or not cost-justified, typically open-ended ones such as that the client is qualified to do business in every jurisdiction where it needs to be, that it is not in material violation of any Central, State or local law, or that it is not in material violation of any contract. Such requests seek legal insurance rather than legal assurance, and the giver may refuse them.',
        'Confirmations of fact and negative assurance: the letter must distinguish clearly between opinions on law and factual confirmations. Givers generally decline to confirm purely factual matters, which the parties are better placed to verify, and should not be asked to state a lack of knowledge of facts or to predict the outcome of pending or threatened litigation.',
        'Legal uncertainty: an unqualified opinion must not be given on a significantly uncertain issue. Uncertainty confined to one opinion is usually met by a qualification. Where the parties disagree about the uncertainty, a compromise is a “reasoned” opinion that discusses the statutes and cases, often states that the matter is “not free from doubt”, and predicts the likely judicial outcome. Such opinions take much more time, and the giver should discuss the uncertainty with the client first, because it may affect the form or viability of the transaction.',
        'Misleading opinions and competence: a professional must not render an opinion he knows would mislead, or rely on assumptions he knows are false or unreasonable to rely on, and should not be asked to opine outside his competence, for example on financial statement analysis or valuation. Where an opinion is appropriate but beyond his competence, he should associate a competent professional.',
        'Time: when an urgent opinion leaves no time for the research one would wish, qualify it with a disclaimer. Never give a half-thought opinion over the telephone with written advice promised later: if it is wrong and the client acted on it, there is no defence to a damages claim, and the wish to make the final opinion match the interim one destroys objectivity.'
      ] },
      { type: 'example', text: 'Mr. A asks for an opinion today that he will use in a return to be filed tomorrow. The urgency does not dilute the duty: proper due diligence must be done before any opinion is given, and if the time available does not allow full research, the written opinion must say so in a qualification.' }
    ]
  },
  {
    id: 'drafting-07-t13', title: 'Standards of care for opinion givers',
    key: 'An opinion giver must show the skill, prudence and diligence of an ordinarily skilled professional and accept only work within his competence; he does not guarantee his opinions but must know elementary principles and find what standard research reveals; he is liable for fraudulent or knowingly misleading opinions, even to non-clients, and must not breach client confidences in opining to non-clients.',
    body: [
      { type: 'list', items: [
        'Generally: a professional is expected to be well informed and to exercise the skill, prudence and diligence that professionals of ordinary skill and capacity commonly possess and exercise in the tasks they undertake. Where a matter falls within a recognised specialty, such as tax or securities law, accept the assignment only if it is within one’s competence.',
        'Customary practice: an advocate does not ordinarily guarantee the soundness of his opinions and is not liable for every mistake. He is expected, however, to know the plain and elementary principles commonly known to well-informed advocates, and to discover rules that, though not commonly known, can readily be found by standard research.',
        'Diligence: givers should spend the time needed to interpret and apply the relevant legal principles, ascertain the underlying facts (by appropriate inquiry and officers’ certificates), and identify areas of significant uncertainty. Sometimes research into particular principles or investigation of the facts will be needed.',
        'Fraudulent or misleading opinions: a giver may be liable for an opinion amounting to fraudulent misrepresentation, and owes non-clients a duty to refrain from it. Regardless of compliance with other standards, and even if an opinion is technically correct, he should not render an opinion he recognises would mislead the recipient.',
        'Ethics towards non-clients: rendering an opinion to a non-client may conflict with the duty to keep the client’s confidences; in such a case the professional should decline to give the opinion.'
      ] },
      { type: 'example', text: 'A borrower’s counsel is asked to give the lender an opinion that the borrower has no pending litigation affecting the security. Counsel knows, from privileged discussions with the borrower, of a threatened claim not yet filed. He cannot disclose the confidence, and he cannot give an opinion that would mislead the lender; he should decline that part of the opinion, rather than give a technically correct but misleading statement.' }
    ]
  },
  {
    id: 'drafting-07-t14', title: 'CSAS-3: forming an opinion (materiality, precedence, third-party reports)',
    key: 'The Company Secretaries Auditing Standard CSAS-3 governs how an auditor forms and expresses an opinion: consider materiality and follow the principles of completeness, objectivity, timeliness and a contradictory process; follow accepted precedence and practice; and when relying on a third-party report, disclose its use and source, consider its findings and test it if necessary.',
    body: [
      { type: 'p', text: 'The Company Secretaries Auditing Standard on forming of opinion (CSAS-3) applies to an auditor undertaking an audit under any statute. It deals with the basis and manner in which the auditor forms an opinion on the subject matter of the audit. Its objective is to enable the auditor to lay down the basis and manner of evaluating the conclusions drawn from the audit evidence and to express the opinion in a written report. The process runs in six steps.' },
      { type: 'h', text: 'Step 1: Materiality' },
      { type: 'p', text: 'The auditor shall consider materiality while forming his opinion and shall adhere to:' },
      { type: 'list', items: [
        'The principle of completeness: consider all relevant audit evidence before issuing a report.',
        'The principle of objectivity: apply professional judgment and scepticism so that reports are factually correct and findings are presented relevantly and appropriately.',
        'The principle of timeliness: prepare the report in due time.',
        'The principle of a contradictory process: check the accuracy of facts and incorporate the responses of the persons concerned.'
      ] },
      { type: 'p', text: 'The auditor may consider judgments, clarifications, opinions and conflicting interpretations while framing the opinion, to the best of his professional acumen.' },
      { type: 'h', text: 'Step 2: Precedence and practices' },
      { type: 'p', text: 'The auditor shall adhere to generally accepted precedence and practices on forming an opinion, as available from the history of audits of that kind.' },
      { type: 'h', text: 'Step 3: Third-party report or opinion' },
      { type: 'list', items: [
        'Indicate that a third-party report or opinion was used, and record the circumstances that made it necessary.',
        'Indicate whether the third-party report or opinion was provided by the auditee.',
        'Consider the important findings and observations of the third party.',
        'Where necessary and feasible, carry out a supplemental test to check the veracity of the third-party report or opinion.'
      ] },
      { type: 'example', text: 'In a secretarial audit, the auditee hands over a law firm’s opinion that a related-party transaction was at arm’s length. The auditor’s report records that he used a third-party opinion, that the auditee provided it, and why it was needed; he considers its findings and, since it is feasible, checks the pricing against two comparable invoices before relying on it.' }
    ]
  },
  {
    id: 'drafting-07-t15', title: 'CSAS-3: form of opinion, limitation, responsibility and the report',
    key: 'The auditor gives an unmodified opinion on due compliance and records free from misstatement, otherwise a modified opinion (in italics or bold); if a scope limitation is not removed and evidence cannot be obtained, he modifies the opinion where the effects could be non-material and disclaims where they could be material; the report states the auditor’s responsibility and inherent limitations and carries a prescribed signature block.',
    body: [
      { type: 'h', text: 'Step 4: Form of the opinion' },
      { type: 'p', text: 'Unmodified opinion: given when, on the audit evidence, the auditor concludes that (a) there is due compliance with the applicable laws in terms of timelines and process, and (b) the records relevant to the audit, verified by him as a whole, are free from misstatement and maintained according to the applicable laws.' },
      { type: 'p', text: 'Modified opinion: given when the auditor concludes that, on the evidence, there is non-compliance in timelines or process; or the records as a whole are not free from misstatement or not maintained according to law; or he cannot obtain sufficient and appropriate evidence to conclude on compliance, or on the records. Whenever the auditor modifies or disclaims an opinion, its text must be in italics or bold.' },
      { type: 'h', text: 'Limitation on scope' },
      { type: 'list', items: [
        'If, after the engagement is accepted, the appointing authority imposes a limitation likely to lead to a modified opinion or a disclaimer, the auditor shall ask it to remove the limitation.',
        'If it refuses or fails, the auditor communicates the matter to management and considers whether alternative procedures can yield sufficient and appropriate evidence.',
        'If evidence still cannot be obtained: where the possible effects could be non-material, the auditor modifies the opinion; where they could be material, he expresses a disclaimer of opinion.'
      ] },
      { type: 'h', text: 'Step 5: Auditor’s responsibility' },
      { type: 'p', text: 'The report must have a section headed “Auditor’s Responsibility” stating that his responsibility is to express an opinion on compliance with the applicable laws and maintenance of records based on the audit; that the audit was conducted according to the applicable Standards, which require compliance with statutory and regulatory requirements and planning and performance to obtain reasonable assurance; and that, because of the inherent limitations of an audit, including internal, financial and operating controls, there is an unavoidable risk that some misstatements or material non-compliances may not be detected, even when the audit is properly planned and performed.' },
      { type: 'h', text: 'Step 6: Format of the report' },
      { type: 'list', items: [
        'Addressed to the appointing authority, unless the engagement letter or the law provides otherwise.',
        'Detailed enough to serve its purpose; prescribed formats followed; information that does not fit in the paragraphs given in annexures.',
        'Signature block: name of the audit firm and its registration number (if any), name of the auditor, certificate of practice number, and membership number stating associate or fellow.',
        'Date and place of signing clearly stated; if signed by two persons on different dates or at different places, that too is stated.'
      ] }
    ]
  },
  {
    id: 'drafting-07-t16', title: 'Specimen opinion: unilateral appointment of a sole arbitrator',
    key: 'A one-party appointment of a sole arbitrator is open to challenge for justifiable doubts as to independence and impartiality (s.12(3)); under TRF and Perkins Eastman a person ineligible to arbitrate cannot appoint, and a party with an interest cannot unilaterally appoint, the sole arbitrator; the ineligibility can be waived only by an express written agreement after the dispute arises.',
    body: [
      { type: 'p', text: 'The module’s first sample shows the structure: heading, date, addressee, the question framed from the reference, numbered paragraphs moving from statute to precedent to conclusion, a disclaimer and the sign-off. Focus on the structure; the law in the module’s sample has been brought up to date below.' },
      { type: 'draft', title: 'Opinion: appointment of a sole arbitrator by one party', lines: [
        "^OPINION",
        ">Date: {{date}}",
        "To,",
        "{{Name and address of the querist}}",
        "[[On the basis of the reference received from {{querist}}, the following question has been framed for legal opinion:]]",
        "Question: [[Is the appointment of a person as sole arbitrator by one party barred in law, even if the arbitration agreement between the parties provides for it?]]",
        "~1. [[The Arbitration and Conciliation Act, 1996 does not in terms bar one party from appointing a sole arbitrator. It places fetters on such appointments, which the Supreme Court and the High Courts have elaborated in a number of judgments.]]",
        "~2. Section 12(3) of the Act provides that an arbitrator may be challenged only if (a) circumstances exist that give rise to justifiable doubts as to his independence or impartiality, or (b) he does not possess the qualifications agreed to by the parties.",
        "~3. [[Appointment of a sole arbitrator by one party alone gives rise to justifiable doubts as to the arbitrator’s independence and impartiality. The other party may challenge the appointment, and it is likely to be set aside.]]",
        "~4. [[In TRF Ltd. v. Energo Engineering Projects Ltd., (2017) 8 SCC 377, the Supreme Court held that a person who is ineligible under section 12(5) to act as arbitrator cannot nominate another as arbitrator. In Perkins Eastman Architects DPC v. HSCC (India) Ltd., 2019 SCC OnLine SC 1517, it held that a party to the agreement can neither appoint itself nor unilaterally appoint any other person as sole arbitrator. In both cases the clause allowed only an officer of a specified rank, or his nominee, to act as sole arbitrator.]]",
        "~5. [[The reason is that a person with an interest in the dispute or its outcome must not only be ineligible to act as arbitrator but also ineligible to appoint one; where only one party may appoint the sole arbitrator, its choice will always carry an element of exclusivity in charting the course of the dispute resolution. A Constitution Bench in Central Organisation for Railway Electrification v. ECI-SPIC-SMO-MCML (JV), decided on 8 November 2024, affirmed that a clause allowing one party to unilaterally appoint a sole arbitrator offends the principle of equal treatment of parties.]]",
        "~6. [[If the arbitration clause provides for appointment of the sole arbitrator by one party, the appointment should be made with the consent of the other party. Under the proviso to section 12(5), the parties may waive the ineligibility only by an express agreement in writing after the dispute has arisen; mere participation or failure to object is not such a waiver (Bharat Broadband Network Ltd. v. United Telecoms Ltd., (2019) 5 SCC 755). In any case, the appointment must not be made by a person who is himself disentitled to act as arbitrator under the Act.]]",
        "[[Disclaimer: The opinions expressed herein are given to you solely for your use and may not be relied upon by any other person or entity or for any purpose whatsoever without our prior written consent. The opinions herein are provided as legal opinions only, and not as representations of fact. The opinions expressed herein are as of the date of this letter and we have no obligation to update these opinions for any period following the date of this letter.]]",
        "I advise accordingly.",
        "Sincerely yours,",
        ">{{Name}}",
        ">{{Signature}}"
      ] },
      { type: 'p', text: 'Correction to the module’s sample: it says that if the other party does not object to a one-sided appointment, this is a waiver and the appointment is valid. That is not the law for an ineligible arbitrator: section 12(5) requires an express written agreement made after the dispute arises, and the Supreme Court in Bharat Broadband held that conduct alone does not satisfy it. The paragraph above states the corrected position.' },
      { type: 'caselaw', text: 'TRF Ltd. v. Energo Engineering Projects Ltd., (2017) 8 SCC 377: a person who is himself ineligible to be an arbitrator under section 12(5) cannot nominate another person as arbitrator.', ref: 'cl-01' },
      { type: 'caselaw', text: 'Perkins Eastman Architects DPC v. HSCC (India) Ltd., 2019 SCC OnLine SC 1517: a party to the arbitration agreement can neither appoint itself nor unilaterally appoint any other person as sole arbitrator.', ref: 'cl-02' }
    ]
  },
  {
    id: 'drafting-07-t17', title: 'Case study: attachment of a former director’s bank account under the CGST Act',
    key: 'Provisional attachment under s.83 CGST Act is a draconian power, available during specified proceedings to protect revenue and lapsing after one year; following Roshni Sana Jaiswal (Delhi HC), it cannot reach the bank account of a person other than the taxable person without material linking that person to the fake invoices.',
    body: [
      { type: 'casestudy', text: 'Mr. X was a director of CSCM Private Ltd. from 2006 to 2008 and holds about 25.66% of its equity. GST authorities investigating the company under section 67 for availing input tax credit on fake invoices attached his bank accounts. He says that since 2008 he has only been a mentor and adviser, and received ₹18 lakh in 2019-20 for “strategic guidance”. He asks for an opinion.', ref: 'cs-01' },
      { type: 'draft', title: 'Opinion: attachment of a director’s bank account', lines: [
        "^OPINION",
        ">Date: {{date}}",
        "To,",
        "Mr. X",
        "{{Address}}",
        "[[On the basis of the reference received from Mr. X, the following question has been framed for legal opinion:]]",
        "Question: [[Whether the attachment of the bank accounts of a director (or former director) is sustainable merely on the ground of an allegation against the company.]]",
        "Facts",
        "~1. [[Mr. X was a director of CSCM Private Ltd. (the “Company”) between 2006 and 2008 and holds about 25.66% of its equity shares. Since 2008 he has acted as a mentor and adviser, and received ₹18 lakh from the Company in 2019-20 for strategic guidance.]]",
        "~2. [[The Commissioner of Central Tax has started an investigation under section 67 of the Central Goods and Services Tax Act, 2017 against the Company for availing input tax credit on fake or ineligible invoices, and has provisionally attached Mr. X’s bank accounts.]]",
        "Law",
        "~3. Section 83(1) of the Act provides that where, during the pendency of proceedings under section 62, 63, 64, 67, 73 or 74, the Commissioner is of the opinion that it is necessary to protect the interest of the Government revenue, he may by order in writing provisionally attach any property, including a bank account, belonging to the taxable person in the prescribed manner. Under section 83(2), every such attachment ceases to have effect on the expiry of one year from the date of the order.",
        "~4. [[In Roshni Sana Jaiswal v. Commissioner of Central Taxes GST Delhi (East), W.P.(C) No. 2348 of 2021, the Delhi High Court held that, even assuming proceedings under section 67 were pending against the taxable person, nothing on record showed material linking the petitioner, who had received ₹1.50 crore as mentor and adviser, to the purported fake invoices. Provisional attachment of her bank accounts, a draconian step, was unsustainable: in its zeal to protect revenue, the department cannot attach any and every property, including bank accounts, of persons other than the taxable person.]]",
        "Analysis",
        "~5. [[Mr. X is not the taxable person. His position, a shareholder and paid adviser who ceased to be a director in 2008, is materially the same as the petitioner’s in Roshni Sana Jaiswal. Unless the department has material linking him to the fake invoices, the attachment of his bank accounts is open to challenge.]]",
        "~6. [[Since 1 January 2022, section 83 also extends to a person specified in section 122(1A), that is, a person who retains the benefit of, and at whose instance, a transaction involving fake invoices or wrongful credit is conducted. The department would therefore have to show material bringing Mr. X within section 122(1A); a bare allegation against the Company does not do so.]]",
        "Opinion",
        "~7. [[No. On the facts stated, the attachment of Mr. X’s bank accounts merely on the ground of allegations against the Company is not sustainable, and may be challenged by a representation under rule 159(5) of the CGST Rules, 2017 and, if necessary, by a writ petition before the High Court.]]",
        "[[Disclaimer: The opinions expressed herein are given to you solely for your use and may not be relied upon by any other person or entity or for any purpose whatsoever without our prior written consent. The opinions herein are provided as legal opinions only, and not as representations of fact. The opinions expressed herein are as of the date of this letter and we have no obligation to update these opinions for any period following the date of this letter.]]",
        "I advise accordingly.",
        "Sincerely yours,",
        ">{{Name}}",
        ">{{Signature}}"
      ] },
      { type: 'caselaw', text: 'Roshni Sana Jaiswal v. Commissioner of Central Taxes GST Delhi (East) (Delhi HC, 2021): without material linking a person other than the taxable person to the fake invoices, provisional attachment of her bank accounts under section 83 was unsustainable.', ref: 'cl-03' },
      { type: 'p', text: 'Updates to the module’s sample: paragraph 6 adds the 2022 amendment to section 83, and paragraph 7 names the remedies. The module’s sample also mixes “he” and “she” for Mr. X; it is normalised here.' }
    ]
  },
  {
    id: 'drafting-07-t18', title: 'Case study: why factories resist a brand-funded “living wage allowance”',
    key: 'Factories resist an extra allowance, even when the brand funds it, because it may raise their PF, ESI, gratuity and bonus costs; each statute defines wages differently, so the allowance can be structured (e.g. paid at intervals over two months for ESI), but after Vivekananda Vidyamandir any payment made universally to all workers is “basic wages” for PF.',
    body: [
      { type: 'casestudy', text: 'A foreign garment brand that subscribes to a “living wage” wants its Indian supplier factories to pay workers an extra allowance above minimum wages. The brand will fund the full amount but wants all of it to reach the workers. The factories hesitate. The brand asks why, and how to proceed.', ref: 'cs-02' },
      { type: 'p', text: 'The opinion shows how to answer a commercial “why” question with law: name the hidden cost, then test it statute by statute against each definition of wages.' },
      { type: 'draft', title: 'Opinion: living wage allowance (summary of the reasoning)', lines: [
        "^OPINION",
        ">Date: {{date}}",
        "Dear {{name}},",
        "[[On the basis of the reference received from {{brand}}, the following question has been framed for legal opinion:]]",
        "Question: [[What could be the reason for the factories’ reluctance to pay the “living wage allowance” to their workers when the Querist will pay that amount to them?]]",
        "~1. [[The reluctance stems from the increase in the factories’ own financial liability, which the Querist did not factor into its allocation.]]",
        "~2. [[The employer’s burden can increase in at least four ways: (a) its contribution to the Provident Fund, currently 12% of basic wages, dearness allowance and retaining allowance; (b) its contribution to ESI, currently 3.25% of wages; (c) gratuity, based on last drawn wages; and (d) bonus, a percentage of annual salary or wage.]]",
        "~3. [[Unless the employer is willing to bear the extra cost, the Brand must keep the employer’s contributions unchanged. This is complicated because each statute defines wages differently. In States levying professional tax, the payment should also be structured so that workers are not brought within it.]]",
        "~4. Provident Fund: [[under section 6 of the EPF and MP Act, 1952, contributions are a percentage of basic wages, dearness allowance (including the cash value of any food concession) and retaining allowance. Section 2(b) excludes from basic wages the cash value of food concessions, dearness allowance, house rent allowance, overtime allowance, bonus, commission or any other similar allowance, and presents from the employer.]]",
        "~5. ESI: [[section 2(22) of the ESI Act defines wages widely but includes additional remuneration only if paid at intervals not exceeding two months. An allowance paid quarterly would fall outside wages, and no ESI contribution would be payable on it.]]",
        "~6. Gratuity: [[under section 4(2) of the Payment of Gratuity Act, 1972, gratuity is fifteen days’ wages for every completed year of service. Section 2(s) includes dearness allowance but excludes bonus, commission, house rent allowance, overtime and any other allowance, so a separate allowance would not raise gratuity.]]",
        "~7. Bonus: [[the minimum bonus is 8.33% of salary or wage or ₹100, whichever is higher. Section 2(21) of the Payment of Bonus Act, 1965 excludes any other allowance, amenities, travelling concession, bonus, PF contributions, retirement benefits and commission, so the allowance would not raise bonus.]]",
        "~8–10. [[The difficulty is the Provident Fund. Employers had paid workers a range of allowances (canteen, leave, dress and so on) outside basic wages. In Regional Provident Fund Commissioner (II), West Bengal v. Vivekananda Vidyamandir (2019), the Supreme Court held that wages universally, necessarily and ordinarily paid to all employees across the board are basic wages, while payments available only to those who avail an opportunity more than others (overtime, leave encashment) are not.]]",
        "~11–12. [[Since that ruling, factories expect that a living wage allowance paid across the board will be treated as basic wages and raise PF contributions. It may be possible to pay it non-universally, for instance only to workers on the Brand’s production, or ex gratia, but if the PF authorities treat it as basic wages the employer must pay both shares of contribution with interest and damages, or litigate. Either course costs the employer money, which explains its reluctance; the Brand should fund or indemnify the resulting PF cost.]]",
        "[[Disclaimer: The opinions expressed herein are given to you solely for your use and may not be relied upon by any other person or entity or for any purpose whatsoever without our prior written consent. The opinions herein are provided as legal opinions only, and not as representations of fact. The opinions expressed herein are as of the date of this letter and we have no obligation to update these opinions for any period following the date of this letter.]]",
        "I advise accordingly.",
        "Sincerely yours,",
        ">{{Name}}",
        ">{{Signature}}"
      ] },
      { type: 'caselaw', text: 'Regional Provident Fund Commissioner (II), West Bengal v. Vivekananda Vidyamandir (SC, 2019): allowances paid universally, necessarily and ordinarily to all employees form part of basic wages for PF contributions.', ref: 'cl-04' },
      { type: 'p', text: 'Note for current law: the four Labour Codes, in force from 21 November 2025, replace these Acts with a single definition of “wages” under which excluded allowances above 50% of total remuneration are added back. An opinion given today would apply the Code on Social Security, 2020; the reasoning method (test each payment against the definition that drives each contribution) is unchanged. The module, written under the old Acts, puts the statutory PF rate at 10% with a power to raise it to 12%; 12% applies to most establishments.' }
    ]
  }
];
LEARN.drafting['drafting-07'].cases = {
  'cl-01': { title: 'TRF Ltd. v. Energo Engineering Projects Ltd.', citation: '(2017) 8 SCC 377', text: 'The arbitration clause provided that disputes would be referred to the sole arbitration of the buyer’s Managing Director or his nominee. After the 2015 amendment, the Managing Director became ineligible to act as arbitrator under section 12(5) read with the Seventh Schedule, but he nominated a retired judge.\n\nThe Supreme Court held that once the Managing Director was statutorily ineligible to act as arbitrator, he could not nominate another person as arbitrator. What cannot be done directly cannot be done indirectly; the nomination was void.\n\nPrinciple: a person disqualified from being an arbitrator is equally disqualified from appointing one.\n\nDrafting lesson: a clause naming an officer of one party as arbitrator, or his nominee, is unsafe; the appointing mechanism should be neutral or by agreement.' },
  'cl-02': { title: 'Perkins Eastman Architects DPC v. HSCC (India) Ltd.', citation: '2019 SCC OnLine SC 1517', text: 'The clause allowed the Chief General Manager of the respondent to appoint the sole arbitrator. Unlike in TRF, the officer was not himself named as arbitrator.\n\nThe Supreme Court extended TRF: a person who has an interest in the outcome of the dispute must not have the power to appoint a sole arbitrator. Where only one party can appoint the sole arbitrator, its choice will always have an element of exclusivity in determining the course of the dispute resolution. The Court appointed an independent arbitrator.\n\nPrinciple: a party to the agreement can neither appoint itself nor unilaterally appoint any other person as sole arbitrator.\n\nDrafting lesson: provide for the sole arbitrator to be appointed by agreement, by an institution, or by the court under section 11.' },
  'cl-03': { title: 'Roshni Sana Jaiswal v. Commissioner of Central Taxes GST Delhi (East)', citation: 'W.P.(C) No. 2348 of 2021 (Delhi HC)', text: 'The department was investigating Milkfood Ltd. under section 67 of the CGST Act for availing input tax credit on fake invoices. It provisionally attached the bank accounts of the petitioner, who had received ₹1.50 crore in 2019-20 as mentor and adviser to the company.\n\nThe Delhi High Court held that, even assuming proceedings under section 67 were pending against the taxable person, nothing on record linked the petitioner to the purported fake invoices. Provisional attachment of bank accounts is a draconian step; in its zeal to protect revenue, the department cannot attach any and every property, including bank accounts, of persons other than the taxable person. The attachment was set aside.\n\nPrinciple: section 83 power must be exercised on material linking the person whose property is attached to the tax liability.\n\nNote: from 1 January 2022, section 83 also extends to persons specified in section 122(1A), but the department must still show material bringing the person within that provision.' },
  'cl-04': { title: 'Regional Provident Fund Commissioner (II), West Bengal v. Vivekananda Vidyamandir', citation: 'Supreme Court of India, 2019', text: 'Establishments had split wages into basic wages and a number of special allowances, paying PF contributions only on the basic portion. The PF authorities treated the allowances as part of basic wages.\n\nThe Supreme Court upheld the authorities. Wages universally, necessarily and ordinarily paid to all employees across the board are basic wages. Where a payment is available only to those who avail an opportunity more than others, such as overtime, it is not basic wages. Allowances paid to all employees were basic wages disguised as allowances.\n\nPrinciple: the test is universality of payment, not the label given to it.\n\nDrafting lesson: a compensation structure cannot reduce PF liability by renaming universal payments as allowances.' },
  'cs-01': { title: 'Attachment of a former director’s bank account', citation: 'Case study', text: 'Mr. X was a director of CSCM Private Ltd. from 2006 to 2008 and holds about 25.66% of its equity. He then acted as mentor and adviser, receiving ₹18 lakh in 2019-20 for strategic guidance. The GST authorities, investigating the company under section 67 of the CGST Act for availing input tax credit on fake invoices, provisionally attached his bank accounts.\n\nQuestion framed: whether the attachment of the bank account of a director is sustainable merely on the ground of an allegation against the company.\n\nAnswer: no. Section 83 permits provisional attachment of property of the taxable person (and, since 2022, of a person specified in section 122(1A)) during pending proceedings, for one year. Following Roshni Sana Jaiswal, without material linking Mr. X to the fake invoices, attachment of his accounts is unsustainable. He may object under rule 159(5) of the CGST Rules and, if needed, file a writ petition.' },
  'cs-02': { title: 'Living wage allowance', citation: 'Case study', text: 'A foreign garment brand wants supplier factories in India to pay workers a living wage allowance above minimum wages, funded entirely by the brand. The factories are reluctant.\n\nQuestion framed: what could be the reason for the factories’ reluctance when the brand will pay the amount?\n\nAnswer: the allowance may increase the employer’s own costs under four laws, each with a different definition of wages. ESI can be avoided by paying at intervals exceeding two months; gratuity and bonus definitions exclude other allowances. The real obstacle is PF: after Vivekananda Vidyamandir (2019), payments made universally to all workers are basic wages, so a living wage allowance paid across the board would attract employer and employee PF contributions, with interest and damages if not paid. Non-universal or ex gratia structures carry the risk of challenge. The brand should therefore fund or indemnify the PF cost. Under the Labour Codes in force from 21 November 2025, the analysis applies to the single Code definition of wages.' }
};

/* ───────────── Chapter 8 · Commercial Contract Management ───────────── */
LEARN.drafting['drafting-08'] = [
  {
    id: 'drafting-08-t01', title: 'What a contract is',
    key: 'A contract is an agreement enforceable by law (s.2(h)); an agreement is every promise and set of promises forming consideration for each other (s.2(e)); and a proposal becomes a promise only when the person to whom it is made signifies assent (s.2(b)).',
    body: [
      { type: 'p', text: 'Contracts are deeply rooted in civilised society. From buying milk and bread in the morning to ordering food online at night, each is a contract of one form or another. In personal life we enter into them instinctively; in commerce they are central to the success of a business. Because the law enforces the conditions of a contract, it is essential to understand what makes a good contract and which general and special conditions a commercial contract should carry.' },
      { type: 'p', text: 'In its simplest definition a contract is a promise enforceable by law, the promise being to do or to refrain from doing something. It requires the mutual assent of two or more persons, one ordinarily making an offer and the other accepting. If one fails to keep the promise, the other is entitled to legal redress. The law of contract asks whether a contract exists, what it means, whether it has been broken, and what compensation is due.' },
      { type: 'section', act: 'Indian Contract Act, 1872', sec: '2(h)', name: 'Contract', text: 'An agreement enforceable by law is a contract.' },
      { type: 'section', act: 'Indian Contract Act, 1872', sec: '2(e)', name: 'Agreement', text: 'Every promise and every set of promises, forming the consideration for each other, is an agreement.' },
      { type: 'section', act: 'Indian Contract Act, 1872', sec: '2(b)', name: 'Promise', text: 'When the person to whom the proposal is made signifies his assent thereto, the proposal is said to be accepted. A proposal, when accepted, becomes a promise.' },
      { type: 'h', text: 'From proposal to contract' },
      { type: 'list', items: [
        'The person to whom the proposal is made must be in a position to understand all its aspects.',
        '“Signifies his assent thereto”: he accepts the proposal after fully understanding it.',
        'Once accepted, the proposal becomes an “accepted proposal”, which is a promise. A proposal is not a promise until it is accepted.',
        'Accepted promises forming consideration for each other make an agreement; an agreement that the law will enforce is a contract.'
      ] },
      { type: 'p', text: 'The definition thus has two pivots: “agreement” and “enforceable by law”. Every agreement is not a contract: a social promise to dine together is an agreement but not a contract, because the parties do not intend legal consequences and the law will not enforce it.' },
      { type: 'example', text: 'A supplier e-mails a quotation for 10,000 cartons at ₹18 each. The buyer replies, “We accept your quotation of today; please deliver by 15 March.” The quotation was a proposal; the reply signifies assent, making it a promise; the supplier’s promise to deliver and the buyer’s promise to pay are consideration for each other, so there is an agreement, and since it meets the other conditions of section 10, it is a contract.' }
    ]
  },
  {
    id: 'drafting-08-t02', title: 'Purpose and significance of contracts',
    key: 'A contract formalises a relationship and records each party’s obligations; it avoids misunderstanding, serves as a business record and as evidence in court, improves operational efficiency, proves the agreed details, gives security, protects confidential information, prevents conflict and limits liability.',
    body: [
      { type: 'p', text: 'The main purpose of a contract is to formalise a new relationship and set out the legal obligations each party owes the other. Individuals sign contracts occasionally, to sell a house or accept a job; businesses sign them in large numbers, with partners, customers and suppliers. Contracts are the backbone of every commercial relationship.' },
      { type: 'list', items: [
        'Avoids misunderstanding and disputes: both parties read the agreed terms and abide by them; a breach leads to conflict and affects the business.',
        'Record of the business: a written record of mutual consent, with delivery timelines, tenure and termination terms, for future reference.',
        'Evidence in court: if one party sues the other for breach, the contract is the evidence.',
        'Operational efficiency: a blockage in a contract is a blockage in revenue; a well-drafted contract keeps operations and revenue flowing.',
        'Proof of details: the precise services or monetary expectations agreed serve as legitimate proof.',
        'Security: the contract fixes tenure and responsibilities; an employer must pay the agreed salary on time and the employee must perform his duties, and any deviation is a breach giving the other party a right to act.',
        'Confidentiality: through an NDA or a confidentiality clause, parties are bound not to reveal their business and financial dealings to third persons.',
        'Prevents conflict and minimises risk: clarity of each party’s responsibility prevents disputes that waste resources.',
        'Record of commitment: a visible record of the relationship, rights and responsibilities, which can also limit a party’s liability, for example so that personal property is not liquidated to pay business debts.'
      ] },
      { type: 'example', text: 'A logistics start-up agrees orally with a retailer to deliver within 24 hours at ₹60 a parcel. When deliveries slip to 36 hours in the festive rush, the retailer withholds payment and the start-up has no record of what was promised about peak seasons. A written contract with a service-level schedule, a festive-season exception and a payment clause would have prevented the dispute and served as evidence if it arose.' }
    ]
  },
  {
    id: 'drafting-08-t03', title: 'Commercial contracts and the law that governs them',
    key: 'A commercial contract is a legally binding, usually written, agreement that defines and regulates a business relationship, its rights, obligations, commercial terms and remedies; it is governed mainly by the Indian Contract Act, 1872 (formation, damages, indemnity) and the Specific Relief Act, 1963 (specific performance, injunction, rescission, rectification).',
    body: [
      { type: 'p', text: 'A commercial contract is an integral and critical part of any business venture. It details the rights and obligations of the parties, the commercial terms agreed, and the recourse in case of dispute. It combines legal and commercial factors, and ranges from a standard employment agreement to a complex merger or acquisition agreement. It spells out exactly what each party must do and the consequences of failing to do it, so it must be drafted to protect the interests of the parties.' },
      { type: 'h', text: 'Governing statutes' },
      { type: 'list', items: [
        'Indian Contract Act, 1872: what a contract is, how it is formed, when it is valid, void or voidable, and the grounds for claiming damages and indemnity from a defaulting party.',
        'Specific Relief Act, 1963: remedies for persons whose contractual rights are violated, such as recovery of possession of property, specific performance, rescission of contracts, rectification of instruments, declarations and injunctions.'
      ] },
      { type: 'p', text: 'Other statutes apply depending on the subject: the Sale of Goods Act, 1930 for sale of goods, the Arbitration and Conciliation Act, 1996 for arbitration clauses, the Indian Stamp Act, 1899 and State stamp laws for stamp duty, the Registration Act, 1908 for documents affecting immovable property, the Information Technology Act, 2000 for electronic contracts and signatures, and the Digital Personal Data Protection Act, 2023 for personal data shared under the contract.' },
      { type: 'p', text: 'Contract management is the discipline of handling a contract through its whole life: negotiation, drafting and execution, documentation, compliance, tracking, renewal or closure, relationships, changes in scope and action on breach. The rest of this chapter follows that lifecycle.' },
      { type: 'example', text: 'A manufacturer’s supply contract with a distributor is formed and interpreted under the Contract Act and the Sale of Goods Act; its arbitration clause is governed by the Arbitration Act; if the distributor refuses to return demonstration equipment, the manufacturer may sue for recovery of specific movable property under the Specific Relief Act; and the agreement must be duly stamped to be admissible in evidence.' }
    ]
  },
  {
    id: 'drafting-08-t04', title: 'Negotiating with vendors: preparation and leverage',
    key: 'Good vendor negotiation starts with a plan (what you can afford, your rights, cancellation and late-payment terms), clear and proactive communication through a single point of contact, research on prices and the vendor’s cost of losing a customer, learning from the vendor, selling your business to it, and competing quotes.',
    body: [
      { type: 'p', text: 'Negotiation helps a business every day, with vendors, landlords, employees and clients. With vendors it helps each side understand the other’s needs and produce a contract that benefits both. Interest, length of contract and payment terms are all negotiable, with new suppliers and existing ones.' },
      { type: 'list', items: [
        'Make a plan: before approaching the vendor, decide what you will ask. Know what you can afford now. Review your rights under the existing contract, including cancellation clauses, penalties and late-payment fees, and take legal advice before seeking renegotiation.',
        'Build a foundation of communication: commit to the conversation, meet in person where possible, respond in time and keep a single point of contact. A vendor that sends mass e-mails about prices is unlikely to negotiate; look for vendors with a personal touch.',
        'Be proactive: early communication is welcome; an emergency call is not. Explore renegotiation and deadline extensions before stopping payment or cancelling.',
        'Research pricing: understand market prices, fluctuations and variations in quality, since vendors justify higher prices by better quality. Keeping a customer is cheaper for a vendor than finding a new one, which is leverage.',
        'Learn from them: treat vendors as the industry experts they are; understanding their issues earns their respect and shows you are a long-term partner.',
        'Sell the vendor: show how you can help the vendor meet its goals and sales, through your reach, your sales team or promotion in your operations.',
        'Get quotes: even with a preferred vendor, obtain competing offers, including for different quantities or tiers, and consider doing steps such as transport or packaging yourself.'
      ] },
      { type: 'example', text: 'A hospital chain renewing its linen-laundry contract first checks the current contract (90-day termination notice, 2% monthly late fee), benchmarks three competitors at ₹14–₹16 a kilogram against its current ₹18, and shows the incumbent that adding its two new hospitals would raise volume by 40%. It opens negotiations three months before renewal, not after a missed payment.' }
    ]
  },
  {
    id: 'drafting-08-t05', title: 'Negotiating with vendors: tactics and relationship',
    key: 'If price will not move, negotiate other terms; check the vendor’s references and what others pay; offer a deposit for a better price; be patient with a Plan B and never take the first offer; treat the vendor as a long-term partner; build trust by paying on time; and frame proposals as win-win.',
    body: [
      { type: 'list', items: [
        'Try a different angle: a vendor unable to cut price may move on down payment, interest, repayment terms and length, bulk discounts or other factors.',
        'Talk to customers: ask for client references and speak to them, both to test reliability and to learn what prices and payment terms they get.',
        'Lead with a deposit: the vendor carries the risk and above all wants to be paid. A large deposit or down payment gives it confidence and can secure a better price.',
        'Be patient: the party who wants the deal least usually wins, because the one who wants it most bends. Have a Plan B and Plan C, remember you can walk away, do not take the first offer, and leave time for negotiation.',
        'Be partners: a successful vendor relationship is a partnership, not order fulfilment. Find ways to save the vendor time or money, offer mutual benefits, and know when to let the vendor “win” for now.',
        'Start strong: vendors will not negotiate with a client who misses deadlines or pays late. Pay in full and on time, communicate promptly and be the client they want to keep.',
        'Find a win-win: show how better terms benefit the vendor too, for instance that more cash flexibility lets you increase order volume, or that you will refer peers to an easy-to-work-with vendor.'
      ] },
      { type: 'p', text: 'Whatever is agreed must then be written into the contract precisely. A concession that exists only in a meeting or an e-mail thread is hard to enforce; the price schedule, payment terms, discounts, deposit and any most-favoured-customer promise should appear in the signed document or a signed addendum.' },
      { type: 'example', text: 'A packaging supplier refuses to cut its ₹22 per unit price. The buyer instead negotiates 60-day credit in place of 30, a 3% discount above 50,000 units a quarter and free delivery, offering a 20% advance on the first order. The net cost falls by about 6%, and each term is recorded in the price schedule annexed to the supply agreement.' }
    ]
  },
  {
    id: 'drafting-08-t06', title: 'Essentials of a valid contract',
    key: 'A valid contract needs two parties, an offer and acceptance on the same thing in the same sense, intention to create legal relations, free consent, parties competent to contract (major, of sound mind, not disqualified), lawful consideration and object, certainty of meaning, possibility of performance, required legal formalities, and must not be expressly declared void.',
    body: [
      { type: 'p', text: 'Section 10 of the Indian Contract Act, 1872 provides that all agreements are contracts if they are made by the free consent of parties competent to contract, for a lawful consideration and with a lawful object, and are not expressly declared to be void. Drafting begins by making sure each essential is present.' },
      { type: 'list', items: [
        'Two parties: an offeror and an offeree; a person cannot contract with himself.',
        'Agreement: offer and acceptance, the parties agreeing on the same thing in the same sense (consensus ad idem).',
        'Intention to create legal relations: the parties must intend the agreement to be legally binding.',
        'Free consent: not caused by coercion, undue influence, fraud, misrepresentation or mistake (ss.13–22).',
        'Competency of parties: age of majority (18 years), sound mind and not disqualified by law (s.11).',
        'Lawful consideration and lawful object: not forbidden by law, not defeating any law, not fraudulent, not injurious to person or property, not immoral or against public policy (s.23).',
        'Certainty of meaning: the terms must be clear and specific, not vague (s.29).',
        'Possibility of performance: an agreement to do an impossible act is void (s.56).',
        'Legal formalities: writing, stamping, registration or attestation where the law requires them.',
        'Not expressly declared void: for example agreements in restraint of marriage, trade or legal proceedings, and wagering agreements (ss.26–30).'
      ] },
      { type: 'example', text: 'A 17-year-old signs a two-year influencer agreement with a brand. Under section 11 a minor is not competent to contract, and the Privy Council held in Mohori Bibee v. Dharmodas Ghose (1903) that a minor’s agreement is void. The brand should contract with the parent or guardian on the minor’s behalf, within the limits of guardianship law, and not with the minor.' }
    ]
  },
  {
    id: 'drafting-08-t07', title: 'What a good contract contains',
    key: 'A good contract is understandable and unambiguous, captures each party’s obligations clearly and so reduces breach, and states the objectives, scope of work, any specific purpose, consideration and payment terms, indemnities, limits of liability and grounds of termination, together with jurisdiction, governing law and arbitration.',
    body: [
      { type: 'p', text: 'Contracts matter because they bind the parties legally: any breach can be redressed and the damages quantified. Beyond that basic feature, a good contract strengthens the relationship. It is understandable and unambiguous; contracts that state their terms clearly are preferred over those that do not.' },
      { type: 'p', text: 'Contracts are collaborative and relational by nature. Stating the important clauses clearly creates transparency and better communication. Convoluted language and imprecise terms cause confusion. A well-drafted contract captures each party’s obligations clearly, so a party that tries to back out is plainly in breach, which itself reduces the likelihood of breach. It states every detail and the extent to which the parties are bound; if a party breaches, the other can go to court.' },
      { type: 'h', text: 'A contract states' },
      { type: 'list', items: [
        'The goals or objectives the parties intend to achieve through the transaction.',
        'The scope of work each party is to perform.',
        'For a specific purpose, a description of that purpose.',
        'The consideration and the terms of payment.',
        'The indemnities each party gives the other.',
        'The limit of each party’s liability to the other and to third parties.',
        'The grounds on which the contract may be terminated.'
      ] },
      { type: 'p', text: 'In addition, a good contract captures the legal essentials, such as jurisdiction, governing law and arbitration, so that it is enforceable according to its object and intent.' },
      { type: 'example', text: 'Two IT-services contracts each say the vendor will “maintain the client’s systems”. One stops there. The other defines the systems in a schedule, sets 99.5% monthly uptime, a four-hour response time for critical incidents, a service credit of 5% of the monthly fee for each 0.5% shortfall, caps total liability at twelve months’ fees, and allows termination on three consecutive months of shortfall. Only the second tells the parties, and a court, what was agreed.' }
    ]
  },
  {
    id: 'drafting-08-t08', title: 'General conditions of a commercial contract',
    key: 'General conditions found in most contracts include parties’ status, definitions, interpretation, scope of work, representations and warranties, term and renewal, fees and taxes, payment method, commencement date, rights and obligations, termination, withdrawal, disclaimer of warranty, indemnity, limitation of liability, confidentiality, force majeure, jurisdiction, dispute resolution, damages, and entire-agreement and precedence clauses.',
    body: [
      { type: 'p', text: 'It is the terms and conditions that make a contract a good contract. Capturing the general and specific terms clearly makes the agreement enforceable and minimises the risk of dispute. The general conditions include:' },
      { type: 'list', items: [
        'Legal status of the parties: their legal nature and nomenclature (company, LLP, firm, individual).',
        'Definitions: the meaning of every important capitalised term.',
        'Interpretation: general rules of reading, such as the masculine including the feminine and the singular the plural.',
        'Object or scope of work or services: what the contract is for.',
        'Representations and warranties: facts each party represents, forming the basis on which the others act.',
        'Contractual period: the term, and conditions for renewal.',
        'Fees and taxes: the agreed consideration for the scope of work, and who bears taxes.',
        'Payment method: how and when fees are paid.',
        'Commencement date: when rights and obligations take effect.',
        'Rights and obligations of each party.',
        'Termination: the process for early termination and the events allowing either party to terminate.',
        'Right of withdrawal: from particular obligations.',
        'Disclaimer of warranty: warranties the parties expressly exclude.',
        'Indemnification: each party’s duty to indemnify, hold harmless and defend the other, at its own expense, against suits, claims, demands and liabilities arising from its acts or omissions.',
        'Limitation of liability: caps on each party’s liability under indemnities and otherwise.',
        'Confidentiality: a strict prohibition on disclosing information exchanged, especially where valuable intellectual property is involved.',
        'Force majeure: performance excused for events beyond a party’s control, such as earthquakes, floods, acts of God or terrorist attacks, so that non-performance is not a breach.',
        'Jurisdiction and governing law: which State’s or country’s courts and laws apply, essential in cross-border dealings.',
        'Dispute resolution: increasingly arbitration, usually quicker and cheaper than litigation.',
        'Damages: commonly a liquidated damages clause, a fixed sum payable on failure to perform.',
        'Entire contract and precedence: the document is the whole agreement, and the order of precedence among its parts in case of inconsistency.'
      ] },
      { type: 'draft', title: 'Model general clauses', lines: [
        "Force Majeure. [[Neither Party shall be liable for any failure or delay in performing its obligations (other than payment obligations) to the extent caused by an event beyond its reasonable control, including flood, earthquake, fire, epidemic, war, terrorism, riot or governmental action (“Force Majeure Event”), provided it notifies the other Party in writing within {{7}} days of the event, uses reasonable efforts to mitigate its effect, and resumes performance as soon as practicable. If a Force Majeure Event continues for more than {{60}} days, either Party may terminate this Agreement by written notice.]]",
        "Liquidated Damages. [[If the Supplier fails to deliver any Goods by the Delivery Date, it shall pay the Buyer, as liquidated damages and not as a penalty, {{0.5}}% of the price of the delayed Goods for each week of delay, subject to a maximum of {{10}}% of that price. The Parties agree that this sum is a genuine pre-estimate of the loss likely to be suffered.]]",
        "Entire Agreement and Precedence. [[This Agreement, with its Schedules, constitutes the entire agreement between the Parties and supersedes all prior discussions and understandings. In case of inconsistency, the following order of precedence shall apply: (a) the Special Conditions; (b) the General Conditions; (c) the Scope of Work; (d) the other Schedules.]]",
        "Documentation and Correspondence. [[All documentation and correspondence to be delivered between the Parties pursuant to this Agreement shall be in the English language.]]"
      ] }
    ]
  },
  {
    id: 'drafting-08-t09', title: 'Special conditions and execution of contracts',
    key: 'Special conditions depend on the nature of the contract (sub-contracting, assignment, additional scope, ADR, data deletion, privileges and immunities, tax exemption, choice of law); a contract is executed when all parties sign it, after which it is binding, its language cannot be changed except by a formal amendment, and an unexecuted or ambiguous contract risks being unenforceable.',
    body: [
      { type: 'h', text: 'Special conditions' },
      { type: 'p', text: 'Special conditions are special to the nature of the contract and cannot be common to all contracts. Examples:' },
      { type: 'list', items: [
        'Sub-contracting: whether, and with whose consent, work may be sub-contracted, and the main contractor’s continuing liability.',
        'Assignment: whether rights or obligations may be transferred.',
        'Additional scope of work: how extra work is ordered and priced.',
        'Alternative dispute resolution: mediation or conciliation before arbitration.',
        'Data deletion or purging: return or destruction of data at the end of the contract.',
        'Privileges and immunities: typically where an international organisation is a party.',
        'Tax exemption: certificates and conditions for exemption.',
        'Choice of law.'
      ] },
      { type: 'h', text: 'Execution' },
      { type: 'p', text: 'Contract execution is the event in which all appropriate parties sign the contract and it becomes legally binding. In a contract management system, an internal user records the execution and attaches a scanned signed copy. An executed contract has passed the signature stage and been approved by all parties; each party is now responsible for performing its obligations.' },
      { type: 'list', items: [
        'Ambiguity: execution should follow only once the language is clear to all parties. Unclear terms invite litigation, may make the agreement unenforceable, and frustrate business partners or cause costly delay.',
        'Unenforceability: an unfinalised contract is ineffective and cannot be enforced in court; all the work of negotiation is lost and litigation may follow.',
        'Finality: after execution, the contract language cannot be changed except by an amendment signed by the parties.'
      ] },
      { type: 'p', text: 'Proper execution in India also means: signature by persons duly authorised (a Board resolution or power of attorney for a company); stamping before or at execution according to the State stamp law, since an unstamped instrument is not admissible in evidence until duty and penalty are paid; registration where required; and, for electronic contracts, a valid electronic signature or acceptance under the Information Technology Act, 2000.' },
      { type: 'example', text: 'A company’s purchase head signs a ₹40 crore equipment contract by e-signature without a Board resolution or delegation covering contracts of that value. The supplier later finds that the company disputes his authority. A clean execution would have attached the authorising resolution, stamped the agreement and recorded the signed copy in the contract repository.' }
    ]
  },
  {
    id: 'drafting-08-t10', title: 'Contract documents and correspondence',
    key: 'A contract usually comprises several documents: the contract agreement, scope of work, addendum (part of the original contract, unlike an amendment, which modifies a signed one), general and special conditions, bill of quantities, schedule, budget, drawings and specifications, insurance and bonding requirements, and technical specifications.',
    body: [
      { type: 'p', text: 'Most well-drafted contracts contain a clause requiring all documentation and correspondence between the parties to be in English. The clause itself shows how much documentation a contract generates, and every document and letter may be vital to it. A contract document is a legally binding agreement that captures the terms of the relationship and sets out each party’s rights and obligations. The documents needed vary with the project. The common ones are:' },
      { type: 'list', items: [
        'Contract agreement: defines the agreement between client and contractor, names the parties and their responsibilities; the core document to which the others attach or refer. A standard form may be used.',
        'Scope of work: the specific work to be done, how, with timelines and milestones.',
        'Addendum: attached to and executed with the original contract, so it forms part of it from the start; it contains requirements not fully spelled out in the main contract. It must not be confused with an amendment (modification), which changes an already signed contract.',
        'General conditions: the general terms and the framework of rights and obligations, answering “how” questions: how change orders are submitted, how payment applications are processed, how disputes are resolved. In construction they also cover utilities, vehicles, organisation, mobilisation and demobilisation, overheads and bonuses.',
        'Special conditions: specific requirements for the work, usually modifying or adding to the general conditions, for individual tasks or the whole project.',
        'Bill of quantities: used in tendering; lists all work items so bidders can price them, with quantity and rate for each; after award it is attached to the contract.',
        'Schedule: site delivery date, start and finish milestones, duration, tasks grouped by work-breakdown structure (civil, electrical, mechanical).',
        'Budget: estimated costs of materials, labour, overheads and other items.',
        'Drawings and specifications: materials, dimensions, tolerances and other details, especially in construction.',
        'Insurance requirements: policies to be in place before work starts, such as general liability or workers’ compensation insurance.',
        'Bonding or guarantee requirements: performance or payment bonds (in India, usually bank guarantees) protecting the owner if the contractor fails to perform.',
        'Technical specifications: materials, workmanship and equipment, describing the end product; they should be clear before tendering, with deviation limits fixed for each task.'
      ] },
      { type: 'example', text: 'A metro station contract consists of the agreement, General Conditions of Contract, Special Conditions, the employer’s requirements and technical specifications, drawings, a priced bill of quantities, the programme, and forms of performance bank guarantee and insurance. The precedence clause says which prevails when the drawings and the bill of quantities disagree about the number of escalators.' }
    ]
  },
  {
    id: 'drafting-08-t11', title: 'Maintaining contract documents',
    key: 'Maintaining contract documents means keeping accurate, organised records of contracts and all communications and amendments, manually or in an electronic document management system; document management only stores and retrieves, while contract management also covers negotiation, risk and compliance, and the two work best together.',
    body: [
      { type: 'p', text: 'Anyone who has hunted for a single document in a sea of paperwork knows why document management matters. For contracts it is more complex, and equally important, because well-kept records are what let a party realise and enforce its contractual rights.' },
      { type: 'p', text: 'Maintenance of contract documents means creating and maintaining accurate records of all communications and correspondence with the contracting parties. It may also involve monitoring compliance with the terms and tracking changes and amendments. Document management itself is the process of sourcing, organising, storing and analysing documents: scanned documents, electronic files or physical paper.' },
      { type: 'list', items: [
        'Manual document management system: controlled by people, such as a physical filing system, or an online system into which employees enter data.',
        'Electronic document management system (EDMS): controlled by computers, such as an online system accessed remotely or an offline system from which files are downloaded.'
      ] },
      { type: 'h', text: 'Document management and contract management' },
      { type: 'list', items: [
        'Scope: document management arranges and stores documents for tracking and retrieval; contract management also includes negotiation, risk management and compliance.',
        'Process: document management organises and stores; contract management negotiates, drafts, executes and manages contracts.',
        'Benefit: document management helps find documents quickly; contract management helps a business meet its contractual obligations.',
        'Breadth: document management is a narrower solution; contract management is comprehensive.'
      ] },
      { type: 'p', text: 'The two are complementary: together they improve the efficiency of the business and its contracts.' },
      { type: 'example', text: 'A dispute arises over whether a supplier agreed by e-mail to waive a price escalation. The company with an EDMS retrieves the signed contract, the addendum and the e-mail chain in minutes; the company with documents scattered across inboxes and filing cabinets may be unable to prove the waiver at all.' }
    ]
  },
  {
    id: 'drafting-08-t12', title: 'Compliance with laws',
    key: 'No contract can oust the application of law, and parties must comply with laws whether or not the contract says so; a compliance-with-laws clause makes that obligation contractual, so a violation of law becomes a breach of contract giving the other party rights to suspend, terminate and claim damages.',
    body: [
      { type: 'p', text: 'It is settled that no contract between parties can oust the application of law. Every contract is subject to the applicable laws, and the parties must comply with the laws applicable to them and to the transaction. Almost every contract contains a clause confirming this. In a technology agreement it may read:' },
      { type: 'draft', title: 'Compliance with laws clause (technology agreement)', lines: [
        "Compliance with Laws. [[Each Party will comply with all applicable Laws and the Operating Regulations, governmental requirements and industry standards, including those with respect to privacy, data protection, portability or accountability, applicable to such Party or its personnel with respect to the Software, the Services and the performance of its obligations under this Agreement; provided that the Service Provider will have no obligation to comply with any Operating Regulations unless they are disclosed to it.]]",
        "[[Neither Party will, nor permit any third party to, export, re-export or release, directly or indirectly, any Controlled Technology to any country or jurisdiction to which such export, re-export or release (a) is prohibited by applicable Law, or (b) requires prior undertakings, export licences or other governmental approvals, without first completing them.]]"
      ] },
      { type: 'p', text: 'Such clauses require one or more parties to comply with applicable law in performing the agreement; they may cover national, state and local laws. The parties already have a legal duty to comply with the law whether or not the contract says so. The clause adds something important: it makes compliance a contractual obligation, so a violation of law becomes a breach of contract, which can give the non-breaching party the right to suspend or terminate the agreement and to seek damages and equitable relief.' },
      { type: 'list', items: [
        'Name the key laws for the transaction where possible: for example the Digital Personal Data Protection Act, 2023, the Prevention of Corruption Act, 1988, FEMA, labour laws for deployed personnel, and sector regulations.',
        'Add a duty to maintain licences and permits, to notify the other party of any non-compliance, and to indemnify for penalties caused by its breach.',
        'Make material non-compliance a termination event.'
      ] },
      { type: 'example', text: 'A manpower contractor fails to deposit PF contributions for workers deployed at a client’s factory. Under labour law, the principal employer may be liable to pay them. A compliance clause with an indemnity and a right to deduct the dues from the contractor’s invoices lets the client recover what it pays and terminate for breach.' }
    ]
  },
  {
    id: 'drafting-08-t13', title: 'Tracking contracts: lifecycle, renewal, extension and closure',
    key: 'Contracts pass through request and draft, review and negotiation, approval and execution, storage, performance, reporting, amendment, and extension, renewal or closure; tracking them well means knowing where every contract is, recording key data (deliverables, end dates, opt-out windows, notice periods, risky clauses, compliance, performance), acting ahead of deadlines, informing stakeholders and using contract management software.',
    body: [
      { type: 'p', text: 'Contract tracking lets stakeholders in the contract lifecycle, particularly legal and compliance, know whether a contract is alive without searching several systems. The lifecycle stages are:' },
      { type: 'list', items: [
        'Request and draft: the parties decide to contract and one offers the first draft.',
        'Review and negotiation: a lawyer or business professional identifies risks; the parties negotiate acceptable terms.',
        'Approval and execution: both approve the wording and sign by their chosen method.',
        'Storage: each party stores the signed contract securely but accessibly.',
        'Performance: each performs and monitors the other over months or years, often needing to find and review provisions quickly.',
        'Reporting and analytics: contract data is collected, filtered and analysed.',
        'Amendments: addenda are negotiated and joinders add new parties.',
        'Extension, expiry (closure) and renewal: at the end the parties renew, negotiate a new contract or terminate.'
      ] },
      { type: 'h', text: 'Golden rules for tracking' },
      { type: 'list', items: [
        'Know where your contracts are: one repository, whether a cabinet, shared drive or software, organised so any agreement can be found quickly.',
        'Decide what to track: deliverables and obligations, end dates, opt-out or renegotiation windows, termination notice requirements, high-risk clauses, compliance requirements and contract performance.',
        'Be proactive, not reactive: review critical agreements regularly and know end dates weeks or months ahead, so there is time to decide whether to renew, renegotiate or terminate.',
        'Keep stakeholders informed: share approaching deadlines and also performance, since every buy-side or sell-side contract has a financial impact.',
        'Use contract management software: a central repository, custom reports sent automatically, and alerts for upcoming dates.'
      ] },
      { type: 'example', text: 'A software licence auto-renews for three years unless notice is given 90 days before expiry on 31 March. Without tracking, the company notices on 15 March and is locked in at a 12% higher fee. With an alert set for 1 December, the business owner, finance and legal review usage, negotiate a lower tier, and serve notice on time.' }
    ]
  },
  {
    id: 'drafting-08-t14', title: 'Building relationships with vendors and clients',
    key: 'Business relationships are two-way: choose suppliers whose values match yours, understand and follow their processes, be a good customer who pays on time, keep regular contact, give calm and timely feedback that lets the supplier help solve problems, and reward good service with loyalty.',
    body: [
      { type: 'p', text: 'A business relationship is a two-way street in which neither side holds all the power. It needs commitment and maturity from both, an understanding of each other’s perspectives and of how each benefits, open and honest communication, and the ability to hold difficult conversations. A strong supplier relationship improves service to customers and lowers stress.' },
      { type: 'list', items: [
        'Choose suppliers that share your values: if service matters to you, choose suppliers for whom it matters too. Their warranties and return policies should match yours. Consider ethics, positioning and reputation.',
        'Understand suppliers’ needs: respect their processes and timelines, and supply promptly what they need, such as insurance certificates, business information and purchase order numbers.',
        'Be a great customer: pay on time and keep records in order. Goodwill banked now helps when you need a favour later.',
        'Maintain regular communication: meet periodically, reflect on what works and what can improve, and invite feedback both ways.',
        'Give timely feedback: do not shout when something goes wrong; be calm and direct, raise problems quickly and professionally, and let the supplier be part of the solution.',
        'Reward good service with loyalty: continue doing business with suppliers who do right by you.'
      ] },
      { type: 'p', text: 'The contract supports the relationship: governance clauses providing for periodic review meetings, named relationship managers, escalation matrices and a structured process for service credits let problems be raised early and resolved without dispute.' },
      { type: 'example', text: 'A food-delivery platform holds quarterly reviews with its top restaurant partners under its partner agreement, sharing order data and complaint trends. When packaging leaks rise, it raises the issue in the review, funds a trial of sealed containers, and the partner fixes the problem without any notice of breach.' }
    ]
  },
  {
    id: 'drafting-08-t15', title: 'Work outside the scope: modifications and quantum meruit',
    key: 'A change in scope or price is a contract modification; where scope changes without an agreed price (an unpriced change order) the price must be estimated and the contract should provide a mechanism; under s.70 a party who lawfully does work non-gratuitously that the other enjoys may claim quantum meruit, but not where the contract fixes the price for that work.',
    body: [
      { type: 'p', text: 'A change to an existing contract is a modification. It may change the scope, the price or both, and exists when the parties approve it in writing, orally or by customary business practice. Where the parties agree a change in scope but not the corresponding price (an unpriced change order), the price change must be estimated, considering all facts, including experience of similar modifications, to judge whether the price will be approved.' },
      { type: 'example', text: 'A contractor building a warehouse discovers environmental contamination that must be remediated before construction. The customer approves the remediation, the price to be agreed later. The contractor completes it and invoices ₹16 crore, being cost plus a margin consistent with the project. This is an unpriced change order: the scope changed by agreement; the price must now be settled.' },
      { type: 'h', text: 'Quantum meruit (s.70)' },
      { type: 'p', text: 'Quantum meruit (“as much as he has earned”) compensation is awarded for services rendered where payment is not fixed by the contract. It arises outside the contract: where there is no contract, or the contract does not cover the situation, and the work was done in circumstances entitling the contractor to reasonable remuneration. Indian courts allow it under section 70 of the Indian Contract Act, 1872, on three conditions:' },
      { type: 'list', items: [
        'The claimant lawfully does something for, or delivers something to, another person.',
        'The claimant does not intend to act gratuitously.',
        'The other person enjoys the benefit of the thing done or delivered.'
      ] },
      { type: 'p', text: 'The compensation rests on equity, often described as restitution for quasi-contract. Where the employer has taken the benefit of construction work, he must compensate the contractor unless it is shown the work was meant to be free. The claimant must prove the facts.' },
      { type: 'caselaw', text: 'Alopi Parshad & Sons Ltd. v. Union of India (SC, 1960): quantum meruit is awarded for work done where the price is not fixed by contract; it cannot be awarded where the contract provides the consideration, and an express stipulation cannot be displaced by assuming it is unreasonable.', ref: 'cl-01' },
      { type: 'list', items: [
        'Satyanarayan Construction Co. v. Union of India: additional payment refused for work already priced in the contract, even though the contractor’s cost almost doubled.',
        'Mulamchand v. State of M.P.: a claim under section 70 rests not on an existing contract but on a different, quasi-contractual obligation.'
      ] },
      { type: 'draft', title: 'Variation (change order) clause', lines: [
        "Variations. [[No work outside the Scope of Work shall be performed or paid for unless instructed by a written Variation Order signed by the Employer’s authorised representative. Each Variation Order shall state the change in scope, the adjustment to the Contract Price and to the Completion Date. Where the price cannot be agreed before the work is required, the Contractor shall proceed and the price shall be determined on the basis of the rates in the Bill of Quantities, or where none apply, on reasonable cost plus {{10}}% for overheads and profit.]]"
      ] }
    ]
  },
  {
    id: 'drafting-08-t16', title: 'Breach: compensation under section 73',
    key: 'Under s.73 the injured party recovers loss that arose naturally in the usual course of things from the breach, or that the parties knew when contracting was likely to result (Hadley v. Baxendale), but not remote or indirect loss; the means of remedying the breach must be considered (mitigation), only a party ready to perform may claim, and interest is payable only by contract, usage or statute.',
    body: [
      { type: 'p', text: 'Chapter VI (sections 73 to 75) of the Indian Contract Act, 1872 deals with the consequences of breach. When a contract has been broken, the party who suffers by the breach is entitled to receive, from the party in breach, compensation for any loss or damage caused, which naturally arose in the usual course of things from the breach, or which the parties knew, when they made the contract, to be likely to result from it.' },
      { type: 'list', items: [
        'No compensation is given for any remote and indirect loss or damage sustained by reason of the breach.',
        'Where an obligation resembling those created by contract has been incurred and not discharged, any person affected is entitled to the same compensation as if the defaulter had contracted to discharge it and broken the contract.',
        'In estimating the loss, the means that existed of remedying the inconvenience caused by the non-performance must be taken into account (mitigation): M. Lachia Setty & Sons Ltd. v. Coffee Board, AIR 1981 SC 162.'
      ] },
      { type: 'caselaw', text: 'Hadley v. Baxendale (1854) 9 Ex 341: damages are those arising naturally in the usual course of things from the breach, or such as may reasonably be supposed to have been in the contemplation of both parties when they made the contract as the probable result of breach. Section 73 embodies this rule.', ref: 'cl-02' },
      { type: 'caselaw', text: 'Madras Railway Co. v. Govinda (1898) 21 Mad 172: a tailor’s goods sent for a festival arrived late, but he had not told the railway of the special purpose; his lost festival profits were too remote to be recovered.', ref: 'cl-03' },
      { type: 'h', text: 'Who may claim' },
      { type: 'list', items: [
        'Only a party who has performed, or is willing to perform, his own obligations. Sections 73 and 74 benefit the party willing to perform, not the defaulter, who cannot be better off because of his own default. A stranger to the contract cannot claim.',
        'Loss to a third party: where it was contemplated that breach would cause loss to an identified or identifiable stranger rather than to the contracting party, the party not in default may recover substantial damages for that loss (Alfred McAlpine Construction Ltd. v. Panatown Ltd., 2001).',
        'Interest: refused unless claimed under the contract, by usage or custom, or under substantive law (Mahavir Prasad Rungta v. Durga Datt, AIR 1961 SC 990). Today interest is also commonly awarded by courts under section 34 of the Code of Civil Procedure, 1908 and by arbitral tribunals under section 31(7) of the Arbitration Act.'
      ] },
      { type: 'p', text: 'The aim of damages is to put the injured party in the position it would have been in had the contract been performed; damages must be commensurate with the loss. When one party breaks the contract, the primary obligations end and a new obligation to pay damages arises.' },
      { type: 'example', text: 'A spare part for a factory’s only kiln is delivered ten days late. The buyer had written in the purchase order that the kiln was idle and every day cost about ₹4 lakh in lost production. Because the supplier knew this when contracting, the lost profits are within the second limb of Hadley v. Baxendale and recoverable, less whatever the buyer could reasonably have saved, for instance by hiring a substitute part.' }
    ]
  },
  {
    id: 'drafting-08-t17', title: 'Liquidated damages, penalties and rescission (sections 74 and 75)',
    key: 'Where the contract names a sum payable on breach, or any other penalty stipulation, the injured party recovers reasonable compensation not exceeding that sum, whether or not actual loss is proved (s.74); Indian law treats liquidated damages and penalties alike as a ceiling (Fateh Chand), and a party who rightfully rescinds is entitled to compensation for loss from non-fulfilment (s.75).',
    body: [
      { type: 'p', text: 'Parties may agree at the time of contracting that on breach the defaulter shall pay a stipulated sum, or that money paid by him shall be forfeited. A sum that is a genuine pre-estimate of the damage likely to flow from breach is called liquidated damages; a sum that is not a genuine pre-estimate but is meant to secure performance, deterrent in nature, is a penalty.' },
      { type: 'section', act: 'Indian Contract Act, 1872', sec: '74', name: 'Compensation for breach of contract where penalty stipulated for', text: 'When a contract has been broken, if a sum is named in the contract as the amount to be paid in case of such breach, or if the contract contains any other stipulation by way of penalty, the party complaining of the breach is entitled, whether or not actual damage or loss is proved to have been caused thereby, to receive from the party who has broken the contract reasonable compensation not exceeding the amount so named or, as the case may be, the penalty stipulated for.' },
      { type: 'caselaw', text: 'Fateh Chand v. Balkrishna Das (1964) 1 SCR 515: section 74 covers both a sum named and any other penalty stipulation; Indian law cuts across the English distinction, and the court awards reasonable compensation up to the stipulated sum.', ref: 'cl-04' },
      { type: 'h', text: 'Must loss be proved?' },
      { type: 'p', text: 'The module states both that liquidated damages are payable without proof of loss and that loss must be proved. The settled position reconciles the two: under ONGC v. Saw Pipes (2003) and Kailash Nath Associates v. DDA (2015), where the stipulated sum is a genuine pre-estimate and loss is difficult or impossible to prove, it may be awarded as reasonable compensation without proof of actual loss; but where loss is capable of proof, it must be proved, and the court never awards more than the sum named. Where no loss at all results from the breach, nothing is recoverable.' },
      { type: 'section', act: 'Indian Contract Act, 1872', sec: '75', name: 'Party rightfully rescinding contract entitled to compensation', text: 'A person who rightly rescinds a contract is entitled to compensation for any damage which he has sustained through the non-fulfilment of the contract.' },
      { type: 'p', text: 'A party may rescind in the circumstances of sections 39 (refusal to perform wholly), 53 (prevention of performance), 55 (failure to perform at a fixed time where time is of the essence), and 64 and 65 (voidable and void agreements). A claim under section 75 lies where the right to repudiate has been exercised under those provisions (Mirza Javed Murtaza v. U.P. Financial Corporation, AIR 1983 All 235).' },
      { type: 'example', text: 'A construction contract provides liquidated damages of ₹1 lakh a day for delay, capped at ₹1 crore. Completion is 60 days late. If the owner shows lost rent of ₹45 lakh, it recovers ₹45 lakh, not ₹60 lakh. If the loss is genuinely hard to quantify, say loss of reputation from a delayed hospital opening, the court may award the stipulated amount as reasonable compensation, still capped at ₹60 lakh for the 60 days.' }
    ]
  },
  {
    id: 'drafting-08-t18', title: 'Specific performance',
    key: 'Since the 2018 amendment, specific performance of a contract is no longer discretionary: courts shall enforce it, subject to ss.11(2), 14 and 16, and the old tests (no standard for ascertaining damage, money not adequate relief) and presumptions have been removed; s.14 now bars only contracts with substituted performance, continuous supervised duties, personal-qualification contracts and determinable contracts.',
    body: [
      { type: 'p', text: 'Specific performance compels a party to do what he promised rather than pay damages. The module describes the position before the Specific Relief (Amendment) Act, 2018, which came into force on 1 October 2018. Both are set out here because the old cases still explain why some contracts are specifically enforced.' },
      { type: 'h', text: 'The position before 2018 (as in the module)' },
      { type: 'list', items: [
        'Specific performance could be granted where there was no standard for ascertaining the actual damage, such as art, antiques or a family idol of special value (Duke of Somerset v. Cookson), or ores not being ordinary articles of commerce (Vijaya Minerals v. Bikash, AIR 1996 Cal 67).',
        'Or where money would not afford adequate relief. It was presumed that breach of a contract to transfer immovable property could not be adequately compensated in money, while breach of a contract to transfer movable property could, unless the property was not an ordinary article of commerce, was of special value or not easily obtainable, or was held by the defendant as agent or trustee.',
        'Shares freely available in the market would not be specifically enforced; shares not readily available, such as those of a private company, would (Bank of India v. Chinoy).',
        'Contracts to execute a mortgage or give security for a loan (the lender being willing to advance the whole loan), to buy debentures, to execute a formal partnership deed, to buy a partner’s share, and building contracts meeting three conditions (work precisely described; plaintiff’s substantial interest not compensable in money; defendant in possession of the land).',
        'Specific performance was an equitable remedy in the court’s discretion.'
      ] },
      { type: 'caselaw', text: 'Bank of India v. Chinoy (Privy Council): specific performance of a contract to sell shares is refused where the shares are freely available in the market, and may be granted where they are not, as with shares of a private company.', ref: 'cl-05' },
      { type: 'h', text: 'The position now' },
      { type: 'section', act: 'Specific Relief Act, 1963', sec: '10', name: 'Specific performance in respect of contracts', text: 'The specific performance of a contract shall be enforced by the court subject to the provisions contained in sub-section (2) of section 11, section 14 and section 16.' },
      { type: 'list', items: [
        'Section 14 (contracts not specifically enforceable): where the party has obtained substituted performance under section 20; a contract involving a continuous duty the court cannot supervise; a contract so dependent on the personal qualifications of the parties that the court cannot enforce its material terms; and a contract which is in its nature determinable.',
        'Section 16 (personal bars): a person who would not be entitled to compensation, who has become incapable of performing or violates an essential term, or who has not performed or been ready and willing to perform his own essential terms.',
        'Section 20 (substituted performance): on breach, the injured party may, after 30 days’ written notice, have the contract performed by a third party or his own agency and recover the costs from the defaulter.',
        'The court’s discretion under the old section 20 and the presumptions in the old section 10 are gone; the inadequacy of damages is no longer a condition.'
      ] },
      { type: 'example', text: 'A developer agrees to sell a flat and then refuses because prices have risen. Before 2018 the buyer relied on the presumption that money was inadequate for immovable property and the court’s discretion. Now, if the buyer has been ready and willing to pay and none of the bars in sections 14 or 16 applies, the court shall decree specific performance.' }
    ]
  },
  {
    id: 'drafting-08-t19', title: 'Injunctions',
    key: 'An injunction forbids a threatened or continuing wrong or commands restoration of the status quo (mandatory); temporary injunctions are governed by Order XXXIX CPC, perpetual injunctions by ss.38–42 SRA, granted where damages cannot be measured or are inadequate, the defendant is trustee, or to prevent multiplicity of suits; damages may be awarded in addition to or instead of an injunction (s.40) if claimed in the plaint.',
    body: [
      { type: 'p', text: 'An injunction is an order of a competent court which: (i) forbids the commission of a threatened wrong; (ii) forbids the continuation of a wrong already begun; or (iii) commands restoration of the status quo. The first two are preventive relief; the third is a mandatory injunction, which rectifies rather than prevents the defendant’s misconduct.' },
      { type: 'list', items: [
        'Temporary or interim injunctions (s.37(1) SRA, Order XXXIX CPC): remain in force for a specified time, such as 15 days, or until the next hearing or further orders, and may be granted at any stage of the suit.',
        'Perpetual or permanent injunctions (ss.37(2), 38–42 SRA): granted by the decree after a full hearing on the merits, permanently restraining the defendant from an act contrary to the plaintiff’s rights.',
        'Mandatory injunctions (s.39): to prevent breach of an obligation, the court may compel the performance of acts it is capable of enforcing. They may be permanent or temporary, though temporary mandatory injunctions are rare.'
      ] },
      { type: 'section', act: 'Specific Relief Act, 1963', sec: '38', name: 'Perpetual injunction when granted', text: 'A perpetual injunction may be granted to prevent the breach of an obligation existing in favour of the plaintiff. Where the defendant invades or threatens to invade the plaintiff’s right to, or enjoyment of, property, the court may grant a perpetual injunction (a) where the defendant is trustee of the property for the plaintiff; (b) where there exists no standard for ascertaining the actual damage caused, or likely to be caused, by the invasion; (c) where the invasion is such that compensation in money would not afford adequate relief; and (d) where the injunction is necessary to prevent a multiplicity of judicial proceedings.' },
      { type: 'h', text: 'Damages and injunction together' },
      { type: 'p', text: 'Under section 40, the plaintiff in a suit for a perpetual or mandatory injunction may claim damages either in addition to or in substitution for the injunction, and the court may award them if it thinks fit. The two are not alternatives. But no damages can be awarded unless claimed in the plaint; if they were not, the court shall allow the plaint to be amended at any stage on just terms.' },
      { type: 'p', text: 'Section 41 lists cases where an injunction cannot be granted, including to restrain the performance of a contract that could not be specifically enforced, where equally efficacious relief is available, and, since 2018, where it would impede or delay an infrastructure project (s.41(ha)). A negative covenant may still be enforced by injunction under section 42 even where the positive part cannot be specifically enforced.' },
      { type: 'example', text: 'A departing senior employee starts using the employer’s customer database for a rival. The employer sues for a perpetual injunction restraining use of its confidential information, seeks a temporary injunction under Order XXXIX pending trial, asks for a mandatory injunction directing return of all copies, and claims damages under section 40 in the same plaint.' }
    ]
  }
];
LEARN.drafting['drafting-08'].cases = {
  'cl-01': { title: 'Alopi Parshad & Sons Ltd. v. Union of India', citation: 'AIR 1960 SC 588', text: 'The appellants were agents of the Government for purchasing ghee for the army during the Second World War, at rates fixed by the agency agreement. When wartime costs rose, they claimed higher rates on the basis of quantum meruit.\n\nThe Supreme Court rejected the claim. Compensation quantum meruit is awarded for work done or services rendered when the price is not fixed by a contract. For work done under a contract that provides the consideration payable, quantum meruit cannot be awarded. Quantum meruit is reasonable compensation awarded on implication of a contract to remunerate; an express stipulation cannot be displaced by assuming it is not reasonable. A contract does not become frustrated merely because performance has become more onerous.\n\nPrinciple: an express price excludes a claim on quantum meruit for the same work.\n\nDrafting lesson: provide expressly for price variation or escalation if the parties want it; the court will not add it.' },
  'cl-02': { title: 'Hadley v. Baxendale', citation: '(1854) 9 Ex 341', text: 'The plaintiffs’ mill stopped when its crankshaft broke. They engaged the defendant carriers to take the broken shaft to engineers as a pattern for a new one. The carriers delayed delivery, and the mill stayed idle for several more days. The carriers had not been told that the mill could not work without the shaft.\n\nThe Court of Exchequer held that the lost profits were not recoverable. Damages for breach are those that may fairly and reasonably be considered as arising naturally, according to the usual course of things, from the breach, or such as may reasonably be supposed to have been in the contemplation of both parties at the time they made the contract as the probable result of its breach.\n\nPrinciple: the two limbs of remoteness, adopted in section 73 of the Indian Contract Act.\n\nDrafting lesson: a party exposed to special loss should disclose it in the contract; a party that wants to exclude such loss should say so in an exclusion of consequential loss clause.' },
  'cl-03': { title: 'Madras Railway Co. v. Govinda Rau', citation: '(1898) 21 Mad 172', text: 'A tailor delivered a sewing machine and cloth to the railway for carriage to a town where he planned to do business during a festival. Through the railway’s negligence the goods arrived after the festival. He had given no notice that they were needed by a particular date for a special purpose.\n\nThe Madras High Court held that his claim for the profits he expected to earn at the festival was too remote. The loss did not arise in the usual course of things from the delay, and the special circumstances were not known to the railway when it contracted.\n\nPrinciple: profits from a special purpose are recoverable only if that purpose was communicated when contracting.\n\nDrafting lesson: where time matters for a special purpose, state the purpose and make time of the essence.' },
  'cl-04': { title: 'Fateh Chand v. Balkrishna Das', citation: '(1964) 1 SCR 515', text: 'Under an agreement to sell a house, the buyer paid ₹1,000 as earnest money and ₹24,000 towards the price, both to be forfeited if he failed to complete. He defaulted, and the seller forfeited the whole ₹25,000.\n\nThe Supreme Court held that section 74 applies both to a sum named as payable on breach and to any other stipulation by way of penalty, including forfeiture of money already paid. The section cuts across the English distinction between liquidated damages and penalty: in every case the court awards reasonable compensation not exceeding the amount named. The ₹1,000 earnest money could be forfeited, but the ₹24,000 part-payment was a penalty, and since no loss was proved it had to be refunded.\n\nPrinciple: a stipulated sum is a ceiling, not an automatic entitlement; earnest money may be forfeited, part-price may not without proof of loss.\n\nDrafting lesson: distinguish clearly between a reasonable earnest deposit and part-payment of the price, and record why any liquidated sum is a genuine pre-estimate of loss.' },
  'cl-05': { title: 'Bank of India Ltd. v. Jamsetji A.H. Chinoy', citation: 'Privy Council (the module cites AIR 1949 PC 90)', text: 'The plaintiff had agreed to buy shares of the Bank of India from the defendants, and sought specific performance when they failed to transfer them.\n\nThe Privy Council considered when specific performance of a contract for the sale of shares is granted. Where shares are freely available in the market, damages are an adequate remedy because the buyer can purchase equivalent shares and recover the difference in price, so specific performance will not be granted. Where shares are not readily available, as with shares of a private company or a controlling block, damages are inadequate and specific performance may be ordered.\n\nPrinciple: availability in the market decides whether damages are adequate for movable property such as shares.\n\nNote: since the 2018 amendment of the Specific Relief Act, adequacy of damages is no longer a condition for specific performance, but the case still explains the commercial logic and remains relevant where substituted performance is available under section 20.' }
};

/* ───────────── Chapter 9 · Judicial & Administrative Framework ───────────── */
LEARN.drafting['drafting-09'] = [
  {
    id: 'drafting-09-t01', title: 'Delegated legislation',
    key: 'The legislature cannot provide every detail, so it delegates the working out of details to the executive, which supplements the law through rules, regulations, bye-laws and notifications made under the parent Act; such delegated legislation cannot touch essential legislative policy and is controlled by Parliament, the courts and procedural safeguards.',
    body: [
      { type: 'p', text: 'In a welfare State with many activities, the legislature has the primary duty of making laws, but it cannot work out every detail for complex and varying situations. It must delegate the working out of details to the executive or another agency. The growth of the executive’s legislative powers is one of the most significant developments of modern times. The executive has no general power to make law; it only supplements the law under the authority of the legislature. This supplementary law is called delegated or subordinate legislation. The primary function of the executive remains the administration of the law, while the judiciary administers justice.' },
      { type: 'p', text: 'Articles 245 and 246 of the Constitution vest legislative power in Parliament and the State legislatures. The Constitution does not prohibit delegation, and the courts have upheld it within limits: the legislature must itself lay down the policy and standards, and may not delegate essential legislative functions, such as deciding matters of principle, imposing a tax on its own authority, or amending the parent Act.' },
      { type: 'h', text: 'Forms' },
      { type: 'list', items: [
        'Rules: made by the Government under an Act, such as the Companies (Incorporation) Rules, 2014.',
        'Regulations: made by statutory authorities, such as the SEBI (LODR) Regulations, 2015 under the SEBI Act.',
        'Bye-laws: made by local bodies, co-operative societies or stock exchanges.',
        'Orders, notifications, schemes and directions: for example, a notification bringing provisions into force or granting exemptions.',
        'Conditional legislation: the legislature makes the law and leaves it to the executive to decide when, or where, it applies.'
      ] },
      { type: 'h', text: 'Controls' },
      { type: 'list', items: [
        'Parliamentary control: rules are laid before each House, which may modify or annul them; Committees on Subordinate Legislation scrutinise them.',
        'Judicial control: courts strike down delegated legislation that is ultra vires the parent Act, ultra vires the Constitution (for example, violating fundamental rights), made in excess of delegated power, or manifestly arbitrary.',
        'Procedural control: prior publication of draft rules for objections, consultation with affected interests, and publication in the Official Gazette.'
      ] },
      { type: 'example', text: 'Section 469 of the Companies Act, 2013 empowers the Central Government to make rules, and every rule must be laid before Parliament. If a rule made under it imposed a fee unrelated to any service, or a disqualification the Act never contemplated, a High Court could declare it ultra vires the parent Act.' }
    ]
  },
  {
    id: 'drafting-09-t02', title: 'An integrated court system, and where tribunals fit',
    key: 'India has a single integrated hierarchy of courts administering both Union and State laws, with the Supreme Court at the apex, High Courts below and subordinate courts in each district; tribunals are quasi-judicial bodies, midway between a court and an executive body, set up by statute to decide specified disputes, unlike domestic tribunals that discipline members of a profession or body.',
    body: [
      { type: 'p', text: 'Although India has a federal system with Central and State Acts in their own spheres, the Constitution provides a single integrated system of courts to administer both Union and State laws. At the apex is the Supreme Court; below it, a High Court for each State or group of States; below them, a hierarchy of subordinate courts. In some States, Panchayat courts (Nyaya Panchayat, Panchayat Adalat, Gram Kachheri) decide petty civil and criminal disputes of a local nature.' },
      { type: 'p', text: 'Each State is divided into judicial districts presided over by a District and Sessions Judge. The District Court is the principal civil court of original jurisdiction, and the Sessions Court can try all offences, including those punishable with death; the Sessions Judge is the highest judicial authority in the district. Below are civil courts known in different States as Munsifs, Sub-Judges or Civil Judges, and criminal courts of Chief Judicial Magistrates and Judicial Magistrates of the first and second class.' },
      { type: 'p', text: 'Broadly, courts are civil (matters of a civil nature) or criminal (criminal matters); the Supreme Court and High Courts are also constitutional courts. The framework is laid down by the Constitution, though the system was inherited from British rule. A dispute ordinarily begins in the lowest competent court and may be taken up the hierarchy by appeal.' },
      { type: 'h', text: 'Tribunals' },
      { type: 'list', items: [
        'A tribunal is an administrative body established to discharge quasi-judicial duties. It is neither a court nor an executive body, but stands midway between the two.',
        'Tribunals were created to enforce new rights arising from expanding State activity, to meet the demands of justice and, as the Law Commission noted, to relieve the pendency of cases in courts.',
        'A domestic tribunal is different: an agency that regulates the professional conduct of, and enforces discipline among, its members through investigative and adjudicatory powers, such as the disciplinary bodies of professional institutes.',
        'Statutory tribunals adjudicate disputes on specified matters and exercise only the jurisdiction given by the statute that creates them.'
      ] },
      { type: 'example', text: 'A shareholder oppressed by the majority goes to the NCLT, a statutory tribunal, under sections 241–242 of the Companies Act. A Company Secretary charged with professional misconduct appears before the ICSI’s Disciplinary Committee, a domestic tribunal. A tenant’s civil suit for an injunction goes to the Civil Judge, a court.' }
    ]
  },
  {
    id: 'drafting-09-t03', title: 'The Supreme Court',
    key: 'The Supreme Court (Art. 124) is the guardian of the Constitution and the highest court, with exclusive original jurisdiction in Centre–State and inter-State disputes (Art. 131), writ jurisdiction for fundamental rights (Art. 32), appellate jurisdiction, special leave against any court or tribunal except armed-forces tribunals (Art. 136), transfer, review and advisory jurisdiction (Art. 143); its law binds all courts (Art. 141).',
    body: [
      { type: 'p', text: 'The Constitution constitutes India as a sovereign democratic republic with a federal system, parliamentary government, an independent judiciary, guaranteed fundamental rights, and directive principles that, though not enforceable, are fundamental to governance. Article 124 provides that there shall be a Supreme Court of India consisting of the Chief Justice of India and other judges. Its sanctioned strength is 34, including the Chief Justice. It is the highest court and the guardian of the Constitution.' },
      { type: 'list', items: [
        'Original jurisdiction (exclusive), Article 131: disputes between the Government of India and one or more States, or between States.',
        'Writ jurisdiction, Article 32: enforcement of fundamental rights by writs. This jurisdiction is original but not exclusive, since High Courts also issue writs under Article 226.',
        'Appellate jurisdiction: appeals in constitutional, civil and criminal matters from High Courts, and statutory appeals (for example from the NCLAT, SAT and NCDRC).',
        'Special leave, Article 136: an extraordinary discretionary power to grant leave to appeal from any judgment, decree, order or sentence of any court or tribunal in India, except a tribunal constituted under a law relating to the Armed Forces.',
        'Transfer, Article 139A: power to withdraw cases from High Courts or transfer them between High Courts.',
        'Review, Article 137: power to review its own judgments.',
        'Advisory jurisdiction, Article 143: the President may refer a question of public importance, and the Court may report its opinion.',
        'Binding precedent, Article 141: the law declared by the Supreme Court binds all courts in India.'
      ] },
      { type: 'example', text: 'A dispute between two States over sharing a river’s water is raised in the Supreme Court’s original jurisdiction under Article 131 (subject to the separate inter-State river water law). A company aggrieved by an NCLAT order files a statutory appeal under section 423 of the Companies Act. A party who has lost before a High Court with no statutory appeal seeks special leave under Article 136.' }
    ]
  },
  {
    id: 'drafting-09-t04', title: 'The High Courts',
    key: 'High Courts issue writs under Art. 226 for fundamental rights and “any other purpose”, including where the cause of action arises within their territory; they hear appeals and revisions from subordinate courts, superintend all courts and tribunals in their territory (Art. 227), punish for contempt, and control the subordinate judiciary.',
    body: [
      { type: 'section', act: 'Constitution of India', sec: '226', name: 'Power of High Courts to issue certain writs', text: 'Every High Court shall have power, throughout the territories in relation to which it exercises jurisdiction, to issue to any person or authority, including in appropriate cases any Government, within those territories directions, orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, or any of them, for the enforcement of any of the rights conferred by Part III and for any other purpose.' },
      { type: 'list', items: [
        'Cause of action: the power may also be exercised by any High Court within whose territory the cause of action wholly or partly arises, even if the seat of the Government or authority, or the residence of the person, is outside it (Art. 226(2)).',
        'Wider than Article 32: the words “for any other purpose” let High Courts enforce legal rights beyond fundamental rights.',
        'Not in derogation: the power under Article 226 does not derogate from the Supreme Court’s power under Article 32(2).',
        'Appellate and revisional jurisdiction: High Courts hear appeals and revisions from subordinate courts.',
        'Superintendence, Article 227: over all courts and tribunals within their territories.',
        'Contempt: every High Court is a court of record with power to punish for contempt of itself (Art. 215).',
        'Administrative control: High Courts control the subordinate courts, which function under them.'
      ] },
      { type: 'h', text: 'The five writs' },
      { type: 'list', items: [
        'Habeas corpus: to produce a person detained and test the legality of the detention.',
        'Mandamus: to command a public authority to perform a public duty.',
        'Prohibition: to stop an inferior court or tribunal from exceeding its jurisdiction.',
        'Certiorari: to quash an order of an inferior court or tribunal made without jurisdiction or in breach of natural justice.',
        'Quo warranto: to ask by what authority a person holds a public office.'
      ] },
      { type: 'example', text: 'A GST officer in Delhi attaches the bank account of a Mumbai-based director whose bank branch is in Mumbai. The director may petition the Delhi High Court, where the order was made, or the Bombay High Court, if part of the cause of action, such as the freezing of the account, arose in Mumbai.' }
    ]
  },
  {
    id: 'drafting-09-t05', title: 'District courts, subordinate courts and revenue courts',
    key: 'Each district has parallel civil and criminal sides: the District Judge heads the civil courts (Senior and Junior Civil Judges below) and the Sessions Judge the criminal courts (Chief Judicial Magistrate and Judicial Magistrates below), usually the same officer as District and Sessions Judge; family courts rank with the District Judge; revenue courts (Tehsildar, SDO, Collector, Board of Revenue) belong to the State executive, not the judiciary.',
    body: [
      { type: 'p', text: 'District courts are established by State Governments for each district, or for more than one district, considering the number of cases and population, and are under the administrative control of the High Court. The district level has a dual structure running in parallel.' },
      { type: 'list', items: [
        'Civil side: the District Court, headed by the District Judge, with Additional and Assistant District Judges to share the load. Below are the subordinate civil courts, in ascending order, Civil Judge (Junior Division), and Civil Judge (Senior Division), under names that vary by State. The District Court also hears appeals from them.',
        'Criminal side: the Sessions Court, headed by the Sessions Judge, with Additional Sessions Judges. Below are the Judicial Magistrate of the second class, Judicial Magistrate of the first class and the Chief Judicial Magistrate (Metropolitan Magistrates and the Chief Metropolitan Magistrate in metropolitan areas).',
        'Family courts: deal only with matrimonial and family disputes; the Principal Judge ranks with the District Judge.',
        'Convergence at the top: the head of the district judiciary tries both civil and criminal cases and is designated District and Sessions Judge. The court of the District Judge is the highest civil court in the district, with judicial and administrative powers, including superintendence over the courts under it.'
      ] },
      { type: 'h', text: 'Revenue courts' },
      { type: 'p', text: 'Revenue courts are “courts” but not part of the judiciary, because they are administered by State Governments. They deal with land revenue, mutation, stamp duty, registration and similar matters. The hierarchy runs from the Tehsildar or Assistant Tehsildar, to the Sub-Divisional Officer, to the District Collector, to the Board of Revenue, the highest revenue authority in the State.' },
      { type: 'example', text: 'A buyer disputes the stamp duty assessed on her sale deed. She appeals to the Collector (Stamps) and then the Board of Revenue, which are revenue courts. A suit by her against the seller for specific performance goes to the Civil Judge (Senior Division) or District Court, depending on value, which are civil courts.' }
    ]
  },
  {
    id: 'drafting-09-t06', title: 'eCourts',
    key: 'The eCourts Mission Mode Project, based on the eCommittee’s 2005 national ICT policy and funded by the Department of Justice, computerises district courts; the National Judicial Data Grid (NJDG) gives case status, cause lists and orders, and the project’s success rests on free and open-source software, a core-periphery design and a citizen-centric focus.',
    body: [
      { type: 'p', text: 'The eCourts Project grew out of the “National Policy and Action Plan for Implementation of Information and Communication Technology (ICT) in the Indian Judiciary – 2005” submitted by the eCommittee of the Supreme Court, with the vision of transforming the judiciary through ICT. The eCommittee was constituted by the Government of India on a proposal from the Chief Justice of India to help formulate a national policy on computerising the judiciary.' },
      { type: 'p', text: 'The eCourts Mission Mode Project is a pan-India project, monitored and funded by the Department of Justice, Ministry of Law and Justice, for district courts. Its objectives are:' },
      { type: 'list', items: [
        'Efficient, time-bound, citizen-centric services as set out in the eCourts Litigant’s Charter.',
        'Decision support systems in courts.',
        'Automated processes for transparency of information to stakeholders.',
        'Higher judicial productivity, making justice delivery affordable, accessible, cost-effective, predictable, reliable and transparent.'
      ] },
      { type: 'p', text: 'The national portal ecourts.gov.in was launched on 7 August 2013. Through the National Judicial Data Grid (NJDG), district and taluka court complexes provide case status and cause lists, and upload orders and judgments; the NJDG is the national data warehouse of case data, analysed for policy and decision-making, with analytics and a judicial management information system.' },
      { type: 'h', text: 'Why it succeeded (eCommittee report)' },
      { type: 'list', items: [
        'Free and open-source software: perhaps the largest FOSS-based project in the world, saving an estimated ₹340 crore plus recurring licence costs.',
        'Core-periphery model: the core, set by the eCommittee, holds data for national policy; each High Court develops periphery modules under its own rules and manuals.',
        'Citizen-centric focus, with teamwork among judicial officers, court staff, the Department of Justice and the National Informatics Centre.'
      ] },
      { type: 'p', text: 'Applications developed include the Case Information System, e-filing, e-payment, the National Service and Tracking of Electronic Processes (NSTEP), video conferencing, virtual courts, the NJDG and mobile apps. The Supreme Court’s website offers cause lists, judgments, listing notices, e-SCR (reportable judgments), online appearances, live streaming and hybrid hearings. Parties can search case status, caveats and orders online.' }
    ]
  },
  {
    id: 'drafting-09-t07', title: 'Tribunals: constitutional basis, DRT and NCLT',
    key: 'Part XIV-A (Arts. 323A and 323B, added in 1976) lets Parliament set up administrative tribunals for service matters and Parliament or State legislatures set up tribunals for other matters; the DRT (s.3, RDB Act, 1993) is a single forum to adjudicate and execute bank debt recovery, and the NCLT (s.408, Companies Act, from 1 June 2016) consolidates the jurisdiction of the CLB, BIFR, AAIFR and the High Courts’ company jurisdiction.',
    body: [
      { type: 'p', text: 'Tribunals are part of the executive branch, given powers and duties to act judicially in settling disputes. They are quasi-judicial bodies that are less formal, less expensive and quicker than courts. Examples include the Central Administrative Tribunal (CAT), Income Tax Appellate Tribunal (ITAT), National Company Law Tribunal (NCLT), National Green Tribunal (NGT) and Securities Appellate Tribunal (SAT).' },
      { type: 'list', items: [
        'Part XIV-A was inserted by the Constitution (Forty-second Amendment) Act, 1976, with two articles.',
        'Article 323A: Parliament may by law provide for administrative tribunals for the Union and for each State or two or more States, for disputes on recruitment and conditions of service of public servants.',
        'Article 323B: Parliament or a State legislature may set up tribunals for other matters, such as tax, industrial and labour disputes, land reforms and elections.'
      ] },
      { type: 'h', text: 'Debts Recovery Tribunal (DRT)' },
      { type: 'p', text: 'DRTs are constituted under section 3 of the Recovery of Debts and Bankruptcy Act, 1993 (formerly the Recovery of Debts Due to Banks and Financial Institutions Act) for expeditious adjudication and recovery of debts due to banks and financial institutions, to reduce their non-performing assets. Earlier, separate proceedings had to be filed for adjudication and for execution in different courts. The DRT is now a single forum for both, and also hears applications under section 17 of the SARFAESI Act, 2002 against enforcement of security interests. Appeals lie to the Debts Recovery Appellate Tribunal (DRAT). The e-DRT project provides e-filing, e-payment, cause lists and case information.' },
      { type: 'h', text: 'National Company Law Tribunal (NCLT)' },
      { type: 'p', text: 'The NCLT is a quasi-judicial body exercising equitable jurisdiction previously exercised by the High Courts or the Central Government. It was constituted under section 408 of the Companies Act, 2013 with effect from 1 June 2016 and has power to regulate its own procedure. It consolidates the corporate jurisdiction of:' },
      { type: 'list', items: [
        'the Company Law Board;',
        'the Board for Industrial and Financial Reconstruction (BIFR);',
        'the Appellate Authority for Industrial and Financial Reconstruction (AAIFR); and',
        'the High Courts’ jurisdiction over winding up, compromises, arrangements, amalgamations and reduction of capital.'
      ] },
      { type: 'p', text: 'The NCLT is also the Adjudicating Authority for companies and LLPs under the Insolvency and Bankruptcy Code, 2016. Appeals lie to the NCLAT and from there to the Supreme Court.' }
    ]
  },
  {
    id: 'drafting-09-t08', title: 'Consumer commissions, MACT, CAT and NGT',
    key: 'Consumer disputes go to District (up to ₹50 lakh), State (₹50 lakh–₹2 crore) or National (above ₹2 crore) Commissions, which aim to decide within 3 months (5 if testing is needed) and accept e-filing through e-Daakhil; MACTs award motor-accident compensation; the CAT decides service disputes of government employees; the NGT decides environmental cases, aiming to dispose of them within 6 months.',
    body: [
      { type: 'h', text: 'Consumer commissions (Consumer Protection Act, 2019)' },
      { type: 'list', items: [
        'Three tiers: District Commission for consideration paid up to ₹50 lakh; State Commission above ₹50 lakh up to ₹2 crore; National Commission above ₹2 crore, for defects in goods or deficiency in services.',
        'Exclusions: services rendered free of charge or under a contract of personal service are not “services”.',
        'Time limits: every complaint is to be decided as expeditiously as possible, with an endeavour to decide within 3 months of notice to the opposite party, or 5 months if analysis or testing of commodities is needed.',
        'E-filing: the e-Daakhil portal allows online complaints, with e-notices, document downloads, video-conference hearings, filing of replies and rejoinders, and SMS and e-mail alerts.',
        'Mediation: with the consent of both parties, disputes may be referred to mediation.'
      ] },
      { type: 'h', text: 'Motor Accident Claims Tribunal (MACT)' },
      { type: 'p', text: 'MACTs decide claims for compensation for death, injury or damage to property arising from motor accidents. Victims, their legal heirs or advocates may file claims. MACTs are presided over by judicial officers from the State higher judicial service and are under the supervision of the High Court.' },
      { type: 'h', text: 'Central Administrative Tribunal (CAT)' },
      { type: 'p', text: 'The CAT, set up under the Administrative Tribunals Act, 1985 pursuant to Article 323A, is a multi-member body that decides cases filed by government employees alleging non-observance of their terms of service and related matters.' },
      { type: 'h', text: 'National Green Tribunal (NGT)' },
      { type: 'p', text: 'The NGT, set up under the National Green Tribunal Act, 2010, provides effective and expeditious disposal of cases on environmental protection and conservation of forests and natural resources, including enforcement of legal rights relating to the environment and relief and compensation for damage to persons and property. Its dedicated jurisdiction provides speedy environmental justice and reduces the burden on higher courts. It is mandated to endeavour to dispose of applications or appeals within 6 months of filing.' },
      { type: 'example', text: 'A buyer paid ₹1.2 crore for a flat that was never delivered. The complaint lies before the State Commission, because the consideration paid is between ₹50 lakh and ₹2 crore. She can file it on e-Daakhil and attend hearings by video conference.' }
    ]
  },
  {
    id: 'drafting-09-t09', title: 'Jurisdiction of civil courts',
    key: 'Civil courts try all suits of a civil nature unless cognizance is expressly or impliedly barred (s.9 CPC); jurisdiction is pecuniary, territorial (defendant’s residence, location of the subject matter, or place where the cause of action arose) and by subject matter; inherent lack of jurisdiction cannot be cured by consent; and a suit must be filed in the lowest court competent to try it (s.15).',
    body: [
      { type: 'p', text: 'Jurisdiction is the power of a court to hear and determine a cause and to exercise judicial power in relation to it, that is, its authority to decide matters litigated before it (Sukh Lal v. Tara Chand). It may be considered with reference to place, value and nature of the subject matter.' },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '9', name: 'Courts to try all civil suits unless barred', text: 'The Courts shall (subject to the provisions herein contained) have jurisdiction to try all suits of a civil nature excepting suits of which their cognizance is either expressly or impliedly barred.' },
      { type: 'list', items: [
        'Inherent lack of jurisdiction cannot be cured even by consent: if a court has no jurisdiction at all, the parties cannot confer it by agreement.',
        'The burden of proving that the court lacks jurisdiction lies on the party who disputes it.',
        'Pecuniary: the maximum value of the claim a forum can entertain, fixed by State civil courts Acts.',
        'Territorial: to ensure a smooth trial with least inconvenience, a suit cannot be filed anywhere a party chooses. Territorial jurisdiction arises from the residence or place of business of the defendant, the location of the immovable property in suit, or the place where the cause of action wholly or partly arose (ss.16–20).',
        'Subject matter: some matters go only to special forums, for example motor-accident claims to the MACT under the Motor Vehicles Act, and service disputes of government servants to administrative tribunals.',
        'Lowest grade: every suit shall be instituted in the court of the lowest grade competent to try it (s.15).'
      ] },
      { type: 'caselaw', text: 'Hriday Nath Roy v. Ram Chandra Barna Sarma (Calcutta High Court, Full Bench): jurisdiction must be considered with reference to place, value and nature of the subject matter; the classification into territorial, pecuniary and subject-matter jurisdiction is fundamental.', ref: 'cl-01' },
      { type: 'p', text: 'Where two or more courts have jurisdiction, the parties may by agreement choose one of them to the exclusion of the others; but they cannot confer jurisdiction on a court that has none. Under section 21, objections to territorial or pecuniary jurisdiction must be raised at the earliest opportunity in the court of first instance, and an appellate or revisional court will not entertain them later unless there has been a consequent failure of justice.' },
      { type: 'example', text: 'A Pune company and a Chennai supplier agree that “only the courts at Pune shall have jurisdiction”. Part of the cause of action arose in Pune (delivery was due there), so the clause is valid and excludes Chennai. A clause choosing the courts at Kolkata, where no part of the cause of action arose and neither party resides, would be ineffective.' }
    ]
  },
  {
    id: 'drafting-09-t10', title: 'Stay of suit and res judicata',
    key: 'To prevent parallel trials of the same matter in issue, a court stays a later suit where a previously instituted suit between the same parties is pending in a competent court in India (s.10), though a foreign suit is no bar; res judicata (s.11) bars a suit or issue directly and substantially in issue in a former suit between the same parties, heard and finally decided by a competent court.',
    body: [
      { type: 'h', text: 'Stay of suit (s.10 CPC)' },
      { type: 'p', text: 'To prevent courts of concurrent jurisdiction from simultaneously trying two parallel suits on the same matter in issue, the Code requires the court to stay the later suit where the matter in issue is directly and substantially in issue in a previously instituted suit between the same parties, pending in the same or another competent court in India. The court also has inherent power to stay proceedings. Key points:' },
      { type: 'list', items: [
        'The pendency of a suit in a foreign court does not prevent Indian courts from trying a suit on the same cause of action.',
        'An application for stay may be made at any stage of the suit.',
        'The court cannot refuse a stay merely on the ground of delay in applying.'
      ] },
      { type: 'h', text: 'Res judicata (s.11 CPC)' },
      { type: 'p', text: 'Res judicata brings finality to litigation. A final judgment of a court of competent jurisdiction is conclusive on the merits as to the rights of the parties and is an absolute bar to later action on the same claim. It applies where:' },
      { type: 'list', items: [
        'the matter directly and substantially in issue in the later suit was directly and substantially in issue in a former suit;',
        'between the same parties, or parties under whom they claim, litigating under the same title;',
        'in a court competent to try the later suit (or the suit in which the issue is subsequently raised); and',
        'the matter has been heard and finally decided.'
      ] },
      { type: 'p', text: '“Former suit” means a suit decided earlier, whatever the date of its institution. The matter must have been decided on the merits, that is, alleged by one party and denied by the other. Res judicata rests on convenience and public policy rather than absolute justice, and should not be hedged by technical interpretation.' },
      { type: 'example', text: 'A landlord sues a tenant for arrears, and the court holds after trial that the rent is ₹20,000, not ₹30,000 as claimed. In a later suit for arrears of a later period, the landlord cannot reopen the rate; the issue was directly and substantially in issue between the same parties and finally decided.' }
    ]
  },
  {
    id: 'drafting-09-t11', title: 'Plaint and summons',
    key: 'A suit begins with a plaint, filed with the documents sued on and a list of documents (else they need leave later); a plaint is returned if filed in the wrong court and rejected (O.VII r.11) if it discloses no cause of action, is undervalued or insufficiently stamped and not corrected in time, or appears barred by law; the defendant is then summoned, by substituted service (affixing or newspaper publication) if he evades service.',
    body: [
      { type: 'h', text: 'Plaint' },
      { type: 'p', text: 'Filing a plaint sets the civil legal machinery in motion; it is the starting point of the pleadings. The law prescribes no rigid format, but it prescribes minimum contents (Order VII).' },
      { type: 'list', items: [
        'The plaintiff annexes a list of the documents produced with the plaint and files additional copies as required.',
        'Where he sues on a document in his possession or power, he must produce it with the plaint; if it is not in his possession, he must state in whose possession it is.',
        'A document that should have been produced with the plaint but was not cannot be received in evidence at the hearing without the court’s leave.',
        'If the court finds that the plaint should have been presented to another court, it returns the plaint and informs the plaintiff (O.VII r.10).'
      ] },
      { type: 'p', text: 'Rejection of plaint (O.VII r.11): the court rejects the plaint (i) where it does not disclose a cause of action; (ii) where the relief is undervalued and the plaintiff fails to correct the valuation within the time fixed; (iii) where the relief is properly valued but the court fee or stamp paid is insufficient and the plaintiff fails to make it good; and (iv) where the suit appears from the plaint to be barred by any law. Rejection on these grounds does not by itself bar presentation of a fresh plaint (O.VII r.13).' },
      { type: 'h', text: 'Summons' },
      { type: 'p', text: 'Once a suit is duly instituted, a summons is issued to the defendant to appear and answer the claim (Order V). The summons commences the action against the defendant and is the means by which the court acquires jurisdiction over him: it requires the proper officer to notify him that an action has been begun and that he must appear on a named day and answer.' },
      { type: 'list', items: [
        'The defendant may appear in person, by a duly instructed pleader, or by a pleader accompanied by a person able to answer all material questions.',
        'To speed things up, the court may direct the written statement to be filed on the date of appearance; failure may lead to an ex parte decree.',
        'Substituted service: where the defendant is keeping out of the way to avoid service, or the summons cannot be served in the ordinary way, the court orders service by affixing a copy on a conspicuous part of his house, or by advertisement in a daily newspaper circulating where he last resided, carried on business or personally worked for gain, and fixes a time for his appearance.',
        'Summons may today also be served by courier, fax and e-mail as the rules permit.'
      ] },
      { type: 'example', text: 'A plaint seeking recovery of ₹8 lakh on a promissory note annexes the original note and a list of documents. The defendant cannot be found at his last address, and his neighbours say he is avoiding the bailiff. The court orders the summons to be affixed on his door and published in a local daily, and fixes a date four weeks later.' }
    ]
  },
  {
    id: 'drafting-09-t12', title: 'Appearance, adjournments and ex parte decrees',
    key: 'Non-appearance has consequences under Order IX: if neither party appears or the plaintiff fails to pay process fees the suit may be dismissed, if only the defendant appears the suit is dismissed except as admitted, and if the defendant is absent despite service the suit proceeds ex parte; adjournments are discretionary and limited; an ex parte decree may be challenged by appeal, review or an application to set it aside on sufficient cause.',
    body: [
      { type: 'h', text: 'Appearance of parties (Order IX)' },
      { type: 'list', items: [
        'On the day fixed in the summons the defendant must appear and answer, and the parties must attend unless the hearing is adjourned.',
        'If the summons was not served because the plaintiff failed to pay the court fee or postal charges, the court may dismiss the suit.',
        'If neither party appears, the court may dismiss the suit; this does not bar a fresh suit on the same cause of action.',
        'If the defendant appears and the plaintiff does not, the court dismisses the suit, unless the defendant admits the claim wholly or partly, in which case a decree is passed to that extent.',
        'If the plaintiff shows sufficient cause, the court restores the suit; courts construe sufficient cause liberally to advance justice, so restoration is not ordinarily refused.'
      ] },
      { type: 'h', text: 'Adjournments (Order XVII)' },
      { type: 'p', text: 'Courts may adjourn a hearing to a future date, but adjournments sought by parties are a major cause of delay. Granting them is discretionary, and the rules are strict if applied in their true spirit: no more than three adjournments to a party during the hearing of a suit, and costs for each adjournment.' },
      { type: 'h', text: 'Ex parte decrees' },
      { type: 'p', text: 'A decree may be passed against a defendant without hearing him:' },
      { type: 'list', items: [
        'where a party required to file a written statement fails to do so within the time permitted or fixed, the court pronounces judgment against him or makes such order as it thinks fit, and a decree is drawn up;',
        'where the defendant has not filed a pleading, the court may pronounce judgment on the facts in the plaint, except against a person with a disability;',
        'where the plaintiff appears and the defendant, though duly served, does not appear when the suit is called for hearing, the court may hear the suit ex parte.'
      ] },
      { type: 'p', text: 'A defendant against whom an ex parte decree is passed may: (i) appeal against the decree; (ii) apply for review; or (iii) apply to the same court to set it aside (O.IX r.13) by showing that summons was not duly served or that he was prevented by sufficient cause from appearing. “Sufficient cause” is not defined and depends on the facts; setting aside is not a matter of right. Until set aside on appeal or by the same court, an ex parte decree is as effective as any other.' },
      { type: 'example', text: 'A defendant misses the hearing because he was admitted to hospital that morning, and an ex parte decree is passed. Within 30 days he applies under Order IX rule 13 with the hospital’s discharge summary. That is sufficient cause, and the court sets aside the decree, usually on terms as to costs.' }
    ]
  },
  {
    id: 'drafting-09-t13', title: 'Interim relief, written statement, examination of parties and documents',
    key: 'Interlocutory orders preserve the status quo pending trial, most commonly by injunction; the written statement must deny each allegation specifically, since an allegation not denied is deemed admitted; at the first hearing the court records admissions and denials and may pass judgment on admissions; and all documents relied on must be produced before settlement of issues, or they are inadmissible later.',
    body: [
      { type: 'h', text: 'Interlocutory proceedings' },
      { type: 'p', text: 'Litigation takes a long time, and the court may need to preserve the position as it stood on the date of the suit, the status quo. Interlocutory orders are provisional, interim or temporary; they do not decide the cause of action but some intervening matter. An application for interim relief is moved with the suit or later; the court either grants relief ex parte or issues an urgent notice for a short reply. The most common interlocutory relief is a temporary injunction (Order XXXIX).' },
      { type: 'h', text: 'Written statement (Order VIII)' },
      { type: 'list', items: [
        'The defendant files a written statement of his defence, with a list of documents relied on, within 30 days of service of summons, extendable by the court to 90 days (120 days, strictly, in commercial suits).',
        'Pleas that the suit is not maintainable, or that the transaction is void or voidable, must be specifically raised.',
        'A general denial is not enough; denial must be specific and not evasive, answering the point of substance.',
        'Every allegation of fact in the plaint not denied specifically or by necessary implication, or stated to be not admitted, is deemed to be admitted, except against a person with a disability.'
      ] },
      { type: 'h', text: 'Examination of parties (Order X)' },
      { type: 'p', text: 'At the first hearing the court ascertains from each party or his pleader whether he admits or denies the allegations of fact in the plaint or written statement, and records the admissions and denials; the examination may be oral. Where facts are admitted in the pleadings or otherwise, orally or in writing, the court may at any stage, on application or of its own motion, make such order or give such judgment as it thinks fit on those admissions (O.XII r.6).' },
      { type: 'h', text: 'Production of documents (Orders XI–XIII)' },
      { type: 'list', items: [
        'Parties must produce, at or before settlement of issues, all documentary evidence in their possession or power on which they intend to rely and which has not already been filed.',
        'A document that should have been produced but was not is not admissible later, save with the court’s leave.',
        'Objection to the mode of proof must be taken when the document is tendered in evidence; if it is exhibited without objection, the court should not entertain such an objection at the final stage.',
        'A document a party is called on to admit, if not specifically denied, is deemed admitted, though the court may for recorded reasons require it to be proved.'
      ] },
      { type: 'example', text: 'A plaint alleges that the defendant received ₹10 lakh by RTGS on 3 March. The written statement says only “the contents of para 5 are denied”. That is an evasive denial: it does not say whether the money was received. The court may treat the receipt as admitted and pass a decree on admission for that amount.' }
    ]
  },
  {
    id: 'drafting-09-t14', title: 'Issues, witnesses, affidavits, arguments, judgment and decree',
    key: 'The court frames issues on the material propositions of fact or law on which the parties differ, may try jurisdiction or a legal bar first, takes evidence of witnesses (listed within 15 days of issues), may accept proof by affidavit subject to cross-examination, hears final arguments, pronounces judgment ideally within 30 days, draws up the decree within 15 days, and awards costs, including compensatory costs for false or vexatious claims.',
    body: [
      { type: 'h', text: 'Framing of issues (Order XIV)' },
      { type: 'p', text: 'At the first hearing, after reading the plaint and written statement and examining the parties, the court ascertains the material propositions of fact or law on which the parties are at variance and frames issues on them. Issues may be framed from allegations on oath, answers to interrogatories or the contents of documents. The court must pronounce judgment on all issues. But if the case may be disposed of on an issue of law alone relating to (i) the jurisdiction of the court or (ii) a bar to the suit created by law, it may try that issue first. Where no further evidence is needed and no injustice will result, the court may decide the issues forthwith (Order XV).' },
      { type: 'h', text: 'Witnesses (Orders XVI and XVIII)' },
      { type: 'list', items: [
        'Within 15 days of the settlement of issues, or as directed, parties file lists of the witnesses they propose to call to give evidence or produce documents.',
        'The judge records, or has mechanically recorded, the substance of the evidence; witnesses may be examined on commission. A missing signature on part of a deposition does not invalidate it.',
        'The court may inspect any property or thing in question, recall and question any witness, and of its own motion summon any person, including a stranger to the suit.',
        'A witness who fails to attend without lawful excuse, whose evidence is material, may be arrested with or without bail; the order is withdrawn if he appears.'
      ] },
      { type: 'h', text: 'Affidavits (Order XIX)' },
      { type: 'p', text: 'The court may for sufficient reason order any fact to be proved by affidavit, or allow a witness’s affidavit to be read, on reasonable conditions; it may still require the deponent to be produced for cross-examination. An affidavit must contain only facts within the deponent’s own knowledge, except on interlocutory applications, where statements of belief are allowed with their grounds. Affidavits must be properly verified, to test genuineness and fix responsibility; an unverified affidavit is no affidavit, though the court may allow a proper one to be filed instead of rejecting it. Interlocutory applications may be decided on affidavits.' },
      { type: 'h', text: 'Arguments, judgment, decree and costs' },
      { type: 'list', items: [
        'Final arguments: after documents are exhibited and witnesses examined and cross-examined, each side summarises its case in the light of the other side’s evidence.',
        'Judgment: the judge’s statement of the grounds of a decree, pronounced in open court within 30 days of the end of arguments, or within 60 days for exceptional reasons recorded. Its last paragraph states precisely the relief granted.',
        'Decree: to be drawn up within 15 days of judgment.',
        'Costs: the court may award costs, costs for delay where a party fails to take a step or obtains an adjournment, and compensatory costs (s.35A) where a claim or defence is false or vexatious to the knowledge of the party who raised it.',
        'Execution: the decree is then implemented through the process of the court (Order XXI).'
      ] }
    ]
  },
  {
    id: 'drafting-09-t15', title: 'Criminal trials: warrant cases',
    key: 'A warrant case relates to an offence punishable with death, life imprisonment or imprisonment exceeding two years; charges must be framed in writing, the accused must appear personally and receive copies of the police report and documents, and the trial runs through FIR, investigation, charge, plea, prosecution evidence, the accused’s statement, defence evidence and judgment (now under the BNSS, 2023).',
    body: [
      { type: 'p', text: 'The module explains criminal trials under the Code of Criminal Procedure, 1973. From 1 July 2024 the Code has been replaced by the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), which keeps the same three kinds of trial. Corresponding BNSS sections are given in brackets.' },
      { type: 'p', text: 'A warrant case relates to an offence punishable with death, imprisonment for life or imprisonment for a term exceeding two years (CrPC s.2(x); BNSS s.2(1)). It begins with an FIR at a police station or a complaint before a Magistrate. Offences triable exclusively by the Court of Session are committed to it by the Magistrate.' },
      { type: 'list', items: [
        'Charges must be framed in writing.',
        'The personal appearance of the accused is required, unless exempted.',
        'A warrant case cannot be converted into a summons case.',
        'The accused may cross-examine prosecution witnesses at more than one stage in a complaint case.',
        'The Magistrate must ensure the accused receives copies of the police report, FIR, recorded statements and other documents (CrPC s.207; BNSS s.230).'
      ] },
      { type: 'h', text: 'Stages when instituted on a police report (CrPC ss.238–250; BNSS ss.261–273)' },
      { type: 'list', items: [
        'First Information Report (CrPC s.154; BNSS s.173): information about a cognizable offence given to the police, which sets the case in motion; BNSS also allows e-FIRs.',
        'Investigation: the investigating officer examines facts, collects evidence and records statements, then files a police report (charge-sheet) before the Magistrate.',
        'Charge: if the accused is not discharged on the police report and documents, the court frames a written charge.',
        'Plea of guilty (CrPC s.241; BNSS s.264): the accused may plead guilty; the judge must be satisfied that the plea is voluntary and may, in his discretion, convict.',
        'Prosecution evidence: if the accused pleads not guilty, the prosecution examines its witnesses (examination-in-chief), subject to cross-examination; the court may summon witnesses or order documents to be produced.',
        'Statement of the accused (CrPC s.313; BNSS s.351): the accused is questioned to explain the circumstances against him; the statement is not on oath and may be taken into account.',
        'Defence evidence: oral and documentary.',
        'Judgment: acquittal or conviction with reasons; on conviction, the court hears the accused on sentence.'
      ] },
      { type: 'h', text: 'Stages when instituted on a private complaint' },
      { type: 'p', text: 'If the police refuse to register an FIR, the informant may approach the Magistrate, who may direct investigation (CrPC s.156(3); BNSS s.175(3)) or take cognizance of a complaint (CrPC s.200; BNSS s.223). The Magistrate examines the complainant and witnesses on oath and may order an inquiry or police investigation. If there is no sufficient ground, he dismisses the complaint with reasons; if there is, he issues a summons or warrant for the accused, and the trial proceeds with evidence taken before charge.' },
      { type: 'example', text: 'A company’s director is accused of criminal breach of trust, punishable with imprisonment up to seven years. It is a warrant case: the Magistrate frames a written charge after reading the charge-sheet, and the director must ordinarily attend unless his personal appearance is dispensed with.' }
    ]
  },
  {
    id: 'drafting-09-t16', title: 'Summons cases and summary trials',
    key: 'A summons case relates to an offence punishable with imprisonment up to two years; no written charge is framed, the particulars are stated to the accused, who need not always appear, and the Magistrate may convert it into a warrant case; summary trials, for offences up to two years (three years under the BNSS) by specified Magistrates, follow the summons procedure, and imprisonment cannot exceed three months.',
    body: [
      { type: 'h', text: 'Summons cases (CrPC ss.251–259; BNSS ss.274–282)' },
      { type: 'p', text: 'A summons case is one relating to an offence that is not a warrant case, that is, punishable with imprisonment of two years or less, or fine (CrPC s.2(w)). The Magistrate may convert it into a warrant case if, in an offence punishable with more than six months’ imprisonment, he thinks it ought to be tried as one in the interests of justice.' },
      { type: 'list', items: [
        'Can be converted into a warrant case; a warrant case cannot be converted into a summons case.',
        'The accused need not appear personally if exempted; petty offences may even be pleaded guilty by post.',
        'No written charge: the particulars of the offence are stated orally.',
        'The accused ordinarily gets one opportunity to cross-examine each witness.'
      ] },
      { type: 'list', items: [
        'Pre-trial: FIR or complaint and investigation, where applicable.',
        'Particulars: when the accused appears, the Magistrate states the particulars of the offence.',
        'Plea of guilty: recorded as nearly as possible in the accused’s words; the Magistrate may convict.',
        'Plea by post: in petty cases the accused may send a letter pleading guilty with the fine specified in the summons.',
        'Evidence: if he does not plead guilty, the prosecution and defence evidence are taken by a simple procedure.',
        'Judgment: there is no separate hearing on sentence; acquittal or conviction may be appealed as the law allows.'
      ] },
      { type: 'h', text: 'Summary trials (CrPC ss.260–265; BNSS ss.283–288)' },
      { type: 'p', text: 'Summary trials decide small cases in one or two hearings, to reduce the courts’ burden and save time and money.' },
      { type: 'list', items: [
        'Under the CrPC, the Chief Judicial Magistrate, a Metropolitan Magistrate or a specially empowered first-class Magistrate could try summarily offences not punishable with death, life imprisonment or imprisonment exceeding two years, and listed offences such as petty theft (s.260). A second-class Magistrate, if empowered, could try summarily only offences punishable with fine or imprisonment up to six months (s.261).',
        'Under BNSS s.283, certain offences must be tried summarily, and a Magistrate may, after hearing the accused, try summarily any offence punishable with imprisonment up to three years.',
        'The procedure is that of a summons case.',
        'No sentence of imprisonment exceeding three months may be passed on a summary conviction.',
        'The record and judgment contain the substance of the evidence and a brief statement of the reasons for the finding.'
      ] },
      { type: 'p', text: 'Correction: the module says summary trials are for offences punishable with not more than six months; that limit applies only to summary trials by second-class Magistrates. The general limit was two years under the CrPC and is three years under the BNSS.' }
    ]
  },
  {
    id: 'drafting-09-t17', title: 'Appellate forums',
    key: 'Appeals correct judicial error: under the CPC, appeals lie from decrees and from the orders listed in s.104 and Order XLIII, within 90 days to the High Court and 30 days to the District Court (delay needs condonation); criminal appeals go to the Sessions Court and High Court; Art. 136 is a residual discretionary power, not a regular appeal; tribunals have their own appellate tribunals; and an appeal is not by itself a stay.',
    body: [
      { type: 'p', text: 'Any society that upholds the rule of law provides for appeals, because judges, however eminent, are human and can err, and the errors of men should not operate to the disadvantage of litigants. An appeal is the opportunity to correct judicial orders that would otherwise operate unjustly. The CPC, the criminal procedure code and many special laws provide for appeals.' },
      { type: 'list', items: [
        'Civil appeals: an appeal lies from a decree (first appeal under s.96; second appeal to the High Court on a substantial question of law under s.100) or from an appealable order. Not every order is appealable: they are listed in section 104 and Order XLIII.',
        'Limitation: 90 days for an appeal to the High Court and 30 days for an appeal to any other court, from the date of the decree or order (Limitation Act, 1963, Arts. 116–117). After expiry, an application for condonation of delay with sufficient cause is needed (s.5).',
        'Criminal appeals: appeals to the Sessions Court and to the High Court follow largely the same rules; the High Court, as the highest court in the State, is the forum for the more serious cases. Thus the District and Sessions Courts and the High Courts are the most common appellate forums.',
        'Supreme Court: the court of last resort with wide plenary powers. Article 136 is not a regular forum of appeal but a residual provision allowing it to interfere, in its discretion, with any judgment or order of any court or tribunal in India.',
        'Tribunal appeals: statutes that set up tribunals create appellate forums, such as the NCLAT from the NCLT, the SAT from SEBI, and the DRAT from the DRT. Some, like the Companies Act (s.423) and SEBI Act (s.15Z), send appeals from the appellate tribunal directly to the Supreme Court, not the High Court.'
      ] },
      { type: 'p', text: 'An appeal does not operate as a stay of proceedings under the decree or order appealed from, unless the appellate court directs otherwise; execution of the lower court’s decree is not stayed merely because an appeal has been filed (Order XLI rule 5). An appellant who wants a stay must apply for it, and the court may require security.' },
      { type: 'example', text: 'A company loses before the NCLT on 1 April. It may appeal to the NCLAT within 45 days (extendable by 45 days for sufficient cause), and from the NCLAT to the Supreme Court on a question of law within 60 days. Filing the appeal does not stop the NCLT order operating; the company must ask the NCLAT for an interim stay.' }
    ]
  },
  {
    id: 'drafting-09-t18', title: 'Reference to the High Court in criminal cases',
    key: 'A court subordinate to the High Court must refer a pending case to the High Court (CrPC s.395; BNSS s.436) when it involves a real question about the validity of an Act, Ordinance or Regulation which it thinks is invalid but which the High Court or Supreme Court has not so declared, stating its own opinion and reasons; a reference cannot be made merely to resolve conflicting rulings.',
    body: [
      { type: 'p', text: 'Section 395(1) of the Code of Criminal Procedure (now section 436 of the BNSS) empowers, and requires, a court subordinate to the High Court to refer a case to the High Court when:' },
      { type: 'list', items: [
        'The pending case involves a question as to the validity of an Act, Ordinance or Regulation, or of a provision in one, the determination of which is necessary to dispose of the case. A mere plea by a party challenging validity is not enough; the court itself must be satisfied that a real and substantial question of validity is involved.',
        'The court is of opinion that the Act, Ordinance or Regulation is invalid or inoperative, but it has not been so declared by the High Court to which it is subordinate or by the Supreme Court.',
        'The court states the case, setting out its opinion and the reasons for the reference.'
      ] },
      { type: 'p', text: 'Under section 395(2), a Court of Session or Metropolitan Magistrate may also refer any other question of law arising in a case pending before it.' },
      { type: 'list', items: [
        'No reference merely to resolve a conflict of authority among High Courts: the referring court must follow the law laid down by the High Court to which it is subordinate.',
        'The referring court must give its own opinion on the point, because the High Court does not answer hypothetical questions of law, however interesting or important.',
        'Pending the decision, the court may commit the accused to jail or release him on bail.'
      ] },
      { type: 'example', text: 'A Magistrate trying a prosecution under a State Act that criminalises a form of trade notices that the provision appears to conflict with a Central Act on the same subject. No court has yet declared it invalid. He states the case, gives his opinion that the provision is repugnant and inoperative, and refers it to the High Court before deciding the prosecution.' }
    ]
  },
  {
    id: 'drafting-09-t19', title: 'Criminal revision: sections 397 to 399',
    key: 'The High Court and the Sessions Judge may call for the record of any inferior criminal court within their jurisdiction to check the correctness, legality or propriety of a finding, sentence or order and the regularity of proceedings (s.397; BNSS s.438); revision is barred against interlocutory orders, only one revision lies (to either court), the court may order further inquiry (s.398), and a Sessions Judge in revision has the High Court’s powers (s.399).',
    body: [
      { type: 'p', text: 'Sections 397 to 401 of the CrPC (BNSS ss.438–442) confer revisional jurisdiction on the High Court and the Court of Session, in pending and decided cases. Revision gives superior criminal courts a paternal or supervisory jurisdiction to correct miscarriages of justice arising from a misconception of law, irregular procedure, neglect of proper precautions or apparent harshness, whether harming the maintenance of law and order or causing undeserved hardship to individuals.' },
      { type: 'h', text: 'Conditions (s.397(1))' },
      { type: 'list', items: [
        'The proceeding must be of an inferior criminal court. All Magistrates, judicial or executive, original or appellate, are inferior to the Sessions Judge; the Sessions Judge is inferior to the High Court. A civil or revenue court acting under section 340 is not an inferior criminal court.',
        'The inferior court must be within the local limits of the revisional court’s jurisdiction.',
        'The purpose must be to satisfy the revisional court as to the correctness, legality or propriety of a finding, sentence or order, or the regularity of the proceedings.',
        '“Proceeding” is wide: any judicial proceeding before an inferior criminal court, even if not about a specific offence. The test is the nature of the court, not of the proceeding.'
      ] },
      { type: 'p', text: 'The revisional court may interfere at any stage and is duty-bound to do so where a person is illegally prosecuted or harassed, or a material error of law or procedure has caused a miscarriage of justice, such as wrong exercise or non-exercise of jurisdiction or improper appreciation of evidence. It may order the release of the accused on bail or bond pending revision. Dismissal of a revision by the High Court without reasons is unsustainable.' },
      { type: 'h', text: 'Limits' },
      { type: 'list', items: [
        'Interlocutory orders (s.397(2)): no revision lies against an interlocutory order, to avoid delay. The test is whether the order finally decides the rights of the parties or leaves the case alive; bail and adjournment orders are interlocutory. The Supreme Court construes the bar liberally in favour of the accused, so “intermediate” or “quasi-final” orders remain revisable.',
        'No second revision (s.397(3)): a person who has applied to the Sessions Judge cannot apply again to the High Court, and vice versa. He may go directly to the High Court, but ordinarily should first approach the Sessions Judge unless exceptional grounds exist.'
      ] },
      { type: 'h', text: 'Further inquiry and Sessions Judge’s powers' },
      { type: 'list', items: [
        'Section 398: on examining the record, the revisional court may direct further inquiry, a supplemental inquiry on fresh evidence, for example into a complaint dismissed or an accused discharged.',
        'Section 399: in a proceeding whose record he has called for, the Sessions Judge may exercise all the High Court’s powers under section 401(1), with sub-sections (2) to (5) applying. His decision on a person’s revision application is final, and no further revision at that person’s instance lies to the High Court or any other court.',
        'An Additional Sessions Judge has the same powers in any case transferred to him by the Sessions Judge.'
      ] }
    ]
  },
  {
    id: 'drafting-09-t20', title: 'The High Court’s revisional powers (section 401)',
    key: 'In revision the High Court may exercise most appellate powers, suo motu or on petition, but cannot convert an acquittal into a conviction (it may order retrial for gross miscarriage of justice), must hear the accused only before an order prejudicial to him, will not entertain revision by a party who could have appealed, may treat a revision as an appeal, may enhance a grossly inadequate sentence after notice, and does not re-appreciate evidence.',
    body: [
      { type: 'p', text: 'Section 401 (BNSS s.442) gives the High Court discretionary revisional jurisdiction, exercised sparingly, to decide questions of legality, propriety, regularity or correctness of a finding, sentence or order of an inferior criminal court. It may act suo motu or on the petition of an aggrieved party or any other person, and may direct a tender of pardon to an accused.' },
      { type: 'h', text: 'Revision compared with appeal' },
      { type: 'list', items: [
        'In appeal the High Court may reverse an acquittal into a conviction; in revision it cannot (s.401(3)), nor can it do so indirectly by ordering a retrial for that purpose.',
        'In appeal it interferes if satisfied of the accused’s guilt; in revision only where a miscarriage of justice is shown.',
        'An appeal cannot be dismissed without hearing the accused; in revision the accused must be heard only if the order will prejudice him (s.401(2)).',
        'Revision is in some ways wider: the High Court can correct procedural irregularities that come to its notice, and a revision does not abate on the death of the accused.'
      ] },
      { type: 'h', text: 'Limits and special powers' },
      { type: 'list', items: [
        'No revision at the instance of a person whose revision before the Sessions Judge has been decided (s.399(3)).',
        'No revision by a party who could have appealed but did not (s.401(4)); but the High Court may still act suo motu, including to enhance sentence.',
        'Revision may be treated as an appeal (s.401(5)) where an appeal lay but the petitioner filed a revision under an erroneous belief that it did not, and it is in the interests of justice.',
        'No revision against interlocutory orders (s.397(2)).',
        'An acquittal resting on an invalid compounding of an offence may be set aside in revision.',
        'Retrial may be ordered only in exceptional cases of patent illegality or gross miscarriage of justice where the interests of public justice require it, not merely because evidence was misappreciated or a provision wrongly read.'
      ] },
      { type: 'h', text: 'Sentence' },
      { type: 'list', items: [
        'Enhancement: only where the sentence is manifestly and grossly inadequate, and only after giving the accused an opportunity to show cause. The District Magistrate, Sessions Judge or Government pleader may draw the High Court’s attention to it, or the High Court may act suo motu. The High Court may enhance up to the maximum provided by law (now the Bharatiya Nyaya Sanhita, 2023), save in cases tried by Magistrates, where the Magistrate’s limits apply.',
        'Reduction: after hearing the Government pleader, a sentence that is too severe may be reduced, but not below any statutory minimum.'
      ] },
      { type: 'p', text: 'Fact-finding: the High Court’s revisional jurisdiction is confined essentially to questions of law. It does not re-appreciate evidence, normally does not disturb concurrent findings of fact, and does not examine the sufficiency of material before the lower court; but it must ensure that natural justice is observed.' }
    ]
  },
  {
    id: 'drafting-09-t21', title: 'Reference to the High Court in civil cases',
    key: 'Under s.113 and Order XLVI a subordinate court may refer a question of law or usage to the High Court when it entertains a reasonable doubt, and must refer when it thinks an Act, Ordinance or Regulation necessary to the case is invalid but undeclared; it states the facts, the point of doubt and its own opinion, hears the parties first, notifies them and forwards the record; under O.XLVI r.7 a District Court refers jurisdictional errors about Small Cause suits.',
    body: [
      { type: 'list', items: [
        'Section 113 and Order XLVI rule 1: a court may state a case and refer it for the opinion of the High Court where, before or on hearing a suit or appeal in which the decree is not appealable, or in execution of such a decree, a question of law or usage having the force of law arises on which it entertains reasonable doubt. A reference should be made only on a genuine doubt of the presiding judge, not on the importunity of pleaders.',
        'Proviso (added in 1951): where the court is satisfied that a case before it involves a question as to the validity of an Act, Ordinance or Regulation, the determination of which is necessary for the disposal of the case, and is of opinion that it is invalid or inoperative but it has not been so declared by the High Court of that State or the Supreme Court, it shall state a case setting out its opinion and reasons and refer it to the High Court.'
      ] },
      { type: 'h', text: 'Reasonable doubt' },
      { type: 'p', text: 'A subordinate court cannot entertain a reasonable doubt on a point clearly decided by its High Court, unless the Supreme Court has cast doubt on that ruling. An appellate court with no jurisdiction to hear the appeal has no jurisdiction to make a reference.' },
      { type: 'h', text: 'Mode of reference' },
      { type: 'list', items: [
        'Draw up a statement of the facts.',
        'State the point on which doubt is entertained.',
        'State the court’s own opinion on the point.',
        'Each must be precise and clear, or the High Court may return the reference for amendment (O.XLVI r.5).'
      ] },
      { type: 'h', text: 'Order XLVI rule 7' },
      { type: 'p', text: 'A District Court may refer a case to the High Court where it appears that a subordinate court, by erroneously holding a suit to be cognizable, or not cognizable, by a Court of Small Causes, has failed to exercise a jurisdiction vested in it or exercised one not vested in it. The District Court must first itself be of that opinion; it then has a discretion to refer, unless a party requires it, in which case it must. A Subordinate Judge sitting in appeal who thinks such a reference should be made submits the record to the District Judge with reasons. The true character of the suit must be described precisely in the heading.' },
      { type: 'h', text: 'Procedure under the civil rules of practice' },
      { type: 'list', items: [
        'The parties must have an opportunity to show cause against the reference; the order of reference certifies this and records their objections.',
        'The court notifies the parties present that their attendance in the High Court is not obligatory and that any party wishing to attend must enter appearance at the Deputy Registrar’s office by a specified date, not less than one month after the reference, and certifies that notice was given.',
        'Under rule 7 the court does not submit its opinion on the merits (Ganga Datt v. Mandir Narayan Deota, AIR 1953 HP 31).',
        'The record of the suit, any execution or later proceedings, and connected records are forwarded with the order.',
        'If the High Court has not replied or fixed a date within two months, the Registrar’s attention is drawn to it.'
      ] }
    ]
  },
  {
    id: 'drafting-09-t22', title: 'Review under the Code of Civil Procedure',
    key: 'Review (s.114, O.XLVII) is reconsideration by the same court, available to a person aggrieved by a decree or order not appealed (though appealable), not appealable, or on a Small Causes reference, only for discovery of new and important evidence not available despite due diligence, an error apparent on the face of the record, or any other analogous sufficient reason; it is not an appeal in disguise.',
    body: [
      { type: 'p', text: 'Review is re-examination or reconsideration of its own decision by the same court. It rests on two maxims: actus curiae neminem gravabit (an act of the court shall prejudice no one) and lex non cogit ad impossibilia (the law does not compel a person to do the impossible).' },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '114', name: 'Review', text: 'Subject as aforesaid, any person considering himself aggrieved (a) by a decree or order from which an appeal is allowed by this Code, but from which no appeal has been preferred, (b) by a decree or order from which no appeal is allowed by this Code, or (c) by a decision on a reference from a Court of Small Causes, may apply for a review of judgment to the Court which passed the decree or made the order, and the Court may make such order thereon as it thinks fit.' },
      { type: 'p', text: 'An aggrieved person is one who has suffered a legal grievance: a decision that wrongfully affects his title or deprives him of something to which he is entitled. Section 114 confers the substantive power; Order XLVII rule 1 sets its limits.' },
      { type: 'h', text: 'Grounds (Order XLVII rule 1)' },
      { type: 'list', items: [
        'Discovery of new and important matter or evidence: the applicant must show that the evidence existed and was of undoubted character, was so material that its absence might cause a miscarriage of justice, and could not with reasonable care and diligence have been produced when the decree was passed; there must be no remissness on his part.',
        'Mistake or error apparent on the face of the record: so manifest and clear that no court would allow it to stand, visible on a mere perusal of the record without other evidence. It may be of fact or law, for instance overlooking a well-known authority or an existing Supreme Court decision taking a contrary view. An ordinary error of law, or failure to interpret a complicated point correctly, is not such an error; nor is failure to consider a High Court decision. By the 1976 Explanation, a later contrary decision of the Supreme Court or a larger bench is not a ground.',
        'Any other sufficient reason: a reason at least analogous to the first two (Chhajju Ram v. Neki).'
      ] },
      { type: 'caselaw', text: 'Lily Thomas v. Union of India, AIR 2000 SC 1650: review lies only to correct a mistake, not to substitute a view; it cannot be an appeal in disguise, and the mere possibility of two views is no ground for review.', ref: 'cl-02' },
      { type: 'caselaw', text: 'Chhajju Ram v. Neki (Privy Council, 1922): “any other sufficient reason” in Order XLVII means a reason at least analogous to those specified in the rule.', ref: 'cl-03' },
      { type: 'h', text: 'Review and appeal' },
      { type: 'list', items: [
        'Review is confined to Order XLVII rule 1; a decision cannot be reviewed because it is wrong on the merits, which is for an appellate court.',
        'Where an appeal has been filed, review does not lie; but review may be sought first and an appeal filed later, the appeal then being stayed. If review succeeds, the appeal becomes infructuous. No court may review an order after it is confirmed in appeal.',
        'A non-appealing party may seek review while another party’s appeal is pending, unless the ground is common to both or he can present it to the appellate court as respondent.',
        'No review without notice to the opposite party; new evidence allegedly unknown to the applicant must be strictly proved (r.4).',
        'If the judges hearing the application are equally divided, it is rejected (r.6).',
        'An order rejecting review is not appealable; an order granting it may be challenged at once or in the appeal from the final decree (r.7).',
        'No review of an order on a review application, or of a decree passed on review (r.9); once a review petition is dismissed, no further review lies.'
      ] }
    ]
  },
  {
    id: 'drafting-09-t23', title: 'Revision under the Code of Civil Procedure (section 115)',
    key: 'The High Court may revise a case decided by a subordinate court in which no appeal lies, but only for jurisdictional error: exercising a jurisdiction not vested, failing to exercise a jurisdiction vested, or acting illegally or with material irregularity; interlocutory orders are revisable only if a decision in the applicant’s favour would have finally disposed of the suit, and the power is discretionary.',
    body: [
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '115', name: 'Revision', text: '(1) The High Court may call for the record of any case which has been decided by any Court subordinate to such High Court and in which no appeal lies thereto, and if such subordinate Court appears (a) to have exercised a jurisdiction not vested in it by law, or (b) to have failed to exercise a jurisdiction so vested, or (c) to have acted in the exercise of its jurisdiction illegally or with material irregularity, the High Court may make such order in the case as it thinks fit: Provided that the High Court shall not, under this section, vary or reverse any order made, or any order deciding an issue, in the course of a suit or other proceeding, except where the order, if it had been made in favour of the party applying for revision, would have finally disposed of the suit or other proceedings. (2) The High Court shall not vary or reverse any decree or order against which an appeal lies either to the High Court or to any Court subordinate thereto. (3) A revision shall not operate as a stay of suit or other proceeding before the Court except where such suit or other proceeding is stayed by the High Court.' },
      { type: 'h', text: 'Conditions' },
      { type: 'list', items: [
        'The order is a “case decided”. The Explanation includes any order, or order deciding an issue, in the course of a suit. A case is decided when rights or obligations of the parties are adjudicated, even if the suit is not finally decided; routine orders that decide no substantial right are not.',
        'No appeal lies from it to the High Court or any subordinate court.',
        'It suffers from jurisdictional error under clause (a), (b) or (c).'
      ] },
      { type: 'h', text: 'Scope' },
      { type: 'p', text: 'Section 115 concerns jurisdiction alone: its irregular exercise, non-exercise or illegal assumption. The High Court satisfies itself that the order was within jurisdiction, that the case was one in which the court ought to exercise jurisdiction, and that in exercising it the court did not act illegally (in breach of some provision of law) or with material irregularity (an error of procedure that may have affected the decision). If satisfied on those three points, it cannot interfere merely because it differs, however strongly, on fact or law.' },
      { type: 'list', items: [
        'A decision on questions of law or fact not touching jurisdiction is final, however erroneous. A court has as much jurisdiction to decide wrongly as rightly.',
        'An erroneous decision on a preliminary fact on which jurisdiction depends, leading the court to assume or refuse jurisdiction, is revisable.',
        '“Illegally” and “material irregularity” refer to the manner of reaching the decision, not to its correctness; wilful disregard or conscious violation of a rule of law or procedure is material irregularity.',
        'The High Court does not enter into the merits of the evidence.',
        'It may act suo motu, so even a petition presented by an unauthorised person can lead to revision.'
      ] },
      { type: 'caselaw', text: 'Major S.S. Khanna v. Brig. F.J. Dhillon, AIR 1964 SC 497: “case” is a word of comprehensive import and includes part of a proceeding; but jurisdiction under section 115 is discretionary, and the availability of an appeal from the final decree is a relevant reason to decline to interfere.', ref: 'cl-04' }
    ]
  },
  {
    id: 'drafting-09-t24', title: 'How far the CPC applies to tribunals: NCLT, SEBI and SAT',
    key: 'The CPC applies to tribunals only to the extent their own statutes and rules adopt it: the NCLT Rules borrow CPC forms for execution (r.57), affidavits (r.126, O.XIX r.3), documents (r.131) and witnesses and commissions (r.135, O.XVI and XXVI); SEBI has civil-court powers for discovery, summons, inspection and commissions (s.11(3)); and SAT is not bound by the CPC but by natural justice, with specified civil-court powers (s.15U).',
    body: [
      { type: 'p', text: 'The Code of Civil Procedure applies to tribunals only in a restricted manner. There is no fixed rule for which provisions apply; that depends on the statute and rules (including delegated legislation) governing each tribunal.' },
      { type: 'h', text: 'NCLT (NCLT Rules, 2016)' },
      { type: 'list', items: [
        'Rule 57: on an application under rule 56 for execution of its order, the NCLT issues process in the forms provided in the CPC, considers any objection, and issues attachment or recovery warrants in CPC forms.',
        'Rule 126: affidavits must conform to Order XIX rule 3 of the CPC.',
        'Rule 131: unless the Rules provide otherwise, discovery, production and return of documents are governed by the CPC.',
        'Rule 135: Orders XVI (summoning witnesses) and XXVI (commissions) of the CPC apply mutatis mutandis to summoning and examining persons on oath and issuing commissions.'
      ] },
      { type: 'h', text: 'SEBI (s.11(3), SEBI Act, 1992)' },
      { type: 'p', text: 'While exercising powers under section 11(2)(i), (ia) or 11(2A), SEBI has the powers of a civil court trying a suit in respect of: (i) discovery and production of books of account and documents at a place and time it specifies; (ii) summoning and enforcing attendance of persons and examining them on oath; (iii) inspection of books, registers and documents of intermediaries and associated persons under section 12; (iv) inspection of books, registers and records of a listed or to-be-listed company under section 11(2A); and (v) issuing commissions for examining witnesses or documents.' },
      { type: 'h', text: 'SAT (s.15U, SEBI Act, 1992)' },
      { type: 'p', text: 'The Securities Appellate Tribunal is not bound by the procedure in the CPC but is guided by the principles of natural justice and, subject to the Act and rules, regulates its own procedure, including where it sits. For its functions it has the powers of a civil court in respect of: summoning and enforcing attendance and examining on oath; discovery and production of documents; receiving evidence on affidavits; issuing commissions; reviewing its decisions; dismissing an application for default or deciding it ex parte; setting aside such dismissal or ex parte order; and any other prescribed matter.' },
      { type: 'caselaw', text: 'G.S. Rathore v. Union of India (Bombay HC, 21 June 2007): the legislature did not intend the CPC to apply to a tribunal stricto sensu; the paramount rule is natural justice with the tribunal’s own procedure, and the CPC applies only to the extent the statute specifically vests civil-court powers.', ref: 'cl-05' },
      { type: 'example', text: 'In an NCLT oppression petition, a party wants the other side to produce board minutes. The NCLT applies the CPC rules on discovery through rule 131. On appeal before SAT in a SEBI matter, a party cannot insist on strict CPC procedure, but SAT can still summon witnesses and receive affidavits under section 15U.' }
    ]
  }
];
LEARN.drafting['drafting-09'].cases = {
  'cl-01': { title: 'Hriday Nath Roy v. Ram Chandra Barna Sarma', citation: 'ILR 48 Cal 138 (FB), 1920', text: 'A Full Bench of the Calcutta High Court considered what “jurisdiction” means and how a court’s competence to try a suit is to be tested.\n\nIt held that jurisdiction may have to be considered with reference to place, value and nature of the subject matter, and that the classification into territorial jurisdiction, pecuniary jurisdiction and jurisdiction over the subject matter is of a fundamental character. It referred to the earlier order of reference in Sukh Lal v. Tara Chand, (1905) ILR 33 Cal 68, defining jurisdiction as the power of a court to hear and determine a cause and to adjudicate or exercise any judicial power in relation to it.\n\nPrinciple: a court must have territorial, pecuniary and subject-matter competence; jurisdiction is the authority to decide, not the correctness of the decision.\n\nDrafting lesson: a plaint must plead the facts that give the court each kind of jurisdiction: where the defendant resides or the cause of action arose, the valuation, and why the suit is of a civil nature not barred by any special law.' },
  'cl-02': { title: 'Lily Thomas v. Union of India', citation: 'AIR 2000 SC 1650', text: 'Following the Supreme Court’s judgment in Sarla Mudgal on bigamous marriages after conversion, review petitions were filed contending that the judgment was wrong and violated fundamental rights.\n\nThe Supreme Court dismissed them. The power of review can be exercised only to correct a mistake, not to substitute a view; it must be exercised within the limits of the statute or rules conferring it. A review cannot be an appeal in disguise, and the mere possibility of two views on a subject is not a ground for review.\n\nPrinciple: review is narrow: error apparent, new evidence, or an analogous reason, never re-argument on the merits.\n\nDrafting lesson: a review petition must identify the specific error apparent on the face of the record or the new evidence, not repeat the arguments already rejected.' },
  'cl-03': { title: 'Chhajju Ram v. Neki', citation: 'AIR 1922 PC 112', text: 'The Privy Council considered the scope of “any other sufficient reason” as a ground for review under Order XLVII rule 1 of the CPC.\n\nIt held that the words must be read as meaning a reason sufficient on grounds at least analogous to those specified immediately before them in the rule, namely the discovery of new and important matter or evidence and a mistake or error apparent on the face of the record. They do not open review to any reason that might justify a different result.\n\nPrinciple: the residuary ground of review is read ejusdem generis with the specific grounds.\n\nDrafting lesson: when relying on “any other sufficient reason”, show how the reason resembles the two specific grounds.' },
  'cl-04': { title: 'Major S.S. Khanna v. Brig. F.J. Dhillon', citation: 'AIR 1964 SC 497', text: 'In a suit, the trial court decided certain issues in the course of the proceedings, and a revision was filed in the High Court under section 115. The question was whether an order deciding issues during a suit was a “case which has been decided”.\n\nThe Supreme Court held that the expression “case” is a word of comprehensive import; it includes a civil proceeding and is not restricted to the entirety of the proceeding, so an order deciding part of the controversy can be revised. But the jurisdiction under section 115 is discretionary: the High Court is not bound to interfere merely because the conditions in clauses (a), (b) and (c) are satisfied, and the fact that the aggrieved party has another remedy by appeal from the final decree is a relevant consideration for refusing to interfere.\n\nPrinciple: “case decided” is wide, but revision remains discretionary.\n\nNote: the 1999 amendment added the proviso to section 115(1), so an interlocutory order is now revisable only where a decision in the applicant’s favour would have finally disposed of the suit.' },
  'cl-05': { title: 'G.S. Rathore v. Union of India', citation: 'Bombay High Court, 21 June 2007', text: 'The question was whether a tribunal was bound to follow the Code of Civil Procedure in its proceedings.\n\nThe Bombay High Court held that it is not the legislative intent that the provisions of the Code should apply to the tribunal stricto sensu. The paramount precept of procedure before the tribunal is the principle of natural justice, together with the tribunal’s own prescribed procedure. The CPC applies only to the limited extent that the statute (section 22(3) of the Administrative Tribunals Act, 1985 in that case) specifically vests the tribunal with the powers of a civil court.\n\nPrinciple: tribunals follow natural justice and their own rules; CPC provisions apply only so far as the statute adopts them.\n\nDrafting lesson: in pleadings before a tribunal, cite the specific rule or statutory provision that confers the procedural power sought, not the CPC generally.' }
};

/* ───────────── Chapter 10 · Pleadings ───────────── */
LEARN.drafting['drafting-10'] = [
  {
    id: 'drafting-10-t01', title: 'What pleadings are, and how they came about',
    key: 'Under Order VI Rule 1 CPC “pleading” means a plaint or a written statement: written statements by each party of the case it will make at the trial, so that the court knows what it must decide and each side knows what it must meet; a suit begins with a plaint in duplicate (s.26, O.IV r.3) and the defendant answers within 30 days of summons (O.VIII r.1).',
    body: [
      { type: 'p', text: 'When the king was the fountainhead of justice, a petitioner appeared before him in person and stated his case orally. The king then summoned the other side, heard the defence, questioned both parties himself and announced a decision. There were “pleadings” of a sort, but they were oral, and the record was largely a mental one; only a few significant decisions were written down. Pleadings remained oral in the Mughal period too.' },
      { type: 'p', text: 'Under British rule, with the Diwani courts and later the High Courts, the administration of justice was separated from the executive. Litigation grew, oral hearings became impossible, and scribes began recording proceedings. In time litigants were allowed to bring their claims and contentions in writing and file them in court. Written proceedings made the court’s task easier, and by the end of the nineteenth century the system of pleadings had become elaborate and systematic. When the civil codes were drafted, its principles were given statutory form in the Code of Civil Procedure, 1908, supplemented by High Court rules, Supreme Court rules and special enactments.' },
      { type: 'h', text: 'Meaning' },
      { type: 'p', text: 'Order VI Rule 1 says that “pleading” shall mean plaint or written statement. Mogha expands this: pleadings are statements in writing drawn up and filed by each party to a case, stating what his contentions will be at the trial and giving all such details as his opponent needs to know in order to prepare his case in answer.' },
      { type: 'list', items: [
        'Plaint: the document stating the cause of action and the other details and particulars in support of the plaintiff’s claim.',
        'Written statement: the defendant’s statement of defence, containing all material facts and objections on which he admits or denies the claim.',
        'In civil courts the grievance is called a plaint; in criminal courts, a complaint. Both are statements of grievance asking for a remedy.'
      ] },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '26', name: 'Institution of suits', text: 'Every suit shall be instituted by the presentation of a plaint or in such other manner as may be prescribed. In every plaint, facts shall be proved by affidavit.' },
      { type: 'p', text: 'Order IV Rule 3 requires every suit to be instituted by presenting a plaint in duplicate to the court or to an officer it appoints. Once the suit is instituted, summons issues to the defendant under Order VIII Rule 1 to appear and file a written statement of his defence within thirty days from service of the summons. The court may extend this for reasons recorded in writing, but not beyond ninety days from service; in a commercial suit the outer limit of 120 days is strict and the right to file is forfeited after it.' },
      { type: 'h', text: 'Pleadings are construed liberally' },
      { type: 'p', text: 'Because the object of pleadings is to identify the facts in issue for the parties and the court, they are not read narrowly or pedantically. Where a document is referred to and relied on in a pleading, its contents may be treated as part of the pleading. This applies all the more where the document is, say, a landlord’s notice to the tenant on the very subject of the dispute: the opposite party is fixed with knowledge of what it says.' },
      { type: 'p', text: 'Pleadings are the foundation of any litigation and must be drafted with great care. At the evidence and argument stages, a party may not depart from the points raised in its pleadings, or raise a new ground of claim or a fact inconsistent with them, except by amendment under Order VI Rule 17. Another permitted departure is the defendant’s plea of set-off or counter-claim under Order VIII.' },
      { type: 'example', text: 'A supplier files a plaint claiming ₹8,40,000 for goods sold. The buyer’s written statement admits delivery but pleads that ₹2,00,000 was paid in cash and claims a set-off of ₹1,10,000 for defective goods. Those two documents fix the battle lines: the court will frame issues only on the cash payment and the set-off, and neither side may later argue, for instance, that the contract was void, unless the pleading is amended.' }
    ]
  },
  {
    id: 'drafting-10-t02', title: 'Object, function and importance of pleadings',
    key: 'Pleadings give each party fair notice of the other’s case, define the issues of fact and law, prevent surprise, spare proof of admitted facts and form a permanent record; they also fix for the court the area beyond which the dispute may not go, so no relief can be granted on a ground not pleaded.',
    body: [
      { type: 'p', text: 'The paramount object of all procedural rules is to regulate the business of the courts so that justice is done between the parties according to their rights. The whole object of pleading is to give each party fair notice of the opponent’s case and to bring out the real matters in dispute. Each side must know what is admitted and what is denied, so that it comes to trial prepared. Facts admitted need not be proved, which saves the expense and trouble of evidence; the parties can then concentrate on the issues the court frames from the facts one side alleges and the other denies.' },
      { type: 'p', text: 'Odgers, in his Pleading and Practice, explains why: the defendant is entitled to know what the plaintiff alleges against him, and the plaintiff to know what defence will be raised. Unless both know exactly what they are fighting about before the trial, they may spend heavily on proving facts the other side would at once concede. Long experience has shown that the best method is to make each party state his own case and answer his opponent’s before the hearing.' },
      { type: 'h', text: 'Main objects' },
      { type: 'list', items: [
        'To define the issues of fact and the questions of law to be decided between the parties.',
        'To give fair notice of the case to be met, so that the opposite party may direct its evidence to the issues disclosed.',
        'To provide a brief summary of each party’s case, readily available for reference, and a permanent record of the questions raised and decided, so as to prevent future litigation on matters already adjudicated.'
      ] },
      { type: 'h', text: 'Function' },
      { type: 'p', text: 'Pleadings serve the court as much as the parties. They define with precision the area beyond which, without the court’s leave and a consequential amendment, the conflict must not be allowed to extend.' },
      { type: 'h', text: 'Importance' },
      { type: 'p', text: 'The art of pleading is at least as important as any other part of an advocate’s work, and it demands skill and experience. A party’s case is the case set out in its pleading. No relief can be granted on a ground not pleaded. A purely legal ground may be allowed at a later stage, but a plea on a question of fact, or of mixed law and fact, cannot be raised later. A finding based on no pleading and no evidence cannot be sustained.' },
      { type: 'h', text: 'Rule of pleading and rule of proof' },
      { type: 'p', text: 'Keep the two apart. That inconsistent pleas may be raised in the alternative is a well-established rule of pleading. Whether a plea is proved depends on the substantive law and the law of evidence. A party may plead in the alternative, but it will still have to prove whichever plea it relies on.' },
      { type: 'caselaw', text: 'Om Prabha Jain v. Abnash Chand Jain, AIR 1968 SC 1083: evidence led on a matter not raised in the pleadings cannot be looked at; the rule is “no pleading, no evidence”.', ref: 'cl-01' }
    ]
  },
  {
    id: 'drafting-10-t03', title: 'Fundamental rule 1: plead facts, not law',
    key: 'Order VI Rule 2 yields four fundamental rules, the first being that a pleading states facts and not law, because the court knows the law and applies it to the facts; the exceptions are foreign law, custom, mixed questions of law and fact, legal pleas such as limitation or estoppel, and legal inferences that rest on facts also pleaded.',
    body: [
      { type: 'p', text: 'Order VI Rule 2(1) provides that every pleading shall contain, and contain only, a statement in a concise form of the material facts on which the party pleading relies for his claim or defence, but not the evidence by which they are to be proved. From this rule four fundamental principles are drawn:' },
      { type: 'list', items: [
        'A pleading shall contain only a statement of facts, not law.',
        'It shall contain all material facts, and material facts only.',
        'It shall state only the facts relied on, not the evidence by which they are to be proved.',
        'It shall state those facts concisely, but with precision and certainty.'
      ] },
      { type: 'p', text: 'A party complaining of an injury can recover only secundum allegata et probata: according to what is both alleged and proved. That is why the pleading must contain the facts which, if proved, give the right to relief.' },
      { type: 'h', text: 'Why facts and not law' },
      { type: 'p', text: 'The court is presumed to know the law of the land. The parties’ job is to state the facts; the court’s job is to apply the law to them. A pleading that says “the defendant is liable to pay damages under section 73 of the Contract Act” states a conclusion of law, not a fact. What should be pleaded are the facts: the contract, its terms, the breach and the loss. The legal consequence follows from those facts, whether or not the section is named.' },
      { type: 'h', text: 'Exceptions' },
      { type: 'list', items: [
        'Foreign law: the courts do not take judicial notice of foreign law, so it is a question of fact and must be pleaded like any other fact.',
        'Custom and usage: a custom having the force of law, for example a local custom of succession or of marriage, must be pleaded, because the court does not know it.',
        'Mixed questions of law and fact: where the legal right depends on facts, such as a claim of title by adverse possession, the facts constituting the right must be stated along with the legal character claimed.',
        'Legal pleas: pleas such as limitation, res judicata, estoppel or want of notice under section 80 CPC must be raised specifically, so the other side is not taken by surprise (Order VIII Rule 2).',
        'Inferences of law: a party may state a legal inference (that the defendant is a trustee, or that a transfer is benami) provided the facts on which the inference rests are also pleaded.'
      ] },
      { type: 'example', text: 'Plaint paragraph, wrongly drafted: “The defendant has committed breach of contract under the Indian Contract Act and is liable to the plaintiff.” Correctly drafted: “By an agreement dated 4 March 2026 the defendant agreed to deliver 500 tonnes of cement at ₹6,200 per tonne at the plaintiff’s site by 30 April 2026. The defendant delivered no cement. The plaintiff bought the same quantity in the market at ₹6,900 per tonne on 5 May 2026.” The second version states facts; the liability follows in law.' }
    ]
  },
  {
    id: 'drafting-10-t04', title: 'Fundamental rule 2: all material facts, and only material facts',
    key: 'Material facts are those a plaintiff must prove to establish the cause of action, or a defendant to establish the defence; omitting one can defeat the claim, and immaterial facts must be left out, except that conditions precedent need not be averred (O.VI r.6), facts the law presumes need not be pleaded (r.13) and introductory matters of inducement may be stated.',
    body: [
      { type: 'p', text: 'The pleading must contain every material fact. A fact is material if the party pleading must prove it to succeed: without it, the cause of action or defence is incomplete. If a material fact is omitted, the party may not be allowed to lead evidence on it at the trial, and the claim may fail for want of pleading. The test is: if this fact were not proved, would the claim or defence fail? If so, it is material.' },
      { type: 'p', text: 'Equally, the pleading should contain only material facts. Facts that do not affect the right claimed or the defence merely burden the record, embarrass the opponent and may be struck out under Order VI Rule 16.' },
      { type: 'h', text: 'Facts that are material: illustrations' },
      { type: 'list', items: [
        'In a suit for malicious prosecution: the prosecution by the defendant, its termination in the plaintiff’s favour, the absence of reasonable and probable cause, malice, and the damage suffered.',
        'In a suit on a contract: the contract, its terms, performance or readiness to perform by the plaintiff, breach by the defendant and the damage.',
        'In a suit for specific performance: also the plaintiff’s continuous readiness and willingness to perform his part, which must be specifically averred.'
      ] },
      { type: 'h', text: 'Facts not material' },
      { type: 'p', text: 'The history of how the parties came to know one another, the plaintiff’s opinion of the defendant’s character, or the details of earlier unrelated quarrels do not establish any element of the claim and should not appear.' },
      { type: 'h', text: 'Exceptions' },
      { type: 'list', items: [
        'Condition precedent (Order VI Rule 6): a party need not aver performance or occurrence of a condition precedent; it is implied in his pleading. The opposite party who intends to contest it must specifically say so in his pleading. For example, the plaintiff need not plead that a notice was served where a notice was a condition precedent; the defendant must raise non-service.',
        'Presumptions of law (Order VI Rule 13): neither party need allege a fact which the law presumes in his favour, or as to which the burden of proof lies on the other side, unless the other side has first specifically denied it. In a suit on a promissory note, the plaintiff need not plead consideration, because section 118 of the Negotiable Instruments Act, 1881 presumes it. Nor need he plead that the defendant executed it freely, because the burden of proving force or fraud lies on the defendant.',
        'Only presumptions that the court “shall presume” fall in this exception. Facts which the court “may presume” must still be pleaded.',
        'Matters of inducement: introductory facts such as the names of the parties, their relationship and profession, and the circumstances in which the dispute arose may be stated briefly, even though not strictly material, so the court understands the case.'
      ] },
      { type: 'caselaw', text: 'Sethani v. Bhana, AIR 1993 SC 956: where an old, illiterate, blind tribal woman executed a sale deed in favour of a relative with whom she lived and on whom she depended, the burden lay on that relative to show that the deed was free of undue influence.', ref: 'cl-02' },
      { type: 'p', text: 'Sethani shows the other side of the presumption rule: where the law places the burden on the opponent, the pleader need not anticipate and negative it. He should not plead what the law presumes in his favour.' }
    ]
  },
  {
    id: 'drafting-10-t05', title: 'Fundamental rule 3: facts, not the evidence that proves them',
    key: 'A pleading states the facta probanda (the facts to be proved) and not the facta probantia (the evidence by which they are proved), as Ratti Lal v. Raghu explains; so condition of mind, notice and implied contracts are alleged as facts (O.VI rr.10–12), and only writ and election petitions must also set out evidence.',
    body: [
      { type: 'p', text: 'The third rule is that a pleading states the material facts on which the party relies, but not the evidence by which they are to be proved. Without this rule there would be no limit to the details, and the chief object of pleading, a short statement of each side’s case, would disappear. Yet evidence also consists of facts. How then are the two kinds of facts told apart?' },
      { type: 'caselaw', text: 'Ratti Lal v. Raghu, AIR 1954 VP 53: material facts are those a plaintiff must allege to show a right to sue or a defendant must allege to constitute his defence; these are facta probanda and are pleaded. The facts by which they are proved are facta probantia and are not pleaded.', ref: 'cl-03' },
      { type: 'list', items: [
        'Facta probanda: the facts to be proved, on which the party relies. They must be stated in the pleading.',
        'Facta probantia: the evidentiary facts through which the facta probanda are established. They are relevant at the trial, but are not stated in the pleading.'
      ] },
      { type: 'p', text: 'Sometimes the two merge. If A married B according to a particular custom, the custom is both the fact in issue and the means of proving the marriage. It is enough to plead that the marriage was celebrated according to that custom; at the evidence stage the party may refer to a manual of customary law recording it.' },
      { type: 'h', text: 'Rules in the CPC that apply the principle' },
      { type: 'list', items: [
        'Condition of mind (Order VI Rule 10): where malice, fraudulent intention, knowledge or another condition of mind is material, it is enough to allege it as a fact, without setting out the circumstances from which it is to be inferred. In a malicious prosecution suit, plead that the defendant was actuated by malice; do not narrate past hostility.',
        'Notice (Order VI Rule 11): where notice to a person is material, allege the notice as a fact, unless the form or precise terms of the notice, or the circumstances from which it is inferred, are material. Where a monthly tenancy is determined by a notice to quit, the date and terms of the notice are material and must be stated.',
        'Implied contract or relation (Order VI Rule 12): where a contract or relation is to be implied from letters, conversations or circumstances, allege it as a fact and refer to them generally, without setting them out. If inferred from letters, give their dates. Alternatives may be pleaded.',
        'Presumptions of law (Order VI Rule 13): facts presumed by law need not be pleaded until specifically denied.'
      ] },
      { type: 'h', text: 'Exception' },
      { type: 'p', text: 'The only exception to this rule is in writ petitions and election petitions. There the petitioner must state the matters of evidence in support of the allegations, because the petition is usually decided on affidavits, and in election petitions the law requires full particulars of every corrupt practice alleged.' },
      { type: 'example', text: 'A plaint in a suit on fraud should not say: “On 3 January 2026, at the Lajpat Nagar office, the defendant showed the plaintiff a forged title search report from M/s K. & Co., and his clerk told the plaintiff that the property was free of encumbrances, as the plaintiff’s witness Mr R. will depose.” It should state the fraudulent representation as a fact with its particulars: that the defendant represented that the property was free from encumbrances, knowing it was mortgaged to the State Bank, with intent to induce the plaintiff to buy it. Who saw the report and who will depose are matters of evidence.' }
    ]
  },
  {
    id: 'drafting-10-t06', title: 'Fundamental rule 4: concise, but precise and certain',
    key: 'Material facts must be stated concisely but with precision and certainty, in consecutively numbered paragraphs each holding one allegation, in chronological order, with dates, sums and numbers in figures and words; brevity never at the cost of clarity, consistent names and terms throughout, and the exact words of any statute relied on.',
    body: [
      { type: 'p', text: 'Order VI Rule 2 requires the material facts to be stated concisely, but with precision and certainty. The pleading must be divided into paragraphs, numbered consecutively, each allegation so far as convenient in a separate paragraph. Dates, sums and numbers are expressed in figures and words.' },
      { type: 'p', text: 'A pleading should be brief and to the point, with no obscurity, vagueness or ambiguity. But brevity must not come at the cost of precision. Where every fact stated is material, all of it must be pleaded, even if the pleading becomes long. Prolixity is justified when brevity would cost clarity; what is never justified is surplus matter.' },
      { type: 'p', text: 'To achieve this, the draftsman needs a good command of language and grammar and must know the exact meaning of words. Long, complex sentences that may become ambiguous should be avoided.' },
      { type: 'h', text: 'Drafting points' },
      { type: 'list', items: [
        'Give names of persons and places accurately and spell them correctly, and keep the same spelling throughout.',
        'State facts in the active voice, naming who did what. “The notice was served” hides the actor; “The plaintiff served the notice on the defendant” does not.',
        'Avoid circumlocution and paraphrase.',
        'Use short, terse sentences. Avoid “ifs” and “buts”, which take away certainty.',
        'Avoid pronouns like “he”, “she” or “that” where possible. Where used, they must clearly refer to one person or thing.',
        'Refer to the parties as “the plaintiff” and “the defendant” rather than only by name.',
        'Call things by their correct names and keep to the same description throughout. If it is “the suit premises” in paragraph 2, it is not “the shop” in paragraph 7.',
        'Where the action is founded on a statute, use the exact language of the statute.',
        'Give necessary particulars of every fact. If they are long, put them in a schedule and refer to it clearly. Avoid repetition.',
        'Each paragraph deals with one fact, but the whole must read as a well-knit narrative, in strict chronological order.',
        'Express dates, sums and numbers in figures as well as words.'
      ] },
      { type: 'example', text: 'Weak: “That the defendant took a loan from the plaintiff some time back which he has not repaid in spite of several reminders and is liable.” Better, in two paragraphs: “2. That on 10 February 2025 the plaintiff advanced to the defendant a loan of ₹5,00,000 (Rupees five lakh only) by cheque No. 004512 drawn on HDFC Bank, Andheri branch, repayable on demand with interest at 12% per annum.” “3. That the plaintiff demanded repayment by letters dated 2 June 2025 and 14 August 2025. The defendant has not repaid the loan or any part of it.”' }
    ]
  },
  {
    id: 'drafting-10-t07', title: 'Signing, verification and striking out',
    key: 'Every pleading is signed by the party and his pleader (O.VI r.14), or by a person he authorises if he is absent or for other good cause; it is verified at the foot, paragraph by paragraph, distinguishing personal knowledge from information believed true, with place and date (r.15), supported by an affidavit (r.15(4)); false verification is an offence, and unnecessary, scandalous or vexatious matter may be struck out (r.16).',
    body: [
      { type: 'h', text: 'Signature: Order VI Rule 14' },
      { type: 'p', text: 'Every pleading must be signed by the party and by his pleader, if any. Where the party, because of absence or other good cause, cannot sign, it may be signed by any person duly authorised by him to sign it or to sue or defend on his behalf. The purpose is to prevent a party from later denying that he authorised the proceedings. So even a pleader holding a vakalatnama cannot sign alone: the pleading must bear the party’s signature, thumb impression or other mark, unless the party is absent in a sense that prevents him from being present. The authority of the person signing on his behalf must be produced before the court.' },
      { type: 'h', text: 'Verification: Order VI Rule 15' },
      { type: 'list', items: [
        'Every pleading is verified at the foot by the party, or by one of the parties, or by some other person proved to the court’s satisfaction to be acquainted with the facts.',
        'The person verifying states, by reference to the numbered paragraphs, what he verifies of his own knowledge and what he verifies on information received and believed to be true.',
        'The verification is signed by the person making it, and states the date and place of signing.',
        'Sub-rule (4), added in 2002, requires the person verifying also to furnish an affidavit in support of the pleading.'
      ] },
      { type: 'p', text: 'Verification fixes responsibility for the statements in the pleading on some person before the court adjudicates on them. A false verification is itself an offence of giving false evidence, now punishable under the Bharatiya Nyaya Sanhita, 2023 (formerly the Indian Penal Code, 1860), so the responsibility is a serious one. Leave some space after the signature to the pleading, then begin the verification.' },
      { type: 'p', text: 'In commercial suits, Order VI Rule 15A (inserted by the Commercial Courts Act, 2015) replaces this with a statement of truth in the form in the Appendix to the CPC.' },
      { type: 'h', text: 'Striking out: Order VI Rule 16' },
      { type: 'p', text: 'The court may at any stage order to be struck out or amended any matter in a pleading which is unnecessary, scandalous, frivolous or vexatious, which may tend to prejudice, embarrass or delay the fair trial of the suit, or which is otherwise an abuse of the process of the court. Matter that is relevant and pertinent will not be struck out merely because it is scandalous. An application to strike out impertinent matter should not leave the pleading inconsistent, meaningless or insufficient; if so, the pleading should instead be amended.' },
      { type: 'draft', title: 'Verification of a plaint', lines: [
        "^VERIFICATION",
        "I, {{name}}, son of Shri {{father’s name}}, the plaintiff above named, do hereby verify that the contents of paragraphs {{numbers}} of the above plaint are true and correct to my personal knowledge, and the contents of paragraphs {{numbers}} are based on information received, which I believe to be true.",
        "Signed and verified at {{place}} on this {{day}} day of {{month}}, {{year}}.",
        ">{{Signature}}",
        ">Plaintiff"
      ] },
      { type: 'example', text: 'A plaint by a company is signed by its General Manager, who has no board resolution in his favour. The verification says only “true to the best of my knowledge” for all 22 paragraphs, though paragraphs 14 to 18 rest on a surveyor’s report. Both are defects: the authority must be produced, and the verification must separate personal knowledge from information, naming the source where it is information.' }
    ]
  },
  {
    id: 'drafting-10-t08', title: 'Amendment of pleadings and inconsistent defences',
    key: 'Under Order VI Rule 17 the court may allow amendment at any stage to decide the real controversy, liberally and on terms, unless it introduces a new and time-barred case or causes injustice that costs cannot cure; after trial has begun, only if the party shows that despite due diligence it could not raise the matter earlier; inconsistent defences may be pleaded in the alternative, with an election at the evidence stage.',
    body: [
      { type: 'p', text: 'Courts and tribunals exist to do justice between the parties within statutory limits. Undue emphasis on technicalities would cramp their powers and defeat their purpose. So pleadings are not construed too strictly; regard is had to substance, not form. Within the limits laid down by the Supreme Court, a tribunal’s discretion to allow amendment is as wide as a civil court’s, and the same settled principles govern both.' },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: 'O.VI r.17', name: 'Amendment of pleadings', text: 'The Court may at any stage of the proceedings allow either party to alter or amend his pleadings in such manner and on such terms as may be just, and all such amendments shall be made as may be necessary for the purpose of determining the real questions in controversy between the parties: Provided that no application for amendment shall be allowed after the trial has commenced, unless the Court comes to the conclusion that in spite of due diligence, the party could not have raised the matter before the commencement of trial.' },
      { type: 'h', text: 'Governing principles' },
      { type: 'list', items: [
        'The general rule is that a party is not allowed, by amendment, to set up a new case or a new cause of action, particularly where a suit on that new cause of action would be barred by time.',
        'Where the amendment does not add a new cause of action or raise a different case, but is only a different or additional approach to the same facts, it is allowed even after the limitation period has expired.',
        '“Cause of action” here does not mean every fact the plaintiff must prove; a “new” case means a new set of ideas. The court will not allow a party to introduce, after the lapse of time, a new case that time has already barred.',
        'However negligent the original omission and however late the application, an amendment may be allowed if it can be made without injustice to the other side, usually on payment of costs.',
        'Whether an amendment introduces a new case, a new or alternative relief, a correction of description or a change in the character of the suit is decided on the facts of each case.',
        'There is no invariable rule that an amendment which takes away the opponent’s plea of limitation must be refused. The court may allow it where the omission was a bona fide mistake.',
        'The proviso added in 2002 is a real limit: once the trial has commenced, the applicant must show due diligence.'
      ] },
      { type: 'p', text: 'The rule of amendment is essentially a rule of justice, equity and good conscience.' },
      { type: 'h', text: 'Inconsistent defences' },
      { type: 'p', text: 'A defence is not ruled out merely because it is inconsistent with another defence. A party may raise inconsistent defences in the alternative. But when evidence is led, he must elect which of the alternative defences he will prove. Pleas that depend for proof on flatly contradictory facts (“I never signed the bond” and “I signed it but repaid it”) are risky together: the first, if disbelieved, damages the credibility of the second.' },
      { type: 'example', text: 'A plaintiff sued for ₹12 lakh as the price of goods, and before issues were framed discovered that the invoice total was ₹13.2 lakh. An amendment to correct the figure and claim interest under section 34 CPC on the same transaction is ordinarily allowed. An amendment two years after the cause of action, adding a claim for a separate consignment sold on a different contract and now time-barred, would ordinarily be refused.' }
    ]
  },
  {
    id: 'drafting-10-t09', title: 'Special averments: injunction, money and property suits',
    key: 'Injunctions, temporary under Order XXXIX or perpetual by decree, are equitable and discretionary, so a plaintiff must show clean, fair dealing; a money suit states the precise sum (or an approximate one where accounts are unsettled), an interest claim gives basis, rate, dates, total and daily rate (O.VII r.2A), property is described by boundaries or survey numbers (r.3) and a representative plaintiff shows his interest and authority (r.4).',
    body: [
      { type: 'h', text: 'Suits for injunction' },
      { type: 'p', text: 'Preventive relief is granted at the court’s discretion by injunction, temporary or perpetual. An injunction is equitable relief, and he who seeks equity must do equity. A party asking for an injunction must satisfy the court that its own dealing has been fair, honest and free of fraud or illegality. The discretion is exercised judicially, not arbitrarily.' },
      { type: 'list', items: [
        'Prohibitory injunction: restrains the defendant from doing an act.',
        'Mandatory injunction: compels the defendant to do an act, for example to remove an obstruction.',
        'Temporary injunction: interim relief during the suit, regulated by Order XXXIX CPC.',
        'Perpetual injunction: granted only by the decree at the hearing, on the merits of the suit.'
      ] },
      { type: 'h', text: 'Courts and filing' },
      { type: 'p', text: 'The CPC is adjectival law: it does not create or take away rights. Below the Supreme Court and High Courts, the highest civil court in a district is the District Judge, followed by Additional District Judges. Lower civil courts are divided territorially and by pecuniary limits into Civil Judge (Senior Division), Civil Judge (Junior Division) and Small Cause Courts. A civil suit is presented, in most districts, at a computerised filing centre.' },
      { type: 'h', text: 'Money suits: Order VII Rule 2' },
      { type: 'p', text: 'Where the plaintiff seeks recovery of money, the plaint must state the precise amount claimed. But where he sues for mesne profits, for an amount due on unsettled accounts, for movables in the defendant’s possession, or for debts whose value he cannot estimate with reasonable diligence, he states the amount or value approximately.' },
      { type: 'h', text: 'Interest claims: Order VII Rule 2A' },
      { type: 'list', items: [
        'Whether interest is claimed in relation to a commercial transaction within section 34 CPC.',
        'Whether it is claimed under a contract, under a named Act, or on some other basis, which must be stated.',
        'The rate claimed, the date from which and the date to which it is calculated.',
        'The total interest claimed to the date of calculation, and the daily rate at which it accrues after that date.'
      ] },
      { type: 'h', text: 'Immovable property: Order VII Rule 3' },
      { type: 'p', text: 'The plaint must describe the property sufficiently to identify it. Where it can be identified by boundaries or by numbers in a settlement or survey record, those boundaries or numbers must be given. A vague description can make the decree inexecutable.' },
      { type: 'h', text: 'Representative suits: Order VII Rule 4' },
      { type: 'p', text: 'Where the plaintiff sues in a representative character (as executor, trustee, karta, or on behalf of numerous persons with the court’s permission under Order I Rule 8), the plaint must show not only that he has an actual existing interest in the subject matter, but that he has taken any steps necessary to enable him to sue about it, such as obtaining probate.' },
      { type: 'example', text: 'Interest paragraph in a commercial money suit: “The plaintiff claims interest under clause 9 of the supply agreement dated 1 April 2025, a commercial transaction within section 34 CPC, at 18% per annum on ₹14,60,000 from 1 October 2025 to 30 November 2026, amounting to ₹3,05,760, and further interest at ₹720 per day from 1 December 2026 until realisation.”' }
    ]
  },
  {
    id: 'drafting-10-t10', title: 'Dilatory pleas and interlocutory applications',
    key: 'Dilatory pleas raise only formal objections that delay the trial (insufficient court fee, misjoinder, stay under section 10) and must be taken at the earliest opportunity; interlocutory applications settle intervening matters during the suit under section 94 and the Orders (commission, injunction, receiver, security), and are incidental or supplemental proceedings.',
    body: [
      { type: 'h', text: 'Dilatory pleas' },
      { type: 'p', text: 'Pleas that merely delay the trial on the merits are called dilatory pleas. They raise formal objections to the proceedings and give no substantial answer to the merits: for example, that the court fee paid is insufficient, that the suit should be stayed under section 10 CPC because the same matter is pending in an earlier suit, or that there is a misjoinder or non-joinder of parties. They must be raised at the earliest opportunity. Objections to misjoinder and non-joinder are deemed waived unless taken at the earliest possible opportunity (Order I Rule 13). Some dilatory pleas cannot be taken in the pleading at all and require separate proceedings; others may be taken in the written statement under “Preliminary Objections” or by a separate application.' },
      { type: 'h', text: 'Interlocutory applications' },
      { type: 'p', text: '“Interlocutory” means not deciding the cause, but settling some intervening matter relating to it. After the suit is instituted and before it is finally disposed of, the court may make such interlocutory orders as appear just and convenient.' },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '94', name: 'Supplemental proceedings', text: 'In order to prevent the ends of justice from being defeated the Court may, if it is so prescribed, (a) issue a warrant to arrest the defendant and bring him before the Court to show cause why he should not give security for his appearance; (b) direct the defendant to furnish security to produce any property belonging to him or to place it at the disposal of the Court, or order the attachment of any property; (c) grant a temporary injunction and in case of disobedience commit the person guilty thereof to the civil prison and order that his property be attached and sold; (d) appoint a receiver of any property and enforce the performance of his duties by attaching and selling his property; (e) make such other interlocutory orders as may appear to the Court to be just and convenient.' },
      { type: 'p', text: 'Section 94 states the general powers; the detailed procedure is in the First Schedule. Typical interlocutory applications are for appointment of a commissioner (Order XXVI), a temporary injunction (Order XXXIX), appointment of a receiver (Order XL), arrest or attachment before judgment (Order XXXVIII), payment into court, and security for costs (Order XXV).' },
      { type: 'caselaw', text: 'Rashtriya Ispat Nigam Ltd. v. Verma Transport Co., AIR 2006 SC 2800, relying on Vareed Jacob v. Sosamma Geevarghese, AIR 2004 SC 3992: incidental proceedings arise out of the main proceeding, while supplemental proceedings under section 94 are taken to prevent the ends of justice being defeated.', ref: 'cl-04' },
      { type: 'p', text: 'An interlocutory application is drafted like a short petition: title of the suit, the provision invoked, the facts that make the order necessary, the grounds, and the prayer, supported by an affidavit. Because it is decided on affidavits, unlike the plaint, it must state the facts relied on with their source.' },
      { type: 'example', text: 'In a suit for permanent injunction to restrain a neighbour from building on a common passage, the plaintiff files, with the plaint, an application under Order XXXIX Rules 1 and 2 read with section 151 CPC. It pleads a prima facie case (the sale deeds show the passage as common), balance of convenience (construction will block the only access) and irreparable injury (a completed structure cannot easily be undone), and prays for an ad interim injunction pending the hearing.' }
    ]
  },
  {
    id: 'drafting-10-t11', title: 'The plaint: Order VII Rule 1 and the cause-title',
    key: 'A plaint must contain the court, the parties’ names, descriptions and residences, any minority or unsoundness of mind, the facts of the cause of action and when it arose, facts showing jurisdiction, the relief, any set-off or relinquishment, and valuation for jurisdiction and court fee (O.VII r.1); it opens with the court, a space for court-fee stamps and suit number, and a cause-title describing each party in the right form.',
    body: [
      { type: 'h', text: 'Particulars: Order VII Rule 1' },
      { type: 'list', items: [
        '(a) the name of the court in which the suit is brought;',
        '(b) the name, description and place of residence of the plaintiff;',
        '(c) the name, description and place of residence of the defendant, so far as they can be ascertained;',
        '(d) where the plaintiff or defendant is a minor or a person of unsound mind, a statement to that effect;',
        '(e) the facts constituting the cause of action and when it arose;',
        '(f) the facts showing that the court has jurisdiction;',
        '(g) the relief which the plaintiff claims;',
        '(h) where the plaintiff has allowed a set-off or relinquished a portion of his claim, the amount allowed or relinquished;',
        '(i) a statement of the value of the subject matter for the purposes of jurisdiction and court fees, so far as the case admits.'
      ] },
      { type: 'h', text: 'Heading' },
      { type: 'p', text: 'The name of the court comes at the top of the first page. If a court has several jurisdictions, the jurisdiction invoked is stated below its name (for example, “Original Jurisdiction”). Space is left above for court-fee stamps, and below the court’s name for the suit number, which the registry fills in: “Suit No. ____ of ____”.' },
      { type: 'h', text: 'Cause-title' },
      { type: 'p', text: 'Then come the names of the parties, with full particulars, plaintiff first, then defendant. Where there are several, they are numbered as plaintiff No. 1, defendant No. 1, and so on. After the parties comes the title of the suit: “Suit for specific performance and damages”, “Suit for recovery of money”, “Suit for damages for malicious prosecution”, or “Petition for restitution of conjugal rights under section 9 of the Hindu Marriage Act, 1955”. Where a party is a minor or of unsound mind, that fact and the name of the next friend or guardian appear in the cause-title. Form No. 2 in Appendix A to the First Schedule of the CPC helps in difficult cases.' },
      { type: 'h', text: 'Describing each kind of party' },
      { type: 'list', items: [
        'Individual: AB, son of ____, aged ____, resident of ____.',
        'Proprietary concern: AB, son of ____, aged ____, resident of ____, proprietor of M/s XYZ, carrying on business at ____. A proprietary concern is not a legal person; the proprietor sues or is sued.',
        'Partnership firm: M/s XYZ, a partnership firm registered under the Indian Partnership Act, 1932, having its principal place of business at ____ (a firm may sue or be sued in the firm name under Order XXX).',
        'Company: XYZ Private Limited, a company incorporated under the Companies Act, 2013 (or the Companies Act, 1956), having its registered office at ____.',
        'Company in liquidation: XYZ Limited (in liquidation), through its liquidator Mr ABC, having his office at ____.',
        'Statutory corporation: Life Insurance Corporation of India, established under the Life Insurance Corporation Act, 1956, having its central office at ____.',
        'Municipality: the Municipal Corporation of Delhi, through its Commissioner, ____, Delhi.',
        'Minor: AB, son of ____, aged ____, a minor, through his father and natural guardian CD, son of ____, aged ____, resident of ____.'
      ] },
      { type: 'draft', title: 'Heading and cause-title of a plaint', lines: [
        "^IN THE COURT OF THE CIVIL JUDGE (SENIOR DIVISION), {{place}}",
        "^Original Suit No. {{number}} of {{year}}",
        "{{Name of plaintiff}}, son of {{father’s name}}, aged {{age}} years, resident of {{address}}",
        ">… Plaintiff",
        "^Versus",
        "{{Name of defendant}}, a company incorporated under the Companies Act, 2013, having its registered office at {{address}}",
        ">… Defendant",
        "^SUIT FOR RECOVERY OF ₹{{amount}} WITH INTEREST",
        "The plaintiff above named most respectfully states as under:"
      ] },
      { type: 'example', text: 'A plaint against “ABC Traders” fails to say whether ABC Traders is a firm or a sole proprietorship. If it is a proprietary concern, the decree against the trade name alone is a problem at the execution stage. The cause-title should read: “Mr Ramesh Gupta, son of Late Shri K. Gupta, aged 52 years, resident of 14, Civil Lines, Kanpur, sole proprietor of M/s ABC Traders, carrying on business at 22, Naveen Market, Kanpur.”' }
    ]
  }
,
  {
    id: 'drafting-10-t12', title: 'Body, relief and verification of the plaint',
    key: 'The body opens “The plaintiff above named states as follows”, then numbered paragraphs: a substantive portion (cause of action and the defendant’s liability, after any matters of inducement) and a formal portion (date of cause of action, jurisdiction, valuation and court fee, representative character, grounds for exemption from limitation); every relief is claimed specifically (O.VII r.7), all reliefs on one cause of action are sued for together (O.II r.2), and the plaint is signed, verified and filed with an affidavit and list of documents.',
    body: [
      { type: 'p', text: 'The body of the plaint acquaints the court and the defendant with the plaintiff’s case. It usually begins: “The above-named plaintiff states as follows:” and continues in consecutively numbered paragraphs, each containing, as far as convenient, one allegation. Dates, times and numbers are written in figures as well as words.' },
      { type: 'p', text: 'Mogha divides the body into a substantive portion and a formal portion.' },
      { type: 'h', text: 'Substantive portion' },
      { type: 'list', items: [
        'All facts constituting the cause of action.',
        'The facts showing the defendant’s interest and liability.',
        'Often preceded by brief introductory statements (matters of inducement) explaining who the parties are and how the dispute arose.'
      ] },
      { type: 'h', text: 'Formal portion' },
      { type: 'list', items: [
        'The date on which the cause of action arose.',
        'The facts on which the court’s territorial and pecuniary jurisdiction rests.',
        'The valuation of the suit for jurisdiction and court fee, and a statement that the necessary court fee has been affixed.',
        'Any minority or unsoundness of mind of a party, or the plaintiff’s representative character.',
        'Where the suit is filed after the limitation period, the grounds on which exemption or condonation is claimed (Order VII Rule 6).',
        'The relief, accurately worded.'
      ] },
      { type: 'h', text: 'Relief' },
      { type: 'p', text: 'Order VII Rule 7 requires every plaint to state specifically the relief claimed, either simply or in the alternative. General or other relief need not be asked for, because the court may always give it as it thinks just, as if it had been asked for. The same rule applies to relief claimed by a defendant in his written statement.' },
      { type: 'p', text: 'A plaintiff may claim several reliefs, and claim them in the alternative. But under Order II Rule 2, a plaintiff entitled to more than one relief on the same cause of action must sue for all of them; if he omits one without the court’s leave, he cannot later sue for it. Relief not prayed for is ordinarily not granted.' },
      { type: 'caselaw', text: 'R. Tiwary v. B. Prasad, AIR 2002 SC 136: the general principle is that relief not prayed for will not be allowed; so the prayer clause should claim every relief the pleadings and the law permit.' },
      { type: 'h', text: 'Signature, verification and documents' },
      { type: 'p', text: 'The plaint is signed by the plaintiff and his advocate. If the plaintiff cannot sign because of absence or other good cause, a person duly authorised by him signs. Verification is done by the plaintiff himself. Under Order VI Rule 15(4), an affidavit in support is filed with the plaint. All documents on which the plaintiff relies are filed with a separate list of documents under Order VII Rule 14(1); a document not produced then may not be received in evidence later without the court’s leave.' },
      { type: 'draft', title: 'Formal paragraphs and prayer of a plaint', lines: [
        "{{8}}. [[That the cause of action for the present suit arose on {{date}}, when the defendant failed to pay the amount due despite the plaintiff’s legal notice dated {{date}}, and it continues to subsist.]]",
        "{{9}}. [[That this Hon’ble Court has territorial jurisdiction because the contract was made and payment was to be made at {{place}}, within the local limits of this Court, and pecuniary jurisdiction because the suit is valued at ₹{{amount}}.]]",
        "{{10}}. [[That the suit is valued for the purposes of jurisdiction and court fee at ₹{{amount}}, and the requisite court fee of ₹{{amount}} has been affixed on the plaint.]]",
        "{{11}}. [[That the suit is within the period of limitation, the last payment having been made on {{date}}.]]",
        "^PRAYER",
        "It is, therefore, most respectfully prayed that this Hon’ble Court may be pleased to:",
        "~(a) [[pass a decree for ₹{{amount}} in favour of the plaintiff and against the defendant;]]",
        "~(b) [[award pendente lite and future interest at {{rate}}% per annum from the date of filing of the suit until realisation;]]",
        "~(c) award the costs of the suit to the plaintiff; and",
        "~(d) pass such other order as this Hon’ble Court may deem fit and proper in the facts and circumstances of the case.",
        "Place: {{place}}",
        "Date: {{date}}",
        ">{{Signature}}",
        ">Plaintiff",
        ">Through {{name}}, Advocate"
      ] }
    ]
  },
  {
    id: 'drafting-10-t13', title: 'Specimen plaint: ejectment, arrears of rent and mesne profits',
    key: 'A landlord’s plaint pleads ownership and identifies the premises by boundaries, the tenancy and rent, non-payment, determination of the tenancy by a valid notice to quit and the tenant’s failure to vacate, the sums due as arrears and as damages for use and occupation, cause of action, jurisdiction and valuation, and prays for ejectment, arrears, past mesne profits and future mesne profits until possession.',
    body: [
      { type: 'p', text: 'The module’s specimen is a suit in a Small Cause Court by a landlord against a monthly tenant who has stopped paying rent and has not vacated after a notice to quit. It shows how the four fundamental rules work in a real plaint: each paragraph holds one material fact, in chronological order, and the reliefs follow from those facts.' },
      { type: 'list', items: [
        'Paragraph 1 identifies the premises by number, location and boundaries (Order VII Rule 3).',
        'Paragraph 2 pleads the tenancy: its date, that it is monthly and the rent.',
        'Paragraphs 3 and 4 plead the default and the notice determining the tenancy, with the date and terms of the notice, because under Order VI Rule 11 these are material.',
        'Paragraph 5 quantifies the claim: arrears of rent up to the date of termination, and damages for use and occupation (mesne profits) from then until the suit.',
        'Paragraphs 6 to 8 are the formal portion: cause of action, jurisdiction and valuation.'
      ] },
      { type: 'p', text: 'The ground of eviction depends on the State’s rent law. The module’s specimen cites section 20 of the Uttar Pradesh Urban Buildings (Regulation of Letting, Rent and Eviction) Act, 1972 (U.P. Act No. XIII of 1972; the module once prints “1971”). That Act has since been replaced in Uttar Pradesh by the Uttar Pradesh Regulation of Urban Premises Tenancy Act, 2021, so the draft below leaves the statute as a field. Where no rent law applies, the tenancy is determined under section 106 of the Transfer of Property Act, 1882.' },
      { type: 'draft', title: 'Plaint for ejectment, arrears of rent and mesne profits', lines: [
        "^IN THE COURT OF THE JUDGE, SMALL CAUSES, {{place}}",
        "^Suit No. {{number}} of {{year}}",
        ">(Space for court-fee stamps)",
        "AB, son of CD, aged {{age}} years, resident of {{address}}",
        ">… Plaintiff",
        "^Versus",
        "PQ, son of RS, aged {{age}} years, resident of {{address}}",
        ">… Defendant",
        "^SUIT FOR EJECTMENT, ARREARS OF RENT AND MESNE PROFITS",
        "The plaintiff above named states as follows:",
        "1. That the plaintiff is the owner of house No. {{number}}, situated at {{locality}}, {{city}}, bounded as below (hereinafter “the suit house”):",
        "| Direction | Boundary |",
        "| North | {{boundary}} |",
        "| South | {{boundary}} |",
        "| East | {{boundary}} |",
        "| West | {{boundary}} |",
        "2. [[That under an oral agreement made on {{date}}, the defendant became a monthly tenant of the plaintiff in respect of the suit house at a rent of ₹{{amount}} per month, and has been in occupation of it as such tenant since that date.]]",
        "3. [[That the defendant has not paid the rent from {{date}} or any part of it.]]",
        "4. [[That the plaintiff determined the tenancy by a notice dated {{date}}, sent by registered post, requiring the defendant to quit the suit house on the expiry of {{period}} from receipt of the notice and to pay the arrears of rent. The notice was served on the defendant on {{date}}. The defendant has neither vacated the suit house nor paid the arrears or any part of them, and is liable to ejectment under {{section and statute}}.]]",
        "5. [[That a sum of ₹{{amount}} is now due from the defendant to the plaintiff, being ₹{{amount}} as arrears of rent from {{date}} to {{date}}, and ₹{{amount}} as damages for use and occupation from {{date}} to {{date}}, the date of filing of the suit.]]",
        "6. That the cause of action for the suit arose on {{date}}, when the period stated in the notice expired.",
        "7. That the defendant resides, and the suit house is situated, within the local limits of the jurisdiction of this Hon’ble Court.",
        "8. That the suit is valued for the purposes of jurisdiction and court fee at ₹{{amount}}, and court fee of ₹{{amount}} has been paid.",
        "^PRAYER",
        "The plaintiff therefore prays that:",
        "~(a) a decree for ejectment of the defendant from the suit house described in paragraph 1 be passed in favour of the plaintiff;",
        "~(b) a decree for ₹{{amount}} as arrears of rent from {{date}} to {{date}} be passed in favour of the plaintiff and against the defendant;",
        "~(c) a decree for ₹{{amount}} as damages for use and occupation at ₹{{amount}} per month from {{date}} to {{date}}, the date of the suit, be passed in favour of the plaintiff and against the defendant;",
        "~(d) a decree for future damages for use and occupation at the same rate from the date of the suit until delivery of possession be passed, on payment of additional court fee; and",
        "~(e) the costs of the suit be awarded to the plaintiff.",
        "Place: {{place}}",
        "Date: {{date}}",
        ">AB",
        ">Plaintiff",
        ">Through {{name}}, Advocate",
        "^VERIFICATION",
        "I, AB, the plaintiff above named, verify that the contents of paragraphs {{numbers}} of the above plaint are true to my personal knowledge and the contents of paragraphs {{numbers}} are true on information received, which I believe to be true.",
        "Signed and verified at {{place}} on this {{day}} day of {{month}}, {{year}}.",
        ">AB",
        ">Plaintiff"
      ] },
      { type: 'example', text: 'Future mesne profits under relief (d) are decreed under Order XX Rule 12, and the court may direct an inquiry into them. Claiming them in the plaint matters: if they are omitted, Order II Rule 2 may bar a later suit for damages for use and occupation for the period before the plaint, though not for the period after the suit.' }
    ]
  },
  {
    id: 'drafting-10-t14', title: 'The written statement: formal portion and forms of defence',
    key: 'The written statement answers each allegation of the plaint specifically, not evasively, after the pleader has examined the plaint, sought particulars, inspection or discovery as needed and decided on joint or separate defences; it carries the same heading as the plaint, says on whose behalf it is filed, and may take the form of a traverse, a confession and avoidance, an objection in point of law, or dilatory and peremptory pleas.',
    body: [
      { type: 'p', text: 'A written statement is the defendant’s answer to the claim in the plaint, which reaches him with the summons. By it he admits the claim or denies the allegations. It must deal specifically with each allegation of fact; a denial must not be evasive but must answer the point of substance.' },
      { type: 'h', text: 'Before drafting' },
      { type: 'list', items: [
        'Examine the plaint carefully. If particulars are missing, apply for the plaintiff to furnish them before the defence is filed.',
        'If documents referred to in the plaint are needed and the defendant has no usable copies, call on the plaintiff to give inspection and copies, or apply for discovery.',
        'If allegations are embarrassing or scandalous, apply to have them struck out rather than plead to them.',
        'Decide whether defendants should file jointly or separately. Defendants with the same defence may file jointly. Different defences call for separate statements, and if the defences conflict, the same pleader should not file them.'
      ] },
      { type: 'example', text: 'Two executants sued on a bond who both plead repayment may file a joint written statement. But if the plaintiff relies on an acknowledgement signed by one of them to save limitation against both, they should file separately. In a suit on a mortgage by a Hindu father, where the sons are joined on the ground that the debt was for legal necessity, sons who deny the necessity should file a separate defence and preferably engage a separate pleader.' },
      { type: 'h', text: 'Formal portion' },
      { type: 'p', text: 'The written statement carries the same heading and title as the plaint, with the suit number after the court’s name. Where there are several plaintiffs or defendants, the first may be named with “and another” or “and others”. Before the body, a line shows whose statement it is: “Written statement on behalf of all the defendants”, “on behalf of defendant No. 1”, “on behalf of the plaintiff in reply to the defendant’s claim of set-off”, or “filed with the leave of the court”. The body begins: “The defendant states as follows:”.' },
      { type: 'h', text: 'Forms of defence' },
      { type: 'list', items: [
        'Traverse: a total and categorical denial of the plaint allegations.',
        'Confession and avoidance (special defence): the defendant admits the allegations but destroys their effect with facts of his own, for example that the bond was repaid, or that the claim is time-barred.',
        'Objection in point of law (formerly called a demurrer): even if the facts alleged are true, they do not give the legal result claimed, for example the plaint discloses no cause of action, or the damage claimed is too remote.',
        'Dilatory pleas: objections that only delay a decision on the merits, such as a stay under section 10, or defects of joinder that must be cured first.',
        'Peremptory pleas, or pleas in bar: pleas that go to the root of the case.'
      ] },
      { type: 'p', text: 'A defendant may use several forms of defence, even inconsistent ones, jointly or in the alternative, and may plead one defence to one part of the claim and another to another part. In a suit on a bond he may deny execution, plead limitation, object that the plaint discloses no consideration and so no cause of action, and object that one of two obligees cannot sue alone. Pleas that depend on entirely contradictory facts are generally untenable. A ground of defence that arose after the suit was filed but before the written statement may also be raised (Order VIII Rule 8). Every available defence should be taken at the first instance; a plea of fact not taken may be refused later.' }
    ]
  },
  {
    id: 'drafting-10-t15', title: 'Order of pleas, set-off and counter-claim',
    key: 'Distinct grounds of defence or set-off go in separate paragraphs, with a plea to only part of the claim prefaced as such (O.VIII r.7); the usual order is admissions and denials, dilatory pleas, objections in law, special defences, then set-off and counter-claim; set-off needs an ascertained, legally recoverable sum owed by the plaintiff to the defendant in the same character and within the court’s jurisdiction (O.VIII r.6), while a counter-claim is treated as a plaint.',
    body: [
      { type: 'p', text: 'Under Order VIII Rule 7, where the defendant relies on several distinct grounds of defence or set-off founded on separate facts, they are stated in separate paragraphs. A ground that answers only part of the claim is prefaced so: “As to the mesne profits claimed by the plaintiff, the defendant contends that …” or “As to the price of the cloth said to have been purchased by the defendant, the defendant contends that …”.' },
      { type: 'h', text: 'A convenient order' },
      { type: 'list', items: [
        'Denials (traverse) and admissions, in the opening paragraphs, answering the plaint paragraph by paragraph. Denials must be specific and not evasive. A bare denial is itself a valid defence.',
        'Dilatory pleas, which must be raised at the earliest opportunity.',
        'Objections on points of law: even if the plaint facts are true, the legal inference the plaintiff draws does not follow.',
        'Special defences (confession and avoidance): admitting the allegation but pleading justification, excuse, discharge or release.',
        'Set-off and counter-claim.'
      ] },
      { type: 'p', text: 'All admissions and denials come first, before other pleas. If the defendant wants to add his own version or explain an admission or denial, he should do so in the same paragraph rather than later. Defences that apply to the whole claim go before those that apply only to part of it.' },
      { type: 'h', text: 'Set-off: Order VIII Rule 6' },
      { type: 'p', text: 'Black’s Law Dictionary describes set-off as the defendant’s counter-demand against the plaintiff arising out of a transaction independent of the plaintiff’s claim. In a suit for recovery of money, the defendant may claim a set-off of his own claim. A legal set-off under Rule 6 requires that:' },
      { type: 'list', items: [
        'the suit is for recovery of money;',
        'the sum claimed is an ascertained sum of money;',
        'it is legally recoverable (not, for example, time-barred);',
        'it is recoverable by the defendant, or all the defendants if more than one;',
        'it is recoverable from the plaintiff, or all the plaintiffs;',
        'it does not exceed the pecuniary limits of the court’s jurisdiction; and',
        'both parties fill the same character as they fill in the plaintiff’s suit.'
      ] },
      { type: 'p', text: 'Set-off is either legal (under Rule 6) or equitable, where the cross-demands arise out of the same transaction and the court allows an unascertained sum to be set off as a matter of equity.' },
      { type: 'h', text: 'Counter-claim: Order VIII Rules 6A to 6G' },
      { type: 'p', text: 'A counter-claim is the defendant’s own claim for relief against the plaintiff, asserted in opposition to or alongside the plaintiff’s claim, in respect of a cause of action that accrued before he files his defence, whether or not it sounds in damages. It is treated as a plaint and governed by the rules applicable to plaints; it has the effect of a cross-suit, so the court can pronounce a final judgment on both the claim and the counter-claim in the same suit. The plaintiff answers it by a written statement. Unlike set-off, a counter-claim need not be an ascertained sum and need not arise from the same transaction, and it survives even if the plaintiff’s suit is dismissed or withdrawn.' },
      { type: 'example', text: 'A contractor sues a company for ₹18 lakh as the balance of a construction bill. The company admits ₹18 lakh was billed, pleads a set-off of ₹3.5 lakh retained under clause 14 as liquidated damages for a 70-day delay (an ascertained sum), and counter-claims ₹9 lakh as the cost of rectifying defective waterproofing, with a valuation and court fee on the counter-claim. The set-off reduces the claim; the counter-claim seeks a decree of its own.' }
    ]
  },
  {
    id: 'drafting-10-t16', title: 'Twelve points to keep in mind when drafting a reply',
    key: 'Deny every incorrect averment specifically, since what is not denied is admitted (O.VIII rr.3–5); leave the onus on the opponent, annex supporting documents, answer every paragraph, have it signed and verified by a duly authorised person (O.XXIX; partners have no implied authority, s.22 Partnership Act; ratification possible), omit nothing, give full particulars of fraud or undue influence, rely on presumptions and claim every permissible relief.',
    body: [
      { type: 'p', text: 'The module sets out the practical points a draftsman must keep in mind when drafting a reply or written statement. They apply equally to replies before tribunals and quasi-judicial bodies.' },
      { type: 'list', items: [
        '1. Deny every averment that is incorrect, perverse or false. An allegation not specifically denied is taken to be admitted (Order VIII Rule 5). The denial must be specific, not evasive (Rules 3 and 4). But a general allegation in the plaint is not admitted merely because the written statement answers it with a general denial.',
        '2. If the plaint raises a point not admitted in the earlier correspondence, it is usually wise to deny it and leave the onus of proof on the plaintiff. Present the defence facts concisely.',
        '3. Annex the relevant correspondence, invoices, challans, documents and extracts of accounts to the paragraph they answer.',
        '4. Reply to every paragraph of the plaint, so that none is left unanswered. The pleadings are the foundation of the case.',
        '5. Have the reply signed by the right person. An individual signs himself or through his constituted attorney. For a firm, a partner duly authorised by the partnership deed must sign, because section 22 of the Indian Partnership Act, 1932 gives a partner no implied authority to sign pleadings. For a company, a director, company secretary or other officer authorised by the board signs (Order XXIX CPC); none of them is entitled to sign by virtue of office alone.',
        '6. Support the reply with an affidavit of the same authorised person, properly drawn and attested by an oath commissioner or notary. A defective affidavit cannot be read, and the court must see that verification is not a mere formality (Order VI Rule 15).',
        '7. Page-number the reply and annexures and file the letter of authority if not filed before.',
        '8. File all supporting papers with it: documentary evidence, annual accounts or extracts, invoices and register extracts.',
        '9. Omit nothing important. Amendment under Order VI Rule 17 is limited, and a point not pleaded cannot be brought in through the affidavit in evidence.',
        '10. If fraud, undue influence, misrepresentation or coercion is alleged, give full particulars. General allegations, however strongly worded, are not enough (Order VI Rule 4).',
        '11. Do not plead what the law presumes in your favour, or what the other side must prove, unless it has first been specifically denied (Order VI Rule 13; presumptions under the Evidence Act, now the Bharatiya Sakshya Adhiniyam, 2023).',
        '12. State specifically the relief claimed, and claim every relief the pleadings and the law permit (Order VII Rule 7).'
      ] },
      { type: 'caselaw', text: 'Union of India v. A. Pandurang, AIR 1962 SC 630: a general allegation in a plaint is not to be treated as admitted merely because it is met with a general denial.' },
      { type: 'caselaw', text: 'United Bank of India v. Naresh Kumar, AIR 1997 SC 2: a plaint signed and verified by an officer whose authority was not proved is not void; a corporation may ratify the act, and procedural defects should not defeat a just cause.', ref: 'cl-05' },
      { type: 'p', text: 'Other authorities the module cites for these points: Syed Dastagir v. T.R. Gopalakrishna Setty (1999) 6 SCC 337 (a pleading is read as a whole, for its substance); Vinod Kumar v. Surjit Kumar, AIR 1987 SC 2179 (pleadings are the foundation of a case); Nibro Ltd. v. National Insurance Co. Ltd., AIR 1991 Del 25 (a suit by a company instituted by an unauthorised person is liable to be dismissed); K. Kanakarathnam v. A. Perumal, AIR 1994 Mad 247 (fraud must be pleaded with particulars).' },
      { type: 'caselaw', text: 'Afsar Shaikh v. Soleman Bibi, AIR 1976 SC 163: general allegations of fraud or undue influence are insufficient; the pleading must give particulars of the relationship of domination and of how it was used to obtain an unfair advantage.', ref: 'cl-06' }
    ]
  },
  {
    id: 'drafting-10-t17', title: 'Specimen written statement in an ejectment suit',
    key: 'The tenant’s written statement takes each plaint paragraph in turn, admitting ownership, the tenancy and service of the notice, denying non-payment and valid determination of the tenancy, and then, under “Additional pleas”, sets out payment to the landlord’s agent, refused tender, the true small arrears it is ready to deposit, the invalidity of the notice and a prayer for dismissal, followed by verification.',
    body: [
      { type: 'p', text: 'The specimen answers the plaint in topic 13. Its structure follows the order of pleas: paragraph-by-paragraph admissions and denials first, then the defendant’s own facts under “Additional pleas”. Note how each answer is tied to a plaint paragraph, how admissions are confined to what is true (service of the notice is admitted, its validity is not), and how the special defence of payment and tender is pleaded with particulars.' },
      { type: 'p', text: 'The module’s specimen ties the invalid notice to section 30 of the U.P. Act No. XIII of 1972, but that section deals with deposit of rent in court, not the notice period. The draft below therefore leaves the provision as a field: in a case outside a rent law it would be section 106 of the Transfer of Property Act, 1882.' },
      { type: 'draft', title: 'Written statement on behalf of the tenant', lines: [
        "^IN THE COURT OF THE JUDGE, SMALL CAUSES, {{place}}",
        "^Suit No. {{number}} of {{year}}",
        "AB",
        ">… Plaintiff",
        "^Versus",
        "PQ",
        ">… Defendant",
        "^WRITTEN STATEMENT ON BEHALF OF THE DEFENDANT",
        "The defendant above named states as follows:",
        "1. That the defendant admits the facts stated in paragraph 1 of the plaint.",
        "2. That the defendant admits the agreement mentioned in paragraph 2 of the plaint and his occupation of the suit house as alleged therein.",
        "3. [[That the defendant denies that he has not paid the rent from {{date}}, as alleged in paragraph 3 of the plaint.]]",
        "4. [[That the defendant admits service of the notice mentioned in paragraph 4 of the plaint, but denies that the plaintiff validly determined the tenancy thereby. The defendant admits that he continues in occupation of the suit house, but denies that he has not paid any part of the arrears or that he is liable to ejectment under the provision alleged.]]",
        "5. That the allegations in paragraph 5 of the plaint are denied. No amount as alleged is due from the defendant.",
        "6. That no cause of action arose to the plaintiff as alleged in paragraph 6 of the plaint.",
        "7. That paragraph 7 of the plaint is not disputed in so far as it relates to the residence of the defendant.",
        "8. That paragraph 8 of the plaint, relating to valuation and court fee, is a matter of record and calls for no reply.",
        "^ADDITIONAL PLEAS",
        "9. [[That the defendant paid the rent for the months of {{months}} to Shri EF, the plaintiff’s authorised agent, who has been collecting the rent of the suit house on behalf of the plaintiff. No rent receipts were issued for those months despite repeated requests.]]",
        "10. [[That the rent for {{month}} and the following months was tendered to the said agent and to the plaintiff himself, but both refused to accept it.]]",
        "11. [[That only ₹{{amount}} is in fact due from the defendant to the plaintiff, being the rent for the months mentioned in paragraph 10, and the defendant is ready and willing to deposit that amount in this Hon’ble Court.]]",
        "12. [[That the notice mentioned in paragraph 4 of the plaint is invalid, as it did not give the defendant the period required by {{section and statute}}.]]",
        "13. That there are no grounds for granting the reliefs prayed for, and the suit is liable to be dismissed with costs.",
        "Place: {{place}}",
        "Date: {{date}}",
        ">PQ",
        ">Defendant",
        ">Through {{name}}, Advocate",
        "^VERIFICATION",
        "I, PQ, the defendant above named, verify that the contents of paragraphs {{numbers}} of the above written statement are true to my personal knowledge and the contents of paragraphs {{numbers}} are true on information received, which I believe to be true.",
        "Signed and verified at {{place}} on this {{day}} day of {{month}}, {{year}}.",
        ">PQ",
        ">Defendant"
      ] },
      { type: 'example', text: 'Compare paragraph 4 with a weak version: “Paragraph 4 of the plaint is wrong and denied.” That blanket denial would deny even service of the notice, which the defendant cannot honestly deny, and it gives no hint of the real defence (the notice was too short). Specific admissions and denials narrow the issues to what is truly disputed.' }
    ]
  },
  {
    id: 'drafting-10-t18', title: 'Notices before suit: section 80 CPC and section 106 TPA',
    key: 'A suit against the Government or a public officer for an official act needs two months’ prior written notice under section 80 CPC (leave of court excuses it where urgent relief is needed) so that the State can settle the claim; a lease is determined under section 106 TPA, absent contract, local law or usage, by six months’ notice for agricultural or manufacturing leases and fifteen days’ notice for others, in writing, signed and served.',
    body: [
      { type: 'p', text: 'There is no general law of notices laying down their contents, who gives them, to whom and how they are served. Many cases turn solely on whether a notice was given or was adequate. Notices fall into two categories: notice by an individual to another before taking action against him (a notice determining a lease, or a partner’s notice of withdrawal), and notice by a court or authority to a person likely to be affected before an order is passed.' },
      { type: 'h', text: 'Section 80 CPC' },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '80(1)', name: 'Notice', text: 'No suit shall be instituted against the Government (including the Government of the State of Jammu and Kashmir) or against a public officer in respect of any act purporting to be done by such public officer in his official capacity, until the expiration of two months next after notice in writing has been delivered to, or left at the office of, the Secretary to that Government or the Collector of the district (as the case may be), stating the cause of action, the name, description and place of residence of the plaintiff and the relief which he claims; and the plaint shall contain a statement that such notice has been so delivered or left.' },
      { type: 'p', text: 'The object is to give the Government or public officer an opportunity to reconsider the legal position and, if justified, make amends or settle the claim without litigation, so that public money and time are not wasted on avoidable suits. Section 80(2) allows a suit for urgent or immediate relief to be filed without notice with the court’s leave; the court will not grant relief without giving the Government a reasonable opportunity to show cause. Under section 80(3), a suit is not dismissed merely for a technical defect in the notice if it substantially gives the name, address and cause of action and was delivered to the right authority.' },
      { type: 'draft', title: 'Notice under section 80 CPC', lines: [
        ">Registered Post A.D.",
        ">Dated: {{date}}",
        "To,",
        "{{Secretary to the Government of ____ / Collector of the district}}",
        "{{Address}}",
        "Subject: Notice under section 80 of the Code of Civil Procedure, 1908",
        "Sir,",
        "Under instructions from and on behalf of my client {{name}}, son of {{father’s name}}, resident of {{address}}, I give you notice that my client intends to institute a suit against {{the Government of ____ / name and designation of the public officer}}, in respect of {{the act done by the officer in his official capacity}}, on the expiry of two months from the delivery of this notice, on the cause of action and for the reliefs set out below.",
        "^Cause of action",
        "1. [[That {{facts constituting the cause of action, with dates}}.]]",
        "2. [[That {{further facts}}.]]",
        "^Reliefs claimed",
        "~(a) [[{{relief, for example payment of ₹____ with interest at ____% per annum from ____}}]];",
        "~(b) costs.",
        "You are called upon to settle the claim within the said period, failing which my client will institute the suit, at your risk as to costs.",
        ">Yours faithfully,",
        ">{{Name}}",
        ">Advocate for {{client}}"
      ] },
      { type: 'h', text: 'Section 106 TPA' },
      { type: 'p', text: 'A lease of immovable property may be for agricultural, manufacturing or residential purposes. Section 106 of the Transfer of Property Act, 1882 governs the period and manner of the notice determining it, but only in the absence of a contract, local law or usage to the contrary. Since the amendment of 2002:' },
      { type: 'list', items: [
        'A lease for agricultural or manufacturing purposes is deemed a lease from year to year, terminable by six months’ notice.',
        'A lease for any other purpose is deemed from month to month, terminable by fifteen days’ notice. The earlier requirement that the notice expire with the end of a month of the tenancy was removed.',
        'The period runs from the date of receipt of the notice. A notice is not invalid merely because the period stated falls short, if the suit is filed after the period required by the section has run.',
        'The notice must be in writing, signed by or on behalf of the person giving it, and sent by post or delivered personally to the party (or a member of his family or servant), or, if that is not practicable, affixed to a conspicuous part of the property.'
      ] },
      { type: 'p', text: 'A notice is effective only if it is signed by the person giving it or his authorised agent; merely typing his name is not enough. It must state in unequivocal terms that the tenancy stands terminated from the date specified. The module’s specimen speaks of a thirty-day notice; that suits a contract or rent law that so provides, but under the bare section the period for a monthly tenancy is now fifteen days.' },
      { type: 'draft', title: 'Notice under section 106 of the Transfer of Property Act, 1882', lines: [
        "^{{Advocate’s name}}",
        "^{{Address}} · {{Telephone}}",
        ">Registered Post A.D. / Speed Post",
        ">Dated: {{date}}",
        "To,",
        "{{Name and address of the tenant}}",
        "Subject: Notice under section 106 of the Transfer of Property Act, 1882 determining your tenancy",
        "Sir,",
        "Under instructions from and on behalf of my client Shri {{name}}, son of {{father’s name}}, resident of {{address}} (“my client”), I serve you with the following notice:",
        "1. [[That house No. {{number}}, situated at {{address}} (“the said premises”), is owned by my client, and at your request my client let it out to you.]]",
        "2. [[That you are a monthly tenant of my client in respect of the said premises at a rent of ₹{{amount}} per month.]]",
        "3. [[That by this notice my client determines your tenancy, and you are required to quit and vacate the said premises and deliver vacant and peaceful possession to my client on the expiry of fifteen days from the receipt of this notice.]]",
        "4. On the expiry of that period, the tenancy shall stand terminated and all relationship of landlord and tenant between my client and you shall cease.",
        "5. [[That if you fail to vacate as required, you will be treated as a trespasser, my client will take proceedings for your ejectment, and you will be liable to pay damages for use and occupation at ₹{{amount}} per month until you deliver possession, besides the costs of the proceedings.]]",
        ">Yours faithfully,",
        ">{{Name}}",
        ">Advocate"
      ] }
    ]
  },
  {
    id: 'drafting-10-t19', title: 'Petitions, and the application for execution',
    key: '“Original petition” is not a term of the CPC: suits begin in civil courts, while petitions (writ, arbitration, miscellaneous) go mostly to High Courts and special tribunals whose statutes bar civil jurisdiction; a decree is executed on a written, signed and verified application in tabular form with the particulars in Order XXI Rule 11(2), and an injunction decree only in the manner of Order XXI Rule 32.',
    body: [
      { type: 'h', text: 'Suits and petitions' },
      { type: 'p', text: 'There is no legal term “original suit” or “original petition” in the CPC. A suit of a civil nature is ordinarily tried by a civil court, and every person has the right to bring one (section 9). To cope with delay, Parliament and the State legislatures have created special courts and tribunals: rent controllers for landlord-tenant disputes in urban buildings, Railway Claims Tribunals for railway accident claims, authorities under wage and compensation laws for workmen, administrative and service tribunals for public servants, and family courts for matrimonial disputes. Where such a forum exists, the civil court’s jurisdiction is barred and the aggrieved party must go there.' },
      { type: 'p', text: 'In practice “petition” and “suit” are both used for a formal application for a legal remedy. The suit first filed is called the original suit. Petitions are writ petitions, arbitration petitions, miscellaneous petitions and the like. A challenge to a judgment is by appeal in the higher court, called in some High Courts a Letters Patent Appeal, and in the Supreme Court by a Special Leave Petition.' },
      { type: 'h', text: 'Execution of a decree' },
      { type: 'p', text: 'A decree-holder who wants to execute a decree applies to the court that passed it, or to the court to which it has been transferred for execution, or to the officer appointed for the purpose. An injunction decree must be executed under Order XXI Rule 32, which prescribes the mode: detention in civil prison, attachment of property, or both. No other mode is permissible.' },
      { type: 'list', items: [
        'Oral application (Order XXI Rule 11(1)): where a decree is for payment of money, the court may, on the decree-holder’s oral application when the decree is passed, order immediate execution by arrest of the judgment-debtor if he is within the precincts of the court.',
        'Written application (Rule 11(2)): every other application is in writing, signed and verified by the applicant or a person acquainted with the facts, and gives the prescribed particulars in tabular form. The court may require a certified copy of the decree.',
        'Limitation: twelve years from the date the decree becomes enforceable; but there is no limitation for executing a decree granting a perpetual injunction (Article 136, Limitation Act, 1963).'
      ] },
      { type: 'draft', title: 'Application for execution of a decree under Order XXI Rule 11(2)', lines: [
        "^IN THE COURT OF {{court}}",
        "^Execution Application No. {{number}} of {{year}}",
        "^In Suit No. {{number}} of {{year}}",
        "{{Name of decree-holder}}",
        ">… Decree-holder",
        "^Versus",
        "{{Name of judgment-debtor}}",
        ">… Judgment-debtor",
        "The decree-holder applies for execution of the decree, the particulars of which are given below:",
        "| No. | Particulars | Details |",
        "| (a) | Number of the suit | {{suit number}} |",
        "| (b) | Names of the parties | {{names}} |",
        "| (c) | Date of the decree | {{date}} |",
        "| (d) | Whether any appeal has been preferred from the decree | {{No / details of appeal and result}} |",
        "| (e) | Payment or adjustment made after the decree | {{None / details}} |",
        "| (f) | Previous applications for execution, with dates and results | {{None / details}} |",
        "| (g) | Amount with interest due under the decree, and any cross-decree | ₹{{amount}} with interest at {{rate}}% from {{date}} |",
        "| (h) | Amount of costs awarded | ₹{{amount}} |",
        "| (i) | Person against whom execution is sought | {{name and address}} |",
        "| (j) | Mode in which the assistance of the court is required | {{attachment and sale of the property described in the Schedule / arrest and detention / delivery of property / appointment of receiver}} |",
        "The decree-holder therefore prays that the decree be executed in the manner stated at (j).",
        ">{{Signature}}",
        ">Decree-holder",
        "^VERIFICATION",
        "I, {{name}}, the decree-holder, verify that the contents of this application are true to my knowledge and belief.",
        "Verified at {{place}} on {{date}}.",
        ">{{Signature}}",
        ">Decree-holder"
      ] },
      { type: 'example', text: 'Where the mode sought is attachment of immovable property, Order XXI Rule 13 requires the application to describe the property sufficiently to identify it (boundaries or survey numbers) and to specify the judgment-debtor’s share or interest in it, to the best of the applicant’s belief. Where it is attachment of movables not in the judgment-debtor’s possession, Rule 12 requires an inventory annexed to the application.' }
    ]
  },
  {
    id: 'drafting-10-t20', title: 'Special leave petition under Article 136',
    key: 'Article 136 gives the Supreme Court a wide discretion to grant special leave to appeal from any judgment of any court or tribunal, used mainly for substantial questions of law and only exceptionally on facts; the petition states the impugned order, questions of law, declarations under Rules 3(2) and 5 of the Supreme Court Rules, grounds, grounds for interim relief and prayers, and is supported by the petitioner’s affidavit.',
    body: [
      { type: 'p', text: 'In suitable cases involving arguable questions, mostly of law, Article 136 confers on the Supreme Court a wide discretion to entertain appeals even where no appeal is otherwise provided. On questions of fact, the Court interferes only in rare or exceptional cases, where the finding of the High Court or lower court shocks its conscience.' },
      { type: 'section', act: 'Constitution of India', sec: '136(1)', name: 'Special leave to appeal by the Supreme Court', text: 'Notwithstanding anything in this Chapter, the Supreme Court may, in its discretion, grant special leave to appeal from any judgment, decree, determination, sentence or order in any cause or matter passed or made by any court or tribunal in the territory of India.' },
      { type: 'p', text: 'Clause (2) excludes judgments of courts or tribunals constituted under laws relating to the Armed Forces. Under the Supreme Court Rules, 2013, a special leave petition is filed within ninety days from the date of the judgment or order (or sixty days from refusal of a certificate of fitness by the High Court). It begins with a synopsis and list of dates, and states the questions of law, the declarations, the grounds and the prayers.' },
      { type: 'draft', title: 'Special leave petition (civil)', lines: [
        "^IN THE SUPREME COURT OF INDIA",
        "^CIVIL APPELLATE JURISDICTION",
        "^(Under Article 136 of the Constitution of India)",
        "^SPECIAL LEAVE PETITION (CIVIL) No. {{number}} OF {{year}}",
        "^(Arising out of the final judgment and order dated {{date}} passed by the High Court of {{State}} in Writ Petition No. {{number}} of {{year}})",
        "| Name | Position in the High Court | Position in this Court |",
        "| {{ABC}} | Petitioner | Petitioner |",
        "| {{Government of ____}} | Respondent | Respondent |",
        "To,",
        "The Hon’ble the Chief Justice of India and His Companion Justices of the Supreme Court of India",
        "The humble petition of the petitioner above named",
        "MOST RESPECTFULLY SHOWETH:",
        "1. [[That the present special leave petition is filed under Article 136 of the Constitution of India against the final judgment and order dated {{date}} passed by the Division Bench of the High Court of {{State}} in Writ Petition No. {{number}} of {{year}}, by which the writ petition filed by the petitioner was dismissed.]]",
        "2. QUESTIONS OF LAW",
        "~A. [[Whether the acquisition of the petitioner’s land by the respondent is for a private company or for a public purpose.]]",
        "~B. [[Whether the acquisition is mala fide, being a colourable exercise of power, a fraud on the statute and an abuse of the power of eminent domain.]]",
        "3. DECLARATION IN TERMS OF RULE 3(2)",
        "That the petitioner has not filed any other petition seeking leave to appeal against the impugned judgment and order dated {{date}}.",
        "4. DECLARATION IN TERMS OF RULE 5",
        "That the annexures filed with this petition are true copies of the pleadings and documents which formed part of the record before the courts below.",
        "5. GROUNDS",
        "Leave to appeal is sought on the following, among other, grounds, each without prejudice to the others:",
        "~I. [[Because the High Court failed to appreciate that the procedure for acquiring land for a public purpose cannot be adopted for acquiring land for a private company, and the respondent State has made a colourable exercise of power by calling a private acquisition one for a public purpose.]]",
        "~II. [[{{further ground}}]]",
        "6. GROUNDS FOR INTERIM RELIEF",
        "[[That the petitioner has a strong case on merits and fair chances of success. If the operation of the impugned judgment is not stayed, the petitioner will suffer serious and irreparable prejudice.]]",
        "7. MAIN PRAYER",
        "It is most humbly prayed that this Hon’ble Court may graciously be pleased to:",
        "~(i) grant special leave to appeal against the final judgment and order dated {{date}} passed by the High Court of {{State}} in Writ Petition No. {{number}} of {{year}}; and",
        "~(ii) pass such other or further order as this Hon’ble Court may deem fit in the facts and circumstances of the case.",
        "8. INTERIM PRAYER",
        "~(a) stay the operation of the impugned judgment dated {{date}} pending disposal of this petition; and",
        "~(b) pass such other order as this Hon’ble Court may deem fit in the interests of justice.",
        "AND FOR THIS ACT OF KINDNESS THE PETITIONER SHALL, AS IN DUTY BOUND, EVER PRAY.",
        "Drawn by: {{name}}",
        "Filed on: {{date}}",
        ">Filed by",
        ">{{Name}}",
        ">Advocate-on-Record for the Petitioner",
        "New Delhi"
      ] },
      { type: 'draft', title: 'Affidavit in support of the special leave petition', lines: [
        "^IN THE SUPREME COURT OF INDIA",
        "^SPECIAL LEAVE PETITION (CIVIL) No. {{number}} OF {{year}}",
        "{{ABC}}",
        ">… Petitioner",
        "^Versus",
        "{{Government of ____}}",
        ">… Respondent",
        "^AFFIDAVIT",
        "I, {{name}}, son of {{father’s name}}, aged {{age}} years, resident of {{address}}, the petitioner in the above special leave petition, do hereby solemnly affirm and state as under:",
        "1. That I am the petitioner and am fully conversant with the facts of the case, and competent to swear this affidavit.",
        "2. [[That the contents of the accompanying special leave petition, paragraphs {{numbers}}, the synopsis and list of dates at pages {{pages}}, and the applications are true and correct to my knowledge and belief.]]",
        "3. That the annexures are true copies of their originals.",
        "4. That no relevant fact has been concealed or kept back.",
        ">DEPONENT",
        "^VERIFICATION",
        "Verified at {{place}} on this {{day}} day of {{month}}, {{year}}, that the contents of the above affidavit are true and correct to my knowledge, no part of it is false and nothing material has been concealed.",
        ">DEPONENT"
      ] }
    ]
  },
  {
    id: 'drafting-10-t21', title: 'Civil revision under section 115',
    key: 'Revision is a separate proceeding (a fresh vakalatnama is needed) in which the High Court may correct a subordinate court’s decision in a case where no appeal lies, if it exercised a jurisdiction it lacked, failed to exercise one it had, or acted illegally or with material irregularity; since 1999 an interlocutory order is revisable only if a decision for the applicant would have finally disposed of the suit.',
    body: [
      { type: 'p', text: 'Revision is not a continuation of the suit but a separate proceeding, so a fresh vakalatnama is needed for the advocate to file it. Section 115 CPC gives the High Court, and no other court, revisional jurisdiction over courts subordinate to it. Some orders are not appealable even though they finally decide an important question in the suit or substantially affect a party’s rights; there, the High Court may entertain a revision and set aside or modify the order.' },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '115', name: 'Revision', text: '(1) The High Court may call for the record of any case which has been decided by any Court subordinate to such High Court and in which no appeal lies thereto, and if such subordinate Court appears (a) to have exercised a jurisdiction not vested in it by law, or (b) to have failed to exercise a jurisdiction so vested, or (c) to have acted in the exercise of its jurisdiction illegally or with material irregularity, the High Court may make such order in the case as it thinks fit: Provided that the High Court shall not, under this section, vary or reverse any order made, or any order deciding an issue, in the course of a suit or other proceeding, except where the order, if it had been made in favour of the party applying for revision, would have finally disposed of the suit or other proceedings. (2) The High Court shall not, under this section, vary or reverse any decree or order against which an appeal lies either to the High Court or to any Court subordinate thereto. (3) A revision shall not operate as a stay of suit or other proceeding before the Court except where such suit or other proceeding is stayed by the High Court.' },
      { type: 'p', text: 'The module prints the proviso in its pre-1999 form, with a second limb allowing revision where the order “would occasion a failure of justice or cause irreparable injury”. That limb was deleted by the CPC (Amendment) Act, 1999, in force from 1 July 2002, and sub-section (3) was added. Today an interlocutory order is revisable only if a decision in the applicant’s favour would have finally disposed of the suit. The specimen below is the module’s; on its facts (closing a plaintiff’s evidence), counsel today would usually also invoke the High Court’s supervisory jurisdiction under Article 227 of the Constitution, since a decision in the plaintiff’s favour would not have ended the suit.' },
      { type: 'draft', title: 'Civil revision petition', lines: [
        "^IN THE HIGH COURT OF {{State}} AT {{place}}",
        "^(Civil Revisional Jurisdiction)",
        "^Civil Revision No. {{number}} of {{year}}",
        "IN THE MATTER OF:",
        "ABC, son of {{father’s name}}, resident of {{address}}",
        ">… Petitioner",
        "^Versus",
        "XYZ, son of {{father’s name}}, resident of {{address}}",
        ">… Respondent",
        "AND IN THE MATTER OF:",
        "Civil revision under section 115 of the Code of Civil Procedure, 1908 against the order dated {{date}} passed by the learned Civil Judge, {{court}}, in Civil Suit No. {{number}} of {{year}}, ABC v. XYZ",
        "To,",
        "The Hon’ble the Chief Justice and His Companion Justices of the High Court of {{State}}",
        "The petitioner most respectfully showeth:",
        "A. [[That the petitioner filed a suit against the respondent for recovery of possession of a house situated at {{address}}, fully described in the plaint. The suit is pending before the learned Civil Judge, {{court}}, and is next listed on {{date}}.]]",
        "B. That the respondent appeared and filed a written statement denying the petitioner’s title to the suit property.",
        "C. [[That issues were framed on {{date}} and the petitioner was directed to lead evidence. The petitioner promptly filed a list of witnesses, deposited their diet money and prayed that they be summoned through the court.]]",
        "D. [[That on {{date}} two of the petitioner’s witnesses were examined. The learned trial court then directed the petitioner to produce the remaining witnesses on his own, without the court’s assistance, despite the petitioner’s request that at least the witnesses who are government servants be summoned, as they are to produce and prove official records.]]",
        "E. [[That on the next date, by the order impugned in this revision, the learned trial court closed the petitioner’s evidence on the ground that the remaining witnesses had not been produced.]]",
        "F. That the impugned order has caused grave prejudice to the petitioner and, if allowed to stand, the petitioner’s suit is bound to fail.",
        "G. [[That the learned trial court acted illegally and with material irregularity in refusing the assistance of the court to secure the attendance of witnesses, which the petitioner was entitled to under Order XVI of the Code.]]",
        "^PRAYER",
        "The petitioner therefore prays that this Hon’ble Court may be pleased to set aside the order dated {{date}} and direct the trial court to summon the petitioner’s remaining witnesses through the process of the court, and pass such other order as it deems fit.",
        ">PETITIONER",
        ">Through {{name}}, Advocate",
        "[Supported by the petitioner’s affidavit that the contents of the revision petition are true and correct to the best of his knowledge and that nothing has been concealed.]"
      ] },
      { type: 'example', text: 'A trial court refuses to reject a plaint under Order VII Rule 11. If it had accepted the defendant’s application, the suit would have ended, so the order meets the proviso and a revision lies. By contrast, an order refusing to adjourn a hearing would not have ended the suit even if decided the other way, so section 115 is unavailable; the remedy, if any, is Article 227.' }
    ]
  }
,
  {
    id: 'drafting-10-t22', title: 'Criminal miscellaneous petitions, memos and bail',
    key: 'A petition seeking interim or incidental relief in a criminal case is registered as a criminal miscellaneous petition, needs notice to the other side and a speaking order; a memo only brings a fact to the court’s notice, seeks no relief and needs no notice; common petitions are for discharge, recall or summoning of witnesses, adding accused, custody of property, production of documents and bail, now under the BNSS, 2023.',
    body: [
      { type: 'p', text: 'Miscellaneous petitions are a large part of a criminal court’s daily work; they begin even before a case is registered, with applications for anticipatory bail. “Miscellaneous” means made up of various things not usually connected. A petition seeking interim relief is registered as a miscellaneous petition; in a criminal case, a criminal miscellaneous petition. In short, it is any petition other than the main case.' },
      { type: 'h', text: 'Memo or petition' },
      { type: 'list', items: [
        'A memo only brings a fact to the court’s notice (a change of address, the death of a party, a counsel’s appearance). No relief can be sought in a memo, and no notice to the other side is needed. No order is passed on a memo.',
        'A petition asks the court for relief. Notice to the opposite party is mandatory in most cases, and after hearing both sides the court must pass a speaking order.'
      ] },
      { type: 'caselaw', text: 'Syed Yousuf Ali v. Mohd. Yousuf, 2016 (3) ALD 235: a memo merely informs the court of a fact; relief can be sought only by a petition, and no order is to be passed on a memo.', ref: 'cl-07' },
      { type: 'p', text: 'When a petition is filed, the court’s first duty is to see whether the Code provides the relief sought. If it does, the petition is called in open court, given a miscellaneous number, and notice is ordered to the other side.' },
      { type: 'h', text: 'Common petitions' },
      { type: 'p', text: 'The module lists them under the Code of Criminal Procedure, 1973. That Code was repealed and replaced by the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) with effect from 1 July 2024; the corresponding BNSS sections are given in brackets.' },
      { type: 'list', items: [
        'Discharge before a Magistrate in a warrant case: CrPC s.239 (BNSS s.262).',
        'Discharge before a Court of Session: CrPC s.227 (BNSS s.250).',
        'Summoning, recalling or re-examining a material witness: CrPC s.311 (BNSS s.348).',
        'Proceeding against other persons who appear to be guilty: CrPC s.319 (BNSS s.358).',
        'Interim custody and disposal of property pending trial: CrPC s.451 (BNSS s.497).',
        'Return of property seized by the police and not produced before a court: CrPC s.457 (BNSS s.503).',
        'Summons to produce a document or thing: CrPC s.91 (BNSS s.94).',
        'Enforcement of an order of maintenance: CrPC s.125(3) (BNSS s.144(3)).',
        'Acquittal or adjournment on non-appearance of the complainant: CrPC s.256 (BNSS s.279).',
        'Dispensing with the accused’s personal attendance: CrPC s.317 (BNSS s.355).'
      ] },
      { type: 'h', text: 'Bail petitions' },
      { type: 'list', items: [
        'Bail in bailable offences: CrPC s.436 (BNSS s.478), before the Magistrate.',
        'Bail in non-bailable offences: CrPC s.437 (BNSS s.480), before the Judicial Magistrate.',
        'Anticipatory bail: CrPC s.438 (BNSS s.482), before the Court of Session or the High Court.',
        'Special powers of the High Court and Court of Session regarding bail: CrPC s.439 (BNSS s.483).'
      ] },
      { type: 'draft', title: 'Petition for regular bail', lines: [
        "^IN THE COURT OF THE SESSIONS JUDGE, {{district}}",
        "^Criminal Miscellaneous Petition No. {{number}} of {{year}}",
        "^(Arising out of FIR No. {{number}} dated {{date}}, Police Station {{name}}, under sections {{sections}} of the Bharatiya Nyaya Sanhita, 2023)",
        "{{Name}}, son of {{father’s name}}, aged {{age}} years, resident of {{address}}, presently lodged in {{jail}}",
        ">… Petitioner / Accused",
        "^Versus",
        "State of {{State}}",
        ">… Respondent",
        "^PETITION UNDER SECTION 483 OF THE BHARATIYA NAGARIK SURAKSHA SANHITA, 2023 FOR GRANT OF BAIL",
        "The petitioner most respectfully submits:",
        "1. [[That the petitioner was arrested on {{date}} in the above FIR and has been in judicial custody since {{date}}.]]",
        "2. [[That the petitioner is innocent and has been falsely implicated. No recovery has been made from him, and the investigation is complete, the charge-sheet having been filed on {{date}}.]]",
        "3. [[That the petitioner is a permanent resident of {{place}} with deep roots in society, and there is no likelihood of his absconding or tampering with evidence.]]",
        "4. [[That the petitioner’s application for bail was rejected by the learned Judicial Magistrate on {{date}}; no other bail application is pending before any court.]]",
        "5. That the petitioner undertakes to abide by any conditions this Hon’ble Court may impose.",
        "^PRAYER",
        "It is therefore prayed that the petitioner be released on bail on such terms as this Hon’ble Court deems fit.",
        ">{{Signature}}",
        ">Petitioner",
        ">Through {{name}}, Advocate"
      ] }
    ]
  },
  {
    id: 'drafting-10-t23', title: 'Appeals: a statutory right, and the four kinds under the CPC',
    key: 'An appeal is a statutory, substantive right that parties cannot create by consent and the legislature may make conditional (Gujarat Agro); the CPC provides first appeals from original decrees on fact and law (ss.96–99, O.XLI), second appeals to the High Court only on a substantial question of law (ss.100–103, O.XLII), appeals from specified orders (ss.104–106, O.XLIII) and appeals to the Supreme Court (ss.109, 112, O.XLV).',
    body: [
      { type: 'p', text: '“Appeal” is not defined in the CPC, but any application by a party to an appellate court to set aside or revise a decision of a subordinate court is an appeal. A right of appeal is not natural or inherent; it is a creature of statute. Only the statute decides whether an appeal lies. Parties cannot create one by agreement. The right is substantive, not procedural, and can be taken away only by a later enactment that says so expressly or by necessary implication. It is for the appellant to show that a statute gives him the right.' },
      { type: 'p', text: 'An appeal is a continuation of the original proceedings: the suit is, in theory, reheard in the appellate court. A first appeal lies to any appellate court on questions of fact and of law. A second appeal lies only to the High Court, and only on a substantial question of law.' },
      { type: 'list', items: [
        'Appeal: a complaint to a superior court of an injustice done or error committed by an inferior court, for its correction or reversal.',
        'Revision: where no appeal lies against a final order, the aggrieved party may seek revision in the High Court, and no other court.'
      ] },
      { type: 'caselaw', text: 'Gujarat Agro Industries Co. Ltd. v. Municipal Corporation of the City of Ahmedabad, (1999) 4 SCC 468: the right of appeal, being statutory, may be made conditional or qualified, for example on deposit of the disputed tax, and such a condition does not violate Article 14.', ref: 'cl-08' },
      { type: 'p', text: 'So jurisdiction cannot be conferred by acceptance, acquiescence or consent, or by order of a court; conferring jurisdiction is a legislative function. The right of appeal must be exercised in full compliance with the conditions of the provision that creates it.' },
      { type: 'h', text: 'The four kinds' },
      { type: 'list', items: [
        'Appeals from original decrees (sections 96 to 99, Order XLI): from every decree of a court exercising original jurisdiction, to the court authorised to hear appeals from it, on fact and law. An appeal lies even from an ex parte decree. No appeal lies from a decree passed with the consent of the parties (s.96(3)), or, in small money suits up to ₹10,000 cognisable by a Small Cause Court, except on a question of law (s.96(4)).',
        'Second appeals (sections 100 to 103, Order XLII): to the High Court from a decree passed in appeal by a subordinate court, if the case involves a substantial question of law.',
        'Appeals from orders (sections 104 to 106, Order XLIII Rules 1 and 2): only from the orders the Code specifies.',
        'Appeals to the Supreme Court (sections 109 and 112, Order XLV).'
      ] },
      { type: 'h', text: 'Second appeal' },
      { type: 'p', text: 'Under section 100, the memorandum of a second appeal must precisely state the substantial question of law involved. If satisfied that such a question arises, the High Court formulates it; the appeal is heard on that question, and the respondent may argue that the case does not involve it. A second appeal lies even from an appellate decree passed ex parte. Under section 103, if the evidence on record is sufficient, the High Court may decide an issue necessary for disposal that the lower courts did not decide, or decided wrongly because of their decision on the substantial question of law.' },
      { type: 'caselaw', text: 'Ram Lal Sahu v. Dina Nath, AIR 1942 Oudh 50: an appeal dismissed on the appellant’s own request to withdraw cannot be restored, even if he acted under a misapprehension or a mistake of law.' },
      { type: 'h', text: 'Appeals from orders' },
      { type: 'list', items: [
        'an order under section 35A awarding compensatory costs for false or vexatious claims;',
        'an order under section 91 or 92 refusing leave to institute a suit concerning a public nuisance or a public charitable trust;',
        'an order under section 95 awarding compensation for obtaining an arrest, attachment or injunction on insufficient grounds;',
        'an order imposing a fine or directing arrest or detention, except in execution of a decree; and',
        'the orders listed in Order XLIII Rule 1 (for example, rejecting an application to set aside an ex parte decree, or granting or refusing a temporary injunction).'
      ] },
      { type: 'p', text: 'Limitation for an appeal under the CPC is ninety days to a High Court and thirty days to any other court, from the date of the decree or order (Article 116, Limitation Act, 1963), excluding the time taken to obtain certified copies.' }
    ]
  },
  {
    id: 'drafting-10-t24', title: 'Appeals to the Supreme Court, additional evidence and the appellate judgment',
    key: 'Appeals lie to the Supreme Court on a High Court certificate in constitutional cases (Art. 132), civil cases involving a substantial question of law of general importance (Art. 133, s.109 CPC) and certain criminal cases (Art. 134), or by special leave (Art. 136); an appellate court admits additional evidence only on limited grounds with reasons (O.XLI r.27), and its judgment states the points, decision, reasons and relief (r.31).',
    body: [
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: '109', name: 'When appeals lie to the Supreme Court', text: 'Subject to the provisions in Chapter IV of Part V of the Constitution and such rules as may, from time to time, be made by the Supreme Court regarding appeals from the Courts of India, and to the provisions hereinafter contained, an appeal shall lie to the Supreme Court from any judgment, decree or final order in a civil proceeding of a High Court, if the High Court certifies (i) that the case involves a substantial question of law of general importance; and (ii) that in the opinion of the High Court the said question needs to be decided by the Supreme Court.' },
      { type: 'p', text: 'Order XLV lays down the procedure. The ordinary appeals to the Supreme Court are under Articles 132 to 135 of the Constitution; the certificate is sought from the High Court under Article 134A, orally immediately after judgment or on an application.' },
      { type: 'list', items: [
        'Constitutional cases (Article 132): from any judgment, decree or final order of a High Court, civil, criminal or other, if the High Court certifies that the case involves a substantial question of law as to the interpretation of the Constitution.',
        'Civil cases (Article 133): from a judgment, decree or final order in a civil proceeding of a High Court, if it certifies that the case involves a substantial question of law of general importance that needs to be decided by the Supreme Court.',
        'Criminal cases (Article 134): a limited jurisdiction, exercised where justice demands it.'
      ] },
      { type: 'p', text: 'The module says a criminal appeal from the High Court may come to the Supreme Court in “two modes” and then lists three. Correctly stated:' },
      { type: 'list', items: [
        'Without a certificate (Article 134(1)(a) and (b)): where the High Court on appeal reversed an acquittal and sentenced the accused to death, or withdrew a case from a subordinate court, tried it and sentenced the accused to death. The Supreme Court (Enlargement of Criminal Appellate Jurisdiction) Act, 1970 extends this to sentences of life imprisonment or imprisonment for ten years or more in those situations.',
        'With a certificate (Article 134(1)(c)): where the High Court certifies under Article 134A that the case is fit for appeal.',
        'By special leave under Article 136, which is a separate, discretionary route rather than a mode under Article 134.'
      ] },
      { type: 'h', text: 'Additional evidence in appeal: Order XLI Rule 27' },
      { type: 'p', text: 'As a rule the parties to an appeal cannot produce additional evidence, oral or documentary. The appellate court may allow it only where:' },
      { type: 'list', items: [
        'the lower court refused to admit evidence that ought to have been admitted;',
        'the party seeking to produce it shows that, despite due diligence, it was not within his knowledge or could not be produced at the trial;',
        'the appellate court itself requires a document to be produced or a witness examined to enable it to pronounce judgment; or',
        'for any other substantial cause.'
      ] },
      { type: 'p', text: 'In every such case the appellate court records its reasons for admitting the evidence.' },
      { type: 'h', text: 'Contents of the appellate judgment: Order XLI Rule 31' },
      { type: 'list', items: [
        'the points for determination;',
        'the decision on them;',
        'the reasons for the decision; and',
        'where the decree appealed from is reversed or varied, the relief to which the appellant is entitled.'
      ] }
    ]
  },
  {
    id: 'drafting-10-t25', title: 'Drafting the memorandum of appeal',
    key: 'A memorandum of appeal has a formal part (court, appeal number, parties with their positions below, particulars of the decree appealed from), the grounds (distinct, concise, not narrative or argumentative, numbered, raising only material errors arising from the pleadings and evidence) and the relief sought; it is signed by the appellant or his counsel, need not be verified, and carries valuation and limitation statements.',
    body: [
      { type: 'p', text: 'A memorandum of appeal is a succinct statement of the grounds on which the appellant proposes to support the appeal. It tells the court which specific grounds will be urged, and tells the respondent to be ready to meet them. It has three parts: the formal part, the grounds of appeal, and the relief sought.' },
      { type: 'h', text: 'Formal part' },
      { type: 'list', items: [
        'The name of the court, then the number and year of the appeal, with a blank for the number, which the court’s officials fill in.',
        'The names and addresses of the parties, appellant first, each with his character in the lower court: “AB (Plaintiff) … Appellant versus CD (Defendant) … Respondent”, or “(Decree-holder)” and “(Judgment-debtor)”.',
        'An introductory statement giving the decree or order appealed from: its number and date, the court that passed it and the presiding officer. For example: “The appellant above named appeals to the Court of ____ from the decree of ____, Civil Judge at ____, in Suit No. ____ passed on ____, and sets forth the following grounds of objection to the decree appealed from.” It may also be written as a heading: “Appeal from the decree of ____ in Suit No. ____ passed on ____.”'
      ] },
      { type: 'h', text: 'Grounds of appeal' },
      { type: 'p', text: 'The grounds are the objections to the decree or order. As a general rule they may raise: any error by the lower court in weighing the evidence; any error in its view of the law; any misapplication of law to the facts; any material irregularity in the trial; any substantial error or defect of procedure; and any defect, error or irregularity in an interlocutory order that affected the decision, whether or not that order was appealable (section 105).' },
      { type: 'p', text: 'This general rule is subject to section 100 (for second appeals) and to two conditions: the error must be material, that is, it must affect the decision; and the objection must arise from the pleadings and evidence in the lower court. A ground taken but not pressed in the first appellate court cannot be revived in second appeal. A defendant may challenge the propriety of ex parte proceedings in an appeal from the decree.' },
      { type: 'h', text: 'Rules for drafting grounds (Order XLI Rule 1(2))' },
      { type: 'list', items: [
        'Write each ground distinctly and specifically.',
        'Write concisely.',
        'Do not frame grounds in a narrative or argumentative form.',
        'State each distinct objection in a separate ground, and number the grounds consecutively.'
      ] },
      { type: 'h', text: 'Relief, signature and filing' },
      { type: 'p', text: 'The Code does not expressly require the relief to be stated, and its absence is not fatal: under section 107 the appellate court may give the appellant whatever relief it thinks proper. But it is established practice to state it. The memorandum may be signed by the appellant or his counsel; if there are several appellants without counsel, all must sign. It need not be verified, although some High Court rules and the module’s specimen include a verification. Under Order XLI Rule 1 it is accompanied by a certified copy of the judgment (and the decree, where the court’s rules require), and in an appeal from a money decree, the court may require the decretal amount to be deposited or secured before granting stay.' },
      { type: 'draft', title: 'Regular first appeal to the High Court', lines: [
        "^IN THE HIGH COURT OF {{State}} AT {{place}}",
        "^CIVIL APPELLATE JURISDICTION",
        "^REGULAR FIRST APPEAL No. {{number}} OF {{year}}",
        "IN THE MATTER OF:",
        "ABC Limited, a company incorporated under the Companies Act, 2013, having its registered office at {{address}} (Plaintiff)",
        ">… Appellant",
        "^Versus",
        "M/s {{name}}, a partnership firm having its principal place of business at {{address}} (Defendant)",
        ">… Respondent",
        "^FIRST APPEAL UNDER SECTION 96 READ WITH ORDER XLI OF THE CODE OF CIVIL PROCEDURE, 1908 AGAINST THE JUDGMENT AND DECREE DATED {{date}} PASSED BY THE LEARNED DISTRICT JUDGE, {{district}}, IN CIVIL SUIT No. {{number}} OF {{year}}",
        "To,",
        "The Hon’ble the Chief Justice and His Companion Justices of the High Court of {{State}}",
        "The appellant most respectfully showeth:",
        "1. [[That the appellant is a company engaged in the business of manufacturing {{product}}, with its registered office at {{address}}.]]",
        "2. [[That the respondent, which sells goods made by the appellant and other manufacturers, agreed in writing to purchase the appellant’s goods. The appellant supplied goods worth ₹{{amount}} over {{period}}. The statement of account is Annexure A-1.]]",
        "3. [[That the respondent paid ₹{{amount}} in all on various dates, as shown in Annexure A-2, and has not paid the balance despite repeated demands and a legal notice dated {{date}}.]]",
        "4. [[That the appellant filed a suit on {{date}} before the learned District Judge for recovery of the balance of ₹{{amount}} with interest at 12% per annum and costs. The respondent filed a written statement and the appellant filed a replication.]]",
        "5. [[That after evidence and arguments, the learned District Judge, by judgment and decree dated {{date}}, dismissed the suit, holding that the evidence did not establish the appellant’s claim. Copies of the judgment and decree are Annexures A-3 and A-4.]]",
        "Aggrieved by the said judgment and decree, the appellant prefers this appeal on the following, among other,",
        "^GROUNDS",
        "~A. Because the judgment and decree under appeal are contrary to the facts and law.",
        "~B. [[Because the learned trial court failed to appreciate the evidence and erred in not holding that the preponderance of probability was in favour of the appellant.]]",
        "~C. [[Because the appellant’s documentary evidence, namely the statement of account and the respondent’s letters admitting the balance, proved the claim, and the respondent led no evidence to rebut it.]]",
        "~D. [[{{further ground}}]]",
        "6. That the appeal is valued for court fee and jurisdiction at ₹{{amount}}, and the requisite court fee is affixed.",
        "7. That the appeal is within the period of limitation, the judgment and decree having been passed on {{date}} and the certified copy obtained on {{date}}.",
        "^PRAYER",
        "The appellant therefore prays that this appeal be allowed, the judgment and decree under appeal be set aside, and the suit be decreed as prayed, with interest and costs throughout.",
        ">APPELLANT",
        ">Through {{name}}, Advocate"
      ] }
    ]
  },
  {
    id: 'drafting-10-t26', title: 'Writs: Articles 32 and 226, and the five writs',
    key: 'The Supreme Court (Art. 32, itself a fundamental right, for fundamental rights only, India-wide) and the High Courts (Art. 226, wider: also legal rights, within their territory, discretionary) issue habeas corpus (unlawful detention), mandamus (performance of a public duty), prohibition (stop an inferior court acting beyond jurisdiction, before decision), certiorari (quash a decision made without or in excess of jurisdiction) and quo warranto (oust a usurper of a public office).',
    body: [
      { type: 'p', text: 'The concept of writs comes from England, where the prerogative writs were issued in the exercise of the royal prerogative, the king being the fountain of justice. Before 1950 only the High Courts of Bombay, Madras and Calcutta could issue them. The Constitution empowers the Supreme Court under Article 32 and every High Court under Article 226. Article 32(3) allows Parliament to empower other courts to issue writs within their local limits, but no such law has been made, so only the Supreme Court and the High Courts issue writs.' },
      { type: 'h', text: 'Article 32 and Article 226 compared' },
      { type: 'list', items: [
        'Nature: the right to move the Supreme Court under Article 32 is itself a fundamental right; Article 226 is a constitutional power of the High Court.',
        'Suspension: the right under Article 32 may be suspended during an emergency by a presidential order under Article 359 (but never for Articles 20 and 21, since the 44th Amendment). Article 226 is not suspended.',
        'Scope: Article 32 is available only for enforcement of fundamental rights. Article 226 extends to fundamental rights and “for any other purpose”, that is, legal rights generally, so its scope is wider.',
        'Territory: the Supreme Court may issue writs throughout India. A High Court issues them within its territory, or where the cause of action arises wholly or partly within it (Article 226(2)).',
        'Discretion: because Article 32 is a fundamental right, the Supreme Court cannot refuse relief merely because another remedy exists, though in practice it often asks petitioners to go to the High Court first. Relief under Article 226 is discretionary.'
      ] },
      { type: 'h', text: 'Habeas corpus' },
      { type: 'p', text: '“Habeas corpus” means “you may have the body”. It is a remedy for a person detained without legal justification: an order to the detaining authority to produce the person before the court, show the ground of detention, and release him if there is no legal justification. The detainee or any person on his behalf may apply. No one may be deprived of personal liberty except in accordance with procedure established by law. Disobedience is punishable as contempt under the Contempt of Courts Act, 1971.' },
      { type: 'h', text: 'Mandamus' },
      { type: 'p', text: '“Mandamus” means “we command”. It directs a person, corporation, inferior court or government authority to do a specified thing pertaining to its office that is in the nature of a public duty, for example where a tribunal declines to exercise jurisdiction it has. The applicant must have a legal right to the performance of a legal duty by the respondent. Mandamus does not issue to compel the exercise of a discretion in a particular way. It is discretionary and may be refused where an alternative remedy exists, except where fundamental rights are infringed.' },
      { type: 'p', text: 'It does not lie against the President or a Governor for the exercise of the powers and duties of their office. The module cites Article 360 for this; the correct provision is Article 361, which grants that personal immunity (Article 360 deals with financial emergency). It does not lie against a purely private person or body, except where the State acts in collusion with it in breaching the Constitution or a statute; but it does lie against a private body performing a public duty (Andi Mukta Sadguru Shree Muktajee Vandas Swami Suvarna Jayanti Mahotsav Smarak Trust v. V.R. Rudani, (1989) 2 SCC 691).' },
      { type: 'h', text: 'Prohibition' },
      { type: 'p', text: 'Prohibition is issued by the Supreme Court or a High Court to an inferior court or tribunal to stop it from usurping a jurisdiction it does not have, or acting in excess of jurisdiction or contrary to natural justice. It lies only against judicial or quasi-judicial authorities, not against an officer with no judicial functions. Where the lack of jurisdiction is patent, it issues as of right. The Supreme Court issues it only where a fundamental right is affected by the jurisdictional defect. It is available while the proceedings are pending, before the final order.' },
      { type: 'h', text: 'Certiorari' },
      { type: 'p', text: 'Certiorari lies where a body with legal authority to determine questions affecting the rights of persons, and a duty to act judicially, acts in excess of its authority. It removes the proceedings to the superior court so that a decision beyond jurisdiction, contrary to natural justice, or vitiated by an error apparent on the face of the record may be quashed. Prohibition prevents; certiorari cures, after the decision.' },
      { type: 'h', text: 'Quo warranto' },
      { type: 'p', text: '“Quo warranto” means “by what authority”. It calls on the holder of an office to show by what authority he holds it, and ousts him if he is a usurper. It issues where the office is public and substantive, created by statute or the Constitution, and the respondent has asserted a claim to it (even before assuming charge). The public has an interest in seeing that no unauthorised person usurps a public office, so any person may apply, whether or not his own right is infringed. It is discretionary.' },
      { type: 'example', text: 'A municipal commissioner refuses to process a completion certificate although every statutory condition is met: mandamus. A tribunal begins hearing a dispute that the statute assigns to another forum: prohibition while the hearing is pending, certiorari if it has already decided. A person is appointed vice-chancellor of a State university without the qualification the statute prescribes: quo warranto, even at the instance of a member of the public.' }
    ]
  },
  {
    id: 'drafting-10-t27', title: 'Drafting a writ petition',
    key: 'A writ petition names the court and jurisdiction, the Article invoked and the writ sought, the parties, and is addressed to the Chief Justice and companion Justices; it sets out the facts, questions of law, grounds, an averment that no other petition has been filed on the same matter, and the prayer, and is filed with a supporting affidavit, annexures, index, synopsis and list of dates, court fee and memo of appearance.',
    body: [
      { type: 'p', text: 'Unlike a plaint, a writ petition must set out the evidence in support of its allegations, because it is decided on affidavits. The facts, the documents relied on as annexures, and the legal grounds must all be in the petition itself. The module’s specimen is a Public Interest Litigation under Article 32; the structure is the same for a petition to a High Court under Article 226, the address being to the Chief Justice of the High Court.' },
      { type: 'draft', title: 'Writ petition under Article 32', lines: [
        "^IN THE SUPREME COURT OF INDIA",
        "^ORIGINAL JURISDICTION",
        "^WRIT PETITION (CIVIL) No. {{number}} OF {{year}}",
        "^(Petition under Article 32 of the Constitution of India for the issue of a writ in the nature of {{mandamus / certiorari / other}})",
        "{{Name and address of petitioner}}",
        ">… Petitioner",
        "^Versus",
        "{{Union of India, through the Secretary, Ministry of ____, and others}}",
        ">… Respondents",
        "To,",
        "The Hon’ble the Chief Justice of India and His Companion Justices of the Supreme Court of India",
        "The humble petition of the petitioner above named",
        "MOST RESPECTFULLY SHOWETH:",
        "1. FACTS OF THE CASE",
        "[[{{facts in numbered sub-paragraphs, with dates and annexure references}}]]",
        "2. QUESTIONS OF LAW",
        "[[{{questions of law arising, for example whether the impugned action violates Articles 14 and 21}}]]",
        "3. GROUNDS",
        "[[{{grounds, each lettered, without prejudice to one another}}]]",
        "4. AVERMENT",
        "That the petitioner has not filed any other petition in any High Court or in this Hon’ble Court on the subject matter of this petition.",
        "^PRAYER",
        "In the above premises, it is prayed that this Hon’ble Court may be pleased to:",
        "~(i) [[issue a writ in the nature of {{writ}} directing the respondents to {{relief}}]];",
        "~(ii) pass such other orders as may be deemed necessary in the facts and circumstances of the case.",
        "AND FOR THIS ACT OF KINDNESS THE PETITIONER SHALL, AS IN DUTY BOUND, EVER PRAY.",
        "Drawn on: {{date}}",
        "Filed on: {{date}}",
        ">Filed by",
        ">{{Name}}",
        ">Advocate-on-Record / Petitioner-in-person"
      ] },
      { type: 'h', text: 'Papers filed with the petition' },
      { type: 'list', items: [
        'An affidavit of the petitioner, duly sworn, in support of the petition.',
        'The annexures referred to in the petition.',
        'Court fee per petitioner as prescribed (none in criminal matters).',
        'An index, in the form below, and a cover page.',
        'Any applications (for interim relief, exemption from filing certified copies), each with its court fee.',
        'A memo of appearance.',
        'If the petitioner appears in person, an application for permission to appear and argue in person.'
      ] },
      { type: 'draft', title: 'Index to the writ petition', lines: [
        "^INDEX",
        "| Sl. No. | Particulars | Pages |",
        "| 1 | Synopsis and list of dates | {{pages}} |",
        "| 2 | Writ petition with affidavit in support | {{pages}} |",
        "| 3 | Annexures P-1 to P-{{n}} | {{pages}} |",
        "| 4 | Application(s), if any | {{pages}} |"
      ] },
      { type: 'h', text: 'Habeas corpus under Article 226' },
      { type: 'p', text: 'The module’s Test Yourself asks for a petition under Article 226 for a writ of habeas corpus. The core paragraphs are below; the heading, address and filing papers follow the pattern above, with the High Court in place of the Supreme Court.' },
      { type: 'draft', title: 'Habeas corpus petition (core paragraphs)', lines: [
        "^IN THE HIGH COURT OF {{State}} AT {{place}}",
        "^CRIMINAL WRIT PETITION (HABEAS CORPUS) No. {{number}} OF {{year}}",
        "{{Name}}, son of {{father’s name}}, resident of {{address}}, on behalf of his brother {{detenu}}",
        ">… Petitioner",
        "^Versus",
        "State of {{State}}, through the Secretary, Home Department, and others",
        ">… Respondents",
        "^PETITION UNDER ARTICLE 226 OF THE CONSTITUTION OF INDIA FOR A WRIT IN THE NATURE OF HABEAS CORPUS",
        "1. [[That the detenu, {{name}}, was taken from his house at {{address}} at about {{time}} on {{date}} by officers of Police Station {{name}}, without any warrant or disclosure of the grounds of arrest.]]",
        "2. [[That the detenu has not been produced before a Magistrate within twenty-four hours, in breach of Article 22(2) of the Constitution, and his whereabouts have not been disclosed to the family despite a representation dated {{date}} to the Superintendent of Police (Annexure P-1).]]",
        "3. [[That the detention is without authority of law and violates Articles 21 and 22 of the Constitution.]]",
        "^PRAYER",
        "~(a) [[issue a writ in the nature of habeas corpus directing the respondents to produce the detenu, {{name}}, before this Hon’ble Court and to set him at liberty forthwith]];",
        "~(b) pass such other order as this Hon’ble Court deems fit.",
        ">Petitioner",
        ">Through {{name}}, Advocate"
      ] }
    ]
  },
  {
    id: 'drafting-10-t28', title: 'Affidavits',
    key: 'An affidavit is a sworn written statement of facts made before an authorised officer; under Order XIX the court may order facts proved by affidavit and call the deponent for cross-examination, and affidavits are confined to facts within the deponent’s own knowledge, except on interlocutory applications where belief may be stated with its grounds; it is in the first person, in numbered paragraphs, fully describes persons and places, and its verification separates knowledge from information.',
    body: [
      { type: 'p', text: 'An affidavit is a sworn statement in writing made under oath, or on affirmation, before an authorised officer. Because it is evidence, and a false one is an offence, it needs great care.' },
      { type: 'h', text: 'Order XIX CPC' },
      { type: 'list', items: [
        'Rule 1: the court may at any time, for sufficient reason, order that any particular fact be proved by affidavit, or that the affidavit of any witness be read at the hearing, on such conditions as it thinks reasonable.',
        'Rule 2: the court may order the deponent to appear for cross-examination.',
        'Rule 3: affidavits are confined to facts the deponent can prove from his own knowledge, except on interlocutory applications, where statements of belief may be admitted if the grounds of belief are stated. The costs of affidavits that unnecessarily set out hearsay, argument or copies of documents are paid by the party filing them.'
      ] },
      { type: 'p', text: 'In the verification, the deponent must specify which portions are sworn from personal knowledge and which on information received and believed to be true; for information, the source must be disclosed.' },
      { type: 'h', text: 'Rules for drawing up an affidavit' },
      { type: 'list', items: [
        'Insert no allegation beyond what is absolutely necessary.',
        'Describe the deponent fully: name, parentage, age, occupation and address.',
        'Draw it in the first person.',
        'Divide it into consecutively numbered paragraphs, each confined as far as possible to a distinct part of the subject.',
        'Describe every person and place referred to correctly and fully, so they can be identified.',
        'Speak of facts within knowledge directly and positively: “I affirm” or “I make oath and say”.',
        'Confine it to matters within the deponent’s knowledge. If another person knows a fact and his affidavit can be obtained, file it. In interlocutory proceedings, facts may be verified on information, using “I am informed by ____” before each such allegation and adding “and I believe it to be true”.',
        'Where facts come from documents, state their source and the deponent’s belief as to their truth.',
        'End with an oath or affirmation: “I swear that this my declaration is true, that it conceals nothing, and that no part of it is false”, or “I solemnly affirm …”.'
      ] },
      { type: 'p', text: 'The module attributes the paragraphing and information rules to Order XIX Rules 5 and 8. The CPC’s own Order XIX has only Rules 1 to 3 for general suits (Rules 4 to 6, on regulating evidence, were added for commercial suits); the more detailed rules on form come from the High Court rules on affidavits, which differ by court and should be checked.' },
      { type: 'h', text: 'Execution and stamp duty' },
      { type: 'list', items: [
        'Alterations must be authenticated by the officer before whom it is sworn.',
        'It is drawn on non-judicial stamp paper as required in the State, and sworn before an oath commissioner, notary public, magistrate or other authorised officer.',
        'Affidavits are chargeable under Article 4 of Schedule I to the Indian Stamp Act, 1899 (or the State Act), but affidavits made to be filed or used in court are exempt; those attract court fee instead.'
      ] },
      { type: 'draft', title: 'Affidavit of a creditor in proof of debt in winding up', lines: [
        "^IN THE HIGH COURT OF {{State}} AT {{place}}",
        "^In the matter of the Companies Act, 2013",
        "^And",
        "^In the matter of the winding up of {{name}} Limited",
        "^AFFIDAVIT OF PROOF OF DEBT",
        "I, AB, aged {{age}} years, son of Shri {{father’s name}}, resident of {{address}}, do hereby solemnly affirm and state as follows:",
        "1. [[That the above-named company was, on {{date}}, the date of the winding-up order, and still is, justly and truly indebted to me in the sum of ₹{{amount}} (Rupees {{amount in words}} only) on account of {{nature of debt}}.]]",
        "2. That in proof of the said debt I annex the documents marked A, B and C.",
        "3. [[That neither I, nor any person by my order or to my knowledge or belief for my use, has received the said sum or any part of it, or any security or satisfaction for it, except {{state any security held and its value}}.]]",
        "4. That this my affidavit is true, it conceals nothing and no part of it is false.",
        "Dated: {{date}}",
        ">AB",
        ">Deponent",
        "^VERIFICATION",
        "I, the deponent above named, verify that the contents of paragraphs 1 to 4 of this affidavit are true to my personal knowledge. Verified at {{place}} on {{date}}.",
        ">AB",
        ">Deponent",
        "[[I, {{name}}, declare from a perusal of the papers produced by the deponent that I am satisfied that he is Shri AB. Solemnly affirmed before me on {{date}} at {{time}} at {{place}} by the deponent.]]",
        ">{{Signature}}",
        ">Oath Commissioner / Notary"
      ] },
      { type: 'p', text: 'Court-supervised winding up under the Companies Act, 2013 now applies to a narrow set of cases; most companies are liquidated under the Insolvency and Bankruptcy Code, 2016, where claims are proved to the liquidator in the forms prescribed by the IBBI (Liquidation Process) Regulations, 2016. The drafting principles are the same.' }
    ]
  },
  {
    id: 'drafting-10-t29', title: 'Indemnity bonds and undertakings',
    key: 'An indemnity (s.124, Contract Act) is a promise to save another from loss caused by the promisor’s conduct or another person’s, and an indemnity bond records it, often for a duplicate share certificate or release of property; an undertaking is a formal promise to act or refrain, and one given to a court binds like an order, its wilful breach being civil contempt.',
    body: [
      { type: 'section', act: 'Indian Contract Act, 1872', sec: '124', name: 'Contract of indemnity defined', text: 'A contract by which one party promises to save the other from loss caused to him by the conduct of the promisor himself, or by the conduct of any other person, is called a contract of indemnity.' },
      { type: 'p', text: 'An indemnity bond is the instrument by which such a promise is recorded: a financial contract giving the indemnified party security that he can claim compensation if the loss occurs. Under section 125 the indemnity-holder, acting within the scope of his authority, may recover all damages he is compelled to pay in a suit concerning the matter, all costs of defending it if he acted prudently or with the indemnifier’s authority, and all sums paid under a compromise not contrary to the indemnifier’s orders. Indemnity bonds are common in mortgage, accounting, legal, IT and insurance practice, and in company secretarial work.' },
      { type: 'p', text: 'A company issuing a duplicate share certificate in place of one lost or destroyed (rule 6 of the Companies (Share Capital and Debentures) Rules, 2014) usually requires the shareholder to give an indemnity bond, so that the company is protected if the original surfaces in the hands of a purchaser. Banks and registrars take similar bonds when releasing deposits to legal heirs without a succession certificate.' },
      { type: 'draft', title: 'Indemnity bond for issue of a duplicate share certificate', lines: [
        "^INDEMNITY BOND",
        "^(On non-judicial stamp paper of the value prescribed in the State)",
        "To,",
        "{{Name of the company}} Limited",
        "{{Registered office address}}",
        "[[I, {{name}}, son of {{father’s name}}, resident of {{address}}, am the registered holder of {{number}} equity shares of ₹{{face value}} each, bearing distinctive numbers {{from}} to {{to}}, comprised in share certificate No. {{number}} (“the original certificate”), under folio No. {{folio}}.]]",
        "[[The original certificate has been lost and is not traceable despite diligent search. I have reported the loss to the police by complaint dated {{date}}, and the company has published a notice of the loss in {{newspapers}}.]]",
        "At my request, the company has agreed to issue a duplicate share certificate in my name, on my executing this bond.",
        "In consideration of the company issuing the duplicate certificate, I hereby undertake and agree:",
        "~1. to indemnify and keep indemnified the company, its directors and officers against all claims, demands, losses, costs and expenses that may arise by reason of the issue of the duplicate certificate, or of any person claiming under the original certificate;",
        "~2. that I have not sold, pledged, transferred or otherwise dealt with the shares or the original certificate;",
        "~3. to return the original certificate to the company for cancellation immediately if it is found; and",
        "~4. that this bond shall bind my heirs, executors and administrators.",
        "Executed at {{place}} on {{date}}.",
        ">{{Signature}}",
        ">({{Name}})",
        "Witnesses:",
        "1. {{Name, address and signature}}",
        "2. {{Name, address and signature}}"
      ] },
      { type: 'h', text: 'Undertakings' },
      { type: 'p', text: 'An undertaking is a promise to do or not to do something on the happening or non-happening of an event. It is a formal promise or pledge. If given to a court, it is also a promise to the court to act in a particular way, and the court acts on it as it would on an order. Wilful breach of an undertaking given to a court is civil contempt under section 2(b) of the Contempt of Courts Act, 1971.' },
      { type: 'draft', title: 'Undertaking to the court', lines: [
        "^IN THE COURT OF {{court}}",
        "^{{Case title and number}}",
        "^UNDERTAKING",
        "[[I, {{name}}, the defendant in the above suit, hereby undertake to this Hon’ble Court that, until the disposal of the suit, I shall not sell, alienate, encumber or part with possession of the property described in the Schedule to the plaint.]]",
        "I understand that this undertaking is given to the Court, that the Court is acting on it, and that its breach will render me liable to proceedings for contempt of Court.",
        "Place: {{place}}",
        "Date: {{date}}",
        ">{{Signature}}",
        ">Defendant"
      ] }
    ]
  },
  {
    id: 'drafting-10-t30', title: 'The affidavit in evidence',
    key: 'Evidence must keep strictly to the pleadings (Habib Khan v. Valasula Devi); the affidavit in evidence comes from the person who handled the transaction, proves each pleaded fact with documents, never restates law, uses experts for technical questions, may bring other witnesses with leave, and is tendered with originals, since photocopies alone are not proof; the burden-of-proof rules are now in the Bharatiya Sakshya Adhiniyam, 2023.',
    body: [
      { type: 'p', text: 'In civil suits, the examination-in-chief of a witness is now given by affidavit (Order XVIII Rule 4), and before many tribunals and forums the whole of a party’s evidence is led that way. Before drafting, the provisions on burden of proof must be studied: the module cites sections 101, 102, 103, 106, 109, 110 and 111 of the Indian Evidence Act, 1872. Since 1 July 2024 that Act has been replaced by the Bharatiya Sakshya Adhiniyam, 2023, where these rules are in sections 104, 105, 106, 109, 112, 113 and 114.' },
      { type: 'caselaw', text: 'Habib Khan v. Valasula Devi, AIR 1997 AP 52: evidence must be tailored strictly to the pleadings; no evidence can be looked into on a matter for which there is no specific pleading.', ref: 'cl-09' },
      { type: 'h', text: 'Points to keep in mind' },
      { type: 'list', items: [
        'The best evidence is that of the person personally involved in the transaction. If he is not available, the person who took his place deposes.',
        'If the party himself executed the contract, he should file the affidavit in evidence.',
        'Reproduce the factual allegations, grounds or charges, supported by documentary evidence. Do not restate the law: settled law need not be proved by any party, and each side may rely on it in argument (section 5 of the Evidence Act; now section 3 of the Sakshya Adhiniyam, which confines evidence to facts in issue and relevant facts).',
        'For engineering, medical, technical, scientific or other complex questions, file the evidence of an expert by his affidavit; he may have to appear for cross-examination (for example a handwriting or fingerprint expert).',
        'Besides proving its own points, a party should, where possible, file documents, papers, books or registers that demolish the opponent’s case.',
        'A party may call an outside witness, other than an expert, if the facts warrant and the court or tribunal permits.',
        'When tendering the affidavit, bring the originals of the documents relied on, or their carbon copies. A photocopy alone, without the original or a proper foundation for secondary evidence, cannot be relied on.'
      ] },
      { type: 'h', text: 'What evidence is' },
      { type: 'p', text: 'Section 3 of the Evidence Act (now section 2(1)(e) of the Sakshya Adhiniyam) defines evidence as all statements the court permits or requires witnesses to make before it on matters of fact under inquiry (oral evidence), and all documents, including electronic records, produced for its inspection (documentary evidence).' },
      { type: 'draft', title: 'Affidavit by way of examination-in-chief (opening)', lines: [
        "^IN THE COURT OF {{court}}",
        "^{{Case title and number}}",
        "^AFFIDAVIT OF PW-1 BY WAY OF EXAMINATION-IN-CHIEF UNDER ORDER XVIII RULE 4 CPC",
        "I, {{name}}, son of {{father’s name}}, aged {{age}} years, {{designation}} of the plaintiff company, resident of {{address}}, do hereby solemnly affirm and state as under:",
        "1. [[That I am the {{designation}} of the plaintiff and was personally in charge of the supplies to the defendant from {{date}} to {{date}}. I am authorised by the board resolution dated {{date}}, the certified copy of which is Exhibit PW-1/1, and I am competent to depose.]]",
        "2. [[That the plaintiff supplied the goods under invoices Nos. {{numbers}}, the originals of which are Exhibits PW-1/2 to PW-1/{{n}}, and the defendant’s representative signed the delivery challans, Exhibits PW-1/{{n}} to PW-1/{{m}}, in my presence.]]",
        "3. [[That the defendant admitted the balance of ₹{{amount}} in its letter dated {{date}}, Exhibit PW-1/{{x}}, signed by its accounts manager, whose signature I identify.]]",
        ">DEPONENT",
        "^VERIFICATION",
        "Verified at {{place}} on {{date}} that the contents of paragraphs 1 to {{n}} are true to my knowledge and based on the records of the plaintiff maintained in the ordinary course of business, and nothing material has been concealed.",
        ">DEPONENT"
      ] }
    ]
  },
  {
    id: 'drafting-10-t31', title: 'Arguments: preliminary submissions, merits and legal pleas',
    key: 'Preliminary submissions set out the true facts the opponent suppressed and the legal objections that defeat the claim at the threshold (limitation, jurisdiction, bar of statute, non-registration under section 17 Registration Act); arguments on merits point to the pleadings and evidence, the opponent’s contradictions and admissions in cross-examination, and the gaps in his proof.',
    body: [
      { type: 'h', text: 'Preliminary submissions' },
      { type: 'p', text: 'Preliminary submissions are confined mainly to the true facts on the issue that the other side has suppressed or not disclosed in its pleadings, together with the legal provisions and objections that show the relief claimed by the opponent cannot be granted, or that the relief claimed by one’s own client should ordinarily be allowed. Before writing them, the lawyer or authorised representative must master the provisions and their interpretation in the leading judgments, so that the submissions are accepted. If the opponent’s claim is clearly barred by limitation, the objection belongs in the preliminary submissions, supported by the law and case law on the point.' },
      { type: 'h', text: 'Arguments on merits' },
      { type: 'p', text: 'Arguments on the facts pleaded by the parties are arguments on merits. The advocate points to the pleadings and to the oral and documentary evidence supporting them, and brings out every contradiction between the opponent’s pleadings and his evidence.' },
      { type: 'list', items: [
        'Where an agreement or contract of service is pleaded but there is no oral or documentary evidence of it, point out that the opponent has failed to prove that it exists or was ever executed.',
        'Where a notice is alleged to have been served before the case but no postal or courier receipt is on record, point out that service has not been proved.',
        'Highlight the facts and contradictions extracted from the opponent or his witnesses in cross-examination on the factual issues.'
      ] },
      { type: 'h', text: 'Legal pleas and written submissions' },
      { type: 'p', text: 'Legal pleas are taken under the heading “Preliminary submissions/objections”, and must be clear and directly applicable to the issues. For example, where an unregistered agreement forms the basis of a claim and the agreement is compulsorily registrable under section 17 of the Registration Act, 1908, plead that, being unregistered, it cannot be received as evidence of the transaction affecting the property (section 49), although the proviso to section 49 allows it to be used in a suit for specific performance or as evidence of a collateral transaction. Every legal objection that goes to the root of the controversy should be taken. Typical ones:' },
      { type: 'list', items: [
        'the suit is not maintainable for want of statutory notice (for example under section 80 CPC);',
        'the plaint discloses no cause of action;',
        'the plaintiff has no right to sue;',
        'the suit is barred by res judicata;',
        'the suit is barred by waiver, estoppel or acquiescence;',
        'the suit is barred by a special enactment;',
        'the court has no jurisdiction;',
        'the suit is barred by limitation;',
        'the suit is premature.'
      ] },
      { type: 'p', text: 'Some of these are known as special defences. In a suit on a contract, the defendant may admit the contract but avoid its effect by pleading performance, fraud, release, limitation and the like. Under Order XVIII Rule 2(3A), a party may also file written arguments, before concluding oral arguments, with the court’s leave; they should be concise, with headings, and copies given to the other side.' },
      { type: 'casestudy', text: 'A tenant’s case on payment that was never pleaded: the written statement denied arrears in one line, and at the trial the tenant produced bank transfer receipts to the landlord’s son. The receipts were excluded because payment to an agent was nowhere pleaded.', ref: 'cs-01' }
    ]
  },
  {
    id: 'drafting-10-t32', title: 'Affidavits, notaries and admissions in pleadings',
    key: 'An affidavit is attested by a notary or oath commissioner (not a CA, CS or CMA), who certifies the deponent’s identity and records the act; admissions may be made by notice (O.XII r.1), documents called on to be admitted within the time allowed, at the cost of a party that refuses (r.2), and judgment may be given on admissions, but only where they are clear, unambiguous and categorical (r.6; Karan Kapoor v. Madhuri Kumar).',
    body: [
      { type: 'h', text: 'Witnesses and attestation' },
      { type: 'p', text: '“Witness” in relation to pleadings is not defined in the CPC; in practice it refers to the affidavit and the notarised document. “Affidavit” is not defined either, but means a written declaration of facts sworn before a person authorised to administer oaths. Order XIX deals with affidavits. It must contain only facts, not conclusions. The person who makes and signs it is the deponent, who swears that its contents are true and correct to his knowledge and that nothing material has been concealed. It must be paragraphed and numbered.' },
      { type: 'p', text: 'An affidavit is attested by a notary or an oath commissioner appointed by the court. The module notes that under the CPC an affidavit should not be attested by a chartered accountant, company secretary or cost accountant; their certification has no place in swearing. The duty of the notary or oath commissioner is to ensure that the deponent’s signature is not forged. Notarisation certifies the genuineness and due execution of a document, to prevent fraud. A notary public is appointed by the Central or State Government under the Notaries Act, 1952, and may administer oaths and take affidavits. A notarised document is complete when the notary signs it and affixes his seal, registration number and date, and enters the act in his register. He is an impartial witness who verifies that the parties signed knowingly and willingly.' },
      { type: 'h', text: 'Admissions' },
      { type: 'p', text: 'The CPC does not use the phrase “improper admissions”, but admission is defined in the law of evidence: a statement, oral, documentary or electronic, made by a party, which suggests an inference about a fact in issue or a relevant fact. Order XII governs admissions in a suit.' },
      { type: 'list', items: [
        'Rule 1: a party may, by notice in writing, admit the truth of the whole or any part of the other party’s case.',
        'Rule 2: a party may by notice call on the other to admit any document, within seven days of service (as the module states). If the other party refuses or neglects, it bears the costs of proving the document, whatever the result of the suit, unless the court directs otherwise.',
        'Rule 2A: a document is deemed admitted if not denied specifically or by necessary implication, or stated not to be admitted, in the pleading or in reply to the notice; the exception is a person under disability. The court may still require it to be proved.',
        'Rule 3A: the court may of its own motion call on any party to admit any document and record the admission, denial or refusal.',
        'Rule 4: a party may call on the other to admit facts. By the proviso, an admission made on such a notice is for the purposes of that suit only and cannot be used against the party in any other proceeding.',
        'Rule 6: where admissions of fact have been made, in the pleadings or otherwise, orally or in writing, the court may at any stage, on application or of its own motion, give such judgment as it thinks fit on those admissions. The rule is enabling and discretionary, not mandatory.'
      ] },
      { type: 'caselaw', text: 'Karan Kapoor v. Madhuri Kumar (Supreme Court, 2022): the power under Order XII Rule 6 is to be exercised only where the admission is clear, unambiguous and categorical; as the admissions relied on were not, the decree on admissions was set aside.', ref: 'cl-10' }
    ]
  },
  {
    id: 'drafting-10-t33', title: 'Rejection of plaint: Order VII Rule 11',
    key: 'A plaint is rejected if it discloses no cause of action, is undervalued or insufficiently stamped and not corrected within the time allowed, is barred by any law on its own statements, is not filed in duplicate, or fails to comply with Order VII Rule 9; the court looks only at the plaint and its documents, may act at any stage, and the rejection is a decree that does not bar a fresh plaint.',
    body: [
      { type: 'p', text: 'When a plaint is presented, the court’s first duty is to examine it and decide whether it should be admitted, returned for presentation to the proper court (Order VII Rule 10), or rejected. Order VII Rule 11 sets out when a plaint shall be rejected.' },
      { type: 'section', act: 'Code of Civil Procedure, 1908', sec: 'O.VII r.11', name: 'Rejection of plaint', text: 'The plaint shall be rejected in the following cases: (a) where it does not disclose a cause of action; (b) where the relief claimed is undervalued, and the plaintiff, on being required by the Court to correct the valuation within a time to be fixed by the Court, fails to do so; (c) where the relief claimed is properly valued but the plaint is written upon paper insufficiently stamped, and the plaintiff, on being required by the Court to supply the requisite stamp-paper within a time to be fixed by the Court, fails to do so; (d) where the suit appears from the statement in the plaint to be barred by any law; (e) where it is not filed in duplicate; (f) where the plaintiff fails to comply with the provisions of rule 9.' },
      { type: 'p', text: 'The module’s list states the grounds loosely (“where relief claimed is undervalued”, “where plaint is insufficiently stamped”, “non-compliance with statutory provisions”). As the text shows, undervaluation and insufficient stamping lead to rejection only if the plaintiff fails to correct them within the time the court fixes, and ground (f) refers to Rule 9, which requires copies of the plaint and the process fee for service on the defendants.' },
      { type: 'h', text: 'How the court applies it' },
      { type: 'list', items: [
        'Only the averments in the plaint, read with the documents filed with it, are considered; the defence in the written statement is irrelevant at this stage (Saleem Bhai v. State of Maharashtra, (2003) 1 SCC 557).',
        'The power may be exercised at any stage of the suit, before or after the written statement is filed.',
        'The power is drastic, so the conditions must be strictly satisfied. A clever drafting that creates an illusion of a cause of action can be nipped in the bud, but where the plaint discloses a triable issue, it cannot be rejected.',
        'The grounds are not exhaustive. A plaint signed by a person not authorised by the plaintiff, where the defect is not cured within the time granted, may be rejected; so may a vexatious and meritless plaint that discloses no clear right to sue.',
        'Rejection of a plaint is deemed a decree (section 2(2)) and is appealable. Under Order VII Rule 13, it does not by itself bar the plaintiff from presenting a fresh plaint on the same cause of action.'
      ] },
      { type: 'example', text: 'A plaint filed in 2026 seeks to set aside a sale deed of 2009, pleading that the plaintiff knew of it all along but “was busy”. On its own statements the suit is barred by the three-year limitation in Article 59 of the Limitation Act, so it may be rejected under clause (d). Had the plaint pleaded that the plaintiff first learned of the deed in 2025, the question of knowledge would be a triable issue, and the plaint could not be rejected at the threshold.' }
    ]
  },
  {
    id: 'drafting-10-t34', title: 'Legal notice and the reply to it',
    key: 'A legal notice formally tells the opponent of the grievance and the intended proceedings, giving a chance to settle; it names the parties, states the facts, the demand and a time to comply, is on plain paper or the lawyer’s letterhead, signed by lawyer and sender and sent by registered post or courier with proof; the reply cites the notice, takes preliminary objections and answers paragraph by paragraph, like a written statement.',
    body: [
      { type: 'p', text: 'A legal notice is a formal communication to a person or entity, informing it that the sender intends to take legal proceedings if the demand in the notice is not met. It gives the other side a chance to reconsider its position and make amends or restitution without going to court. Many disputes settle at this stage, by negotiation, mediation or arbitration, and the notice is both a warning and a fair chance for an amicable settlement. For some proceedings a notice is mandatory (section 80 CPC; section 138 of the Negotiable Instruments Act, 1881; section 106 TPA); for others it is good practice.' },
      { type: 'h', text: 'Contents' },
      { type: 'list', items: [
        'Names and addresses of the parties.',
        'The facts and the grievance.',
        'The demand: compensation, performance or other relief.',
        'Signature.'
      ] },
      { type: 'h', text: 'Procedure' },
      { type: 'list', items: [
        'Address it to the person against whom the grievance arises.',
        'Send it on plain paper or on the lawyer’s letterhead.',
        'State clearly the period within which the addressee must comply or respond. The module suggests 30 to 60 days; where a statute fixes the period (fifteen days to pay under section 138, two months under section 80 CPC), follow it.',
        'Have it signed by the lawyer and, preferably, the sender.',
        'Send it by registered post or courier, and keep the acknowledgement or tracking proof; service may have to be proved later.'
      ] },
      { type: 'h', text: 'Replying to a legal notice' },
      { type: 'p', text: 'A reply combines the techniques of a written statement and a notice. It opens with the particulars of the notice received (date, and on whose behalf it was sent), may state that its claims are false, then takes preliminary objections (for example limitation, want of privity, an arbitration clause), and then replies on merits, paragraph by paragraph, whether or not under that heading. Any point not denied in the reply may be used later as an implied admission, so every incorrect averment should be specifically denied, as in a written statement.' },
      { type: 'draft', title: 'Legal notice by a vendor calling on the purchaser to complete a sale', lines: [
        "^{{Advocate’s name}}",
        "^{{Address}} · {{Telephone}} · {{E-mail}}",
        "Ref. No. {{reference}}",
        ">Dated: {{date}}",
        ">Registered Post A.D.",
        "To,",
        "{{Name and address of purchaser}}",
        "Subject: Legal notice",
        "Dear Sir/Madam,",
        "Under instructions from and on behalf of my client, {{name}}, resident of {{address}}, I serve you with the following legal notice:",
        "~i. [[That my client entered into an agreement of sale dated {{date}} with you for the sale of house No. {{number}}, situated at {{address}}, for a consideration of ₹{{amount}}, of which you paid ₹{{amount}} as earnest money.]]",
        "~ii. [[That under clause {{number}} of the agreement, the transaction was to be completed within {{period}} from the date of the agreement, that is, by {{date}}.]]",
        "~iii. [[That my client was and remains ready and willing to execute the sale deed in your favour, or in favour of your nominee, on the terms of the agreement, but the sale could not be completed because you have failed to pay the balance consideration of ₹{{amount}}.]]",
        "[[I therefore call upon you to pay the balance consideration and have the sale deed executed by my client on or before {{date}}, failing which the agreement shall stand cancelled and the earnest money paid by you shall stand forfeited.]]",
        "This notice is without prejudice to my client’s right to recover all costs, damages, losses and expenses incurred by reason of your default.",
        "A copy of this notice is retained in my office for record and further action.",
        ">Yours faithfully,",
        ">({{Name}})",
        ">Advocate"
      ] },
      { type: 'example', text: 'Forfeiture of earnest money is permissible where it is a genuine earnest for the performance of the contract; but if the sum is large and in substance a penalty, section 74 of the Contract Act applies and only reasonable compensation may be retained (Satish Batra v. Sudhir Rawal, (2013) 1 SCC 345 explains the line). A careful notice therefore speaks of “earnest money”, as in the agreement, and reserves the right to claim damages.' }
    ]
  }
];
LEARN.drafting['drafting-10'].cases = {
  'cl-01': { title: 'Om Prabha Jain v. Abnash Chand Jain', citation: 'AIR 1968 SC 1083', text: 'The case arose from an election petition in which the election of the returned candidate was challenged on allegations of corrupt practices. The question that concerns pleading was whether the court could act on evidence led on matters that had not been pleaded in the petition.\n\nThe Supreme Court held that the case must be decided on the allegations made in the pleadings. Evidence on a matter not pleaded cannot be looked into, and a finding resting on such evidence cannot stand. Election petitions demand full particulars of every corrupt practice, but the principle is general.\n\nPrinciple: no pleading, no evidence. A party cannot lead evidence on a case it has not pleaded, and the court cannot decide on it.\n\nDrafting lesson: everything a client may need to prove at the trial must be in the pleading. A point left out of the written statement cannot be brought in through the affidavit in evidence.' },
  'cl-02': { title: 'Sethani v. Bhana', citation: 'AIR 1993 SC 956', text: 'An old, illiterate and blind tribal woman executed a sale deed of her land in favour of a relative with whom she was living until her death and on whom she depended. The deed was later challenged.\n\nThe Supreme Court held that in such circumstances it was for the relative, who stood in a position to dominate her will and who took the benefit, to prove that the sale deed was executed without undue influence. The burden did not lie on those challenging it.\n\nPrinciple: where the law casts the burden on the other side, or raises a presumption in a party’s favour, that party need not plead or prove the point in advance (Order VI Rule 13).\n\nDrafting lesson: do not plead what the law presumes in your client’s favour. But plead the facts that raise the presumption: here, the age, illiteracy, blindness and dependence of the executant.' },
  'cl-03': { title: 'Ratti Lal v. Raghu', citation: 'AIR 1954 VP 53', text: 'The court considered the familiar difficulty in the third fundamental rule of pleading: evidence also consists of facts, so how is a material fact to be distinguished from the evidence of it?\n\nThe court answered that material facts are those which a plaintiff must allege in order to show a right to sue, or which a defendant must allege in order to constitute his defence. These are the facta probanda, the facts to be proved, and they are stated in the pleading. The facts by means of which they are proved are the facta probantia, and they are not stated.\n\nPrinciple: plead facta probanda, not facta probantia.\n\nDrafting lesson: ask of each sentence, “Is this a fact my client must prove to win, or is it how my client will prove it?” Only the first belongs in the plaint.' },
  'cl-04': { title: 'Rashtriya Ispat Nigam Ltd. v. Verma Transport Co.', citation: 'AIR 2006 SC 2800', text: 'A suit was filed, and the plaintiff applied for an interim injunction. The defendant opposed the injunction application and later applied under section 8 of the Arbitration and Conciliation Act, 1996 for reference of the dispute to arbitration. The question was whether, by opposing the interlocutory application, the defendant had already made its “first statement on the substance of the dispute” and so lost the right to seek reference.\n\nThe Supreme Court, relying on Vareed Jacob v. Sosamma Geevarghese, AIR 2004 SC 3992, explained the difference between incidental proceedings, which arise out of the main proceeding, and supplemental proceedings under section 94 CPC, taken to prevent the ends of justice being defeated. Replying to an injunction application in such a proceeding is not a statement on the substance of the dispute, and the right to seek arbitration survived.\n\nPrinciple: interlocutory proceedings are distinct from the main controversy; what is said in them does not settle the merits.\n\nDrafting lesson: in a reply to an interlocutory application, expressly reserve the client’s objections (such as the arbitration clause) so that no waiver can be argued.' },
  'cl-05': { title: 'United Bank of India v. Naresh Kumar', citation: 'AIR 1997 SC 2', text: 'A bank sued to recover money. The plaint was signed and verified by a bank officer, but at the trial the bank did not prove a specific authorisation in his favour, and the courts below dismissed the suit on that ground.\n\nThe Supreme Court held that under Order XXIX Rule 1 a pleading of a corporation may be signed and verified by its secretary, a director or other principal officer able to depose to the facts. Even apart from that, a corporation can ratify the act of an officer who signed without express authority, and ratification may be inferred from the circumstances, such as the corporation pursuing the suit through its officers. Procedural rules are handmaids of justice; a substantive claim should not be defeated on a technicality.\n\nPrinciple: a pleading signed by an officer whose authority is not proved is not a nullity; it can be ratified.\n\nDrafting lesson: still file a board resolution with every pleading of a company, so that the question never arises.' },
  'cl-06': { title: 'Afsar Shaikh v. Soleman Bibi', citation: 'AIR 1976 SC 163', text: 'A transaction was challenged as having been procured by undue influence and fraud. The pleadings contained only general allegations to that effect.\n\nThe Supreme Court held that general allegations of fraud or undue influence, however strong the language, are insufficient to amount to an averment of which the court ought to take notice. The party must plead with particulars that the other person was in a position to dominate the executant’s will, and that he used that position to obtain an unfair advantage. Undue influence and fraud are distinct and must be pleaded separately (Order VI Rule 4).\n\nPrinciple: fraud, undue influence, misrepresentation and coercion must be pleaded with full particulars.\n\nDrafting lesson: state who dominated whom, how (relationship, dependence, confidence), and what unfair advantage resulted.' },
  'cl-07': { title: 'Syed Yousuf Ali v. Mohd. Yousuf', citation: '2016 (3) ALD 235', text: 'The question was whether a court could grant relief on a memo filed by a party.\n\nThe High Court held that a memo is filed only to bring a fact to the court’s notice. No relief can be sought in a memo, and notice to the other side is not required. Relief can be sought only by a petition, on which notice must ordinarily issue and a speaking order be passed. No order is to be passed on a memo.\n\nPrinciple: relief requires a petition, not a memo.\n\nDrafting lesson: if the client wants the court to do anything, file a petition under the relevant provision, with notice to the other side, even if the point seems formal.' },
  'cl-08': { title: 'Gujarat Agro Industries Co. Ltd. v. Municipal Corporation of the City of Ahmedabad', citation: '(1999) 4 SCC 468', text: 'The municipal law under which property tax was assessed allowed an appeal against the assessment only if the amount of the disputed tax was deposited. The assessee challenged the condition as arbitrary and violative of Article 14.\n\nThe Supreme Court held that the right of appeal is a creature of statute. When the legislature gives a right of appeal, it may also impose conditions on its exercise, such as a pre-deposit, and such a condition is not violative of Article 14. The appellate authority’s power to waive or reduce the deposit in a fit case was relevant.\n\nPrinciple: an appeal lies only if a statute provides it, and on the conditions the statute imposes.\n\nDrafting lesson: before filing an appeal, check the provision creating it for limitation, pre-deposit and the form required, and plead compliance in the memorandum.' },
  'cl-09': { title: 'Habib Khan v. Valasula Devi', citation: 'AIR 1997 AP 52', text: 'The question was whether the court could act on evidence that went beyond what the party had pleaded.\n\nThe High Court held that evidence must be tailored strictly according to the pleadings. In the absence of a specific pleading, no extraneous evidence can be looked into.\n\nPrinciple: the affidavit in evidence must stay within the pleadings.\n\nDrafting lesson: draft the affidavit in evidence with the pleadings open, proving each pleaded fact and nothing else; if a new fact emerges, amend the pleading first.' },
  'cl-10': { title: 'Karan Kapoor v. Madhuri Kumar', citation: 'Supreme Court, 2022', text: 'The trial court decreed a suit under Order XII Rule 6 CPC on the basis of what it treated as admissions by the defendant.\n\nThe Supreme Court held that the power to pass judgment on admissions is discretionary and is to be exercised only where the admission of facts or documents is clear, unambiguous and categorical. The statements relied on were neither clear nor categorical, so the judgment on admissions was set aside and the suit was left to be decided on evidence.\n\nPrinciple: judgment on admissions is a short cut that is available only on unequivocal admissions.\n\nDrafting lesson: when drafting a written statement, avoid loose or qualified statements that can be read as admissions; when seeking judgment on admissions, quote the exact admission.' },
  'cs-01': { title: 'A defence lost for want of pleading', citation: 'Case study', text: 'A landlord sued a monthly tenant for ejectment and arrears of rent for eleven months. The tenant’s written statement said only: “Paragraph 3 of the plaint is wrong and denied. No rent is due.” At the trial, the tenant produced bank transfer receipts showing payments to the landlord’s son, and claimed the son was the landlord’s agent for collecting rent.\n\nThe landlord objected that payment to an agent was never pleaded. The court upheld the objection: payment to a third person is a special defence (confession and avoidance) and had to be pleaded with particulars: who the agent was, his authority, and the dates and amounts paid. Evidence on an unpleaded defence could not be looked into. The tenant’s application to amend after the trial had begun failed the due-diligence proviso to Order VI Rule 17, because he had the receipts all along.\n\nWhat the reply should have said: an additional plea that the defendant paid rent for named months by bank transfers on stated dates to Shri X, the plaintiff’s son, who had collected rent on the plaintiff’s behalf since a stated date, with the receipts filed under Order VIII Rule 1A, and a specific denial that the amounts claimed were due.\n\nLesson: a bare denial preserves only a denial. Every affirmative defence must be pleaded, with particulars, in the first written statement.' }
};
