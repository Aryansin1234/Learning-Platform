import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLM Cost & Latency Optimization`,summary:`Where LLM money and milliseconds go and how to win them back: token cost models, prompt and semantic caching, model routing and cascades, batch APIs, streaming, context trimming, parallel calls, smaller fine-tuned models, self-hosting break-even math and per-tenant budgets.`,level:`Advanced`,tags:[`cost optimization`,`latency`,`prompt caching`,`semantic caching`,`model routing`,`cascades`,`batch API`,`streaming`,`self-hosting`,`quotas`,`FinOps`],order:12};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`LLM cost is roughly `,t.jsx(n.strong,{children:`tokens x price`}),`, with output tokens usually several times more expensive than input. Latency is roughly `,t.jsx(n.strong,{children:`time to first token + output tokens x time per token`}),`. So the biggest wins are: `,t.jsx(n.strong,{children:`send fewer tokens`}),` (trim context, cache prefixes), `,t.jsx(n.strong,{children:`generate fewer tokens`}),` (concise outputs, structured formats), `,t.jsx(n.strong,{children:`use a cheaper model when it is good enough`}),` (routing and cascades), `,t.jsx(n.strong,{children:`do not pay twice`}),` (prompt and semantic caching), `,t.jsx(n.strong,{children:`shift non-urgent work to batch`}),`, and `,t.jsx(n.strong,{children:`hide what remains`}),` with streaming and parallelism. Track cost per request and per tenant, and enforce budgets before a runaway agent loop finds them for you.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Input (prompt) tokens`}),`: everything sent to the model: system prompt, tools, history, retrieved documents, the user message. Billed per token, read in one parallel prefill pass.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Output (completion) tokens`}),`: everything the model generates, including hidden reasoning tokens for reasoning models. Billed at a higher rate and produced sequentially.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTFT`}),` (time to first token) and `,t.jsx(n.strong,{children:`TPOT`}),` (time per output token): the two latency components. See `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),` for why they differ.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost per successful task`}),`: the metric that actually matters. A cheap model that needs three retries can cost more than an expensive one that succeeds first time.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unit economics`}),`: a feature that costs 5 cents per use is fine at 1,000 uses a day and a crisis at 10 million.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents multiply everything`}),`: an agent that makes 20 calls per task, each re-sending a growing history, has cost and latency that grow faster than linearly with task length.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency drives engagement`}),`: users abandon slow chats, and voice agents feel broken above about a second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Predictability`}),`: finance wants a forecast, and one tenant should not be able to burn the month's budget overnight. See `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps & Cloud Cost`}),`.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`3-5x`,label:`Typical output vs input token price ratio on hosted APIs`},{value:`~50%`,label:`Common discount for asynchronous batch APIs`},{value:`50-90%`,label:`Typical discount range for cached input tokens`},{value:`~4 chars`,label:`Rough English characters per token`},{value:`10-100x`,label:`Typical price gap between small and frontier models`}]}),`
`,t.jsx(n.p,{children:`These are typical ranges at the time of writing. Prices change often and differ by provider, so always use the current price sheet.`}),`
`,t.jsx(n.h2,{id:`the-cost-model`,children:`The cost model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def request_cost(inp, out, cached=0, p_in=3.00, p_out=15.00, cache_discount=0.9):
    """Prices in USD per 1M tokens. Illustrative numbers, not a real price sheet."""
    uncached = inp - cached
    return (uncached * p_in
            + cached * p_in * (1 - cache_discount)
            + out * p_out) / 1e6

# A RAG chat turn: 1,500 system + tools, 4,000 retrieved, 1,000 history, 100 question, 400 answer
print(request_cost(6600, 400))                 # ~$0.0258
print(request_cost(6600, 400, cached=1500))    # ~$0.0218 with system prompt cached
`})}),`
`,t.jsx(n.p,{children:`Where the tokens usually go:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical composition of tokens in one RAG chat request
flowchart LR
  REQ["One request"] --> SYS["System prompt and tool schemas"]
  REQ --> RAG["Retrieved documents"]
  REQ --> HIS["Conversation history"]
  REQ --> Q["User question"]
  REQ --> OUT["Generated answer"]
  REQ --> RSN["Hidden reasoning tokens"]
  SYS -.->|"cacheable"| C1["Prompt cache"]
  RAG -.->|"trim and rerank"| C2["Fewer, better chunks"]
  HIS -.->|"summarise"| C3["Rolling summary"]
  OUT -.->|"concise format"| C4["Max tokens and schema"]
