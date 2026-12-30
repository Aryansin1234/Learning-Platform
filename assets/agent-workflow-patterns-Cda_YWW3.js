import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Agent Workflow Patterns`,summary:`Prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer, plan-and-execute, reflection and human-in-the-loop gates, graph-based orchestration with LangGraph, and how to pick the simplest pattern that works.`,level:`Intermediate`,tags:[`workflow patterns`,`prompt chaining`,`routing`,`orchestrator-workers`,`evaluator-optimizer`,`plan-and-execute`,`LangGraph`,`human-in-the-loop`],order:4};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Most successful LLM systems are not free-roaming agents but `,t.jsx(n.strong,{children:`compositions of a few simple patterns`}),`: `,t.jsx(n.strong,{children:`chain`}),` steps in sequence, `,t.jsx(n.strong,{children:`route`}),` inputs to specialized handlers, `,t.jsx(n.strong,{children:`parallelize`}),` independent work or vote, let an `,t.jsx(n.strong,{children:`orchestrator`}),` split work among `,t.jsx(n.strong,{children:`workers`}),`, loop a generator with an `,t.jsx(n.strong,{children:`evaluator`}),`, `,t.jsx(n.strong,{children:`plan then execute`}),`, `,t.jsx(n.strong,{children:`reflect`}),` on output, and insert `,t.jsx(n.strong,{children:`human approval gates`}),` before risky actions. Graph frameworks such as `,t.jsx(n.strong,{children:`LangGraph`}),` express these as nodes, edges and shared state with checkpoints. Pick the `,t.jsx(n.strong,{children:`simplest pattern that meets the quality bar`}),`, and add autonomy only when the task needs it.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workflow pattern`}),`: a reusable arrangement of LLM calls, tools and code where the control flow is defined (fully or mostly) by the developer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic pattern`}),`: a pattern in which the model chooses some of the control flow at runtime, such as which worker to spawn or when to stop iterating.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graph-based orchestration`}),`: representing the system as a state machine: `,t.jsx(n.strong,{children:`nodes`}),` do work, `,t.jsx(n.strong,{children:`edges`}),` (fixed or conditional) decide what runs next, and a typed `,t.jsx(n.strong,{children:`state`}),` object flows through and is persisted.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The patterns below are commonly described in practitioner guides, notably Anthropic's "Building effective agents" (2024), and appear in every major framework under various names. They sit on a spectrum from fully code-driven to fully model-driven. See `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`What AI Agents Are`}),` for the agent end of the spectrum.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability`}),`: fixed paths are testable and predictable; each step can be evaluated alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and latency`}),`: you pay only for the calls the pattern needs, not for a model wandering.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Debuggability`}),`: when something fails you know which node failed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviews`}),`: candidates are commonly asked to justify "why an agent here instead of a pipeline". Knowing the pattern vocabulary lets you answer precisely. See `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI System Design Interviews`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-patterns`,children:`The patterns`}),`
`,t.jsx(n.h3,{id:`1-prompt-chaining`,children:`1. Prompt chaining`}),`
`,t.jsxs(n.p,{children:[`Break a task into a fixed sequence; each call consumes the previous output. Add `,t.jsx(n.strong,{children:`gates`}),` (code checks) between steps.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Prompt chain with a programmatic gate
flowchart LR
  IN["Input"] --> S1["LLM: outline"]
  S1 --> G{"Gate: outline valid?"}
  G -->|yes| S2["LLM: draft"]
  G -->|no| FAIL["Stop or retry"]
  S2 --> S3["LLM: translate"]
  S3 --> OUT["Output"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use when`}),` the task decomposes cleanly into fixed subtasks: outline then write, extract then validate then format.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Why it works`}),`: each call has an easier job, so accuracy goes up, at the cost of latency.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`2-routing`,children:`2. Routing`}),`
