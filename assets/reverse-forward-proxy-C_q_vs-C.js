import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Reverse vs Forward Proxy`,summary:`A forward proxy acts for clients going out; a reverse proxy acts for servers taking traffic in. Same mechanics, opposite sides.`,level:`Core`,tags:[`proxy`,`reverse proxy`,`forward proxy`,`Nginx`,`Envoy`,`HAProxy`,`Squid`,`sidecar`,`TLS termination`],order:6};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A proxy is a middleman that receives a request and makes it again on someone's behalf. A `,t.jsx(n.strong,{children:`forward proxy`}),` works for `,t.jsx(n.strong,{children:`clients`}),`: it sits at the edge of a client network and controls or hides outbound traffic. A `,t.jsx(n.strong,{children:`reverse proxy`}),` works for `,t.jsx(n.strong,{children:`servers`}),`: it sits in front of them and handles inbound traffic (TLS, caching, routing, protection). Load balancers and API gateways are specialised reverse proxies.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`proxy server`}),` accepts a connection from one party and opens its own connection to another, relaying requests and responses between them. The two kinds differ by `,t.jsx(n.strong,{children:`whose side the proxy is on`}),` and `,t.jsx(n.strong,{children:`who knows about it`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forward proxy`}),`: configured by the client (browser setting, PAC file, `,t.jsx(n.code,{children:`HTTPS_PROXY`}),` variable, or transparently by the network). The destination server sees the proxy's IP, not the client's. Examples: Squid, corporate secure web gateways such as Zscaler, egress proxies in cloud VPCs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reverse proxy`}),`: the client does not know it exists. DNS for `,t.jsx(n.code,{children:`shop.example.com`}),` points to the proxy, which forwards to private backend servers. Examples: Nginx, HAProxy, Envoy, Traefik, Caddy, Cloudflare, AWS ALB.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Forward proxy: on the client side. Reverse proxy: on the server side.
flowchart LR
  subgraph Corp ["Client network"]
    C1([Laptop]) --> FP["Forward proxy · Squid"]
    C2([Laptop]) --> FP
  end
  FP --> NET((Internet))
  NET --> RP["Reverse proxy · Nginx"]
  subgraph DC ["Server network"]
    RP --> S1[App server 1]
    RP --> S2[App server 2]
  end
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control point`}),`: one place to apply policy, logging and security for many clients or many servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hiding`}),`: forward proxies hide clients from servers; reverse proxies hide servers from clients.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offload`}),`: reverse proxies take TLS, compression, caching and slow-client buffering off application servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Building block`}),`: load balancers, API gateways, CDNs, WAFs and service mesh sidecars are all reverse proxies with extra features.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`use-cases`,children:`Use cases`}),`
`,t.jsx(i,{items:[{title:`Forward proxy`,tagline:`Acts for clients, controls outbound`,points:[`Corporate web filtering and acceptable-use policy`,`Egress control: servers may only reach allowlisted APIs`,`Anonymity and IP masking (privacy proxies, VPN-like services)`,`Shared caching of downloads and package mirrors`,`Logging and data loss prevention, sometimes with TLS inspection`]},{title:`Reverse proxy`,tagline:`Acts for servers, controls inbound`,points:[`TLS termination and certificate management`,`Load balancing and path or host based routing`,`Caching and compression (gzip, Brotli)`,`WAF, rate limiting, request size limits, DDoS absorption`,`Buffering slow clients so app workers are freed quickly`]}]}),`
`,t.jsx(n.h3,{id:`how-https-works-through-a-forward-proxy`,children:`How HTTPS works through a forward proxy`}),`
`,t.jsxs(n.p,{children:[`For plain HTTP the client sends the full URL to the proxy (`,t.jsx(n.code,{children:`GET http://site/path`}),`). For HTTPS it sends `,t.jsx(n.code,{children:`CONNECT host:443`}),`, and the proxy opens a TCP tunnel and relays encrypted bytes. The proxy sees the destination host name, not the URL path or content, unless the organisation runs `,t.jsx(n.strong,{children:`TLS inspection`}),`: the proxy terminates TLS with its own CA certificate that is installed on managed devices, inspects, then re-encrypts.`]}),`
`,t.jsx(n.h2,{id:`flow-forward-proxy-then-reverse-proxy`,children:`Flow: forward proxy, then reverse proxy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant L as Laptop
  participant F as Forward proxy (Squid)
  participant R as Reverse proxy (Nginx)
  participant A as App server
  L->>F: CONNECT shop.example.com:443
  F->>R: TCP connect 198.51.100.7:443
  F-->>L: 200 Connection established
  L->>R: TLS handshake (tunnelled through F)
  L->>R: GET /products (encrypted)
  R->>A: GET /products + X-Forwarded-For
  A-->>R: 200 OK
  R-->>L: 200 OK (encrypted, via tunnel)
`})}),`
`,t.jsx(c,{title:`Corporate laptop to origin through both proxy types`,height:340,nodes:[{id:`laptop`,label:`Corporate laptop`,sub:`10.20.0.15`,x:9,y:50,kind:`client`},{id:`squid`,label:`Forward proxy`,sub:`Squid · egress 192.0.2.10`,x:34,y:50,kind:`edge`},{id:`nginx`,label:`Reverse proxy`,sub:`Nginx · 198.51.100.7`,x:61,y:50,kind:`lb`},{id:`app1`,label:`App server 1`,sub:`10.0.1.11:8080`,x:88,y:22,kind:`service`},{id:`app2`,label:`App server 2`,sub:`10.0.1.12:8080`,x:88,y:78,kind:`service`}],steps:[{from:`laptop`,to:`squid`,label:`CONNECT shop.example.com:443`,detail:`The browser is configured (via PAC file) to use the proxy. For HTTPS it asks the proxy to open a tunnel, sending Proxy-Authorization.`},{from:`squid`,to:`squid`,label:`ACL: user ok, domain allowed`,detail:`Squid checks its rules: is this user allowed out, and is the domain on a blocklist? It logs the host name.`},{from:`squid`,to:`nginx`,label:`TCP SYN to 198.51.100.7:443`,detail:`Squid resolves the name and connects from its own egress IP. The origin side never sees 10.20.0.15.`},{from:`squid`,to:`laptop`,label:`HTTP/1.1 200 Connection established`,detail:`The tunnel is up. From now on Squid blindly relays bytes in both directions.`},{from:`laptop`,to:`nginx`,label:`TLS ClientHello · SNI shop.example.com`,detail:`The TLS handshake runs end to end through the tunnel. Squid cannot read it without TLS inspection.`},{from:`nginx`,to:`nginx`,label:`terminate TLS · cache MISS /products`,detail:`Nginx holds the certificate, decrypts the request, and checks its proxy cache before bothering a backend.`},{from:`nginx`,to:`app1`,label:`GET /products · XFF: 192.0.2.10`,detail:`Plain HTTP over a keep-alive upstream connection. The app sees the corporate proxy’s IP as the client, not the laptop.`},{from:`app1`,to:`nginx`,label:`200 OK · Cache-Control: max-age=60`,detail:`The app answers. Nginx stores the response for 60 seconds for the next client.`},{from:`nginx`,to:`laptop`,label:`200 OK · gzip (via tunnel)`,tone:`ok`,detail:`Nginx compresses, re-encrypts on the client’s TLS session and sends it back through Squid’s tunnel.`}]}),`
`,t.jsx(n.h2,{id:`popular-software`,children:`Popular software`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Software`}),t.jsx(n.th,{children:`Typical role`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Nginx`}),t.jsx(n.td,{children:`Reverse proxy, web server, LB`}),t.jsx(n.td,{children:`Event-driven, very common at the edge; open source and NGINX Plus`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HAProxy`}),t.jsx(n.td,{children:`L4/L7 load balancer, reverse proxy`}),t.jsx(n.td,{children:`Known for performance, detailed stats and health checks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Envoy`}),t.jsx(n.td,{children:`Reverse proxy, sidecar, gateway`}),t.jsx(n.td,{children:`Dynamic config via xDS APIs; data plane of Istio, Envoy Gateway and many meshes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traefik / Caddy`}),t.jsx(n.td,{children:`Reverse proxy`}),t.jsx(n.td,{children:`Automatic service discovery (Traefik) and automatic HTTPS (Caddy)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Squid`}),t.jsx(n.td,{children:`Forward proxy and cache`}),t.jsx(n.td,{children:`Long-standing open source forward proxy with ACLs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zscaler, Netskope, Cloudflare Gateway`}),t.jsx(n.td,{children:`Cloud forward proxy (secure web gateway)`}),t.jsx(n.td,{children:`Corporate egress filtering without on-prem boxes`})]})]})]}),`
`,t.jsx(n.h2,{id:`sidecar-proxies`,children:`Sidecar proxies`}),`
`,t.jsxs(n.p,{children:[`In a `,t.jsx(n.strong,{children:`service mesh`}),`, each service instance gets its own proxy (often Envoy) in the same pod: the `,t.jsx(n.strong,{children:`sidecar`}),`. It is a forward proxy for the service's outbound calls and a reverse proxy for its inbound calls, adding mTLS, retries, timeouts and telemetry without code changes.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Each pod has a sidecar; app-to-app traffic goes proxy to proxy over mTLS
flowchart LR
  subgraph PodA ["Pod: orders"]
    A[orders app] --> PA["Envoy sidecar"]
  end
  subgraph PodB ["Pod: payments"]
    PB["Envoy sidecar"] --> B[payments app]
  end
  PA -->|"mTLS"| PB
`})}),`
`,t.jsxs(n.p,{children:[`Sidecars cost memory and latency per pod, which is why newer meshes also offer `,t.jsx(n.strong,{children:`sidecar-less`}),` modes using a shared per-node proxy.`]}),`
`,t.jsx(n.h2,{id:`relation-to-load-balancers-and-api-gateways`,children:`Relation to load balancers and API gateways`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Specialisations of the reverse proxy idea
flowchart TB
  RP["Reverse proxy · forward requests for servers"] --> LB["Load balancer · + many backends, health checks"]
  RP --> GW["API gateway · + auth, quotas, API management"]
  RP --> CDN["CDN edge · + global caching"]
  RP --> WAF["WAF · + attack filtering"]
`})}),`
`,t.jsx(n.p,{children:`The same binary often plays several roles: one Nginx instance can terminate TLS, cache, load-balance and rate-limit.`}),`
`,t.jsx(n.h2,{id:`example-nginx-as-a-reverse-proxy`,children:`Example: Nginx as a reverse proxy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-nginx`,children:`upstream app_servers {
    least_conn;
    server 10.0.1.11:8080 max_fails=3 fail_timeout=10s;
    server 10.0.1.12:8080 max_fails=3 fail_timeout=10s;
    keepalive 32;
}

proxy_cache_path /var/cache/nginx keys_zone=app_cache:50m max_size=1g inactive=10m;

server {
    listen 443 ssl;
    http2 on;
    server_name shop.example.com;

    ssl_certificate     /etc/ssl/shop.example.com.crt;
    ssl_certificate_key /etc/ssl/shop.example.com.key;

    gzip on;
    gzip_types application/json text/css application/javascript;
    client_max_body_size 5m;

    location /static/ {
        root /var/www;
        expires 30d;
    }

    location / {
        proxy_pass http://app_servers;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_cache app_cache;
        proxy_cache_valid 200 60s;
        proxy_read_timeout 30s;
    }
}
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`upstream`}),` with `,t.jsx(n.code,{children:`keepalive`}),` plus `,t.jsx(n.code,{children:`proxy_http_version 1.1`}),` and an empty `,t.jsx(n.code,{children:`Connection`}),` header reuses backend connections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`X-Forwarded-For`}),` and `,t.jsx(n.code,{children:`X-Forwarded-Proto`}),` tell the app the original client IP and scheme. Apps should only trust these headers from known proxy IPs.`]}),`
`,t.jsx(n.li,{children:`Static files are served straight from disk; only dynamic requests reach the app.`}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Central place for security, policy and logging`,`Hides internal topology (reverse) or client identity (forward)`,`Offloads TLS, compression and caching from applications`,`Lets you change backends without changing clients`],cons:[`Extra hop of latency and another component to scale`,`Single point of failure unless run redundantly`,`Breaks end-to-end visibility: real client IP needs forwarded headers or PROXY protocol`,`TLS inspection on forward proxies raises privacy concerns and breaks certificate pinning`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run reverse proxies in `,t.jsx(n.strong,{children:`pairs or fleets`}),` behind an L4 load balancer or anycast.`]}),`
`,t.jsxs(n.li,{children:[`Pass the client IP with `,t.jsx(n.code,{children:`X-Forwarded-For`}),` (HTTP) or `,t.jsx(n.strong,{children:`PROXY protocol`}),` (TCP), and only trust it from your own proxies.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.strong,{children:`timeouts`}),` and `,t.jsx(n.strong,{children:`body size limits`}),` on every proxy hop to protect backends.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`keep-alive connection pools`}),` to backends to avoid a TCP and TLS handshake per request.`]}),`
`,t.jsxs(n.li,{children:[`For forward proxies, prefer `,t.jsx(n.strong,{children:`allowlists`}),` for server egress (only the APIs you call) over blocklists.`]}),`
`,t.jsxs(n.li,{children:[`Keep proxy config in version control and reload gracefully (`,t.jsx(n.code,{children:`nginx -s reload`}),`, Envoy hot restart or xDS).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloudflare`}),`: a global reverse proxy in front of millions of sites. It replaced much of its Nginx-based proxy layer with `,t.jsx(n.strong,{children:`Pingora`}),`, an in-house Rust proxy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lyft and Envoy`}),`: Envoy was built at Lyft as an edge and sidecar proxy and is now a CNCF graduated project used across most service meshes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Corporate networks`}),`: employee web traffic goes through a secure web gateway (forward proxy) for filtering and logging.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes egress`}),`: platforms route pod outbound traffic through an egress gateway or proxy so security teams can allowlist external destinations.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rust proxies`}),`: Cloudflare open-sourced its `,t.jsx(n.strong,{children:`Pingora`}),` framework in 2024, and memory-safe proxies are a growing trend for internet-facing code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sidecar-less meshes`}),`: Istio's `,t.jsx(n.strong,{children:`ambient mode`}),` reached general availability in Istio 1.24 (late 2024). It uses a per-node `,t.jsx(n.code,{children:`ztunnel`}),` for mTLS and optional per-namespace waypoint proxies for L7, instead of one Envoy per pod.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingress to Gateway API`}),`: Kubernetes is moving from Ingress to the `,t.jsx(n.strong,{children:`Gateway API`}),`, and the community `,t.jsx(n.code,{children:`ingress-nginx`}),` controller was retired in 2026, pushing users to Envoy Gateway, Istio, Cilium, Traefik, NGINX Gateway Fabric and others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MASQUE privacy proxies`}),`: HTTP/3-based proxying of UDP and IP (RFC 9298 and RFC 9484) powers multi-hop privacy relays such as Apple's iCloud Private Relay, which uses two forward proxies so no single party sees both who you are and where you go.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Forward proxy`}),t.jsx(n.th,{children:`Reverse proxy`}),t.jsx(n.th,{children:`Load balancer`}),t.jsx(n.th,{children:`API gateway`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Acts for`}),t.jsx(n.td,{children:`Clients`}),t.jsx(n.td,{children:`Servers`}),t.jsx(n.td,{children:`Servers`}),t.jsx(n.td,{children:`API owners`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client aware of it`}),t.jsx(n.td,{children:`Yes (configured) or transparent`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes, it is the API endpoint`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main job`}),t.jsx(n.td,{children:`Control and hide outbound traffic`}),t.jsx(n.td,{children:`Front servers: TLS, cache, route`}),t.jsx(n.td,{children:`Spread load with health checks`}),t.jsx(n.td,{children:`Auth, quotas, API policies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical tools`}),t.jsx(n.td,{children:`Squid, Zscaler`}),t.jsx(n.td,{children:`Nginx, Envoy, HAProxy`}),t.jsx(n.td,{children:`ALB, NLB, HAProxy`}),t.jsx(n.td,{children:`Kong, Apigee, AWS API Gateway`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`forward proxy`}),` is your personal assistant who makes calls for you: the other side only hears the assistant, and the assistant can refuse to dial numbers on the company blocklist. A `,t.jsx(n.strong,{children:`reverse proxy`}),` is a company's switchboard operator: callers dial one public number and never learn the direct extensions of the people who answer.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is the difference between a forward proxy and a reverse proxy?`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`forward proxy`}),` sits on the client side and acts for clients: the client is configured to use it, and destination servers see the proxy's IP. Used for filtering, egress control, anonymity and shared caching. A `,t.jsx(n.strong,{children:`reverse proxy`}),` sits on the server side and acts for servers: clients think it is the server. Used for TLS termination, load balancing, caching, compression and protection. Same mechanics, opposite side of the connection.`]})}),`
`,t.jsx(s,{q:`How does a forward proxy handle HTTPS traffic?`,children:t.jsxs(n.p,{children:[`The client sends `,t.jsx(n.code,{children:`CONNECT host:443`}),`. The proxy checks policy, opens a TCP connection to the destination and replies `,t.jsx(n.code,{children:`200 Connection established`}),`, then relays encrypted bytes. It sees the host name (from `,t.jsx(n.code,{children:`CONNECT`}),` and TLS SNI) but not paths or content. To inspect content, the organisation must deploy `,t.jsx(n.strong,{children:`TLS interception`}),`: the proxy presents certificates signed by a corporate CA trusted on managed devices. That breaks apps that pin certificates and has privacy and compliance implications.`]})}),`
`,t.jsx(s,{q:`How does the backend learn the real client IP behind a reverse proxy?`,children:t.jsxs(n.p,{children:[`At L7 the proxy adds `,t.jsx(n.code,{children:`X-Forwarded-For`}),` (a list of IPs, appended at each hop), `,t.jsx(n.code,{children:`X-Real-IP`}),`, or the standard `,t.jsx(n.code,{children:`Forwarded`}),` header. At L4 it can prepend the `,t.jsx(n.strong,{children:`PROXY protocol`}),` header to the TCP stream. The backend must only trust these from known proxy addresses and take the right-most untrusted entry, otherwise clients can spoof their IP.`]})}),`
`,t.jsx(s,{q:`Is a load balancer a reverse proxy?`,children:t.jsx(n.p,{children:`An L7 load balancer is a reverse proxy whose main job is spreading requests across many healthy backends. An L4 load balancer may not be a proxy at all: some forward packets with NAT or direct server return instead of opening a second connection. A reverse proxy can also front a single server purely for TLS, caching or security, with no balancing.`})}),`
`,t.jsx(s,{q:`What is a sidecar proxy and why use one?`,children:t.jsxs(n.p,{children:[`A sidecar is a proxy deployed next to each service instance (same pod). All inbound and outbound traffic goes through it, so the platform can add `,t.jsx(n.strong,{children:`mTLS, retries, timeouts, circuit breaking, traffic splitting and telemetry`}),` in any language without changing app code. Costs: extra memory and CPU per pod, added latency per hop and operational complexity. Sidecar-less designs (Istio ambient, Cilium) move this into per-node proxies or the kernel.`]})}),`
`,t.jsx(s,{q:`Why put Nginx in front of an application server even with only one backend?`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`TLS termination and HTTP/2 or HTTP/3 to clients.`}),`
`,t.jsx(n.li,{children:`Serving static files and caching responses.`}),`
`,t.jsx(n.li,{children:`Buffering slow clients so app workers are not tied up.`}),`
`,t.jsx(n.li,{children:`Compression, request size limits, timeouts and basic rate limiting.`}),`
`,t.jsx(n.li,{children:`A stable place to add more backends or zero-downtime deploys later.`}),`
`]})}),`
`,t.jsx(s,{q:`How would you restrict which external services your backend servers can call?`,children:t.jsxs(n.p,{children:[`Put servers in private subnets with no direct internet route, and force outbound traffic through an `,t.jsx(n.strong,{children:`egress forward proxy`}),` (Squid, Envoy, a cloud firewall with FQDN rules) that only allows an `,t.jsx(n.strong,{children:`allowlist`}),` of host names such as `,t.jsx(n.code,{children:`api.stripe.com`}),`. Log every request. Combine with network-level rules (security groups, network policies) so nothing can bypass the proxy.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Proxy = `,t.jsx(n.strong,{children:`middleman that re-makes requests`}),`. Forward = `,t.jsx(n.strong,{children:`for clients, outbound`}),` (filtering, egress, anonymity). Reverse = `,t.jsx(n.strong,{children:`for servers, inbound`}),` (TLS, caching, routing, WAF). In interviews mention `,t.jsx(n.code,{children:`CONNECT`}),` tunnels, `,t.jsx(n.code,{children:`X-Forwarded-For`}),` trust, and that load balancers, API gateways, CDNs and sidecars are all reverse proxies with extra jobs.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};