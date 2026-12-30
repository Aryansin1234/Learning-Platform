import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`API Gateway`,summary:`The front door for your APIs: one entry point that routes requests and applies auth, rate limits and other shared policies.`,level:`Core`,tags:[`reverse proxy`,`BFF`,`auth`,`routing`,`Kong`,`Envoy`,`AWS API Gateway`,`Apigee`,`Zuul`],order:3};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An API gateway is a reverse proxy that sits between clients and your backend services. Every request passes through it: it `,t.jsx(n.strong,{children:`authenticates`}),`, `,t.jsx(n.strong,{children:`rate-limits`}),`, `,t.jsx(n.strong,{children:`routes`}),` to the right service, and can `,t.jsx(n.strong,{children:`transform`}),` or `,t.jsx(n.strong,{children:`cache`}),` the response. Services stay focused on business logic while the gateway handles the cross-cutting concerns.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`API gateway`}),` is a server (often a specialised reverse proxy) that acts as the `,t.jsx(n.strong,{children:`single entry point`}),` between clients and a set of backend services. It receives every API call, applies policies such as authentication, rate limiting and logging, routes the request to the correct service, and returns the response to the client.`]}),`
`,t.jsxs(n.p,{children:[`Think of it as the `,t.jsx(n.strong,{children:`front door`}),` of a microservices system.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One public entry point, many internal services
flowchart LR
  W([Web app]) --> G
  M([Mobile app]) --> G
  P([Partner API]) --> G
  G{{API gateway}} -->|"/users"| US[User service]
  G -->|"/orders"| OS[Order service]
  G -->|"/payments"| PS[Payment service]
  G -.-> A[("Auth / IdP")]
  G -.-> R[("Rate limit store · Redis")]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single entry point`}),`: clients know one hostname instead of dozens of service addresses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Abstraction`}),`: internal services can be split, merged, renamed or moved without breaking clients.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-cutting concerns in one place`}),`:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`authentication and authorization`}),`
