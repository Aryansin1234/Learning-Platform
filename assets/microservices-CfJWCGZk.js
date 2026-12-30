import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Microservices`,summary:`Build an application as small, independently deployable services that each own their data, and pay for it with distributed-systems complexity.`,level:`Core`,tags:[`monolith`,`saga`,`database per service`,`API gateway`,`service mesh`,`strangler fig`,`Conway's law`,`Kubernetes`],order:1};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Microservices split one application into `,t.jsx(n.strong,{children:`small, loosely coupled services`}),`, each with its own code, data and deploy pipeline, talking over lightweight protocols. You gain `,t.jsx(n.strong,{children:`independent scaling and delivery`}),`; you pay with `,t.jsx(n.strong,{children:`network calls, distributed data and heavy operational tooling`}),`. Many teams are now landing on a `,t.jsx(n.strong,{children:`modular monolith`}),` first.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Microservices`}),` is an architectural style where an application is built as a collection of `,t.jsx(n.strong,{children:`small, independent, loosely coupled services`}),`. Each service:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Owns `,t.jsx(n.strong,{children:`one business capability`}),` (orders, payments, catalog).`]}),`
`,t.jsxs(n.li,{children:[`Owns `,t.jsx(n.strong,{children:`its own data and logic`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Communicates with others over `,t.jsx(n.strong,{children:`lightweight protocols`}),` (HTTP/REST, gRPC, messaging).`]}),`
`,t.jsxs(n.li,{children:[`Can be developed, deployed and scaled `,t.jsx(n.strong,{children:`independently`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Clients go through a gateway; each service owns its own database
flowchart LR
  W([Web]) --> GW{{API gateway}}
  M([Mobile]) --> GW
  GW --> US[User service]
  GW --> OS[Order service]
  GW --> CS[Catalog service]
  OS -->|gRPC| PS[Payment service]
  OS -->|"OrderPlaced event"| K[("Kafka")]
  K --> IS[Inventory service]
  K --> NS[Notification service]
  US --> UDB[("Users · PostgreSQL")]
  OS --> ODB[("Orders · PostgreSQL")]
  CS --> CDB[("Catalog · MongoDB")]
  PS --> PDB[("Payments · PostgreSQL")]
  IS --> IDB[("Stock · Redis")]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalability`}),`: scale only the hot service (search on Black Friday) instead of the whole app.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agility`}),`: small teams ship their service without coordinating a big release.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resilience`}),`: a crash in recommendations does not take down checkout, if designed well.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polyglot`}),`: each service picks the language and database that fits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster delivery`}),`: smaller codebases, faster builds and tests, many deploys per day.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`key-characteristics`,children:`Key characteristics`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single responsibility`}),`: one business capability per service, sized around a bounded context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Independent deployment`}),`: release one service without redeploying others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Own database`}),`: no other service reads its tables directly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decentralised governance`}),`: teams choose tools within platform guardrails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault isolation`}),`: failures are contained with timeouts, circuit breakers and bulkheads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated DevOps`}),`: CI/CD, infrastructure as code, containers and observability are mandatory, not optional.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`monolith-vs-microservices`,children:`Monolith vs microservices`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Monolith`}),t.jsx(n.th,{children:`Microservices`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Codebase`}),t.jsx(n.td,{children:`One codebase`}),t.jsx(n.td,{children:`Many small codebases (or a monorepo of services)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deployment`}),t.jsx(n.td,{children:`Deploy everything together`}),t.jsx(n.td,{children:`Deploy each service independently`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scalability`}),t.jsx(n.td,{children:`Scale the whole app`}),t.jsx(n.td,{children:`Scale individual services`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tech stack`}),t.jsx(n.td,{children:`One stack`}),t.jsx(n.td,{children:`Polyglot per service`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failure impact`}),t.jsx(n.td,{children:`One bug can crash everything`}),t.jsx(n.td,{children:`Failure isolated to one service (with good design)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Complexity`}),t.jsx(n.td,{children:`Simple to run, hard to change at large size`}),t.jsx(n.td,{children:`Simple services, complex system (network, data, ops)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data`}),t.jsx(n.td,{children:`One shared database, ACID transactions`}),t.jsx(n.td,{children:`Database per service, eventual consistency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Debugging`}),t.jsx(n.td,{children:`Stack trace in one process`}),t.jsx(n.td,{children:`Distributed tracing across services`})]})]})]}),`
`,t.jsx(i,{items:[{title:`Monolith`,tagline:`One deployable unit`,points:[`Fast to start, easy to test end to end`,`Local function calls, ACID transactions`,`Becomes a big ball of mud without discipline`,`Best for small teams and new products`]},{title:`Modular monolith`,tagline:`One deployable, strong internal boundaries`,points:[`Modules with enforced interfaces and owned data`,`No network hops or distributed transactions`,`Easy to extract a module into a service later`,`Shopify’s approach at very large scale`]},{title:`Microservices`,tagline:`Many independently deployed services`,points:[`Independent scaling and team autonomy`,`Network latency and partial failures`,`Needs gateway, discovery, tracing, CI/CD platform`,`Best for many teams and uneven scaling needs`]}]}),`
`,t.jsx(n.h2,{id:`communication`,children:`Communication`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synchronous`}),`: REST over HTTP or `,t.jsx(n.strong,{children:`gRPC`}),` (Protobuf over HTTP/2, faster and typed). Simple, but creates temporal coupling: if the callee is down, the caller fails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asynchronous`}),`: events and commands over `,t.jsx(n.strong,{children:`Kafka, RabbitMQ or SQS`}),`. Decouples services in time and absorbs spikes, at the cost of eventual consistency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service discovery`}),`: services find each other by name (Kubernetes DNS, Consul, Eureka).`]}),`
`]}),`
`,t.jsx(n.p,{children:`Rule of thumb: use sync for queries that need an answer now, async for state changes that others react to. Avoid long synchronous chains (A → B → C → D): availability multiplies down, so four services at 99.9% give roughly 99.6%.`}),`
`,t.jsx(n.h2,{id:`data-management`,children:`Data management`}),`
`,t.jsx(n.h3,{id:`database-per-service`,children:`Database per service`}),`
`,t.jsx(n.p,{children:`Each service owns its data store and exposes it only through its API or events. This keeps services independently deployable, but you lose cross-service joins and ACID transactions. Solutions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API composition`}),` or a `,t.jsx(n.strong,{children:`BFF`}),` to join data at read time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CQRS read models`}),`: services publish events, a query service builds a denormalised view.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sagas`}),` for multi-step business transactions.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`saga-pattern`,children:`Saga pattern`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`saga`}),` is a sequence of local transactions. Each step publishes an event or reply; if a step fails, earlier steps are undone with `,t.jsx(n.strong,{children:`compensating transactions`}),`.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Choreography`}),`: services react to each other's events, no central coordinator.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Choreography: each service listens and reacts; failure triggers compensation events
sequenceDiagram
  participant O as Order
  participant P as Payment
  participant I as Inventory
  participant S as Shipping
  O->>P: OrderCreated
  P->>I: PaymentCompleted
  I->>S: StockReserved
  S-->>O: OrderShipped
  Note over I: If stock reservation fails
  I-->>P: StockFailed
  P-->>O: PaymentRefunded
  Note over O: Order marked cancelled
