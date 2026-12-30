import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Optimizing Agentic Workflows at Scale`,summary:`A staff-level playbook for making agent runs faster and cheaper without losing quality: profiling the critical path, the optimization ladder from deleting steps to caching, DAG parallelism, speculative tool execution, fast paths, plan-once-execute-many, cross-user batching, per-run budgets and a worked before/after with real arithmetic.`,level:`Advanced`,tags:[`agent optimization`,`critical path`,`latency`,`cost per task`,`DAG`,`speculative execution`,`fast path`,`plan caching`,`budgets`,`profiling`,`evals`],order:15};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An agent run is a `,t.jsx(n.strong,{children:`graph of LLM calls and tool calls`}),`, and its latency is the length of the `,t.jsx(n.strong,{children:`critical path`}),` while its cost is the `,t.jsx(n.strong,{children:`sum over every node`}),`. Optimise in a fixed order: `,t.jsx(n.strong,{children:`profile`}),` one representative run per intent, then climb the ladder: `,t.jsx(n.strong,{children:`delete steps`}),`, `,t.jsx(n.strong,{children:`replace LLM steps with code`}),`, `,t.jsx(n.strong,{children:`merge calls`}),`, `,t.jsx(n.strong,{children:`parallelise`}),` independent steps as a DAG, `,t.jsx(n.strong,{children:`speculate`}),` on likely read-only tools, `,t.jsx(n.strong,{children:`exit early`}),`, `,t.jsx(n.strong,{children:`downsize the model per step`}),`, and `,t.jsx(n.strong,{children:`cache`}),`. Mature systems mine successful traces into `,t.jsx(n.strong,{children:`deterministic fast paths`}),` and keep the open-ended agent loop for the long tail. Every change is gated by a `,t.jsx(n.strong,{children:`paired eval`}),` on task success, because the cheapest agent is the one that still solves the task.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent run`}),`: one end-to-end attempt to complete a user task. It contains LLM calls (planning, tool selection, drafting, judging) and tool calls (APIs, search, code execution).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Critical path`}),`: the longest chain of dependent operations in the run. Only work on the critical path affects end-to-end latency; work off it affects only cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Calls per task`}),`: number of LLM calls per run. The single best predictor of agent latency and cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost per successful task (CPST)`}),`: total spend divided by tasks that actually succeeded. The north-star metric for optimisation, because a cheaper run that fails more often can cost more per success.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast path`}),`: a deterministic or near-deterministic route for a common, well-understood intent that bypasses most of the general agent loop.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This page assumes you know the basic patterns in `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent Workflow Patterns`}),` and the per-call levers in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),`. Here we optimise `,t.jsx(n.strong,{children:`whole runs`}),` at the scale of millions per day.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents multiply every inefficiency`}),`. A chat turn is one call; an agent run is commonly 5 to 50 calls, each re-reading a growing context. A 2x saving per call compounds across all of them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale turns cents into budgets`}),`. At 2 million runs a day, a run that costs $0.30 is $600,000 a day. Shaving $0.05 is worth a team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency is sequential by default`}),`. A naive ReAct loop is a chain: think, call tool, think, call tool. Each LLM hop adds 1 to 3 seconds, so a 12-step run is a 30-second wait.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tail latency dominates experience`}),`. Agent p95 is often 3x the p50 because the number of steps varies per task. Optimising the tail means bounding steps, not just speeding them up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity is finite`}),`. Provider rate limits (tokens per minute) and GPU fleets cap throughput. Fewer tokens per run means more runs per quota.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`5-50`,label:`Typical LLM calls per agent run, depending on task complexity`},{value:`0.5-3 s`,label:`Typical latency of one LLM hop including time to first token`},{value:`60-90%`,label:`Share of run latency usually spent in LLM calls, not tools`},{value:`2-3x`,label:`Common ratio of p95 to p50 latency for open-ended agents`},{value:`3-20x`,label:`Typical cost reduction from a full optimisation pass on a mature agent`}]}),`
`,t.jsx(n.h2,{id:`step-0-profile-before-you-touch-anything`,children:`Step 0: profile before you touch anything`}),`
`,t.jsxs(n.p,{children:[`You cannot optimise what you have not decomposed. Instrument every run as a trace with one span per LLM call and per tool call, using `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`OpenTelemetry`}),` style spans with GenAI attributes. For each span record:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Field`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`run_id`}),`, `,t.jsx(n.code,{children:`intent`}),`, `,t.jsx(n.code,{children:`step_index`})]}),t.jsx(n.td,{children:`Group by task type and position in the loop`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`kind`}),` (llm, tool, code) and `,t.jsx(n.code,{children:`name`})]}),t.jsx(n.td,{children:`Find which steps dominate`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`model`}),`, `,t.jsx(n.code,{children:`input_tokens`}),`, `,t.jsx(n.code,{children:`cached_tokens`}),`, `,t.jsx(n.code,{children:`output_tokens`}),`, `,t.jsx(n.code,{children:`reasoning_tokens`})]}),t.jsx(n.td,{children:`Cost per step and cache health`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ttft_ms`}),`, `,t.jsx(n.code,{children:`duration_ms`})]}),t.jsx(n.td,{children:`Prefill vs decode vs tool time`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`parent_span`}),`, `,t.jsx(n.code,{children:`depends_on`})]}),t.jsx(n.td,{children:`Reconstruct the dependency graph and critical path`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`outcome`}),` (ok, retry, error, repaired)`]}),t.jsx(n.td,{children:`Waste from retries and schema repair`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`task_success`}),` (on the root span)`]}),t.jsx(n.td,{children:`Cost per successful task`})]})]})]}),`
`,t.jsx(n.p,{children:`From those traces compute, per intent:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from collections import defaultdict

def profile(runs):
    """runs: list of traces, each a list of spans with start, end, kind, tokens, deps."""
    out = defaultdict(lambda: defaultdict(float))
    for run in runs:
        intent = run.root.intent
        p = out[intent]
        p["runs"] += 1
        p["llm_calls"] += sum(1 for s in run.spans if s.kind == "llm")
        p["tool_calls"] += sum(1 for s in run.spans if s.kind == "tool")
        p["input_tokens"] += sum(s.input_tokens for s in run.spans)
        p["output_tokens"] += sum(s.output_tokens for s in run.spans)
        p["wall_ms"] += run.root.duration_ms
        p["critical_ms"] += critical_path_ms(run.spans)
        p["sum_ms"] += sum(s.duration_ms for s in run.spans)
        p["success"] += 1 if run.root.task_success else 0
    for intent, p in out.items():
        n = p["runs"]
        # parallelism ratio: 1.0 means fully sequential, higher means work overlaps
        p["parallelism"] = p["sum_ms"] / p["wall_ms"]
        p["calls_per_task"] = p["llm_calls"] / n
        p["tokens_per_success"] = (p["input_tokens"] + p["output_tokens"]) / max(p["success"], 1)
    return out

def critical_path_ms(spans):
    """Longest path through the dependency DAG, weighted by span duration."""
    finish = {}
    for s in sorted(spans, key=lambda s: s.start):
        finish[s.id] = s.duration_ms + max((finish[d] for d in s.depends_on), default=0)
    return max(finish.values())
`})}),`
`,t.jsx(n.p,{children:`What to look for in the profile:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallelism ratio near 1.0`}),`: everything is sequential. Free latency is available.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tokens per step rising linearly`}),`: history and tool results are being re-sent. See `,t.jsx(n.a,{href:`#/agentic-ai/token-optimization`,children:`Token Optimization for Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Same tool, same arguments, many runs`}),`: a cache or a precomputed answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM steps with near-constant output`}),`: a classifier or router that always says the same three things can become code or a tiny model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries and schema repairs`}),`: wasted calls, often 5 to 15 percent of spend in unoptimised agents. Fix with `,t.jsx(n.a,{href:`#/ai-llm/constrained-decoding`,children:`constrained decoding`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long tail of step counts`}),`: a few intents loop 30 times. Those need budgets or a different design.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-optimization-ladder`,children:`The optimization ladder`}),`
`,t.jsx(n.p,{children:`Climb in order. Earlier rungs are cheaper to build, safer and usually save more. Each rung is a hypothesis you validate with evals.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Climb from the top: each rung is cheaper and safer than the next
flowchart TB
  R1["1. Delete steps"] --> R2["2. Replace LLM steps with code"]
  R2 --> R3["3. Merge adjacent LLM calls"]
  R3 --> R4["4. Parallelise as a DAG"]
  R4 --> R5["5. Speculative tool execution"]
  R5 --> R6["6. Early exit and fast paths"]
  R6 --> R7["7. Cheaper model per step"]
  R7 --> R8["8. Cache prompts, tools and plans"]
  R8 --> EV{"Paired eval passes?"}
  EV -->|"yes"| SHIP["Ship behind a flag"]
  EV -->|"no"| BACK["Revert that rung"]
`})}),`
`,t.jsx(n.h3,{id:`rung-1-delete-steps`,children:`Rung 1: delete steps`}),`
`,t.jsx(n.p,{children:`The fastest call is the one you never make. Typical deletions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reflection that never changes the answer`}),`. Measure how often a self-critique step actually modifies the output. If it changes under 3 percent of answers and those changes do not raise success, delete it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redundant confirmation turns`}),` ("I will now look up your order") that exist only because the loop forces a thought before each tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Re-planning every step`}),` when the plan rarely changes. Re-plan only on tool failure or unexpected observation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Duplicate retrieval`}),`: two tools that hit the same index with slightly different queries.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Measure each step's `,t.jsx(n.strong,{children:`marginal value`}),`: run the eval with the step ablated. Steps with no measurable success delta are pure cost.`]}),`
`,t.jsx(n.h3,{id:`rung-2-replace-llm-steps-with-code`,children:`Rung 2: replace LLM steps with code`}),`
`,t.jsx(n.p,{children:`Many agent steps are deterministic in disguise:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`LLM step`}),t.jsx(n.th,{children:`Code replacement`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extract order ID from message`}),t.jsx(n.td,{children:`Regex, then LLM only if regex fails`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decide whether refund is within policy`}),t.jsx(n.td,{children:`Rules engine on structured order data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Format the final email`}),t.jsx(n.td,{children:`Template with slots filled by one LLM call`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Choose the tool for "track my package"`}),t.jsx(n.td,{children:`Intent router, then fixed tool`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Validate JSON output`}),t.jsx(n.td,{children:`Schema validator plus constrained decoding`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compute dates, totals, currency`}),t.jsx(n.td,{children:`Plain code. Never ask the model to do arithmetic you can do`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Rule of thumb: `,t.jsx(n.strong,{children:`the LLM decides what, code does how`}),`. Every replacement removes a hop from the critical path and a source of nondeterminism.`]}),`
`,t.jsx(n.h3,{id:`rung-3-merge-adjacent-calls`,children:`Rung 3: merge adjacent calls`}),`
`,t.jsx(n.p,{children:`Two sequential LLM calls that read the same context can often be one call with a structured output:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// Before: three calls, three prefills of the same 6k-token context
const intent = await llm(ctx, 'Classify intent');
const entities = await llm(ctx, 'Extract order id and item');
const sentiment = await llm(ctx, 'Rate customer frustration 1-5');

// After: one call, one prefill, schema-enforced output
const Triage = z.object({
  intent: z.enum(['refund', 'track', 'cancel', 'other']),
  order_id: z.string().nullable(),
  item: z.string().nullable(),
  frustration: z.number().int().min(1).max(5),
});
const triage = await llm(ctx, 'Triage this message', { schema: Triage });
`})}),`
`,t.jsx(n.p,{children:`Merging saves two round trips and two prefills. The trade-off: one bigger prompt can lower accuracy on each sub-task. Merge when sub-tasks are simple and share context; keep separate when one of them is hard and benefits from focus.`}),`
`,t.jsx(n.h3,{id:`rung-4-parallelise-independent-steps-as-a-dag`,children:`Rung 4: parallelise independent steps as a DAG`}),`
`,t.jsxs(n.p,{children:[`A ReAct loop discovers dependencies at runtime one step at a time. Most production tasks have a `,t.jsx(n.strong,{children:`known dependency structure`}),`: you need the order, the customer profile and the policy before deciding, and these three do not depend on each other.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Refund task as a DAG: three lookups run together
flowchart LR
  T["Triage call"] --> O["get_order"]
  T --> C["get_customer"]
  T --> P["get_policy"]
  O --> D["Decide refund"]
  C --> D
  P --> D
  D --> W["Draft reply"]
  D --> A["issue_refund"]
  W --> V["Verify"]
  A --> V
`})}),`
`,t.jsx(n.p,{children:`Two ways to get there:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static DAG`}),` for a known intent: encode it in an orchestrator such as LangGraph, Temporal or plain `,t.jsx(n.code,{children:`asyncio`}),`. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),` for making it crash-safe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel tool calls`}),`: most major model APIs let one assistant turn emit several tool calls. Execute them concurrently and return all results in the next turn. Prompt the model explicitly to batch independent lookups.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Latency becomes the longest branch, not the sum. If `,t.jsx(n.code,{children:`get_order`}),` takes 400 ms, `,t.jsx(n.code,{children:`get_customer`}),` 250 ms and `,t.jsx(n.code,{children:`get_policy`}),` 120 ms, sequential costs 770 ms plus two extra LLM hops to request them one at a time; parallel costs 400 ms and zero extra hops.`]}),`
`,t.jsx(n.h3,{id:`rung-5-speculative-tool-execution`,children:`Rung 5: speculative tool execution`}),`
`,t.jsx(n.p,{children:`Borrowed from CPUs: start work you will probably need before you know you need it.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`When the triage output contains an order ID, `,t.jsx(n.strong,{children:`prefetch`}),` `,t.jsx(n.code,{children:`get_order`}),` immediately, while the planner call is still running.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stream tool calls`}),`: many APIs stream tool-call arguments. As soon as the arguments object closes, start the tool, before the model finishes the rest of its turn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Warm caches`}),` for the next likely step: if 90 percent of "refund" runs read the return policy, load it at run start.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Expected latency saved per speculation is `,t.jsx(n.code,{children:`p_used x tool_latency`}),`; expected waste is `,t.jsx(n.code,{children:`(1 - p_used) x tool_cost`}),`. Only speculate on `,t.jsx(n.strong,{children:`read-only, idempotent, cheap`}),` tools. Never speculate side effects (payments, emails, writes). Track a speculation hit rate per tool; switch off any below about 50 percent unless the tool is nearly free.`]}),`
`,t.jsx(n.h3,{id:`rung-6-early-exit-and-fast-paths`,children:`Rung 6: early exit and fast paths`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Early exit`}),`: stop the loop as soon as the success condition is met. Many agents continue "thinking" after the answer is in hand because the stop condition is "model says done".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Confidence-based short circuit`}),`: if a deterministic check fully answers the question (the package is delivered and the tracking page says so), return without the drafting call, or with a small model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast paths`}),`: for the top intents by volume, encode the workflow directly. Commonly the top 10 intents cover well over half of traffic in support-style products. A fast path might be one small-model call plus three API calls, versus 12 frontier calls in the general loop.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`async def handle(task):
    triage = await small_model.triage(task.message)           # one cheap call
    fast = FAST_PATHS.get(triage.intent)
    if fast and fast.preconditions(triage):
        result = await fast.run(task, triage)                  # deterministic DAG
        if result.ok:
            metrics.incr("fast_path.hit", tags={"intent": triage.intent})
            return result
        metrics.incr("fast_path.fallback", tags={"reason": result.reason})
    return await general_agent.run(task, hint=triage)          # long tail
`})}),`
`,t.jsxs(n.p,{children:[`Always keep the general agent as the `,t.jsx(n.strong,{children:`fallback`}),`. A fast path that fails silently is worse than a slow agent.`]}),`
`,t.jsx(n.h3,{id:`rung-7-cheaper-model-per-step`,children:`Rung 7: cheaper model per step`}),`
`,t.jsxs(n.p,{children:[`Not every step needs the frontier model. Assign models `,t.jsx(n.strong,{children:`per node`}),`, not per run:`]}),`
`,t.jsx(n.p,{children:`Typical split: small or fine-tuned models for triage, routing, extraction and schema-constrained argument filling; a small judge for verification that escalates on disagreement; frontier models for planning novel multi-step tasks and for brand-sensitive customer-facing drafts.`}),`
`,t.jsxs(n.p,{children:[`Routing and cascade design is covered in `,t.jsx(n.a,{href:`#/agentic-ai/model-routing-cascades`,children:`Model Routing & Cascades`}),`, and training small per-step models in `,t.jsx(n.a,{href:`#/agentic-ai/fine-tuning-agents`,children:`Fine-tuning Agents`}),`.`]}),`
`,t.jsx(n.h3,{id:`rung-8-cache`,children:`Rung 8: cache`}),`
`,t.jsxs(n.p,{children:[`Four caches matter for agents, in order of safety: the `,t.jsx(n.strong,{children:`prompt prefix cache`}),` for the static system prompt and tools (see `,t.jsx(n.a,{href:`#/agentic-ai/prompt-context-caching`,children:`Prompt & Context Caching Deep Dive`}),`), a `,t.jsx(n.strong,{children:`tool result cache`}),` keyed by tool, normalised arguments, tenant and data version, a `,t.jsx(n.strong,{children:`plan cache`}),` for recurring intent shapes, and a `,t.jsx(n.strong,{children:`response cache`}),` (exact or semantic) only for non-personalised answers.`]}),`
`,t.jsx(n.h2,{id:`plan-once-execute-many`,children:`Plan once, execute many`}),`
`,t.jsxs(n.p,{children:[`For many tasks, the expensive reasoning is in the `,t.jsx(n.strong,{children:`plan`}),`, and the plan is the same shape across thousands of runs. "Migrate these 400 files to the new API", "reconcile each of these 2,000 invoices", "answer each row of this spreadsheet".`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan once`}),`: a frontier model produces a plan or a small program (steps, tools, checks) for the batch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Execute many`}),`: a cheap executor, often code plus a small model, runs the plan per item in parallel.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Escalate exceptions`}),`: items that fail a check go back to the frontier model individually.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The same idea works across users: `,t.jsx(n.strong,{children:`mine successful traces`}),` for a given intent, cluster their tool sequences, and promote the dominant sequence into a fast path or a reusable plan template. This is how a general agent gradually "compiles" itself into workflows.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Plan-once-execute-many with exception escalation
sequenceDiagram
  participant O as Orchestrator
  participant F as Frontier planner
  participant X as Executor pool
  participant S as Small model
  O->>F: batch spec and 3 sample items
  F-->>O: plan with steps and checks
  loop each item in parallel
    O->>X: run plan on item
    X->>S: fill fields for item
    S-->>X: structured output
    X-->>O: result or check failure
  end
  O->>F: only failed items, one by one
  F-->>O: fixed results
`})}),`
`,t.jsx(n.p,{children:`If the planner costs 20,000 tokens once and each item costs 1,500 tokens on a small model, a 2,000-item batch costs about 3 million small-model tokens plus one plan, versus 2,000 full agent runs at perhaps 60,000 frontier tokens each, 120 million tokens.`}),`
`,t.jsx(n.h2,{id:`batching-across-users`,children:`Batching across users`}),`
`,t.jsxs(n.p,{children:[`At millions of runs per day, `,t.jsx(n.strong,{children:`many runs are doing the same kind of work at the same moment`}),`. Exploit it:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Micro-batch small-model calls`}),`: a self-hosted classifier or embedding model serves 64 requests in one forward pass far more efficiently than 64 separate passes. Hold requests for 5 to 20 ms to form batches. See `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Defer non-urgent steps`}),`: post-run summarisation, memory writes, quality scoring and tagging can go to an asynchronous batch API at a discount, or to off-peak self-hosted capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coalesce identical tool calls`}),`: if 300 concurrent runs ask for the same status page or exchange rate, use request coalescing (single flight) so the tool is called once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared prefixes`}),`: route runs that share a system prompt to the same serving replica so their prefix cache stays hot.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Single-flight coalescing for read-only tool calls across concurrent agent runs
var group singleflight.Group

func CallTool(ctx context.Context, tenant, tool string, args []byte) ([]byte, error) {
    key := tenant + "|" + tool + "|" + canonicalJSONHash(args)
    v, err, _ := group.Do(key, func() (any, error) {
        if cached, ok := toolCache.Get(key); ok {
            return cached, nil
        }
        res, err := tools[tool].Invoke(ctx, args)
        if err == nil && tools[tool].Cacheable {
            toolCache.Set(key, res, tools[tool].TTL)
        }
        return res, err
    })
    if err != nil {
        return nil, err
    }
    return v.([]byte), nil
}
`})}),`
`,t.jsx(n.h2,{id:`budgets-per-run`,children:`Budgets per run`}),`
`,t.jsxs(n.p,{children:[`Optimisation lowers the average. Budgets bound the `,t.jsx(n.strong,{children:`tail`}),` and protect against loops.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Budget`}),t.jsx(n.th,{children:`Typical enforcement`}),t.jsx(n.th,{children:`On breach`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Max LLM steps`}),t.jsx(n.td,{children:`Counter in the loop`}),t.jsx(n.td,{children:`Force a final answer with what is known`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Max input plus output tokens`}),t.jsx(n.td,{children:`Pre-flight token count per call`}),t.jsx(n.td,{children:`Compact context or stop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Max dollars per run`}),t.jsx(n.td,{children:`Running cost from usage fields`}),t.jsx(n.td,{children:`Downgrade model, then stop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Max wall-clock`}),t.jsx(n.td,{children:`Deadline propagated to every call`}),t.jsx(n.td,{children:`Return partial result and continue async`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Max tool calls per tool`}),t.jsx(n.td,{children:`Per-tool counter`}),t.jsx(n.td,{children:`Block repeats with the same arguments`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`@dataclass
class RunBudget:
    max_steps: int = 15
    max_tokens: int = 200_000
    max_usd: float = 0.25
    deadline: float = field(default_factory=lambda: time.monotonic() + 45)
    steps: int = 0
    tokens: int = 0
    usd: float = 0.0

    def charge(self, usage, price):
        self.steps += 1
        self.tokens += usage.input_tokens + usage.output_tokens
        self.usd += price.cost(usage)

    def check(self):
        if self.steps >= self.max_steps:
            raise BudgetExceeded("steps")
        if self.tokens >= self.max_tokens:
            raise BudgetExceeded("tokens")
        if self.usd >= self.max_usd:
            raise BudgetExceeded("usd")
        if time.monotonic() >= self.deadline:
            raise BudgetExceeded("deadline")
`})}),`
`,t.jsxs(n.p,{children:[`Set budgets `,t.jsx(n.strong,{children:`per intent`}),` from the profile: for example p99 of successful runs plus a margin. A budget breach is a signal, not only a stop: alert when the breach rate for an intent rises, because it usually means a prompt or tool regression.`]}),`
`,t.jsx(n.h2,{id:`worked-example-a-refund-agent-before-and-after`,children:`Worked example: a refund agent, before and after`}),`
`,t.jsxs(n.p,{children:[`A support agent handles refund requests at `,t.jsx(n.strong,{children:`2 million runs per day`}),`. Illustrative prices: frontier model $3 per 1M input tokens and $15 per 1M output; small model $0.25 and $1.25; cached input at 10 percent of the base input price. These are assumptions for arithmetic, not a price sheet.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Before`}),`: a single ReAct loop on the frontier model. Profile averages per run:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`14 LLM calls, average 12,000 input tokens each (system prompt, 22 tool schemas, growing history), 400 output tokens each.`}),`
`,t.jsx(n.li,{children:`9 tool calls, all sequential, average 800 ms.`}),`
`,t.jsx(n.li,{children:`No prompt caching hits because the system prompt starts with a timestamp.`}),`
`,t.jsx(n.li,{children:`Task success on the eval set: 91.2 percent.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Cost per run: input `,t.jsx(n.code,{children:`14 x 12,000 = 168,000`}),` tokens at $3 per 1M = $0.504. Output `,t.jsx(n.code,{children:`14 x 400 = 5,600`}),` at $15 per 1M = $0.084. Total `,t.jsx(n.strong,{children:`about $0.59`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Latency: 14 calls at about 2.2 s each = 30.8 s, plus 9 x 0.8 s of tools = 7.2 s, so `,t.jsx(n.strong,{children:`p50 about 38 s`}),`, p95 about 90 s because hard cases loop longer.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`After`}),` applying the ladder:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Timestamp moved to the end, tool list made stable: prefix cache now hits (rung 8).`}),`
`,t.jsx(n.li,{children:`Triage, entity extraction and sentiment merged into one small-model call with a schema (rungs 2, 3, 7).`}),`
`,t.jsx(n.li,{children:`Policy check moved to a rules engine (rung 2).`}),`
`,t.jsx(n.li,{children:`Order, customer and policy lookups run in parallel, and order lookup is prefetched from the triage output (rungs 4, 5).`}),`
`,t.jsx(n.li,{children:`One frontier planning call, one frontier drafting call; reflection step deleted after ablation showed no success delta (rung 1).`}),`
`,t.jsx(n.li,{children:`A small-model verifier checks the draft against the policy decision.`}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Call`}),t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Input (cached)`}),t.jsx(n.th,{children:`Output`}),t.jsx(n.th,{children:`Cost`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Triage merged`}),t.jsx(n.td,{children:`Small`}),t.jsx(n.td,{children:`3,000 (0)`}),t.jsx(n.td,{children:`150`}),t.jsx(n.td,{children:`$0.00094`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plan`}),t.jsx(n.td,{children:`Frontier`}),t.jsx(n.td,{children:`9,000 (7,000)`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`$0.0126`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Draft`}),t.jsx(n.td,{children:`Frontier`}),t.jsx(n.td,{children:`10,000 (7,000)`}),t.jsx(n.td,{children:`350`}),t.jsx(n.td,{children:`$0.0164`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verify`}),t.jsx(n.td,{children:`Small`}),t.jsx(n.td,{children:`5,000 (0)`}),t.jsx(n.td,{children:`100`}),t.jsx(n.td,{children:`$0.0014`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Total`})}),t.jsx(n.td,{}),t.jsx(n.td,{}),t.jsx(n.td,{}),t.jsx(n.td,{children:t.jsx(n.strong,{children:`about $0.031`})})]})]})]}),`
`,t.jsxs(n.p,{children:[`Plan row: `,t.jsx(n.code,{children:`2,000 x $3 + 7,000 x $0.30 + 300 x $15`}),` per 1M = $0.0060 + $0.0021 + $0.0045. Draft row: `,t.jsx(n.code,{children:`3,000 x $3 + 7,000 x $0.30 + 350 x $15`}),` per 1M = $0.0090 + $0.0021 + $0.00525.`]}),`
`,t.jsxs(n.p,{children:[`Latency on the critical path: triage 0.5 s, parallel lookups 0.4 s (longest branch), plan 1.6 s (cached prefix lowers TTFT), refund API 0.9 s, draft 2.0 s (streamed, so the user sees text after about 0.5 s), verify 0.4 s. `,t.jsx(n.strong,{children:`p50 about 6 s`}),`, p95 about 14 s because step count is now bounded.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Before`}),t.jsx(n.th,{children:`After`}),t.jsx(n.th,{children:`Change`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LLM calls per run`}),t.jsx(n.td,{children:`14`}),t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`-71%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input tokens per run`}),t.jsx(n.td,{children:`168,000`}),t.jsx(n.td,{children:`27,000`}),t.jsx(n.td,{children:`-84%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost per run`}),t.jsx(n.td,{children:`$0.59`}),t.jsx(n.td,{children:`$0.031`}),t.jsx(n.td,{children:`about 19x cheaper`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Daily cost at 2M runs`}),t.jsx(n.td,{children:`about $1.18M`}),t.jsx(n.td,{children:`about $62K`}),t.jsx(n.td,{})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`p50 latency`}),t.jsx(n.td,{children:`38 s`}),t.jsx(n.td,{children:`6 s`}),t.jsx(n.td,{children:`-84%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`p95 latency`}),t.jsx(n.td,{children:`90 s`}),t.jsx(n.td,{children:`14 s`}),t.jsx(n.td,{children:`-84%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Task success`}),t.jsx(n.td,{children:`91.2%`}),t.jsx(n.td,{children:`90.9%`}),t.jsx(n.td,{children:`within noise, see below`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost per successful task`}),t.jsx(n.td,{children:`$0.65`}),t.jsx(n.td,{children:`$0.034`}),t.jsx(n.td,{})]})]})]}),`
`,t.jsxs(n.p,{children:[`The numbers are illustrative but the shape is typical: most of the win came from `,t.jsx(n.strong,{children:`deleting and merging calls`}),` and `,t.jsx(n.strong,{children:`caching`}),`, not from a cheaper model.`]}),`
`,t.jsx(l,{title:`Optimised refund run on the critical path`,height:380,nodes:[{id:`user`,label:`Customer`,sub:`chat widget`,x:6,y:50,kind:`user`},{id:`orch`,label:`Orchestrator`,sub:`DAG + budget`,x:28,y:50,kind:`service`},{id:`small`,label:`Small model`,sub:`triage, verify`,x:52,y:12,kind:`external`},{id:`tools`,label:`Order and CRM APIs`,sub:`parallel reads`,x:52,y:88,kind:`db`},{id:`rules`,label:`Rules engine`,sub:`refund policy`,x:74,y:88,kind:`worker`},{id:`big`,label:`Frontier model`,sub:`plan, draft`,x:76,y:12,kind:`external`},{id:`pay`,label:`Refund API`,sub:`idempotent`,x:94,y:50,kind:`external`}],steps:[{from:`user`,to:`orch`,label:`I want a refund for order 8812`,detail:`The run starts with a budget of 15 steps, $0.25 and a 45 second deadline, chosen from the p99 of successful refund runs.`},{from:`orch`,to:`small`,label:`merged triage call`,detail:`One schema-constrained small-model call returns intent, order ID, item and frustration score. This replaced three frontier calls.`},{from:`orch`,to:`tools`,label:`prefetch order, customer, policy`,tone:`ok`,detail:`As soon as the order ID is known, the three read-only lookups fire in parallel. Latency is the longest branch, about 400 ms.`},{from:`orch`,to:`rules`,label:`eligibility check`,detail:`Deterministic code decides whether the refund is within policy. No LLM call, no hallucinated policy.`},{from:`orch`,to:`big`,label:`plan with cached prefix`,detail:`The frontier model sees a byte-stable system prompt and tool list, so 7,000 of 9,000 input tokens are cache reads. TTFT drops noticeably.`},{from:`orch`,to:`pay`,label:`issue_refund with idempotency key`,tone:`ok`,detail:`The side effect runs exactly once even if the step is retried. It is never speculated.`},{from:`orch`,to:`big`,label:`draft reply, streamed`,detail:`The reply streams to the customer while it is generated. Perceived latency is time to first token.`},{from:`orch`,to:`small`,label:`verify draft vs decision`,detail:`A small judge checks the draft matches the rules-engine decision. On disagreement the run escalates to a human queue instead of retrying blindly.`}]}),`
`,t.jsx(n.h2,{id:`measuring-quality-regression-while-optimising`,children:`Measuring quality regression while optimising`}),`
`,t.jsxs(n.p,{children:[`Every rung changes behaviour. Treat optimisation like a model change, with the tooling from `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Paired evaluation`}),`: run old and new pipelines on the `,t.jsx(n.strong,{children:`same`}),` tasks and compare per task. Paired tests have far less variance than comparing two independent success rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Know your noise floor`}),`. With 2,000 eval tasks at 91 percent success, the standard error of one success rate is `,t.jsx(n.code,{children:`sqrt(0.91 x 0.09 / 2000)`}),`, about 0.64 percentage points. A 0.3-point drop is noise; a 2-point drop is real. Use a paired test such as McNemar's on discordant pairs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slice the metrics`}),`: a flat overall rate can hide a 10-point drop on a rare but important intent. Report per intent, per tenant tier and per language.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guard secondary metrics`}),`: escalation-to-human rate, policy violations, user re-contact within 24 hours, refund error rate. Cost wins that move these are not wins.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow then canary`}),`: run the optimised pipeline in shadow on live traffic, compare outcomes offline, then canary 1 to 5 percent behind a `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`feature flag`}),` with automatic rollback on guard metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Report the frontier`}),`: plot cost per task vs success rate for each variant. Pick points on the Pareto frontier, not single numbers.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from statsmodels.stats.contingency_tables import mcnemar

def paired_regression(old, new):
    """old, new: dict task_id -> bool success on the same task set."""
    both = set(old) & set(new)
    b = sum(1 for t in both if old[t] and not new[t])   # regressions
    c = sum(1 for t in both if not old[t] and new[t])   # improvements
    result = mcnemar([[0, b], [c, 0]], exact=b + c < 50)
    return {"regressed": b, "improved": c, "p_value": result.pvalue}
`})}),`
`,t.jsxs(n.p,{children:[`Read the `,t.jsx(n.strong,{children:`regressed`}),` tasks by hand. They tell you which rung went too far.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anthropic's guidance on building agents`}),` recommends starting with the simplest workflow and adding agentic autonomy only when it measurably helps, which is rung 1 and rung 2 as a design principle.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel tool calling`}),` is supported in the APIs of major model providers, letting one model turn request several independent lookups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Orchestration frameworks`}),` such as LangGraph and durable engines such as Temporal let teams express agent steps as explicit graphs with parallel branches and checkpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` commonly run many read-only searches and file reads in parallel and isolate exploration in sub-agents, which shortens the critical path of a coding task.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Order-of-magnitude cost reductions are common on unoptimised agents`,`Lower and more predictable latency, especially at p95`,`Deterministic steps are easier to test, audit and debug`,`Fewer tokens per run means more runs per provider quota`,`Budgets turn runaway loops into bounded, observable events`],cons:[`More code paths: fast paths, fallbacks and DAGs to maintain`,`Speculation wastes tool capacity when predictions miss`,`Merged prompts and smaller models can silently lower quality on rare slices`,`Compiled workflows go stale when policies or tools change`,`Requires mature tracing and evals before any of it is safe`]}),`
`,t.jsx(n.h2,{id:`when-to-optimise-and-when-not`,children:`When to optimise and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimise`}),` once an agent has stable intents, real volume and an eval set that tracks success per intent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimise latency first`}),` for interactive agents (chat, voice) and `,t.jsx(n.strong,{children:`cost first`}),` for background agents (batch processing, back-office automation). See `,t.jsx(n.a,{href:`#/agentic-ai/low-latency-agents`,children:`Low-Latency Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not optimise`}),` an agent whose success rate is still climbing quickly from prompt and tool changes. You will freeze the wrong design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` build fast paths for intents below a few percent of traffic; the general agent is cheaper to maintain for the tail.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Trace every run with per-step tokens, latency, model and outcome; compute the critical path automatically.`}),`
`,t.jsxs(n.li,{children:[`Track `,t.jsx(n.strong,{children:`cost per successful task`}),` and `,t.jsx(n.strong,{children:`p95 latency per intent`}),` as the two headline numbers.`]}),`
`,t.jsx(n.li,{children:`Climb the ladder in order and change one rung at a time, each with a paired eval.`}),`
`,t.jsx(n.li,{children:`Keep the general agent as a fallback behind every fast path.`}),`
`,t.jsx(n.li,{children:`Speculate only on read-only idempotent tools; make every side-effect tool idempotent anyway.`}),`
`,t.jsx(n.li,{children:`Derive budgets per intent from data; alert on budget breach rate.`}),`
`,t.jsx(n.li,{children:`Re-profile monthly: new tools, prompts and models shift the critical path.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Optimising average latency while p95 stays at 90 seconds because step count is unbounded.`}),`
`,t.jsx(n.li,{children:`Swapping to a smaller model first, before deleting and merging steps, and getting a quality drop for a modest saving.`}),`
`,t.jsx(n.li,{children:`Parallelising calls that actually depend on each other, producing races and inconsistent answers.`}),`
`,t.jsx(n.li,{children:`Speculating a write, then retrying it, and refunding twice.`}),`
`,t.jsx(n.li,{children:`Measuring success on an eval set that the fast path was tuned on, so regressions on unseen phrasing go unnoticed.`}),`
`,t.jsx(n.li,{children:`Counting cost per call instead of per successful task, so a cheaper but flakier pipeline looks better.`}),`
`,t.jsx(n.li,{children:`Coalescing tool calls across tenants without the tenant in the key.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native parallel and streamed tool calls`}),` are now common in model APIs, which makes DAG-style execution possible without a custom orchestrator.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning effort controls`}),` let teams set thinking budget per step rather than per model, a new knob on the optimisation ladder.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace-to-workflow tooling`}),`: observability platforms increasingly let teams cluster agent traces and turn frequent paths into evaluated workflows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent-aware serving`}),`: inference stacks are adding scheduling that understands multi-call sessions, keeping a run's prefix cache warm across steps.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Per-call optimisation`,tagline:`Make each call cheaper`,points:[`Prompt caching, trimming, shorter outputs`,`Covered in LLM Cost & Latency`,`Linear savings`,`Does not change the number of calls`]},{title:`Workflow optimisation`,tagline:`Make the run shorter`,points:[`Delete, merge, parallelise, fast-path`,`Changes the graph of calls`,`Savings multiply across calls`,`Needs paired evals per change`]},{title:`Infrastructure optimisation`,tagline:`Make serving cheaper`,points:[`Batching, quantization, prefix-aware routing`,`Owned by the platform team`,`Invisible to agent logic`,`See Scaling Agent Infrastructure`]}]}),`
`,t.jsxs(n.p,{children:[`For the infrastructure side, see `,t.jsx(n.a,{href:`#/agentic-ai/scaling-agent-infrastructure`,children:`Scaling Agent Infrastructure`}),`.`]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Optimising an agent is like streamlining a `,t.jsx(n.strong,{children:`restaurant kitchen`}),`. First you stop cooking dishes nobody orders (delete steps). Then you buy pre-chopped onions instead of asking the chef to chop them (code instead of LLM). You have one cook plate the starter and the sauce together (merge). Several cooks work at once on independent dishes (DAG). The prep cook starts the rice when a table of four sits down, before they order (speculation). The most popular dish gets a dedicated station (fast path), and only the unusual orders go to the head chef (model per step). A timer on each table makes sure no order sits for an hour (budgets).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Your agent has a p50 of 40 seconds. Walk me through how you would cut it.`,children:t.jsx(n.p,{children:`Start with traces, not guesses. Compute the critical path and the parallelism ratio per intent. Typically I find a sequential ReAct chain of 10 to 15 LLM hops. Then climb the ladder: delete steps with no ablation value (reflection, re-planning every step), replace deterministic steps with code (extraction, policy checks, formatting), merge calls that share context into one structured call, parallelise independent lookups as a DAG or via parallel tool calls, prefetch likely read-only tools, stream the final answer, and use a small model for triage and verification. Fix prompt caching so prefill is cheaper. Each change ships behind a flag with a paired eval. I would expect most of the win from reducing hops, not from faster models.`})}),`
`,t.jsx(c,{q:`How do you find the critical path of an agent run in production?`,children:t.jsx(n.p,{children:`Emit a span per LLM and tool call with start, end and explicit dependencies, either from the orchestrator graph or from the fact that a step consumed a previous step's output. Then compute the longest weighted path through the DAG. Compare it with the sum of span durations: the ratio tells you how much work already overlaps. Aggregate per intent and look at which spans appear on the critical path most often. Optimising a span that is off the critical path saves money but not latency.`})}),`
`,t.jsx(c,{q:`When should an LLM step be replaced by code?`,children:t.jsx(n.p,{children:`When the step's output is a deterministic function of available data: parsing IDs, arithmetic, date logic, policy rules over structured fields, formatting, schema validation and routing for well-known intents. A signal is low output entropy: the step produces a small set of outputs almost always. Keep the LLM when inputs are unstructured and varied, or when judgement is required. Often the best design is code first with LLM fallback, for example regex for the order ID and an LLM only when the regex fails.`})}),`
`,t.jsx(c,{q:`What is speculative tool execution and what are its risks?`,children:t.jsx(n.p,{children:`Starting a tool call before the model has asked for it, because the probability it will be needed is high, such as fetching an order as soon as an order ID appears. Expected latency saved is the hit probability times the tool latency, and expected waste is the miss probability times the tool cost. Risks are wasted capacity and load on downstream APIs, stale data if the prefetched result is used after a write, and catastrophic errors if applied to side-effecting tools. So: read-only, idempotent, cheap tools only, with a hit-rate metric per tool and a kill switch.`})}),`
`,t.jsx(c,{q:`How do you make sure optimisation does not regress quality?`,children:t.jsx(n.p,{children:`Paired evaluation on the same task set with a significance test such as McNemar, sliced by intent, tenant tier and language. Know the noise floor from the sample size. Guard secondary metrics: escalations, policy violations, re-contact rate. Read regressed tasks by hand. Then shadow traffic and a small canary behind a flag with automatic rollback. Report cost per successful task and pick variants on the cost-quality Pareto frontier.`})}),`
`,t.jsx(c,{q:`Explain plan-once-execute-many and when it fails.`,children:t.jsx(n.p,{children:`A strong model plans once for a batch or recurring intent, producing steps or a small program, and a cheap executor applies it to many items in parallel, escalating failures to the strong model. It turns N expensive agent runs into one plan plus N cheap executions. It fails when items are heterogeneous so one plan does not fit, when the plan has a subtle error that replicates across every item, or when the world changes mid-batch. Mitigate with per-item checks, sampling a few items through the full agent to compare, and versioned plans.`})}),`
`,t.jsx(c,{q:`How would you set per-run budgets for an agent at millions of runs per day?`,children:t.jsx(n.p,{children:`Derive them per intent from the distribution of successful runs, for example p99 of steps, tokens and cost plus a margin. Enforce in the orchestrator: count steps, pre-count tokens per call, accumulate cost from usage fields and propagate a deadline into every call. On approaching the limit, degrade: compact context, switch to a cheaper model, or force a final answer. On breach, return a partial result or escalate. Alert on breach-rate changes per intent, since they usually indicate a regression in prompts or tools.`})}),`
`,t.jsx(c,{q:`How can you batch work across users in an interactive agent product?`,children:t.jsx(n.p,{children:`Micro-batch requests to self-hosted small models (classifiers, embeddings, rerankers) with a short hold time. Coalesce identical read-only tool calls across concurrent runs with single-flight, keyed by tenant. Move post-run work like summarisation, memory writes and scoring to asynchronous batch APIs or off-peak capacity. Route runs that share a long system prompt to the same replicas so the prefix cache is shared. Interactive critical-path calls stay unbatched at the application layer; the serving engine already batches them continuously.`})}),`
`,t.jsx(c,{q:`Is a fast path just a hard-coded workflow? Why not make everything a workflow?`,children:t.jsx(n.p,{children:`Yes, a fast path is a deterministic or mostly deterministic workflow for a frequent intent, with preconditions and a fallback to the general agent. You do not make everything a workflow because the long tail is large and diverse, and maintaining hundreds of brittle workflows costs more than letting an agent handle rare cases. The usual split is fast paths for the top intents covering most volume, a general agent for the rest, and a process that promotes new frequent agent paths into fast paths using trace mining and evals.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Agent latency is the `,t.jsx(n.strong,{children:`critical path`}),`, agent cost is the `,t.jsx(n.strong,{children:`sum of all calls`}),`. Profile first, then climb the ladder in order: `,t.jsx(n.strong,{children:`delete, codify, merge, parallelise, speculate, exit early, downsize, cache`}),`. Promote frequent paths into `,t.jsx(n.strong,{children:`fast paths`}),` with an agent fallback, bound the tail with `,t.jsx(n.strong,{children:`per-intent budgets`}),`, and accept no saving without a `,t.jsx(n.strong,{children:`paired eval`}),` on cost per successful task.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};