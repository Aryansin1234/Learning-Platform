import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Latency, Throughput & Availability`,summary:`How fast one request is, how many you can serve, and how often you are up: the three numbers every design is judged on.`,level:`Core`,tags:[`latency`,`throughput`,`percentiles`,`p99`,`Little's law`,`SLA`,`SLO`,`nines`],order:7};function r(e){let n={code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Latency`}),` is how long one request takes, `,t.jsx(n.strong,{children:`throughput`}),` is how many requests you finish per second, and `,t.jsx(n.strong,{children:`availability`}),` is the fraction of time the system works. Measure latency in percentiles (p50, p99), not averages. Throughput rises with load until a knee, after which latency explodes. Availability is counted in nines, and every dependency in series lowers it.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: the time between sending a request and receiving the response. Usually in milliseconds. `,t.jsx(n.strong,{children:`Response time`}),` as the user sees it includes network, queueing and processing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: completed work per unit of time: requests per second (RPS or QPS), messages per second, MB/s.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bandwidth`}),`: the maximum data rate of a link (for example 10 Gbit/s). Throughput is what you actually get through it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: the share of time (or of requests) the system serves correctly. `,t.jsx(n.code,{children:`availability = uptime / (uptime + downtime)`}),`, or `,t.jsx(n.code,{children:`successful requests / valid requests`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Latency is per request; throughput is per second; availability is over time
flowchart LR
  subgraph One["One request"]
    L["Latency: 120 ms from send to last byte"]
  end
  subgraph Second["One second"]
    T["Throughput: 4,000 requests completed"]
  end
  subgraph Month["One month"]
    A["Availability: 99.95% good minutes"]
  end
  One --> Second --> Month
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Users feel latency directly. Small delays on a checkout or search page are known to reduce engagement and sales.`}),`
`,t.jsx(n.li,{children:`Throughput decides how many machines you need and what it costs.`}),`
`,t.jsxs(n.li,{children:[`Availability is usually written into contracts (`,t.jsx(n.strong,{children:`SLAs`}),`) with money back when you miss it.`]}),`
`,t.jsx(n.li,{children:`The three pull against each other: batching raises throughput but adds latency; replication raises availability but adds write latency.`}),`
`]}),`
`,t.jsx(n.h2,{id:`latency-in-depth`,children:`Latency in depth`}),`
`,t.jsx(n.h3,{id:`percentiles-and-tail-latency`,children:`Percentiles and tail latency`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`average`}),` hides the slow requests. Sort all request times and read off percentiles:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`p50 (median)`}),`: half of requests are faster than this. The typical experience.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`p95 / p99`}),`: 95% or 99% of requests are faster. The `,t.jsx(n.strong,{children:`tail`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`p99.9`}),`: what your heaviest users and largest pages hit.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Example value`}),t.jsx(n.th,{children:`What it tells you`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mean`}),t.jsx(n.td,{children:`80 ms`}),t.jsx(n.td,{children:`Skewed by outliers; rarely useful alone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`p50`}),t.jsx(n.td,{children:`45 ms`}),t.jsx(n.td,{children:`The typical request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`p95`}),t.jsx(n.td,{children:`180 ms`}),t.jsx(n.td,{children:`One in twenty requests is slower than this`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`p99`}),t.jsx(n.td,{children:`900 ms`}),t.jsx(n.td,{children:`One in a hundred is this slow or worse`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`max`}),t.jsx(n.td,{children:`7 s`}),t.jsx(n.td,{children:`Often one stuck request or GC pause`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Why the tail matters more at scale`}),`: if one page load calls 100 backends in parallel and each has a 1% chance of being slow, then `,t.jsx(n.code,{children:`1 - 0.99^100 ≈ 63%`}),` of page loads wait for at least one slow call. This is the core point of Dean and Barroso's paper `,t.jsx(n.em,{children:`The Tail at Scale`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Fan-out: the page is as slow as its slowest backend call
flowchart LR
  U([User request]) --> API["API aggregator"]
  API --> S1["Shard 1: 12 ms"]
  API --> S2["Shard 2: 15 ms"]
  API --> S3["Shard 3: 480 ms (GC pause)"]
  API --> S4["Shard 4: 11 ms"]
  S1 --> R["Response after 480 ms"]
  S2 --> R
  S3 --> R
  S4 --> R
`})}),`
`,t.jsxs(n.p,{children:[`Ways to cut tail latency: `,t.jsx(n.strong,{children:`hedged requests`}),` (send a second copy after the p95 time and use whichever answers first), timeouts with fast fallbacks, avoiding GC pauses and noisy neighbours, smaller fan-out, and caching.`]}),`
`,t.jsx(n.h3,{id:`where-the-time-goes-in-one-request`,children:`Where the time goes in one request`}),`
`,t.jsx(n.p,{children:`A first visit to a page over a new connection pays for several network round trips before the server does any work.`}),`
`,t.jsx(c,{title:`Where time goes in one HTTPS page load`,height:340,nodes:[{id:`browser`,label:`Browser`,sub:`RTT 30 ms to region`,x:9,y:50,kind:`client`},{id:`dns`,label:`DNS resolver`,sub:`ISP recursive`,x:36,y:16,kind:`external`},{id:`lb`,label:`Load balancer`,sub:`TLS termination`,x:40,y:76,kind:`lb`},{id:`app`,label:`App server`,sub:`renders HTML`,x:68,y:76,kind:`service`},{id:`db`,label:`PostgreSQL`,sub:`same AZ`,x:88,y:30,kind:`db`}],steps:[{from:`browser`,to:`dns`,label:`A? shop.example`,detail:`Cache miss, so the resolver walks the DNS hierarchy. About 20 ms here; zero if the answer is cached.`},{from:`dns`,to:`browser`,label:`A 203.0.113.7 (TTL 60)`,detail:`The browser now knows the load balancer address. Running total: 20 ms.`},{from:`browser`,to:`lb`,label:`TCP SYN → SYN-ACK`,detail:`The TCP handshake costs one round trip, 30 ms. Running total: 50 ms.`},{from:`browser`,to:`lb`,label:`TLS 1.3 ClientHello → Finished`,detail:`TLS 1.3 needs one more round trip (TLS 1.2 needed two). Running total: 80 ms. HTTP/3 over QUIC merges this with the transport handshake.`},{from:`browser`,to:`lb`,label:`GET /product/42 (HTTP/2)`,detail:`The actual request leaves the browser. Half a round trip until it arrives: about 15 ms.`},{from:`lb`,to:`app`,label:`GET /product/42`,detail:`Inside the datacenter a hop costs well under a millisecond, but a queue on a busy server can add much more.`},{from:`app`,to:`db`,label:`SELECT … WHERE id = 42`,detail:`An indexed lookup takes about 2 ms. An N+1 query loop here is the classic way to turn 2 ms into 200 ms.`},{from:`app`,to:`lb`,label:`200 OK, 48 KB HTML`,detail:`Server time in total is about 25 ms: routing, queries and templating.`},{from:`lb`,to:`browser`,label:`200 OK (first byte at ~135 ms)`,tone:`ok`,detail:`Time to first byte is around 135 ms. The rest of the 48 KB arrives over the next round trips as TCP slow start opens the window.`},{from:`browser`,to:`browser`,label:`parse, CSS, JS, paint`,tone:`warn`,detail:`Fetching CSS and JavaScript, layout and paint often take longer than everything before. The page becomes visible after roughly 300 to 500 ms.`}]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Phase`}),t.jsx(n.th,{children:`Typical cost`}),t.jsx(n.th,{children:`How to reduce it`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DNS lookup`}),t.jsx(n.td,{children:`0-50 ms`}),t.jsx(n.td,{children:`Long enough TTLs, DNS prefetch, fast anycast DNS`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TCP handshake`}),t.jsx(n.td,{children:`1 RTT`}),t.jsx(n.td,{children:`Keep-alive, connection pooling, servers close to users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TLS handshake`}),t.jsx(n.td,{children:`1 RTT (TLS 1.3)`}),t.jsx(n.td,{children:`TLS 1.3, session resumption, 0-RTT where safe, HTTP/3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Request transit`}),t.jsx(n.td,{children:`0.5 RTT`}),t.jsx(n.td,{children:`CDN or edge termination near the user`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Server processing`}),t.jsx(n.td,{children:`5-200 ms`}),t.jsx(n.td,{children:`Caching, indexes, fewer sequential calls, async work`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Download`}),t.jsx(n.td,{children:`1+ RTT`}),t.jsx(n.td,{children:`Compression, smaller payloads, CDN`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rendering`}),t.jsx(n.td,{children:`50-1000 ms`}),t.jsx(n.td,{children:`Less JavaScript, critical CSS, server rendering`})]})]})]}),`
`,t.jsx(n.h2,{id:`throughput-in-depth`,children:`Throughput in depth`}),`
`,t.jsx(n.h3,{id:`littles-law`,children:`Little's law`}),`
`,t.jsxs(n.p,{children:[`For any stable system: `,t.jsx(n.code,{children:`L = λ × W`})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`L`}),` = average number of requests `,t.jsx(n.strong,{children:`in the system`}),` (in flight or queued)`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`λ`}),` = arrival rate (requests per second)`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`W`}),` = average time each request spends in the system`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Example: 2,000 RPS with 50 ms average latency means `,t.jsx(n.code,{children:`2000 × 0.05 = 100`}),` requests in flight at any moment. If each server handles 20 concurrent requests, you need at least 5 servers, plus headroom. It also works backwards: a connection pool of 50 and 10 ms queries caps you at `,t.jsx(n.code,{children:`50 / 0.01 = 5,000`}),` queries per second.`]}),`
`,t.jsx(n.h3,{id:`the-queueing-knee`,children:`The queueing knee`}),`
`,t.jsxs(n.p,{children:[`As utilisation approaches 100%, queues grow without limit. In the simplest queueing model (M/M/1), the time in the system is the service time multiplied by `,t.jsx(n.code,{children:`1 / (1 - utilisation)`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Latency multiplier vs utilisation (M/M/1): flat at first, then a sharp knee
xychart-beta
  title "Latency grows sharply past ~70-80% utilisation"
  x-axis "Utilisation (%)" [10, 30, 50, 60, 70, 80, 90, 95]
  y-axis "Time in system / service time" 0 --> 22
  line [1.1, 1.4, 2, 2.5, 3.3, 5, 10, 20]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`At 50% busy, requests take 2x the bare service time; at 90%, 10x; at 95%, 20x.`}),`
`,t.jsxs(n.li,{children:[`So plan to run servers at `,t.jsx(n.strong,{children:`50-70%`}),` of capacity, and auto-scale before the knee.`]}),`
`,t.jsxs(n.li,{children:[`Past the knee, throughput stops rising (or falls, due to timeouts and retries) while latency shoots up. That is when you need `,t.jsx(n.strong,{children:`load shedding`}),` and `,t.jsx(n.strong,{children:`backpressure`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`raising-throughput`,children:`Raising throughput`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Horizontal scaling`}),`: more instances behind a load balancer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batching`}),`: one disk write or network call for many items (Kafka producer batches, bulk inserts). Higher throughput, slightly higher latency per item.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pipelining and async I/O`}),`: keep many requests in flight per connection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallelism`}),`: partitions, shards, worker pools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Doing less work`}),`: caching, precomputation, compression.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`availability-in-depth`,children:`Availability in depth`}),`
`,t.jsx(n.h3,{id:`the-nines`,children:`The nines`}),`
`,t.jsx(i,{items:[{value:`99%`,label:`3.65 days down / year, 7.2 h / month`},{value:`99.9%`,label:`8.77 h / year, 43.8 min / month`},{value:`99.95%`,label:`4.38 h / year, 21.9 min / month`},{value:`99.99%`,label:`52.6 min / year, 4.4 min / month`},{value:`99.999%`,label:`5.26 min / year, 26 s / month`}]}),`
`,t.jsx(n.h3,{id:`sla-math`,children:`SLA math`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Components in series`}),` (all must work): multiply. API 99.9% × database 99.9% × cache 99.9% ≈ `,t.jsx(n.strong,{children:`99.7%`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Components in parallel`}),` (any one is enough): `,t.jsx(n.code,{children:`1 - (1 - a)^n`}),`. Two independent 99% replicas give `,t.jsx(n.code,{children:`1 - 0.01^2 = 99.99%`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLI`}),` is the measured signal (share of requests under 300 ms that return 2xx). `,t.jsx(n.strong,{children:`SLO`}),` is your internal target (99.9% over 30 days). `,t.jsx(n.strong,{children:`SLA`}),` is the contract with penalties, usually looser than the SLO.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Error budget`}),` = `,t.jsx(n.code,{children:`1 - SLO`}),`. At 99.9%, you may "spend" 43 minutes a month on incidents, risky deploys and experiments. When it is used up, you slow down releases.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Series lowers availability, redundancy raises it
flowchart LR
  subgraph Series["Series: 0.999 x 0.999 x 0.999 = 99.7%"]
    direction LR
    A1["API 99.9%"] --> B1["DB 99.9%"] --> C1["Cache 99.9%"]
  end
  subgraph Parallel["Parallel: 1 - 0.01 x 0.01 = 99.99%"]
    direction LR
    LB{{"LB"}} --> R1["Replica A 99%"]
    LB --> R2["Replica B 99%"]
  end
`})}),`
`,t.jsxs(n.p,{children:[`The parallel formula assumes `,t.jsx(n.strong,{children:`independent`}),` failures. Two replicas sharing a rack, a region, a config push or a bug fail together, so real numbers are lower.`]}),`
`,t.jsx(n.h2,{id:`trade-offs-between-the-three`,children:`Trade-offs between the three`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`Latency`}),t.jsx(n.th,{children:`Throughput`}),t.jsx(n.th,{children:`Availability`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Batching`}),t.jsx(n.td,{children:`Worse per item`}),t.jsx(n.td,{children:`Much better`}),t.jsx(n.td,{children:`Neutral`}),t.jsxs(n.td,{children:[`Tune batch size and max wait (Kafka `,t.jsx(n.code,{children:`linger.ms`}),`)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Caching`}),t.jsx(n.td,{children:`Much better on hits`}),t.jsx(n.td,{children:`Better`}),t.jsx(n.td,{children:`Better for reads`}),t.jsx(n.td,{children:`Stale data, cold-start misses`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Synchronous replication`}),t.jsx(n.td,{children:`Worse for writes`}),t.jsx(n.td,{children:`Neutral or worse`}),t.jsx(n.td,{children:`Better`}),t.jsx(n.td,{children:`No data loss on failover`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Asynchronous replication`}),t.jsx(n.td,{children:`Neutral`}),t.jsx(n.td,{children:`Better`}),t.jsx(n.td,{children:`Better`}),t.jsx(n.td,{children:`May lose recent writes on failover`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retries`}),t.jsx(n.td,{children:`Worse in the tail`}),t.jsx(n.td,{children:`Worse under overload`}),t.jsx(n.td,{children:`Better for transient errors`}),t.jsx(n.td,{children:`Use backoff, jitter and retry budgets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timeouts and load shedding`}),t.jsx(n.td,{children:`Better in the tail`}),t.jsx(n.td,{children:`Protects goodput`}),t.jsx(n.td,{children:`Better overall`}),t.jsx(n.td,{children:`Some requests fail fast on purpose`})]})]})]}),`
`,t.jsx(o,{pros:[`Percentiles show what real users feel, unlike averages`,`Little's law turns latency and traffic into a concurrency and capacity number`,`Nines and error budgets turn reliability into a shared, measurable target`,`Knowing the knee lets you size fleets and set auto-scaling thresholds sensibly`],cons:[`Optimising one metric often costs another: batching hurts latency, replication hurts write speed`,`Percentiles cannot be averaged across servers; you need histograms`,`Each extra nine costs far more than the last in money and complexity`,`Availability math is only as good as the independence assumption behind it`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Record latency as `,t.jsx(n.strong,{children:`histograms`}),` (HdrHistogram, Prometheus histograms) and report p50, p95, p99 per endpoint.`]}),`
`,t.jsxs(n.li,{children:[`Measure from the `,t.jsx(n.strong,{children:`client side`}),` too; server-side timing misses DNS, TLS and queueing in front of the server.`]}),`
`,t.jsxs(n.li,{children:[`Watch for `,t.jsx(n.strong,{children:`coordinated omission`}),`: load tools that wait for a slow response before sending the next request under-report the tail.`]}),`
`,t.jsx(n.li,{children:`Keep utilisation below the knee and scale on queue depth or concurrency, not only CPU.`}),`
`,t.jsx(n.li,{children:`Set timeouts on every network call, smaller than the caller's own timeout.`}),`
`,t.jsx(n.li,{children:`Define SLOs per user journey (login, checkout), not per machine.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon DynamoDB`}),` advertises single-digit millisecond latency at any scale, and its SLA is 99.99% for regional tables and 99.999% for global tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google SRE`}),` popularised SLOs and error budgets: if a service burns its budget, launches pause until reliability recovers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),` reaches very high throughput by batching and compressing records; producers trade a few milliseconds (`,t.jsx(n.code,{children:`linger.ms`}),`) for much larger batches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search engines`}),` use hedged and tied requests across replicas to keep p99 low despite fan-out to thousands of shards.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/3 over QUIC`}),` is now widely supported by browsers, CDNs and cloud load balancers, saving a round trip on new connections and avoiding TCP head-of-line blocking on lossy mobile networks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-quantum key exchange`}),` (hybrid `,t.jsx(n.code,{children:`X25519MLKEM768`}),`) became the default in Chrome and at major CDNs during 2024-2025. It makes the TLS ClientHello larger, which engineers had to check against middleboxes and packet sizes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interaction to Next Paint (INP)`}),` replaced First Input Delay as a Core Web Vital in March 2024, shifting attention to how fast pages respond to every click, not just the first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry`}),` has become the common standard for traces and metrics, and added profiling as a new signal, so latency can be followed from a span down to the function that was slow.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cell-based architecture`}),` and stricter `,t.jsx(n.strong,{children:`error budgets`}),` are now common practice at large cloud providers to limit the blast radius of failures and protect availability.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Latency`}),t.jsx(n.th,{children:`Throughput`}),t.jsx(n.th,{children:`Bandwidth`}),t.jsx(n.th,{children:`Availability`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unit`}),t.jsx(n.td,{children:`ms`}),t.jsx(n.td,{children:`requests/s, MB/s`}),t.jsx(n.td,{children:`bits/s`}),t.jsx(n.td,{children:`% of time or requests`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Question`}),t.jsx(n.td,{children:`How long does one take?`}),t.jsx(n.td,{children:`How many per second?`}),t.jsx(n.td,{children:`How big is the pipe?`}),t.jsx(n.td,{children:`How often does it work?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical fix`}),t.jsx(n.td,{children:`Cache, move closer, fewer hops`}),t.jsx(n.td,{children:`Scale out, batch, parallelise`}),t.jsx(n.td,{children:`Bigger links, compression`}),t.jsx(n.td,{children:`Redundancy, failover, isolation`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`highway`}),`: latency is how long your one car takes to get from A to B; throughput is how many cars pass a point per hour; bandwidth is the number of lanes; availability is how often the road is open. Near rush hour (high utilisation), adding a few more cars causes a jam and travel time explodes: that is the queueing knee.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why do we report p99 latency instead of the average?`,children:t.jsx(n.p,{children:`The average hides outliers and is pulled around by a few huge values. Percentiles describe real experience: p50 is the typical user, p99 the worst 1%. At scale the tail dominates: with fan-out to many services or many requests per page, almost every user hits the p99 of something. Percentiles also cannot be averaged across hosts, so collect histograms and compute percentiles from the merged data.`})}),`
`,t.jsx(s,{q:`State Little's law and use it to size a service.`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`L = λ × W`}),`: concurrency equals arrival rate times time in system. With 5,000 RPS at a peak and 80 ms latency, `,t.jsx(n.code,{children:`L = 5000 × 0.08 = 400`}),` requests in flight. If one instance comfortably handles 40 concurrent requests, you need 10 instances, plus headroom for failures and spikes (say 14 to 15). It also sizes pools: 400 concurrent requests each holding a database connection needs around 400 connections or a smaller pool with queueing.`]})}),`
`,t.jsx(s,{q:`What happens to latency as a server approaches 100% utilisation?`,children:t.jsxs(n.p,{children:[`Queueing delay grows non-linearly. In a simple queue, time in system is service time divided by `,t.jsx(n.code,{children:`1 - utilisation`}),`: 2x at 50%, 10x at 90%, unbounded near 100%. Past the knee, timeouts and client retries add even more load, so throughput can collapse. Keep utilisation around 50-70%, scale early, and shed load or apply backpressure instead of queueing forever.`]})}),`
`,t.jsx(s,{q:`Your service depends on three services, each 99.9% available. What is your availability?`,children:t.jsxs(n.p,{children:[`In series, multiply: `,t.jsx(n.code,{children:`0.999^3 ≈ 0.997`}),`, about 99.7%, or roughly 26 hours of downtime a year. To do better: make calls optional with fallbacks (graceful degradation), cache responses, call dependencies asynchronously, or add redundancy so each dependency is effectively more available. Your SLO cannot be higher than the product of your hard dependencies.`]})}),`
`,t.jsx(s,{q:`How do batching and caching affect latency and throughput?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Batching`}),` groups many items into one operation, cutting per-item overhead (fsyncs, network round trips), so throughput rises a lot. Each item may wait for the batch to fill, so latency rises; bound it with a maximum wait. `,t.jsx(n.strong,{children:`Caching`}),` improves both on hits: lower latency and fewer backend calls, so the backend can serve more. The costs are staleness, memory and a thundering herd on cold start or expiry.`]})}),`
`,t.jsx(s,{q:`What are SLI, SLO, SLA and an error budget?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLI`}),`: a measured indicator, such as the share of requests answered with 2xx in under 300 ms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLO`}),`: the internal target for that SLI, such as 99.9% over 28 days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLA`}),`: an external contract, usually looser than the SLO, with credits or penalties.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Error budget`}),`: `,t.jsx(n.code,{children:`1 - SLO`}),`, the amount of failure allowed. Teams spend it on releases and experiments and freeze risky changes when it runs out.`]}),`
`]})}),`
`,t.jsx(s,{q:`How would you reduce tail latency in a fan-out service?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hedged requests`}),`: after the p95 time, send a duplicate to another replica and take the first answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tight timeouts with partial results`}),`: return what arrived and mark the response as partial.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reduce fan-out`}),`: bigger shards, pre-aggregated results, caching.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix sources of variance`}),`: GC tuning, isolating noisy neighbours, avoiding synchronised background jobs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load-aware routing`}),`: least-request or power-of-two-choices balancing to avoid slow or busy hosts.`]}),`
`]})}),`
`,t.jsx(s,{q:`Is high throughput the same as low latency?`,children:t.jsx(n.p,{children:`No. A system can move huge volumes slowly (a batch pipeline, a truck full of disks) or answer one request fast while handling few in parallel. They are linked by Little's law through concurrency: throughput equals concurrency divided by latency. Techniques like batching raise throughput at the cost of latency, while caching and moving closer to users mainly cut latency.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Measure `,t.jsx(n.strong,{children:`latency as percentiles`}),`, size `,t.jsx(n.strong,{children:`throughput with Little's law`}),` and keep utilisation below the knee, and express `,t.jsx(n.strong,{children:`availability in nines`}),` with series and parallel math. In interviews, state the target numbers first (p99 under 200 ms, 10K RPS, 99.95%), then show which design choices hit each one and what they cost the others.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};