`})}),`
`,t.jsx(n.p,{children:`Here is a checkout saga by choreography where inventory fails after the card was charged, so the earlier steps are undone by compensating events.`}),`
`,t.jsx(c,{title:`Checkout saga by choreography, with compensation`,height:360,nodes:[{id:`client`,label:`Web shop`,sub:`checkout page`,x:9,y:50,kind:`client`},{id:`order`,label:`Order service`,sub:`orders DB + outbox`,x:32,y:50,kind:`service`},{id:`bus`,label:`Kafka`,sub:`order-events topics`,x:56,y:50,kind:`queue`},{id:`pay`,label:`Payment service`,sub:`payments DB`,x:84,y:18,kind:`service`},{id:`inv`,label:`Inventory service`,sub:`stock DB`,x:84,y:82,kind:`service`}],steps:[{from:`client`,to:`order`,label:`POST /checkout`,detail:`The order service saves order 981 as PENDING and writes an OrderCreated row to its outbox in the same local transaction. It answers 202 Accepted.`},{from:`order`,to:`bus`,label:`OrderCreated #981`,detail:`An outbox relay (for example Debezium) publishes the event, so the DB write and the event can never disagree.`},{from:`bus`,to:`pay`,label:`OrderCreated #981`,detail:`The payment service consumes the event and charges the card with an idempotency key of the order ID, so a redelivered event does not charge twice.`},{from:`pay`,to:`bus`,label:`PaymentCompleted #981`,tone:`ok`,detail:`The local payment transaction commits and the next event is published.`},{from:`bus`,to:`inv`,label:`PaymentCompleted #981`,detail:`Inventory reacts by trying to reserve the items for this order.`},{from:`inv`,to:`inv`,label:`reserve SKU-7 x2: 0 in stock`,tone:`bad`,detail:`The local transaction fails. There is no global rollback, so the saga must undo the earlier steps itself.`},{from:`inv`,to:`bus`,label:`StockReservationFailed #981`,tone:`warn`,detail:`Inventory publishes a failure event instead of throwing an error at anyone.`},{from:`bus`,to:`pay`,label:`StockReservationFailed #981`,detail:`Payment runs its compensating transaction: refund the charge. Compensation is a new business action, not an undo of the old row.`},{from:`pay`,to:`bus`,label:`PaymentRefunded #981`,tone:`warn`,detail:`The refund is published so the order service can finish the saga.`},{from:`bus`,to:`order`,label:`PaymentRefunded #981`,tone:`ok`,detail:`The order moves to CANCELLED and the customer is notified. Every service is consistent again, eventually.`}]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Orchestration`}),`: a central orchestrator tells each service what to do and handles compensation.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Orchestration: one coordinator drives steps and compensations
flowchart TB
  Orc{{"Order saga orchestrator"}}
  Orc -->|"1. Reserve stock"| I[Inventory]
  Orc -->|"2. Charge card"| P[Payment]
  Orc -->|"3. Create shipment"| S[Shipping]
  P -.->|"charge failed"| Orc
  Orc -.->|"compensate: release stock"| I
  Orc -.->|"compensate: cancel order"| O[Order]
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Choreography`}),t.jsx(n.th,{children:`Orchestration`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Control`}),t.jsx(n.td,{children:`Decentralised, event-driven`}),t.jsx(n.td,{children:`Central coordinator`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coupling`}),t.jsx(n.td,{children:`Services know events, not each other`}),t.jsx(n.td,{children:`Orchestrator knows all steps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Visibility`}),t.jsx(n.td,{children:`Flow is spread across services, hard to follow`}),t.jsx(n.td,{children:`Flow defined in one place`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Best for`}),t.jsx(n.td,{children:`Few steps, simple flows`}),t.jsx(n.td,{children:`Many steps, complex compensation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tools`}),t.jsx(n.td,{children:`Kafka, SNS/SQS, EventBridge`}),t.jsx(n.td,{children:`Temporal, AWS Step Functions, Camunda`})]})]})]}),`
`,t.jsx(n.h2,{id:`supporting-infrastructure`,children:`Supporting infrastructure`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`API gateway`}),`: single entry for clients; auth, rate limiting, routing, aggregation (Kong, AWS API Gateway, Spring Cloud Gateway).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service discovery`}),`: Kubernetes DNS, Consul, Eureka.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Config management`}),`: centralised config and secrets (Spring Cloud Config, Consul KV, Vault, Kubernetes ConfigMaps/Secrets).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observability`}),`: logs (ELK / Fluentd), metrics (Prometheus / Grafana), tracing (Jaeger / Zipkin, OpenTelemetry).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resilience`}),`: circuit breakers, retries, timeouts, bulkheads (Hystrix, now in maintenance, replaced by `,t.jsx(n.strong,{children:`Resilience4j`}),`; or the service mesh).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service mesh`}),`: sidecar or ambient proxies for mTLS, retries and traffic shifting (Istio, Linkerd).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Containers and orchestration`}),`: Docker and Kubernetes for packaging, scheduling and autoscaling.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`migrating-the-strangler-fig`,children:`Migrating: the Strangler Fig`}),`
`,t.jsx(n.p,{children:`Do not rewrite a monolith in one go. Put a routing layer in front, carve out one capability at a time, and route its traffic to the new service until the monolith withers.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Strangler fig: the facade shifts routes from the monolith to new services over time
flowchart LR
  C([Clients]) --> F{{"Routing facade / API gateway"}}
  F -->|"/catalog (moved)"| CAT[Catalog service]
  F -->|"/payments (moved)"| PAY[Payment service]
  F -->|"everything else"| MONO["Legacy monolith"]
  MONO -.->|"data sync / CDC"| CAT
  classDef legacy stroke-dasharray: 4 4
  class MONO legacy
