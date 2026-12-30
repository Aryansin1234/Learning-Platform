import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`DDoS Protection & WAF`,summary:`How large systems survive floods of junk traffic and malicious requests: anycast absorption, scrubbing, rate limits, WAF rules and bot management.`,level:`Intermediate`,tags:[`DDoS`,`WAF`,`SYN flood`,`amplification`,`anycast`,`rate limiting`,`bot management`,`Cloudflare`,`AWS Shield`,`OWASP`],order:5};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`DDoS`}),` attack tries to exhaust bandwidth, connection tables or server CPU with traffic from many sources. You do not fight it at your origin; you `,t.jsx(n.strong,{children:`absorb it at the edge`}),` with a large anycast network, filter volumetric junk, and apply `,t.jsx(n.strong,{children:`rate limits, WAF rules and bot detection`}),` to the HTTP layer. Then make sure the origin `,t.jsx(n.strong,{children:`only accepts traffic from the edge`}),`, or attackers simply go around it.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DoS (denial of service)`}),`: making a service unavailable to real users by overwhelming it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DDoS (distributed DoS)`}),`: the same, from thousands to millions of sources, usually a `,t.jsx(n.strong,{children:`botnet`}),` of hijacked IoT devices, servers or proxies, so you cannot just block one IP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WAF (web application firewall)`}),`: an L7 filter that inspects HTTP requests and blocks malicious ones, like SQL injection, cross-site scripting or abusive request patterns.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`types-of-attacks`,children:`Types of attacks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Attack`}),t.jsx(n.th,{children:`What it exhausts`}),t.jsx(n.th,{children:`Typical defence`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`L3 volumetric`}),t.jsx(n.td,{children:`UDP floods, amplification (DNS, NTP, memcached, CLDAP)`}),t.jsx(n.td,{children:`Link bandwidth (Gbps to Tbps)`}),t.jsx(n.td,{children:`Anycast capacity, upstream filtering, scrubbing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`L3/L4 protocol`}),t.jsx(n.td,{children:`SYN flood, ACK flood, fragmented packets`}),t.jsx(n.td,{children:`Connection tables, firewall state`}),t.jsx(n.td,{children:`SYN cookies, stateless filtering, rate limits per source`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`L7 application`}),t.jsx(n.td,{children:`HTTP GET/POST floods, cache-busting queries, slowloris`}),t.jsx(n.td,{children:`App CPU, database, threads`}),t.jsx(n.td,{children:`Rate limiting, WAF, bot detection, challenges, caching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Protocol abuse`}),t.jsx(n.td,{children:`HTTP/2 Rapid Reset, TLS renegotiation`}),t.jsx(n.td,{children:`Proxy CPU per connection`}),t.jsx(n.td,{children:`Patched servers, per-connection stream limits`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Attacks are measured differently: `,t.jsx(n.strong,{children:`bits per second`}),` (volumetric), `,t.jsx(n.strong,{children:`packets per second`}),` (protocol, stresses routers) and `,t.jsx(n.strong,{children:`requests per second`}),` (L7).`]}),`
`,t.jsx(n.h3,{id:`reflection-and-amplification`,children:`Reflection and amplification`}),`
`,t.jsxs(n.p,{children:[`The attacker sends small requests to open servers (DNS resolvers, NTP, memcached) with the `,t.jsx(n.strong,{children:`source IP spoofed`}),` to be the victim's. The servers send much larger replies to the victim.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Spoofed small requests become large replies aimed at the victim
flowchart LR
  BOT([Botnet]) -->|"60-byte query, src spoofed = victim"| R1["Open DNS resolver"]
  BOT -->|"spoofed"| R2["Exposed memcached"]
  BOT -->|"spoofed"| R3["NTP server (monlist)"]
  R1 -->|"3,000-byte reply"| V[(Victim IP)]
  R2 -->|"huge reply, up to tens of thousands x"| V
  R3 -->|"amplified reply"| V
`})}),`
`,t.jsxs(n.p,{children:[`Defences: providers apply `,t.jsx(n.strong,{children:`BCP 38`}),` ingress filtering against spoofing, operators close open resolvers and memcached UDP, and victims rely on edge networks large enough to soak up the volume.`]}),`
`,t.jsx(n.h3,{id:`syn-flood-and-syn-cookies`,children:`SYN flood and SYN cookies`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant A as Attacker (spoofed IPs)
  participant S as Server
  participant C as Real client
  A->>S: SYN (fake source)
  Note over S: Without cookies, a half-open entry is stored, table fills up
  S-->>A: SYN-ACK (to nowhere)
  C->>S: SYN
  Note over S: SYN cookies on, encode state in the sequence number, store nothing
  S-->>C: SYN-ACK (seq = cookie)
  C->>S: ACK (ack = cookie + 1)
  Note over S: Validate cookie, create connection only now
`})}),`
`,t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`SYN cookies`}),`, the server stays stateless until the client completes the handshake, so spoofed SYNs cost almost nothing.`]}),`
`,t.jsx(n.h3,{id:`http-floods-and-rapid-reset`,children:`HTTP floods and Rapid Reset`}),`
`,t.jsxs(n.p,{children:[`L7 floods look like real traffic: valid TLS, valid HTTP, real browser-like headers, often sent through residential proxies. They target `,t.jsx(n.strong,{children:`expensive endpoints`}),` (search, login, cache-busting query strings).`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`HTTP/2 Rapid Reset (CVE-2023-44487)`}),`, disclosed in October 2023, abused HTTP/2 multiplexing: the client opens a stream and immediately cancels it with `,t.jsx(n.code,{children:`RST_STREAM`}),`, repeating very fast. Cancelled streams do not count toward the concurrent stream limit, but the server still does work for each. Google reported a peak of about 398 million requests per second, and Cloudflare and AWS reported similar record floods. Fixes limit resets per connection and close abusive connections.`]}),`
`,t.jsx(n.h2,{id:`how-protection-works`,children:`How protection works`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Defence in depth from network edge to origin
flowchart LR
  T([Internet traffic]) --> AC{{"Anycast edge · 300+ PoPs"}}
  AC -->|"drop L3/L4 junk"| F1["Network filters · SYN cookies, UDP drop"]
  F1 --> F2["Rate limits per IP, ASN, path"]
  F2 --> F3["WAF rules · OWASP, managed sets"]
  F3 --> F4["Bot management · fingerprints, challenges"]
  F4 --> CDN["Cache · serve without origin"]
  CDN -->|"cache miss only"| O[("Origin · CDN IPs only")]
`})}),`
`,t.jsx(n.h3,{id:`anycast-absorption`,children:`Anycast absorption`}),`
`,t.jsxs(n.p,{children:[`The same IP address is announced from every point of presence (PoP). BGP sends each bot to its `,t.jsx(n.strong,{children:`nearest PoP`}),`, so a global botnet's traffic is `,t.jsx(n.strong,{children:`split across hundreds of locations`}),` and no single site melts. This is why CDNs with very large total capacity can absorb multi-Tbps attacks.`]}),`
`,t.jsx(n.h3,{id:`scrubbing-centres`,children:`Scrubbing centres`}),`
`,t.jsxs(n.p,{children:[`Some providers (Akamai Prolexic, cloud DDoS services, ISPs) redirect traffic through `,t.jsx(n.strong,{children:`scrubbing centres`}),` with BGP or DNS during an attack, filter it, and forward clean traffic over a tunnel or direct link. `,t.jsx(n.strong,{children:`Always-on`}),` mode avoids the delay of switching.`]}),`
`,t.jsx(n.h3,{id:`rate-limiting`,children:`Rate limiting`}),`
`,t.jsxs(n.p,{children:[`Limit requests per client key (IP, API key, session, ASN, JA3 or JA4 TLS fingerprint) per window, usually with `,t.jsx(n.strong,{children:`token bucket`}),` or sliding window counters at the edge. Tighter limits on `,t.jsx(n.strong,{children:`expensive or sensitive endpoints`}),` like login, search and checkout.`]}),`
`,t.jsx(n.h3,{id:`waf-rules`,children:`WAF rules`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed rule sets`}),`: OWASP Core Rule Set (CRS), AWS Managed Rules, Cloudflare Managed Ruleset, updated by the vendor for new CVEs (Log4Shell rules shipped within hours in 2021).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OWASP Top 10`}),` categories: injection, broken access control, security misconfiguration, vulnerable components and so on. A WAF helps with some (injection, known CVE payloads) but cannot fix broken access control in your code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Custom rules`}),`: block by country, path, header, method, or known bad user agents.`]}),`
`,t.jsxs(n.li,{children:[`Run new rules in `,t.jsx(n.strong,{children:`log (count) mode`}),` first to measure false positives, then switch to block.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`bot-management-and-challenges`,children:`Bot management and challenges`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signals`}),`: TLS and HTTP/2 fingerprints, IP reputation, behaviour (mouse, timing), headless browser detection, request rate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Responses`}),`: allow, rate limit, block, or `,t.jsx(n.strong,{children:`challenge`}),`. Modern challenges (Cloudflare Turnstile, managed challenges) run invisible JavaScript proofs and only fall back to puzzles when unsure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Good bots`}),` (search engines) are verified by reverse DNS or published IP ranges.`]}),`
`]}),`
`,t.jsx(s,{title:`Botnet HTTP flood hits a CDN-protected site`,height:340,nodes:[{id:`bots`,label:`Botnet`,sub:`40k hijacked devices`,x:9,y:16,kind:`external`},{id:`user`,label:`Real shopper`,sub:`Chrome, Lyon`,x:9,y:84,kind:`client`},{id:`pop`,label:`Edge PoPs`,sub:`anycast 198.51.100.1`,x:36,y:50,kind:`edge`},{id:`waf`,label:`WAF + bot mgmt`,sub:`rules, scores`,x:62,y:50,kind:`lb`},{id:`origin`,label:`Origin`,sub:`allows CDN IPs only`,x:88,y:38,kind:`service`}],steps:[{from:`bots`,to:`pop`,label:`GET /search?q=rand… ×3M rps`,tone:`bad`,detail:`Bots send valid-looking HTTPS requests with random query strings so the cache cannot help.`},{from:`pop`,to:`pop`,label:`anycast: load split over PoPs`,detail:`BGP routes each bot to its nearest PoP. No single location sees more than a fraction of the flood.`},{from:`pop`,to:`waf`,label:`eval: rate, JA4, bot score`,detail:`Each request is scored: identical TLS fingerprints, no cookies, thousands of requests per second per IP range, low bot score.`},{from:`waf`,to:`bots`,label:`429 / managed challenge / drop`,tone:`bad`,detail:`Rate limit rules return 429, suspicious clients get a JavaScript challenge that scripts fail, known bad sources are dropped.`},{from:`user`,to:`pop`,label:`GET /search?q=shoes`,detail:`A real shopper hits the same anycast IP at her nearest PoP.`},{from:`pop`,to:`waf`,label:`bot score 92, under limit`,tone:`ok`,detail:`Browser fingerprint, cookie history and behaviour look human, and she is under the rate limit, so no challenge is needed.`},{from:`waf`,to:`origin`,label:`GET /search + CF-Connecting-IP`,detail:`Clean traffic is forwarded to the origin over a pooled connection, carrying the real client IP in a header.`},{from:`origin`,to:`waf`,label:`200 OK`,tone:`ok`,detail:`The origin sees normal load, because nearly all attack traffic stopped at the edge.`},{from:`bots`,to:`origin`,label:`SYN → origin IP (bypass)`,tone:`bad`,detail:`Attackers discover the origin IP from old DNS records and try to go around the CDN.`},{from:`origin`,to:`origin`,label:`drop: src not in CDN ranges`,tone:`warn`,detail:`Security groups only allow the CDN’s published IP ranges (plus authenticated origin pulls), so direct traffic is dropped.`}]}),`
`,t.jsx(n.h3,{id:`origin-protection`,children:`Origin protection`}),`
`,t.jsx(n.p,{children:`Edge protection is useless if the origin is reachable directly.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Allow only CDN IP ranges`}),` in security groups or firewalls (for example the AWS managed prefix list for CloudFront, or Cloudflare's published ranges).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authenticate the edge`}),`: mTLS authenticated origin pulls, or a secret header checked at the origin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No public IP at all`}),`: tunnels (Cloudflare Tunnel) or private origins (CloudFront VPC origins, Private Link).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hide history`}),`: rotate origin IPs if they were ever exposed in DNS, and do not send email from the same IP.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`providers`,children:`Providers`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Provider`}),t.jsx(n.th,{children:`Products`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cloudflare`}),t.jsx(n.td,{children:`DDoS protection, WAF, Bot Management, Turnstile, Magic Transit`}),t.jsx(n.td,{children:`Unmetered DDoS mitigation on all plans, very large anycast network`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AWS`}),t.jsx(n.td,{children:`Shield Standard (free), Shield Advanced, AWS WAF, CloudFront`}),t.jsx(n.td,{children:`Shield Advanced adds a response team and cost protection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Akamai`}),t.jsx(n.td,{children:`Prolexic (scrubbing), App and API Protector, Bot Manager`}),t.jsx(n.td,{children:`Long history with large enterprises and banks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Google Cloud`}),t.jsx(n.td,{children:`Cloud Armor, Cloud Load Balancing`}),t.jsx(n.td,{children:`Adaptive protection uses ML to suggest rules`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Azure`}),t.jsx(n.td,{children:`DDoS Protection, Front Door WAF`}),t.jsx(n.td,{children:`Network and application layers`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Edge networks absorb attacks far larger than any single data centre`,`WAF blocks common exploits and new CVE payloads quickly via managed rules`,`Bot management stops scraping, credential stuffing and inventory hoarding`,`Caching and rate limits also protect against accidental traffic spikes`],cons:[`False positives can block real users, APIs or partners`,`A WAF is not a fix for insecure code, especially access control bugs`,`Edge provider becomes a dependency and sees decrypted traffic`,`Sophisticated L7 bots using residential proxies are hard to separate from humans`,`Cost of premium tiers and per-request WAF pricing at scale`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Put every public endpoint behind a `,t.jsx(n.strong,{children:`CDN or DDoS-protected edge`}),`, including APIs and DNS.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lock down the origin`}),` to edge IPs or tunnels; check that no old DNS record leaks it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache aggressively`}),` and normalise cache keys so random query strings do not bypass the cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate limit`}),` per user, API key and IP, with stricter limits on login, search and checkout.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`managed WAF rules`}),`, start in log mode, then block; review false positives.`]}),`
`,t.jsx(n.li,{children:`Make expensive endpoints cheap: pagination limits, timeouts, queueing, circuit breakers.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autoscale`}),` with limits, so an attack does not turn into an unlimited bill.`]}),`
`,t.jsxs(n.li,{children:[`Write and rehearse a `,t.jsx(n.strong,{children:`DDoS runbook`}),`: who to call, how to enable under-attack mode, which features to shed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub 2018`}),`: a 1.35 Tbps memcached amplification attack was mitigated within minutes by routing through Akamai Prolexic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dyn 2016`}),`: the Mirai IoT botnet flooded a major DNS provider, making Twitter, Netflix and others unreachable for many users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTP/2 Rapid Reset 2023`}),`: Google, Cloudflare and AWS jointly disclosed record L7 floods and coordinated patches across servers and proxies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`E-commerce launches`}),`: bot management stops scalper bots from buying limited stock (sneakers, tickets, GPUs) in seconds.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Record sizes keep climbing`}),`: Cloudflare reported a 5.6 Tbps attack from a Mirai variant in late 2024, a 7.3 Tbps attack in mid-2025, and later in 2025 attacks above 20 Tbps attributed to the Aisuru botnet, most lasting under a minute. Short, huge bursts mean mitigation must be automatic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hyper-volumetric L7 attacks`}),` continue after Rapid Reset, and further HTTP/2 weaknesses such as the CONTINUATION flood (2024) showed that protocol features remain a target.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Residential proxy networks and AI crawlers`}),`: much bot traffic now comes from residential IPs, and CDNs have added controls to block or charge AI scrapers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OWASP Top 10`}),` received a 2025 update to its 2021 list, and API-specific risks are covered by the OWASP API Security Top 10 (2023).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Invisible challenges`}),` (Turnstile, private access tokens) are replacing traditional CAPTCHAs.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Network firewall`}),t.jsx(n.th,{children:`WAF`}),t.jsx(n.th,{children:`DDoS protection`}),t.jsx(n.th,{children:`API gateway`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Layer`}),t.jsx(n.td,{children:`L3/L4`}),t.jsx(n.td,{children:`L7 HTTP`}),t.jsx(n.td,{children:`L3 to L7`}),t.jsx(n.td,{children:`L7`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Looks at`}),t.jsx(n.td,{children:`IPs, ports, protocols`}),t.jsx(n.td,{children:`Request content, headers, body`}),t.jsx(n.td,{children:`Volume and patterns across all traffic`}),t.jsx(n.td,{children:`Auth, quotas, routing per API`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main threat`}),t.jsx(n.td,{children:`Unwanted connections`}),t.jsx(n.td,{children:`Exploits, injection, abuse`}),t.jsx(n.td,{children:`Availability attacks`}),t.jsx(n.td,{children:`Misuse of APIs by clients`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Example`}),t.jsx(n.td,{children:`Security groups, iptables`}),t.jsx(n.td,{children:`AWS WAF, ModSecurity with CRS`}),t.jsx(n.td,{children:`Shield, Cloudflare, Prolexic`}),t.jsx(n.td,{children:`Kong, Apigee, AWS API Gateway`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A DDoS is a `,t.jsx(n.strong,{children:`flash mob blocking the entrance of a shop`}),`. Anycast is opening `,t.jsx(n.strong,{children:`hundreds of entrances around the city`}),`, so the mob splits up. The WAF is a `,t.jsx(n.strong,{children:`door guard who checks bags`}),` for weapons (malicious payloads). Bot management is the guard noticing that 500 people are wearing the same coat and walking in perfect rhythm. Origin protection is `,t.jsx(n.strong,{children:`bricking up the back door`}),`, so the crowd cannot sneak in from the alley.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`What is the difference between L3/L4 and L7 DDoS attacks?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`L3/L4`}),` attacks target bandwidth and connection state: UDP floods, reflection and amplification, SYN floods. They are measured in bits or packets per second and filtered by large networks, stateless filters and SYN cookies. `,t.jsx(n.strong,{children:`L7`}),` attacks send valid-looking HTTP requests to exhaust application resources (CPU, database), measured in requests per second. They need request-aware defences: caching, rate limiting, WAF rules, bot scoring and challenges.`]})}),`
`,t.jsx(o,{q:`How does anycast help absorb DDoS attacks?`,children:t.jsx(n.p,{children:`The same IP prefix is announced from many PoPs worldwide, and BGP delivers each packet to the nearest one. A distributed botnet's traffic is therefore spread across all PoPs instead of converging on one data centre. Each location filters its share, so total capacity across the network, often hundreds of Tbps, is what matters. It also keeps latency low for real users.`})}),`
`,t.jsx(o,{q:`How do SYN cookies work?`,children:t.jsx(n.p,{children:`Instead of storing a half-open connection on each SYN, the server encodes connection details (a hash of addresses, ports, a timestamp and a secret, plus MSS) into the initial sequence number of its SYN-ACK and stores nothing. A real client returns ACK with that number plus one; the server recomputes and checks it, then creates the connection. Spoofed SYNs never complete, so they cost almost no memory.`})}),`
`,t.jsx(o,{q:`What is an amplification attack and how is it mitigated?`,children:t.jsx(n.p,{children:`The attacker sends small requests with the victim's spoofed source IP to UDP services that reply with much larger responses (DNS, NTP monlist, memcached, CLDAP), multiplying bandwidth. Mitigation: networks filter spoofed traffic (BCP 38), service owners close or rate limit open reflectors, and victims sit behind anycast networks or scrubbing services that drop unexpected UDP from those ports.`})}),`
`,t.jsx(o,{q:`What does a WAF protect against, and what can it not do?`,children:t.jsxs(n.p,{children:[`It inspects HTTP requests and blocks known attack patterns: SQL injection, XSS, path traversal, exploit payloads for known CVEs, abusive patterns, and requests from bad sources. It can also apply rate limits and virtual patches. It `,t.jsx(n.strong,{children:`cannot`}),` fix business logic flaws, broken access control (user A reading user B's order with a valid request), or vulnerabilities hidden in encrypted or unusual payloads it does not parse. It complements secure code, it does not replace it.`]})}),`
`,t.jsx(o,{q:`Your site is behind a CDN but still goes down during an attack. What could be wrong?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`origin IP is exposed`}),` and attacked directly; fix with CDN-only allow-lists, authenticated pulls or tunnels.`]}),`
`,t.jsxs(n.li,{children:[`Attack traffic is `,t.jsx(n.strong,{children:`cache-busting`}),` (random query strings or POSTs), so every request hits the origin; normalise cache keys and rate limit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expensive endpoints`}),` like search or login are unprotected by rate limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS`}),` is hosted elsewhere without protection.`]}),`
`,t.jsx(n.li,{children:`Autoscaling or the database is the bottleneck; add queueing, timeouts and load shedding.`}),`
`]})}),`
`,t.jsx(o,{q:`What was HTTP/2 Rapid Reset?`,children:t.jsxs(n.p,{children:[`CVE-2023-44487, disclosed in October 2023. HTTP/2 lets a client open many streams on one connection. Attackers opened a stream and immediately sent `,t.jsx(n.code,{children:`RST_STREAM`}),` to cancel it, over and over. Because cancelled streams no longer count toward the concurrent stream limit, a few connections could generate enormous request rates while servers did work for each one. Google saw about 398 million requests per second. Fixes in servers and proxies track resets per connection and close connections that abuse them.`]})}),`
`,t.jsx(o,{q:`How would you design DDoS protection for a new public API?`,children:t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Front it with a CDN or edge provider using anycast, including DNS.`}),`
`,t.jsx(n.li,{children:`Restrict the origin to edge IPs or a private tunnel.`}),`
`,t.jsx(n.li,{children:`Require API keys or tokens and rate limit per key, per IP and per endpoint, with lower limits on costly operations.`}),`
`,t.jsx(n.li,{children:`Enable managed WAF rules and schema validation for the API.`}),`
`,t.jsx(n.li,{children:`Add bot management for public, unauthenticated endpoints.`}),`
`,t.jsx(n.li,{children:`Make the backend resilient: timeouts, queues, autoscaling with caps, graceful degradation.`}),`
`,t.jsx(n.li,{children:`Monitor traffic baselines, alert on anomalies and keep a runbook.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Absorb `,t.jsx(n.strong,{children:`volume at the edge`}),` with anycast and scrubbing, defeat `,t.jsx(n.strong,{children:`protocol attacks`}),` with stateless tricks like SYN cookies, and stop `,t.jsx(n.strong,{children:`L7 floods and exploits`}),` with caching, rate limits, WAF rules and bot management. Then `,t.jsx(n.strong,{children:`lock the origin`}),` to the edge. In interviews, always mention the origin bypass and cache-busting as the two classic gaps.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};