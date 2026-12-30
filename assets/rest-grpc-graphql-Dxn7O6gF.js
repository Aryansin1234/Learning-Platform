import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`REST vs gRPC vs GraphQL`,summary:`Three ways to shape an API: resources over HTTP, typed RPC over HTTP/2, or a query language over one endpoint. Pick by who calls you and how.`,level:`Core`,tags:[`REST`,`gRPC`,`GraphQL`,`protobuf`,`HTTP/2`,`DataLoader`,`federation`,`BFF`,`pagination`],order:4};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`REST`}),` models your system as resources addressed by URLs and uses plain HTTP verbs, so it is the safest default for public APIs. `,t.jsx(n.strong,{children:`gRPC`}),` is typed remote procedure calls with Protobuf over HTTP/2, ideal for fast internal service-to-service traffic and streaming. `,t.jsx(n.strong,{children:`GraphQL`}),` lets the client ask for exactly the fields it needs from one endpoint, which suits frontends that stitch together data from many services. Most large systems use all three, each at a different layer.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`All three are `,t.jsx(n.strong,{children:`API styles`}),`: agreed ways for one program to ask another for data or actions over a network.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`REST (Representational State Transfer)`}),`: an architectural style from Roy Fielding's 2000 dissertation. Everything is a `,t.jsx(n.strong,{children:`resource`}),` with a URL (`,t.jsx(n.code,{children:`/users/42/orders`}),`), and you act on it with standard HTTP methods (`,t.jsx(n.code,{children:`GET`}),`, `,t.jsx(n.code,{children:`POST`}),`, `,t.jsx(n.code,{children:`PUT`}),`, `,t.jsx(n.code,{children:`PATCH`}),`, `,t.jsx(n.code,{children:`DELETE`}),`). Payloads are usually JSON.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`gRPC`}),`: an open-source RPC framework started at Google (2015). You define `,t.jsx(n.strong,{children:`services and messages`}),` in a `,t.jsx(n.code,{children:`.proto`}),` file, generate client and server code, and call remote methods like local functions. It runs over `,t.jsx(n.strong,{children:`HTTP/2`}),` with binary `,t.jsx(n.strong,{children:`Protocol Buffers`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GraphQL`}),`: a query language and runtime released by Facebook (2015). The server publishes a typed `,t.jsx(n.strong,{children:`schema`}),`; the client sends a query describing the exact shape it wants, usually as `,t.jsx(n.code,{children:`POST /graphql`}),`, and gets back JSON in that same shape.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A typical split: REST at the public edge, GraphQL as a BFF for apps, gRPC inside
flowchart LR
  P([Partner integration]) -->|"REST + JSON"| GW{{API gateway}}
  W([Web app]) -->|"GraphQL"| BFF["GraphQL BFF / router"]
  M([Mobile app]) -->|"GraphQL"| BFF
  GW -->|gRPC| US[User service]
  GW -->|gRPC| OS[Order service]
  BFF -->|gRPC| US
  BFF -->|gRPC| OS
  OS -->|gRPC| PS[Payment service]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The API style decides `,t.jsx(n.strong,{children:`how many round trips`}),` a screen needs, how big the payloads are and how easy it is to cache.`]}),`
`,t.jsxs(n.li,{children:[`It shapes `,t.jsx(n.strong,{children:`coupling`}),`: a contract-first `,t.jsx(n.code,{children:`.proto`}),` or GraphQL schema is enforced by tooling, while REST relies on documentation such as OpenAPI.`]}),`
`,t.jsxs(n.li,{children:[`It changes `,t.jsx(n.strong,{children:`operations`}),`: HTTP caching, load balancing, browser support and debugging with `,t.jsx(n.code,{children:`curl`}),` all behave differently.`]}),`
`,t.jsx(n.li,{children:`Interviewers use this question to check whether you can match a tool to a caller (public developer, internal service, frontend team) instead of picking a favourite.`}),`
`]}),`
`,t.jsx(n.h2,{id:`rest`,children:`REST`}),`
`,t.jsx(n.h3,{id:`principles`,children:`Principles`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resources, not actions`}),`: `,t.jsx(n.code,{children:`/orders/981`}),` is a thing. The verb comes from the HTTP method, so avoid `,t.jsx(n.code,{children:`/getOrder?id=981`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uniform interface`}),`: the same methods, status codes and headers work everywhere.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateless`}),`: each request carries everything needed (auth token, parameters). No server-side session is required, which makes horizontal scaling easy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cacheable`}),`: responses declare `,t.jsx(n.code,{children:`Cache-Control`}),`, `,t.jsx(n.code,{children:`ETag`}),` and `,t.jsx(n.code,{children:`Last-Modified`}),`, so browsers, CDNs and proxies can reuse them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Layered system`}),`: clients cannot tell whether they hit the origin, a cache or a gateway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HATEOAS`}),` (links in responses that tell the client what it can do next) is part of Fielding's definition, but few real APIs use it fully.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`resource-design`,children:`Resource design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET    /users/42                 # one user
GET    /users/42/orders?status=paid&limit=20
POST   /users/42/orders          # create, returns 201 + Location header
PATCH  /orders/981               # partial update
DELETE /orders/981               # returns 204 No Content
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`plural nouns`}),` and nest only one level deep (`,t.jsx(n.code,{children:`/users/42/orders`}),`, not `,t.jsx(n.code,{children:`/users/42/orders/981/items/3/notes`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Filter, sort and paginate with `,t.jsx(n.strong,{children:`query parameters`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Return errors in one consistent shape, for example `,t.jsx(n.strong,{children:`Problem Details`}),` (`,t.jsx(n.code,{children:`application/problem+json`}),`, RFC 9457).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`http-methods-and-idempotency`,children:`HTTP methods and idempotency`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Method`}),t.jsx(n.th,{children:`Typical use`}),t.jsx(n.th,{children:`Safe (no side effects)`}),t.jsx(n.th,{children:`Idempotent (repeat = same result)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`GET`})}),t.jsx(n.td,{children:`Read a resource or list`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`HEAD`})}),t.jsx(n.td,{children:`Headers only`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`PUT`})}),t.jsx(n.td,{children:`Replace a resource entirely`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`DELETE`})}),t.jsx(n.td,{children:`Remove a resource`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`PATCH`})}),t.jsx(n.td,{children:`Partial update`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Not guaranteed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`POST`})}),t.jsx(n.td,{children:`Create, or trigger an action`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Idempotency matters because networks fail: if a client times out on `,t.jsx(n.code,{children:`PUT /orders/981`}),`, it can safely retry. A `,t.jsx(n.code,{children:`POST /payments`}),` retry could charge twice, so payment APIs (Stripe, Adyen) accept an `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`Idempotency-Key`})}),` header. The server stores the key with the first result and returns the same result for any retry.`]}),`
`,t.jsx(n.h3,{id:`pagination`,children:`Pagination`}),`
`,t.jsx(i,{items:[{title:`Offset pagination`,tagline:"`?limit=20&offset=40`",points:[`Simple, supports jumping to page N`,`Slow on deep pages: the DB still scans and skips rows`,`Rows shift when items are inserted or deleted, so users see duplicates or gaps`]},{title:`Cursor (keyset) pagination`,tagline:"`?limit=20&after=eyJpZCI6OTgxfQ`",points:["Cursor encodes the last seen sort key, e.g. `(created_at, id)`","Uses an index: `WHERE (created_at, id) < (...)`, fast at any depth",`Stable while data changes`,`No random page jumps; used by Stripe, Slack and GraphQL Relay connections`]}]}),`
`,t.jsx(n.h2,{id:`grpc`,children:`gRPC`}),`
`,t.jsx(n.h3,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.p,{children:`You write the contract once in Protocol Buffers:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-protobuf`,children:`syntax = "proto3";

package orders.v1;

service OrderService {
  // Unary: one request, one response
  rpc GetOrder(GetOrderRequest) returns (Order);
  // Server streaming: one request, a stream of responses
  rpc WatchOrderStatus(WatchRequest) returns (stream StatusUpdate);
  // Client streaming: a stream of requests, one response
  rpc UploadItems(stream Item) returns (UploadSummary);
  // Bidirectional streaming: both sides stream independently
  rpc Chat(stream ChatMessage) returns (stream ChatMessage);
}

message GetOrderRequest {
  string order_id = 1;
}

message Order {
  string order_id = 1;
  string user_id = 2;
  int64 total_cents = 3;
  OrderStatus status = 4;
  repeated Item items = 5;
}

enum OrderStatus {
  ORDER_STATUS_UNSPECIFIED = 0;
  ORDER_STATUS_PAID = 1;
  ORDER_STATUS_SHIPPED = 2;
}

message Item { string sku = 1; int32 qty = 2; }
message WatchRequest { string order_id = 1; }
message StatusUpdate { OrderStatus status = 1; }
message UploadSummary { int32 accepted = 1; }
message ChatMessage { string text = 1; }
`})}),`
`,t.jsxs(n.p,{children:[`Then `,t.jsx(n.code,{children:`protoc`}),` or `,t.jsx(n.code,{children:`buf generate`}),` produces typed client stubs and server interfaces for Go, Java, Python, C++, TypeScript and more. The numbers (`,t.jsx(n.code,{children:`= 1`}),`, `,t.jsx(n.code,{children:`= 2`}),`) are `,t.jsx(n.strong,{children:`field tags`}),`: they identify fields on the wire, so they must never change once published.`]}),`
`,t.jsx(n.h3,{id:`key-features`,children:`Key features`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/2`}),`: many concurrent calls are multiplexed on one TCP connection, headers are compressed (HPACK), and each call is an HTTP/2 stream. The method maps to a path like `,t.jsx(n.code,{children:`POST /orders.v1.OrderService/GetOrder`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protobuf encoding`}),`: compact binary, typically several times smaller than the same JSON and faster to parse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Four call types`}),`: unary, server streaming, client streaming and bidirectional streaming.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deadlines`}),`: the client says 'I will wait at most 300 ms'. The deadline travels in the `,t.jsx(n.code,{children:`grpc-timeout`}),` header, servers can check how much time is left, and the call fails with `,t.jsx(n.code,{children:`DEADLINE_EXCEEDED`}),` instead of hanging.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rich status codes`}),`: `,t.jsx(n.code,{children:`OK`}),`, `,t.jsx(n.code,{children:`NOT_FOUND`}),`, `,t.jsx(n.code,{children:`UNAVAILABLE`}),`, `,t.jsx(n.code,{children:`RESOURCE_EXHAUSTED`}),` and others, sent in HTTP/2 `,t.jsx(n.strong,{children:`trailers`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interceptors`}),` (middleware) for auth, retries, logging and tracing; built-in support for retries, keepalives and health checks.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Deadline propagation: each hop passes on the remaining budget, not a fresh timeout
sequenceDiagram
  autonumber
  participant C as Checkout API
  participant O as Order service
  participant I as Inventory service
  C->>O: CreateOrder with grpc-timeout 300m
  Note over O: 40 ms of local work, about 260 ms left
  O->>I: Reserve with grpc-timeout 250m
  Note over I: Slow disk, no reply in time
  I--xO: DEADLINE_EXCEEDED
  O-->>C: UNAVAILABLE, caller can retry or fail fast
`})}),`
`,t.jsx(n.h3,{id:`caveats`,children:`Caveats`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Browsers`}),` cannot speak native gRPC because they do not expose HTTP/2 trailers to JavaScript. Use `,t.jsx(n.strong,{children:`gRPC-Web`}),` (via Envoy or a proxy) or `,t.jsx(n.strong,{children:`Connect`}),`, which speaks gRPC, gRPC-Web and its own HTTP/1.1-friendly protocol from one server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancing`}),`: one long-lived HTTP/2 connection carries all calls, so an L4 load balancer pins a client to one server. Use an `,t.jsx(n.strong,{children:`L7 proxy`}),` (Envoy, Linkerd, Istio) or `,t.jsx(n.strong,{children:`client-side balancing`}),` (gRPC xDS, DNS with round robin across sub-connections).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Not human-readable`}),`: you need `,t.jsx(n.code,{children:`grpcurl`}),`, `,t.jsx(n.code,{children:`buf curl`}),` or server reflection to poke at it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No built-in HTTP caching`}),`: calls are `,t.jsx(n.code,{children:`POST`}),`s.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`graphql`,children:`GraphQL`}),`
`,t.jsx(n.h3,{id:`schema-queries-and-resolvers`,children:`Schema, queries and resolvers`}),`
`,t.jsx(n.p,{children:`The server publishes a typed schema:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-graphql`,children:`type Query {
  me: User
  recentOrders(first: Int = 10, after: String): [Order!]!
}