`})}),`
`,t.jsx(n.h2,{id:`conways-law`,children:`Conway's law`}),`
`,t.jsxs(n.p,{children:[`'Organisations design systems that mirror their communication structure.' Service boundaries follow team boundaries whether you plan it or not. The `,t.jsx(n.strong,{children:`inverse Conway manoeuvre`}),` shapes teams first (one team per business domain, owning its services end to end) to get the architecture you want. Amazon's `,t.jsx(n.strong,{children:`two-pizza teams`}),` are the classic example.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Independent scaling of hot services`,`Independent deployments and faster delivery`,`Fault isolation when designed with timeouts and circuit breakers`,`Team autonomy and clear ownership`,`Freedom to choose the right tech per service`],cons:[`Distributed system problems: latency, partial failure, retries`,`No cross-service ACID transactions; sagas and eventual consistency`,`Heavy operational overhead: CI/CD, observability, platform team`,`Harder testing and debugging across service boundaries`,`Risk of a distributed monolith if services are tightly coupled`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start with a modular monolith`}),` unless you have clear scaling or team-size reasons; extract services when boundaries are proven.`]}),`
`,t.jsxs(n.li,{children:[`Draw boundaries around `,t.jsx(n.strong,{children:`business domains`}),` (Domain-Driven Design bounded contexts), not technical layers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database per service`}),`; share data through APIs and events, never shared tables.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`async events`}),` for cross-service state changes; use the `,t.jsx(n.strong,{children:`outbox pattern`}),` to publish reliably.`]}),`
`,t.jsxs(n.li,{children:[`Every call gets a `,t.jsx(n.strong,{children:`timeout`}),`, bounded `,t.jsx(n.strong,{children:`retries with backoff`}),`, and a `,t.jsx(n.strong,{children:`circuit breaker`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Make APIs `,t.jsx(n.strong,{children:`backward compatible`}),` and version contracts; use consumer-driven contract tests.`]}),`
`,t.jsxs(n.li,{children:[`Invest early in `,t.jsx(n.strong,{children:`observability`}),`: correlation IDs, distributed tracing, centralised logs, dashboards per service.`]}),`
`,t.jsx(n.li,{children:`Automate everything: CI/CD per service, infrastructure as code, canary or blue-green deploys.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: moved from a monolithic DVD-era app to hundreds of microservices on AWS after a 2008 database corruption outage; built Eureka, Hystrix and Zuul along the way.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),`: `,t.jsx(n.strong,{children:`two-pizza teams`}),`, each owning services end to end, communicating only through APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),`: grew to thousands of microservices, then introduced `,t.jsx(n.strong,{children:`Domain-Oriented Microservice Architecture (DOMA)`}),` in 2020, grouping services into domains with single gateways, a move toward larger 'macroservices'.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Modular monolith comeback`}),`: in 2023 Amazon `,t.jsx(n.strong,{children:`Prime Video`}),` described moving its video-quality monitoring service from a distributed Step Functions and Lambda design to a single process on ECS, cutting infrastructure cost by about 90%. `,t.jsx(n.strong,{children:`Shopify`}),` runs one of the largest Rails codebases as a modular monolith with enforced boundaries (Packwerk). The lesson: choose the deployment granularity that fits the problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform engineering`}),`: internal developer platforms (often built on `,t.jsx(n.strong,{children:`Backstage`}),`, a CNCF project from Spotify) provide golden paths for creating, deploying and observing services, taming microservice overhead.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dapr`}),` (graduated in CNCF in 2024) offers sidecar building blocks for state, pub/sub, service invocation and workflows behind portable APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution for sagas`}),`: `,t.jsx(n.strong,{children:`Temporal`}),` (and newer options like Restate and DBOS) let you write a saga as ordinary code that survives crashes, retries steps and runs compensations, replacing hand-built state machines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ambient / sidecarless service mesh`}),` (Istio ambient GA in 2024) lowers the per-pod cost of running a mesh.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`API gateway`}),t.jsx(n.th,{children:`Service mesh`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traffic`}),t.jsx(n.td,{children:`North-south (clients to services)`}),t.jsx(n.td,{children:`East-west (service to service)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Location`}),t.jsx(n.td,{children:`Edge of the system`}),t.jsx(n.td,{children:`Sidecar or node proxy next to every service`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concerns`}),t.jsx(n.td,{children:`Auth, rate limits, routing, aggregation, API keys`}),t.jsx(n.td,{children:`mTLS, retries, timeouts, traffic splitting, telemetry`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Kong, AWS API Gateway, Apigee`}),t.jsx(n.td,{children:`Istio, Linkerd, Consul Connect, Cilium`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`restaurant kitchen`}),`: instead of one cook doing everything (monolith), there are specialist chefs for grill, pastry and salads (services). Each has their own station and ingredients (own database), works independently, and coordinates through order tickets (messages). If the pastry chef is out, mains still go out. But the head chef now needs a good ticket system and communication, or orders get lost (distributed complexity).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What are microservices and why use them?`,children:t.jsxs(n.p,{children:[`Microservices is an architectural style where an application is a set of `,t.jsx(n.strong,{children:`small, independently deployable services`}),`, each owning one business capability and its own data, communicating over REST, gRPC or messaging. You use them for `,t.jsx(n.strong,{children:`independent scaling`}),`, `,t.jsx(n.strong,{children:`faster delivery`}),` by autonomous teams, `,t.jsx(n.strong,{children:`fault isolation`}),`, and `,t.jsx(n.strong,{children:`technology freedom`}),`. They pay off mainly when you have many teams or very uneven scaling needs.`]})}),`
`,t.jsxs(s,{q:`What problems do microservices solve, and what challenges do they introduce?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Solve`}),`: monolith deploys that block every team, scaling the whole app for one hot feature, one bug crashing everything, being locked into one tech stack, and slow builds on a huge codebase.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Introduce`}),`: network latency and partial failures, distributed data and no ACID transactions across services, harder testing and debugging, versioning and contract management, and a large operational burden (CI/CD, discovery, observability, security between services). Without care you get a `,t.jsx(n.strong,{children:`distributed monolith`}),`: all the costs, none of the independence.`]})]}),`
`,t.jsxs(s,{q:`How do microservices communicate?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synchronous`}),`: REST/HTTP or `,t.jsx(n.strong,{children:`gRPC`}),` for request-response when the caller needs an answer now. Add timeouts, retries and circuit breakers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asynchronous`}),`: events or commands via `,t.jsx(n.strong,{children:`Kafka, RabbitMQ, SQS`}),` for state changes and workflows, giving loose coupling and buffering.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service discovery`}),` (Kubernetes DNS, Consul, Eureka) to find instances, and often a `,t.jsx(n.strong,{children:`service mesh`}),` to handle mTLS, retries and telemetry.`]}),`
`]}),t.jsx(n.p,{children:`Prefer async between domains and keep sync call chains short.`})]}),`
`,t.jsxs(s,{q:`How do you handle data consistency across microservices?`,children:[t.jsx(n.p,{children:`Each service owns its database, so you cannot use one ACID transaction. Use:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Saga pattern`}),`: a chain of local transactions with `,t.jsx(n.strong,{children:`compensating actions`}),` on failure. `,t.jsx(n.strong,{children:`Choreography`}),` uses events (simple, decentralised, hard to trace); `,t.jsx(n.strong,{children:`orchestration`}),` uses a coordinator such as Temporal or Step Functions (clear flow, central logic).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional outbox`}),` so a DB change and its event are published atomically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent consumers`}),` for at-least-once delivery.`]}),`
`,t.jsxs(n.li,{children:[`Accept `,t.jsx(n.strong,{children:`eventual consistency`}),` and design the UX for it (for example 'order pending').`]}),`
`]}),t.jsx(n.p,{children:`Avoid two-phase commit across services: it blocks and couples availability.`})]}),`
`,t.jsx(s,{q:`How do you scale microservices?`,children:t.jsxs(n.p,{children:[`Package each service in a `,t.jsx(n.strong,{children:`Docker`}),` container and run it on `,t.jsx(n.strong,{children:`Kubernetes`}),`. Scale horizontally with the `,t.jsx(n.strong,{children:`Horizontal Pod Autoscaler`}),` (CPU, memory or custom metrics such as queue lag via KEDA). Keep services `,t.jsx(n.strong,{children:`stateless`}),` so any replica can serve any request, scale databases separately (read replicas, sharding, caching), and use async queues to absorb spikes. Because services are independent, only the hot ones scale.`]})}),`
`,t.jsx(s,{q:`API gateway vs service mesh: what is the difference?`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`API gateway`}),` handles `,t.jsx(n.strong,{children:`north-south`}),` traffic at the edge: client authentication, rate limiting, routing, request aggregation, API keys and versioning. A `,t.jsx(n.strong,{children:`service mesh`}),` handles `,t.jsx(n.strong,{children:`east-west`}),` traffic between services via sidecar or node proxies: `,t.jsx(n.strong,{children:`mTLS`}),`, retries, timeouts, circuit breaking, traffic splitting and telemetry, without code changes. Most production systems use both: gateway at the edge, mesh inside.`]})}),`
`,t.jsx(s,{q:`How do you monitor microservices?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Centralised logs`}),` with a correlation or trace ID on every line (ELK, Fluentd, Loki).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metrics`}),` per service: RED (rate, errors, duration) and resource saturation (Prometheus, Grafana).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed tracing`}),` to follow one request across services (OpenTelemetry, Jaeger, Zipkin).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health checks`}),` (liveness, readiness), `,t.jsx(n.strong,{children:`SLOs`}),` and alerts on user-facing symptoms.`]}),`
`,t.jsx(n.li,{children:`Service dependency maps from tracing or the mesh.`}),`
`]})}),`
`,t.jsx(s,{q:`How would you migrate a monolith to microservices?`,children:t.jsxs(n.p,{children:[`Use the `,t.jsx(n.strong,{children:`Strangler Fig`}),` pattern: put a gateway or routing facade in front of the monolith, pick one well-bounded, high-value capability, build it as a service with its own data, sync data during the transition (CDC or dual reads), route its traffic to the new service, then remove the old code. Repeat. First, modularise the monolith internally so boundaries are clear, and make sure CI/CD and observability are in place before the first extraction.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Microservices = `,t.jsx(n.strong,{children:`independently deployable services that own their data`}),`, traded for distributed-systems complexity. In interviews, compare with monoliths and modular monoliths, explain sync vs async communication, handle consistency with sagas and the outbox, mention gateway, discovery, observability and circuit breakers, and say when you would not use them.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};