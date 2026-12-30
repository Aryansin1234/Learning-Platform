import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a URL Shortener`,summary:`A full system design walkthrough for a TinyURL or Bitly style service: estimates, APIs, ID generation, caching, storage, analytics and failure modes.`,level:`Intermediate`,tags:[`HLD`,`URL shortener`,`base62`,`key generation`,`caching`,`DynamoDB`,`Cassandra`,`Kafka`,`redirects`],order:1};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A URL shortener maps a long URL to a short code and redirects anyone who visits the code. It is `,t.jsx(n.strong,{children:`extremely read-heavy`}),` (about 100 reads per write), so the design centres on `,t.jsx(n.strong,{children:`unique short-code generation`}),`, a `,t.jsx(n.strong,{children:`key-value store`}),` sharded by code, an aggressive `,t.jsx(n.strong,{children:`cache and CDN`}),` for redirects, and an `,t.jsx(n.strong,{children:`asynchronous analytics pipeline`}),` so counting clicks never slows the redirect.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`URL shortener`}),` (TinyURL, Bitly, t.co) takes a long URL such as `,t.jsx(n.code,{children:`https://shop.example.com/products/12345?ref=newsletter&utm_source=email`}),` and returns a short one such as `,t.jsx(n.code,{children:`https://sho.rt/aZ3kP9q`}),`. Visiting the short URL returns an HTTP redirect to the original.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Create a short URL for a long URL; optionally with a `,t.jsx(n.strong,{children:`custom alias`}),` and an `,t.jsx(n.strong,{children:`expiry date`}),`.`]}),`
`,t.jsx(n.li,{children:`Redirect a short URL to its long URL.`}),`
`,t.jsxs(n.li,{children:[`Basic `,t.jsx(n.strong,{children:`analytics`}),`: click counts, referrers, countries, devices.`]}),`
`,t.jsx(n.li,{children:`Users can list and delete their links (authenticated).`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low redirect latency`}),`: p99 under 50 ms at the edge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),` for redirects (99.99%); a broken redirect breaks every place the link was shared.`]}),`
`,t.jsxs(n.li,{children:[`Short codes must be `,t.jsx(n.strong,{children:`unique`}),` and `,t.jsx(n.strong,{children:`not guessable in sequence`}),` (to avoid scraping).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable`}),`: once created, a link must not be lost.`]}),`
`,t.jsx(n.li,{children:`Eventual consistency is fine for analytics; redirects should see a new link within seconds.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 100M new URLs per day, read:write = 100:1, keep links 5 years, about 500 bytes per record (long URL, code, owner, timestamps).`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write QPS`}),t.jsx(n.td,{children:`100M / 86,400 s`}),t.jsx(n.td,{children:`about 1,200 per second (peak 3x: about 3,500)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read QPS`}),t.jsx(n.td,{children:`1,200 x 100`}),t.jsx(n.td,{children:`about 120K per second (peak about 350K)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`URLs in 5 years`}),t.jsx(n.td,{children:`100M x 365 x 5`}),t.jsx(n.td,{children:`about 183 billion`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`183B x 500 B`}),t.jsx(n.td,{children:`about 90 TB (plus replication, x3: about 270 TB)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Code length`}),t.jsx(n.td,{children:`62^6 is about 57B (too few); 62^7 is about 3.5 trillion`}),t.jsx(n.td,{children:t.jsx(n.strong,{children:`7 base62 characters`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache`}),t.jsx(n.td,{children:`If 1B distinct links are read per day and we cache the hottest 20%`}),t.jsx(n.td,{children:`200M x 500 B, about 100 GB: fits in a Redis cluster`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~1.2K/s`,label:`average writes (100M per day)`},{value:`~120K/s`,label:`average redirects at 100:1`},{value:`~90 TB`,label:`raw storage over 5 years`},{value:`7 chars`,label:`base62 code, 3.5 trillion combinations`},{value:`~100 GB`,label:`cache for the hottest links`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /api/v1/urls
Authorization: Bearer <token>
Content-Type: application/json

{ "longUrl": "https://shop.example.com/products/12345?ref=newsletter",
  "customAlias": "spring-sale",          // optional
  "expiresAt": "2027-06-30T00:00:00Z" }  // optional

201 Created
{ "code": "spring-sale", "shortUrl": "https://sho.rt/spring-sale", "expiresAt": "2027-06-30T00:00:00Z" }

GET /{code}
302 Found
Location: https://shop.example.com/products/12345?ref=newsletter

GET /api/v1/urls/{code}/stats?from=2026-12-01&to=2026-12-30
DELETE /api/v1/urls/{code}
`})}),`
`,t.jsx(n.h3,{id:`301-vs-302`,children:`301 vs 302`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`301 Moved Permanently`}),t.jsx(n.th,{children:`302 Found (or 307)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Browser caching`}),t.jsx(n.td,{children:`Cached by the browser, often indefinitely`}),t.jsx(n.td,{children:`Not cached by default`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Load on our servers`}),t.jsx(n.td,{children:`Lower: repeat visits skip us`}),t.jsx(n.td,{children:`Every click hits us (or the CDN)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Analytics`}),t.jsx(n.td,{children:`Repeat clicks are invisible`}),t.jsx(n.td,{children:`Every click is counted`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Changing the target / expiry`}),t.jsx(n.td,{children:`Hard: browsers keep the old redirect`}),t.jsx(n.td,{children:`Easy`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Most commercial shorteners use `,t.jsx(n.strong,{children:`302`}),` (or 301 with short `,t.jsx(n.code,{children:`Cache-Control`}),`) because analytics and the ability to edit or expire links matter more than the saved requests. `,t.jsx(n.code,{children:`308`}),` and `,t.jsx(n.code,{children:`307`}),` are the method-preserving variants of 301 and 302.`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Table: urls            (partition key: code)
  code         string   PK, 7 chars or custom alias
  long_url     string   up to 2 KB
  owner_id     string   nullable for anonymous links
  created_at   timestamp
  expires_at   timestamp nullable  (TTL attribute)

Table: users_links     (partition key: owner_id, sort key: created_at)
  owner_id, created_at, code      -- lets a user list their links

Analytics: click events in Kafka, aggregated into a columnar store
`})}),`
`,t.jsxs(n.p,{children:[`The access pattern is a pure `,t.jsx(n.strong,{children:`key lookup by code`}),`, with no joins, so a distributed key-value store fits well.`]}),`
`,t.jsx(n.h2,{id:`step-5-short-code-generation`,children:`Step 5: Short-code generation`}),`
`,t.jsx(i,{items:[{title:`Hash the long URL`,tagline:`MD5 or SHA-256, take the first 7 base62 chars`,points:[`Same URL can map to the same code (dedupe)`,`Collisions possible: must check the DB and re-hash with a salt`,`Extra read on every write`,`Same URL from two users shares a code, which breaks per-user analytics`]},{title:`Counter + base62`,tagline:`Unique number from a counter, encoded in base62`,points:[`No collisions by construction`,`Needs a distributed counter: ranges per server (e.g. ZooKeeper or DB sequence hands out blocks of 1M)`,`Sequential codes are guessable; shuffle bits or use a bijective scramble`,`Very fast`]},{title:`Pre-generated key service`,tagline:`Offline service fills a pool of unused random codes`,points:[`Random, non-guessable codes, no collision check at request time`,`App servers fetch batches into memory`,`Codes in a crashed server batch are lost (acceptable at 3.5T space)`,`Extra component to run and keep highly available`]}]}),`
`,t.jsxs(n.p,{children:[`A fourth option is a `,t.jsx(n.strong,{children:`Snowflake-style ID`}),` (timestamp + machine id + sequence, 64 bits) encoded in base62. It is coordination-free and unique, but produces about 11 characters, longer than needed.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Recommended`}),`: counter ranges or a key generation service, both giving uniqueness without a per-write collision check. Custom aliases are inserted with a `,t.jsx(n.strong,{children:`conditional put`}),` (`,t.jsx(n.code,{children:`attribute_not_exists(code)`}),` in DynamoDB, `,t.jsx(n.code,{children:`IF NOT EXISTS`}),` in Cassandra) and rejected with 409 if taken.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Base62 {
    private static final char[] ALPHABET =
        "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".toCharArray();

    public static String encode(long n) {
        if (n == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(ALPHABET[(int) (n % 62)]);
            n /= 62;
        }
        return sb.reverse().toString();
    }
}

/** Each app server leases a block of IDs, so it can mint codes with no coordination per request. */
public final class RangeIdAllocator {
    private final RangeStore store;          // e.g. DB row updated with optimistic locking
    private long next, end;

    public RangeIdAllocator(RangeStore store) { this.store = store; }

    public synchronized long nextId() {
        if (next >= end) {
            Range r = store.leaseNextRange(1_000_000);
            next = r.start(); end = r.end();
        }
        return next++;
    }
}
`})}),`
`,t.jsx(n.h2,{id:`step-6-high-level-architecture`,children:`Step 6: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Write path on the left, hot redirect path through CDN and cache, analytics off the critical path
flowchart LR
  U([Users]) --> CDN["CDN / edge"]
  CDN --> LB{{Load balancer}}
  LB --> API["URL service · stateless"]
  API --> RC[("Redis cache")]
  API --> DB[("KV store · DynamoDB or Cassandra · sharded by code")]
  API --> KGS["Key generation service"]
  KGS --> KDB[("Unused key pool")]
  API -- "click events" --> K[["Kafka"]]
  K --> SP["Stream processor · Flink"]
  SP --> OLAP[("Analytics store · ClickHouse")]
  API --> RL["Rate limiter"]
  SAFE["URL safety scanner"] -.-> API
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDN / edge`}),` can cache 302 responses for popular codes for a short time (seconds to minutes) and absorb traffic spikes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`URL service`}),` is stateless and horizontally scaled behind the load balancer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis`}),` holds hot mappings; the `,t.jsx(n.strong,{children:`KV store`}),` is the source of truth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),` decouples click logging from redirects.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-redirect-flow`,children:`Step 7: Redirect flow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Redirect path: cache-aside with async click logging
sequenceDiagram
  autonumber
  participant B as Browser
  participant E as CDN edge
  participant A as URL service
  participant C as Redis
  participant D as KV store
  participant K as Kafka
  B->>E: GET /aZ3kP9q
  alt edge cache hit
    E-->>B: 302 Location: long URL
  else miss
    E->>A: forward
    A->>C: GET aZ3kP9q
    alt cache hit
      C-->>A: long URL
    else cache miss
      A->>D: get(code)
      D-->>A: long URL, expires_at
      A->>C: SET with TTL
    end
    A--)K: click event (async, fire and forget)
    A-->>E: 302 Location: long URL
    E-->>B: 302
  end
`})}),`
`,t.jsx(n.p,{children:`Step through the slow path below: a code that is not yet cached at the edge or in Redis, so the request travels all the way to the database once, and every later click is served from cache.`}),`
`,t.jsx(l,{title:`Redirect on a cold code: edge miss, Redis miss, database hit`,height:380,nodes:[{id:`browser`,label:`Browser`,sub:`clicked sho.rt link`,x:9,y:50,kind:`client`},{id:`cdn`,label:`CDN edge`,sub:`nearest PoP`,x:30,y:20,kind:`edge`},{id:`lb`,label:`Load balancer`,sub:`L7`,x:30,y:80,kind:`lb`},{id:`svc`,label:`Redirect service`,sub:`stateless pods`,x:55,y:50,kind:`service`},{id:`redis`,label:`Redis`,sub:`hot mappings`,x:82,y:15,kind:`cache`},{id:`db`,label:`KV store`,sub:`DynamoDB / Cassandra`,x:82,y:50,kind:`db`},{id:`kafka`,label:`Kafka`,sub:`topic: clicks`,x:82,y:85,kind:`queue`}],steps:[{from:`browser`,to:`cdn`,label:`GET /abc123`,detail:`DNS sends the browser to the nearest edge location. The edge checks its cache for a stored 302 for this code and finds nothing.`},{from:`cdn`,to:`lb`,label:`GET /abc123 (edge MISS)`,tone:`warn`,detail:`On a miss the edge forwards the request to the origin load balancer.`},{from:`lb`,to:`svc`,label:`GET /abc123`,detail:`The load balancer picks a healthy redirect pod. Any pod can answer because none of them keep state.`},{from:`svc`,to:`redis`,label:`GET url:abc123`,detail:`Cache-aside: the service checks Redis before touching the database.`},{from:`redis`,to:`svc`,label:`nil (miss)`,tone:`warn`,detail:`This code has not been read recently, so it is not in Redis.`},{from:`svc`,to:`db`,label:`GetItem code=abc123`,detail:`A single key lookup on the partition that owns this code.`},{from:`db`,to:`svc`,label:`long_url, expires_at`,tone:`ok`,detail:`The service checks that the link has not expired, then writes it to Redis with a TTL so the next click is a cache hit.`},{from:`svc`,to:`kafka`,label:`produce click (async)`,detail:`A click event with code, time, referrer and country goes to Kafka without waiting for an acknowledgement. Analytics never slow the redirect.`},{from:`svc`,to:`cdn`,label:`302 Location: long URL`,tone:`ok`,detail:`The 302 travels back through the load balancer. The edge may cache it for a few seconds to absorb a viral spike.`},{from:`cdn`,to:`browser`,label:`302 Found`,tone:`ok`,detail:`The browser follows the Location header to the original site. Total time on a cold path is a few tens of milliseconds.`}]}),`
`,t.jsx(n.h2,{id:`step-8-caching-strategy`,children:`Step 8: Caching strategy`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache-aside`}),` (lazy loading): read from Redis, on miss read the DB and populate. Links are immutable once created, so invalidation is simple: delete the key on edit, delete or expiry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eviction`}),`: LRU (or LFU) with a memory cap; click traffic is heavily skewed, so a small cache gets a high hit ratio.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot links`}),`: a viral link can send hundreds of thousands of requests per second to one key. Mitigate with CDN caching, a small `,t.jsx(n.strong,{children:`in-process cache`}),` (Caffeine) on each API server, and replicas for hot Redis keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Negative caching`}),`: cache "not found" for a short TTL so scanners hammering random codes do not reach the DB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL on cache entries`}),` should never exceed the link's own `,t.jsx(n.code,{children:`expires_at`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-database-choice-and-sharding`,children:`Step 9: Database choice and sharding`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`NoSQL KV (DynamoDB, Cassandra)`}),t.jsx(n.th,{children:`SQL (PostgreSQL, MySQL)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Access pattern fit`}),t.jsx(n.td,{children:`Perfect for get-by-key`}),t.jsx(n.td,{children:`Fine, but joins and transactions unused`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scale to 90+ TB, 100K+ QPS`}),t.jsx(n.td,{children:`Built-in partitioning and replication`}),t.jsx(n.td,{children:`Needs manual sharding (Vitess, Citus)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conditional insert for aliases`}),t.jsxs(n.td,{children:[`Yes (`,t.jsx(n.code,{children:`attribute_not_exists`}),`, `,t.jsx(n.code,{children:`IF NOT EXISTS`}),`)`]}),t.jsx(n.td,{children:`Yes (unique constraint)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TTL expiry`}),t.jsx(n.td,{children:`Native TTL`}),t.jsx(n.td,{children:`Needs a cleanup job`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Operations`}),t.jsx(n.td,{children:`Managed (DynamoDB) or well known (Cassandra)`}),t.jsx(n.td,{children:`Familiar, strong tooling`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Choice`}),`: a KV store. `,t.jsxs(n.strong,{children:[`Shard by `,t.jsx(n.code,{children:`code`})]}),` with consistent hashing (built into both). Random codes spread evenly, so there are no hot partitions from writes; hot reads are handled by the cache. Replicate across 3 availability zones and, for global users, replicate to several regions (DynamoDB global tables or multi-DC Cassandra) so redirects are served locally.`]}),`
`,t.jsx(n.h2,{id:`step-10-analytics-pipeline`,children:`Step 10: Analytics pipeline`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Each redirect emits an event: code, timestamp, referrer, user agent, IP-derived country.`}),`
`,t.jsxs(n.li,{children:[`Events go to `,t.jsx(n.strong,{children:`Kafka`}),` asynchronously (batching producer), never blocking the redirect. If Kafka is unavailable, buffer locally or drop: losing a few clicks is better than failing redirects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flink`}),` or Spark Streaming aggregates counts per code per minute; results land in `,t.jsx(n.strong,{children:`ClickHouse`}),`, Druid or BigQuery for dashboards.`]}),`
`,t.jsx(n.li,{children:`Raw events are kept in object storage (S3) for reprocessing.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-abuse-custom-aliases-and-expiry`,children:`Step 11: Abuse, custom aliases and expiry`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate limiting`}),` per API key and IP on creation (token bucket at the gateway) stops spam floods.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Link safety`}),`: check long URLs against Google Safe Browsing or Web Risk at creation and periodically re-scan; show an interstitial or block flagged links.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Custom aliases`}),`: validate characters and length, reserve words (`,t.jsx(n.code,{children:`api`}),`, `,t.jsx(n.code,{children:`admin`}),`, `,t.jsx(n.code,{children:`login`}),`), and insert with a conditional write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expiry`}),`: store `,t.jsx(n.code,{children:`expires_at`}),`; the redirect path checks it and returns `,t.jsx(n.strong,{children:`404 or 410 Gone`}),`. Use the database's native TTL to delete old rows lazily, and optionally recycle codes only after a long quarantine (reusing codes can send old links to new, unrelated targets).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis node down`}),t.jsx(n.td,{children:`Higher DB load and latency`}),t.jsx(n.td,{children:`Redis replicas, in-process cache, DB sized for some miss traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`KV partition unavailable`}),t.jsx(n.td,{children:`Some codes fail to resolve`}),t.jsx(n.td,{children:`Multi-AZ replication, quorum reads, CDN serves stale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Key generation service down`}),t.jsx(n.td,{children:`New links cannot be created`}),t.jsx(n.td,{children:`App servers hold pre-fetched key batches; run KGS redundantly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka down`}),t.jsx(n.td,{children:`Analytics gap`}),t.jsx(n.td,{children:`Local buffer, drop gracefully; redirects unaffected`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Viral hot key`}),t.jsx(n.td,{children:`One cache shard overloaded`}),t.jsx(n.td,{children:`CDN caching, local cache, key replication`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Region outage`}),t.jsx(n.td,{children:`Redirects fail in that region`}),t.jsx(n.td,{children:`Multi-region replication, DNS or anycast failover`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redirect code`}),t.jsx(n.td,{children:`302`}),t.jsx(n.td,{children:`301 saves load but loses analytics and editability`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ID generation`}),t.jsx(n.td,{children:`Counter ranges or key service`}),t.jsx(n.td,{children:`Hashing needs collision checks; Snowflake codes are longer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`KV store sharded by code`}),t.jsx(n.td,{children:`SQL needs manual sharding at this size`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache`}),t.jsx(n.td,{children:`Redis cache-aside plus CDN`}),t.jsx(n.td,{children:`Write-through adds little since links are read-mostly and immutable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Analytics`}),t.jsx(n.td,{children:`Async via Kafka`}),t.jsx(n.td,{children:`Synchronous counters add latency and a failure dependency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistency`}),t.jsx(n.td,{children:`Eventual for analytics, read-your-writes for creator`}),t.jsx(n.td,{children:`Strong global consistency costs latency for little benefit`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Redirect path is a single cached key lookup, so it is fast and cheap`,`Stateless services and a partitioned KV store scale horizontally`,`Analytics are fully decoupled from the critical path`,`Pre-allocated IDs avoid collision checks on every write`],cons:[`Several moving parts (cache, KGS, Kafka, stream processing) to operate`,`302 means every click reaches the CDN or origin`,`Eventual consistency: a new link might briefly miss in another region`,`Open shorteners attract abuse and need ongoing safety work`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bitly`}),` serves billions of redirects a month and sells click analytics, which is why it relies on non-permanent redirects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter / X t.co`}),` wraps every link for analytics and malware checks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google's goo.gl`}),` stopped accepting new links in 2019, and in 2025 Google stopped redirecting goo.gl links that had shown no recent activity, a reminder that long-term durability of short links is a product promise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloudflare`}),` customers build shorteners entirely at the edge with Workers and Workers KV.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge redirects`}),`: the mapping lives in an edge key-value store (Cloudflare Workers KV, Fastly KV Store, Vercel Edge Config) and redirects are served from the nearest point of presence, with the origin only handling creation and analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Link safety scanning`}),` is standard: Google Safe Browsing and Web Risk APIs, plus ML-based phishing detection, because shortened links are a common phishing vector.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy-aware analytics`}),`: aggregating by country and device rather than storing raw IPs, driven by GDPR and similar laws.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Branded short domains`}),` and QR-code links are now the main commercial use, which raises the bar for long-term availability.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`coat check`}),`. You hand over a bulky coat (the long URL) and get a small numbered tag (the short code). Anyone with the tag gets the coat back instantly. The attendant keeps the most requested coats near the counter (cache), hands out tags from a pre-printed roll so two people never get the same number (key generation service), and a clipboard by the door counts how often each tag is used (analytics) without slowing anyone down.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Should the redirect use 301 or 302, and why?`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`301`}),` is permanent: browsers and proxies cache it, so repeat visits skip your servers. That reduces load but you lose click analytics for repeat visits, and you cannot change or expire the link for users who have it cached. A `,t.jsx(n.strong,{children:`302`}),` (or 307) is temporary and not cached by default, so every click reaches you (or your CDN), giving accurate analytics and full control over editing and expiry. Most shorteners choose `,t.jsx(n.strong,{children:`302`}),`, using a CDN to absorb the extra traffic. Choose 301 only if you never need analytics or edits.`]})}),`
`,t.jsxs(c,{q:`How do you avoid collisions when generating short codes?`,children:[t.jsx(n.p,{children:`Avoid them by construction rather than detecting them:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Counter + base62`}),`: each server leases a range of IDs from a coordinator (DB sequence, ZooKeeper, etcd), so numbers are unique; scramble them with a bijective function so codes are not sequential.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key generation service`}),`: pre-generate random unique codes offline and hand them out in batches.`]}),`
`]}),t.jsxs(n.p,{children:[`If you hash the URL instead, take the first 7 base62 characters and insert with a `,t.jsx(n.strong,{children:`conditional put`}),`; on conflict, append a salt or counter and retry. For custom aliases, a conditional write that fails with 409 if the alias exists.`]})]}),`
`,t.jsx(c,{q:`How do you scale reads to hundreds of thousands of redirects per second?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDN / edge caching`}),` of 302 responses for short TTLs, so the most popular links never reach the origin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis`}),` cache-aside in front of the DB; the working set (about 100 GB) fits in memory and skewed traffic gives high hit ratios.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-process caches`}),` (Caffeine) on API servers for the hottest keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateless API servers`}),` behind a load balancer, auto-scaled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV store sharded by code`}),` with replicas; multi-region replication so users read locally.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Negative caching`}),` for unknown codes to block scanners.`]}),`
`]})}),`
`,t.jsx(c,{q:`How do you generate unique IDs across many servers without a bottleneck?`,children:t.jsxs(n.p,{children:[`Options: `,t.jsx(n.strong,{children:`range allocation`}),` (each server leases a block of, say, 1M IDs from a central store and uses it locally, so the coordinator is hit once per million IDs), a `,t.jsx(n.strong,{children:`key generation service`}),` that pre-computes codes, or `,t.jsx(n.strong,{children:`Snowflake-style IDs`}),` (timestamp, machine id, sequence) generated locally with no coordination. Snowflake is the most decentralised but produces about 64-bit numbers, roughly 11 base62 characters. Range allocation gives short codes with minimal coordination; lost ranges after a crash simply leave gaps, which is fine in a 3.5 trillion space.`]})}),`
`,t.jsx(c,{q:`How do you handle expired links?`,children:t.jsxs(n.p,{children:[`Store `,t.jsx(n.code,{children:`expires_at`}),` with each mapping. On redirect, check it and return `,t.jsx(n.strong,{children:`404 or 410 Gone`}),` (or a branded page) if expired; make sure cache TTLs never outlive the link. Use the database's native TTL (DynamoDB TTL, Cassandra TTL) to delete expired rows lazily in the background, or a periodic cleanup job for SQL. Be careful about `,t.jsx(n.strong,{children:`reusing`}),` expired codes: old printed or shared links would suddenly point to unrelated content, so either never reuse or quarantine codes for a long time.`]})}),`
`,t.jsx(c,{q:`How would you add click analytics without slowing down redirects?`,children:t.jsxs(n.p,{children:[`Emit a click event (code, timestamp, referrer, user agent, country) `,t.jsx(n.strong,{children:`asynchronously`}),` to Kafka from the URL service or from CDN logs, using a batching, non-blocking producer. A stream processor (Flink) aggregates per code per time bucket and writes to an OLAP store (ClickHouse, Druid) that serves dashboards. Keep raw events in S3 for reprocessing. The redirect must not depend on the pipeline: if Kafka is down, buffer or drop events. Use 302 redirects so repeat clicks are counted.`]})}),`
`,t.jsx(c,{q:`How do you prevent abuse of the service?`,children:t.jsx(n.p,{children:`Rate-limit link creation per user, API key and IP; require authentication for high volumes; scan target URLs against Safe Browsing or Web Risk on creation and periodically after; block or interstitial flagged links; use non-sequential codes so links cannot be enumerated; apply negative caching and rate limits on redirects to slow scanners; and provide an abuse-report flow that can disable a code instantly (invalidate cache and CDN).`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`URL shortener = `,t.jsx(n.strong,{children:`unique code generation plus a cached key-value lookup`}),`. In interviews, do the estimates (about 120K reads per second, 7 base62 characters, about 90 TB), pick 302 with reasons, choose counter ranges or a key service for IDs, put a CDN and Redis in front of a sharded KV store, and keep analytics asynchronous via Kafka.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};