`})}),`
`,t.jsx(n.p,{children:`The user's question is often the smallest part. Retrieved context and history usually dominate input, and output dominates cost per token.`}),`
`,t.jsx(n.h2,{id:`techniques`,children:`Techniques`}),`
`,t.jsx(n.h3,{id:`1-prompt-caching-prefix-caching`,children:`1. Prompt caching (prefix caching)`}),`
`,t.jsxs(n.p,{children:[`Providers and self-hosted engines can reuse the computed state of a prompt `,t.jsx(n.strong,{children:`prefix`}),` they have seen recently. Cached input tokens are billed at a large discount and skip prefill, cutting TTFT.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Works on `,t.jsx(n.strong,{children:`exact prefix matches`}),`. Order prompts as: static system prompt, tool definitions, few-shot examples, long stable documents, then history, then the new message.`]}),`
`,t.jsx(n.li,{children:`Do not put timestamps, request IDs or user names at the top.`}),`
`,t.jsx(n.li,{children:`Some providers cache automatically above a minimum length; others need explicit cache breakpoints. Caches expire after minutes of inactivity, and some charge extra to write.`}),`
`,t.jsxs(n.li,{children:[`Monitor the `,t.jsx(n.strong,{children:`cache hit rate`}),` (cached input tokens divided by total input tokens) as a first-class metric.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`const messages = [
  { role: 'system', content: STATIC_POLICY_AND_PERSONA },   // stable, cache-friendly
  { role: 'system', content: PRODUCT_MANUAL_V12 },          // stable long document
  ...conversationSummaryAndRecentTurns,                     // grows, appended at the end
  { role: 'user', content: userMessage },                   // changes every time
];
// Anti-pattern: putting \`Today is \${new Date().toISOString()}\` in the first message
// breaks the prefix on every request and the cache never hits.
`})}),`
`,t.jsx(n.h3,{id:`2-semantic-caching`,children:`2. Semantic caching`}),`
`,t.jsxs(n.p,{children:[`Cache `,t.jsx(n.strong,{children:`whole responses`}),` keyed by the `,t.jsx(n.strong,{children:`meaning`}),` of the request, not the exact text. Embed the query, look up the nearest cached query in a vector index, and return its answer if similarity exceeds a threshold.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Great for FAQ-like traffic ("how do I reset my password" in a hundred phrasings).`}),`
`,t.jsx(n.li,{children:`Dangerous for personalised or time-sensitive answers. Scope the cache key by tenant, user permissions, language and data version.`}),`
`,t.jsx(n.li,{children:`Threshold tuning trades hit rate against wrong answers. Evaluate with labelled pairs of "same intent" and "different intent" queries.`}),`
`,t.jsxs(n.li,{children:[`Invalidate when the underlying documents change. See `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),` and `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector Databases`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def answer(query, tenant):
    q_vec = embed(query)
    hit = vector_cache.search(q_vec, filter={"tenant": tenant, "kb_version": KB_VERSION}, k=1)
    if hit and hit.score >= 0.93:            # tuned on labelled pairs
        metrics.incr("semantic_cache.hit")
        return hit.payload["answer"]
    resp = llm.generate(build_prompt(query, tenant))
    if is_cacheable(query, resp):            # no PII, not personalised, passed guardrails
        vector_cache.upsert(q_vec, {"answer": resp, "tenant": tenant, "kb_version": KB_VERSION}, ttl=86400)
    return resp
`})}),`
`,t.jsx(n.h3,{id:`3-model-routing-and-cascades`,children:`3. Model routing and cascades`}),`
`,t.jsx(n.p,{children:`Most traffic does not need the biggest model.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),`: a cheap classifier (rules, a small model or an embedding classifier) predicts difficulty or intent and sends each request to the right model up front.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cascade`}),`: try the small model first; if a check fails (low confidence, schema invalid, judge score low, guardrail flags), escalate to a larger model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Specialisation`}),`: route by task type: extraction to a small fine-tuned model, code to a code-strong model, open-ended reasoning to a frontier model.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cascade: try cheap first, escalate only when a check fails
flowchart TB
  IN["Request"] --> RT{"Router: intent and difficulty"}
  RT -->|"simple"| S["Small model"]
  RT -->|"hard"| L["Frontier model"]
  S --> CHK{"Check: schema, confidence, judge"}
  CHK -->|"pass"| OUT["Response"]
  CHK -->|"fail"| L
  L --> OUT
`})}),`
`,t.jsxs(n.p,{children:[`Cascade cost math: if a small model costs 1 unit, the large one 15 units, and 80% of requests pass at the small tier, expected cost is `,t.jsx(n.code,{children:`1 + 0.2 x 15 = 4`}),` units versus 15 for always-large, about 73% cheaper. Escalated requests pay both and wait longer, so cascades suit cases where most traffic is easy and the check is cheap and reliable. Validate quality with `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`evals`}),` on the routed mix, not each model alone.`]}),`
`,t.jsx(n.h3,{id:`4-batch-apis-and-offline-processing`,children:`4. Batch APIs and offline processing`}),`
`,t.jsxs(n.p,{children:[`Anything that does not need an answer in seconds (nightly summaries, classification of a backlog, eval runs, embedding a corpus) should go through `,t.jsx(n.strong,{children:`batch APIs`}),`, which major providers offer at a substantial discount with completion windows measured in hours. Self-hosted, the same idea means running large batches on otherwise idle GPUs at night.`]}),`
`,t.jsx(n.h3,{id:`5-streaming-for-perceived-latency`,children:`5. Streaming for perceived latency`}),`
`,t.jsx(n.p,{children:`Streaming does not make the full answer faster, but users start reading after TTFT instead of after the whole generation. For a 600-token answer at 50 tokens/s, that is the difference between waiting about 12 seconds and seeing text in well under a second. Stream through every hop (server-sent events end to end; disable proxy buffering). For structured outputs, stream partial JSON or show progress steps.`}),`
`,t.jsx(n.h3,{id:`6-generate-less`,children:`6. Generate less`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Ask for `,t.jsx(n.strong,{children:`concise`}),` answers and set `,t.jsx(n.code,{children:`max_tokens`}),` to what the UI can show.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`structured output`}),` (JSON fields, labels, IDs) over prose when a machine consumes it.`]}),`
`,t.jsxs(n.li,{children:[`For reasoning models, choose the `,t.jsx(n.strong,{children:`lowest reasoning effort`}),` that passes evals; hidden reasoning tokens are billed as output.`]}),`
`,t.jsx(n.li,{children:`Avoid asking the model to repeat input ("rewrite the whole document with the fix"); ask for a diff or the changed section.`}),`
`]}),`
`,t.jsx(n.h3,{id:`7-context-trimming-and-summarisation`,children:`7. Context trimming and summarisation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieve less, better`}),`: rerank and keep the top few chunks instead of stuffing 20. See `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rolling summary`}),`: keep the last N turns verbatim and a running summary of older ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool result hygiene`}),`: return only needed fields from tools; a 50 KB JSON blob in history is paid for on every later call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compress schemas`}),`: long tool descriptions are sent every call. Prune unused tools per task.`]}),`
`,t.jsx(n.li,{children:`Watch quality: aggressive trimming causes the model to forget constraints. Evaluate.`}),`
`]}),`
`,t.jsx(n.h3,{id:`8-parallel-calls`,children:`8. Parallel calls`}),`
`,t.jsxs(n.p,{children:[`Independent sub-tasks (classify intent, retrieve, run a guardrail check, fetch user profile) should run `,t.jsx(n.strong,{children:`concurrently`}),`. Map-reduce over long documents (summarise chunks in parallel, then combine) turns one slow sequential pass into many fast ones. Mind rate limits and total cost: parallelism cuts latency, not tokens.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import asyncio

async def handle(query, user):
    intent, docs, profile, safety = await asyncio.gather(
        classify_intent(query),          # small model, ~100 ms
        retrieve(query, user),           # vector search, ~50 ms
        get_profile(user),               # DB, ~10 ms
        input_guardrail(query),          # classifier, ~30 ms
    )
    if not safety.allow:
        return refusal(safety)
    return await generate(query, docs, profile, model=route(intent))
`})}),`
`,t.jsx(n.h3,{id:`9-smaller-fine-tuned-or-distilled-models`,children:`9. Smaller fine-tuned or distilled models`}),`
`,t.jsxs(n.p,{children:[`For a narrow, high-volume task (ticket classification, entity extraction, a fixed output style), a small model `,t.jsx(n.strong,{children:`fine-tuned`}),` or `,t.jsx(n.strong,{children:`distilled`}),` from a large model's outputs can match quality at a fraction of the price and latency. Costs: training data curation, eval infrastructure and ongoing retraining when the task drifts. See `,t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`Fine-tuning`}),`.`]}),`
`,t.jsx(n.h3,{id:`technique-summary`,children:`Technique summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`Saves cost`}),t.jsx(n.th,{children:`Saves latency`}),t.jsx(n.th,{children:`Effort`}),t.jsx(n.th,{children:`Main risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt caching`}),t.jsx(n.td,{children:`High for long stable prefixes`}),t.jsx(n.td,{children:`TTFT`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Prefix churn kills hit rate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic caching`}),t.jsx(n.td,{children:`High for repetitive traffic`}),t.jsx(n.td,{children:`Large on hits`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Wrong or stale answers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Routing and cascades`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Quality drop on misrouted requests`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Batch APIs`}),t.jsx(n.td,{children:`About half on eligible work`}),t.jsx(n.td,{children:`None (slower)`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Only for async work`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Streaming`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Perceived, large`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Harder guardrails on partial output`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shorter outputs`}),t.jsx(n.td,{children:`High, output is pricey`}),t.jsx(n.td,{children:`Large`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Too terse for users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Context trimming`}),t.jsx(n.td,{children:`Medium to high`}),t.jsx(n.td,{children:`TTFT`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Lost context, worse answers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parallel calls`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Large`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Rate limits, wasted work`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fine-tuned small model`}),t.jsx(n.td,{children:`Very high at volume`}),t.jsx(n.td,{children:`Large`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Maintenance, drift`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Self-hosting`}),t.jsx(n.td,{children:`High at steady volume`}),t.jsx(n.td,{children:`Controllable`}),t.jsx(n.td,{children:`Very high`}),t.jsx(n.td,{children:`Idle GPUs, ops burden`})]})]})]}),`
`,t.jsx(l,{title:`One request through a cost-aware LLM gateway`,height:320,nodes:[{id:`app`,label:`Product API`,sub:`tenant acme`,x:8,y:50,kind:`service`},{id:`gw`,label:`LLM gateway`,sub:`budgets + routing`,x:32,y:50,kind:`lb`},{id:`sc`,label:`Semantic cache`,sub:`vector index`,x:58,y:15,kind:`cache`},{id:`small`,label:`Small model`,sub:`cheap tier`,x:84,y:30,kind:`external`},{id:`large`,label:`Frontier model`,sub:`premium tier`,x:84,y:75,kind:`external`},{id:`meter`,label:`Usage store`,sub:`cost ledger`,x:58,y:85,kind:`db`}],steps:[{from:`app`,to:`gw`,label:`chat request, tenant=acme`,detail:`The product sends a request tagged with tenant, feature and user IDs so cost can be attributed.`},{from:`gw`,to:`meter`,label:`check budget`,detail:`The gateway checks the tenant daily token budget and request rate. Acme has used 62 percent of today, so the request proceeds.`},{from:`gw`,to:`sc`,label:`embed + nearest neighbour`,detail:`Semantic cache lookup scoped to tenant and knowledge-base version. Best similarity is 0.81, below the 0.93 threshold, so it is a miss.`},{from:`gw`,to:`gw`,label:`router: simple FAQ intent`,detail:`A lightweight classifier labels the request as a simple product question, so it goes to the small tier first.`},{from:`gw`,to:`small`,label:`cached prefix + question`,tone:`ok`,detail:`The stable system prompt hits the provider prompt cache, so most input tokens are billed at the discounted rate and TTFT is lower.`},{from:`small`,to:`gw`,label:`streamed answer, schema valid`,detail:`The answer passes the schema and a quick confidence check, so no escalation to the frontier model is needed.`},{from:`gw`,to:`app`,label:`stream tokens to user`,tone:`ok`,detail:`Tokens stream to the product as they arrive. Perceived latency is TTFT, not total generation time.`},{from:`gw`,to:`meter`,label:`record tokens + cost`,detail:`Input, cached and output tokens and computed cost are written to the ledger by tenant and feature for dashboards, alerts and billing.`}]}),`
`,t.jsx(n.h2,{id:`budgets-and-quotas-per-tenant`,children:`Budgets and quotas per tenant`}),`
`,t.jsxs(n.p,{children:[`A multi-tenant LLM product needs cost controls in the request path, usually in an `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM gateway`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Attribution`}),`: tag every call with tenant, feature, user and model; aggregate cost in a ledger.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quotas`}),`: tokens per minute (rate limiting) and tokens or dollars per day or month (budgets), per tenant and per plan. See `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate Limiting`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Soft and hard limits`}),`: at 80% alert the customer; at 100% degrade (cheaper model, shorter outputs) or block, depending on the plan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent loop guards`}),`: max steps, max tokens and max wall-clock time per task. Runaway loops are a common source of surprise bills.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-flight estimates`}),`: count input tokens before sending and reject obviously oversized requests.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Budget state for a tenant over a billing period
stateDiagram-v2
  [*] --> Normal
  Normal --> Warning: usage over 80 percent
  Warning --> Degraded: usage over 100 percent on soft plan
  Warning --> Blocked: usage over 100 percent on hard plan
  Degraded --> Normal: new period or top up
  Blocked --> Normal: new period or top up
  Warning --> Normal: new period
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Daily cost per tenant and feature from the usage ledger
SELECT tenant_id,
       feature,
       SUM(input_tokens)  AS input_tokens,
       SUM(cached_tokens) AS cached_tokens,
       SUM(output_tokens) AS output_tokens,
       SUM(cost_usd)      AS cost_usd,
       SUM(cost_usd) / NULLIF(SUM(CASE WHEN success THEN 1 END), 0) AS cost_per_success
FROM llm_usage
WHERE ts >= CURRENT_DATE
GROUP BY tenant_id, feature
ORDER BY cost_usd DESC;
`})}),`
`,t.jsx(n.h2,{id:`self-hosting-break-even-math`,children:`Self-hosting break-even math`}),`
`,t.jsx(n.p,{children:`Self-hosting replaces a per-token price with a per-GPU-hour price. It wins only when GPUs stay busy.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Illustrative numbers. Replace with your own quotes and benchmarks.
gpu_hour      = 2.50          # USD per GPU-hour
gpus          = 4             # one replica of an open-weights model
throughput    = 2500          # sustained output tokens/s for the replica at your latency SLO
utilisation   = 0.50          # average fraction of capacity actually used
ops_overhead  = 1.30          # engineering, monitoring, redundancy, idle standby

hourly_cost   = gpu_hour * gpus * ops_overhead            # $13.00
tokens_hour   = throughput * 3600 * utilisation           # 4.5M output tokens
self_cost_per_m = hourly_cost / (tokens_hour / 1e6)       # ~$2.89 per 1M output tokens

api_cost_per_m = 0.60         # a hosted small model of similar quality, per 1M output tokens
print(round(self_cost_per_m, 2), "vs", api_cost_per_m)
`})}),`
`,t.jsx(n.p,{children:`Lessons from the math:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Utilisation is everything`}),`. At 50% utilisation the GPU cost per token is double what it is at full load. Spiky traffic is expensive to self-host.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compare like with like`}),`: same quality on your evals, same latency SLO, and include input tokens, redundancy (at least two replicas), engineers and on-call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted prices keep falling`}),` for a given quality level, so break-even points move.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-hosting wins`}),` with steady high volume, a small or fine-tuned model, strict data residency, or the need for custom serving (many LoRA adapters, special decoding).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid`}),` is common: self-host the high-volume narrow task, call hosted frontier models for the long tail.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`worked-cost-example`,children:`Worked cost example`}),`
`,t.jsxs(n.p,{children:[`A support assistant handles `,t.jsx(n.strong,{children:`2 million conversations per month`}),`, 4 turns each. Per turn: 2,000-token system prompt and tools, 3,000 tokens of retrieved docs, history averaging 1,500 tokens, 300-token answer. Illustrative frontier prices: $3 per 1M input, $15 per 1M output. Small model: $0.25 input, $1.25 output.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scenario`}),t.jsx(n.th,{children:`Input per turn`}),t.jsx(n.th,{children:`Output per turn`}),t.jsx(n.th,{children:`Monthly cost (8M turns)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Baseline, frontier model, no caching`}),t.jsx(n.td,{children:`6,500`}),t.jsx(n.td,{children:`300`}),t.jsxs(n.td,{children:[`8M x (6,500 x $3 + 300 x $15) / 1M = `,t.jsx(n.strong,{children:`$192,000`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt cache on 2,000-token prefix (90% off cached)`}),t.jsx(n.td,{children:`4,500 full + 2,000 cached`}),t.jsx(n.td,{children:`300`}),t.jsxs(n.td,{children:[`8M x (4,500 x 3 + 2,000 x 0.3 + 300 x 15) / 1M = `,t.jsx(n.strong,{children:`$148,800`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plus rerank to 1,500 doc tokens, summary history 600`}),t.jsx(n.td,{children:`2,100 full + 2,000 cached`}),t.jsx(n.td,{children:`250`}),t.jsxs(n.td,{children:[`8M x (2,100 x 3 + 2,000 x 0.3 + 250 x 15) / 1M = `,t.jsx(n.strong,{children:`$85,200`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plus 15% semantic cache hits`}),t.jsx(n.td,{children:`same, on 85% of turns`}),t.jsx(n.td,{children:`same`}),t.jsxs(n.td,{children:[`about `,t.jsx(n.strong,{children:`$72,400`}),` plus cache infrastructure`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plus routing: 70% of remaining to small model`}),t.jsx(n.td,{children:`mixed`}),t.jsx(n.td,{children:`mixed`}),t.jsxs(n.td,{children:[`roughly `,t.jsx(n.strong,{children:`$26,000`})]})]})]})]}),`
`,t.jsx(n.p,{children:`The arithmetic for the routing row: of the 6.8M turns that miss the semantic cache, 30% (2.04M) go to the frontier model at about $0.0107 per turn, roughly $21,700, and 70% (4.76M) go to the small model at about $0.00089 per turn (same token counts at small-model prices, with the same 90% cache discount), roughly $4,200.`}),`
`,t.jsxs(n.p,{children:[`Takeaways: caching and trimming alone more than halved the bill `,t.jsx(n.strong,{children:`without changing models`}),`; routing delivered the next big step but requires evals proving the small model handles its share. Latency improved too: fewer input tokens and cache hits cut TTFT, and the small model streams faster.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provider prompt caching`}),`: Anthropic, OpenAI and Google all offer discounted cached input tokens for repeated prefixes, aimed at long system prompts, documents and multi-turn agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch endpoints`}),`: OpenAI and Anthropic offer batch APIs at roughly half the price of synchronous calls for jobs that can wait up to about a day.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing research`}),`: projects such as RouteLLM (from LMSYS) studied learned routers that send queries between strong and weak models to cut cost while keeping quality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI gateways`}),`: open-source and commercial gateways (for example LiteLLM, Portkey, Cloudflare AI Gateway) provide caching, routing, fallbacks and per-key budgets.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-aggressive-optimisation`,children:`Advantages and disadvantages of aggressive optimisation`}),`
`,t.jsx(s,{pros:[`Large cost reductions, often without changing the model`,`Lower latency and better user experience`,`Predictable spend with budgets and attribution`,`Headroom to offer cheaper plans or more features`],cons:[`Quality regressions if trimming or routing is not evaluated`,`Semantic caches can serve wrong or stale answers`,`More moving parts: routers, caches, ledgers`,`Self-hosting shifts cost into people and idle hardware`]}),`
`,t.jsx(n.h2,{id:`when-to-optimise-and-when-not`,children:`When to optimise and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimise`}),` when a feature has clear product-market fit and volume, when cost per task threatens margins, or when latency hurts engagement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not optimise yet`}),` in a prototype: use the best model, learn what users need, and build evals first. Cheap but wrong is the most expensive outcome.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never`}),` optimise without measuring quality on the same change.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Instrument first: log input, cached, output and reasoning tokens, model, latency and success per call.`}),`
`,t.jsxs(n.li,{children:[`Track `,t.jsx(n.strong,{children:`cost per successful task`}),`, not just cost per call.`]}),`
`,t.jsx(n.li,{children:`Design prompts for caching: stable prefix first, variable suffix last.`}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.code,{children:`max_tokens`}),`, step limits and timeouts everywhere, especially in agents.`]}),`
`,t.jsx(n.li,{children:`Build routing and cascades on top of a solid eval set and monitor quality per route.`}),`
`,t.jsx(n.li,{children:`Use batch APIs for anything that can wait.`}),`
`,t.jsx(n.li,{children:`Stream responses end to end.`}),`
`,t.jsx(n.li,{children:`Review the top cost drivers weekly by feature and tenant.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Dynamic content at the top of the prompt, so the prompt cache never hits.`}),`
`,t.jsx(n.li,{children:`Re-sending huge tool outputs in every subsequent agent step.`}),`
`,t.jsx(n.li,{children:`Semantic cache without tenant scoping, leaking one customer's answer to another.`}),`
`,t.jsx(n.li,{children:`Comparing self-hosted GPU cost at 100% utilisation against API prices.`}),`
`,t.jsx(n.li,{children:`Counting characters instead of tokens, or ignoring hidden reasoning tokens.`}),`
`,t.jsx(n.li,{children:`Downgrading models to save money with no eval, then losing users.`}),`
`,t.jsx(n.li,{children:`No per-tenant limits, so one integration bug produces a five-figure bill.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Longer-lived and cheaper prompt caches`}),` are expanding, making large static contexts (manuals, codebases) economical across many calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning effort controls`}),` let you trade answer quality for hidden reasoning tokens per request, which has become a major cost lever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Falling price per unit of quality`}),`: smaller models keep closing the gap on many tasks, which keeps strengthening the case for routing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateway-native cost controls`}),`: budgets, routing, caching and fallbacks are standard features of AI gateways rather than custom code.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Prompt caching`,tagline:`Reuse computation`,points:[`Exact prefix match`,`Still runs the model on the new part`,`Always correct, no stale answers`,`Cuts input cost and TTFT`]},{title:`Semantic caching`,tagline:`Reuse answers`,points:[`Similar meaning match`,`Skips the model entirely on a hit`,`Can be wrong or stale`,`Cuts all cost and latency on hits`]},{title:`Model routing`,tagline:`Right-size the model`,points:[`Every request still runs a model`,`Cheaper model for easy traffic`,`Needs evals per route`,`Cuts cost, often latency too`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Running an LLM product is like running a `,t.jsx(n.strong,{children:`taxi company`}),` that charges by distance. Prompt caching is keeping the engine warm between trips. Semantic caching is noticing ten people going to the same airport and handing them a printed map. Routing is sending a scooter for short trips and a limo only when asked. Batch APIs are the cheap overnight shuttle. Budgets are the fuel card limit per customer, so nobody drives the fleet across the country by accident.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How would you cut the LLM bill of a RAG chatbot by half without changing the model?`,children:t.jsx(n.p,{children:`Instrument token usage by component first. Then: restructure prompts so the system prompt and tool definitions form a stable prefix and enable prompt caching; rerank retrieval and send fewer, better chunks; replace long history with recent turns plus a rolling summary; cap output length and ask for concise answers; add a tenant-scoped semantic cache for FAQ-style queries; and move offline work like summaries and evals to batch APIs. Measure answer quality on an eval set after every change.`})}),`
`,t.jsx(c,{q:`Explain the difference between prompt caching and semantic caching.`,children:t.jsx(n.p,{children:`Prompt caching reuses the model's computed state for an exact token prefix, so the model still runs on the new tokens and the answer is always freshly generated. It cuts input cost and TTFT with no correctness risk. Semantic caching reuses an entire previous answer when a new query is similar in meaning, skipping the model completely. It saves more on hits but can return wrong, stale or cross-tenant answers, so it needs scoping, thresholds and invalidation.`})}),`
`,t.jsx(c,{q:`How would you design a model cascade, and when does it backfire?`,children:t.jsx(n.p,{children:`Route every request to a small model first, then run a cheap check: schema validation, confidence, a small judge or guardrail. Escalate to a larger model on failure. Expected cost is small cost plus escalation rate times large cost. It backfires when the escalation rate is high, because those requests pay for both models and wait longer, or when the check is unreliable, letting bad small-model answers through. Validate with evals on the real traffic mix and monitor escalation rates.`})}),`
`,t.jsx(c,{q:`Streaming does not reduce total generation time. Why use it?`,children:t.jsx(n.p,{children:`Perceived latency is what users feel. Without streaming the user waits for the full answer; with streaming they wait only for the first token and then read while the rest is generated, since reading speed is slower than generation. It also lets users cancel early, saving output tokens, and enables voice agents to start speaking. You must stream through every hop and handle guardrails on partial output, for example by buffering a short window.`})}),`
`,t.jsx(c,{q:`How do you decide whether to self-host a model?`,children:t.jsx(n.p,{children:`Compute cost per million tokens for self-hosting as GPU cost per hour times overhead divided by tokens per hour at realistic utilisation and your latency SLO, and compare with hosted prices for a model of equal quality on your evals. Include redundancy, engineering and on-call. Self-hosting tends to win with steady high volume, small or fine-tuned models, data residency needs or custom serving requirements. Hosted wins for spiky or low volume and when frontier quality is needed.`})}),`
`,t.jsx(c,{q:`How do you enforce per-tenant budgets in a multi-tenant LLM product?`,children:t.jsx(n.p,{children:`Put an LLM gateway in the request path. Tag each call with tenant, feature and user, estimate tokens before the call and record actual usage after. Enforce rate limits on tokens per minute and budgets per day or month in a fast store such as Redis, with a durable ledger for billing. Define soft limits that alert and degrade to cheaper models, and hard limits that block. Add agent-specific guards: max steps, max tokens and timeouts per task.`})}),`
`,t.jsx(c,{q:`Where does latency come from in an LLM request and how do you reduce each part?`,children:t.jsx(n.p,{children:`Network and gateway overhead, queueing, prefill (proportional to input tokens and reduced by prompt caching and shorter context), and decode (output tokens times time per token, reduced by shorter outputs, smaller models or speculative decoding). Around the model: retrieval, tool calls and guardrails, which should run in parallel. Agents add sequential calls, so reduce steps, parallelise independent ones and use fast models for simple steps. Stream to cut perceived latency.`})}),`
`,t.jsx(c,{q:`A team reports their agent costs ten times the forecast. How do you investigate?`,children:t.jsx(n.p,{children:`Pull per-call logs grouped by task: number of steps, input and output tokens per step, model used and cached tokens. Typical causes: history and tool outputs re-sent and growing at every step, a loop that retries without a step limit, a prompt cache that never hits because of dynamic content at the top, hidden reasoning tokens at high effort, or a frontier model used for trivial steps. Fix with step limits, trimming tool output, cache-friendly prompts, routing and budget alerts.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Cost is `,t.jsx(n.strong,{children:`tokens x price`}),`, latency is `,t.jsx(n.strong,{children:`TTFT + output tokens x TPOT`}),`. Win by sending fewer tokens (trim, rerank, summarise), caching prefixes and answers, generating less, routing easy work to cheaper models, batching what can wait and streaming what cannot. Measure `,t.jsx(n.strong,{children:`cost per successful task`}),`, enforce `,t.jsx(n.strong,{children:`per-tenant budgets`}),` in a gateway, and only self-host when steady utilisation makes the math work.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};