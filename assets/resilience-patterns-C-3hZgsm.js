import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Resilience Patterns`,summary:`Timeouts, retries, circuit breakers, bulkheads and friends: how to keep one failing dependency from taking down the whole system.`,level:`Intermediate`,tags:[`timeouts`,`retries`,`backoff`,`jitter`,`circuit breaker`,`bulkhead`,`Resilience4j`,`load shedding`,`saga`],order:2};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`In a distributed system, something is always failing. Resilience patterns limit the `,t.jsx(n.strong,{children:`blast radius`}),`: `,t.jsx(n.strong,{children:`timeouts`}),` stop you waiting forever, `,t.jsx(n.strong,{children:`retries with backoff and jitter`}),` ride out blips, `,t.jsx(n.strong,{children:`circuit breakers`}),` stop hammering a sick dependency, `,t.jsx(n.strong,{children:`bulkheads`}),` isolate resources, and `,t.jsx(n.strong,{children:`fallbacks`}),` keep the user experience alive in a degraded form.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Resilience patterns`}),` are design techniques that let a service keep working (fully or partially) when its dependencies are slow, failing or overloaded, and recover quickly once they come back.`]}),`
`,t.jsxs(n.p,{children:[`The core problem they address is the `,t.jsx(n.strong,{children:`cascading failure`}),`: one slow database makes the service that calls it hold threads, that service slows down, its callers pile up threads too, and soon the whole call graph is down because of one component.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Without protection, one slow dependency exhausts threads all the way up the chain
flowchart LR
  U([Users]) --> GW[API gateway]
  GW --> O[Order service]
  O --> P[Payment service]
  P --> DB[("Payments DB · slow")]
  O -.->|threads blocked waiting| O
  GW -.->|threads blocked waiting| GW
  classDef bad stroke-dasharray: 4 4
  class DB bad
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partial failure is normal`}),`: networks drop packets, GC pauses happen, deploys restart pods, a zone goes down.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency is worse than errors`}),`: a fast error frees resources; a slow call holds a thread, a connection and memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out multiplies risk`}),`: if a page calls 20 services each at 99.9% availability, the page succeeds only about 98% of the time unless failures are handled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries can amplify outages`}),`: naive retries turn a small overload into a large one (a retry storm).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-core-patterns`,children:`The core patterns`}),`
`,t.jsx(n.h3,{id:`timeouts`,children:`Timeouts`}),`
`,t.jsxs(n.p,{children:[`Every network call needs a `,t.jsx(n.strong,{children:`timeout`}),`. Without one, a hung dependency holds your threads forever.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connect timeout`}),`: how long to wait for the TCP/TLS handshake (short, e.g. 100 ms to 1 s).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request (read) timeout`}),`: how long to wait for the response. Base it on the dependency's p99 or p99.9 latency plus headroom, not on a guess.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deadline propagation`}),`: instead of each hop having its own fixed timeout, pass the remaining time budget downstream (gRPC deadlines do this natively). If the caller has 300 ms left, the callee should not start 2 s of work.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Deadline propagation: each hop gets only what is left of the original budget
sequenceDiagram
  autonumber
  participant C as Client
  participant A as API
  participant B as Order service
  participant D as Inventory service
  C->>A: request, deadline = 800 ms
  Note over A: spends 100 ms
  A->>B: call, remaining = 700 ms
  Note over B: spends 200 ms
  B->>D: call, remaining = 500 ms
  D-->>B: reply in 150 ms
  B-->>A: reply
  A-->>C: response within 800 ms
  Note over D: if remaining budget hits 0, D aborts instead of doing wasted work
