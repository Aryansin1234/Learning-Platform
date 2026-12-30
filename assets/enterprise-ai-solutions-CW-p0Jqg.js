import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Building AI Solutions for Enterprise Customers`,summary:`How forward deployed engineers ship LLM and agent systems that enterprises actually adopt: picking the first use case, eval-first delivery with a golden set built by the customer's experts, choosing RAG vs agents vs fine-tuning, permissions-aware data access, human-in-the-loop design, measuring business impact, cost modelling, change management and the failure patterns that kill enterprise AI projects.`,level:`Intermediate`,tags:[`forward deployed`,`enterprise AI`,`LLM`,`RAG`,`agents`,`evals`,`golden set`,`human in the loop`,`ROI`,`cost modelling`,`change management`,`permissions`],order:8};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Most enterprise AI projects fail not because the model is weak but because the `,t.jsx(n.strong,{children:`use case is wrong`}),`, `,t.jsx(n.strong,{children:`nobody defined "good"`}),`, the system `,t.jsx(n.strong,{children:`ignores permissions`}),`, users `,t.jsx(n.strong,{children:`do not trust it`}),`, or `,t.jsx(n.strong,{children:`nobody measured impact`}),`. An FDE avoids this by picking a `,t.jsx(n.strong,{children:`narrow, frequent, measurable`}),` first use case, building a `,t.jsx(n.strong,{children:`golden evaluation set with the customer's own experts before building the system`}),`, choosing the `,t.jsx(n.strong,{children:`simplest architecture`}),` that passes the evals (prompting, then RAG, then workflows or agents, fine-tuning last), enforcing `,t.jsx(n.strong,{children:`source permissions`}),` end to end, designing `,t.jsx(n.strong,{children:`human-in-the-loop`}),` review where errors are costly, and reporting `,t.jsx(n.strong,{children:`business metrics`}),` (time saved, accuracy, deflection, cost per task) that the sponsor can take to their leadership.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`enterprise AI solution`}),` is an LLM-based system (assistant, extraction pipeline, workflow automation or agent) deployed into a customer's real business process, on their data, under their security rules, used by their staff, with an owner and a measurable outcome.`]}),`
`,t.jsxs(n.p,{children:[`It differs from a demo in five ways: it runs on `,t.jsx(n.strong,{children:`messy real data`}),`, it respects `,t.jsx(n.strong,{children:`who may see what`}),`, it is `,t.jsx(n.strong,{children:`evaluated`}),` against criteria the business agreed to, it `,t.jsx(n.strong,{children:`fits into existing tools`}),` and workflows, and someone is `,t.jsx(n.strong,{children:`accountable`}),` for its outputs.`]}),`
`,t.jsxs(n.p,{children:[`Background reading: `,t.jsx(n.a,{href:`#/ai-llm/how-llms-work`,children:`How LLMs Work`}),`, `,t.jsx(n.a,{href:`#/ai-llm/prompt-engineering`,children:`Prompt Engineering`}),`, `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI Agents`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pilot purgatory`}),` is the most common outcome of enterprise AI: an impressive demo, a pilot with a few enthusiasts, and no production rollout. FDE roles exist largely to get past it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business sponsors need numbers.`}),` A budget renewal needs "cut average handling time by 30%" rather than "users like it".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trust is the adoption bottleneck.`}),` Expert users (adjusters, lawyers, engineers) will ignore a system that is confidently wrong twice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data and permissions dominate effort.`}),` In practice most of the work is connecting to systems, cleaning documents and enforcing access, not prompting (see `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-data-integration`,children:`Enterprise Data Integration`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Costs scale with usage.`}),` A solution that costs a few dollars per task can be great value for a lawyer's hour and a disaster for a password-reset ticket.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-delivery-loop`,children:`The delivery loop`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Eval-first delivery loop for an enterprise AI use case
flowchart LR
  DISC["Discovery · process and pain"] --> PICK["Pick use case · score candidates"]
  PICK --> GOLD["Golden set with experts"]
  GOLD --> BASE["Baseline · current process and simple prompt"]
  BASE --> BUILD["Build simplest architecture"]
  BUILD --> EVAL{"Passes agreed bar?"}
  EVAL -- "no" --> ERR["Error analysis"]
  ERR --> BUILD
  EVAL -- "yes" --> PILOT["Shadow then assisted pilot"]
  PILOT --> MEASURE["Measure business metrics"]
  MEASURE --> SCALE["Roll out and hand over"]
  PILOT -- "new failure cases" --> GOLD
