import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Content Delivery Networks (CDN)`,summary:`A worldwide network of edge servers that caches your content close to users, cutting latency and shielding the origin.`,level:`Core`,tags:[`edge`,`PoP`,`caching`,`TTL`,`purge`,`anycast`,`Cloudflare`,`CloudFront`,`Akamai`,`Fastly`],order:2};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A CDN is a set of servers spread across the world (points of presence, or PoPs) that keep copies of your content near users. A request is answered by the closest edge server; only cache misses travel back to your origin. You get `,t.jsx(n.strong,{children:`lower latency`}),`, `,t.jsx(n.strong,{children:`less origin bandwidth`}),`, `,t.jsx(n.strong,{children:`easy scale`}),` for traffic spikes and a `,t.jsx(n.strong,{children:`shield against DDoS`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`Content Delivery Network (CDN)`}),` is a geographically distributed network of `,t.jsx(n.strong,{children:`edge servers`}),`, grouped into `,t.jsx(n.strong,{children:`points of presence (PoPs)`}),`, that cache and serve content from locations close to end users instead of from a single central origin server.`]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`origin`}),` is your own server or storage bucket (for example S3) that holds the source of truth. The CDN sits in front of it and answers most requests itself.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Users talk to the nearest edge; the origin only sees cache misses
flowchart LR
  U1([User in Delhi]) --> E1["Edge PoP · Mumbai"]
  U2([User in Paris]) --> E2["Edge PoP · Frankfurt"]
  U3([User in Seattle]) --> E3["Edge PoP · Seattle"]
  E1 -. cache miss .-> O[("Origin · us-east-1")]
  E2 -. cache miss .-> O
  E3 -. cache miss .-> O
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lower latency`}),`: data travels a few hundred kilometres instead of across an ocean. Fewer round trips for TCP and TLS handshakes, too.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bandwidth savings`}),`: the origin serves each object once per PoP (or once per shield), not once per user. Egress bills drop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalability`}),`: a viral launch or a live sports stream is absorbed by thousands of edge servers, not your app servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: if one PoP fails, traffic shifts to the next nearest one. Some CDNs can keep serving stale content while the origin is down.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: the CDN's huge capacity absorbs DDoS floods, and a WAF at the edge blocks bad requests before they reach you.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as User
  participant D as DNS / anycast
  participant E as Edge PoP
  participant O as Origin
  U->>D: Resolve cdn.example.com
  D-->>U: IP of nearest PoP
  U->>E: GET /img/logo.png
  alt Cache hit
    E-->>U: 200 from cache (fast)
  else Cache miss
    E->>O: GET /img/logo.png
    O-->>E: 200 + Cache-Control
    Note over E: Store copy for TTL
    E-->>U: 200 response
  end
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The user requests `,t.jsx(n.code,{children:`https://cdn.example.com/img/logo.png`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS`}),` (GeoDNS) or `,t.jsx(n.strong,{children:`anycast`}),` routing sends the user to the nearest healthy PoP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache hit`}),`: the edge has a fresh copy and returns it immediately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache miss`}),`: the edge fetches the object from the origin, returns it to the user and stores it for later requests, according to its TTL.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`anycast-vs-dns-based-routing`,children:`Anycast vs DNS-based routing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS-based (GeoDNS)`}),`: the CDN's DNS answers with a different IP depending on where the resolver is. Simple, but depends on resolver location and DNS caching.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anycast`}),`: every PoP announces the `,t.jsx(n.strong,{children:`same IP address`}),` over BGP, and the internet's routing naturally delivers packets to the nearest one. Failover is fast because a dead PoP just stops announcing. Cloudflare and Google Cloud CDN rely heavily on anycast.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`origin-shield-and-tiered-caching`,children:`Origin shield and tiered caching`}),`
`,t.jsxs(n.p,{children:[`With hundreds of PoPs, a popular object that expires could trigger hundreds of simultaneous origin fetches. A `,t.jsx(n.strong,{children:`shield`}),` (also called a mid-tier or regional cache) sits between the edges and the origin so that misses are collapsed into one request.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Tiered caching: edges miss to a shield, only the shield talks to origin
flowchart TB
  subgraph Edge [Edge tier]
    E1[PoP Tokyo]
    E2[PoP Singapore]
    E3[PoP Sydney]
  end
  E1 -->|miss| S{{"Origin shield · regional tier"}}
  E2 -->|miss| S
  E3 -->|miss| S
  S -->|"miss (one request)"| O[(Origin)]
