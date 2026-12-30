import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Customer Discovery & Problem Decomposition`,summary:`How FDEs turn a vague enterprise ask into a scoped, measurable project: stakeholder mapping, discovery interviews with sample questions, workflow shadowing, problem statements, use case decomposition, value vs feasibility prioritization, success metrics and ROI, a scoping doc and mutual action plan template, and handling scope creep and conflicting stakeholders.`,level:`Core`,tags:[`customer discovery`,`stakeholder mapping`,`problem decomposition`,`scoping`,`mutual action plan`,`ROI`,`prioritization`,`scope creep`,`FDE`],order:2};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Customers rarely arrive with a problem; they arrive with a `,t.jsx(n.strong,{children:`solution-shaped ask`}),` ("we want a chatbot", "build us a dashboard"). Discovery turns that into a `,t.jsx(n.strong,{children:`problem statement`}),` with a named user, a measurable pain, a baseline and a target. You get there by `,t.jsx(n.strong,{children:`mapping stakeholders`}),`, `,t.jsx(n.strong,{children:`interviewing`}),` with open questions, `,t.jsx(n.strong,{children:`shadowing`}),` the real workflow, `,t.jsx(n.strong,{children:`decomposing`}),` the problem into small measurable use cases, `,t.jsx(n.strong,{children:`prioritizing`}),` by value and feasibility, and writing it all into a `,t.jsx(n.strong,{children:`scoping doc and mutual action plan`}),` that the sponsor signs. Most failed deployments failed here, not in the code.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer discovery`}),`: the structured process of learning what a customer's users actually do, what hurts, what it costs and what constraints any solution must respect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Problem decomposition`}),`: breaking a broad goal ("use AI in claims") into independent, measurable use cases that can each be built, tested and adopted on their own.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Problem statement`}),`: one paragraph naming the user, the task, the current cost, the desired outcome and how it will be measured.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scoping doc`}),`: the written agreement of what will be built first, for whom, with which success metrics, and what is explicitly out of scope.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mutual action plan (MAP)`}),`: a shared, dated plan of tasks owned by `,t.jsx(n.strong,{children:`both`}),` the vendor and the customer (access, data, reviews, training), so dependencies on the customer are visible.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The ask is a hypothesis`}),`: "we need a chatbot" might really mean "new staff cannot find the right procedure". Building the literal ask wastes months.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Value must be provable`}),`: without a baseline and agreed metric, a successful deployment still looks like a cost centre at renewal time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enterprises are many people`}),`: the person who signed is not the person who uses it, who is not the person who approves network access. Missing one blocks everything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope protects everyone`}),`: a written scope is what lets an embedded engineer say no without damaging the relationship.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviewers test it directly`}),`: FDE loops commonly include a decomposition or case round. See `,t.jsx(n.a,{href:`#/forward-deployed/fde-interview-prep`,children:`FDE Interview Prep`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`stakeholder-mapping`,children:`Stakeholder mapping`}),`
`,t.jsx(n.h3,{id:`who-is-in-the-room-and-who-should-be`,children:`Who is in the room, and who should be`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Stakeholder`}),t.jsx(n.th,{children:`What they care about`}),t.jsx(n.th,{children:`What they can block`}),t.jsx(n.th,{children:`What you need from them`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Executive sponsor`}),t.jsx(n.td,{children:`Business outcome, visible wins, budget justification`}),t.jsx(n.td,{children:`Funding, priority, final decisions`}),t.jsx(n.td,{children:`The metric that matters, arbitration of conflicts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business owner / process lead`}),t.jsx(n.td,{children:`Their team's KPIs, process stability`}),t.jsx(n.td,{children:`Rollout to their team`}),t.jsx(n.td,{children:`Workflow knowledge, pilot users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`End users`}),t.jsx(n.td,{children:`Doing their job faster with less frustration`}),t.jsx(n.td,{children:`Adoption, silently`}),t.jsx(n.td,{children:`Time for shadowing, honest feedback`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IT / platform team`}),t.jsx(n.td,{children:`Supportability, standards, their workload`}),t.jsx(n.td,{children:`Infrastructure, deployment, network`}),t.jsx(n.td,{children:`Environments, access, hosting decisions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Security and compliance`}),t.jsx(n.td,{children:`Risk, data handling, audit`}),t.jsx(n.td,{children:`Go-live, outright`}),t.jsx(n.td,{children:`Review slots, policies, approved patterns`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data owners`}),t.jsx(n.td,{children:`Data quality, ownership, misuse`}),t.jsx(n.td,{children:`Access to the source systems`}),t.jsx(n.td,{children:`Credentials, schemas, meaning of fields`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Procurement / legal`}),t.jsx(n.td,{children:`Contract terms, liability`}),t.jsx(n.td,{children:`Purchase, data processing terms`}),t.jsx(n.td,{children:`Signed agreements, data processing addendum`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Works council or unions (some regions)`}),t.jsx(n.td,{children:`Impact on jobs and monitoring of staff`}),t.jsx(n.td,{children:`Rollout of anything that tracks workers`}),t.jsx(n.td,{children:`Early consultation`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Influence and interest: who to manage closely
flowchart TB
  subgraph HIGH["High influence"]
    SP["Exec sponsor · manage closely"]
    SEC["Security · manage closely"]
    IT["IT platform · keep satisfied"]
  end
  subgraph LOW["Lower influence"]
    U["End users · keep informed and involved"]
    DO["Data owners · keep satisfied"]
    PR["Procurement · keep informed"]
  end
  SP -->|"sets priority for"| BO["Business owner"]
  BO -->|"assigns"| U
  SEC -->|"approves"| IT
  DO -->|"grants access via"| IT
  U -.->|"adoption decides real success"| SP
`})}),`
`,t.jsxs(n.p,{children:[`The classic influence and interest grid applies, with one FDE-specific correction: `,t.jsx(n.strong,{children:`end users have low formal influence but decide adoption`}),`. A system the sponsor loves and the users ignore fails. Treat users as high priority even when the org chart says otherwise.`]}),`
`,t.jsx(n.p,{children:`Practical tips:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Ask the sponsor in the first meeting: "Who could stop this from going live?" Then meet those people in week one.`}),`
`,t.jsxs(n.li,{children:[`Find a `,t.jsx(n.strong,{children:`champion`}),` among the users: someone respected, curious, and frustrated with the current process.`]}),`
`,t.jsxs(n.li,{children:[`Identify the `,t.jsx(n.strong,{children:`detractor`}),` early, often the owner of the system you might replace. Involve them; do not route around them.`]}),`
`,t.jsx(n.li,{children:`Keep a simple stakeholder register: name, role, interest, influence, stance, last contact, open asks.`}),`
`]}),`
`,t.jsx(n.h2,{id:`discovery-interviews`,children:`Discovery interviews`}),`
`,t.jsx(n.h3,{id:`techniques`,children:`Techniques`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ask about the past, not the future`}),`: "Tell me about the last time you handled a disputed claim" gives facts. "Would you use a tool that..." gives polite yeses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Follow the pain`}),`: when someone sighs, laughs or says "it is a bit annoying", ask "what happens then?" and "how often?".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Five whys, gently`}),`: keep asking why until you reach a business consequence (money, risk, time, customer experience).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quantify everything`}),`: how many per day, how long each, how many people, what error rate, what does an error cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate observation from interpretation`}),`: write down what they said, then separately what you think it means.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interview in pairs`}),` when possible: one asks, one takes notes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not demo in discovery`}),`: once you show a solution, the conversation becomes about your solution.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`sample-questions-by-stakeholder`,children:`Sample questions by stakeholder`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Audience`}),t.jsx(n.th,{children:`Questions`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exec sponsor`}),t.jsx(n.td,{children:`What would make this project a success in six months? What number would you show your board? What have you tried before and why did it not work? What happens if we do nothing?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business owner`}),t.jsx(n.td,{children:`Walk me through the process from trigger to done. Where do things get stuck? Which steps need judgement and which are mechanical? How do you measure your team today?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`End user`}),t.jsx(n.td,{children:`Show me the last case you worked on. Which screens and tools did you use? What do you copy and paste? When do you have to ask someone else? What workaround are you proudest of?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IT`}),t.jsx(n.td,{children:`Where does this data live and how is it accessed today? What is the approved way to deploy a new service? Which identity provider do you use? What are your change windows?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Security`}),t.jsx(n.td,{children:`Which data classifications are involved? Can data leave the region or the network? What logging and retention do you require? Is there a standard review we should start now?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data owner`}),t.jsx(n.td,{children:`What does each key field mean in practice? How fresh is it? Where is it wrong? Who else depends on this table?`})]})]})]}),`
`,t.jsx(n.h3,{id:`a-short-sample-dialogue`,children:`A short sample dialogue`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`FDE:    Can you walk me through the last claim you processed this morning?
User:   Sure. It came in by email, I opened the PDF, then I check the policy in PolicyCenter.
FDE:    How do you find the right policy?
User:   Copy the policy number from the PDF. If it is missing, I search by name and date of birth.
FDE:    How often is it missing?
User:   Maybe one in five. Scanned forms especially.
FDE:    And then?
User:   Then I check coverage. Honestly that is the slow part, the wording differs by product year.
FDE:    How long does coverage checking take on a typical claim?
User:   Ten minutes if it is a standard product. Half an hour for older policies.
FDE:    What happens if you get it wrong?
User:   It gets caught at audit, maybe, or the customer complains. Rework is a few hours.
`})}),`
`,t.jsxs(n.p,{children:[`Notice what came out: the real pain is `,t.jsx(n.strong,{children:`coverage checking across policy versions`}),`, not "reading emails". That is a far better first use case than the "claims chatbot" in the original ask.`]}),`
`,t.jsx(n.h2,{id:`workflow-shadowing`,children:`Workflow shadowing`}),`
`,t.jsx(n.p,{children:`Interviews tell you what people think they do; shadowing shows what they actually do.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sit with two to five users`}),` for one to two hours each, across experience levels. Novices show where knowledge is missing, experts show the shortcuts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Record the workflow`}),` as steps: trigger, systems touched, data copied, decisions made, hand-offs, waiting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time the steps`}),` with a stopwatch or a simple spreadsheet. Baselines from observation beat estimates from managers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capture artefacts`}),`: anonymised sample documents, screenshots, the spreadsheet everyone secretly uses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Look for swivel-chair work`}),`: copying data between two systems is a classic, high-value automation target.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Note exceptions`}),`: the 10% of cases that take 50% of the time are often where value hides, and where automation fails.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Observed claims workflow with time per step: the bottleneck stands out
flowchart LR
  E["Email arrives"] --> O["Open PDF · 1 min"]
  O --> L["Find policy · 2 to 8 min"]
  L --> C["Check coverage · 10 to 30 min"]
  C --> D{"Covered?"}
  D -->|"yes"| P["Enter payment · 3 min"]
  D -->|"unclear"| S["Ask senior handler · wait 1 day"]
  S --> C
  D -->|"no"| R["Write rejection letter · 10 min"]
`})}),`
`,t.jsx(n.h2,{id:`from-vague-ask-to-problem-statement`,children:`From vague ask to problem statement`}),`
`,t.jsx(n.p,{children:`A template that forces precision:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`For [specific user group], who currently [task] by [current method],
it takes [baseline time or cost] and causes [consequence].
We will [approach, not technology] so that [measurable outcome]
by [date], measured by [metric, data source, owner].
`})}),`
`,t.jsx(n.p,{children:`Example, before and after:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Statement`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vague ask`}),t.jsx(n.td,{children:`"We want to use generative AI in claims."`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Problem statement`}),t.jsx(n.td,{children:`"For the 40 property claims handlers, who check coverage manually against policy wordings that vary by product year, coverage checks take 10 to 30 minutes per claim and 12% are escalated to senior handlers, adding a day of delay. We will give handlers the relevant policy clauses and a draft coverage assessment with citations, so that median coverage check time falls below 5 minutes and escalations fall below 6% by the end of Q2, measured from the claims system audit log by the claims operations lead."`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Checks for a good statement: a `,t.jsx(n.strong,{children:`named user group`}),`, a `,t.jsx(n.strong,{children:`baseline you measured`}),`, a `,t.jsx(n.strong,{children:`target with a date`}),`, a `,t.jsx(n.strong,{children:`data source`}),` for the metric, an `,t.jsx(n.strong,{children:`owner`}),` of the metric, and `,t.jsx(n.strong,{children:`no technology`}),` in the problem (technology belongs in the approach).`]}),`
`,t.jsx(n.h2,{id:`decomposing-into-measurable-use-cases`,children:`Decomposing into measurable use cases`}),`
`,t.jsx(n.p,{children:`Break the broad goal into use cases that are each small enough to ship in weeks and each tied to one metric.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Decomposition tree for an insurance claims goal
flowchart TD
  G["Goal: faster, more accurate claims"] --> A["Intake"]
  G --> B["Coverage"]
  G --> C["Settlement"]
  A --> A1["Extract fields from claim forms"]
  A --> A2["Match claim to policy"]
  B --> B1["Retrieve relevant policy clauses"]
  B --> B2["Draft coverage assessment with citations"]
  C --> C1["Flag likely fraud for review"]
  C --> C2["Draft customer letters"]
`})}),`
`,t.jsx(n.p,{children:`For each leaf, write a one-line use case card:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Use case`}),t.jsx(n.th,{children:`User`}),t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Baseline`}),t.jsx(n.th,{children:`Target`}),t.jsx(n.th,{children:`Data needed`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A1 Extract fields`}),t.jsx(n.td,{children:`Intake team`}),t.jsx(n.td,{children:`Fields correct without edit`}),t.jsx(n.td,{children:`Manual`}),t.jsx(n.td,{children:`95% on key fields`}),t.jsx(n.td,{children:`Claim forms, labelled sample`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`A2 Match policy`}),t.jsx(n.td,{children:`Handlers`}),t.jsx(n.td,{children:`Auto-match rate`}),t.jsx(n.td,{children:`0%`}),t.jsx(n.td,{children:`85%`}),t.jsx(n.td,{children:`Policy DB, claim fields`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`B1 Retrieve clauses`}),t.jsx(n.td,{children:`Handlers`}),t.jsx(n.td,{children:`Correct clause in top 3`}),t.jsx(n.td,{children:`Manual search`}),t.jsx(n.td,{children:`90%`}),t.jsx(n.td,{children:`Policy wordings by version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`B2 Draft assessment`}),t.jsx(n.td,{children:`Handlers`}),t.jsx(n.td,{children:`Accepted without major edit`}),t.jsx(n.td,{children:`Not available`}),t.jsx(n.td,{children:`70%`}),t.jsx(n.td,{children:`B1 plus historical decisions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`C1 Fraud flag`}),t.jsx(n.td,{children:`Special investigations`}),t.jsx(n.td,{children:`Precision at review capacity`}),t.jsx(n.td,{children:`Rules only`}),t.jsx(n.td,{children:`Better than rules`}),t.jsx(n.td,{children:`Labelled fraud history`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`C2 Draft letters`}),t.jsx(n.td,{children:`Handlers`}),t.jsx(n.td,{children:`Time per letter`}),t.jsx(n.td,{children:`10 min`}),t.jsx(n.td,{children:`3 min`}),t.jsx(n.td,{children:`Letter templates`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Good decomposition properties: each use case has `,t.jsx(n.strong,{children:`one primary user and metric`}),`, can be `,t.jsx(n.strong,{children:`evaluated independently`}),`, and later ones `,t.jsx(n.strong,{children:`build on earlier ones`}),` (B2 depends on B1, which depends on A2).`]}),`
`,t.jsx(n.h2,{id:`prioritization-value-vs-feasibility`,children:`Prioritization: value vs feasibility`}),`
`,t.jsxs(n.p,{children:[`Score each use case on value and feasibility, then pick a first project that is high on both and that `,t.jsx(n.strong,{children:`builds trust and data foundations`}),` for the next ones.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from dataclasses import dataclass

@dataclass
class UseCase:
    name: str
    volume_per_month: int      # how often the task happens
    minutes_saved: float       # per occurrence, from shadowing
    cost_per_hour: float       # loaded cost of the user
    data_ready: int            # 1-5: is the data accessible and clean
    tech_risk: int             # 1-5: 5 = well understood technique
    org_risk: int              # 1-5: 5 = sponsor, users and security aligned

    def annual_value(self) -> float:
        return self.volume_per_month * 12 * self.minutes_saved / 60 * self.cost_per_hour

    def feasibility(self) -> float:
        return (self.data_ready + self.tech_risk + self.org_risk) / 3

cases = [
    UseCase("B1 retrieve clauses", 6000, 8, 55, 4, 4, 5),
    UseCase("C1 fraud flag", 6000, 1, 55, 2, 3, 2),
    UseCase("A1 extract fields", 6000, 3, 40, 3, 4, 4),
]
for c in sorted(cases, key=lambda c: (c.feasibility() >= 3.5, c.annual_value()), reverse=True):
    print(f"{c.name:22} value={c.annual_value():>10,.0f}  feasibility={c.feasibility():.1f}")
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quadrant`}),t.jsx(n.th,{children:`Value`}),t.jsx(n.th,{children:`Feasibility`}),t.jsx(n.th,{children:`Action`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quick wins`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Do first; this is your pilot`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Big bets`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Do second; start fixing data access and approvals now`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fill-ins`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Use to build trust or train the team, sparingly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Money pits`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Decline, and record why`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Factors that belong in feasibility but are often missed: `,t.jsx(n.strong,{children:`data access lead time`}),`, `,t.jsx(n.strong,{children:`security review complexity`}),` (PII, regulated data, data leaving the network), `,t.jsx(n.strong,{children:`accuracy needed`}),` (drafting with human review is far easier than full automation), and `,t.jsx(n.strong,{children:`user willingness`}),` to change.`]}),`
`,t.jsx(n.h2,{id:`success-metrics-and-roi`,children:`Success metrics and ROI`}),`
`,t.jsx(n.h3,{id:`metric-layers`,children:`Metric layers`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`North star outcome`}),`: the business number the sponsor quotes (cycle time, cost per case, revenue, losses avoided).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leading indicators`}),`: usage and quality metrics that move first (weekly active users, acceptance rate of AI drafts, retrieval hit rate).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrail metrics`}),`: things that must not get worse (error rate at audit, customer complaints, compliance exceptions).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`a-simple-roi-model`,children:`A simple ROI model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Annual value  = volume per year x minutes saved per item / 60 x loaded hourly cost
              + avoided error cost (errors avoided x cost per error)
