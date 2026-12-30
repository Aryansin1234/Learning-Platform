import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Prompt & Context Caching Deep Dive`,summary:`How prompt caching really works and how to engineer for it at scale: prefix matching, breakpoints, minimum lengths, TTLs and write vs read pricing, cache-friendly prompt layout, vLLM and SGLang prefix caching, KV offload tiers, cache-aware load balancing, hit-rate measurement, semantic and tool-result caching for agents, invalidation and multi-tenant safety, with a worked savings model.`,level:`Advanced`,tags:[`prompt caching`,`prefix caching`,`KV cache`,`vLLM`,`SGLang`,`RadixAttention`,`session affinity`,`semantic cache`,`tool cache`,`multi-tenant`,`agents`],order:17};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Prompt caching stores the `,t.jsx(n.strong,{children:`KV cache of a prompt prefix`}),` so a later request that starts with the `,t.jsx(n.strong,{children:`exact same tokens`}),` skips that prefill. Providers price cached reads at a deep discount and may charge a premium to write. The hit rate is decided by `,t.jsx(n.strong,{children:`you`}),`: layout (static first, volatile last, byte-stable tools, no timestamps up top), `,t.jsx(n.strong,{children:`traffic shape`}),` (reuse within the TTL) and, when self-hosting, `,t.jsx(n.strong,{children:`routing`}),` (send a prefix to the replica that already holds it). On agent loops a good layout turns most input tokens into cache reads, commonly cutting input cost by well over half. Above the KV layer sit `,t.jsx(n.strong,{children:`tool-result`}),`, `,t.jsx(n.strong,{children:`exact`}),` and `,t.jsx(n.strong,{children:`semantic`}),` caches, each with its own correctness and `,t.jsx(n.strong,{children:`tenant isolation`}),` risks.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefill`}),`: the forward pass over all input tokens that produces the `,t.jsx(n.strong,{children:`KV cache`}),`, the per-layer key and value tensors the model attends to while decoding. Prefill cost grows with input length.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix cache / prompt cache`}),`: a store of KV blocks indexed by the token sequence that produced them. Because attention is causal, the KV for token `,t.jsx(n.code,{children:`i`}),` depends only on tokens `,t.jsx(n.code,{children:`0..i`}),`, so any request sharing a prefix can reuse it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache write`}),`: computing and storing KV for a new prefix. `,t.jsx(n.strong,{children:`Cache read`}),` (hit): reusing stored KV.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Breakpoint`}),`: an explicit marker in the request saying "cache up to here", used by some providers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL`}),`: how long an unused cache entry survives before eviction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hit rate`}),`: cached input tokens divided by total input tokens. The metric that matters, measured in tokens, not requests.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The basics are introduced in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),` and the engine mechanics of the KV cache and PagedAttention in `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),`. This page is about engineering for hit rate at fleet scale.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents re-send the same prefix constantly`}),`. Every step of every run repeats the system prompt and tool schemas, and each step repeats the previous step's whole transcript. Without caching you pay full price for the same tokens dozens of times per run. See `,t.jsx(n.a,{href:`#/agentic-ai/token-optimization`,children:`Token Optimization for Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It is the cheapest lever with no quality risk`}),`. Unlike trimming or routing, a cache hit produces the same distribution of outputs as a miss.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It cuts time to first token`}),`. Skipping prefill of a 20,000-token prefix can save a large fraction of TTFT on long-context requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It frees GPU capacity`}),`. Self-hosted, every cached prefill token is compute you do not spend, raising throughput per GPU.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`Exact prefix`,label:`Match rule: one differing token invalidates everything after it`},{value:`About 1k tokens`,label:`Order of magnitude of minimum cacheable prefix on hosted APIs`},{value:`Minutes`,label:`Typical default TTL of hosted caches, with longer paid options on some`},{value:`Large discount`,label:`Cached reads cost a small fraction of base input price`},{value:`~320 KB`,label:`KV per token for a 70B-class model with 80 layers and 8 KV heads at 16-bit`}]}),`
`,t.jsx(n.p,{children:`Exact minimums, TTLs and prices differ by provider and model and change often. Check the current documentation; the engineering principles below do not depend on them.`}),`
`,t.jsx(n.h2,{id:`how-provider-prompt-caching-works`,children:`How provider prompt caching works`}),`
`,t.jsx(n.h3,{id:`prefix-matching`,children:`Prefix matching`}),`
`,t.jsxs(n.p,{children:[`The cache key is effectively the `,t.jsx(n.strong,{children:`token sequence`}),` (plus model and other parameters that affect computation). Lookups find the `,t.jsx(n.strong,{children:`longest cached prefix`}),` of the new request. Everything up to the first differing token can be reused; everything after is recomputed.`]}),`
`,t.jsxs(n.p,{children:[`Most providers process request parts in a fixed order, commonly `,t.jsx(n.strong,{children:`tools, then system, then messages`}),`. Changing a tool definition therefore invalidates the system prompt and all messages after it, even if they are identical.`]}),`
`,t.jsx(n.h3,{id:`automatic-vs-explicit-caching`,children:`Automatic vs explicit caching`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Style`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Pros`}),t.jsx(n.th,{children:`Cons`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Automatic`}),t.jsx(n.td,{children:`Provider caches prompts above a minimum length, matching in fixed-size token increments`}),t.jsx(n.td,{children:`Zero code changes`}),t.jsx(n.td,{children:`Less control over what is cached and when`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Explicit breakpoints`}),t.jsxs(n.td,{children:[`You mark positions, for example with a `,t.jsx(n.code,{children:`cache_control`}),` field on content blocks; the provider caches up to each marker`]}),t.jsx(n.td,{children:`Precise control, multiple layers`}),t.jsx(n.td,{children:`Must manage markers, limited count per request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Explicit cache objects`}),t.jsx(n.td,{children:`You create a named cache of content with a TTL and reference it by ID`}),t.jsx(n.td,{children:`Long-lived large contexts`}),t.jsx(n.td,{children:`Storage charged per unit time, lifecycle management`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Provider examples, described generically: OpenAI applies caching automatically to sufficiently long prompts and reports cached tokens in usage; Anthropic uses explicit `,t.jsx(n.code,{children:`cache_control`}),` breakpoints on content blocks with a short default TTL and a longer option; Google Gemini offers both implicit caching and explicit context caches with configurable TTL.`]}),`
`,t.jsx(n.h3,{id:`pricing-shape`,children:`Pricing shape`}),`
`,t.jsxs(n.p,{children:[`Described generically, with multipliers relative to the base input price `,t.jsx(n.code,{children:`p`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uncached input`}),`: `,t.jsx(n.code,{children:`p`}),` per token.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache write`}),`: `,t.jsx(n.code,{children:`w x p`}),`, where `,t.jsx(n.code,{children:`w`}),` is 1 (no premium) on some providers and above 1 on others, sometimes higher for longer TTLs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache read`}),`: `,t.jsx(n.code,{children:`r x p`}),`, where `,t.jsx(n.code,{children:`r`}),` is a small fraction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explicit cache storage`}),` (where offered): a charge per token per hour.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Break-even for a write premium: caching a prefix pays off when the expected number of reads `,t.jsx(n.code,{children:`R`}),` satisfies `,t.jsx(n.code,{children:`R x (1 - r) x p`}),` greater than `,t.jsx(n.code,{children:`(w - 1) x p`}),`, that is `,t.jsx(n.code,{children:`R`}),` greater than `,t.jsx(n.code,{children:`(w - 1) / (1 - r)`}),`. With `,t.jsx(n.code,{children:`w = 1.25`}),` and `,t.jsx(n.code,{children:`r = 0.1`}),`, that is 0.28: `,t.jsx(n.strong,{children:`a single reuse pays for the write`}),`. Caching only loses when prefixes are written and never read before they expire.`]}),`
`,t.jsx(n.h3,{id:`ttl-and-refresh`,children:`TTL and refresh`}),`
`,t.jsxs(n.p,{children:[`Entries expire after a period of `,t.jsx(n.strong,{children:`inactivity`}),`; a hit typically refreshes the TTL. For agents this has a sharp consequence: if a step waits on a slow tool, a human approval or a queue for longer than the TTL, the next step pays a full write again. Long-pause workflows either choose a longer-TTL option, accept the miss, or send a cheap keep-alive request when the economics justify it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of one cached prefix
stateDiagram-v2
  [*] --> Absent
  Absent --> Hot: first request writes KV
  Hot --> Hot: read within TTL refreshes
  Hot --> Absent: idle past TTL
  Hot --> Absent: evicted under memory pressure
  Hot --> Stale: prompt or model version changes
  Stale --> Absent: never matched again
`})}),`
`,t.jsx(n.h3,{id:`explicit-breakpoints-in-practice`,children:`Explicit breakpoints in practice`}),`
`,t.jsx(n.p,{children:`With explicit breakpoints, put markers at the boundaries between layers that change at different rates:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`resp = client.messages.create(
    model=MODEL,
    max_tokens=800,
    tools=TOOLS_SORTED_BY_NAME,                        # layer 1: stable per deployment
    system=[
        {"type": "text", "text": POLICY_AND_PERSONA},
        {"type": "text", "text": PRODUCT_MANUAL_V12,
         "cache_control": {"type": "ephemeral"}},     # breakpoint A: tools + system
    ],
    messages=[
        *compacted_history[:-1],
        {**compacted_history[-1],
         "content": [{"type": "text", "text": compacted_history[-1]["text"],
                      "cache_control": {"type": "ephemeral"}}]},  # breakpoint B: moving
        {"role": "user", "content": new_observation},
    ],
)
u = resp.usage
log(cache_read=u.cache_read_input_tokens,
    cache_write=u.cache_creation_input_tokens,
    uncached=u.input_tokens)
`})}),`
`,t.jsxs(n.p,{children:[`Breakpoint A gives a `,t.jsx(n.strong,{children:`shared`}),` prefix across all runs and users of the deployment. Breakpoint B is a `,t.jsx(n.strong,{children:`moving`}),` breakpoint at the end of history, so each agent step reads everything up to the previous step and writes only the new increment.`]}),`
`,t.jsx(n.h2,{id:`cache-friendly-prompt-layout`,children:`Cache-friendly prompt layout`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Order context from most stable to most volatile
flowchart TB
  subgraph G["Global, shared by all tenants"]
    A["Tool schemas, sorted"]
    B["System policy and persona"]
    C["Few-shot examples"]
  end
  subgraph T["Per tenant or per document"]
    D["Tenant config and glossary"]
    E["Long reference document"]
  end
  subgraph S["Per session, append-only"]
    F["Compacted history"]
    H["Recent turns and tool results"]
  end
  subgraph V["Volatile, last"]
    I["Current time, user name, request id"]
    J["New message"]
  end
  G --> T --> S --> V
`})}),`
`,t.jsx(n.p,{children:`Rules, each of which you can test with a byte diff of two consecutive requests:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static first, volatile last`}),`. Anything that differs per request goes at the very end.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No timestamps, request IDs, random nonces or user names at the top`}),`. If the model needs the date, put it in the final message, rounded to the day if that is enough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Byte-stable tools`}),`: sort definitions by name, serialise JSON deterministically (sorted keys, fixed whitespace), and do not add or remove tools mid-run.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable rendering`}),`: templates must not iterate over unordered maps, include build hashes or reformat whitespace.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Append-only history`}),`: never edit earlier turns in place; compact rarely and in bulk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Layer by sharing scope`}),`: global, then tenant, then session, then request. Each layer boundary is a natural breakpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version prompt changes deliberately`}),`: every edit to the global prefix is a fleet-wide cold start.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// Detect accidental prefix churn in CI and in production sampling
function firstDivergence(a: string, b: string): number {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) return i;
  return n;
}

const r1 = render(sampleRunStep1);
const r2 = render(sampleRunStep2);
const at = firstDivergence(r1, r2);
if (at < STATIC_PREFIX_CHARS) {
  throw new Error(\`prefix churn at char \${at}: \${JSON.stringify(r1.slice(at - 40, at + 40))}\`);
}
`})}),`
`,t.jsx(n.h2,{id:`self-hosted-prefix-caching`,children:`Self-hosted prefix caching`}),`
`,t.jsx(n.h3,{id:`vllm-automatic-prefix-caching`,children:`vLLM automatic prefix caching`}),`
`,t.jsxs(n.p,{children:[`vLLM stores KV in fixed-size `,t.jsx(n.strong,{children:`blocks`}),` (PagedAttention). With automatic prefix caching, each full block gets a hash computed from its tokens `,t.jsx(n.strong,{children:`and the hash of the previous block`}),`, so a block hash identifies the entire prefix up to that block. A new request walks its blocks, looks up each hash and reuses matches until the first miss. Cached blocks with no active users stay in GPU memory and are evicted least-recently-used when space is needed. It is enabled by a flag in older versions and on by default in recent ones.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`vllm serve meta-llama/Llama-3.1-70B-Instruct \\
  --tensor-parallel-size 4 \\
  --enable-prefix-caching \\
  --max-model-len 65536 \\
  --gpu-memory-utilization 0.92
`})}),`
`,t.jsxs(n.p,{children:[`Consequences: matching is at `,t.jsx(n.strong,{children:`block granularity`}),` (a partial trailing block is recomputed), and anything that shifts token boundaries early in the prompt (different chat template, a changed special token) breaks every block after it.`]}),`
`,t.jsx(n.h3,{id:`sglang-radixattention`,children:`SGLang RadixAttention`}),`
`,t.jsxs(n.p,{children:[`SGLang keeps cached prefixes in a `,t.jsx(n.strong,{children:`radix tree`}),` keyed by token sequences. Shared prefixes are shared nodes; divergent continuations are branches. Eviction is LRU over leaves, and the scheduler can prioritise requests that share long cached prefixes (cache-aware scheduling) to increase reuse. The tree structure suits agents and tree-search workloads where many branches fork from one long context.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Radix tree of cached prefixes across agent runs
flowchart LR
  ROOT["System prompt and tools"] --> T1["Tenant A config"]
  ROOT --> T2["Tenant B config"]
  T1 --> R1["Run 17 history"]
  T1 --> R2["Run 42 history"]
  R1 --> S1["Step 5"]
  R1 --> S2["Step 5 retry branch"]
  T2 --> R3["Run 9 history"]
`})}),`
`,t.jsx(n.h3,{id:`kv-memory-math-and-offload-tiers`,children:`KV memory math and offload tiers`}),`
`,t.jsxs(n.p,{children:[`KV size per token is `,t.jsx(n.code,{children:`2 x layers x kv_heads x head_dim x bytes`}),`. For a 70B-class model with 80 layers, 8 KV heads (grouped-query attention) and head dimension 128 at 16-bit: `,t.jsx(n.code,{children:`2 x 80 x 8 x 128 x 2 = 327,680`}),` bytes, about `,t.jsx(n.strong,{children:`320 KB per token`}),`. A 20,000-token agent prefix is about `,t.jsx(n.strong,{children:`6.5 GB`}),` of KV. An 8-GPU node with 80 GB per GPU, after weights, may hold KV for only a few hundred thousand tokens in total. GPU memory alone cannot hold the working set of a large agent fleet.`]}),`
`,t.jsxs(n.p,{children:[`Hence `,t.jsx(n.strong,{children:`tiered KV storage`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tier`}),t.jsx(n.th,{children:`Typical capacity`}),t.jsx(n.th,{children:`Reload cost`}),t.jsx(n.th,{children:`Use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GPU HBM`}),t.jsx(n.td,{children:`Tens of GB per GPU`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Active requests and hottest prefixes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CPU DRAM`}),t.jsx(n.td,{children:`Hundreds of GB to TB per node`}),t.jsx(n.td,{children:`PCIe transfer`}),t.jsx(n.td,{children:`Warm prefixes, paused agent sessions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Local NVMe`}),t.jsx(n.td,{children:`TBs`}),t.jsx(n.td,{children:`Slower transfer`}),t.jsx(n.td,{children:`Long-tail prefixes, long pauses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Remote or shared store`}),t.jsx(n.td,{children:`Cluster-wide`}),t.jsx(n.td,{children:`Network transfer`}),t.jsx(n.td,{children:`Sharing KV across replicas`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Reloading KV beats recomputing it when transfer time is below prefill time, which is often true for long prefixes on large models. Open-source projects in this space include `,t.jsx(n.strong,{children:`LMCache`}),` (KV offload and sharing for vLLM), vLLM's KV connector interfaces, `,t.jsx(n.strong,{children:`NVIDIA Dynamo`}),` (disaggregated serving with KV-aware routing and tiered KV management) and `,t.jsx(n.strong,{children:`Mooncake`}),` (a KV-cache-centric serving architecture published by the Kimi team). These move fast; evaluate current versions.`]}),`
`,t.jsx(n.h3,{id:`cache-aware-load-balancing-and-session-affinity`,children:`Cache-aware load balancing and session affinity`}),`
`,t.jsx(n.p,{children:`With N replicas and random load balancing, a prefix is hot on only one replica, so the hit rate for session-specific prefixes is roughly 1 in N. Fixes, from simple to sophisticated:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session affinity`}),`: hash the run or session ID to a replica so all steps of one agent run land together. Use `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hashing`}),` with `,t.jsx(n.strong,{children:`bounded loads`}),` so a hot tenant cannot overload one replica.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix-hash routing`}),`: hash the first K tokens (or the shared-layer prefix) to pick a replica, so runs that share a system prompt share a replica set.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache-aware routing`}),`: the router tracks an approximate radix tree of what each replica holds and scores replicas by `,t.jsx(n.code,{children:`matched_prefix_length`}),` minus a load penalty. Examples include SGLang's router, llm-d's scheduler and the Kubernetes Gateway API Inference Extension, which add prefix-cache-aware endpoint picking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted APIs`}),`: some providers accept a cache or routing key hint so requests with the same key are routed to the same cache; otherwise keep the prefix identical and request rate steady.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def pick_replica(req, replicas, alpha=0.5):
    """Score = cached prefix fraction minus load penalty. Approximate trees updated from replica events."""
    best, best_score = None, float("-inf")
    for r in replicas:
        matched = r.approx_tree.longest_prefix(req.token_ids)
        hit_frac = matched / len(req.token_ids)
        load = r.running_tokens / r.capacity_tokens
        score = hit_frac - alpha * load
        if load < 0.95 and score > best_score:
            best, best_score = r, score
    return best or min(replicas, key=lambda r: r.running_tokens)
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`alpha`}),` trades hit rate against load balance. Too high and you lose cache locality; too low and hot prefixes create hotspots, the same problem as `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`hotspot keys`}),`.`]}),`
`,t.jsx(l,{title:`Agent step 6 on a cache-aware self-hosted fleet`,height:380,nodes:[{id:`agent`,label:`Agent worker`,sub:`run r-42, step 6`,x:8,y:50,kind:`worker`},{id:`gw`,label:`LLM gateway`,sub:`prefix-aware router`,x:30,y:50,kind:`lb`},{id:`r1`,label:`Replica 1`,sub:`holds r-42 prefix`,x:58,y:18,kind:`service`},{id:`r2`,label:`Replica 2`,sub:`cold for r-42`,x:58,y:82,kind:`service`},{id:`cpu`,label:`CPU KV tier`,sub:`offloaded blocks`,x:86,y:18,kind:`cache`},{id:`m`,label:`Metrics`,sub:`hit rate per layer`,x:86,y:82,kind:`db`}],steps:[{from:`agent`,to:`gw`,label:`31k tokens, run r-42`,detail:`Step 6 sends the stable 12k global prefix, 18k of history from steps 1 to 5 and 1k of new observation.`},{from:`gw`,to:`gw`,label:`score replicas`,detail:`Replica 1 matches 30k tokens of prefix at 70 percent load. Replica 2 matches only the 12k global prefix at 40 percent load. Replica 1 wins on score.`},{from:`gw`,to:`r1`,label:`route with session affinity`,tone:`ok`,detail:`Routing keeps the run on the replica that already holds its blocks.`},{from:`r1`,to:`cpu`,label:`reload 6k tokens of blocks`,detail:`Part of the history was offloaded to CPU memory during a slow tool call. Reloading it over PCIe is faster than recomputing the prefill.`},{from:`r1`,to:`r1`,label:`prefill only 1k new tokens`,tone:`ok`,detail:`Of 31k input tokens, 30k are reused. TTFT is close to a short prompt.`},{from:`r1`,to:`agent`,label:`stream next action`,detail:`The new action and its tokens extend the cached prefix for step 7.`},{from:`r1`,to:`m`,label:`emit cached vs computed tokens`,detail:`Per-request counters feed hit rate dashboards sliced by layer: global, tenant and session.`}]}),`
`,t.jsx(n.h2,{id:`measuring-hit-rate-and-savings`,children:`Measuring hit rate and savings`}),`
`,t.jsxs(n.p,{children:[`Hosted APIs report cached tokens in the usage object (for example `,t.jsx(n.code,{children:`cached_tokens`}),` within prompt token details on OpenAI, or `,t.jsx(n.code,{children:`cache_read_input_tokens`}),` and `,t.jsx(n.code,{children:`cache_creation_input_tokens`}),` on Anthropic). Self-hosted engines expose prefix cache hit metrics. Log them per call with intent, model and prompt version, then compute:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token hit rate`}),` = cached tokens / input tokens. The headline metric.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write ratio`}),` = written tokens / input tokens. High write ratio with low hit rate means prefixes are churning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Effective input price`}),` = `,t.jsx(n.code,{children:`(uncached x 1 + written x w + read x r) / input`}),` times `,t.jsx(n.code,{children:`p`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hit rate by layer`}),`: global prefix should be near 100 percent; session prefixes depend on affinity and TTL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTFT split by hit vs miss`}),`: proves the latency win.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`SELECT prompt_version,
       SUM(cache_read_tokens)::float / NULLIF(SUM(input_tokens_total), 0)    AS hit_rate,
       SUM(cache_write_tokens)::float / NULLIF(SUM(input_tokens_total), 0)   AS write_ratio,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY ttft_ms)
         FILTER (WHERE cache_read_tokens > 0)                                 AS ttft_p50_hit,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY ttft_ms)
         FILTER (WHERE cache_read_tokens = 0)                                 AS ttft_p50_miss
FROM llm_calls
WHERE ts >= now() - interval '1 day'
GROUP BY prompt_version;
`})}),`
`,t.jsxs(n.p,{children:[`Alert on a `,t.jsx(n.strong,{children:`drop in hit rate`}),`, not just a rise in cost: it is the earliest signal that someone put a timestamp at the top of the prompt.`]}),`
`,t.jsx(n.h2,{id:`worked-savings-example`,children:`Worked savings example`}),`
`,t.jsxs(n.p,{children:[`An agent platform runs `,t.jsx(n.strong,{children:`1 million agent runs per day`}),`. Each run has 25 steps. The static prefix (system prompt plus tools) is 12,000 tokens, and each step appends 1,500 tokens. Pricing is expressed as multipliers of base input price `,t.jsx(n.code,{children:`p`}),`; to make dollars concrete we assume `,t.jsx(n.code,{children:`p = $3 per 1M`}),`, write multiplier `,t.jsx(n.code,{children:`w = 1.25`}),` and read multiplier `,t.jsx(n.code,{children:`r = 0.1`}),`. These are illustrative assumptions.`]}),`
`,t.jsxs(n.p,{children:[`Step `,t.jsx(n.code,{children:`k`}),` sends `,t.jsx(n.code,{children:`12,000 + 1,500 x (k - 1)`}),` tokens. Over 25 steps: `,t.jsx(n.code,{children:`25 x 12,000 + 1,500 x 300 = 750,000`}),` input tokens per run.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`No caching`}),`: 750,000 x `,t.jsx(n.code,{children:`p`}),` = `,t.jsx(n.strong,{children:`$2.25 per run`}),`, $2.25M per day.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ideal caching`}),` with a moving breakpoint: step 1 writes 12,000 tokens; every later step reads the previous step's full input and writes only its new 1,500. Reads total `,t.jsx(n.code,{children:`24 x 12,000 + 1,500 x (0 + 1 + ... + 23) = 288,000 + 414,000 = 702,000`}),`. Writes total `,t.jsx(n.code,{children:`12,000 + 24 x 1,500 = 48,000`}),`. Cost in `,t.jsx(n.code,{children:`p`}),` units: `,t.jsx(n.code,{children:`48,000 x 1.25 + 702,000 x 0.1 = 60,000 + 70,200 = 130,200`}),`. That is `,t.jsx(n.strong,{children:`$0.39 per run, an 83 percent saving`}),`.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Realistic caching`}),`: in practice the global prefix is shared across runs and is almost always hot, so step 1 usually reads it, but some steps miss because of TTL expiry during slow tools or replica changes. Suppose 10 percent of steps miss their session prefix and must re-write it.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scenario`}),t.jsx(n.th,{children:`Effective input units per run`}),t.jsx(n.th,{children:`Cost per run`}),t.jsx(n.th,{children:`Daily cost at 1M runs`}),t.jsx(n.th,{children:`Saving`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No caching`}),t.jsx(n.td,{children:`750,000`}),t.jsx(n.td,{children:`$2.25`}),t.jsx(n.td,{children:`$2.25M`}),t.jsx(n.td,{children:`0%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ideal, moving breakpoint`}),t.jsx(n.td,{children:`130,200`}),t.jsx(n.td,{children:`$0.39`}),t.jsx(n.td,{children:`$391K`}),t.jsx(n.td,{children:`83%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Global prefix shared, ideal session`}),t.jsx(n.td,{children:`about 116,400`}),t.jsx(n.td,{children:`$0.35`}),t.jsx(n.td,{children:`$349K`}),t.jsx(n.td,{children:`84%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plus 10% session misses`}),t.jsx(n.td,{children:`about 164,000`}),t.jsx(n.td,{children:`$0.49`}),t.jsx(n.td,{children:`$492K`}),t.jsx(n.td,{children:`78%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Static prefix only, no moving breakpoint`}),t.jsx(n.td,{children:`about 480,000`}),t.jsx(n.td,{children:`$1.44`}),t.jsx(n.td,{children:`$1.44M`}),t.jsx(n.td,{children:`36%`})]})]})]}),`
`,t.jsx(n.p,{children:`How the last three rows are computed:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared global prefix`}),`: step 1 reads the 12,000-token prefix (1,200 units) instead of writing it (15,000 units): `,t.jsx(n.code,{children:`130,200 - 15,000 + 1,200 = 116,400`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`10 percent session misses`}),`: 2.4 of the 24 later steps miss. On a miss at step `,t.jsx(n.code,{children:`k`}),` the global prefix still hits, but the `,t.jsx(n.code,{children:`1,500 x (k - 2)`}),` history tokens that would have been read at 0.1 are re-written at 1.25, costing 1.15 extra units per token. The average missed step carries about 17,250 such tokens, so each miss costs about 19,800 extra units, and 2.4 misses add about 47,600: total about 164,000.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static prefix only`}),`: the 12,000 global tokens are read on every step (`,t.jsx(n.code,{children:`25 x 1,200 = 30,000`}),` units) but all history is uncached (`,t.jsx(n.code,{children:`1,500 x 300 = 450,000`}),` units): total 480,000.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Lessons: caching the system prompt alone saves about a third, while the `,t.jsx(n.strong,{children:`moving breakpoint on history`}),` more than doubles the saving, because history is the quadratic term; and `,t.jsx(n.strong,{children:`session misses`}),` are the main gap between ideal and real, which is why affinity and TTL management matter. Latency improves alongside: by the last steps, 97 percent of input is a cache read and TTFT approaches that of a short prompt.`]}),`
`,t.jsx(n.h2,{id:`beyond-the-kv-cache-application-caches-for-agents`,children:`Beyond the KV cache: application caches for agents`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Cache`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Hit returns`}),t.jsx(n.th,{children:`Correctness risk`}),t.jsx(n.th,{children:`Best for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt prefix cache`}),t.jsx(n.td,{children:`Exact token prefix`}),t.jsx(n.td,{children:`Reused KV, model still runs`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Every agent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exact response cache`}),t.jsx(n.td,{children:`Hash of model, params, full messages`}),t.jsx(n.td,{children:`Stored response`}),t.jsx(n.td,{children:`Stale if world changed`}),t.jsx(n.td,{children:`Deterministic calls, evals, retries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic response cache`}),t.jsx(n.td,{children:`Embedding similarity over a threshold`}),t.jsx(n.td,{children:`Stored answer`}),t.jsx(n.td,{children:`Wrong answer for a subtly different request`}),t.jsx(n.td,{children:`FAQ-style, non-personalised`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool result cache`}),t.jsx(n.td,{children:`Tool, normalised args, tenant, auth scope, data version`}),t.jsx(n.td,{children:`Stored tool output`}),t.jsx(n.td,{children:`Stale data`}),t.jsx(n.td,{children:`Read-only lookups repeated across steps and runs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plan cache`}),t.jsx(n.td,{children:`Intent plus task shape features`}),t.jsx(n.td,{children:`Plan template`}),t.jsx(n.td,{children:`Plan mismatched to edge case`}),t.jsx(n.td,{children:`High-volume recurring tasks`})]})]})]}),`
`,t.jsxs(n.p,{children:[`For agents the `,t.jsx(n.strong,{children:`tool result cache`}),` is usually the second-biggest win after prefix caching: the same customer, order, file or search is fetched many times within a run and across concurrent runs. Rules:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Only `,t.jsx(n.strong,{children:`read-only, idempotent`}),` tools. Never cache side effects.`]}),`
`,t.jsxs(n.li,{children:[`Include `,t.jsx(n.strong,{children:`tenant and authorisation scope`}),` in the key, so a user never sees data they could not fetch.`]}),`
`,t.jsxs(n.li,{children:[`TTL `,t.jsx(n.strong,{children:`per tool`}),` from its freshness need: seconds for inventory, hours for policies, run-scoped for anything the agent itself may modify.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Invalidate on write`}),`: when the agent calls `,t.jsx(n.code,{children:`update_order`}),`, evict `,t.jsx(n.code,{children:`get_order`}),` for that order.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Semantic caching is riskier for agents than for chat because agent answers depend on state ("cancel my order" with different orders). Restrict it to allow-listed intents and non-personalised content.`}),`
`,t.jsx(n.h2,{id:`invalidation`,children:`Invalidation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt or tool change`}),`: changing the global prefix makes every cached entry useless, fleet-wide. Roll out prompt versions gradually with a `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`feature flag`}),` so the new prefix warms on a fraction of traffic, and avoid deploying prompt edits at peak.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model change`}),`: KV is model-specific; a new model or quantisation means a full cold start. Budget for the temporary cost spike.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data change`}),`: tool and response caches need event-driven invalidation from the source system (for example via `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`change data capture`}),`) or short TTLs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tokenizer or template change`}),`: a changed chat template silently shifts token boundaries and kills every self-hosted prefix hit.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`multi-tenant-safety`,children:`Multi-tenant safety`}),`
`,t.jsx(n.p,{children:`Prefix caching shares computed state between requests. That is the point, and also the risk.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted providers`}),` scope caches to an organisation or account; caches are not shared between customers. Confirm the documented behaviour for your provider and region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-hosted, multi-tenant`}),`: a shared prefix cache across tenants creates a `,t.jsx(n.strong,{children:`timing side channel`}),`: an attacker can guess whether another tenant recently sent a prefix by measuring TTFT. Researchers have demonstrated such prompt-cache timing attacks against real APIs. Mitigate by `,t.jsx(n.strong,{children:`salting`}),` cache keys per tenant (recent vLLM versions accept a per-request cache salt for exactly this), so only the truly global, non-sensitive prefix is shared across tenants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Application caches`}),`: tenant ID and authorisation scope in every key; never let a semantic cache match across tenants; strip PII before storing responses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention and residency`}),`: KV offloaded to CPU, disk or remote stores is derived user data. It falls under the same retention, encryption and deletion requirements as the prompts themselves. See `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy & Compliance`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAI, Anthropic and Google`}),` all offer prompt caching with discounted cached input tokens, using automatic caching, explicit breakpoints or explicit cache objects respectively as their primary styles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`vLLM`}),` implements automatic prefix caching with hashed KV blocks, and `,t.jsx(n.strong,{children:`SGLang`}),` introduced RadixAttention with cache-aware scheduling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`llm-d`}),` and the `,t.jsx(n.strong,{children:`Kubernetes Gateway API Inference Extension`}),` add prefix-cache-aware routing for self-hosted fleets on Kubernetes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LMCache, NVIDIA Dynamo and Mooncake`}),` explore offloading and sharing KV across memory tiers and replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` are a canonical beneficiary: large stable system prompts and tool lists plus append-only sessions make high cache hit rates achievable.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Large input cost reduction with no change in output quality`,`Lower time to first token on long prompts`,`Higher throughput per GPU when self-hosting`,`Makes long stable contexts such as manuals and codebases affordable`,`Mostly a layout and routing discipline, not new infrastructure`],cons:[`Fragile: one volatile token early in the prompt destroys the hit rate`,`Write premiums and storage charges can waste money on one-off prefixes`,`Short TTLs penalise agents that pause for tools or humans`,`Cache-aware routing adds complexity and can create hotspots`,`Shared caches introduce timing side channels between tenants`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` whenever prompts share a prefix above the minimum length and repeat within the TTL: agents, multi-turn chat, RAG with stable instructions, batch jobs over one document.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use explicit long-TTL caches`}),` for large contexts reused over hours, such as a codebase snapshot or a policy manual.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skip or avoid write premiums`}),` for one-shot prompts with unique content, or when traffic per prefix is far below one request per TTL window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not share`}),` caches across tenants beyond the truly public prefix.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Lay out prompts by sharing scope: global, tenant, session, request.`}),`
`,t.jsx(n.li,{children:`Keep tools sorted and serialised deterministically; freeze the toolset per run.`}),`
`,t.jsx(n.li,{children:`Put dates and identifiers at the end; round timestamps if they must be present.`}),`
`,t.jsx(n.li,{children:`Use a moving breakpoint at the end of history for agent loops.`}),`
`,t.jsx(n.li,{children:`Route by session and prefix with bounded load when self-hosting.`}),`
`,t.jsx(n.li,{children:`Track token hit rate by layer and prompt version; alert on drops.`}),`
`,t.jsx(n.li,{children:`Warm new prompt versions gradually; avoid prompt deploys at peak.`}),`
`,t.jsx(n.li,{children:`Salt self-hosted caches per tenant and include tenant scope in application cache keys.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.code,{children:`Today is ...`}),` line, request ID or user name in the first system message.`]}),`
`,t.jsx(n.li,{children:`Non-deterministic JSON serialisation of tool schemas, so the same tools hash differently.`}),`
`,t.jsx(n.li,{children:`Editing earlier history in place, or compacting every step.`}),`
`,t.jsx(n.li,{children:`Round-robin load balancing across replicas, giving a session hit rate of roughly 1 in N.`}),`
`,t.jsx(n.li,{children:`Measuring hit rate per request instead of per token, hiding that the large prefixes miss.`}),`
`,t.jsx(n.li,{children:`Assuming a cache hit after a 20-minute human approval pause.`}),`
`,t.jsx(n.li,{children:`Sharing a self-hosted prefix cache across tenants without salting.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Longer TTL options and explicit cache objects`}),` on hosted APIs make hour-scale agent sessions and large reference contexts cheaper to keep warm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV-aware serving stacks`}),`: disaggregated prefill and decode, tiered KV storage and cross-replica KV sharing are moving from research into open-source serving frameworks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix-aware routing on Kubernetes`}),` is being standardised through gateway extensions rather than custom routers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache isolation controls`}),` such as per-tenant cache salts are appearing in open-source engines in response to side-channel research.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Prompt prefix cache`,tagline:`Reuse computation`,points:[`Exact token prefix`,`Model still generates fresh output`,`No correctness risk`,`Saves input cost and TTFT`]},{title:`Tool result cache`,tagline:`Reuse observations`,points:[`Tool, args, tenant, scope`,`Skips the external call`,`Staleness risk`,`Saves tool latency and load`]},{title:`Semantic response cache`,tagline:`Reuse answers`,points:[`Similar meaning`,`Skips the model entirely`,`Wrong-answer risk`,`Best for non-personalised FAQs`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Prompt caching is a `,t.jsx(n.strong,{children:`court stenographer's transcript`}),`. If today's hearing begins by re-reading yesterday's record word for word, the court can skip ahead to the new testimony. But if a clerk changes the date on page one, the whole record must be read aloud again. Session affinity is holding the hearing in the same courtroom where the transcript sits, rather than a random one across town. Multi-tenant salting is making sure one case's transcript is never on the shelf of another case's courtroom.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How does prompt caching work under the hood, and why must the match be an exact prefix?`,children:t.jsx(n.p,{children:`The model's prefill computes key and value tensors for each token at each layer. With causal attention, the KV for token i depends only on tokens up to i, so the KV of a prefix is reusable by any request that starts with the same tokens. The engine stores KV blocks indexed by a hash of the prefix and, on a new request, reuses the longest matching prefix and computes only the rest. Any differing token changes the KV of every subsequent token, so matching must be exact up to that point.`})}),`
`,t.jsx(c,{q:`Your agent's cache hit rate dropped from 85 to 10 percent overnight. What do you check?`,children:t.jsx(n.p,{children:`First, diff two consecutive rendered prompts from the same run to find the first divergent byte. Common causes: a timestamp, request ID or user name added near the top, a tool list that is now non-deterministically ordered or serialised, a new tool added for some requests, a changed chat template, a prompt or model version rollout, or a routing change that broke session affinity. Check hit rate by layer and by replica, and correlate with the deploy log.`})}),`
`,t.jsx(c,{q:`How would you design a prompt for maximum cache efficiency in a multi-tenant agent platform?`,children:t.jsx(n.p,{children:`Order by sharing scope: sorted, deterministically serialised tool schemas and the global system prompt first, then tenant configuration and long tenant documents, then append-only session history with a moving breakpoint, then volatile items such as the current date and the new message. Freeze the toolset per run, compact rarely and in bulk, and version prompt changes. Place breakpoints at the layer boundaries, and route requests by session and prefix to keep caches warm.`})}),`
`,t.jsx(c,{q:`Explain cache-aware load balancing and its failure modes.`,children:t.jsx(n.p,{children:`Instead of round robin, the router sends a request to a replica that already holds the longest matching prefix, using session hashing, prefix hashing or an approximate radix tree per replica, combined with a load penalty. Failure modes: hotspots when a popular prefix pins traffic to one replica, stale router state when replicas evict blocks, uneven warm-up after scaling events, and lost locality during replica failure. Use bounded-load consistent hashing, replicate hot global prefixes to several replicas, and tune the trade-off between hit rate and load.`})}),`
`,t.jsx(c,{q:`When is offloading KV to CPU or disk worth it?`,children:t.jsx(n.p,{children:`When reloading the KV is faster than recomputing it and GPU memory cannot hold the working set. Long prefixes on large models make prefill expensive, so a PCIe or network transfer of a few gigabytes can beat recomputation, especially for agent sessions paused on tools or humans. It is less useful for short prompts, where recomputation is cheap, or when interconnect bandwidth is the bottleneck. Measure TTFT for reload vs recompute at your prefix lengths.`})}),`
`,t.jsx(c,{q:`Compute the break-even for a cache write premium.`,children:t.jsx(n.p,{children:`If reads cost r times the base price and writes cost w times, each read saves 1 minus r of the base price and the write costs w minus 1 extra. Caching pays off when expected reads exceed w minus 1 divided by 1 minus r. With a 25 percent write premium and reads at a tenth of the price, that is about 0.28, so a single reuse within the TTL pays for it. The loss case is prefixes written once and never read before expiry.`})}),`
`,t.jsx(c,{q:`What are the security risks of prefix caching in a multi-tenant system?`,children:t.jsx(n.p,{children:`Shared caches create a timing side channel: a fast TTFT reveals that someone recently sent the same prefix, which can leak the content of other tenants' prompts by guessing. Application-level caches can leak data across tenants or authorisation scopes if keys omit them. Offloaded KV is derived user data subject to retention and residency rules. Mitigate by salting cache keys per tenant, sharing only public global prefixes, scoping application cache keys by tenant and permission, and applying data lifecycle controls to KV tiers.`})}),`
`,t.jsx(c,{q:`How do tool-result caches differ from prompt caches for agents, and how do you invalidate them?`,children:t.jsx(n.p,{children:`A prompt cache reuses computation and is always correct; a tool-result cache reuses an observation of the world and can be stale. Tool caches apply only to read-only idempotent tools, keyed by tool name, normalised arguments, tenant and auth scope, with per-tool TTLs based on freshness needs. Invalidate on write paths, including the agent's own writes, and through change events from source systems. Coalesce concurrent identical calls so a burst of runs triggers one fetch.`})}),`
`,t.jsx(c,{q:`A new system prompt version rolls out. What happens to caching and how do you manage it?`,children:t.jsx(n.p,{children:`Every cached prefix that included the old system prompt becomes useless, so the fleet cold-starts: cost and TTFT spike until the new prefix is written and warm everywhere. Self-hosted, all replicas recompute it. Manage with a gradual rollout behind a flag, deploying outside peak, pre-warming the global prefix on each replica, and keeping frequently changing instructions out of the global prefix so the stable part changes rarely.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Prompt caching reuses the `,t.jsx(n.strong,{children:`KV of an exact prefix`}),`, so hit rate is a property of your `,t.jsx(n.strong,{children:`layout, traffic and routing`}),`. Order context `,t.jsx(n.strong,{children:`global, tenant, session, request`}),`; keep tools `,t.jsx(n.strong,{children:`byte-stable`}),`; use a `,t.jsx(n.strong,{children:`moving breakpoint`}),` on agent history; route by `,t.jsx(n.strong,{children:`session and prefix`}),` with bounded load; and measure `,t.jsx(n.strong,{children:`token hit rate by layer`}),`. Above the KV layer, cache `,t.jsx(n.strong,{children:`tool results`}),` carefully and `,t.jsx(n.strong,{children:`semantic answers`}),` sparingly, always keyed by `,t.jsx(n.strong,{children:`tenant and scope`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};