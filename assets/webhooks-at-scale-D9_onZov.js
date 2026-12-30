import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Webhooks at Scale`,summary:`Building the provider side of webhooks: fan-out, per-tenant queues, fair scheduling, retries, dead letters, circuit breakers, SSRF-safe egress, observability and replay.`,level:`Advanced`,tags:[`webhooks`,`fan-out`,`retries`,`exponential backoff`,`dead-letter queue`,`circuit breaker`,`SSRF`,`egress IPs`,`HMAC`,`Standard Webhooks`,`multi-tenant`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Sending one webhook is an HTTP POST. Sending `,t.jsx(n.strong,{children:`billions`}),` of them to `,t.jsx(n.strong,{children:`hundreds of thousands of customer endpoints`}),` you do not control is a distributed systems problem. A webhook delivery platform turns internal events into `,t.jsx(n.strong,{children:`per-endpoint messages`}),`, queues them so `,t.jsx(n.strong,{children:`one slow or broken customer cannot delay everyone else`}),`, delivers `,t.jsx(n.strong,{children:`at least once`}),` with `,t.jsx(n.strong,{children:`signed payloads`}),`, retries with `,t.jsx(n.strong,{children:`exponential backoff and jitter`}),`, trips a `,t.jsx(n.strong,{children:`circuit breaker`}),` on failing endpoints, sends traffic through `,t.jsx(n.strong,{children:`SSRF-safe egress proxies with static IPs`}),`, and records every attempt so customers can `,t.jsx(n.strong,{children:`inspect and replay`}),` deliveries.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`webhook`}),` is an HTTP callback: when something happens in the provider's system (a payment succeeded, a repository was pushed to, an order shipped), the provider sends an HTTP request to a URL the customer registered. This page covers the `,t.jsx(n.strong,{children:`provider side`}),` at scale. For webhook basics and how to build a robust `,t.jsx(n.strong,{children:`receiver`}),`, see `,t.jsx(n.a,{href:`#/communication/webhooks`,children:`Webhooks`}),`.`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`webhook delivery platform`}),` is the internal service that owns:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Subscriptions`}),`: which endpoints want which event types, per tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out`}),`: turning one event into one message per matching endpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delivery`}),`: queuing, scheduling, sending, retrying and recording attempts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety`}),`: signing, SSRF protection, egress control, rate limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-service`}),`: a portal and API for endpoints, secrets, logs and replay.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Webhooks are part of your API`}),`: customers build revenue-critical workflows on them (fulfil an order when payment succeeds). Missed or very late events are outages for them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You do not control the receivers`}),`: endpoints are slow, down, misconfigured, behind firewalls, or return 200 without doing anything. The platform must stay healthy anyway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-tenancy is the core problem`}),`: one large customer with a dead endpoint can generate millions of retries; without isolation that backlog delays every other customer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security exposure`}),`: you are making outbound requests to arbitrary user-supplied URLs from inside your network, the textbook setup for `,t.jsx(n.strong,{children:`SSRF`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`requirements-and-estimates`,children:`Requirements and estimates`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Customers register endpoints, choose event types, and get a signing secret.`}),`
`,t.jsxs(n.li,{children:[`Every matching event is delivered `,t.jsx(n.strong,{children:`at least once`}),`, signed, with a stable event id.`]}),`
`,t.jsx(n.li,{children:`Failed deliveries are retried automatically for a bounded period, then dead-lettered and surfaced.`}),`
`,t.jsxs(n.li,{children:[`Customers can view attempts (status, latency, response snippet) and `,t.jsx(n.strong,{children:`replay`}),` events.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Isolation`}),`: one tenant's failures never delay another tenant's deliveries beyond a small bound.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: p99 delivery latency of a few seconds to healthy endpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: an accepted event is never lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: no requests to internal networks, published static egress IPs, verifiable signatures.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Assumption`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Events`}),t.jsx(n.td,{children:`500M per day`}),t.jsx(n.td,{children:`about 5,800 per second average, peaks of 20K per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan-out`}),t.jsx(n.td,{children:`average 2 matching endpoints per event`}),t.jsx(n.td,{children:`about 12K deliveries per second average`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failure rate`}),t.jsx(n.td,{children:`5% of first attempts fail, average 3 retries each`}),t.jsx(n.td,{children:`about 1.8K extra attempts per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Worker concurrency`}),t.jsx(n.td,{children:`p50 endpoint latency 300 ms, long tail to the 15 s timeout`}),t.jsx(n.td,{children:`tens of thousands of in-flight requests: needs async I/O`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Attempt log`}),t.jsx(n.td,{children:`about 2 KB per attempt including truncated response`}),t.jsx(n.td,{children:`roughly 2.4 TB per day before compression`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retention`}),t.jsx(n.td,{children:`30 days of events for replay`}),t.jsx(n.td,{children:`tens of TB in object or columnar storage`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~12K/s`,label:`average deliveries for 500M events per day with 2x fan-out`},{value:`10-30 s`,label:`typical per-attempt timeout providers allow receivers`},{value:`~3 days`,label:`typical retry window before giving up (Stripe retries live events for up to three days)`},{value:`1 slow endpoint`,label:`can hold thousands of worker slots if concurrency is not capped`},{value:`2xx only`,label:`counts as success; redirects and everything else are failures`}]}),`
`,t.jsx(n.h2,{id:`high-level-architecture`,children:`High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Provider-side webhook platform: durable intake, fan-out, per-endpoint scheduling, safe egress
flowchart LR
  SVC["Product services"] -->|"outbox or CDC"| BUS[["Event bus: Kafka"]]
  BUS --> FAN["Fan-out service"]
  FAN --> SUBS[("Subscriptions and endpoints")]
  FAN --> MSG[("Message store")]
  FAN --> SCH["Scheduler: per-endpoint queues"]
  SCH --> W["Delivery workers"]
  W --> EG["Egress proxy: SSRF filter, static IPs"]
  EG --> EP(["Customer endpoints"])
  W --> ATT[("Attempt log")]
  W -->|"exhausted retries"| DLQ[("Dead letters")]
  ATT --> PORTAL["Portal and API: logs, replay"]
  PORTAL -->|"replay"| SCH
  W --> CB["Endpoint health and circuit breaker"]
  CB --> SCH
`})}),`
`,t.jsx(n.h3,{id:`1-durable-intake`,children:`1. Durable intake`}),`
`,t.jsxs(n.p,{children:[`Product services must not call customer URLs directly, and must not lose events if the webhook platform is down. Use the `,t.jsx(n.strong,{children:`transactional outbox`}),` pattern or change data capture: the business transaction writes an event row in the same database transaction, and a relay publishes it to Kafka. Each event gets a globally unique, stable `,t.jsx(n.strong,{children:`event id`}),`. See `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queues`}),` and `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),`.`]}),`
`,t.jsx(n.h3,{id:`2-fan-out`,children:`2. Fan-out`}),`
`,t.jsxs(n.p,{children:[`The fan-out service consumes events, looks up subscriptions for the tenant and event type (cached aggressively, since subscriptions change rarely), and creates one `,t.jsx(n.strong,{children:`message`}),` per matching endpoint. Store the payload `,t.jsx(n.strong,{children:`once`}),` and reference it from each message, so a 100-endpoint fan-out does not copy the body 100 times.`]}),`
`,t.jsx(n.h3,{id:`3-per-endpoint-queues-and-the-scheduler`,children:`3. Per-endpoint queues and the scheduler`}),`
`,t.jsx(n.p,{children:`This is the heart of the design. A single shared FIFO queue fails badly: when one endpoint times out, its retries clog the queue and everyone's latency grows. Instead:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Messages are grouped into `,t.jsx(n.strong,{children:`logical queues per endpoint`}),` (or per tenant, then per endpoint).`]}),`
`,t.jsxs(n.li,{children:[`The scheduler hands work to workers using `,t.jsx(n.strong,{children:`fair scheduling`}),` across queues: round-robin or `,t.jsx(n.strong,{children:`weighted fair queuing`}),`, so a tenant with a million pending messages gets its fair share of throughput, not all of it.`]}),`
`,t.jsxs(n.li,{children:[`Each endpoint has a `,t.jsx(n.strong,{children:`concurrency cap`}),` (for example 10 to 50 in-flight requests) and optionally a `,t.jsx(n.strong,{children:`rate limit`}),` the customer can configure. A slow endpoint can only ever occupy its own slots.`]}),`
`,t.jsxs(n.li,{children:[`Retries go into a `,t.jsx(n.strong,{children:`delay structure`}),` (a timer wheel, a sorted set by next-attempt time, or delayed queues), not back into the head of the line.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Implementation options: a database table indexed by `,t.jsx(n.code,{children:`(endpoint_id, next_attempt_at)`}),` polled with `,t.jsx(n.code,{children:`SELECT ... FOR UPDATE SKIP LOCKED`}),`; Redis sorted sets per endpoint; Kafka for intake plus a separate retry store; or a managed queue with per-group fairness such as SQS FIFO message groups. Very large platforms use `,t.jsx(n.strong,{children:`shuffle sharding`}),`: each tenant is mapped to a small random subset of worker pools, so one bad tenant can only affect the few other tenants that share exactly that subset.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Fairness: each endpoint has its own lane with a concurrency cap
flowchart TB
  IN["New and retry messages"] --> Q1["Endpoint A queue: healthy"]
  IN --> Q2["Endpoint B queue: 2M backlog, timing out"]
  IN --> Q3["Endpoint C queue: healthy"]
  Q1 -->|"cap 20 in flight"| RR{"Fair scheduler"}
  Q2 -->|"cap 5, breaker half-open"| RR
  Q3 -->|"cap 20 in flight"| RR
  RR --> POOL["Shared worker pool"]
`})}),`
`,t.jsx(n.h3,{id:`4-delivery-workers`,children:`4. Delivery workers`}),`
`,t.jsxs(n.p,{children:[`Workers are I/O bound: most of their time is waiting on remote servers. Use `,t.jsx(n.strong,{children:`async HTTP clients`}),` (event loops, virtual threads, goroutines) with connection pooling per endpoint host, and strict `,t.jsx(n.strong,{children:`timeouts`}),` for connect, TLS handshake and total response (for example 5 s connect, 15 s total). Each attempt:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Loads payload and endpoint config (URL, secret, custom headers).`}),`
`,t.jsx(n.li,{children:`Builds headers: event id, timestamp, signature.`}),`
`,t.jsx(n.li,{children:`Sends through the egress proxy.`}),`
`,t.jsxs(n.li,{children:[`Classifies the result: `,t.jsx(n.strong,{children:`2xx`}),` is success; anything else, including 3xx redirects, timeouts, TLS and DNS errors, is a failure.`]}),`
`,t.jsx(n.li,{children:`Writes the attempt record and either marks the message delivered, schedules the next retry, or dead-letters it.`}),`
`]}),`
`,t.jsx(n.h3,{id:`5-signing`,children:`5. Signing`}),`
`,t.jsxs(n.p,{children:[`Sign every request so receivers can verify it came from you and was not replayed. The `,t.jsx(n.strong,{children:`Standard Webhooks`}),` specification (backed by several webhook providers) uses `,t.jsx(n.code,{children:`webhook-id`}),`, `,t.jsx(n.code,{children:`webhook-timestamp`}),` and `,t.jsx(n.code,{children:`webhook-signature`}),` headers with HMAC-SHA256 over the id, timestamp and body.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import base64, hashlib, hmac, time

def sign(secret: bytes, msg_id: str, body: bytes, ts: int | None = None) -> dict:
    ts = ts or int(time.time())
    to_sign = f"{msg_id}.{ts}.".encode() + body
    sig = base64.b64encode(hmac.new(secret, to_sign, hashlib.sha256).digest()).decode()
    return {
        "webhook-id": msg_id,              # stable across retries: receivers dedupe on it
        "webhook-timestamp": str(ts),      # receivers reject if too old (replay protection)
        "webhook-signature": f"v1,{sig}",  # space-separated list allows key rotation
    }
`})}),`
`,t.jsxs(n.p,{children:[`Support `,t.jsx(n.strong,{children:`secret rotation`}),` by signing with both the old and new secrets for an overlap period. Offer `,t.jsx(n.strong,{children:`mTLS`}),` or OAuth client credentials for customers that need stronger authentication. See `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`secrets management`}),`.`]}),`
`,t.jsx(n.h2,{id:`retries-backoff-and-dead-letters`,children:`Retries, backoff and dead letters`}),`
`,t.jsx(n.h3,{id:`retry-schedule`,children:`Retry schedule`}),`
`,t.jsxs(n.p,{children:[`Retry with `,t.jsx(n.strong,{children:`exponential backoff plus jitter`}),`, so that thousands of messages that failed together during a customer outage do not all retry at the same instant when it recovers.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-ts`,children:`// Exponential backoff with full jitter, capped, over a bounded window
const BASE_MS = 5_000;
const CAP_MS = 6 * 60 * 60 * 1000;       // never wait more than 6 h between attempts
const MAX_ATTEMPTS = 15;                 // with full jitter, about a day of retries in total

export function nextDelayMs(attempt: number): number | null {
  if (attempt >= MAX_ATTEMPTS) return null;          // give up: dead-letter
  const exp = Math.min(CAP_MS, BASE_MS * 2 ** attempt);
  return Math.floor(Math.random() * exp);            // full jitter
}

export function shouldRetry(status: number | 'timeout' | 'network'): boolean {
  if (status === 'timeout' || status === 'network') return true;
  if (status === 410) return false;                  // receiver says endpoint is gone
  return status >= 300;                              // anything not 2xx
}
`})}),`
`,t.jsx(n.p,{children:`Many providers publish a fixed schedule instead, such as immediately, then 5 seconds, 5 minutes, 30 minutes, 2 hours, 5 hours, 10 hours and 10 hours again (the default Svix schedule). A published schedule is easier for customers to reason about.`}),`
`,t.jsx(n.h3,{id:`honour-backpressure-signals`,children:`Honour backpressure signals`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`429 Too Many Requests`}),` or `,t.jsx(n.strong,{children:`503`}),` with a `,t.jsx(n.code,{children:`Retry-After`}),` header: respect it, and lower that endpoint's concurrency.`]}),`
`,t.jsxs(n.li,{children:[`Rising latency: adaptively reduce in-flight requests (AIMD, like TCP congestion control). See `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`backpressure`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`410 Gone`}),`: many providers treat it as "disable this endpoint".`]}),`
`]}),`
`,t.jsx(n.h3,{id:`message-lifecycle`,children:`Message lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Pending
  Pending --> Sending: scheduler picks it
  Sending --> Delivered: 2xx response
  Sending --> Retrying: timeout, 5xx, 4xx, network error
  Retrying --> Sending: backoff elapsed
  Retrying --> DeadLettered: attempts or window exhausted
  Retrying --> Paused: endpoint circuit open
  Paused --> Retrying: endpoint recovers
  DeadLettered --> Pending: manual or bulk replay
  Delivered --> Pending: replay requested
  Delivered --> [*]
`})}),`
`,t.jsx(n.h3,{id:`dead-letters`,children:`Dead letters`}),`
`,t.jsxs(n.p,{children:[`When retries are exhausted, the message moves to a `,t.jsx(n.strong,{children:`dead-letter`}),` state, not into the void. Surface it in the portal, alert the customer by email, and keep it for the replay retention window. Dead letters are a product feature: they are how customers recover after fixing their endpoint.`]}),`
`,t.jsx(n.h2,{id:`circuit-breaking-and-endpoint-health`,children:`Circuit breaking and endpoint health`}),`
`,t.jsx(n.p,{children:`Track per-endpoint health: success rate, consecutive failures, p95 latency, time since last success.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Closed`}),`: normal delivery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open`}),`: after a run of failures (for example 100 consecutive or under 10% success over 15 minutes), stop sending new attempts; messages accumulate as paused. This frees workers and stops hammering a struggling customer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Half-open`}),`: periodically send one probe message. On success, ramp concurrency back up gradually; on failure, stay open.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disabled`}),`: after failing continuously for days, disable the endpoint and notify the customer. The customer re-enables it and replays what was missed.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`resilience patterns`}),` for circuit breaker fundamentals.`]}),`
`,t.jsx(n.p,{children:`Step through a delivery to a failing endpoint, from fan-out to circuit breaker and eventual recovery.`}),`
`,t.jsx(l,{title:`One event, two endpoints: success, retries, breaker, recovery`,height:400,nodes:[{id:`bus`,label:`Kafka`,sub:`events topic`,x:8,y:50,kind:`queue`},{id:`fan`,label:`Fan-out`,sub:`match subscriptions`,x:28,y:50,kind:`service`},{id:`sch`,label:`Scheduler`,sub:`per-endpoint queues`,x:48,y:22,kind:`queue`},{id:`wrk`,label:`Worker`,sub:`async HTTP`,x:48,y:78,kind:`worker`},{id:`eg`,label:`Egress proxy`,sub:`SSRF filter, static IP`,x:70,y:50,kind:`lb`},{id:`epa`,label:`Endpoint A`,sub:`healthy`,x:92,y:20,kind:`external`},{id:`epb`,label:`Endpoint B`,sub:`returning 503`,x:92,y:80,kind:`external`}],steps:[{from:`bus`,to:`fan`,label:`invoice.paid evt_9f2`,detail:`The billing service wrote the event through its outbox. Fan-out consumes it from Kafka.`},{from:`fan`,to:`sch`,label:`2 messages: A and B`,detail:`Two endpoints of this tenant subscribe to invoice.paid. Fan-out stores the payload once and enqueues one message per endpoint in their own lanes.`},{from:`sch`,to:`wrk`,label:`dispatch A and B`,detail:`The fair scheduler hands both messages to workers. Each endpoint is under its concurrency cap.`},{from:`wrk`,to:`eg`,label:`POST signed, webhook-id evt_9f2`,detail:`The worker signs the body with each endpoint secret and sends both requests through the egress proxy, which resolves DNS, rejects private IPs and uses the published static egress addresses.`},{from:`eg`,to:`epa`,label:`200 OK in 180 ms`,tone:`ok`,detail:`Endpoint A succeeds. The attempt is logged and the message is marked delivered.`},{from:`eg`,to:`epb`,label:`503 after 2 s`,tone:`bad`,detail:`Endpoint B is down for a deploy. The attempt is logged with the status and a truncated response body.`},{from:`wrk`,to:`sch`,label:`retry B in about 5 s plus jitter`,tone:`warn`,detail:`The message goes into the delay structure, not back to the head of a shared queue, so Endpoint A and other tenants are not affected.`},{from:`sch`,to:`sch`,label:`breaker open for B`,tone:`warn`,detail:`After many consecutive failures on B across thousands of messages, the breaker opens. New messages for B are paused instead of burning worker slots.`},{from:`sch`,to:`wrk`,label:`half-open probe to B`,detail:`Minutes later the scheduler sends one probe. B is back and returns 200.`},{from:`wrk`,to:`epb`,label:`drain backlog, ramp up`,tone:`ok`,detail:`The breaker closes and paused messages drain with gradually increasing concurrency so the recovering endpoint is not flooded. Receivers dedupe by webhook-id if a message arrives twice.`}]}),`
`,t.jsx(n.h2,{id:`delivery-sequence-with-retry`,children:`Delivery sequence with retry`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant P as Product service
  participant K as Kafka
  participant F as Fan-out
  participant S as Scheduler
  participant W as Worker
  participant E as Customer endpoint
  P->>K: event via outbox
  K->>F: consume event
  F->>S: enqueue message per endpoint
  S->>W: dispatch
  W->>E: POST with signature headers
  E-->>W: 500 Internal Server Error
  W->>S: schedule retry with backoff
  Note over S: waits, other endpoints keep flowing
  S->>W: dispatch retry
  W->>E: POST same webhook-id
  E-->>W: 200 OK
  W->>S: mark delivered, log attempt
`})}),`
`,t.jsx(n.h2,{id:`ordering-and-delivery-guarantees`,children:`Ordering and delivery guarantees`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At-least-once`}),` is the realistic guarantee: a worker can crash after the receiver processed the request but before the result was recorded. Always send a `,t.jsx(n.strong,{children:`stable event id`}),` and tell receivers to deduplicate. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ordering is not guaranteed`}),` by default. Strict per-endpoint FIFO means one failing message blocks every later one (head-of-line blocking). Most providers do not order, include a timestamp or sequence number, and advise receivers to fetch current state from the API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thin vs fat payloads`}),`: thin events ("invoice 123 changed") make ordering and staleness irrelevant because the receiver fetches the latest state; fat events (full object) save an API call but can arrive out of order.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`egress-and-ssrf-protection`,children:`Egress and SSRF protection`}),`
`,t.jsxs(n.p,{children:[`Customers type in any URL, including `,t.jsx(n.code,{children:`http://169.254.169.254/latest/meta-data/`}),` (cloud metadata), `,t.jsx(n.code,{children:`http://localhost:6379`}),` or `,t.jsx(n.code,{children:`http://10.0.3.7/admin`}),`. Without protection your webhook workers become a proxy into your private network.`]}),`
`,t.jsx(n.p,{children:`Defences, in layers:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate after DNS resolution`}),`, not on the hostname string. Block loopback, RFC 1918 private ranges, link-local (including `,t.jsx(n.code,{children:`169.254.169.254`}),`), carrier-grade NAT, multicast, IPv6 loopback, unique local and link-local ranges, and IPv4-mapped IPv6 forms of all of these.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin the resolved IP`}),` for the connection so a second DNS lookup cannot return an internal address (`,t.jsx(n.strong,{children:`DNS rebinding`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not follow redirects`}),`, or re-validate every hop. Treat 3xx as failure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Restrict ports and schemes`}),`: HTTPS, maybe HTTP, ports 443 and 80 or an allowlist.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run workers in an isolated network`}),` with no route to internal services, and send all traffic through an `,t.jsx(n.strong,{children:`egress proxy`}),` that enforces the rules centrally. Stripe open-sourced `,t.jsx(n.strong,{children:`Smokescreen`}),`, an HTTP CONNECT proxy built for exactly this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static egress IPs`}),` via NAT gateways, published to customers so they can allowlist you. See `,t.jsx(n.a,{href:`#/traffic-edge/nat-vpn-networking`,children:`NAT, VPN and networking`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cap response size`}),` read from receivers and never render their responses unsafely in your portal.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Dialer control hook: reject connections to non-public addresses after resolution
func safeControl(network, address string, _ syscall.RawConn) error {
    host, _, err := net.SplitHostPort(address)
    if err != nil {
        return err
    }
    ip := net.ParseIP(host)
    if ip == nil || ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast() ||
        ip.IsLinkLocalMulticast() || ip.IsMulticast() || ip.IsUnspecified() {
        return fmt.Errorf("blocked destination %s", ip)
    }
    return nil
}

var client = &http.Client{
    Timeout: 15 * time.Second,
    Transport: &http.Transport{
        DialContext: (&net.Dialer{Timeout: 5 * time.Second, Control: safeControl}).DialContext,
    },
    CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
}
`})}),`
`,t.jsx(n.p,{children:`Because the check runs at dial time on the actual IP, it also defeats DNS rebinding. Add explicit checks for carrier-grade NAT and other special ranges that the standard library helpers do not cover.`}),`
`,t.jsx(n.h2,{id:`data-model`,children:`Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  TENANT ||--o{ ENDPOINT : owns
  ENDPOINT ||--o{ SUBSCRIPTION : has
  EVENT ||--o{ MESSAGE : "fans out to"
  ENDPOINT ||--o{ MESSAGE : receives
  MESSAGE ||--o{ ATTEMPT : "tried as"
  TENANT {
    string id
    int rate_limit
  }
  ENDPOINT {
    string id
    string url
    string secret_ref
    string status
  }
  SUBSCRIPTION {
    string endpoint_id
    string event_type
  }
  EVENT {
    string id
    string type
    string payload_ref
  }
  MESSAGE {
    string id
    string status
    int attempts
    timestamp next_attempt_at
  }
  ATTEMPT {
    string message_id
    int status_code
    int latency_ms
  }
`})}),`
`,t.jsx(n.p,{children:`Hot tables (messages due for delivery) belong in a fast store partitioned by endpoint; attempt logs are append-only and large, so they go to a columnar or log store with a retention policy; payloads go to object storage or a blob column referenced by id.`}),`
`,t.jsx(n.h2,{id:`observability`,children:`Observability`}),`
`,t.jsx(n.p,{children:`Customers and your on-call team both need visibility.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-endpoint metrics`}),`: success rate, attempts per message, p50 and p99 latency, status code mix, breaker state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform metrics`}),`: end-to-end delay from event creation to first attempt, `,t.jsx(n.strong,{children:`age of the oldest pending message`}),` per lane (better than queue depth), worker saturation, egress proxy rejections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fairness SLO`}),`: the 99th percentile delivery delay for healthy endpoints must stay low even while some tenants have huge backlogs. Alert on this, not only on global averages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Attempt log in the portal`}),`: request headers, body, response status, truncated response body, timing. This cuts support tickets dramatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tracing`}),`: propagate a trace id from the originating API call into the event and the delivery attempt. See `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`monitoring`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`replay`,children:`Replay`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single message replay`}),` from the portal or API, with the `,t.jsx(n.strong,{children:`same webhook-id`}),` so receivers can dedupe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bulk recovery`}),`: "resend all failed messages to this endpoint since Tuesday 10:00", typically after re-enabling a disabled endpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event retrieval API`}),`: let customers list events by time and type and pull missed ones, a pull-based safety net for push delivery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate-limit replays`}),` and run them in a lower-priority lane so a big replay does not starve live traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: keep events and payloads for a fixed window (for example 30 days) and say so clearly.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),`: signs events with a timestamped HMAC signature header, retries live-mode events with exponential backoff for up to three days, and lets customers view and resend events from the dashboard. It open-sourced Smokescreen for SSRF-safe egress.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub`}),`: shows recent deliveries with request and response details for each webhook and supports manual redelivery; failed deliveries are not automatically retried.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shopify`}),`: delivers through HTTP, Amazon EventBridge or Google Cloud Pub/Sub, letting high-volume apps receive webhooks into a queue they operate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Svix`}),`: a webhook-sending service (also open source) that implements per-endpoint retries, a published retry schedule, signing compatible with Standard Webhooks, and a customer portal.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`Dedicated delivery platform`,consTitle:`Costs and trade-offs`,pros:[`Tenant isolation: one broken endpoint cannot delay everyone else`,`Consistent signing, retries and security for every product team`,`Customers get logs, replay and alerts, so fewer support tickets`,`Safe egress with SSRF protection and static IPs in one place`,`Scales horizontally: stateless workers over a durable message store`],cons:[`Significant infrastructure: scheduler, stores, proxy, portal`,`At-least-once only; receivers must dedupe`,`Ordering is hard and usually not offered`,`Attempt logs are large and need retention management`,`Building it in-house competes with buying a webhook service`]}),`
`,t.jsx(n.h2,{id:`when-to-use-it-and-when-not`,children:`When to use it (and when not)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build a platform`}),` when many teams emit webhooks, when you have thousands of tenants, or when webhook reliability is contractual.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a managed webhook service`}),` when webhooks are important but not your core business and you want portals and retries quickly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offer alternatives`}),` for high-volume customers: delivery into their cloud queue (EventBridge, Pub/Sub), or a streaming or polling API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` call customer URLs synchronously from request handlers, ever.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outbox for intake`}),`, stable event ids, at-least-once delivery, receivers dedupe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-endpoint lanes`}),` with concurrency caps and fair scheduling; shuffle sharding for very large fleets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exponential backoff with jitter`}),`, a published schedule, and respect for `,t.jsx(n.code,{children:`Retry-After`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Circuit breakers`}),` per endpoint, automatic disablement after a long outage, and email alerts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SSRF protection at dial time`}),`, no redirects, isolated network, egress proxy, static published IPs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sign with timestamps`}),`, support secret rotation, follow the Standard Webhooks headers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short timeouts`}),` and advise receivers to respond 2xx quickly and process asynchronously.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer-facing logs and replay`}),`, plus an events API for reconciliation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor the oldest pending age per lane`}),` and a fairness SLO for healthy endpoints.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`single shared queue`}),`, where one tenant's timeouts cause global delays.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unbounded worker concurrency`}),` per endpoint, which DDoSes a recovering customer.`]}),`
`,t.jsxs(n.li,{children:[`Retrying `,t.jsx(n.strong,{children:`without jitter`}),`, creating synchronized retry storms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Following redirects`}),` or validating hostnames instead of resolved IPs, opening SSRF holes.`]}),`
`,t.jsxs(n.li,{children:[`Treating `,t.jsx(n.strong,{children:`3xx or 200 with an error body`}),` inconsistently; define success as 2xx.`]}),`
`,t.jsxs(n.li,{children:[`Logging `,t.jsx(n.strong,{children:`secrets or full payloads`}),` with personal data indefinitely.`]}),`
`,t.jsxs(n.li,{children:[`Generating a `,t.jsx(n.strong,{children:`new id per retry`}),`, which breaks receiver deduplication.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standard Webhooks`}),`: an open specification for webhook headers, signing and verification, backed by several webhook providers, with libraries in many languages, so receivers can use one verifier across vendors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delivery to customer cloud event buses`}),`: providers increasingly offer Amazon EventBridge or Google Cloud Pub/Sub destinations alongside HTTP, removing the need for customers to run public endpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Webhooks as a service`}),`: open-source and hosted platforms (for example Svix and Hookdeck on the receiving side) have made portals, retries and replay a commodity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thin events`}),`: more APIs send minimal notification payloads and expect receivers to fetch current state, which sidesteps ordering and stale data problems.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Webhooks (push)`,tagline:`Provider POSTs to customer URL`,points:[`Near real-time`,`Customer runs a public endpoint`,`Provider owns retries and isolation`,`At-least-once, unordered`]},{title:`Polling or events API (pull)`,tagline:`Customer asks for changes`,points:[`Simple and firewall-friendly`,`Latency equals poll interval`,`Wasted calls when nothing changed`,`Great as a reconciliation backstop`]},{title:`Cloud event bus delivery`,tagline:`Provider writes to customer queue`,points:[`No public endpoint for the customer`,`Customer gets durable buffering`,`Ties integration to one cloud`,`EventBridge, Pub/Sub destinations`]}]}),`
`,t.jsxs(n.p,{children:[`Related topics: `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`rate limiting`}),`, `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`notification system case study`}),`.`]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A courier company delivering to thousands of businesses.`}),` Each business gets its own delivery route, so one shop that never answers the door does not hold up every other truck. Drivers try again later at growing intervals, and after enough failed attempts the parcel goes to a depot where the business can collect it (dead letters, replay). Every parcel has a tracking number and a tamper-proof seal (event id, signature). And drivers refuse to deliver to addresses inside the courier's own warehouse, no matter what the label says (SSRF protection).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why is a single shared queue a bad design for webhook delivery?`,children:t.jsx(n.p,{children:`With one FIFO queue, messages for a slow or failing endpoint occupy workers for the full timeout and their retries sit in front of everyone else's messages. A single large tenant with a dead endpoint can push delivery latency for all tenants from seconds to hours. The fix is per-endpoint (or per-tenant) logical queues, a fair scheduler across them, per-endpoint concurrency caps, and a separate delay structure for retries.`})}),`
`,t.jsxs(c,{q:`How do you ensure fairness between tenants?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate lanes`}),` per endpoint or tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fair scheduling`}),`: round-robin or weighted fair queuing across lanes, with weights by plan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrency caps and rate limits`}),` per endpoint, so slow receivers cannot hold many workers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Circuit breakers`}),` that pause failing endpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shuffle sharding`}),` of tenants onto worker pools to bound the blast radius.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lower-priority lanes`}),` for retries and replays.`]}),`
`]}),t.jsx(n.p,{children:`Measure it with a fairness SLO: delivery delay for healthy endpoints at p99.`})]}),`
`,t.jsx(c,{q:`Design the retry policy for webhooks.`,children:t.jsxs(n.p,{children:[`Retry on timeouts, network and TLS errors, 5xx, 429 and generally any non-2xx, except signals like 410 Gone. Use exponential backoff with full jitter, capped per interval, over a bounded window such as three days, then dead-letter. Respect `,t.jsx(n.code,{children:`Retry-After`}),`. Keep the same event id on every attempt so receivers dedupe. Publish the schedule so customers know what to expect. Put retries in a delay structure so they do not block fresh messages.`]})}),`
`,t.jsx(c,{q:`How do you protect against SSRF when calling customer-supplied URLs?`,children:t.jsxs(n.p,{children:[`Resolve DNS and validate the `,t.jsx(n.strong,{children:`actual IP`}),` at connection time, rejecting loopback, private, link-local (including the cloud metadata address), CGNAT, multicast and their IPv6 equivalents. Pin the resolved IP to prevent DNS rebinding. Do not follow redirects. Restrict schemes and ports. Run workers in an isolated network segment with no route to internal services, and force all traffic through an egress proxy such as Smokescreen that enforces the policy. Validate again at registration time for a fast error message, but never rely on that alone.`]})}),`
`,t.jsx(c,{q:`Can you guarantee exactly-once or ordered delivery?`,children:t.jsxs(n.p,{children:[`Not end to end over HTTP. A worker can crash after the receiver processed a request but before recording success, so the request will be resent: delivery is `,t.jsx(n.strong,{children:`at-least-once`}),`, and receivers deduplicate on the stable event id. Ordering per endpoint is possible with a single in-flight message per endpoint, but one failing message then blocks all later ones and throughput collapses. Most providers do not guarantee order; they include timestamps and recommend thin events plus fetching current state.`]})}),`
`,t.jsx(c,{q:`What is the role of a circuit breaker in a webhook platform?`,children:t.jsx(n.p,{children:`It detects endpoints that are consistently failing and stops sending them traffic for a while. That frees worker capacity for healthy endpoints, avoids burning through a message's retry budget during a known outage, and avoids hammering a customer who is trying to recover. In half-open state the platform probes with a single message and ramps up gradually on success. After a long outage the endpoint is disabled and the customer notified, then they replay missed messages.`})}),`
`,t.jsx(c,{q:`Why do customers want static egress IPs, and how do you provide them?`,children:t.jsx(n.p,{children:`Many companies only allow inbound traffic from known IP ranges at their firewall or WAF. Provide static IPs by routing all webhook traffic through NAT gateways or egress proxies with fixed elastic IPs per region, publish the list (and an API or DNS record for it), and give advance notice before changes. Signatures remain the primary authentication; IP allowlisting is defence in depth.`})}),`
`,t.jsx(c,{q:`How would you implement replay?`,children:t.jsx(n.p,{children:`Keep events and payloads for a retention window. Expose replay of a single message, of all failed messages for an endpoint in a time range, and of all events of a type. Replays create new messages that reuse the original event id, go through the same signing and SSRF path, and run in a rate-limited, lower-priority lane so they cannot starve live traffic. Also offer an events list API so customers can pull and reconcile anything they missed.`})}),`
`,t.jsx(c,{q:`What would you monitor on a webhook delivery platform?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Oldest pending message age`}),` per lane and globally.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event-to-first-attempt delay`}),` and end-to-end delivery delay, especially for healthy endpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Success rate`}),`, status code mix and latency per endpoint and per tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Breaker state transitions`}),` and disabled endpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Worker saturation`}),` and in-flight requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Egress proxy blocks`}),`, which reveal SSRF attempts or misconfigured URLs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dead-letter volume`}),` and replay activity.`]}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Webhooks at scale = `,t.jsx(n.strong,{children:`multi-tenant, at-least-once HTTP delivery to endpoints you do not control`}),`. In interviews, walk through outbox intake, fan-out with shared payloads, `,t.jsx(n.strong,{children:`per-endpoint lanes with fair scheduling and concurrency caps`}),`, exponential backoff with jitter, dead letters, per-endpoint `,t.jsx(n.strong,{children:`circuit breakers`}),`, HMAC signing with stable ids, `,t.jsx(n.strong,{children:`SSRF-safe egress with static IPs`}),`, rich attempt logs and `,t.jsx(n.strong,{children:`replay`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};