Annual cost   = licences + infrastructure + model usage + internal support time
ROI           = (annual value - annual cost) / annual cost
Payback       = one-off implementation cost / (monthly value - monthly cost)
`})}),`
`,t.jsx(o,{items:[{value:`72,000`,label:`claims per year in the example (6,000 per month)`},{value:`8 min`,label:`saved per claim on coverage checks, measured by shadowing`},{value:`9,600 h`,label:`handler hours freed per year (72,000 x 8 / 60)`},{value:`528k`,label:`annual value at a loaded cost of 55 per hour, before error savings`}]}),`
`,t.jsxs(n.p,{children:[`Be conservative and explicit: state assumptions, use the measured baseline, show a range, and get the business owner to agree the inputs. Sponsors trust numbers they helped build. Also be honest that `,t.jsx(n.strong,{children:`freed hours are not cash`}),` unless the business redeploys them; frame value as capacity, backlog reduction or avoided hiring.`]}),`
`,t.jsx(n.h2,{id:`the-scoping-doc-and-mutual-action-plan`,children:`The scoping doc and mutual action plan`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`SCOPING DOC: Coverage Assistant, Phase 1

1. Problem statement      (one paragraph, as above)
2. Users                  40 property claims handlers, team leads for review
3. In scope               Retrieve policy clauses for a claim; draft coverage note with citations;
                          property line only; English documents only
