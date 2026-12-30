import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Caching`,summary:`Keep frequently used data in a faster layer so reads are quick and the database is not hammered.`,level:`Core`,tags:[`Redis`,`Memcached`,`CDN`,`cache-aside`,`write-through`,`LRU`,`TTL`,`invalidation`],order:1};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CacheEviction:r,Callout:i,Compare:o,KeyNumbers:s,ProsCons:c,QA:l,Walkthrough:u}=n;return r||a(`CacheEviction`,!0),i||a(`Callout`,!0),o||a(`Compare`,!0),s||a(`KeyNumbers`,!0),c||a(`ProsCons`,!0),l||a(`QA`,!0),u||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(i,{type:`tldr`,children:t.jsxs(n.p,{children:[`A cache stores copies of frequently accessed data in a faster layer (memory, the browser, a CDN edge) so you don't recompute or refetch it every time. It cuts `,t.jsx(n.strong,{children:`latency`}),`, reduces `,t.jsx(n.strong,{children:`backend load`}),` and helps the system `,t.jsx(n.strong,{children:`scale`}),`. The hard parts are keeping it `,t.jsx(n.strong,{children:`fresh`}),` (invalidation) and choosing what to `,t.jsx(n.strong,{children:`evict`}),` when it is full.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Caching`}),` is the technique of storing frequently accessed data in a faster storage layer so future requests for that data are served quicker than going back to the original source (database, API, disk, or an expensive computation).`]}),`
`,t.jsx(n.p,{children:`Its three goals:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reduce latency`}),`: memory reads take microseconds; a database query takes milliseconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reduce backend load`}),`: fewer queries reach the database, so it needs less capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Improve scalability`}),`: the same backend can serve far more users when most reads are cache hits.`]}),`
`]}),`
`,t.jsx(s,{items:[{value:`~100 ns`,label:`Read from local RAM`},{value:`~0.5 ms`,label:`Redis GET over the network in the same data centre`},{value:`5-50 ms`,label:`Typical database query with disk or joins`},{value:`80%+`,label:`Target cache hit ratio for a healthy read cache`}]}),`
`,t.jsx(n.h2,{id:`types-of-caching`,children:`Types of caching`}),`
`,t.jsx(n.h3,{id:`by-location`,children:`By location`}),`
`,t.jsx(n.p,{children:`Caches exist at every layer between the user and the database. A request is served by the first layer that has the answer.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A request falls through cache layers until one of them has the data
flowchart LR
  U([User]) --> B["Browser cache / service worker"]
  B -->|miss| CDN["CDN edge"]
  CDN -->|miss| APP["App server + local in-process cache"]
  APP -->|miss| R[("Distributed cache: Redis / Memcached")]
  R -->|miss| DB[("Database")]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side`}),`: the browser cache (controlled by `,t.jsx(n.code,{children:`Cache-Control`}),`, `,t.jsx(n.code,{children:`ETag`}),`) and service workers for offline-capable apps. Zero network cost on a hit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-side`}),`: an in-process cache (a hash map, Caffeine, Guava) inside each app server, or a shared cache such as `,t.jsx(n.strong,{children:`Redis`}),` or `,t.jsx(n.strong,{children:`Memcached`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDN edge`}),`: copies of content stored at points of presence close to users (Cloudflare, Akamai, CloudFront).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`by-use-case`,children:`By use case`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`What is cached`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Database caching`}),t.jsx(n.td,{children:`Query results, hot rows`}),t.jsx(n.td,{children:`Hot product list on an e-commerce home page`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Application caching`}),t.jsx(n.td,{children:`Computed results`}),t.jsx(n.td,{children:`Rendered HTML fragments, ML model predictions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Content caching`}),t.jsx(n.td,{children:`Static files and media`}),t.jsx(n.td,{children:`Images, JS/CSS bundles, YouTube thumbnails`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Distributed caching`}),t.jsx(n.td,{children:`Shared data across many app servers`}),t.jsx(n.td,{children:`Redis Cluster holding sessions and user profiles`})]})]})]}),`
`,t.jsx(n.h2,{id:`expiration-and-eviction`,children:`Expiration and eviction`}),`
`,t.jsxs(n.p,{children:[`A cache is smaller than the data behind it, so it needs rules for `,t.jsx(n.strong,{children:`when data goes stale`}),` (expiration) and `,t.jsx(n.strong,{children:`what to throw out when full`}),` (eviction).`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Policy`}),t.jsx(n.th,{children:`Rule`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Weakness`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TTL (time to live)`}),t.jsx(n.td,{children:`Entry expires after a fixed time`}),t.jsx(n.td,{children:`Data with a known freshness window`}),t.jsx(n.td,{children:`Too long = stale, too short = misses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LRU (least recently used)`}),t.jsx(n.td,{children:`Evict the item not accessed for longest`}),t.jsx(n.td,{children:`General purpose, recency matters`}),t.jsx(n.td,{children:`One big scan can flush hot items`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LFU (least frequently used)`}),t.jsx(n.td,{children:`Evict the item with fewest accesses`}),t.jsx(n.td,{children:`Stable popularity (top products)`}),t.jsx(n.td,{children:`Old popular items linger`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FIFO (first in, first out)`}),t.jsx(n.td,{children:`Evict the oldest inserted item`}),t.jsx(n.td,{children:`Simple, predictable`}),t.jsx(n.td,{children:`Ignores how often items are used`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Random`}),t.jsx(n.td,{children:`Evict a random item`}),t.jsx(n.td,{children:`Very cheap, surprisingly decent`}),t.jsx(n.td,{children:`Can evict a hot item by chance`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Redis supports several of these via `,t.jsx(n.code,{children:`maxmemory-policy`}),` (for example `,t.jsx(n.code,{children:`allkeys-lru`}),`, `,t.jsx(n.code,{children:`allkeys-lfu`}),`, `,t.jsx(n.code,{children:`volatile-ttl`}),`, `,t.jsx(n.code,{children:`allkeys-random`}),`). Redis and Memcached use approximate LRU/LFU to save memory.`]}),`
`,t.jsxs(n.p,{children:[`Try it. The simulator below sends skewed traffic (a few keys are very popular) into a small cache. Compare the hit ratio of `,t.jsx(n.strong,{children:`LRU`}),`, `,t.jsx(n.strong,{children:`LFU`}),` and `,t.jsx(n.strong,{children:`FIFO`}),` and watch which keys get evicted.`]}),`
`,t.jsx(r,{}),`
`,t.jsx(n.h2,{id:`caching-patterns`,children:`Caching patterns`}),`
`,t.jsx(n.h3,{id:`cache-aside-lazy-loading`,children:`Cache-aside (lazy loading)`}),`
`,t.jsx(n.p,{children:`The application manages the cache itself. It is the most common pattern.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cache-aside: the app checks the cache, falls back to the DB and fills the cache
sequenceDiagram
  autonumber
  participant A as App
  participant C as Cache
  participant D as Database
  A->>C: GET product:42
  alt cache hit
    C-->>A: value
  else cache miss
    C-->>A: null
    A->>D: SELECT * FROM products WHERE id = 42
    D-->>A: row
    A->>C: SET product:42 (TTL 10 min)
  end
  Note over A,D: On update, write the DB, then DELETE product:42
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Only requested data is cached, so memory is not wasted.`}),`
`,t.jsx(n.li,{children:`A cache failure is not fatal: the app falls back to the database.`}),`
`,t.jsx(n.li,{children:`The first request for each key is always a miss, and data can be stale until TTL or invalidation.`}),`
`]}),`
`,t.jsx(n.p,{children:`Step through a full cache-aside cycle: a miss that fills the cache, a hit on the next request, and an update that invalidates the key.`}),`
`,t.jsx(u,{title:`Cache-aside: miss, hit, then invalidate on write`,height:300,nodes:[{id:`app`,label:`API server`,sub:`product service`,x:14,y:50,kind:`service`},{id:`cache`,label:`Redis`,sub:`cache`,x:64,y:20,kind:`cache`},{id:`db`,label:`PostgreSQL`,sub:`primary`,x:64,y:80,kind:`db`}],steps:[{from:`app`,to:`cache`,label:`GET product:42`,detail:`A request for product 42 arrives. The app always asks the cache first.`},{from:`cache`,to:`app`,label:`(nil) miss`,tone:`warn`,detail:`The key is not in Redis yet, either because nobody asked for it or because it expired or was deleted.`},{from:`app`,to:`db`,label:`SELECT * FROM products WHERE id=42`,detail:`The app falls back to the database, the source of truth.`},{from:`db`,to:`app`,label:`1 row (price 499)`,detail:`The database returns the row. This is the slow path, often several milliseconds.`},{from:`app`,to:`cache`,label:`SET product:42 json EX 600`,detail:`The app stores the serialized row with a 10 minute TTL, then answers the user.`},{from:`app`,to:`cache`,label:`GET product:42`,detail:`The next request for the same product checks the cache again.`},{from:`cache`,to:`app`,label:`cached JSON (hit)`,tone:`ok`,detail:`Hit. The database is not touched and the read takes well under a millisecond inside the data centre.`},{from:`app`,to:`db`,label:`UPDATE products SET price=449 ...`,detail:`An admin changes the price. The write always goes to the database first.`},{from:`app`,to:`cache`,label:`DEL product:42`,tone:`warn`,detail:`After the commit, the app deletes the key instead of updating it. The next read misses and reloads the fresh row, which avoids racing writers leaving an old value behind.`}]}),`
`,t.jsx(n.h3,{id:`write-through-and-write-back`,children:`Write-through and write-back`}),`
`,t.jsxs(n.p,{children:[`These patterns put the cache on the `,t.jsx(n.strong,{children:`write path`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Write-through is synchronous; write-back acknowledges early and flushes later
sequenceDiagram
  participant A as App
  participant C as Cache
  participant D as Database
  rect rgba(120,120,120,0.08)
  Note over A,D: Write-through
  A->>C: write user:7
  C->>D: write user:7 (same request)
  D-->>C: ok
  C-->>A: ok
  end
  rect rgba(120,120,120,0.08)
  Note over A,D: Write-back (write-behind)
  A->>C: write user:7
  C-->>A: ok (immediately)
  C--)D: batched flush later
  end
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-through`}),`: every write goes to the cache and the database synchronously. Cache is always consistent with the DB, but writes are slower.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-back (write-behind)`}),`: write to the cache, acknowledge, and flush to the DB asynchronously. Very fast writes and batching, but `,t.jsx(n.strong,{children:`data loss risk`}),` if the cache node dies before flushing.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`all-patterns-compared`,children:`All patterns compared`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Read path`}),t.jsx(n.th,{children:`Write path`}),t.jsx(n.th,{children:`Strength`}),t.jsx(n.th,{children:`Risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache-aside`}),t.jsx(n.td,{children:`App checks cache, loads DB on miss`}),t.jsx(n.td,{children:`App writes DB, deletes cache key`}),t.jsx(n.td,{children:`Simple, resilient`}),t.jsx(n.td,{children:`Stale reads, miss on first access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read-through`}),t.jsx(n.td,{children:`Cache library loads DB on miss itself`}),t.jsx(n.td,{children:`Usually combined with write-through`}),t.jsx(n.td,{children:`App code stays simple`}),t.jsx(n.td,{children:`Cache layer must know the DB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write-through`}),t.jsx(n.td,{children:`Always hits a warm cache`}),t.jsx(n.td,{children:`Cache + DB synchronously`}),t.jsx(n.td,{children:`Strong freshness`}),t.jsx(n.td,{children:`Slower writes, caches cold data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write-back`}),t.jsx(n.td,{children:`Always hits a warm cache`}),t.jsx(n.td,{children:`Cache now, DB later`}),t.jsx(n.td,{children:`Fastest writes, batching`}),t.jsx(n.td,{children:`Data loss on cache failure`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write-around`}),t.jsx(n.td,{children:`Cache-aside style`}),t.jsx(n.td,{children:`Write DB only, skip cache`}),t.jsx(n.td,{children:`Avoids polluting cache with write-once data`}),t.jsx(n.td,{children:`Recently written data misses`})]})]})]}),`
`,t.jsx(n.h2,{id:`common-failure-modes`,children:`Common failure modes`}),`
`,t.jsx(n.h3,{id:`cache-stampede-thundering-herd`,children:`Cache stampede (thundering herd)`}),`
`,t.jsx(n.p,{children:`When a hot key expires, thousands of requests miss at once and all hit the database to rebuild the same value.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Without protection every miss hits the DB; with a lock only one request rebuilds
flowchart TB
  K["Hot key expires"] --> M{"Many concurrent misses"}
  M -->|no protection| DB1[("DB gets 10,000 identical queries")]
  M -->|"lock / request coalescing"| L["One request rebuilds the value"]
  L --> DB2[("DB gets 1 query")]
  L --> W["Others wait briefly or serve the stale value"]
`})}),`
`,t.jsx(n.p,{children:`Fixes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request coalescing / locking`}),`: only one caller rebuilds a key (a mutex or `,t.jsx(n.code,{children:`SET key NX`}),` lock); others wait or get the old value.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Probabilistic early expiration`}),`: each request has a small, growing chance of refreshing the key before it expires, so refreshes spread out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jittered TTLs`}),`: add randomness (for example 10 min plus or minus 60 s) so many keys don't expire at the same instant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stale-while-revalidate`}),`: serve the old value while one background job refreshes it.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`hot-keys`,children:`Hot keys`}),`
`,t.jsxs(n.p,{children:[`One key (a celebrity profile, a flash-sale item) gets so much traffic that the single cache node holding it is overloaded. Fixes: a small `,t.jsx(n.strong,{children:`local in-process cache`}),` in front of Redis, `,t.jsx(n.strong,{children:`replicating`}),` the key under several names (`,t.jsx(n.code,{children:`item:42#1`}),` ... `,t.jsx(n.code,{children:`item:42#8`}),`) and reading a random copy, or read replicas.`]}),`
`,t.jsx(n.h3,{id:`cache-penetration`,children:`Cache penetration`}),`
`,t.jsxs(n.p,{children:[`Requests for keys that `,t.jsx(n.strong,{children:`don't exist`}),` (often malicious, like random IDs) always miss and always hit the DB. Fixes: `,t.jsx(n.strong,{children:`cache the negative result`}),` (store "not found" with a short TTL) or put a `,t.jsx(n.strong,{children:`Bloom filter`}),` of valid keys in front, which answers "definitely not present" without touching the DB.`]}),`
`,t.jsx(n.h3,{id:`cold-start`,children:`Cold start`}),`
`,t.jsxs(n.p,{children:[`After a restart or a new deployment, the cache is empty and the DB takes the full load. Fix by `,t.jsx(n.strong,{children:`warming`}),` the cache with known hot keys before taking traffic, and by rolling restarts.`]}),`
`,t.jsx(n.h2,{id:`technologies`,children:`Technologies`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis`}),t.jsx(n.td,{children:`Distributed in-memory store`}),t.jsx(n.td,{children:`Rich data structures, persistence, pub/sub, clustering`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memcached`}),t.jsx(n.td,{children:`Distributed in-memory cache`}),t.jsx(n.td,{children:`Simple key-value, multi-threaded, no persistence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDNs (Cloudflare, Akamai, CloudFront)`}),t.jsx(n.td,{children:`Edge`}),t.jsx(n.td,{children:`Static assets, media, cacheable API responses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Nginx / Varnish`}),t.jsx(n.td,{children:`Reverse proxy`}),t.jsx(n.td,{children:`HTTP response caching in front of app servers`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`Browser (`,t.jsx(n.code,{children:`Cache-Control`}),`, `,t.jsx(n.code,{children:`ETag`}),`)`]}),t.jsx(n.td,{children:`Client`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`max-age`}),`, `,t.jsx(n.code,{children:`no-cache`}),`, conditional requests returning `,t.jsx(n.code,{children:`304 Not Modified`})]})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(c,{pros:[`Much lower read latency for hot data`,`Reduces database load and cost`,`Absorbs traffic spikes, improving scalability`,`Can keep serving reads during short backend outages`],cons:[`Stale data: the cache can disagree with the source of truth`,`Invalidation is hard to get right across many services`,`Cold start: an empty cache sends full load to the database`,`More moving parts: another system to run, monitor and size`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache read-heavy data`}),`. Data that is read far more often than written gives the best return.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Set TTLs by business need`}),`: a product catalog can live for minutes; a stock price only for seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use namespaced keys`}),` such as `,t.jsx(n.code,{children:`user:123:profile`}),` or `,t.jsx(n.code,{children:`product:42:v3`}),`, so keys are readable and can be invalidated by group.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pick an invalidation strategy up front`}),`: TTL only, delete on write, or event-based.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor the hit ratio`}),`. Aim for 80% or more; a low hit ratio means you are paying for a cache that doesn't help.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan for redundancy`}),`: replicas or a cluster so one node failure doesn't send all traffic to the DB.`]}),`
`,t.jsxs(n.li,{children:[`Add `,t.jsx(n.strong,{children:`jitter`}),` to TTLs and `,t.jsx(n.strong,{children:`protect hot keys`}),` from stampedes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(i,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook`}),`: one of the largest Memcached deployments in the world, serving billions of reads per second. Their paper 'Scaling Memcache at Facebook' introduced leases to prevent stampedes and stale sets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: `,t.jsx(n.strong,{children:`Open Connect`}),` places Netflix's own CDN appliances inside ISP networks, so most video bytes are served from a box close to the viewer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),`: Redis (ElastiCache) in front of databases, and `,t.jsx(n.strong,{children:`DAX`}),`, an in-memory cache built specifically for DynamoDB with microsecond reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter / X`}),`: home timelines are precomputed and stored in Redis-based clusters so opening the app is a cache read, not a fan-in query.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(i,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Valkey`}),`: after Redis changed its license away from BSD in March 2024, the Linux Foundation launched `,t.jsx(n.strong,{children:`Valkey`}),`, an open-source fork. AWS, Google Cloud and others now offer managed Valkey. In 2025 `,t.jsx(n.strong,{children:`Redis 8`}),` added AGPLv3 as a licensing option, so Redis is open source again under that license.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dragonfly`}),`: a multi-threaded, Redis- and Memcached-compatible store that uses all CPU cores on one machine, a common choice when a single Redis thread becomes the bottleneck.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic caching for LLMs`}),`: cache model responses keyed by the `,t.jsx(n.strong,{children:`embedding`}),` of the prompt, so similar questions reuse an answer (Redis LangCache, GPTCache, AI gateways).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching`}),` by LLM providers (Anthropic, OpenAI, Google Gemini): repeated prompt prefixes are cached on the provider side, cutting cost and latency for long system prompts and documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side caching with Redis tracking`}),`: Redis's `,t.jsx(n.code,{children:`CLIENT TRACKING`}),` sends invalidation messages to clients holding local copies, and official clients now support it, giving near-local reads that stay fresh.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(o,{items:[{title:`CDN caching`,tagline:`Close to the user`,points:[`Caches static files, media, some API responses`,`Lives at edge locations around the world`,`Cuts network distance and origin bandwidth`,`Invalidated by TTL, purge API or versioned URLs`]},{title:`Database caching`,tagline:`Close to the data`,points:[`Caches query results and objects`,`Lives next to app servers (Redis, Memcached)`,`Cuts DB load and query latency`,`Invalidated by TTL, delete on write or events`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(i,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`shortcut notebook`}),`. Instead of searching the whole library (database) every time someone asks a common question, you write the answer in a small notebook on your desk (cache). It is fast, but it only has room for so many pages (eviction), and if the library's book is updated, your notebook can be wrong until you fix it (invalidation).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(l,{q:`What is the difference between cache-aside and write-through?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache-aside`}),`: the application loads data into the cache only when it is requested and missing. On writes, the app updates the DB and deletes (or updates) the cache key. Simple and resilient, but the first read is a miss and data can be stale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-through`}),`: every write goes to the cache and the database at the same time. The cache is always up to date, at the cost of slower writes and caching data that may never be read.`]}),`
`]}),t.jsx(n.p,{children:`Many systems combine them: cache-aside for reads, delete-on-write for freshness.`})]}),`
`,t.jsxs(l,{q:`How do you handle cache invalidation?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL`}),`: entries expire automatically after a set time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-through / write-back`}),`: the cache is updated as part of every write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event-based`}),`: the DB or service publishes a change event (CDC, Kafka, Redis pub/sub) and consumers delete the affected keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioned keys`}),`: change the key when the data changes, for example `,t.jsx(n.code,{children:`user:v2:123`}),`, so old entries are simply never read again.`]}),`
`]}),t.jsxs(n.p,{children:[`Prefer `,t.jsx(n.strong,{children:`delete`}),` over `,t.jsx(n.strong,{children:`update`}),` on write; it avoids races where an older value overwrites a newer one.`]})]}),`
`,t.jsxs(l,{q:`What eviction policies do you know?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LRU`}),`: remove the least recently used item.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LFU`}),`: remove the least frequently used item.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FIFO`}),`: remove the oldest inserted item.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Random`}),`: remove any item at random.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL-based`}),`: remove items once they expire.`]}),`
`]}),t.jsx(n.p,{children:`LRU is the usual default. LFU is better when popularity is stable and you don't want a one-off scan to flush hot items.`})]}),`
`,t.jsxs(l,{q:`Redis vs Memcached: which would you pick?`,children:[t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Feature`}),t.jsx(n.th,{children:`Redis`}),t.jsx(n.th,{children:`Memcached`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data structures`}),t.jsx(n.td,{children:`Strings, hashes, lists, sets, sorted sets, streams`}),t.jsx(n.td,{children:`Strings only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Persistence`}),t.jsx(n.td,{children:`Yes (RDB snapshots, AOF log)`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pub/Sub`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scalability`}),t.jsx(n.td,{children:`Redis Cluster, replication`}),t.jsx(n.td,{children:`Client-side sharding, multi-threaded`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Best use case`}),t.jsx(n.td,{children:`Complex caching, leaderboards, queues, sessions`}),t.jsx(n.td,{children:`Simple, high-throughput key-value cache`})]})]})]}),t.jsxs(n.p,{children:[`Pick `,t.jsx(n.strong,{children:`Redis`}),` by default for its features. Pick `,t.jsx(n.strong,{children:`Memcached`}),` for a very simple, large, multi-threaded object cache where persistence doesn't matter.`]})]}),`
`,t.jsxs(l,{q:`How do you handle stale data in a cache?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short TTLs`}),` for data that changes often.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-through`}),` so the cache is updated on every write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event-driven invalidation`}),`: delete keys when a change event arrives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stale-while-revalidate`}),`: serve the slightly old value while refreshing it in the background.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioned keys`}),` so a new version is a new key.`]}),`
`]}),t.jsx(n.p,{children:`The right mix depends on how stale the business can tolerate: seconds for prices, minutes for a catalog.`})]}),`
`,t.jsx(l,{q:`What is the difference between CDN caching and database caching?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`CDN caching`}),` stores static content (images, videos, JS/CSS, sometimes API responses) at edge servers near users, cutting network latency and origin bandwidth. `,t.jsx(n.strong,{children:`Database caching`}),` stores query results or objects in memory (Redis, Memcached) next to the app servers, cutting DB load and query time. A typical system uses both: CDN for assets, Redis for data.`]})}),`
`,t.jsx(l,{q:`When should you NOT use a cache?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frequently changing data`}),`: it would be invalidated before anyone reads it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strong consistency required`}),`: banking balances, inventory decrements where stale reads cause real harm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low-latency critical paths`}),` where an extra hop and the miss penalty hurt more than they help.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small datasets`}),` that the DB already serves from its own memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-heavy workloads`}),` with few repeated reads.`]}),`
`]})}),`
`,t.jsxs(l,{q:`What is a cache stampede and how do you prevent it?`,children:[t.jsx(n.p,{children:`A stampede (thundering herd) happens when a popular key expires and many requests miss at the same time, all hitting the database to rebuild the same value. Prevent it with:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request coalescing or a lock`}),` so only one request rebuilds the key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Probabilistic early expiration`}),` so the key is refreshed before it expires.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jittered TTLs`}),` so keys don't expire together.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stale-while-revalidate`}),` so readers get the old value during the rebuild.`]}),`
`]}),t.jsxs(n.p,{children:[`Related problems: `,t.jsx(n.strong,{children:`hot keys`}),` (fix with local caching or key replication) and `,t.jsx(n.strong,{children:`cache penetration`}),` for missing keys (fix with negative caching or a Bloom filter).`]})]}),`
`,t.jsx(i,{type:`key`,children:t.jsxs(n.p,{children:[`Cache = `,t.jsx(n.strong,{children:`fast copy of hot data`}),`. In interviews, say where the cache sits, which pattern you use (usually cache-aside), how you invalidate (TTL plus delete on write), the eviction policy, and how you handle stampedes, hot keys and cold starts.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};