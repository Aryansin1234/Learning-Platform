import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Multi-agent Systems`,summary:`Supervisor and hierarchical agents, handoffs and swarms, debate, blackboards, sub-agents with isolated context, agent-to-agent protocols like A2A, coordination costs, failure propagation and budget limits.`,level:`Advanced`,tags:[`multi-agent`,`supervisor`,`hierarchical agents`,`handoffs`,`swarm`,`debate`,`blackboard`,`sub-agents`,`A2A`,`agent cards`,`coordination`,`budgets`],order:5};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`multi-agent system`}),` splits one job across several LLM-driven agents, each with its own prompt, tools and context window, coordinated by a `,t.jsx(n.strong,{children:`topology`}),`: a supervisor that delegates, peers that hand off control, debaters that critique each other, or workers that share a blackboard. The main real benefit is `,t.jsx(n.strong,{children:`context isolation and parallelism`}),`: a sub-agent can read 200 pages and return one paragraph. The main cost is `,t.jsx(n.strong,{children:`coordination`}),`: more tokens, more latency, and errors that propagate between agents. Use it when the work is genuinely parallel or needs separate expertise and permissions, cap every run with `,t.jsx(n.strong,{children:`budgets`}),`, and prefer a single agent with good tools until you can show multi-agent wins on your evals.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent`}),`: an LLM in a loop that decides which tool to call next, observes the result and continues until it reaches a goal or a limit (see `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI Agents`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-agent system (MAS)`}),`: two or more agents that cooperate on one task, each with its own `,t.jsx(n.strong,{children:`instructions`}),`, `,t.jsx(n.strong,{children:`tool set`}),`, `,t.jsx(n.strong,{children:`context window`}),` and often its own `,t.jsx(n.strong,{children:`model`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Topology`}),`: the communication structure between agents: who can talk to whom, who decides what happens next, and who owns the final answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sub-agent`}),`: an agent invoked by another agent as if it were a tool. It receives a task description, works in a fresh context and returns a compact result.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handoff`}),`: transferring control of a conversation from one agent to another, together with the relevant state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent-to-agent protocol`}),`: a wire format for agents built by different teams or vendors to discover each other and exchange tasks, for example Google's open `,t.jsx(n.strong,{children:`A2A`}),` protocol.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A multi-agent system is a `,t.jsx(n.strong,{children:`distributed system whose nodes are non-deterministic`}),`. Everything you know about distributed systems (timeouts, retries, partial failure, idempotency, observability) applies, plus a new problem: nodes can be confidently wrong.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context windows are finite and attention degrades`}),`: one agent that reads every file, web page and tool output fills its context with noise. Sub-agents keep the orchestrator's context small and focused.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallelism`}),`: research across ten sources, or reviewing twenty files, can run concurrently and cut wall-clock time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separation of concerns`}),`: a billing agent and a technical support agent need different tools, prompts and permissions. Splitting them limits blast radius, which also helps `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Team ownership`}),`: in large organisations different teams build different agents. A protocol lets them compose without sharing a codebase.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`But it often hurts`}),`: many teams report that a multi-agent prototype was slower, more expensive and less reliable than one well-prompted agent. Knowing when not to use it is the senior-level answer.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-building-blocks`,children:`The building blocks`}),`
`,t.jsx(n.p,{children:`Every multi-agent design answers the same four questions:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),`: who decides which agent acts next? A supervisor LLM, deterministic code, or the current agent via a handoff tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State`}),`: what does each agent see? The full shared history, a filtered view, or only a task brief.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Termination`}),`: who decides the job is done, and what stops an endless loop?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregation`}),`: how are partial results combined into one answer, and who checks them?`]}),`
`]}),`
`,t.jsx(n.h3,{id:`supervisor-orchestrator-and-workers`,children:`Supervisor (orchestrator and workers)`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`supervisor`}),` agent receives the user request, breaks it into sub-tasks, delegates each to a `,t.jsx(n.strong,{children:`worker`}),` agent and synthesises the results. Workers never talk to each other; all traffic goes through the supervisor. This is the most common production topology because it has one place for control, logging and budgets.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  U(["User"]) --> S["Supervisor agent"]
  S -->|"task brief"| R["Research worker"]
  S -->|"task brief"| C["Code worker"]
  S -->|"task brief"| D["Data worker"]
  R -->|"summary"| S
  C -->|"diff + tests"| S
  D -->|"table"| S
  R --> W[("Web search")]
  C --> SB["Code sandbox"]
  D --> DB[("Warehouse SQL")]
  S --> A(["Final answer"])
`})}),`
`,t.jsxs(n.p,{children:[`The supervisor exposes each worker as a `,t.jsx(n.strong,{children:`tool`}),` with a clear description, so delegation is just tool calling (see `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`):`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from dataclasses import dataclass

@dataclass
class Budget:
    max_tokens: int
    max_tool_calls: int
    max_seconds: float

async def delegate(worker: str, task: str, budget: Budget) -> dict:
    """Run a sub-agent in a fresh context and return a compact result."""
    agent = WORKERS[worker]                      # own prompt, tools, model
    result = await agent.run(
        messages=[{"role": "user", "content": task}],   # task brief only, no parent history
        budget=budget,
    )
    return {
        "worker": worker,
        "status": result.status,                 # ok, partial, failed, budget_exceeded
        "summary": result.final_text[:4000],     # cap what flows back to the parent
        "evidence": result.citations,
        "cost_usd": result.cost_usd,
    }

SUPERVISOR_TOOLS = [
    {
        "name": "delegate",
        "description": "Send a self-contained sub-task to a specialist. Include goal, inputs, "
                       "constraints and the exact output format you need back.",
        "input_schema": {
            "type": "object",
            "properties": {
                "worker": {"enum": ["research", "code", "data"]},
                "task": {"type": "string"},
            },
            "required": ["worker", "task"],
        },
    }
]
`})}),`
`,t.jsxs(n.p,{children:[`Two details matter more than the framework: the `,t.jsx(n.strong,{children:`task brief`}),` must be self-contained (the worker cannot see what the supervisor saw), and the `,t.jsx(n.strong,{children:`return value`}),` must be compact and structured, otherwise the supervisor's context fills up anyway.`]}),`
`,t.jsx(n.h3,{id:`hierarchical-teams`,children:`Hierarchical teams`}),`
`,t.jsxs(n.p,{children:[`When one supervisor has too many workers, its tool list and decisions get unreliable. A `,t.jsx(n.strong,{children:`hierarchy`}),` adds middle managers: a top supervisor delegates to team leads (research team, engineering team), each of which supervises its own workers. This mirrors an org chart and scales the number of agents, but every level adds latency, tokens and another chance to lose information in summarisation. Two levels is common; more than three is rare and hard to debug.`]}),`
`,t.jsx(n.h3,{id:`handoffs-and-swarms`,children:`Handoffs and swarms`}),`
`,t.jsxs(n.p,{children:[`In a `,t.jsx(n.strong,{children:`handoff`}),` topology there is no central boss. The active agent owns the conversation and can call a `,t.jsx(n.code,{children:`transfer_to_X`}),` tool that passes control (and the conversation state) to another agent. The OpenAI Agents SDK and its predecessor Swarm popularised this pattern, and LangGraph supports it as a swarm-style graph.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Triage
  Triage --> Billing: transfer_to_billing
  Triage --> TechSupport: transfer_to_tech
  Billing --> Refunds: transfer_to_refunds
  TechSupport --> Billing: billing question found
  Refunds --> Human: amount over limit
  Billing --> [*]: resolved
  TechSupport --> [*]: resolved
  Refunds --> [*]: refund issued
  Human --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`Handoffs fit `,t.jsx(n.strong,{children:`customer support`}),` and other conversational flows where one specialist at a time should talk to the user. They are cheaper than a supervisor (no extra synthesis call each turn) but harder to control: you need rules against ping-pong (A hands to B, B hands back to A) and a maximum number of handoffs per conversation.`]}),`
`,t.jsx(n.h3,{id:`debate-and-critique`,children:`Debate and critique`}),`
`,t.jsxs(n.p,{children:[`Several agents (or several samples of the same model) answer independently, then read each other's answers and revise over a few rounds. A `,t.jsx(n.strong,{children:`judge`}),` or a vote picks the final answer. Research on multi-agent debate has reported accuracy gains on reasoning and factuality tasks, but costs grow roughly with agents times rounds, and agents tend to converge on a confident majority even when it is wrong. A cheaper and often equally useful variant is `,t.jsx(n.strong,{children:`generator plus critic`}),`: one agent drafts, another with a checklist reviews, the first revises once.`]}),`
`,t.jsx(n.h3,{id:`blackboard`,children:`Blackboard`}),`
`,t.jsxs(n.p,{children:[`Agents do not message each other directly. They read from and write to a shared `,t.jsx(n.strong,{children:`blackboard`}),` (a structured store: task list, facts found, open questions, partial results). A controller, or the agents themselves, pick up work whose preconditions are met. This is an old AI architecture that maps well onto a database table plus a queue. It decouples agents in time, makes progress visible and recoverable, and makes it easy to add a new specialist. The risk is contention and inconsistent writes, so treat the blackboard like any shared state: versioned rows, optimistic concurrency, and append-only facts with provenance.`]}),`
`,t.jsx(n.h3,{id:`specialised-sub-agents-with-isolated-context`,children:`Specialised sub-agents with isolated context`}),`
`,t.jsxs(n.p,{children:[`The most valuable pattern in practice is not a society of agents, but `,t.jsx(n.strong,{children:`context isolation`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The parent sends a narrow brief: "Find all call sites of `,t.jsx(n.code,{children:`chargeCard`}),` and report file, line and whether it is inside a retry loop."`]}),`
`,t.jsx(n.li,{children:`The sub-agent burns 80,000 tokens grepping and reading files in its own context.`}),`
`,t.jsx(n.li,{children:`It returns 600 tokens of structured findings. The parent never sees the noise.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Coding agents (for example Claude Code's sub-agents) and deep-research products use this pattern. It improves the parent's reasoning quality because its context stays clean, and it enables `,t.jsx(n.strong,{children:`parallel fan-out`}),`. The trade-off is lost nuance: the parent only knows what the sub-agent chose to report, so ask for evidence (paths, URLs, quotes) rather than conclusions alone.`]}),`
`,t.jsx(n.h3,{id:`shared-versus-isolated-state`,children:`Shared versus isolated state`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Design`}),t.jsx(n.th,{children:`What each agent sees`}),t.jsx(n.th,{children:`Strength`}),t.jsx(n.th,{children:`Weakness`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shared transcript`}),t.jsx(n.td,{children:`Every message from every agent`}),t.jsx(n.td,{children:`Full context, simple`}),t.jsx(n.td,{children:`Context bloat, agents distracted by irrelevant turns`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Task brief only`}),t.jsx(n.td,{children:`The brief from its caller`}),t.jsx(n.td,{children:`Clean, cheap, parallel`}),t.jsx(n.td,{children:`Brief may omit something important`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Filtered view`}),t.jsx(n.td,{children:`Relevant slice chosen by code`}),t.jsx(n.td,{children:`Balanced`}),t.jsx(n.td,{children:`Needs careful engineering per agent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Blackboard`}),t.jsx(n.td,{children:`Structured shared store`}),t.jsx(n.td,{children:`Durable, observable, decoupled`}),t.jsx(n.td,{children:`Concurrency and schema design`})]})]})]}),`
`,t.jsx(n.h3,{id:`agent-to-agent-protocols-a2a`,children:`Agent-to-agent protocols (A2A)`}),`
`,t.jsxs(n.p,{children:[`Inside one codebase, agents are just functions. Across teams and vendors you need a protocol. `,t.jsx(n.strong,{children:`A2A (Agent2Agent)`}),`, introduced by Google and later donated to the Linux Foundation, is an open protocol for this. Its core concepts are stable and worth knowing:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent Card`}),`: a JSON document, conventionally served at a well-known URL, describing the agent: name, description, endpoint, supported `,t.jsx(n.strong,{children:`skills`}),`, input and output modes, and authentication requirements. It is the discovery mechanism.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task`}),`: the unit of work. A client agent sends a message that creates a task; the task moves through states such as submitted, working, input-required, completed, failed or canceled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Messages and parts`}),`: turns between the agents, made of typed parts (text, files, structured data).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Artifacts`}),`: the outputs a task produces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transport`}),`: JSON-RPC over HTTP, with streaming updates via Server-Sent Events and push notifications (webhooks) for long-running tasks.`]}),`
`]}),`
`,t.jsx(n.p,{children:`A simplified agent card:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "name": "Invoice Reconciliation Agent",
  "description": "Matches supplier invoices against purchase orders and flags mismatches.",
  "url": "https://agents.example.com/invoice-recon/a2a",
  "version": "1.4.0",
  "capabilities": { "streaming": true, "pushNotifications": true },
  "defaultInputModes": ["text", "application/pdf"],
  "defaultOutputModes": ["application/json"],
  "skills": [
    {
      "id": "reconcile",
      "name": "Reconcile invoice",
      "description": "Given an invoice PDF and PO number, return matched lines and discrepancies."
    }
  ],
  "securitySchemes": { "oauth": { "type": "oauth2" } }
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A2A versus MCP`}),`: MCP connects an agent to `,t.jsx(n.strong,{children:`tools and data`}),` (the agent stays in control and calls functions). A2A connects an agent to `,t.jsx(n.strong,{children:`another agent`}),` that is opaque, has its own reasoning and may take minutes or ask for more input. They are complementary: an A2A agent often uses MCP internally.`]}),`
`,t.jsx(n.h3,{id:`a-supervisor-run-end-to-end`,children:`A supervisor run, end to end`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as User
  participant S as Supervisor
  participant R1 as Research A
  participant R2 as Research B
  participant V as Verifier
  U->>S: Compare vendors X and Y for SOC 2 and pricing
  S->>S: plan 2 parallel sub-tasks, budget 60k tokens each
  par fan-out
    S->>R1: brief vendor X with output schema
    S->>R2: brief vendor Y with output schema
  end
  R1-->>S: findings with 6 citations
  R2-->>S: status partial, pricing page blocked
  S->>V: check claims against citations
  V-->>S: 1 unsupported claim removed
  S-->>U: comparison table with gaps marked
`})}),`
`,t.jsx(l,{title:`Supervisor fan-out with budgets and a verifier`,height:400,nodes:[{id:`user`,label:`User`,sub:`analyst`,x:8,y:50,kind:`user`},{id:`sup`,label:`Supervisor`,sub:`plans and merges`,x:34,y:50,kind:`service`},{id:`wa`,label:`Worker A`,sub:`fresh context`,x:64,y:16,kind:`worker`},{id:`wb`,label:`Worker B`,sub:`fresh context`,x:64,y:84,kind:`worker`},{id:`web`,label:`Web and docs`,sub:`untrusted content`,x:92,y:50,kind:`external`},{id:`ledger`,label:`Budget ledger`,sub:`tokens, calls, time`,x:34,y:12,kind:`db`},{id:`ver`,label:`Verifier`,sub:`checks citations`,x:34,y:88,kind:`worker`}],steps:[{from:`user`,to:`sup`,label:`compare vendors X and Y`,detail:`The supervisor decides the task splits cleanly into two independent research jobs, so parallel workers are worth the overhead.`},{from:`sup`,to:`ledger`,label:`reserve 120k tokens, 40 tool calls`,detail:`The whole run gets a budget, and each worker gets a slice. The ledger is checked before every model and tool call.`},{from:`sup`,to:`wa`,label:`brief: vendor X, JSON schema`,detail:`The brief is self-contained: goal, constraints, sources to prefer, and the exact output shape. Worker A does not see the user conversation.`},{from:`sup`,to:`wb`,label:`brief: vendor Y, JSON schema`,detail:`Sent at the same time. Wall-clock time is roughly the slower worker, not the sum.`},{from:`wa`,to:`web`,label:`14 searches, 9 pages read`,detail:`About 70k tokens of raw pages stay inside Worker A. Only structured findings with URLs will go back.`},{from:`wb`,to:`sup`,label:`status: partial, pricing blocked`,tone:`warn`,detail:`Worker B hit its tool-call limit after the pricing page refused access. It reports partial results honestly instead of guessing.`},{from:`wa`,to:`sup`,label:`findings + 6 citations`,tone:`ok`,detail:`Compact output keeps the supervisor context small, so its synthesis step reasons over 2k tokens instead of 140k.`},{from:`sup`,to:`ver`,label:`verify claims vs citations`,detail:`A separate checker with a narrow prompt flags one claim that no cited source supports. It is removed before the answer is written.`},{from:`sup`,to:`user`,label:`table with gaps marked`,tone:`ok`,detail:`The answer states what is unknown. Total cost and per-worker cost are logged for evals and cost attribution.`}]}),`
`,t.jsx(n.h2,{id:`coordination-costs`,children:`Coordination costs`}),`
`,t.jsx(n.p,{children:`Every extra agent adds overhead that a single agent does not pay:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token multiplication`}),`: briefs, summaries, synthesis and re-reading. Anthropic has written that its multi-agent research system used many times more tokens than a single chat interaction, which was worth it only for high-value, parallelisable research.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: each delegation is at least one extra model round trip. Sequential chains of agents add up quickly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Information loss`}),`: each summary drops detail. Two levels of summarisation can lose the one fact that mattered.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inconsistent decisions`}),`: parallel workers make choices that conflict (two code agents editing the same file with different assumptions).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Debugging difficulty`}),`: a bad final answer can originate in any agent, so you need traces across agents (see `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`).`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`1 + N + 1`,label:`minimum model calls for supervisor fan-out: plan, N workers, synthesise`},{value:`~0.9^5`,label:`if each of 5 chained agents is 90% reliable, the chain is roughly 59% reliable`},{value:`3 to 7`,label:`workers a single supervisor handles reliably before a hierarchy or routing code helps (rule of thumb)`},{value:`agents x rounds`,label:`how debate cost scales, so 3 agents and 3 rounds is about 9 answer calls plus a judge`},{value:`2 to 5 KB`,label:`rule-of-thumb cap on what a sub-agent returns to its parent, to protect parent context`}]}),`
`,t.jsx(n.h2,{id:`when-multi-agent-helps-versus-hurts`,children:`When multi-agent helps versus hurts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Situation`}),t.jsx(n.th,{children:`Multi-agent helps?`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Broad research across many independent sources`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Parallel, context-heavy, results combine cleanly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Large codebase exploration before an edit`}),t.jsx(n.td,{children:`Yes, as sub-agents`}),t.jsx(n.td,{children:`Isolates noisy search, parent keeps a clean plan`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Support with distinct domains and permissions`}),t.jsx(n.td,{children:`Yes, as handoffs`}),t.jsx(n.td,{children:`Each specialist has fewer tools and narrower access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Writing one coherent document or one code change`}),t.jsx(n.td,{children:`Usually no`}),t.jsx(n.td,{children:`Needs a single consistent view, splitting causes conflicts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tightly coupled steps where each depends on the last`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No parallelism, only extra latency and loss`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Low-value, high-volume requests`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Token multiplication kills unit economics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tasks a deterministic workflow can do`}),t.jsx(n.td,{children:`No`}),t.jsxs(n.td,{children:[`Use `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent Workflow Patterns`}),` instead`]})]})]})]}),`
`,t.jsx(n.p,{children:`A good test: if you could not explain to a human manager why this job needs a team rather than one competent person with good tools, it probably does not need multiple agents.`}),`
`,t.jsx(n.h2,{id:`failure-propagation`,children:`Failure propagation`}),`
`,t.jsx(n.p,{children:`In a multi-agent system errors are rarely loud. They travel:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hallucination laundering`}),`: a worker invents a fact, the supervisor summarises it confidently, the verifier never sees the source. By the final answer it looks authoritative.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cascading retries`}),`: a supervisor retries a failing worker, which retries its tool, which retries its API. Without coordinated limits one bad dependency multiplies load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Loops`}),`: agents hand work back and forth or a supervisor keeps re-delegating a task that cannot be solved.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt injection spreading`}),`: a web page tells Worker A to write instructions into its summary; the supervisor, which has more powerful tools, follows them. Treat sub-agent output as `,t.jsx(n.strong,{children:`untrusted data`}),` if the sub-agent read untrusted content.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partial failure`}),`: one of five workers fails and the supervisor fills the gap by guessing.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Defences borrowed from distributed systems:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured status`}),` on every result (`,t.jsx(n.code,{children:`ok`}),`, `,t.jsx(n.code,{children:`partial`}),`, `,t.jsx(n.code,{children:`failed`}),`, `,t.jsx(n.code,{children:`budget_exceeded`}),`) so the parent cannot mistake failure for an empty answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evidence over assertions`}),`: require citations, file paths or tool outputs, and verify them in code where possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry budgets`}),` at one layer only, with backoff, as in `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`Resilience Patterns`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Circuit breakers`}),` around flaky workers and tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable checkpoints`}),` so a failed worker can be retried without rerunning the whole run (see `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`budget-limits`,children:`Budget limits`}),`
`,t.jsxs(n.p,{children:[`Agents are loops with a credit card. Every run needs hard limits enforced `,t.jsx(n.strong,{children:`in code`}),`, not in the prompt:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`type Limits = { maxTokens: number; maxToolCalls: number; maxDepth: number; maxHandoffs: number; deadlineMs: number };

class RunBudget {
  private tokens = 0;
  private calls = 0;
  constructor(private limits: Limits, private startedAt = Date.now()) {}

  child(share: number, depth: number): Limits {
    if (depth >= this.limits.maxDepth) throw new Error('max delegation depth reached');
    return {
      ...this.limits,
      maxTokens: Math.floor((this.limits.maxTokens - this.tokens) * share),
      maxToolCalls: Math.floor((this.limits.maxToolCalls - this.calls) * share),
      deadlineMs: this.remainingMs(),
    };
  }

  charge(tokens: number, toolCalls = 0) {
    this.tokens += tokens;
    this.calls += toolCalls;
    if (this.tokens > this.limits.maxTokens) throw new BudgetExceeded('tokens');
    if (this.calls > this.limits.maxToolCalls) throw new BudgetExceeded('tool_calls');
    if (this.remainingMs() <= 0) throw new BudgetExceeded('deadline');
  }

  remainingMs() { return this.limits.deadlineMs - (Date.now() - this.startedAt); }
}
class BudgetExceeded extends Error {}
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hierarchical budgets`}),`: a child can never get more than what remains in its parent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Depth limit`}),`: stops sub-agents spawning sub-agents forever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handoff limit`}),`: stops ping-pong in swarms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deadline propagation`}),`: like gRPC deadlines, the remaining time flows down to every call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graceful exhaustion`}),`: on budget exceeded, return the best partial answer with a clear status rather than an error page.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-tenant quotas`}),` in the `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),` as a final backstop.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`variants-at-a-glance`,children:`Variants at a glance`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Topology`}),t.jsx(n.th,{children:`Control`}),t.jsx(n.th,{children:`Best for`}),t.jsx(n.th,{children:`Main risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Supervisor and workers`}),t.jsx(n.td,{children:`Central LLM`}),t.jsx(n.td,{children:`Parallel research, multi-tool tasks`}),t.jsx(n.td,{children:`Supervisor becomes bottleneck, extra synthesis cost`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hierarchical`}),t.jsx(n.td,{children:`Tree of supervisors`}),t.jsx(n.td,{children:`Many specialists, large tasks`}),t.jsx(n.td,{children:`Latency and summarisation loss per level`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Handoffs and swarm`}),t.jsx(n.td,{children:`Current agent`}),t.jsx(n.td,{children:`Conversational routing, support`}),t.jsx(n.td,{children:`Ping-pong, unclear ownership`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Debate`}),t.jsx(n.td,{children:`Rounds plus judge`}),t.jsx(n.td,{children:`Hard reasoning, high-stakes answers`}),t.jsx(n.td,{children:`Cost, convergence on wrong majority`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Generator and critic`}),t.jsx(n.td,{children:`Two roles, fixed loop`}),t.jsx(n.td,{children:`Quality improvement on drafts`}),t.jsx(n.td,{children:`Critic too lenient or too harsh`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Blackboard`}),t.jsx(n.td,{children:`Shared store`}),t.jsx(n.td,{children:`Long-running, many contributors`}),t.jsx(n.td,{children:`Contention and inconsistent state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sub-agents as tools`}),t.jsx(n.td,{children:`Parent agent`}),t.jsx(n.td,{children:`Context isolation, fan-out`}),t.jsx(n.td,{children:`Lost nuance in summaries`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Context isolation keeps each agent focused and the orchestrator context small`,`Parallel fan-out cuts wall-clock time on independent sub-tasks`,`Specialists can use different models, prompts, tools and permissions`,`Smaller tool sets per agent improve tool selection accuracy`,`Teams can own and evolve agents independently behind a protocol such as A2A`],cons:[`Token cost often several times higher than a single agent`,`Extra latency for every delegation and synthesis step`,`Errors and injected instructions propagate silently between agents`,`Harder to debug, evaluate and reproduce`,`Coordination bugs: loops, ping-pong, conflicting parallel edits`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when sub-tasks are independent and context-heavy (research, codebase search, document review at scale).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when different steps need different permissions or data, so splitting reduces blast radius.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` across team or vendor boundaries, where an agent is a product owned by someone else.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` as a first design. Start with one agent and good tools, measure, then split where evals show a gain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` for tightly coupled work that needs one consistent mental model, such as a single refactor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` "role-play" teams (CEO agent, PM agent, engineer agent) whose roles add tokens but no new information or tools.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write briefs like you would for a contractor`}),`: goal, inputs, constraints, definition of done and output schema.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Return structured results`}),` with status, evidence and cost, and cap their size.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Give each agent the fewest tools`}),` it needs, with its own scoped credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enforce budgets, depth and deadlines in code`}),`, and propagate them down the tree.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer deterministic routing`}),` (code, classifiers) where the decision is easy, and reserve LLM routing for ambiguous cases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace every agent`}),` with one trace ID across delegations, using OpenTelemetry-style spans.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate the system and each agent`}),` separately, so you know which one regressed (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpoint between agents`}),` so a failure in one worker does not restart the run.`]}),`
`,t.jsx(n.li,{children:t.jsx(n.strong,{children:`Treat outputs from agents that touched untrusted content as untrusted input.`})}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-agent by default`}),` because a framework makes it easy, without a baseline single agent to compare against.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leaky briefs`}),`: the worker lacks context the supervisor assumed it had, and confidently solves the wrong problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unbounded fan-out`}),`: a supervisor decides to spawn 50 workers for a simple question.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared mutable state without concurrency control`}),`, so parallel agents overwrite each other.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries at every layer`}),`, multiplying cost and load during an outage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No termination condition`}),` other than the model saying it is done.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deep research products`}),` from several AI labs use an orchestrator that spawns parallel search sub-agents and then writes a cited report. Anthropic has published an engineering write-up of this design for Claude's research feature, including its token cost trade-offs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` such as Claude Code use sub-agents for codebase exploration so the main agent keeps a clean context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer support platforms`}),` commonly use a triage agent that hands off to billing, technical and account specialists, with escalation to a human.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frameworks`}),`: LangGraph (supervisor and swarm patterns as graphs), the OpenAI Agents SDK (handoffs), Microsoft AutoGen and CrewAI (role-based teams), and Google's Agent Development Kit, which supports A2A.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent interoperability protocols`}),`: A2A for agent-to-agent and MCP for agent-to-tool have become the common vocabulary. Expect agent cards, task lifecycles and OAuth-based auth to show up in enterprise designs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sub-agents as a first-class feature`}),` in coding and research tools, with per-sub-agent tool permissions and models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A shift in advice`}),`: practitioner write-ups increasingly warn against splitting tightly coupled tasks across agents, and recommend context engineering and isolation over role-play teams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cheaper small models as workers`}),` with a stronger model as supervisor, to control cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent registries and gateways`}),` inside enterprises that catalogue internal agents, their cards, owners and permissions.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Single agent`,tagline:`One loop, many tools`,points:[`One context, consistent view`,`Cheapest and easiest to debug`,`Context fills up on big tasks`,`Default starting point`]},{title:`Workflow`,tagline:`Code decides the steps`,points:[`Deterministic control flow with LLM steps`,`Predictable cost and latency`,`Less flexible for open-ended tasks`,`See agent workflow patterns`]},{title:`Multi-agent`,tagline:`Several loops coordinating`,points:[`Context isolation and parallelism`,`Separate permissions per specialist`,`Higher cost, latency and failure surface`,`Needs budgets, tracing and protocols`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A multi-agent system is a `,t.jsx(n.strong,{children:`consulting team`}),`. A partner (supervisor) scopes the job and sends analysts (workers) off with written briefs. Each analyst reads a stack of reports in their own office and comes back with a one-page memo, so the partner never drowns in paper. It works well for big, separable research. It works badly when the job is writing one tight paragraph, because now four people are arguing over commas and billing hours. And if an analyst makes something up, the partner's polished slide deck makes the error look official.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`When would you choose a multi-agent design over a single agent?`,children:t.jsxs(n.p,{children:[`When the task has `,t.jsx(n.strong,{children:`independent, context-heavy sub-tasks`}),` that benefit from parallelism (broad research, scanning many files), when steps need `,t.jsx(n.strong,{children:`different tools or permissions`}),` that should not be combined in one agent, or when agents are owned by `,t.jsx(n.strong,{children:`different teams`}),` and must compose over a protocol. I would start with a single agent baseline and an eval set, then split only where the eval shows better quality or latency at acceptable cost. I would avoid it for tightly coupled work such as one code change or one coherent document.`]})}),`
`,t.jsx(c,{q:`Explain the supervisor pattern and its main failure modes.`,children:t.jsxs(n.p,{children:[`A supervisor receives the request, plans sub-tasks, delegates each to a worker via a tool call with a self-contained brief, and synthesises structured results. Failure modes: the supervisor becomes a `,t.jsx(n.strong,{children:`bottleneck`}),` and adds a model call per turn; `,t.jsx(n.strong,{children:`leaky briefs`}),` cause workers to solve the wrong problem; `,t.jsx(n.strong,{children:`unbounded fan-out`}),` explodes cost; `,t.jsx(n.strong,{children:`summaries lose detail`}),`; and a worker's `,t.jsx(n.strong,{children:`hallucination or injected instruction`}),` is laundered into the final answer. Mitigations are output schemas with status and evidence, budgets and depth limits, a verifier step, and tracing across all agents.`]})}),`
`,t.jsx(c,{q:`How do handoffs differ from supervisor delegation?`,children:t.jsxs(n.p,{children:[`With delegation the supervisor `,t.jsx(n.strong,{children:`keeps control`}),` and the worker returns a result. With a handoff, control of the conversation `,t.jsx(n.strong,{children:`moves`}),` to another agent, which then talks to the user directly. Handoffs are cheaper (no synthesis step) and natural for support flows, but you lose a central point of control. You need a cap on handoffs, rules against ping-pong, clear ownership of state passed between agents, and an escalation path to a human.`]})}),`
`,t.jsx(c,{q:`What is context isolation and why is it the main benefit of sub-agents?`,children:t.jsxs(n.p,{children:[`Each sub-agent works in a `,t.jsx(n.strong,{children:`fresh context window`}),` containing only its brief and its own tool outputs. It can consume tens of thousands of tokens of noisy search results and return a few hundred tokens of findings. The parent's context stays small and relevant, which improves its reasoning, and sub-agents can run in parallel. The cost is that the parent only knows what the sub-agent reported, so the return format should include evidence such as file paths, URLs or quotes.`]})}),`
`,t.jsx(c,{q:`What is A2A and how does it relate to MCP?`,children:t.jsxs(n.p,{children:[`A2A is an open agent-to-agent protocol. Agents publish an `,t.jsx(n.strong,{children:`Agent Card`}),` (name, skills, endpoint, input and output modes, auth) for discovery. A client agent creates a `,t.jsx(n.strong,{children:`task`}),` by sending a message; the task moves through states such as working, input-required, completed or failed, and produces `,t.jsx(n.strong,{children:`artifacts`}),`. It runs over JSON-RPC on HTTP with streaming and push notifications for long tasks. MCP connects an agent to tools and data it controls; A2A connects it to another autonomous agent that is opaque and may run for a long time. They are complementary.`]})}),`
`,t.jsx(c,{q:`How do errors propagate in multi-agent systems and how do you contain them?`,children:t.jsxs(n.p,{children:[`Errors propagate quietly: a fabricated fact is summarised confidently, retries cascade across layers, agents loop, and prompt injection from a web page travels from a low-privilege reader to a high-privilege actor. Contain them with `,t.jsx(n.strong,{children:`structured statuses`}),`, `,t.jsx(n.strong,{children:`evidence requirements`}),` verified in code, `,t.jsx(n.strong,{children:`retries at one layer`}),` with backoff, `,t.jsx(n.strong,{children:`circuit breakers`}),`, `,t.jsx(n.strong,{children:`budgets and depth limits`}),`, `,t.jsx(n.strong,{children:`checkpoints`}),` for partial recovery, and by treating outputs from agents that read untrusted content as untrusted data that cannot trigger privileged actions without checks.`]})}),`
`,t.jsx(c,{q:`How would you enforce cost limits in a hierarchical agent system?`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`run-level budget`}),` (tokens, tool calls, wall-clock deadline, dollars) is created at the root and recorded in a ledger. Every delegation carves out a `,t.jsx(n.strong,{children:`child budget`}),` that cannot exceed what remains, along with a `,t.jsx(n.strong,{children:`depth limit`}),`. Every model and tool call charges the ledger before or after executing, and exceeding the budget raises a typed error that the agent handles by returning a partial result. Deadlines propagate down like gRPC deadlines. The LLM gateway enforces per-tenant quotas as a backstop, and costs are attributed per run, agent and tenant.`]})}),`
`,t.jsx(c,{q:`Does multi-agent debate improve accuracy? What are the trade-offs?`,children:t.jsxs(n.p,{children:[`Published research has reported gains on some reasoning and factuality tasks when several agents answer, critique each other and revise. Trade-offs: cost scales with agents times rounds, latency grows per round, and agents often converge on a `,t.jsx(n.strong,{children:`confident majority`}),` even when wrong, especially if they share the same model and biases. In production a single `,t.jsx(n.strong,{children:`generator plus critic`}),` loop with a concrete checklist, or self-consistency voting on short answers, usually gets most of the benefit for less cost. I would only use debate for high-value decisions validated by evals.`]})}),`
`,t.jsx(c,{q:`Two parallel coding agents edited the same file and broke the build. How do you redesign?`,children:t.jsxs(n.p,{children:[`Options: partition work by `,t.jsx(n.strong,{children:`ownership`}),` (each agent gets disjoint files or modules), have workers propose `,t.jsx(n.strong,{children:`diffs`}),` that a single integrator agent or deterministic merge step applies, use `,t.jsx(n.strong,{children:`optimistic concurrency`}),` (apply only if the file version matches), or run workers in `,t.jsx(n.strong,{children:`separate worktrees`}),` and merge with tests as the gate. Often the best answer is to parallelise the `,t.jsx(n.strong,{children:`reading and analysis`}),` with sub-agents and keep `,t.jsx(n.strong,{children:`writing`}),` in one agent with a consistent plan.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Multi-agent systems are `,t.jsx(n.strong,{children:`distributed systems of unreliable reasoners`}),`. Pick a topology (supervisor, hierarchy, handoffs, debate, blackboard) based on who controls flow and what each agent sees. The biggest real win is `,t.jsx(n.strong,{children:`context isolation and parallel fan-out`}),`; the biggest costs are `,t.jsx(n.strong,{children:`tokens, latency and silent error propagation`}),`. In interviews, start from a single-agent baseline, justify every split, and show `,t.jsx(n.strong,{children:`budgets, depth limits, structured results, verification, tracing and checkpoints`}),`, plus protocols like `,t.jsx(n.strong,{children:`A2A`}),` for cross-team agents.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};