import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Security Reviews, Compliance & Procurement`,summary:`What enterprise security teams ask before they let your software in: questionnaires such as SIG and CAIQ, SOC 2 Type I vs II, ISO 27001, HIPAA BAAs, GDPR DPAs, data residency, pen tests, AI-specific concerns about training and retention, and how a forward deployed engineer gets a deal through review faster with a review-ready architecture document.`,level:`Intermediate`,tags:[`forward deployed`,`security review`,`procurement`,`SOC 2`,`ISO 27001`,`HIPAA`,`GDPR`,`DPA`,`SIG`,`CAIQ`,`data residency`,`pen test`,`subprocessors`,`AI governance`],order:7};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Before an enterprise lets your software touch its data, its `,t.jsx(n.strong,{children:`security, privacy, legal and procurement`}),` teams review you. They send a `,t.jsx(n.strong,{children:`questionnaire`}),` (often SIG- or CAIQ-style, or their own), ask for `,t.jsx(n.strong,{children:`evidence`}),` (SOC 2 Type II report, ISO 27001 certificate, pen test summary), negotiate contracts (`,t.jsx(n.strong,{children:`DPA`}),`, `,t.jsx(n.strong,{children:`BAA`}),` for health data, security addendum) and review an `,t.jsx(n.strong,{children:`architecture diagram`}),` showing where data flows. For AI products they add new questions: `,t.jsx(n.strong,{children:`is our data used for training, how long is it retained, which model providers see it`}),`. A forward deployed engineer (FDE) shortens this from months to weeks by answering technical questions precisely, producing a `,t.jsx(n.strong,{children:`review-ready architecture document`}),` early, and designing deployments that make the hard questions easy.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security review`}),` (vendor risk assessment, third-party risk management, TPRM): the customer's process for deciding whether a vendor's controls are good enough for the data and access the vendor will get.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security questionnaire`}),`: a structured list of control questions, from 50 to several hundred, covering policies, access control, encryption, incident response, business continuity, subprocessors and more.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance attestation or certification`}),`: an independent auditor's statement that your controls meet a framework (SOC 2 report, ISO 27001 certificate). It lets the customer rely on a third party instead of auditing you themselves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Procurement`}),`: the commercial and legal process (vendor onboarding, master services agreement, order form, data processing agreement) that runs alongside the security review. The deal is not signed until both finish.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Subprocessor`}),`: a third party that processes the customer's personal data on your behalf, such as your cloud provider, logging vendor or LLM API provider.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This page is about the vendor side. For the underlying regulations see `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy and Compliance`}),`; for an introduction to the role see `,t.jsx(n.a,{href:`#/forward-deployed/what-is-fde`,children:`What is a Forward Deployed Engineer`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security review is often the longest step in an enterprise deal.`}),` Pilots that worked in a sandbox stall for a quarter waiting for approval to touch real data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The answers become contract terms.`}),` What you write in a questionnaire can be attached to the contract or referenced in it. A careless "yes" is a commitment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It shapes the architecture.`}),` "Customer data must stay in the EU" or "no data may leave our VPC" decides between SaaS, single-tenant and customer-hosted deployments (see `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Deploying into Customer Environments`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI raises the bar.`}),` Reviewers who approved ordinary SaaS for years now ask about model training, prompt retention, model providers and output risks, and many have new AI governance committees.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FDEs are the technical voice.`}),` Sales owns the relationship and legal owns the contract, but the person who can explain exactly how a request flows through the system is usually the engineer.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`who-reviews-you-and-what-they-care-about`,children:`Who reviews you and what they care about`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Reviewer`}),t.jsx(n.th,{children:`Main worry`}),t.jsx(n.th,{children:`Typical asks`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Information security`}),t.jsx(n.td,{children:`Breach, unauthorised access, weak controls`}),t.jsx(n.td,{children:`Questionnaire, SOC 2 or ISO report, pen test summary, architecture diagram, SSO and MFA support`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Privacy or data protection officer`}),t.jsx(n.td,{children:`Lawful processing of personal data`}),t.jsx(n.td,{children:`DPA, subprocessor list, data residency, retention and deletion, DPIA input`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Legal`}),t.jsx(n.td,{children:`Liability and contractual exposure`}),t.jsx(n.td,{children:`MSA terms, limitation of liability, indemnities, breach notification clauses, IP ownership of outputs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Procurement`}),t.jsx(n.td,{children:`Vendor viability and process`}),t.jsx(n.td,{children:`Vendor onboarding forms, insurance certificates, financials, pricing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Architecture or platform team`}),t.jsx(n.td,{children:`Fit with their environment`}),t.jsx(n.td,{children:`Network requirements, deployment model, identity integration, logging export`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AI governance or risk committee`}),t.jsx(n.td,{children:`Model risk, bias, misuse, regulation`}),t.jsx(n.td,{children:`Model cards, evaluation results, human oversight design, use-case risk classification`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business continuity`}),t.jsx(n.td,{children:`Vendor outage impact`}),t.jsx(n.td,{children:`RTO and RPO, backups, DR tests, status page, SLAs`})]})]})]}),`
`,t.jsx(n.h2,{id:`how-a-review-runs`,children:`How a review runs`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical enterprise vendor review, with parallel tracks
flowchart LR
  START(["Champion wants to buy"]) --> INTAKE["Vendor intake form"]
  INTAKE --> TIER["Risk tiering"]
  TIER --> SEC["Security questionnaire"]
  TIER --> PRIV["Privacy review and DPA"]
  TIER --> AIGOV["AI governance review"]
  TIER --> LEGAL["MSA and security addendum"]
  SEC --> EVID["Evidence: SOC 2, pen test, diagrams"]
  EVID --> FIND["Findings and follow-up questions"]
  FIND --> REM["Remediation plan or exceptions"]
  PRIV --> APPROVE
  AIGOV --> APPROVE
  REM --> APPROVE["Risk acceptance"]
  LEGAL --> APPROVE
  APPROVE --> PO(["Purchase order and access"])
`})}),`
`,t.jsx(n.h3,{id:`risk-tiering-decides-how-deep-it-goes`,children:`Risk tiering decides how deep it goes`}),`
`,t.jsxs(n.p,{children:[`Most enterprises tier vendors at intake by `,t.jsx(n.strong,{children:`data sensitivity`}),` (public, internal, confidential, regulated such as PHI or card data), `,t.jsx(n.strong,{children:`access`}),` (read-only, write, network access into their environment, admin) and `,t.jsx(n.strong,{children:`criticality`}),` (what breaks if you go down). A note-taking tool for one team might get a short form. An AI system that reads claims files with medical records, writes to the core policy system and runs inside their VPC will get the full review, often with a call where their security architects grill your engineers.`]}),`
`,t.jsxs(n.p,{children:[`Tip for FDEs: `,t.jsx(n.strong,{children:`ask for the tier early`}),`. If a design choice (for example, using synthetic or de-identified data for the pilot) drops the tier, it can save weeks.`]}),`
`,t.jsx(n.h3,{id:`security-questionnaires`,children:`Security questionnaires`}),`
`,t.jsx(n.p,{children:`Questionnaires come in three flavours:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Industry standard`}),`: the `,t.jsx(n.strong,{children:`SIG`}),` (Standardized Information Gathering questionnaire from Shared Assessments, with a shorter Lite and a larger Core version) is common in financial services and large enterprises. The `,t.jsx(n.strong,{children:`CAIQ`}),` (Consensus Assessments Initiative Questionnaire from the Cloud Security Alliance) maps to the CSA Cloud Controls Matrix and is aimed at cloud services; vendors can publish it in the CSA STAR registry. Sector-specific ones exist too, such as HECVAT in US higher education.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer custom`}),`: a spreadsheet or portal (often in a TPRM tool) written by the customer. Many questions overlap with SIG and CAIQ but are worded differently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI addendum`}),`: a newer set of questions on model providers, training, retention, evaluation, human oversight and responsible AI policies.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Typical domains you will see, whatever the format:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Domain`}),t.jsx(n.th,{children:`Example questions`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Governance`}),t.jsx(n.td,{children:`Do you have an information security policy approved by leadership and reviewed annually? Who is your CISO?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Access control`}),t.jsx(n.td,{children:`Is SSO with SAML or OIDC supported? Is MFA enforced for all staff? How are access reviews performed?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encryption`}),t.jsx(n.td,{children:`Is data encrypted at rest and in transit? Which algorithms and TLS versions? Who manages keys? Do you support customer-managed keys?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Application security`}),t.jsx(n.td,{children:`Do you run SAST, dependency scanning, code review? When was your last third-party pen test?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infrastructure`}),t.jsx(n.td,{children:`Where is data hosted? Is production segregated from dev? How are hosts patched?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Logging and monitoring`}),t.jsx(n.td,{children:`Are security events logged centrally? How long are logs kept? Can we receive audit logs?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Incident response`}),t.jsx(n.td,{children:`Do you have a documented IR plan? How fast will you notify us of a breach?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business continuity`}),t.jsx(n.td,{children:`What are your RTO and RPO? When did you last test DR?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vendor management`}),t.jsx(n.td,{children:`Which subprocessors do you use? How do you assess them?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HR security`}),t.jsx(n.td,{children:`Background checks, security training, offboarding`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Privacy`}),t.jsx(n.td,{children:`Data minimisation, retention, deletion on termination, data subject requests`})]})]})]}),`
`,t.jsx(n.h3,{id:`answering-questionnaires-well`,children:`Answering questionnaires well`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Maintain an answer library.`}),` Most questions repeat. Keep approved answers in a knowledge base or a questionnaire automation tool, each with an owner and a last-reviewed date. Many vendors now use LLM-assisted tools to draft answers from that library, but a human must check every answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Answer the question asked, precisely, and no more.`}),` "Yes. Data at rest is encrypted with AES-256 via AWS KMS. Keys are rotated annually. Customer-managed keys are supported on the dedicated tier." is better than a paragraph of marketing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never answer yes to something that is not true today.`}),` Say "Partially" or "No, planned for Q3" with a compensating control. Reviewers forgive gaps; they do not forgive discovering a false answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Point to evidence.`}),` "See SOC 2 Type II report, control CC6.1" lets the reviewer close the question.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope matters.`}),` Be explicit whether the answer covers the SaaS product, the self-hosted product, or both.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`compliance-frameworks-you-will-be-asked-about`,children:`Compliance frameworks you will be asked about`}),`
`,t.jsx(n.h3,{id:`soc-2-type-i-vs-type-ii`,children:`SOC 2 Type I vs Type II`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`SOC 2`}),` is an attestation framework from the AICPA, performed by a licensed CPA firm, reporting on controls relevant to the `,t.jsx(n.strong,{children:`Trust Services Criteria`}),`: Security (always included, also called the common criteria), and optionally Availability, Processing Integrity, Confidentiality and Privacy.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Type I`}),`: the auditor checks that controls are `,t.jsx(n.strong,{children:`suitably designed`}),` at a single point in time. Faster to get, weaker assurance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Type II`}),`: the auditor tests that controls `,t.jsx(n.strong,{children:`operated effectively over a period`}),`, commonly six to twelve months. This is what most enterprise reviewers expect.`]}),`
`,t.jsxs(n.li,{children:[`The report is `,t.jsx(n.strong,{children:`confidential`}),`, shared under NDA, and contains the system description, the auditor's opinion, the controls tested and any `,t.jsx(n.strong,{children:`exceptions`}),` (control failures found). Reviewers read the exceptions and the `,t.jsx(n.strong,{children:`complementary user entity controls`}),` (things the customer must do, such as managing their own users).`]}),`
`,t.jsxs(n.li,{children:[`Reports cover a past period, so between reports vendors provide a `,t.jsx(n.strong,{children:`bridge letter`}),` stating that nothing material has changed.`]}),`
`,t.jsx(n.li,{children:`A startup without a Type II yet usually offers a Type I, a readiness assessment, or a completed questionnaire plus a pen test as an interim measure.`}),`
`]}),`
`,t.jsx(n.h3,{id:`iso-27001`,children:`ISO 27001`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`An international standard for an `,t.jsx(n.strong,{children:`information security management system (ISMS)`}),`: a risk-managed, continually improved way of running security, plus a catalogue of controls in Annex A (the 2022 revision groups them into organisational, people, physical and technological themes).`]}),`
`,t.jsxs(n.li,{children:[`Results in a `,t.jsx(n.strong,{children:`certificate`}),` from an accredited certification body, typically valid for three years with annual surveillance audits. The certificate is public; the detail lives in the `,t.jsx(n.strong,{children:`Statement of Applicability`}),` and the `,t.jsx(n.strong,{children:`scope`}),`. Always check the scope: a certificate that covers only the head office is not evidence about the product.`]}),`
`,t.jsx(n.li,{children:`More common as a requirement in Europe and Asia; SOC 2 is more common in North America. Many vendors hold both.`}),`
`,t.jsxs(n.li,{children:[`Related standards: `,t.jsx(n.strong,{children:`ISO 27017`}),` and `,t.jsx(n.strong,{children:`27018`}),` (cloud security and cloud privacy), `,t.jsx(n.strong,{children:`ISO 27701`}),` (privacy management) and `,t.jsx(n.strong,{children:`ISO 42001`}),` (AI management systems), which AI-focused buyers increasingly mention.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`hipaa-and-the-baa`,children:`HIPAA and the BAA`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`In the US, `,t.jsx(n.strong,{children:`HIPAA`}),` governs protected health information (PHI). Hospitals, insurers and health plans are `,t.jsx(n.strong,{children:`covered entities`}),`; vendors that handle PHI for them are `,t.jsx(n.strong,{children:`business associates`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A business associate must sign a `,t.jsx(n.strong,{children:`Business Associate Agreement (BAA)`}),` before receiving PHI. It commits you to safeguards, breach notification and flowing the same obligations to your own subcontractors.`]}),`
`,t.jsxs(n.li,{children:[`Practical consequence: `,t.jsx(n.strong,{children:`every subprocessor that touches PHI also needs a BAA with you`}),`, including your cloud provider and your LLM provider. Major clouds offer BAAs covering a list of eligible services, so you must use only covered services for PHI.`]}),`
`,t.jsx(n.li,{children:`There is no official "HIPAA certification". Vendors show a HIPAA-mapped SOC 2, a HITRUST certification, or both.`}),`
`]}),`
`,t.jsx(n.h3,{id:`gdpr-and-the-dpa`,children:`GDPR and the DPA`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Under GDPR, the customer is usually the `,t.jsx(n.strong,{children:`controller`}),` and you are the `,t.jsx(n.strong,{children:`processor`}),`. Article 28 requires a contract, the `,t.jsx(n.strong,{children:`Data Processing Agreement (DPA)`}),`, covering processing only on documented instructions, confidentiality, security measures, subprocessor approval, assistance with data subject requests, deletion or return at the end, and audit rights.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Subprocessors`}),`: you publish a list and give notice before adding new ones, with a right to object. Adding a new LLM provider is a subprocessor change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`International transfers`}),`: moving EU personal data outside the EEA needs a mechanism such as an adequacy decision (including the EU-US Data Privacy Framework for certified US companies) or `,t.jsx(n.strong,{children:`Standard Contractual Clauses`}),`, often with a transfer impact assessment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Breach notification`}),`: the processor must tell the controller `,t.jsx(n.strong,{children:`without undue delay`}),`; the controller then has 72 hours to notify the supervisory authority where required. Customers commonly ask for a fixed number of hours in the contract.`]}),`
`,t.jsxs(n.li,{children:[`For higher-risk processing the customer may run a `,t.jsx(n.strong,{children:`DPIA`}),` (data protection impact assessment) and will ask you for input.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`other-frameworks-you-may-meet`,children:`Other frameworks you may meet`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Framework`}),t.jsx(n.th,{children:`Where it shows up`}),t.jsx(n.th,{children:`What it means for you`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PCI DSS`}),t.jsx(n.td,{children:`Anything touching card numbers`}),t.jsx(n.td,{children:`Keep card data out of scope with tokenization`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FedRAMP`}),t.jsx(n.td,{children:`US federal agencies`}),t.jsx(n.td,{children:`Long, expensive authorisation; often a separate government cloud deployment`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HITRUST`}),t.jsx(n.td,{children:`US healthcare`}),t.jsx(n.td,{children:`Certifiable framework that maps HIPAA and other standards`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DORA`}),t.jsx(n.td,{children:`EU financial entities`}),t.jsx(n.td,{children:`Customers must manage ICT third-party risk and may require exit plans and audit rights`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`EU AI Act`}),t.jsx(n.td,{children:`AI systems placed on the EU market`}),t.jsx(n.td,{children:`Obligations phased in over several years, by risk category; customers ask how you support their obligations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NIST AI RMF`}),t.jsx(n.td,{children:`US organisations, voluntary`}),t.jsx(n.td,{children:`Customers use it to structure AI risk questions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CSA STAR`}),t.jsx(n.td,{children:`Cloud services`}),t.jsx(n.td,{children:`Public CAIQ or audited STAR levels`})]})]})]}),`
`,t.jsx(o,{items:[{value:`6-12 mo`,label:`common SOC 2 Type II observation period`},{value:`3 yr`,label:`ISO 27001 certificate cycle, audited annually`},{value:`72 h`,label:`GDPR controller deadline to notify regulator`},{value:`1 per yr`,label:`typical expectation for third-party pen tests`},{value:`30 days`,label:`common advance notice for new subprocessors`},{value:`weeks to months`,label:`typical enterprise security review duration`}]}),`
`,t.jsx(n.h2,{id:`data-residency-and-sovereignty`,children:`Data residency and sovereignty`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Data residency`}),` means data is stored (and often processed) in a specific geography. `,t.jsx(n.strong,{children:`Sovereignty`}),` adds who has legal power over it, for example whether a foreign government could compel access.`]}),`
`,t.jsx(n.p,{children:`Questions to answer precisely:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Where is data at rest?`}),` Primary database, backups, object storage, search indexes, vector stores, `,t.jsx(n.strong,{children:`logs and traces`}),` (often forgotten), analytics warehouse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Where is data processed?`}),` Including LLM inference. A model endpoint in another region breaks residency even if storage is local.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Who can access it and from where?`}),` Support engineers in other countries with production access count as a transfer under many interpretations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`What metadata leaves the region?`}),` Billing, telemetry, error reports with payloads.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Common patterns: regional SaaS stacks (an EU instance and a US instance with no shared data stores), single-tenant deployments in the customer's chosen region, or customer-hosted deployments. For LLMs, use model endpoints hosted in the required region, for example through the customer's own cloud provider, or self-host open-weight models (see `,t.jsx(n.a,{href:`#/ai-llm/self-hosting-open-models`,children:`Self-Hosting Open Models`}),`).`]}),`
`,t.jsx(n.h2,{id:`penetration-tests`,children:`Penetration tests`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Enterprises expect an `,t.jsx(n.strong,{children:`annual third-party pen test`}),` of the product, plus one after major architectural changes.`]}),`
`,t.jsxs(n.li,{children:[`They usually receive an `,t.jsx(n.strong,{children:`executive summary or attestation letter`}),` under NDA, not the full report: scope, dates, methodology, counts of findings by severity and remediation status.`]}),`
`,t.jsx(n.li,{children:`Expect the follow-up question "were all critical and high findings fixed, and by when?" Have the answer.`}),`
`,t.jsxs(n.li,{children:[`Some customers want to `,t.jsx(n.strong,{children:`run their own pen test`}),` against your product or the deployment in their environment. Agree scope, dates, test accounts and rules of engagement in writing, and never let a test target shared multi-tenant infrastructure without isolation.`]}),`
`,t.jsxs(n.li,{children:[`For AI systems, include `,t.jsx(n.strong,{children:`prompt injection and data exfiltration`}),` testing in scope, ideally by testers who know LLM attacks (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),` and `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`ai-specific-concerns`,children:`AI-specific concerns`}),`
`,t.jsx(n.p,{children:`These questions now appear in almost every review of an AI product. Have crisp written answers.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`What they really want to know`}),t.jsx(n.th,{children:`A good answer includes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Is our data used to train models?`}),t.jsx(n.td,{children:`Will our confidential data leak into a model others use?`}),t.jsx(n.td,{children:`Contractual no-training commitment for you and for each model provider, with links to provider terms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`How long are prompts and outputs retained?`}),t.jsx(n.td,{children:`Exposure window if you or a provider is breached`}),t.jsx(n.td,{children:`Retention per store: app DB, logs, traces, provider abuse-monitoring window, zero-retention options`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Which model providers do you use?`}),t.jsx(n.td,{children:`Who are the subprocessors and where do they run`}),t.jsx(n.td,{children:`Named providers, regions, whether via the provider directly or via a cloud platform`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Can we bring our own model or endpoint?`}),t.jsx(n.td,{children:`Use our existing approved provider contract`}),t.jsx(n.td,{children:`Support for customer-provided endpoints and keys`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`How do you prevent prompt injection and data leakage?`}),t.jsx(n.td,{children:`Can a malicious document make the system exfiltrate data`}),t.jsx(n.td,{children:`Permission-aware retrieval, tool allow-lists, output filtering, red-team results`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`How do you evaluate quality and bias?`}),t.jsx(n.td,{children:`Can we trust outputs in a regulated decision`}),t.jsx(n.td,{children:`Eval methodology, golden sets, results, monitoring in production`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Is there human oversight?`}),t.jsx(n.td,{children:`Who is accountable for decisions`}),t.jsx(n.td,{children:`Human-in-the-loop design, approval steps, audit trail`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`What happens when the model changes?`}),t.jsx(n.td,{children:`Silent behaviour changes`}),t.jsx(n.td,{children:`Model version pinning, change notification, regression evals before upgrade`})]})]})]}),`
`,t.jsx(n.p,{children:`Facts worth knowing, stated carefully:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Major model API providers state in their business terms that API and enterprise data is `,t.jsx(n.strong,{children:`not used for training by default`}),`. Terms change, so link to the current terms rather than paraphrasing from memory.`]}),`
`,t.jsxs(n.li,{children:[`Providers commonly keep API inputs and outputs for a limited period for `,t.jsx(n.strong,{children:`abuse monitoring`}),`, and offer `,t.jsx(n.strong,{children:`zero data retention`}),` arrangements for eligible customers or use cases. Know which applies to your account.`]}),`
`,t.jsx(n.li,{children:`Cloud-hosted model services (for example Azure OpenAI, Amazon Bedrock, Google Vertex AI) let customers consume models under their existing cloud agreement, region and network controls, which often makes review much easier.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Your own logs are the usual leak.`}),` A system with a zero-retention model provider that stores every prompt in a third-party observability tool for a year has not solved retention. Inventory traces, eval datasets and fine-tuning datasets too.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# Data-handling manifest kept alongside the architecture doc
# One entry per place customer content can exist
stores:
  - name: app-postgres
    contents: [documents metadata, user feedback, audit log]
    region: eu-west-1
    encryption: AES-256 KMS, customer-managed key on dedicated tier
    retention: life of contract, deleted within 30 days of termination
  - name: vector-index
    contents: [document chunks, embeddings]
    region: eu-west-1
    retention: synced with source, chunks removed within 24h of source deletion
  - name: llm-traces
    contents: [prompts, completions, retrieved chunk ids]
    region: eu-west-1
    retention: 30 days, PII redacted before write
  - name: model-provider
    contents: [prompts, completions in transit]
    provider: "cloud-hosted model endpoint in customer tenant"
    training_on_data: false
    retention: none beyond request, abuse monitoring opt-out approved
subprocessors: [aws, model-provider-via-customer-cloud, error-tracking-scrubbed]
`})}),`
`,t.jsx(n.h2,{id:`how-an-fde-speeds-up-procurement`,children:`How an FDE speeds up procurement`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Where an FDE removes delay in the review
sequenceDiagram
  participant AE as Account exec
  participant FDE as FDE
  participant SEC as Customer security
  participant PRIV as Customer privacy
  participant VS as Vendor security team
  AE->>SEC: intro and vendor intake
  FDE->>SEC: ask risk tier and review checklist
  FDE->>SEC: send trust packet and architecture doc
  SEC->>VS: questionnaire with 280 questions
  VS->>VS: answer library fills 85 percent
  VS->>FDE: deployment-specific questions
  FDE-->>VS: precise answers for this deployment
  VS-->>SEC: completed questionnaire
  SEC->>FDE: follow-up call on data flow and AI usage
  FDE-->>SEC: walk through diagram, retention, providers
  PRIV->>FDE: DPA and subprocessor questions
  FDE-->>PRIV: data manifest and residency answers
  SEC-->>AE: approved with two remediation items
`})}),`
`,t.jsx(n.p,{children:`Concrete things that work:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start the review on day one of the pilot`}),`, not after the pilot succeeds. Security review and technical validation should run in parallel.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ask for their checklist.`}),` Many security teams have a standard list of artefacts. Getting it upfront avoids rounds of "we also need".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Send a trust packet proactively`}),`: SOC 2 report, ISO certificate, pen test letter, architecture doc, data-handling manifest, subprocessor list, AI usage policy, insurance certificate. Many vendors host this in a trust portal behind NDA click-through.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Get a technical call with the security architect.`}),` Thirty minutes walking through a diagram often replaces three rounds of written follow-up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design the deployment to make answers easy.`}),` Use the customer's identity provider, their cloud region, their approved model endpoint, their log sink. Every component they already approved is a question that disappears.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Track every open item`}),` in a shared tracker with owner and date. Reviews stall because nobody knows whose turn it is.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never improvise commitments.`}),` If a question touches contract terms (breach notification hours, liability, audit rights), route it to legal or your security lead.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Negotiate scope for the pilot.`}),` A pilot on de-identified or synthetic data, or a read-only integration, can often proceed under a lighter review while the full one completes.`]}),`
`]}),`
`,t.jsx(l,{title:`Getting an AI claims assistant through security review`,height:400,nodes:[{id:`fde`,label:`FDE`,sub:`technical owner`,x:10,y:50,kind:`user`},{id:`tprm`,label:`TPRM portal`,sub:`customer intake`,x:38,y:15,kind:`service`},{id:`sec`,label:`Security architect`,sub:`customer`,x:70,y:15,kind:`user`},{id:`priv`,label:`Privacy office`,sub:`DPO`,x:92,y:50,kind:`user`},{id:`lib`,label:`Answer library`,sub:`approved answers`,x:38,y:85,kind:`db`},{id:`ai`,label:`AI governance`,sub:`risk committee`,x:70,y:85,kind:`external`}],steps:[{from:`fde`,to:`tprm`,label:`intake: PHI, write access, critical`,tone:`warn`,detail:`The intake form answers put the vendor in the highest tier: medical data in claims files, writes back to the claims system. Full review expected. The FDE asks for the checklist immediately.`},{from:`fde`,to:`sec`,label:`trust packet + architecture doc`,detail:`SOC 2 Type II, pen test letter, data-handling manifest and the review-ready architecture document go out before the questionnaire even arrives.`},{from:`sec`,to:`fde`,label:`questionnaire: 280 questions`,detail:`A SIG-style spreadsheet plus a 40-question AI addendum. The deadline is two weeks.`},{from:`fde`,to:`lib`,label:`draft from library`,tone:`ok`,detail:`Most answers come from the approved library. About 40 are deployment-specific: VPC peering, the customer key in KMS, which model endpoint, where traces go. The FDE answers those precisely.`},{from:`sec`,to:`fde`,label:`concern: prompts leave tenant?`,tone:`warn`,detail:`The architect worries that claim text is sent to an external model API. The FDE shows the design option using the model endpoint in the customer cloud tenant, already approved for another project.`},{from:`fde`,to:`priv`,label:`DPA, BAA, subprocessor list`,detail:`Because PHI is involved, a BAA is needed with the vendor, and every subprocessor touching PHI must be covered. Using the customer model endpoint removes one subprocessor entirely.`},{from:`ai`,to:`fde`,label:`require human approval on denials`,tone:`warn`,detail:`The AI committee classifies claim decisions as high impact. They require that the system only recommends, a human adjuster approves, and every recommendation is logged with sources.`},{from:`fde`,to:`ai`,label:`eval results + HITL design`,tone:`ok`,detail:`The FDE shares the golden-set eval results built with senior adjusters and the approval workflow. This also became a product feature.`},{from:`sec`,to:`fde`,label:`approved, 2 remediation items`,tone:`ok`,detail:`Approved with two items: audit log export to their SIEM within 60 days, and SCIM provisioning. Both are tracked with dates. Review took five weeks instead of the usual quarter.`}]}),`
`,t.jsx(n.h2,{id:`the-review-ready-architecture-document`,children:`The review-ready architecture document`}),`
`,t.jsx(n.p,{children:`Reviewers want one document that answers "what is this, where does our data go, and how is it protected". Write it once per deployment model and tailor it per customer.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`REVIEW-READY ARCHITECTURE DOCUMENT
Product / deployment:       <name>, <SaaS multi-tenant | single-tenant | customer-hosted>
Version and date:           <v1.3, date>  Owner: <name, email>

1. Summary (half a page)
   What the system does, for whom, and the business process it supports.
   Data classification handled: <internal | confidential | PII | PHI | card data>

2. Architecture diagram
   Components, trust boundaries, network zones, data stores, external services.
   Every arrow labelled with protocol, port, auth method and data type.

3. Data flow
   Step-by-step path of a typical request, from user to response.
   For AI: what is sent to the model, what is retrieved, what is stored.

4. Data inventory
   Table: store | contents | region | encryption | retention | deletion method

5. Identity and access
   End users: SSO (SAML / OIDC), MFA via customer IdP, SCIM provisioning, roles.
   Vendor staff: who can access production, how (JIT, approval), how logged.
   Service-to-service: workload identity, mTLS, secret storage.

6. Encryption
   In transit: TLS 1.2+ everywhere, internal mTLS where applicable.
   At rest: algorithm, KMS, key ownership, customer-managed keys option.

7. Network
   Inbound and outbound endpoints, IP allow-lists, private connectivity options
   (PrivateLink / private endpoints / VPN), egress required for deployment.

8. AI and model usage
   Models and providers, hosting region, training on data (yes/no, contractual),
   retention at provider, prompt and output logging, guardrails, eval approach,
   human oversight, model change management.

9. Logging, monitoring and audit
   What is logged, PII redaction, retention, export to customer SIEM.

10. Resilience
    RTO / RPO, backups, DR region, last DR test, SLA, status page.

11. Secure development and testing
    SDLC, code review, SAST / dependency scanning, last pen test date and status.

12. Subprocessors
    Name | purpose | data | region | DPA / BAA in place

13. Shared responsibility
    What the vendor does, what the customer must do (user management, IdP
    policies, network rules, reviewing AI outputs).

14. Known gaps and roadmap
    Honest list with compensating controls and target dates.
`})}),`
`,t.jsxs(n.p,{children:[`A diagram reviewers like shows `,t.jsx(n.strong,{children:`trust boundaries`}),` explicitly:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Architecture diagram for review: trust boundaries and labelled flows
flowchart LR
  subgraph Customer["Customer tenant"]
    U(["Employees"])
    IDP["Customer IdP · SAML"]
    SRC[("Document store")]
    LLM["Model endpoint · customer cloud"]
    SIEM["Customer SIEM"]
  end
  subgraph Vendor["Vendor single-tenant VPC · eu-west-1"]
    APP["App and API"]
    RAG["Retrieval service"]
    VDB[("Vector index · CMK")]
    PG[("Postgres · CMK")]
    LOG["Audit log"]
  end
  U -- "HTTPS, SSO session" --> APP
  APP -- "SAML assertion" --> IDP
  RAG -- "read-only connector, OAuth" --> SRC
  RAG --> VDB
  APP --> PG
  APP -- "PrivateLink, prompts only" --> LLM
  LOG -- "syslog over TLS" --> SIEM
  APP --> LOG
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-investing-early-in-compliance`,children:`Advantages and disadvantages of investing early in compliance`}),`
`,t.jsx(s,{pros:[`Shorter sales cycles: evidence answers most questions before they are asked`,`A SOC 2 Type II or ISO 27001 report replaces many custom audits`,`Forces real security hygiene: access reviews, logging, incident drills`,`Clear AI data-handling answers become a competitive advantage`,`Architecture designed for review (customer IdP, regions, private links) scales to many customers`],cons:[`Audits, tooling and pen tests cost real money and engineering time`,`Compliance is not security: passing an audit does not mean you are safe`,`Every customer still has custom questions and contract edits`,`Commitments made in questionnaires and DPAs constrain future architecture`,`Single-tenant and customer-hosted deployments multiply the evidence you must keep`]}),`
`,t.jsx(n.h2,{id:`when-to-push-for-which-deployment-and-evidence`,children:`When to push for which deployment and evidence`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use standard multi-tenant SaaS evidence`}),` when the data tier is internal or confidential and the customer accepts cloud vendors routinely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offer single-tenant or regional instances`}),` when residency or noisy-neighbour risk is the blocker.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offer customer-hosted`}),` when data cannot leave their environment at all, accepting the operational cost (see `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Deploying into Customer Environments`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use the customer's own model endpoint`}),` when the AI addendum is the blocker; it turns your biggest new subprocessor into something they already approved.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` start a full review for a two-week proof of concept on public data. Negotiate a lightweight path.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep a `,t.jsx(n.strong,{children:`living trust packet`}),` with versioned documents and an owner for each.`]}),`
`,t.jsxs(n.li,{children:[`Keep the `,t.jsx(n.strong,{children:`data-handling manifest`}),` in the repo next to infrastructure code and review it in pull requests that add a new store or vendor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Map controls to evidence`}),` once (for example in a compliance automation tool) so each questionnaire answer cites a control.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redact PII before logging`}),` prompts and traces, and keep trace retention short.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin model versions`}),` and run regression evals before upgrades (see `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`); reviewers increasingly ask how you control model changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Support enterprise identity`}),`: SAML or OIDC SSO, SCIM, role-based access, audit log export. These are among the most common blockers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write down the shared responsibility model`}),` so the customer knows what they must configure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run a tabletop exercise`}),` for a breach that involves AI (for example a prompt injection exfiltrating data) and say so in the review.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Answering yes optimistically`}),` and discovering later that the contract now requires it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forgetting logs, traces and eval datasets`}),` when describing where customer data lives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adding a new LLM provider`}),` or observability vendor without a subprocessor notice, breaching the DPA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sending a Type I report`}),` to a bank that requires Type II and losing a month.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope mismatch`}),`: an ISO certificate or SOC 2 report that does not cover the product or deployment model being bought.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Starting the review after the pilot`}),`, so the champion's momentum dies waiting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treating the review as paperwork`}),` instead of feedback. Repeated questions across customers are a product roadmap.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regulated industries`}),` (banks, insurers, healthcare, government) commonly use SIG-style questionnaires and TPRM platforms, and require SOC 2 Type II or ISO 27001 plus a recent pen test before any production data is shared.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud providers`}),` publish their own compliance reports through portals such as AWS Artifact and the Microsoft Service Trust Portal, and offer BAAs for eligible services, which is why vendors building on them can inherit part of their evidence.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model providers`}),` publish trust centres with SOC 2 reports, data-usage policies and subprocessor lists, and their enterprise terms address training on customer data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance automation and trust portal tools`}),` (for example Vanta, Drata and similar) are widely used by startups to get SOC 2 and to share evidence behind NDA.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI governance committees`}),` have appeared in many large enterprises, adding a separate review track for AI use cases, often classifying them by risk and requiring human oversight for high-impact decisions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ISO 42001`}),`, the AI management system standard, and the `,t.jsx(n.strong,{children:`NIST AI RMF`}),` give reviewers a vocabulary for AI risk questions, and some buyers now ask whether vendors align with them.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`EU AI Act`}),` entered into force in 2024 with obligations phasing in over several years, so EU customers increasingly ask vendors to help them classify systems and document oversight.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Questionnaire automation with LLMs`}),` is now common on both sides: vendors draft answers from their library, and customers use tools to analyse answers and SOC 2 reports.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bring-your-own-model and private connectivity`}),` to cloud-hosted models are becoming the default answer for sensitive AI deployments.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`SOC 2 Type II`,tagline:`Attestation over a period`,points:[`CPA firm tests controls over months`,`Report is confidential, shared under NDA`,`Lists exceptions and customer duties`,`Expected by most US enterprises`]},{title:`ISO 27001`,tagline:`Certified management system`,points:[`Accredited body certifies the ISMS`,`Public certificate, check the scope`,`3-year cycle with annual audits`,`Common requirement in Europe and Asia`]},{title:`Security questionnaire`,tagline:`Customer-specific self-assessment`,points:[`Vendor answers, no auditor`,`SIG, CAIQ or custom format`,`Answers may become contract terms`,`Fastest to produce, weakest assurance`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A security review is like `,t.jsx(n.strong,{children:`buying a house with a mortgage`}),`. You love the house (the pilot worked), but the bank (security and procurement) will not release the money until an inspector's report (SOC 2), a survey of the boundaries (architecture diagram), proof of insurance and a stack of forms (questionnaire, DPA) are in. A good agent (the FDE) does not wait for the bank to ask; they order the inspection on day one, hand over a tidy folder, and are on the phone when the surveyor has questions.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`A customer security team sends a 300-question questionnaire with a two-week deadline. How do you handle it?`,children:t.jsx(n.p,{children:`Ask for their risk tier and the full artefact checklist first, so nothing else appears later. Send the trust packet (SOC 2 Type II, pen test letter, architecture document, data-handling manifest, subprocessor list) immediately, since evidence closes many questions. Draft answers from the approved answer library, ideally with a tool that maps questions to past answers, and route the deployment-specific questions to whoever owns those components. Answer precisely and honestly: "Partially" with a compensating control beats an untrue "Yes". Anything contractual goes to legal or the security lead. Then offer a 30-minute call with their security architect to walk through the diagram, which usually removes most follow-up rounds. Track open items in a shared list with owners and dates.`})}),`
`,t.jsx(c,{q:`What is the difference between SOC 2 Type I and Type II, and which will an enterprise want?`,children:t.jsxs(n.p,{children:[`Both are AICPA attestations performed by a CPA firm against the Trust Services Criteria, with Security always in scope. `,t.jsx(n.strong,{children:`Type I`}),` states that controls were suitably designed at a single point in time. `,t.jsx(n.strong,{children:`Type II`}),` tests that they operated effectively over a period, commonly six to twelve months, and lists any exceptions found. Enterprises, especially regulated ones, usually require Type II. A Type I is an acceptable interim step for a young vendor, typically combined with a pen test and a completed questionnaire. Between reports, vendors provide a bridge letter covering the gap since the end of the last period.`]})}),`
`,t.jsx(c,{q:`The customer asks whether their data will be used to train models. How do you answer?`,children:t.jsx(n.p,{children:`Answer for every party that sees the data. For our own company: a contractual commitment that customer data is not used to train or improve shared models, and if we fine-tune for that customer, the resulting model is used only for them and deleted on termination. For each model provider: name the provider, the service and region, cite their current business terms on training, and state the retention window, including any abuse-monitoring retention and whether zero retention applies. Then cover our own stores: traces, logs, eval and fine-tuning datasets, with retention and redaction. If they are still uncomfortable, offer to use a model endpoint in their own cloud tenant or a self-hosted open-weight model.`})}),`
`,t.jsx(c,{q:`Why is an LLM provider a subprocessor and what does that change?`,children:t.jsx(n.p,{children:`If the provider receives prompts containing the customer's personal data, it processes that data on our behalf, so under GDPR it is a subprocessor. It must appear on our published subprocessor list, we need a DPA with it that flows down the same obligations, international transfers need a valid mechanism, and adding or changing a provider requires advance notice to customers with a right to object. For PHI under HIPAA it must also be covered by a BAA. Practically, this means you cannot quietly switch to a new model vendor for cost reasons, and routing across many providers multiplies paperwork. Using the customer's own model endpoint avoids the issue.`})}),`
`,t.jsx(c,{q:`A European customer requires data residency in the EU. What do you check in your architecture?`,children:t.jsx(n.p,{children:`Every place data exists, not just the main database: object storage, backups and their replication target, search and vector indexes, caches, logs and traces, error tracking, analytics, email and support tools. Then where processing happens, especially LLM inference, embedding generation and any batch jobs. Then who accesses it from where, since support engineers outside the EU with production access may constitute a transfer. Finally, metadata such as billing and telemetry. The usual solution is a separate EU stack with no shared data stores, EU-region model endpoints, and an access policy for support, documented in the data-handling manifest.`})}),`
`,t.jsx(c,{q:`What goes into a review-ready architecture document?`,children:t.jsx(n.p,{children:`A short summary and data classification; a diagram with trust boundaries and every arrow labelled with protocol, auth and data type; a request data flow including what is sent to models; a data inventory with region, encryption, retention and deletion for each store; identity and access for users, vendor staff and services; encryption and key ownership; network endpoints and private connectivity; AI usage including providers, training, retention, guardrails, evals and human oversight; logging and audit export; resilience targets; secure development and pen test status; subprocessors; the shared responsibility model; and an honest list of known gaps with dates.`})}),`
`,t.jsx(c,{q:`How can an FDE shorten a procurement cycle without cutting corners?`,children:t.jsx(n.p,{children:`Start the review in parallel with the pilot, not after. Get the checklist and risk tier early. Provide evidence proactively. Have a technical call with the reviewers. Design the deployment around things the customer already trusts: their identity provider, cloud region, model endpoint and log sink. Propose a reduced-scope pilot (de-identified data, read-only access) that qualifies for a lighter review. Keep a shared tracker of open items. And never invent commitments; route contractual questions to the right owner. The speed comes from removing waiting and ambiguity, not from skipping controls.`})}),`
`,t.jsx(c,{q:`The SOC 2 report you send has an exception. The reviewer flags it. What do you do?`,children:t.jsx(n.p,{children:`Do not minimise it. Explain what the control was, what the auditor found (for example, two terminated employees whose access was removed late), the root cause, the remediation already done (automated deprovisioning via SCIM from the HR system) and how it is now monitored. If it is fixed, point to evidence or the next report period. Reviewers expect some exceptions; what they assess is whether the vendor understands and fixes them. Hiding or disputing them destroys trust.`})}),`
`,t.jsx(c,{q:`What new risks do AI systems introduce that a traditional security review might miss?`,children:t.jsx(n.p,{children:`Prompt injection from untrusted content such as documents and emails, leading to data exfiltration or unwanted tool actions. Permission leaks where retrieval returns documents the user should not see. Sensitive data persisting in traces, eval sets and fine-tuning sets. New subprocessors (model providers) and their retention. Silent behaviour changes when a model version changes. Over-reliance on outputs in high-impact decisions without human review. Reviews should cover permission-aware retrieval, tool allow-lists and approvals, red-teaming, model version pinning with regression evals, retention of AI artefacts, and human oversight.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Security review is part of delivery, not paperwork after it. Know what each reviewer wants, keep a `,t.jsx(n.strong,{children:`trust packet`}),` and `,t.jsx(n.strong,{children:`answer library`}),`, understand `,t.jsx(n.strong,{children:`SOC 2 Type II, ISO 27001, BAAs and DPAs`}),` well enough to explain them, and map every place customer data lives, including `,t.jsx(n.strong,{children:`logs, traces and model providers`}),`. For AI, have precise answers on `,t.jsx(n.strong,{children:`training, retention, subprocessors, evals and human oversight`}),`. An FDE speeds procurement by starting early, sending a `,t.jsx(n.strong,{children:`review-ready architecture document`}),`, and designing deployments around what the customer already trusts.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};