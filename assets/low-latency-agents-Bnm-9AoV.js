import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Low-latency Agents`,summary:`Where the seconds go in an agent turn and how to win them back: latency budget anatomy, streaming progress, parallel tool calls, speculative execution and prefetch, fast models on the hot path, reasoning effort, regional placement, connection reuse, background agents, perceived-latency UX, a p95 worked example and tail latency measurement.`,level:`Advanced`,tags:[`latency`,`agents`,`p95`,`tail latency`,`streaming`,`parallel tool calls`,`speculative execution`,`prefetch`,`UX`],order:19};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An agent turn is a `,t.jsx(n.strong,{children:`chain`}),`: orchestration, several model calls (each `,t.jsx(n.strong,{children:`time to first token plus output tokens times time per token`}),`), tool calls and network hops. Its latency is dominated by the `,t.jsx(n.strong,{children:`number of sequential model rounds`}),` and the `,t.jsx(n.strong,{children:`tokens generated`}),` on the critical path, and its tail is dominated by the `,t.jsx(n.strong,{children:`slowest dependency`}),`. Cut rounds, generate fewer tokens, run independent work `,t.jsx(n.strong,{children:`in parallel`}),`, start likely work `,t.jsx(n.strong,{children:`speculatively`}),`, put a `,t.jsx(n.strong,{children:`fast model on the hot path`}),`, keep everything `,t.jsx(n.strong,{children:`in one region on warm connections`}),`, and `,t.jsx(n.strong,{children:`stream progress`}),` so the user sees something useful within about a second. Measure with per-span traces and percentiles, never averages, and move long tasks to `,t.jsx(n.strong,{children:`background agents`}),` that notify on completion.`]})}),`
`,t.jsxs(n.p,{children:[`The overview of streaming, parallel calls and caching is in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),`, and server-side mechanics such as batching and speculative decoding are in `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),`. This page is about engineering a whole `,t.jsx(n.strong,{children:`agent turn`}),` for latency.`]}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Turn latency`}),`: time from the user's action to the final answer or action.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time to first useful output (TTFUO)`}),`: time until the user sees something that helps: a progress step, a partial answer, a confirmation. For agents this matters more than raw TTFT.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Critical path`}),`: the longest chain of dependent operations in the turn. Only work on the critical path affects latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tail latency`}),`: high percentiles (p95, p99). The experience of your unhappiest users and the one that dominates fan-out systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Background agent`}),`: an agent run detached from the request, with results delivered by notification instead of a waiting connection.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents are slow by construction.`}),` A single chat completion takes seconds; an agent turn chains several. Without design, 10 to 30 seconds per turn is normal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human thresholds are fixed.`}),` Roughly, 0.1 s feels instant, 1 s keeps the user's train of thought, and around 10 s is where attention is lost. These classic usability limits have not moved.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voice is unforgiving.`}),` Spoken conversation expects replies in well under a second. See `,t.jsx(n.a,{href:`#/ai-llm/multimodal-voice`,children:`Multimodal & Voice`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tail drives perception.`}),` If p50 is 3 s and p99 is 40 s, users remember the 40 s.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`0.1 / 1 / 10 s`,label:`Classic limits: instant, flow kept, attention lost`},{value:`2 RTT`,label:`New TCP plus TLS 1.3 connection before the first byte`},{value:`70-150 ms`,label:`Typical intercontinental round trip`},{value:`about 1 ms`,label:`Typical round trip within one cloud region`},{value:`30-150 tok/s`,label:`Common decode speed range per stream on hosted models`}]}),`
`,t.jsx(n.p,{children:`Decode speed varies widely by model, provider and load. Measure your own.`}),`
`,t.jsx(n.h2,{id:`anatomy-of-an-agent-turn`,children:`Anatomy of an agent turn`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Components of one agent turn on the critical path
flowchart LR
  U["User action"] --> N1["Network and edge"]
  N1 --> O["Orchestrator: auth, session, context build"]
  O --> G["Input guardrail"]
  G --> M1["Model round 1: TTFT plus decode"]
  M1 --> T["Tool calls"]
  T --> M2["Model round 2: TTFT plus decode"]
  M2 --> OG["Output guardrail"]
  OG --> N2["Stream to client"]
`})}),`
`,t.jsx(n.p,{children:`The latency of one model round is approximately:`}),`
`,t.jsx(n.p,{children:t.jsx(n.code,{children:`round = queueing + network + TTFT(input tokens, cache hit) + output tokens x TPOT`})}),`
`,t.jsx(n.p,{children:`and the turn is the sum of the rounds and tools on the critical path. Three consequences:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rounds dominate.`}),` Each extra model round costs a full TTFT plus decode. Merging two rounds into one is usually worth more than any micro-optimisation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Output tokens dominate a round.`}),` At 50 tokens/s, 400 output tokens (including hidden reasoning) is 8 seconds. Input tokens mostly affect TTFT, and a warm prefix cache cuts that sharply. See `,t.jsx(n.a,{href:`#/agentic-ai/prompt-context-caching`,children:`Prompt & Context Caching`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools are often the tail.`}),` Model latency is fairly predictable; a third-party API with a 5 s p99 is not.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Component`}),t.jsx(n.th,{children:`Typical range`}),t.jsx(n.th,{children:`Main levers`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client to edge`}),t.jsx(n.td,{children:`10-150 ms`}),t.jsx(n.td,{children:`Regional edges, keep-alive, HTTP/2 or HTTP/3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Orchestration, context build`}),t.jsx(n.td,{children:`10-300 ms`}),t.jsx(n.td,{children:`Cached sessions, async loads, avoid N+1 queries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input guardrail`}),t.jsx(n.td,{children:`20-300 ms`}),t.jsx(n.td,{children:`Small classifier, run in parallel with first model call`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model TTFT`}),t.jsx(n.td,{children:`0.2-3 s`}),t.jsx(n.td,{children:`Prompt caching, shorter prompts, smaller model, region`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decode`}),t.jsx(n.td,{children:`1-20 s`}),t.jsx(n.td,{children:`Fewer output tokens, lower reasoning effort, faster model`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool calls`}),t.jsx(n.td,{children:`10 ms-10 s`}),t.jsx(n.td,{children:`Parallelism, timeouts, hedging, caching, prefetch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output guardrail`}),t.jsx(n.td,{children:`50-500 ms`}),t.jsx(n.td,{children:`Stream in chunks, check incrementally`})]})]})]}),`
`,t.jsx(n.h2,{id:`techniques`,children:`Techniques`}),`
`,t.jsx(n.h3,{id:`1-cut-model-rounds`,children:`1. Cut model rounds`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel tool calls in one round`}),`: most major model APIs let the model emit several tool calls in one response. Prompt for it ("call all independent tools at once") and execute them concurrently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skip the planner for known intents`}),`: a deterministic workflow for the top intents avoids a planning round entirely. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent Workflow Patterns`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Merge extract and respond`}),`: if the final answer only needs tool results, let the responder do the light extraction in the same call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch verification`}),`: verify once at the end instead of after every step when the steps are cheap to redo.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`2-generate-fewer-tokens-on-the-critical-path`,children:`2. Generate fewer tokens on the critical path`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Ask for `,t.jsx(n.strong,{children:`terse structured outputs`}),` for intermediate steps (tool calls, plan as a short JSON list), and prose only for the final answer.`]}),`
`,t.jsxs(n.li,{children:[`Choose the `,t.jsx(n.strong,{children:`lowest reasoning effort`}),` that passes evals for each step. Hidden reasoning tokens are decoded at the same speed as visible ones and the user sees nothing while they generate.`]}),`
`,t.jsxs(n.li,{children:[`Cap `,t.jsx(n.code,{children:`max_tokens`}),` per role.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`3-parallel-tool-calls-with-deadlines`,children:`3. Parallel tool calls with deadlines`}),`
`,t.jsx(n.p,{children:`Run independent tools concurrently, give each a deadline, and decide in advance what happens when one is late: answer without it, use a cached value, or tell the user it is still loading.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import asyncio

async def with_deadline(coro, seconds, fallback=None):
    try:
        return await asyncio.wait_for(coro, timeout=seconds)
    except asyncio.TimeoutError:
        metrics.incr("tool.timeout")
        return fallback

async def hedged(call, hedge_after=0.3):
    """Send a second request if the first has not answered by the hedge delay.
    Only for idempotent reads."""
    first = asyncio.create_task(call())
    done, _ = await asyncio.wait({first}, timeout=hedge_after)
    if done:
        return first.result()
    second = asyncio.create_task(call())
    done, pending = await asyncio.wait({first, second}, return_when=asyncio.FIRST_COMPLETED)
    for p in pending:
        p.cancel()
    return done.pop().result()

async def run_tool_calls(calls):
    tasks = []
    for c in calls:
        tool = TOOLS[c.name]
        coro = hedged(lambda c=c, tool=tool: tool.run(**c.args)) if tool.idempotent else tool.run(**c.args)
        tasks.append(with_deadline(coro, tool.deadline_s, fallback={"status": "timeout"}))
    return await asyncio.gather(*tasks)
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Hedging`}),` (sending a backup request after a short delay and taking whichever returns first) is the classic tail-latency technique described in Google's "The Tail at Scale" paper. Hedge only idempotent reads, set the hedge delay near the dependency's p95 so you add only a few percent of extra load, and cancel the loser.`]}),`
`,t.jsx(n.h3,{id:`4-speculative-execution-and-prefetch`,children:`4. Speculative execution and prefetch`}),`
`,t.jsx(n.p,{children:`Do likely work before you know you need it, and throw it away if you were wrong.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefetch on session start`}),`: when a support chat opens, load the customer's recent orders and account status before the first message arrives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Speculative tool calls`}),`: if 80% of messages in this intent call `,t.jsx(n.code,{children:`lookup_order`}),`, start it in parallel with the planner. If the planner asks for it, the result is ready; if not, discard it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Speculative guardrails`}),`: start the first model call at the same time as the input guardrail and cancel the model call if the guardrail blocks. You pay a little wasted compute on blocked inputs to remove guardrail latency from every request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Speculative retrieval`}),`: run retrieval on the raw user message while the model rewrites the query; use the early results if the rewrite is close.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Rules: only speculate on `,t.jsx(n.strong,{children:`side-effect-free`}),` operations, bound the waste (track the hit rate of each speculation), and never let speculative results bypass authorisation.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`async def handle_turn(session, message):
    prefetch = asyncio.create_task(get_recent_orders(session.user_id))       # likely needed
    guard = asyncio.create_task(input_guardrail(message))
    plan = asyncio.create_task(planner(session, message))                    # speculative start

    verdict = await guard
    if not verdict.allow:
        plan.cancel()
        prefetch.cancel()
        return refusal(verdict)

    steps = await plan
    if any(s.tool == "lookup_order" for s in steps):
        orders = await prefetch                                              # often already done
        metrics.incr("speculation.hit", tags={"op": "orders"})
    else:
        prefetch.cancel()
        metrics.incr("speculation.miss", tags={"op": "orders"})
