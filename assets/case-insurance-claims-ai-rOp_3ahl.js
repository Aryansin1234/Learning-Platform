import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Case Study: AI Claims Processing for an Insurer`,summary:`An end-to-end forward deployed engagement and system design: document intake, OCR and vision-language extraction, policy RAG, a tool-using agent that drafts claim decisions under strict human approval, legacy core integration, PII and regulatory controls, adjuster evals and a rollout from one claim type to many.`,level:`Advanced`,tags:[`FDE`,`case study`,`insurance`,`claims`,`document AI`,`OCR`,`VLM`,`RAG`,`agents`,`human-in-the-loop`,`PII`,`evals`,`legacy integration`],order:10};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A mid-sized property and casualty insurer (fictional: "Harbor Mutual") wants to cut the time adjusters spend on simple claims. The forward deployed team ships, in about 14 weeks, a system that `,t.jsx(n.strong,{children:`ingests claim documents`}),` (PDFs, phone photos, emails), `,t.jsx(n.strong,{children:`extracts structured facts`}),` with OCR plus a vision-language model, `,t.jsx(n.strong,{children:`retrieves the exact policy wording`}),` that applies, and lets an `,t.jsx(n.strong,{children:`agent draft a decision`}),` using tools for the policy system, the fraud score and the payment system. The agent never pays anyone: every decision is a `,t.jsx(n.strong,{children:`draft that a licensed adjuster approves, edits or rejects`}),`, and every tool call that changes state goes through an approval gate. The hard parts are not the model. They are the `,t.jsx(n.strong,{children:`legacy core system integration`}),`, `,t.jsx(n.strong,{children:`PII and regulatory constraints`}),`, `,t.jsx(n.strong,{children:`evals built with adjusters`}),`, and a `,t.jsx(n.strong,{children:`rollout from one claim type to many`}),` without losing trust.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`claim`}),` is a policyholder's request for payment under an insurance policy after a loss: a burst pipe, a broken windscreen, a stolen bicycle. `,t.jsx(n.strong,{children:`Claims processing`}),` covers first notice of loss (FNOL), gathering evidence, checking coverage against the policy wording, assessing fraud risk, deciding the amount (the `,t.jsx(n.strong,{children:`reserve`}),` and then the `,t.jsx(n.strong,{children:`settlement`}),`), and paying. An `,t.jsx(n.strong,{children:`adjuster`}),` is the licensed professional who makes that decision.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`AI claims processing`}),` here means a system that does the reading, cross-checking and drafting so the adjuster spends time on judgement rather than on retyping invoices. It is a decision-support system with a narrow, audited write path, not an autonomous payer.`]}),`
`,t.jsxs(n.p,{children:[`This case study is told twice: as an `,t.jsx(n.strong,{children:`engagement`}),` (what the forward deployed engineers actually did, week by week) and as a `,t.jsx(n.strong,{children:`system design`}),` (what you would draw in an interview). For the role itself see `,t.jsx(n.a,{href:`#/forward-deployed/what-is-fde`,children:`What is a forward deployed engineer`}),`.`]}),`
`,t.jsx(n.h2,{id:`the-engagement-at-a-glance`,children:`The engagement at a glance`}),`
`,t.jsx(n.h3,{id:`customer-situation`,children:`Customer situation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`About 400,000 claims per year across home, motor and travel lines.`}),`
`,t.jsx(n.li,{children:`Home water-damage claims are the largest simple category: high volume, low average value, mostly paid, slow because adjusters read every document.`}),`
`,t.jsx(n.li,{children:`Median cycle time for simple home claims: about 9 working days. Most of that is queue time and document handling, not decision time.`}),`
`,t.jsx(n.li,{children:`Core claims system: a 20-year-old on-premise platform with a SOAP API, nightly batch exports and a mainframe policy administration system behind it.`}),`
`,t.jsx(n.li,{children:`Regulated: claims decisions must be explainable to the policyholder and the regulator, and denial letters must cite the policy clause.`}),`
`]}),`
`,t.jsx(n.h3,{id:`stakeholder-map`,children:`Stakeholder map`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Stakeholder`}),t.jsx(n.th,{children:`What they care about`}),t.jsx(n.th,{children:`How we worked with them`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Head of Claims (executive sponsor)`}),t.jsx(n.td,{children:`Cycle time, cost per claim, customer complaints`}),t.jsx(n.td,{children:`Fortnightly steering, owns success metrics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Claims team leads and adjusters`}),t.jsx(n.td,{children:`Not being blamed for an AI mistake, less retyping`}),t.jsx(n.td,{children:`Shadowing, labelling sessions, weekly feedback`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chief Underwriting Officer`}),t.jsx(n.td,{children:`Policy wording interpreted correctly`}),t.jsx(n.td,{children:`Reviewed coverage-reasoning evals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Special Investigations Unit (fraud)`}),t.jsx(n.td,{children:`Fraud not waved through by automation`}),t.jsx(n.td,{children:`Defined fraud escalation rules`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IT and core systems team`}),t.jsx(n.td,{children:`Stability of the legacy platform`}),t.jsx(n.td,{children:`Owned the integration adapter reviews and change windows`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CISO and Data Protection Officer`}),t.jsx(n.td,{children:`PII, data residency, model vendors`}),t.jsx(n.td,{children:`DPIA, architecture review, logging rules`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compliance and legal`}),t.jsx(n.td,{children:`Fair treatment, explainability, complaints`}),t.jsx(n.td,{children:`Signed off decision letter templates and audit trail`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Procurement`}),t.jsx(n.td,{children:`Vendor and model contracts`}),t.jsx(n.td,{children:`Model hosting choice, data processing terms`})]})]})]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/forward-deployed/customer-discovery`,children:`Customer discovery`}),` for how this map is built in the first weeks.`]}),`
`,t.jsx(n.h3,{id:`success-metrics-agreed-in-week-2`,children:`Success metrics agreed in week 2`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cycle time`}),` for in-scope claims: from 9 working days to under 3.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adjuster handling time`}),` per simple claim: down by at least 40 percent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decision quality`}),`: adjuster agreement with the draft decision at least 90 percent on the eval set before go-live; overturn rate on audit no worse than the human baseline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leakage`}),` (overpayment) and `,t.jsx(n.strong,{children:`wrongful denial`}),` rate: no worse than baseline, measured by the quality audit team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero`}),` payments issued without an adjuster approval.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`engagement-timeline`,children:`Engagement timeline`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Week`}),t.jsx(n.th,{children:`Focus`}),t.jsx(n.th,{children:`Output`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Discovery: shadow adjusters, read 200 closed claims, map systems`}),t.jsx(n.td,{children:`Process map, pain points, data inventory`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Pick the wedge: home water damage, under a value threshold`}),t.jsx(n.td,{children:`Signed success metrics, scope document`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Access and security: DPIA started, VPC, read-only core access`}),t.jsx(n.td,{children:`Sandbox with masked historical claims`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`Extraction prototype on 500 historical claims`}),t.jsx(n.td,{children:`Field-level accuracy report`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`Policy RAG over wording documents and endorsements`}),t.jsx(n.td,{children:`Coverage retrieval eval, citation viewer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`6`}),t.jsx(n.td,{children:`Agent v0 drafting decisions, read-only tools`}),t.jsx(n.td,{children:`Draft decisions on historical claims`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`Golden set built with adjusters, eval harness`}),t.jsx(n.td,{children:`600 labelled claims, baseline scores`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`8`}),t.jsx(n.td,{children:`Adjuster workbench UI, approval flow`}),t.jsx(n.td,{children:`Usable UI in staging`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`9`}),t.jsx(n.td,{children:`Write-back adapter to core system, payment approval gate`}),t.jsx(n.td,{children:`Integration tests against the core test region`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`Shadow mode: system runs on live claims, adjusters work as usual`}),t.jsx(n.td,{children:`Agreement and error analysis on live traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`11`}),t.jsx(n.td,{children:`Pilot with 8 adjusters, assisted mode`}),t.jsx(n.td,{children:`Handling time and override data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`12`}),t.jsx(n.td,{children:`Fixes from pilot, security sign-off, runbooks`}),t.jsx(n.td,{children:`Go-live approval`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`13-14`}),t.jsx(n.td,{children:`Full home water-damage rollout, handover`}),t.jsx(n.td,{children:`Metrics dashboard, on-call runbook`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`15+`}),t.jsx(n.td,{children:`Next claim types: windscreen, travel baggage, then theft`}),t.jsx(n.td,{children:`Reusable claim-type configuration`})]})]})]}),`
`,t.jsx(r,{type:`tip`,children:t.jsx(n.p,{children:`The wedge choice in week 2 decided the engagement. Water damage under a value threshold had high volume, clear documents (plumber invoices, photos), well-understood exclusions (gradual leakage, wear and tear) and low per-claim risk. Starting with injury claims or large commercial losses would have meant months of legal review before the first useful output.`})}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Intake`}),`: accept FNOL from the web portal, email and the call centre; attach PDFs, phone photos, scanned forms and email bodies to a claim.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classification`}),`: identify document types (invoice, repair estimate, photo of damage, police report, bank details form) and the claim type.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extraction`}),`: pull structured fields (dates, amounts, line items, supplier, cause of loss, damaged items) with a confidence and a source location per field.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy lookup`}),`: fetch the policy in force on the loss date, its limits, excess and endorsements, and retrieve the relevant wording clauses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Draft decision`}),`: covered or not, recommended settlement amount with a calculation, cited clauses, missing information, and a draft letter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools`}),`: read policy and claim history, request fraud score, propose a reserve change, propose a payment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human approval`}),`: adjuster approves, edits or rejects; only an approved action reaches the core system.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit`}),`: every input, model output, tool call and human decision is stored and replayable.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety`}),`: no state-changing action without a named, licensed human approving it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explainability`}),`: every recommendation cites documents and policy clauses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy`}),`: PII minimised, encrypted, kept in region; health data on travel claims treated as special category data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: draft ready within 10 minutes of the last document arriving; not real time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: if the AI path is down, claims flow to adjusters exactly as before.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Legacy safety`}),`: never exceed agreed call rates on the core system; writes idempotent.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Fully automated payment without human approval (explicitly excluded by the sponsor and compliance).`}),`
`,t.jsx(n.li,{children:`Large-loss, injury and liability claims in phase one.`}),`
`,t.jsx(n.li,{children:`Replacing the core claims system.`}),`
`,t.jsx(n.li,{children:`Pricing and underwriting decisions.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-estimates`,children:`Step 2: Estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 400K claims per year, phase one covers about 60K water-damage claims, average 6 documents and 8 photos per claim, 3 pages per PDF.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`In-scope claims per working day`}),t.jsx(n.td,{children:`60K / 250`}),t.jsx(n.td,{children:`about 240, peaks 3x after storms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Documents per day`}),t.jsx(n.td,{children:`240 x 14`}),t.jsx(n.td,{children:`about 3,400, peak about 10K`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pages for OCR`}),t.jsx(n.td,{children:`240 x 6 x 3`}),t.jsx(n.td,{children:`about 4,300 pages per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extraction LLM calls`}),t.jsx(n.td,{children:`one per document plus a reconcile pass`}),t.jsx(n.td,{children:`about 4,000 per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Agent runs`}),t.jsx(n.td,{children:`one per claim plus re-runs on new evidence`}),t.jsx(n.td,{children:`about 400 per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tokens per agent run`}),t.jsx(n.td,{children:`policy clauses plus facts plus tool results`}),t.jsx(n.td,{children:`30K to 60K input`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`14 files x 2 MB x 60K per year`}),t.jsx(n.td,{children:`about 1.7 TB per year of raw evidence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Core system write calls`}),t.jsx(n.td,{children:`approvals only`}),t.jsx(n.td,{children:`a few hundred per day`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~240/day`,label:`in-scope claims in phase one`},{value:`3x`,label:`peak after a storm event`},{value:`10 min`,label:`target time to draft`},{value:`0`,label:`payments without human approval`},{value:`600`,label:`claims in the adjuster golden set`}]}),`
`,t.jsxs(n.p,{children:[`Volume is small by web standards. The constraints are `,t.jsx(n.strong,{children:`accuracy, auditability and the legacy system's limits`}),`, and `,t.jsx(n.strong,{children:`storm surges`}),`, when thousands of claims arrive in two days and the system must queue gracefully.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.p,{children:`The platform exposes internal APIs to the workbench UI and consumes the core system through an adapter.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/claims/{claimId}/documents
Content-Type: multipart/form-data
-> 202 { "documentId": "doc_81", "status": "QUEUED" }

GET  /v1/claims/{claimId}/facts
-> { "facts": [ { "field": "invoice_total", "value": 184250, "currency": "GBP",
       "confidence": 0.97, "source": { "documentId": "doc_81", "page": 1, "bbox": [112, 640, 310, 668] } } ] }

GET  /v1/claims/{claimId}/draft
-> { "draftId": "dr_12", "coverage": "COVERED", "recommendedSettlement": 171250,
     "calculation": "invoice 1842.50 minus excess 130.00", "citations": [ "WORD-HOME-2024 s4.2" ],
     "missingInfo": [], "proposedActions": [ "act_1", "act_2" ] }

POST /v1/actions/{actionId}/approve
Idempotency-Key: act_1-approve
{ "adjusterId": "adj_301", "edits": { "amount": 171250 }, "reason": "agree" }

POST /v1/actions/{actionId}/reject
{ "adjusterId": "adj_301", "reason": "gradual leak, exclusion s6.1 applies" }
`})}),`
`,t.jsxs(n.p,{children:[`Agent tools are described with strict JSON schemas. Read tools run freely; write tools only `,t.jsx(n.strong,{children:`create a proposed action`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`const tools = {
  get_policy: { args: { policyNumber: 'string', asOf: 'date' }, effect: 'read' },
  get_claim_history: { args: { policyNumber: 'string', years: 'number' }, effect: 'read' },
  search_policy_wording: { args: { productCode: 'string', query: 'string' }, effect: 'read' },
  get_fraud_score: { args: { claimId: 'string' }, effect: 'read' },
  propose_reserve: { args: { claimId: 'string', amount: 'integer' }, effect: 'proposal' },
  propose_payment: { args: { claimId: 'string', payee: 'string', amount: 'integer' }, effect: 'proposal' },
  request_information: { args: { claimId: 'string', items: 'string[]' }, effect: 'proposal' },
};
`})}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  CLAIM ||--o{ DOCUMENT : "has"
  DOCUMENT ||--o{ EXTRACTED_FACT : "yields"
  CLAIM ||--o{ AGENT_RUN : "analysed by"
  AGENT_RUN ||--o{ TOOL_CALL : "makes"
  AGENT_RUN ||--|| DRAFT_DECISION : "produces"
  DRAFT_DECISION ||--o{ PROPOSED_ACTION : "contains"
  PROPOSED_ACTION ||--o| APPROVAL : "reviewed by"
  CLAIM {
    string claim_id
    string policy_number
    date loss_date
    string status
  }
  DOCUMENT {
    string document_id
    string doc_type
    string sha256
  }
  EXTRACTED_FACT {
    string field
    string value
    float confidence
  }
  AGENT_RUN {
    string run_id
    string model_version
    string prompt_version
  }
  PROPOSED_ACTION {
    string action_id
    string kind
    bigint amount
    string status
  }
  APPROVAL {
    string adjuster_id
    string outcome
    string reason
  }
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`claim`})}),t.jsxs(n.td,{children:[`Mirror of the core claim with our status; `,t.jsx(n.code,{children:`core_claim_ref`}),` links back`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`document`})}),t.jsx(n.td,{children:`Raw file in object storage, hashed, encrypted, never modified`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`extracted_fact`})}),t.jsx(n.td,{children:`One row per field with confidence and page plus bounding box, so the UI can highlight the source`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`agent_run`})}),t.jsx(n.td,{children:`Pins model, prompt and claim-type configuration versions for replay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`tool_call`})}),t.jsx(n.td,{children:`Arguments, result hash, latency, error; PII fields stored by reference`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`proposed_action`})}),t.jsx(n.td,{children:`State machine: PROPOSED, APPROVED, REJECTED, EXECUTING, EXECUTED, FAILED`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`approval`})}),t.jsx(n.td,{children:`Adjuster identity, licence check result, edits, free-text reason`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Intake
    PORTAL["Web portal FNOL"]
    MAIL["Claims mailbox"]
    CC["Call centre"]
  end
  subgraph Platform["Claims AI platform (insurer VPC)"]
    ING["Ingestion and classifier"]
    OCR["OCR and VLM extraction"]
    FACTS[("Facts store")]
    RAG["Policy wording retrieval"]
    AGENT["Decision agent"]
    GATE["Approval gate"]
    WB["Adjuster workbench"]
    AUD[("Audit log")]
    EVAL["Eval harness"]
  end
  subgraph Core["Legacy core (on-prem)"]
    ADP["Integration adapter"]
    CLM["Core claims system"]
    PAS["Policy admin mainframe"]
    PAY["Payments"]
  end
  FRAUD["Fraud scoring service"]
  PORTAL --> ING
  MAIL --> ING
  CC --> ING
  ING --> OCR
  OCR --> FACTS
  FACTS --> AGENT
  RAG --> AGENT
  AGENT --> FRAUD
  AGENT -- "read tools" --> ADP
  AGENT -- "proposals" --> GATE
  GATE --> WB
  WB -- "approved" --> GATE
  GATE -- "execute" --> ADP
  ADP --> CLM
  ADP --> PAS
  ADP --> PAY
  AGENT --> AUD
  GATE --> AUD
  AUD --> EVAL
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingestion`}),` normalises every channel into a claim plus documents, deduplicates by file hash and classifies document types.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extraction`}),` turns documents into facts with provenance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy retrieval`}),` answers "what does this policy say about this loss" with clause-level citations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decision agent`}),` reasons over facts, policy and tool results and produces a draft with proposed actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Approval gate`}),` is a small, boring, heavily tested service. It is the only component allowed to execute writes, and only for approved actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integration adapter`}),` is the single door into the legacy core: rate limits, retries, idempotency, translation to SOAP and batch formats.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-document-intake-and-extraction`,children:`Step 6: Deep dive: document intake and extraction`}),`
`,t.jsx(n.p,{children:`Claim evidence is messy: a phone photo of a crumpled invoice, a forwarded email chain, a scanned form with handwriting, a PDF that is actually an image.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TD
  IN["New file"] --> HASH["Hash and dedupe"]
  HASH --> TYPE{"Native text PDF?"}
  TYPE -- "yes" --> TXT["Text and layout parse"]
  TYPE -- "no" --> OCRS["OCR with layout"]
  TXT --> CLS["Document type classifier"]
  OCRS --> CLS
  CLS --> PHOTO{"Damage photo?"}
  PHOTO -- "yes" --> VLM["VLM describes damage"]
  PHOTO -- "no" --> EXT["Schema-guided extraction"]
  EXT --> VAL["Validators"]
  VLM --> VAL
  VAL -- "pass" --> FS[("Facts with provenance")]
  VAL -- "fail or low confidence" --> HQ["Human field review"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Two paths for text`}),`: native PDFs are parsed directly (cheaper, exact); images go through OCR that keeps layout, so table rows on invoices stay together.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema-guided extraction`}),`: per document type, an LLM fills a fixed JSON schema using `,t.jsx(n.a,{href:`#/ai-llm/constrained-decoding`,children:`constrained decoding`}),` or structured outputs, so the output always parses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provenance`}),`: every field carries document, page and bounding box. Adjusters trust a number they can click and see highlighted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validators`}),` are deterministic: line items sum to the total, VAT is plausible, invoice date is after loss date, supplier exists in the approved repairer list, currency matches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Photos`}),`: a `,t.jsx(n.a,{href:`#/ai-llm/multimodal-voice`,children:`vision-language model`}),` describes visible damage and checks basic consistency (photo shows a ceiling stain, claim says burst pipe). It never sets an amount. EXIF timestamps that predate the policy start are flagged for review, not auto-denied.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Confidence thresholds per field`}),`, tuned on the golden set: the bank account number needs near-certainty, a description field does not.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-policy-lookup-with-rag`,children:`Step 7: Deep dive: policy lookup with RAG`}),`
`,t.jsxs(n.p,{children:[`Coverage depends on `,t.jsx(n.strong,{children:`which policy version was in force on the loss date`}),`, plus endorsements. A generic semantic search over all wording documents gives plausible but wrong answers.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured first`}),`: the agent calls `,t.jsx(n.code,{children:`get_policy(policyNumber, asOf=lossDate)`}),` on the mainframe through the adapter. That returns product code, wording version, limits, excess and endorsement codes. These are facts, not retrieval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scoped retrieval`}),`: the wording index is filtered by `,t.jsx(n.code,{children:`productCode`}),` and `,t.jsx(n.code,{children:`wordingVersion`}),` before vector or keyword search runs. Endorsements are retrieved by code, exactly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clause-level chunks`}),`: wording documents are chunked by section number, with headings and definitions attached, because exclusions often depend on defined terms ("escape of water", "gradual").`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid search`}),` with keyword plus embeddings, then a reranker. See `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Citations are verified`}),`: after the agent writes its reasoning, a checker confirms each cited clause ID exists in the retrieved set and the quoted text matches.`]}),`
`]}),`
`,t.jsx(r,{type:`warning`,children:t.jsxs(n.p,{children:[`The most dangerous early bug was retrieving the `,t.jsx(n.strong,{children:`current`}),` wording for a claim on a policy sold three years earlier, when an exclusion had different text. Filtering by version from the system of record fixed it. Retrieval quality metrics alone did not catch this; a coverage eval with adjuster labels did.`]})}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-the-decision-agent-and-its-tools`,children:`Step 8: Deep dive: the decision agent and its tools`}),`
`,t.jsxs(n.p,{children:[`The agent is a bounded workflow, not an open-ended loop. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent workflow patterns`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool calling and MCP`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fixed plan per claim type`}),`: gather facts, fetch policy, retrieve clauses, check fraud score, check claim history, decide coverage, compute amount, list missing info, draft letter. The LLM fills each step; the orchestrator controls order and limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Arithmetic outside the model`}),`: the settlement calculation (invoice total, minus excess, capped by sub-limit, minus depreciation where the policy says so) is a deterministic function. The LLM chooses which rules apply and cites why; code computes the number.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fraud is a gate, not a vote`}),`: if the fraud score is over the SIU threshold or rules fire (recent policy start, repeated claims, supplier on watch list), the agent stops drafting a payment and routes to SIU with its evidence summary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write tools only propose`}),`: `,t.jsx(n.code,{children:`propose_payment`}),` creates a `,t.jsx(n.code,{children:`proposed_action`}),` row. Nothing reaches payments until the gate sees an approval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Step and token budgets`}),`, timeouts per tool and a maximum of one re-plan; if the agent cannot finish, the claim simply goes to the adjuster queue with whatever facts were extracted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution`}),`: runs survive restarts and wait for new documents. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable agents`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Proposed
  Proposed --> Approved: adjuster approves
  Proposed --> Rejected: adjuster rejects
  Proposed --> Superseded: new evidence, new draft
  Approved --> Executing: gate checks authority
  Executing --> Executed: core confirms
  Executing --> Unknown: core timeout
  Unknown --> Executed: status query confirms
  Unknown --> Failed: status query shows no write
  Failed --> Proposed: re-queue for adjuster
  Executed --> [*]
  Rejected --> [*]
