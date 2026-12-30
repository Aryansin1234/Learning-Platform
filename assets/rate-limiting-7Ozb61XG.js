import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Rate Limiting`,summary:`Cap how many requests a client can make in a time window to protect services, keep usage fair and control cost.`,level:`Intermediate`,tags:[`token bucket`,`leaky bucket`,`sliding window`,`Redis`,`429`,`Retry-After`,`throttling`],order:4};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,TokenBucket:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`TokenBucket`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Rate limiting controls how many requests a client (user, API key, IP) can make in a given time window, for example 100 requests per second per user or 5 login attempts per minute. Excess requests are rejected with `,t.jsx(n.code,{children:`429 Too Many Requests`}),` or delayed. The main design choices are `,t.jsx(n.strong,{children:`the algorithm`}),`, `,t.jsx(n.strong,{children:`the key`}),` you limit on and `,t.jsx(n.strong,{children:`where the counters live`}),` in a distributed system.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Rate limiting`}),` is the practice of restricting the number of requests a client can send to a system within a defined time window. Once the limit is reached, further requests are `,t.jsx(n.strong,{children:`rejected`}),`, `,t.jsx(n.strong,{children:`queued`}),` or `,t.jsx(n.strong,{children:`slowed down`}),` until the window resets or capacity frees up.`]}),`
`,t.jsx(n.p,{children:`Examples:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`100 requests per second per user on an API.`}),`
`,t.jsx(n.li,{children:`5 login attempts per minute per account.`}),`
`,t.jsx(n.li,{children:`1,000 SMS messages per day per customer.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The limiter decides per request: forward, or reject with 429
flowchart LR
  C([Client]) --> L{"Rate limiter · key = user or API key"}
  L -->|under limit| S[Service]
  L -->|over limit| X["429 Too Many Requests + Retry-After"]
  L -.-> ST[("Counter store · Redis")]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protection from overload and DoS`}),`: a misbehaving client, a retry storm or an attack cannot take the whole service down.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fairness`}),`: one heavy user cannot starve everyone else of shared capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost control`}),`: caps usage of expensive resources (third-party APIs, GPUs, SMS, database queries).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: slows brute-force password guessing, credential stuffing, scraping and enumeration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business rules and compliance`}),`: enforce plan tiers (free: 100 calls/day, pro: 10,000) and contractual quotas.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`where-it-is-used`,children:`Where it is used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Place`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Public APIs`}),t.jsx(n.td,{children:`Per API key quotas on REST and GraphQL APIs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Authentication`}),t.jsx(n.td,{children:`Login, OTP and password reset attempts per account and per IP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Messaging`}),t.jsx(n.td,{children:`Emails, SMS and push notifications per user per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cloud quotas`}),t.jsx(n.td,{children:`Provider API call limits per account, for example AWS API throttling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments`}),t.jsx(n.td,{children:`Transactions or card attempts per card or merchant, to stop card testing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Edge / CDN`}),t.jsx(n.td,{children:`Requests per IP at the edge to block floods and bots`})]})]})]}),`
`,t.jsx(n.h2,{id:`algorithms`,children:`Algorithms`}),`
`,t.jsx(n.h3,{id:`fixed-window-counter`,children:`Fixed window counter`}),`
`,t.jsx(n.p,{children:`Count requests in fixed intervals (for example each calendar minute). Reset the counter at the start of each window.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Simple, one counter per key, very cheap.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Boundary burst problem`}),`: with 100 per minute, a client can send 100 at 11:59:59 and another 100 at 12:00:00, so 200 requests in about one second.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`sliding-window-log`,children:`Sliding window log`}),`
`,t.jsxs(n.p,{children:[`Store a timestamp for `,t.jsx(n.strong,{children:`every`}),` request. On each new request, drop timestamps older than the window and count what remains.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Exact: no boundary burst.`}),`
`,t.jsx(n.li,{children:`Memory heavy: one entry per request per client (100 per minute means up to 100 timestamps per key).`}),`
`]}),`
`,t.jsx(n.h3,{id:`sliding-window-counter`,children:`Sliding window counter`}),`
`,t.jsx(n.p,{children:`Keep counters for the current and previous fixed windows, and weight the previous one by how much of it still overlaps the sliding window:`}),`
`,t.jsx(n.p,{children:t.jsx(n.code,{children:`estimate = previous_count * (1 - elapsed_fraction) + current_count`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Very close to exact for real traffic, with only two counters per key.`}),`
`,t.jsx(n.li,{children:`Used by many production limiters (Cloudflare described using this approach).`}),`
`]}),`
`,t.jsx(n.h3,{id:`token-bucket`,children:`Token bucket`}),`
`,t.jsxs(n.p,{children:[`A bucket holds up to `,t.jsx(n.strong,{children:`capacity`}),` tokens and is refilled at a steady `,t.jsx(n.strong,{children:`rate`}),` (for example 10 tokens per second). Each request takes one token. If the bucket is empty, the request is rejected.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Allows `,t.jsx(n.strong,{children:`bursts`}),` up to the capacity, while enforcing the average rate over time.`]}),`
`,t.jsx(n.li,{children:`Only two values per key: token count and last refill time.`}),`
`,t.jsx(n.li,{children:`The most popular algorithm: used by AWS API Gateway, Stripe and many others.`}),`
`]}),`
`,t.jsx(n.p,{children:`Try it below. Send a burst of requests and watch the bucket drain, then pause and see tokens refill at a steady rate. Change capacity and refill rate to see how burst size and long-term rate are controlled separately.`}),`
`,t.jsx(s,{}),`
`,t.jsx(n.h3,{id:`leaky-bucket`,children:`Leaky bucket`}),`
`,t.jsxs(n.p,{children:[`Requests enter a queue (the bucket) and `,t.jsx(n.strong,{children:`leak out at a constant rate`}),` to the service. If the queue is full, new requests are dropped.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Produces a `,t.jsx(n.strong,{children:`smooth, constant outflow`}),`, good for protecting a backend with fixed capacity.`]}),`
`,t.jsxs(n.li,{children:[`Bursts are `,t.jsx(n.strong,{children:`queued`}),` rather than served immediately, which adds latency; a full queue drops requests.`]}),`
`,t.jsxs(n.li,{children:[`NGINX `,t.jsx(n.code,{children:`limit_req`}),` works on this principle.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Token bucket lets bursts through; leaky bucket smooths them out
flowchart LR
  subgraph TKB [Token bucket]
    R1["Refill: r tokens/sec"] --> B1[("Bucket · capacity b")]
    IN1([Burst of requests]) --> CHK{"Token available?"}
    B1 --> CHK
    CHK -->|yes| OK1[Forward immediately]
    CHK -->|no| NO1[Reject 429]
  end
  subgraph LKB [Leaky bucket]
    IN2([Burst of requests]) --> Q[("Queue · size b")]
    Q -->|"constant rate r"| OK2[Forward to service]
    IN2 -.->|queue full| NO2[Drop]
  end
`})}),`
`,t.jsx(n.h3,{id:`comparison`,children:`Comparison`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Memory per key`}),t.jsx(n.th,{children:`Burst handling`}),t.jsx(n.th,{children:`Accuracy`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fixed window`}),t.jsx(n.td,{children:`1 counter`}),t.jsx(n.td,{children:`Allows up to 2x at window edges`}),t.jsx(n.td,{children:`Low at boundaries`}),t.jsx(n.td,{children:`Simple quotas, daily limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sliding window log`}),t.jsx(n.td,{children:`1 entry per request`}),t.jsx(n.td,{children:`No bursts beyond the limit`}),t.jsx(n.td,{children:`Exact`}),t.jsx(n.td,{children:`Low-volume, strict limits (login attempts)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sliding window counter`}),t.jsx(n.td,{children:`2 counters`}),t.jsx(n.td,{children:`Smoothed, small approximation error`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`General API limits at scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Token bucket`}),t.jsx(n.td,{children:`2 values`}),t.jsx(n.td,{children:`Bursts up to capacity, then steady rate`}),t.jsx(n.td,{children:`High for average rate`}),t.jsx(n.td,{children:`Most APIs, cloud providers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Leaky bucket`}),t.jsx(n.td,{children:`Queue up to size b`}),t.jsx(n.td,{children:`Bursts queued, output constant`}),t.jsx(n.td,{children:`High, smooth output`}),t.jsx(n.td,{children:`Protecting fixed-capacity backends, traffic shaping`})]})]})]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter (X) API`}),`: historically used per-endpoint limits in 15-minute windows, for example 900 requests per 15 minutes for some read endpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS API Gateway`}),`: account-level default throttle of 10,000 requests per second per region with a burst of 5,000, implemented as a token bucket; usage plans add per-key limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Login protection`}),`: typical policies such as 5 failed attempts per 10 minutes per account, then lockout, CAPTCHA or a delay.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDNs (Cloudflare, Akamai, CloudFront with AWS WAF)`}),`: rate-limiting rules per IP or per path at the edge to stop floods before they reach the origin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub API`}),`: 5,000 requests per hour for authenticated users, with remaining quota returned in response headers.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`implementation`,children:`Implementation`}),`
`,t.jsx(n.h3,{id:`where-to-enforce`,children:`Where to enforce`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side`}),`: SDKs throttle themselves and back off. Polite, but never trusted for protection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge / CDN / WAF`}),`: coarse per-IP limits to block floods cheaply.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API gateway or proxy`}),`: per key, per user or per route limits. NGINX (`,t.jsx(n.code,{children:`limit_req`}),`), Envoy (local and global rate limit filters with a rate limit service), Kong (rate limiting plugins).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service level`}),`: fine-grained business limits (per tenant, per expensive operation).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed store`}),`: `,t.jsx(n.strong,{children:`Redis`}),` holds shared counters so all gateway instances see the same totals.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`distributed-rate-limiter-architecture`,children:`Distributed rate limiter architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Many stateless gateway nodes share counters in Redis
flowchart TB
  C1([Clients]) --> LB{{Load balancer}}
  LB --> G1[Gateway node 1]
  LB --> G2[Gateway node 2]
  LB --> G3[Gateway node 3]
  G1 --> RL[("Redis cluster · counters sharded by key")]
  G2 --> RL
  G3 --> RL
  CFG[("Rules config · limits per plan")] -.-> G1
  CFG -.-> G2
  CFG -.-> G3
  G1 --> SVC[Backend services]
  G2 --> SVC
  G3 --> SVC
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Each request is mapped to a `,t.jsx(n.strong,{children:`key`}),`: `,t.jsx(n.code,{children:`user:42`}),`, `,t.jsx(n.code,{children:`apikey:abc`}),`, `,t.jsx(n.code,{children:`ip:1.2.3.4`}),`, possibly plus the route.`]}),`
`,t.jsxs(n.li,{children:[`The gateway runs an `,t.jsx(n.strong,{children:`atomic`}),` check-and-update in Redis (Lua script or `,t.jsx(n.code,{children:`INCR`}),` + `,t.jsx(n.code,{children:`EXPIRE`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Keys are `,t.jsx(n.strong,{children:`sharded`}),` across a Redis cluster, so the load spreads and each key lives on one shard.`]}),`
`,t.jsx(n.li,{children:`Rules (limits per plan or route) are loaded from config and cached on each node.`}),`
`,t.jsxs(n.li,{children:[`If Redis is slow or down, choose a policy: `,t.jsx(n.strong,{children:`fail open`}),` (allow, protect availability) or `,t.jsx(n.strong,{children:`fail closed`}),` (deny, protect the backend). Many systems fall back to a local in-memory limit.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`redis-token-bucket-lua`,children:`Redis token bucket (Lua)`}),`
`,t.jsx(n.p,{children:`A Lua script runs atomically inside Redis, so two gateway nodes can never both spend the last token.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-lua`,children:`-- KEYS[1] = bucket key, e.g. "rl:user:42"
-- ARGV[1] = capacity, ARGV[2] = refill rate (tokens/sec)
-- ARGV[3] = now in ms, ARGV[4] = tokens requested
local capacity = tonumber(ARGV[1])
local rate     = tonumber(ARGV[2])
local now      = tonumber(ARGV[3])
local cost     = tonumber(ARGV[4])

local state  = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens = tonumber(state[1]) or capacity
local ts     = tonumber(state[2]) or now

-- refill based on time elapsed since the last request
local elapsed = math.max(0, now - ts) / 1000
tokens = math.min(capacity, tokens + elapsed * rate)

local allowed = 0
if tokens >= cost then
  tokens = tokens - cost
  allowed = 1
end

redis.call('HSET', KEYS[1], 'tokens', tokens, 'ts', now)
-- drop idle buckets once they would be full again
redis.call('PEXPIRE', KEYS[1], math.ceil(capacity / rate * 1000))

return { allowed, math.floor(tokens) }
`})}),`
`,t.jsxs(n.p,{children:[`A simpler fixed window needs only `,t.jsx(n.code,{children:`INCR key`}),` and, when the result is 1, `,t.jsx(n.code,{children:`EXPIRE key 60`}),`. Wrap both in a script or `,t.jsx(n.code,{children:`MULTI`}),` so the expiry is never lost.`]}),`
`,t.jsx(n.p,{children:`Here is the script above in action, with a bucket of capacity 10 refilling at 5 tokens per second. The first request spends the last token; the next one, 50 ms later, is rejected.`}),`
`,t.jsx(c,{title:`Distributed token bucket: allow, then 429`,height:320,nodes:[{id:`client`,label:`API client`,sub:`key abc`,x:9,y:50,kind:`client`},{id:`gw`,label:`Gateway node 2`,sub:`stateless`,x:38,y:50,kind:`lb`},{id:`redis`,label:`Redis`,sub:`shard for rl:apikey:abc`,x:68,y:18,kind:`cache`},{id:`svc`,label:`Order service`,sub:`backend`,x:86,y:76,kind:`service`}],steps:[{from:`client`,to:`gw`,label:`POST /orders · X-API-Key: abc`,detail:`The gateway maps the request to the limit key rl:apikey:abc and loads the plan rule (10 burst, 5 per second).`},{from:`gw`,to:`redis`,label:`EVALSHA token_bucket rl:apikey:abc`,detail:`One round trip runs the Lua script atomically with capacity, rate, current time in ms and cost 1.`},{from:`redis`,to:`gw`,label:`[1, 0] allowed, 0 tokens left`,tone:`ok`,detail:`The refilled bucket had exactly one token. The script spent it and saved the new state.`},{from:`gw`,to:`svc`,label:`POST /orders`,detail:`Allowed requests are forwarded as normal.`},{from:`svc`,to:`gw`,label:`201 Created`,detail:`The service never knew a limiter was involved.`},{from:`gw`,to:`client`,label:`201 Created · RateLimit-Remaining: 0`,tone:`ok`,detail:`The headers warn the client that its burst allowance is used up.`},{from:`client`,to:`gw`,label:`POST /orders (50 ms later)`,detail:`The client ignores the hint. This request may land on any gateway node; they all share the Redis key.`},{from:`gw`,to:`redis`,label:`EVALSHA token_bucket rl:apikey:abc`,detail:`Only 0.25 tokens refilled in 50 ms, which is less than the cost of 1.`},{from:`redis`,to:`gw`,label:`[0, 0] denied`,tone:`bad`,detail:`The script returns allowed = 0. The backend is never called.`},{from:`gw`,to:`client`,label:`429 Too Many Requests · Retry-After: 1`,tone:`bad`,detail:`The next token arrives in about 150 ms; Retry-After takes whole seconds, so the gateway rounds up to 1.`}]}),`
`,t.jsx(n.h3,{id:`response-headers`,children:`Response headers`}),`
`,t.jsx(n.p,{children:`Tell clients what happened and when to retry:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/json

# Widely deployed headers (earlier IETF drafts, also X-RateLimit-* variants)
RateLimit-Limit: 100
RateLimit-Remaining: 0
RateLimit-Reset: 30

# Current IETF draft format (structured fields)
RateLimit-Policy: "default";q=100;w=60
RateLimit: "default";r=0;t=30
`})}),`
`,t.jsxs(n.p,{children:[`Clients should honour `,t.jsx(n.code,{children:`Retry-After`}),` and use `,t.jsx(n.strong,{children:`exponential backoff with jitter`}),` so rejected clients do not all retry at the same instant.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Client view of a limited request
sequenceDiagram
  participant C as Client
  participant G as Gateway
  participant R as Redis
  C->>G: POST /orders
  G->>R: EVALSHA token_bucket user:42
  R-->>G: allowed=0, tokens=0
  G-->>C: 429 + Retry-After: 2
  Note over C: wait 2s plus random jitter
  C->>G: POST /orders (retry)
  G->>R: EVALSHA token_bucket user:42
  R-->>G: allowed=1, tokens=4
  G-->>C: 201 Created
`})}),`
`,t.jsx(n.h2,{id:`challenges`,children:`Challenges`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global counters`}),`: many nodes and regions need a consistent view. A central store adds latency; per-region counters allow some overshoot. Common compromise: local counters synced periodically, or limits split per region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Atomicity`}),`: read-then-write from two nodes causes races. Use Lua scripts or atomic commands.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fairness`}),`: per-IP limits punish users behind a shared NAT or corporate proxy; per-user limits need authentication first. Often you combine keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Choosing the window and limit`}),`: too strict blocks real users, too loose does not protect. Base limits on measured capacity and real usage percentiles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot keys`}),`: one very busy key can overload a single Redis shard; use local pre-aggregation or token leasing for those.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store failure`}),`: decide fail open vs fail closed in advance.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Protects services from overload, retry storms and DoS`,`Ensures fair use of shared capacity between tenants`,`Controls cost of expensive downstream resources`,`Slows brute-force and scraping attacks`,`Enables plan tiers and monetisation`],cons:[`Legitimate users can be blocked during real spikes`,`Distributed counters add latency and a dependency (Redis)`,`Hard to pick the right limits; static limits drift from real capacity`,`Per-IP limits are unfair behind NAT and easy to bypass with many IPs`,`Needs good client behaviour (backoff) to be effective`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Limit on the `,t.jsx(n.strong,{children:`most meaningful key`}),`: API key or user ID for business limits, IP for unauthenticated endpoints, both for login.`]}),`
`,t.jsx(n.li,{children:`Layer limits: coarse at the edge, per key at the gateway, per operation in the service.`}),`
`,t.jsxs(n.li,{children:[`Return `,t.jsx(n.code,{children:`429`}),` with `,t.jsx(n.code,{children:`Retry-After`}),` and rate-limit headers; document limits publicly.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`token bucket`}),` for general APIs, `,t.jsx(n.strong,{children:`sliding window`}),` for strict security limits.`]}),`
`,t.jsxs(n.li,{children:[`Make checks `,t.jsx(n.strong,{children:`atomic`}),` and keep them fast (one Redis round trip).`]}),`
`,t.jsx(n.li,{children:`Monitor 429 rates per key and route; alert on sudden changes.`}),`
`,t.jsxs(n.li,{children:[`Treat `,t.jsx(n.strong,{children:`rate limiting`}),` (per client fairness) and `,t.jsx(n.strong,{children:`load shedding`}),` (protecting the server when it is overloaded regardless of client) as separate tools.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IETF RateLimit header fields`}),`: the HTTPAPI working group draft defines standard `,t.jsx(n.code,{children:`RateLimit-Policy`}),` and `,t.jsx(n.code,{children:`RateLimit`}),` headers (structured fields) so clients can read quotas uniformly instead of parsing vendor-specific `,t.jsx(n.code,{children:`X-RateLimit-*`}),` headers. Earlier drafts' `,t.jsx(n.code,{children:`RateLimit-Limit`}),` / `,t.jsx(n.code,{children:`-Remaining`}),` / `,t.jsx(n.code,{children:`-Reset`}),` are already widely used.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GCRA (Generic Cell Rate Algorithm)`}),`: a token-bucket equivalent that stores a single timestamp per key (the theoretical arrival time). Popular in Redis-based limiters such as the `,t.jsx(n.code,{children:`redis-cell`}),` module and several open source libraries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adaptive concurrency limits`}),`: instead of fixed numbers, the limit adjusts from observed latency, borrowing from TCP congestion control. Netflix's `,t.jsx(n.code,{children:`concurrency-limits`}),` library and Envoy's adaptive concurrency filter are well-known examples.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token-based limits for LLM APIs`}),`: model providers (OpenAI, Anthropic, Azure OpenAI and others) limit `,t.jsx(n.strong,{children:`tokens per minute`}),` as well as requests per minute, and AI gateways enforce token budgets per team or key, because one request can cost 10 tokens or 100,000.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Rate limiting`}),t.jsx(n.th,{children:`Throttling`}),t.jsx(n.th,{children:`Load shedding`}),t.jsx(n.th,{children:`Circuit breaker`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Goal`}),t.jsx(n.td,{children:`Cap requests per client per window`}),t.jsx(n.td,{children:`Slow down rather than reject`}),t.jsx(n.td,{children:`Drop work when the server is overloaded`}),t.jsx(n.td,{children:`Stop calling a failing dependency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decided by`}),t.jsx(n.td,{children:`Client key and quota`}),t.jsx(n.td,{children:`Client key and quota`}),t.jsx(n.td,{children:`Server health (CPU, queue, latency)`}),t.jsx(n.td,{children:`Downstream error rate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Response`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`429`})}),t.jsx(n.td,{children:`Delay or queue`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`503`})}),t.jsx(n.td,{children:`Fast failure or fallback`})]})]})]}),`
`,t.jsx(n.p,{children:`The terms overlap in practice; many people use "throttling" and "rate limiting" interchangeably.`}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`toll booth on a highway`}),`. Only so many cars can pass per minute. A token bucket is a booth that lets a short queue of cars through quickly if it has been quiet, then settles to a steady pace. A leaky bucket is a ramp meter that releases one car every few seconds no matter how many are waiting. Cars that arrive when the waiting area is full are turned away (429).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`What is rate limiting and why is it needed?`,children:t.jsxs(n.p,{children:[`Rate limiting restricts how many requests a client can make in a time window, rejecting or delaying the excess. It protects services from `,t.jsx(n.strong,{children:`overload and DoS`}),`, ensures `,t.jsx(n.strong,{children:`fairness`}),` between users, `,t.jsx(n.strong,{children:`controls cost`}),` of expensive resources, adds `,t.jsx(n.strong,{children:`security`}),` against brute force and scraping, and enforces `,t.jsx(n.strong,{children:`business plan quotas`}),`.`]})}),`
`,t.jsx(o,{q:`What are the common rate limiting algorithms?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fixed window`}),`: counter per interval. Cheap, but allows double bursts at window boundaries (100 at 11:59 + 100 at 12:00).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sliding window log`}),`: timestamp per request. Exact, but memory heavy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sliding window counter`}),`: weighted current + previous window counters. Accurate enough, two counters per key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token bucket`}),`: tokens refill at rate r up to capacity b; each request spends one. Allows bursts, most popular.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leaky bucket`}),`: queue drained at a constant rate. Smooth output, bursts are queued or dropped.`]}),`
`]})}),`
`,t.jsx(o,{q:`How would you implement rate limiting in a distributed system?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep gateway nodes `,t.jsx(n.strong,{children:`stateless`}),` and store counters in a shared, fast store such as `,t.jsx(n.strong,{children:`Redis`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Make updates `,t.jsx(n.strong,{children:`atomic`}),`: `,t.jsx(n.code,{children:`INCR`}),` + `,t.jsx(n.code,{children:`EXPIRE`}),` for fixed windows, or a `,t.jsx(n.strong,{children:`Lua script`}),` for token bucket or sliding window, so concurrent nodes cannot race.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard`}),` keys across a Redis cluster; each key maps to one shard.`]}),`
`,t.jsxs(n.li,{children:[`Reduce latency with `,t.jsx(n.strong,{children:`local caches or token leasing`}),` (a node grabs a batch of tokens and spends them locally) for hot keys.`]}),`
`,t.jsx(n.li,{children:`For multiple regions, either split the limit per region or accept slight overshoot with asynchronous sync.`}),`
`,t.jsxs(n.li,{children:[`Decide `,t.jsx(n.strong,{children:`fail open vs fail closed`}),` if Redis is unavailable, often falling back to a local limit.`]}),`
`]})}),`
`,t.jsxs(o,{q:`Token bucket vs leaky bucket: what is the difference?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Token bucket`}),` controls the `,t.jsx(n.strong,{children:`average rate`}),` while allowing `,t.jsx(n.strong,{children:`bursts`}),` up to the bucket capacity: requests pass immediately as long as tokens exist. `,t.jsx(n.strong,{children:`Leaky bucket`}),` controls the `,t.jsx(n.strong,{children:`output rate`}),`: requests are queued and released at a constant pace, so bursts are smoothed (added latency) or dropped when the queue is full.`]}),t.jsx(n.p,{children:`Use token bucket for user-facing APIs where short bursts are fine. Use leaky bucket to protect a backend that can only process a fixed rate, or for traffic shaping.`})]}),`
`,t.jsxs(o,{q:`Where should rate limiting be applied?`,children:[t.jsx(n.p,{children:`In layers:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge / CDN / WAF`}),`: per-IP limits to absorb floods cheaply.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API gateway`}),`: per API key, user or route, using a shared store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service`}),`: fine-grained limits on expensive operations or per tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auth endpoints`}),`: strict limits per account and per IP against brute force.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client SDKs`}),`: self-throttling and backoff, as a courtesy, never as protection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outbound`}),`: limit your own calls to third-party APIs to stay within their quotas.`]}),`
`]})]}),`
`,t.jsx(o,{q:`Design a rate limiter for a public API.`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Requirements`}),`: limits per API key and plan (for example 100 rps, 10,000 per day), low added latency, works across many gateway nodes, clear errors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key`}),`: API key (or user ID), optionally plus route; per-IP for unauthenticated calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Algorithm`}),`: token bucket for per-second limits (allows small bursts), fixed or sliding window for daily quotas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage`}),`: Redis cluster, sharded by key, atomic Lua script, TTLs to clean up idle keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Placement`}),`: middleware in the API gateway; rules loaded from config per plan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Response`}),`: `,t.jsx(n.code,{children:`429 Too Many Requests`}),` with `,t.jsx(n.code,{children:`Retry-After`}),` and `,t.jsx(n.code,{children:`RateLimit`}),` headers; clients use `,t.jsx(n.strong,{children:`exponential backoff with jitter`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resilience`}),`: fail open with a local fallback limit if Redis is down; monitor 429s and Redis latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: local token leasing for hot keys, per-region limits for multi-region.`]}),`
`]})}),`
`,t.jsx(o,{q:`How do you handle the fixed window boundary burst problem?`,children:t.jsxs(n.p,{children:[`Switch to a `,t.jsx(n.strong,{children:`sliding window counter`}),` (weights the previous window's count by its remaining overlap), a `,t.jsx(n.strong,{children:`sliding window log`}),` (exact but memory heavy), or a `,t.jsx(n.strong,{children:`token bucket`}),` whose capacity caps the maximum burst. All three prevent a client from doubling its allowance across a window boundary.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Rate limiting = `,t.jsx(n.strong,{children:`cap requests per key per window`}),`. In interviews name the algorithms and their trade-offs (token bucket is the default answer), the key you limit on, atomic counters in Redis with Lua, `,t.jsx(n.code,{children:`429`}),` + `,t.jsx(n.code,{children:`Retry-After`}),`, backoff with jitter, and fail open vs fail closed.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};