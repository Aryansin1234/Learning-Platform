import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Service Mesh`,summary:`A dedicated infrastructure layer that handles service-to-service traffic: mTLS, retries, timeouts, traffic splitting and telemetry, without changing application code.`,level:`Intermediate`,tags:[`Istio`,`Envoy`,`Linkerd`,`Cilium`,`ambient mesh`,`sidecar`,`mTLS`,`xDS`,`SPIFFE`],order:6};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A service mesh moves networking concerns (encryption, identity, retries, timeouts, load balancing, traffic shifting, metrics and traces) out of every service and into proxies managed by a central `,t.jsx(n.strong,{children:`control plane`}),`. The classic design puts an `,t.jsx(n.strong,{children:`Envoy sidecar`}),` next to each pod; newer `,t.jsx(n.strong,{children:`sidecarless`}),` designs (Istio ambient, Cilium) use per-node proxies to cut cost. It is powerful, but it is extra infrastructure that you should adopt only when you have the problems it solves.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`service mesh`}),` is an infrastructure layer that controls and observes `,t.jsx(n.strong,{children:`east-west traffic`}),` (service to service inside your platform). It has two halves:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data plane`}),`: proxies that sit in the request path and actually move bytes. They terminate and originate mTLS, apply retries and timeouts, balance load and emit telemetry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control plane`}),`: a central component that does not touch requests. It watches the platform (Kubernetes Services, endpoints, mesh policy objects), issues certificates and pushes configuration to the proxies, usually over Envoy's `,t.jsx(n.strong,{children:`xDS`}),` APIs.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The control plane configures proxies; requests only pass through the data plane
flowchart TB
  subgraph CP [Control plane]
    ISTIOD["istiod: config, service discovery, CA"]
  end
  subgraph PA ["Pod: checkout"]
    A[checkout app] <--> EA[Envoy sidecar]
  end
  subgraph PB ["Pod: orders"]
    EB[Envoy sidecar] <--> B[orders app]
  end
  EA ==>|"mTLS"| EB
  ISTIOD -. "xDS config + certs" .-> EA
  ISTIOD -. "xDS config + certs" .-> EB
  K[Kubernetes API] --> ISTIOD
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`With dozens of services written in several languages, every team would otherwise re-implement the same things in libraries: TLS, retries with backoff, circuit breaking, metrics, tracing headers. Libraries drift between languages and versions. A mesh gives you:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uniform security`}),`: mutual TLS everywhere and identity-based authorisation ('orders may call payments, nothing else may').`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uniform reliability`}),`: timeouts, retries and outlier detection configured as policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uniform observability`}),`: request rate, errors and latency for every hop, with no code changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Traffic control`}),`: canary and blue-green splits, header-based routing, fault injection, mirroring.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`data-plane-models`,children:`Data plane models`}),`
`,t.jsx(n.h3,{id:`sidecar`,children:`Sidecar`}),`
`,t.jsx(n.p,{children:`Each pod gets a proxy container (Envoy for Istio, a Rust micro-proxy for Linkerd). An init container or CNI plugin sets up iptables rules so all inbound and outbound pod traffic is redirected through the proxy. The app talks plain HTTP to localhost; the proxy handles the rest.`}),`
`,t.jsx(n.h3,{id:`ambient--sidecarless`,children:`Ambient / sidecarless`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Istio ambient mode`}),` (GA in Istio 1.24, November 2024) splits the data plane in two layers:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ztunnel`}),`: a lightweight Rust proxy run as a DaemonSet, one per node. It handles L4 only: mTLS, identity, L4 authorisation and TCP telemetry, tunnelling traffic between nodes over `,t.jsx(n.strong,{children:`HBONE`}),` (HTTP CONNECT over mTLS).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`waypoint proxy`}),`: an optional Envoy deployment per namespace or service account, added only where you need L7 features (HTTP routing, retries, L7 authorisation).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Cilium`}),` uses eBPF in the kernel for L3/L4 and a shared per-node Envoy for L7, with optional transparent encryption via WireGuard or IPsec.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Ambient: L4 security on every node, L7 only where a waypoint is deployed
flowchart LR
  subgraph N1 [Node 1]
    A[checkout pod] --> Z1[ztunnel]
  end
  subgraph N2 [Node 2]
    Z2[ztunnel] --> B[orders pod]
  end
  Z1 ==>|"HBONE mTLS"| W["waypoint (Envoy, L7)"]
  W ==>|"HBONE mTLS"| Z2
  Z1 -. "L4 only, no waypoint" .-> Z2
`})}),`
`,t.jsx(i,{items:[{title:`Sidecar mesh`,tagline:`One proxy per pod`,points:[`Full L7 features for every workload`,`Strong per-pod isolation of proxy config and failures`,`CPU and memory cost multiplies by pod count`,`Upgrading the proxy means restarting pods`,`Istio sidecar mode, Linkerd`]},{title:`Ambient / sidecarless`,tagline:`Shared per-node L4 proxy, optional L7`,points:[`Much lower resource use; no pod restarts to join`,`Pay for L7 only where you need it`,`Node proxy is shared, so isolation is per node not per pod`,`Newer, smaller operational track record`,`Istio ambient, Cilium service mesh`]}]}),`
`,t.jsx(n.h2,{id:`how-a-call-flows-through-the-mesh`,children:`How a call flows through the mesh`}),`
`,t.jsx(c,{title:`checkout calls orders through Envoy sidecars`,height:380,nodes:[{id:`cp`,label:`istiod`,sub:`control plane`,x:34,y:14,kind:`worker`},{id:`app`,label:`checkout app`,sub:`container`,x:9,y:58,kind:`service`},{id:`ea`,label:`Envoy sidecar`,sub:`checkout pod`,x:34,y:58,kind:`lb`},{id:`b1`,label:`orders pod 1`,sub:`Envoy + app`,x:66,y:24,kind:`service`},{id:`b2`,label:`orders pod 2`,sub:`Envoy + app`,x:66,y:84,kind:`service`},{id:`prom`,label:`Prometheus`,sub:`metrics`,x:90,y:54,kind:`db`}],steps:[{from:`cp`,to:`ea`,label:`xDS: routes, endpoints + SDS cert`,detail:`Before any request, istiod pushes the orders endpoints, the retry policy and a short-lived X.509 certificate carrying the SPIFFE ID of the checkout service account.`},{from:`app`,to:`ea`,label:`GET http://orders:8080/o/7`,detail:`The app sends plain HTTP. iptables rules in the pod redirect the outbound connection to the sidecar on port 15001.`},{from:`ea`,to:`b1`,label:`TLS ClientHello + client cert`,detail:`The sidecar picks an endpoint and opens mutual TLS to the orders sidecar, presenting its own certificate.`},{from:`b1`,to:`ea`,label:`cert spiffe://…/sa/orders`,tone:`ok`,detail:`Both sides verify each other against the mesh CA. The client checks it reached orders; the server checks AuthorizationPolicy allows checkout.`},{from:`ea`,to:`b1`,label:`GET /o/7 over mTLS`,detail:`The request travels encrypted. The receiving sidecar forwards it to the orders app on localhost.`},{from:`b1`,to:`ea`,label:`503 Service Unavailable`,tone:`bad`,detail:`Pod 1 is overloaded and returns 503.`},{from:`ea`,to:`b2`,label:`retry 1: GET /o/7`,tone:`warn`,detail:`The VirtualService says attempts 3, perTryTimeout 2s, retryOn 5xx. Envoy waits a short jittered backoff and retries, normally on a different endpoint.`},{from:`b2`,to:`ea`,label:`200 OK`,tone:`ok`,detail:`Pod 2 answers within the per-try timeout.`},{from:`ea`,to:`app`,label:`200 OK`,tone:`ok`,detail:`The app sees a single successful response and never knew about the retry.`},{from:`prom`,to:`ea`,label:`scrape :15020/stats/prometheus`,detail:`Both sidecars recorded istio_requests_total and request duration with source, destination and response code labels, and emitted trace spans.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Sequence view of the same request, including the retry
sequenceDiagram
  autonumber
  participant A as checkout app
  participant EA as Envoy (checkout)
  participant E1 as Envoy (orders-1)
  participant E2 as Envoy (orders-2)
  A->>EA: GET /o/7 (plain HTTP, localhost)
  EA->>E1: mTLS handshake + GET /o/7
  E1-->>EA: 503
  Note over EA: retryOn 5xx, backoff with jitter
  EA->>E2: GET /o/7 (mTLS)
  E2-->>EA: 200 OK
  EA-->>A: 200 OK
  Note over EA,E2: Both proxies emit metrics, access logs, spans
`})}),`
`,t.jsx(n.p,{children:`Retries and timeout policy in Istio look like this:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: orders
spec:
  hosts: [orders]
  http:
    - timeout: 5s
      retries:
        attempts: 3
        perTryTimeout: 2s
        retryOn: 5xx,reset,connect-failure
      route:
        - destination: { host: orders, subset: v1 }
          weight: 90
        - destination: { host: orders, subset: v2 }
          weight: 10
`})}),`
`,t.jsx(n.h2,{id:`key-features`,children:`Key features`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Feature`}),t.jsx(n.th,{children:`What the mesh does`}),t.jsx(n.th,{children:`Watch out`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`mTLS and identity`})}),t.jsx(n.td,{children:`Issues and rotates short-lived certs per workload (SPIFFE IDs), encrypts every hop`}),t.jsxs(n.td,{children:[`Start in permissive mode, then enforce `,t.jsx(n.code,{children:`STRICT`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Authorisation`})}),t.jsx(n.td,{children:`Allow or deny by caller identity, path, method`}),t.jsx(n.td,{children:`Policies are a new place to debug denials`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Timeouts and retries`})}),t.jsx(n.td,{children:`Per-route timeouts, retry budgets, backoff`}),t.jsx(n.td,{children:`Retries at every layer multiply load; retry only idempotent calls`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Load balancing and outlier detection`})}),t.jsx(n.td,{children:`Least request, locality-aware, eject failing hosts`}),t.jsx(n.td,{children:`Tune ejection so a small pool is not emptied`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Traffic splitting`})}),t.jsx(n.td,{children:`Weighted routes, header routing, mirroring`}),t.jsx(n.td,{children:`Pairs with Argo Rollouts or Flagger for canaries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Fault injection`})}),t.jsx(n.td,{children:`Add delays or errors to test resilience`}),t.jsx(n.td,{children:`Keep out of production by default`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Observability`})}),t.jsx(n.td,{children:`RED metrics, access logs, trace spans per hop`}),t.jsx(n.td,{children:`Apps must still forward trace headers`})]})]})]}),`
`,t.jsx(n.h2,{id:`mesh-options`,children:`Mesh options`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Istio`}),t.jsx(n.th,{children:`Linkerd`}),t.jsx(n.th,{children:`Cilium service mesh`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data plane`}),t.jsx(n.td,{children:`Envoy sidecars or ambient (ztunnel + waypoint)`}),t.jsx(n.td,{children:`Rust micro-proxy sidecars`}),t.jsx(n.td,{children:`eBPF plus per-node Envoy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strengths`}),t.jsx(n.td,{children:`Most features, multicluster, Gateway API support`}),t.jsx(n.td,{children:`Simplicity, low latency, small footprint`}),t.jsx(n.td,{children:`Combines CNI, network policy and mesh`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trade-off`}),t.jsx(n.td,{children:`Most concepts to learn`}),t.jsx(n.td,{children:`Fewer L7 features; stable builds come from Buoyant`}),t.jsx(n.td,{children:`L7 via shared node proxy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Governance`}),t.jsx(n.td,{children:`CNCF graduated`}),t.jsx(n.td,{children:`CNCF graduated`}),t.jsx(n.td,{children:`CNCF graduated`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Others: `,t.jsx(n.strong,{children:`Consul service mesh`}),` (HashiCorp, works across VMs and Kubernetes), `,t.jsx(n.strong,{children:`AWS App Mesh`}),` (being discontinued in 2026; AWS points users to ECS Service Connect and VPC Lattice), `,t.jsx(n.strong,{children:`Kuma / Kong Mesh`}),`.`]}),`
`,t.jsx(n.h2,{id:`costs`,children:`Costs`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resources`}),`: a sidecar per pod adds CPU and memory per replica; across thousands of pods this is a noticeable bill.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: each hop goes through two proxies; usually a millisecond or less at p50, more at the tail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations`}),`: control plane upgrades, certificate authority, CRDs, and a new class of errors (a misconfigured route returns 503 with no app logs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Debugging`}),`: you now need to understand Envoy stats and access logs.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`when-you-dont-need-a-mesh`,children:`When you don't need a mesh`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`A few services, one language: a shared library or framework (gRPC interceptors, Resilience4j) is simpler.`}),`
`,t.jsx(n.li,{children:`You only need mTLS: CNI-level encryption (Cilium WireGuard) or cloud VPC encryption may be enough.`}),`
`,t.jsx(n.li,{children:`You only need north-south routing: an API gateway or Gateway API controller covers it.`}),`
`,t.jsx(n.li,{children:`The team cannot yet operate Kubernetes comfortably. Add a mesh after the basics are solid.`}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Zero-trust networking with mTLS and identity, no app changes`,`Consistent retries, timeouts and outlier detection across languages`,`Golden-signal metrics and traces for every hop out of the box`,`Fine-grained traffic control for canaries and testing`],cons:[`Extra infrastructure to run, upgrade and secure`,`Sidecar resource overhead and an extra hop of latency`,`Steep learning curve; misconfiguration can break all traffic`,`Hides network behaviour, which can make debugging harder at first`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Adopt incrementally: one namespace, permissive mTLS, observe, then enforce `,t.jsx(n.code,{children:`STRICT`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.strong,{children:`timeouts on every route`}),` and `,t.jsx(n.strong,{children:`retry budgets`}),`; never retry non-idempotent calls blindly.`]}),`
`,t.jsx(n.li,{children:`Keep retries in one layer (mesh or client), not both.`}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`Gateway API`}),` resources (`,t.jsx(n.code,{children:`HTTPRoute`}),`) for mesh routing where your mesh supports it, to stay portable.`]}),`
`,t.jsx(n.li,{children:`Use native sidecar containers (Kubernetes 1.29+) or ambient mode to avoid start-up and Job-completion problems.`}),`
`,t.jsx(n.li,{children:`Run the control plane highly available and pin its version upgrades with canary revisions.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lyft`}),` built Envoy to solve exactly these problems across its microservices, then open-sourced it in 2016; it became the data plane behind Istio and many gateways.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`eBay, Salesforce and Airbnb`}),` have spoken publicly about running Istio at large scale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Financial services`}),` use meshes mainly for enforced mTLS and auditable service-to-service authorisation.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Istio ambient mode`}),` went GA in Istio 1.24 (November 2024): ztunnel for L4 and optional waypoint proxies for L7, with no sidecars. Multicluster support for ambient has followed in later releases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateway API for mesh`}),` (the GAMMA initiative): `,t.jsx(n.code,{children:`HTTPRoute`}),` attached to a Service now configures east-west routing in Istio, Linkerd and Cilium, giving one API for ingress and mesh.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Linkerd`}),`: since early 2024, stable release builds come from Buoyant (Buoyant Enterprise for Linkerd), while the open-source project ships edge releases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes native sidecars`}),` (GA in 1.33) fixed long-standing ordering issues for sidecar proxies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS App Mesh`}),` is being discontinued (end of support September 2026), with ECS Service Connect and VPC Lattice as successors.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Service mesh`}),t.jsx(n.th,{children:`API gateway`}),t.jsx(n.th,{children:`Client library`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traffic`}),t.jsx(n.td,{children:`East-west, inside the platform`}),t.jsx(n.td,{children:`North-south, from outside`}),t.jsx(n.td,{children:`Wherever the code runs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Placement`}),t.jsx(n.td,{children:`Sidecar or node proxy`}),t.jsx(n.td,{children:`Edge of the platform`}),t.jsx(n.td,{children:`Inside the app process`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Features`}),t.jsx(n.td,{children:`mTLS, retries, splitting, telemetry`}),t.jsx(n.td,{children:`Auth, rate limits, API keys, transformation`}),t.jsx(n.td,{children:`Retries, circuit breaking, tracing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Language independent`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of an office building where every employee has a `,t.jsx(n.strong,{children:`personal assistant`}),` (sidecar) who handles all their calls: checks the caller's badge, redials if the line is busy, hangs up after a time limit and logs every call. `,t.jsx(n.strong,{children:`Head office`}),` (control plane) gives all assistants the same phone book and rules. Ambient mode replaces personal assistants with a `,t.jsx(n.strong,{children:`switchboard on each floor`}),`, plus a specialist receptionist only for departments that need one.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is the difference between the data plane and the control plane in a service mesh?`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`data plane`}),` is the set of proxies in the request path (Envoy sidecars, ztunnel, waypoints). They encrypt, route, retry and measure every request. The `,t.jsx(n.strong,{children:`control plane`}),` (istiod, Linkerd destination and identity services) is never in the request path; it watches the platform, acts as the certificate authority and pushes configuration to proxies via xDS. If the control plane goes down, existing proxies keep serving with their last config, but changes and new certificates stop.`]})}),`
`,t.jsx(s,{q:`How does mTLS work in a mesh without changing the application?`,children:t.jsxs(n.p,{children:[`Traffic is redirected to the local proxy (iptables or the CNI). The control plane issues each workload a short-lived certificate whose identity is a `,t.jsx(n.strong,{children:`SPIFFE ID`}),` derived from its Kubernetes service account, delivered via SDS and rotated automatically. When service A calls B, A's proxy and B's proxy perform a mutual TLS handshake, each verifying the other's certificate against the mesh CA. The apps speak plain HTTP over localhost. Authorisation policies then allow or deny calls based on that verified identity rather than IP addresses.`]})}),`
`,t.jsxs(s,{q:`Sidecar vs ambient mesh: what are the trade-offs?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Sidecar`}),`: a proxy per pod gives full L7 features and per-pod isolation, but resource cost scales with pod count, pods must restart to join or upgrade, and start-up ordering can be tricky.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ambient`}),`: a per-node ztunnel provides mTLS and L4 policy for everything, and you add a waypoint Envoy only where L7 is needed. Much cheaper and easier to roll out, but the node proxy is shared, and the model is newer. Many teams choose ambient for broad mTLS and use waypoints selectively.`]})]}),`
`,t.jsx(s,{q:`What are the risks of mesh retries and how do you configure them safely?`,children:t.jsxs(n.p,{children:[`Retries at several layers multiply: 3 retries at each of 3 hops can mean 27 calls to the bottom service during an incident, a `,t.jsx(n.strong,{children:`retry storm`}),`. Configure safely by: retrying only idempotent requests, setting a per-try timeout and an overall timeout, using jittered backoff, limiting retries with a budget (Envoy retry budgets or circuit breaker max retries), and keeping retries in one layer. Combine with outlier detection so failing hosts are ejected instead of retried forever.`]})}),`
`,t.jsx(s,{q:`When would you not use a service mesh?`,children:t.jsx(n.p,{children:`When the problems are not there yet: few services, one language with a good shared library, or a team still learning Kubernetes. If you only need encryption, CNI-level WireGuard or cloud network encryption may be enough. If you only need edge routing and auth, an API gateway fits. The mesh's cost (proxies, upgrades, debugging) is worth it when you have many services, polyglot teams, zero-trust requirements or need uniform telemetry.`})}),`
`,t.jsx(s,{q:`How does a mesh help with canary releases?`,children:t.jsxs(n.p,{children:[`The proxies do weighted routing at L7, so you can send 5% of requests to v2 by changing a route weight (VirtualService or `,t.jsx(n.code,{children:`HTTPRoute`}),` backendRefs weights), independent of replica counts. You can also route by header (internal users to v2 first) or mirror traffic. Mesh metrics per version feed a progressive delivery tool such as Argo Rollouts or Flagger, which raises the weight or rolls back automatically.`]})}),`
`,t.jsx(s,{q:`Does a service mesh give you distributed tracing for free?`,children:t.jsxs(n.p,{children:[`Partly. Proxies create spans for each hop and add trace headers on requests they originate. But a proxy cannot connect an incoming request to the outgoing calls the app makes while handling it. The application must `,t.jsx(n.strong,{children:`propagate`}),` the trace context (W3C `,t.jsx(n.code,{children:`traceparent`}),` or B3 headers) from inbound to outbound requests, usually through OpenTelemetry instrumentation. Without that, you get disconnected single-hop traces.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Service mesh = `,t.jsx(n.strong,{children:`proxies in the data plane, policy and certificates from the control plane`}),`. Know mTLS with SPIFFE identities, safe retries and timeouts, sidecar vs ambient trade-offs, and be ready to argue when a mesh is not worth its cost.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};