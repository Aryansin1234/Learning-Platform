import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Hotspot Keys & Celebrity Problem`,summary:`When one key gets a huge share of traffic, it overloads one shard no matter how many you have. How to spot it and spread it out.`,level:`Advanced`,tags:[`hot key`,`hot partition`,`celebrity`,`key salting`,`singleflight`,`Redis`,`DynamoDB`,`fan-out`],order:14};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Sharding spreads `,t.jsx(n.strong,{children:`keys`}),` across nodes, not `,t.jsx(n.strong,{children:`traffic`}),`. If one key (a celebrity profile, a viral post, a global counter) gets a large share of requests, the single shard that owns it melts while the rest sit idle. Fixes fall into three groups: `,t.jsx(n.strong,{children:`cache it closer`}),` (in-process L1 cache, request coalescing), `,t.jsx(n.strong,{children:`copy it`}),` (replicas, salted copies for reads) and `,t.jsx(n.strong,{children:`split it`}),` (sharded counters for writes, aggregated later).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`hotspot key`}),` (hot key, hot partition) is a key whose request rate is far above average, enough to exceed the capacity of the single node, partition or shard responsible for it.`]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`celebrity problem`}),` is the classic social-network version: one account with tens of millions of followers creates enormous load whenever it posts (fan-out of writes) or whenever its profile and posts are read (concentrated reads).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Hash partitioning balances key counts, but one key still lands on one shard
flowchart LR
  C["Clients"] --> R["Router: hash(key) mod 4"]
  R -->|"user:1..user:9999, even"| S0["Shard 0, 20 percent CPU"]
  R --> S1["Shard 1, 22 percent CPU"]
  R -->|"post:viral123, 200k req/s"| S2["Shard 2, 100 percent CPU"]
  R --> S3["Shard 3, 19 percent CPU"]
  classDef hot fill:#fde2e1,stroke:#c0392b
  class S2 hot
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adding shards does not help.`}),` A key lives on exactly one shard; doubling the cluster leaves that shard just as hot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot keys cascade.`}),` A saturated Redis node times out, clients retry, cache misses pour onto the database, and unrelated keys on the same shard also fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Real traffic is skewed.`}),` Access patterns usually follow a power law (Zipf): a small number of keys get most of the traffic, and the top keys change suddenly when something goes viral.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`causes`,children:`Causes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Cause`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Read or write hot`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Celebrity users`}),t.jsx(n.td,{children:`A pop star's profile and timeline`}),t.jsx(n.td,{children:`Mostly read, plus fan-out writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Viral content`}),t.jsx(n.td,{children:`A post, video or product on the front page`}),t.jsx(n.td,{children:`Read`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Global counters`}),t.jsx(n.td,{children:`Like count on a viral post, global rate-limit counter`}),t.jsx(n.td,{children:`Write`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sequential keys`}),t.jsx(n.td,{children:`Auto-increment IDs or ordered keys in range-partitioned stores (HBase, Bigtable, Spanner)`}),t.jsx(n.td,{children:`Write, all inserts hit the last range`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time-based keys`}),t.jsxs(n.td,{children:[`Partition key `,t.jsx(n.code,{children:`2026-12-30`}),` or `,t.jsx(n.code,{children:`minute=10:42`})]}),t.jsx(n.td,{children:`Write, every event of the moment hits one partition`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Low-cardinality partition keys`}),t.jsxs(n.td,{children:[`Partition by `,t.jsx(n.code,{children:`country`}),` or `,t.jsx(n.code,{children:`status`})]}),t.jsx(n.td,{children:`Both`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flash events`}),t.jsx(n.td,{children:`Ticket sale, product drop, New Year message burst`}),t.jsx(n.td,{children:`Both`})]})]})]}),`
`,t.jsx(n.h2,{id:`detection`,children:`Detection`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-key metrics`}),`: sample request keys at the client or proxy and count top-K with a Count-Min Sketch or the Space-Saving algorithm. Alert when one key exceeds a share of a shard's capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis`}),`: `,t.jsx(n.code,{children:`redis-cli --hotkeys`}),` scans the keyspace and reports keys with the highest LFU access frequency. It only works when `,t.jsx(n.code,{children:`maxmemory-policy`}),` is an LFU policy (`,t.jsx(n.code,{children:`allkeys-lfu`}),` or `,t.jsx(n.code,{children:`volatile-lfu`}),`). `,t.jsx(n.code,{children:`OBJECT FREQ key`}),` reads one key's counter. `,t.jsx(n.code,{children:`MONITOR`}),` shows every command but is expensive, so use it only briefly. `,t.jsx(n.code,{children:`redis-cli --bigkeys`}),` finds large keys, which are a related problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard-level symptoms`}),`: one node at high CPU or network while others are idle, high p99 latency on one shard, throttling on one partition.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB`}),`: CloudWatch Contributor Insights shows the most accessed and most throttled partition keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic detection`}),`: some systems detect hot keys in real time and push them to local caches automatically, for example JD.com's open-source hotkey framework, and managed services such as Alibaba Cloud's Redis offering a hot key report.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`mitigations`,children:`Mitigations`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Pick a fix based on whether the key is read-hot or write-hot
flowchart TB
  H["Hot key detected"] --> Q{"Read hot or write hot?"}
  Q -->|read| R1["L1 in-process cache, short TTL"]
  R1 --> R2["Request coalescing / singleflight"]
  R2 --> R3["Replicate: read replicas or salted copies on N shards"]
  Q -->|write| W1["Split into N sub-keys, aggregate on read"]
  W1 --> W2["Buffer and batch writes in memory"]
  W2 --> W3["Fix key design: avoid sequential or time-only keys"]
`})}),`
`,t.jsx(n.h3,{id:`1-local-in-process-cache-l1`,children:`1. Local in-process cache (L1)`}),`
`,t.jsxs(n.p,{children:[`Keep the hottest keys in each application server's memory for a short TTL (1-5 s). With 500 app pods, a key read 200,000 times per second turns into at most 500 requests every few seconds to Redis. Libraries: Caffeine (Java), `,t.jsx(n.code,{children:`lru-cache`}),` (Node), Ristretto (Go). The cost is staleness of up to one TTL, and memory per pod, so cache only detected hot keys or a bounded LRU.`]}),`
`,t.jsx(n.h3,{id:`2-request-coalescing-singleflight`,children:`2. Request coalescing (singleflight)`}),`
`,t.jsxs(n.p,{children:[`When many concurrent requests miss the same key, only one fetches it; the others wait for that result. Go's `,t.jsx(n.code,{children:`golang.org/x/sync/singleflight`}),` is the usual reference; CDNs and Varnish do the same with request collapsing. This prevents a `,t.jsx(n.strong,{children:`cache stampede`}),` (thundering herd) on expiry.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`var group singleflight.Group

func GetPost(ctx context.Context, id string) (*Post, error) {
    if p, ok := l1.Get(id); ok {
        return p, nil
    }
    v, err, _ := group.Do("post:"+id, func() (any, error) {
        p, err := redisGetPost(ctx, id) // falls back to DB on miss
        if err == nil {
            l1.SetWithTTL(id, p, 2*time.Second)
        }
        return p, err
    })
    if err != nil {
        return nil, err
    }
    return v.(*Post), nil
}
`})}),`
`,t.jsx(n.h3,{id:`3-read-replicas-and-salted-copies`,children:`3. Read replicas and salted copies`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replicas`}),`: route reads for hot keys to replicas of the owning shard (Redis Cluster `,t.jsx(n.code,{children:`READONLY`}),` on replicas, DB read replicas). Limited by the number of replicas per shard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Salted copies`}),`: store the same value under N keys such as `,t.jsx(n.code,{children:`post:viral123#0`}),` to `,t.jsx(n.code,{children:`post:viral123#7`}),`, which hash to different shards. Readers pick a random suffix; writers update or invalidate all N copies.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`4-write-sharding-split-counters`,children:`4. Write sharding: split counters`}),`
`,t.jsx(n.p,{children:`A single counter that receives 100,000 increments per second cannot live on one key. Split it into N sub-counters, write to a random one, and sum them on read (or periodically roll them up).`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import random
import redis

r = redis.Redis()
SHARDS = 16  # tune: more shards = more write spread, more keys to sum

def incr_likes(post_id: str) -> None:
    shard = random.randrange(SHARDS)
    # Hash tags are intentionally NOT used, so sub-keys land on different cluster slots
    r.incr(f"likes:{post_id}:{shard}")

def get_likes(post_id: str) -> int:
    keys = [f"likes:{post_id}:{i}" for i in range(SHARDS)]
    # In Redis Cluster, MGET needs keys in one slot, so read per key (pipeline per node in practice)
    return sum(int(r.get(k) or 0) for k in keys)
`})}),`
`,t.jsxs(n.p,{children:[`Readers can cache the summed total for a second or two, because exact real-time like counts rarely matter. Other options: buffer increments in the app and flush `,t.jsx(n.code,{children:`INCRBY likes:p 37`}),` every 100 ms, or send increments to Kafka and aggregate in a stream processor.`]}),`
`,t.jsx(n.h3,{id:`5-fix-key-design`,children:`5. Fix key design`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Avoid `,t.jsx(n.strong,{children:`monotonically increasing keys`}),` in range-partitioned stores: hash or reverse them, or prefix with a bucket (`,t.jsx(n.code,{children:`hash(id) mod 16`}),` + id).`]}),`
`,t.jsxs(n.li,{children:[`For time-series writes, use a `,t.jsx(n.strong,{children:`composite key`}),` like `,t.jsx(n.code,{children:`(device_id, day)`}),` instead of `,t.jsx(n.code,{children:`day`}),` alone.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`high-cardinality partition keys`}),` in DynamoDB and Cassandra.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`6-adaptive-capacity-dynamodb`,children:`6. Adaptive capacity (DynamoDB)`}),`
`,t.jsxs(n.p,{children:[`DynamoDB automatically gives more of a table's throughput to busy partitions (`,t.jsx(n.strong,{children:`adaptive capacity`}),`), and `,t.jsx(n.strong,{children:`splits a hot partition`}),` into new partitions when traffic stays high ("split for heat"). It does not remove the hard per-partition limits of about 3,000 read units and 1,000 write units per second, and one single item cannot be split, so a truly hot single key still needs caching (DAX) or write sharding.`]}),`
`,t.jsx(n.h3,{id:`7-celebrities-fan-out-on-write-vs-on-read`,children:`7. Celebrities: fan-out on write vs on read`}),`
`,t.jsx(i,{items:[{title:`Fan-out on write (push)`,tagline:`Copy each new post into every follower’s timeline`,points:[`Fast timeline reads: one precomputed list`,`A celebrity post means millions of writes`,`Wasteful for inactive followers`,`Good for normal users with few followers`]},{title:`Fan-out on read (pull)`,tagline:`Fetch posts from followed accounts at read time`,points:[`One write per post, no matter the follower count`,`Reads are more expensive and need merging`,`Celebrity posts get cached hot and read by everyone`,`Good for accounts with huge follower counts`]}]}),`
`,t.jsxs(n.p,{children:[`Twitter's well-known `,t.jsx(n.strong,{children:`hybrid`}),`: push posts from normal users into followers' cached timelines, but pull posts from celebrities at read time and merge them in. The celebrity's recent posts become one hot cached object, which then needs the L1 and replication techniques above.`]}),`
`,t.jsx(n.h2,{id:`walkthrough-viral-post-read-storm`,children:`Walkthrough: viral post read storm`}),`
`,t.jsx(c,{title:`A viral post overloads one Redis shard, then L1 cache and singleflight absorb it`,height:360,nodes:[{id:`users`,label:`Users`,sub:`200k req/s`,x:10,y:50,kind:`user`},{id:`app`,label:`API pods`,sub:`500 replicas`,x:36,y:50,kind:`service`},{id:`r2`,label:`Redis shard 2`,sub:`owns post:viral123`,x:66,y:18,kind:`cache`},{id:`r5`,label:`Redis shard 5`,sub:`salted copy 5`,x:66,y:82,kind:`cache`},{id:`db`,label:`PostgreSQL`,sub:`posts table`,x:90,y:50,kind:`db`}],steps:[{from:`users`,to:`app`,label:`GET /posts/viral123`,detail:`The post hits the front page. Traffic for this one ID jumps from 50 to 200,000 requests per second.`},{from:`app`,to:`r2`,label:`GET post:viral123 (x200k/s)`,tone:`warn`,detail:`Every pod asks Redis for the same key. The cluster slot for that key lives on shard 2, so it gets all of it.`},{from:`r2`,to:`app`,label:`timeouts, CPU 100 percent`,tone:`bad`,detail:`One Redis thread cannot serve that rate. Other keys on shard 2 start timing out too.`},{from:`app`,to:`db`,label:`SELECT * FROM posts WHERE id=..`,tone:`bad`,detail:`Pods treat timeouts as misses and fall back to the database, creating a stampede. This is the outage.`},{from:`app`,to:`app`,label:`hot key detected: enable L1`,tone:`ok`,detail:`A top-K sketch in the client flags post:viral123. Pods now keep it in an in-process LRU with a 2 second TTL.`},{from:`app`,to:`app`,label:`singleflight: 1 fetch per pod`,tone:`ok`,detail:`When the L1 entry expires, concurrent requests in a pod share one in-flight fetch instead of each calling Redis.`},{from:`app`,to:`r5`,label:`GET post:viral123#5 (random)`,tone:`ok`,detail:`That one fetch reads a random salted copy, so even the refreshes are spread over 8 shards.`},{from:`r5`,to:`app`,label:`post JSON`,tone:`ok`,detail:`Redis load drops to about 500 pods divided by 2 seconds, around 250 requests per second, spread across shards.`},{from:`app`,to:`users`,label:`200 OK from L1`,tone:`ok`,detail:`Almost every request is now served from pod memory in microseconds. The cost is up to 2 seconds of staleness.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Read path after mitigation: L1, then coalesced fetch, then salted copy, then DB
sequenceDiagram
  autonumber
  participant U as User
  participant A as API pod
  participant L as L1 cache
  participant R as Redis, random copy
  participant D as PostgreSQL
  U->>A: GET /posts/viral123
  A->>L: lookup post:viral123
  alt L1 hit
    L-->>A: post
  else L1 miss, first caller in pod
    A->>R: GET post:viral123 copy k
    alt Redis hit
      R-->>A: post
    else Redis miss
      A->>D: SELECT post
      D-->>A: row
      A->>R: SET all N copies
    end
    A->>L: store with 2 s TTL
  end
  A-->>U: 200 OK
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-the-mitigations`,children:`Advantages and disadvantages of the mitigations`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`Helps with`}),t.jsx(n.th,{children:`Cost`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`L1 in-process cache`}),t.jsx(n.td,{children:`Read-hot keys`}),t.jsx(n.td,{children:`Staleness up to TTL, memory per pod, harder invalidation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Singleflight / coalescing`}),t.jsx(n.td,{children:`Stampedes on miss or expiry`}),t.jsx(n.td,{children:`Waiting callers share one failure; needs timeouts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read replicas`}),t.jsx(n.td,{children:`Read-hot keys`}),t.jsx(n.td,{children:`Replica lag; capped by replicas per shard`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Salted copies`}),t.jsx(n.td,{children:`Read-hot keys`}),t.jsx(n.td,{children:`N writes or invalidations per update`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Split counters`}),t.jsx(n.td,{children:`Write-hot counters`}),t.jsx(n.td,{children:`Reads must sum N keys; slightly stale totals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write buffering`}),t.jsx(n.td,{children:`Write-hot counters`}),t.jsx(n.td,{children:`Lose buffered increments if a pod crashes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Better key design`}),t.jsx(n.td,{children:`Sequential and time keys`}),t.jsx(n.td,{children:`Requires migration; range scans get harder`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Adaptive capacity`}),t.jsx(n.td,{children:`Uneven partitions in DynamoDB`}),t.jsx(n.td,{children:`Does not split a single hot item`})]})]})]}),`
`,t.jsx(o,{pros:[`L1 caching plus singleflight removes most read-hot load with little code`,`Split counters scale writes almost linearly with the number of sub-keys`,`Detection with top-K sketches is cheap and works in real time`],cons:[`Every fix trades freshness or write cost for spread`,`Hot keys change quickly, so static configuration is not enough`,`Salting and splitting complicate reads, invalidation and transactions`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design keys for spread`}),` from day one: high-cardinality partition keys, no time-only or sequential keys in range-partitioned stores.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Detect continuously`}),`: top-K per shard in clients or proxies, and dashboards of per-shard load, not just cluster averages.`]}),`
`,t.jsxs(n.li,{children:[`Combine `,t.jsx(n.strong,{children:`L1 cache + singleflight + jittered TTLs`}),` as the default read-path protection.`]}),`
`,t.jsxs(n.li,{children:[`Treat `,t.jsx(n.strong,{children:`timeouts as errors, not misses`}),`, so a slow cache does not trigger a database stampede; add circuit breakers.`]}),`
`,t.jsxs(n.li,{children:[`Make counters `,t.jsx(n.strong,{children:`approximately correct`}),` where the product allows it (likes, views).`]}),`
`,t.jsxs(n.li,{children:[`Load test with `,t.jsx(n.strong,{children:`Zipf-distributed`}),` keys, not uniform random keys.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter`}),`: hybrid fan-out, pushing tweets from normal users into Redis timelines but merging celebrity tweets at read time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook`}),`: the Memcache paper (2013) describes leases to stop thundering herds and regional pools to replicate hot keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instagram`}),`: like counts on popular posts are denormalised and cached instead of counted on each read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ticketing and flash sales`}),`: inventory for one hot event is split into buckets of seats so purchases do not all lock one row.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-assisted client-side caching`}),` (Redis 6+ `,t.jsx(n.code,{children:`CLIENT TRACKING`}),` with RESP3 invalidation messages, also in Valkey) makes L1 caches safer, because the server tells clients when a cached key changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Valkey`}),`, the Linux Foundation fork of Redis created in 2024, added multi-threaded I/O improvements in Valkey 8 that raise per-node throughput, which raises the ceiling for a hot shard but does not remove it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB warm throughput`}),` (November 2024) lets you see and pre-warm the throughput a table can handle instantly, useful before planned spikes like launches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis 8`}),` (2025) added AGPLv3 as an open-source license option again, so teams now choose between Redis and Valkey; both keep `,t.jsx(n.code,{children:`--hotkeys`}),`, LFU counters and client tracking.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Hot key`}),t.jsx(n.th,{children:`Large key (big key)`}),t.jsx(n.th,{children:`Cache stampede`}),t.jsx(n.th,{children:`Uneven sharding`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Problem`}),t.jsx(n.td,{children:`Too many requests for one key`}),t.jsx(n.td,{children:`One value is huge (MB-sized list or hash)`}),t.jsx(n.td,{children:`Many misses for one key at once`}),t.jsx(n.td,{children:`Some shards own more keys or data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Symptom`}),t.jsx(n.td,{children:`One shard at 100 percent CPU`}),t.jsx(n.td,{children:`Slow commands, network spikes, blocking deletes`}),t.jsx(n.td,{children:`DB spike when a key expires`}),t.jsx(n.td,{children:`Some shards fuller than others`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fix`}),t.jsx(n.td,{children:`L1 cache, replicate, split`}),t.jsxs(n.td,{children:[`Split the value, paginate, `,t.jsx(n.code,{children:`UNLINK`})]}),t.jsx(n.td,{children:`Singleflight, locks, early refresh`}),t.jsx(n.td,{children:`Rebalance, better partition key, virtual nodes`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsx(n.p,{children:`A supermarket has 20 checkout lanes, but a celebrity is signing autographs at lane 7. Opening more lanes does nothing for the queue at lane 7. You can give out printed signed photos at the door (L1 cache), let one person collect autographs for a whole group (singleflight), bring in look-alike signing tables at other lanes (salted copies), or, for the guest book everyone wants to sign, put out 16 guest books and count the signatures at the end of the day (split counters).`})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`Your Redis cluster has 30 shards but one shard is at 100 percent CPU. What do you do?`,children:[t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Confirm it is a hot key`}),`, not a big key or uneven slot distribution: check per-shard ops, run `,t.jsx(n.code,{children:`--hotkeys`}),` with LFU or sample keys on the client, check `,t.jsx(n.code,{children:`--bigkeys`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immediate relief`}),`: enable an in-process L1 cache with a short TTL for the hot keys, and add singleflight so misses are coalesced. Make sure timeouts do not fall through to the database.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spread reads`}),`: read from replicas, or store N salted copies on different slots.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`If write-hot`}),`: split the key into sub-keys and aggregate, or buffer writes in the app.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prevent recurrence`}),`: automatic top-K detection and Zipf load tests.`]}),`
`]}),t.jsx(n.p,{children:`Adding more shards does not help, because the key still lives on one slot.`})]}),`
`,t.jsxs(s,{q:`How would you implement a like counter for a post that gets 100,000 likes per second?`,children:[t.jsxs(n.p,{children:[`Split it. Write each increment to `,t.jsx(n.code,{children:`likes:post:shard`}),` with a random shard in 0 to N-1, so writes spread across N keys on different nodes. Reads sum the N keys and cache the total for a second or two. Alternatively, buffer increments in each app server and flush `,t.jsx(n.code,{children:`INCRBY`}),` every 100 ms, or stream likes to Kafka and aggregate in Flink into a counter table.`]}),t.jsx(n.p,{children:`Keep the per-user like record (who liked what) separately, in a store partitioned by user or post-and-user, to stop double likes. The count can be eventually consistent.`})]}),`
`,t.jsxs(s,{q:`What is singleflight and how is it different from a cache?`,children:[t.jsxs(n.p,{children:[`Singleflight deduplicates `,t.jsx(n.strong,{children:`concurrent in-flight`}),` calls for the same key: the first caller does the work and the rest wait and get the same result. It keeps nothing after the call returns. A cache stores the result for later callers.`]}),t.jsx(n.p,{children:`They are complementary: the cache serves most requests, and singleflight protects the backend at the moments the cache entry is missing or expired. Add a timeout so one slow fetch does not block all waiters forever.`})]}),`
`,t.jsx(s,{q:`How does Twitter-style fan-out handle celebrities with 100 million followers?`,children:t.jsxs(n.p,{children:[`For normal accounts, `,t.jsx(n.strong,{children:`fan-out on write`}),`: a new tweet is pushed into each follower's cached timeline, so reading a timeline is one cheap lookup. For celebrities this would mean 100 million writes per tweet, so they use `,t.jsx(n.strong,{children:`fan-out on read`}),`: their tweets are not pushed. When a user loads the timeline, the service merges the precomputed timeline with recent tweets from the celebrities they follow. Those celebrity tweet lists are hot keys themselves, served from heavily replicated caches.`]})}),`
`,t.jsxs(s,{q:`Why are sequential or timestamp keys dangerous in some databases but fine in others?`,children:[t.jsxs(n.p,{children:[`In `,t.jsx(n.strong,{children:`range-partitioned`}),` stores (HBase, Bigtable, Spanner, CockroachDB, MongoDB with ranged shard keys), keys are stored in sorted order and split into ranges. Monotonic keys mean every new insert goes to the last range, so one node takes all writes. Fixes: hash or reverse the key, prefix it with a bucket number, or use UUIDv4 in those systems.`]}),t.jsxs(n.p,{children:[`In `,t.jsx(n.strong,{children:`hash-partitioned`}),` stores (DynamoDB, Cassandra, Redis Cluster), sequential keys hash to random places, so inserts spread fine. But a key that is only a date is still hot there, because all events for that date share one key.`]})]}),`
`,t.jsx(s,{q:`Does DynamoDB adaptive capacity solve hot partitions?`,children:t.jsxs(n.p,{children:[`Partly. Adaptive capacity shifts unused table throughput to busy partitions, and DynamoDB splits partitions that stay hot. But each partition still has limits (about 3,000 RCU and 1,000 WCU per second), and a `,t.jsx(n.strong,{children:`single item`}),` cannot be split across partitions. A single hot item still needs DAX or another cache for reads, or write sharding with suffixes for writes. Good partition key design remains the main defence.`]})}),`
`,t.jsx(s,{q:`How do you detect hot keys in real time without hurting performance?`,children:t.jsxs(n.p,{children:[`Sample, do not log everything. In the client library or proxy, sample a small percentage of requests and feed keys into a streaming top-K structure (Space-Saving or Count-Min Sketch with a heap). Export the top keys per shard every few seconds, alert when a key passes a threshold, and optionally push hot keys to the L1 cache automatically. Server-side, Redis `,t.jsx(n.code,{children:`--hotkeys`}),` with an LFU policy and per-shard CPU and ops metrics confirm the picture. Avoid `,t.jsx(n.code,{children:`MONITOR`}),` on busy production nodes.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Sharding spreads keys, not load. For `,t.jsx(n.strong,{children:`read-hot`}),` keys: L1 cache with short TTL, singleflight, then replicas or salted copies. For `,t.jsx(n.strong,{children:`write-hot`}),` keys: split into sub-keys and aggregate, or buffer. For `,t.jsx(n.strong,{children:`celebrities`}),`: fan-out on read. Always mention `,t.jsx(n.strong,{children:`detection`}),` (top-K sampling, `,t.jsx(n.code,{children:`--hotkeys`}),`) and that adding shards does not help.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};