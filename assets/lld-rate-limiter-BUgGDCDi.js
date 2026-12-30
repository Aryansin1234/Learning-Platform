import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: Design a Rate Limiter`,summary:`Object design for an in-process rate limiter: pluggable algorithms, per-client buckets, rule config, an injectable clock and a filter that returns 429.`,level:`Intermediate`,tags:[`LLD`,`rate limiter`,`token bucket`,`sliding window`,`Strategy`,`Decorator`,`Clock`,`concurrency`,`machine coding`],order:6};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,QA:i,TokenBucket:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`QA`,!0),o||a(`TokenBucket`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Model the algorithm as a `,t.jsx(n.strong,{children:`Strategy`}),` (`,t.jsx(n.code,{children:`Limiter`}),` with `,t.jsx(n.code,{children:`TokenBucket`}),`, `,t.jsx(n.code,{children:`SlidingWindowLog`}),`), keep `,t.jsx(n.strong,{children:`one limiter per client key`}),` in a `,t.jsx(n.code,{children:`ConcurrentHashMap`}),`, read limits from a `,t.jsx(n.strong,{children:`RuleProvider`}),`, inject a `,t.jsx(n.strong,{children:`TimeSource`}),` so tests control time, and plug it into the request path as a `,t.jsx(n.strong,{children:`filter (Decorator)`}),` that answers `,t.jsx(n.code,{children:`429 Too Many Requests`}),` with `,t.jsx(n.code,{children:`Retry-After`}),`. Make each bucket's check-and-decrement atomic.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`rate limiter`}),` caps how many operations a caller may perform in a time window, for example 10 requests per second per API key. It protects services from overload and abuse, and enforces fair use between tenants.`]}),`
`,t.jsxs(n.p,{children:[`This page is the `,t.jsx(n.strong,{children:`low-level design`}),`: classes, interfaces and code inside one service. The distributed version (shared counters in Redis, limits at the gateway) is covered in the HLD topic on rate limiting; here it appears as an extension.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Limit requests `,t.jsx(n.strong,{children:`per client key`}),` (API key, user id or IP) and optionally per endpoint.`]}),`
`,t.jsxs(n.li,{children:[`Different `,t.jsx(n.strong,{children:`rules`}),` per tier or route: free gets 10 per second, paid gets 100 per second.`]}),`
`,t.jsxs(n.li,{children:[`Support at least two `,t.jsx(n.strong,{children:`algorithms`}),`: token bucket (allows bursts) and sliding window (smooth, exact).`]}),`
`,t.jsxs(n.li,{children:[`On rejection return `,t.jsx(n.strong,{children:`429`}),` with `,t.jsx(n.code,{children:`Retry-After`}),`; on success add `,t.jsx(n.code,{children:`X-RateLimit-Remaining`}),`.`]}),`
`,t.jsx(n.li,{children:`Rules can change at runtime without a restart.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Check in `,t.jsx(n.strong,{children:`O(1)`}),` and microseconds; it runs on every request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thread-safe`}),` under many concurrent requests for the same key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Testable`}),` without sleeping: time must be injectable.`]}),`
`,t.jsx(n.li,{children:`Memory bounded: idle clients should not keep buckets forever.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Limiter`})}),t.jsxs(n.td,{children:[`Strategy interface: `,t.jsx(n.code,{children:`tryAcquire()`}),` returns a `,t.jsx(n.code,{children:`Decision`})]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`TokenBucket`}),`, `,t.jsx(n.code,{children:`SlidingWindowLog`})]}),t.jsx(n.td,{children:`Concrete algorithms holding per-key state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Decision`})}),t.jsx(n.td,{children:`Record: allowed, remaining, retry-after`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Rule`})}),t.jsx(n.td,{children:`Record: id, algorithm, limit, window, burst`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`RuleProvider`})}),t.jsxs(n.td,{children:[`Finds the rule for a request (by route, tier); `,t.jsx(n.code,{children:`ConfigRuleProvider`}),` loads from YAML`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`LimiterFactory`})}),t.jsxs(n.td,{children:[`Builds the right `,t.jsx(n.code,{children:`Limiter`}),` for a `,t.jsx(n.code,{children:`Rule`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`RateLimiterService`})}),t.jsxs(n.td,{children:[`Map of key to `,t.jsx(n.code,{children:`Limiter`}),`; the one entry point `,t.jsx(n.code,{children:`check(request)`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`TimeSource`})}),t.jsxs(n.td,{children:[`Abstraction over `,t.jsx(n.code,{children:`System.nanoTime()`}),`; `,t.jsx(n.code,{children:`FakeTimeSource`}),` in tests`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`RateLimiterFilter`})}),t.jsxs(n.td,{children:[`Decorator around the next `,t.jsx(n.code,{children:`Handler`}),`; turns a denial into 429`]})]})]})]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Strategy for algorithms, factory for creation, decorator in the request path
classDiagram
  direction TB
  class Handler {
    <<interface>>
    +handle(Request) Response
  }
  class RateLimiterFilter {
    -Handler next
    -RateLimiterService service
    +handle(Request) Response
  }
  class RateLimiterService {
    -RuleProvider rules
    -LimiterFactory factory
    -ConcurrentHashMap limiters
    +check(Request) Decision
  }
  class RuleProvider {
    <<interface>>
    +ruleFor(Request) Optional
  }
  class ConfigRuleProvider
  class Rule {
    <<record>>
    String id
    Algorithm algorithm
    int limit
    Duration window
    int burst
  }
  class LimiterFactory {
    -TimeSource time
    +create(Rule) Limiter
  }
  class Limiter {
    <<interface>>
    +tryAcquire() Decision
  }
  class TokenBucket
  class SlidingWindowLog
  class TimeSource {
    <<interface>>
    +nanoTime() long
  }
  class SystemTimeSource
  class FakeTimeSource
  Handler <|.. RateLimiterFilter
  RateLimiterFilter o-- Handler : next
  RateLimiterFilter --> RateLimiterService
  RateLimiterService --> RuleProvider
  RateLimiterService --> LimiterFactory
  RateLimiterService "1" *-- "many" Limiter
  RuleProvider <|.. ConfigRuleProvider
  RuleProvider ..> Rule
  Limiter <|.. TokenBucket
  Limiter <|.. SlidingWindowLog
  TokenBucket --> TimeSource
  SlidingWindowLog --> TimeSource
  TimeSource <|.. SystemTimeSource
  TimeSource <|.. FakeTimeSource
