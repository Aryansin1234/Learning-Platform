import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Load Balancers`,summary:`The traffic cop in front of your servers: spreads requests, routes around failures and lets you scale out.`,level:`Core`,tags:[`L4`,`L7`,`health checks`,`sticky sessions`,`HAProxy`,`Envoy`,`ALB`,`NLB`],order:1};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,LoadBalancerSim:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`LoadBalancerSim`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A load balancer sits between clients and a pool of servers and decides, request by request, which healthy server should answer. It buys you `,t.jsx(n.strong,{children:`availability`}),` (a dead server stops getting traffic), `,t.jsx(n.strong,{children:`scalability`}),` (add servers behind it) and `,t.jsx(n.strong,{children:`performance`}),` (no single box gets hammered).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`load balancer (LB)`}),` is a system (hardware, software or cloud-managed service) that sits between clients and servers and distributes incoming traffic across multiple backend servers.`]}),`
`,t.jsx(n.p,{children:`Its three jobs:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: if one server fails, traffic shifts to the others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalability`}),`: handle more requests by adding servers behind the same address.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Performance`}),`: keep response times low by not overloading any one server.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Clients hit one address; the LB fans out to healthy servers only
flowchart LR
  U1([Browser]) --> LB
  U2([Mobile app]) --> LB
  U3([Partner API]) --> LB
  LB{{Load balancer}} --> S1[App server 1]
  LB --> S2[App server 2]
  LB --> S3[App server 3]
  LB -. health check fails .-x S4[App server 4]
  classDef down stroke-dasharray: 4 4,opacity:0.55
  class S4 down
