import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Top-K Trending (Heavy Hitters)`,summary:`A full system design walkthrough for top-K trending items such as hashtags, videos or search queries: Count-Min Sketch with a heap, Space-Saving, sliding windows, stream processing, approximate fast paths versus exact batch paths, and multi-level aggregation fan-in.`,level:`Advanced`,tags:[`HLD`,`top-k`,`heavy hitters`,`count-min sketch`,`space-saving`,`stream processing`,`Flink`,`Kafka`,`sliding window`,`lambda`,`kappa`],order:23};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Top-K trending finds the K most frequent items (hashtags, videos, queries, products) over a recent window, from a stream of millions of events per second. Exact counting of every distinct item in memory is too expensive, so the fast path uses `,t.jsx(n.strong,{children:`streaming sketches`}),`: a `,t.jsx(n.strong,{children:`Count-Min Sketch`}),` estimates counts in fixed memory and a `,t.jsx(n.strong,{children:`min-heap`}),` of size K tracks the current leaders, or the `,t.jsx(n.strong,{children:`Space-Saving`}),` algorithm does both in one structure. Counting is split into `,t.jsx(n.strong,{children:`local pre-aggregation`}),` on many workers, a `,t.jsx(n.strong,{children:`partitioned shuffle`}),` by item, and a `,t.jsx(n.strong,{children:`final merge`}),`, so no single node sees the full stream. `,t.jsx(n.strong,{children:`Sliding windows`}),` are built from small time buckets. An optional `,t.jsx(n.strong,{children:`batch path`}),` recomputes exact counts later (lambda), or a replayable log serves both needs (kappa).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`heavy hitters`}),` problem: given a stream of items, report those whose frequency is above a threshold, or the K with the highest frequency, using memory much smaller than the number of distinct items. A `,t.jsx(n.strong,{children:`top-K trending`}),` service applies this to product features such as "trending hashtags in the last hour", "most viewed videos today" or "top search queries in the last 5 minutes". Here we design a service for a large social or video platform that answers top K per window, per region and per category, with low latency.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Ingest events such as `,t.jsx(n.code,{children:`view(video_id)`}),`, `,t.jsx(n.code,{children:`post(hashtag)`}),`, `,t.jsx(n.code,{children:`search(query)`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Return the `,t.jsx(n.strong,{children:`top K`}),` items (K up to about 100 to 1,000) for windows of `,t.jsx(n.strong,{children:`1 minute, 1 hour and 24 hours`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Filter by `,t.jsx(n.strong,{children:`dimension`}),`: global, country, category.`]}),`
`,t.jsx(n.li,{children:`Results refresh frequently (every few seconds to a minute).`}),`
`,t.jsxs(n.li,{children:[`Optionally rank by `,t.jsx(n.strong,{children:`trending`}),` (growth versus baseline), not only raw counts.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: millions of events per second at peak.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: top K for short windows lags reality by under about 30 seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read latency`}),`: p99 under 50 ms; results are precomputed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Accuracy`}),`: approximate is acceptable for the real-time board, with bounded error. Exact counts are needed for some uses (creator payouts, reporting), which can arrive later.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault tolerance`}),`: worker failures must not lose or double count large amounts.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Per-user personalized trending and recommendation models.`}),`
`,t.jsx(n.li,{children:`Content moderation of trending items (we expose a hook to filter them).`}),`
`,t.jsxs(n.li,{children:[`The search or video systems themselves. See `,t.jsx(n.a,{href:`#/hld-case-studies/search-autocomplete`,children:`Search autocomplete`}),` for a related consumer of top queries.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 1B daily active users, about 100 countable events per user per day, 1B distinct items seen per day (long tail), event key about 50 bytes.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Events per day`}),t.jsx(n.td,{children:`1B x 100`}),t.jsx(n.td,{children:`100B`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average events per second`}),t.jsx(n.td,{children:`100B / 86,400`}),t.jsx(n.td,{children:`about 1.2M, peak 3x: about 3.5M`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ingest bandwidth`}),t.jsx(n.td,{children:`3.5M x 100 B per event`}),t.jsx(n.td,{children:`about 350 MB per second at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exact hash map for one day`}),t.jsx(n.td,{children:`1B keys x (50 B key + 8 B count + about 40 B overhead)`}),t.jsx(n.td,{children:`about 100 GB, per window and per dimension`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Count-Min Sketch`}),t.jsx(n.td,{children:`width 2^20, depth 5, 4-byte counters`}),t.jsx(n.td,{children:`about 20 MB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Heap for K = 1,000`}),t.jsx(n.td,{children:`1,000 entries`}),t.jsx(n.td,{children:`a few hundred KB`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~3.5M/s`,label:`peak events`},{value:`~100 GB`,label:`exact counts for one day, one dimension`},{value:`~20 MB`,label:`Count-Min Sketch for the same stream`},{value:`e / width`,label:`CMS error factor epsilon`},{value:`under 30 s`,label:`freshness target for short windows`}]}),`
`,t.jsx(n.p,{children:`Exact counting for every window, country and category multiplies the 100 GB. That is why the real-time path is approximate, and why aggregation is split across many workers.`}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET /v1/trending?window=1h&dimension=country:IN&category=music&k=50

200 OK
{ "window": "1h", "asOf": "2026-12-31T10:15:00Z", "approximate": true,
  "items": [ { "id": "#newyear", "count": 1843200, "errorBound": 4100 },
             { "id": "#fireworks", "count": 902113, "errorBound": 4100 } ] }

# Ingestion is not an HTTP API per event: producers write to Kafka
topic: events.views   key: video_id   value: { video_id, user_id, country, ts }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Responses carry `,t.jsx(n.code,{children:`asOf`}),` and `,t.jsx(n.code,{children:`approximate`}),` so clients and downstream jobs know what they get.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`errorBound`}),` is the sketch's additive error for the window, useful for debugging and for callers that must not overclaim.`]}),`
`,t.jsx(n.li,{children:`Reads hit precomputed results, never raw counting structures.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Value`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka`}),t.jsx(n.td,{children:`topic per event type, key = item ID`}),t.jsx(n.td,{children:`raw event`}),t.jsx(n.td,{children:`Replayable for 7 days`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stream state (Flink, RocksDB)`}),t.jsx(n.td,{children:`(window bucket, partition)`}),t.jsx(n.td,{children:`sketch, heap or Space-Saving summary`}),t.jsx(n.td,{children:`Checkpointed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Result store (Redis or KV)`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`topk:1h:country:IN:music`})}),t.jsx(n.td,{children:`sorted list of (item, count), asOf`}),t.jsx(n.td,{children:`Overwritten every refresh`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bucket store`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`bucket:2026-12-31T10:14:IN`})}),t.jsx(n.td,{children:`per-minute partial top-K summaries`}),t.jsx(n.td,{children:`Used to build sliding windows`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data lake`}),t.jsx(n.td,{children:`partitioned by date and hour`}),t.jsx(n.td,{children:`raw events and exact daily counts`}),t.jsx(n.td,{children:`Batch path`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  EVENT }o--|| ITEM : "counts"
  BUCKET ||--o{ PARTIAL_TOPK : "holds"
  WINDOW_RESULT ||--|{ RESULT_ENTRY : "lists"
  EVENT {
    string item_id
    string user_id
    string country
    bigint ts
  }
  ITEM {
    string item_id
    string category
  }
  BUCKET {
    string minute
    string dimension
  }
  PARTIAL_TOPK {
    string item_id
    bigint count
    bigint error
  }
  WINDOW_RESULT {
    string window
    string dimension
    bigint as_of
  }
  RESULT_ENTRY {
    string item_id
    bigint count
    int position
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-deep-dive-counting-algorithms`,children:`Step 5: Deep dive: counting algorithms`}),`
`,t.jsx(n.h3,{id:`exact-hash-map-plus-heap`,children:`Exact: hash map plus heap`}),`
`,t.jsxs(n.p,{children:[`Keep `,t.jsx(n.code,{children:`count[item]`}),` and, at the end of the window, select the top K with a min-heap of size K in O(n log K). Exact but memory grows with distinct items. Fine inside a single partition when keys are spread across many workers, or for small dimensions.`]}),`
`,t.jsx(n.h3,{id:`count-min-sketch-plus-heap`,children:`Count-Min Sketch plus heap`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`Count-Min Sketch`}),` (CMS) is a 2D array of counters with `,t.jsx(n.code,{children:`d`}),` rows and `,t.jsx(n.code,{children:`w`}),` columns and `,t.jsx(n.code,{children:`d`}),` independent hash functions. To add item x, increment `,t.jsx(n.code,{children:`row[i][h_i(x)]`}),` for every row. To estimate x's count, take the `,t.jsx(n.strong,{children:`minimum`}),` of those `,t.jsx(n.code,{children:`d`}),` counters. Collisions only ever add, so the estimate `,t.jsx(n.strong,{children:`never undercounts`}),`, and with `,t.jsx(n.code,{children:`w = ceil(e / epsilon)`}),` and `,t.jsx(n.code,{children:`d = ceil(ln(1 / delta))`}),` the overestimate is at most `,t.jsx(n.code,{children:`epsilon x N`}),` with probability at least `,t.jsx(n.code,{children:`1 - delta`}),`, where N is the total count.`]}),`
`,t.jsxs(n.p,{children:[`A sketch alone cannot list the top items (it does not store keys), so pair it with a `,t.jsx(n.strong,{children:`min-heap of size K`}),`: after each update, estimate the item's count; if it beats the heap minimum, insert or update it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import heapq, mmh3

class CountMinTopK:
    def __init__(self, width=1 << 20, depth=5, k=100):
        self.w, self.d, self.k = width, depth, k
        self.table = [[0] * width for _ in range(depth)]
        self.heap = []            # (count, item) min-heap
        self.in_heap = {}         # item -> count

    def add(self, item, n=1):
        est = float('inf')
        for i in range(self.d):
            j = mmh3.hash(item, i) % self.w
            self.table[i][j] += n
            est = min(est, self.table[i][j])
        if item in self.in_heap:
            self.in_heap[item] = est
            self.heap = [(c if it != item else est, it) for c, it in self.heap]
            heapq.heapify(self.heap)
        elif len(self.heap) < self.k:
            heapq.heappush(self.heap, (est, item)); self.in_heap[item] = est
        elif est > self.heap[0][0]:
            _, old = heapq.heapreplace(self.heap, (est, item))
            del self.in_heap[old]; self.in_heap[item] = est

    def top(self):
        return sorted(self.heap, reverse=True)
`})}),`
`,t.jsxs(n.p,{children:[`The heap update here is simplified for clarity; production code uses an indexed heap for O(log K) updates. A useful refinement is `,t.jsx(n.strong,{children:`conservative update`}),`: only increment the counters that equal the current minimum, which reduces overestimation.`]}),`
`,t.jsx(n.h3,{id:`space-saving`,children:`Space-Saving`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Space-Saving`}),` (Metwally et al.) keeps exactly m counters with keys. When a new item arrives and all counters are taken, it `,t.jsx(n.strong,{children:`replaces the item with the smallest count`}),` and sets the new item's count to that minimum plus one, remembering the inherited amount as the item's maximum error. Any item with true frequency above N / m is guaranteed to be in the summary. It is simple, deterministic, and the summaries from different workers can be merged, which makes it a favourite for top-K in practice.`]}),`
`,t.jsx(n.h3,{id:`misra-gries`,children:`Misra-Gries`}),`
`,t.jsx(n.p,{children:`Keeps k minus 1 counters; an unseen item when full decrements all counters. Finds every item with frequency above N / k, with undercounts bounded by N / k. Also mergeable.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Memory`}),t.jsx(n.th,{children:`Error`}),t.jsx(n.th,{children:`Lists keys`}),t.jsx(n.th,{children:`Mergeable`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hash map + heap`}),t.jsx(n.td,{children:`O(distinct)`}),t.jsx(n.td,{children:`exact`}),t.jsx(n.td,{children:`yes`}),t.jsx(n.td,{children:`yes, by summing maps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Count-Min + heap`}),t.jsx(n.td,{children:`O(w x d + K)`}),t.jsx(n.td,{children:`overcount up to epsilon N`}),t.jsx(n.td,{children:`heap only`}),t.jsx(n.td,{children:`sketches yes, heaps need re-estimation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Space-Saving`}),t.jsx(n.td,{children:`O(m)`}),t.jsx(n.td,{children:`overcount, bounded per item`}),t.jsx(n.td,{children:`yes`}),t.jsx(n.td,{children:`yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Misra-Gries`}),t.jsx(n.td,{children:`O(k)`}),t.jsx(n.td,{children:`undercount up to N / k`}),t.jsx(n.td,{children:`yes`}),t.jsx(n.td,{children:`yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lossy Counting`}),t.jsx(n.td,{children:`O(1/epsilon log epsilon N)`}),t.jsx(n.td,{children:`undercount`}),t.jsx(n.td,{children:`yes`}),t.jsx(n.td,{children:`harder`})]})]})]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/data-storage/bloom-filters`,children:`Bloom filters`}),` for the sibling probabilistic structure that answers membership instead of frequency.`]}),`
`,t.jsx(n.h2,{id:`step-6-high-level-architecture`,children:`Step 6: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Producers
    APP["App and API servers"]
  end
  subgraph Ingest
    K1[["Kafka · raw events"]]
  end
  subgraph Stream["Stream processing"]
    PRE["Stage 1 · local pre-aggregate"]
    K2[["Kafka · partial counts by item"]]
    AGG["Stage 2 · per-item counting"]
    MRG["Stage 3 · global top-K merge"]
  end
  subgraph Serve
    RS[("Result store · Redis")]
    API["Trending API"]
    CDN["Edge cache"]
  end
  subgraph Batch["Batch path"]
    LAKE[("Data lake")]
    SPARK["Spark daily exact job"]
    WH[("Warehouse · exact counts")]
  end
  APP --> K1
  K1 --> PRE
  PRE --> K2
  K2 --> AGG
  AGG --> MRG
  MRG --> RS
  RS --> API
  API --> CDN
  K1 --> LAKE
  LAKE --> SPARK
  SPARK --> WH
  SPARK -- "correct daily board" --> RS
