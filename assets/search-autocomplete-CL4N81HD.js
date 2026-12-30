import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Search Autocomplete`,summary:`A full system design walkthrough for typeahead suggestions: a trie with precomputed top-k, offline aggregation of query logs, sharding by prefix, CDN and browser caching, a latency budget under 100 ms, personalization and filtering.`,level:`Intermediate`,tags:[`HLD`,`autocomplete`,`typeahead`,`trie`,`top-k`,`caching`,`CDN`,`Kafka`,`Spark`,`Flink`,`sharding`],order:8};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Autocomplete returns the top 5 to 10 query suggestions for a prefix while the user types, so every keystroke can be a request and the whole round trip must finish `,t.jsx(n.strong,{children:`under 100 ms`}),`. The design splits into two parts. The `,t.jsx(n.strong,{children:`online path`}),` is a read-only `,t.jsx(n.strong,{children:`trie held in memory`}),`, with the `,t.jsx(n.strong,{children:`top-k completions precomputed at every node`}),`, so a lookup is one walk down the prefix. The `,t.jsx(n.strong,{children:`offline path`}),` aggregates `,t.jsx(n.strong,{children:`query logs`}),` (batch for stable popularity, streaming for trends), builds a new trie, and swaps it in. Heavy `,t.jsx(n.strong,{children:`caching at the browser and CDN`}),`, `,t.jsx(n.strong,{children:`sharding by prefix`}),`, and a `,t.jsx(n.strong,{children:`filter`}),` for unsafe suggestions complete the picture.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Search autocomplete`}),` (typeahead, query suggestions) predicts what the user is about to type and offers completions: typing `,t.jsx(n.code,{children:`sys`}),` suggests "system design", "systemctl", "sysco". It saves keystrokes, fixes spelling and steers users toward queries that return good results.`]}),`
`,t.jsxs(n.p,{children:[`The problem is unusual: `,t.jsx(n.strong,{children:`extremely high read QPS`}),`, a `,t.jsx(n.strong,{children:`tight latency budget`}),`, and data that only needs to be `,t.jsx(n.strong,{children:`fresh within minutes to hours`}),`, not milliseconds. That combination points to precomputation and caching.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Given a prefix, return the `,t.jsx(n.strong,{children:`top k (5 to 10) suggestions`}),`, ranked by popularity and relevance.`]}),`
`,t.jsx(n.li,{children:`Suggestions update as the user types each character.`}),`
`,t.jsxs(n.li,{children:[`Support `,t.jsx(n.strong,{children:`multiple languages and regions`}),` (suggestions differ for `,t.jsx(n.code,{children:`en-IN`}),` and `,t.jsx(n.code,{children:`en-US`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Personalization`}),`: boost the user's own recent searches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trending`}),`: new popular queries (breaking news) appear within minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filtering`}),`: never suggest hateful, sexual, violent, personal-data or legally removed completions.`]}),`
`,t.jsxs(n.li,{children:[`Optional: spelling tolerance (`,t.jsx(n.code,{children:`sytem`}),` still suggests "system design").`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: end to end under 100 ms at p99, ideally well under 50 ms server side, so suggestions keep up with typing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: if autocomplete fails, search still works, but the experience degrades; aim for 99.95% or better.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalable`}),` to hundreds of thousands of requests per second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eventual consistency`}),` is fine: new popularity data can take minutes (trends) to a day (long-term ranking).`]}),`
`,t.jsxs(n.li,{children:[`Suggestions are `,t.jsx(n.strong,{children:`read-only from the user's view`}),`; writes come only from the offline pipeline.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsxs(n.p,{children:[`Assumptions: 5B searches per day, average query 20 characters, client `,t.jsx(n.strong,{children:`debounce`}),` means about 6 suggestion requests per search, 100M distinct queries worth keeping after filtering low-frequency ones.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Suggestion requests`}),t.jsx(n.td,{children:`5B x 6`}),t.jsx(n.td,{children:`30B per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average QPS`}),t.jsx(n.td,{children:`30B / 86,400 s`}),t.jsx(n.td,{children:`about 350K per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak QPS`}),t.jsx(n.td,{children:`3x average`}),t.jsx(n.td,{children:`about 1M per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`After browser + CDN cache (about 60% hit)`}),t.jsx(n.td,{children:`1M x 0.4`}),t.jsx(n.td,{children:`about 400K per second at origin`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Query log volume`}),t.jsx(n.td,{children:`5B x 100 B`}),t.jsx(n.td,{children:`about 500 GB per day of raw logs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trie nodes`}),t.jsx(n.td,{children:`100M queries, shared prefixes`}),t.jsx(n.td,{children:`about 500M to 1B nodes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trie memory`}),t.jsx(n.td,{children:`about 1B nodes x (children + top-10 ids) about 100 B`}),t.jsxs(n.td,{children:[`about `,t.jsx(n.strong,{children:`100 GB`}),`, so shard it`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Response size`}),t.jsx(n.td,{children:`10 suggestions x 30 B plus metadata`}),t.jsx(n.td,{children:`about 0.5 to 1 KB`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~1M/s`,label:`peak suggestion requests`},{value:`under 100 ms`,label:`end-to-end budget per keystroke`},{value:`~100 GB`,label:`trie with top-k at each node`},{value:`5 to 10`,label:`suggestions shown per prefix`},{value:`~500 GB/day`,label:`raw query logs to aggregate`}]}),`
`,t.jsx(n.h3,{id:`latency-budget`,children:`Latency budget`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Hop`}),t.jsx(n.th,{children:`Budget`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client debounce (wait for a pause in typing)`}),t.jsx(n.td,{children:`20 to 50 ms, not counted as server time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network to nearest edge (RTT)`}),t.jsx(n.td,{children:`10 to 40 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDN edge hit`}),t.jsx(n.td,{children:`about 1 to 5 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Edge to origin on a miss`}),t.jsx(n.td,{children:`10 to 30 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Suggest service, cache lookup and trie walk`}),t.jsx(n.td,{children:`1 to 5 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Personalization merge and filter`}),t.jsx(n.td,{children:`1 to 3 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Render in the browser`}),t.jsx(n.td,{children:`about 5 ms`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A trie lookup takes microseconds. The budget is mostly `,t.jsx(n.strong,{children:`network`}),`, which is why serving close to the user (CDN, regional clusters) matters more than micro-optimising the data structure.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET /v1/suggest?q=sys&lang=en&region=IN&limit=8
Accept: application/json

200 OK
Cache-Control: public, max-age=300
Vary: Accept-Encoding
{ "prefix": "sys",
  "suggestions": [
    { "text": "system design", "score": 0.94 },
    { "text": "system design interview", "score": 0.81 },
    { "text": "systemctl restart", "score": 0.40 }
  ],
  "version": "v1230" }

# Personal history: separate, private, not cached at the CDN
GET /v1/suggest/personal?q=sys
Authorization: Bearer <token>
Cache-Control: private, max-age=60
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`global`}),` endpoint has no user data, so its responses are identical for everyone with the same prefix, language and region. That makes them `,t.jsx(n.strong,{children:`cacheable at the CDN and in the browser`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Personal`}),` suggestions come from a separate, private call (or from history stored on the device) and are merged on the client. Mixing them into one response would make it uncacheable.`]}),`
`,t.jsxs(n.li,{children:[`Normalise the prefix (lowercase, trim, collapse spaces, Unicode normalisation) before caching so `,t.jsx(n.code,{children:`Sys`}),` and `,t.jsx(n.code,{children:`sys`}),` share an entry.`]}),`
`,t.jsx(n.li,{children:`Use GET over HTTP/2 or HTTP/3 so many small requests share one connection.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Shape`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw query logs`}),t.jsx(n.td,{children:`Kafka, then object storage (S3 or GCS)`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(ts, query, lang, region, user_hash, clicked)`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Aggregated counts`}),t.jsx(n.td,{children:`Data warehouse table`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(query, lang, region, count_7d, count_1h, decayed_score)`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trie snapshot`}),t.jsx(n.td,{children:`Serialized files in object storage, one per shard`}),t.jsxs(n.td,{children:[`Versioned, for example `,t.jsx(n.code,{children:`trie/v1230/en/shard-s-t.bin`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Live trie`}),t.jsx(n.td,{children:`In memory on suggest servers (memory-mapped file)`}),t.jsx(n.td,{children:`Nodes with children and top-k query ids`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Query dictionary`}),t.jsx(n.td,{children:`Same snapshot`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`query_id -> text`}),`, plus metadata`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prefix cache`}),t.jsx(n.td,{children:`Redis or in-process LRU`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`sugg:en:IN:sys -> JSON`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Blocklist`}),t.jsx(n.td,{children:`Config store, pushed to servers`}),t.jsx(n.td,{children:`Exact queries and patterns to suppress`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`User history`}),t.jsx(n.td,{children:`KV store or on device`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`user_id -> recent queries`})})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`TrieNode
  children   : sorted array of (char, child offset)   -- compact, binary searchable
  topK       : [query_id x 10] sorted by score          -- precomputed at build time
  isTerminal : bool

Lookup("sys"):
  walk root -> 's' -> 'y' -> 's'   (3 steps)
  return node.topK                  (already sorted, no subtree scan)
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Online read path on top, offline build pipeline below; they meet only at the trie snapshot
flowchart LR
  B(["Browser / app · local cache"]) --> CDN["CDN edge · cached prefixes"]
  CDN --> LB{{Load balancer}}
  LB --> API["Suggest API · stateless"]
  API --> PC[("Prefix cache · Redis")]
  API --> ROUTE["Shard router · prefix ranges"]
  ROUTE --> T1["Trie shard a-f"]
  ROUTE --> T2["Trie shard g-r"]
  ROUTE --> T3["Trie shard s-z"]
  API --> FIL["Filter · blocklist"]
  B -. search submitted .-> LOG["Search service"]
  LOG -- "query logs" --> K[["Kafka"]]
  K --> S3[("Object storage · raw logs")]
  K --> FL["Flink · trending counts"]
  S3 --> SP["Spark · daily aggregation"]
  SP --> BLD["Trie builder"]
  FL --> BLD
  BLD --> SNAP[("Trie snapshots · versioned")]
  SNAP --> T1
  SNAP --> T2
  SNAP --> T3
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online`}),`: stateless API servers check the prefix cache, then ask the trie shard that owns the prefix. Shards serve read-only, in-memory tries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline`}),`: logs flow through Kafka to storage; Spark computes long-term popularity, Flink computes short-term trends; a builder produces new tries; shards load them and swap atomically.`]}),`
`,t.jsxs(n.li,{children:[`The two paths only meet at the `,t.jsx(n.strong,{children:`versioned snapshot`}),`, so a bad build can be rolled back by pointing to the previous version.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-keystroke-query-path`,children:`Step 6: Keystroke query path`}),`
`,t.jsx(c,{title:`Two keystrokes: one CDN hit, one miss that reaches the trie`,height:340,nodes:[{id:`web`,label:`Browser`,sub:`local LRU cache`,x:9,y:50,kind:`client`},{id:`cdn`,label:`CDN edge`,sub:`Mumbai PoP`,x:32,y:50,kind:`edge`},{id:`api`,label:`Suggest API`,sub:`stateless`,x:56,y:50,kind:`service`},{id:`redis`,label:`Prefix cache`,sub:`Redis`,x:84,y:82,kind:`cache`},{id:`trie`,label:`Trie shard s-z`,sub:`in memory, v1230`,x:84,y:18,kind:`db`}],steps:[{from:`web`,to:`cdn`,label:`GET /v1/suggest?q=sy&lang=en`,detail:`The user paused after typing sy. The browser checked its own cache first and missed, so it calls the API over a warm HTTP/2 connection.`},{from:`cdn`,to:`web`,label:`200 HIT age=120`,tone:`ok`,detail:`Short prefixes are extremely common, so the edge already has this answer. Round trip is about 15 ms.`},{from:`web`,to:`web`,label:`keystroke s, debounce 30 ms`,detail:`The user types another s. The client waits briefly to see if more characters follow, then checks local cache for sys and misses.`},{from:`web`,to:`cdn`,label:`GET /v1/suggest?q=sys&lang=en`,detail:`The new prefix is requested. Earlier in-flight requests for older prefixes are cancelled so stale results never overwrite fresh ones.`},{from:`cdn`,to:`api`,label:`MISS, forward to origin`,tone:`warn`,detail:`This edge has not seen sys with these parameters within the TTL, so it forwards to the nearest region.`},{from:`api`,to:`redis`,label:`GET sugg:en:IN:sys`,detail:`A shared regional cache absorbs misses from many edge locations.`},{from:`redis`,to:`api`,label:`nil`,tone:`warn`,detail:`Also a miss. The API asks the shard router which trie shard owns prefixes starting with s.`},{from:`api`,to:`trie`,label:`TopK(sys, k=10)`,detail:`The shard walks three nodes from the root and reads the precomputed top-10 list. No subtree scan, about 50 microseconds.`},{from:`trie`,to:`api`,label:`10 ids -> texts, 2 ms`,tone:`ok`,detail:`The API maps ids to text, removes anything on the latest blocklist, and stores the result in Redis with a TTL.`},{from:`api`,to:`web`,label:`200 Cache-Control: max-age=300`,tone:`ok`,detail:`The response goes back through the edge, which caches it for the next user. The browser caches it too, so backspacing to sys is instant.`}]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-the-trie-with-top-k-at-every-node`,children:`Step 7: Deep dive: the trie with top-k at every node`}),`
`,t.jsxs(n.p,{children:[`A plain trie answers "which queries start with this prefix?" by walking to the prefix node and then `,t.jsx(n.strong,{children:`scanning the whole subtree`}),`, which for `,t.jsx(n.code,{children:`s`}),` is millions of nodes. Too slow.`]}),`
`,t.jsxs(n.p,{children:[`The fix: at build time, store the `,t.jsx(n.strong,{children:`top k completions (by score) at every node`}),`. Lookup becomes a walk of length L (the prefix length) plus reading a list.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Each node keeps its own precomputed top-k list (scores in brackets)
flowchart TB
  R(("root")) --> S(("s"))
  S --> SY(("sy"))
  S --> SH(("sh"))
  SY --> SYS(("sys"))
  SH --> SHO(("sho"))
  SYS --> SYST(("syst"))
  S -.->|top-k| LS["shopping 90 · system design 80 · shoes 70"]
  SY -.->|top-k| LSY["system design 80 · systemctl 30 · sysco 20"]
  SH -.->|top-k| LSH["shopping 90 · shoes 70 · shorts 40"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build bottom-up`}),`: each node's top-k is the merge of its children's top-k lists plus the query ending at the node. A single post-order pass computes all lists in O(nodes x k).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store ids, not strings`}),`: top-k holds 4- or 8-byte query ids; a separate dictionary maps ids to text. That cuts memory several times.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limit depth`}),`: prefixes longer than about 20 to 30 characters are rare; past that, fall back to a small search or return nothing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prune the tail`}),`: keep only queries seen at least N times in the window (also a privacy protection: rare queries may contain personal data).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compact layout`}),`: children as sorted arrays, nodes laid out contiguously in one byte array. The file is `,t.jsx(n.strong,{children:`memory-mapped`}),`, so a server starts quickly and the OS page cache shares it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alternatives`}),`: a `,t.jsx(n.strong,{children:`finite state transducer (FST)`}),`, as used by Lucene and Elasticsearch's completion suggester, compresses shared prefixes and suffixes and is very memory efficient. A sorted array of queries with binary search for the prefix range is simple but needs a top-k step per lookup.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`final class TrieNode {
    final Map<Character, TrieNode> children = new HashMap<>();
    long[] topK = new long[0];                  // query ids, best first
}

