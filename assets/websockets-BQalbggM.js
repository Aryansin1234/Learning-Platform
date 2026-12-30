import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`WebSockets`,summary:`One long-lived TCP connection where client and server can both send messages at any time, for chat, live feeds and multiplayer.`,level:`Intermediate`,tags:[`RFC 6455`,`real-time`,`full-duplex`,`SSE`,`long polling`,`WebTransport`,`pub/sub`,`NGINX`],order:2};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`WebSockets upgrade a normal HTTP request into a `,t.jsx(n.strong,{children:`persistent, full-duplex`}),` connection. Either side can push messages at any time with tiny framing overhead. Great for chat, tickers and games; the hard part is `,t.jsx(n.strong,{children:`scaling stateful connections`}),` across many servers.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`WebSocket`}),` is a protocol (standardised in `,t.jsx(n.strong,{children:`RFC 6455`}),`, 2011) that provides `,t.jsx(n.strong,{children:`full-duplex, bidirectional`}),` communication over a `,t.jsx(n.strong,{children:`single long-lived TCP connection`}),`. It starts as an HTTP request, then switches protocols so both client and server can send messages whenever they want, without a new request each time.`]}),`
`,t.jsxs(n.p,{children:[`URLs use `,t.jsx(n.code,{children:`ws://`}),` (plain) or `,t.jsx(n.code,{children:`wss://`}),` (over TLS).`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP is request-response`}),`: the server cannot speak until the client asks. It is stateless and effectively one-directional per exchange.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polling is wasteful`}),`: asking every second means most responses say 'nothing new', each carrying full HTTP headers, and updates still arrive up to a second late.`]}),`
`,t.jsxs(n.li,{children:[`WebSockets keep one connection open, so the server `,t.jsx(n.strong,{children:`pushes`}),` updates the moment they happen, with only a few bytes of framing per message.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-handshake`,children:`The handshake`}),`
`,t.jsx(n.p,{children:`The client sends an HTTP/1.1 request asking to upgrade:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET /chat HTTP/1.1
Host: example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13
`})}),`
`,t.jsxs(n.p,{children:[`If the server agrees, it replies with `,t.jsx(n.strong,{children:`101 Switching Protocols`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`Sec-WebSocket-Accept`}),` is a hash of the client key plus a fixed GUID, proving the server understood the WebSocket request (it is not authentication). From here on, the TCP connection carries `,t.jsx(n.strong,{children:`WebSocket frames`}),`, not HTTP.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Browser
  participant S as Server
  C->>S: TCP + TLS handshake
  C->>S: GET /chat with Upgrade websocket
  S-->>C: 101 Switching Protocols
  Note over C,S: Same TCP connection, now WebSocket frames
  C->>S: Text frame - hello
  S-->>C: Text frame - new message from Bob
  S-->>C: Text frame - Bob is typing
  S->>C: Ping
  C-->>S: Pong
  C->>S: Close frame
  S-->>C: Close frame