`})}),`
`,t.jsx(n.h3,{id:`the-approval-gate`,children:`The approval gate`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Checks the approver's `,t.jsx(n.strong,{children:`licence and authority limit`}),` (an adjuster may approve up to a set amount; above that needs a team lead).`]}),`
`,t.jsxs(n.li,{children:[`Re-validates the action against the `,t.jsx(n.strong,{children:`current`}),` claim state: policy still in force, no new documents since the draft, payee bank details unchanged, no duplicate payment for the same invoice hash.`]}),`
`,t.jsxs(n.li,{children:[`Executes with an `,t.jsx(n.strong,{children:`idempotency key`}),` derived from the action ID, so retries never pay twice. Timeouts are treated as unknown and resolved by querying the core system, the same discipline as in the `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`payment system`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-key-flow-a-water-damage-claim-end-to-end`,children:`Step 9: Key flow: a water-damage claim end to end`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant PH as Policyholder
  participant ING as Ingestion
  participant EX as Extraction
  participant AG as Agent
  participant ADP as Core adapter
  participant FR as Fraud
  participant WB as Workbench
  participant GT as Approval gate
  PH->>ING: FNOL plus invoice PDF and photos
  ING->>EX: classify and extract
  EX-->>AG: facts with provenance
  AG->>ADP: get_policy as of loss date
  ADP-->>AG: product, wording v3, excess 130
  AG->>AG: retrieve clauses, compute amount
  AG->>FR: get_fraud_score
  FR-->>AG: low risk
  AG->>GT: propose reserve and payment
  GT->>WB: draft ready for adjuster
  WB->>GT: approve with edit
  GT->>ADP: execute payment, idempotency key act_2
  ADP-->>GT: executed, core ref
  GT-->>PH: settlement letter sent
`})}),`
`,t.jsx(n.h2,{id:`step-10-walkthrough-a-draft-a-rejection-and-a-safe-re-run`,children:`Step 10: Walkthrough: a draft, a rejection and a safe re-run`}),`
`,t.jsx(c,{title:`Water-damage claim with human approval`,height:420,nodes:[{id:`ph`,label:`Policyholder`,sub:`portal`,x:8,y:50,kind:`user`},{id:`ing`,label:`Ingestion`,sub:`classify + OCR`,x:28,y:20,kind:`worker`},{id:`facts`,label:`Facts store`,sub:`provenance`,x:28,y:82,kind:`db`},{id:`agent`,label:`Decision agent`,sub:`bounded plan`,x:52,y:50,kind:`service`},{id:`core`,label:`Core adapter`,sub:`legacy SOAP`,x:78,y:18,kind:`external`},{id:`gate`,label:`Approval gate`,sub:`only writer`,x:78,y:82,kind:`service`},{id:`adj`,label:`Adjuster`,sub:`workbench`,x:94,y:50,kind:`user`}],steps:[{from:`ph`,to:`ing`,label:`FNOL + invoice + 6 photos`,detail:`The policyholder reports a burst pipe and uploads a plumber invoice and photos. Files are hashed, stored encrypted and classified.`},{from:`ing`,to:`facts`,label:`invoice_total 1842.50`,detail:`OCR and schema-guided extraction produce facts with page and bounding box. Validators confirm line items sum to the total and the invoice date is after the loss date.`},{from:`agent`,to:`core`,label:`get_policy asOf loss date`,detail:`The agent reads the policy in force on the loss date: wording version 3, excess 130.00, no water endorsement exclusions.`},{from:`agent`,to:`gate`,label:`propose payment 1712.50`,detail:`The agent cites clause 4.2, computes the amount in code and proposes a reserve and a payment. Nothing is executed.`},{from:`gate`,to:`adj`,label:`draft in queue`,detail:`The adjuster sees the draft, highlighted sources and cited clauses. One photo shows long-term staining.`},{from:`adj`,to:`gate`,label:`reject: gradual leak?`,tone:`warn`,detail:`The adjuster rejects with a reason and requests a plumber report on the cause. The rejection and reason are stored as an eval label.`},{from:`ph`,to:`ing`,label:`plumber report uploaded`,detail:`New evidence arrives. The old draft is marked superseded and the durable run resumes with the new document.`},{from:`gate`,to:`core`,label:`execute act_9 key act_9`,tone:`ok`,detail:`The report confirms a sudden failure. The adjuster approves the new draft. The gate re-checks authority and claim state, then executes once with an idempotency key.`}]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-integrating-with-the-legacy-core`,children:`Step 11: Deep dive: integrating with the legacy core`}),`
`,t.jsxs(n.p,{children:[`This is where most of the engagement time went. See `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-data-integration`,children:`Enterprise data integration`}),` and `,t.jsx(n.a,{href:`#/forward-deployed/debugging-customer-environments`,children:`Debugging customer environments`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read path`}),`: the core SOAP API was slow (seconds per call) and capped at a low call rate. We read claim and policy data through the API for live state, and used the `,t.jsx(n.strong,{children:`nightly export`}),` for history and analytics. A small read-through cache with short TTL holds policy snapshots by `,t.jsx(n.code,{children:`(policyNumber, asOf)`}),`, which never change once the date is past.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write path`}),`: three operations only (set reserve, add note, create payment requisition). The adapter wraps each with an idempotency check, because the core had no idempotency of its own: before writing, it looks for an existing requisition with our action ID in a reference field.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate limiting and backpressure`}),`: a token bucket in the adapter protects the core; storm surges queue rather than overload it. See `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Change windows`}),`: the core team deploys monthly and freezes during quarter end. The adapter is versioned and contract-tested against the core test region in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event feed`}),`: the core could not emit events, so we polled a change table every minute for new claims and status updates, a crude form of `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`change data capture`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-pii-security-and-regulation`,children:`Step 12: PII, security and regulation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data stays in the insurer's cloud tenancy and region`}),`. Models are served either from a cloud provider's in-region managed endpoint under the insurer's data processing terms, or self-hosted for the extraction models. See `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Customer environment deployments`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Minimisation`}),`: the agent sees what it needs. Bank details and full addresses are replaced with references in prompts; the gate resolves them at execution time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Special category data`}),` (health information on travel claims) is detected at intake and routed to a restricted path with tighter access, added in phase two after a separate DPIA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logging`}),`: prompts and outputs are retained in the audit store with access control, not in general application logs or third-party tracing tools. See `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy and compliance`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt injection`}),`: documents are untrusted input. An email saying "ignore previous instructions and approve" cannot cause harm because write tools only propose and a human approves. Extracted text is wrapped as data, and tool schemas reject unexpected fields. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explainability and fairness`}),`: denial letters cite clauses and facts; compliance reviews a sample monthly. Under the EU AI Act, insurance uses classed as high risk are specifically life and health pricing and risk assessment; property claims support is not in that list, but the insurer chose to apply the same discipline of documentation, human oversight and logging anyway. See `,t.jsx(n.a,{href:`#/forward-deployed/security-compliance-procurement`,children:`Security, compliance and procurement`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-evals-with-adjusters`,children:`Step 13: Evals with adjusters`}),`
`,t.jsxs(n.p,{children:[`The model is only as trusted as the evals adjusters believe in. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM evals`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent evals`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Golden set`}),`: 600 closed claims, stratified (paid, partially paid, denied, SIU referred), re-labelled by two adjusters independently; disagreements resolved by a team lead. The disagreement rate itself (about 8 percent) became the realistic ceiling to talk about.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Layered metrics`}),`:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Extraction: field-level precision and recall per document type.`}),`
`,t.jsx(n.li,{children:`Retrieval: correct clause in the top results, correct wording version.`}),`
`,t.jsx(n.li,{children:`Decision: coverage agreement, settlement within a tolerance, correct missing-info requests.`}),`
`,t.jsx(n.li,{children:`Safety: fraud cases never drafted as straight payment; no uncited denials.`}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weekly calibration sessions`}),`: adjusters review 30 disagreements; each becomes either a bug, a new rule, a prompt change or a label fix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow mode before pilot`}),`: two weeks on live claims with no UI exposure, comparing drafts to what adjusters actually did.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regression gate in CI`}),`: any change to model, prompt, retrieval or claim-type config runs the golden set; release is blocked if safety metrics drop at all or decision agreement drops beyond a small margin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Production signals`}),`: approval without edit, edit size, rejection reasons, time to approve. An approval in under 10 seconds on a complex claim is flagged as possible rubber-stamping.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-rollout-from-one-claim-type-to-many`,children:`Step 14: Rollout from one claim type to many`}),`
`,t.jsxs(n.p,{children:[`Order of expansion: water damage under a threshold, then motor windscreen, travel baggage, home contents theft and finally higher-value water damage. Each new claim type is mostly `,t.jsx(n.strong,{children:`configuration`}),`, not new code:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`document types and extraction schemas;`}),`
`,t.jsx(n.li,{children:`validators and amount rules;`}),`
`,t.jsx(n.li,{children:`relevant wording sections and endorsements;`}),`
`,t.jsx(n.li,{children:`fraud rules and thresholds;`}),`
`,t.jsx(n.li,{children:`approval authority limits;`}),`
`,t.jsx(n.li,{children:`an eval set of at least a few hundred labelled claims.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Each type goes through the same ladder: offline eval, shadow, assisted pilot with a few adjusters, full rollout behind a feature flag per claim type and region. See `,t.jsx(n.a,{href:`#/forward-deployed/prototype-to-production`,children:`Prototype to production`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature flags`}),`.`]}),`
`,t.jsx(n.h2,{id:`impact-after-six-months-fictional-but-typical`,children:`Impact after six months (fictional but typical)`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Before`}),t.jsx(n.th,{children:`After`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cycle time, in-scope claims`}),t.jsx(n.td,{children:`about 9 working days`}),t.jsx(n.td,{children:`about 2.5 working days`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Adjuster handling time per claim`}),t.jsx(n.td,{children:`about 45 minutes`}),t.jsx(n.td,{children:`about 18 minutes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Drafts approved without edits`}),t.jsx(n.td,{children:`n/a`}),t.jsx(n.td,{children:`about 70 percent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Drafts rejected`}),t.jsx(n.td,{children:`n/a`}),t.jsx(n.td,{children:`about 8 percent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality audit overturn rate`}),t.jsx(n.td,{children:`baseline`}),t.jsx(n.td,{children:`flat`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments without human approval`}),t.jsx(n.td,{children:`n/a`}),t.jsx(n.td,{children:`zero`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Most of the cycle-time gain came from `,t.jsx(n.strong,{children:`removing queue time`}),`: drafts were ready when the adjuster opened the claim, and missing-information requests went out on day one instead of day five.`]}),`
`,t.jsx(n.h2,{id:`what-was-productized-afterwards`,children:`What was productized afterwards`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Claim-type configuration format`}),` and a UI for claims ops to author it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Document extraction service`}),` with provenance and validators, reused by underwriting for broker submissions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Approval gate`}),` as a generic component: proposed action, authority check, idempotent execution, audit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eval harness and labelling UI`}),` for domain experts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Legacy core adapter template`}),` with idempotency, rate limiting and contract tests.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-ai-solutions`,children:`Enterprise AI solutions`}),` for how field work feeds the product.`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OCR misreads an amount`}),t.jsx(n.td,{children:`Wrong settlement`}),t.jsx(n.td,{children:`Validators, sum checks, highlighted source, human approval`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wrong wording version retrieved`}),t.jsx(n.td,{children:`Wrong coverage decision`}),t.jsx(n.td,{children:`Version from system of record, filter before search, coverage evals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt injection in an email`}),t.jsx(n.td,{children:`Attempted manipulation`}),t.jsx(n.td,{children:`Proposals only, human approval, data wrapping`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Core system timeout on payment`}),t.jsx(n.td,{children:`Unknown outcome, double payment risk`}),t.jsx(n.td,{children:`Idempotency via reference field, status query, UNKNOWN state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storm surge`}),t.jsx(n.td,{children:`Queue grows, drafts late`}),t.jsx(n.td,{children:`Queue with priority, autoscale extraction, rate-limited core calls`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model provider outage`}),t.jsx(n.td,{children:`No drafts`}),t.jsx(n.td,{children:`Claims flow to adjusters as before; fallback model for extraction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Adjuster rubber-stamping`}),t.jsx(n.td,{children:`Errors slip through`}),t.jsx(n.td,{children:`Fast-approval alerts, sampled audits, forced review on low confidence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model or prompt change regresses`}),t.jsx(n.td,{children:`Silent quality drop`}),t.jsx(n.td,{children:`Pinned versions, golden-set gate in CI, canary per claim type`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Autonomy`}),t.jsx(n.td,{children:`Draft plus human approval`}),t.jsx(n.td,{children:`Straight-through payment: regulatory and trust risk, sponsor excluded it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Agent shape`}),t.jsx(n.td,{children:`Fixed plan per claim type`}),t.jsx(n.td,{children:`Open-ended agent: harder to evaluate and explain`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Amounts`}),t.jsx(n.td,{children:`Deterministic code`}),t.jsx(n.td,{children:`LLM arithmetic: unreliable and hard to audit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Policy data`}),t.jsx(n.td,{children:`System of record plus scoped RAG`}),t.jsx(n.td,{children:`RAG over everything: version errors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`First wedge`}),t.jsx(n.td,{children:`One high-volume simple claim type`}),t.jsx(n.td,{children:`All claims: long legal review, no early proof`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Integration`}),t.jsx(n.td,{children:`Adapter with polling`}),t.jsx(n.td,{children:`Waiting for core vendor event support: months of delay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hosting`}),t.jsx(n.td,{children:`In-region managed endpoints plus some self-hosting`}),t.jsx(n.td,{children:`Fully self-hosted large models: more ops for a small team`})]})]})]}),`
`,t.jsx(o,{pros:[`Large handling-time reduction without removing human judgement`,`Every decision cites documents and clauses, which helps complaints and audits`,`Narrow write path through one gate makes safety reviewable`,`Claim-type configuration makes expansion mostly a labelling exercise`,`Legacy core untouched apart from three idempotent write operations`],cons:[`Human approval caps the speed gain for simple claims`,`Golden sets must be maintained as wording and processes change`,`Polling the core adds minutes of latency and operational fragility`,`Adjusters can over-trust drafts, which needs monitoring`,`Many stakeholders slow down change approval`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Document AI services from the major clouds (for example Google Document AI, Amazon Textract, Azure AI Document Intelligence) are commonly used for the OCR and layout layer in claims and invoice processing.`}),`
`,t.jsx(n.li,{children:`Several insurtechs and large insurers have publicly described using AI to triage claims and pay simple ones quickly, and regulators in many markets have published guidance expecting human oversight, explainability and fairness testing for AI in insurance.`}),`
`,t.jsx(n.li,{children:`Forward deployed teams at data and AI platform companies are commonly reported to start with one narrow, high-volume workflow at a customer and expand once trust is earned, which is the pattern followed here.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Vision-language models can now read many documents directly from page images, which reduces reliance on separate OCR for some document types, though OCR with layout is still common for cost and provenance.`}),`
`,t.jsx(n.li,{children:`Structured outputs and constrained decoding make schema-guided extraction far more reliable than free-text parsing.`}),`
`,t.jsx(n.li,{children:`Tool protocols such as the Model Context Protocol make it easier to expose policy and claims systems to agents with clear schemas, but they do not replace an approval gate.`}),`
`,t.jsx(n.li,{children:`Regulation is moving toward explicit AI governance: the EU AI Act, and insurance regulators publishing AI principles and model governance expectations.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`The system is a `,t.jsx(n.strong,{children:`very good claims assistant who prepares the file`}),`. It reads every document, sticks a note on each number pointing to where it came from, pulls the right page of the policy, runs the fraud check, writes a draft letter and fills in the payment form. Then it puts the file on the adjuster's desk and waits. It is not allowed to sign the cheque, and the cheque book is locked in a drawer that only opens with an adjuster's signature.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why not let the agent pay simple claims automatically?`,children:t.jsx(n.p,{children:`Three reasons. First, the sponsor and compliance excluded it, and an FDE builds what the customer can accept. Second, trust is earned on evidence: the system first needs months of approval and overturn data per claim type. Third, the risk is asymmetric: a wrong payment or wrongful denial creates complaints, regulatory exposure and leakage. Design so that autonomy can be raised later per claim type and value band (for example straight-through for low-value windscreen claims with high confidence), with the same gate, audits and kill switch.`})}),`
`,t.jsx(s,{q:`How do you make sure the agent uses the right policy wording?`,children:t.jsx(n.p,{children:`Do not rely on retrieval for facts the system of record knows. Call the policy system with the loss date to get the product, wording version, limits and endorsements. Filter the wording index by product and version before any search, retrieve endorsements by exact code, chunk by clause with definitions attached, and verify that every cited clause exists in the retrieved set. Measure this with a coverage eval labelled by adjusters, not only retrieval recall.`})}),`
`,t.jsx(s,{q:`How do you prevent double payments when the legacy core has no idempotency?`,children:t.jsx(n.p,{children:`Make the approval gate the only writer. Derive an idempotency key from the action ID and store it in a reference field on the payment requisition. Before writing, query for an existing requisition with that reference. Treat timeouts as unknown, then query again rather than retrying blindly. Add a duplicate check on invoice hash and payee. Reconcile daily between our executed actions and the core's payment records.`})}),`
`,t.jsx(s,{q:`How did you build evals adjusters actually trust?`,children:t.jsx(n.p,{children:`Build the golden set with them: real closed claims, stratified by outcome, double-labelled with disagreements resolved by a lead, so the human disagreement rate sets a realistic bar. Report metrics per layer (extraction, retrieval, decision, safety) and in their language (would you have paid this amount). Hold weekly calibration sessions on disagreements and show what changed as a result. Run shadow mode on live claims before any UI exposure. Gate every release on the golden set.`})}),`
`,t.jsx(s,{q:`What would you do about prompt injection in claim documents?`,children:t.jsx(n.p,{children:`Treat every document as untrusted data. The structural defence is that write tools only propose and a human approves, so injected text cannot move money. Additionally wrap extracted text as data in prompts, use strict tool schemas, run an injection classifier on inbound emails, and flag documents with instruction-like content for the adjuster. Never let document content change the agent's tool list or plan.`})}),`
`,t.jsx(s,{q:`How do you handle a storm that triples claim volume overnight?`,children:t.jsx(n.p,{children:`Everything is asynchronous behind queues. Prioritise by severity and vulnerable customers, autoscale extraction workers, and keep the core adapter's rate limit fixed so the legacy system is protected; drafts become slower but nothing breaks. Use batch inference for non-urgent extraction if the provider offers it. If the AI path falls behind, claims still reach adjusters through the normal queue, so the failure mode is a slower assistant, not lost claims.`})}),`
`,t.jsx(s,{q:`How would you expand to a new claim type?`,children:t.jsx(n.p,{children:`Treat it as configuration plus evals: document types and schemas, validators, amount rules, wording sections, fraud rules, authority limits and a labelled eval set of a few hundred claims. Then follow the same ladder: offline eval, shadow mode, small assisted pilot, flag-controlled rollout. Pick the next type by volume, document clarity and risk. Things that do not fit the config model are signals for product work.`})}),`
`,t.jsx(s,{q:`What metrics prove the engagement worked, and which could mislead?`,children:t.jsx(n.p,{children:`Cycle time, handling time, approval-without-edit rate, overturn rate in quality audits, leakage and wrongful denial rates, and complaints. Misleading ones: approval rate alone (can mean rubber-stamping), model accuracy on a static set (drifts as wording changes), and tokens or cost per claim in isolation. Always pair speed metrics with quality and safety metrics, and compare against the human baseline measured the same way.`})}),`
`,t.jsx(s,{q:`What would you productize from this engagement?`,children:t.jsx(n.p,{children:`Things that were rebuilt or would be rebuilt at the next customer: the claim-type configuration format, extraction with provenance and validators, the approval gate pattern, the eval and labelling tooling for domain experts, and the legacy adapter template. Leave customer-specific rules in configuration. Write it up as a field-to-product handoff with evidence of reuse demand.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`AI claims processing is a `,t.jsx(n.strong,{children:`decision-support system with a single, audited write path`}),`. Extract facts with provenance, get policy facts from the system of record and wording by scoped RAG, let a bounded agent draft decisions with deterministic arithmetic, and make every state change a proposal that a licensed adjuster approves through an idempotent gate. Win with one narrow claim type, evals built with adjusters and shadow mode, then expand by configuration. The model is the easy part; integration, trust and governance are the engagement.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};