`})}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-aggregation-fan-in`,children:`Step 7: Deep dive: aggregation fan-in`}),`
`,t.jsxs(n.p,{children:[`No single machine can count 3.5M events per second for a billion keys, and the hottest items (a viral hashtag) would overload whichever partition owns them. Use `,t.jsx(n.strong,{children:`three levels`}),`:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local pre-aggregation (combiner).`}),` Each Stage 1 task reads its Kafka partitions and counts items in a small in-memory map for a short interval (say 1 to 5 seconds), then emits `,t.jsx(n.code,{children:`(item, count)`}),` pairs. A viral item seen 50,000 times becomes one message per task per interval. This is the main defence against `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`hot keys`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shuffle by item.`}),` Partial counts are re-keyed by item ID, so all counts for one item land on one Stage 2 task. Each Stage 2 task counts its share of items exactly or with Space-Saving, per time bucket, and keeps its `,t.jsx(n.strong,{children:`local top K`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global merge.`}),` Every Stage 2 task emits its local top K per bucket to a single merge task (or a small tree of them). Because each item lives on exactly one Stage 2 task, the global top K is exactly the top K of the union of local top K lists. The merge input is tasks x K, for example 200 x 1,000 = 200K entries, trivial.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Without step 2 (if items are not partitioned), a local top K can miss an item that is moderately frequent everywhere but top nowhere. Partitioning by item before taking local top K is what makes the merge correct.`}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-windows`,children:`Step 8: Deep dive: windows`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tumbling windows`}),` (each minute, each hour) are disjoint and easy: count per bucket, emit at bucket close.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sliding windows`}),` ("last 60 minutes, refreshed every minute") are built from `,t.jsx(n.strong,{children:`sub-buckets`}),`: keep 60 one-minute summaries per partition, and on each refresh merge the latest 60. Mergeable summaries (Space-Saving, exact maps, CMS of the same shape) make this cheap. Subtracting the oldest bucket from a running total is faster but only works with exact counts or sketches that support subtraction, such as CMS (counters can be decremented).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`24-hour windows`}),` use hourly buckets plus the current partial hour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decay`}),` is an alternative: multiply all counts by a factor such as 0.99 every interval (exponentially decayed counts), which favours recent activity without discrete buckets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event time`}),`: assign events to buckets by their timestamp and use `,t.jsx(n.strong,{children:`watermarks`}),` to decide when a bucket is complete, with a small allowed lateness. See `,t.jsx(n.a,{href:`#/hld-case-studies/ad-click-aggregator`,children:`Ad click aggregator`}),` for watermarks in depth.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Accumulating
  Accumulating --> Emitting: watermark passes bucket end
  Emitting --> Merged: partial top K sent to merger
  Merged --> Retained: kept for sliding window merges
  Retained --> Evicted: older than longest window
  Evicted --> [*]