`})}),`
`,t.jsx(n.h2,{id:`step-4-key-flows`,children:`Step 4: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One request through the limiter
sequenceDiagram
  autonumber
  actor C as Client
  participant F as RateLimiterFilter
  participant S as RateLimiterService
  participant R as RuleProvider
  participant B as TokenBucket
  participant H as Next handler
  C->>F: GET /api/search (key k42)
  F->>S: check(request)
  S->>R: ruleFor(request)
  R-->>S: Rule search-free, 10 per s, burst 20
  S->>B: computeIfAbsent(search-free:k42).tryAcquire()
  B-->>S: Decision allowed, remaining 5
  S-->>F: allowed
  F->>H: handle(request)
  H-->>F: 200 OK
  F-->>C: 200 OK + X-RateLimit-Remaining 5
`})}),`
`,t.jsx(s,{title:`Request through RateLimiterFilter: allowed, then throttled`,height:340,nodes:[{id:`client`,label:`Client`,sub:`API key k42`,x:9,y:50,kind:`client`},{id:`filter`,label:`RateLimiterFilter`,sub:`decorator`,x:34,y:50,kind:`lb`},{id:`rules`,label:`RuleProvider`,sub:`config.yaml`,x:62,y:15,kind:`db`},{id:`bucket`,label:`TokenBucket`,sub:`search-free:k42`,x:62,y:85,kind:`cache`},{id:`handler`,label:`SearchHandler`,sub:`next in chain`,x:89,y:50,kind:`service`}],steps:[{from:`client`,to:`filter`,label:`GET /api/search`,detail:`The request carries X-Api-Key k42. The filter wraps the real handler, so the handler knows nothing about limits.`},{from:`filter`,to:`rules`,label:`ruleFor(k42, /api/search)`,detail:`The rule depends on the route and the key tier. Rules are held in a volatile map so a reload swaps them atomically.`},{from:`rules`,to:`filter`,label:`Rule(10/s, burst 20)`,detail:`Free tier: refill 10 tokens per second, hold at most 20.`},{from:`filter`,to:`bucket`,label:`tryAcquire()`,detail:`limiters.computeIfAbsent finds or atomically creates the bucket for search-free:k42, then calls the strategy.`},{from:`bucket`,to:`bucket`,label:`refill: 0.4 + 0.6 s × 10 = 6.4`,detail:`No timer thread. The bucket adds tokens lazily for the time elapsed since the last call, read from the injected TimeSource.`},{from:`bucket`,to:`filter`,label:`allowed, remaining 5`,tone:`ok`,detail:`One token is taken inside a synchronized block, so two threads cannot spend the same token.`},{from:`filter`,to:`handler`,label:`next.handle(request)`,detail:`Only allowed requests reach business code.`},{from:`filter`,to:`client`,label:`200 + X-RateLimit-Remaining: 5`,tone:`ok`,detail:`The filter passes the response through and adds quota headers.`},{from:`bucket`,to:`filter`,label:`denied, retryAfter 60 ms`,tone:`warn`,detail:`A burst of calls later the bucket holds 0.4 tokens. The decision says how long until one full token exists.`},{from:`filter`,to:`client`,label:`429 Too Many Requests`,tone:`bad`,detail:`The handler is never called. Retry-After tells a well-behaved client when to try again.`}]}),`
`,t.jsx(n.p,{children:`Play with the algorithm itself: change the refill rate and burst size and fire requests.`}),`
`,t.jsx(o,{}),`
`,t.jsx(n.h2,{id:`step-5-patterns-used`,children:`Step 5: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Limiter`}),` with `,t.jsx(n.code,{children:`TokenBucket`}),`, `,t.jsx(n.code,{children:`SlidingWindowLog`})]}),t.jsx(n.td,{children:`Algorithms differ in burst and accuracy; pick per rule, add new ones without editing the service`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Factory`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`LimiterFactory.create(rule)`})}),t.jsx(n.td,{children:`One place maps a rule's algorithm to a class`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decorator / Chain of Responsibility`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`RateLimiterFilter`}),` wraps the next `,t.jsx(n.code,{children:`Handler`})]}),t.jsx(n.td,{children:`Cross-cutting concern stays out of business code; order it with auth and logging filters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dependency injection of time`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`TimeSource`})}),t.jsx(n.td,{children:`Deterministic tests with a fake clock`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Registry (keyed instances)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ConcurrentHashMap`}),` of key to limiter`]}),t.jsx(n.td,{children:`One limiter object per client, created lazily`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-6-core-code`,children:`Step 6: Core code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface TimeSource { long nanoTime(); }

public final class SystemTimeSource implements TimeSource {
    public long nanoTime() { return System.nanoTime(); }
}

public final class FakeTimeSource implements TimeSource {
    private long now;
    public long nanoTime() { return now; }
    public void advance(Duration d) { now += d.toNanos(); }
}

public record Decision(boolean allowed, long remaining, long retryAfterMillis) {
    static Decision allow(long remaining) { return new Decision(true, remaining, 0); }
    static Decision deny(long retryAfterMillis) { return new Decision(false, 0, retryAfterMillis); }
}

public interface Limiter { Decision tryAcquire(); }
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`/** Lazy-refill token bucket: allows bursts up to capacity, average rate = refill rate. */
public final class TokenBucket implements Limiter {
    private final long capacity;
    private final double tokensPerNano;
    private final TimeSource time;
    private double tokens;
    private long lastRefill;

    public TokenBucket(long capacity, double tokensPerSecond, TimeSource time) {
        this.capacity = capacity;
        this.tokensPerNano = tokensPerSecond / 1_000_000_000.0;
        this.time = time;
        this.tokens = capacity;
        this.lastRefill = time.nanoTime();
    }

    @Override
    public synchronized Decision tryAcquire() {
        long now = time.nanoTime();
        tokens = Math.min(capacity, tokens + (now - lastRefill) * tokensPerNano);
        lastRefill = now;
        if (tokens >= 1) {
            tokens -= 1;
            return Decision.allow((long) tokens);
        }
        long waitNanos = (long) Math.ceil((1 - tokens) / tokensPerNano);
        return Decision.deny(TimeUnit.NANOSECONDS.toMillis(waitNanos));
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`/** Exact sliding window: remembers each accepted timestamp inside the window. */
public final class SlidingWindowLog implements Limiter {
    private final int limit;
    private final long windowNanos;
    private final TimeSource time;
    private final Deque<Long> stamps = new ArrayDeque<>();

    public SlidingWindowLog(int limit, Duration window, TimeSource time) {
        this.limit = limit; this.windowNanos = window.toNanos(); this.time = time;
    }

    @Override
    public synchronized Decision tryAcquire() {
        long now = time.nanoTime();
        while (!stamps.isEmpty() && now - stamps.peekFirst() >= windowNanos) stamps.pollFirst();
        if (stamps.size() < limit) {
            stamps.addLast(now);
            return Decision.allow(limit - stamps.size());
        }
        long retry = windowNanos - (now - stamps.peekFirst());
        return Decision.deny(TimeUnit.NANOSECONDS.toMillis(retry));
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public enum Algorithm { TOKEN_BUCKET, SLIDING_WINDOW_LOG }

public record Rule(String id, Algorithm algorithm, int limit, Duration window, int burst) { }

public interface RuleProvider { Optional<Rule> ruleFor(Request req); }

public final class LimiterFactory {
    private final TimeSource time;
    public LimiterFactory(TimeSource time) { this.time = time; }

    public Limiter create(Rule r) {
        return switch (r.algorithm()) {
            case TOKEN_BUCKET -> new TokenBucket(r.burst(), r.limit() * 1e9 / r.window().toNanos(), time);
            case SLIDING_WINDOW_LOG -> new SlidingWindowLog(r.limit(), r.window(), time);
        };
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class RateLimiterService {
    private final RuleProvider rules;
    private final LimiterFactory factory;
    private final ConcurrentHashMap<String, Limiter> limiters = new ConcurrentHashMap<>();

    public RateLimiterService(RuleProvider rules, LimiterFactory factory) {
        this.rules = rules; this.factory = factory;
    }

    public Decision check(Request req) {
        return rules.ruleFor(req)
            .map(rule -> limiters
                .computeIfAbsent(rule.id() + ":" + req.clientKey(), k -> factory.create(rule))
                .tryAcquire())
            .orElse(Decision.allow(Long.MAX_VALUE));          // no rule: not limited
    }
}

public final class RateLimiterFilter implements Handler {
    private final Handler next;
    private final RateLimiterService service;

    public RateLimiterFilter(Handler next, RateLimiterService service) {
        this.next = next; this.service = service;
    }

    @Override
    public Response handle(Request req) {
        Decision d = service.check(req);
        if (!d.allowed()) {
            long seconds = Math.max(1, (d.retryAfterMillis() + 999) / 1000);
            return Response.status(429).header("Retry-After", String.valueOf(seconds));
        }
        return next.handle(req).header("X-RateLimit-Remaining", String.valueOf(d.remaining()));
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Wiring is plain decoration: `,t.jsx(n.code,{children:`Handler app = new RateLimiterFilter(new SearchHandler(), service);`}),`. In Spring the same class becomes a `,t.jsx(n.code,{children:`OncePerRequestFilter`}),` or a `,t.jsx(n.code,{children:`HandlerInterceptor`}),`.`]}),`
`,t.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`rules:
  - id: search-free
    match: { path: /api/search, tier: FREE }
    algorithm: TOKEN_BUCKET
    limit: 10          # tokens added per window
    window: 1s
    burst: 20          # bucket capacity
  - id: login
    match: { path: /api/login }
    algorithm: SLIDING_WINDOW_LOG
    limit: 5
    window: 1m
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`ConfigRuleProvider`}),` parses this into an immutable list and stores it in a `,t.jsx(n.code,{children:`volatile`}),` field. A reload builds a new list and swaps the reference, so readers never see half a config. Including a rule version in the limiter key makes new limits take effect for existing clients.`]}),`
`,t.jsx(n.h3,{id:`testing-with-a-fake-clock`,children:`Testing with a fake clock`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`@Test
void refillsAfterOneSecond() {
    FakeTimeSource clock = new FakeTimeSource();
    TokenBucket bucket = new TokenBucket(2, 1.0, clock);     // capacity 2, 1 token per second

    assertTrue(bucket.tryAcquire().allowed());
    assertTrue(bucket.tryAcquire().allowed());
    assertFalse(bucket.tryAcquire().allowed());              // empty

    clock.advance(Duration.ofSeconds(1));
    assertTrue(bucket.tryAcquire().allowed());               // one token refilled
}
`})}),`
`,t.jsx(n.h2,{id:`step-7-concurrency`,children:`Step 7: Concurrency`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bucket creation`}),`: `,t.jsx(n.code,{children:`computeIfAbsent`}),` is atomic, so two first requests from k42 share one bucket instead of each creating their own.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Check and decrement`}),`: refill, compare and subtract must be one atomic step. `,t.jsx(n.code,{children:`synchronized`}),` on the bucket is enough because the lock is `,t.jsx(n.strong,{children:`per key`}),`: different clients never contend, and the critical section is a few arithmetic operations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lock-free option`}),`: pack tokens and timestamp into one immutable state object held in an `,t.jsx(n.code,{children:`AtomicReference`}),` and update with a CAS loop. Worth it only for extremely hot keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory`}),`: a plain map grows with every key ever seen. Use a cache with `,t.jsx(n.code,{children:`expireAfterAccess`}),` (Caffeine) or a periodic sweep that drops full, idle buckets. Dropping an idle bucket is safe because it would have refilled to full anyway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Many servers`}),`: in-memory buckets limit per instance, so 5 instances allow 5 times the limit. For a global limit, keep the state in Redis and update it in one Lua script (atomic on the server), or give each instance limit divided by N.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-extensions`,children:`Step 8: Extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weighted cost`}),`: `,t.jsx(n.code,{children:`tryAcquire(int permits)`}),` so an export costs 10 tokens and a read costs 1, or an LLM call costs its token count.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple limits`}),`: per second and per day for the same key; allow only if all pass (a composite `,t.jsx(n.code,{children:`Limiter`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sliding window counter`}),`: two fixed-window counters weighted by overlap; constant memory, about 1% error, a good middle ground for distributed setups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow mode`}),`: log would-be rejections without enforcing, to tune new rules safely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed`}),`: a `,t.jsx(n.code,{children:`RedisTokenBucket`}),` implementing the same `,t.jsx(n.code,{children:`Limiter`}),` interface; the rest of the design is unchanged, which is the payoff of the Strategy.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Memory per key`}),t.jsx(n.th,{children:`Bursts`}),t.jsx(n.th,{children:`Accuracy`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fixed window counter`}),t.jsx(n.td,{children:`One counter`}),t.jsx(n.td,{children:`Up to 2× at window edges`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Simplest; boundary spike problem`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sliding window log`}),t.jsx(n.td,{children:`One timestamp per request`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Exact`}),t.jsx(n.td,{children:`Memory grows with the limit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sliding window counter`}),t.jsx(n.td,{children:`Two counters`}),t.jsx(n.td,{children:`Small`}),t.jsx(n.td,{children:`Approximate`}),t.jsx(n.td,{children:`Great for Redis`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Token bucket`}),t.jsx(n.td,{children:`Tokens + timestamp`}),t.jsx(n.td,{children:`Yes, up to capacity`}),t.jsx(n.td,{children:`Good on average`}),t.jsx(n.td,{children:`Most common for APIs (AWS, Stripe)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Leaky bucket (queue)`}),t.jsx(n.td,{children:`A queue`}),t.jsx(n.td,{children:`Smoothed out`}),t.jsx(n.td,{children:`Exact output rate`}),t.jsx(n.td,{children:`Adds latency; shapes traffic rather than rejecting`})]})]})]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The IETF `,t.jsx(n.strong,{children:`RateLimit header fields`}),` draft standardises `,t.jsx(n.code,{children:`RateLimit-Policy`}),` and `,t.jsx(n.code,{children:`RateLimit`}),` response headers, replacing the many vendor-specific `,t.jsx(n.code,{children:`X-RateLimit-*`}),` variants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM and AI APIs`}),` limit by tokens per minute as well as requests per minute, which is why weighted `,t.jsx(n.code,{children:`tryAcquire(permits)`}),` is now a common interview follow-up.`]}),`
`,t.jsxs(n.li,{children:[`Gateways such as Envoy and Kong ship `,t.jsx(n.strong,{children:`global rate limit services`}),` backed by Redis, so in-process limiters are increasingly a second, local layer for burst protection.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`ticket dispenser at a museum door`}),`. A machine prints one ticket every few seconds into a tray that holds at most 20. A visitor can enter only by taking a ticket. A school group arriving at once can use up the tray (burst), after which people wait for new tickets (the rate). Each tour company gets its own tray (per-key bucket), and the guard at the door who sends people away without a ticket is the filter returning 429.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(i,{q:`Why put the algorithm behind an interface?`,children:t.jsxs(n.p,{children:[`Different rules need different behaviour: a public search API wants bursts (token bucket), a login endpoint wants a strict count per minute (sliding window log). With a `,t.jsx(n.code,{children:`Limiter`}),` Strategy, the service, the filter and the tests depend only on `,t.jsx(n.code,{children:`tryAcquire()`}),`. Adding a sliding window counter or a Redis-backed limiter is a new class plus one line in the factory, with no edits to the request path (Open/Closed). It also lets you unit test each algorithm in isolation.`]})}),`
`,t.jsx(i,{q:`How do you test a rate limiter without calling Thread.sleep?`,children:t.jsxs(n.p,{children:[`Inject time. The limiters read `,t.jsx(n.code,{children:`TimeSource.nanoTime()`}),` (or a `,t.jsx(n.code,{children:`java.time.Clock`}),`) instead of calling `,t.jsx(n.code,{children:`System.nanoTime()`}),` directly. Tests pass a `,t.jsx(n.code,{children:`FakeTimeSource`}),` and call `,t.jsx(n.code,{children:`advance(Duration.ofSeconds(1))`}),` to move time instantly. Tests become fast and deterministic: you can assert exact refill behaviour, window boundaries and retry-after values. Use a monotonic source (`,t.jsx(n.code,{children:`nanoTime`}),`) in production, because wall-clock time can jump backwards.`]})}),`
`,t.jsx(i,{q:`How do you make the token bucket thread-safe without a global lock?`,children:t.jsxs(n.p,{children:[`Lock `,t.jsx(n.strong,{children:`per bucket`}),`, not per service. The map is a `,t.jsx(n.code,{children:`ConcurrentHashMap`}),`, and `,t.jsx(n.code,{children:`computeIfAbsent`}),` creates a bucket atomically. Each bucket's `,t.jsx(n.code,{children:`tryAcquire`}),` is `,t.jsx(n.code,{children:`synchronized`}),`, so the refill, compare and decrement happen as one unit, but only requests from the same key ever wait for each other, and only for nanoseconds. If one key is extremely hot, switch to an immutable state object in an `,t.jsx(n.code,{children:`AtomicReference`}),` updated with a CAS loop.`]})}),`
`,t.jsx(i,{q:`Token bucket or sliding window: which do you pick?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Token bucket`}),` when short bursts are fine and you care about the average rate: most public APIs. It needs two numbers per key and refills lazily. `,t.jsx(n.strong,{children:`Sliding window log`}),` when the limit must be exact at every instant, such as 5 login attempts per minute; it stores one timestamp per allowed request, so it only suits small limits. `,t.jsx(n.strong,{children:`Sliding window counter`}),` is the compromise for large limits and distributed stores: near-exact with two counters. `,t.jsx(n.strong,{children:`Fixed window`}),` is simplest but lets through up to twice the limit across a window boundary.`]})}),`
`,t.jsx(i,{q:`What happens to memory with millions of clients, and how do you fix it?`,children:t.jsxs(n.p,{children:[`A bucket per key ever seen grows without bound. Use a cache with `,t.jsx(n.code,{children:`expireAfterAccess`}),` (for example Caffeine) or a background sweep that removes buckets that have been idle long enough to be full again. Removal is safe because a recreated bucket starts full, which is exactly the state an idle one would have reached. Also cap the key space: limit by API key or user id rather than by raw IP when possible.`]})}),`
`,t.jsx(i,{q:`How would you integrate this into a web framework?`,children:t.jsxs(n.p,{children:[`As a `,t.jsx(n.strong,{children:`filter or middleware`}),` that decorates the next handler: check the limit, return 429 with `,t.jsx(n.code,{children:`Retry-After`}),` if denied, otherwise call the next handler and add quota headers. In Spring that is a `,t.jsx(n.code,{children:`OncePerRequestFilter`}),` or `,t.jsx(n.code,{children:`HandlerInterceptor`}),`; in an API gateway it is a plugin. Order matters: run it after authentication (so you can key by user and tier) but before expensive work. Annotation-based limits (`,t.jsx(n.code,{children:`@RateLimited(rule = login)`}),`) via an aspect are a variant of the same Decorator idea.`]})}),`
`,t.jsxs(i,{q:`The service runs on 10 instances. Is the limit still correct?`,children:[t.jsx(n.p,{children:`No. Each instance has its own buckets, so a client spread by the load balancer gets up to 10 times the limit. Options:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Central store`}),`: keep bucket state in Redis and update it atomically with a Lua script; costs one network round trip per request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Divide the limit`}),`: each instance enforces limit / N; cheap but inaccurate when traffic is uneven or N changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sticky routing`}),` by client key to one instance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid`}),`: a local bucket for burst protection plus a global Redis check, often enforced at the gateway.`]}),`
`]}),t.jsxs(n.p,{children:[`Thanks to the `,t.jsx(n.code,{children:`Limiter`}),` interface, a `,t.jsx(n.code,{children:`RedisTokenBucket`}),` drops in without changing the filter.`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Rate limiter LLD = `,t.jsx(n.strong,{children:`Strategy for the algorithm, Factory per rule, one limiter per client key in a ConcurrentHashMap, an injected clock, and a Decorator filter that returns 429`}),`. Make each bucket's refill-check-decrement atomic with a per-key lock, bound memory with expiry, and say how the same interface moves to Redis when the limit must be global.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};