`})}),`
`,t.jsx(n.h2,{id:`step-1-picking-the-right-first-use-case`,children:`Step 1: Picking the right first use case`}),`
`,t.jsxs(n.p,{children:[`The first use case decides whether there is a second. Discovery (see `,t.jsx(n.a,{href:`#/forward-deployed/customer-discovery`,children:`Customer Discovery`}),`) usually produces a long wish list. Score each candidate:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Criterion`}),t.jsx(n.th,{children:`Good sign`}),t.jsx(n.th,{children:`Bad sign`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Frequency`}),t.jsx(n.td,{children:`Hundreds or thousands of times a week`}),t.jsx(n.td,{children:`A few times a quarter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Measurability`}),t.jsx(n.td,{children:`Clear baseline: minutes per task, error rate, backlog`}),t.jsx(n.td,{children:`"Make people more productive"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Error cost`}),t.jsx(n.td,{children:`Mistakes are caught and cheap, or a human reviews anyway`}),t.jsx(n.td,{children:`One wrong answer means a regulatory breach`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data access`}),t.jsx(n.td,{children:`Data is reachable this month with approvals in progress`}),t.jsx(n.td,{children:`Data lives in a system nobody can grant access to`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Expert availability`}),t.jsx(n.td,{children:`Two or three experts can give a few hours a week`}),t.jsx(n.td,{children:`Experts are too busy to define "correct"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Language-shaped task`}),t.jsx(n.td,{children:`Reading, summarising, extracting, drafting, classifying`}),t.jsx(n.td,{children:`Precise arithmetic or optimisation better done by code`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sponsor`}),t.jsx(n.td,{children:`A named leader owns the metric`}),t.jsx(n.td,{children:`Innovation team with no business owner`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Workflow fit`}),t.jsx(n.td,{children:`Output lands in a tool users already use`}),t.jsx(n.td,{children:`Requires a new standalone app nobody opens`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Strong first use cases are commonly `,t.jsx(n.strong,{children:`extraction and triage`}),` (pull fields from documents, route tickets), `,t.jsx(n.strong,{children:`drafting with review`}),` (first draft of a response, report or summary that an expert edits), and `,t.jsx(n.strong,{children:`expert search`}),` (answer questions over a large, permissioned document base with citations). Weak first use cases are fully autonomous decisions with high error cost, or vague "copilot for everything" projects.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Simple scoring used in a discovery workshop; weights agreed with the sponsor
CRITERIA = {"frequency": 3, "measurable": 3, "error_tolerance": 2,
            "data_ready": 3, "experts": 2, "llm_fit": 2, "sponsor": 3}

def score(candidate: dict[str, int]) -> int:
    # each criterion rated 1 to 5 by the team
    return sum(CRITERIA[k] * candidate[k] for k in CRITERIA)

candidates = {
    "claims document extraction": dict(frequency=5, measurable=5, error_tolerance=4,
                                       data_ready=4, experts=4, llm_fit=5, sponsor=5),
    "autonomous claim approval":  dict(frequency=5, measurable=4, error_tolerance=1,
                                       data_ready=3, experts=3, llm_fit=3, sponsor=4),
    "strategy copilot for execs": dict(frequency=1, measurable=1, error_tolerance=3,
                                       data_ready=2, experts=1, llm_fit=4, sponsor=3),
}
for name, c in sorted(candidates.items(), key=lambda kv: -score(kv[1])):
    print(f"{score(c):3d}  {name}")
`})}),`
`,t.jsx(n.h2,{id:`step-2-eval-first-delivery`,children:`Step 2: Eval-first delivery`}),`
`,t.jsxs(n.p,{children:[`Build the evaluation `,t.jsx(n.strong,{children:`before`}),` the system. Without it, every demo is anecdote and every prompt change is a guess. The methods are covered in `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`; this section is about doing it `,t.jsx(n.strong,{children:`with the customer`}),`.`]}),`
`,t.jsx(n.h3,{id:`building-the-golden-set-with-the-customers-experts`,children:`Building the golden set with the customer's experts`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sample real inputs`}),`, stratified: common cases, known hard cases, edge cases, and inputs that should be refused or escalated. Start with 50 to 200 examples; quality beats quantity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Have experts write or approve the expected output`}),`, or for open-ended tasks, a `,t.jsx(n.strong,{children:`rubric`}),` of what a good answer must contain and must not contain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure expert agreement.`}),` If two senior adjusters disagree on 20% of cases, the system cannot be expected to exceed that, and the disagreement is itself a valuable discovery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agree the bar in writing`}),` with the sponsor: "field-level accuracy of at least 95% on required fields, zero invented policy numbers, escalation on all fraud indicators".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version the set`}),` and add every production failure to it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protect it`}),`: golden sets contain customer data, so store them under the same controls as production.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# golden/claims-extraction/case-0147.yaml
id: case-0147
source: claim_88213/attachments/repair_estimate.pdf
stratum: hard - handwritten totals
expected:
  policy_number: "PX-4471-2290"
  incident_date: "2026-03-14"
  repair_total: 4812.50
  injury_reported: false
must_not:
  - invent a policy number when none is visible
rubric_notes: "Total is handwritten at bottom right, typed subtotal excludes tax"
labelled_by: [senior_adjuster_a, senior_adjuster_b]
agreement: full
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Minimal eval harness: field accuracy plus hard-failure checks
import yaml, glob, json

def run_eval(extract_fn, path="golden/claims-extraction/*.yaml"):
    total, correct, hard_fail = 0, 0, []
    for f in glob.glob(path):
        case = yaml.safe_load(open(f))
        got = extract_fn(case["source"])
        for field, want in case["expected"].items():
            total += 1
            correct += int(got.get(field) == want)
        if case["expected"].get("policy_number") is None and got.get("policy_number"):
            hard_fail.append(case["id"])  # invented a value
    return {"field_accuracy": correct / total, "hard_failures": hard_fail}

print(json.dumps(run_eval(my_pipeline), indent=2))
`})}),`
`,t.jsx(n.h3,{id:`baselines`,children:`Baselines`}),`
`,t.jsxs(n.p,{children:[`Always measure two baselines: the `,t.jsx(n.strong,{children:`current human process`}),` (accuracy, time, cost per task, from a sample) and the `,t.jsx(n.strong,{children:`simplest model approach`}),` (one prompt, no retrieval). Many projects discover the current process is less accurate than assumed, which changes the conversation from "is AI perfect" to "is AI plus review better than today".`]}),`
`,t.jsx(n.h2,{id:`step-3-choosing-rag-vs-agents-vs-fine-tuning`,children:`Step 3: Choosing RAG vs agents vs fine-tuning`}),`
`,t.jsxs(n.p,{children:[`Choose the `,t.jsx(n.strong,{children:`simplest approach that meets the bar`}),`, and let error analysis tell you when to add complexity.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Need`}),t.jsx(n.th,{children:`Start with`}),t.jsx(n.th,{children:`Add when`}),t.jsx(n.th,{children:`Details`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Task fits in context, knowledge is general`}),t.jsx(n.td,{children:`Prompting with examples and structured output`}),t.jsx(n.td,{children:`Errors are format or instruction-following`}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`#/ai-llm/prompt-engineering`,children:`Prompt Engineering`}),`, `,t.jsx(n.a,{href:`#/ai-llm/constrained-decoding`,children:`Constrained Decoding`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Answers depend on customer documents`}),t.jsx(n.td,{children:`RAG with citations`}),t.jsx(n.td,{children:`Retrieval misses, multi-hop questions`}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`, `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fixed multi-step process`}),t.jsx(n.td,{children:`Workflow: chained LLM calls in code`}),t.jsx(n.td,{children:`Steps vary by case`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent Workflow Patterns`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Open-ended tasks needing tools and decisions`}),t.jsx(n.td,{children:`Agent with a small tool set`}),t.jsx(n.td,{children:`Single agent overloaded`}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI Agents`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistent style, format, domain jargon at high volume`}),t.jsx(n.td,{children:`Fine-tuning or distillation`}),t.jsx(n.td,{children:`Prompting is too long or too costly`}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`Fine-Tuning`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/fine-tuning-agents`,children:`Fine-Tuning Agents`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Questions over structured data`}),t.jsx(n.td,{children:`Text-to-SQL over a semantic layer`}),t.jsx(n.td,{children:`Business definitions are ambiguous`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/forward-deployed/ontologies-semantic-layer`,children:`Ontologies and Semantic Layer`})})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Decision path, simplest first
flowchart TD
  Q1{"Needs customer-specific knowledge?"} -- "no" --> P["Prompting and structured output"]
  Q1 -- "yes" --> Q2{"Knowledge in documents or in tables?"}
  Q2 -- "documents" --> R["RAG with citations"]
  Q2 -- "tables" --> S["Text-to-SQL over semantic layer"]
  R --> Q3{"Fixed steps or open-ended?"}
  S --> Q3
  P --> Q3
  Q3 -- "fixed" --> W["Workflow in code"]
  Q3 -- "open-ended" --> A["Agent with few tools"]
  W --> Q4{"Evals pass at acceptable cost?"}
  A --> Q4
  Q4 -- "yes" --> SHIP(["Pilot"])
  Q4 -- "no, style or cost" --> FT["Fine-tune or distill"]
  FT --> Q4
`})}),`
`,t.jsx(n.p,{children:`Points interviewers push on:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fine-tuning does not add reliable knowledge.`}),` Use it for behaviour and format; use retrieval for facts that change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workflows before agents.`}),` Most enterprise processes are known sequences. A workflow is cheaper, faster, easier to evaluate and easier to explain to a security reviewer. Use an agent where the path genuinely varies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model choice is a parameter`}),`, not an architecture. Keep it swappable behind a gateway (`,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`) because the customer may require a specific provider or endpoint.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-working-with-customer-data-and-permissions`,children:`Step 4: Working with customer data and permissions`}),`
`,t.jsx(n.h3,{id:`permissions-are-the-hardest-part`,children:`Permissions are the hardest part`}),`
`,t.jsx(n.p,{children:`An assistant that lets a junior employee read the CEO's compensation memo through a clever question ends the project. Rules:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieve as the user, not as the system.`}),` Store source ACLs (users, groups) with each chunk and filter at query time on the requesting user's identity and group memberships, resolved from the customer's identity provider.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sync permission changes`}),`, not just content. A document unshared yesterday must disappear from the index quickly; agree the latency with security.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools act with the user's delegated rights`}),`, for example OAuth on-behalf-of tokens, not a super-user service account.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never put restricted data in shared caches`}),` keyed only by the question (see `,t.jsx(n.a,{href:`#/agentic-ai/prompt-context-caching`,children:`Prompt and Context Caching`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log what was retrieved`}),`, so you can answer "who saw what" during an audit.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Permission-aware retrieval: filter in the vector store, then re-check at source
def retrieve(question: str, user) -> list[Chunk]:
    groups = idp.groups_for(user.id)              # cached for minutes, not hours
    hits = vector_store.search(
        embed(question),
        k=20,
        filter={"acl_principals": {"$in": [user.id, *groups]}},
    )
    # Defence in depth for sensitive sources: confirm access at the source system
    allowed = [h for h in hits if h.sensitivity != "high" or source_acl.can_read(user, h.doc_id)]
    audit.log(user=user.id, question_hash=hash(question), docs=[h.doc_id for h in allowed])
    return allowed[:8]
`})}),`
`,t.jsx(n.h3,{id:`data-realities`,children:`Data realities`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Documents are messy`}),`: scanned PDFs, tables, email threads, duplicated versions. Budget real time for parsing and chunking, and evaluate retrieval separately from generation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business terms are ambiguous`}),`: "active customer" may have three definitions across departments. Capture definitions with the experts (see `,t.jsx(n.a,{href:`#/forward-deployed/ontologies-semantic-layer`,children:`Ontologies and Semantic Layer`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PII and regulated data`}),` need redaction rules, retention limits and possibly residency constraints (see `,t.jsx(n.a,{href:`#/forward-deployed/security-compliance-procurement`,children:`Security Reviews, Compliance and Procurement`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data access approvals take time.`}),` Start requests in week one and build against samples meanwhile.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-5-human-in-the-loop-design-for-trust`,children:`Step 5: Human-in-the-loop design for trust`}),`
`,t.jsx(n.p,{children:`Human review is not a temporary crutch; it is how the system earns the right to more autonomy.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Autonomy grows with measured accuracy, per task type
stateDiagram-v2
  [*] --> Shadow
  Shadow: Shadow · AI runs, humans unaware
  Suggest: Suggest · human decides, AI drafts
  Approve: Approve · AI decides, human confirms
  Auto: Auto · AI acts, sampled audit
  Shadow --> Suggest: offline evals pass
  Suggest --> Approve: acceptance rate high, errors low
  Approve --> Auto: low-risk segment only
  Auto --> Approve: drift or incident
  Approve --> Suggest: accuracy drops
`})}),`
`,t.jsx(n.p,{children:`Design patterns that build trust:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Show sources.`}),` Every claim links to the passage it came from; users verify in one click.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Confidence routing`}),`: high-confidence, low-risk cases go to a fast lane; low confidence or high value goes to a full review. Calibrate thresholds on the golden set, not on the model's self-reported confidence alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Make editing easy`}),`: the draft appears in the tool they already use, and edits are captured as feedback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explain refusals`}),`: "No policy number found in the attachments" is better than a guess.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Segment autonomy`}),`: auto-approve windscreen claims under a threshold; always review bodily injury.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capture disagreement`}),`: when a human overrides the AI, log both and feed them into error analysis and the golden set.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep accountability with a person`}),` for high-impact decisions, which many customers' AI governance policies require anyway.`]}),`
`]}),`
`,t.jsx(l,{title:`From golden set to production: an insurance claims extraction assistant`,height:400,nodes:[{id:`fde`,label:`FDE`,sub:`builds and measures`,x:10,y:50,kind:`user`},{id:`exp`,label:`Senior adjusters`,sub:`domain experts`,x:32,y:15,kind:`user`},{id:`gold`,label:`Golden set`,sub:`180 claims`,x:32,y:85,kind:`db`},{id:`pipe`,label:`Extraction pipeline`,sub:`OCR + LLM + schema`,x:60,y:50,kind:`service`},{id:`queue`,label:`Review queue`,sub:`claims system UI`,x:88,y:20,kind:`queue`},{id:`dash`,label:`Impact dashboard`,sub:`sponsor view`,x:88,y:82,kind:`client`}],steps:[{from:`fde`,to:`exp`,label:`define fields and rubric`,detail:`Three adjusters agree on 14 required fields and what counts as correct, including how to treat handwritten totals and missing policy numbers.`},{from:`exp`,to:`gold`,label:`label 180 real claims`,detail:`Stratified sample: routine auto claims, multi-vehicle, handwritten estimates, foreign-language attachments. Two adjusters label each; they disagree on 7% of fields, which sets a realistic ceiling.`},{from:`fde`,to:`pipe`,label:`baseline: one prompt`,tone:`warn`,detail:`A single prompt with the schema reaches 84% field accuracy and invents a policy number in 3 cases. The human baseline, measured on the same sample, is 93% at 11 minutes per claim.`},{from:`pipe`,to:`gold`,label:`error analysis`,detail:`Errors cluster in OCR of handwriting and in choosing between subtotal and total. The FDE adds a better OCR step, a schema with null allowed, and two worked examples.`},{from:`pipe`,to:`gold`,label:`eval: 96%, 0 invented`,tone:`ok`,detail:`The agreed bar was 95% with zero invented identifiers. It passes. No fine-tuning or agent needed.`},{from:`pipe`,to:`queue`,label:`suggest mode, sources shown`,detail:`Extracted fields prefill the claims form with a link to the page and box each value came from. Low-confidence fields are highlighted for review.`},{from:`queue`,to:`gold`,label:`overrides become new cases`,tone:`warn`,detail:`Adjusters correct 4% of fields. Each override is logged and the hardest ones are added to the golden set, which grows to 260 cases.`},{from:`queue`,to:`dash`,label:`11 to 4 min per claim`,tone:`ok`,detail:`After six weeks, median handling time drops from 11 to 4 minutes with accuracy after review above the human baseline. Cost per claim in model spend is a few cents.`}]}),`
`,t.jsx(n.h2,{id:`step-6-measuring-business-impact`,children:`Step 6: Measuring business impact`}),`
`,t.jsx(n.p,{children:`Agree metrics with the sponsor at the start and measure the baseline before launch.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric family`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`How to measure honestly`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time saved`}),t.jsx(n.td,{children:`Handling time per task, time to first draft, backlog age`}),t.jsx(n.td,{children:`Before and after on the same task mix, or A/B by team`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality`}),t.jsx(n.td,{children:`Field accuracy, error rate after review, rework rate`}),t.jsx(n.td,{children:`Audit samples graded by experts, not by the model alone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deflection`}),t.jsx(n.td,{children:`Share of tickets resolved without a human`}),t.jsx(n.td,{children:`Count only resolved and not reopened within N days`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Adoption`}),t.jsx(n.td,{children:`Weekly active users, acceptance rate of suggestions`}),t.jsx(n.td,{children:`Low acceptance is an early warning`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Risk`}),t.jsx(n.td,{children:`Escalations, compliance findings, incidents`}),t.jsx(n.td,{children:`Track alongside speed so speed is not bought with risk`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost`}),t.jsx(n.td,{children:`Model and infra cost per task, total cost vs value`}),t.jsx(n.td,{children:`Include human review time in the cost`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Pitfalls in measurement: counting `,t.jsx(n.strong,{children:`deflection`}),` when users simply gave up, comparing a pilot of enthusiasts with the average team, and reporting model accuracy instead of `,t.jsx(n.strong,{children:`outcome after review`}),`.`]}),`
`,t.jsx(o,{items:[{value:`50-200`,label:`typical starting golden set size`},{value:`2+`,label:`experts labelling each case to measure agreement`},{value:`2`,label:`baselines: current human process and simplest prompt`},{value:`4-8 wk`,label:`common shadow plus assisted pilot window`},{value:`per task`,label:`the unit for both cost and value`}]}),`
`,t.jsx(n.h2,{id:`step-7-cost-modelling-for-the-customer`,children:`Step 7: Cost modelling for the customer`}),`
`,t.jsxs(n.p,{children:[`Customers ask "what will this cost at full rollout?" long before you know. Build a transparent model with assumptions they can change. The numbers below are `,t.jsx(n.strong,{children:`illustrative placeholders`}),`, not real prices.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Illustrative cost model; replace prices with the customer's contracted rates
from dataclasses import dataclass

@dataclass
class Step:
    name: str
    input_tokens: int
    output_tokens: int
    calls: float          # average calls per task (retries, agent loops)
    in_price: float       # dollars per million input tokens
    out_price: float      # dollars per million output tokens
    cached_share: float = 0.0   # fraction of input served from prompt cache
    cache_discount: float = 0.9

    def cost(self) -> float:
        eff_in = self.input_tokens * (1 - self.cached_share * self.cache_discount)
        return self.calls * (eff_in * self.in_price + self.output_tokens * self.out_price) / 1e6

pipeline = [
    Step("classify",  1_500,   50, 1.0, in_price=0.2, out_price=0.8),
    Step("extract",  12_000,  800, 1.1, in_price=3.0, out_price=15.0, cached_share=0.3),
    Step("verify",    4_000,  200, 1.0, in_price=0.2, out_price=0.8),
]
per_task = sum(s.cost() for s in pipeline)
tasks_per_month = 60_000
infra_monthly = 4_000            # vector DB, compute, observability
review_minutes, loaded_rate = 4, 1.2   # minutes per task, dollars per minute

model_monthly = per_task * tasks_per_month
human_monthly = tasks_per_month * review_minutes * loaded_rate
print(f"model cost per task  \${per_task:.4f}")
print(f"model + infra / mo   \${model_monthly + infra_monthly:,.0f}")
print(f"human review / mo    \${human_monthly:,.0f}  (was 11 min per task before)")
`})}),`
`,t.jsx(n.p,{children:`Things to include and explain:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Calls per task`}),`, not tokens per call. Agents loop and retry; measure the distribution on the golden set, including the long tail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context growth`}),`: RAG and agent contexts grow with history; cap them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Levers`}),`: smaller models for easy steps (`,t.jsx(n.a,{href:`#/agentic-ai/model-routing-cascades`,children:`Model Routing and Cascades`}),`), prompt caching, batch APIs for non-urgent work, trimming context (`,t.jsx(n.a,{href:`#/agentic-ai/token-optimization`,children:`Token Optimization`}),`). The overview is in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost and Latency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human cost`}),` usually dwarfs model cost; the business case is about review minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Price changes`}),`: model prices have historically fallen, but do not promise that; show sensitivity to price and volume.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Who pays`}),`: tokens on the customer's own cloud commitment versus bundled in your price changes how they read the model.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-change-management`,children:`Step 8: Change management`}),`
`,t.jsx(n.p,{children:`A working system that nobody uses is a failed project.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Involve the experts from day one`}),`: the people who labelled the golden set become champions because they shaped it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Position it as removing drudgery`}),`, not replacing judgement, and mean it in the design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Train with real cases`}),`, including where the system is wrong and how to spot it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Put it in the existing workflow`}),`: inside the CRM, ticketing tool, document system or chat tool, not a new tab.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Give feedback loops visible results`}),`: "you flagged this, we fixed it" builds engagement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Address job concerns honestly`}),` with the sponsor and, where relevant, works councils or unions, which in some countries must be consulted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hand over ownership`}),`: a customer team must own prompts, evals, and monitoring after you leave (see `,t.jsx(n.a,{href:`#/forward-deployed/prototype-to-production`,children:`Prototype to Production`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-enterprise-ai-failure-patterns`,children:`Common enterprise AI failure patterns`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`What it looks like`}),t.jsx(n.th,{children:`Prevention`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Demo on clean data`}),t.jsx(n.td,{children:`Great on 10 hand-picked PDFs, fails on real scans`}),t.jsx(n.td,{children:`Golden set from real, stratified production samples`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No definition of good`}),t.jsx(n.td,{children:`Endless debate whether outputs are "good enough"`}),t.jsx(n.td,{children:`Written acceptance bar with the sponsor before building`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Boiling the ocean`}),t.jsx(n.td,{children:`"Copilot for all of operations"`}),t.jsx(n.td,{children:`One narrow use case with a metric`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Permission leak`}),t.jsx(n.td,{children:`Assistant reveals documents user cannot open`}),t.jsx(n.td,{children:`ACL-filtered retrieval, delegated tool auth, red-team tests`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Agent where a workflow would do`}),t.jsx(n.td,{children:`Slow, costly, unpredictable runs`}),t.jsx(n.td,{children:`Workflow first, agent only where paths vary`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Silent regressions`}),t.jsx(n.td,{children:`Quality drops after a prompt or model change`}),t.jsxs(n.td,{children:[`Regression evals in CI, version pinning, production monitoring (`,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps Observability`}),`)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No owner after the FDE leaves`}),t.jsx(n.td,{children:`System decays in months`}),t.jsx(n.td,{children:`Customer team trained to run evals and own changes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost surprise`}),t.jsx(n.td,{children:`Agent loops multiply token spend at scale`}),t.jsx(n.td,{children:`Cost per task measured on the golden set, budgets and alerts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trust collapse`}),t.jsx(n.td,{children:`Two visible confident errors and users stop using it`}),t.jsx(n.td,{children:`Citations, confidence routing, refusals over guesses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Measuring the wrong thing`}),t.jsx(n.td,{children:`Reporting model accuracy, not business outcome`}),t.jsx(n.td,{children:`Outcome metrics after review, measured against a baseline`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-the-eval-first-narrow-use-case-approach`,children:`Advantages and disadvantages of the eval-first, narrow-use-case approach`}),`
`,t.jsx(s,{pros:[`Objective go or no-go decision the sponsor and experts agreed in advance`,`Fast iteration: every change is measured in minutes, not by opinion`,`Experts who built the golden set become the first champions`,`Simplest architecture keeps cost, latency and security review manageable`,`Business metrics justify the next use case and budget`],cons:[`Expert labelling time is scarce and must be negotiated`,`A narrow first use case can look unambitious to executives`,`Golden sets go stale as processes and documents change`,`Rubrics for open-ended outputs are hard to make reliable`,`Human-in-the-loop caps the savings until autonomy is earned`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use LLM solutions`}),` for language-shaped work: reading, extracting, summarising, classifying, drafting, searching, and orchestrating tools around them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use deterministic code`}),` for calculations, rules that are fully specified, and anything with exact legal formulas. Let the LLM call that code as a tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid full autonomy`}),` where errors are costly and hard to detect, until shadow and assisted phases prove accuracy on that segment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid starting`}),` where data access cannot be granted within the engagement, or there is no business owner for the metric.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Write a one-page `,t.jsx(n.strong,{children:`use case brief`}),`: user, task, volume, baseline, metric, acceptance bar, risks, data sources, owner.`]}),`
`,t.jsxs(n.li,{children:[`Build the `,t.jsx(n.strong,{children:`golden set first`}),` and run evals on every change, in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate retrieval and generation separately`}),` in RAG systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Respect source permissions`}),` end to end and log retrievals.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`model, prompt and retrieval config versioned`}),` together, so any output can be reproduced.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace everything`}),` in production with PII redaction, and review samples weekly with an expert.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Show sources and uncertainty`}),` in the UI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Report business metrics`}),` monthly to the sponsor, including cost per task.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan the handover`}),` from the start.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Common enterprise patterns include `,t.jsx(n.strong,{children:`customer support assistants`}),` that draft replies and deflect simple tickets (see `,t.jsx(n.a,{href:`#/agentic-ai/design-support-agent`,children:`Design a Support Agent`}),`), `,t.jsx(n.strong,{children:`internal knowledge assistants`}),` over permissioned documents (see `,t.jsx(n.a,{href:`#/agentic-ai/design-rag-assistant`,children:`Design a RAG Assistant`}),`), `,t.jsx(n.strong,{children:`document extraction`}),` in insurance, banking and logistics, and `,t.jsx(n.strong,{children:`coding assistants`}),` for internal engineering teams.`]}),`
`,t.jsxs(n.li,{children:[`Model providers and AI platform companies increasingly hire `,t.jsx(n.strong,{children:`forward deployed engineers`}),` to work inside customer teams on exactly these problems, reflecting that integration, evaluation and adoption, not model access, are the bottlenecks.`]}),`
`,t.jsxs(n.li,{children:[`A worked example of this whole loop is in `,t.jsx(n.a,{href:`#/forward-deployed/case-insurance-claims-ai`,children:`Case Study: Insurance Claims AI`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evals as a shared contract`}),`: more teams treat the golden set and acceptance bar as part of the statement of work, signed off by the customer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic workflows in back-office processes`}),` are moving from demos to supervised production, with approval steps and durable execution (see `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP and standard tool interfaces`}),` make it faster to connect assistants to enterprise systems, while raising permission and injection questions (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bring-your-own-model`}),` is common: customers want solutions to run on models from their existing cloud agreements, so architectures keep the model swappable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outcome-based pricing`}),` (per resolved ticket, per processed document) is appearing, which makes cost per task modelling central to the commercial discussion.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-approaches`,children:`Comparison with related approaches`}),`
`,t.jsx(i,{items:[{title:`Demo-driven`,tagline:`Impress first, measure later`,points:[`Hand-picked examples`,`Success judged by applause`,`Often stalls in pilot`,`Fast to start, slow to finish`]},{title:`Eval-first FDE delivery`,tagline:`Define good, then build`,points:[`Golden set from real data with experts`,`Agreed acceptance bar`,`Simplest architecture that passes`,`Business metrics against baseline`]},{title:`Platform-first`,tagline:`Build the AI platform, then use cases`,points:[`Gateway, vector DB, guardrails up front`,`Reusable for many teams`,`Months before first value`,`Risk of a platform nobody uses`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Building enterprise AI is like `,t.jsx(n.strong,{children:`training a new hire in a specialist team`}),`. You would not give them the hardest cases on day one. You pick routine work, have senior colleagues define what a good job looks like (golden set), check everything they do at first (suggest mode), let them sign off simple cases once they have proven themselves (approve, then auto), keep spot-checking, and measure whether the team is actually faster. A new hire who is brilliant in the interview (demo) but never gets that onboarding rarely becomes productive.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`A customer wants an AI copilot for their whole operations team. How do you scope the first engagement?`,children:t.jsx(n.p,{children:`Run discovery to map the team's tasks by volume, time spent and pain. Score candidates on frequency, measurability, error tolerance, data readiness, expert availability, fit for language models and sponsorship. Pick one narrow task, for example extracting fields from incoming documents or drafting first responses, with a named owner and a baseline metric. Write a one-page brief with the acceptance bar. Explain to the sponsor that a narrow win with numbers is what funds the broader vision, and keep a backlog of the next use cases so they see the path.`})}),`
`,t.jsx(c,{q:`How do you build an evaluation set with a customer whose experts are busy?`,children:t.jsx(n.p,{children:`Make it efficient. Pre-select a stratified sample of 50 to 200 real cases including hard and edge cases. Pre-fill expected outputs with a model so experts correct rather than write from scratch, while watching for anchoring bias. Have two experts label a subset to measure agreement and calibrate the rubric. Schedule short recurring sessions rather than one big workshop. Agree the acceptance bar with the sponsor in writing. Store the set under production data controls, version it, and add every production failure. Their time is an investment; show them how their labels changed the system.`})}),`
`,t.jsx(c,{q:`When would you choose RAG, an agent or fine-tuning for a customer?`,children:t.jsx(n.p,{children:`Start with prompting and structured output. Add RAG when answers depend on customer documents or facts that change, with citations for trust. Use a workflow when the process is a known sequence, and an agent only when the path varies by case and needs tools and decisions. Consider fine-tuning or distillation when evals show the remaining errors are about consistent style, format or domain conventions, or when a long prompt is too slow or costly at volume; it is not a reliable way to add knowledge. Let error analysis on the golden set drive each step, and keep the model swappable because the customer may mandate a provider.`})}),`
`,t.jsx(c,{q:`How do you make sure an internal knowledge assistant does not leak documents?`,children:t.jsx(n.p,{children:`Ingest source ACLs with every chunk and filter retrieval by the requesting user's identity and groups from the customer's identity provider. Sync permission changes on an agreed schedule, not just content. For highly sensitive sources, recheck access at the source system before returning. Tools act with delegated user tokens rather than a super-user account. Avoid shared caches for permissioned answers. Log retrievals for audit. Test it: create red-team users with limited access and try to extract restricted content directly and via prompt injection in documents.`})}),`
`,t.jsx(c,{q:`How do you design human-in-the-loop so it builds trust rather than just slowing things down?`,children:t.jsx(n.p,{children:`Start in shadow mode to measure without risk, then suggest mode where humans decide with AI drafts that show sources. Route by confidence and risk: easy, low-value cases get a fast confirmation, hard or high-value cases get full review. Make edits easy and capture overrides as feedback for error analysis and the golden set. Grant more autonomy per segment once acceptance rates and audit samples prove accuracy, and fall back automatically when drift appears. Keep a named person accountable for high-impact decisions. Trust grows when users can verify quickly and see that their corrections matter.`})}),`
`,t.jsx(c,{q:`The sponsor asks for the ROI of the pilot. What do you report?`,children:t.jsx(n.p,{children:`Outcome metrics against the baseline measured before launch: handling time per task, accuracy or error rate after review (graded by experts on an audit sample), deflection that stayed resolved, adoption and acceptance rates, and any risk signals. Then cost: model and infrastructure cost per task, plus human review time, compared with the previous fully manual cost. Project to full volume with stated assumptions and a sensitivity range. Be honest about caveats such as enthusiastic pilot users. A clear per-task cost and value comparison is what the sponsor can defend to finance.`})}),`
`,t.jsx(c,{q:`How would you estimate the running cost of an agent before production?`,children:t.jsx(n.p,{children:`Run the agent over the golden set and record, per task, the number of model calls, input and output tokens per call, tool calls and retries, and look at the distribution, not just the mean, because loops create a long tail. Multiply by the customer's contracted prices, add infrastructure (vector store, compute, observability) and human review time, and scale by projected volume. Show levers: smaller models for easy steps, prompt caching, batching, context trimming, step limits. Add budgets and alerts per tenant so a loop cannot run up a surprise bill.`})}),`
`,t.jsx(c,{q:`Why do enterprise AI pilots stall, and how do you prevent it?`,children:t.jsx(n.p,{children:`Typical causes: a vague use case with no metric, demos on clean data that fail on real data, no agreed definition of good, security and data access approvals started too late, permission problems discovered late, low trust after visible errors, the tool living outside the workflow, cost surprises, and no customer owner. Prevention: narrow use case with sponsor and baseline, golden set from real data, written acceptance bar, security review in parallel from week one, permission-aware design, citations and human review, integration into existing tools, measured cost per task, and a planned handover to a trained customer team.`})}),`
`,t.jsx(c,{q:`A model upgrade changes behaviour and users complain. What should have been in place?`,children:t.jsx(n.p,{children:`Version pinning so the model does not change without a decision. A regression suite on the golden set run in CI for every prompt, retrieval or model change, with the acceptance bar as a gate. A canary rollout of the new model to a fraction of traffic with production quality monitoring and user feedback signals. Traces that record model, prompt and config versions so a bad output can be reproduced. And a change notice to the customer for material changes, which many contracts and AI governance policies require.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Enterprise AI succeeds on `,t.jsx(n.strong,{children:`use case choice, evaluation, permissions, trust and measurement`}),`, not model cleverness. Pick a `,t.jsx(n.strong,{children:`narrow, frequent, measurable`}),` task with a sponsor. Build a `,t.jsx(n.strong,{children:`golden set with the customer's experts`}),` and an agreed bar before building. Use the `,t.jsx(n.strong,{children:`simplest architecture`}),` that passes: prompting, then RAG, then workflows or agents, fine-tuning last. Enforce `,t.jsx(n.strong,{children:`source permissions`}),` end to end. Earn autonomy through `,t.jsx(n.strong,{children:`shadow, suggest, approve, auto`}),`. Report `,t.jsx(n.strong,{children:`business outcomes and cost per task`}),` against a baseline, and hand over to a customer team that can run it.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};