final class TrieBuilder {
    private final int k;
    TrieBuilder(int k) { this.k = k; }

    /** Post-order: merge children's lists with this node's own query, keep the best k. */
    long[] computeTopK(TrieNode node, Long ownQueryId, Scores scores) {
        PriorityQueue<Long> heap = new PriorityQueue<>(Comparator.comparingDouble(scores::of));
        if (ownQueryId != null) offer(heap, ownQueryId, scores);
        for (TrieNode child : node.children.values()) {
            for (long id : child.topK) offer(heap, id, scores);
        }
        long[] out = new long[heap.size()];
        for (int i = out.length - 1; i >= 0; i--) out[i] = heap.poll();
        node.topK = out;
        return out;
    }

    private void offer(PriorityQueue<Long> heap, long id, Scores scores) {
        heap.offer(id);
        if (heap.size() > k) heap.poll();        // drop the lowest score
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`(The builder calls `,t.jsx(n.code,{children:`computeTopK`}),` for children before parents; the node-to-own-query mapping is omitted for brevity.)`]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-offline-aggregation-and-trie-updates`,children:`Step 8: Deep dive: offline aggregation and trie updates`}),`
`,t.jsxs(n.p,{children:[`Rebuilding a 100 GB trie on every search would be impossible, and unnecessary: popularity changes slowly. Updates are `,t.jsx(n.strong,{children:`batch first, with a streaming overlay for trends`}),`.`]}),`
`,t.jsx(n.h3,{id:`scoring`,children:`Scoring`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-term score`}),`: counts over the last 7 to 30 days with `,t.jsx(n.strong,{children:`exponential time decay`}),`, so last week's queries matter more than last month's.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signals beyond count`}),`: click-through on results, whether the query led to a successful search, freshness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per locale`}),`: separate counts per language and region; each locale gets its own trie (or its own score set).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`batch-rebuild-daily-or-hourly`,children:`Batch rebuild (daily or hourly)`}),`
`,t.jsx(c,{title:`Offline pipeline: query logs to a new live trie`,height:340,nodes:[{id:`kafka`,label:`Kafka`,sub:`query-logs`,x:9,y:50,kind:`queue`},{id:`spark`,label:`Spark job`,sub:`daily aggregation`,x:30,y:50,kind:`worker`},{id:`bld`,label:`Trie builder`,sub:`per shard`,x:52,y:50,kind:`worker`},{id:`s3`,label:`Object storage`,sub:`trie snapshots`,x:74,y:14,kind:`db`},{id:`zk`,label:`Config store`,sub:`ZooKeeper / etcd`,x:74,y:86,kind:`service`},{id:`shard`,label:`Trie shard s-z`,sub:`3 replicas`,x:91,y:50,kind:`service`}],steps:[{from:`kafka`,to:`spark`,label:`read 7 days of query_log`,detail:`Kafka sinks every search into object storage in hourly files. The Spark job reads the last week for each locale.`},{from:`spark`,to:`spark`,label:`normalize, dedupe, GROUP BY query`,detail:`Queries are lowercased and cleaned, bot traffic and repeated searches from one user are removed, and counts get time decay.`},{from:`spark`,to:`spark`,label:`filter: count >= 50, blocklist`,detail:`Rare queries are dropped (privacy and noise) and unsafe ones are removed before they ever reach a trie.`},{from:`spark`,to:`bld`,label:`80M (query, score) rows`,detail:`The output is a scored dictionary, partitioned by prefix range so each builder handles one shard.`},{from:`bld`,to:`bld`,label:`insert all, post-order top-k`,detail:`The builder inserts every query, then computes top-10 lists bottom-up and writes a compact, memory-mappable file.`},{from:`bld`,to:`s3`,label:`PUT trie/v1230/en/shard-s-z.bin`,detail:`The snapshot is versioned and checksummed. Old versions are kept for rollback.`},{from:`bld`,to:`zk`,label:`SET /autocomplete/en/version v1230`,detail:`After validation checks pass (size, sample lookups, no blocked terms), the builder publishes the new version.`},{from:`zk`,to:`shard`,label:`watch fired: v1230`,detail:`Each shard replica is notified. Replicas update one at a time so capacity never drops much.`},{from:`shard`,to:`s3`,label:`GET shard-s-z.bin`,detail:`The replica downloads the file next to the live one and memory-maps it.`},{from:`shard`,to:`shard`,label:`warm up, swap pointer`,tone:`ok`,detail:`After warming hot paths, an atomic reference swap makes the new trie live. In-flight lookups finish on the old one, which is then freed.`}]}),`
`,t.jsx(n.h3,{id:`streaming-overlay-minutes`,children:`Streaming overlay (minutes)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flink`}),` reads `,t.jsx(n.code,{children:`query-logs`}),` and counts queries in sliding windows (for example last 15 and 60 minutes), detecting `,t.jsx(n.strong,{children:`spikes`}),` relative to the usual rate.`]}),`
`,t.jsxs(n.li,{children:[`Trending queries go into a `,t.jsx(n.strong,{children:`small separate structure`}),` (a few thousand entries per locale, a small trie or a prefix map) pushed to suggest servers every minute.`]}),`
`,t.jsxs(n.li,{children:[`At query time, the server `,t.jsx(n.strong,{children:`merges`}),` the main top-k with the trending overlay for that prefix. The big trie stays immutable; only the small overlay changes often.`]}),`
`,t.jsx(n.li,{children:`Trending entries pass through the same safety filter, with stricter thresholds, because breaking events attract manipulation.`}),`
`]}),`
`,t.jsx(n.h3,{id:`why-not-update-the-trie-in-place`,children:`Why not update the trie in place?`}),`
`,t.jsx(n.p,{children:`In-place updates need locking or copy-on-write on a structure serving 100K+ reads per second per shard, and every count change can ripple top-k changes up to the root. Immutable snapshots plus a small mutable overlay are simpler, faster and easy to roll back.`}),`
`,t.jsx(n.h2,{id:`step-9-sharding-and-serving-the-trie`,children:`Step 9: Sharding and serving the trie`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard by prefix range`}),`: route by the first one to three characters. Ranges are chosen from traffic, not the alphabet: `,t.jsx(n.code,{children:`s`}),` and `,t.jsx(n.code,{children:`a`}),` carry far more queries than `,t.jsx(n.code,{children:`x`}),` or `,t.jsx(n.code,{children:`q`}),`, so `,t.jsx(n.code,{children:`s`}),` might be split into `,t.jsx(n.code,{children:`sa-sh`}),` and `,t.jsx(n.code,{children:`si-sz`}),` while `,t.jsx(n.code,{children:`u-z`}),` share one shard. A small `,t.jsx(n.strong,{children:`range map`}),` in the router describes it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replicate each shard`}),`: every shard has several replicas per region behind the router; read load is spread across them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Why not hash sharding`}),`: hashing the full query spreads data evenly but a prefix lookup would then need to ask every shard. Prefix routing sends each lookup to exactly one shard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alternative: no sharding of the online path`}),`: if the trie fits in memory on one machine (for a smaller product, a few GB), replicate the whole trie to every server. Simpler and faster; shard only when memory forces it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short prefixes are special`}),`: the top-k for every one- and two-character prefix is a tiny table (a few thousand entries) that can be served from every API server and cached at the edge for long TTLs.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-caching-personalization-and-filtering`,children:`Step 10: Caching, personalization and filtering`}),`
`,t.jsx(n.h3,{id:`caching-layers`,children:`Caching layers`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`What`}),t.jsx(n.th,{children:`TTL`}),t.jsx(n.th,{children:`Effect`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Browser`}),t.jsx(n.td,{children:`Recent prefixes in memory, HTTP cache`}),t.jsx(n.td,{children:`minutes`}),t.jsx(n.td,{children:`Backspace and retyping are instant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDN edge`}),t.jsx(n.td,{children:`Global responses by prefix, lang, region`}),t.jsx(n.td,{children:`5 to 15 min (short for trending)`}),t.jsx(n.td,{children:`Absorbs most short-prefix traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Regional prefix cache`}),t.jsx(n.td,{children:`Redis or in-process LRU on API servers`}),t.jsx(n.td,{children:`minutes`}),t.jsx(n.td,{children:`Shields trie shards from repeated misses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trie`}),t.jsx(n.td,{children:`Precomputed top-k`}),t.jsx(n.td,{children:`until next build`}),t.jsx(n.td,{children:`Lookup itself is microseconds`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Prefix popularity follows a power law, so a cache of the hottest few million prefixes serves most traffic. Include the `,t.jsx(n.strong,{children:`trie version`}),` in cache keys or keep TTLs short so a new build shows up within minutes.`]}),`
`,t.jsx(n.h3,{id:`client-behaviour`,children:`Client behaviour`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Debounce`}),` (wait 20 to 50 ms after a keystroke) and `,t.jsx(n.strong,{children:`cancel stale requests`}),` so a slow answer for `,t.jsx(n.code,{children:`sy`}),` does not replace the answer for `,t.jsx(n.code,{children:`sys`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefetch`}),`: when the response for `,t.jsx(n.code,{children:`sy`}),` arrives, the client can request likely next prefixes.`]}),`
`,t.jsx(n.li,{children:`Some products send the top results for the next few characters in one response, so the client can filter locally.`}),`
`]}),`
`,t.jsx(n.h3,{id:`personalization`,children:`Personalization`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Keep the user's recent searches on the device and, for signed-in users, in a small KV store.`}),`
`,t.jsx(n.li,{children:`Merge on the client or in a private endpoint: put matching personal history first (often marked with a clock icon), then global suggestions.`}),`
`,t.jsx(n.li,{children:`Deeper personalization (location, language, interests) changes scores and therefore kills CDN cacheability; apply it as a light re-rank of the global top-k instead of a separate trie per user.`}),`
`]}),`
`,t.jsx(n.h3,{id:`filtering`,children:`Filtering`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline`}),`: remove blocked queries before building (hate, adult content, violence, personal data, legally removed terms such as court-ordered removals).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online`}),`: a fast blocklist check (hash set plus pattern rules) on every response, so a newly flagged query disappears without waiting for a rebuild. The blocklist is pushed to all servers in seconds and cache entries containing it are purged.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Minimum counts`}),` and `,t.jsx(n.strong,{children:`unique-user thresholds`}),` stop single actors from planting suggestions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Origin QPS`}),` is the main cost; edge and browser caches cut it by more than half, and short prefixes are almost always served from cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory`}),` per shard drives the shard count: store ids, compact nodes, prune rare queries, and memory-map files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot prefixes`}),` create hot shards; split ranges by traffic and add replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build time`}),` grows with data; build shards in parallel, and only rebuild locales whose data changed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: each region has a full set of shards; snapshots are copied to every region; users hit the nearest one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploys and rebuilds`}),` never take capacity away: replicas swap one at a time and keep serving the old version until the new one is warm.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trie shard replica down`}),t.jsx(n.td,{children:`Lower capacity for one prefix range`}),t.jsx(n.td,{children:`Several replicas per shard, router health checks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bad build (empty, corrupt, offensive data)`}),t.jsx(n.td,{children:`Wrong or harmful suggestions everywhere`}),t.jsx(n.td,{children:`Validation gates before publishing, staged rollout, instant rollback to the previous version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Offline pipeline stalls`}),t.jsx(n.td,{children:`Suggestions grow stale`}),t.jsx(n.td,{children:`Keep serving the last good trie; alert on build age; trending overlay still updates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis cache down`}),t.jsx(n.td,{children:`More load on trie shards`}),t.jsx(n.td,{children:`In-process caches, shards sized for miss traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDN serves stale entries`}),t.jsx(n.td,{children:`Old suggestions for a few minutes`}),t.jsx(n.td,{children:`Short TTLs, purge API for blocklist changes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Suggest service slow or down`}),t.jsx(n.td,{children:`Typing feels laggy`}),t.jsx(n.td,{children:`Client hides suggestions after a timeout; search itself unaffected`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Manipulation (bots pushing a query)`}),t.jsx(n.td,{children:`Planted suggestions`}),t.jsx(n.td,{children:`Bot filtering, unique-user thresholds, stricter trending rules`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data structure`}),t.jsx(n.td,{children:`Trie (or FST) with top-k per node`}),t.jsx(n.td,{children:`Scanning subtrees at query time is too slow for short prefixes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Freshness`}),t.jsx(n.td,{children:`Daily or hourly batch plus a streaming trending overlay`}),t.jsx(n.td,{children:`Real-time in-place updates are complex and contend with reads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sharding`}),t.jsx(n.td,{children:`By prefix range sized by traffic`}),t.jsx(n.td,{children:`Hash sharding needs fan-out to every shard per lookup`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Personalization`}),t.jsx(n.td,{children:`Separate private call, client-side merge`}),t.jsx(n.td,{children:`Personal results in the main response defeat CDN caching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Caching`}),t.jsx(n.td,{children:`Browser plus CDN plus regional cache`}),t.jsx(n.td,{children:`Origin-only serving cannot meet under 100 ms globally at 1M QPS`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Filtering`}),t.jsx(n.td,{children:`Offline removal plus online blocklist`}),t.jsx(n.td,{children:`Offline only is too slow to react; online only lets bad data into the trie`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage of lists`}),t.jsx(n.td,{children:`Query ids plus a dictionary`}),t.jsx(n.td,{children:`Storing strings at every node multiplies memory`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Lookups are a short walk plus a precomputed list, so server time is microseconds`,`Immutable snapshots make deploys, rollbacks and multi-region copies simple`,`Global responses are cacheable at the browser and CDN, cutting origin load`,`Trending overlay gives freshness without touching the big trie`],cons:[`Top-k per node costs memory and must be rebuilt when scores change`,`Batch rebuilds mean long-term ranking lags by hours to a day`,`Prefix sharding needs traffic-aware range maps and rebalancing`,`Safety filtering is an ongoing operational effort, not a one-time feature`]}),`
`,t.jsx(n.h2,{id:`how-real-companies-do-it`,children:`How real companies do it`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` publishes its autocomplete policies: predictions reflect real searches, and it removes predictions that are violent, sexually explicit, hateful, or dangerous, among other categories, plus some removed for legal reasons.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Elasticsearch and OpenSearch`}),` offer a `,t.jsx(n.strong,{children:`completion suggester`}),` built on Lucene's in-memory `,t.jsx(n.strong,{children:`FST`}),`, which is the off-the-shelf version of the trie with weights.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn`}),` open-sourced `,t.jsx(n.strong,{children:`Cleo`}),`, its typeahead search library, in 2012, describing separate approaches for network-aware and global suggestions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Algolia, Typesense and Meilisearch`}),` provide hosted or open-source search-as-you-type with typo tolerance, often used instead of building a custom trie.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic and LLM-assisted suggestions`}),`: autocomplete increasingly blends classic popularity-based completions with model-generated or embedding-based suggestions, and some search boxes offer to ask an AI assistant directly from the dropdown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`On-device suggestion models`}),` on phones and in browsers personalise completions locally, keeping history private and removing a network hop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge compute`}),` (Cloudflare Workers, Fastly Compute) lets the top-k table for short prefixes run directly at the edge, not just as cached responses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stricter safety and legal rules`}),`: platforms tune suggestion filtering for elections, people's names and minors, and regulations such as the EU Digital Services Act increase transparency requirements for recommender-like systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector plus lexical hybrid search`}),` means the suggestion box can return entities (products, people, places) and not only query strings.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`library card catalogue with sticky notes`}),`. Drawers are labelled by the first letters (trie nodes, shards by prefix range). On each drawer, the librarian has stuck a note listing the ten most requested books starting with those letters (precomputed top-k), so you never have to flip through every card. Each night the librarian counts the day's requests and rewrites the notes (batch rebuild), while a whiteboard by the door lists today's sudden favourites (trending overlay). Photocopies of the most asked-for notes sit at every branch (CDN cache).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why store the top-k at every trie node instead of computing it at query time?`,children:t.jsx(n.p,{children:`Computing at query time means walking the whole subtree under the prefix and sorting, which for a one- or two-character prefix touches millions of nodes. That cannot fit in a millisecond budget at 1M QPS. Precomputing during the offline build turns each lookup into a walk of length equal to the prefix plus reading a ready list. The costs are extra memory (k ids per node, so store ids not strings) and the need to rebuild when scores change, which is acceptable because popularity changes slowly and trends are handled by a small overlay.`})}),`
`,t.jsx(s,{q:`How do you keep suggestions fresh for breaking news?`,children:t.jsxs(n.p,{children:[`Keep the large trie immutable and rebuilt in batch (hourly or daily), and add a `,t.jsx(n.strong,{children:`streaming layer`}),`: Flink counts queries in sliding windows and detects spikes against the normal rate. Trending queries go into a small overlay structure per locale, pushed to servers every minute or so. At lookup, merge the overlay's matches into the main top-k. Use short CDN TTLs (or no CDN caching) for prefixes affected by trends, and apply strict safety filters and unique-user thresholds to trending entries.`]})}),`
`,t.jsx(s,{q:`How do you shard the trie?`,children:t.jsxs(n.p,{children:[`Shard by `,t.jsx(n.strong,{children:`prefix range`}),`, so each lookup goes to exactly one shard. Choose ranges by traffic and data size rather than equal alphabet slices: popular first letters such as s get split into several ranges, and rare letters are grouped. A router holds the range map. Replicate each shard for read capacity and availability. Hash sharding on the full query would balance data but force a lookup to fan out to every shard. If the trie fits on one machine, skip sharding and replicate the whole thing.`]})}),`
`,t.jsx(s,{q:`How do you meet a latency target under 100 ms worldwide?`,children:t.jsx(n.p,{children:`Most of the budget is network, so serve close to the user. Debounce on the client and cancel stale requests. Cache in the browser and at the CDN, since short prefixes are shared by everyone. Keep regional clusters with the full trie so misses stay in-region. Inside the service, use an in-memory trie with precomputed top-k (microseconds) and a regional prefix cache. Use HTTP/2 or HTTP/3 persistent connections and small JSON payloads. Measure p99 at the client, not just the server.`})}),`
`,t.jsx(s,{q:`How would you add personalization without losing cacheability?`,children:t.jsxs(n.p,{children:[`Separate the global and personal parts. The global response depends only on prefix, language and region, so it can be cached publicly. Personal history comes from the device or a small private endpoint (with `,t.jsx(n.code,{children:`Cache-Control: private`}),`), and the client merges it, typically placing matching recent searches first. For deeper signals, re-rank the global top-k lightly on the client or with a small private call, instead of building per-user tries.`]})}),`
`,t.jsx(s,{q:`How do you stop offensive or harmful suggestions?`,children:t.jsx(n.p,{children:`Filter in layers. Offline, drop queries from a curated blocklist and classifiers (hate, adult, violence, personal data, legal removals) before building the trie, and require a minimum count and minimum unique users so no individual can plant a suggestion. Online, check every response against a fast blocklist that can be updated in seconds, and purge cached responses containing newly blocked terms. Add bot detection on the logging side and stricter rules for trending entries and people's names. Keep a human review and appeal process.`})}),`
`,t.jsx(s,{q:`How do you deploy a new trie version safely?`,children:t.jsx(n.p,{children:`Build each shard into a versioned, checksummed snapshot in object storage. Run validation: size within expected range, sample lookups match expectations, no blocked terms. Publish the version in a config store (ZooKeeper or etcd). Replicas load the new file alongside the old one, warm it up and swap an atomic reference, one replica at a time. Monitor error rates and click-through on suggestions; if anything looks wrong, point the config back to the previous version, which replicas still have on disk.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Search autocomplete = `,t.jsx(n.strong,{children:`a read-only, in-memory trie with precomputed top-k, rebuilt offline from query logs and served from caches close to the user`}),`. In interviews: estimate about 1M QPS and a 100 GB trie, budget the latency under 100 ms (mostly network), shard by traffic-aware prefix ranges, cache at the browser, CDN and region, add a streaming trending overlay, keep personalization out of the cached response, and filter unsafe suggestions both offline and online.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};