`,t.jsx(n.li,{children:`rate limiting and quotas`}),`
`,t.jsx(n.li,{children:`response caching`}),`
`,t.jsx(n.li,{children:`request and response transformation (headers, payload shape, versioning)`}),`
`,t.jsx(n.li,{children:`monitoring, logging and tracing`}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protocol translation`}),`: public REST/HTTP in front of internal gRPC, WebSocket upgrades, SOAP to REST for legacy systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: TLS termination, WAF rules, IP allowlists, request size limits, hiding internal topology.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant G as API gateway
  participant I as Identity provider
  participant R as Rate limiter
  participant S as Order service
  C->>G: GET /orders (Bearer JWT)
  G->>G: Validate JWT signature and expiry
  Note over G,I: JWKS keys fetched and cached from the IdP
  G->>R: Check quota for user
  R-->>G: Allowed
  G->>S: GET /orders + X-User-Id header
  S-->>G: 200 JSON
  G-->>C: 200 JSON (logged, traced)
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client`}),` sends a request to `,t.jsx(n.code,{children:`api.example.com/orders`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authentication`}),`: the gateway validates a JWT, OAuth 2.0 access token or API key. Invalid → `,t.jsx(n.code,{children:`401`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorization (coarse)`}),`: does this client or scope have access to this route? No → `,t.jsx(n.code,{children:`403`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate limiting`}),`: has this user, key or IP exceeded its quota? Yes → `,t.jsx(n.code,{children:`429`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),`: match path, host, method or header to a backend service, load-balance across its instances.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service`}),` handles the request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Response`}),` flows back, optionally transformed, compressed or cached, and the call is logged and traced.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Step through one authenticated call to see what the gateway actually sends and checks at each hop.`}),`
`,t.jsx(c,{title:`JWT check, rate limit, route, respond`,height:340,nodes:[{id:`client`,label:`Mobile app`,sub:`user 42`,x:9,y:50,kind:`client`},{id:`gw`,label:`API gateway`,sub:`Kong / Envoy`,x:38,y:50,kind:`lb`},{id:`idp`,label:`Identity provider`,sub:`JWKS endpoint`,x:66,y:16,kind:`external`},{id:`redis`,label:`Redis`,sub:`rate-limit counters`,x:66,y:84,kind:`cache`},{id:`svc`,label:`Order service`,sub:`internal`,x:89,y:50,kind:`service`}],steps:[{from:`client`,to:`gw`,label:`GET /orders · Bearer eyJhbGci...`,detail:`The app sends the access token it got from the identity provider in the Authorization header.`},{from:`gw`,to:`idp`,label:`GET /.well-known/jwks.json`,detail:`Only when the token’s key id (kid) is not in the gateway’s key cache. Normally the keys are already cached for hours.`},{from:`idp`,to:`gw`,label:`JWKS: kid k1, RSA public key`,detail:`The gateway caches the public keys. It never needs the IdP on the hot path.`},{from:`gw`,to:`gw`,label:`verify RS256 sig, exp, iss, aud`,detail:`Signature checked locally with the public key, then expiry, issuer and audience. Any failure returns 401 here.`},{from:`gw`,to:`redis`,label:`EVALSHA token_bucket rl:user:42`,detail:`One atomic Lua call checks and spends a token for user 42, shared by all gateway instances.`},{from:`redis`,to:`gw`,label:`allowed=1, remaining=99`,tone:`ok`,detail:`Under quota. Had it been 0, the gateway would answer 429 with Retry-After and stop.`},{from:`gw`,to:`svc`,label:`GET /orders + X-User-Id: 42`,detail:`Route matched on path. The gateway strips the external token or passes verified claims as headers.`},{from:`svc`,to:`gw`,label:`200 OK · application/json`,detail:`The service only does business logic: it trusts the identity the gateway forwarded.`},{from:`gw`,to:`client`,label:`200 OK + RateLimit headers`,tone:`ok`,detail:`The gateway adds rate-limit headers, compresses, logs the call and closes the trace span.`}]}),`
`,t.jsx(n.h3,{id:`request-pipeline`,children:`Request pipeline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Each request passes a chain of filters/plugins
flowchart LR
  IN([Request]) --> TLS[TLS termination]
  TLS --> AUTH{Authenticated?}
  AUTH -->|no| E401["401 Unauthorized"]
  AUTH -->|yes| RL{Within rate limit?}
  RL -->|no| E429["429 Too Many Requests"]
  RL -->|yes| CACHE{Cached?}
  CACHE -->|yes| OUT([Response])
  CACHE -->|no| ROUTE[Route + transform]
  ROUTE --> SVC[Backend service]
  SVC --> OUT
`})}),`
`,t.jsx(n.p,{children:`In Kong these steps are plugins, in Envoy they are HTTP filters, in Zuul they are filters. The order matters: reject cheap things (bad auth, over quota) before doing expensive work.`}),`
`,t.jsx(n.h2,{id:`popular-solutions`,children:`Popular solutions`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Category`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cloud-managed`}),t.jsx(n.td,{children:`AWS API Gateway, Azure API Management, Google Apigee, Google Cloud Endpoints / API Gateway`}),t.jsx(n.td,{children:`No servers to run, built-in keys, usage plans, developer portals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Open source / self-hosted`}),t.jsx(n.td,{children:`Kong, NGINX, Traefik, Envoy (and Envoy Gateway), Tyk, KrakenD`}),t.jsx(n.td,{children:`Full control, runs on Kubernetes or VMs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Service mesh (east-west)`}),t.jsx(n.td,{children:`Istio, Linkerd`}),t.jsx(n.td,{children:`Not a gateway, but often paired with one; Istio also ships an ingress gateway`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Framework-based`}),t.jsx(n.td,{children:`Spring Cloud Gateway, Netflix Zuul`}),t.jsx(n.td,{children:`Gateway logic written in application code`})]})]})]}),`
`,t.jsx(n.h2,{id:`patterns`,children:`Patterns`}),`
`,t.jsx(n.h3,{id:`backend-for-frontend-bff`,children:`Backend for Frontend (BFF)`}),`
`,t.jsxs(n.p,{children:[`Different clients need different data shapes. A `,t.jsx(n.strong,{children:`BFF`}),` is a gateway (or thin service) per client type that aggregates and tailors responses.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One BFF per client type, each calling shared services
flowchart TB
  WEB([Web]) --> BW[Web BFF]
  MOB([Mobile]) --> BM[Mobile BFF]
  TV([Smart TV]) --> BT[TV BFF]
  BW --> U[User service]
  BW --> C[Catalog service]
  BM --> U
  BM --> C
  BT --> C
`})}),`
`,t.jsx(n.p,{children:`The mobile BFF can return a compact payload in one call instead of making the phone call five services over a slow network. The cost is more code to own; keep BFFs thin and free of core business rules.`}),`
`,t.jsx(n.h3,{id:`gateway-plus-service-mesh`,children:`Gateway plus service mesh`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API gateway`}),` handles `,t.jsx(n.strong,{children:`north-south`}),` traffic: external clients into the system. Focus on API keys, user auth, quotas, public API versioning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service mesh`}),` handles `,t.jsx(n.strong,{children:`east-west`}),` traffic: service to service inside the cluster. Focus on mTLS, retries, timeouts, circuit breaking, traffic splitting, telemetry, via sidecars or node proxies.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Many systems run both: the gateway at the edge, the mesh behind it.`}),`
`,t.jsx(n.h3,{id:`gateway-aggregation-and-offloading`,children:`Gateway aggregation and offloading`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregation`}),`: one client call fans out to several services, the gateway merges the results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offloading`}),`: move TLS, auth, compression and caching out of every service into the gateway.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Single, stable entry point for all clients`,`Cross-cutting concerns (auth, rate limits, logging) implemented once`,`Hides internal services and lets them change freely`,`Protocol translation and response aggregation reduce client round trips`,`Central place for API analytics, versioning and developer portals`],cons:[`Single point of failure if not deployed redundantly`,`Extra network hop adds latency`,`Can become a bottleneck under heavy load`,`Risk of a bloated gateway full of business logic, owned by one team`,`Another critical component to configure, secure and operate`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep the gateway `,t.jsx(n.strong,{children:`stateless`}),`; store rate-limit counters and sessions in Redis or a similar store.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`multiple instances`}),` across zones behind a load balancer; use multi-region for global APIs.`]}),`
`,t.jsxs(n.li,{children:[`Put `,t.jsx(n.strong,{children:`policies, not business logic`}),` in the gateway.`]}),`
`,t.jsxs(n.li,{children:[`Validate tokens at the gateway, but still pass identity (claims or a signed internal token) to services so they can do `,t.jsx(n.strong,{children:`fine-grained authorization`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.strong,{children:`timeouts, retries with budgets and circuit breakers`}),` per route so one slow service does not exhaust gateway resources.`]}),`
`,t.jsxs(n.li,{children:[`Manage gateway config `,t.jsx(n.strong,{children:`as code`}),` (declarative YAML, Terraform, Gateway API resources) and review changes like code.`]}),`
`,t.jsxs(n.li,{children:[`Emit `,t.jsx(n.strong,{children:`metrics and distributed traces`}),` per route: latency, error rate, 429 count.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix Zuul to Zuul 2`}),`: Netflix's edge gateway routes all device traffic to backend services. Zuul 1 used blocking servlets; Zuul 2 was rebuilt on Netty with async, non-blocking I/O to handle many more concurrent connections, including long-lived ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS API Gateway + Lambda`}),`: the classic serverless stack. The gateway handles auth (Cognito, IAM, Lambda authorizers), throttling and usage plans, and invokes Lambda functions per route.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe API versioning`}),`: each account is pinned to an API version (date-based, for example `,t.jsx(n.code,{children:`2024-06-20`}),`). Requests can override it with a `,t.jsx(n.code,{children:`Stripe-Version`}),` header, and Stripe's edge layer transforms requests and responses between versions so old integrations keep working.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes Gateway API`}),` (GA since late 2023) is now the standard way to describe gateways and routes in Kubernetes, replacing Ingress. Kong, Envoy Gateway, Istio, Cilium, Traefik, NGINX and cloud providers implement it, and the `,t.jsx(n.strong,{children:`Gateway API Inference Extension`}),` adds routing for model-serving workloads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI / LLM gateways`}),`: gateways such as Kong AI Gateway, Cloudflare AI Gateway, Envoy AI Gateway and Azure API Management's AI policies sit in front of model providers. They rate-limit by `,t.jsx(n.strong,{children:`tokens`}),` rather than requests, route between models and providers, cache responses, track cost and apply prompt guardrails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GraphQL federation`}),`: a router (for example Apollo Router) composes subgraphs owned by different teams into one schema, acting as a gateway for GraphQL APIs. The GraphQL Foundation is working on an open Composite Schemas specification.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP gateways for AI agents`}),`: as AI agents call tools through the Model Context Protocol, several gateway vendors have started offering MCP proxying, applying the usual gateway concerns (auth, allowlists, logging, rate limits) to agent tool calls. This category is new and still settling.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`API gateway`}),t.jsx(n.th,{children:`Load balancer`}),t.jsx(n.th,{children:`Service mesh`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traffic`}),t.jsx(n.td,{children:`North-south (client → system)`}),t.jsx(n.td,{children:`Any, usually client → servers`}),t.jsx(n.td,{children:`East-west (service → service)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main job`}),t.jsx(n.td,{children:`Manage APIs with policies`}),t.jsx(n.td,{children:`Spread traffic over healthy servers`}),t.jsx(n.td,{children:`Secure and observe service-to-service calls`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical features`}),t.jsx(n.td,{children:`Auth, rate limits, transformation, API keys, versioning`}),t.jsx(n.td,{children:`Health checks, algorithms, TLS`}),t.jsx(n.td,{children:`mTLS, retries, circuit breaking, traffic split`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Awareness`}),t.jsx(n.td,{children:`API and consumer aware`}),t.jsx(n.td,{children:`Connection or request aware`}),t.jsx(n.td,{children:`Service identity aware`})]})]})]}),`
`,t.jsx(i,{items:[{title:`AWS API Gateway`,tagline:`Managed, pay per request`,points:[`No servers to run, scales automatically`,`Built-in API keys, usage plans, Cognito and IAM auth`,`Native Lambda integration`,`Per-request pricing gets expensive at high volume; limits on payload size and timeouts`]},{title:`NGINX (or Kong on NGINX)`,tagline:`Self-hosted, you operate it`,points:[`Very fast, low cost per request at scale`,`Runs anywhere: on-prem, any cloud, Kubernetes`,`Fully customisable with config, Lua or plugins`,`You handle scaling, HA, upgrades and security patches`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`office receptionist`}),`. Visitors (requests) never wander the building looking for the right desk. The receptionist checks their ID (authentication), confirms they have an appointment (authorization), turns people away when too many arrive at once (rate limiting), and sends each visitor to the right department (routing). The departments can move floors without visitors noticing.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`What is an API gateway and why use one?`,children:[t.jsxs(n.p,{children:[`An API gateway is a reverse proxy that is the single entry point for clients into a set of backend services. It routes requests and applies shared policies: `,t.jsx(n.strong,{children:`authentication, authorization, rate limiting, caching, transformation, protocol translation, logging and monitoring`}),`.`]}),t.jsx(n.p,{children:`Why: clients get one stable endpoint, services are decoupled from clients, cross-cutting logic is written once instead of in every service, and the internal topology stays hidden.`})]}),`
`,t.jsxs(s,{q:`API gateway vs load balancer: what is the difference?`,children:[t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`load balancer`}),` distributes traffic across healthy instances of a service; it cares about servers and connections. An `,t.jsx(n.strong,{children:`API gateway`}),` manages APIs; it cares about `,t.jsx(n.strong,{children:`who`}),` is calling `,t.jsx(n.strong,{children:`which`}),` API and applies policies (auth, quotas, transformations, versioning) before routing to the right service.`]}),t.jsx(n.p,{children:`They are complementary: a load balancer usually sits in front of the gateway instances, and the gateway itself load-balances across instances of each backend service.`})]}),`
`,t.jsx(s,{q:`How does an API gateway handle authentication?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The client obtains a token from an `,t.jsx(n.strong,{children:`identity provider`}),` (OAuth 2.0 / OIDC: Cognito, Auth0, Okta, Keycloak) or uses an `,t.jsx(n.strong,{children:`API key`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The gateway `,t.jsx(n.strong,{children:`validates`}),` it on every request: for JWTs it checks signature (with cached JWKS public keys), expiry, issuer and audience; for opaque tokens it calls the IdP's introspection endpoint (and caches the result); for API keys it looks them up.`]}),`
`,t.jsxs(n.li,{children:[`It rejects bad requests with `,t.jsx(n.code,{children:`401`}),` and out-of-scope ones with `,t.jsx(n.code,{children:`403`}),`.`]}),`
`,t.jsx(n.li,{children:`It forwards identity to services as headers or a signed internal token, so services can do fine-grained authorization without re-parsing external credentials.`}),`
`,t.jsxs(n.li,{children:[`For service-to-service trust behind the gateway, use `,t.jsx(n.strong,{children:`mTLS`}),`.`]}),`
`]})}),`
`,t.jsx(s,{q:`How do you scale an API gateway?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Make it `,t.jsx(n.strong,{children:`stateless`}),` so any instance can serve any request.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`many instances`}),` across availability zones behind an L4/L7 `,t.jsx(n.strong,{children:`load balancer`}),`, with autoscaling on CPU or request rate.`]}),`
`,t.jsxs(n.li,{children:[`Keep shared state in a fast store: `,t.jsx(n.strong,{children:`Redis`}),` for rate-limit counters, a cache for token introspection results.`]}),`
`,t.jsxs(n.li,{children:[`Validate JWTs `,t.jsx(n.strong,{children:`locally`}),` instead of calling the IdP per request.`]}),`
`,t.jsxs(n.li,{children:[`Go `,t.jsx(n.strong,{children:`multi-region`}),` with GeoDNS or anycast for global users.`]}),`
`,t.jsx(n.li,{children:`Use async, non-blocking gateways (Envoy, NGINX, Zuul 2) for high concurrency, and cache responses where possible.`}),`
`]})}),`
`,t.jsx(s,{q:`What are the main challenges of using an API gateway?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single point of failure`}),`: needs redundancy across zones and regions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: an extra hop plus policy processing on every request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bottleneck`}),`: all traffic passes through it, so it must scale well.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bloat`}),`: teams push business logic into it until it becomes a monolith owned by one team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operational complexity`}),`: config sprawl, plugin versions, certificate rotation, debugging across the gateway and services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coupling`}),` if every service change needs a gateway change; mitigate with self-service, config-as-code routing.`]}),`
`]})}),`
`,t.jsxs(s,{q:`API gateway vs service mesh: what is the difference?`,children:[t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`gateway`}),` handles `,t.jsx(n.strong,{children:`north-south`}),` traffic: external clients entering the system. It focuses on consumer-facing concerns such as API keys, user authentication, quotas, public versioning and developer portals.`]}),t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`service mesh`}),` (Istio, Linkerd) handles `,t.jsx(n.strong,{children:`east-west`}),` traffic between services, using sidecar or node-level proxies. It focuses on mTLS, service identity, retries, timeouts, circuit breaking, traffic shifting and telemetry.`]}),t.jsx(n.p,{children:`Most large systems use both: gateway at the edge, mesh inside.`})]}),`
`,t.jsxs(s,{q:`AWS API Gateway vs NGINX: when would you pick each?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`AWS API Gateway`}),`: fully managed, scales automatically, built-in API keys, usage plans, Cognito/IAM auth and Lambda integration. Great for serverless and moderate traffic. Downsides: per-request cost at high volume, AWS lock-in, payload and timeout limits.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`NGINX`}),` (or Kong, built on NGINX): self-hosted, very fast and cheap per request at scale, runs anywhere, highly customisable. Downsides: you own scaling, HA, patching and building features like developer portals and usage analytics.`]}),t.jsx(n.p,{children:`Rule of thumb: managed for speed of delivery and serverless; self-hosted for very high throughput, portability or deep customisation.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`API gateway = `,t.jsx(n.strong,{children:`front door with policies`}),`. In interviews mention single entry point, auth at the edge, rate limiting with a shared store, routing and protocol translation, BFF for different clients, gateway (north-south) vs mesh (east-west), and how to keep it redundant and free of business logic.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};