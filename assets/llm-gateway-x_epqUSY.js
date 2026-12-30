import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLM Gateway & Model Routing`,summary:`A single control point for every model call: unified API, auth, per-tenant quotas, token-based rate limiting, provider failover, retries, prompt and semantic caching, routing by cost, latency and quality, redaction, cost attribution, streaming proxying and deployment topology.`,level:`Advanced`,tags:[`LLM gateway`,`AI gateway`,`model routing`,`rate limiting`,`token quotas`,`failover`,`semantic caching`,`prompt caching`,`cost attribution`,`streaming`,`SSE`,`redaction`],order:7};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`LLM gateway`}),` is a reverse proxy that sits between every application or agent and every model provider. It gives teams `,t.jsx(n.strong,{children:`one API`}),`, holds the `,t.jsx(n.strong,{children:`provider keys`}),`, enforces `,t.jsx(n.strong,{children:`per-tenant quotas`}),` and `,t.jsx(n.strong,{children:`token-based rate limits`}),`, `,t.jsx(n.strong,{children:`retries and fails over`}),` across providers, `,t.jsx(n.strong,{children:`caches`}),` responses, `,t.jsx(n.strong,{children:`routes`}),` each request to the right model by cost, latency and quality, `,t.jsx(n.strong,{children:`redacts and logs`}),` traffic, and `,t.jsx(n.strong,{children:`attributes cost`}),` to teams and customers. It must proxy `,t.jsx(n.strong,{children:`streaming`}),` responses with almost no added latency. Think `,t.jsx(n.a,{href:`#/traffic-edge/api-gateway`,children:`API Gateway`}),`, but where the unit of cost is the token rather than the request.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM gateway`}),` (AI gateway, model proxy): a service that terminates model API calls from internal clients, applies policy, and forwards them to one or more upstream model providers or self-hosted inference servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model routing`}),`: choosing which model and which deployment serves a request, based on rules, metadata or a learned classifier.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Virtual key`}),`: a gateway-issued credential for a team, app or tenant that maps to policies and budgets. The real provider keys never leave the gateway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token-based rate limiting`}),`: limits counted in input and output tokens per minute, not just requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover`}),`: automatically sending a request to a different provider, region or model when the primary is failing.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`Without a gateway, every team embeds provider SDKs and keys, implements its own retries, logs prompts (or does not) its own way, and nobody can answer "how much did customer X cost us last month?". Problems that appear at scale:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key sprawl`}),`: provider API keys copied into dozens of services and CI systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Noisy neighbours`}),`: one batch job burns the organisation's tokens-per-minute quota and every interactive product starts returning 429s.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vendor lock-in`}),`: switching a model means touching every codebase.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outages`}),`: a provider incident takes down every AI feature at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance`}),`: prompts contain personal data, and nobody controls where it goes or how long logs keep it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost opacity`}),`: the bill arrives as one number.`]}),`
`]}),`
`,t.jsx(n.p,{children:`A gateway centralises these cross-cutting concerns, just as API gateways did for microservices.`}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`request-path`,children:`Request path`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Apps["Callers"]
    A1["Chat product"]
    A2["Agent workers"]
    A3["Batch jobs"]
  end
  subgraph GW["LLM gateway"]
    AUTH["Auth and virtual keys"]
    POL["Policy: quotas, guardrails, redaction"]
    CACHE["Cache lookup"]
    ROUTE["Router"]
    RETRY["Retry and failover"]
    METER["Metering and logs"]
  end
  subgraph Up["Upstreams"]
    P1["Provider A"]
    P2["Provider B"]
    P3["Cloud-hosted model"]
    SH["Self-hosted vLLM"]
  end
  A1 --> AUTH
  A2 --> AUTH
  A3 --> AUTH
  AUTH --> POL --> CACHE
  CACHE -->|"miss"| ROUTE
  ROUTE --> RETRY
  RETRY --> P1
  RETRY -.->|"failover"| P2
  RETRY --> P3
  RETRY --> SH
  RETRY --> METER
  CACHE -->|"hit"| METER
  METER --> LOG[("Usage store")]
`})}),`
`,t.jsx(n.p,{children:`Order matters. Authentication first (cheap, rejects garbage), then quota checks (before spending money), then guardrails and redaction (before data leaves), then cache (before routing), then routing and upstream calls, then metering on the way back.`}),`
`,t.jsx(n.h3,{id:`unified-api`,children:`Unified API`}),`
`,t.jsxs(n.p,{children:[`Most gateways expose an `,t.jsx(n.strong,{children:`OpenAI-compatible`}),` chat completions interface, because most SDKs and frameworks already speak it, and translate to each provider's native format (different message shapes, tool-calling schemas, streaming event types, error codes). Callers pick a `,t.jsx(n.strong,{children:`logical model name`}),`, not a vendor model ID:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`models:
  - name: chat-default            # what callers ask for
    targets:
      - provider: provider-a
        model: large-model-v2
        weight: 80
      - provider: provider-b
        model: large-model-equivalent
        weight: 20
    fallbacks: [chat-small]
  - name: chat-small
    targets:
      - provider: self-hosted
        model: open-weights-8b
        base_url: http://vllm.inference.svc:8000/v1
  - name: embed-default
    targets:
      - provider: provider-a
        model: embedding-model
`})}),`
`,t.jsxs(n.p,{children:[`Logical names let the platform team `,t.jsx(n.strong,{children:`swap models`}),`, run `,t.jsx(n.strong,{children:`A/B splits`}),` and `,t.jsx(n.strong,{children:`migrate providers`}),` without application changes. Translation is never perfect: features unique to one provider (special tool types, cache controls, reasoning settings) either pass through as extensions or are not portable.`]}),`
`,t.jsx(n.h3,{id:`auth-and-virtual-keys`,children:`Auth and virtual keys`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Callers authenticate with `,t.jsx(n.strong,{children:`workload identity`}),` (mTLS, OIDC tokens from the platform) or a `,t.jsx(n.strong,{children:`virtual key`}),` scoped to a team, app and environment.`]}),`
`,t.jsx(n.li,{children:`Each virtual key maps to: allowed models, quotas, budget, logging policy, data residency.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provider keys`}),` live only in the gateway, loaded from a secrets manager (see `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`), and can be rotated without touching apps.`]}),`
`,t.jsxs(n.li,{children:[`For multi-tenant SaaS, the app passes a `,t.jsx(n.strong,{children:`tenant ID`}),` and `,t.jsx(n.strong,{children:`end-user ID`}),` header so the gateway can enforce and attribute per customer.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`per-tenant-quotas-and-token-based-rate-limiting`,children:`Per-tenant quotas and token-based rate limiting`}),`
`,t.jsxs(n.p,{children:[`Request counts are a poor proxy for load: one request might be 50 tokens, another 150,000. Providers enforce `,t.jsx(n.strong,{children:`tokens per minute (TPM)`}),` and `,t.jsx(n.strong,{children:`requests per minute (RPM)`}),` per model and per account, and the gateway should mirror that internally.`]}),`
`,t.jsx(n.p,{children:`The challenge is that output tokens are unknown until the response finishes. A common approach:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Estimate`}),` input tokens with the model's tokenizer (or a fast approximation) and reserve `,t.jsx(n.code,{children:`input + max_tokens`}),` from the tenant's bucket.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forward`}),` the request if the reservation succeeds; otherwise return 429 with `,t.jsx(n.code,{children:`retry-after`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconcile`}),` when the response ends, using the actual usage reported by the provider, refunding the unused part of the reservation.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// Token bucket in Redis, one bucket per tenant per model, refilled continuously
const RESERVE = \`
local key, cap, rate, now, need = KEYS[1], tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3]), tonumber(ARGV[4])
local b = redis.call('HMGET', key, 'tokens', 'ts')
local tokens = tonumber(b[1]) or cap
local ts = tonumber(b[2]) or now
tokens = math.min(cap, tokens + (now - ts) * rate)
if tokens < need then
  redis.call('HMSET', key, 'tokens', tokens, 'ts', now)
  return -1
end
redis.call('HMSET', key, 'tokens', tokens - need, 'ts', now)
redis.call('PEXPIRE', key, 120000)
return tokens - need
\`;

export async function reserve(tenant: string, model: string, inputTokens: number, maxTokens: number) {
  const need = inputTokens + maxTokens;
  const { capacity, perMs } = limitsFor(tenant, model);       // e.g. 400k TPM -> perMs = 400000 / 60000
  const left = await redis.eval(RESERVE, 1, \`tpm:\${tenant}:\${model}\`, capacity, perMs, Date.now(), need);
  if (left < 0) throw new RateLimited(retryAfterMs(tenant, model, need));
  return need;
}

export async function reconcile(tenant: string, model: string, reserved: number, actualTotal: number) {
  const refund = reserved - actualTotal;
  if (refund > 0) await redis.hincrbyfloat(\`tpm:\${tenant}:\${model}\`, 'tokens', refund);
}
`})}),`
`,t.jsx(n.p,{children:`Layers of limits that usually coexist:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per tenant and per user`}),` TPM and RPM, for fairness and abuse protection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budgets in money`}),` per team or customer per day or month, with soft alerts and hard stops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrency limits`}),` on long-running streams, since each holds a connection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global upstream limits`}),` per provider account and model, so the gateway never exceeds what the provider allows and `,t.jsx(n.strong,{children:`queues or sheds`}),` low-priority traffic first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Priority classes`}),`: interactive above agents above batch.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The algorithms are the same as in `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate Limiting`}),`; the unit changes from requests to tokens.`]}),`
`,t.jsx(n.h3,{id:`retries-failover-and-circuit-breaking`,children:`Retries, failover and circuit breaking`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry`}),` only retryable errors (timeouts, 429, 5xx, overload), with jittered exponential backoff and `,t.jsx(n.code,{children:`retry-after`}),` respected.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover order`}),` per logical model: same model in another region or deployment, same model via another provider that hosts it, equivalent model from another vendor, smaller model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Circuit breakers`}),` per upstream: after an error-rate threshold, stop sending traffic for a cool-down, then probe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health-aware load balancing`}),` across deployments by latency and error rate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never retry mid-stream`}),` after tokens have been sent to the client, because the client would see duplicated or mismatched text. Fail over only before the first byte, or surface the error.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry budgets`}),`: cap retries as a fraction of traffic so a provider incident does not double load. If callers also retry, document which layer owns it.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant App as Agent worker
  participant G as Gateway
  participant A as Provider A
  participant B as Provider B
  App->>G: POST chat model chat-default stream true
  G->>G: auth, reserve 6k tokens, cache miss
  G->>A: forward request
  A-->>G: 529 overloaded
  G->>G: breaker for A at 30 percent errors, open
  G->>B: same request translated for B
  B-->>G: SSE first token after 600 ms
  G-->>App: SSE stream relayed chunk by chunk
  B-->>G: final usage 5.1k tokens
  G->>G: reconcile tokens, log cost to tenant
  G-->>App: stream done
`})}),`
`,t.jsx(n.h3,{id:`caching`,children:`Caching`}),`
`,t.jsx(n.p,{children:`Three kinds of caching, often confused:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Cache`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Saves`}),t.jsx(n.th,{children:`Risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exact response cache`}),t.jsx(n.td,{children:`Gateway`}),t.jsx(n.td,{children:`Hash of model, messages, params`}),t.jsx(n.td,{children:`Whole call cost and latency`}),t.jsx(n.td,{children:`Low hit rate, stale or user-specific answers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic cache`}),t.jsx(n.td,{children:`Gateway, with embeddings and a vector index`}),t.jsx(n.td,{children:`Embedding similarity above a threshold`}),t.jsx(n.td,{children:`Whole call for similar questions`}),t.jsx(n.td,{children:`Wrong answer for a subtly different question`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Provider prompt caching`}),t.jsx(n.td,{children:`Provider side`}),t.jsx(n.td,{children:`Identical prompt prefix`}),t.jsx(n.td,{children:`Input token cost and time to first token`}),t.jsx(n.td,{children:`Needs stable prefixes, provider-specific rules`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exact caching`}),` works for deterministic, repeated calls (temperature 0 classification, embeddings of the same text). Key must include tenant when outputs are tenant-specific.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic caching`}),` embeds the query and returns a stored answer when a previous query is close enough. It helps FAQ-style traffic. It is dangerous for anything personalised or where small wording changes matter ("cancel my order" versus "do not cancel my order"). Scope by tenant, use a conservative threshold, and limit to allow-listed routes. See `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),` and `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector Databases`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching`}),` at the provider reuses computed state for a long shared prefix (system prompt, tool definitions, documents), with large discounts on cached input tokens. The gateway helps by keeping prefixes `,t.jsx(n.strong,{children:`byte-stable`}),` (no timestamps at the top of system prompts) and routing a session to the same deployment for cache affinity. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost and Latency`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`routing-by-cost-latency-and-quality`,children:`Routing by cost, latency and quality`}),`
`,t.jsx(n.p,{children:`Not every request needs the most capable model. Routing strategies, from simplest:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static by route`}),`: the summarisation feature uses a small model; the code agent uses a large one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rules on metadata`}),`: tenant plan, input length (long contexts to models that support them), modality, region for data residency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cascades`}),`: try a cheap model first, check confidence or validate the output, escalate to a stronger model if it fails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classifier routers`}),`: a small model or classifier predicts difficulty and picks a tier. Research and open-source projects on learned routers report large cost savings at similar quality, but results depend heavily on the traffic mix, so validate on your own evals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency-aware`}),`: pick the deployment with the best recent time to first token, or `,t.jsx(n.strong,{children:`hedge`}),` by sending to two upstreams and cancelling the slower (expensive, so use sparingly).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weighted splits`}),` for canaries and A/B tests of new models.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def route(req: Request) -> list[str]:
    """Return an ordered list of logical targets: primary then fallbacks."""
    if req.tenant.region == "eu":
        pool = EU_DEPLOYMENTS                         # data residency first
    else:
        pool = ALL_DEPLOYMENTS
    if req.route in SMALL_MODEL_ROUTES:
        return pool.tier("small") + pool.tier("medium")
    tokens = estimate_tokens(req.messages)
    if tokens > 120_000:
        return pool.long_context()
    difficulty = difficulty_classifier(req.messages[-1]["content"])   # cheap, local
    if difficulty < 0.3:
        return pool.tier("small") + pool.tier("large")                  # cascade on validation failure
    return pool.healthy("large", order_by="p50_ttft")
`})}),`
`,t.jsxs(n.p,{children:[`Quality must be measured, not assumed: route changes should go through the same evaluation as prompt changes (see `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`).`]}),`
`,t.jsx(n.h3,{id:`logging-redaction-and-guardrails`,children:`Logging, redaction and guardrails`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured logs per call`}),`: request ID, trace ID, tenant, user, app, logical and actual model, provider, tokens in and out, cached tokens, latency, time to first token, status, cost, cache hit, fallback used.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt and completion logging`}),` is optional per policy. Some tenants require zero retention; others need full logs for debugging and evals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redaction`}),` before logging and, where required, before sending upstream: detect and mask emails, phone numbers, card numbers, national IDs and secrets with pattern matching plus NER models. Reversible tokenisation lets the response be re-hydrated for the user.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrails`}),` hooks: input moderation, prompt-injection classifiers, output filters (see `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`). Keep them asynchronous or fast, because they sit on the hot path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry`}),` spans with GenAI semantic conventions let the gateway's spans join application traces (see `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`cost-attribution`,children:`Cost attribution`}),`
`,t.jsx(n.p,{children:`The gateway is the only place that sees every call, so it is where cost becomes accountable:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Compute cost per call from a `,t.jsx(n.strong,{children:`price table`}),` per model: input tokens, cached input tokens, output tokens, plus per-request or per-image fees.`]}),`
`,t.jsxs(n.li,{children:[`Attach dimensions: `,t.jsx(n.strong,{children:`organisation, team, app, feature, tenant, end user, agent run ID`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Emit to a usage store (columnar warehouse or time-series DB) for dashboards, budgets, anomaly alerts and `,t.jsx(n.strong,{children:`chargeback or showback`}),`.`]}),`
`,t.jsxs(n.li,{children:[`For SaaS, per-customer cost feeds pricing and margin analysis, and lets you throttle unprofitable usage. This connects to `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps and Cost`}),`.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`single-digit ms`,label:`rule-of-thumb target overhead per request, excluding upstream time`},{value:`TPM and RPM`,label:`the two limits providers enforce, usually per model and per account`},{value:`input + max_tokens`,label:`what to reserve against a token bucket before the output length is known`},{value:`minutes`,label:`how long a single streamed response or agent call can keep a connection open`},{value:`large discount`,label:`providers price cached prompt-prefix input tokens well below normal input tokens`},{value:`0 retries`,label:`after the first streamed token reaches the client`}]}),`
`,t.jsx(n.h3,{id:`streaming-proxying`,children:`Streaming proxying`}),`
`,t.jsxs(n.p,{children:[`Most interactive calls stream tokens with `,t.jsx(n.strong,{children:`Server-Sent Events`}),` or a similar chunked protocol. The gateway must:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pass chunks through immediately`}),`: disable response buffering in the proxy and any intermediate load balancer, flush per event.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Translate stream formats`}),` between providers when the logical API differs from the upstream.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Count tokens as they stream`}),`, or read the final usage event, to reconcile quotas and cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apply output guardrails incrementally`}),`, buffering a small window if needed, accepting that full-output checks only happen at the end.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handle client disconnects`}),` by cancelling the upstream request, so you stop paying for tokens nobody reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tune timeouts`}),` for long-lived connections: idle timeouts on load balancers must exceed the longest pause between tokens, and total timeouts must allow long generations.`]}),`
`,t.jsx(n.li,{children:`Choose a runtime suited to many concurrent long connections: an event-driven proxy (Envoy, NGINX, or async Go, Rust or Node services) rather than thread-per-request.`}),`
`]}),`
`,t.jsx(l,{title:`One streamed request through the gateway`,height:380,nodes:[{id:`app`,label:`Support agent`,sub:`virtual key vk-support`,x:8,y:50,kind:`service`},{id:`gw`,label:`LLM gateway`,sub:`stateless pods`,x:38,y:50,kind:`lb`},{id:`redis`,label:`Quota store`,sub:`Redis buckets`,x:38,y:12,kind:`cache`},{id:`cache`,label:`Semantic cache`,sub:`per tenant index`,x:38,y:88,kind:`db`},{id:`pa`,label:`Provider A`,sub:`primary`,x:74,y:18,kind:`external`},{id:`pb`,label:`Provider B`,sub:`fallback`,x:74,y:82,kind:`external`},{id:`usage`,label:`Usage store`,sub:`cost by tenant`,x:94,y:50,kind:`db`}],steps:[{from:`app`,to:`gw`,label:`chat-default, tenant t-42, stream`,detail:`The app calls a logical model name with an OpenAI-compatible request. The gateway validates the virtual key and finds its policy: allowed models, budget, logging rules.`},{from:`gw`,to:`redis`,label:`reserve 3.2k in + 1k max out`,tone:`ok`,detail:`Input tokens are estimated with the tokenizer, and input plus max_tokens is reserved from the tenant bucket for this model. The tenant has room, so the call proceeds.`},{from:`gw`,to:`gw`,label:`redact email and card number`,detail:`PII patterns are masked before the prompt is logged. The tenant policy also requires masking before sending upstream, so placeholders replace the values.`},{from:`gw`,to:`cache`,label:`semantic lookup: miss`,detail:`The question is personalised, below the similarity threshold of any cached entry for this tenant, so the request goes upstream.`},{from:`gw`,to:`pa`,label:`forward, request times out`,tone:`bad`,detail:`Provider A returns no first byte within the 8 second time-to-first-token budget. Nothing has been streamed to the client yet, so failover is safe.`},{from:`gw`,to:`pb`,label:`failover, translated request`,tone:`warn`,detail:`The router picks the next target in the fallback chain, translating the tool schema to Provider B format. The circuit breaker records the failure for Provider A.`},{from:`pb`,to:`app`,label:`SSE tokens relayed live`,tone:`ok`,detail:`Chunks are flushed as they arrive with buffering disabled. If the client disconnects, the gateway cancels the upstream call.`},{from:`gw`,to:`usage`,label:`log 3.2k in, 640 out, cost`,detail:`Actual usage reconciles the reservation and refunds 360 unused tokens. Cost is recorded with tenant, app, feature, run ID and the fact that a fallback served it.`}]}),`
`,t.jsx(n.h3,{id:`deployment-topology`,children:`Deployment topology`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph Region1["Region 1"]
    LB1["Internal load balancer"] --> G1["Gateway pods"]
    G1 --> R1[("Redis quotas")]
    G1 --> V1["vLLM pool"]
  end
  subgraph Region2["Region 2"]
    LB2["Internal load balancer"] --> G2["Gateway pods"]
    G2 --> R2[("Redis quotas")]
    G2 --> V2["vLLM pool"]
  end
  CFG["Config and policy store"] --> G1
  CFG --> G2
  G1 --> PROV["External providers"]
  G2 --> PROV
  G1 -.-> US[("Usage warehouse")]
  G2 -.-> US
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateless gateway pods`}),` behind an internal load balancer, autoscaled on concurrent connections, not CPU alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared fast state`}),` (Redis or similar) for quotas and breaker state, per region. Accept that global quotas across regions are approximate, or split budgets per region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Config as code`}),`: models, routes, prices and policies in Git, pushed to gateways (see `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`), with hot reload.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-region deployment`}),` close to callers and providers, with data-residency routing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sidecar or library mode`}),` is an alternative for latency-critical paths, at the cost of decentralised policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The gateway is now a critical dependency`}),`: run it with the same SLOs and redundancy as your API gateway, and decide whether apps may bypass it in an emergency.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`example-gateways-described-generically`,children:`Example gateways, described generically`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open-source proxies`}),` offer an OpenAI-compatible endpoint across many providers, virtual keys, budgets, fallbacks and logging. LiteLLM is a widely used example.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extensions to existing API gateways`}),` add token-based rate limiting, prompt guards and semantic caching as plugins. Kong and Envoy-based projects (Envoy AI Gateway) are examples.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed AI gateways`}),` from CDN and cloud providers, for example Cloudflare AI Gateway or cloud API management products, provide caching, analytics and rate limiting as a service.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Commercial AI gateway platforms`}),`, for example Portkey, focus on routing, observability, guardrails and governance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-house gateways`}),` are common at large companies that need tight integration with identity, billing and data governance.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The concepts on this page apply to all of them; feature sets change quickly, so evaluate against your requirements.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`One API and logical model names, so models can change without app changes`,`Provider keys centralised and rotatable, virtual keys per team and tenant`,`Fair sharing through token-based quotas and priority classes`,`Resilience through retries, circuit breakers and cross-provider failover`,`Lower cost through caching and routing to cheaper models`,`Complete usage, cost and audit data in one place`],cons:[`A new critical dependency and potential single point of failure`,`Added latency and another hop for every call`,`Lowest-common-denominator API can hide provider-specific features`,`Semantic caching and routing can silently reduce quality`,`Holding prompts and logs creates a sensitive data store to secure`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` as soon as more than one team or product calls models, or you serve multiple customers with AI features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when you need failover across providers, cost attribution, or data governance on prompts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for agent platforms, where runaway loops make per-run and per-tenant budgets essential.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` building a heavy gateway for a single prototype; a thin client library with retries is enough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` forcing everything through a generic API if a product depends on provider-specific features; allow pass-through routes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expose logical model names`}),` and keep vendor model IDs in gateway config.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reserve then reconcile tokens`}),` for quotas, and mirror provider limits so you shed load before the provider does.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate priority classes`}),` and let batch work yield to interactive work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fail over only before the first streamed byte`}),`, and cancel upstream on client disconnect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Own retries in one layer`}),` and tell client teams to disable SDK retries or set them to zero.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope caches by tenant`}),`, allow-list semantic caching per route, and evaluate hit quality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep prompt prefixes stable`}),` to benefit from provider prompt caching.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redact before logging`}),`, honour per-tenant retention, encrypt logs and restrict access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gate routing and model changes behind evals and canaries`}),`, like any release.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Emit OpenTelemetry spans and cost metrics`}),` with consistent dimensions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request-based rate limits only`}),`, so one huge prompt bypasses fairness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrying mid-stream`}),`, giving users garbled or duplicated output.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global semantic cache`}),` that returns one customer's answer to another.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Proxy buffering`}),` left on, so streaming arrives in one block at the end.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancer idle timeouts`}),` that cut long generations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fallback to a model with a smaller context window`}),` without checking input length first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Price table drift`}),`, making cost attribution wrong after providers change prices.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Many companies describe building an `,t.jsx(n.strong,{children:`internal LLM platform or gateway`}),` so product teams get approved models, central keys, logging and cost dashboards through one endpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LiteLLM`}),`, `,t.jsx(n.strong,{children:`Portkey`}),`, `,t.jsx(n.strong,{children:`Kong AI Gateway`}),`, `,t.jsx(n.strong,{children:`Envoy AI Gateway`}),` and `,t.jsx(n.strong,{children:`Cloudflare AI Gateway`}),` are commonly cited options covering parts of this feature set.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud model platforms`}),` offer multiple vendors' models behind one cloud API, which some teams use as a partial gateway for failover and governance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-hosted inference`}),` (vLLM, TGI and similar) is usually exposed through the same gateway with an OpenAI-compatible endpoint, so callers do not care whether a model is hosted or external (see `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference Serving`}),`).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI gateways converge with API gateways and service meshes`}),`: token-aware rate limiting, model-aware load balancing and prompt guards become plugins of existing infrastructure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP and agent traffic through the gateway`}),`: gateways begin to govern tool calls and MCP servers as well as model calls, applying auth and audit to both.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Learned routers`}),` that pick a model per request based on predicted difficulty are moving from research into products.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inference-aware load balancing`}),` for self-hosted models, using signals like KV-cache utilisation and queue length (for example the Kubernetes Gateway API Inference Extension).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provider prompt caching and batch APIs`}),` make the gateway responsible for prefix stability and for routing non-urgent work to cheaper batch endpoints.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`API gateway`,tagline:`Front door for APIs`,points:[`Auth, routing, request rate limits`,`Short request and response cycles`,`Unit of cost is the request`,`See traffic-edge API gateway`]},{title:`LLM gateway`,tagline:`Front door for models`,points:[`Token quotas and money budgets`,`Long streaming responses`,`Failover across providers and models`,`Caching, routing, redaction, cost attribution`]},{title:`Client SDK wrapper`,tagline:`Library in each app`,points:[`No extra hop`,`Policy duplicated per service`,`Keys spread to every app`,`Fine for one team or a prototype`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An LLM gateway is a company's `,t.jsx(n.strong,{children:`travel desk`}),`. Employees do not book flights directly with each airline using the corporate card. They tell the travel desk "I need to be in Berlin by 9 am". The desk knows the policy (economy for short trips), the budget for each department, which airlines are delayed today, and rebooks you on another carrier when your flight is cancelled. It keeps the receipts so finance can bill each team. And if the travel desk itself closes, nobody travels, so it needs to be very reliable.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why put a gateway in front of LLM providers instead of calling them directly?`,children:t.jsxs(n.p,{children:[`To centralise cross-cutting concerns: a `,t.jsx(n.strong,{children:`unified API`}),` with logical model names, `,t.jsx(n.strong,{children:`central keys`}),` and per-team virtual keys, `,t.jsx(n.strong,{children:`per-tenant token quotas`}),` and budgets, `,t.jsx(n.strong,{children:`retries and failover`}),` across providers, `,t.jsx(n.strong,{children:`caching`}),`, `,t.jsx(n.strong,{children:`routing`}),` by cost and quality, `,t.jsx(n.strong,{children:`redaction and logging`}),` policies, and `,t.jsx(n.strong,{children:`cost attribution`}),`. Without it, every team reimplements these differently, keys sprawl, one batch job can exhaust shared quotas, and a provider outage takes down every AI feature. The cost is an extra hop and a new critical dependency.`]})}),`
`,t.jsx(c,{q:`How do you rate limit by tokens when you do not know the output length in advance?`,children:t.jsxs(n.p,{children:[`Estimate input tokens with the tokenizer and `,t.jsx(n.strong,{children:`reserve input plus max_tokens`}),` from a token bucket per tenant and model. If the reservation fails, return 429 with `,t.jsx(n.code,{children:`retry-after`}),`. When the response completes, read the provider's reported usage and `,t.jsx(n.strong,{children:`refund the difference`}),`. Enforce `,t.jsx(n.code,{children:`max_tokens`}),` caps per route so reservations are realistic. Keep buckets in Redis with atomic scripts, and add separate RPM, concurrency and monetary budget limits. Mirror provider TPM limits globally so the gateway sheds low-priority traffic before the provider rejects everything.`]})}),`
`,t.jsx(c,{q:`How do you fail over during a streaming response?`,children:t.jsxs(n.p,{children:[`Fail over freely `,t.jsx(n.strong,{children:`before the first byte`}),` reaches the client: if the primary times out on time to first token or returns 429 or 5xx, send the request to the next target. After tokens have been streamed, `,t.jsx(n.strong,{children:`do not retry silently`}),`, because the client would get duplicated or inconsistent text. Instead surface a clear error event and let the application decide, for example by asking the user to retry or resuming from a checkpoint in an agent. Circuit breakers stop sending new requests to the failing provider.`]})}),`
`,t.jsx(c,{q:`What are the risks of semantic caching and how do you mitigate them?`,children:t.jsxs(n.p,{children:[`A semantic cache returns a stored answer when a new query is similar enough by embedding distance. The risk is returning the `,t.jsx(n.strong,{children:`wrong answer for a subtly different question`}),` (negation, different entity, different date) or `,t.jsx(n.strong,{children:`leaking one tenant's or user's answer`}),` to another. Mitigate by scoping caches per tenant and often per user, allow-listing only FAQ-like routes, using a conservative similarity threshold, including key parameters (model, system prompt version) in the key, expiring entries, and measuring hit accuracy in evals. Exact caching and provider prompt caching are safer defaults.`]})}),`
`,t.jsx(c,{q:`How would you route requests across cheap and expensive models?`,children:t.jsxs(n.p,{children:[`Start with static routing by feature, then add `,t.jsx(n.strong,{children:`rules`}),` (input length, tenant tier, residency), then `,t.jsx(n.strong,{children:`cascades`}),` where a small model answers first and a validator or confidence check escalates to a large model, and possibly a `,t.jsx(n.strong,{children:`learned difficulty classifier`}),`. Every routing policy is validated on an eval set for quality and measured for cost and latency, rolled out with weighted splits, and monitored per route. Keep fallbacks compatible on context length and tool-calling support.`]})}),`
`,t.jsx(c,{q:`How do you attribute LLM cost to customers in a multi-tenant SaaS?`,children:t.jsxs(n.p,{children:[`Every request carries tenant, user, app, feature and run IDs as headers or virtual key metadata. The gateway computes cost per call from actual usage (input, cached input, output tokens and per-call fees) and a versioned `,t.jsx(n.strong,{children:`price table`}),`, then emits usage events to a warehouse. Dashboards aggregate by any dimension, budgets alert and enforce limits, and finance uses it for chargeback and margin analysis. Agent runs aggregate cost across all their calls via the run ID.`]})}),`
`,t.jsx(c,{q:`What latency does the gateway add and how do you keep it low?`,children:t.jsxs(n.p,{children:[`A common target is `,t.jsx(n.strong,{children:`single-digit milliseconds`}),` of overhead, small compared with model latency. Keep the hot path lean: in-memory config, local tokenizer, one Redis round trip for quota (or local pre-allocated slices of the quota), asynchronous logging and metering, connection pooling and HTTP/2 to upstreams, no response buffering for streams, and deployment in the same region as callers. Heavy guardrails run in parallel or asynchronously where policy allows.`]})}),`
`,t.jsx(c,{q:`How do you make the gateway itself highly available?`,children:t.jsxs(n.p,{children:[`Stateless pods behind a load balancer across zones, autoscaled on connections. Quota state in replicated Redis per region, with a `,t.jsx(n.strong,{children:`fail-open or fail-closed`}),` decision documented if Redis is unavailable (often fail open with local limits). Config pushed from Git with last-known-good caching. Multi-region deployment with health-checked DNS or anycast for internal endpoints. Graceful drain of long streams on deploy. Optionally an emergency bypass path for critical services with a client library carrying minimal policy.`]})}),`
`,t.jsx(c,{q:`How should an LLM gateway handle prompts that contain personal data?`,children:t.jsxs(n.p,{children:[`Classify routes and tenants by data sensitivity. Detect PII with patterns and NER, then `,t.jsx(n.strong,{children:`mask or tokenise`}),` before logging, and before sending upstream where policy requires, re-hydrating in the response if needed. Route sensitive tenants only to providers and regions with appropriate data processing agreements and residency. Apply per-tenant retention, including zero retention, encrypt stored logs, restrict access, and audit who reads them. See `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy and Compliance`}),`.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`An LLM gateway is the `,t.jsx(n.strong,{children:`control plane for model traffic`}),`. It provides a `,t.jsx(n.strong,{children:`unified API with logical models`}),`, `,t.jsx(n.strong,{children:`central keys`}),`, `,t.jsx(n.strong,{children:`token-based quotas and budgets`}),`, `,t.jsx(n.strong,{children:`retries, breakers and failover`}),` before the first streamed byte, `,t.jsx(n.strong,{children:`exact, semantic and prompt caching`}),` used carefully, `,t.jsx(n.strong,{children:`routing by cost, latency and quality`}),` validated by evals, `,t.jsx(n.strong,{children:`redaction and logging`}),` by policy, and `,t.jsx(n.strong,{children:`per-tenant cost attribution`}),`. In interviews, connect it to API gateway and rate limiting fundamentals, then show the token-specific twists: reserve and reconcile, streaming, and failover semantics.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};