`})}),`
`,t.jsx(n.h3,{id:`trending-versus-popular`,children:`Trending versus popular`}),`
`,t.jsxs(n.p,{children:[`Raw counts make the same evergreen items (a famous song, the word "love") win forever. Trending usually means `,t.jsx(n.strong,{children:`velocity`}),`: count in the current window divided by a baseline, for example the same hour over the last 7 days, with smoothing to avoid tiny items with 3 views jumping to infinite growth.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def trend_score(current, baseline, prior=50):
    # add a prior so small counts cannot produce huge ratios
    return (current + prior) / (baseline + prior)
`})}),`
`,t.jsx(n.h2,{id:`step-9-key-flow-an-event-becomes-part-of-the-trending-list`,children:`Step 9: Key flow: an event becomes part of the trending list`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant P as App server
  participant K as Kafka raw
  participant S1 as Pre-aggregator
  participant K2 as Kafka partials
  participant S2 as Item counter
  participant M as Merger
  participant R as Result store
  participant C as Client
  P->>K: view v_9 country IN ts 10:14:07
  K->>S1: batch of events
  S1->>S1: local map v_9 +1 for 2 s
  S1->>K2: v_9 count 4200 bucket 10:14
  K2->>S2: partials keyed by v_9
  S2->>S2: update bucket 10:14 summary
  S2->>M: local top K at watermark 10:15
  M->>M: merge 200 lists, last 60 buckets
  M->>R: write topk 1h IN asOf 10:15
  C->>R: GET trending 1h IN
  R-->>C: top 50 items
`})}),`
`,t.jsx(n.h2,{id:`step-10-walkthrough-a-hashtag-goes-viral`,children:`Step 10: Walkthrough: a hashtag goes viral`}),`
`,t.jsx(l,{title:`Viral hashtag through three aggregation levels`,height:400,nodes:[{id:`app`,label:`App servers`,sub:`post events`,x:8,y:50,kind:`service`},{id:`k1`,label:`Kafka raw`,sub:`random partitions`,x:27,y:20,kind:`queue`},{id:`pre`,label:`Pre-aggregators`,sub:`combine 2 s`,x:27,y:80,kind:`worker`},{id:`k2`,label:`Kafka partials`,sub:`keyed by tag`,x:50,y:50,kind:`queue`},{id:`cnt`,label:`Item counter`,sub:`owns the tag`,x:70,y:20,kind:`worker`},{id:`mrg`,label:`Merger`,sub:`global top K`,x:70,y:80,kind:`worker`},{id:`rs`,label:`Result store`,sub:`Redis`,x:91,y:50,kind:`cache`}],steps:[{from:`app`,to:`k1`,label:`500K posts/s with tag`,tone:`warn`,detail:`A live event makes one hashtag appear in a large fraction of posts. Raw events are spread over partitions without regard to the tag.`},{from:`k1`,to:`pre`,label:`consume all partitions`,detail:`Hundreds of pre-aggregator tasks each see a slice of the traffic, including some of the viral tag.`},{from:`pre`,to:`pre`,label:`local count for 2 s`,detail:`Each task accumulates counts in memory. 500K events per second collapse into one partial count per task every 2 seconds.`},{from:`pre`,to:`k2`,label:`emit tag count 2,500`,detail:`Partial counts are re-keyed by hashtag, so one tag maps to one partition. The hot key now carries hundreds of messages per second, not hundreds of thousands.`},{from:`k2`,to:`cnt`,label:`sum partials`,detail:`The owning counter task adds partials into the current minute bucket and updates its local top K.`},{from:`cnt`,to:`mrg`,label:`local top K at watermark`,detail:`When the watermark passes the minute, each counter sends its local top K for that bucket.`},{from:`mrg`,to:`mrg`,label:`merge buckets and tasks`,detail:`The merger unions local lists, which is exact because each tag lives on one counter, and merges the last 60 buckets for the hourly view.`},{from:`mrg`,to:`rs`,label:`write top K asOf 10:15`,tone:`ok`,detail:`The ranked list is written atomically to a result key. Readers and the edge cache now see the tag at number one.`}]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-approximate-fast-path-and-exact-slow-path`,children:`Step 11: Deep dive: approximate fast path and exact slow path`}),`
`,t.jsxs(n.p,{children:[`Some consumers want speed (the trending UI), others want exact numbers (creator payouts, advertiser reports, finance). Two classic architectures from `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs stream`}),`:`]}),`
`,t.jsx(i,{items:[{title:`Lambda architecture`,tagline:`Two code paths`,points:[`Speed layer: streaming sketches give approximate top K in seconds`,`Batch layer: Spark or SQL over the data lake recomputes exact counts hourly or daily`,`Serving layer prefers batch results when available, speed results for recent windows`,`Downside: the same logic lives in two systems and can drift`]},{title:`Kappa architecture`,tagline:`One streaming path, replayable log`,points:[`Single stream job over Kafka with long retention`,`Exactness via exact per-partition counts and checkpointed state`,`Corrections and logic changes are done by replaying the log into a new job version`,`Downside: long retention and replay at full scale are expensive`]}]}),`
`,t.jsxs(n.p,{children:[`A pragmatic design: the `,t.jsx(n.strong,{children:`stream path`}),` is approximate and fast and labels results `,t.jsx(n.code,{children:`approximate: true`}),`; a `,t.jsx(n.strong,{children:`daily batch job`}),` computes exact counts per item from the lake and overwrites the 24-hour and daily boards. For a trending UI, the approximate path is all that matters. Most interviewers want to hear that you know when exactness matters and how you would provide it.`]}),`
`,t.jsx(n.h2,{id:`step-12-fault-tolerance-and-correctness`,children:`Step 12: Fault tolerance and correctness`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpointed state`}),`: stream processors (for example Apache Flink) snapshot operator state and Kafka offsets together, so after a failure they resume from the last checkpoint and replay. With transactional or idempotent sinks this gives exactly-once state updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent result writes`}),`: each result is a full overwrite keyed by window and dimension, so replays rewrite the same value.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Duplicates from producers`}),` slightly inflate counts. For trending, that is usually acceptable. Where it is not, dedupe on event ID as in the ad click design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Abuse`}),`: bots can push items to trending. Count `,t.jsx(n.strong,{children:`distinct users`}),` per item (HyperLogLog per item for the top candidates), cap per-user contribution, and filter through a trust-and-safety service before publishing.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-caching`,children:`Scaling and caching`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Concern`}),t.jsx(n.th,{children:`Approach`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Throughput`}),t.jsx(n.td,{children:`Add Kafka partitions and stream tasks; stages scale independently`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot items`}),t.jsx(n.td,{children:`Local pre-aggregation before the shuffle; optional key salting with a second merge`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Many dimensions`}),t.jsx(n.td,{children:`Count per (dimension, item) key; only compute popular dimension combinations, roll up others on read`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read load`}),t.jsxs(n.td,{children:[`Results are tiny and shared; cache at the edge for 10 to 30 seconds, see `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memory`}),t.jsx(n.td,{children:`Sketches or Space-Saving per bucket; evict buckets older than the longest window`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Backpressure`}),t.jsxs(n.td,{children:[`Kafka buffers bursts; stream jobs slow down rather than drop, see `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`})]})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stream task crash`}),t.jsx(n.td,{children:`Gap or duplicate counts`}),t.jsx(n.td,{children:`Checkpoints with offsets, replay, idempotent overwrites`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot partition after shuffle`}),t.jsx(n.td,{children:`Lag for one key range`}),t.jsx(n.td,{children:`Pre-aggregation, salting, more partitions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Merger down`}),t.jsx(n.td,{children:`Results stop refreshing`}),t.jsxs(n.td,{children:[`Standby merger, results keep last value with an `,t.jsx(n.code,{children:`asOf`}),` timestamp`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Late events`}),t.jsx(n.td,{children:`Undercount for closed buckets`}),t.jsx(n.td,{children:`Allowed lateness, batch correction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clock skew on producers`}),t.jsx(n.td,{children:`Events in wrong bucket`}),t.jsx(n.td,{children:`Use broker or ingestion time bounds, reject far-future timestamps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bot amplification`}),t.jsx(n.td,{children:`Spam trends`}),t.jsx(n.td,{children:`Distinct-user counts, per-user caps, moderation filter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sketch too small`}),t.jsx(n.td,{children:`Large overcounts for tail items`}),t.jsx(n.td,{children:`Size from epsilon and stream volume, monitor error bound`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Real-time counting`}),t.jsx(n.td,{children:`Space-Saving or CMS plus heap`}),t.jsx(n.td,{children:`Exact maps per window and dimension need too much memory`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Aggregation`}),t.jsx(n.td,{children:`Pre-aggregate, shuffle by item, merge`}),t.jsx(n.td,{children:`Single global counter cannot keep up and melts on hot keys`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Windows`}),t.jsx(n.td,{children:`Minute buckets merged on read`}),t.jsx(n.td,{children:`Per-event sliding structures are costly to maintain`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exactness`}),t.jsx(n.td,{children:`Approximate stream, exact batch for reports`}),t.jsx(n.td,{children:`Exact streaming everywhere costs far more state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ranking`}),t.jsx(n.td,{children:`Velocity over baseline for trending`}),t.jsx(n.td,{children:`Raw counts surface evergreen items`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Serving`}),t.jsx(n.td,{children:`Precomputed results with edge cache`}),t.jsx(n.td,{children:`Computing top K at query time is too slow`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Fixed, small memory per window regardless of the number of distinct items`,`Scales horizontally across stages with Kafka in between`,`Pre-aggregation neutralises viral hot keys`,`Mergeable summaries make sliding windows and multi-level fan-in cheap`,`Exact numbers still available from the batch path when needed`],cons:[`Approximate counts with error that must be explained to product teams`,`Two paths in a lambda setup can disagree and need reconciliation`,`Several stream stages to operate, checkpoint and monitor`,`Window semantics with late events add complexity`,`Trending quality depends on baselines and abuse filters, not only counting`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter`}),` has long shown trending topics that weigh velocity rather than raw volume, and its engineering blog has described stream processing systems for real-time aggregation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis Stack`}),` (RedisBloom) provides Count-Min Sketch (`,t.jsx(n.code,{children:`CMS.*`}),`) and Top-K (`,t.jsx(n.code,{children:`TOPK.*`}),`) commands, the latter based on the HeavyKeeper algorithm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache DataSketches`}),`, an Apache project that originated at Yahoo, provides production implementations of frequent-items sketches, HyperLogLog-style distinct counts and quantiles used in Druid, Spark and other systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Druid`}),` supports approximate top-N queries over streaming data, trading a small accuracy loss for speed.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Streaming SQL`}),` engines (Flink SQL, RisingWave, Materialize) let teams express windowed top-N queries declaratively, with the engine managing state and incremental updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sketches as data types`}),` in warehouses and OLAP stores (for example approximate distinct and approximate top-k functions in BigQuery, Snowflake, ClickHouse and Druid) make the exact-versus-approximate choice a query-level decision.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka tiered storage`}),` makes long log retention cheaper, which makes kappa-style replay for corrections more practical.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Counting `,t.jsx(n.strong,{children:`votes in a national election`}),`. Each polling station tallies its own ballots first (local pre-aggregation) instead of sending every ballot to the capital. Tallies are sent to the district office responsible for each candidate list (shuffle by key). The national office only combines district summaries (global merge). Early-night projections are fast and approximate (stream path); the official certified result comes days later from a full recount (batch path).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why not just keep a hash map of counts and sort it?`,children:t.jsx(n.p,{children:`At a billion distinct items per day the map is around 100 GB per window and dimension, and sorting it every few seconds is far too slow. Most items appear once or twice, so nearly all that memory is spent on items that will never be in the top K. Streaming summaries such as Space-Saving or Count-Min Sketch with a heap use fixed memory and still find the heavy hitters with a bounded error.`})}),`
`,t.jsx(c,{q:`How does a Count-Min Sketch work and what is its error?`,children:t.jsx(n.p,{children:`It is a table of d rows by w counters with one hash function per row. Adding an item increments one counter per row; the estimate is the minimum across rows. Collisions only add, so it never undercounts. With w equal to e divided by epsilon and d equal to ln of 1 over delta, the overcount is at most epsilon times the total count with probability 1 minus delta. It does not store keys, so for top K you pair it with a min-heap of candidates.`})}),`
`,t.jsx(c,{q:`Compare Count-Min Sketch with Space-Saving for top K.`,children:t.jsx(n.p,{children:`Count-Min is a frequency estimator for any item, with a probabilistic additive error, and needs a separate heap to remember keys. Space-Saving directly keeps m keyed counters, replaces the minimum when full, and guarantees that every item above N over m is present with a known per-item error bound. Space-Saving is usually simpler and more accurate for top K specifically; CMS is better when you also need point queries for arbitrary items.`})}),`
`,t.jsx(c,{q:`How do you combine top K results from many workers correctly?`,children:t.jsx(n.p,{children:`Partition the stream by item before computing local top K, so each item's full count lives on exactly one worker. Then the global top K is the top K of the union of local top K lists, which is exact for the summaries. If you take local top K on randomly partitioned data instead, an item that is moderately popular everywhere but top nowhere can be missed. Pre-aggregate locally before the shuffle to reduce traffic.`})}),`
`,t.jsx(c,{q:`How do you build a sliding one-hour window refreshed every minute?`,children:t.jsx(n.p,{children:`Keep one-minute buckets, each holding a mergeable summary per partition. On each refresh, merge the latest 60 buckets and drop older ones. With exact counts or a CMS you can also maintain a running total and subtract the expired bucket. Assign events by event time and close buckets with watermarks plus allowed lateness. An alternative is exponentially decayed counters, which avoid buckets but have no hard window edge.`})}),`
`,t.jsx(c,{q:`How do you handle a viral item that overloads one partition?`,children:t.jsx(n.p,{children:`Pre-aggregate before the shuffle, so each upstream task sends one partial count per interval rather than every event. If that is not enough, salt the key into several sub-keys spread across partitions and add one more merge step to sum them. Kafka buffers short bursts, and the stream engine applies backpressure rather than dropping data.`})}),`
`,t.jsx(c,{q:`What is the difference between popular and trending, and how do you compute trending?`,children:t.jsx(n.p,{children:`Popular is raw volume, which keeps surfacing evergreen items. Trending measures acceleration: current window count divided by a baseline, such as the same hour over previous days, with a smoothing prior so tiny items cannot get huge ratios. Many systems also require a minimum count and distinct-user count, and apply decay so trends fade naturally.`})}),`
`,t.jsx(c,{q:`When do you need exact counts, and how do you provide them?`,children:t.jsx(n.p,{children:`When money or contracts depend on them: creator payouts, advertiser billing, official reports. Provide them through a batch path over the raw events in the data lake (lambda), or through an exact, checkpointed stream job with a replayable log (kappa). The real-time UI can stay approximate and be labelled as such, and batch results can overwrite daily boards once computed.`})}),`
`,t.jsx(c,{q:`How do you stop bots from manipulating trending?`,children:t.jsx(n.p,{children:`Count distinct users per candidate item, for example with HyperLogLog, and rank on that rather than raw events. Cap the contribution of any single user or device per window. Weight by account trust signals, drop traffic flagged by abuse detection, and pass candidates through moderation before publishing. Velocity scores with a minimum baseline also make short bursts from small bot networks less effective.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Top-K = `,t.jsx(n.strong,{children:`mergeable streaming summaries, a three-level fan-in and bucketed windows`}),`. In interviews: show why exact counting does not fit, explain Count-Min with a heap and Space-Saving with their error bounds, pre-aggregate locally then partition by item so the final merge is correct, build sliding windows from small buckets closed by watermarks, rank trending by velocity rather than volume, precompute and cache results, and offer an exact batch path for anything tied to money.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};