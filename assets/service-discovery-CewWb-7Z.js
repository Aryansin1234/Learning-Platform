import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Service Discovery`,summary:`How services find each other when instances come and go: a live registry of who is running where, plus health checks.`,level:`Intermediate`,tags:[`registry`,`Eureka`,`Consul`,`etcd`,`Kubernetes DNS`,`client-side`,`server-side`,`xDS`],order:3};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`In a cloud or container world, instances start, die and move all the time, so hard-coded IPs break. Service discovery keeps a `,t.jsx(n.strong,{children:`live registry`}),` of healthy instances and lets callers look them up by `,t.jsx(n.strong,{children:`name`}),`. The two flavours are `,t.jsx(n.strong,{children:`client-side`}),` (caller picks an instance) and `,t.jsx(n.strong,{children:`server-side`}),` (a load balancer or proxy picks for you).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Service discovery`}),` is the mechanism that lets services `,t.jsx(n.strong,{children:`find each other dynamically`}),`, without hard-coded hostnames or IP addresses. Instances are `,t.jsx(n.strong,{children:`ephemeral`}),`: autoscaling adds them, deploys replace them, crashes remove them. A discovery system tracks the current set of healthy instances for each service name.`]}),`
`,t.jsx(n.p,{children:`It has three parts:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registration / deregistration`}),`: instances are added when they start and removed when they stop or fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lookup`}),`: callers ask 'where is `,t.jsx(n.code,{children:`payment-service`}),`?' and get a list of addresses (or a stable virtual address).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health checking`}),`: unhealthy instances are removed so traffic only goes to working ones.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic scaling`}),`: autoscalers add and remove instances every few minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No static IPs`}),`: containers and VMs get new addresses on every restart.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load distribution`}),`: callers can spread requests over all healthy instances.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resilience`}),`: failed instances drop out of the registry automatically.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`types`,children:`Types`}),`
`,t.jsx(n.h3,{id:`client-side-discovery`,children:`Client-side discovery`}),`
`,t.jsxs(n.p,{children:[`The client queries the registry, gets the list of instances and `,t.jsx(n.strong,{children:`chooses one itself`}),` using a load balancing algorithm. Classic example: `,t.jsx(n.strong,{children:`Netflix Eureka + Ribbon`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant O as Order service
  participant R as Registry (Eureka)
  participant P as Payment instance 2
  Note over P,R: Instances register on startup and send heartbeats
  O->>R: Where is payment-service?
  R-->>O: 10.0.1.5, 10.0.2.7, 10.0.3.9
  Note over O: Client-side LB (round robin) picks 10.0.2.7, caches the list
  O->>P: POST /charge
  P-->>O: 200 OK
`})}),`
`,t.jsx(n.h3,{id:`server-side-discovery`,children:`Server-side discovery`}),`
`,t.jsxs(n.p,{children:[`The client calls a `,t.jsx(n.strong,{children:`stable address`}),` (load balancer, virtual IP or DNS name). The LB or proxy queries the registry and forwards the request. Examples: `,t.jsx(n.strong,{children:`AWS ELB with ECS/EKS`}),`, `,t.jsx(n.strong,{children:`Kubernetes Service + kube-proxy`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant O as Order service
  participant L as LB / kube-proxy
  participant R as Registry (K8s API / ELB targets)
  participant P as Payment pod
  R-->>L: Watch: healthy endpoints changed
  O->>L: POST payment-service/charge
  Note over L: Picks a healthy endpoint
  L->>P: Forward request
  P-->>L: 200 OK
  L-->>O: 200 OK
`})}),`
`,t.jsx(i,{items:[{title:`Client-side discovery`,tagline:`Caller asks registry and picks`,points:[`No extra hop, client connects directly`,`Smart per-client balancing (zone-aware, retries)`,`Discovery logic in every client, per language`,`Examples: Eureka + Ribbon, Consul client, gRPC xDS`]},{title:`Server-side discovery`,tagline:`Caller hits LB, LB picks`,points:[`Clients stay simple, any language works`,`Central place for routing policy`,`Extra hop, and the LB must be highly available`,`Examples: AWS ELB, Kubernetes Service, Consul + Envoy`]}]}),`
`,t.jsx(n.h2,{id:`registration-patterns`,children:`Registration patterns`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Self-registration vs third-party registration
flowchart LR
  subgraph Self ["Self-registration"]
    S1[Service instance] -->|"register + heartbeat"| Reg1[("Registry")]
  end
  subgraph Third ["Third-party registration"]
    S2[Service instance]
    Reg2[("Registry")]
    Rar["Registrar (K8s endpoint controller / Registrator)"]
    Orch["Orchestrator / Docker events"] --> Rar
    Rar -->|"watch, then register / deregister"| Reg2
    Rar -. health check .-> S2
  end
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-registration`}),`: the instance registers itself and sends heartbeats (Eureka client). Simple, but every service needs registry code, and a crashed instance lingers until its lease expires.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Third-party registration`}),`: a separate component watches the platform and updates the registry (Kubernetes EndpointSlice controller, Registrator for Docker, Consul agent, ECS updating Cloud Map). Services stay unaware of discovery.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`tools`,children:`Tools`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Netflix Eureka`}),t.jsx(n.td,{children:`AP registry, client-side`}),t.jsx(n.td,{children:`Heartbeats, self-preservation mode, Spring Cloud integration`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HashiCorp Consul`}),t.jsx(n.td,{children:`Registry + KV + mesh`}),t.jsx(n.td,{children:`Health checks, DNS and HTTP API, Consul Connect with Envoy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`etcd`}),t.jsx(n.td,{children:`Consistent KV store (Raft)`}),t.jsx(n.td,{children:`Backbone of Kubernetes, watches for changes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache ZooKeeper`}),t.jsx(n.td,{children:`Consistent coordination (ZAB)`}),t.jsx(n.td,{children:`Ephemeral nodes for registration, used by older Kafka, Dubbo`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kubernetes DNS (CoreDNS)`}),t.jsx(n.td,{children:`DNS-based, server-side`}),t.jsx(n.td,{children:`Every Service gets a DNS name and ClusterIP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AWS Cloud Map`}),t.jsx(n.td,{children:`Managed registry`}),t.jsx(n.td,{children:`DNS or API lookup, integrates with ECS`})]})]})]}),`
`,t.jsx(n.h2,{id:`discovery-patterns`,children:`Discovery patterns`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registry + client SDK`}),`: the app embeds a library (Eureka client, Consul SDK) that reads the registry and balances.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registry + proxy`}),`: a sidecar or node proxy does lookup and balancing (Consul + Envoy, Istio). The app just calls `,t.jsx(n.code,{children:`localhost`}),` or the service name.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS-based`}),`: service name resolves to instance IPs (or a virtual IP). Universal and simple, but `,t.jsx(n.strong,{children:`TTL caching`}),` delays updates, clients may cache longer than the TTL, and DNS carries no health or weight metadata.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`xds-control-plane`,children:`xDS control plane`}),`
`,t.jsxs(n.p,{children:[`Modern proxies are fed by a `,t.jsx(n.strong,{children:`control plane`}),` over the `,t.jsx(n.strong,{children:`xDS APIs`}),` (Envoy's discovery protocol: listeners, routes, clusters, endpoints). Istio, Consul and others watch the registry and push endpoint changes to every Envoy within seconds. `,t.jsx(n.strong,{children:`Proxyless gRPC`}),` clients can speak xDS directly, giving client-side discovery without a sidecar.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Control plane watches the registry and pushes endpoints to proxies over xDS
flowchart TB
  K8s[("Kubernetes API / Consul catalog")] --> CP["Control plane: istiod / Consul"]
  CP -->|"xDS: clusters + endpoints"| E1[Envoy sidecar A]
  CP -->|xDS| E2[Envoy sidecar B]
  CP -->|xDS| G[Proxyless gRPC client]
  E1 --> App1[Order service]
  E2 --> App2[Payment service]
`})}),`
`,t.jsx(n.h2,{id:`kubernetes-in-practice`,children:`Kubernetes in practice`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`Service`}),` gives a stable name and ClusterIP to a set of pods selected by labels.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`EndpointSlice`}),` controller tracks ready pods (based on `,t.jsx(n.strong,{children:`readiness probes`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`kube-proxy`}),` (iptables / IPVS) or an eBPF data plane (Cilium) routes ClusterIP traffic to a pod.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CoreDNS`}),` resolves names like `,t.jsx(n.code,{children:`auth-service.default.svc.cluster.local`}),` (service.namespace.svc.cluster-domain).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Headless Services`}),` (no ClusterIP) return pod IPs directly, for client-side balancing or stateful sets.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`walkthrough-register-check-call-fail`,children:`Walkthrough: register, check, call, fail`}),`
`,t.jsx(n.p,{children:`The same lifecycle happens in every registry. Here it is with Consul; in Kubernetes the kubelet's readiness probe plays the health check role and the EndpointSlice controller does the registering and removing.`}),`
`,t.jsx(c,{title:`Instance registers with Consul, gets called, a peer dies and is removed`,height:340,nodes:[{id:`order`,label:`Order service`,sub:`caller`,x:12,y:60,kind:`service`},{id:`consul`,label:`Consul`,sub:`agent + servers`,x:50,y:16,kind:`db`},{id:`pay1`,label:`payment-1`,sub:`10.0.1.5:8080`,x:86,y:42,kind:`service`},{id:`pay2`,label:`payment-2`,sub:`10.0.2.7:8080 (new)`,x:86,y:84,kind:`service`}],steps:[{from:`pay2`,to:`consul`,label:`PUT /v1/agent/service/register`,detail:`A new payment instance starts and registers with its local Consul agent: service name payment, its address and port, and an HTTP health check every 10 s.`},{from:`consul`,to:`pay2`,label:`GET /health`,detail:`The agent runs the check. Until it passes, the instance is registered but not returned to callers asking for healthy instances.`},{from:`pay2`,to:`consul`,label:`200 OK -> passing`,tone:`ok`,detail:`The check passes. The agent syncs the status to the Consul servers, and payment-2 is now in the healthy set.`},{from:`order`,to:`consul`,label:`GET /v1/health/service/payment?passing`,detail:`The order service asks for healthy payment instances (or resolves payment.service.consul over DNS). It caches the answer and keeps a blocking query open for changes.`},{from:`consul`,to:`order`,label:`[10.0.1.5, 10.0.2.7]`,tone:`ok`,detail:`Both instances are healthy. The caller balances requests between them itself: this is client-side discovery.`},{from:`order`,to:`pay2`,label:`POST /charge`,detail:`Round robin picks payment-2 for this request. The caller connects directly; the registry is not on the request path.`},{from:`pay2`,to:`order`,label:`200 OK`,tone:`ok`,detail:`The new instance is serving real traffic seconds after it started.`},{from:`consul`,to:`pay1`,label:`GET /health -> timeout`,tone:`bad`,detail:`The payment-1 process has crashed. Its health check times out and the agent marks the service critical.`},{from:`consul`,to:`consul`,label:`payment-1 critical: filtered out`,tone:`warn`,detail:`Critical instances are no longer returned by passing queries. If it stays critical past DeregisterCriticalServiceAfter, it is removed from the catalog entirely.`},{from:`consul`,to:`order`,label:`blocking query: [10.0.2.7]`,tone:`ok`,detail:`The open blocking query returns right away with the new list, so the caller stops sending to the dead instance. Retries cover requests that were in flight during the gap.`}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Services scale and move without config changes`,`Automatic failover: unhealthy instances drop out`,`Enables client-side or proxy load balancing`,`Foundation for service meshes and zero-downtime deploys`],cons:[`The registry is critical infrastructure and must be highly available`,`Stale data: caches and TTLs can route to dead instances briefly`,`Client-side discovery needs libraries in every language`,`Extra operational complexity (Consul, etcd, ZooKeeper clusters)`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run the registry as a `,t.jsx(n.strong,{children:`cluster`}),` (3 or 5 nodes) across zones.`]}),`
`,t.jsxs(n.li,{children:[`Combine `,t.jsx(n.strong,{children:`active health checks`}),` with registration; never trust registration alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` registry results on clients so they survive a registry outage.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`graceful shutdown`}),`: deregister first, drain in-flight requests, then stop.`]}),`
`,t.jsx(n.li,{children:`Keep DNS TTLs short where DNS is used, and know your client's DNS caching behaviour (JVM caches DNS by default).`}),`
`,t.jsxs(n.li,{children:[`Pair discovery with `,t.jsx(n.strong,{children:`retries, timeouts and circuit breakers`}),`, because lists are always slightly stale.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: built `,t.jsx(n.strong,{children:`Eureka`}),` for client-side discovery of thousands of AWS instances, paired with Ribbon for client load balancing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes`}),`: a pod calls `,t.jsx(n.code,{children:`auth-service.default.svc.cluster.local`}),`; CoreDNS returns the ClusterIP and kube-proxy forwards to a ready pod.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS Cloud Map`}),`: ECS tasks register automatically, and other services find them by DNS name or API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consul + Envoy`}),`: HashiCorp Consul registry feeding Envoy sidecars for discovery, mTLS and routing.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sidecarless / ambient mesh`}),`: `,t.jsx(n.strong,{children:`Istio ambient mode reached GA in Istio 1.24 (November 2024)`}),`. A per-node `,t.jsx(n.code,{children:`ztunnel`}),` handles L4 and mTLS, with optional waypoint proxies for L7, so discovery and routing no longer need a sidecar in every pod. Cilium offers a similar sidecarless model using eBPF.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes Gateway API + GAMMA`}),`: the Gateway API, which replaced Ingress, now also describes `,t.jsx(n.strong,{children:`east-west mesh routing`}),` (the GAMMA initiative). Mesh support became standard in Gateway API v1.1 (2024), so routes can be written once and implemented by Istio, Linkerd, Cilium and others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spring Cloud on Kubernetes`}),`: Netflix Ribbon has been in maintenance mode since around 2019 and was removed from Spring Cloud in favour of `,t.jsx(n.strong,{children:`Spring Cloud LoadBalancer`}),`. Many teams now drop Eureka on Kubernetes and use native Services and DNS (or Spring Cloud Kubernetes).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`xDS everywhere`}),`: proxyless gRPC and multiple meshes standardise on xDS as the common discovery protocol.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Service discovery`}),t.jsx(n.th,{children:`Plain DNS`}),t.jsx(n.th,{children:`Load balancer`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Update speed`}),t.jsx(n.td,{children:`Seconds, via watches or heartbeats`}),t.jsx(n.td,{children:`Limited by TTL and client caching`}),t.jsx(n.td,{children:`Depends on its target registry`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Health awareness`}),t.jsx(n.td,{children:`Built-in`}),t.jsx(n.td,{children:`None (unless the DNS provider adds checks)`}),t.jsx(n.td,{children:`Built-in health checks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata`}),t.jsx(n.td,{children:`Version, zone, weights, tags`}),t.jsx(n.td,{children:`Very limited (SRV records)`}),t.jsx(n.td,{children:`Target groups, weights`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who picks the instance`}),t.jsx(n.td,{children:`Client or proxy`}),t.jsx(n.td,{children:`Client (first IP, usually)`}),t.jsx(n.td,{children:`The LB`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`phone directory that updates itself`}),`. Instead of memorising a friend's number (hard-coded IP), you look them up by name. When they change numbers (new instance), the directory updates. If they stop answering (failed health check), the directory removes them so you do not waste a call.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is service discovery and why is it needed?`,children:t.jsxs(n.p,{children:[`Service discovery lets services find each other `,t.jsx(n.strong,{children:`by name`}),` instead of by hard-coded address. It is needed because in cloud and container environments instances are `,t.jsx(n.strong,{children:`ephemeral`}),`: autoscaling, deploys and failures constantly change IPs. Discovery provides registration, lookup and health checking so callers always reach healthy instances, which enables dynamic scaling, load distribution and resilience.`]})}),`
`,t.jsx(s,{q:`Client-side vs server-side discovery: what is the difference?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side`}),`: the client queries the registry, gets all instances and picks one with its own load balancing (Eureka + Ribbon, gRPC xDS). No extra hop and smart balancing, but discovery code is needed in every client and language.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-side`}),`: the client calls a stable endpoint (LB, ClusterIP), and the LB or proxy looks up the registry and forwards (AWS ELB, Kubernetes Service). Clients stay simple, but there is an extra hop and the LB must be highly available.`]}),`
`]})}),`
`,t.jsx(s,{q:`How does service discovery work in Kubernetes?`,children:t.jsxs(n.p,{children:[`Pods are selected by labels into a `,t.jsx(n.strong,{children:`Service`}),`, which gets a stable `,t.jsx(n.strong,{children:`ClusterIP`}),` and a DNS name like `,t.jsx(n.code,{children:`auth-service.default.svc.cluster.local`}),`. The `,t.jsx(n.strong,{children:`EndpointSlice controller`}),` keeps the list of `,t.jsx(n.strong,{children:`ready`}),` pods (based on readiness probes). `,t.jsx(n.strong,{children:`CoreDNS`}),` resolves the name to the ClusterIP, and `,t.jsx(n.strong,{children:`kube-proxy`}),` (iptables/IPVS) or an eBPF data plane like Cilium routes the connection to a ready pod. It is server-side discovery with third-party registration; services never register themselves.`]})}),`
`,t.jsx(s,{q:`What happens if the service registry goes down?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Clients should keep working from their `,t.jsx(n.strong,{children:`cached`}),` instance lists (Eureka clients cache locally; Envoy keeps its last config).`]}),`
`,t.jsx(n.li,{children:`New instances cannot register and dead ones are not removed, so lists slowly go stale. Retries and outlier detection help route around dead ones.`}),`
`,t.jsxs(n.li,{children:[`Eureka's `,t.jsx(n.strong,{children:`self-preservation`}),` mode stops evicting instances when it loses many heartbeats at once, assuming a network problem rather than mass failure.`]}),`
`,t.jsxs(n.li,{children:[`The fix is to run the registry as a `,t.jsx(n.strong,{children:`highly available cluster`}),` so this rarely happens.`]}),`
`]})}),`
`,t.jsx(s,{q:`How do you make service discovery highly available?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run the registry as a `,t.jsx(n.strong,{children:`multi-node cluster`}),` across availability zones: etcd, Consul and ZooKeeper use Raft or ZAB with 3 or 5 nodes for quorum; Eureka uses peer replication.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side caching`}),` so a registry outage does not stop traffic.`]}),`
`,t.jsxs(n.li,{children:[`Health checks plus `,t.jsx(n.strong,{children:`lease / TTL expiry`}),` so dead instances are removed.`]}),`
`,t.jsxs(n.li,{children:[`Choose consistency carefully: Eureka is `,t.jsx(n.strong,{children:`AP`}),` (available, possibly stale), etcd/ZooKeeper are `,t.jsx(n.strong,{children:`CP`}),` (consistent, may refuse writes without quorum). For discovery, slightly stale but available is usually preferred.`]}),`
`]})}),`
`,t.jsx(s,{q:`Service discovery vs DNS: why not just use DNS?`,children:t.jsxs(n.p,{children:[`DNS is a form of discovery and is used widely (Kubernetes, Cloud Map), but plain DNS has limits: `,t.jsx(n.strong,{children:`TTL caching`}),` delays updates and many clients cache longer than the TTL, there is `,t.jsx(n.strong,{children:`no health awareness`}),` by default, little `,t.jsx(n.strong,{children:`metadata`}),` (version, zone, weight), and clients usually just take the first IP, so balancing is poor. A dedicated registry pushes changes in seconds, carries health and metadata, and supports smarter balancing. Kubernetes avoids most DNS issues by resolving to a stable ClusterIP and letting kube-proxy handle the changing pods.`]})}),`
`,t.jsx(s,{q:`Self-registration vs third-party registration?`,children:t.jsxs(n.p,{children:[`In `,t.jsx(n.strong,{children:`self-registration`}),` the instance registers itself and sends heartbeats (Eureka client). It is simple, but couples every service to the registry and leaves crashed instances listed until the lease expires. In `,t.jsx(n.strong,{children:`third-party registration`}),` a separate registrar watches the platform and updates the registry (Kubernetes endpoint controller, Registrator, ECS with Cloud Map). Services stay discovery-agnostic and registration is consistent across languages.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Service discovery = `,t.jsx(n.strong,{children:`a live, health-checked directory of service instances`}),`. In interviews, contrast client-side and server-side discovery, explain registration and health checks, walk through Kubernetes Services and DNS, and say how clients survive a registry outage (caching, HA cluster).`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};