`})}),`
`,t.jsx(n.h3,{id:`frames`,children:`Frames`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Text`}),` (UTF-8) and `,t.jsx(n.strong,{children:`binary`}),` data frames.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control`}),` frames: `,t.jsx(n.code,{children:`ping`}),`, `,t.jsx(n.code,{children:`pong`}),`, `,t.jsx(n.code,{children:`close`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Client-to-server frames are `,t.jsx(n.strong,{children:`masked`}),` to protect intermediary caches from poisoning attacks.`]}),`
`,t.jsx(n.li,{children:`Header overhead is 2 to 14 bytes per frame, versus hundreds of bytes of HTTP headers per poll.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-time-options-compared`,children:`Real-time options compared`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`Direction`}),t.jsx(n.th,{children:`Connection`}),t.jsx(n.th,{children:`Latency`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Weak spot`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Short polling`}),t.jsx(n.td,{children:`Client asks repeatedly`}),t.jsx(n.td,{children:`New request each interval`}),t.jsx(n.td,{children:`Up to one interval`}),t.jsx(n.td,{children:`Rare updates, simplicity`}),t.jsx(n.td,{children:`Wasted requests, delay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Long polling`}),t.jsx(n.td,{children:`Server holds request until data`}),t.jsx(n.td,{children:`Reopened after every message`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Fallback where nothing else works`}),t.jsx(n.td,{children:`Reconnect overhead per message`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Server-Sent Events (SSE)`}),t.jsx(n.td,{children:`Server → client only`}),t.jsx(n.td,{children:`One HTTP response streamed`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Feeds, notifications, LLM token streaming`}),t.jsx(n.td,{children:`One-way, text only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`WebSockets`}),t.jsx(n.td,{children:`Both ways`}),t.jsx(n.td,{children:`One upgraded TCP connection`}),t.jsx(n.td,{children:`Very low`}),t.jsx(n.td,{children:`Chat, games, collaboration`}),t.jsx(n.td,{children:`Stateful, needs special scaling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`WebTransport`}),t.jsx(n.td,{children:`Both ways, many streams + datagrams`}),t.jsx(n.td,{children:`HTTP/3 over QUIC`}),t.jsx(n.td,{children:`Very low`}),t.jsx(n.td,{children:`Games, media, unreliable datagrams`}),t.jsx(n.td,{children:`Newer, less proxy and browser support`})]})]})]}),`
`,t.jsx(i,{items:[{title:`WebSockets`,tagline:`Two-way, custom protocol after upgrade`,points:[`Client and server both send`,`Text and binary`,`You build reconnect and message IDs yourself`,`Needs proxies that support Upgrade`]},{title:`SSE`,tagline:`One-way stream over plain HTTP`,points:[`Server pushes, client uses normal requests to send`,"Text only (`text/event-stream`)","Built-in auto-reconnect and `Last-Event-ID` resume",`Works through standard HTTP infrastructure, multiplexes on HTTP/2`]},{title:`gRPC streaming`,tagline:`Typed streams over HTTP/2`,points:[`Bidirectional streams with Protobuf contracts`,`Ideal service-to-service`,`Browsers need gRPC-Web, which lacks full bidi`,`Strong typing and code generation`]}]}),`
`,t.jsx(n.h2,{id:`use-cases`,children:`Use cases`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chat and messaging`}),`: WhatsApp Web, Slack, Discord.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Financial tickers`}),`: stock and crypto prices (Robinhood, Binance).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiplayer games`}),`: player positions and actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IoT dashboards`}),`: live device telemetry and commands.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Collaborative editing`}),`: Google Docs-style cursors and edits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Live dashboards`}),`: monitoring, sports scores, delivery tracking.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`architecture-and-scaling`,children:`Architecture and scaling`}),`
`,t.jsxs(n.p,{children:[`A WebSocket connection is `,t.jsx(n.strong,{children:`stateful`}),`: it lives on one specific server. That changes how you balance and scale.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancer / reverse proxy`}),` must support the `,t.jsx(n.code,{children:`Upgrade`}),` header and long-lived connections (high idle timeouts).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stickiness`}),` is built in for the life of the connection, but if the app keeps session state or uses a fallback transport (Socket.IO long polling), you need sticky sessions so all requests reach the same server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out across servers`}),`: user A is on server 1, user B on server 3. Servers publish messages to a shared `,t.jsx(n.strong,{children:`pub/sub backbone`}),` (Redis Pub/Sub, Kafka, NATS) and each server delivers to its own local connections.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`least connections`}),` balancing, because connections are long-lived and round robin leaves servers uneven after restarts.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Each WS server holds its own connections; pub/sub routes messages between them
flowchart LR
  A([Alice]) -->|wss| LB{{"L7 LB / Ingress"}}
  B([Bob]) -->|wss| LB
  C([Carol]) -->|wss| LB
  LB --> W1[WS server 1]
  LB --> W2[WS server 2]
  LB --> W3[WS server 3]
  W1 <-->|"publish / subscribe room:42"| PS[("Redis Pub/Sub / Kafka / NATS")]
  W2 <--> PS
  W3 <--> PS
  W1 --> PR[("Presence store: user to server")]
  W2 --> PR
  W3 --> PR
