import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Token Optimization for Agents`,summary:`Where tokens go in an agent loop and how to stop paying for them twice: the quadratic maths of re-sent history, compaction strategies, tool result truncation and pagination, dynamic tool loading versus cache stability, compact formats, structured state, sub-agent isolation, reasoning effort controls and measuring tokens per successful task.`,level:`Advanced`,tags:[`tokens`,`context window`,`compaction`,`tool results`,`dynamic tools`,`sub-agents`,`reasoning effort`,`context engineering`,`cost`,`agents`],order:16};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`In an agent loop the model re-reads `,t.jsx(n.strong,{children:`everything so far`}),` on every step, so total input tokens grow roughly with the `,t.jsx(n.strong,{children:`square`}),` of the number of steps. The levers, in order of impact: keep the `,t.jsx(n.strong,{children:`static prefix cached`}),`, keep `,t.jsx(n.strong,{children:`tool results small`}),` (project, truncate, paginate, store out of band), `,t.jsx(n.strong,{children:`compact`}),` history into structured state well before the window fills, `,t.jsx(n.strong,{children:`load tools on demand`}),` without breaking the cache, `,t.jsx(n.strong,{children:`isolate exploration in sub-agents`}),` that return summaries, pick `,t.jsx(n.strong,{children:`compact output formats`}),`, and set `,t.jsx(n.strong,{children:`reasoning effort`}),` per step. Measure `,t.jsx(n.strong,{children:`tokens per successful task`}),`, never tokens per call.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context`}),`: every token the model reads on a call: system prompt, tool schemas, conversation and tool history, retrieved data and the new message.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent loop`}),`: repeated calls where each step appends the model's action and the tool's observation, then calls the model again with the whole transcript.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compaction`}),`: replacing part of the context with a shorter representation (summary, structured state, stubs) while preserving what future steps need.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tokens per successful task (TPST)`}),`: total input, output and reasoning tokens across a run, divided by successful runs. The metric to optimise.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The overview in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),` covers trimming for single calls, and `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory`}),` covers context engineering principles. This page is the quantitative deep dive for multi-step agents.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Input dominates agent spend`}),`. Chat is often output-heavy; agents are input-heavy, commonly 20 to 100 input tokens per output token, because each step re-reads the transcript.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Growth is superlinear`}),`. Doubling task length roughly quadruples input tokens without compaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long context degrades quality`}),`. Accuracy on retrieving and using facts tends to drop as context grows and fills with stale tool output, so fewer tokens often means better answers, not just cheaper ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency follows tokens`}),`. Prefill time grows with uncached input, and long contexts make each decode step slower.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quota is measured in tokens`}),`. Provider limits are in tokens per minute, so tokens per run sets maximum runs per minute.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`where-tokens-go-in-an-agent-loop`,children:`Where tokens go in an agent loop`}),`
`,t.jsx(n.p,{children:`A representative breakdown for one step of a mid-task coding or support agent:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Component`}),t.jsx(n.th,{children:`Typical size`}),t.jsx(n.th,{children:`Changes per step?`}),t.jsx(n.th,{children:`Lever`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`System prompt and policies`}),t.jsx(n.td,{children:`2k-6k`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Cache, edit for brevity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool schemas`}),t.jsx(n.td,{children:`300-800 per tool, often 5k-30k total`}),t.jsx(n.td,{children:`Rarely`}),t.jsx(n.td,{children:`Fewer tools, dynamic loading, shorter descriptions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Few-shot examples`}),t.jsx(n.td,{children:`1k-5k`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Cache, or remove once the model is good enough`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`History of actions and thoughts`}),t.jsx(n.td,{children:`Grows with steps`}),t.jsx(n.td,{children:`Appends`}),t.jsx(n.td,{children:`Compaction, structured state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool results`}),t.jsx(n.td,{children:`100 to 50k per call`}),t.jsx(n.td,{children:`Appends`}),t.jsx(n.td,{children:`Projection, truncation, pagination, stubs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retrieved documents`}),t.jsx(n.td,{children:`2k-20k`}),t.jsx(n.td,{children:`Often`}),t.jsx(n.td,{children:`Rerank, fewer chunks, just-in-time reads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`New user message`}),t.jsx(n.td,{children:`Small`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Nothing to do`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output and visible reasoning`}),t.jsx(n.td,{children:`100-2k`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Concise formats, max tokens`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hidden reasoning tokens`}),t.jsx(n.td,{children:`0 to tens of thousands`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Reasoning effort per step`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Token flow of a single agent step
flowchart LR
  subgraph STATIC["Static prefix, cacheable"]
    SP["System prompt"]
    TS["Tool schemas"]
    FS["Few-shot examples"]
  end
  subgraph GROWING["Grows every step"]
    HI["Actions and thoughts"]
    TR["Tool results"]
  end
  subgraph FRESH["New each step"]
    UM["New message or observation"]
  end
  STATIC --> M["Model call"]
  GROWING --> M
  FRESH --> M
  M --> OUT["Action plus reasoning tokens"]
  OUT -->|"appended"| HI
  OUT -->|"tool runs"| TR
`})}),`
`,t.jsx(n.p,{children:`The first job is to measure your own breakdown. Count tokens per component before sending, using the provider tokenizer or an approximate one, and log it per step:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def token_breakdown(tok, system, tools, history, new_msg):
    parts = {
        "system": tok.count(system),
        "tools": sum(tok.count(json.dumps(t)) for t in tools),
        "history_actions": sum(tok.count(m.text) for m in history if m.kind == "action"),
        "history_tool_results": sum(tok.count(m.text) for m in history if m.kind == "tool_result"),
        "new": tok.count(new_msg),
    }
    parts["total"] = sum(parts.values())
    return parts
`})}),`
`,t.jsxs(n.p,{children:[`In most agents the answer surprises the team: `,t.jsx(n.strong,{children:`tool results and tool schemas`}),` together exceed everything else.`]}),`
`,t.jsx(n.h2,{id:`the-quadratic-growth-of-re-sent-history`,children:`The quadratic growth of re-sent history`}),`
`,t.jsxs(n.p,{children:[`Let `,t.jsx(n.code,{children:`P`}),` be the static prefix, `,t.jsx(n.code,{children:`d`}),` the tokens appended per step (action plus tool result), and `,t.jsx(n.code,{children:`n`}),` the number of steps. Step `,t.jsx(n.code,{children:`k`}),` sends `,t.jsx(n.code,{children:`P + (k - 1) x d`}),` input tokens. Summed over the run:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`total_input(n) = n x P + d x (0 + 1 + ... + (n - 1))
               = n x P + d x n x (n - 1) / 2
`})}),`
`,t.jsxs(n.p,{children:[`The second term is quadratic in `,t.jsx(n.code,{children:`n`}),`. Worked numbers with `,t.jsx(n.code,{children:`P = 8,000`}),` and `,t.jsx(n.code,{children:`d = 2,000`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Steps n`}),t.jsx(n.th,{children:`Prefix term n x P`}),t.jsx(n.th,{children:`History term`}),t.jsx(n.th,{children:`Total input`}),t.jsx(n.th,{children:`Per-step average`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`40,000`}),t.jsx(n.td,{children:`20,000`}),t.jsx(n.td,{children:`60,000`}),t.jsx(n.td,{children:`12,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`80,000`}),t.jsx(n.td,{children:`90,000`}),t.jsx(n.td,{children:`170,000`}),t.jsx(n.td,{children:`17,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`30`}),t.jsx(n.td,{children:`240,000`}),t.jsx(n.td,{children:`870,000`}),t.jsx(n.td,{children:`1,110,000`}),t.jsx(n.td,{children:`37,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`60`}),t.jsx(n.td,{children:`480,000`}),t.jsx(n.td,{children:`3,540,000`}),t.jsx(n.td,{children:`4,020,000`}),t.jsx(n.td,{children:`67,000`})]})]})]}),`
`,t.jsx(n.p,{children:`Going from 30 to 60 steps multiplies total input by about 3.6x, not 2x. Two observations drive every strategy below:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching attacks the prefix term and the re-read part of history`}),`: in a well-structured loop every step's input except the newest `,t.jsx(n.code,{children:`d`}),` tokens was already sent last step, so it can be a cache read. Caching changes the price of the quadratic term, not its size. See `,t.jsx(n.a,{href:`#/agentic-ai/prompt-context-caching`,children:`Prompt & Context Caching Deep Dive`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Shrinking `,t.jsx(n.code,{children:`d`}),` and capping history attack the size`]}),`. If you compact so history never exceeds a cap `,t.jsx(n.code,{children:`H`}),`, total input becomes roughly linear: `,t.jsx(n.code,{children:`n x (P + H)`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`With a cap of `,t.jsx(n.code,{children:`H = 16,000`}),` at 60 steps, total input is about `,t.jsx(n.code,{children:`60 x 24,000 = 1,440,000`}),` instead of 4 million, and every step stays in the zone where the model is accurate.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def total_input(n, P, d, cap=None):
    total, hist = 0, 0
    for _ in range(n):
        total += P + hist
        hist = hist + d if cap is None else min(hist + d, cap)
    return total

print(total_input(60, 8000, 2000))             # 4,020,000
print(total_input(60, 8000, 2000, cap=16000))  # 1,368,000 (exact simulation)
print(total_input(60, 8000, 500))              # 1,365,000 by shrinking d alone
`})}),`
`,t.jsxs(n.p,{children:[`Shrinking `,t.jsx(n.code,{children:`d`}),` from 2,000 to 500 by keeping tool results small is as effective as compaction here, and it has none of compaction's information loss. `,t.jsx(n.strong,{children:`Fix tool results first.`})]}),`
`,t.jsx(n.h2,{id:`tool-result-hygiene`,children:`Tool result hygiene`}),`
`,t.jsx(n.p,{children:`Tool results are the largest and least disciplined component. Treat every tool as an API whose consumer is a token budget.`}),`
`,t.jsx(n.h3,{id:`projection-return-only-what-the-agent-needs`,children:`Projection: return only what the agent needs`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// Raw order API response: about 4,000 tokens of nested JSON
// Projected view for the agent: about 120 tokens
function projectOrder(o: Order) {
  return {
    id: o.id,
    status: o.status,
    placed: o.createdAt.slice(0, 10),
    total: \`\${o.total.amount} \${o.total.currency}\`,
    items: o.lines.map((l) => \`\${l.qty}x \${l.sku} \${l.title.slice(0, 40)}\`),
    refundable_until: o.policy.refundDeadline?.slice(0, 10) ?? null,
  };
}
`})}),`
`,t.jsxs(n.p,{children:[`Design tools at the `,t.jsx(n.strong,{children:`task level`}),` (`,t.jsx(n.code,{children:`get_refund_context(order_id)`}),`) rather than mirroring a REST API (`,t.jsx(n.code,{children:`get_order`}),`, `,t.jsx(n.code,{children:`get_lines`}),`, `,t.jsx(n.code,{children:`get_policy`}),`, `,t.jsx(n.code,{children:`get_shipments`}),`). Fewer calls, fewer schemas and pre-joined results.`]}),`
`,t.jsx(n.h3,{id:`truncation-with-a-signal`,children:`Truncation with a signal`}),`
`,t.jsx(n.p,{children:`Hard-truncate long outputs but tell the model what was cut and how to get more:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def bounded(text, tok, limit=2000):
    n = tok.count(text)
    if n <= limit:
        return text
    head = tok.decode(tok.encode(text)[: limit - 100])
    return f"{head}\\n[truncated: showing {limit} of {n} tokens. Call read_more(cursor='{store(text)}') or refine the query]"
`})}),`
`,t.jsx(n.p,{children:`Silent truncation is a pitfall: the model assumes it saw everything.`}),`
`,t.jsx(n.h3,{id:`pagination-and-search-over-dumps`,children:`Pagination and search over dumps`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Return the `,t.jsx(n.strong,{children:`first page plus a cursor`}),`, not 500 rows. Most decisions need the top few.`]}),`
`,t.jsxs(n.li,{children:[`For logs and files, offer `,t.jsx(n.code,{children:`grep`}),` and `,t.jsx(n.code,{children:`read_range`}),` tools instead of `,t.jsx(n.code,{children:`read_all`}),`. Coding agents work this way: search, then read the relevant lines.`]}),`
`,t.jsxs(n.li,{children:[`Let the agent ask for `,t.jsx(n.strong,{children:`counts and aggregates`}),` (`,t.jsx(n.code,{children:`count_failed_jobs`}),`) rather than listing everything to count it.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-band-storage-and-stubs`,children:`Out-of-band storage and stubs`}),`
`,t.jsxs(n.p,{children:[`Store large results in a scratch store (object storage, a key-value store, a sandbox file) and put a `,t.jsx(n.strong,{children:`reference`}),` in context: `,t.jsx(n.code,{children:`result stored as artifact a17, 3,412 rows, columns: id, amount, status`}),`. The agent reads slices when needed. After a result has been used, replace it in history with a one-line stub. Some providers now offer server-side context editing that clears old tool results automatically; the same idea is easy to implement client side.`]}),`
`,t.jsx(n.h3,{id:`summarise-only-when-you-must`,children:`Summarise only when you must`}),`
`,t.jsx(n.p,{children:`LLM summarisation of a tool result costs a call and can drop the detail that mattered. Prefer deterministic projection and truncation. Use a small-model summary for genuinely unstructured blobs (web pages, long documents), and keep the raw result addressable by reference.`}),`
`,t.jsx(n.h2,{id:`compaction-strategies-for-history`,children:`Compaction strategies for history`}),`
`,t.jsx(n.p,{children:`When history still grows, compact it. Strategies from cheapest to richest:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Keeps`}),t.jsx(n.th,{children:`Loses`}),t.jsx(n.th,{children:`Cost`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sliding window`}),t.jsx(n.td,{children:`Keep last K turns verbatim`}),t.jsx(n.td,{children:`Recent detail`}),t.jsx(n.td,{children:`Early constraints and decisions`}),t.jsx(n.td,{children:`Free`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stub old tool results`}),t.jsx(n.td,{children:`Replace used results with one-liners`}),t.jsx(n.td,{children:`All reasoning, IDs`}),t.jsx(n.td,{children:`Raw data, re-fetchable`}),t.jsx(n.td,{children:`Free`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rolling summary`}),t.jsx(n.td,{children:`Summarise turns older than K into a running summary`}),t.jsx(n.td,{children:`Gist`}),t.jsx(n.td,{children:`Exact values, nuance`}),t.jsx(n.td,{children:`One small call per compaction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Structured state`}),t.jsx(n.td,{children:`Maintain a typed state object and drop the transcript`}),t.jsx(n.td,{children:`Decisions, facts, plan, open items`}),t.jsx(n.td,{children:`Narrative`}),t.jsx(n.td,{children:`Small calls or code updates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hierarchical`}),t.jsx(n.td,{children:`Summaries of summaries for very long runs`}),t.jsx(n.td,{children:`Long-horizon gist`}),t.jsx(n.td,{children:`Detail of old phases`}),t.jsx(n.td,{children:`Occasional calls`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Compaction should be `,t.jsx(n.strong,{children:`triggered by a threshold`}),` (for example 60 to 80 percent of the window or a fixed token cap), `,t.jsx(n.strong,{children:`done in bulk`}),` rather than every step, and `,t.jsx(n.strong,{children:`append-only where possible`}),` so the prefix cache survives. Rewriting the middle of the transcript invalidates the cache for everything after it, so compact rarely and in large chunks: one cache miss after compaction is cheaper than a slow death of quality.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Context lifecycle with threshold-triggered compaction
stateDiagram-v2
  [*] --> Growing
  Growing --> Growing: append action and stubbed result
  Growing --> Compacting: history over cap
  Compacting --> Growing: state block rewritten, transcript dropped
  Growing --> Delegating: exploration subtask
  Delegating --> Growing: summary returned from sub-agent
  Growing --> [*]: task done
`})}),`
`,t.jsx(n.h3,{id:`structured-state-instead-of-transcripts`,children:`Structured state instead of transcripts`}),`
`,t.jsxs(n.p,{children:[`The most robust compaction keeps a `,t.jsx(n.strong,{children:`typed state block`}),` the agent updates, and discards raw turns:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "goal": "Refund damaged kettle on order 8812",
  "facts": {
    "order_id": "8812",
    "item": "kettle",
    "amount": "34.99 EUR",
    "delivered": "2026-11-28",
    "policy": "30 day returns, damaged items refundable without return"
  },
  "decisions": ["eligible: damaged, within 30 days"],
  "done": ["fetched order", "checked policy"],
  "next": ["issue_refund", "send confirmation"],
  "open_questions": [],
  "artifacts": ["photo_upload_a3"]
}
`})}),`
`,t.jsxs(n.p,{children:[`This block is a few hundred tokens and replaces thousands. It is also inspectable, testable and a natural checkpoint for `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`. Keep it at the `,t.jsx(n.strong,{children:`end`}),` of the context (it changes) and the system prompt at the start (it does not).`]}),`
`,t.jsx(n.h2,{id:`tool-schemas-and-dynamic-tool-loading`,children:`Tool schemas and dynamic tool loading`}),`
`,t.jsx(n.p,{children:`Fifty tools at about 400 tokens each is 20,000 tokens on every call. Options:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prune and merge`}),`: fewer, task-level tools with short, precise descriptions. Examples in descriptions are expensive; keep one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Route tool sets by intent`}),`: a triage step picks a toolset (billing, shipping, account) and the agent sees only 6 to 10 tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool search`}),`: expose a `,t.jsx(n.code,{children:`search_tools(query)`}),` meta-tool; matched tool definitions are added for the rest of the run. Useful with large `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`MCP`}),` catalogues.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The trap is `,t.jsx(n.strong,{children:`cache stability`}),`. Tool definitions usually sit near the start of the prompt. Adding or removing a tool mid-run rewrites the prefix and invalidates the cache for everything after it. Patterns that respect the cache:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Choose the toolset once`}),` at run start and keep it fixed for the run.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Append newly loaded tools`}),` at the end of the tool list or as a later message, never reorder.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mask instead of remove`}),`: keep all tool definitions stable and enforce which tools are allowed at this step through instructions, the API's tool choice controls, or constrained decoding. Practitioner write-ups on context engineering for production agents describe exactly this trade-off.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sort tools deterministically`}),` by name so set membership changes do not reshuffle order.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`compact-formats`,children:`Compact formats`}),`
`,t.jsx(n.p,{children:`Output tokens are the expensive ones, and the agent's own outputs become future inputs. Pick formats that carry the same information in fewer tokens.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Format`}),t.jsx(n.th,{children:`Relative tokens for a 20-row table`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pretty-printed JSON`}),t.jsx(n.td,{children:`1.0x (baseline)`}),t.jsx(n.td,{children:`Repeated keys, whitespace and quotes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Minified JSON`}),t.jsx(n.td,{children:`about 0.7x`}),t.jsx(n.td,{children:`Keys still repeated per row`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`YAML`}),t.jsx(n.td,{children:`about 0.7-0.8x`}),t.jsx(n.td,{children:`Readable, whitespace sensitive`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CSV or TSV with header`}),t.jsx(n.td,{children:`about 0.3-0.4x`}),t.jsx(n.td,{children:`Keys once; best for uniform rows`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IDs plus lookup`}),t.jsx(n.td,{children:`much smaller`}),t.jsxs(n.td,{children:[`Refer to `,t.jsx(n.code,{children:`item_17`}),` instead of repeating the object`]})]})]})]}),`
`,t.jsx(n.p,{children:`Ratios vary by tokenizer and data; measure on your payloads. Other format wins:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Ask for `,t.jsx(n.strong,{children:`diffs or patches`}),`, not whole rewritten files.`]}),`
`,t.jsxs(n.li,{children:[`Ask for `,t.jsx(n.strong,{children:`labels and IDs`}),`, not prose explanations, when code consumes the result.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`short enums`}),` in schemas (`,t.jsx(n.code,{children:`refund`}),`, `,t.jsx(n.code,{children:`track`}),`) rather than sentences.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.code,{children:`max_tokens`}),` per step from the profile, not a global maximum.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`sub-agent-context-isolation`,children:`Sub-agent context isolation`}),`
`,t.jsxs(n.p,{children:[`A sub-agent gets a `,t.jsx(n.strong,{children:`fresh context`}),` with only the task description and the tools it needs, does its exploration, and returns a compact result. The parent never sees the 80,000 tokens of searching.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Sub-agents burn tokens in their own windows and return summaries
sequenceDiagram
  participant P as Parent agent
  participant S1 as Sub-agent search
  participant S2 as Sub-agent tests
  P->>S1: find where auth tokens are validated
  P->>S2: run failing test suite and report causes
  S1->>S1: 25 searches and reads, 70k tokens
  S2->>S2: run tests, read logs, 40k tokens
  S1-->>P: 3 file paths and 1 paragraph, 600 tokens
  S2-->>P: 2 root causes with line refs, 500 tokens
  P->>P: continue with 1.1k new tokens, not 110k
`})}),`
`,t.jsxs(n.p,{children:[`Trade-offs. Isolation reduces `,t.jsx(n.strong,{children:`parent`}),` context and quality-damaging noise, but total tokens can rise: each sub-agent re-sends its own system prompt, and parallel sub-agents may duplicate work. It pays off when exploration is large relative to the result and when sub-tasks are independent. See `,t.jsx(n.a,{href:`#/agentic-ai/multi-agent-systems`,children:`Multi-Agent Systems`}),`. Define a `,t.jsx(n.strong,{children:`return contract`}),`: a schema with a hard token cap for the sub-agent's answer.`]}),`
`,t.jsx(n.h2,{id:`reasoning-effort-controls`,children:`Reasoning effort controls`}),`
`,t.jsx(n.p,{children:`Reasoning models emit hidden thinking tokens billed as output. On agent loops this can be the largest single line item, because it repeats every step.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Most major providers expose a control: an effort level or an explicit thinking token budget. Set it `,t.jsx(n.strong,{children:`per step type`}),`, not per application.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low effort`}),` for tool argument filling, extraction and routing; `,t.jsx(n.strong,{children:`high effort`}),` for initial planning, debugging and final synthesis of hard tasks.`]}),`
`,t.jsx(n.li,{children:`Some APIs require passing previous reasoning items back on subsequent turns for tool-use continuity; follow the provider's rules, since dropping them can hurt quality and caching.`}),`
`,t.jsxs(n.li,{children:[`Measure the `,t.jsx(n.strong,{children:`effort curve`}),`: success rate and tokens at each effort level on your evals. The knee of the curve is usually well below the maximum.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`EFFORT_BY_STEP = {
    "triage": "low",
    "fill_tool_args": "low",
    "plan": "high",
    "replan_after_error": "medium",
    "final_answer": "medium",
}

def call(step_type, messages, tools):
    return client.responses.create(
        model=MODEL,
        input=messages,
        tools=tools,
        reasoning={"effort": EFFORT_BY_STEP.get(step_type, "medium")},
        max_output_tokens=MAX_OUT[step_type],
    )
`})}),`
`,t.jsx(n.p,{children:`Parameter names differ by provider and change over time; the pattern of a per-step table is what matters.`}),`
`,t.jsx(l,{title:`One agent step with a disciplined token budget`,height:380,nodes:[{id:`orch`,label:`Agent loop`,sub:`context builder`,x:10,y:50,kind:`service`},{id:`state`,label:`State store`,sub:`typed state block`,x:32,y:12,kind:`db`},{id:`llm`,label:`Model`,sub:`cached prefix`,x:58,y:50,kind:`external`},{id:`tool`,label:`Search tool`,sub:`returns 3k rows`,x:86,y:18,kind:`service`},{id:`art`,label:`Artifact store`,sub:`object storage`,x:86,y:82,kind:`db`},{id:`meter`,label:`Token meter`,sub:`per step logs`,x:32,y:88,kind:`worker`}],steps:[{from:`orch`,to:`state`,label:`load state block`,detail:`Instead of replaying 40 turns, the loop loads a 400-token state block with goal, facts, decisions and next actions.`},{from:`orch`,to:`llm`,label:`stable prefix + state + new obs`,tone:`ok`,detail:`System prompt and a fixed toolset form a byte-stable prefix that is a cache read. Only the state block and newest observation are new tokens.`},{from:`llm`,to:`orch`,label:`tool call, low effort`,detail:`This is an argument-filling step, so reasoning effort is set low. Hidden reasoning is a few hundred tokens instead of thousands.`},{from:`orch`,to:`tool`,label:`search_invoices(status=failed)`,detail:`The tool returns 3,000 rows, about 90,000 tokens if pasted raw.`},{from:`orch`,to:`art`,label:`store full result as a17`,detail:`The full result goes to the artifact store. Context gets a count, the column names, the first 10 rows as CSV and a cursor.`},{from:`orch`,to:`state`,label:`update facts and next`,detail:`Code updates the state block: 3,000 failed invoices, artifact a17, next step aggregate by error code.`},{from:`orch`,to:`meter`,label:`log tokens by component`,tone:`ok`,detail:`Step added about 450 tokens to context instead of 90,000. The meter records input, cached, output and reasoning tokens for this step.`}]}),`
`,t.jsx(n.h2,{id:`measuring-tokens-per-successful-task`,children:`Measuring tokens per successful task`}),`
`,t.jsxs(n.p,{children:[`Tokens per call is easy to improve by making the agent take more, smaller steps. Tokens per `,t.jsx(n.strong,{children:`successful task`}),` is the honest metric.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Tokens and cost per successful task by intent, last 7 days
SELECT r.intent,
       COUNT(*) FILTER (WHERE r.success)                         AS successes,
       SUM(s.input_tokens - s.cached_tokens)                     AS uncached_in,
       SUM(s.cached_tokens)                                      AS cached_in,
       SUM(s.output_tokens)                                      AS out_tok,
       SUM(s.reasoning_tokens)                                   AS reasoning_tok,
       SUM(s.input_tokens + s.output_tokens)::float
         / NULLIF(COUNT(DISTINCT r.run_id) FILTER (WHERE r.success), 0) AS tokens_per_success,
       SUM(s.cached_tokens)::float / NULLIF(SUM(s.input_tokens), 0)     AS cache_hit_rate
FROM runs r
JOIN llm_spans s ON s.run_id = r.run_id
WHERE r.started_at >= now() - interval '7 days'
GROUP BY r.intent
ORDER BY tokens_per_success DESC;
`})}),`
`,t.jsxs(n.p,{children:[`Track alongside it: `,t.jsx(n.strong,{children:`steps per run`}),` (distribution, not mean), `,t.jsx(n.strong,{children:`max context size per run`}),`, `,t.jsx(n.strong,{children:`compaction count per run`}),` and `,t.jsx(n.strong,{children:`success rate`}),`. A token optimisation that lowers success is a cost increase per success.`]}),`
`,t.jsx(o,{items:[{value:`n squared`,label:`Growth of total input tokens with steps when history is re-sent uncompacted`},{value:`300-800`,label:`Typical tokens per tool schema with description and parameters`},{value:`20-100x`,label:`Common input to output token ratio in agent loops`},{value:`60-80%`,label:`Window fill level where many agents trigger compaction`},{value:`2-4x`,label:`Typical token saving of CSV over pretty JSON for uniform rows`}]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` such as Claude Code and similar tools search and read file ranges instead of loading whole repositories, compact long sessions into summaries, and delegate exploration to sub-agents with fresh contexts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Providers`}),` have added features aimed at agent token costs: prompt caching, reasoning effort or thinking budget controls, and in some cases server-side clearing of old tool results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context engineering write-ups`}),` from teams building production agents (for example Anthropic's engineering blog and the Manus team's post on context engineering) emphasise stable prefixes, file-system-as-memory and keeping tool results small.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP servers with large catalogues`}),` increasingly pair with tool search or per-task tool filtering so agents do not load every schema.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Large cost reduction, often the biggest lever for agents after deleting steps`,`Better accuracy because the model sees less noise`,`Lower prefill latency and more runs per token quota`,`Structured state doubles as a checkpoint and debugging aid`,`Bounded context makes long-running agents possible at all`],cons:[`Compaction can drop the one detail a later step needed`,`Rewrites in the middle of the context break prompt caching`,`Dynamic tool loading adds a step and can confuse the model`,`Sub-agents can increase total tokens even as parent context shrinks`,`Low reasoning effort can quietly lower success on hard tasks`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always`}),` project tool results, cap outputs and keep a stable prefix. These have almost no downside.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use compaction`}),` for runs that routinely exceed a few tens of thousands of tokens or tens of steps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use sub-agents`}),` when exploration output is large relative to the useful answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skip heavy machinery`}),` for short agents (under about 5 steps); caching and tool hygiene are enough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Be careful`}),` in regulated flows where the full record of what the model saw must be retained: compact the model's context, but keep the full transcript in the audit log.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Log a per-component token breakdown on every step; review the top intents weekly.`}),`
`,t.jsx(n.li,{children:`Design tools at task level with projected, bounded outputs and explicit truncation markers.`}),`
`,t.jsx(n.li,{children:`Keep system prompt and tool list byte-stable for a run; put volatile state at the end.`}),`
`,t.jsx(n.li,{children:`Compact rarely, in bulk, at a threshold; prefer structured state over prose summaries.`}),`
`,t.jsx(n.li,{children:`Give sub-agents a return schema with a token cap.`}),`
`,t.jsxs(n.li,{children:[`Set reasoning effort and `,t.jsx(n.code,{children:`max_tokens`}),` per step type from eval curves.`]}),`
`,t.jsx(n.li,{children:`Optimise tokens per successful task, with a paired eval on every change.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Pasting raw API responses, HTML or logs into the transcript.`}),`
`,t.jsx(n.li,{children:`Silent truncation, so the model reasons from partial data as if complete.`}),`
`,t.jsx(n.li,{children:`Summarising every step, paying a call each time and breaking the cache each time.`}),`
`,t.jsx(n.li,{children:`Re-ordering or toggling tools mid-run, invalidating the cached prefix.`}),`
`,t.jsx(n.li,{children:`Using maximum reasoning effort everywhere because it was the default in a demo.`}),`
`,t.jsx(n.li,{children:`Measuring average tokens per call and declaring victory while steps per run doubled.`}),`
`,t.jsx(n.li,{children:`Dropping the transcript from the audit log along with the context.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-side context management`}),`: providers are adding features that clear stale tool results or manage memory files for agents, moving compaction out of application code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool search for large catalogues`}),`: on-demand tool discovery is becoming a standard pattern as MCP catalogues grow to hundreds of tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-request reasoning budgets`}),` are now a mainstream control, so tokens per task can be tuned per step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Larger context windows do not remove the problem`}),`: cost and quality degradation with long contexts keep compaction relevant even with million-token windows.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Token optimisation`,tagline:`Send and generate fewer tokens`,points:[`Changes what is in context`,`Saves cost and improves quality`,`Risk: lost information`,`Owned by agent engineers`]},{title:`Prompt caching`,tagline:`Pay less for repeated tokens`,points:[`Same tokens, cheaper reads`,`Cuts prefill latency`,`Risk: low hit rate from churn`,`See Prompt & Context Caching`]},{title:`Agent memory`,tagline:`Remember across runs`,points:[`Long-term facts and preferences`,`Retrieved into context when needed`,`Risk: stale or poisoned memories`,`See Agent Memory`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An agent's context is a `,t.jsx(n.strong,{children:`briefcase`}),` it must carry into every meeting, and it is charged by weight at each door. Re-sent history is carrying every page from every previous meeting. Tool result hygiene is asking for the one-page summary instead of the whole binder. Out-of-band storage is leaving the binder in the office with a note saying where it is. Structured state is a single page of current decisions. A sub-agent is a junior colleague who reads the whole library and comes back with three sentences. The briefcase gets lighter, and the agent also finds things faster.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why do agent token costs grow quadratically, and what changes that?`,children:t.jsx(n.p,{children:`Each step re-sends the full transcript, so step k carries the prefix plus k minus 1 increments. Summed over n steps, the history term is d times n times n minus 1 over 2. Prompt caching changes the price of re-read tokens but not their count. Capping history through compaction or structured state turns the total into roughly n times prefix plus cap, which is linear. Shrinking the per-step increment by keeping tool results small reduces the constant and often matters as much as compaction.`})}),`
`,t.jsx(c,{q:`A tool returns 50 KB of JSON. What do you do?`,children:t.jsx(n.p,{children:`Project it to the fields the agent needs at the task level, ideally in the tool itself. If it is a list, return the first page with a count and a cursor, or offer search and aggregate operations instead of the dump. Store the full result in an artifact store and put a reference plus a short description in context. Mark any truncation explicitly so the model knows to fetch more. After the result has been used, replace it with a one-line stub in history.`})}),`
`,t.jsx(c,{q:`How do you compact history without destroying prompt caching?`,children:t.jsx(n.p,{children:`Compact rarely and in bulk at a threshold rather than every step, because each rewrite invalidates the cache for everything after the edited point. Keep the system prompt and tools as an untouched prefix, so only the history part is re-written and the prefix still hits. Prefer append-only operations such as stubbing results as they are added. After compaction, the new compacted context becomes the next cacheable prefix, so the cost is one miss per compaction.`})}),`
`,t.jsx(c,{q:`When does dynamic tool loading hurt more than it helps?`,children:t.jsx(n.p,{children:`When it changes the tool list mid-run near the start of the prompt, invalidating the cache on every change, or when the model has to make an extra search step for tools it almost always needs. It helps when the catalogue is large, most tools are irrelevant to any given task, and the toolset can be chosen once per run. Mitigations: pick the toolset at the start, append rather than reorder, sort deterministically, or keep definitions stable and mask allowed tools per step.`})}),`
`,t.jsx(c,{q:`Do sub-agents save tokens?`,children:t.jsx(n.p,{children:`They save parent context, which improves the parent's quality and keeps its per-step cost bounded. Total tokens can go up because each sub-agent has its own system prompt and may duplicate work. They are a net win when exploration is large relative to the useful result and sub-tasks are independent, for example codebase search or log analysis. Enforce a return schema with a token cap, and give sub-agents a cheaper model when possible.`})}),`
`,t.jsx(c,{q:`How would you set reasoning effort for an agent?`,children:t.jsx(n.p,{children:`Per step type, from data. Build an eval per step type and measure success and tokens at each effort level. Use low effort for extraction, routing and argument filling, higher for planning, recovery from errors and final synthesis of hard tasks. Watch for the knee of the curve. Track reasoning tokens as their own metric, since they are billed as output and can dominate cost when repeated every step.`})}),`
`,t.jsx(c,{q:`Structured state vs rolling summary: which and why?`,children:t.jsx(n.p,{children:`Structured state is a typed object with goal, facts, decisions, done, next and open questions, updated by code or a small call. It preserves exact values, is testable and doubles as a checkpoint. A rolling summary is prose, cheaper to implement but lossy for exact values like IDs and amounts, and can drift. For task-oriented agents I prefer structured state with references to artifacts; for open conversation a summary plus recent turns can be enough.`})}),`
`,t.jsx(c,{q:`What metric would you put on the dashboard for token efficiency, and why not tokens per call?`,children:t.jsx(n.p,{children:`Tokens per successful task by intent, with cached, uncached, output and reasoning tokens shown separately, plus steps per run distribution and success rate. Tokens per call can be gamed by splitting work into more, smaller calls, and it ignores failures that waste a whole run. Per-success normalisation captures both efficiency and effectiveness.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Agent input tokens grow with the `,t.jsx(n.strong,{children:`square of steps`}),` unless you intervene. Fix `,t.jsx(n.strong,{children:`tool results`}),` first (project, paginate, store by reference), keep the `,t.jsx(n.strong,{children:`prefix stable and cached`}),`, `,t.jsx(n.strong,{children:`compact in bulk`}),` into structured state, choose `,t.jsx(n.strong,{children:`tools once per run`}),`, isolate exploration in `,t.jsx(n.strong,{children:`sub-agents`}),`, and set `,t.jsx(n.strong,{children:`reasoning effort per step`}),`. Judge every change by `,t.jsx(n.strong,{children:`tokens per successful task`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};