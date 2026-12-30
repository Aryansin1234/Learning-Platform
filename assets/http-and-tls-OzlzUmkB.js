import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HTTP/1.1, HTTP/2, HTTP/3 & TLS`,summary:`What happens on the wire before and during a web request: TCP and QUIC handshakes, TLS 1.3, and how each HTTP version moves data.`,level:`Intermediate`,tags:[`HTTP/1.1`,`HTTP/2`,`HTTP/3`,`QUIC`,`TLS 1.3`,`TCP`,`head-of-line blocking`,`HPACK`,`caching headers`],order:7};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Before a single byte of a page arrives, the client spends round trips on handshakes: `,t.jsx(n.strong,{children:`1 RTT for TCP`}),` plus `,t.jsx(n.strong,{children:`1 RTT for TLS 1.3`}),`. `,t.jsx(n.strong,{children:`HTTP/1.1`}),` sends one request at a time per connection, `,t.jsx(n.strong,{children:`HTTP/2`}),` multiplexes many streams over one TCP connection but still suffers TCP head-of-line blocking, and `,t.jsx(n.strong,{children:`HTTP/3`}),` runs over `,t.jsx(n.strong,{children:`QUIC`}),` on UDP, merging transport and TLS handshakes and making streams independent.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP`}),` (Hypertext Transfer Protocol) is the request/response protocol of the web: a method and path go out (`,t.jsx(n.code,{children:`GET /cart`}),`), a status, headers and body come back. The meaning (methods, status codes, headers) is the same in every version (RFC 9110); versions differ only in how messages are carried.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS`}),` (Transport Layer Security) encrypts and authenticates the connection. The server proves its identity with a certificate; both sides agree on keys. TLS 1.3 (RFC 8446) is the current version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TCP`}),` gives a reliable, ordered byte stream. `,t.jsx(n.strong,{children:`QUIC`}),` (RFC 9000) gives reliable, encrypted, multiplexed streams on top of UDP.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Protocol stacks: HTTP/3 replaces TCP + TLS with QUIC over UDP
flowchart TB
  subgraph H1 ["HTTP/1.1"]
    A1["HTTP/1.1 · text"] --> A2["TLS (optional)"] --> A3[TCP] --> A4[IP]
  end
  subgraph H2 ["HTTP/2"]
    B1["HTTP/2 · binary frames, HPACK"] --> B2["TLS 1.2+"] --> B3[TCP] --> B4[IP]
  end
  subgraph H3 ["HTTP/3"]
    C1["HTTP/3 · QPACK"] --> C2["QUIC · streams + TLS 1.3 built in"] --> C3[UDP] --> C4[IP]
  end
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency is mostly round trips`}),`: on a 100 ms mobile path, two handshake round trips cost 200 ms before the request is even sent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Choosing a protocol version`}),` changes how many connections you need, how lost packets hurt you, and how proxies and load balancers must be configured.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS everywhere`}),` is mandatory for modern browser features, HTTP/2 in browsers and all of HTTP/3.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching headers and status codes`}),` are the contract between your servers, CDNs and browsers.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`connection-setup`,children:`Connection setup`}),`
`,t.jsx(n.h3,{id:`tcp-three-way-handshake`,children:`TCP three-way handshake`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Client sends `,t.jsx(n.strong,{children:`SYN`}),` with its initial sequence number.`]}),`
`,t.jsxs(n.li,{children:[`Server replies `,t.jsx(n.strong,{children:`SYN-ACK`}),` with its own sequence number and an acknowledgement.`]}),`
`,t.jsxs(n.li,{children:[`Client sends `,t.jsx(n.strong,{children:`ACK`}),`. The connection is open after `,t.jsx(n.strong,{children:`1 RTT`}),`; the client can send data with or right after this ACK.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`tls-13-handshake-1-rtt`,children:`TLS 1.3 handshake (1-RTT)`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ClientHello`}),`: supported cipher suites, the server name (`,t.jsx(n.strong,{children:`SNI`}),`), the application protocols it speaks (`,t.jsx(n.strong,{children:`ALPN`}),`, for example `,t.jsx(n.code,{children:`h2`}),`, `,t.jsx(n.code,{children:`http/1.1`}),`), and a `,t.jsx(n.strong,{children:`key share`}),` guessed for the likely key exchange group (for example X25519).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ServerHello`}),` with the server's key share. Both sides can now derive keys, so everything after this is encrypted: `,t.jsx(n.strong,{children:`EncryptedExtensions`}),`, `,t.jsx(n.strong,{children:`Certificate`}),`, `,t.jsx(n.strong,{children:`CertificateVerify`}),` (proof the server owns the private key) and `,t.jsx(n.strong,{children:`Finished`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Client verifies the certificate chain and sends its `,t.jsx(n.strong,{children:`Finished`}),`, followed immediately by the first HTTP request.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`TLS 1.2 needed `,t.jsx(n.strong,{children:`2 RTT`}),` for the same thing. TLS 1.3 also removed weak algorithms such as RSA key exchange, so every connection has forward secrecy.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant S as Server
  C->>S: SYN
  S-->>C: SYN-ACK
  C->>S: ACK
  Note over C,S: TCP open after 1 RTT
  C->>S: ClientHello (SNI, ALPN, key_share)
  S-->>C: ServerHello + EncryptedExtensions, Certificate, CertificateVerify, Finished
  C->>S: Finished + GET / (encrypted)
  S-->>C: 200 OK (encrypted)
  Note over C,S: First response byte after about 2 RTT
`})}),`
`,t.jsx(s,{title:`TCP, then TLS 1.3, then the first HTTP/2 request`,height:300,nodes:[{id:`browser`,label:`Browser`,sub:`Chrome`,x:10,y:50,kind:`client`},{id:`edge`,label:`Edge server`,sub:`Nginx · shop.example.com`,x:50,y:50,kind:`lb`},{id:`app`,label:`App server`,sub:`10.0.1.11:8080`,x:88,y:50,kind:`service`}],steps:[{from:`browser`,to:`edge`,label:`SYN · seq=1000`,detail:`The browser asks to open a TCP connection to port 443 and picks a random starting sequence number.`},{from:`edge`,to:`browser`,label:`SYN-ACK · seq=5000 ack=1001`,detail:`The server agrees, picks its own sequence number and acknowledges the client’s.`},{from:`browser`,to:`edge`,label:`ACK · ack=5001`,detail:`TCP is open after one round trip. Nothing is encrypted yet.`},{from:`browser`,to:`edge`,label:`ClientHello · SNI, ALPN h2, key_share`,detail:`SNI says which site it wants, ALPN offers h2 and http/1.1, and the key share lets the server finish key exchange in one reply.`},{from:`edge`,to:`browser`,label:`ServerHello + Cert + CertVerify + Fin`,detail:`The server sends its key share, then (already encrypted) its certificate, a signature proving it owns the key, and Finished. ALPN picks h2.`},{from:`browser`,to:`browser`,label:`verify cert chain for shop.example.com`,detail:`The browser checks the chain up to a trusted root, the host name and the validity dates.`},{from:`browser`,to:`edge`,label:`Finished + HEADERS: GET /`,detail:`The client completes TLS and sends the HTTP/2 request on stream 1 in the same flight. Total so far: 2 RTT.`},{from:`edge`,to:`app`,label:`GET / (pooled keep-alive)`,detail:`TLS ends at the edge. The request goes to the app over an already-open internal connection, so no new handshake.`},{from:`app`,to:`edge`,label:`200 OK · text/html`,detail:`The app renders the page.`},{from:`edge`,to:`browser`,label:`HEADERS 200 + DATA frames`,tone:`ok`,detail:`The edge sends the response as HTTP/2 frames on stream 1. Further requests reuse this connection with zero handshake cost.`}]}),`
`,t.jsx(n.h3,{id:`tls-13-resumption-and-0-rtt`,children:`TLS 1.3 resumption and 0-RTT`}),`
`,t.jsxs(n.p,{children:[`When a client has connected before, the server can give it a `,t.jsx(n.strong,{children:`session ticket`}),` (pre-shared key). On the next visit the client can send `,t.jsx(n.strong,{children:`early data`}),` (the HTTP request) in its very first flight: `,t.jsx(n.strong,{children:`0-RTT`}),`.`]}),`
`,t.jsx(n.p,{children:`Caveats:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Early data is `,t.jsx(n.strong,{children:`replayable`}),`: an attacker can capture and resend it. Only allow it for safe, idempotent requests like `,t.jsx(n.code,{children:`GET`}),`. Servers and CDNs often reject early data for anything else, and can answer `,t.jsx(n.code,{children:`425 Too Early`}),`.`]}),`
`,t.jsx(n.li,{children:`Early data does not have full forward secrecy, since it is protected only by the resumption key.`}),`
`,t.jsx(n.li,{children:`Many deployments disable 0-RTT entirely and accept 1-RTT resumption.`}),`
`]}),`
`,t.jsx(n.h2,{id:`http-versions`,children:`HTTP versions`}),`
`,t.jsx(n.h3,{id:`http11`,children:`HTTP/1.1`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Text protocol. `,t.jsx(n.strong,{children:`Keep-alive`}),` (persistent connections) is the default, so one TCP+TLS connection can carry many requests, `,t.jsx(n.strong,{children:`one after another`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Head-of-line blocking`}),`: a slow response blocks every request queued behind it on that connection. Pipelining was meant to fix this but was never usable in browsers.`]}),`
`,t.jsxs(n.li,{children:[`Browsers work around it by opening `,t.jsx(n.strong,{children:`about 6 connections per host`}),`, which led to tricks like domain sharding, sprites and bundling.`]}),`
`,t.jsx(n.li,{children:`Headers are repeated uncompressed on every request (cookies, user agent).`}),`
`]}),`
`,t.jsx(n.h3,{id:`http2`,children:`HTTP/2`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Binary framing`}),`: messages are split into frames tagged with a `,t.jsx(n.strong,{children:`stream ID`}),`, so many requests and responses are `,t.jsx(n.strong,{children:`multiplexed`}),` on one connection, interleaved.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HPACK`}),` header compression: a static and dynamic table of previously sent headers, so repeated headers cost a few bytes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stream prioritisation`}),` and flow control per stream. Server push existed but browsers removed it; `,t.jsx(n.strong,{children:`103 Early Hints`}),` replaced it.`]}),`
`,t.jsxs(n.li,{children:[`Problem left: it still runs on `,t.jsx(n.strong,{children:`one TCP connection`}),`. A single lost packet stalls `,t.jsx(n.strong,{children:`all`}),` streams until it is retransmitted, because TCP delivers bytes in order. On lossy networks this can be worse than HTTP/1.1's six connections.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`http3-over-quic`,children:`HTTP/3 over QUIC`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`QUIC`}),` runs over `,t.jsx(n.strong,{children:`UDP`}),` port 443 and implements reliability, congestion control and streams itself, in user space.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS 1.3 is built in`}),`: the transport and crypto handshakes are combined, so a new connection takes `,t.jsx(n.strong,{children:`1 RTT`}),` (0-RTT on resumption) instead of 2.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Independent streams`}),`: a lost packet only stalls the stream it belongs to. No transport head-of-line blocking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection migration`}),`: connections are identified by a `,t.jsx(n.strong,{children:`connection ID`}),`, not the IP and port 4-tuple, so a phone moving from Wi-Fi to mobile data keeps its connection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`QPACK`}),` replaces HPACK, because HPACK assumes in-order delivery that QUIC streams do not guarantee.`]}),`
`,t.jsxs(n.li,{children:[`Discovery: the server advertises HTTP/3 with an `,t.jsx(n.code,{children:`Alt-Svc: h3=":443"`}),` header or a DNS `,t.jsx(n.strong,{children:`HTTPS`}),` record; browsers fall back to HTTP/2 over TCP if UDP is blocked.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One lost packet: who has to wait?
flowchart LR
  L["Packet for stream 3 lost"] --> T{"Transport"}
  T -->|"HTTP/2 over TCP"| ALL["Streams 1, 3, 5 all wait for the retransmit"]
  T -->|"HTTP/3 over QUIC"| ONE["Only stream 3 waits, 1 and 5 continue"]
`})}),`
`,t.jsx(n.h3,{id:`comparison`,children:`Comparison`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`HTTP/1.1`}),t.jsx(n.th,{children:`HTTP/2`}),t.jsx(n.th,{children:`HTTP/3`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transport`}),t.jsx(n.td,{children:`TCP`}),t.jsx(n.td,{children:`TCP`}),t.jsx(n.td,{children:`QUIC over UDP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encoding`}),t.jsx(n.td,{children:`Text`}),t.jsx(n.td,{children:`Binary frames`}),t.jsx(n.td,{children:`Binary frames`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrency`}),t.jsx(n.td,{children:`One request at a time per connection`}),t.jsx(n.td,{children:`Many streams on one connection`}),t.jsx(n.td,{children:`Many independent streams`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Header compression`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`HPACK`}),t.jsx(n.td,{children:`QPACK`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Head-of-line blocking`}),t.jsx(n.td,{children:`At HTTP and TCP level`}),t.jsx(n.td,{children:`At TCP level`}),t.jsx(n.td,{children:`Removed at transport level`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`New connection cost with TLS 1.3`}),t.jsx(n.td,{children:`2 RTT (TCP + TLS)`}),t.jsx(n.td,{children:`2 RTT (TCP + TLS)`}),t.jsx(n.td,{children:`1 RTT`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Connection migration`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes, via connection IDs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encryption`}),t.jsx(n.td,{children:`Optional`}),t.jsx(n.td,{children:`Required by browsers`}),t.jsx(n.td,{children:`Always`})]})]})]}),`
`,t.jsx(n.h2,{id:`status-codes-cheat-sheet`,children:`Status codes cheat sheet`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Code`}),t.jsx(n.th,{children:`Meaning`}),t.jsx(n.th,{children:`When you see it`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`200 OK`}),t.jsx(n.td,{children:`Success`}),t.jsx(n.td,{children:`Normal response`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`201 Created`}),t.jsx(n.td,{children:`Resource created`}),t.jsxs(n.td,{children:[`Successful `,t.jsx(n.code,{children:`POST`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`204 No Content`}),t.jsx(n.td,{children:`Success, empty body`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`DELETE`}),`, some `,t.jsx(n.code,{children:`PUT`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`206 Partial Content`}),t.jsx(n.td,{children:`Range response`}),t.jsx(n.td,{children:`Video seeking, resumable downloads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`301 / 308`}),t.jsx(n.td,{children:`Permanent redirect`}),t.jsx(n.td,{children:`308 keeps the method and body`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`302 / 307`}),t.jsx(n.td,{children:`Temporary redirect`}),t.jsx(n.td,{children:`307 keeps the method and body`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`304 Not Modified`}),t.jsx(n.td,{children:`Cached copy is still valid`}),t.jsxs(n.td,{children:[`Conditional `,t.jsx(n.code,{children:`GET`}),` with `,t.jsx(n.code,{children:`If-None-Match`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`400 Bad Request`}),t.jsx(n.td,{children:`Malformed request`}),t.jsx(n.td,{children:`Validation failures`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`401 Unauthorized`}),t.jsx(n.td,{children:`Not authenticated`}),t.jsx(n.td,{children:`Missing or invalid token`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`403 Forbidden`}),t.jsx(n.td,{children:`Authenticated but not allowed`}),t.jsx(n.td,{children:`Missing permission`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`404 Not Found`}),t.jsx(n.td,{children:`No such resource`}),t.jsx(n.td,{children:`Wrong path or ID`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`409 Conflict`}),t.jsx(n.td,{children:`State conflict`}),t.jsx(n.td,{children:`Version mismatch, duplicate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`425 Too Early`}),t.jsx(n.td,{children:`Refusing replayable early data`}),t.jsx(n.td,{children:`TLS 0-RTT request rejected`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`429 Too Many Requests`}),t.jsx(n.td,{children:`Rate limited`}),t.jsxs(n.td,{children:[`Check `,t.jsx(n.code,{children:`Retry-After`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 Internal Server Error`}),t.jsx(n.td,{children:`Bug or unhandled error`}),t.jsx(n.td,{children:`Server side`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`502 Bad Gateway`}),t.jsx(n.td,{children:`Proxy got a bad reply from upstream`}),t.jsx(n.td,{children:`Backend crashed or closed the connection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`503 Service Unavailable`}),t.jsx(n.td,{children:`Temporarily overloaded or down`}),t.jsx(n.td,{children:`Load shedding, maintenance`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`504 Gateway Timeout`}),t.jsx(n.td,{children:`Proxy timed out waiting for upstream`}),t.jsx(n.td,{children:`Slow backend`})]})]})]}),`
`,t.jsx(n.h2,{id:`caching-headers`,children:`Caching headers`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Response: cache for 10 minutes in browsers and CDNs, with a validator
Cache-Control: public, max-age=600
ETag: "v42-a1b2"
Last-Modified: Mon, 28 Dec 2026 09:00:00 GMT
Vary: Accept-Encoding

# Later request: revalidate cheaply
If-None-Match: "v42-a1b2"
If-Modified-Since: Mon, 28 Dec 2026 09:00:00 GMT

# Response if unchanged: no body
HTTP/1.1 304 Not Modified
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`max-age`}),` is freshness in seconds; `,t.jsx(n.code,{children:`s-maxage`}),` overrides it for shared caches (CDNs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`no-cache`}),` means store but `,t.jsx(n.strong,{children:`revalidate every time`}),`; `,t.jsx(n.code,{children:`no-store`}),` means never store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`private`}),` keeps responses out of shared caches; `,t.jsx(n.code,{children:`immutable`}),` tells browsers not to revalidate fingerprinted files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`ETag`}),` with `,t.jsx(n.code,{children:`If-None-Match`}),` (or `,t.jsx(n.code,{children:`Last-Modified`}),` with `,t.jsx(n.code,{children:`If-Modified-Since`}),`) turns a full download into a tiny `,t.jsx(n.code,{children:`304`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-http3`,children:`Advantages and disadvantages of HTTP/3`}),`
`,t.jsx(i,{pros:[`Faster connection setup: 1 RTT, 0-RTT on resumption`,`No transport head-of-line blocking, better on lossy mobile links`,`Connection migration across network changes`,`Always encrypted, including most transport metadata`],cons:[`UDP is blocked or throttled on some corporate networks, so TCP fallback is still needed`,`Higher CPU cost per byte than kernel TCP in many stacks`,`Harder to observe and debug with traditional network tools`,`L4 load balancers must route by connection ID, not the 4-tuple`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`TLS 1.3`}),` (keep 1.2 for old clients) and modern certificates (ECDSA where supported); automate renewal with ACME.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`HTTP/2`}),` everywhere and `,t.jsx(n.strong,{children:`HTTP/3`}),` at the edge (most CDNs do this with a switch).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reuse connections`}),`: keep-alive and connection pools between proxies and backends.`]}),`
`,t.jsx(n.li,{children:`Avoid HTTP/1.1-era hacks under HTTP/2 and HTTP/3: domain sharding defeats multiplexing.`}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`0-RTT only for idempotent requests`}),`, or not at all.`]}),`
`,t.jsxs(n.li,{children:[`Set explicit `,t.jsx(n.code,{children:`Cache-Control`}),` on every response, and use `,t.jsx(n.code,{children:`ETag`}),` for revalidation.`]}),`
`,t.jsxs(n.li,{children:[`Turn on `,t.jsx(n.strong,{children:`HSTS`}),` so browsers never try plain HTTP first.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google and QUIC`}),`: Google built QUIC for Chrome and its services before it was standardised at the IETF in 2021 (RFC 9000), and HTTP/3 followed in 2022 (RFC 9114).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDNs`}),`: Cloudflare, Fastly, Akamai and CloudFront serve HTTP/3 to browsers while talking HTTP/1.1 or HTTP/2 to origins.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mobile apps`}),`: apps on unreliable networks benefit most from QUIC connection migration and the removal of head-of-line blocking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`gRPC`}),`: built on HTTP/2 streams, which is why it needs HTTP/2 end to end through proxies.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-quantum key exchange is mainstream`}),`: the hybrid `,t.jsx(n.code,{children:`X25519MLKEM768`}),` group (classic X25519 plus the NIST ML-KEM standard published in 2024) is on by default in Chrome since late 2024 and in Firefox, and Cloudflare reports a large share of its TLS traffic now uses it. OpenSSL 3.5 (2025) added ML-KEM support.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shorter certificate lifetimes`}),`: a 2025 CA/Browser Forum ballot cuts maximum public TLS certificate validity to 200 days from March 2026, 100 days from March 2027 and 47 days from March 2029, making automated renewal mandatory in practice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revocation changes`}),`: Let's Encrypt shut down its OCSP service in 2025 and relies on CRLs, and browsers increasingly use their own pushed revocation lists.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/2 attack lessons`}),`: Rapid Reset (2023) and the CONTINUATION flood disclosures (2024) showed how cheap stream operations can exhaust servers, leading proxies to add per-connection stream and frame limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encrypted Client Hello (ECH)`}),` hides the SNI host name, using keys published in DNS HTTPS records. It is supported in Chrome and Firefox and enabled by Cloudflare.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`HTTP/1.1`}),` is a single-lane drive-through: each car waits for the one ahead to get its order, so restaurants open six lanes. `,t.jsx(n.strong,{children:`HTTP/2`}),` is one wide lane where many orders are taken at once, but if one car breaks down (lost packet) everyone behind it stops. `,t.jsx(n.strong,{children:`HTTP/3`}),` gives every order its own lane, so a breakdown only blocks that one, and you can switch roads (networks) without losing your place.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(o,{q:`Walk through what happens on the network when a browser loads an HTTPS page for the first time.`,children:[t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS`}),` lookup for the host name.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TCP handshake`}),`: SYN, SYN-ACK, ACK (1 RTT).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS 1.3 handshake`}),`: ClientHello with SNI, ALPN and key share; ServerHello with certificate, CertificateVerify and Finished; client verifies the certificate and sends Finished (1 RTT).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP request`}),` sent right after the client Finished; the response arrives about 2 RTT after starting.`]}),`
`,t.jsx(n.li,{children:`Further resources reuse the same connection (HTTP/2 multiplexing).`}),`
`]}),t.jsx(n.p,{children:`With HTTP/3, steps 2 and 3 merge into a single QUIC handshake of 1 RTT.`})]}),`
`,t.jsx(o,{q:`What is head-of-line blocking, and how do HTTP/2 and HTTP/3 deal with it?`,children:t.jsxs(n.p,{children:[`Head-of-line blocking is when one slow or lost item blocks everything queued behind it. `,t.jsx(n.strong,{children:`HTTP/1.1`}),` has it at the application level (one response at a time per connection). `,t.jsx(n.strong,{children:`HTTP/2`}),` fixes that with multiplexed streams, but all streams share one TCP byte stream, so one lost packet stalls all of them until retransmission. `,t.jsx(n.strong,{children:`HTTP/3`}),` uses QUIC, where each stream is ordered independently, so a lost packet only delays its own stream.`]})}),`
`,t.jsx(o,{q:`Why is TLS 1.3 faster than TLS 1.2, and what is 0-RTT?`,children:t.jsxs(n.p,{children:[`TLS 1.3 sends the client's key share in the first message, so the server can respond with everything needed and the handshake finishes in `,t.jsx(n.strong,{children:`1 RTT`}),` instead of 2. It also removed slow and insecure options. `,t.jsx(n.strong,{children:`0-RTT`}),` lets a returning client send its first request together with the ClientHello using a pre-shared key from an earlier session. The risk is `,t.jsx(n.strong,{children:`replay`}),`: early data can be resent by an attacker, so it should only be accepted for idempotent requests.`]})}),`
`,t.jsx(o,{q:`Why does HTTP/3 use UDP instead of TCP?`,children:t.jsx(n.p,{children:`TCP is implemented in operating system kernels and middleboxes, so changing it is extremely slow, and its in-order byte stream causes head-of-line blocking for multiplexed protocols. QUIC builds reliability, congestion control, streams and encryption on top of UDP in user space. That allows independent streams, a combined transport and TLS handshake, connection migration via connection IDs, and faster evolution. UDP was chosen because it passes through most networks.`})}),`
`,t.jsx(o,{q:`What changes for load balancers and proxies with HTTP/2 and HTTP/3?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/2`}),`: one long-lived connection carries many requests, so `,t.jsx(n.strong,{children:`L4 balancing`}),` spreads connections, not requests, and can leave load uneven. Use L7 balancing per request (Envoy, ALB) for gRPC and HTTP/2.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/3`}),`: traffic is UDP, so L4 balancers must keep a QUIC connection on one backend using the `,t.jsx(n.strong,{children:`connection ID`}),`, not the 4-tuple, because the client's IP and port can change.`]}),`
`,t.jsx(n.li,{children:`Most setups terminate HTTP/3 at the edge and speak HTTP/1.1 or HTTP/2 to backends.`}),`
`]})}),`
`,t.jsx(o,{q:`What is the difference between no-cache and no-store?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`no-store`}),` forbids any cache from keeping the response; use it for sensitive data. `,t.jsx(n.code,{children:`no-cache`}),` allows storing but requires `,t.jsx(n.strong,{children:`revalidation`}),` with the origin before each reuse, usually via `,t.jsx(n.code,{children:`ETag`}),` / `,t.jsx(n.code,{children:`If-None-Match`}),`, so unchanged content returns a cheap `,t.jsx(n.code,{children:`304 Not Modified`}),`.`]})}),`
`,t.jsx(o,{q:`What is the difference between 502, 503 and 504?`,children:t.jsxs(n.p,{children:[`All are server-side errors usually returned by a proxy or gateway. `,t.jsx(n.strong,{children:`502 Bad Gateway`}),`: the upstream returned an invalid response or closed the connection. `,t.jsx(n.strong,{children:`503 Service Unavailable`}),`: the service is overloaded, in maintenance, or has no healthy backends; it may include `,t.jsx(n.code,{children:`Retry-After`}),`. `,t.jsx(n.strong,{children:`504 Gateway Timeout`}),`: the upstream did not answer within the proxy's timeout.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Count the `,t.jsx(n.strong,{children:`round trips`}),`: TCP 1 + TLS 1.3 1 = 2 RTT before the first response byte, 1 RTT with QUIC, 0-RTT on resumption with replay caveats. HTTP/1.1 is one-at-a-time, HTTP/2 multiplexes but is still bound by TCP head-of-line blocking, HTTP/3 removes it and survives network changes. Know your status codes and caching headers.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};