`,t.jsx(n.p,{children:`Classify the input, then send it to a specialized prompt, tool set or model.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use when`}),` inputs fall into distinct categories handled better separately: refund vs technical vs sales questions, or easy vs hard queries routed to a small vs large model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Router options`}),`: an LLM classifier, an embedding similarity match, or a traditional classifier. Always include a fallback route.`]}),`
`,t.jsxs(n.li,{children:[`Routing is also the cheapest `,t.jsx(n.strong,{children:`cost optimization`}),`: send most traffic to a small model. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`3-parallelization`,children:`3. Parallelization`}),`
`,t.jsx(n.p,{children:`Two flavours:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sectioning`}),`: split independent subtasks and run them concurrently, then aggregate. Example: one call answers the question while another screens it for policy violations; or review a document's security, performance and style aspects in parallel.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voting`}),`: run the same task several times (or with different prompts or models) and combine: majority vote, best-of-n with a judge, or "flag if any reviewer flags". Example: code vulnerability review where any of three reviewers finding an issue triggers a human look.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Parallelization trades `,t.jsx(n.strong,{children:`tokens for latency or confidence`}),`.`]}),`
`,t.jsx(n.h3,{id:`4-orchestrator-workers`,children:`4. Orchestrator-workers`}),`
`,t.jsxs(n.p,{children:[`A central LLM `,t.jsx(n.strong,{children:`dynamically`}),` decides the subtasks, dispatches them to worker calls (often in parallel), and synthesizes results. Unlike sectioning, the subtasks are `,t.jsx(n.strong,{children:`not known in advance`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Orchestrator decides subtasks at runtime and synthesizes
flowchart TB
  Q["Task: change API across repo"] --> O["Orchestrator LLM plans subtasks"]
  O --> W1["Worker: file A"]
  O --> W2["Worker: file B"]
  O --> W3["Worker: file C"]
  W1 --> SY["Orchestrator synthesizes"]
  W2 --> SY
  W3 --> SY
  SY --> CHECK{"Complete?"}
  CHECK -->|no| O
  CHECK -->|yes| DONE["Result"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use when`}),` the number and nature of subtasks depend on the input: multi-file code changes, research across an unknown number of sources.`]}),`
`,t.jsxs(n.li,{children:[`This is the bridge to multi-agent designs. See `,t.jsx(n.a,{href:`#/agentic-ai/multi-agent-systems`,children:`Multi-Agent Systems`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`5-evaluator-optimizer`,children:`5. Evaluator-optimizer`}),`
`,t.jsxs(n.p,{children:[`One call `,t.jsx(n.strong,{children:`generates`}),`, another `,t.jsx(n.strong,{children:`evaluates`}),` against criteria and gives feedback, and the loop repeats until the evaluator passes or a limit hits.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use when`}),` there are clear evaluation criteria and iteration measurably helps: translation nuance, code that must pass tests, writing that must hit a rubric.`]}),`
`,t.jsxs(n.li,{children:[`The best evaluators are `,t.jsx(n.strong,{children:`not LLMs at all`}),` when possible: compilers, test suites, schema validators, linters. Use an LLM judge only for qualities code cannot check. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsx(n.li,{children:`Always cap iterations; generators and judges can disagree forever.`}),`
`]}),`
`,t.jsx(n.h3,{id:`6-plan-and-execute`,children:`6. Plan-and-execute`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`planner`}),` writes an explicit multi-step plan; an `,t.jsx(n.strong,{children:`executor`}),` (often a cheaper model or a ReAct agent) performs each step; a `,t.jsx(n.strong,{children:`replanner`}),` revises the plan after each step or on failure.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use when`}),` tasks are long and benefit from foresight, and when a human should review the plan before execution.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Benefit`}),`: the strong model is called only to plan; execution steps can be cheaper. The plan doubles as a progress record.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Risk`}),`: plans go stale. Re-plan on new information rather than following blindly.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`7-reflection`,children:`7. Reflection`}),`
`,t.jsxs(n.p,{children:[`The model critiques `,t.jsx(n.strong,{children:`its own`}),` output (or trajectory) and revises. Variants include self-critique prompts, Reflexion-style episodic notes ("last attempt failed because..."), and a separate critic persona.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Helps most when the critique is `,t.jsx(n.strong,{children:`grounded`}),` in external feedback (test failures, tool errors). Pure self-reflection without new information gives inconsistent gains and can talk a correct answer into a wrong one.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`8-human-in-the-loop-gates`,children:`8. Human-in-the-loop gates`}),`
`,t.jsxs(n.p,{children:[`Pause execution and wait for a person to `,t.jsx(n.strong,{children:`approve, edit or reject`}),` before continuing.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Where`}),`: before irreversible actions (payment, send email, deploy, delete), after a plan is drafted, when confidence is low, or when the agent is stuck.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`How`}),`: the workflow persists its state, emits an approval request, and resumes from the same point when the answer arrives, possibly hours later. This requires durable state. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`UX`}),`: show the exact action and arguments, allow editing, record who approved.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`pattern-summary`,children:`Pattern summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Who decides the flow`}),t.jsx(n.th,{children:`Best for`}),t.jsx(n.th,{children:`Cost profile`}),t.jsx(n.th,{children:`Main risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt chaining`}),t.jsx(n.td,{children:`Code`}),t.jsx(n.td,{children:`Fixed decomposable tasks`}),t.jsx(n.td,{children:`N sequential calls`}),t.jsx(n.td,{children:`Latency adds up`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Routing`}),t.jsx(n.td,{children:`Classifier then code`}),t.jsx(n.td,{children:`Distinct input categories`}),t.jsx(n.td,{children:`1 extra small call`}),t.jsx(n.td,{children:`Misroutes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parallel: sectioning`}),t.jsx(n.td,{children:`Code`}),t.jsx(n.td,{children:`Independent subtasks`}),t.jsx(n.td,{children:`N calls, parallel latency`}),t.jsx(n.td,{children:`Aggregation quality`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parallel: voting`}),t.jsx(n.td,{children:`Code`}),t.jsx(n.td,{children:`Higher confidence`}),t.jsx(n.td,{children:`N times the tokens`}),t.jsx(n.td,{children:`Correlated errors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Orchestrator-workers`}),t.jsx(n.td,{children:`Model plans, code dispatches`}),t.jsx(n.td,{children:`Unknown subtasks`}),t.jsx(n.td,{children:`Variable`}),t.jsx(n.td,{children:`Over-decomposition, cost`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Evaluator-optimizer`}),t.jsx(n.td,{children:`Loop with judge`}),t.jsx(n.td,{children:`Clear criteria, iteration helps`}),t.jsx(n.td,{children:`2 calls per round`}),t.jsx(n.td,{children:`Endless loops, judge bias`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plan-and-execute`}),t.jsx(n.td,{children:`Model plans, executor runs`}),t.jsx(n.td,{children:`Long tasks, reviewable plans`}),t.jsx(n.td,{children:`1 big plus many small calls`}),t.jsx(n.td,{children:`Stale plans`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reflection`}),t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Revisions with feedback`}),t.jsx(n.td,{children:`Extra calls per revision`}),t.jsx(n.td,{children:`Degrading correct answers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Human gate`}),t.jsx(n.td,{children:`Human`}),t.jsx(n.td,{children:`Risky or ambiguous steps`}),t.jsx(n.td,{children:`Human time`}),t.jsx(n.td,{children:`Approval fatigue, latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Autonomous agent`}),t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Open-ended tasks`}),t.jsx(n.td,{children:`Highest, variable`}),t.jsx(n.td,{children:`Compounding errors`})]})]})]}),`
`,t.jsx(n.h2,{id:`graph-based-orchestration`,children:`Graph-based orchestration`}),`
`,t.jsxs(n.p,{children:[`Real systems combine patterns: route, then chain, with a human gate and an evaluator loop. A `,t.jsx(n.strong,{children:`graph`}),` makes that explicit. LangGraph (from the LangChain team) models an application as a `,t.jsx(n.code,{children:`StateGraph`}),`: a typed state, nodes that return partial state updates, and conditional edges. A `,t.jsx(n.strong,{children:`checkpointer`}),` persists state after every node, enabling resume, time travel debugging and human interrupts.`]}),`
`,t.jsx(n.h3,{id:`example-route-draft-evaluate-approve`,children:`Example: route, draft, evaluate, approve`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from typing import Literal, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from langgraph.types import interrupt, Command

class State(TypedDict):
    ticket: str
    category: str
    draft: str
    feedback: str
    attempts: int
    approved: bool

def classify(state: State) -> dict:
    label = llm_small(f"Classify as refund, technical or other:\\n{state['ticket']}").strip().lower()
    return {"category": label if label in {"refund", "technical"} else "other", "attempts": 0}

def draft_reply(state: State) -> dict:
    prompt = f"Category: {state['category']}\\nTicket: {state['ticket']}\\nFeedback: {state.get('feedback', '')}"
    return {"draft": llm_large(prompt), "attempts": state["attempts"] + 1}

def evaluate(state: State) -> dict:
    verdict = llm_judge(f"Does this reply follow policy and answer the ticket? Reply PASS or a fix.\\n{state['draft']}")
    return {"feedback": "" if verdict.startswith("PASS") else verdict}

def human_approval(state: State) -> dict:
    decision = interrupt({"draft": state["draft"], "category": state["category"]})   # pauses the graph
    return {"approved": decision == "approve"}

def send(state: State) -> dict:
    send_email(state["ticket"], state["draft"])        # idempotent send keyed by ticket ID
    return {}

def after_classify(state: State) -> Literal["draft_reply", "escalate"]:
    return "escalate" if state["category"] == "other" else "draft_reply"

def after_eval(state: State) -> Literal["draft_reply", "human_approval", "send", "escalate"]:
    if not state["feedback"]:
        return "human_approval" if state["category"] == "refund" else "send"
    return "draft_reply" if state["attempts"] < 3 else "escalate"

g = StateGraph(State)
g.add_node("classify", classify)
g.add_node("draft_reply", draft_reply)
g.add_node("evaluate", evaluate)
g.add_node("human_approval", human_approval)
g.add_node("send", send)
g.add_node("escalate", lambda s: {})

g.add_edge(START, "classify")
g.add_conditional_edges("classify", after_classify)
g.add_edge("draft_reply", "evaluate")
g.add_conditional_edges("evaluate", after_eval, ["draft_reply", "human_approval", "send", "escalate"])
g.add_conditional_edges("human_approval", lambda s: "send" if s["approved"] else "escalate")
g.add_edge("send", END)
g.add_edge("escalate", END)

app = g.compile(checkpointer=MemorySaver())          # use a database-backed checkpointer in production

config = {"configurable": {"thread_id": "ticket-981"}}
app.invoke({"ticket": "I was charged twice for order A-77"}, config)   # runs until the interrupt
# ... later, when a human clicks Approve:
app.invoke(Command(resume="approve"), config)                         # resumes from the checkpoint
`})}),`
`,t.jsx(n.p,{children:`What this shows:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),` (`,t.jsx(n.code,{children:`classify`}),` with a conditional edge), `,t.jsx(n.strong,{children:`evaluator-optimizer`}),` (`,t.jsx(n.code,{children:`draft_reply`}),` and `,t.jsx(n.code,{children:`evaluate`}),` loop with a 3-attempt cap), and a `,t.jsx(n.strong,{children:`human gate`}),` (`,t.jsx(n.code,{children:`interrupt`}),`) composed in one graph.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State is explicit and typed`}),`; every node returns only the fields it changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpoints`}),` make the pause safe: the process can restart and the run resumes by `,t.jsx(n.code,{children:`thread_id`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Side effects come last`}),` and should be idempotent, because nodes can re-run on resume.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The compiled graph from the example
stateDiagram-v2
  [*] --> classify
  classify --> draft_reply: refund or technical
  classify --> escalate: other
  draft_reply --> evaluate
  evaluate --> draft_reply: feedback and attempts left
  evaluate --> human_approval: pass and refund
  evaluate --> send: pass and technical
  evaluate --> escalate: attempts exhausted
  human_approval --> send: approve
  human_approval --> escalate: reject
  send --> [*]
  escalate --> [*]
`})}),`
`,t.jsx(n.h3,{id:`running-the-graph`,children:`Running the graph`}),`
`,t.jsx(l,{title:`Refund ticket through route, evaluate loop and human gate`,height:320,nodes:[{id:`in`,label:`Ticket queue`,sub:`new ticket`,x:8,y:50,kind:`queue`},{id:`router`,label:`classify`,sub:`small model`,x:30,y:20,kind:`service`},{id:`gen`,label:`draft_reply`,sub:`large model`,x:55,y:20,kind:`service`},{id:`judge`,label:`evaluate`,sub:`policy judge`,x:80,y:20,kind:`service`},{id:`ckpt`,label:`Checkpointer`,sub:`Postgres`,x:55,y:82,kind:`db`},{id:`human`,label:`Support lead`,sub:`approval UI`,x:85,y:75,kind:`user`},{id:`mail`,label:`Email API`,sub:`send`,x:25,y:82,kind:`external`}],steps:[{from:`in`,to:`router`,label:`charged twice for A-77`,detail:`A new thread starts. The router, a cheap model, labels the ticket as refund.`},{from:`router`,to:`gen`,label:`category=refund`,detail:`A conditional edge sends refund and technical tickets to drafting and everything else to a human queue.`},{from:`gen`,to:`judge`,label:`draft v1`,detail:`The large model drafts a reply. State now holds the draft and attempts=1.`},{from:`judge`,to:`gen`,label:`fix: cite refund window`,tone:`warn`,detail:`The evaluator finds a policy gap. Its feedback is written into state and the loop returns to drafting.`},{from:`gen`,to:`judge`,label:`draft v2`,detail:`The second draft uses the feedback. attempts=2, still under the cap of 3.`},{from:`judge`,to:`ckpt`,label:`PASS, interrupt for approval`,tone:`ok`,detail:`The draft passes. Because it is a refund, the graph hits interrupt. State is checkpointed and the worker is free.`},{from:`ckpt`,to:`human`,label:`approval request`,detail:`The UI shows the exact draft. The lead could approve, edit or reject. This can take minutes or hours.`},{from:`human`,to:`ckpt`,label:`resume: approve`,tone:`ok`,detail:`Resuming with the thread ID loads the checkpoint and continues from the approval node, not from the start.`},{from:`ckpt`,to:`mail`,label:`send reply (idempotent)`,tone:`ok`,detail:`The send node runs once. An idempotency key on the ticket ID makes a replay after a crash harmless.`}]}),`
`,t.jsx(n.h3,{id:`other-ways-to-orchestrate`,children:`Other ways to orchestrate`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plain code`}),`: functions, `,t.jsx(n.code,{children:`if`}),` statements and `,t.jsx(n.code,{children:`asyncio.gather`}),`. Best for simple chains and routes; no framework needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent SDKs`}),` (for example OpenAI Agents SDK, Google ADK): agents, handoffs and guardrails as primitives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable workflow engines`}),` (for example Temporal): deterministic workflows with LLM calls as activities, strong retries and long waits. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data pipeline tools`}),` for batch LLM jobs: the same chain pattern applied over millions of records with a queue. See `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs Stream`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`choosing-the-simplest-pattern-that-works`,children:`Choosing the simplest pattern that works`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Decision path from simplest to most autonomous
flowchart TB
  A{"One call with good context enough?"} -->|yes| P0["Single call plus retrieval"]
  A -->|no| B{"Steps known in advance?"}
  B -->|yes| C{"Distinct input types?"}
  C -->|yes| P1["Routing plus chains"]
  C -->|no| P2["Prompt chain, parallel where independent"]
  B -->|no| D{"Subtasks known only at runtime?"}
  D -->|yes| P3["Orchestrator-workers"]
  D -->|no| E{"Clear quality criteria?"}
  E -->|yes| P4["Evaluator-optimizer loop"]
  E -->|no| P5["Autonomous agent with budgets"]
  P1 --> H{"Risky actions?"}
  P2 --> H
  P3 --> H
  P4 --> H
  P5 --> H
  H -->|yes| G["Add human gates"]
`})}),`
`,t.jsx(n.p,{children:`A practical process:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build the baseline`}),`: one call, good prompt, retrieval if needed. Measure it on an eval set.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Find the failure`}),`: is it wrong category handling (add routing), too much in one prompt (chain), missing quality (evaluator), unknown steps (orchestrator or agent)?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add one pattern`}),` and re-measure. Keep it only if it moves the metric enough to justify cost and latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add gates`}),` wherever an error is expensive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graduate to an agent`}),` only when the path truly cannot be predicted.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`1`,label:`Extra call for a router, usually on a small cheap model`},{value:`2x per round`,label:`Calls in an evaluator-optimizer loop: generate plus judge`},{value:`3-5`,label:`Typical cap on evaluator or reflection iterations`},{value:`N x tokens`,label:`Cost of voting with N samples`},{value:`max(step)`,label:`Latency of parallel sectioning, versus the sum for a chain`}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Predictable, testable steps with clear failure points`,`Cost and latency are bounded by the pattern`,`Each node can use the right model and prompt`,`Patterns compose: route then chain then gate`,`Graph state and checkpoints enable pause, resume and human review`],cons:[`Less flexible than an agent for truly open-ended tasks`,`Chains add latency step by step`,`Voting and evaluator loops multiply token spend`,`Frameworks add abstraction and learning curve`,`Over-engineering: many patterns where one call would do`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Start with a single call and an eval set; add patterns only when evals justify them.`}),`
`,t.jsxs(n.li,{children:[`Put `,t.jsx(n.strong,{children:`code checks`}),` between steps (schema validation, regex, tests) rather than more LLM calls.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`deterministic evaluators`}),` (tests, compilers, validators) over LLM judges.`]}),`
`,t.jsx(n.li,{children:`Cap every loop: iterations, tokens and time.`}),`
`,t.jsxs(n.li,{children:[`Make side-effecting nodes `,t.jsx(n.strong,{children:`idempotent`}),` and place them late in the flow.`]}),`
`,t.jsx(n.li,{children:`Persist state for anything that waits on humans or runs long.`}),`
`,t.jsxs(n.li,{children:[`Trace per node: inputs, outputs, tokens, latency. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps & Observability`}),`.`]}),`
`,t.jsx(n.li,{children:`Use small models for routing and simple steps, large ones for hard reasoning.`}),`
`,t.jsx(n.li,{children:`Keep human approval UIs specific: exact action, editable, auditable.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Reaching for multi-agent frameworks before trying a chain.`}),`
`,t.jsx(n.li,{children:`LLM-as-judge loops with no cap and no external grounding.`}),`
`,t.jsx(n.li,{children:`Reflection that rewrites correct answers into wrong ones.`}),`
`,t.jsx(n.li,{children:`Routers without a fallback route.`}),`
`,t.jsx(n.li,{children:`Voting with the same model and prompt, so errors are correlated and the vote adds little.`}),`
`,t.jsx(n.li,{children:`Human gates everywhere, causing approval fatigue and rubber-stamping.`}),`
`,t.jsx(n.li,{children:`Side effects in early nodes, then re-running the node on resume and duplicating the action.`}),`
`,t.jsx(n.li,{children:`Hiding control flow inside prompts where it cannot be tested.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Support systems`}),` commonly route tickets by intent, draft replies with retrieval, and require human approval for refunds or account changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` use evaluator-optimizer loops where the evaluator is the test suite and linter, and orchestrator-workers for multi-file changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deep research features`}),` plan searches, fan out to parallel readers, then synthesize: plan-and-execute plus orchestrator-workers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content moderation and guardrails`}),` run in parallel with the main response (sectioning), blocking output if the screen fails. See `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LangGraph`}),` documentation includes reference implementations of routing, orchestrator-workers, evaluator-optimizer, plan-and-execute and human-in-the-loop interrupts.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vocabulary convergence`}),`: the chaining, routing, parallelization, orchestrator-workers and evaluator-optimizer terms are now widely shared across vendors and frameworks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution for agents`}),`: workflow engines and frameworks add checkpointing, long waits and resumable human gates as first-class features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning models`}),` reduce the need for some explicit planner and reflection steps, since the model plans internally, but external evaluators remain valuable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent SDK primitives`}),` such as handoffs, guardrails and sessions package these patterns behind small APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Visual and declarative builders`}),` let teams define graphs in configuration, while code-first graphs remain common for complex logic.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Workflow patterns`,tagline:`Code-defined paths`,points:[`Chaining, routing, parallel, gates`,`Predictable cost and latency`,`Test each node`,`Default choice for most products`]},{title:`Autonomous agent`,tagline:`Model-defined path`,points:[`Model picks tools and when to stop`,`Variable cost`,`Needs budgets and strong evals`,`For open-ended tasks`]},{title:`Multi-agent system`,tagline:`Several agents coordinate`,points:[`Roles, handoffs, shared state`,`Context isolation per agent`,`Highest token spend`,`For broad, parallelizable work`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of a `,t.jsx(n.strong,{children:`restaurant kitchen`}),`. `,t.jsx(n.strong,{children:`Prompt chaining`}),` is the line: prep, cook, plate. `,t.jsx(n.strong,{children:`Routing`}),` is the host sending guests to the bar or the dining room. `,t.jsx(n.strong,{children:`Parallelization`}),` is several cooks working different dishes for the same table. `,t.jsx(n.strong,{children:`Orchestrator-workers`}),` is the head chef reading an unusual order and assigning stations on the fly. `,t.jsx(n.strong,{children:`Evaluator-optimizer`}),` is the chef tasting and sending a dish back until it is right. `,t.jsx(n.strong,{children:`Human gates`}),` are the manager signing off before comping a meal. You do not need a head chef improvising for a sandwich shop.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is the difference between a workflow and an agent, and how do you choose?`,children:t.jsx(n.p,{children:`In a workflow, code defines the control flow and LLMs perform steps. In an agent, the model decides the next step. Choose a workflow when steps are known or can be categorized; it is cheaper, faster and testable. Choose an agent when the number and order of steps depend on what is discovered. Start with the simplest design, measure with evals, and add autonomy only where measured quality demands it.`})}),`
`,t.jsx(c,{q:`Explain prompt chaining with gates. Why not one big prompt?`,children:t.jsx(n.p,{children:`Chaining splits the task into steps, each with a focused prompt; gates are code checks between steps that stop or retry on bad intermediate output. Each step is easier, so accuracy improves, intermediate results can be validated and cached, and failures are localized. The cost is extra latency and calls. One big prompt is fine when it already meets the quality bar.`})}),`
`,t.jsx(c,{q:`When would you use orchestrator-workers instead of parallel sectioning?`,children:t.jsx(n.p,{children:`Sectioning splits into subtasks known at design time, for example always checking security, performance and style. Orchestrator-workers is for when subtasks depend on the input and are decided at runtime, such as which files need changing or which sources to research. The orchestrator plans, dispatches and synthesizes, possibly in rounds.`})}),`
`,t.jsx(c,{q:`How do you make an evaluator-optimizer loop reliable?`,children:t.jsx(n.p,{children:`Use deterministic evaluators where possible (tests, compilers, schema validators). When using an LLM judge, give it a specific rubric, ask for actionable feedback, and calibrate it against human labels. Cap iterations, keep the best-scoring candidate rather than the last, detect no-progress rounds, and track how often the loop exhausts its budget. Consider a different model as judge to reduce shared blind spots.`})}),`
`,t.jsx(c,{q:`How do you implement a human approval step in a long-running workflow?`,children:t.jsx(n.p,{children:`Persist state at the gate with a checkpointer or durable workflow engine, emit an approval request (queue, UI notification) with the exact proposed action, and free the worker. When the human responds, resume from the checkpoint by thread or workflow ID with the decision. Make downstream side effects idempotent because resume can re-run a node. Record approver, time and any edits. Add a timeout path such as escalate or cancel.`})}),`
`,t.jsx(c,{q:`What does LangGraph add over a hand-written loop?`,children:t.jsx(n.p,{children:`A typed shared state, nodes and conditional edges that make control flow explicit, checkpointers that persist state after each node, interrupts for human input with resume, streaming of intermediate updates, and composition of subgraphs. It suits multi-step, stateful flows. For a simple chain or a single tool loop, plain code is often clearer.`})}),`
`,t.jsx(c,{q:`Does reflection always improve output?`,children:t.jsx(n.p,{children:`No. Reflection helps when the critique uses new external signal: test failures, tool errors, retrieved evidence. Pure self-critique without new information gives mixed results and can change correct answers to wrong ones. Bound it, ground it, and measure it on evals before keeping it.`})}),`
`,t.jsx(c,{q:`Design the flow for a system that answers customer emails and can issue refunds.`,children:t.jsxs(n.p,{children:[`Route by intent with a small model and a fallback to humans. For informational intents, a chain: retrieve policy and account data, draft, validate with code (no promises outside policy) and an LLM judge, then send. For refunds, the drafter proposes an amount via a structured tool call; code checks the limit and eligibility; above a threshold, a human gate approves. Send and refund tools are idempotent keyed by ticket ID. Persist state, trace every node, and evaluate on historical tickets. See `,t.jsx(n.a,{href:`#/agentic-ai/design-support-agent`,children:`Design a Support Agent`}),`.`]})}),`
`,t.jsx(c,{q:`How do you decide which pattern to add when quality is not good enough?`,children:t.jsx(n.p,{children:`Analyze failures on an eval set. Mixed input types handled poorly suggests routing. One prompt doing too much suggests chaining. Errors a checker could catch suggest an evaluator loop. Unknown subtasks suggest orchestrator-workers. Low confidence on critical outputs suggests voting or a human gate. Add one change at a time and keep it only if it improves the metric enough to justify the added cost and latency.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Know the toolbox: `,t.jsx(n.strong,{children:`chain, route, parallelize, orchestrate, evaluate, plan, reflect, gate`}),`. Compose them in an explicit graph with typed state and checkpoints when flows get complex. Start with one call, add one pattern at a time based on eval failures, cap every loop, make side effects idempotent, and reserve full autonomy for tasks whose steps genuinely cannot be predicted.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};