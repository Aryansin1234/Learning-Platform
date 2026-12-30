import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Bloom Filters & Probabilistic Structures`,summary:`Answer membership, distinct-count and frequency questions in a few bits per item by accepting a small, tunable error.`,level:`Intermediate`,tags:[`Bloom filter`,`counting Bloom`,`cuckoo filter`,`HyperLogLog`,`Count-Min Sketch`,`false positives`,`sketches`,`Redis`],order:17};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Probabilistic data structures answer questions about huge datasets using `,t.jsx(n.strong,{children:`tiny, fixed memory`}),` by allowing a `,t.jsx(n.strong,{children:`small, known error`}),`. A `,t.jsx(n.strong,{children:`Bloom filter`}),` answers "is X in the set?" with "definitely not" or "probably yes" in about 10 bits per item for 1% false positives. A `,t.jsx(n.strong,{children:`cuckoo filter`}),` does the same and supports deletes. `,t.jsx(n.strong,{children:`HyperLogLog`}),` counts distinct items in 12 KB with under 1% error. A `,t.jsx(n.strong,{children:`Count-Min Sketch`}),` estimates how often each item appears and never underestimates.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`probabilistic data structure`}),` stores a compact summary (a `,t.jsx(n.strong,{children:`sketch`}),`) of a dataset instead of the data itself. It uses hashing to answer specific questions approximately, with error bounds you choose up front by sizing the structure.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Structure`}),t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`Error type`}),t.jsx(n.th,{children:`Memory`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bloom filter`}),t.jsx(n.td,{children:`Is X in the set?`}),t.jsx(n.td,{children:`False positives only`}),t.jsx(n.td,{children:`About 9.6 bits per item at 1%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Counting Bloom filter`}),t.jsx(n.td,{children:`Is X in the set, with deletes?`}),t.jsx(n.td,{children:`False positives only`}),t.jsx(n.td,{children:`About 4x a Bloom filter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cuckoo filter`}),t.jsx(n.td,{children:`Is X in the set, with deletes?`}),t.jsx(n.td,{children:`False positives only`}),t.jsx(n.td,{children:`About 7 to 12 bits per item`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HyperLogLog`}),t.jsx(n.td,{children:`How many distinct items?`}),t.jsx(n.td,{children:`Relative error around 1.04 divided by sqrt(m)`}),t.jsx(n.td,{children:`12 KB in Redis for any cardinality`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Count-Min Sketch`}),t.jsx(n.td,{children:`How often did X appear?`}),t.jsx(n.td,{children:`Overestimates only`}),t.jsx(n.td,{children:`width x depth counters`})]})]})]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`Exact answers at scale are expensive:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Checking whether a URL was already crawled across `,t.jsx(n.strong,{children:`10 billion`}),` URLs needs hundreds of GB as an exact hash set, or about `,t.jsx(n.strong,{children:`12 GB`}),` as a 1% Bloom filter.`]}),`
`,t.jsxs(n.li,{children:[`Counting unique visitors per page per day exactly needs a set of user ids per page. HyperLogLog needs `,t.jsx(n.strong,{children:`12 KB per counter`}),`, regardless of whether there are a thousand or a billion visitors.`]}),`
`,t.jsx(n.li,{children:`Finding heavy hitters (top IPs, hot keys) in a fast stream exactly needs a counter per distinct key. A Count-Min Sketch uses a fixed grid of counters.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`The most common systems use is `,t.jsx(n.strong,{children:`avoiding expensive work`}),`: skip a disk read, a network call or a database query when the filter says the key is definitely not there.`]}),`
`,t.jsx(o,{items:[{value:`9.6 bits`,label:`Per item for a 1% false positive Bloom filter, with k = 7 hash functions`},{value:`14.4 bits`,label:`Per item for 0.1% false positives, k = 10`},{value:`1.2 GB`,label:`Bloom filter for 1 billion items at 1% false positives`},{value:`12 KB`,label:`Redis HyperLogLog, standard error 0.81%, any cardinality`},{value:`1.44x`,label:`Bloom filter overhead versus the information-theoretic minimum`}]}),`
`,t.jsx(n.h2,{id:`bloom-filters`,children:`Bloom filters`}),`
`,t.jsx(n.h3,{id:`how-it-works`,children:`How it works`}),`
`,t.jsxs(n.p,{children:[`A Bloom filter is a `,t.jsx(n.strong,{children:`bit array of m bits`}),`, all zero at the start, plus `,t.jsx(n.strong,{children:`k independent hash functions`}),` that each map an item to one of the m positions.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Insert(x)`}),`: compute the k hashes and set those k bits to 1.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query(x)`}),`: compute the k hashes. If `,t.jsx(n.strong,{children:`any`}),` bit is 0, x was `,t.jsx(n.strong,{children:`definitely never inserted`}),`. If all k bits are 1, x is `,t.jsx(n.strong,{children:`probably`}),` present: those bits might all have been set by other items.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delete`}),`: not supported. Clearing a bit could erase evidence of other items and create false negatives.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Insert sets k bits, a query checks the same k bits
flowchart LR
  X["insert apple"] --> H1["h1 = 2"]
  X --> H2["h2 = 5"]
  X --> H3["h3 = 9"]
  H1 --> BITS["bit array: 0 0 1 0 0 1 0 0 0 1 0 0"]
  H2 --> BITS
  H3 --> BITS
  Q["query grape"] --> G1["h1 = 2: 1"]
  Q --> G2["h2 = 7: 0"]
  G2 --> NO["a bit is 0, definitely not present"]
  G1 --> NO
`})}),`
`,t.jsxs(n.p,{children:[`In practice you do not need k truly independent hash functions. The `,t.jsx(n.strong,{children:`double hashing`}),` trick (Kirsch and Mitzenmacher) computes two hashes h1 and h2 once and derives `,t.jsx(n.code,{children:`g_i(x) = h1(x) + i * h2(x) mod m`}),` for i from 0 to k-1, with no measurable loss in accuracy.`]}),`
`,t.jsx(n.h3,{id:`the-math`,children:`The math`}),`
`,t.jsxs(n.p,{children:[`After inserting n items into m bits with k hashes, the probability that a given bit is still 0 is about `,t.jsx(n.code,{children:`e^(-kn/m)`}),`. A false positive needs all k probed bits to be 1:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`False positive rate      p  ≈ (1 - e^(-k*n/m))^k

Optimal number of hashes k  = (m / n) * ln 2          ≈ 0.693 * m / n

Bits needed for target p m  = -n * ln(p) / (ln 2)^2   ≈ 1.44 * n * log2(1/p)

Bits per item            m/n = -ln(p) / (ln 2)^2       ≈ 1.44 * log2(1/p)
`})}),`
`,t.jsxs(n.p,{children:[`At the optimal k, about half the bits are set to 1. Every time you want 10x fewer false positives, you pay about `,t.jsx(n.strong,{children:`4.8 more bits per item`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Target false positive rate`}),t.jsx(n.th,{children:`Bits per item`}),t.jsx(n.th,{children:`Optimal k`}),t.jsx(n.th,{children:`Memory for 100M items`}),t.jsx(n.th,{children:`Memory for 1B items`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10%`}),t.jsx(n.td,{children:`4.8`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`60 MB`}),t.jsx(n.td,{children:`600 MB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1%`}),t.jsx(n.td,{children:`9.6`}),t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`120 MB`}),t.jsx(n.td,{children:`1.2 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0.1%`}),t.jsx(n.td,{children:`14.4`}),t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`180 MB`}),t.jsx(n.td,{children:`1.8 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0.01%`}),t.jsx(n.td,{children:`19.2`}),t.jsx(n.td,{children:`13`}),t.jsx(n.td,{children:`240 MB`}),t.jsx(n.td,{children:`2.4 GB`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Worked example: a service holds 50 million usernames and wants 1% false positives. `,t.jsx(n.code,{children:`m = 50,000,000 * 9.6 ≈ 480 million bits ≈ 60 MB`}),`, with k = 7. Each lookup costs 7 bit probes, usually 7 cache misses, which is still well under a microsecond.`]}),`
`,t.jsx(n.h3,{id:`a-minimal-implementation`,children:`A minimal implementation`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import math, hashlib

class BloomFilter:
    def __init__(self, n_items: int, fp_rate: float):
        self.m = math.ceil(-n_items * math.log(fp_rate) / (math.log(2) ** 2))
        self.k = max(1, round(self.m / n_items * math.log(2)))
        self.bits = bytearray((self.m + 7) // 8)

    def _positions(self, item: str):
        digest = hashlib.sha256(item.encode()).digest()
        h1 = int.from_bytes(digest[:8], "little")
        h2 = int.from_bytes(digest[8:16], "little") | 1
        return ((h1 + i * h2) % self.m for i in range(self.k))   # double hashing

    def add(self, item: str):
        for p in self._positions(item):
            self.bits[p // 8] |= 1 << (p % 8)

    def might_contain(self, item: str) -> bool:
        return all(self.bits[p // 8] & (1 << (p % 8)) for p in self._positions(item))

bf = BloomFilter(n_items=1_000_000, fp_rate=0.01)   # m ≈ 9.6M bits (1.2 MB), k = 7
bf.add("alice")
bf.might_contain("alice")   # True
bf.might_contain("mallory") # False (or True about 1% of the time)
`})}),`
`,t.jsx(n.p,{children:`Real systems use fast non-cryptographic hashes such as xxHash or MurmurHash instead of SHA-256.`}),`
`,t.jsx(n.h3,{id:`bloom-filter-in-a-storage-engine-read-path`,children:`Bloom filter in a storage engine read path`}),`
`,t.jsxs(n.p,{children:[`LSM-tree databases (RocksDB, Cassandra, HBase, LevelDB, ScyllaDB) keep a Bloom filter per SSTable in memory. A point lookup checks each table's filter and only reads from disk when the filter says "maybe". See `,t.jsx(n.a,{href:`#/data-storage/storage-engines`,children:`Storage Engines`}),`.`]}),`
`,t.jsx(l,{title:`Point lookup in an LSM tree with per-SSTable Bloom filters`,height:330,nodes:[{id:`client`,label:`Client`,sub:`GET user:991`,x:10,y:50,kind:`client`},{id:`mem`,label:`Memtable`,sub:`in memory`,x:38,y:18,kind:`cache`},{id:`bf`,label:`Bloom filters`,sub:`one per SSTable`,x:38,y:82,kind:`worker`},{id:`sst1`,label:`SSTable L0`,sub:`newest`,x:78,y:18,kind:`db`},{id:`sst2`,label:`SSTable L1`,sub:`older`,x:78,y:50,kind:`db`},{id:`sst3`,label:`SSTable L2`,sub:`oldest`,x:78,y:82,kind:`db`}],steps:[{from:`client`,to:`mem`,label:`lookup user:991`,detail:`Reads check the in-memory memtable first because it holds the newest writes.`},{from:`mem`,to:`client`,label:`not in memtable`,tone:`warn`,detail:`The key was written long ago, so it has already been flushed to an SSTable on disk.`},{from:`client`,to:`bf`,label:`probe filter for L0`,detail:`Instead of reading the L0 file, the engine hashes the key k times and checks the bits in the in-memory Bloom filter for that file.`},{from:`bf`,to:`bf`,label:`L0: a bit is 0, definitely absent`,tone:`ok`,detail:`One zero bit is proof the key was never written to this file. A disk read is skipped entirely.`},{from:`bf`,to:`bf`,label:`L1: all bits 1, maybe present`,tone:`warn`,detail:`All probed bits are set. This could be a real hit or a 1% false positive, so the engine must check the file.`},{from:`bf`,to:`sst2`,label:`read index block + data block`,detail:`One disk or page-cache read for the L1 file. It turns out to be a false positive: the key is not there.`},{from:`bf`,to:`sst3`,label:`L2: maybe present, read block`,detail:`The L2 filter also says maybe. This time the data block really contains user:991.`},{from:`sst3`,to:`client`,label:`value found`,tone:`ok`,detail:`Two disk reads instead of three. With dozens of SSTables, filters cut point-lookup I/O to roughly one read per query, which is why LSM engines always keep them in memory.`}]}),`
`,t.jsx(n.h3,{id:`bloom-filter-variants`,children:`Bloom filter variants`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Counting Bloom filter`}),`: replace each bit with a small counter (usually 4 bits). Insert increments, delete decrements. Supports deletes at about `,t.jsx(n.strong,{children:`4x the memory`}),`. Counters can overflow, and deleting an item that was never inserted corrupts the filter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalable Bloom filter`}),`: when a filter fills up, add a new, larger filter with a tighter error rate. Queries check all layers. Useful when n is unknown up front. Redis `,t.jsx(n.code,{children:`BF.RESERVE`}),` with expansion works this way.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partitioned / blocked Bloom filter`}),`: put all k bits for an item inside one CPU cache line (for example 512 bits). One cache miss per lookup instead of k, at a small cost in accuracy. Used in RocksDB and many query engines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ribbon, xor and binary fuse filters`}),`: static filters (built once from a known set) that need noticeably less memory than Bloom filters for the same error rate. RocksDB offers a Ribbon filter for this reason.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`cuckoo-filters`,children:`Cuckoo filters`}),`
`,t.jsxs(n.p,{children:[`A cuckoo filter stores a short `,t.jsx(n.strong,{children:`fingerprint`}),` of each item (for example 8 to 16 bits) in a table of buckets, each bucket holding several slots (commonly 4). Each item has exactly two candidate buckets.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:t.jsx(n.code,{children:`i1 = hash(x) mod buckets`})}),`
`,t.jsx(n.li,{children:t.jsx(n.code,{children:`i2 = i1 XOR hash(fingerprint(x))`})}),`
`]}),`
`,t.jsxs(n.p,{children:[`This `,t.jsx(n.strong,{children:`partial-key cuckoo hashing`}),` means you can compute the other bucket from either bucket plus the fingerprint, without the original item. That is what makes relocation, and therefore deletion, possible.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cuckoo insert: use a free slot, else evict a fingerprint to its alternate bucket
flowchart TB
  S["insert x: fingerprint f"] --> C1{"Free slot in bucket i1 or i2?"}
  C1 -->|yes| P["store f there"]
  C1 -->|no| E["kick out a random fingerprint g from one bucket"]
  E --> M["put f in its slot, move g to its alternate bucket"]
  M --> C2{"Alternate bucket has a free slot?"}
  C2 -->|yes| P
  C2 -->|"no, under max kicks"| E
  C2 -->|"max kicks reached"| F["filter is full: resize or reject"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lookup`}),`: compute f, i1 and i2, and check whether either bucket holds f. Two memory accesses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delete`}),`: remove one copy of f from i1 or i2. Only delete items you actually inserted, or you may remove another item that shares the fingerprint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`False positive rate`}),`: about `,t.jsx(n.code,{children:`2 * b / 2^f`}),` for bucket size b and fingerprint bits f. With b = 4 and f = 12, about 0.2%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load`}),`: with 4-slot buckets the table reaches about `,t.jsx(n.strong,{children:`95% occupancy`}),` before inserts start failing.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Cuckoo filters beat Bloom filters in space when the target false positive rate is below roughly 3%, support deletes, and have faster lookups. The downside: inserts can fail when the table is nearly full, and inserting the same item many times fills its two buckets.`}),`
`,t.jsx(n.h2,{id:`hyperloglog`,children:`HyperLogLog`}),`
`,t.jsxs(n.p,{children:[`HyperLogLog (HLL) estimates `,t.jsx(n.strong,{children:`cardinality`}),`: the number of distinct elements in a stream.`]}),`
`,t.jsx(n.h3,{id:`the-intuition`,children:`The intuition`}),`
`,t.jsxs(n.p,{children:[`Hash every item to a uniform random bit string. Among n random hashes, seeing a hash that starts with r leading zeros is roughly a 1 in 2 to the power r event, so the `,t.jsx(n.strong,{children:`maximum run of leading zeros observed`}),` tells you about how many distinct values you have seen (about 2 to the power r). Duplicates hash to the same value, so they never change the answer.`]}),`
`,t.jsxs(n.p,{children:[`One estimator is very noisy. HLL splits the stream into `,t.jsx(n.strong,{children:`m buckets (registers)`}),` using the first p bits of the hash (m = 2 to the power p), keeps the maximum leading-zero count per register, and combines registers with a `,t.jsx(n.strong,{children:`harmonic mean`}),` plus bias corrections.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`hash(x) = 64-bit value
register index  = first p bits              (Redis: p = 14, so m = 16384 registers)
rank            = leading zeros in remaining bits + 1
register[idx]   = max(register[idx], rank)

estimate ≈ alpha_m * m^2 / sum(2^-register[j])
standard error ≈ 1.04 / sqrt(m)              (m = 16384  ->  0.81%)
`})}),`
`,t.jsx(n.p,{children:`Properties that make HLL so useful:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fixed memory`}),`: 16384 registers of 6 bits is 12 KB, for 10 distinct items or 10 billion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mergeable`}),`: the union of two HLLs is the element-wise max of their registers. Count unique users per hour, then merge 24 sketches for the day without rescanning anything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No intersection`}),` directly. You can estimate it with inclusion-exclusion (`,t.jsx(n.code,{children:`|A| + |B| - |A union B|`}),`), but the error grows badly when the intersection is small.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# Redis HyperLogLog: unique visitors per page per day
PFADD visitors:page42:2026-12-31 user:1 user:2 user:3 user:2
PFCOUNT visitors:page42:2026-12-31            # 3
PFMERGE visitors:page42:week visitors:page42:2026-12-25 visitors:page42:2026-12-31
PFCOUNT visitors:page42:week
`})}),`
`,t.jsxs(n.p,{children:[`HLL++ (Google) improves accuracy for small cardinalities with a sparse representation and empirical bias correction. It is what BigQuery `,t.jsx(n.code,{children:`APPROX_COUNT_DISTINCT`}),` uses.`]}),`
`,t.jsx(n.h2,{id:`count-min-sketch`,children:`Count-Min Sketch`}),`
`,t.jsxs(n.p,{children:[`A Count-Min Sketch (CMS) estimates the `,t.jsx(n.strong,{children:`frequency`}),` of each item in a stream.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A 2D array of counters with `,t.jsx(n.strong,{children:`d rows`}),` (depth) and `,t.jsx(n.strong,{children:`w columns`}),` (width), and one hash function per row.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Update(x, c)`}),`: for each row i, add c to `,t.jsx(n.code,{children:`counter[i][h_i(x)]`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query(x)`}),`: return the `,t.jsx(n.strong,{children:`minimum`}),` of `,t.jsx(n.code,{children:`counter[i][h_i(x)]`}),` over all rows.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Collisions only ever add to a counter, so every row `,t.jsx(n.strong,{children:`overestimates`}),`. The minimum is the row with the fewest collisions, and the estimate is never below the true count.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Guarantee: estimate(x) <= true(x) + epsilon * N   with probability at least 1 - delta
           (N = total of all counts)

width  w = ceil(e / epsilon)        e ≈ 2.718
depth  d = ceil(ln(1 / delta))

Example: epsilon = 0.001, delta = 0.01  ->  w = 2719, d = 5  ->  13,595 counters (about 54 KB with 32-bit counters)
`})}),`
`,t.jsxs(n.p,{children:[`The error is relative to the `,t.jsx(n.strong,{children:`total stream size`}),`, so CMS is accurate for heavy hitters and useless for rare items. To track the `,t.jsx(n.strong,{children:`top-k`}),`, pair a CMS with a small min-heap of the current top candidates. Variants such as `,t.jsx(n.strong,{children:`conservative update`}),` (only raise the counters that equal the current minimum) reduce overestimation further.`]}),`
`,t.jsxs(n.p,{children:[`Common uses: hot key detection in caches, heavy-hitter IPs for `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate Limiting`}),` and DDoS detection, trending hashtags, and frequency-based admission policies such as TinyLFU in the Caffeine cache.`]}),`
`,t.jsx(n.h2,{id:`choosing-a-structure`,children:`Choosing a structure`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Pick a probabilistic structure by the question you need to answer
flowchart TB
  Q{"What do you need to know?"} -->|"Is X in the set?"| D{"Need deletes?"}
  D -->|no| BF["Bloom filter"]
  D -->|"yes"| CF["Cuckoo filter or counting Bloom"]
  Q -->|"How many distinct?"| HLL["HyperLogLog"]
  Q -->|"How often does X occur?"| CMS["Count-Min Sketch"]
  Q -->|"What are the top items?"| TOPK["Count-Min Sketch plus heap, or Top-K"]
  Q -->|"Percentiles of a metric?"| TD["t-digest or DDSketch"]
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Structure`}),t.jsx(n.th,{children:`Insert`}),t.jsx(n.th,{children:`Query`}),t.jsx(n.th,{children:`Delete`}),t.jsx(n.th,{children:`Mergeable`}),t.jsx(n.th,{children:`Typical memory`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bloom`}),t.jsx(n.td,{children:`O(k)`}),t.jsx(n.td,{children:`O(k)`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes (bitwise OR, same size and hashes)`}),t.jsx(n.td,{children:`1.44 log2(1/p) bits per item`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Counting Bloom`}),t.jsx(n.td,{children:`O(k)`}),t.jsx(n.td,{children:`O(k)`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes (add counters)`}),t.jsx(n.td,{children:`About 4x Bloom`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cuckoo`}),t.jsx(n.td,{children:`O(1) amortised, can fail`}),t.jsx(n.td,{children:`O(1), 2 buckets`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`(log2(1/p) + 3) / load bits per item`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HyperLogLog`}),t.jsx(n.td,{children:`O(1)`}),t.jsx(n.td,{children:`O(m) or cached`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes (max registers)`}),t.jsx(n.td,{children:`12 KB fixed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Count-Min`}),t.jsx(n.td,{children:`O(d)`}),t.jsx(n.td,{children:`O(d)`}),t.jsx(n.td,{children:`Only with care`}),t.jsx(n.td,{children:`Yes (add arrays)`}),t.jsx(n.td,{children:`w x d counters`})]})]})]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LSM storage engines`}),`: Cassandra, HBase, RocksDB, LevelDB and ScyllaDB keep Bloom filters per SSTable to skip disk reads. Cassandra exposes `,t.jsx(n.code,{children:`bloom_filter_fp_chance`}),` per table to trade memory for fewer reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Akamai`}),`: about three quarters of objects requested from its CDN were requested only once. Akamai used a Bloom filter so an object is cached only on its second request, keeping one-hit wonders out of the cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Chrome Safe Browsing`}),` historically shipped a compact probabilistic set of malicious URL prefixes to the browser, so most URLs were cleared locally without asking the server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Medium`}),` used Bloom filters to avoid recommending articles a user had already read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis`}),`: HyperLogLog (`,t.jsx(n.code,{children:`PFADD`}),`, `,t.jsx(n.code,{children:`PFCOUNT`}),`) is built in, and Bloom, cuckoo, Count-Min Sketch and Top-K types are available through the probabilistic module, which ships with Redis 8.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Analytics engines`}),`: BigQuery, Presto and Trino, Spark, Druid and ClickHouse offer approximate distinct counts based on HLL, and Apache DataSketches provides mergeable sketches used by many of them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL`}),` offers a `,t.jsx(n.code,{children:`bloom`}),` index extension for queries that filter on many columns at once.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Tiny, fixed memory regardless of data size or cardinality`,`Constant-time inserts and queries, very cache-friendly`,`Error rates are tunable and mathematically bounded`,`Many sketches are mergeable, ideal for distributed and windowed aggregation`,`Cheap way to avoid expensive disk reads, network calls and database queries`],cons:[`Answers are approximate: false positives or overestimates are always possible`,`Plain Bloom filters cannot delete, and none of them can list their contents`,`Must be sized for the expected n up front; overfilling ruins accuracy fast`,`Count-Min error is relative to total volume, so rare items are poorly estimated`,`Merging requires identical size, hash functions and seeds`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsx(n.p,{children:`Use a probabilistic structure when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`false positive is cheap`}),` (you just do the expensive lookup) but a `,t.jsx(n.strong,{children:`full lookup is expensive`}),`: disk reads, remote calls, cross-region checks.`]}),`
`,t.jsxs(n.li,{children:[`You need `,t.jsx(n.strong,{children:`counts or uniques over huge streams`}),` where approximate is good enough: analytics dashboards, monitoring, trending.`]}),`
`,t.jsx(n.li,{children:`Memory is constrained: edge devices, per-key state for millions of keys, browser-side checks.`}),`
`]}),`
`,t.jsx(n.p,{children:`Do not use one when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The answer must be `,t.jsx(n.strong,{children:`exact`}),`: billing, inventory, security allow lists, deduplication of payments.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`false positive is harmful`}),`, for example blocking a legitimate user with no fallback check.`]}),`
`,t.jsxs(n.li,{children:[`The dataset is `,t.jsx(n.strong,{children:`small`}),` enough for an exact hash set in memory.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Size from n and p`}),`: compute m and k from the formulas, plan for growth, and rebuild or use a scalable variant when n exceeds the design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always have a fallback`}),`: treat "maybe" as "go check the source of truth".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use good, fast hashes`}),` (xxHash, MurmurHash3) with double hashing, and fix the seeds so filters can be merged and persisted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor the fill ratio`}),`: a Bloom filter with more than about half its bits set is past its design point.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use cache-line blocked filters`}),` in hot paths to reduce cache misses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pick the right structure`}),`: cuckoo if you need deletes and low error, HLL for uniques, CMS for frequencies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Combine with negative caching`}),` to stop cache penetration, as described in `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treating "maybe" as "yes"`}),` and skipping the real check.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deleting from a plain Bloom filter`}),` by clearing bits, which creates false negatives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Overfilling`}),`: inserting 3x the planned items turns a 1% filter into one with a false positive rate above 50%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Using CMS for rare items`}),`: the error bound is relative to total traffic, so the estimate for a rare key can be mostly noise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Intersecting HLLs naively`}),` and trusting the result when the overlap is small.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Different hash seeds across nodes`}),`, which makes sketches impossible to merge.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis 8`}),` folded the formerly separate Redis Stack modules into the core distribution, so Bloom, cuckoo, Count-Min Sketch, Top-K and t-digest types are available out of the box alongside the built-in HyperLogLog.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smaller static filters`}),`: xor filters, binary fuse filters and Ribbon filters reach the same false positive rate as Bloom filters with less memory when the set is known at build time. RocksDB supports Ribbon filters for SSTables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sketches in data platforms`}),`: Apache DataSketches (HLL, Theta, KLL quantiles) is widely used in Druid, Spark and other engines, and Theta sketches support set intersection with better accuracy than HLL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Learned indexes and learned Bloom filters`}),` are an active research area that use a model to predict membership and a small backup filter to keep the no-false-negatives guarantee.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Bloom filter`,tagline:`Membership, smallest and simplest`,points:[`False positives only`,`No deletes`,`About 9.6 bits per item at 1%`,`Mergeable with bitwise OR`]},{title:`Cuckoo filter`,tagline:`Membership with deletes`,points:[`False positives only`,`Supports deletes of inserted items`,`Less space than Bloom below about 3% error`,`Inserts can fail near capacity`]},{title:`HyperLogLog`,tagline:`Count distinct`,points:[`Relative error about 1.04 / sqrt(m)`,`12 KB fixed in Redis`,`Mergeable by max of registers`,`No membership or intersection`]},{title:`Count-Min Sketch`,tagline:`Frequency estimates`,points:[`Never underestimates`,`Error is epsilon times total count`,`Good for heavy hitters and top-k`,`Mergeable by adding counters`]}]}),`
`,t.jsxs(n.p,{children:[`Related: `,t.jsx(n.a,{href:`#/data-storage/storage-engines`,children:`Storage Engines`}),`, `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`, `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot Keys`}),`, `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate Limiting`}),`, `,t.jsx(n.a,{href:`#/data-storage/db-indexing`,children:`Database Indexing`}),`.`]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A Bloom filter is a `,t.jsx(n.strong,{children:`nightclub bouncer with a checklist of tick marks`}),` rather than names. When someone arrives, the bouncer checks a few boxes derived from their name. If any box is unticked, that person was definitely never on the list. If all are ticked, they are probably on it, so the bouncer calls the manager (the real database) to confirm. The bouncer never forgets a real guest, and only occasionally sends a stranger to the manager by mistake.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`How does a Bloom filter work, and why can it not have false negatives?`,children:[t.jsx(n.p,{children:`A Bloom filter is an array of m bits and k hash functions. Inserting an item sets the k bits its hashes point to. Querying checks those k bits: if any is 0, the item is definitely absent; if all are 1, it is probably present.`}),t.jsx(n.p,{children:`There are no false negatives because bits only ever go from 0 to 1. Once an item is inserted, its k bits stay set forever, so a query for it always finds them set. False positives happen because other items may have set all k bits of an item that was never inserted.`})]}),`
`,t.jsxs(c,{q:`How do you size a Bloom filter for 100 million items at 1% false positives?`,children:[t.jsxs(n.p,{children:[`Use `,t.jsx(n.code,{children:`m = -n ln(p) / (ln 2)^2`}),` and `,t.jsx(n.code,{children:`k = (m/n) ln 2`}),`.`]}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Bits per item: `,t.jsx(n.code,{children:`-ln(0.01) / 0.48 ≈ 4.6 / 0.48 ≈ 9.6`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Total: `,t.jsx(n.code,{children:`100,000,000 * 9.6 ≈ 960 million bits ≈ 120 MB`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Hashes: `,t.jsx(n.code,{children:`9.6 * 0.693 ≈ 6.6`}),`, so k = 7.`]}),`
`]}),t.jsx(n.p,{children:`Rule of thumb: about 1.44 times log2(1/p) bits per item, and each 10x improvement in error costs about 4.8 more bits per item. Add headroom for growth, because exceeding n raises the error quickly.`})]}),`
`,t.jsx(c,{q:`How would you support deletion in a membership filter?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Counting Bloom filter`}),`: each bit becomes a small counter; insert increments and delete decrements. About 4x the memory and only safe if you delete items that were really inserted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cuckoo filter`}),`: stores fingerprints in buckets; delete removes one copy of the fingerprint from one of the two candidate buckets. Smaller than a counting Bloom filter and faster to query.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rebuild periodically`}),`: keep the exact set elsewhere and rebuild a plain Bloom filter from it on a schedule, which is what LSM engines effectively do during compaction.`]}),`
`]})}),`
`,t.jsxs(c,{q:`Explain HyperLogLog in simple terms.`,children:[t.jsx(n.p,{children:`Hash each item into random bits. Seeing a hash that starts with many zeros is rare: a run of r leading zeros happens about once in 2 to the power r distinct items. So the longest run seen hints at how many distinct items there were. Duplicates produce the same hash, so they do not change anything.`}),t.jsx(n.p,{children:`To reduce noise, HLL splits items into m registers using the first bits of the hash, tracks the longest run per register, and combines them with a harmonic mean and corrections. Standard error is about 1.04 divided by sqrt(m). Redis uses 16384 registers in 12 KB for 0.81% error. Sketches merge by taking the max of each register, so you can combine hourly counts into daily counts.`})]}),`
`,t.jsxs(c,{q:`What is a Count-Min Sketch and what are its error guarantees?`,children:[t.jsx(n.p,{children:`It is a d by w grid of counters with one hash function per row. An update adds to one counter per row; a query takes the minimum across rows.`}),t.jsxs(n.p,{children:[`Because collisions only add, every estimate is greater than or equal to the true count. With `,t.jsx(n.code,{children:`w = ceil(e/epsilon)`}),` and `,t.jsx(n.code,{children:`d = ceil(ln(1/delta))`}),`, the estimate exceeds the true count by at most epsilon times the total stream count with probability at least 1 minus delta. It is accurate for frequent items and poor for rare ones. Pair it with a heap to track top-k items.`]})]}),`
`,t.jsxs(c,{q:`How do LSM-tree databases use Bloom filters?`,children:[t.jsx(n.p,{children:`An LSM tree has many immutable SSTable files. A point lookup might otherwise have to check every file from newest to oldest, each costing a disk read. Each SSTable has an in-memory Bloom filter of its keys. The engine probes the filter first and reads the file only when the filter says "maybe".`}),t.jsx(n.p,{children:`With a 1% filter, almost all files that do not contain the key are skipped, so a lookup usually costs about one disk read. Filters are built when the SSTable is written (flush or compaction), so the no-delete limitation does not matter: files are immutable and filters are rebuilt with them. Filters do not help range scans, which is why some engines also offer prefix Bloom filters.`})]}),`
`,t.jsxs(c,{q:`How would you prevent cache penetration from requests for non-existent ids?`,children:[t.jsx(n.p,{children:`Keep a Bloom filter of all valid ids in front of the cache and database. If the filter says the id is definitely absent, return 404 immediately without touching the cache or database. If it says maybe, follow the normal cache-aside path.`}),t.jsx(n.p,{children:`Update the filter on every insert. Because plain Bloom filters cannot delete, deleted ids stay "maybe" until the filter is rebuilt, which only costs an extra lookup. Combine with short-TTL negative caching for the remaining false positives. A cuckoo filter works too if you need deletes.`})]}),`
`,t.jsxs(c,{q:`You need unique visitor counts per page for 10 million pages, per day, and the ability to roll up to weeks. How?`,children:[t.jsx(n.p,{children:`Exact sets would need storage proportional to visitors per page. Instead keep one HyperLogLog per page per day: 10 million pages times 12 KB is about 120 GB per day at the full dense size, and far less in practice because Redis uses a sparse encoding for small counts.`}),t.jsxs(n.p,{children:[`For a weekly figure, merge the seven daily sketches (`,t.jsx(n.code,{children:`PFMERGE`}),`), which is exact with respect to the union and adds no extra error beyond the HLL error. In a warehouse, store the HLL sketch column per page per day and merge with the engine's HLL functions. Accept about 1% error, which is fine for analytics but not for billing.`]})]}),`
`,t.jsx(c,{q:`Bloom filter or cuckoo filter: how do you choose?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Choose a `,t.jsx(n.strong,{children:`Bloom filter`}),` when you never delete, want the simplest structure, need to merge filters with bitwise OR, or target a relatively high error rate (above about 3%).`]}),`
`,t.jsxs(n.li,{children:[`Choose a `,t.jsx(n.strong,{children:`cuckoo filter`}),` when you need deletes, want lower memory at low error rates, and want fast lookups (two bucket reads).`]}),`
`,t.jsx(n.li,{children:`Watch for cuckoo insert failures near full capacity and repeated inserts of the same key. For static sets built once, consider xor or Ribbon filters, which are smaller still.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Probabilistic structures trade a `,t.jsx(n.strong,{children:`small, bounded error`}),` for `,t.jsx(n.strong,{children:`tiny, fixed memory`}),`. Know the four workhorses: Bloom (membership, no false negatives, about 10 bits per item at 1%), cuckoo (membership with deletes), HyperLogLog (distinct counts in 12 KB, mergeable) and Count-Min Sketch (frequencies, never underestimates). In interviews, give the sizing formula and always say what happens on a false positive.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};