`})}),`
`,t.jsx(n.h3,{id:`5-fast-models-on-the-hot-path`,children:`5. Fast models on the hot path`}),`
`,t.jsxs(n.p,{children:[`The hot path is the set of calls on the critical path of the most common turns. Put `,t.jsx(n.strong,{children:`small or mid-size models`}),` there and reserve large models for off-critical-path work or escalations. See `,t.jsx(n.a,{href:`#/agentic-ai/model-routing-cascades`,children:`Model Routing, Cascades & Distillation for Agents`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Small models usually have both `,t.jsx(n.strong,{children:`lower TTFT`}),` and `,t.jsx(n.strong,{children:`higher tokens per second`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`fine-tuned small model`}),` can replace a long prompt with learned behaviour, cutting input tokens and TTFT. See `,t.jsx(n.a,{href:`#/agentic-ai/fine-tuning-agents`,children:`Fine-tuning Models for Agents & Tool Use`}),`.`]}),`
`,t.jsxs(n.li,{children:[`On self-hosted stacks, `,t.jsx(n.strong,{children:`speculative decoding`}),` raises tokens per second at low batch sizes without changing outputs. Some hosted APIs offer related features, such as supplying a predicted output for edits where most of the text is unchanged.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`6-placement-and-connections`,children:`6. Placement and connections`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Co-locate`}),` the orchestrator, the model endpoint, the vector store and the main tools in one region. An agent that makes 15 calls across an ocean adds 15 x 100 ms of pure network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reuse connections`}),`: keep HTTP/2 connection pools to model providers and tools warm. A cold TCP and TLS 1.3 connection costs two round trips before any data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Warm pools`}),` for sandboxes and serverless functions used by tools; cold starts of containers can take seconds. See `,t.jsx(n.a,{href:`#/architecture-ops/serverless`,children:`Serverless`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regional failover`}),` must account for latency: falling back to a distant region may be better than an error, but budget for it.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`7-stream-progress-not-just-tokens`,children:`7. Stream progress, not just tokens`}),`
`,t.jsxs(n.p,{children:[`For agents, streaming tokens of the final answer is not enough, because most of the time is spent before the answer starts. Stream `,t.jsx(n.strong,{children:`events`}),`: plan created, tool started, tool finished, partial result, final tokens.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`type AgentEvent =
  | { type: 'ack'; text: string }
  | { type: 'step'; id: string; label: string; status: 'started' | 'done' | 'failed' }
  | { type: 'partial'; field: string; value: unknown }
  | { type: 'token'; text: string }
  | { type: 'done'; latencyMs: number };

export async function streamTurn(res: ServerResponse, run: AsyncIterable<AgentEvent>) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'X-Accel-Buffering': 'no',          // stop proxies from buffering the stream
  });
  res.write(\`data: \${JSON.stringify({ type: 'ack', text: 'Looking into it' })}\\n\\n\`);
  for await (const ev of run) {
    res.write(\`data: \${JSON.stringify(ev)}\\n\\n\`);
  }
  res.end();
}
`})}),`
`,t.jsx(n.h3,{id:`8-background-agents-for-long-tasks`,children:`8. Background agents for long tasks`}),`
`,t.jsxs(n.p,{children:[`If a task will take minutes (research, a multi-file code change, a data migration plan), do not hold a connection open. Return a `,t.jsx(n.strong,{children:`job ID`}),`, run the agent on durable infrastructure, stream progress to anyone watching, and `,t.jsx(n.strong,{children:`notify`}),` on completion by push, email, webhook or a chat message. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),` and `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification System`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of a background agent job
stateDiagram-v2
  [*] --> Queued
  Queued --> Running: worker picks up
  Running --> WaitingOnHuman: approval needed
  WaitingOnHuman --> Running: approved
  Running --> Succeeded: result stored
  Running --> Failed: retries exhausted
  Succeeded --> Notified: push or email sent
  Failed --> Notified
  Notified --> [*]
`})}),`
`,t.jsx(n.h2,{id:`perceived-latency-ux`,children:`Perceived latency UX`}),`
`,t.jsx(n.p,{children:`What users feel is not the same as the stopwatch.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Acknowledge immediately`}),`: an echo of intent ("Checking your order 8812") within a few hundred milliseconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Show steps`}),` as they happen, with plain labels, not raw tool names.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partial results first`}),`: show the order status card as soon as the lookup returns, before the model writes its explanation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimistic UI`}),` for reversible actions, with undo.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interruptibility`}),`: let users stop or redirect a long run; it makes waiting feel controlled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Honest estimates`}),` for long jobs ("usually about 2 minutes") and an offer to notify.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`worked-example-a-support-agent-turn-at-p95`,children:`Worked example: a support agent turn at p95`}),`
`,t.jsx(n.p,{children:`A support agent answers "Where is my order and can I still change the address?". Assume a large model decoding at 50 tokens/s, a small one at 150 tokens/s.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Before`}),` (everything sequential, large model everywhere):`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Step`}),t.jsx(n.th,{children:`p95`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Session load, auth (cold connections)`}),t.jsx(n.td,{children:`100 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input guardrail`}),t.jsx(n.td,{children:`200 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Planner, large model, 250 output tokens incl. reasoning: TTFT 1.0 s + 5.0 s`}),t.jsx(n.td,{children:`6,000 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tools sequential: orders 400, shipping API 900, policy retrieval 300`}),t.jsx(n.td,{children:`1,600 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Responder, large model, 200 tokens: TTFT 1.2 s + 4.0 s`}),t.jsx(n.td,{children:`5,200 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output guardrail on the full answer, before display`}),t.jsx(n.td,{children:`300 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Total, first visible text at the very end`})}),t.jsx(n.td,{children:t.jsx(n.strong,{children:`about 13.4 s`})})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`After`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Change`}),t.jsx(n.th,{children:`New p95 on critical path`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Warm connection pools, cached session`}),t.jsx(n.td,{children:`40 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Guardrail runs in parallel with the planner`}),t.jsx(n.td,{children:`0 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Planner on a mid model, low reasoning effort, 60-token JSON plan, cached prefix: TTFT 0.4 s + 0.5 s`}),t.jsx(n.td,{children:`900 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Order lookup prefetched at session start; shipping API hedged at its p90; tools in parallel`}),t.jsx(n.td,{children:`600 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Responder TTFT with cached prefix`}),t.jsx(n.td,{children:`500 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output guardrail checks per sentence while streaming`}),t.jsx(n.td,{children:`200 ms lag`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`First answer token`})}),t.jsx(n.td,{children:t.jsx(n.strong,{children:`about 2.2 s`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Remaining 200 tokens stream at 50 tokens/s`}),t.jsx(n.td,{children:`+4.0 s, user is reading`})]})]})]}),`
`,t.jsx(n.p,{children:`An acknowledgement and a "Checking your order" step appear within about 300 ms, the order card appears around 1.5 s, the first answer token around 2.2 s and the turn completes around 6.2 s. The stopwatch total halved; the perceived wait fell by far more.`}),`
`,t.jsxs(n.p,{children:[`Note that adding the p95 of each component gives an `,t.jsx(n.strong,{children:`upper bound`}),` for the p95 of the sum; the true p95 of the total is usually lower because tails rarely align. Use the sum for budgeting and measure the real distribution.`]}),`
`,t.jsx(l,{title:`The optimised support agent turn`,height:360,nodes:[{id:`user`,label:`User`,sub:`chat client`,x:8,y:50,kind:`client`},{id:`orch`,label:`Orchestrator`,sub:`same region`,x:32,y:50,kind:`service`},{id:`guard`,label:`Guardrail`,sub:`small classifier`,x:32,y:12,kind:`worker`},{id:`model`,label:`Model endpoint`,sub:`mid model, cached prefix`,x:62,y:14,kind:`external`},{id:`tools`,label:`Tools`,sub:`orders, shipping, policy`,x:62,y:86,kind:`service`},{id:`cache`,label:`Session cache`,sub:`prefetched orders`,x:90,y:50,kind:`cache`}],steps:[{from:`orch`,to:`cache`,label:`prefetch orders on chat open`,detail:`When the chat window opens, the orchestrator loads recent orders into the session cache before the user has typed anything.`},{from:`user`,to:`orch`,label:`where is my order`,detail:`The message arrives over a warm HTTP/2 connection. The orchestrator immediately streams an acknowledgement event.`},{from:`orch`,to:`guard`,label:`check input in parallel`,detail:`The guardrail runs concurrently with the planner. If it blocks, the planner call is cancelled.`},{from:`orch`,to:`model`,label:`plan, low effort, JSON`,detail:`A mid-size model with a cached system prompt returns a 60-token plan: three tool calls, all independent.`},{from:`orch`,to:`tools`,label:`3 calls in parallel, hedged`,detail:`Orders comes from the prefetch. The shipping API is hedged after its p90 delay. Policy retrieval runs in parallel.`},{from:`orch`,to:`user`,label:`step events and order card`,tone:`ok`,detail:`The user sees progress steps and a structured order card before any prose is generated.`},{from:`orch`,to:`model`,label:`respond with tool results`,detail:`The responder call reuses the cached prefix, so TTFT is about half a second.`},{from:`model`,to:`user`,label:`tokens streamed, checked per sentence`,tone:`ok`,detail:`The output guardrail checks each sentence as it streams, adding a small lag instead of holding the whole answer.`}]}),`
`,t.jsx(n.h2,{id:`measuring-tail-latency`,children:`Measuring tail latency`}),`
`,t.jsx(n.h3,{id:`trace-every-span`,children:`Trace every span`}),`
`,t.jsxs(n.p,{children:[`Instrument each turn as a trace with spans for context build, each model call (with TTFT, output tokens, cached tokens, model, region), each tool call and each guardrail. `,t.jsx(n.a,{href:`#/architecture-ops/observability-pipelines`,children:`OpenTelemetry`}),` has emerging semantic conventions for generative AI spans. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps & Observability`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from opentelemetry import trace
tracer = trace.get_tracer("agent")

async def model_call(role, messages, model):
    with tracer.start_as_current_span("llm.call", attributes={"agent.role": role, "llm.model": model}) as span:
        t0 = now_ms()
        first = None
        out_tokens = 0
        async for chunk in client.stream(model=model, messages=messages):
            if first is None:
                first = now_ms()
                span.set_attribute("llm.ttft_ms", first - t0)
            out_tokens += chunk.tokens
            yield chunk
        span.set_attribute("llm.output_tokens", out_tokens)
        span.set_attribute("llm.decode_ms", now_ms() - first)
`})}),`
`,t.jsx(n.h3,{id:`read-the-right-numbers`,children:`Read the right numbers`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Histograms, not averages.`}),` Report p50, p95, p99 per turn type and per span.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Critical-path attribution`}),`: for slow turns, which span was on the critical path? Optimising a parallel branch that never wins does nothing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out amplifies tails.`}),` If a turn waits for 10 parallel calls that each exceed their own p99 1% of the time, then `,t.jsx(n.code,{children:`1 - 0.99^10`}),`, about 10% of turns, hit at least one p99 tail. Parallelism improves the median and can hurt the tail unless you add deadlines and hedging.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch decode separately from TTFT`}),`: a rise in decode time usually means more output tokens (a prompt change, a new reasoning setting), not a slower provider.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synthetic probes`}),` run a fixed turn every minute from each region to catch provider and network regressions before users do.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Segment by tenant and intent`}),`: one intent with a slow tool can hide in a healthy global p95.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Fan-out: the turn waits for the slowest branch
sequenceDiagram
  participant O as Orchestrator
  participant A as Orders tool
  participant B as Shipping API
  participant C as Policy search
  O->>A: call
  O->>B: call
  O->>C: call
  A-->>O: 120 ms
  C-->>O: 180 ms
  Note over O,B: deadline 800 ms, hedge at 300 ms
  O->>B: hedged duplicate
  B-->>O: first reply wins at 420 ms
`})}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` such as those built into IDEs stream each step (reading files, running tests) and offer background or cloud agents that work on a branch and notify when a pull request is ready.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voice assistants`}),` commonly use a small, fast model for the first response and stream audio before the full reply is generated.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search and research assistants`}),` show sources and intermediate findings as they arrive rather than waiting for the final synthesis.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google's "The Tail at Scale"`}),` paper popularised hedged and tied requests for reducing tail latency in large fan-out systems; the same ideas apply to agent tool calls.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Better engagement and task completion from faster turns`,`Streaming progress builds trust and lets users interrupt`,`Parallelism and prefetch remove whole seconds from the critical path`,`Background agents free users from waiting on long tasks`],cons:[`Speculation and hedging spend extra compute and API calls`,`Smaller models and lower reasoning effort can reduce quality`,`Streaming complicates guardrails and error handling`,`More concurrency means more complex failure modes and tracing`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` aggressive latency work for interactive chat, voice and in-product copilots where users wait.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` background agents for anything that routinely takes more than about 30 seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` over-optimise batch and offline agents; there, throughput and cost matter more than latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` speculate on actions with side effects, or hedge non-idempotent calls.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Write a `,t.jsx(n.strong,{children:`latency budget`}),` per turn type, split by component, and own it like an SLO. See `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs & Error Budgets`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Count and minimise `,t.jsx(n.strong,{children:`sequential model rounds`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Give every tool a `,t.jsx(n.strong,{children:`deadline`}),` and a defined degraded behaviour.`]}),`
`,t.jsxs(n.li,{children:[`Keep prompts `,t.jsx(n.strong,{children:`cache-friendly`}),` so TTFT stays low.`]}),`
`,t.jsxs(n.li,{children:[`Stream `,t.jsx(n.strong,{children:`events`}),`, not only tokens, and acknowledge within a few hundred milliseconds.`]}),`
`,t.jsxs(n.li,{children:[`Co-locate components and keep `,t.jsx(n.strong,{children:`connection pools warm`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Track `,t.jsx(n.strong,{children:`speculation hit rate`}),` and hedge rate so waste stays bounded.`]}),`
`,t.jsx(n.li,{children:`Alert on p95 and p99, segmented by intent and tenant.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Buffering proxies`}),` that hold the whole stream; disable buffering at every hop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Output guardrail on the full answer`}),` before display, throwing away streaming.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High reasoning effort everywhere`}),`, adding seconds of invisible tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-region hops`}),` hidden in a tool or a vector store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Averages`}),` that hide a terrible p99.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unbounded retries`}),` on a slow tool that turn a 2 s tail into a 20 s one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timestamps at the top of prompts`}),` that break prefix caching and inflate TTFT.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning effort controls`}),` on many models let teams trade thinking time for latency per call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel tool calls`}),` are supported by most major model APIs, making one-round fan-out the default pattern.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Realtime and speech-to-speech APIs`}),` reduce voice agent latency by removing separate transcription and synthesis hops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Background and cloud agents`}),` in coding tools normalise the "start it, get notified" model for long tasks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Generative AI semantic conventions in OpenTelemetry`}),` are making TTFT and token metrics standard trace attributes.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Inference-level latency`,tagline:`Make each call faster`,points:[`TTFT and TPOT of one model call`,`Batching, quantization, speculative decoding`,`Owned by the serving platform`,`See LLM Inference & Serving`]},{title:`Agent-level latency`,tagline:`Make the turn faster`,points:[`Rounds, tools, critical path`,`Parallelism, speculation, routing, streaming events`,`Owned by the agent team`,`This page`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`good restaurant kitchen`}),`. The waiter brings bread and water immediately (acknowledgement). The chef starts the sauce before the order is final because most guests order it (speculation). Starters, mains and drinks are prepared by different cooks at the same time (parallel tools). Simple dishes go to the line cook, complex ones to the head chef (fast model on the hot path). Large catering orders are not cooked while the customer stands at the counter; they get a pickup time and a call (background agent).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Break down the latency of a single agent turn.`,children:t.jsx(n.p,{children:`Network to the edge, orchestration and context build, input guardrail, then one or more model rounds each costing queueing plus TTFT plus output tokens times time per token, tool calls between rounds, output guardrail and streaming back. The biggest terms are usually the number of sequential model rounds and the output tokens per round, including hidden reasoning tokens. Tools often dominate the tail.`})}),`
`,t.jsx(c,{q:`A support agent has a p95 of 14 seconds. How would you get it under 5?`,children:t.jsx(n.p,{children:`Trace first to find the critical path. Typical fixes in order of impact: cut model rounds (skip the planner for top intents, parallel tool calls in one round), move the hot path to a mid or small model with low reasoning effort and terse JSON intermediates, make prompts cache-friendly to cut TTFT, run tools in parallel with deadlines and hedge slow idempotent reads, prefetch likely data at session start, run guardrails in parallel and stream output checks per sentence, and co-locate everything with warm connections. Then stream progress so the first useful output appears within about a second.`})}),`
`,t.jsx(c,{q:`What is speculative execution in an agent and what are its risks?`,children:t.jsx(n.p,{children:`Starting work that will probably be needed before the model asks for it: prefetching orders when a chat opens, calling a common tool in parallel with the planner, starting the model call while the guardrail runs. Risks: wasted compute and API quota when wrong, side effects if applied to non-idempotent operations, and bypassing authorisation if speculative results are not checked. Mitigate by speculating only on reads, enforcing authorisation on use, and tracking hit rate.`})}),`
`,t.jsx(c,{q:`Why can parallel tool calls make tail latency worse?`,children:t.jsx(n.p,{children:`The turn waits for the slowest branch. With 10 independent calls that each exceed their p99 1% of the time, about 10% of turns hit at least one tail. Parallelism improves the median but amplifies tails. Fix with per-call deadlines and degraded fallbacks, hedged requests for idempotent reads, caching and removing non-essential branches.`})}),`
`,t.jsx(c,{q:`How do you stream when you have an output guardrail?`,children:t.jsx(n.p,{children:`Run the guardrail incrementally: buffer a sentence or a small chunk, check it, release it. This adds a small lag instead of holding the whole answer. For strict policies, stream to a hidden buffer and show progress events until checks pass. Have a retraction path if a later chunk fails, and prefer structured partial results that can be validated cheaply.`})}),`
`,t.jsx(c,{q:`When would you make an agent asynchronous instead of faster?`,children:t.jsx(n.p,{children:`When tasks routinely take longer than users will wait, roughly beyond 30 seconds to a minute: research, multi-file code changes, bulk operations, anything waiting on humans or slow systems. Return a job ID, run on durable execution, stream progress to watchers, and notify on completion. It also helps reliability because the run survives client disconnects.`})}),`
`,t.jsx(c,{q:`How do reasoning effort settings affect latency?`,children:t.jsx(n.p,{children:`Reasoning models generate hidden reasoning tokens before the visible answer. They are decoded at the same speed as visible tokens and usually billed as output, so higher effort directly adds seconds before the user sees anything. Choose effort per step: low for mechanical steps such as tool selection, higher for planning and hard verification, validated with evals.`})}),`
`,t.jsx(c,{q:`How do you measure and alert on agent latency?`,children:t.jsx(n.p,{children:`Trace every turn with spans per model call, tool and guardrail, recording TTFT, output tokens, cached tokens, model and region. Report percentiles per turn type and tenant, do critical-path attribution for slow turns, run synthetic probes per region, and alert on p95 and p99 against a latency budget. Track time to first useful output separately from completion time.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Agent latency is a `,t.jsx(n.strong,{children:`critical-path`}),` problem. Minimise sequential model rounds and output tokens, parallelise independent tools with deadlines and hedging, speculate on safe reads, use fast models and low reasoning effort on the hot path, keep everything in one region on warm connections, and `,t.jsx(n.strong,{children:`stream progress`}),` so users see something useful within a second. Measure percentiles per span and move long tasks to background agents.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};