`})}),`
`,t.jsx(n.h2,{id:`types-of-load-balancers`,children:`Types of load balancers`}),`
`,t.jsx(n.h3,{id:`by-osi-layer`,children:`By OSI layer`}),`
`,t.jsx(i,{items:[{title:`Layer 4 · Transport`,tagline:`Routes on IP address + port`,points:[`Sees TCP/UDP packets, not HTTP`,`Very fast, low overhead, handles millions of connections`,`Cannot route by URL, header or cookie`,`Examples: AWS NLB, HAProxy (TCP mode), Google Maglev`]},{title:`Layer 7 · Application`,tagline:`Routes on HTTP headers, cookies, path, hostname`,points:["Understands the request: `/api/payments` → payment service",`Can terminate TLS, cache, compress, rewrite`,`More CPU per request, a bit slower`,`Examples: AWS ALB, Nginx, Envoy, Traefik`]}]}),`
`,t.jsx(n.h3,{id:`by-deployment-type`,children:`By deployment type`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`What it is`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`When to pick`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hardware`}),t.jsx(n.td,{children:`Dedicated appliances`}),t.jsx(n.td,{children:`F5 BIG-IP, Citrix NetScaler`}),t.jsx(n.td,{children:`Legacy data centres, extreme throughput, compliance`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Software`}),t.jsx(n.td,{children:`Runs on your own servers or containers`}),t.jsx(n.td,{children:`HAProxy, Nginx, Envoy, Traefik`}),t.jsx(n.td,{children:`Full control, open source, Kubernetes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cloud-managed`}),t.jsx(n.td,{children:`Fully operated by the provider`}),t.jsx(n.td,{children:`AWS ALB/NLB, Azure Load Balancer, GCP Cloud Load Balancing`}),t.jsx(n.td,{children:`Default choice in the cloud, no ops overhead`})]})]})]}),`
`,t.jsx(n.h3,{id:`by-scope`,children:`By scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Internal LB`}),`: balances traffic inside a VPC or private network (microservices, database read pools).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`External LB`}),`: faces the internet and handles public traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global LB (GSLB)`}),`: routes across regions using DNS (Route 53, Cloudflare) or anycast IPs (Google Cloud, AWS Global Accelerator).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Global → regional → internal: load balancing happens at every tier
flowchart TB
  user([User in Mumbai]) --> GLB{{Global LB · DNS / anycast}}
  GLB -->|closest healthy region| R1
  GLB -.->|failover| R2
  subgraph R1 [ap-south-1]
    ELB1{{External L7 LB}} --> API1[API pods]
    API1 --> ILB1{{Internal LB}} --> SVC1[Order service]
  end
  subgraph R2 [eu-west-1]
    ELB2{{External L7 LB}} --> API2[API pods]
  end
`})}),`
`,t.jsx(n.h2,{id:`architecture-and-workflow`,children:`Architecture and workflow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant D as DNS
  participant L as Load balancer
  participant S as Server 2
  C->>D: Resolve example.com
  D-->>C: LB IP address
  C->>L: HTTPS request
  Note over L: TLS termination, pick healthy server via algorithm
  L->>S: Forward request
  S-->>L: Response
  L-->>C: Response
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`client`}),` sends a request to `,t.jsx(n.code,{children:`https://example.com`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS`}),` resolves the domain to the load balancer's IP.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`load balancer`}),` looks at its pool: only servers passing `,t.jsx(n.strong,{children:`health checks`}),` are eligible, then the `,t.jsx(n.strong,{children:`algorithm`}),` picks one.`]}),`
`,t.jsxs(n.li,{children:[`Traffic is `,t.jsx(n.strong,{children:`routed`}),` to that server.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`response`}),` flows back through the LB to the client (or directly, in Direct Server Return mode used by some L4 LBs).`]}),`
`]}),`
`,t.jsx(l,{title:`One HTTPS request through an L7 load balancer`,height:300,nodes:[{id:`client`,label:`Browser`,sub:`user in Pune`,x:9,y:50,kind:`client`},{id:`dns`,label:`DNS`,sub:`Route 53`,x:36,y:14,kind:`external`},{id:`lb`,label:`Load balancer`,sub:`ALB · L7`,x:40,y:62,kind:`lb`},{id:`s1`,label:`App server 1`,sub:`10.0.1.11`,x:84,y:18,kind:`service`},{id:`s2`,label:`App server 2`,sub:`10.0.2.12`,x:84,y:52,kind:`service`},{id:`s3`,label:`App server 3`,sub:`failing /healthz`,x:84,y:86,kind:`service`}],steps:[{from:`client`,to:`dns`,label:`resolve example.com`,detail:`The browser asks DNS for the IP of example.com. DNS returns the load balancer address, never a backend IP.`},{from:`dns`,to:`client`,label:`A 203.0.113.10`,detail:`The answer is cached for its TTL. Cloud LBs return several IPs, one per availability zone.`},{from:`client`,to:`lb`,label:`TLS handshake + GET /cart`,detail:`The browser opens a TLS connection to the LB. The LB holds the certificate and decrypts the request.`},{from:`lb`,to:`s3`,label:`GET /healthz → timeout`,tone:`bad`,detail:`Health checks run all the time in the background. Server 3 failed three probes in a row, so it is out of the pool.`},{from:`lb`,to:`lb`,label:`pick: least connections`,detail:`Only servers 1 and 2 are eligible. Server 2 has fewer open connections, so the algorithm picks it.`},{from:`lb`,to:`s2`,label:`GET /cart + X-Forwarded-For`,detail:`The LB forwards the request over a pooled connection, adding X-Forwarded-For so the app sees the real client IP.`},{from:`s2`,to:`lb`,label:`200 OK`,tone:`ok`,detail:`Server 2 answers. It never talks to the client directly.`},{from:`lb`,to:`client`,label:`200 OK (encrypted)`,tone:`ok`,detail:`The LB re-encrypts the response on the client’s TLS session. To the user, example.com is one machine.`}]}),`
`,t.jsx(n.h2,{id:`load-balancing-algorithms`,children:`Load balancing algorithms`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`How it picks`}),t.jsx(n.th,{children:`Best for`}),t.jsx(n.th,{children:`Watch out`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Round robin`}),t.jsx(n.td,{children:`Next server in rotation`}),t.jsx(n.td,{children:`Similar servers, short requests`}),t.jsx(n.td,{children:`Ignores how busy servers are`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Weighted round robin`}),t.jsx(n.td,{children:`Rotation, but bigger servers get more turns`}),t.jsx(n.td,{children:`Mixed instance sizes, canary traffic`}),t.jsx(n.td,{children:`Weights are static`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Least connections`}),t.jsx(n.td,{children:`Server with fewest active connections`}),t.jsx(n.td,{children:`Long-lived connections (WebSockets, DB)`}),t.jsx(n.td,{children:`Needs connection tracking`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IP hash`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`hash(client IP) % N`})}),t.jsx(n.td,{children:`Stickiness without cookies`}),t.jsx(n.td,{children:`Remaps most clients when N changes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Power of two choices`}),t.jsx(n.td,{children:`Pick 2 at random, take the less loaded`}),t.jsx(n.td,{children:`Large fleets, many LB instances`}),t.jsx(n.td,{children:`Slightly random, by design`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistent hashing`}),t.jsx(n.td,{children:`Hash ring, see Consistent Hashing`}),t.jsx(n.td,{children:`Caches, sharded backends`}),t.jsx(n.td,{children:`Needs virtual nodes for balance`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Try it. Switch algorithms, click a server to fail its health check, and watch how traffic redistributes. Notice how `,t.jsx(n.strong,{children:`IP hash`}),` reshuffles clients when a server disappears, while `,t.jsx(n.strong,{children:`least connections`}),` reacts to slow requests.`]}),`
`,t.jsx(o,{}),`
`,t.jsx(n.h2,{id:`key-features`,children:`Key features`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health checks`}),`: periodic probes (TCP connect, `,t.jsx(n.code,{children:`GET /healthz`}),`) mark servers healthy or unhealthy. Tune interval, timeout and the healthy/unhealthy thresholds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS termination`}),`: decrypt HTTPS at the LB so backends don't spend CPU on it. Re-encrypt to backends when you need end-to-end encryption.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sticky sessions (session affinity)`}),`: keep a client on the same backend using a cookie or IP hash.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection draining (deregistration delay)`}),`: let in-flight requests finish before a server is removed during deploys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: run LBs in pairs (active-passive with a floating VIP, or active-active) so the LB is not itself a single point of failure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-zone load balancing`}),`: spread traffic evenly across all availability zones, not just per zone.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Health checks decide membership, not the algorithm
stateDiagram-v2
  [*] --> Healthy
  Healthy --> Suspect: 1 failed probe
  Suspect --> Healthy: probe OK
  Suspect --> Unhealthy: failures ≥ unhealthy threshold
  Unhealthy --> Healthy: successes ≥ healthy threshold
  Unhealthy --> [*]: instance terminated
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`High availability and fault tolerance: failed servers are routed around`,`Horizontal scalability: add or remove servers without clients noticing`,`Security: backends stay hidden behind one public endpoint`,`Performance: TLS offload, caching and compression at the edge`],cons:[`Single point of failure if the LB itself is not redundant`,`One extra network hop of latency`,`Complexity and cost, especially hardware appliances`,`Sticky sessions can unbalance load and complicate scaling`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Always run `,t.jsx(n.strong,{children:`at least two LB nodes`}),` (active-passive or active-active), or use a managed LB that does this for you.`]}),`
`,t.jsxs(n.li,{children:[`Put an `,t.jsx(n.strong,{children:`auto-scaling group`}),` behind the LB and let health checks gate new instances.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`cross-zone load balancing`}),` in multi-AZ deployments.`]}),`
`,t.jsxs(n.li,{children:[`Terminate TLS at the LB, but keep `,t.jsx(n.strong,{children:`end-to-end encryption`}),` (re-encrypt or mTLS) for sensitive traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tune health checks`}),` (interval, timeout, thresholds) to avoid flapping and false positives; check a real dependency-light endpoint.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`stateless backends`}),` over sticky sessions; keep sessions in Redis or a token.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`connection draining`}),` so deploys don't drop in-flight requests.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: AWS ELB (ALB and NLB) in front of Zuul, its API gateway, which routes to thousands of microservices.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon.com`}),`: on Black Friday, load balancers spread millions of requests per second across server clusters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),`: Maglev, a software L4 LB using consistent hashing, fronts most Google services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banking app`}),`: an L7 LB routes `,t.jsx(n.code,{children:`/api/payments`}),` to the payment service and `,t.jsx(n.code,{children:`/api/users`}),` to the user service.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes Gateway API`}),` has replaced Ingress as the recommended way to describe L7 routing, and the community `,t.jsx(n.code,{children:`ingress-nginx`}),` controller was retired in 2026. Envoy Gateway, Istio, Cilium and cloud controllers all implement it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`eBPF load balancing`}),` (Cilium, Meta's Katran) does L4 balancing in the Linux kernel, skipping kube-proxy and iptables for much higher throughput.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/3 and QUIC`}),` at the edge: modern LBs terminate QUIC, so connection-ID based routing replaces 5-tuple routing for UDP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Power of two choices`}),` and `,t.jsx(n.strong,{children:`least request`}),` are now defaults in proxies like Envoy, because they behave well with many independent LB instances.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI gateways / LLM load balancing`}),` route model calls by token cost, latency and provider quota, not just by connection count.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Load balancer`}),t.jsx(n.th,{children:`Reverse proxy`}),t.jsx(n.th,{children:`API gateway`}),t.jsx(n.th,{children:`CDN`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main job`}),t.jsx(n.td,{children:`Spread traffic over many servers`}),t.jsx(n.td,{children:`Front one (or a few) servers`}),t.jsx(n.td,{children:`Manage APIs with policies`}),t.jsx(n.td,{children:`Serve cached content near users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical layer`}),t.jsx(n.td,{children:`L4 or L7`}),t.jsx(n.td,{children:`L7`}),t.jsx(n.td,{children:`L7`}),t.jsx(n.td,{children:`L7 at the edge`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extras`}),t.jsx(n.td,{children:`Health checks, stickiness`}),t.jsx(n.td,{children:`Caching, TLS, compression`}),t.jsx(n.td,{children:`Auth, rate limits, transformation`}),t.jsx(n.td,{children:`Edge caching, DDoS absorption`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Content type`}),t.jsx(n.td,{children:`Dynamic`}),t.jsx(n.td,{children:`Dynamic and static`}),t.jsx(n.td,{children:`API calls`}),t.jsx(n.td,{children:`Mostly static`})]})]})]}),`
`,t.jsx(n.p,{children:`In practice the lines blur: Nginx and Envoy can be all of the first three at once.`}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A busy `,t.jsx(n.strong,{children:`restaurant`}),`: the waiter (LB) seats guests (requests) at tables (servers). A broken table (unhealthy server) gets skipped. Regulars who want their usual table are sticky sessions. The head office deciding which branch you go to is the global load balancer.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`L4 vs L7 load balancer: what is the difference and when do you use each?`,children:[t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`L4`}),` LB routes on IP and port only. It never looks inside the payload, so it is extremely fast and protocol-agnostic (any TCP/UDP). An `,t.jsx(n.strong,{children:`L7`}),` LB parses HTTP, so it can route by path, host, header or cookie, terminate TLS and apply policies.`]}),t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`L4`}),` for raw throughput, non-HTTP protocols (databases, MQTT, gaming over UDP) or as the first tier. Use `,t.jsx(n.strong,{children:`L7`}),` for microservice routing, canary releases by header, and anything that needs request awareness. Many systems chain them: L4 (NLB) → L7 (Envoy/ALB).`]})]}),`
`,t.jsxs(c,{q:`How does a load balancer detect an unhealthy server?`,children:[t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`health checks`}),`:`]}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Active`}),`: the LB probes each backend every N seconds (TCP connect, or HTTP `,t.jsx(n.code,{children:`GET /healthz`}),` expecting 200). After X consecutive failures it is marked unhealthy; after Y successes it is back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Passive (outlier detection)`}),`: the LB watches real traffic. Too many 5xx responses or timeouts eject the host for a while (Envoy outlier detection).`]}),`
`]}),t.jsx(n.p,{children:`A good health endpoint checks the process can serve, without failing just because a shared downstream is slow, which would take the whole fleet out at once.`})]}),`
`,t.jsxs(c,{q:`What are sticky sessions, when do you need them and what are the drawbacks?`,children:[t.jsxs(n.p,{children:[`Sticky sessions pin a client to one backend, usually via an LB-set cookie or IP hash. You need them when the server keeps `,t.jsx(n.strong,{children:`in-memory session state`}),` (legacy apps, some WebSocket setups, shopping carts held in memory).`]}),t.jsxs(n.p,{children:[`Drawbacks: uneven load (one server gets the heavy users), lost sessions when that server dies, and slower scale-in because you must drain users. The better fix is to make servers `,t.jsx(n.strong,{children:`stateless`}),` and keep sessions in Redis or in a signed token.`]})]}),`
`,t.jsx(c,{q:`How do you avoid the load balancer becoming a single point of failure?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`multiple LB nodes`}),`: active-passive with a floating virtual IP (keepalived/VRRP), or active-active behind DNS or anycast.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`managed cloud LB`}),`, which is already distributed across zones.`]}),`
`,t.jsxs(n.li,{children:[`Deploy across `,t.jsx(n.strong,{children:`multiple AZs or regions`}),`, with a global LB or DNS failover on top.`]}),`
`,t.jsx(n.li,{children:`Keep LB config in code and monitor the LB tier itself.`}),`
`]})}),`
`,t.jsxs(c,{q:`What is the difference between a load balancer, an API gateway and a reverse proxy?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reverse proxy`}),`: sits in front of servers and forwards requests for them (TLS, caching, compression). It can front a single server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancer`}),`: a reverse proxy whose core job is `,t.jsx(n.strong,{children:`distributing`}),` traffic across many servers with health checks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API gateway`}),`: an L7 proxy specialised for APIs. It adds `,t.jsx(n.strong,{children:`auth, rate limiting, request transformation, versioning and analytics`}),`.`]}),`
`]}),t.jsx(n.p,{children:`Nginx and Envoy can play all three roles; the difference is responsibility, not software.`})]}),`
`,t.jsx(c,{q:`How would you design a global load balancing system for a multi-region deployment?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Entry`}),`: GeoDNS (latency or geolocation routing) or `,t.jsx(n.strong,{children:`anycast`}),` IPs so users reach the nearest point of presence.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health`}),`: each region exposes health; the global layer fails a region out automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regional tier`}),`: an L4/L7 LB per region, cross-zone enabled, in front of auto-scaled services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data`}),`: decide active-active (multi-region DB, conflict handling) vs active-passive (replicated standby).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover policy`}),`: short DNS TTLs, or anycast to avoid DNS caching; keep capacity headroom so the surviving region can absorb the load.`]}),`
`]})}),`
`,t.jsx(c,{q:`Why is IP-hash load balancing a problem when servers are added or removed?`,children:t.jsxs(n.p,{children:[`With `,t.jsx(n.code,{children:`hash(ip) % N`}),`, changing N changes the result for most clients. Nearly everyone gets re-routed, losing session affinity and warm caches. `,t.jsx(n.strong,{children:`Consistent hashing`}),` (or Maglev hashing) fixes this so only about `,t.jsx(n.code,{children:`1/N`}),` of clients move.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Load balancer = `,t.jsx(n.strong,{children:`traffic distributor with health awareness`}),`. In interviews, always mention L4 vs L7, the algorithm you'd pick and why, health checks, and how you make the LB itself redundant.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};