`})}),`
`,t.jsx(n.h3,{id:`retries-with-exponential-backoff-and-jitter`,children:`Retries with exponential backoff and jitter`}),`
`,t.jsxs(n.p,{children:[`Retry only `,t.jsx(n.strong,{children:`transient`}),` failures (timeouts, 503, connection reset), never client errors like 400 or 404. Wait longer between each attempt (`,t.jsx(n.strong,{children:`exponential backoff`}),`) and randomise the wait (`,t.jsx(n.strong,{children:`jitter`}),`) so thousands of clients do not retry at the same instant.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public <T> T callWithRetry(Supplier<T> op, int maxAttempts) {
    long baseMs = 100, capMs = 5_000;
    for (int attempt = 1; ; attempt++) {
        try {
            return op.get();
        } catch (TransientException e) {
            if (attempt >= maxAttempts) throw e;
            // "Full jitter": sleep a random time between 0 and the exponential ceiling
            long ceiling = Math.min(capMs, baseMs * (1L << attempt));
            long sleep = ThreadLocalRandom.current().nextLong(ceiling + 1);
            try { Thread.sleep(sleep); }
            catch (InterruptedException ie) { Thread.currentThread().interrupt(); throw e; }
        }
    }
}
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`Wait before retry n`}),t.jsx(n.th,{children:`Problem`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Immediate`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`Hammers the dependency while it is down`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fixed`}),t.jsx(n.td,{children:`constant, e.g. 1 s`}),t.jsx(n.td,{children:`All clients retry in lockstep`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exponential`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`base * 2^n`})}),t.jsx(n.td,{children:`Still synchronised waves`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exponential + full jitter`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`random(0, min(cap, base * 2^n))`})}),t.jsx(n.td,{children:`Spreads load evenly; recommended by AWS`})]})]})]}),`
`,t.jsx(n.h3,{id:`retry-budgets-and-retry-storms`,children:`Retry budgets and retry storms`}),`
`,t.jsxs(n.p,{children:[`If each of 3 layers retries 3 times, one user request can become 3 x 3 x 3 = 27 calls to the bottom service, exactly when it is already struggling. This is a `,t.jsx(n.strong,{children:`retry storm`}),`.`]}),`
`,t.jsx(n.p,{children:`Fixes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry at one layer only`}),` (usually the edge or the caller closest to the failure).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry budget`}),`: allow retries only up to a fraction of normal traffic, e.g. retries must stay under 10% of requests (Envoy and Finagle support this). Once the budget is spent, fail fast.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Honour `,t.jsx(n.code,{children:`Retry-After`})]}),` and server-signalled overload responses.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`idempotency-keys`,children:`Idempotency keys`}),`
`,t.jsxs(n.p,{children:[`Retries are only safe if repeating the request does not repeat the side effect. A timeout does not tell you whether the server did the work. `,t.jsx(n.strong,{children:`Idempotency keys`}),` solve this: the client sends a unique key (e.g. `,t.jsx(n.code,{children:`Idempotency-Key: 7f3a...`}),`); the server stores the result per key and returns the stored result for duplicates.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public PaymentResult charge(String idempotencyKey, ChargeRequest req) {
    // putIfAbsent makes "first writer wins" atomic; in production this is a DB unique constraint
    PaymentResult existing = results.putIfAbsent(idempotencyKey, PaymentResult.pending());
    if (existing != null) return existing;          // duplicate: return the earlier outcome
    PaymentResult result = gateway.charge(req);
    results.put(idempotencyKey, result);
    return result;
}
`})}),`
`,t.jsx(n.p,{children:`Stripe popularised this for payments; the same idea underpins exactly-once effects on top of at-least-once messaging.`}),`
`,t.jsx(n.h3,{id:`circuit-breaker`,children:`Circuit breaker`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`circuit breaker`}),` wraps calls to a dependency and tracks failures. When the failure rate crosses a threshold it `,t.jsx(n.strong,{children:`opens`}),` and fails calls immediately (no network call), giving the dependency time to recover. After a wait it lets a few `,t.jsx(n.strong,{children:`trial`}),` calls through (half-open); if they succeed, it closes again.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Circuit breaker state machine
stateDiagram-v2
  [*] --> Closed
  Closed --> Open: failure rate over threshold in window
  Open --> HalfOpen: wait duration elapsed
  HalfOpen --> Closed: trial calls succeed
  HalfOpen --> Open: a trial call fails
  note right of Open
    Calls fail fast or use fallback
  end note
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`State`}),t.jsx(n.th,{children:`Behaviour`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Closed`}),t.jsx(n.td,{children:`Calls pass through; failures and slow calls are counted in a sliding window`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Open`}),t.jsx(n.td,{children:`Calls rejected immediately (or sent to fallback) for a wait duration`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Half-open`}),t.jsx(n.td,{children:`A limited number of trial calls allowed; result decides closed or open`})]})]})]}),`
`,t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`Resilience4j`}),` (the standard Java library):`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`CircuitBreakerConfig config = CircuitBreakerConfig.custom()
    .failureRateThreshold(50)                         // open at 50% failures
    .slowCallDurationThreshold(Duration.ofSeconds(2)) // slow calls count as failures
    .slowCallRateThreshold(50)
    .slidingWindowSize(20)
    .waitDurationInOpenState(Duration.ofSeconds(30))
    .permittedNumberOfCallsInHalfOpenState(3)
    .build();

CircuitBreaker cb = CircuitBreaker.of("payments", config);
Supplier<Receipt> guarded = CircuitBreaker.decorateSupplier(cb, () -> paymentClient.pay(order));

Receipt receipt = Try.ofSupplier(guarded)
    .recover(CallNotPermittedException.class, ex -> Receipt.queuedForLater(order))
    .get();
`})}),`
`,t.jsx(n.p,{children:`Follow the breaker configured above through one full cycle: closed, tripping open, failing fast, probing in half-open and closing again.`}),`
`,t.jsx(s,{title:`Circuit breaker: closed to open to half-open to closed`,height:340,nodes:[{id:`svc`,label:`Checkout service`,sub:`calling code`,x:10,y:50,kind:`service`},{id:`cb`,label:`Circuit breaker`,sub:`Resilience4j, in-process`,x:42,y:50,kind:`lb`},{id:`pay`,label:`Payments API`,sub:`POST /charge`,x:84,y:22,kind:`external`},{id:`q`,label:`Retry queue`,sub:`SQS fallback`,x:84,y:80,kind:`queue`}],steps:[{from:`cb`,to:`pay`,label:`CLOSED: POST /charge`,detail:`In the closed state every call goes through. Results are recorded in a sliding window of the last 20 calls.`},{from:`pay`,to:`cb`,label:`503 / timeout after 2 s`,tone:`bad`,detail:`Payments starts failing. Each error and each call slower than 2 seconds counts as a failure.`},{from:`cb`,to:`cb`,label:`failure rate 60% ≥ 50% → OPEN`,tone:`bad`,detail:`Once the window is full and the failure rate crosses the threshold, the breaker trips open for 30 seconds.`},{from:`svc`,to:`cb`,label:`pay(order 77)`,detail:`A new checkout arrives while the breaker is open.`},{from:`cb`,to:`svc`,label:`CallNotPermittedException`,tone:`warn`,detail:`The call is rejected in microseconds with no network traffic. Threads are not tied up and payments gets room to recover.`},{from:`svc`,to:`q`,label:`SendMessage charge order 77`,detail:`The fallback queues the charge for later and tells the user the order is being processed.`},{from:`cb`,to:`cb`,label:`30 s elapsed → HALF_OPEN`,detail:`After the wait duration the breaker allows a small number of trial calls, here 3.`},{from:`cb`,to:`pay`,label:`trial call 1 of 3`,detail:`Only the permitted trial calls reach payments. Any extra calls are still rejected.`},{from:`pay`,to:`cb`,label:`200 OK`,tone:`ok`,detail:`The trial calls succeed. If any had failed, the breaker would go straight back to OPEN for another wait.`},{from:`cb`,to:`cb`,label:`trials passed → CLOSED`,tone:`ok`,detail:`Normal traffic flows again and the queued charges can be drained at a controlled rate.`}]}),`
`,t.jsx(n.h3,{id:`bulkhead`,children:`Bulkhead`}),`
`,t.jsxs(n.p,{children:[`Named after ship compartments: a leak in one does not sink the ship. Give each dependency its `,t.jsx(n.strong,{children:`own bounded pool`}),` of threads or connections, so a slow dependency can only exhaust its own share.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Bulkheads: each dependency gets its own pool, so a slow one cannot starve the rest
flowchart LR
  REQ([Incoming requests]) --> SVC[Product page service]
  subgraph P1 ["Pool A · 20 threads"]
    R[Reviews client]
  end
  subgraph P2 ["Pool B · 30 threads"]
    I[Inventory client]
  end
  subgraph P3 ["Pool C · 10 threads"]
    RC[Recommendations client]
  end
  SVC --> R --> RS[(Reviews)]
  SVC --> I --> IS[(Inventory)]
  SVC --> RC --> RECS[("Recs · slow")]
`})}),`
`,t.jsxs(n.p,{children:[`If recommendations hang, only pool C fills up; product pages still render with reviews and stock, just without recommendations. Variants: separate `,t.jsx(n.strong,{children:`connection pools`}),` per downstream, a `,t.jsx(n.strong,{children:`semaphore`}),` limiting concurrent calls, or separate deployments (cells) per tenant tier.`]}),`
`,t.jsx(n.h3,{id:`rate-limiting-and-load-shedding`,children:`Rate limiting and load shedding`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate limiting`}),` caps how much a client may send (token bucket, sliding window). It protects you from noisy neighbours and abuse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load shedding`}),` is the server protecting itself: when it is near capacity, it rejects excess work early (HTTP 503 or 429) rather than accepting everything and timing out on all of it. Shed the least important traffic first (prefetch, analytics) and keep checkout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queue limits`}),`: bound every queue. An unbounded queue turns overload into unbounded latency and memory growth.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`fallback-and-graceful-degradation`,children:`Fallback and graceful degradation`}),`
`,t.jsx(n.p,{children:`When a call fails or the breaker is open, return something useful instead of an error:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Cached or stale data ("prices as of 2 minutes ago").`}),`
`,t.jsx(n.li,{children:`A default ("popular items" instead of personalised recommendations).`}),`
`,t.jsx(n.li,{children:`A reduced feature (hide the reviews widget).`}),`
`,t.jsx(n.li,{children:`Queue the work for later (accept the order, charge asynchronously).`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Fallbacks must be `,t.jsx(n.strong,{children:`simpler and more reliable`}),` than the primary path; a fallback that calls another fragile service just moves the problem.`]}),`
`,t.jsx(n.h3,{id:`saga`,children:`Saga`}),`
`,t.jsxs(n.p,{children:[`Long business transactions spanning several services cannot use one database transaction. A `,t.jsx(n.strong,{children:`saga`}),` splits them into local transactions, each with a `,t.jsx(n.strong,{children:`compensating action`}),` (cancel reservation, refund payment) that runs if a later step fails. Orchestrated sagas have a coordinator; choreographed sagas react to events. See the Distributed Transactions topic for the full treatment.`]}),`
`,t.jsx(n.h3,{id:`sidecar-and-service-mesh`,children:`Sidecar and service mesh`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`sidecar`}),` is a helper process deployed next to each service instance (same pod) that handles cross-cutting concerns: retries, timeouts, mTLS, metrics. A `,t.jsx(n.strong,{children:`service mesh`}),` (Istio, Linkerd) is a fleet of sidecars plus a control plane. Resilience policy then lives in config instead of every codebase, in every language.`]}),`
`,t.jsx(n.h3,{id:`strangler-fig`,children:`Strangler fig`}),`
`,t.jsx(n.p,{children:`A migration pattern rather than a runtime one: put a routing layer in front of a legacy system and move features to new services one route at a time, until the old system can be retired. It lowers risk because each step is small and reversible.`}),`
`,t.jsx(n.h2,{id:`putting-it-together`,children:`Putting it together`}),`
`,t.jsx(n.p,{children:`The patterns layer naturally around each outbound call:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical order of decorators around one outbound call
flowchart LR
  CALL([Business code]) --> RL["Rate limiter"]
  RL --> BH["Bulkhead"]
  BH --> CB{"Circuit breaker"}
  CB -->|closed| RT["Retry · backoff + jitter"]
  RT --> TO["Timeout"]
  TO --> DEP[(Dependency)]
  CB -->|open| FB["Fallback"]
`})}),`
`,t.jsx(n.p,{children:`Resilience4j's default aspect order is similar: Retry wraps CircuitBreaker, which wraps RateLimiter, TimeLimiter and Bulkhead. The key point is that retries should go through the breaker so retries also count toward opening it.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Contains failures so one bad dependency does not cascade`,`Faster failure frees threads, connections and memory`,`Graceful degradation keeps core features available`,`Self-healing: breakers and backoff give dependencies room to recover`],cons:[`More configuration to tune; bad thresholds cause flapping or hide real outages`,`Retries without idempotency can duplicate side effects`,`Fallbacks can mask problems if not monitored`,`Extra complexity in testing: failure paths need chaos or fault-injection tests`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Set a timeout on every remote call`}),`, derived from measured latency, and propagate deadlines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry only idempotent or idempotency-keyed operations`}),`, with capped exponential backoff, full jitter and a retry budget.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry at one layer`}),`, not every layer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Count slow calls as failures`}),` in circuit breakers; latency is the usual precursor to outages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bound every pool and queue`}),`; prefer rejecting early to queueing forever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor breaker state, retry rates and fallback rates`}),` and alert on them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test failure`}),` with fault injection (Envoy fault filter, Chaos Monkey, AWS Fault Injection Service).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix Hystrix`}),` made circuit breakers and bulkheads mainstream in 2012. It went into maintenance mode in 2018, and Netflix pointed users to `,t.jsx(n.strong,{children:`Resilience4j`}),` and to adaptive concurrency limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS Builders' Library`}),` articles ("Timeouts, retries, and backoff with jitter", "Avoiding insurmountable queue backlogs") describe how Amazon uses capped backoff with jitter, retry tokens in the AWS SDKs, and load shedding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Envoy outlier detection`}),` ejects backend hosts that return consecutive 5xx or have high error rates, a passive per-host circuit breaker. Envoy also has connection and pending-request limits that act as bulkheads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),` uses idempotency keys on all mutating API calls so clients can retry payments safely.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adaptive concurrency limits`}),` replace fixed thresholds: Netflix's `,t.jsx(n.code,{children:`concurrency-limits`}),` library and Envoy's adaptive concurrency filter adjust the allowed in-flight requests from observed latency (TCP congestion-control ideas such as Vegas and gradient algorithms).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution engines`}),` such as `,t.jsx(n.strong,{children:`Temporal`}),` and `,t.jsx(n.strong,{children:`Restate`}),` persist each workflow step, so long-running processes (sagas, payments, onboarding) survive crashes and retry automatically without hand-written state machines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mesh-level resilience policies`}),`: Istio, Linkerd and the Kubernetes Gateway API let you declare timeouts and retries in config. Linkerd uses retry budgets by default, and Istio ambient mode moves this logic out of per-pod sidecars into shared node and waypoint proxies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS SDKs`}),` ship standard and adaptive retry modes with client-side rate limiting built in, so hand-rolled retry loops are increasingly unnecessary.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Protects against`}),t.jsx(n.th,{children:`Acts on`}),t.jsx(n.th,{children:`Typical tool`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timeout`}),t.jsx(n.td,{children:`Hung calls`}),t.jsx(n.td,{children:`Single request`}),t.jsx(n.td,{children:`HTTP client, gRPC deadline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retry`}),t.jsx(n.td,{children:`Transient blips`}),t.jsx(n.td,{children:`Single request`}),t.jsx(n.td,{children:`Resilience4j Retry, SDK retry modes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Circuit breaker`}),t.jsx(n.td,{children:`Persistently failing dependency`}),t.jsx(n.td,{children:`All calls to a dependency`}),t.jsx(n.td,{children:`Resilience4j, Envoy outlier detection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bulkhead`}),t.jsx(n.td,{children:`One dependency exhausting shared resources`}),t.jsx(n.td,{children:`Pools of threads or connections`}),t.jsx(n.td,{children:`Thread pools, semaphores, Envoy limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rate limiter`}),t.jsx(n.td,{children:`Too much inbound traffic from a client`}),t.jsx(n.td,{children:`Callers`}),t.jsx(n.td,{children:`API gateway, token bucket`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Load shedding`}),t.jsx(n.td,{children:`Server overload`}),t.jsx(n.td,{children:`All inbound traffic`}),t.jsx(n.td,{children:`Adaptive concurrency, priority queues`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fallback`}),t.jsx(n.td,{children:`Any failure the user would see`}),t.jsx(n.td,{children:`Response`}),t.jsx(n.td,{children:`Cache, defaults`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of an `,t.jsx(n.strong,{children:`electrical house`}),`. `,t.jsx(n.strong,{children:`Timeouts`}),` are you hanging up when nobody answers the phone. `,t.jsx(n.strong,{children:`Retries with jitter`}),` are calling back a little later, not all neighbours at the same second. The `,t.jsx(n.strong,{children:`circuit breaker`}),` is the fuse box: it trips to stop a short circuit from burning the house, and you test it before switching back on. `,t.jsx(n.strong,{children:`Bulkheads`}),` are separate circuits for the kitchen and the bedroom, so a blown toaster does not kill the lights. The `,t.jsx(n.strong,{children:`fallback`}),` is the candle you light meanwhile.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(o,{q:`Explain the three states of a circuit breaker.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Closed`}),`: normal. Calls go through, and the breaker records successes, failures and slow calls in a sliding window (count or time based).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open`}),`: the failure rate crossed the threshold. Calls fail immediately (or go to a fallback) without touching the dependency, for a configured wait duration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Half-open`}),`: after the wait, a small number of trial calls are allowed. If they succeed the breaker closes; if any fail it opens again.`]}),`
`]}),t.jsx(n.p,{children:`The point is to fail fast, free the caller's resources and give the dependency time to recover instead of hammering it.`})]}),`
`,t.jsx(o,{q:`Why add jitter to exponential backoff?`,children:t.jsxs(n.p,{children:[`Without jitter, all clients that failed at the same moment compute the same backoff and retry at the same moment, producing synchronised waves of traffic that can knock the recovering service over again. Jitter randomises the wait, spreading retries across the interval. AWS's analysis shows `,t.jsx(n.strong,{children:`full jitter`}),` (`,t.jsx(n.code,{children:`random(0, min(cap, base * 2^n))`}),`) gives the lowest total work and fast completion. Always cap the backoff and the number of attempts.`]})}),`
`,t.jsxs(o,{q:`How do retries relate to idempotency?`,children:[t.jsx(n.p,{children:`A retry repeats a request whose outcome is unknown: the first attempt may have succeeded and only the response was lost. If the operation is not idempotent (charge card, create order), a retry can duplicate the effect. So:`}),t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Retry freely only for naturally idempotent operations (GET, PUT with full state, DELETE).`}),`
`,t.jsxs(n.li,{children:[`For others, send an `,t.jsx(n.strong,{children:`idempotency key`}),`; the server records the key with the result (unique constraint) and returns the stored result for duplicates.`]}),`
`,t.jsx(n.li,{children:`Consumers of at-least-once queues use the same idea: dedupe by message ID.`}),`
`]})]}),`
`,t.jsxs(o,{q:`Give a concrete example of the bulkhead pattern.`,children:[t.jsx(n.p,{children:`A product page service calls reviews, inventory and recommendations. If all share one 200-thread pool and recommendations start hanging for 10 s, all 200 threads soon wait on recommendations and the page goes down entirely.`}),t.jsx(n.p,{children:`With bulkheads, each client gets its own bounded pool or semaphore (say 30, 50 and 20 slots). When recommendations hang, only its 20 slots fill; further calls are rejected instantly and a fallback (popular items) is shown. Reviews and inventory keep working. The same applies to database connection pools per tenant, or separate deployments (cells) for premium customers.`})]}),`
`,t.jsx(o,{q:`How do you prevent cascading failures in a microservice architecture?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeouts`}),` on every call, and `,t.jsx(n.strong,{children:`deadline propagation`}),` so downstream work stops when the caller has given up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Circuit breakers`}),` to fail fast on sick dependencies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bulkheads`}),` so one dependency cannot exhaust shared threads or connections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limited retries`}),` with backoff, jitter, a retry budget and retries at one layer only.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load shedding and bounded queues`}),` so overloaded services reject early instead of slowing everyone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fallbacks`}),` and graceful degradation for non-critical features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Async decoupling`}),` with queues where a synchronous response is not needed.`]}),`
`,t.jsxs(n.li,{children:[`Verify with `,t.jsx(n.strong,{children:`chaos and fault-injection testing`}),`, and monitor breaker and retry metrics.`]}),`
`]})}),`
`,t.jsx(o,{q:`What is a retry storm and how do you stop it?`,children:t.jsxs(n.p,{children:[`A retry storm happens when many clients (or many layers) retry against an already overloaded service, multiplying its load. With 3 layers each retrying 3 times, one request can become 27 calls at the bottom. Stop it by retrying at a single layer, using capped exponential backoff with jitter, enforcing a `,t.jsx(n.strong,{children:`retry budget`}),` (retries capped at a small percentage of normal traffic, e.g. 10%), honouring `,t.jsx(n.code,{children:`Retry-After`}),`, and letting circuit breakers fail fast so retries stop entirely during a real outage.`]})}),`
`,t.jsxs(o,{q:`Saga vs two-phase commit: when would you choose each?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Two-phase commit (2PC)`}),` gives atomicity across resources with a coordinator that asks all participants to prepare, then commit. It is strongly consistent but blocking: participants hold locks while waiting, and a coordinator failure can leave them stuck. It also needs every participant to support XA-style transactions.`]}),t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`saga`}),` runs a sequence of local transactions, each with a compensating action, and accepts eventual consistency. It scales and fits microservices with separate databases, but you must design compensations and handle intermediate states being visible.`]}),t.jsx(n.p,{children:`Choose 2PC for a small number of tightly coupled resources needing strict atomicity (often inside one database cluster). Choose sagas for cross-service business workflows such as order, payment and shipping.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Resilience = `,t.jsx(n.strong,{children:`fail fast, contain, degrade, recover`}),`. In interviews, mention timeouts on every call, retries with backoff plus jitter only for idempotent operations, circuit breakers with their three states, bulkheads for isolation, load shedding under overload, and how you avoid retry storms.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};