import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Web Crawler`,summary:`A full system design walkthrough for crawling billions of web pages: URL frontier with priority and politeness queues, robots.txt, DNS caching, async fetchers, parsing, URL normalisation, Bloom filters, SimHash near-duplicate detection, recrawl scheduling, crawler traps and host-based partitioning.`,level:`Advanced`,tags:[`HLD`,`web crawler`,`URL frontier`,`politeness`,`robots.txt`,`DNS`,`Bloom filter`,`SimHash`,`dedup`,`recrawl`,`partitioning`],order:13};function r(e){let n={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A web crawler starts from `,t.jsx(n.strong,{children:`seed URLs`}),`, downloads pages, extracts links and adds new ones to a `,t.jsx(n.strong,{children:`URL frontier`}),`, forever. The frontier is the heart of the design: `,t.jsx(n.strong,{children:`front queues`}),` decide `,t.jsx(n.em,{children:`what`}),` to crawl next (priority), `,t.jsx(n.strong,{children:`back queues`}),` decide `,t.jsx(n.em,{children:`when`}),` each host may be hit again (politeness). Around it sit a `,t.jsx(n.strong,{children:`robots.txt cache`}),`, a `,t.jsx(n.strong,{children:`DNS cache`}),`, `,t.jsx(n.strong,{children:`async fetchers`}),`, `,t.jsx(n.strong,{children:`parsers`}),`, and two dedup layers: `,t.jsx(n.strong,{children:`URL normalisation plus a Bloom filter`}),` for "have I seen this URL", and `,t.jsx(n.strong,{children:`content hashes plus SimHash`}),` for "have I seen this page". Work is `,t.jsx(n.strong,{children:`partitioned by host`}),` across machines, and a `,t.jsx(n.strong,{children:`recrawl scheduler`}),` revisits pages based on how often they change, while `,t.jsx(n.strong,{children:`trap detection`}),` stops the crawler from wandering into infinite URL spaces.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`web crawler`}),` (spider, bot) is a system that discovers and downloads web pages by following links, so that something else can use them: a `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`search engine`}),` index, an archive, a training data set, a price monitor or an SEO tool.`]}),`
`,t.jsxs(n.p,{children:[`The algorithm fits in five lines: take a URL, fetch it, store it, extract links, add new links to the to-do list. The design problem is doing that `,t.jsx(n.strong,{children:`billions of times a day`}),` while staying `,t.jsx(n.strong,{children:`polite`}),` to every website, `,t.jsx(n.strong,{children:`not wasting effort`}),` on duplicates and junk, `,t.jsx(n.strong,{children:`prioritising`}),` the pages that matter, and `,t.jsx(n.strong,{children:`keeping fresh`}),` what was already crawled.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Accept `,t.jsx(n.strong,{children:`seed URLs`}),` and crawl outward by following links (`,t.jsx(n.code,{children:`a href`}),`, sitemaps, redirects, canonical hints).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fetch`}),` HTML pages over HTTP and HTTPS, follow redirects, handle compression, respect content-type and size limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Respect robots.txt`}),` and per-host rate limits; identify with a clear user agent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parse`}),` pages, extract links and metadata, and store raw content plus extracted text for downstream consumers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deduplicate`}),` URLs (same page, different spelling) and content (mirrors, near-copies).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prioritise`}),`: important and fresh pages first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recrawl`}),` pages on a schedule that matches how often they change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid traps`}),`: infinite calendars, session ids in URLs, auto-generated link farms.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: about 2B fetches per day, an index of tens of billions of URLs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Politeness`}),`: never overload a site. By default at most one connection and roughly one request every few seconds per host, adapted to how fast the host responds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Robustness`}),`: the web is hostile and broken. Malformed HTML, huge files, slow servers, redirect loops and spider traps must not crash or stall the crawler.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extensibility`}),`: new content types (PDF, images), new extractors, new consumers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: important pages recrawled within hours, the long tail within weeks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Efficiency`}),`: bandwidth and compute are the main costs; do not fetch what has not changed.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Building the search index and ranking itself (we produce crawled documents and link graphs).`}),`
`,t.jsx(n.li,{children:`Crawling content behind logins or paywalls.`}),`
`,t.jsx(n.li,{children:`Deep JavaScript application crawling for every page (we render selectively).`}),`
`,t.jsx(n.li,{children:`Legal review of what may be crawled, beyond robots.txt and standard opt-outs.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 2B pages fetched per day, average page 100 KB uncompressed HTML (about 25 KB on the wire with compression), 50 outgoing links per page, 50B known URLs in the URL database, 200M distinct hosts.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fetch rate`}),t.jsx(n.td,{children:`2B / 86,400 s`}),t.jsx(n.td,{children:`about 23K pages per second, plan for 50K peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inbound bandwidth`}),t.jsx(n.td,{children:`23K x 25 KB`}),t.jsx(n.td,{children:`about 575 MB/s, about 5 Gbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw HTML per day`}),t.jsx(n.td,{children:`2B x 100 KB`}),t.jsx(n.td,{children:`about 200 TB, about 40 TB compressed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Links extracted per second`}),t.jsx(n.td,{children:`23K x 50`}),t.jsx(n.td,{children:`about 1.2M per second before dedup`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`URL database`}),t.jsx(n.td,{children:`50B x 200 B`}),t.jsx(n.td,{children:`about 10 TB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Seen-URL Bloom filter`}),t.jsx(n.td,{children:`50B x 10 bits (1% false positives)`}),t.jsx(n.td,{children:`about 60 GB, split across nodes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SimHash fingerprints`}),t.jsx(n.td,{children:`20B pages x 8 B`}),t.jsx(n.td,{children:`about 160 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DNS lookups`}),t.jsx(n.td,{children:`23K fetches per second, about 90% cache hit`}),t.jsx(n.td,{children:`about 2K to 3K resolver queries per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent connections`}),t.jsx(n.td,{children:`23K per second x 1 s average fetch time`}),t.jsx(n.td,{children:`about 25K open connections, spread over many hosts`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~23K/s`,label:`pages fetched on average`},{value:`~5 Gbps`,label:`inbound bandwidth, compressed`},{value:`~1.2M/s`,label:`links extracted before dedup`},{value:`~10 bits`,label:`per URL for a 1% Bloom filter`},{value:`64-bit`,label:`SimHash, near-duplicate if 3 bits or fewer differ`},{value:`24 h`,label:`max robots.txt cache age (RFC 9309)`}]}),`
`,t.jsxs(n.p,{children:[`The striking number is `,t.jsx(n.strong,{children:`1.2M links per second`}),`: most are already known. Dedup has to be cheap and in-memory, or it becomes the bottleneck long before fetching does.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.p,{children:`The crawler is mostly internal and pipeline-driven. It exposes a control API for operators and consumers, and internal message formats between stages.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Add seeds or push known-changed URLs
POST /v1/seeds
{ "urls": ["https://example.com/", "https://news.example.org/"],
  "priority": 0.9,
  "source": "manual" }

# Per-host policy overrides (rate, budget, block)
PUT /v1/hosts/example.com/policy
{ "maxQps": 0.5, "maxConcurrent": 1, "dailyBudget": 50000, "renderJs": false, "blocked": false }

# Inspect a URL
GET /v1/urls?url=https%3A%2F%2Fexample.com%2Fa
200 OK
{ "urlId": "u_9c1e", "status": "FETCHED", "lastFetch": "2026-12-30T10:11:00Z",
  "httpStatus": 200, "contentHash": "sha256:4be1...", "simhash": "0x8f3a6c...",
  "nextFetch": "2027-01-02T00:00:00Z", "priority": 0.62 }

# Crawl stats per host
GET /v1/hosts/example.com/stats
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`// Internal: fetch task, frontier -> fetcher
{ "url": "https://example.com/a", "urlId": "u_9c1e", "host": "example.com",
  "etag": "\\"33a64df5\\"", "lastModified": "Tue, 29 Dec 2026 08:00:00 GMT",
  "depth": 4, "priority": 0.62, "attempt": 1 }

// Internal: fetch result, fetcher -> Kafka topic "fetched"
{ "urlId": "u_9c1e", "finalUrl": "https://example.com/a", "status": 200,
  "contentType": "text/html", "bytes": 98213, "fetchMs": 412,
  "blobRef": "s3://crawl/2026/12/30/part-00412.warc.gz#offset=1883421",
  "notModified": false }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Consumers do not call the crawler for pages. They read the `,t.jsx(n.strong,{children:`fetched`}),` and `,t.jsx(n.strong,{children:`parsed`}),` streams from Kafka or the stored WARC files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`etag`}),` and `,t.jsx(n.code,{children:`lastModified`}),` travel with the task so fetchers can send `,t.jsx(n.strong,{children:`conditional requests`}),` and get a cheap `,t.jsx(n.code,{children:`304 Not Modified`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  HOST ||--o{ URL : has
  URL ||--o{ FETCH : "fetched as"
  FETCH ||--o| CONTENT : stores
  URL ||--o{ LINK : "links out"
  HOST {
    string host
    string ip
    long dns_expires_at
    string robots_rules
    long robots_fetched_at
    float crawl_delay_s
    long next_allowed_at
    int daily_budget
  }
  URL {
    string url_id
    string normalized_url
    string host
    float priority
    string status
    long next_fetch_at
    float change_rate
    string etag
  }
  FETCH {
    string url_id
    long fetched_at
    int http_status
    int bytes
    string content_hash
  }
  CONTENT {
    string content_hash
    long simhash
    string blob_ref
    string canonical_url
  }
  LINK {
    string from_url_id
    string to_url_id
    string anchor_text
  }
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`URL database`}),t.jsx(n.td,{children:`Bigtable, HBase or Cassandra`}),t.jsxs(n.td,{children:[`reversed host plus path (`,t.jsx(n.code,{children:`com.example/a`}),`)`]}),t.jsx(n.td,{children:`Status, priority, next fetch time, change history; reversed host keeps a site contiguous`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Host table`}),t.jsx(n.td,{children:`Same store plus in-memory cache on the owning node`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`host`})}),t.jsx(n.td,{children:`robots rules, DNS, rate, budget, error counts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Frontier queues`}),t.jsx(n.td,{children:`Local disk-backed queues on each crawler node`}),t.jsx(n.td,{children:`host`}),t.jsx(n.td,{children:`Only URLs ready to be scheduled soon live here`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Seen-URL filter`}),t.jsx(n.td,{children:`Bloom filter in memory, sharded by host`}),t.jsx(n.td,{children:`hash of normalised URL`}),t.jsx(n.td,{children:`Fast "probably seen" check`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw pages`}),t.jsx(n.td,{children:`Object storage in WARC files`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`blob_ref`}),` (file plus offset)`]}),t.jsxs(n.td,{children:[`Append-only, compressed, see `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`object storage`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Content fingerprints`}),t.jsx(n.td,{children:`Key-value store plus SimHash tables`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`content_hash`}),`, permuted SimHash prefixes`]}),t.jsx(n.td,{children:`Exact and near-duplicate lookup`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Link graph`}),t.jsx(n.td,{children:`Columnar files or a graph store`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`from_url_id`})}),t.jsx(n.td,{children:`Feeds PageRank-style priority`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Event streams`}),t.jsx(n.td,{children:`Kafka`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`fetched`}),`, `,t.jsx(n.code,{children:`parsed`}),`, `,t.jsx(n.code,{children:`discovered`})]}),t.jsxs(n.td,{children:[`Decouple stages, see `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`})]})]})]})]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Input
    SEED["Seeds and sitemaps"]
    RECRAWL["Recrawl scheduler"]
  end
  subgraph Frontier ["URL frontier · per node"]
    PRI["Prioritiser"]
    FQ[["Front queues · by priority"]]
    BQ[["Back queues · one per host"]]
    HEAP["Ready heap · next allowed time"]
  end
  subgraph Fetch ["Fetch layer"]
    ROB[("robots.txt cache")]
    DNS[("DNS cache and resolver")]
    FET["Async fetchers"]
    REND["Headless render pool"]
  end
  subgraph Process ["Processing"]
    STORE[("WARC in object storage")]
    PARSE["Parser and link extractor"]
    CDUP["Content dedup · hash and SimHash"]
    UDUP["URL normaliser and seen filter"]
  end
  UDB[("URL database")]
  SEED --> PRI
  RECRAWL --> PRI
  PRI --> FQ --> BQ --> HEAP --> FET
  FET --> ROB
  FET --> DNS
  FET --> REND
  FET --> STORE
  FET -- "fetched event" --> PARSE
  PARSE --> CDUP
  PARSE -- "outlinks" --> UDUP
  UDUP -- "new URLs, own hosts" --> PRI
  UDUP -- "new URLs, other hosts" --> X["Other crawler nodes"]
  CDUP --> UDB
  UDUP --> UDB
  UDB --> RECRAWL
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`frontier`}),` is split into front queues (what matters most) and back queues (what is allowed now).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fetchers`}),` are asynchronous: one process holds thousands of concurrent connections with event-driven I/O, because the work is almost all waiting on the network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parsing`}),` runs as a separate stage after the fetched event, so a slow parser does not hold connections open.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`URL dedup`}),` filters outlinks before they reach the frontier; links for hosts owned by another node are sent to that node.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`URL database`}),` is the long-term memory: every known URL, its history and its next fetch time. The `,t.jsx(n.strong,{children:`recrawl scheduler`}),` reads it and feeds due URLs back in.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-the-url-frontier`,children:`Step 6: Deep dive: the URL frontier`}),`
`,t.jsxs(n.p,{children:[`The frontier must answer one question many thousands of times per second: `,t.jsx(n.strong,{children:`which URL should a free fetcher take next?`}),` Two goals conflict: crawl important pages first, and never hit one host too often. The classic answer is the `,t.jsx(n.strong,{children:`Mercator`}),` design with two layers of queues.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  IN["Incoming URLs"] --> P["Prioritiser · score 0 to 1"]
  P --> F1[["Front queue 1 · high"]]
  P --> F2[["Front queue 2 · medium"]]
  P --> F3[["Front queue 3 · low"]]
  F1 --> SEL["Biased selector"]
  F2 --> SEL
  F3 --> SEL
  SEL --> R["Router · host to back queue"]
  R --> B1[["Back queue · example.com"]]
  R --> B2[["Back queue · news.org"]]
  R --> B3[["Back queue · blog.io"]]
  B1 --> H["Min-heap · host, next allowed time"]
  B2 --> H
  B3 --> H
  H --> FT["Fetcher thread"]
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Front queues (priority).`}),` The prioritiser gives each URL a score from signals such as link-based importance (PageRank-like), site quality, depth from seeds, how long since last fetch, and predicted change rate. URLs go into one of K front queues by score band. A `,t.jsx(n.strong,{children:`biased selector`}),` pulls more often from high queues but never completely ignores low ones.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Back queues (politeness).`}),` There is `,t.jsx(n.strong,{children:`one back queue per host`}),` (or per IP, since many small sites share a server), and each back queue contains URLs of only one host. A `,t.jsx(n.strong,{children:`min-heap`}),` holds one entry per back queue: the earliest time that host may be contacted again.`]}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Fetching loop:`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`A fetcher pops the heap's top entry. If its time is in the future, it waits.`}),`
`,t.jsx(n.li,{children:`It takes the head URL from that host's back queue and fetches it.`}),`
`,t.jsxs(n.li,{children:[`It computes the host's next allowed time, typically `,t.jsx(n.code,{children:`now + max(crawl_delay, k x last_response_time)`}),` with k around 10. A slow server automatically gets fewer requests.`]}),`
`,t.jsx(n.li,{children:`It pushes the host back onto the heap with that time.`}),`
`,t.jsx(n.li,{children:`If a back queue empties, the router refills it from the front queues with URLs of a new host.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class PolitenessScheduler {
    private record Ready(String host, long nextAllowedMs) {}

    private final PriorityQueue<Ready> heap =
        new PriorityQueue<>(Comparator.comparingLong(Ready::nextAllowedMs));
    private final Map<String, Deque<String>> backQueues = new HashMap<>();
    private final FrontQueues front;   // biased selection over priority bands

    public PolitenessScheduler(FrontQueues front) { this.front = front; }

    /** Returns the next URL that is allowed to be fetched now, or null if none is ready. */
    public synchronized String next(long nowMs) {
        Ready top = heap.peek();
        if (top == null || top.nextAllowedMs() > nowMs) return null;
        heap.poll();
        Deque<String> q = backQueues.get(top.host());
        String url = q.pollFirst();
        if (q.isEmpty()) refill(top.host());
        return url;
    }

    /** Called after a fetch finishes, so the delay adapts to how fast the host answered. */
    public synchronized void done(String host, long nowMs, long responseMs, long crawlDelayMs) {
        long gap = Math.max(crawlDelayMs, 10 * responseMs);
        if (backQueues.containsKey(host)) heap.add(new Ready(host, nowMs + gap));
    }

    private void refill(String emptiedHost) {
        backQueues.remove(emptiedHost);
        String url;
        while ((url = front.take()) != null) {
            String host = Urls.host(url);
            Deque<String> q = backQueues.get(host);
            if (q != null) { q.addLast(url); continue; }      // host already active, append
            Deque<String> fresh = new ArrayDeque<>();
            fresh.add(url);
            backQueues.put(host, fresh);
            heap.add(new Ready(host, 0));
            return;
        }
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`The number of back queues is about `,t.jsx(n.strong,{children:`3 times the number of fetcher threads`}),`, so there is always some host ready. Only the "next few hours" of URLs live in the frontier; the rest wait in the URL database. Frontier queues are disk-backed with an in-memory head and tail, because tens of millions of URLs per node will not fit in RAM.`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-robotstxt-and-dns`,children:`Step 7: Deep dive: robots.txt and DNS`}),`
`,t.jsx(n.h3,{id:`robotstxt`,children:`robots.txt`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Before the first fetch to a host, fetch `,t.jsx(n.code,{children:`/robots.txt`}),` and cache the parsed rules in the host table. The Robots Exclusion Protocol is standardised as `,t.jsx(n.strong,{children:`RFC 9309`}),` (2022).`]}),`
`,t.jsxs(n.li,{children:[`Matching rules: find the group for our user agent (or `,t.jsx(n.code,{children:`*`}),`), then apply the `,t.jsx(n.strong,{children:`longest matching`}),` `,t.jsx(n.code,{children:`Allow`}),` or `,t.jsx(n.code,{children:`Disallow`}),` path rule; wildcards `,t.jsx(n.code,{children:`*`}),` and `,t.jsx(n.code,{children:`$`}),` are supported.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching`}),`: RFC 9309 says crawlers should not use a cached copy for more than 24 hours, unless the file is unreachable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Errors`}),`: if robots.txt returns a 4xx (for example 404), the crawler may crawl everything. If it is `,t.jsx(n.strong,{children:`unreachable or returns a 5xx`}),`, treat the whole site as `,t.jsx(n.strong,{children:`disallowed`}),` until it can be fetched. Parsers should handle at least 500 KiB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`Crawl-delay`}),` is not part of the RFC but is widely used; honour it as a minimum gap between requests. `,t.jsx(n.code,{children:`Sitemap:`}),` lines are a useful source of URLs.`]}),`
`,t.jsxs(n.li,{children:[`Also respect page-level opt-outs: the `,t.jsx(n.code,{children:`robots`}),` meta tag and the `,t.jsx(n.code,{children:`X-Robots-Tag`}),` header (`,t.jsx(n.code,{children:`noindex`}),`, `,t.jsx(n.code,{children:`nofollow`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`dns`,children:`DNS`}),`
`,t.jsx(n.p,{children:`DNS is easy to forget and a classic bottleneck: a system resolver is often synchronous and slow, and 23K fetches per second would mean thousands of lookups per second.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run a `,t.jsx(n.strong,{children:`local caching resolver`}),` (for example Unbound) on every crawler node, plus an `,t.jsx(n.strong,{children:`in-process cache`}),` keyed by host that respects TTLs (see `,t.jsx(n.a,{href:`#/traffic-edge/dns`,children:`DNS`}),` and `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`caching`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Use an `,t.jsx(n.strong,{children:`asynchronous resolver`}),` so a slow lookup does not block a fetcher thread.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefetch`}),`: when a host enters a back queue, resolve it before its turn comes.`]}),`
`,t.jsxs(n.li,{children:[`Since many hosts share an IP, also apply politeness `,t.jsx(n.strong,{children:`per IP`}),`, not only per hostname.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-fetch-parse-and-store-a-page`,children:`Step 8: Fetch, parse and store a page`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant F as Frontier
  participant T as Fetcher
  participant R as robots cache
  participant D as DNS cache
  participant S as Web server
  participant O as Object storage
  participant K as Kafka
  participant P as Parser
  F->>T: next URL example.com/a
  T->>R: allowed for example.com/a?
  R-->>T: allow, crawl-delay 2s
  T->>D: resolve example.com
  D-->>T: 93.184.215.14 (cached)
  T->>S: GET /a with If-None-Match
  alt changed
    S-->>T: 200 OK, gzip HTML
    T->>O: append to WARC file
    T->>K: fetched event with blob ref
  else unchanged
    S-->>T: 304 Not Modified
    T->>K: fetched event, notModified
  end
  T->>F: done, response 410 ms
  K->>P: consume fetched event
  P->>P: parse HTML, extract links
  P->>K: parsed doc and outlinks
`})}),`
`,t.jsx(c,{title:`One URL through the crawler, from frontier to new links`,height:420,nodes:[{id:`fr`,label:`Frontier`,sub:`back queue + heap`,x:9,y:50,kind:`queue`},{id:`fe`,label:`Fetcher`,sub:`async I/O`,x:32,y:50,kind:`worker`},{id:`rob`,label:`robots + DNS`,sub:`host cache`,x:32,y:12,kind:`cache`},{id:`web`,label:`example.com`,sub:`web server`,x:58,y:12,kind:`external`},{id:`obj`,label:`WARC store`,sub:`object storage`,x:58,y:88,kind:`db`},{id:`pa`,label:`Parser`,sub:`link extractor`,x:62,y:50,kind:`service`},{id:`dd`,label:`Dedup`,sub:`normalise + Bloom`,x:88,y:50,kind:`cache`},{id:`udb`,label:`URL database`,sub:`Bigtable`,x:88,y:88,kind:`db`}],steps:[{from:`fr`,to:`fe`,label:`pop example.com, next allowed now`,detail:`The heap top is example.com, whose next allowed time has passed. The fetcher takes the head of its back queue: https://example.com/a.`},{from:`fe`,to:`rob`,label:`check robots, resolve host`,detail:`Rules are cached for under 24 hours and /a is allowed. The IP comes from the in-process DNS cache, so no network lookup is needed.`},{from:`fe`,to:`web`,label:`GET /a If-None-Match: "33a64df5"`,detail:`A conditional request with the stored ETag. Accept-Encoding gzip, a 10 s timeout and a 10 MB size cap protect the fetcher.`},{from:`web`,to:`fe`,label:`200 OK text/html 98 KB`,tone:`ok`,detail:`The page changed since last time. Response time was 410 ms, so the next request to this host is scheduled about 4 s later.`},{from:`fe`,to:`obj`,label:`append WARC record`,detail:`Raw bytes plus headers are appended to a large compressed WARC file. Only a pointer (file and offset) travels further.`},{from:`fe`,to:`pa`,label:`fetched event via Kafka`,detail:`Parsing is decoupled. The fetcher returns to the frontier immediately and the parser picks up the event.`},{from:`pa`,to:`pa`,label:`SHA-256 + SimHash, extract 61 links`,detail:`The content hash is new and the SimHash is more than 3 bits from every known page, so this is not a duplicate. Links are resolved to absolute URLs.`},{from:`pa`,to:`dd`,label:`normalise 61 links, Bloom check`,detail:`52 links were already seen. 9 are new: 7 belong to hosts this node owns, 2 are sent to the nodes that own those hosts.`},{from:`dd`,to:`udb`,label:`insert 9 new URLs, update /a`,tone:`ok`,detail:`The URL database records new URLs with an initial priority and updates /a with its new hash, ETag and next fetch time. New URLs then flow to the prioritiser.`}]}),`
`,t.jsx(n.h3,{id:`fetchers`,children:`Fetchers`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Async I/O`}),` (Netty, asyncio, Go goroutines): each node keeps thousands of connections in flight.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hard limits`}),`: connect timeout, total timeout, max body size, max redirects (about 5), allowed content types. Stream to disk and abort early on limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conditional GET`}),` with `,t.jsx(n.code,{children:`If-None-Match`}),` and `,t.jsx(n.code,{children:`If-Modified-Since`}),`; a 304 costs almost nothing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compression`}),` (gzip, brotli) and `,t.jsx(n.strong,{children:`HTTP/2`}),` where supported to reuse one connection for many requests to the same host.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Honest user agent`}),` with a URL explaining the bot, and verifiable source IPs (reverse DNS), so site owners can identify and contact you.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Status handling`}),`: 429 and 503 mean slow down (back off the host and honour `,t.jsx(n.code,{children:`Retry-After`}),`); repeated 5xx lowers the host's rate; 404 and 410 mark the URL gone after confirmation.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`parsing-and-rendering`,children:`Parsing and rendering`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Parse HTML with a tolerant parser; extract links from `,t.jsx(n.code,{children:`a`}),`, `,t.jsx(n.code,{children:`link`}),`, `,t.jsx(n.code,{children:`area`}),`, frames, redirects and sitemaps.`]}),`
`,t.jsx(n.li,{children:`Resolve relative URLs against the base URL; respect the canonical link tag as a hint for dedup.`}),`
`,t.jsx(n.li,{children:`Extract text, title, language and metadata for downstream consumers.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`JavaScript rendering`}),` with headless Chromium is 10 to 100 times more expensive than a plain fetch. Render only when a cheap check shows the HTML is an empty application shell and the host is important. Keep a separate render pool with its own queue.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-url-normalisation-and-the-seen-url-filter`,children:`Step 9: Deep dive: URL normalisation and the seen-URL filter`}),`
`,t.jsx(n.p,{children:`The same page has many spellings. Without normalisation, the crawler would fetch it many times.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode, quote, unquote

TRACKING = {"utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"}

def normalise(url: str) -> str:
    s = urlsplit(url.strip())
    scheme = s.scheme.lower()
    host = (s.hostname or "").lower().rstrip(".")
    host = host.encode("idna").decode("ascii")          # internationalised names to punycode
    port = s.port
    if (scheme == "http" and port == 80) or (scheme == "https" and port == 443):
        port = None
    netloc = host if port is None else f"{host}:{port}"
    path = quote(unquote(s.path or "/"), safe="/:@!$&'()*+,;=-._~")
    path = _remove_dot_segments(path)
    query = [(k, v) for k, v in parse_qsl(s.query, keep_blank_values=True)
             if k.lower() not in TRACKING and not k.lower().startswith("sessionid")]
    query.sort()
    return urlunsplit((scheme, netloc, path, urlencode(query), ""))   # fragment dropped
`})}),`
`,t.jsxs(n.p,{children:[`Rules applied: lowercase scheme and host, remove default ports, decode and re-encode percent escapes consistently, resolve `,t.jsx(n.code,{children:`.`}),` and `,t.jsx(n.code,{children:`..`}),`, drop the `,t.jsx(n.code,{children:`#fragment`}),`, sort query parameters, strip known tracking and session parameters. Site-specific rules (learned from duplicate content later) can be added per host.`]}),`
`,t.jsx(n.h3,{id:`bloom-filter-for-seen-before`,children:`Bloom filter for "seen before"`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`1.2M link checks per second against 50B known URLs cannot hit a database each time. A `,t.jsx(n.strong,{children:`Bloom filter`}),` answers "definitely new" or "probably seen" from memory.`]}),`
`,t.jsx(n.li,{children:`With about 10 bits per URL and 7 hash functions, the false-positive rate is about 1%. A false positive means we skip a genuinely new URL, which is acceptable for a crawler; a false negative never happens.`}),`
`,t.jsxs(n.li,{children:[`Each node keeps the filter for `,t.jsx(n.strong,{children:`its own hosts only`}),`, so it shrinks to 60 GB divided by the node count.`]}),`
`,t.jsxs(n.li,{children:[`Bloom filters cannot delete. Rebuild periodically from the URL database, or use a `,t.jsx(n.strong,{children:`counting`}),` or `,t.jsx(n.strong,{children:`cuckoo filter`}),` if removal is needed.`]}),`
`,t.jsx(n.li,{children:`A "probably seen" answer can optionally be confirmed against the URL database for high-priority links, to recover the 1% that matter.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-content-dedup-with-hashes-and-simhash`,children:`Step 10: Deep dive: content dedup with hashes and SimHash`}),`
`,t.jsx(n.p,{children:`A large share of the web is duplicate or near-duplicate content: mirrors, printer versions, the same article with different ads and dates.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exact duplicates`}),`: hash the normalised body (SHA-256 or a fast 128-bit hash) and look it up. If seen, record the URL as an alias of the existing document and do not reparse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Near duplicates`}),`: use `,t.jsx(n.strong,{children:`SimHash`}),` (Charikar). Pages that differ only in ads or timestamps produce fingerprints that differ in very few bits.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import hashlib

def simhash(tokens: list[str], bits: int = 64) -> int:
    v = [0] * bits
    for shingle, weight in weighted_shingles(tokens):    # e.g. 3-word shingles, tf weights
        h = int.from_bytes(hashlib.blake2b(shingle.encode(), digest_size=8).digest(), "big")
        for i in range(bits):
            v[i] += weight if (h >> i) & 1 else -weight
    fp = 0
    for i in range(bits):
        if v[i] > 0:
            fp |= 1 << i
    return fp

def near_duplicate(a: int, b: int, k: int = 3) -> bool:
    return bin(a ^ b).count("1") <= k
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Finding`}),` a fingerprint within 3 bits among billions: split the 64 bits into blocks and keep several tables, each sorted by a different permutation of the blocks. Any match within 3 bits must agree exactly on at least one block combination, so each table lookup is an exact prefix match on a small range. This is the method from Google's 2007 paper by Manku, Jain and Das Sarma, which used 64-bit fingerprints and k equal to 3 for billions of pages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MinHash with LSH`}),` is the main alternative; it estimates Jaccard similarity of shingle sets and is common in data-set dedup pipelines.`]}),`
`,t.jsx(n.li,{children:`Duplicates are still useful signals: the cluster of URLs for one document helps choose a canonical URL and lowers the crawl priority of the copies.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-url-lifecycle`,children:`Step 11: URL lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Discovered
  Discovered --> Filtered: robots disallow or trap rule
  Discovered --> Queued: passes dedup, priority assigned
  Queued --> Fetching: host allowed now
  Fetching --> Fetched: 200 OK
  Fetching --> NotModified: 304
  Fetching --> Redirected: 301 or 302
  Fetching --> Failed: timeout or 5xx
  Failed --> Queued: retry with host backoff
  Failed --> Dead: too many failures
  Fetched --> Duplicate: same hash or SimHash
  Fetched --> Indexed: parsed and stored
  NotModified --> Scheduled
  Indexed --> Scheduled: next fetch from change rate
  Duplicate --> Scheduled: low priority recrawl
  Redirected --> Discovered: target URL
  Scheduled --> Queued: next fetch time reached
  Filtered --> [*]
  Dead --> [*]
`})}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-recrawl-scheduling`,children:`Step 12: Deep dive: recrawl scheduling`}),`
`,t.jsx(n.p,{children:`A crawl is never finished. Pages change, appear and disappear, and the crawler has a fixed budget of fetches.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Estimate change rate per URL`}),` from history: each fetch records whether the content hash changed. Model changes as a Poisson process and estimate the rate from the observed changes over time (Cho and Garcia-Molina studied this).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adaptive interval`}),`: if the page changed since last fetch, shorten the interval (for example halve it); if not, lengthen it (for example by 1.5x), within bounds such as 1 hour to 60 days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weight by importance`}),`: freshness of the home page of a major news site matters far more than of a 2009 forum thread. Priority combines change rate and importance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not chase pages that change too fast`}),`: a page whose content changes every minute (a ticker) cannot be kept fresh; crawling it constantly wastes budget. Optimal policies spend more on pages that change at a rate you can actually keep up with.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`External change signals`}),`: sitemaps with `,t.jsx(n.code,{children:`lastmod`}),`, RSS and Atom feeds, and push protocols such as IndexNow let sites announce changes instead of waiting to be polled.`]}),`
`,t.jsxs(n.li,{children:[`The recrawl scheduler is effectively a `,t.jsx(n.a,{href:`#/hld-case-studies/job-scheduler`,children:`job scheduler`}),`: `,t.jsx(n.code,{children:`next_fetch_at`}),` is a time index scanned in buckets, feeding due URLs into the frontier.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-deep-dive-crawler-traps-and-quality-controls`,children:`Step 13: Deep dive: crawler traps and quality controls`}),`
`,t.jsx(n.p,{children:`Some URL spaces are infinite. A naive crawler will spend its whole budget on one site.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Trap`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Defence`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Calendars`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`/calendar?month=2087-04`}),` forever`]}),t.jsx(n.td,{children:`Max pages per host per day, detect monotonically changing parameters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Session ids in URLs`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`/page;jsessionid=A1B2...`})}),t.jsx(n.td,{children:`Strip known session parameters during normalisation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repeating path segments`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`/a/b/a/b/a/b/...`}),` from relative-link bugs`]}),t.jsx(n.td,{children:`Limit path depth and repeated segments, max URL length (about 2 KB)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Faceted navigation`}),t.jsx(n.td,{children:`Every combination of filters and sort orders`}),t.jsx(n.td,{children:`Cap distinct query-parameter combinations per path, learn ignorable params from duplicates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Soft 404s`}),t.jsx(n.td,{children:`Every unknown URL returns 200 with "not found"`}),t.jsx(n.td,{children:`Probe a random URL per host; compare SimHash to known 404 page`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Link farms and spam`}),t.jsx(n.td,{children:`Millions of generated hosts`}),t.jsx(n.td,{children:`Host quality score, cap new hosts per domain, lower priority for low-quality link sources`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Huge or endless responses`}),t.jsx(n.td,{children:`Streams, multi-GB files`}),t.jsx(n.td,{children:`Size cap, total timeout, content-type filter`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The general principle is a `,t.jsx(n.strong,{children:`per-host budget`}),` tied to the host's importance. Even an undetected trap can only consume a bounded share of crawl capacity.`]}),`
`,t.jsx(n.h2,{id:`storage-and-partitioning-by-host`,children:`Storage and partitioning by host`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  L["Extracted link · news.org/x"] --> H["hash of host · news.org"]
  H --> RING["Consistent hash ring"]
  RING --> N1["Crawler node 1 · hosts A to F"]
  RING --> N2["Crawler node 2 · hosts G to P"]
  RING --> N3["Crawler node 3 · hosts Q to Z"]
  N2 -- "batched URL exchange" --> N1
  N3 -- "batched URL exchange" --> N2
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition by host, not by URL.`}),` Each crawler node owns a set of hosts via `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hashing`}),` of the host name (or registered domain). Everything about a host lives on one node: its back queue, politeness timer, robots rules, DNS entry, Bloom filter slice and budget. Politeness becomes a local decision with no distributed locking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`URL exchange`}),`: when a parser finds a link to a host owned by another node, it batches it and sends it to that node (directly or through a Kafka topic keyed by host). Most links are same-host, so cross-node traffic is a fraction of the total.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot hosts`}),`: a huge site (a big wiki or a platform with millions of subdomains) can overload one node. Partition by registered domain for politeness but allow subdomains or path ranges of very large sites to spread, with a shared rate limit coordinated through the owner. See `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`hotspot keys`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`URL database`}),` keyed by reversed host (`,t.jsx(n.code,{children:`org.news/x`}),`) keeps a site's URLs contiguous, so per-host scans and recrawl lookups are range reads (see `,t.jsx(n.a,{href:`#/data-storage/partitioning`,children:`partitioning`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Raw content`}),` goes to object storage in WARC files of about 1 GB, written sequentially and never updated. Downstream batch jobs read them in bulk.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling`,children:`Scaling`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fetchers are network-bound`}),`: scale by adding nodes and raising concurrency per node. Spread nodes across regions so hosts are fetched from nearby, which also reduces latency and therefore improves politeness-limited throughput.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput is politeness-limited per host`}),`, so total throughput comes from `,t.jsx(n.strong,{children:`breadth`}),`: millions of hosts in parallel, each slowly. Enough back queues per fetcher thread keeps every thread busy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parsing and rendering`}),` scale independently behind Kafka; rendering gets its own expensive pool with strict admission.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedup`}),` is memory-bound: shard the Bloom filter and SimHash tables by host or fingerprint prefix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backpressure`}),`: if parsers or storage fall behind, the frontier slows fetch dispatch instead of buffering unboundedly (see `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`backpressure`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpointing`}),`: frontier queues are disk-backed and periodically checkpointed; a node restart loses at most a few minutes of in-flight URLs, which are recovered from the URL database.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Crawler node dies`}),t.jsx(n.td,{children:`Its hosts stop being crawled`}),t.jsx(n.td,{children:`Hosts reassigned on the hash ring, frontier rebuilt from URL database and checkpoints`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Host overloaded or angry`}),t.jsx(n.td,{children:`429s, 503s, abuse reports, IP blocks`}),t.jsxs(n.td,{children:[`Adaptive delay from response time, honour `,t.jsx(n.code,{children:`Retry-After`}),`, per-host error backoff, contact URL in user agent`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`robots.txt unreachable`}),t.jsx(n.td,{children:`Risk of crawling a site that forbids it`}),t.jsx(n.td,{children:`Treat as disallow until fetched, keep last good copy only for short outages`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DNS resolver slow or down`}),t.jsx(n.td,{children:`Fetchers stall`}),t.jsx(n.td,{children:`Local caching resolver, async lookups, prefetch, serve stale on resolver failure`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Crawler trap`}),t.jsx(n.td,{children:`Budget wasted on one site`}),t.jsx(n.td,{children:`Per-host budget, depth and URL length limits, parameter learning`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parser crash on malformed HTML`}),t.jsx(n.td,{children:`Lost pages, crash loops`}),t.jsx(n.td,{children:`Sandboxed parsers, per-document time and memory limits, poison-message DLQ`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Duplicate content flood`}),t.jsx(n.td,{children:`Storage and index waste`}),t.jsx(n.td,{children:`Exact hash plus SimHash, canonical clustering, lower priority for copies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bloom filter false positives`}),t.jsx(n.td,{children:`Some new URLs never crawled`}),t.jsx(n.td,{children:`Keep rate about 1%, confirm high-priority links in URL database, periodic rebuild`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Object storage slowdown`}),t.jsx(n.td,{children:`Fetch results back up`}),t.jsx(n.td,{children:`Local disk buffer, backpressure to frontier`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Frontier`}),t.jsx(n.td,{children:`Front queues for priority, back queues per host for politeness`}),t.jsx(n.td,{children:`One global priority queue cannot enforce per-host delays without stalling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Partitioning`}),t.jsx(n.td,{children:`By host or registered domain`}),t.jsx(n.td,{children:`By URL hash scatters a host across nodes and makes politeness a distributed lock`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`URL dedup`}),t.jsx(n.td,{children:`Normalisation plus in-memory Bloom filter`}),t.jsx(n.td,{children:`DB lookup per link cannot sustain about 1M checks per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Content dedup`}),t.jsx(n.td,{children:`Exact hash plus SimHash`}),t.jsx(n.td,{children:`Only exact hashes miss pages that differ by an ad or a date`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rendering`}),t.jsx(n.td,{children:`Selective headless rendering`}),t.jsx(n.td,{children:`Rendering everything multiplies cost 10 to 100 times`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recrawl`}),t.jsx(n.td,{children:`Adaptive per-URL interval weighted by importance`}),t.jsx(n.td,{children:`Fixed interval wastes budget on static pages and misses fast-changing ones`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`WARC files in object storage`}),t.jsx(n.td,{children:`Storing each page as a DB row is costly at hundreds of TB per day`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Politeness is enforced locally per host, with delays that adapt to server speed`,`Priority and freshness are explicit, so the crawl budget goes to pages that matter`,`Cheap in-memory dedup keeps the frontier free of known URLs and duplicate content`,`Host-based partitioning scales horizontally with little coordination`,`Stages are decoupled by queues, so fetching, parsing and rendering scale independently`],cons:[`Bloom filter false positives silently skip a small share of new URLs`,`Very large hosts strain the one-node-per-host model and need special handling`,`Change-rate estimates are noisy, so freshness is always approximate`,`JavaScript-heavy sites need expensive rendering or are crawled incompletely`,`Traps and spam require constant tuning of heuristics and budgets`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mercator`}),` (Heydon and Najork, Compaq, 1999) introduced the front-queue and back-queue frontier design that most textbook crawlers follow.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Googlebot`}),` crawls with an evergreen Chromium-based renderer for JavaScript pages, adapts its crawl rate to server responses, and supports HTTP/2 crawling. Google published the SimHash near-duplicate method for web crawling in 2007.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Common Crawl`}),` publishes regular open crawls of billions of pages as WARC, WAT and WET files on public cloud storage, using a crawler based on Apache Nutch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Internet Archive`}),` uses `,t.jsx(n.strong,{children:`Heritrix`}),` for archival crawling and the WARC format, which is an ISO standard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Nutch`}),` and `,t.jsx(n.strong,{children:`StormCrawler`}),` are open-source crawlers; Nutch was the project from which Hadoop originally grew.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IRLbot`}),` (Texas A&M) described crawling over 6 billion pages from a single server, with disk-based URL dedup and budget controls for spam hosts.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RFC 9309`}),` (2022) finally standardised the Robots Exclusion Protocol, after almost 30 years as an informal convention, including caching rules and error handling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI crawlers and opt-outs`}),`: many sites now block AI training crawlers such as GPTBot and CCBot in robots.txt, and Google introduced the `,t.jsx(n.code,{children:`Google-Extended`}),` token to opt out of AI training use separately from search.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network-level controls`}),`: CDNs such as Cloudflare now offer one-click blocking of AI crawlers, and in 2025 Cloudflare began blocking AI crawlers by default for new domains and piloted pay-per-crawl.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IndexNow`}),` (Microsoft Bing and Yandex, 2021) lets sites push changed URLs to search engines instead of waiting for recrawl, which reduces wasted fetches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data-set crawling`}),` for language models has made large-scale dedup (MinHash LSH, exact substring dedup) and quality filtering a standard part of crawl pipelines.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`librarian collecting every pamphlet in a huge city`}),`. The librarian keeps a to-do list of addresses, sorted by how important each place seems (front queues). But each shop only tolerates one visit every few minutes, so there is also a card per shop saying when it can next be visited (back queues and heap). At the door of each shop is a sign saying which rooms are private (robots.txt). The librarian keeps a phone book handy instead of calling directory enquiries every time (DNS cache), crosses out addresses already visited even if spelled differently (normalisation and Bloom filter), and throws away pamphlets identical to ones already filed, even if the date is different (SimHash). Important shops that change their pamphlets often get revisited more (recrawl scheduling), and a shop with an endless corridor of identical rooms is left after a fixed number of rooms (trap budget). With many librarians, each one gets their own streets (partitioning by host).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How do you design the URL frontier to balance priority and politeness?`,children:t.jsxs(n.p,{children:[`Use two layers. `,t.jsx(n.strong,{children:`Front queues`}),` hold URLs by priority band, filled by a prioritiser that scores importance, freshness need and depth. A biased selector drains high-priority queues more often without starving low ones. `,t.jsx(n.strong,{children:`Back queues`}),` are one per host and contain only that host's URLs. A `,t.jsx(n.strong,{children:`min-heap`}),` keyed by each host's next allowed fetch time decides which host a fetcher serves next. After each fetch, the host's next time is set to the maximum of its crawl delay and about 10 times the last response time, then pushed back on the heap. When a back queue empties, it is refilled from the front queues with a new host. Keep about three back queues per fetcher thread so fetchers never idle.`]})}),`
`,t.jsx(s,{q:`How does the crawler stay polite to websites?`,children:t.jsxs(n.p,{children:[`Honour `,t.jsx(n.strong,{children:`robots.txt`}),` (RFC 9309): cache rules for up to 24 hours, treat a 5xx or unreachable robots.txt as disallow-all, apply longest-match allow and disallow rules, and respect `,t.jsx(n.code,{children:`Crawl-delay`}),` if present. Limit each host (and each IP, since many hosts share servers) to one connection and an adaptive gap between requests based on response time. Back off on 429 and 503 and honour `,t.jsx(n.code,{children:`Retry-After`}),`. Use conditional GETs so unchanged pages cost little. Identify with a clear user agent and contact URL, and offer per-host overrides so site owners can ask for less traffic.`]})}),`
`,t.jsx(s,{q:`Why partition the crawl by host rather than by URL?`,children:t.jsx(n.p,{children:`Politeness, robots rules, DNS entries and per-host budgets are all per host. If one host's URLs were spread across many nodes, they would need a distributed rate limiter and shared caches to avoid hammering the site. Partitioning by host (consistent hashing of the host or registered domain) makes all of that local to one node, with no coordination. The cost is cross-node URL exchange for links to other hosts, which is batched, and special handling for a few very large hosts that one node cannot serve alone.`})}),`
`,t.jsx(s,{q:`How do you avoid crawling the same URL twice?`,children:t.jsxs(n.p,{children:[`First `,t.jsx(n.strong,{children:`normalise`}),` every URL: lowercase scheme and host, remove default ports, consistent percent-encoding, resolve dot segments, drop fragments, sort query parameters and strip tracking and session parameters. Then check a `,t.jsx(n.strong,{children:`Bloom filter`}),` of seen URLs held in memory on the node that owns the host. With about 10 bits per URL the false-positive rate is about 1%, which only means a few new URLs are skipped; there are no false negatives. The URL database is the source of truth and the filter is rebuilt from it periodically. Canonical link hints and duplicate-content clustering catch remaining aliases.`]})}),`
`,t.jsx(s,{q:`How do you detect near-duplicate pages?`,children:t.jsxs(n.p,{children:[`Exact duplicates are caught by hashing the normalised content. For near duplicates, compute a 64-bit `,t.jsx(n.strong,{children:`SimHash`}),` from weighted shingles of the text: each shingle's hash votes on each bit, and the sign of the sum gives the bit. Similar documents produce fingerprints that differ in few bits; a Hamming distance of 3 or less is a common threshold. To search billions of fingerprints quickly, keep several tables sorted by permuted blocks of the fingerprint so that any near match agrees exactly on one prefix. MinHash with LSH, estimating Jaccard similarity, is a common alternative.`]})}),`
`,t.jsx(s,{q:`How do you decide when to recrawl a page?`,children:t.jsxs(n.p,{children:[`Track per URL whether the content changed at each fetch and estimate a change rate, often with a Poisson model. Adapt the interval: shorten after a change, lengthen after no change, within bounds. Weight by importance so major pages are refreshed in hours and the long tail in weeks. Do not over-invest in pages that change faster than you can follow. Use cheap conditional GETs, and take external signals such as sitemap `,t.jsx(n.code,{children:`lastmod`}),`, feeds and IndexNow pings. The recrawl scheduler stores `,t.jsx(n.code,{children:`next_fetch_at`}),` in a time-bucketed index and feeds due URLs to the frontier, like a job scheduler.`]})}),`
`,t.jsx(s,{q:`What are crawler traps and how do you defend against them?`,children:t.jsxs(n.p,{children:[`Traps are URL spaces that never end: calendars with infinite next-month links, session ids appended to every URL, relative-link bugs that repeat path segments, faceted search with endless parameter combinations, and soft 404 pages that return 200 for any path. Defences are a `,t.jsx(n.strong,{children:`per-host page budget`}),` tied to host importance, limits on URL length, path depth and repeated segments, stripping session and tracking parameters, learning which query parameters do not change content (by observing duplicates), and soft-404 detection by fetching a random URL per host and comparing fingerprints.`]})}),`
`,t.jsx(s,{q:`Why is DNS a bottleneck and how do you fix it?`,children:t.jsx(n.p,{children:`Every fetch needs an IP. At over 20K fetches per second, a standard synchronous resolver adds tens to hundreds of milliseconds per lookup and blocks threads, and upstream resolvers may rate limit you. Run a local caching resolver on each node, add an in-process cache keyed by host with TTL, use asynchronous lookups, and prefetch DNS when a host enters its back queue. Since hosts are partitioned per node, each node's cache only covers its own hosts, which keeps hit rates high.`})}),`
`,t.jsx(s,{q:`How would you handle JavaScript-heavy sites?`,children:t.jsxs(n.p,{children:[`Rendering with headless Chromium is 10 to 100 times more expensive than a plain fetch, so do it selectively. Fetch the HTML first and detect pages that are application shells with little text and few links. For important hosts, send those to a separate `,t.jsx(n.strong,{children:`render queue`}),` and pool with its own budget. Cache and block heavy subresources (images, video, ads) during rendering, apply timeouts, and reuse browser instances. Extract links and text from the rendered DOM and feed them into the normal pipeline. Many sites also offer server-side rendering or sitemaps, which avoids rendering entirely.`]})}),`
`,t.jsx(s,{q:`How do you store the crawled content?`,children:t.jsxs(n.p,{children:[`Append raw responses with headers to large compressed `,t.jsx(n.strong,{children:`WARC`}),` files (about 1 GB each) in object storage, written sequentially by fetchers. The URL database stores only a pointer (file and offset), status, hashes and scheduling data, keyed by reversed host so a site is contiguous. Parsed text and link graphs are written as columnar files for batch jobs such as indexing and ranking. This separates cheap, immutable bulk storage from the small, mutable metadata that the crawler updates constantly.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Web crawler = `,t.jsx(n.strong,{children:`a prioritised, polite frontier fed by aggressive dedup`}),`. In interviews: split the frontier into priority front queues and per-host back queues with a next-allowed-time heap, honour robots.txt and adapt delays to server speed, cache DNS locally and asynchronously, fetch with async I/O and conditional GETs, normalise URLs and check a Bloom filter before queueing, catch duplicate content with hashes and SimHash, recrawl adaptively by change rate and importance, bound every host with a budget to defeat traps, and partition everything by host so politeness stays local.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};