`})}),`
`,t.jsx(n.p,{children:`Benefits: higher overall hit ratio, far fewer origin requests, and protection for a small origin during cache expiry or a purge. CloudFront calls this Origin Shield, Cloudflare calls it Tiered Cache, Fastly calls it shielding.`}),`
`,t.jsx(n.p,{children:`Here is the full path on CloudFront with Origin Shield enabled: the first user pays for the miss through both tiers, the next user nearby gets a hit straight from the edge.`}),`
`,t.jsx(c,{title:`Cache miss through origin shield, then a hit`,height:340,nodes:[{id:`u1`,label:`User A`,sub:`Tokyo`,x:9,y:22,kind:`user`},{id:`u2`,label:`User B`,sub:`Tokyo, later`,x:9,y:80,kind:`user`},{id:`edge`,label:`Edge PoP`,sub:`CloudFront NRT`,x:38,y:50,kind:`edge`},{id:`shield`,label:`Origin Shield`,sub:`ap-northeast-1`,x:64,y:20,kind:`cache`},{id:`origin`,label:`Origin`,sub:`S3 / ALB us-east-1`,x:88,y:66,kind:`service`}],steps:[{from:`u1`,to:`edge`,label:`GET /img/hero.jpg`,detail:`DNS sent User A to the nearest PoP. The edge builds the cache key from host and path.`},{from:`edge`,to:`edge`,label:`cache lookup: MISS`,tone:`warn`,detail:`No copy at this PoP yet (or it expired). The edge does not go to the origin directly; it asks the shield.`},{from:`edge`,to:`shield`,label:`GET /img/hero.jpg`,detail:`All edges in the region miss to the same shield, so concurrent misses collapse into one request.`},{from:`shield`,to:`origin`,label:`GET /img/hero.jpg`,tone:`warn`,detail:`The shield has no copy either. This is the only request the origin sees for this object.`},{from:`origin`,to:`shield`,label:`200 OK · Cache-Control: max-age=86400`,detail:`The origin returns the image and says it may be cached for one day.`},{from:`shield`,to:`edge`,label:`200 OK (stored at shield)`,detail:`The shield keeps a copy, so other edges that miss later are served from here.`},{from:`edge`,to:`u1`,label:`200 · X-Cache: Miss from cloudfront`,detail:`The edge stores its own copy and answers. User A paid the full round trip to us-east-1.`},{from:`u2`,to:`edge`,label:`GET /img/hero.jpg`,detail:`A few minutes later another user in the same area requests the same object.`},{from:`edge`,to:`u2`,label:`200 · X-Cache: Hit from cloudfront`,tone:`ok`,detail:`Served from the PoP in a few milliseconds. The Age header shows how long the copy has been cached.`}]}),`
`,t.jsx(n.h2,{id:`what-content-can-be-cached`,children:`What content can be cached`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Content`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`How the CDN helps`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Static`}),t.jsx(n.td,{children:`Images, CSS, JS bundles, fonts, downloads`}),t.jsx(n.td,{children:`Cached for hours to a year, ideal case`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Video`}),t.jsx(n.td,{children:`VOD segments (HLS/DASH), live stream chunks`}),t.jsx(n.td,{children:`Segments cached at edge; huge bandwidth savings`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dynamic`}),t.jsx(n.td,{children:`API responses, HTML pages, search results`}),t.jsx(n.td,{children:`Short TTLs, or no caching but faster routing over the CDN's backbone and reused origin connections`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Personalised`}),t.jsx(n.td,{children:`Cart, account page, logged-in feed`}),t.jsx(n.td,{children:`Usually bypassed, or split: cache the shell, fetch the personal parts separately, or render at the edge`})]})]})]}),`
`,t.jsx(n.p,{children:`Even uncached dynamic traffic benefits: TLS terminates near the user, and the CDN keeps warm, optimised connections back to the origin.`}),`
`,t.jsx(n.h2,{id:`push-vs-pull-cdn`,children:`Push vs pull CDN`}),`
`,t.jsx(i,{items:[{title:`Pull CDN`,tagline:`Edge fetches from origin on first miss`,points:[`Zero upload step: point the CDN at your origin`,`First user per PoP pays the miss latency`,`Content stays fresh via TTL and purge`,`Default for websites and APIs (CloudFront, Cloudflare)`]},{title:`Push CDN`,tagline:`You upload content to the CDN ahead of time`,points:[`No cold misses: content is pre-positioned`,`You manage uploads, updates and storage`,`Good for large, rarely changing files`,`Examples: video libraries, game patches, Netflix Open Connect fills`]}]}),`
`,t.jsx(n.h2,{id:`key-features`,children:`Key features`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL (time to live)`}),`: how long an edge may serve a copy before revalidating. Controlled by `,t.jsx(n.code,{children:`Cache-Control`}),` headers from the origin or by CDN rules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Invalidation / purge`}),`: remove objects from every PoP before their TTL runs out, by URL, prefix, tag or everything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache keys`}),`: what makes two requests "the same" object: host + path, optionally query string, headers (`,t.jsx(n.code,{children:`Accept-Encoding`}),`), cookies or device type. A sloppy cache key kills the hit ratio.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geo-routing and load balancing`}),`: route users to the nearest healthy PoP and spread load across origins.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DDoS protection and WAF`}),`: absorb volumetric attacks, filter malicious requests, bot management.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TLS at the edge`}),`: certificates managed by the CDN, HTTP/2 and HTTP/3 to users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge computing`}),`: run code at the PoP for redirects, A/B tests, auth checks, header rewrites or full apps: `,t.jsx(n.strong,{children:`Cloudflare Workers`}),`, `,t.jsx(n.strong,{children:`AWS Lambda@Edge`}),` and `,t.jsx(n.strong,{children:`CloudFront Functions`}),`, `,t.jsx(n.strong,{children:`Fastly Compute`}),`, `,t.jsx(n.strong,{children:`Akamai EdgeWorkers`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`cache-control-headers`,children:`Cache-Control headers`}),`
`,t.jsx(n.p,{children:`The origin tells the CDN and the browser how to cache each response:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Fingerprinted asset: cache for a year, never revalidate
Cache-Control: public, max-age=31536000, immutable

# HTML page: browser revalidates, CDN keeps 5 minutes, serve stale while refreshing
Cache-Control: public, max-age=0, s-maxage=300, stale-while-revalidate=60

# Personal data: never store in shared caches
Cache-Control: private, no-store

# Validators let caches revalidate cheaply (304 Not Modified)
ETag: "a1b2c3"
Last-Modified: Tue, 01 Dec 2026 10:00:00 GMT
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`max-age`}),` applies to every cache; `,t.jsx(n.code,{children:`s-maxage`}),` applies only to shared caches such as the CDN.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`stale-while-revalidate`}),` and `,t.jsx(n.code,{children:`stale-if-error`}),` let the edge serve a slightly old copy while it refreshes, or while the origin is down.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`Vary`}),` tells caches which request headers change the response; varying on too many headers fragments the cache.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`cache-invalidation-strategies`,children:`Cache invalidation strategies`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Three ways to get new content to users
flowchart LR
  D[New deploy] --> Q{"How is the asset named?"}
  Q -->|"Versioned: app.v2.js"| V["New URL, no purge needed"]
  Q -->|"Same URL: /index.html"| P["Purge via API in CI/CD"]
  Q -->|"Short TTL"| T["Expires on its own"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL expiry`}),`: simplest; content is stale for at most the TTL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Purge / invalidation API`}),`: explicit and immediate (seconds on modern CDNs), but you must remember to call it and some providers charge per invalidation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioned (fingerprinted) assets`}),`: `,t.jsx(n.code,{children:`app.v2.js`}),` or `,t.jsx(n.code,{children:`app.3f9a1c.js`}),`. The URL changes when content changes, so old and new never collide. Give these a one-year TTL and only purge the HTML that references them.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Much lower latency and faster page loads worldwide`,`Large cut in origin load and egress bandwidth cost`,`Absorbs traffic spikes and DDoS attacks`,`Higher availability: PoP failover and serve-stale when origin is down`,`Edge features: TLS, WAF, compression, edge compute`],cons:[`Cost: bandwidth and request fees at high volume, extra for WAF and edge compute`,`Cache invalidation is hard: stale content and purge timing bugs`,`Personalised and real-time content caches poorly`,`Debugging is harder: is the bug at the edge, the shield or the origin?`,`Vendor lock-in for edge code and config; data residency questions`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fingerprint static assets`}),` and cache them for a year with `,t.jsx(n.code,{children:`immutable`}),`; keep HTML short-lived.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Purge on deploy`}),` as a CI/CD step (for example `,t.jsx(n.code,{children:`aws cloudfront create-invalidation`}),` or the Cloudflare purge API) for anything not versioned.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design the cache key`}),`: strip tracking query parameters, avoid varying on cookies unless needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enable an origin shield`}),` to protect the origin during expiries and purges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never cache personal data`}),` in shared caches: use `,t.jsx(n.code,{children:`private`}),` or `,t.jsx(n.code,{children:`no-store`}),` and test it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lock down the origin`}),` so it only accepts traffic from the CDN (IP allowlist, secret header or origin access control), otherwise attackers bypass the CDN.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch the metrics`}),`: hit ratio, origin offload, edge 4xx/5xx and latency per region; ship `,t.jsx(n.strong,{children:`CDN logs`}),` to your log pipeline for debugging and security analysis.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix Open Connect`}),`: Netflix built its own CDN. Open Connect Appliances (storage servers) sit inside ISP networks and internet exchanges, are filled with popular titles during off-peak hours, and serve the vast majority of Netflix video from within the viewer's ISP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube`}),`: Google's edge network and Google Global Cache nodes inside ISPs serve video segments close to viewers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon / Flipkart`}),`: product images, JS and CSS come from CDNs so pages load fast even during big sales.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`News sites`}),`: breaking news causes huge spikes; short TTLs plus serve-stale let the CDN absorb millions of readers while the origin serves only a trickle.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`providers`,children:`Providers`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Provider`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cloudflare`}),t.jsx(n.td,{children:`Anycast network, generous free tier, Workers edge compute, strong DDoS/WAF`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Akamai`}),t.jsx(n.td,{children:`Oldest large CDN, very wide footprint, enterprise and media focus`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Amazon CloudFront`}),t.jsx(n.td,{children:`Tight integration with S3, ALB, Lambda@Edge and AWS Shield`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fastly`}),t.jsx(n.td,{children:`Fast purges (around a second), VCL and Compute for edge logic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Google Cloud CDN`}),t.jsx(n.td,{children:`Uses Google's global anycast load balancer and backbone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Azure CDN / Front Door`}),t.jsx(n.td,{children:`Microsoft's edge, Front Door combines CDN, global LB and WAF`})]})]})]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/3 and QUIC by default`}),`: major CDNs (Cloudflare, CloudFront, Fastly, Akamai) now serve HTTP/3 to clients, reducing handshake latency and head-of-line blocking on lossy mobile networks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`103 Early Hints`}),`: the edge can send an early `,t.jsx(n.code,{children:`103`}),` response with `,t.jsx(n.code,{children:`Link: rel=preload`}),` headers while the origin is still generating the page, so browsers start fetching CSS and fonts sooner. Supported by Chrome and by Cloudflare, Fastly and Akamai.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge compute platforms have matured`}),`: Cloudflare Workers, Fastly Compute, Akamai EdgeWorkers, CloudFront Functions and Vercel/Netlify edge functions run logic at the PoP, often with edge key-value stores and databases next to them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compression Dictionary Transport (shared dictionaries)`}),`: browsers (Chrome first) can reuse a previously downloaded resource as a Brotli or Zstandard dictionary, so a new version of `,t.jsx(n.code,{children:`app.js`}),` ships as a tiny diff. The mechanism has been standardised at the IETF and CDNs are adding support.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge AI inference`}),`: CDNs now run ML models on GPUs in their PoPs (for example Cloudflare Workers AI), and AI gateways at the edge cache and rate-limit LLM calls.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`CDN`}),t.jsx(n.th,{children:`Load balancer`}),t.jsx(n.th,{children:`Reverse proxy cache (Varnish, Nginx)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Location`}),t.jsx(n.td,{children:`Hundreds of PoPs worldwide`}),t.jsx(n.td,{children:`Inside your region or data centre`}),t.jsx(n.td,{children:`In front of your servers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main job`}),t.jsx(n.td,{children:`Cache and serve content near users`}),t.jsx(n.td,{children:`Spread traffic across healthy servers`}),t.jsx(n.td,{children:`Cache and forward for your servers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Operated by`}),t.jsx(n.td,{children:`Usually a third-party provider`}),t.jsx(n.td,{children:`You or your cloud`}),t.jsx(n.td,{children:`You`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Protects against`}),t.jsx(n.td,{children:`Latency, spikes, DDoS`}),t.jsx(n.td,{children:`Server failure, overload`}),t.jsx(n.td,{children:`Repeated work on the origin`})]})]})]}),`
`,t.jsx(n.p,{children:`A typical stack uses all of them: CDN → load balancer → app servers, with the CDN's origin pointing at the load balancer.`}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`central warehouse vs local grocery stores`}),`. Without a CDN, every customer drives to the one warehouse (origin) across the country. With a CDN, popular items are stocked in local stores (PoPs) in every town. If a store runs out (cache miss), it reorders from a regional distribution centre (origin shield), which reorders from the warehouse only if it is out too.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is a CDN and why would you use one?`,children:t.jsxs(n.p,{children:[`A CDN is a geographically distributed network of edge servers (PoPs) that cache content close to users. You use it to `,t.jsx(n.strong,{children:`reduce latency`}),` (shorter distance, fewer round trips), `,t.jsx(n.strong,{children:`offload the origin`}),` (bandwidth and compute), `,t.jsx(n.strong,{children:`absorb spikes`}),`, `,t.jsx(n.strong,{children:`improve availability`}),` (PoP failover, serve stale) and `,t.jsx(n.strong,{children:`add security`}),` (DDoS absorption, WAF).`]})}),`
`,t.jsx(s,{q:`What types of content can a CDN serve?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static`}),`: images, CSS, JS, fonts, downloads. Long TTLs, ideal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Video`}),`: HLS/DASH segments for on-demand and live streaming.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic`}),`: API responses and HTML with short TTLs, or uncached but accelerated through the CDN's network (edge TLS, persistent origin connections, optimised routing).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Personalised`}),`: usually bypassed, or handled with edge compute and by caching only the shared parts.`]}),`
`]})}),`
`,t.jsx(s,{q:`What happens on a cache miss?`,children:t.jsxs(n.p,{children:[`The edge does not have a fresh copy, so it fetches the object from the `,t.jsx(n.strong,{children:`origin`}),` (or from an `,t.jsx(n.strong,{children:`origin shield`}),` first), returns it to the user and stores it according to `,t.jsx(n.code,{children:`Cache-Control`}),` / TTL. The first user pays extra latency; later users get a hit. If the object exists but is expired, the edge can `,t.jsx(n.strong,{children:`revalidate`}),` with `,t.jsx(n.code,{children:`If-None-Match`}),` and get a cheap `,t.jsx(n.code,{children:`304 Not Modified`}),`. Request collapsing ensures many concurrent misses for the same object cause only one origin fetch.`]})}),`
`,t.jsx(s,{q:`How does a CDN reduce latency?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shorter distance`}),`: the PoP is close, so round-trip time drops from maybe 200 ms to 10-20 ms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster handshakes`}),`: TCP and TLS terminate at the edge; HTTP/3 cuts round trips further.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache hits`}),` skip origin processing completely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimised origin path`}),` for misses and dynamic content: warm connections and the CDN's private backbone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge optimisations`}),`: compression (Brotli), image resizing, Early Hints.`]}),`
`]})}),`
`,t.jsxs(s,{q:`How do you handle cache invalidation in a CDN?`,children:[t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL`}),`: content expires on its own; choose TTLs per content type.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Purge / invalidation API`}),`: remove by URL, prefix or cache tag. Automate it in CI/CD after deploys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioned assets`}),`: `,t.jsx(n.code,{children:`app.v2.js`}),` or a content hash in the filename. New content gets a new URL, so you never purge it and can cache it for a year. Only the HTML that references it needs a short TTL or a purge.`]}),`
`]}),t.jsxs(n.p,{children:[`In practice combine them: fingerprinted assets with long TTLs, short-TTL HTML, purge for emergencies, and `,t.jsx(n.code,{children:`stale-while-revalidate`}),` to hide refresh latency.`]})]}),`
`,t.jsx(s,{q:`CDN vs load balancer: what is the difference?`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`load balancer`}),` distributes requests across a pool of your servers, usually within a region, using health checks. A `,t.jsx(n.strong,{children:`CDN`}),` is a globally distributed caching layer that answers requests near users and only forwards misses to the origin. The CDN reduces how many requests reach you; the LB decides which server handles the ones that do. They are complementary: the CDN's origin is typically your load balancer.`]})}),`
`,t.jsx(s,{q:`How does a CDN protect against DDoS attacks?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity`}),`: the CDN's total bandwidth across all PoPs dwarfs any single origin, so volumetric floods are absorbed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anycast`}),` spreads attack traffic across many PoPs instead of concentrating it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`L3/L4 filtering`}),` drops SYN floods and UDP amplification at the edge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`L7 protection`}),`: WAF rules, rate limiting, bot detection and challenges stop application-layer floods.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Origin hiding`}),`: the origin only accepts traffic from the CDN, so attackers cannot go around it.`]}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`CDN = `,t.jsx(n.strong,{children:`cache at the edge, close to users`}),`. In interviews mention hit vs miss flow, anycast or GeoDNS routing, TTLs and `,t.jsx(n.code,{children:`Cache-Control`}),`, invalidation via versioned assets plus purge, origin shield, and that personalised content needs special handling.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};