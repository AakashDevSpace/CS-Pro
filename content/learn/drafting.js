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