type User {
  id: ID!
  name: String!
  email: String!
}

type Order {
  id: ID!
  total: Int!
  customer: User!
}
`})}),`
`,t.jsx(n.p,{children:`The client asks for exactly the fields it needs, in one request:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-graphql`,children:`query RecentOrders {
  recentOrders(first: 3) {
    id
    total
    customer { name }
  }
}
`})}),`
`,t.jsxs(n.p,{children:[`Each field has a `,t.jsx(n.strong,{children:`resolver`}),`, a function that fetches its value. `,t.jsx(n.code,{children:`Query.recentOrders`}),` calls the order service; `,t.jsx(n.code,{children:`Order.customer`}),` is called once `,t.jsx(n.strong,{children:`per order`}),` to fetch the user. The engine walks the query tree, calls resolvers and assembles JSON that mirrors the query shape. Writes go through `,t.jsx(n.strong,{children:`mutations`}),`; live updates through `,t.jsx(n.strong,{children:`subscriptions`}),` (usually over WebSockets or SSE).`]}),`
`,t.jsx(n.h3,{id:`the-n1-problem-and-dataloader`,children:`The N+1 problem and DataLoader`}),`
`,t.jsxs(n.p,{children:[`With 50 orders, a naive `,t.jsx(n.code,{children:`Order.customer`}),` resolver makes `,t.jsx(n.strong,{children:`1 call for the list + 50 calls for customers`}),`. That is the N+1 problem, and it gets worse with deeper nesting.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`DataLoader`}),` (a small library, originally from Facebook) fixes it per request:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Each resolver calls `,t.jsx(n.code,{children:`userLoader.load(id)`}),` instead of fetching directly. It gets a promise back.`]}),`
`,t.jsxs(n.li,{children:[`DataLoader `,t.jsx(n.strong,{children:`collects all keys requested in the same tick`}),` of the event loop.`]}),`
`,t.jsxs(n.li,{children:[`It `,t.jsx(n.strong,{children:`deduplicates`}),` them and calls your batch function once: `,t.jsx(n.code,{children:`GET /users?ids=7,9`}),`.`]}),`
`,t.jsxs(n.li,{children:[`It resolves each promise with the matching user and `,t.jsx(n.strong,{children:`caches`}),` results for the rest of that request.`]}),`
`]}),`
`,t.jsx(c,{title:`GraphQL query fanning out with DataLoader batching`,height:320,nodes:[{id:`client`,label:`Web app`,sub:`Apollo Client`,x:10,y:50,kind:`client`},{id:`gw`,label:`GraphQL server`,sub:`resolvers + DataLoader`,x:44,y:50,kind:`service`},{id:`orders`,label:`Order service`,sub:`gRPC`,x:84,y:18,kind:`service`},{id:`users`,label:`User service`,sub:`REST`,x:84,y:82,kind:`service`}],steps:[{from:`client`,to:`gw`,label:`POST /graphql RecentOrders`,detail:`The app sends one query asking for 3 recent orders with id, total and customer name. Nothing else will come back.`},{from:`gw`,to:`gw`,label:`parse + validate vs schema`,detail:`The server parses the query, checks every field exists in the schema, and checks depth and cost limits before running anything.`},{from:`gw`,to:`orders`,label:`ListOrders(limit=3)`,detail:"The `Query.recentOrders` resolver calls the order service once."},{from:`orders`,to:`gw`,label:`3 orders, customerIds 7, 9, 7`,tone:`ok`,detail:`Each order carries only a customer ID. The customer object lives in another service.`},{from:`gw`,to:`gw`,label:`userLoader.load(7), (9), (7)`,detail:"The `Order.customer` resolver runs three times. Instead of three calls, DataLoader queues the keys and waits for the end of the tick."},{from:`gw`,to:`users`,label:`GET /users?ids=7,9`,detail:`DataLoader deduplicates the keys and sends one batched request. Without it, this would be three separate calls.`},{from:`users`,to:`gw`,label:`200 [user 7, user 9]`,tone:`ok`,detail:`DataLoader maps the results back to each waiting promise, in the order the keys were requested.`},{from:`gw`,to:`gw`,label:`assemble response tree`,detail:`The engine fills in only the requested fields, dropping email and anything else the services returned.`},{from:`gw`,to:`client`,label:`200 data.recentOrders[3]`,tone:`ok`,detail:`One round trip from the client, two from the server, and a payload shaped exactly like the query.`}]}),`
`,t.jsx(n.h3,{id:`persisted-queries`,children:`Persisted queries`}),`
`,t.jsx(n.p,{children:`GraphQL queries can be long and arbitrary, which costs bandwidth and opens the door to expensive or malicious queries.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic persisted queries (APQ)`}),`: the client sends only a SHA-256 hash of the query. If the server does not know it, it replies `,t.jsx(n.code,{children:`PersistedQueryNotFound`}),`, and the client resends with the full text once. Hashed requests can then be sent as `,t.jsx(n.code,{children:`GET`}),` and cached by a CDN.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trusted documents (safelisting)`}),`: at build time, the app registers every query it will ever send. In production the server `,t.jsx(n.strong,{children:`rejects anything not on the list`}),`. This is the strongest protection for first-party APIs.`]}),`
`,t.jsxs(n.li,{children:[`Also apply `,t.jsx(n.strong,{children:`depth limits`}),`, `,t.jsx(n.strong,{children:`query cost analysis`}),`, timeouts and rate limits per client.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`federation`,children:`Federation`}),`
`,t.jsxs(n.p,{children:[`When many teams own parts of one graph, `,t.jsx(n.strong,{children:`federation`}),` lets each team run its own `,t.jsx(n.strong,{children:`subgraph`}),`, and a `,t.jsx(n.strong,{children:`router`}),` (gateway) composes them into one supergraph.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Federation: the router plans a query across subgraphs using entity keys
flowchart TB
  C([Client]) -->|"one GraphQL query"| R{{"Router (Apollo Router / Hive Gateway / Fusion)"}}
  R -->|"query plan step 1"| SU["Users subgraph: type User @key(fields: id)"]
  R -->|"query plan step 2"| SO["Orders subgraph: extends User with orders"]
  R -->|"query plan step 3"| SR["Reviews subgraph: extends Order with reviews"]
  REG[("Schema registry: composition checks")] -.->|"supergraph schema"| R
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Types shared across subgraphs are `,t.jsx(n.strong,{children:`entities`}),`, identified by a `,t.jsx(n.code,{children:`@key`}),` (for example `,t.jsx(n.code,{children:`User`}),` by `,t.jsx(n.code,{children:`id`}),`).`]}),`
`,t.jsxs(n.li,{children:[`The router builds a `,t.jsx(n.strong,{children:`query plan`}),`: fetch users from one subgraph, then pass their keys to another subgraph to resolve `,t.jsx(n.code,{children:`orders`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`schema registry`}),` runs composition checks in CI so one team cannot break the graph for others.`]}),`
`,t.jsx(n.li,{children:`Netflix, Expedia and many others run federated graphs.`}),`
`]}),`
`,t.jsx(n.h2,{id:`comparison`,children:`Comparison`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`REST`}),t.jsx(n.th,{children:`gRPC`}),t.jsx(n.th,{children:`GraphQL`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Contract`}),t.jsx(n.td,{children:`Optional (OpenAPI)`}),t.jsxs(n.td,{children:[`Required (`,t.jsx(n.code,{children:`.proto`}),`)`]}),t.jsx(n.td,{children:`Required (schema SDL)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transport`}),t.jsx(n.td,{children:`HTTP/1.1, HTTP/2, HTTP/3`}),t.jsx(n.td,{children:`HTTP/2`}),t.jsxs(n.td,{children:[`Usually HTTP `,t.jsx(n.code,{children:`POST`}),`, WebSockets for subscriptions`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payload`}),t.jsx(n.td,{children:`JSON (text)`}),t.jsx(n.td,{children:`Protobuf (binary)`}),t.jsx(n.td,{children:`JSON (text)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who shapes the response`}),t.jsx(n.td,{children:`Server`}),t.jsx(n.td,{children:`Server`}),t.jsx(n.td,{children:`Client`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Over/under-fetching`}),t.jsx(n.td,{children:`Common`}),t.jsx(n.td,{children:`Some`}),t.jsx(n.td,{children:`Avoided by design`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Streaming`}),t.jsx(n.td,{children:`SSE, WebSockets on the side`}),t.jsx(n.td,{children:`Native, 4 modes`}),t.jsxs(n.td,{children:[`Subscriptions, `,t.jsx(n.code,{children:`@defer`}),` / `,t.jsx(n.code,{children:`@stream`}),` (incremental)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HTTP caching`}),t.jsxs(n.td,{children:[`Excellent (`,t.jsx(n.code,{children:`GET`}),`, ETags, CDNs)`]}),t.jsx(n.td,{children:`None built in`}),t.jsxs(n.td,{children:[`Hard, unless persisted `,t.jsx(n.code,{children:`GET`}),` queries`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Browser support`}),t.jsx(n.td,{children:`Native`}),t.jsx(n.td,{children:`Needs gRPC-Web or Connect`}),t.jsx(n.td,{children:`Native`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Code generation`}),t.jsx(n.td,{children:`Optional`}),t.jsx(n.td,{children:`Built in`}),t.jsx(n.td,{children:`Common (GraphQL Codegen)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Error model`}),t.jsx(n.td,{children:`HTTP status codes`}),t.jsx(n.td,{children:`gRPC status codes`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`200`}),` with an `,t.jsx(n.code,{children:`errors`}),` array (by convention)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Best fit`}),t.jsx(n.td,{children:`Public APIs, simple CRUD`}),t.jsx(n.td,{children:`Internal microservices, low latency, streaming`}),t.jsx(n.td,{children:`Frontends, BFF, aggregating many services`})]})]})]}),`
`,t.jsx(n.h2,{id:`when-to-use-each`,children:`When to use each`}),`
`,t.jsx(i,{items:[{title:`REST`,tagline:`Public and partner APIs`,points:[`Every language and tool speaks HTTP + JSON`,`CDN and browser caching for reads`,`Easy to explore with curl and docs`,`Stripe, GitHub, Twilio are REST-first`]},{title:`gRPC`,tagline:`Internal service mesh`,points:[`Low latency, small payloads, strict types`,`Deadlines and streaming built in`,"Polyglot teams share one `.proto`",`Google, Netflix, Uber, Square use it between services`]},{title:`GraphQL`,tagline:`Backend for frontend (BFF)`,points:[`One round trip per screen`,`Frontend teams change queries without backend releases`,`Strong typing for UI code generation`,`Shopify, GitHub, Meta expose GraphQL APIs`]}]}),`
`,t.jsxs(n.p,{children:[`A common layout: `,t.jsx(n.strong,{children:`gRPC`}),` between services inside the cluster, a `,t.jsx(n.strong,{children:`GraphQL`}),` BFF or federated router for your own web and mobile apps, and a `,t.jsx(n.strong,{children:`REST`}),` API (with OpenAPI docs) for third parties. Google APIs expose REST and gRPC from the same `,t.jsx(n.code,{children:`.proto`}),` using HTTP annotations and transcoding.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(n.h3,{id:`graphql-1`,children:`GraphQL`}),`
`,t.jsx(o,{pros:[`Clients fetch exactly what they need in one request`,`Strongly typed schema with introspection and great tooling`,"Evolves without versions: add fields, deprecate old ones with `@deprecated`",`Federation lets many teams contribute to one API`],cons:[`N+1 problems unless every resolver is batched`,`HTTP caching and CDN use are harder`,`Arbitrary queries need cost limits, depth limits or safelisting`,"Errors usually come back as `200 OK`, which confuses standard monitoring"]}),`
`,t.jsx(n.h3,{id:`grpc-1`,children:`gRPC`}),`
`,t.jsx(o,{pros:[`Fast binary encoding and multiplexed HTTP/2 connections`,`Contract-first with generated, type-safe clients in many languages`,`Streaming, deadlines and cancellation are first-class`],cons:[`No native browser support; needs gRPC-Web or Connect`,`Harder to debug by hand; payloads are not readable`,`Long-lived connections need L7 or client-side load balancing`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`REST`}),`: nouns in URLs, correct status codes, cursor pagination for large lists, `,t.jsx(n.code,{children:`Idempotency-Key`}),` on non-idempotent writes, Problem Details for errors, an OpenAPI document checked in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`gRPC`}),`: always set a `,t.jsx(n.strong,{children:`deadline`}),`, propagate it downstream, retry only idempotent methods, put a version in the package name (`,t.jsx(n.code,{children:`orders.v1`}),`), and run `,t.jsx(n.code,{children:`buf lint`}),` and `,t.jsx(n.code,{children:`buf breaking`}),` in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GraphQL`}),`: batch every resolver that fetches by key with DataLoader, use trusted documents for first-party apps, enforce depth and cost limits, use Relay-style cursor connections for lists, and deprecate fields instead of removing them.`]}),`
`,t.jsx(n.li,{children:`Do not expose your internal gRPC services directly to the internet; put a gateway in front.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub`}),` offers both a REST API (v3) and a GraphQL API (v4). GraphQL lets integrations fetch a repository, its issues and their labels in one query.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Cloud APIs`}),` are defined in Protobuf and served as gRPC and as REST/JSON from the same definitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` runs a federated GraphQL graph for its apps (its DGS framework is open source) and uses gRPC between many backend services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shopify`}),` has made GraphQL its primary Admin API and treats its REST Admin API as legacy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),` is a classic REST API with idempotency keys, cursor pagination and date-based versioning.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GraphQL specs moved forward`}),`: the GraphQL spec got a new edition in 2025 after a four-year gap, then a September 2026 edition on a roughly yearly cadence. The `,t.jsx(n.strong,{children:`GraphQL over HTTP`}),` specification had its first release in 2026 and standardises the `,t.jsx(n.code,{children:`application/graphql-response+json`}),` media type and status code rules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vendor-neutral federation`}),`: the GraphQL Foundation's Composite Schemas working group renamed its draft the `,t.jsx(n.strong,{children:`GraphQL Federation specification`}),` in September 2026. It builds on Apollo Federation and ChilliCream's Fusion but is still an early-stage draft, so Apollo Federation remains the production default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connect RPC`}),` (from Buf) joined the CNCF as a Sandbox project in 2024. One server speaks gRPC, gRPC-Web and the Connect protocol, so browsers and `,t.jsx(n.code,{children:`curl`}),` can call Protobuf APIs without a translating proxy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protobuf Editions`}),` (`,t.jsx(n.code,{children:`edition = "2023"`}),`, then `,t.jsx(n.code,{children:`"2024"`}),`) are replacing the `,t.jsx(n.code,{children:`proto2`}),` / `,t.jsx(n.code,{children:`proto3`}),` syntax split with per-feature settings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAPI 3.2`}),` (September 2025) added streaming responses (including SSE) and support for the proposed HTTP `,t.jsx(n.code,{children:`QUERY`}),` method, a safe, idempotent read that carries a body.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`APIs for AI agents`}),`: agents increasingly call APIs through tool protocols like MCP. Well-described OpenAPI and GraphQL schemas make that much easier.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`REST`}),` is a restaurant with a fixed menu: each dish (resource) has a number, and you order dish 42 the same way every time. `,t.jsx(n.strong,{children:`GraphQL`}),` is a buffet where you hand the chef a list of exactly what you want on one plate. `,t.jsx(n.strong,{children:`gRPC`}),` is the kitchen's internal ticket system: short, coded, fast, and only staff can read it.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`Compare REST, gRPC and GraphQL. When would you pick each?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`REST`}),`: resources over HTTP with JSON. Universal, cacheable, easy to debug. Pick it for `,t.jsx(n.strong,{children:`public and partner APIs`}),` and simple CRUD.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`gRPC`}),`: contract-first RPC with Protobuf over HTTP/2. Fast, typed, streaming, deadlines. Pick it for `,t.jsx(n.strong,{children:`internal service-to-service`}),` calls, especially in polyglot or latency-sensitive systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GraphQL`}),`: client-shaped queries against a typed schema on one endpoint. Pick it as a `,t.jsx(n.strong,{children:`BFF`}),` for web and mobile apps that need data from many services in one round trip.`]}),`
`]}),t.jsx(n.p,{children:`Many systems combine them: gRPC inside, GraphQL for first-party apps, REST for third parties.`})]}),`
`,t.jsxs(s,{q:`What is the N+1 problem in GraphQL and how do you solve it?`,children:[t.jsx(n.p,{children:`A list resolver returns N items, and a nested field resolver then runs once per item, each making its own backend call: 1 + N calls. With nesting it multiplies.`}),t.jsxs(n.p,{children:[`Fix it with `,t.jsx(n.strong,{children:`DataLoader`}),` (or an equivalent): resolvers call `,t.jsx(n.code,{children:`loader.load(key)`}),`, the loader collects all keys requested in the same tick, deduplicates them and makes `,t.jsx(n.strong,{children:`one batched call`}),` (`,t.jsx(n.code,{children:`WHERE id IN (...)`}),` or `,t.jsx(n.code,{children:`GET /users?ids=...`}),`). It also caches per request. Other mitigations: look-ahead at the selection set to join in one query, and query cost limits.`]})]}),`
`,t.jsxs(s,{q:`Which HTTP methods are idempotent and why does it matter?`,children:[t.jsxs(n.p,{children:[t.jsx(n.code,{children:`GET`}),`, `,t.jsx(n.code,{children:`HEAD`}),`, `,t.jsx(n.code,{children:`PUT`}),`, `,t.jsx(n.code,{children:`DELETE`}),` (and `,t.jsx(n.code,{children:`OPTIONS`}),`) are idempotent: repeating them leaves the server in the same state. `,t.jsx(n.code,{children:`POST`}),` is not, and `,t.jsx(n.code,{children:`PATCH`}),` is not guaranteed to be.`]}),t.jsxs(n.p,{children:[`It matters for `,t.jsx(n.strong,{children:`retries`}),`. Clients, proxies and service meshes retry on timeouts. Retrying an idempotent call is safe; retrying a `,t.jsx(n.code,{children:`POST /payments`}),` can double-charge. To make a `,t.jsx(n.code,{children:`POST`}),` safe to retry, accept an `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`Idempotency-Key`})}),` header, store the key with the first result and replay that result for duplicates.`]})]}),`
`,t.jsxs(s,{q:`Why does gRPC need special load balancing?`,children:[t.jsxs(n.p,{children:[`gRPC multiplexes all calls over `,t.jsx(n.strong,{children:`one long-lived HTTP/2 connection`}),`. An L4 load balancer balances connections, not requests, so every call from that client lands on the same backend, and new backends get no traffic until clients reconnect.`]}),t.jsxs(n.p,{children:[`Fixes: an `,t.jsx(n.strong,{children:`L7 proxy`}),` that balances per request (Envoy, Linkerd, Istio), or `,t.jsx(n.strong,{children:`client-side load balancing`}),` where the gRPC client opens sub-connections to all backends and picks per call (DNS or xDS based). Setting a max connection age on servers also forces periodic rebalancing.`]})]}),`
`,t.jsxs(s,{q:`Offset vs cursor pagination: which do you use for a large, changing feed?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Cursor (keyset) pagination.`}),` The cursor encodes the last item's sort key, for example `,t.jsx(n.code,{children:`(created_at, id)`}),`, and the next page is `,t.jsx(n.code,{children:`WHERE (created_at, id) < (last values) ORDER BY ... LIMIT 20`}),`. That query uses an index and is fast at any depth, and it does not skip or repeat items when new rows are inserted.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Offset`}),` (`,t.jsx(n.code,{children:`LIMIT 20 OFFSET 10000`}),`) forces the database to read and discard 10,000 rows and shifts when data changes. It is fine for small admin tables where users need to jump to page N.`]})]}),`
`,t.jsx(s,{q:`How do you protect a public GraphQL API from expensive queries?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Depth limits`}),` and `,t.jsx(n.strong,{children:`query cost analysis`}),` (assign a cost per field and list size, reject queries over a budget).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pagination required`}),` on every list field, with a max page size.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeouts`}),` and per-client `,t.jsx(n.strong,{children:`rate limits based on cost`}),`, not request count (GitHub and Shopify do this).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trusted documents / persisted queries`}),` for first-party apps, so arbitrary queries are rejected entirely.`]}),`
`,t.jsx(n.li,{children:`Disable introspection in production if the schema is private, and batch resolvers to avoid N+1 amplification.`}),`
`]})}),`
`,t.jsxs(s,{q:`What are gRPC deadlines and why should they be propagated?`,children:[t.jsxs(n.p,{children:[`A deadline is the absolute time by which the client needs an answer. gRPC sends it in the `,t.jsx(n.code,{children:`grpc-timeout`}),` header, and the server can see how much time remains. When it passes, the call is cancelled with `,t.jsx(n.code,{children:`DEADLINE_EXCEEDED`}),`.`]}),t.jsxs(n.p,{children:[`Propagating it means each downstream call uses the `,t.jsx(n.strong,{children:`remaining`}),` budget, not a fresh timeout. Otherwise a service may keep doing work for a caller that already gave up, wasting resources and making overload worse. Cancellation also flows down the chain.`]})]}),`
`,t.jsxs(s,{q:`How does GraphQL federation work?`,children:[t.jsxs(n.p,{children:[`Each team owns a `,t.jsx(n.strong,{children:`subgraph`}),` with part of the schema. Shared types are `,t.jsx(n.strong,{children:`entities`}),` marked with a key, such as `,t.jsx(n.code,{children:`User @key(fields: id)`}),`. Subgraphs can add fields to entities owned elsewhere. A `,t.jsx(n.strong,{children:`schema registry`}),` composes all subgraphs into one `,t.jsx(n.strong,{children:`supergraph`}),` and checks for conflicts in CI.`]}),t.jsxs(n.p,{children:[`At runtime the `,t.jsx(n.strong,{children:`router`}),` receives a client query, builds a `,t.jsx(n.strong,{children:`query plan`}),`, fetches from one subgraph, passes entity keys to others to resolve their fields, and merges the results. Clients see one graph; teams deploy independently.`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Match the style to the caller: `,t.jsx(n.strong,{children:`REST`}),` for anyone on the internet, `,t.jsx(n.strong,{children:`gRPC`}),` for your own services talking fast and typed, `,t.jsx(n.strong,{children:`GraphQL`}),` for your own frontends that need many things in one round trip. In interviews, mention idempotency and cursor pagination for REST, HTTP/2, deadlines and load balancing for gRPC, and N+1 with DataLoader, persisted queries and federation for GraphQL.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};