4. Out of scope           Automatic approval or rejection; motor and liability lines; letters
5. Success metrics        Median coverage check under 5 min (baseline 14); escalations under 6%
                          (baseline 12%); draft acceptance at least 70%; zero audit findings
6. Measurement            Claims system audit log, weekly; eval set of 300 historical claims
7. Approach               Retrieval over versioned policy wordings, LLM draft with citations,
                          human always decides; in-tool side panel
8. Constraints            Data stays in EU region; SSO via customer IdP; no customer PII in logs
9. Risks and mitigations  Old scanned wordings (OCR quality) -> sample audit in week 2
10. Decision makers       Sponsor: COO. Metric owner: claims ops lead. Change control: steering
11. Change process        New requests go to backlog; steering re-prioritises fortnightly
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Week`}),t.jsx(n.th,{children:`Vendor task`}),t.jsx(n.th,{children:`Customer task`}),t.jsx(n.th,{children:`Owner`}),t.jsx(n.th,{children:`Status`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Discovery interviews, shadowing`}),t.jsx(n.td,{children:`Nominate 5 pilot users, share sample claims`}),t.jsx(n.td,{children:`FDE / Claims ops lead`}),t.jsx(n.td,{children:`Done`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Start security questionnaire`}),t.jsx(n.td,{children:`Assign security reviewer`}),t.jsx(n.td,{children:`FDE / CISO office`}),t.jsx(n.td,{children:`In progress`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Ingest policy wordings, build eval set`}),t.jsx(n.td,{children:`Provide read access to policy repository`}),t.jsx(n.td,{children:`FDE / IT`}),t.jsx(n.td,{children:`Blocked on access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3 to 4`}),t.jsx(n.td,{children:`Prototype in sandbox`}),t.jsx(n.td,{children:`Label 300 historical claims with experts`}),t.jsx(n.td,{children:`FDE / Senior handlers`}),t.jsx(n.td,{children:`Not started`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`Security review`}),t.jsx(n.td,{children:`Approve architecture and data flows`}),t.jsx(n.td,{children:`CISO office`}),t.jsx(n.td,{children:`Not started`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`6`}),t.jsx(n.td,{children:`Pilot with 5 users behind flag`}),t.jsx(n.td,{children:`Train pilot users, collect feedback`}),t.jsx(n.td,{children:`FDE / Team lead`}),t.jsx(n.td,{children:`Not started`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`8`}),t.jsx(n.td,{children:`Go or no-go review against metrics`}),t.jsx(n.td,{children:`Steering decision on rollout`}),t.jsx(n.td,{children:`Sponsor`}),t.jsx(n.td,{children:`Not started`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The MAP makes `,t.jsx(n.strong,{children:`customer-side dependencies visible`}),`. When week 2 slips because access was not granted, the plan shows why, and the sponsor can unblock it.`]}),`
`,t.jsx(n.h2,{id:`walking-a-vague-ask-to-a-signed-scope`,children:`Walking a vague ask to a signed scope`}),`
`,t.jsx(l,{title:`From 'we want AI in claims' to a signed scope`,height:380,nodes:[{id:`sp`,label:`COO`,sub:`exec sponsor`,x:10,y:18,kind:`user`},{id:`fde`,label:`FDE`,sub:`discovery lead`,x:42,y:18,kind:`service`},{id:`users`,label:`Handlers`,sub:`5 shadowed`,x:10,y:82,kind:`client`},{id:`data`,label:`Claims system`,sub:`audit log`,x:42,y:82,kind:`db`},{id:`sec`,label:`Security`,sub:`CISO office`,x:76,y:82,kind:`external`},{id:`doc`,label:`Scoping doc`,sub:`plus MAP`,x:76,y:18,kind:`queue`}],steps:[{from:`sp`,to:`fde`,label:`we want a claims chatbot`,tone:`warn`,detail:`A solution-shaped ask. The FDE asks what success in six months looks like and hears: faster claims and fewer escalations.`},{from:`fde`,to:`users`,label:`shadow 5 handlers, 2 hours each`,detail:`Observation shows the time sink is coverage checking across policy versions, not reading emails.`},{from:`fde`,to:`data`,label:`baseline: median 14 min, 12% escalated`,detail:`The audit log confirms the shadowing numbers at scale. Now the project has a measured baseline.`},{from:`fde`,to:`sec`,label:`early review: EU region, no PII in logs`,detail:`Starting security conversations in week one turns a later blocker into known constraints that shape the design.`},{from:`fde`,to:`fde`,label:`decompose and score 6 use cases`,detail:`Clause retrieval scores high on value and feasibility. Fraud flagging is high value but data is not ready, so it becomes a later big bet.`},{from:`fde`,to:`doc`,label:`problem statement, metrics, out of scope`,detail:`The doc names users, baseline, target, metric owner and explicitly excludes automatic approvals and other lines of business.`},{from:`doc`,to:`sp`,label:`review: chatbot replaced by coverage assistant`,detail:`The sponsor sees the data and agrees the narrower, measurable scope. The original chatbot idea is recorded as a possible later phase.`},{from:`sp`,to:`doc`,label:`signed, steering every 2 weeks`,tone:`ok`,detail:`Signed scope and a change process. Future requests have a home: the backlog, prioritised by steering.`}]}),`
`,t.jsx(n.h2,{id:`handling-scope-creep`,children:`Handling scope creep`}),`
`,t.jsx(n.p,{children:`Scope creep is rarely malicious; it is enthusiasm. Handle it with process, not personality.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% What happens to a new request mid-deployment
stateDiagram-v2
  [*] --> Received
  Received: Request received and logged
  Clarify: Clarify need and value
  Triage: Triage against scope
  Small: Under one day, in spirit of scope
  Backlog: Backlog for steering
  Swap: Swap in, something moves out
  Declined: Declined with reason
  Received --> Clarify
  Clarify --> Triage
  Triage --> Small: absorb, note in update
  Triage --> Backlog: new use case
  Backlog --> Swap: sponsor prioritises
  Backlog --> Declined: low value
  Small --> [*]
  Swap --> [*]
  Declined --> [*]
`})}),`
`,t.jsx(n.p,{children:`Phrases that work:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`"That is a good idea. It is outside the phase one scope, so I have added it to the backlog for the steering meeting on Thursday."`}),`
`,t.jsx(n.li,{children:`"We can do that now. To keep the go-live date, which of these two items should move to phase two?"`}),`
`,t.jsx(n.li,{children:`"Before I build that, can you help me understand who would use it and how often?"`}),`
`]}),`
`,t.jsx(n.h2,{id:`conflicting-stakeholders`,children:`Conflicting stakeholders`}),`
`,t.jsx(n.p,{children:`Common conflicts and moves:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sponsor wants speed, security wants caution`}),`: bring security in early, propose an architecture that uses their approved patterns, and make the trade-off a shared decision with dates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Two business units want different first use cases`}),`: score both openly with the value and feasibility model, and let the sponsor decide with the numbers in front of them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managers want monitoring, users fear it`}),`: separate system telemetry from individual performance tracking, be transparent, and involve worker representatives where required.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IT wants to build it themselves`}),`: make them co-owners. Handover is easier, and their buy-in is needed anyway.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The general rule: `,t.jsx(n.strong,{children:`make conflicts explicit, put them in writing, escalate to the sponsor with options`}),`, and never resolve them by quietly building both.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-heavy-discovery`,children:`Advantages and disadvantages of heavy discovery`}),`
`,t.jsx(s,{prosTitle:`Doing discovery properly`,consTitle:`Costs and risks`,pros:[`Finds the real problem, often more valuable than the original ask`,`Creates a measured baseline that makes impact provable`,`Surfaces blockers like security, data access and unions early`,`Builds trust and champions among users before anything ships`,`Gives a written scope that makes saying no possible`],cons:[`Takes time when the customer expects visible progress`,`Analysis paralysis if not time-boxed`,`Interviews can be biased by who is available or senior`,`Stakeholders may resent questions they see as second-guessing the ask`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time-box discovery`}),` to one or two weeks, and ship a thin prototype in parallel to keep momentum.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start access and security requests on day one`}),`, because they have the longest lead times.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure baselines before building`}),`, using system data where possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write a one-page summary after every discovery week`}),` and send it to the sponsor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Name a metric owner on the customer side`}),`, so success is not self-reported by the vendor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write out of scope explicitly`}),`; it is the most useful section of the scoping doc.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revisit the problem statement`}),` after the first prototype; it is normal for it to change once.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviewing only managers`}),`, then building for a workflow that does not exist.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leading questions`}),` ("would it help if...") that produce false confirmation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No baseline`}),`, so success becomes a matter of opinion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Starting with the hardest, most exciting use case`}),` instead of the one that builds trust and data foundations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treating the MAP as vendor-only`}),`, hiding the customer dependencies that actually block delivery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agreeing to vague metrics`}),` like "improve efficiency" or "better insights".`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enterprise sales methods`}),` such as MEDDIC or MEDDPICC formalise discovery around metrics, economic buyer, decision criteria, decision process, pain and champion, and mutual action plans are a common enterprise sales tool. FDEs reuse the same ideas for delivery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design thinking and contextual inquiry`}),` from user experience research are the origin of shadowing techniques: observe people doing real work in their real environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jobs to be done`}),` framing ("what job is the user hiring this tool for?") is widely used to get past solution-shaped requests.`]}),`
`,t.jsxs(n.li,{children:[`A common LLM-era pattern: a customer asks for "a chatbot over our documents", and discovery shows the real need is a specific decision (eligibility, coverage, compliance) where cited retrieval inside an existing tool beats a general chat interface. See `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-ai-solutions`,children:`Enterprise AI Solutions`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI as a discovery tool`}),`: teams use LLMs to summarise interview transcripts, cluster pain points and draft workflow maps, with the FDE validating against observation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eval sets from discovery`}),`: for AI projects, the samples collected during shadowing become the seed of the evaluation set, so discovery and quality measurement are linked from day one. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Value pressure on AI projects`}),`: after a wave of AI pilots that never reached production, sponsors increasingly ask for measured baselines and ROI before committing. See `,t.jsx(n.a,{href:`#/forward-deployed/prototype-to-production`,children:`From Prototype to Production`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Governance up front`}),`: AI risk reviews and regulatory requirements, for example under the EU AI Act for some use cases, push risk classification into the scoping phase.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Discovery`,tagline:`What problem, for whom, worth how much`,points:[`Interviews and shadowing`,`Produces problem statement and baseline`,`Days to two weeks`,`Owned by FDE with sponsor`]},{title:`Requirements gathering`,tagline:`What exactly must the system do`,points:[`Assumes the problem is known`,`Produces specs and acceptance criteria`,`Follows discovery`,`Often owned by customer IT`]},{title:`Sales qualification`,tagline:`Should we pursue this deal`,points:[`Budget, authority, need, timing`,`Produces a forecast`,`Before contract`,`Owned by sales`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Discovery is what a good `,t.jsx(n.strong,{children:`doctor`}),` does. The patient walks in saying "I need antibiotics". The doctor does not write the prescription; they ask when it started, how bad it is, what makes it worse, take a temperature (the baseline), and examine the patient (shadowing). The diagnosis might be something else entirely. The treatment plan has a measurable goal ("fever gone in three days") and a follow-up date, and the patient agreed to it.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`A customer says they want a chatbot. How do you respond?`,children:t.jsx(n.p,{children:`Do not say yes or no to the chatbot; get to the problem. Ask who would use it, for what task, how they do that task today, how long it takes, and what goes wrong. Ask what success would look like in six months and what number they would show leadership. Then shadow a few users. Often the real need is narrower (finding the right procedure, answering a specific type of question) and is better served inside an existing tool with retrieval and citations. If a chat interface is right, you now know the users, the questions, the data sources and the metric, which is what you need to build it well.`})}),`
`,t.jsx(c,{q:`How do you write a good problem statement?`,children:t.jsxs(n.p,{children:[`It names a `,t.jsx(n.strong,{children:`specific user group`}),`, the `,t.jsx(n.strong,{children:`task`}),` and current method, a `,t.jsx(n.strong,{children:`measured baseline`}),` (time, cost, error rate), the `,t.jsx(n.strong,{children:`consequence`}),` of the problem, the desired `,t.jsx(n.strong,{children:`measurable outcome`}),` with a date, and how the metric will be measured: data source and owner. It should not contain technology; the approach comes separately. Test it by asking: could two people disagree about whether we succeeded? If yes, it is not precise enough.`]})}),`
`,t.jsx(c,{q:`How do you decide which use case to build first?`,children:t.jsxs(n.p,{children:[`Decompose the goal into use cases, then score each on value (volume times time saved times cost, plus avoided errors or revenue impact) and feasibility (data readiness, technical risk, organisational alignment, accuracy required). Choose a first project that is high on both and that `,t.jsx(n.strong,{children:`builds foundations`}),` for later ones, such as data access, identity integration and an eval set. Prefer use cases where a human stays in the loop, because they tolerate imperfect accuracy and earn trust. Put high-value, low-feasibility ideas on a track to fix their blockers in parallel.`]})}),`
`,t.jsx(c,{q:`What is a mutual action plan and why use one?`,children:t.jsxs(n.p,{children:[`A dated plan of tasks owned by both the vendor and the customer: access requests, data labelling, security review, pilot users, training, go or no-go decisions. Its value is making `,t.jsx(n.strong,{children:`customer dependencies visible`}),`. Most enterprise delays come from the customer side (access, approvals, people's time), and without a shared plan those delays look like vendor failure. With it, the sponsor sees exactly what is blocked and who can unblock it.`]})}),`
`,t.jsx(c,{q:`How would you calculate ROI for an automation project?`,children:t.jsx(n.p,{children:`Measure the baseline first: volume per period, time per item, loaded cost per hour, error rate and cost per error. Value equals volume times time saved times hourly cost, plus avoided errors, plus any revenue or risk effects. Cost equals licences, infrastructure, model usage and internal support. Show ROI and payback, state assumptions, give a range, and get the business owner to agree the inputs. Be explicit that freed hours become value only if they are redeployed, for example backlog reduction or avoided hiring.`})}),`
`,t.jsx(c,{q:`Two senior stakeholders want different things. How do you handle it?`,children:t.jsx(n.p,{children:`Understand each position and the reason behind it in separate conversations. Look for a shared underlying goal. Then make the trade-off explicit with data: score both options on value and feasibility, show the timeline impact of each, and take it to the sponsor or steering group as a decision with options, not a complaint. Record the decision in writing. Avoid quietly building both, which splits effort and delays everything, and avoid picking a side yourself.`})}),`
`,t.jsx(c,{q:`How do you handle scope creep while embedded with a customer?`,children:t.jsx(n.p,{children:`Have a written scope with an explicit out of scope section and a change process agreed at the start. Log every new request, clarify its value, and triage it: small items in the spirit of the scope can be absorbed and noted; new use cases go to a backlog that the steering group prioritises. When something new must come in, ask what moves out to protect the date. Use neutral phrasing that welcomes the idea while protecting the plan.`})}),`
`,t.jsx(c,{q:`What do you look for when shadowing users?`,children:t.jsx(n.p,{children:`The actual sequence of steps and systems, time per step, data copied between systems (swivel-chair work), decisions and the information used for them, hand-offs and waiting, workarounds such as personal spreadsheets, and exceptions that consume disproportionate time. Shadow users with different experience levels. Collect anonymised artefacts, which later become test data or eval cases. Write down observations separately from interpretations.`})}),`
`,t.jsx(c,{q:`Why is starting the security review in week one important?`,children:t.jsxs(n.p,{children:[`Security and compliance reviews often have the longest lead times and can block go-live outright. Starting early turns unknown requirements into known design constraints, such as data residency, logging rules, approved hosting patterns and identity integration, before the architecture is fixed. It also builds a relationship with the reviewer, who becomes far more helpful when consulted rather than surprised. See `,t.jsx(n.a,{href:`#/forward-deployed/security-compliance-procurement`,children:`Security, Compliance and Procurement`}),`.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Discovery turns a `,t.jsx(n.strong,{children:`solution-shaped ask`}),` into a `,t.jsx(n.strong,{children:`measurable problem statement`}),`. Map every stakeholder who can block or adopt, interview about past events, shadow the real workflow, measure the baseline, decompose into small use cases with one metric each, prioritise by `,t.jsx(n.strong,{children:`value and feasibility`}),`, and lock it into a `,t.jsx(n.strong,{children:`scoping doc and mutual action plan`}),` with an explicit out of scope and a change process. Most of an FDE's leverage is created here.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};