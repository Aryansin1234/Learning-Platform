import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`FDE Interview Prep`,summary:`The forward deployed engineer interview loop as commonly reported: coding, practical data and debugging, decomposition case, customer role-play, system design and behavioural rounds, how each is evaluated, a full decomposition worked example, a messy data wrangling exercise in Python, a sample role-play, 24 practice questions with answer outlines and a preparation plan.`,level:`Core`,tags:[`FDE interview`,`forward deployed engineer`,`decomposition interview`,`case interview`,`customer role-play`,`data wrangling`,`pandas`,`behavioural`,`interview prep`],order:12};function r(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`FDE loops test whether you can `,t.jsx(n.strong,{children:`write working code fast on messy inputs`}),`, `,t.jsx(n.strong,{children:`break an ambiguous business problem into something buildable`}),`, `,t.jsx(n.strong,{children:`talk to a customer like a trusted engineer`}),`, and `,t.jsx(n.strong,{children:`design a system that survives a real enterprise environment`}),`. The rounds commonly reported are coding, practical data or debugging, a `,t.jsx(n.strong,{children:`decomposition case`}),`, a customer scenario or role-play, system design and behavioural. Across all of them, interviewers look for the same signals: you `,t.jsx(n.strong,{children:`clarify before solving`}),`, you `,t.jsx(n.strong,{children:`quantify`}),`, you `,t.jsx(n.strong,{children:`ship something simple first`}),`, and you `,t.jsx(n.strong,{children:`own the outcome`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FDE interview loop`}),`: the set of interviews used to hire forward deployed engineers. Formats vary by company, so treat everything here as `,t.jsx(n.strong,{children:`commonly reported patterns`}),`, not a guaranteed script.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decomposition interview`}),`: an open-ended case ("a hospital wants to reduce readmissions, how would you help?") where you structure the problem, choose a first project and design a solution. Palantir is commonly reported to use this format.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Practical or debugging round`}),`: working with an unfamiliar codebase, a broken pipeline or messy data, closer to day-one FDE work than a puzzle.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer role-play`}),`: the interviewer plays a stakeholder, often difficult, and you handle the conversation.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`For the role itself, read `,t.jsx(n.a,{href:`#/forward-deployed/what-is-fde`,children:`What a Forward Deployed Engineer Does`}),` first.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`FDE loops are `,t.jsx(n.strong,{children:`broader`}),` than standard SWE loops: a strong coder who cannot handle ambiguity or customers is rejected, and so is a strong communicator who cannot code.`]}),`
`,t.jsxs(n.li,{children:[`The decomposition and role-play rounds have `,t.jsx(n.strong,{children:`no single right answer`}),`, so preparation is about structure and habits, not memorisation.`]}),`
`,t.jsx(n.li,{children:`Many candidates over-prepare algorithms and under-prepare the rounds that actually distinguish FDE hiring.`}),`
`]}),`
`,t.jsx(n.h2,{id:`the-typical-loop`,children:`The typical loop`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A commonly reported FDE loop; order and content vary by company
flowchart LR
  R["Recruiter screen"] --> T["Technical screen · coding"]
  T --> O["Onsite or virtual loop"]
  subgraph LOOP["Loop rounds"]
    C["Coding"]
    P["Practical data or debugging"]
    D["Decomposition case"]
    RP["Customer role-play"]
    SD["System design"]
    B["Behavioural"]
  end
  O --> LOOP
  LOOP --> HM["Hiring manager or debrief"]
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Round`}),t.jsx(n.th,{children:`What it looks like`}),t.jsx(n.th,{children:`What they evaluate`}),t.jsx(n.th,{children:`Common failure`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coding`}),t.jsx(n.td,{children:`Practical problem in a language of your choice; often string, data structure or simulation tasks rather than hard algorithms`}),t.jsx(n.td,{children:`Correct working code, clarity, testing, speed`}),t.jsx(n.td,{children:`Silent coding, no tests, over-engineering`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Practical data or debugging`}),t.jsx(n.td,{children:`Clean a messy dataset, fix a broken script or service, extend unfamiliar code`}),t.jsx(n.td,{children:`Reading code fast, hypotheses, careful handling of bad data`}),t.jsx(n.td,{children:`Assuming data is clean; random changes without a hypothesis`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decomposition case`}),t.jsx(n.td,{children:`Open-ended business problem, 45 to 60 minutes`}),t.jsx(n.td,{children:`Structure, clarifying questions, prioritisation, technical depth, measurability`}),t.jsx(n.td,{children:`Jumping to a solution or a technology`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Customer role-play`}),t.jsx(n.td,{children:`Interviewer plays a frustrated or demanding stakeholder`}),t.jsx(n.td,{children:`Empathy, clarity, honesty, saying no well, driving to next steps`}),t.jsx(n.td,{children:`Over-promising, jargon, defensiveness`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`System design`}),t.jsx(n.td,{children:`Design a system for a customer context: integration, data, AI, deployment`}),t.jsx(n.td,{children:`Requirements, trade-offs, enterprise constraints, failure modes`}),t.jsx(n.td,{children:`Generic web-scale design that ignores customer constraints`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Behavioural`}),t.jsx(n.td,{children:`Past experiences: ownership, ambiguity, conflict, failure`}),t.jsx(n.td,{children:`Evidence of impact, ownership, learning, judgement`}),t.jsx(n.td,{children:`Vague stories, "we" with no "I", no numbers`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Some companies add a `,t.jsx(n.strong,{children:`take-home`}),` or a `,t.jsx(n.strong,{children:`presentation`}),` of a past project, and AI companies commonly include an LLM-focused design or prototyping exercise. See `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI System Design Interviews`}),`.`]}),`
`,t.jsx(n.h2,{id:`how-each-round-is-evaluated`,children:`How each round is evaluated`}),`
`,t.jsx(n.p,{children:`Interviewers commonly score on a rubric like this:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Signal`}),t.jsx(n.th,{children:`Strong`}),t.jsx(n.th,{children:`Weak`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Problem framing`}),t.jsx(n.td,{children:`Restates the problem, asks about users, goals and constraints, states assumptions`}),t.jsx(n.td,{children:`Starts coding or designing immediately`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Structure`}),t.jsx(n.td,{children:`Breaks the problem into parts, explains the plan before executing`}),t.jsx(n.td,{children:`Wanders, revisits decisions repeatedly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Technical execution`}),t.jsx(n.td,{children:`Working, readable code; sensible data models; realistic architecture`}),t.jsx(n.td,{children:`Pseudo-code only, or code that does not run`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pragmatism`}),t.jsx(n.td,{children:`Simple first version, improves iteratively, knows what to skip`}),t.jsx(n.td,{children:`Gold-plates or builds for imaginary scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quantification`}),t.jsx(n.td,{children:`Uses numbers: volumes, costs, latency, accuracy`}),t.jsx(n.td,{children:`Hand-waves impact`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Communication`}),t.jsx(n.td,{children:`Thinks aloud, checks in, adapts to hints`}),t.jsx(n.td,{children:`Silent, or talks without listening`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ownership`}),t.jsx(n.td,{children:`Talks about outcomes, adoption and follow-through`}),t.jsx(n.td,{children:`Stops at "and then I hand it to them"`})]})]})]}),`
`,t.jsx(n.h2,{id:`approaching-a-decomposition-case`,children:`Approaching a decomposition case`}),`
`,t.jsx(n.p,{children:`A structure that works for almost any case:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clarify the goal`}),`: who is the customer, what outcome do they want, how is it measured today, what is it worth?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Map the users and workflow`}),`: who does what, with which systems and data?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decompose`}),`: split the outcome into drivers, then drivers into candidate use cases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prioritise`}),`: value versus feasibility, pick one first project and say why.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design the first project`}),`: data, model or logic, integration, user interface, deployment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure`}),`: success metric, baseline, how you would run the pilot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Risks and next steps`}),`: data, adoption, security, what comes after.`]}),`
`]}),`
`,t.jsx(l,{title:`Pacing a 50 minute decomposition case`,height:380,nodes:[{id:`cand`,label:`Candidate`,sub:`you`,x:10,y:50,kind:`user`},{id:`int`,label:`Interviewer`,sub:`plays the customer`,x:40,y:15,kind:`client`},{id:`tree`,label:`Driver tree`,sub:`on the whiteboard`,x:40,y:85,kind:`db`},{id:`pick`,label:`First project`,sub:`one use case`,x:70,y:85,kind:`service`},{id:`design`,label:`Solution sketch`,sub:`data, logic, UI`,x:70,y:15,kind:`worker`},{id:`pilot`,label:`Pilot and metric`,sub:`how we will know`,x:92,y:50,kind:`queue`}],steps:[{from:`cand`,to:`int`,label:`min 0-8: clarifying questions`,detail:`Goal, metric, scale, users, data available, constraints. Write the answers down where the interviewer can see them.`},{from:`int`,to:`cand`,label:`waste is 4% of sales, 200 stores`,detail:`The interviewer gives numbers when asked. Candidates who do not ask never get them, and their estimates float.`},{from:`cand`,to:`tree`,label:`min 8-18: decompose into drivers`,detail:`Over-ordering, poor forecasts, shelf-life handling, markdown timing, store execution. Each leaf is a candidate use case.`},{from:`tree`,to:`pick`,label:`min 18-23: prioritise and choose`,tone:`ok`,detail:`Rough value and feasibility for each leaf. Choose one and say why, out loud, including what you are not doing.`},{from:`pick`,to:`design`,label:`min 23-38: design it`,detail:`Data sources, joins, model or rules, how a store manager sees the output, how it runs nightly, what happens when data is late.`},{from:`int`,to:`cand`,label:`curveball: data is a mess`,tone:`warn`,detail:`Interviewers commonly inject a constraint. Adapt the plan rather than defending it: what is the simplest version that still works?`},{from:`design`,to:`pilot`,label:`min 38-46: metric, pilot, risks`,detail:`Baseline, pilot stores versus control stores, adoption risk with store managers, next use cases.`},{from:`cand`,to:`int`,label:`min 46-50: summarise`,tone:`ok`,detail:`Thirty seconds: the problem, the first project, the expected impact and how you would know. Ending crisply is a strong signal.`}]}),`
`,t.jsx(n.h2,{id:`worked-example-reducing-food-waste-at-a-grocery-chain`,children:`Worked example: reducing food waste at a grocery chain`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Prompt`}),`: "A regional grocery chain says fresh food waste is too high. You are the FDE. How would you help?"`]}),`
`,t.jsx(n.h3,{id:`1-clarify`,children:`1. Clarify`}),`
`,t.jsx(n.p,{children:`Questions to ask, with plausible answers an interviewer might give:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`Answer`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`How is waste measured and what is it today?`}),t.jsx(n.td,{children:`Write-offs in the inventory system, about 4% of fresh sales`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`What is the scale?`}),t.jsx(n.td,{children:`200 stores, about 1 billion in annual fresh sales`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Which categories matter most?`}),t.jsx(n.td,{children:`Bakery, produce, ready meals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who decides how much to order?`}),t.jsx(n.td,{children:`Store department managers, with a simple system suggestion`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`What data exists?`}),t.jsx(n.td,{children:`Daily sales per item per store, deliveries, write-offs, promotions, 3 years of history`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`What has been tried?`}),t.jsx(n.td,{children:`A vendor forecasting tool; managers override it most of the time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Constraints?`}),t.jsx(n.td,{children:`Do not increase empty shelves; managers keep final say`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Already the most important insight is visible: `,t.jsx(n.strong,{children:`managers override the existing forecast`}),`. A better model alone may not change anything; adoption is part of the problem.`]}),`
`,t.jsx(n.h3,{id:`2-quick-sizing`,children:`2. Quick sizing`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Fresh sales             1,000M per year
Waste at 4%             40M per year
Target: 4% to 3%        10M per year saved, before any sales impact
Guardrail               on-shelf availability must not fall
`})}),`
`,t.jsx(n.h3,{id:`3-decompose`,children:`3. Decompose`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Driver tree for fresh food waste
flowchart TD
  W["Fresh waste 4% of sales"] --> O["Too much arrives"]
  W --> S["Too little sells in time"]
  O --> O1["Forecast error"]
  O --> O2["Manager overrides"]
  O --> O3["Supplier pack sizes"]
  S --> S1["Markdown too late"]
  S --> S2["Poor rotation on shelf"]
  S --> S3["Short shelf life on arrival"]
  O1 --> U1["Better item-store forecasts"]
  O2 --> U2["Explainable order suggestions"]
  S1 --> U3["Dynamic markdown timing"]
  S3 --> U4["Supplier freshness tracking"]
`})}),`
`,t.jsx(n.h3,{id:`4-prioritise`,children:`4. Prioritise`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Use case`}),t.jsx(n.th,{children:`Value`}),t.jsx(n.th,{children:`Feasibility`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`U1 better forecasts`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Model work, but adoption risk because of overrides`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`U2 explainable order suggestions`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Addresses why overrides happen; uses existing data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`U3 markdown timing`}),t.jsx(n.td,{children:`Medium to high`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Clear, measurable, fast feedback loop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`U4 supplier freshness`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Needs supplier data not yet available`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A strong answer picks `,t.jsx(n.strong,{children:`U2 combined with a modest forecast improvement`}),`, or `,t.jsx(n.strong,{children:`U3`}),` as a fast win, and justifies it. For example: "I would start with markdown timing for bakery in 10 stores. Bakery waste is daily, so we see results in weeks, the data already exists, and it builds trust with managers before we touch ordering, where overrides show trust is low."`]}),`
`,t.jsx(n.h3,{id:`5-design-the-first-project`,children:`5. Design the first project`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data`}),`: daily item-store sales, stock on hand, deliveries, write-offs, promotions; join on item and store IDs; handle missing days and item code changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logic`}),`: for each item and store, predict remaining sales before close by hour of day; recommend a markdown time and discount when expected leftover exceeds a threshold. Start with a simple model or even rules from historical sell-through curves; compare against current practice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delivery`}),`: a list on the store's handheld device at 2pm and 5pm, "mark down these 12 items by 30%", with a one-line reason.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feedback`}),`: managers record whether they followed it; that data improves the model and reveals trust problems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations`}),`: nightly batch job, alert if sales data is late, fall back to the default markdown schedule.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`6-measure`,children:`6. Measure`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Primary metric`}),`: bakery waste as a percentage of bakery sales in pilot stores.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Comparison`}),`: 10 pilot stores versus 10 matched control stores, 8 weeks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrails`}),`: bakery margin, on-shelf availability at 6pm, customer complaints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adoption`}),`: share of recommendations followed, by store.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`7-risks-and-next-steps`,children:`7. Risks and next steps`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Managers ignore recommendations: involve two store managers in design; show reasons; track compliance by store.`}),`
`,t.jsx(n.li,{children:`Markdowns train customers to wait: monitor full-price sell-through and time of purchase.`}),`
`,t.jsx(n.li,{children:`Next: use what was learned about trust to tackle ordering (U2), then forecasting (U1), then expand categories.`}),`
`]}),`
`,t.jsx(n.h2,{id:`practical-coding-example-messy-data-wrangling`,children:`Practical coding example: messy data wrangling`}),`
`,t.jsx(n.p,{children:`A very common practical round: "Here is an export from the customer's system and a JSON feed of refunds. Produce net revenue per customer per month, in USD, and tell me what you had to reject and why."`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import io, json
from datetime import datetime
import pandas as pd

RAW_CSV = """order_id,customer,order_date,amount,currency,status
1001, ACME Corp ,2024-03-01,"1,200.50",USD,shipped
1002,acme corp,03/02/2024,980,usd,Shipped
1003,Globex,2024-03-02,,EUR,cancelled
1001, ACME Corp ,2024-03-01,"1,200.50",USD,shipped
1004,Initech,2024/03/05,$450.00,USD,SHIPPED
1005,Globex,not a date,300,EUR,shipped
1006,Globex,2024-03-09,200,GBP,shipped
"""

RAW_JSON = """[
  {"id": "r1", "order_id": "1002", "amount": {"value": "100", "currency": "USD"}},
  {"id": "r2", "order_id": "1004", "amount": {"value": 50}},
  {"id": "r3", "order_id": "9999", "amount": {"value": "20", "currency": "USD"}}
]"""

FX_TO_USD = {"USD": 1.0, "EUR": 1.08}           # GBP missing on purpose
DATE_FORMATS = ("%Y-%m-%d", "%Y/%m/%d", "%m/%d/%Y")   # US order assumed: confirm with data owner

def parse_date(value: str):
    for fmt in DATE_FORMATS:
        try:
            return datetime.strptime(value, fmt).date()
        except ValueError:
            continue
    return None

def parse_amount(value) -> float | None:
    cleaned = str(value).replace("$", "").replace(",", "").strip()
    try:
        return float(cleaned)
    except ValueError:
        return None

def load_orders(raw: str) -> pd.DataFrame:
    df = pd.read_csv(io.StringIO(raw), dtype=str, keep_default_na=False)
    df = df.apply(lambda col: col.str.strip())
    df["customer_key"] = df["customer"].str.lower().str.replace(r"\\s+", " ", regex=True)
    df["status"] = df["status"].str.lower()
    df["currency"] = df["currency"].str.upper()
    df["order_date"] = df["order_date"].map(parse_date)
    df["amount"] = df["amount"].map(parse_amount)

    dupes = df[df.duplicated("order_id", keep=False)]
    conflicting = dupes.groupby("order_id").nunique().gt(1).any(axis=1)
    if conflicting.any():
        raise ValueError(f"conflicting duplicates: {list(conflicting[conflicting].index)}")
    return df.drop_duplicates("order_id")

def reject_reason(row) -> str | None:
    if row.status == "cancelled":
        return "cancelled"
    if pd.isna(row.order_date):
        return "bad_date"
    if pd.isna(row.amount):
        return "missing_amount"
    if row.currency not in FX_TO_USD:
        return "unknown_currency"
    return None

def net_revenue(raw_csv: str, raw_json: str) -> tuple[pd.DataFrame, pd.DataFrame]:
    orders = load_orders(raw_csv)
    orders["reject_reason"] = orders.apply(reject_reason, axis=1)
    rejected = orders[orders["reject_reason"].notna()][["order_id", "reject_reason"]]
    good = orders[orders["reject_reason"].isna()].copy()
    good["amount_usd"] = good["amount"] * good["currency"].map(FX_TO_USD)

    refunds = pd.json_normalize(json.loads(raw_json))
    refunds["refund"] = refunds["amount.value"].map(parse_amount)
    refunds = refunds.merge(good[["order_id", "currency"]], on="order_id", how="left")
    orphans = refunds[refunds["currency"].isna()]
    refunds = refunds[refunds["currency"].notna()].copy()
    refunds["amount.currency"] = refunds["amount.currency"].fillna(refunds["currency"])
    refunds["refund_usd"] = refunds["refund"] * refunds["amount.currency"].map(FX_TO_USD)

    good = good.merge(refunds.groupby("order_id")["refund_usd"].sum().reset_index(),
                      on="order_id", how="left").fillna({"refund_usd": 0.0})
    good["net_usd"] = good["amount_usd"] - good["refund_usd"]
    good["month"] = pd.to_datetime(good["order_date"]).dt.to_period("M")
    report = (good.groupby(["customer_key", "month"], as_index=False)["net_usd"].sum()
                  .round({"net_usd": 2}).sort_values("net_usd", ascending=False))

    rejected = pd.concat([rejected, orphans.assign(reject_reason="orphan_refund")
                          [["order_id", "reject_reason"]]], ignore_index=True)
    return report, rejected

report, rejected = net_revenue(RAW_CSV, RAW_JSON)
print(report)      # acme corp 2024-03 2080.50, initech 2024-03 400.00
print(rejected)    # 1003 cancelled, 1005 bad_date, 1006 unknown_currency, 9999 orphan_refund
`})}),`
`,t.jsx(n.p,{children:`What the interviewer is looking for, beyond working code:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You looked at the data first`}),` and listed the problems out loud: whitespace and case in names, mixed date formats, currency symbols and thousands separators, blanks, exact duplicates, unknown currency, refunds without a currency, orphan refunds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You never silently drop rows`}),`: every rejected record has a reason, and the totals reconcile.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You flagged ambiguity`}),` instead of guessing silently: `,t.jsx(n.code,{children:`03/02/2024`}),` could be 2 March or 3 February. Say "I assumed US format; I would confirm with the data owner and check whether any day value exceeds 12 in that column".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You distinguished exact duplicates from conflicting ones`}),`: exact duplicates are dropped, conflicting ones stop the pipeline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You thought about entity resolution`}),`: lower-casing fixes "ACME Corp" vs "acme corp", but "ACME Corporation" would need a mapping table or fuzzy matching reviewed by a human.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You would add tests`}),`: one assertion per messy case, so the next schema change fails loudly.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A plain standard-library version (csv, json, collections) is equally acceptable; some interviewers prefer it because it shows you are not relying on a library to hide the logic. More on this kind of work in `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-data-integration`,children:`Enterprise Data Integration`}),` and `,t.jsx(n.a,{href:`#/forward-deployed/debugging-customer-environments`,children:`Debugging Customer Environments`}),`.`]}),`
`,t.jsx(n.h2,{id:`sample-customer-role-play`,children:`Sample customer role-play`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Setup`}),`: you deployed a reporting pipeline last month. The interviewer plays the head of operations: "Your dashboard showed the wrong numbers in my board meeting this morning. My CEO asked me why we are paying for this. I need it fixed today, and I want to know why it happened."`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Shape of a strong role-play response
sequenceDiagram
  autonumber
  participant C as Head of operations
  participant F as FDE
  C->>F: wrong numbers in my board meeting
  F->>C: acknowledge impact, no excuses
  F->>C: clarify which numbers and how wrong
  C-->>F: revenue 15% lower than finance report
  F->>C: immediate plan and next update time
  F->>F: investigate, find late upstream load
  F->>C: root cause, fix, prevention, in plain words
  F->>C: offer a corrected summary for the CEO
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Weak answer`}),`:`]}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsx(n.p,{children:`"That is strange, the pipeline ran fine on our side. It is probably your ERP export, it has been flaky. I can look at it, but we have a release this week, so it might be Thursday. Technically the dashboard only shows what is in the warehouse."`}),`
`]}),`
`,t.jsx(n.p,{children:`Why it fails: deflects blame, no empathy, vague timeline, technical defensiveness, no plan.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Strong answer`}),`:`]}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsx(n.p,{children:`"I am sorry. Being caught out in front of your CEO is exactly what this system should prevent, and it is on me to fix it. To make sure I look at the right thing: which numbers were off, and what did you compare them with?"`}),`
`,t.jsx(n.p,{children:`(Customer: revenue was about 15% lower than the finance report.)`}),`
`,t.jsx(n.p,{children:`"Thank you. Here is what I will do. In the next hour I will compare the dashboard with the finance figures line by line and tell you what caused the gap. By 3pm you will have either corrected numbers or a clear explanation you can forward to your CEO. Separately, I will add a check so the dashboard shows a warning instead of a wrong number if this ever happens again. Does 3pm work for you, and would a one-paragraph summary for your CEO help?"`}),`
`]}),`
`,t.jsx(n.p,{children:`Later follow-up, after finding that one region's data load arrived late:`}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsx(n.p,{children:`"The cause: the overnight load from the EMEA ERP finished after the dashboard refreshed, so EMEA revenue was missing. That is our gap; we should never show partial data as complete. Fixed today: the numbers are corrected. Prevention: the dashboard now checks that every region has loaded and shows a 'data incomplete' banner otherwise, and I get an alert. I have also asked your IT team whether the load can finish earlier."`}),`
`]}),`
`,t.jsxs(n.p,{children:[`What evaluators commonly look for: `,t.jsx(n.strong,{children:`acknowledge impact`}),`, `,t.jsx(n.strong,{children:`clarify before acting`}),`, `,t.jsx(n.strong,{children:`commit to a specific next update`}),`, `,t.jsx(n.strong,{children:`explain in plain language`}),`, `,t.jsx(n.strong,{children:`separate fix from prevention`}),`, `,t.jsx(n.strong,{children:`own what is yours without throwing anyone under the bus`}),`, and `,t.jsx(n.strong,{children:`help the stakeholder with their own problem`}),` (the CEO conversation).`]}),`
`,t.jsx(n.h2,{id:`practice-questions-by-round`,children:`Practice questions by round`}),`
`,t.jsx(n.h3,{id:`coding`,children:`Coding`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parse a log file and return the top 5 error types by count per hour.`}),` Outline: clarify format and malformed lines; stream line by line; dictionary of counters keyed by hour; handle timezones; test with bad lines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Implement a rate limiter for calls to a customer API.`}),` Outline: token bucket or sliding window; per-key state; thread safety; what to do when limited (queue or reject). See `,t.jsx(n.a,{href:`#/low-level-design/lld-rate-limiter`,children:`Rate Limiter LLD`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Merge overlapping time intervals from two calendars.`}),` Outline: sort by start, sweep and merge; edge cases for touching intervals and timezones; complexity n log n.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write a function that diffs two versions of a JSON config and reports added, removed and changed keys.`}),` Outline: recursive walk; paths as dotted keys; lists by index or by an ID field; clear output format.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`practical-data-and-debugging`,children:`Practical data and debugging`}),`
`,t.jsxs(n.ol,{start:`5`,children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`This nightly job started producing empty reports. Find out why.`}),` Outline: reproduce; check inputs before code; look for schema or name changes, timezone shifts, filters now matching nothing; add a row-count assertion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clean and join two customer lists from different systems.`}),` Outline: normalise keys; exact match first, then fuzzy candidates for human review; report match rates and unmatched records.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A service is slow only for one customer tenant.`}),` Outline: compare data volume and query plans for that tenant; missing index or N+1 queries; per-tenant metrics; fix and verify.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`An LLM extraction pipeline's accuracy dropped this week.`}),` Outline: check eval set results by document type; find input distribution changes (new template, scan quality); check prompt or model version changes; roll back via flag; add the new cases to the eval set.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`decomposition-case`,children:`Decomposition case`}),`
`,t.jsxs(n.ol,{start:`9`,children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A hospital network wants to reduce patient readmissions.`}),` Outline: metric and baseline; drivers (discharge quality, follow-up, medication adherence, high-risk patients); first project such as a risk list for follow-up calls; privacy constraints; pilot one ward.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`An airline wants to reduce delays caused by maintenance.`}),` Outline: delay minutes by cause; drivers (parts availability, unscheduled faults, crew scheduling); first project such as parts pre-positioning from fault history; data from maintenance logs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A bank wants to use AI to speed up commercial loan approvals.`}),` Outline: map steps and time per step; document collection and spreading as bottleneck; extraction with human review; credit decision stays human; audit and model risk governance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A manufacturer has quality defects on one production line.`}),` Outline: defect rate and cost; join sensor, batch and inspection data; root cause analysis before prediction; dashboard for line engineers; then alerts. See `,t.jsx(n.a,{href:`#/forward-deployed/case-operational-data-platform`,children:`Case: Operational Data Platform`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`customer-scenario-or-role-play`,children:`Customer scenario or role-play`}),`
`,t.jsxs(n.ol,{start:`13`,children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The customer's CISO says your product cannot use their data with an external LLM.`}),` Outline: understand the specific concern; options such as regional or private endpoints, redaction, contractual terms, self-hosted models; agree a review path. See `,t.jsx(n.a,{href:`#/forward-deployed/security-compliance-procurement`,children:`Security, Compliance and Procurement`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A VP demands a feature by Friday that is out of scope.`}),` Outline: understand the underlying need; offer options with trade-offs; involve the sponsor; record the decision.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Users are not adopting the tool you built.`}),` Outline: get per-user data; shadow non-users; find friction (workflow fit, speed, trust); fix visibly; involve champions and managers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The customer's IT team is hostile because your project bypasses them.`}),` Outline: listen; acknowledge; invite them in as co-owners; align with their standards; plan handover to them.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`system-design`,children:`System design`}),`
`,t.jsxs(n.ol,{start:`17`,children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design a document question-answering assistant for a law firm with strict access controls.`}),` Outline: ingestion with permission metadata; retrieval filtered by user permissions; citations; evals; audit logs; hosting constraints. See `,t.jsx(n.a,{href:`#/agentic-ai/design-rag-assistant`,children:`Design a RAG Assistant`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design a pipeline that syncs data from five legacy systems into one operational view.`}),` Outline: CDC or batch extracts; staging and canonical model; entity resolution; data quality checks; lineage; freshness SLOs. See `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`Change Data Capture`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design an AI support agent that can issue refunds in the customer's billing system.`}),` Outline: tool permissions, limits and approvals for refunds; idempotent tool calls; escalation to humans; audit; evals. See `,t.jsx(n.a,{href:`#/agentic-ai/design-support-agent`,children:`Design a Support Agent`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploy your vendor's product inside a customer's air-gapped network.`}),` Outline: offline artefacts and registries; config management; no external telemetry so local observability; upgrade process; support without remote access. See `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`Customer Environment Deployments`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`behavioural`,children:`Behavioural`}),`
`,t.jsxs(n.ol,{start:`21`,children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tell me about a time you delivered with very unclear requirements.`}),` Outline: situation, how you created clarity (questions, prototype), the decision you made, result with numbers, what you learned.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tell me about a time you said no to a customer or stakeholder.`}),` Outline: the request, why it was wrong, the alternative you offered, how the relationship held up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tell me about a production failure you owned.`}),` Outline: impact, your immediate response, root cause, prevention, what changed in how you work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tell me about something you built that got used far more, or less, than expected.`}),` Outline: what you expected, what happened, why, and what it taught you about users.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Use the STAR shape (situation, task, action, result) for behavioural answers and make sure the `,t.jsx(n.strong,{children:`action is yours`}),` and the `,t.jsx(n.strong,{children:`result has a number`}),`.`]}),`
`,t.jsx(n.h2,{id:`preparation-plan`,children:`Preparation plan`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Four week preparation plan
flowchart LR
  W1["Week 1 · coding and data"] --> W2["Week 2 · decomposition cases"]
  W2 --> W3["Week 3 · design and AI systems"]
  W3 --> W4["Week 4 · role-play, stories, mocks"]
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Week`}),t.jsx(n.th,{children:`Focus`}),t.jsx(n.th,{children:`Concrete practice`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Coding and data wrangling`}),t.jsx(n.td,{children:`10 practical problems in Python; 3 messy-data exercises with pandas and plain Python; write tests for each`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Decomposition`}),t.jsx(n.td,{children:`6 cases out loud with a timer, using the 7-step structure; record yourself and review pacing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`System design`}),t.jsx(n.td,{children:`4 designs with enterprise constraints (identity, data residency, legacy integration, on-prem); 2 LLM system designs with evals and guardrails`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`Role-play and behavioural`}),t.jsx(n.td,{children:`8 STAR stories with numbers; 4 role-plays with a friend playing a difficult stakeholder; 2 full mock loops`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Reading order on this site: `,t.jsx(n.a,{href:`#/forward-deployed/what-is-fde`,children:`What a Forward Deployed Engineer Does`}),`, `,t.jsx(n.a,{href:`#/forward-deployed/customer-discovery`,children:`Customer Discovery`}),`, `,t.jsx(n.a,{href:`#/forward-deployed/prototype-to-production`,children:`From Prototype to Production`}),`, `,t.jsx(n.a,{href:`#/forward-deployed/enterprise-ai-solutions`,children:`Enterprise AI Solutions`}),`, `,t.jsx(n.a,{href:`#/forward-deployed/ontologies-semantic-layer`,children:`Ontologies and Semantic Layers`}),`, then the two cases, `,t.jsx(n.a,{href:`#/forward-deployed/case-insurance-claims-ai`,children:`Insurance Claims AI`}),` and `,t.jsx(n.a,{href:`#/forward-deployed/case-operational-data-platform`,children:`Operational Data Platform`}),`. For design rounds, use the `,t.jsx(n.a,{href:`#/interview-prep/system-design-framework`,children:`System Design Interview Framework`}),`, the `,t.jsx(n.a,{href:`#/interview-prep/big-tech-question-bank`,children:`Big Tech Question Bank`}),` and `,t.jsx(n.a,{href:`#/interview-prep/leveling-expectations`,children:`Leveling Expectations`}),`.`]}),`
`,t.jsx(o,{items:[{value:`6`,label:`round types commonly reported: coding, practical, decomposition, role-play, design, behavioural`},{value:`7 steps`,label:`for a decomposition case: clarify, map, decompose, prioritise, design, measure, risks`},{value:`8`,label:`STAR stories worth preparing, each with a number in the result`},{value:`~10 min`,label:`of a 50 minute case spent on clarifying and sizing before any solution`}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-the-fde-loop-format`,children:`Advantages and disadvantages of the FDE loop format`}),`
`,t.jsx(s,{prosTitle:`Why the format helps you`,consTitle:`What makes it hard`,pros:[`Rewards practical skill and judgement over memorised algorithms`,`Lets strong communicators show strengths that standard loops ignore`,`Cases are close to real work, so preparation also makes you better at the job`,`Multiple valid answers: structure and reasoning earn credit`],cons:[`Open-ended rounds are hard to prepare for and easy to ramble in`,`Breadth is demanding: coding, data, design, product and people in one loop`,`Formats vary by company and are less publicly documented`,`Role-plays can feel artificial, which unsettles some candidates`]}),`
`,t.jsx(n.h2,{id:`best-practices-in-the-room`,children:`Best practices in the room`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Restate and clarify`}),` before every problem, including coding ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Say your plan`}),` before executing, then follow it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use numbers`}),`: rough sizing makes every later decision more credible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pick one thing and go deep`}),`, rather than listing ten shallow ideas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Name what you are not doing`}),` and why.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handle curveballs by adapting`}),`: "Given that, I would change X and keep Y."`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Close with a summary`}),` and next steps, as you would with a customer.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Technology-first answers`}),`: "I would use an LLM" before knowing the problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring adoption`}),`: a perfect model nobody uses is a failed deployment, and interviewers know it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Assuming clean data`}),` in practical rounds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Generic system designs`}),` that ignore the customer's identity provider, network or compliance rules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Defensive role-play`}),`: arguing with the stakeholder instead of solving their problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stories without ownership or numbers`}),` in behavioural rounds.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Palantir`}),` is commonly reported to use decomposition interviews and practical debugging or re-engineering style rounds for FDSE candidates, alongside coding and behavioural interviews.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI companies`}),` hiring FDEs commonly report loops that include building or extending a small LLM application, discussing evals and prompt strategy, and a customer scenario.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enterprise software startups`}),` often use a take-home with a messy dataset followed by a discussion of choices, which is close to the practical round above.`]}),`
`,t.jsx(n.li,{children:`Candidates commonly report that the role-play and decomposition rounds, not coding, are where most FDE candidates are filtered out.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI-assisted coding in interviews`}),`: some companies now allow or expect the use of coding assistants in practical rounds, shifting evaluation towards problem framing, verification and judgement. Ask the recruiter what the policy is.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM system rounds`}),` for FDEs commonly probe evals, retrieval quality, guardrails, cost and how you would prove value to a customer. See `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI System Design Interviews`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent scenarios`}),`: questions about giving an agent access to customer systems test permissions, approvals and audit thinking. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`More FDE roles, more variety`}),`: as the title spreads, loops differ more; read each company's posting and ask the recruiter about round formats.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-other-interview-loops`,children:`Comparison with other interview loops`}),`
`,t.jsx(i,{items:[{title:`FDE loop`,tagline:`Can you deliver outcomes in a messy customer world?`,points:[`Practical coding and messy data`,`Decomposition case and role-play`,`Design with enterprise constraints`,`Ownership and communication weigh heavily`]},{title:`Product SWE loop`,tagline:`Can you build the product well?`,points:[`Algorithms and data structures`,`Large-scale system design`,`Less emphasis on customers`,`Behavioural on teamwork and impact`]},{title:`Consulting case interview`,tagline:`Can you structure a business problem?`,points:[`Frameworks and sizing`,`No coding or technical design`,`Executive communication`,`Recommendations, not implementations`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An FDE loop is like the hiring process for an `,t.jsx(n.strong,{children:`expedition guide`}),` rather than a gym trainer. They check you are fit (coding), but mostly they want to see you read a confusing map (decomposition), cope when the weather turns (curveballs and debugging), keep an anxious client calm and honest about the risks (role-play), plan a route with the gear you actually have (system design), and tell stories of past trips where you got people home (behavioural).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why do you want to be a forward deployed engineer rather than a product engineer?`,children:t.jsx(n.p,{children:`A strong answer is specific and honest: you like seeing code used by real people, you are energised by ambiguity and by customers, and you enjoy breadth across data, integration and product. Give evidence, such as a time you worked directly with users and changed what you built because of it. Show you understand the costs too: context switching, travel, messy environments, and the discipline needed to avoid bespoke snowflakes. Avoid framing it as "product engineering but easier" or "sales but technical".`})}),`
`,t.jsx(c,{q:`How do you start a decomposition case when the prompt is one sentence?`,children:t.jsx(n.p,{children:`Do not start with a solution. Ask about the outcome and how it is measured today, the scale, the users and who makes the decisions, the data available, what has been tried and the constraints. Write the answers down. Do a quick sizing to know what the prize is. Then say your plan: "I will break waste into drivers, pick one use case, design it, and explain how we would measure it." That structure reassures the interviewer and keeps you on time.`})}),`
`,t.jsx(c,{q:`What do interviewers look for in a practical data round?`,children:t.jsx(n.p,{children:`That you inspect the data before transforming it, list the problems you see, handle each one explicitly, never silently drop records, flag ambiguities such as date formats and ask how to resolve them, reconcile totals, and write tests for the messy cases. Clean, working code matters, but so does narrating trade-offs: what you would confirm with the data owner, what you would do at larger scale, and how you would make the pipeline fail loudly next time.`})}),`
`,t.jsx(c,{q:`How should you handle a role-play where the customer is angry?`,children:t.jsx(n.p,{children:`Acknowledge the impact without excuses or blame, then clarify exactly what happened before acting. Commit to a specific next step and time for the next update. When you know the cause, explain it in plain language, separating the immediate fix from prevention. Own what is yours, and help the stakeholder with their own problem, such as what to tell their boss. Stay calm, do not argue about whose fault it was, and do not over-promise.`})}),`
`,t.jsx(c,{q:`How is FDE system design different from standard system design?`,children:t.jsxs(n.p,{children:[`Standard design rounds usually emphasise internet scale. FDE design rounds emphasise `,t.jsx(n.strong,{children:`customer constraints`}),`: integrating with legacy systems, using the customer's identity provider and permissions, data residency, running in their cloud or on-premises, limited access for debugging, change windows, and handover to their team. Scale is usually moderate; correctness, security, operability and adoption matter more. Mention data quality, observability and rollout explicitly, and for AI systems, evals and guardrails.`]})}),`
`,t.jsx(c,{q:`What makes a strong behavioural story for an FDE role?`,children:t.jsxs(n.p,{children:[`A specific situation with real stakes, a clear account of what `,t.jsx(n.strong,{children:`you`}),` did (not just the team), decisions made under ambiguity, interaction with users or stakeholders, a result with a number (time saved, adoption, revenue, incidents reduced), and a reflection on what you would do differently. Stories about saying no, recovering from failure, and getting something adopted are particularly relevant. Prepare around eight and adapt them to different questions.`]})}),`
`,t.jsx(c,{q:`The interviewer adds a constraint halfway through the case. What do you do?`,children:t.jsx(n.p,{children:`Treat it as a gift, not an attack: it usually simulates what happens in real deployments. Restate the new constraint, explain how it changes your plan, and adapt the simplest part first. For example, if historical data turns out to be unreliable, you might start with rules from expert knowledge plus data collection, and move to a model later. Show you can keep the goal fixed while changing the route.`})}),`
`,t.jsx(c,{q:`How would you prepare for an FDE interview in four weeks?`,children:t.jsx(n.p,{children:`Week one: practical coding and messy data exercises with tests. Week two: six or more decomposition cases out loud with a timer, using a fixed structure. Week three: system designs with enterprise constraints, plus LLM systems with evals and guardrails. Week four: STAR stories with numbers, role-plays with a partner, and full mock loops. Throughout, read about the company's product and customers so your examples fit their world.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`FDE interviews test `,t.jsx(n.strong,{children:`practical coding on messy data, structured decomposition of ambiguous problems, customer communication, enterprise-aware system design and ownership`}),`. Clarify before solving, size the problem with numbers, decompose and pick `,t.jsx(n.strong,{children:`one`}),` first project, design it end to end with measurement and rollout, and in role-plays `,t.jsx(n.strong,{children:`acknowledge, clarify, commit and follow through`}),`. Practise out loud with a timer; structure and habits beat memorised answers.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};