`})}),`
`,t.jsxs(n.p,{children:[`Flow: Alice (on server 1) sends to room 42 → server 1 publishes to `,t.jsx(n.code,{children:`room:42`}),` → servers 2 and 3, subscribed to that channel, push the message to Bob and Carol on their local sockets.`]}),`
`,t.jsxs(n.p,{children:[`Step by step, from Alice's handshake to Bob's screen. Bob is already connected to WS server 2, which subscribed to `,t.jsx(n.code,{children:`room:42`}),` in Redis when he joined the room:`]}),`
`,t.jsx(c,{title:`Upgrade handshake, then fan-out through Redis Pub/Sub`,height:340,nodes:[{id:`alice`,label:`Alice`,sub:`browser`,x:9,y:28,kind:`client`},{id:`lb`,label:`Load balancer`,sub:`NGINX / ALB`,x:31,y:28,kind:`lb`},{id:`ws1`,label:`WS server 1`,sub:`holds Alice`,x:54,y:28,kind:`service`},{id:`redis`,label:`Redis Pub/Sub`,sub:`channel room:42`,x:54,y:84,kind:`cache`},{id:`ws2`,label:`WS server 2`,sub:`holds Bob`,x:80,y:84,kind:`service`},{id:`bob`,label:`Bob`,sub:`browser`,x:89,y:28,kind:`client`}],steps:[{from:`alice`,to:`lb`,label:`GET /chat Upgrade: websocket`,detail:`After the TLS handshake, the browser sends a normal HTTP/1.1 GET with Upgrade, Connection: Upgrade and a random Sec-WebSocket-Key.`},{from:`lb`,to:`ws1`,label:`GET /chat Upgrade: websocket`,detail:`The load balancer must forward the Upgrade and Connection headers (NGINX needs explicit config for this) and picks server 1.`},{from:`ws1`,to:`lb`,label:`101 Switching Protocols`,tone:`ok`,detail:`Server 1 checks the Origin and the session cookie or token, then accepts and returns Sec-WebSocket-Accept derived from the key.`},{from:`lb`,to:`alice`,label:`101 + Sec-WebSocket-Accept`,tone:`ok`,detail:`From now on the TCP connection carries WebSocket frames. The load balancer just pipes bytes both ways for as long as it stays open.`},{from:`alice`,to:`lb`,label:`text frame: room 42, hi Bob`,detail:`Alice sends a small masked text frame. No new HTTP request and no headers, just a few bytes of framing.`},{from:`lb`,to:`ws1`,label:`same frame (tunnelled)`,detail:`The frame reaches server 1 over the already-open upstream connection.`},{from:`ws1`,to:`redis`,label:`PUBLISH room:42 msg`,detail:`Server 1 does not know where Bob is connected. It publishes the message to the room channel.`},{from:`redis`,to:`ws2`,label:`message on room:42`,detail:`Redis delivers it to every subscriber of the channel. Server 2 subscribed when Bob joined. Redis Pub/Sub is fire-and-forget, so missed messages are not stored.`},{from:`ws2`,to:`bob`,label:`text frame: hi Bob`,tone:`ok`,detail:`Server 2 writes the frame to Bob’s open socket (through his own load balancer connection). End-to-end latency is usually a few milliseconds.`}]}),`
`,t.jsx(n.h3,{id:`nginx-reverse-proxy`,children:`NGINX reverse proxy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-nginx`,children:`location /ws/ {
    proxy_pass http://ws_backend;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_read_timeout 3600s;
}
`})}),`
`,t.jsxs(n.p,{children:[`Without `,t.jsx(n.code,{children:`proxy_http_version 1.1`}),` and the `,t.jsx(n.code,{children:`Upgrade`}),` / `,t.jsx(n.code,{children:`Connection`}),` headers, NGINX drops the upgrade and the handshake fails. The default 60 s read timeout also kills idle sockets unless you raise it or send heartbeats.`]}),`
`,t.jsx(n.h3,{id:`cloud-support`,children:`Cloud support`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes`}),`: most ingress controllers and Gateway API implementations pass `,t.jsx(n.code,{children:`Upgrade`}),` through; tune idle timeouts on the controller and cloud LB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS`}),`: ALB supports WebSockets natively. `,t.jsx(n.strong,{children:`API Gateway WebSocket APIs`}),` manage connections for you and invoke Lambda on `,t.jsx(n.code,{children:`$connect`}),`, `,t.jsx(n.code,{children:`$disconnect`}),` and custom routes; you push back via a connection ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`NGINX / HAProxy / Envoy`}),`: support upgrade with the right config.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`True real-time, server can push instantly`,`Full-duplex: both sides talk on one connection`,`Low per-message overhead after the handshake`,`Supports text and binary data`,`Native support in every modern browser`],cons:[`Stateful connections complicate load balancing and scaling`,`Each open socket costs memory and a file descriptor`,`No built-in reconnect, resume or delivery guarantees`,`Some proxies, firewalls and corporate networks break or time out long connections`,`Deploys drop connections, causing reconnect storms`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Heartbeats`}),`: send ping/pong (or app-level pings) every 20 to 30 s to detect dead peers and keep NATs and proxies from timing out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconnect with exponential backoff and jitter`}),`, so a server restart does not create a thundering herd.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Always use `,t.jsx(n.code,{children:`wss://`})]}),` (TLS). Authenticate during the handshake (token or cookie) and check the `,t.jsx(n.code,{children:`Origin`}),` header to prevent cross-site WebSocket hijacking.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`message broker`}),` (Redis, Kafka, NATS) for horizontal scale and cross-server fan-out.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.strong,{children:`connection limits`}),` per user and per server, rate limit messages, and cap message size.`]}),`
`,t.jsxs(n.li,{children:[`Add `,t.jsx(n.strong,{children:`message IDs or sequence numbers`}),` so clients can resume and dedupe after reconnecting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drain gracefully`}),` on deploy: stop accepting new connections, send a close frame, let clients reconnect elsewhere.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WhatsApp Web`}),`: syncs messages, delivery ticks and typing indicators with the phone in real time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Robinhood / Binance`}),`: stream live prices and order book updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slack / Discord`}),`: real-time messages, presence and typing indicators across millions of concurrent connections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),`: live driver location updates on the rider's map.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SSE is back`}),`: streaming LLM responses token by token (OpenAI, Anthropic and most model APIs) uses Server-Sent Events, because it is one-way, plain HTTP and easy to proxy. The Model Context Protocol moved to a `,t.jsx(n.strong,{children:`Streamable HTTP`}),` transport in 2025 for similar reasons.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WebTransport`}),` runs over `,t.jsx(n.strong,{children:`HTTP/3 and QUIC`}),`, giving multiple streams without head-of-line blocking plus unreliable datagrams. Chromium and Firefox ship it; support across all browsers and proxies is still catching up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WebSockets over HTTP/2 (RFC 8441)`}),` and `,t.jsx(n.strong,{children:`HTTP/3 (RFC 9220)`}),` use extended `,t.jsx(n.code,{children:`CONNECT`}),` so a WebSocket can share a multiplexed connection instead of needing its own TCP socket.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed real-time services`}),` remove connection management: AWS API Gateway WebSocket APIs and AppSync Events, Azure Web PubSub, Cloudflare Durable Objects (with WebSocket hibernation), Ably, Pusher.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`HTTP request-response`}),t.jsx(n.th,{children:`WebSockets`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Direction`}),t.jsx(n.td,{children:`Client asks, server answers`}),t.jsx(n.td,{children:`Both send anytime`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Connection`}),t.jsx(n.td,{children:`Short-lived (or reused with keep-alive)`}),t.jsx(n.td,{children:`One long-lived connection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State`}),t.jsx(n.td,{children:`Stateless`}),t.jsx(n.td,{children:`Stateful per connection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Overhead`}),t.jsx(n.td,{children:`Full headers per request`}),t.jsx(n.td,{children:`Small frame header per message`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Caching and CDNs`}),t.jsx(n.td,{children:`Excellent`}),t.jsx(n.td,{children:`Not cacheable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scaling`}),t.jsx(n.td,{children:`Easy, any server can answer`}),t.jsx(n.td,{children:`Needs pub/sub and connection-aware balancing`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`HTTP polling is like `,t.jsx(n.strong,{children:`sending letters`}),`: every question needs a new letter and you wait for a reply. A WebSocket is a `,t.jsx(n.strong,{children:`phone call`}),`: dial once, then both people talk whenever they want until someone hangs up. SSE is a `,t.jsx(n.strong,{children:`radio broadcast`}),`: you listen, but you cannot talk back on the same channel.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What are WebSockets and why do we need them?`,children:t.jsxs(n.p,{children:[`WebSockets (RFC 6455) give `,t.jsx(n.strong,{children:`full-duplex, bidirectional`}),` communication over one `,t.jsx(n.strong,{children:`persistent TCP connection`}),`, started by an HTTP `,t.jsx(n.code,{children:`Upgrade`}),` handshake that returns `,t.jsx(n.code,{children:`101 Switching Protocols`}),`. We need them because HTTP is request-response: the server cannot push, and polling wastes bandwidth and adds latency. WebSockets let the server push updates instantly with tiny overhead, which suits chat, live prices, games and collaboration.`]})}),`
`,t.jsx(s,{q:`How do WebSockets differ from HTTP?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`HTTP is `,t.jsx(n.strong,{children:`request-response`}),` and `,t.jsx(n.strong,{children:`stateless`}),`; WebSockets are `,t.jsx(n.strong,{children:`bidirectional`}),` and `,t.jsx(n.strong,{children:`stateful`}),`.`]}),`
`,t.jsx(n.li,{children:`HTTP sends full headers on every request; WebSockets use a 2 to 14 byte frame header after a one-time handshake.`}),`
`,t.jsx(n.li,{children:`HTTP responses can be cached by CDNs; WebSocket messages cannot.`}),`
`,t.jsx(n.li,{children:`HTTP scales by sending any request to any server; WebSockets pin a client to one server for the connection's lifetime.`}),`
`]})}),`
`,t.jsxs(s,{q:`WebSockets vs Server-Sent Events: when would you pick each?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`SSE`}),` is one-way (server to client) over plain HTTP, text only, with built-in reconnect and `,t.jsx(n.code,{children:`Last-Event-ID`}),` resume. It works through normal proxies and multiplexes on HTTP/2. Pick it for notifications, feeds, dashboards and `,t.jsx(n.strong,{children:`LLM token streaming`}),`.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`WebSockets`}),` are two-way and support binary. Pick them when the client also sends frequent messages: chat, multiplayer games, collaborative editing.`]}),t.jsx(n.p,{children:`If the client only sends occasionally, SSE plus normal POST requests is often simpler.`})]}),`
`,t.jsx(s,{q:`How do you scale WebSockets to millions of connections?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Many stateless-ish WS servers`}),` behind an L4/L7 LB that supports upgrade and long idle timeouts; use least-connections balancing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pub/sub backbone`}),` (Redis Pub/Sub, Kafka, NATS) so a message published on one server reaches users connected to others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Presence / routing store`}),` mapping user to server, for direct messages.`]}),`
`,t.jsx(n.li,{children:`Tune the OS: file descriptor limits, ephemeral ports, memory per connection; use an event-loop server (Node, Go, Netty, Elixir).`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard`}),` by room or user ID when one channel gets huge.`]}),`
`,t.jsx(n.li,{children:`Handle deploys with graceful draining and clients that reconnect with backoff and jitter.
Or offload connection handling to a managed service.`}),`
`]})}),`
`,t.jsx(s,{q:`What challenges do WebSockets bring in production?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateful scaling`}),`: needs pub/sub fan-out and careful balancing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection drops`}),`: mobile networks, proxies and NAT timeouts. You need heartbeats, reconnect logic and resumable message IDs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No delivery guarantees`}),`: a message sent just before a drop can be lost; add acks and sequence numbers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: cross-site WebSocket hijacking (check `,t.jsx(n.code,{children:`Origin`}),`), auth only at handshake (re-validate long sessions), message-size and rate limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploys`}),`: every restart disconnects clients and can cause reconnect storms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observability`}),`: per-message tracing is harder than per-request logging.`]}),`
`]})}),`
`,t.jsx(s,{q:`Explain WebSockets with an analogy.`,children:t.jsxs(n.p,{children:[`Polling is like `,t.jsx(n.strong,{children:`writing letters`}),`: you send a letter asking 'anything new?' and wait for a reply, again and again. A WebSocket is a `,t.jsx(n.strong,{children:`phone call`}),`: you dial once (the handshake), and then both sides can speak at any moment until someone hangs up (the close frame).`]})}),`
`,t.jsx(s,{q:`What does a load balancer need to support WebSockets?`,children:t.jsxs(n.p,{children:[`It must forward the `,t.jsx(n.code,{children:`Upgrade`}),` and `,t.jsx(n.code,{children:`Connection`}),` headers (HTTP/1.1), allow `,t.jsx(n.strong,{children:`long idle timeouts`}),` or rely on heartbeats, and keep the TCP connection pinned to one backend. Least-connections is better than round robin for long-lived sockets. If you use Socket.IO with long-polling fallback, enable sticky sessions. AWS ALB, NGINX, HAProxy and Envoy all support this with the right config.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`WebSockets = `,t.jsx(n.strong,{children:`persistent two-way pipe after an HTTP upgrade`}),`. In interviews, explain the `,t.jsx(n.code,{children:`101`}),` handshake, compare with polling and SSE, and focus on scaling: upgrade-aware LBs, pub/sub fan-out across servers, heartbeats and reconnect with backoff.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};