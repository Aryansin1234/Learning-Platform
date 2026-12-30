import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Scalability`,summary:`How a system keeps performing as users, data and features grow, by adding resources instead of rewriting it.`,level:`Core`,tags:[`vertical scaling`,`horizontal scaling`,`auto-scaling`,`stateless`,`sharding`,`caching`,`Amdahl`],order:1};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Scalability is the ability to handle more load by adding resources without performance falling apart. You can scale `,t.jsx(n.strong,{children:`up`}),` (a bigger machine) or `,t.jsx(n.strong,{children:`out`}),` (more machines). Real systems scale out behind load balancers, keep services `,t.jsx(n.strong,{children:`stateless`}),`, cache aggressively and split data across many databases.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Scalability`}),` is the ability of a system to handle increased load (more users, requests, data or features) by adding resources, without degrading performance.`]}),`
`,t.jsx(n.p,{children:`A scalable system keeps latency and error rates roughly flat while load grows, and its cost grows roughly in line with the load, not faster.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Scalable vs non-scalable: what happens to latency as load grows
flowchart LR
  L["Load grows 10x"] --> Q{"Can we add resources?"}
  Q -->|"Yes, and they help"| G["Latency stays flat, cost grows ~10x"]
  Q -->|"No, or they don't help"| B["Latency spikes, errors, outages"]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Traffic is not constant: launches, sales and viral moments can multiply load in minutes.`}),`
`,t.jsx(n.li,{children:`Data only grows: logs, events and user content accumulate forever.`}),`
`,t.jsx(n.li,{children:`Re-architecting under pressure is expensive and risky; designing for scale early is cheaper.`}),`
`,t.jsx(n.li,{children:`Cost matters: a system that needs 10x hardware for 2x users is not scalable, even if it survives.`}),`
`]}),`
`,t.jsx(n.h2,{id:`types-of-scaling`,children:`Types of scaling`}),`
`,t.jsx(i,{items:[{title:`Vertical · Scale up`,tagline:`Make one machine bigger`,points:[`Add CPU, RAM, faster disks to the same server`,`Simple: no code changes, no distributed problems`,`Hard ceiling: the biggest machine you can buy`,`Single point of failure, and upgrades often need downtime`]},{title:`Horizontal · Scale out`,tagline:`Add more machines`,points:[`Run many copies behind a load balancer`,`No hard ceiling, no single point of failure`,`Needs stateless services, data partitioning, coordination`,`More complex: networking, consistency, observability`]},{title:`Diagonal · Hybrid`,tagline:`Scale up first, then out`,points:[`Grow each node to a cost-efficient size, then add nodes`,`Common in practice: right-size instances, then auto-scale`,`Balances simplicity with headroom`,`Example: move to larger DB instance, then add read replicas`]}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Vertical grows one box; horizontal grows the fleet
flowchart TB
  subgraph V ["Vertical"]
    A1["4 vCPU / 16 GB"] --> A2["16 vCPU / 64 GB"] --> A3["96 vCPU / 768 GB (ceiling)"]
  end
  subgraph H ["Horizontal"]
    LB{{Load balancer}} --> N1[Node 1]
    LB --> N2[Node 2]
    LB --> N3[Node 3]
    LB --> N4["Node N..."]
  end
`})}),`
`,t.jsx(n.h3,{id:`dimensions-of-scalability`,children:`Dimensions of scalability`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Dimension`}),t.jsx(n.th,{children:`What grows`}),t.jsx(n.th,{children:`Typical answer`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traffic (load)`}),t.jsx(n.td,{children:`Requests per second, concurrent users`}),t.jsx(n.td,{children:`Load balancers, stateless app servers, auto-scaling, caching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data`}),t.jsx(n.td,{children:`Storage size, write volume`}),t.jsx(n.td,{children:`Sharding, partitioning, tiered storage, archiving`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feature (functional)`}),t.jsx(n.td,{children:`Number of features and teams`}),t.jsx(n.td,{children:`Microservices or modular monolith, clear APIs, independent deploys`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Geographical`}),t.jsx(n.td,{children:`Users spread across the world`}),t.jsx(n.td,{children:`CDNs, multi-region deployments, data residency, edge compute`})]})]})]}),`
`,t.jsx(n.h2,{id:`how-systems-scale-from-1-to-1m-users`,children:`How systems scale: from 1 to 1M users`}),`
`,t.jsx(n.p,{children:`Most systems follow the same path. Each step removes the current bottleneck.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical evolution: each stage fixes the bottleneck of the previous one
flowchart TB
  S1["1. Single server: app + DB on one box"] --> S2["2. Split app and DB onto separate servers"]
  S2 --> S3["3. Scale DB vertically, add indexes"]
  S3 --> S4["4. Load balancer + multiple stateless app servers"]
  S4 --> S5["5. Cache (Redis / Memcached) + CDN for static files"]
  S5 --> S6["6. DB read replicas for read-heavy traffic"]
  S6 --> S7["7. Message queues for slow / async work"]
  S7 --> S8["8. Shard the database, split into services"]
  S8 --> S9["9. Multi-region, auto-scaling, cell-based isolation"]
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single server`}),`: everything on one machine. Fine for a prototype.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate the database`}),` so app and DB can be sized independently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vertical scaling and indexing`}),` buy cheap headroom first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancer + stateless app servers`}),`: sessions move to Redis or signed tokens so any server can answer any request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache and CDN`}),` take repeated reads and static assets off the servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read replicas`}),` handle read-heavy traffic; writes still go to the primary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Async queues`}),` (Kafka, SQS, RabbitMQ) move emails, thumbnails and analytics out of the request path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharding and services`}),`: split data by key and split the codebase by domain when one DB or one team can't keep up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region and cells`}),`: serve users close to them and limit the blast radius of failures.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Here is what one read request looks like once stages 4 to 6 are in place: a load balancer, interchangeable app servers, a cache and a read replica.`}),`
`,t.jsx(l,{title:`A product page read after the system has scaled out`,height:360,nodes:[{id:`client`,label:`Browser`,sub:`user`,x:9,y:50,kind:`client`},{id:`lb`,label:`Load balancer`,sub:`ALB · round robin`,x:30,y:50,kind:`lb`},{id:`app1`,label:`App server 1`,sub:`stateless`,x:54,y:20,kind:`service`},{id:`app2`,label:`App server 2`,sub:`stateless`,x:54,y:80,kind:`service`},{id:`redis`,label:`Redis`,sub:`cache`,x:84,y:16,kind:`cache`},{id:`replica`,label:`PostgreSQL`,sub:`read replica`,x:84,y:50,kind:`db`},{id:`primary`,label:`PostgreSQL`,sub:`primary`,x:84,y:84,kind:`db`}],steps:[{from:`client`,to:`lb`,label:`GET /products/42`,detail:`The browser only knows one address: the load balancer. It has no idea how many app servers exist behind it.`},{from:`lb`,to:`app2`,label:`GET /products/42`,detail:`Round robin picks app server 2. Because no session lives in server memory, any server can take any request.`},{from:`app2`,to:`redis`,label:`GET product:42`,detail:`Check the cache first. Most popular products are served from here in under a millisecond.`},{from:`redis`,to:`app2`,label:`nil (miss)`,tone:`warn`,detail:`This product is not cached yet, or its TTL expired.`},{from:`primary`,to:`replica`,label:`WAL stream (async)`,detail:`In the background, the primary streams every change to the replica. Writes only ever go to the primary.`},{from:`app2`,to:`replica`,label:`SELECT … WHERE id = 42`,detail:`Reads go to a replica so the primary keeps its capacity for writes. The replica may lag by a few milliseconds.`},{from:`replica`,to:`app2`,label:`row (id 42)`,tone:`ok`,detail:`The replica returns the product row.`},{from:`app2`,to:`redis`,label:`SET product:42 … EX 300`,detail:`Store the result for five minutes so the next thousand readers skip the database entirely.`},{from:`app2`,to:`lb`,label:`200 OK`,tone:`ok`,detail:`App server 2 answers. App server 1 could have handled it just as well.`},{from:`lb`,to:`client`,label:`200 OK`,tone:`ok`,detail:`To add capacity you add more app servers or replicas; nothing in this path has to change.`}]}),`
`,t.jsx(n.h2,{id:`techniques-for-scalability`,children:`Techniques for scalability`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancing`}),`: spread requests across servers (see Load Balancers).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching`}),`: Redis, Memcached, CDN edge caches, in-process caches. The cheapest request is the one you never compute.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database scaling`}),`:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replication`}),`: copies of data for read scaling and failover.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharding`}),`: split data by key across many databases for write scaling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Indexing`}),`: make each query cheaper before buying more hardware.`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asynchronous processing`}),`: message queues decouple producers from consumers and absorb spikes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microservices`}),`: scale each part independently (search may need 50 nodes, billing 3).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateless services`}),`: no per-user state in memory, so any instance can be added or killed at will.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDNs`}),`: serve static and cacheable content from the edge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auto-scaling`}),`: add and remove capacity based on CPU, request rate, queue depth or schedules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eventual consistency`}),`: relax strict consistency where acceptable to avoid coordination costs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service discovery`}),`: instances register and find each other dynamically (Consul, Kubernetes DNS, Eureka).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`why-stateless-matters`,children:`Why stateless matters`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`stateless`}),` service keeps no client-specific data between requests. State lives in a shared store (database, cache, token). That makes every instance interchangeable, so the load balancer can send any request anywhere and auto-scaling can add or remove instances freely.`]}),`
`,t.jsx(n.h3,{id:`amdahls-law-the-limit-of-adding-machines`,children:`Amdahl's law: the limit of adding machines`}),`
`,t.jsxs(n.p,{children:[`Adding machines only speeds up the part of the work that can run in parallel. If a fraction `,t.jsx(n.code,{children:`p`}),` of the work is parallel, the best speedup with `,t.jsx(n.code,{children:`N`}),` machines is `,t.jsx(n.code,{children:`1 / ((1 - p) + p / N)`}),`.`]}),`
`,t.jsxs(n.p,{children:[`With 95% parallel work, even infinite machines give at most `,t.jsx(n.strong,{children:`20x`}),`. The serial 5% (a single lock, a single primary DB, a global counter) becomes the bottleneck. Scaling well means hunting down and removing shared, serialised steps. The `,t.jsx(n.strong,{children:`Universal Scalability Law`}),` goes further: coordination between nodes can make throughput actually drop as you add nodes.`]}),`
`,t.jsx(n.h2,{id:`latency-numbers-every-engineer-should-know`,children:`Latency numbers every engineer should know`}),`
`,t.jsx(n.p,{children:`Approximate orders of magnitude, useful for back-of-the-envelope estimates. They explain why caching and staying in one datacenter matter so much.`}),`
`,t.jsx(o,{items:[{value:`~1 ns`,label:`L1 cache reference`},{value:`~100 ns`,label:`Main memory (RAM) reference`},{value:`~16-100 µs`,label:`SSD random read`},{value:`~0.5 ms`,label:`Round trip inside one datacenter`},{value:`~1-10 ms`,label:`Spinning disk seek`},{value:`~150 ms`,label:`Round trip across continents`}]}),`
`,t.jsx(n.p,{children:`RAM is roughly 1,000x faster than SSD, and a cross-continent round trip is about 300x slower than one inside a datacenter. Every network hop and disk read in the request path adds up.`}),`
`,t.jsx(n.h2,{id:`metrics-to-measure-scalability`,children:`Metrics to measure scalability`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`What it tells you`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Throughput`}),t.jsx(n.td,{children:`Requests or transactions per second the system sustains`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Response time, tracked as p50, p95, p99 (tails matter more than averages)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Resource utilization`}),t.jsx(n.td,{children:`CPU, memory, disk, network usage; shows headroom and bottlenecks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Elasticity`}),t.jsx(n.td,{children:`How fast capacity follows demand, up and down`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost efficiency`}),t.jsx(n.td,{children:`Cost per request or per user as load grows`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Handles growth and traffic spikes without rewrites`,`Horizontal scaling removes single points of failure`,`Auto-scaling matches cost to demand`,`Independent scaling of services saves money on the hot paths only`],cons:[`Consistency gets harder once data lives on many machines`,`Distributed failures: partial outages, network partitions, retries`,`Extra network hops add latency`,`Cost and operational complexity grow with the number of moving parts`,`Observability needs tracing, metrics and logs across many services`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure first`}),`: find the real bottleneck (DB, CPU, lock, network) before scaling anything.`]}),`
`,t.jsxs(n.li,{children:[`Keep application servers `,t.jsx(n.strong,{children:`stateless`}),`; put sessions in Redis or tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` at every layer where data tolerates staleness: CDN, application, database.`]}),`
`,t.jsxs(n.li,{children:[`Scale reads with `,t.jsx(n.strong,{children:`replicas`}),`, writes with `,t.jsx(n.strong,{children:`sharding`}),`; pick shard keys that spread load evenly.`]}),`
`,t.jsxs(n.li,{children:[`Move slow work to `,t.jsx(n.strong,{children:`queues`}),` and process it asynchronously.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auto-scale`}),` on meaningful signals (request rate, queue depth), not only CPU.`]}),`
`,t.jsx(n.li,{children:`Design for failure: horizontal scale means something is always broken somewhere.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load test`}),` before big events, and keep headroom for the failure of a zone.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: runs on AWS with auto-scaling groups, hundreds of microservices and its own CDN (Open Connect) placed inside ISPs to serve video near viewers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),`: moved from a monolith to a service-oriented architecture (SOA) in the early 2000s so teams and services could scale independently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),`: uses Kafka to stream trip and location events at massive scale and Cassandra-style wide-column stores for high write throughput.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter (X)`}),`: shards timeline data and keeps precomputed home timelines in Redis and Memcached so reads are fast for hundreds of millions of users.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Karpenter`}),` (open source, v1.0 in 2024) provisions right-sized Kubernetes nodes in seconds based on pending pods, replacing slower node-group based autoscaling on AWS, with an Azure provider as well.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KEDA`}),` (CNCF graduated) scales Kubernetes workloads on events such as queue length, Kafka lag or Prometheus queries, including scale to zero.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serverless containers`}),` like AWS Fargate, Google Cloud Run and Azure Container Apps let you scale containers per request without managing nodes; Cloud Run added GPU support for AI inference.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cell-based architecture`}),`: AWS, Slack and DoorDash publicly describe splitting systems into independent cells, each a full copy of the stack serving a slice of users, so scaling means adding cells and failures stay contained.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI inference scaling`}),` is a new pressure point: GPU capacity is scarce, so teams scale on tokens per second and queue depth rather than CPU.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Scalability`}),t.jsx(n.th,{children:`Performance`}),t.jsx(n.th,{children:`Elasticity`}),t.jsx(n.th,{children:`Availability`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Question`}),t.jsx(n.td,{children:`Can it handle more load by adding resources?`}),t.jsx(n.td,{children:`How fast is it at current load?`}),t.jsx(n.td,{children:`How quickly does capacity follow demand?`}),t.jsx(n.td,{children:`Is it up and answering?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Measured by`}),t.jsx(n.td,{children:`Throughput vs resources, cost per request`}),t.jsx(n.td,{children:`Latency, throughput`}),t.jsx(n.td,{children:`Time to scale up and down`}),t.jsx(n.td,{children:`Uptime percentage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Example fix`}),t.jsx(n.td,{children:`Shard the DB`}),t.jsx(n.td,{children:`Add an index`}),t.jsx(n.td,{children:`Auto-scaling group`}),t.jsx(n.td,{children:`Multi-AZ redundancy`})]})]})]}),`
`,t.jsx(n.p,{children:`A system can be fast but not scalable (great on one server, falls over at 10x), or scalable but slow (handles any load, every request takes a second).`}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`restaurant`}),`. When more customers arrive, you can hire a faster chef with a bigger stove (vertical scaling) or hire more chefs and open more kitchens (horizontal scaling). Prepping sauces in advance is caching, a ticket rail between waiters and cooks is a message queue, and opening branches in other cities is geographical scaling. Past a point one faster chef cannot help: the single oven everyone shares is your bottleneck.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is scalability?`,children:t.jsx(n.p,{children:`The ability of a system to handle increased load (users, requests, data) by adding resources, while keeping performance acceptable and cost growing roughly linearly. Mention both directions: scaling up and down, and the dimensions: traffic, data, features and geography.`})}),`
`,t.jsxs(c,{q:`Vertical vs horizontal scaling: what is the difference?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vertical (scale up)`}),`: bigger machine. Simple, no code changes, but a hard hardware ceiling, a single point of failure and often downtime to upgrade.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Horizontal (scale out)`}),`: more machines behind a load balancer. No ceiling and no single point of failure, but you need stateless services, data partitioning and handling of distributed failures.`]}),`
`]}),t.jsxs(n.p,{children:[`In practice teams do `,t.jsx(n.strong,{children:`diagonal`}),` scaling: scale up to a cost-efficient size, then scale out.`]})]}),`
`,t.jsxs(c,{q:`How would you scale a web application?`,children:[t.jsx(n.p,{children:`Walk the evolution:`}),t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Separate app and database; add indexes; scale vertically for quick wins.`}),`
`,t.jsxs(n.li,{children:[`Make app servers `,t.jsx(n.strong,{children:`stateless`}),` and put them behind a `,t.jsx(n.strong,{children:`load balancer`}),` with auto-scaling.`]}),`
`,t.jsxs(n.li,{children:[`Add a `,t.jsx(n.strong,{children:`CDN`}),` for static assets and a `,t.jsx(n.strong,{children:`cache`}),` (Redis) for hot reads.`]}),`
`,t.jsxs(n.li,{children:[`Add `,t.jsx(n.strong,{children:`read replicas`}),`; move slow work to `,t.jsx(n.strong,{children:`queues`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard`}),` the database when writes outgrow one primary; split into services along domain lines.`]}),`
`,t.jsxs(n.li,{children:[`Go `,t.jsx(n.strong,{children:`multi-region`}),` for global users and resilience.`]}),`
`]}),t.jsx(n.p,{children:`Always say you would measure first and fix the actual bottleneck.`})]}),`
`,t.jsx(c,{q:`What limits scalability?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared state and serial steps`}),` (Amdahl's law): a single primary DB, global locks, a central counter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coordination overhead`}),`: consensus, distributed transactions, cross-shard joins.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot spots`}),`: one celebrity user or one hot key overloading a shard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network latency and bandwidth`}),` between components.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateful services`}),` that can't be freely added or removed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and operational complexity`}),` at large scale.`]}),`
`]})}),`
`,t.jsx(c,{q:`How would you scale Twitter's tweet system?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Writes`}),`: tweets go to a sharded store (by tweet ID or user ID) using unique IDs from a Snowflake-style generator.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out on write`}),`: when a user tweets, push the tweet ID into followers' precomputed home timelines held in Redis. Reads become a single cache lookup.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Celebrity problem`}),`: for accounts with millions of followers, skip fan-out and `,t.jsx(n.strong,{children:`merge their tweets at read time`}),` (hybrid fan-out).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching`}),`: tweets, user profiles and timelines cached in Memcached / Redis; media on a CDN.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Async`}),`: fan-out, notifications and search indexing run off a queue (Kafka).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale out`}),` stateless API servers behind load balancers, multi-region for global users.`]}),`
`]})}),`
`,t.jsx(c,{q:`Why do stateless services scale better than stateful ones?`,children:t.jsx(n.p,{children:`Any stateless instance can serve any request, so the load balancer can route freely, auto-scaling can add or kill instances at any time, and a crash loses nothing. Stateful services need sticky routing, state migration on scale-in and careful failover. The state does not disappear; it moves to a dedicated store (DB, Redis) that is built to scale and replicate.`})}),`
`,t.jsx(c,{q:`What is Amdahl's law and why does it matter in system design?`,children:t.jsxs(n.p,{children:[`It says the speedup from parallelism is capped by the serial part of the work: `,t.jsx(n.code,{children:`1 / ((1 - p) + p / N)`}),`. If 10% of the work is serial, you never get more than 10x, however many machines you add. In design terms: find the serialised piece (single writer, global lock, central coordinator) and remove or partition it, otherwise adding servers stops helping.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Scalability = `,t.jsx(n.strong,{children:`more load, more resources, same performance`}),`. In interviews, start simple, name the bottleneck at each stage, scale out with stateless services, cache and replicate reads, shard writes, go async, and mention the trade-offs: consistency, latency, cost and complexity.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};