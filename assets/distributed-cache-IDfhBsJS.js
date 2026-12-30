import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Distributed Cache`,summary:`Design a Redis or Memcached style cache cluster: sharding with hash slots or consistent hashing, replication and failover, eviction, hot keys, thundering herds, keeping the cache consistent with the database, client versus proxy routing, and multi-region.`,level:`Advanced`,tags:[`HLD`,`distributed cache`,`Redis`,`Memcached`,`consistent hashing`,`eviction`,`hot keys`,`thundering herd`,`cache invalidation`],order:19};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A distributed cache is a sharded, in-memory key-value tier that absorbs reads in front of slower databases. The design work is in `,t.jsx(n.strong,{children:`routing`}),` (hash slots or consistent hashing, done by a smart client or a proxy), `,t.jsx(n.strong,{children:`availability`}),` (primary-replica per shard with automatic failover, accepting that async replication can lose recent writes), `,t.jsx(n.strong,{children:`memory management`}),` (eviction policy and TTLs), `,t.jsx(n.strong,{children:`load pathologies`}),` (hot keys and thundering herds), and `,t.jsx(n.strong,{children:`correctness`}),` (how stale the cache can get relative to the database, and how invalidation reaches every copy).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`distributed cache`}),` stores copies of frequently read data in RAM across many servers so applications can read it in well under a millisecond instead of querying a database. It is usually `,t.jsx(n.strong,{children:`not the source of truth`}),`: losing it should cost latency and database load, not data. Redis and Memcached are the two canonical engines; managed offerings such as Amazon ElastiCache and MemoryStore run them for you.`]}),`
`,t.jsxs(n.p,{children:[`This page designs the cluster itself. Cache patterns (cache-aside, write-through, write-behind) and eviction basics are on `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`; ring mechanics are on `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`Consistent hashing`}),`; the single-node data structure is on `,t.jsx(n.a,{href:`#/low-level-design/lld-lru-cache`,children:`LLD: LRU cache`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`get`}),`, `,t.jsx(n.code,{children:`set`}),` with optional TTL, `,t.jsx(n.code,{children:`delete`}),`, and batch `,t.jsx(n.code,{children:`mget`}),` / `,t.jsx(n.code,{children:`mset`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Atomic operations: `,t.jsx(n.code,{children:`incr`}),`, `,t.jsx(n.code,{children:`set if not exists`}),` (needed for locks and deduplication).`]}),`
`,t.jsx(n.li,{children:`Optional rich types (hashes, sorted sets) if we follow Redis rather than Memcached.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: p99 under 1 ms inside a zone, including the network hop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: millions of operations per second, scaling linearly with nodes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: 99.99%; a shard failure must fail over in seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Elastic`}),`: add and remove nodes online with minimal miss storms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bounded staleness`}),`: cached values may lag the database by a bounded, configurable amount.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Durable storage guarantees (persistence is a warm-restart aid, not a durability promise).`}),`
`,t.jsx(n.li,{children:`Strong consistency between cache and database across all failure cases (we will bound it, not eliminate it).`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 5M reads per second and 250K writes per second at peak, 500M hot keys, average value 1 KB, target hit ratio 95%.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data in cache`}),t.jsx(n.td,{children:`500M x 1 KB`}),t.jsx(n.td,{children:`about 500 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`With overhead`}),t.jsx(n.td,{children:`per-key metadata and fragmentation, about 1.3x`}),t.jsx(n.td,{children:`about 650 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memory per node`}),t.jsx(n.td,{children:`64 GB usable of a 100 GB host, rest for fork and buffers`}),t.jsx(n.td,{children:`64 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Primaries for memory`}),t.jsx(n.td,{children:`650 / 64`}),t.jsx(n.td,{children:`about 11, round to 12`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ops per primary`}),t.jsx(n.td,{children:`single Redis process handles about 100K to 200K simple ops per second`}),t.jsx(n.td,{children:`5.25M / 12 is about 440K: too high`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Primaries for throughput`}),t.jsx(n.td,{children:`5.25M / 150K`}),t.jsx(n.td,{children:`about 36 primaries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`With one replica each`}),t.jsx(n.td,{children:`36 x 2`}),t.jsx(n.td,{children:`72 processes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DB load at 95% hits`}),t.jsx(n.td,{children:`5M x 5%`}),t.jsx(n.td,{children:`250K reads per second still reach the DB`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Throughput again decides the shard count. Also note how sensitive the database is to hit ratio: dropping from 95% to 90% `,t.jsx(n.strong,{children:`doubles`}),` database read load. That is why cold starts and mass invalidations are dangerous.`]}),`
`,t.jsx(o,{items:[{value:`< 1 ms`,label:`p99 target per op inside one zone`},{value:`16,384`,label:`hash slots in Redis Cluster`},{value:`~100K+`,label:`simple ops per second per single-threaded Redis process`},{value:`95% to 90%`,label:`hit ratio drop that doubles database load`},{value:`seconds`,label:`typical automatic failover time for a shard`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`interface Cache {
  get(key: string): Promise<Buffer | null>;
  mget(keys: string[]): Promise<(Buffer | null)[]>;
  set(key: string, value: Buffer, opts?: { ttlSeconds?: number; ifNotExists?: boolean }): Promise<boolean>;
  delete(key: string): Promise<void>;
  incr(key: string, by?: number): Promise<number>;
}

// Helper most callers actually use: read-through with stampede protection.
async function getOrLoad<T>(key: string, ttl: number, loader: () => Promise<T>): Promise<T>;
`})}),`
`,t.jsxs(n.p,{children:[`Key naming conventions are part of the API: `,t.jsx(n.code,{children:`user:42:profile`}),`, `,t.jsx(n.code,{children:`v3:product:981`}),`. A `,t.jsx(n.strong,{children:`version prefix`}),` lets you invalidate a whole class of keys by bumping a number. Redis `,t.jsx(n.strong,{children:`hash tags`}),` (`,t.jsx(n.code,{children:`{user:42}:cart`}),`, `,t.jsx(n.code,{children:`{user:42}:profile`}),`) force related keys onto the same slot so multi-key operations work in cluster mode.`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.p,{children:`Inside each node:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Element`}),t.jsx(n.th,{children:`Purpose`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hash table`}),t.jsx(n.td,{children:`key to entry pointer, incremental rehashing to avoid pauses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Entry`}),t.jsx(n.td,{children:`value bytes, TTL, last access time or frequency counter for eviction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Expiry index`}),t.jsx(n.td,{children:`keys with a TTL; expired lazily on access and actively by sampling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Slab or allocator`}),t.jsx(n.td,{children:`Memcached uses slab classes; Redis uses jemalloc`})]})]})]}),`
`,t.jsx(n.p,{children:`Cluster metadata: slot or token to node mapping, the primary and replicas for each shard, and a configuration epoch so stale views lose to fresh ones.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  SHARD ||--|{ NODE : "has"
  SHARD ||--o{ SLOT : "owns"
  SLOT ||--o{ KEY : "contains"
  SHARD {
    int shard_id
    int config_epoch
  }
  NODE {
    string node_id
    string role
    string zone
    long repl_offset
  }
  SLOT {
    int slot
    string state
  }
  KEY {
    string key
    int ttl
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-sharding-and-routing`,children:`Step 5: Sharding and routing`}),`
`,t.jsx(n.h3,{id:`choosing-a-shard`,children:`Choosing a shard`}),`
`,t.jsx(n.p,{children:`Two common schemes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash slots`}),` (Redis Cluster): `,t.jsx(n.code,{children:`slot = CRC16(key) mod 16384`}),`; each shard owns a set of slots. Rebalancing moves slots, which is explicit and easy to reason about.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistent hashing with virtual nodes`}),` (Memcached clients such as ketama, many proxies): add a node and only about 1/N of keys remap.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Avoid plain `,t.jsx(n.code,{children:`hash mod N`}),`: adding one node remaps almost every key and the hit ratio collapses to near zero, sending the full read load to the database.`]}),`
`,t.jsx(n.h3,{id:`who-does-the-routing`,children:`Who does the routing`}),`
`,t.jsx(i,{items:[{title:`Smart client`,tagline:`Driver holds the slot map and talks to shards directly`,points:[`One network hop, lowest latency`,`Every language needs a cluster-aware driver`,`Clients must handle redirects and map refreshes`,`Used by Redis Cluster clients and ketama-based Memcached clients`]},{title:`Proxy tier`,tagline:`Clients talk to a stateless proxy that routes`,points:[`Simple clients, central control of routing and failover`,`Extra hop, usually a fraction of a millisecond`,`Proxy fleet must scale and be highly available`,`Examples: Twemproxy, Envoy Redis proxy, Meta mcrouter`]},{title:`Sidecar`,tagline:`Proxy runs next to each app instance`,points:[`Hop is over localhost`,`Routing config pushed by a control plane`,`Many proxy instances to upgrade`,`Natural fit inside a service mesh`]}]}),`
`,t.jsxs(n.p,{children:[`In Redis Cluster, a node that receives a key it does not own replies `,t.jsx(n.code,{children:`MOVED slot host:port`}),`, and the client updates its map. During slot migration it replies `,t.jsx(n.code,{children:`ASK`}),`, meaning try the other node for this one request only.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import binascii

SLOTS = 16384

def key_slot(key: str) -> int:
    # Honour hash tags: only the part inside the first non-empty pair of braces is hashed.
    s = key.find("{")
    if s != -1:
        e = key.find("}", s + 1)
        if e > s + 1:
            key = key[s + 1:e]
    return binascii.crc_hqx(key.encode(), 0) % SLOTS   # CRC16-CCITT (XMODEM), as Redis uses

class ClusterClient:
    def __init__(self, slot_map):
        self.slot_map = slot_map            # slot -> primary address

    def get(self, key):
        addr = self.slot_map[key_slot(key)]
        reply = self.conn(addr).execute("GET", key)
        if reply.is_moved():                # MOVED 3999 10.0.0.7:6379
            self.refresh_slot_map()
            return self.get(key)
        return reply.value
`})}),`
`,t.jsx(n.h2,{id:`step-6-replication-and-failover`,children:`Step 6: Replication and failover`}),`
`,t.jsxs(n.p,{children:[`Each shard has one `,t.jsx(n.strong,{children:`primary`}),` and one or more `,t.jsx(n.strong,{children:`replicas`}),` in other zones. Writes go to the primary, which streams them to replicas `,t.jsx(n.strong,{children:`asynchronously`}),`. Reads go to the primary by default; reading from replicas adds capacity but returns slightly stale data.`]}),`
`,t.jsxs(n.p,{children:[`Failover: when a primary stops responding, either the other primaries vote (Redis Cluster) or a separate quorum of watchers decides (Redis Sentinel). A replica is promoted, the slot map's epoch increases, clients refresh. The classic interview point is `,t.jsx(n.strong,{children:`what is lost`}),`: with async replication, writes the primary acknowledged but had not yet sent are gone. For a cache that is usually acceptable. Redis's `,t.jsx(n.code,{children:`WAIT`}),` command can block until N replicas acknowledge, which narrows but does not fully close the window.`]}),`
`,t.jsxs(n.p,{children:[`Split brain is the other trap. If the old primary is isolated with some clients, it can keep accepting writes that will be discarded. Redis mitigates with `,t.jsx(n.code,{children:`min-replicas-to-write`}),`, so a primary that cannot see its replicas stops accepting writes. See `,t.jsx(n.a,{href:`#/foundations/quorums-and-split-brain`,children:`Quorums and split brain`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Healthy
  Healthy --> Suspected: primary misses pings
  Suspected --> Healthy: pings resume
  Suspected --> Failed: majority of primaries agree
  Failed --> Electing: replicas request votes
  Electing --> Promoted: replica wins with new epoch
  Promoted --> Healthy: clients refresh slot map
  Promoted --> Healthy: old primary rejoins as replica
`})}),`
`,t.jsx(n.p,{children:`Memcached takes the opposite approach: no replication at all. A dead node simply means misses for its keys, which the client rehashes elsewhere. That is simpler, and fine when the database can absorb one node's worth of misses.`}),`
`,t.jsx(n.h2,{id:`step-7-memory-and-eviction`,children:`Step 7: Memory and eviction`}),`
`,t.jsx(n.p,{children:`When memory is full, the cache must evict. Common policies:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Policy`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Good for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LRU`}),t.jsx(n.td,{children:`Evict least recently used`}),t.jsx(n.td,{children:`General workloads with recency locality`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LFU`}),t.jsx(n.td,{children:`Evict least frequently used, counters decay`}),t.jsx(n.td,{children:`Stable popularity, resists scans`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TTL-first`}),t.jsx(n.td,{children:`Evict keys closest to expiry`}),t.jsx(n.td,{children:`Mostly TTL-driven data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Random`}),t.jsx(n.td,{children:`Evict a random key`}),t.jsx(n.td,{children:`Cheap, surprisingly decent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No eviction`}),t.jsx(n.td,{children:`Reject writes when full`}),t.jsx(n.td,{children:`Caches holding data you cannot recompute`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Redis implements `,t.jsx(n.strong,{children:`approximated LRU and LFU`}),` by sampling a handful of keys and evicting the best candidate, which avoids maintaining a global list. Memcached uses per-slab-class LRU with segmented hot, warm and cold queues. Modern research policies such as W-TinyLFU (used by Caffeine) and S3-FIFO improve hit ratio for skewed traffic, which matters most for local in-process caches.`]}),`
`,t.jsxs(n.p,{children:[`TTLs do two jobs: they bound staleness and they free memory. Add `,t.jsx(n.strong,{children:`jitter`}),` (for example TTL plus or minus 10%) so keys written together do not all expire in the same second.`]}),`
`,t.jsx(n.h2,{id:`step-8-hot-keys`,children:`Step 8: Hot keys`}),`
`,t.jsxs(n.p,{children:[`Hashing balances keys, not requests. A celebrity profile or flash-sale product can drive a single shard to 100% CPU while others idle. Detection: per-key sampling on the server, client-side counters, or Redis's `,t.jsx(n.code,{children:`--hotkeys`}),` scan with LFU enabled. Mitigations, from simplest:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local in-process cache`}),` on each app server with a short TTL (1 to 5 seconds). Thousands of app servers each hold a copy, so the shard sees one refresh per server per TTL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read from replicas`}),` for that key class.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key replication`}),`: write `,t.jsx(n.code,{children:`hot:product:9#0`}),` through `,t.jsx(n.code,{children:`#7`}),` to different slots and have readers pick one at random.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request coalescing`}),` in a proxy: many concurrent gets for the same key become one upstream get.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot keys`}),` for the general treatment.`]}),`
`,t.jsx(n.h2,{id:`step-9-thundering-herd-and-cache-stampede`,children:`Step 9: Thundering herd and cache stampede`}),`
`,t.jsx(n.p,{children:`When a popular key expires or is evicted, every request misses at once and they all hit the database to rebuild the same value. Defences:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single flight / mutex`}),`: the first miss takes a short lock (`,t.jsx(n.code,{children:`SET lock:key token NX PX 3000`}),`); others wait briefly or serve stale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stale-while-revalidate`}),`: store a soft expiry inside the value and a longer hard TTL. After the soft expiry, one request refreshes in the background while everyone else still gets the old value.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Probabilistic early refresh`}),` (often called XFetch): each reader refreshes early with a probability that rises as expiry approaches, so exactly one usually refreshes before the deadline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Warm-up`}),` after deploys or failover, and gradual traffic shift, so a cold cache does not face full load.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Probabilistic early expiration. delta is how long recompute takes, beta around 1.
func shouldRefresh(now, expiry time.Time, delta time.Duration, beta float64) bool {
	gap := time.Duration(float64(delta) * beta * -math.Log(rand.Float64()))
	return now.Add(gap).After(expiry)
}

func GetOrLoad(ctx context.Context, key string, ttl time.Duration, load func() ([]byte, error)) ([]byte, error) {
	if e, ok := cache.Get(ctx, key); ok && !shouldRefresh(time.Now(), e.Expiry, e.Delta, 1.0) {
		return e.Value, nil
	}
	v, err, _ := group.Do(key, func() (any, error) { // singleflight inside this process
		start := time.Now()
		val, err := load()
		if err == nil {
			cache.Set(ctx, key, Entry{Value: val, Expiry: time.Now().Add(jitter(ttl)), Delta: time.Since(start)})
		}
		return val, err
	})
	if err != nil {
		return nil, err
	}
	return v.([]byte), nil
}
`})}),`
`,t.jsx(n.h2,{id:`step-10-consistency-with-the-database`,children:`Step 10: Consistency with the database`}),`
`,t.jsxs(n.p,{children:[`The cache is a second copy, so it can be stale. The standard choice is `,t.jsx(n.strong,{children:`cache-aside with delete on write`}),`: update the database, then delete the cache key; the next read repopulates. Deleting is preferred over setting because two concurrent writers that both set can leave the older value in the cache.`]}),`
`,t.jsx(n.p,{children:`Delete-after-write still has a race: a reader misses, reads the old row, gets delayed, a writer updates the DB and deletes the key, then the slow reader writes the old value into the cache. Fixes in increasing strength:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short TTLs`}),` bound how long the stale value survives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delayed double delete`}),`: delete again a second or so after the write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leases`}),` (from Meta's memcache paper): a miss returns a lease token; a set is accepted only with a valid token, and a delete invalidates outstanding leases, so the slow reader's stale set is rejected.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version checks`}),`: store the row version with the value and only overwrite with a higher version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC-driven invalidation`}),`: tail the database log (`,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`Change data capture`}),`) and delete affected keys. This catches writes from every service, including ones that forget to invalidate, and retries reliably via a queue.`]}),`
`]}),`
`,t.jsx(n.p,{children:`If the business truly needs read-after-write, route that user's reads to the database for a few seconds after their write, or use write-through for that entity.`}),`
`,t.jsx(n.h2,{id:`step-11-high-level-architecture`,children:`Step 11: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Apps["App tier"]
    A1["Service pod"] --> L1["In-process cache"]
    A2["Service pod"] --> L2["In-process cache"]
  end
  subgraph Proxy["Routing"]
    PX["Cache proxy · slot map, coalescing"]
  end
  subgraph Cluster["Cache cluster · 3 zones"]
    S1P["Shard 1 primary"] --> S1R["Shard 1 replica"]
    S2P["Shard 2 primary"] --> S2R["Shard 2 replica"]
    S3P["Shard 3 primary"] --> S3R["Shard 3 replica"]
  end
  A1 --> PX
  A2 --> PX
  PX --> S1P
  PX --> S2P
  PX --> S3P
  A1 -- "on miss" --> DB[("Primary database")]
  DB -- "binlog" --> CDC["CDC consumer"]
  CDC --> Q[["Invalidation queue"]]
  Q --> INV["Invalidator"]
  INV --> PX
  CP["Control plane · health, failover, config"] -.-> PX
  CP -.-> Cluster
`})}),`
`,t.jsx(n.h2,{id:`step-12-key-flows`,children:`Step 12: Key flows`}),`
`,t.jsx(n.p,{children:`The read path on a miss, with stampede protection and a lease:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant S as Service
  participant P as Proxy
  participant C as Cache shard
  participant D as Database
  S->>P: get product:9
  P->>C: get product:9
  C-->>P: miss plus lease L1
  P-->>S: miss, lease L1
  S->>D: select product 9
  D-->>S: row v12
  S->>P: set product:9 with lease L1, ttl 300
  P->>C: set if lease valid
  C-->>P: stored
  Note over S,C: concurrent misses got no lease and wait briefly or get stale
`})}),`
`,t.jsx(n.p,{children:`The write path with CDC invalidation, step by step:`}),`
`,t.jsx(l,{title:`Write, invalidate and repopulate through CDC`,height:400,nodes:[{id:`svc`,label:`Order service`,sub:`writer`,x:10,y:30,kind:`service`},{id:`db`,label:`Database`,sub:`source of truth`,x:38,y:30,kind:`db`},{id:`cdc`,label:`CDC consumer`,sub:`reads binlog`,x:38,y:80,kind:`worker`},{id:`q`,label:`Invalidation queue`,sub:`Kafka topic`,x:64,y:80,kind:`queue`},{id:`proxy`,label:`Cache proxy`,sub:`routes by slot`,x:64,y:30,kind:`lb`},{id:`shard`,label:`Cache shard`,sub:`primary + replica`,x:90,y:30,kind:`cache`},{id:`reader`,label:`Product page`,sub:`reader`,x:90,y:80,kind:`service`}],steps:[{from:`svc`,to:`db`,label:`UPDATE product 9 price`,detail:`The writer commits to the database only. It does not have to remember to touch the cache, which removes a whole class of bugs.`},{from:`db`,to:`cdc`,label:`binlog row change`,detail:`The CDC consumer tails the replication log and sees the committed row change, including its new version number.`},{from:`cdc`,to:`q`,label:`invalidate product:9 v13`,detail:`It maps the row to the cache keys that depend on it and publishes invalidation messages. The queue gives retries and ordering per key.`},{from:`q`,to:`proxy`,label:`delete product:9`,detail:`An invalidator consumes the message and sends a delete. Sending to every region is just more consumers on the same topic.`},{from:`proxy`,to:`shard`,label:`DEL product:9`,tone:`ok`,detail:`The shard deletes the key and invalidates any outstanding lease, so a slow reader cannot write the old value back.`},{from:`reader`,to:`shard`,label:`GET product:9 (miss)`,tone:`warn`,detail:`The next reader misses. Only one gets a lease; others wait a few milliseconds or receive the stale value if stale-while-revalidate is on.`},{from:`reader`,to:`db`,label:`SELECT product 9`,detail:`The lease holder reads the fresh row, version 13.`},{from:`reader`,to:`shard`,label:`SET product:9 v13 with lease`,tone:`ok`,detail:`The value is stored with a jittered TTL. Every later reader is a hit until the next change.`}]}),`
`,t.jsx(n.h2,{id:`step-13-scaling-resharding-and-multi-region`,children:`Step 13: Scaling, resharding and multi-region`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resharding`}),`: in Redis Cluster, move slots one at a time; keys migrate while `,t.jsx(n.code,{children:`ASK`}),` redirects keep requests working. With consistent hashing, add a node and accept about 1/N misses, ideally warming the new node first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection count`}),`: thousands of app pods times dozens of shards can exhaust file descriptors. Proxies and connection pooling fix this, which is one reason large companies run proxies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Large values`}),`: a 5 MB value blocks a single-threaded server and saturates the NIC. Compress, split, or keep it out of the cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: run an independent cache per region next to that region's database replica. Keep caches regional rather than replicating cache contents across regions; replicate `,t.jsx(n.strong,{children:`invalidations`}),` instead. Meta's memcache paper describes exactly this: regional pools, with deletes driven from the database replication stream. See `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-region`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Persistence`}),`: Redis RDB snapshots or AOF let a restarted node come back warm, reducing the cold-start miss storm. Forking for snapshots needs spare memory, hence the 64-of-100 GB sizing.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Primary crash`}),t.jsx(n.td,{children:`Shard unavailable until failover, recent writes lost`}),t.jsx(n.td,{children:`Replicas in other zones, automatic failover, treat cache as lossy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Whole cache tier down`}),t.jsx(n.td,{children:`Full read load hits database, likely overload`}),t.jsx(n.td,{children:`Rate-limit loaders, circuit breakers, serve degraded pages, never let the DB depend on 100% hit ratio`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot key`}),t.jsx(n.td,{children:`One shard saturated`}),t.jsx(n.td,{children:`Local cache, replica reads, key replication`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stampede on expiry`}),t.jsx(n.td,{children:`DB spike, latency cliff`}),t.jsx(n.td,{children:`Single flight, leases, stale-while-revalidate, TTL jitter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stale data after write`}),t.jsx(n.td,{children:`Users see old value`}),t.jsx(n.td,{children:`Delete on write, CDC invalidation, leases, short TTL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Split brain`}),t.jsx(n.td,{children:`Writes to isolated old primary lost`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`min-replicas-to-write`}),`, epochs`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memory fragmentation`}),t.jsx(n.td,{children:`Evictions earlier than expected`}),t.jsx(n.td,{children:`Monitor RSS vs used memory, active defrag`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and when it wins`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Engine`}),t.jsx(n.td,{children:`Redis for rich types and replication`}),t.jsx(n.td,{children:`Memcached for simple, multi-threaded, pure cache workloads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Routing`}),t.jsx(n.td,{children:`Proxy for large fleets`}),t.jsx(n.td,{children:`Smart client for lowest latency with few languages`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replication`}),t.jsx(n.td,{children:`Async primary-replica`}),t.jsx(n.td,{children:`None (Memcached style) when DB can absorb a node's misses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write handling`}),t.jsx(n.td,{children:`Delete on write plus CDC`}),t.jsx(n.td,{children:`Write-through when reads right after writes are critical`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Eviction`}),t.jsx(n.td,{children:`LFU with TTL jitter`}),t.jsx(n.td,{children:`LRU for recency-heavy workloads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-region`}),t.jsx(n.td,{children:`Regional caches, replicated invalidations`}),t.jsx(n.td,{children:`Global replicated cache when data is read-mostly and staleness is tolerable`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Sub-millisecond reads and offloads the large majority of database traffic`,`Scales horizontally by adding shards`,`Failover in seconds keeps the tier available`,`CDC invalidation makes freshness independent of every writer remembering to delete`],cons:[`A second copy of data that can be stale`,`The database becomes dependent on the hit ratio, a hidden availability risk`,`Hot keys and stampedes need explicit engineering`,`RAM is expensive per gigabyte`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meta`}),` described a very large memcached deployment in the 2013 paper "Scaling Memcache at Facebook": leases against stale sets and stampedes, mcrouter as a routing proxy, regional pools and invalidations driven by MySQL replication.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter`}),` built Twemproxy, a proxy for Memcached and Redis, to cut connection counts and centralise sharding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix EVCache`}),` is a Memcached-based cache replicated across availability zones and regions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis Cluster`}),` is the open-source native clustering with 16,384 hash slots and gossip-based failover.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Valkey`}),`, a Linux Foundation fork of Redis created in 2024 after Redis changed its license, is now offered by several clouds; Redis later added the AGPL as a license option.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-threaded engines`}),` such as Dragonfly and KeyDB, and Valkey's improved I/O threading, raise throughput per process.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serverless caches`}),` (for example ElastiCache Serverless) remove shard sizing from the user.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side caching with server-assisted invalidation`}),` (Redis RESP3 tracking) gives local-cache speed with push invalidations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic caches`}),` for LLM responses keyed by embeddings are a new use of the same tier; see `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM cost and latency`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`company of reference librarians`}),` each keeping photocopies of popular pages at their desks. The archive (database) is slow and authoritative. The front desk (proxy) knows which librarian holds which pages. When an archive page changes, a clerk reading the change log (CDC) runs round telling the right librarian to throw away the old copy. If a page suddenly becomes famous, every desk in the building makes its own copy (local cache) rather than queueing at one librarian.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why not shard with hash mod N?`,children:t.jsx(n.p,{children:`Because adding or removing a node changes N and remaps almost every key. The hit ratio drops to near zero and the full read load lands on the database, which is likely to fall over. Consistent hashing with virtual nodes or a fixed number of hash slots means a membership change moves only about 1/N of keys, and moving slots can be done gradually with redirects.`})}),`
`,t.jsx(c,{q:`Smart client or proxy: which would you pick?`,children:t.jsx(n.p,{children:`A smart client gives one hop and no extra fleet, but every language needs a correct cluster-aware driver and every client holds connections to every shard. A proxy adds a fraction of a millisecond, but centralises routing, failover handling, request coalescing and connection pooling, and lets clients be dumb. For a large polyglot fleet with thousands of pods, a proxy or sidecar is usually worth it; for a few services in one language that care about every microsecond, use a smart client.`})}),`
`,t.jsx(c,{q:`What happens to writes during a failover?`,children:t.jsxs(n.p,{children:[`Replication is asynchronous, so any writes the old primary acknowledged but had not yet shipped are lost when a replica is promoted. An isolated old primary may also keep accepting writes until it notices it lost its replicas. For a cache that is acceptable because the database is the source of truth. You can shrink the window with `,t.jsx(n.code,{children:`WAIT`}),` for replica acknowledgement and with `,t.jsx(n.code,{children:`min-replicas-to-write`}),` so an isolated primary stops accepting writes, but you cannot fully eliminate it without consensus-based replication.`]})}),`
`,t.jsx(c,{q:`How do you prevent a cache stampede?`,children:t.jsx(n.p,{children:`Make sure only one caller rebuilds an expired value: a short distributed lock or a lease issued on miss, plus in-process single flight. Serve stale data while one caller refreshes (soft TTL inside the value, longer hard TTL). Refresh probabilistically before expiry so the key rarely expires under load. Add TTL jitter so many keys do not expire together. Warm caches after deploys and protect the database with rate limits and circuit breakers as a last line.`})}),`
`,t.jsx(c,{q:`How do you keep the cache consistent with the database?`,children:t.jsxs(n.p,{children:[`Cache-aside with `,t.jsx(n.strong,{children:`delete after the database write`}),`, not set, so concurrent writers cannot leave an older value. Bound residual staleness with TTLs. Close the slow-reader race with leases or version checks so a stale set is rejected. Drive invalidation from CDC so every write is covered, with retries via a queue. For flows that need read-your-writes, read from the database briefly after a user's own write or use write-through for that entity. Be explicit that this is bounded staleness, not strong consistency.`]})}),`
`,t.jsx(c,{q:`How do you handle a hot key?`,children:t.jsx(n.p,{children:`First detect it with server-side sampling or client metrics. Then add a local in-process cache with a 1 to 5 second TTL on app servers, which divides load by the number of servers; serve reads from replicas; replicate the key under several suffixes on different shards and read one at random; and coalesce concurrent requests in the proxy. For hot write keys such as counters, shard the counter and sum on read.`})}),`
`,t.jsx(c,{q:`Redis or Memcached for this design?`,children:t.jsx(n.p,{children:`Memcached is multi-threaded, simple, has slab allocation and no replication or persistence: great for pure lookaside caching of blobs where losing a node is fine. Redis offers rich data structures, atomic scripts, replication with failover, persistence for warm restarts and cluster mode; it fits when you also need sorted sets, counters, locks or rate limiters. Many large companies run both for different tiers.`})}),`
`,t.jsx(c,{q:`How would you run the cache across regions?`,children:t.jsxs(n.p,{children:[`Keep a separate cache cluster in each region next to that region's database replica, so reads stay local. Do not try to replicate cache contents synchronously across regions. Instead replicate `,t.jsx(n.strong,{children:`invalidations`}),`: drive deletes from each region's database replication stream or from a CDC topic consumed in every region. Accept that a region can briefly serve stale data until its replica and invalidation catch up, and route a user's own reads to the primary region after a write if they must see it.`]})}),`
`,t.jsx(c,{q:`What metrics would you alert on?`,children:t.jsx(n.p,{children:`Hit ratio per key prefix (and the database load it implies), p99 latency per shard, evictions per second, memory used versus max and fragmentation ratio, replication lag and link status, CPU per shard (to catch hot keys), connection count, and the rate of failovers. A sudden hit ratio drop or a single shard at high CPU are the two signals that usually precede an incident.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`A distributed cache is a sharded in-memory tier that must stay fast, survive node loss and stay reasonably fresh. Route with hash slots or consistent hashing through a smart client or proxy, replicate each shard asynchronously with automatic failover, treat the cache as lossy, size for throughput not just memory, and engineer explicitly for hot keys, stampedes and invalidation via delete-on-write, leases and CDC. Keep caches regional and replicate invalidations, not data.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};