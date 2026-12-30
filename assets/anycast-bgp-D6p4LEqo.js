import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Anycast & BGP`,summary:`How the internet routes between networks with BGP, and how announcing one IP address from many locations sends every user to a nearby server.`,level:`Advanced`,tags:[`BGP`,`anycast`,`autonomous system`,`AS path`,`RPKI`,`route hijack`,`CDN`,`DNS`,`DDoS`,`ECMP`],order:10};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`The internet is a network of tens of thousands of independently run networks called `,t.jsx(n.strong,{children:`autonomous systems (ASes)`}),`, glued together by `,t.jsx(n.strong,{children:`BGP`}),`, the protocol they use to tell each other which IP prefixes they can reach. `,t.jsx(n.strong,{children:`Anycast`}),` uses BGP to announce the `,t.jsx(n.strong,{children:`same IP prefix from many locations`}),`; routers then send each user to the "nearest" one in routing terms. This gives CDNs, public DNS resolvers and DDoS scrubbing networks a single global IP with automatic `,t.jsx(n.strong,{children:`locality, failover and attack absorption`}),`, at the cost of less control over exactly where traffic lands.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BGP (Border Gateway Protocol, version 4)`}),` is the inter-domain routing protocol of the internet. Neighbouring routers open a TCP session on port 179 and exchange `,t.jsx(n.strong,{children:`routes`}),`: an IP prefix plus attributes describing the path to reach it.`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`autonomous system (AS)`}),` is a network under one administrative control with a single routing policy, identified by an `,t.jsx(n.strong,{children:`ASN`}),` (for example, a cloud provider, an ISP, a university).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anycast`}),` is an addressing and routing method where `,t.jsx(n.strong,{children:`one IP address is assigned to many servers in different places`}),`, and the network delivers each packet to one of them, normally the topologically closest.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Addressing`}),t.jsx(n.th,{children:`One IP maps to`}),t.jsx(n.th,{children:`Delivered to`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unicast`}),t.jsx(n.td,{children:`One host`}),t.jsx(n.td,{children:`That host`}),t.jsx(n.td,{children:`Almost everything`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Anycast`}),t.jsx(n.td,{children:`Many hosts`}),t.jsx(n.td,{children:`The nearest one in routing terms`}),t.jsx(n.td,{children:`DNS, CDNs, DDoS protection, global load balancers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multicast`}),t.jsx(n.td,{children:`A group of subscribers`}),t.jsx(n.td,{children:`All members of the group`}),t.jsx(n.td,{children:`Market data feeds, IPTV inside one network`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Broadcast`}),t.jsx(n.td,{children:`All hosts on a subnet`}),t.jsx(n.td,{children:`Everyone on the link`}),t.jsx(n.td,{children:`ARP, DHCP discovery`})]})]})]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: users reach a nearby point of presence (PoP) without DNS tricks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: if a PoP fails, it stops announcing the prefix and traffic shifts to the next nearest one automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DDoS resilience`}),`: attack traffic is spread across every PoP that announces the prefix instead of concentrating on one data centre. See `,t.jsx(n.a,{href:`#/security/ddos-waf`,children:`DDoS and WAF`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simplicity for clients`}),`: one static IP (for example a public DNS resolver) works worldwide, and you can hard-code it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outage risk`}),`: most large, global internet outages involve BGP: a bad announcement, a withdrawal or a route leak. Understanding BGP is understanding how the internet fails.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`TCP 179`,label:`port used by BGP sessions between routers`},{value:`/24 and /48`,label:`smallest IPv4 and IPv6 prefixes generally accepted on the global internet`},{value:`~1M`,label:`IPv4 prefixes in the global routing table, roughly`},{value:`180 s / 60 s`,label:`common default BGP hold time and keepalive interval`},{value:`sub-second`,label:`failure detection with BFD instead of BGP timers`}]}),`
`,t.jsx(n.h2,{id:`how-bgp-works`,children:`How BGP works`}),`
`,t.jsx(n.h3,{id:`sessions-and-the-finite-state-machine`,children:`Sessions and the finite state machine`}),`
`,t.jsxs(n.p,{children:[`Two BGP speakers (peers) configure each other explicitly, connect over TCP, exchange `,t.jsx(n.code,{children:`OPEN`}),` messages with their ASN, hold time and capabilities, and then send `,t.jsx(n.code,{children:`KEEPALIVE`}),` messages. Routes travel in `,t.jsx(n.code,{children:`UPDATE`}),` messages, which can `,t.jsx(n.strong,{children:`announce`}),` new prefixes or `,t.jsx(n.strong,{children:`withdraw`}),` old ones. If keepalives stop for longer than the hold time, the session drops and all routes learned over it are withdrawn.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Idle
  Idle --> Connect: start
  Connect --> OpenSent: TCP established, OPEN sent
  Connect --> Active: TCP failed, retry
  Active --> OpenSent: TCP established
  OpenSent --> OpenConfirm: valid OPEN received
  OpenConfirm --> Established: KEEPALIVE received
  Established --> Idle: hold timer expired or NOTIFICATION
  OpenSent --> Idle: error
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant R1 as Router AS64500
  participant R2 as Router AS64501
  R1->>R2: TCP SYN to port 179
  R2-->>R1: SYN-ACK
  R1->>R2: OPEN AS64500 hold 180
  R2->>R1: OPEN AS64501 hold 180
  R1->>R2: KEEPALIVE
  R2->>R1: KEEPALIVE
  Note over R1,R2: Session Established
  R1->>R2: UPDATE announce 203.0.113.0/24 path 64500
  R2->>R2: run best-path selection, install route
  R1->>R2: UPDATE withdraw 203.0.113.0/24
  R2->>R2: remove route, pick next best
`})}),`
`,t.jsx(n.h3,{id:`ebgp-and-ibgp`,children:`eBGP and iBGP`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`eBGP`}),` runs between different ASes (your border router and your ISP or a peer at an internet exchange).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`iBGP`}),` runs between routers inside the same AS to share externally learned routes. iBGP routers do not re-advertise iBGP-learned routes to other iBGP peers, so large networks use `,t.jsx(n.strong,{children:`route reflectors`}),` instead of a full mesh.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`path-attributes-and-best-path-selection`,children:`Path attributes and best-path selection`}),`
`,t.jsx(n.p,{children:`Each route carries attributes. When a router learns several routes to the same prefix, it picks one using an ordered list of tie-breakers. The exact order varies a little by vendor, but the main steps are:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Order`}),t.jsx(n.th,{children:`Attribute`}),t.jsx(n.th,{children:`Prefer`}),t.jsx(n.th,{children:`Who controls it`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Weight (Cisco-specific, local to the router)`}),t.jsx(n.td,{children:`Highest`}),t.jsx(n.td,{children:`Local router`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`LOCAL_PREF`}),t.jsx(n.td,{children:`Highest`}),t.jsx(n.td,{children:`Your own AS: "which exit do we prefer"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Locally originated`}),t.jsx(n.td,{children:`Own routes first`}),t.jsx(n.td,{children:`Local`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`AS_PATH length`}),t.jsx(n.td,{children:`Shortest`}),t.jsx(n.td,{children:`Influenced by others via prepending`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`ORIGIN`}),t.jsx(n.td,{children:`IGP over EGP over incomplete`}),t.jsx(n.td,{children:`Originator`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`6`}),t.jsx(n.td,{children:`MED (multi-exit discriminator)`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Neighbour AS hint: "enter here"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`eBGP over iBGP`}),t.jsx(n.td,{children:`eBGP`}),t.jsx(n.td,{children:`Topology`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`8`}),t.jsx(n.td,{children:`IGP cost to NEXT_HOP`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Internal topology ("hot potato")`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`9`}),t.jsx(n.td,{children:`Router ID and other tie-breakers`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Deterministic tie-break`})]})]})]}),`
`,t.jsx(n.p,{children:`Two key points for system designers:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BGP picks by policy and AS-path length, not by latency.`}),` A path through two ASes across an ocean can beat a path through three ASes in the same city.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Longest prefix match wins before BGP selection`}),`: a router forwards to the most specific matching prefix. A /24 announced by anyone beats your /22, which is exactly how hijacks and some traffic engineering work.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`communities-and-traffic-engineering`,children:`Communities and traffic engineering`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Communities`}),` are tags attached to routes (for example `,t.jsx(n.code,{children:`64500:100`}),`) that ask neighbours to do something: do not export to peers, lower local preference, blackhole this prefix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AS-path prepending`}),`: repeat your own ASN in announcements from one site to make it look farther away and push traffic elsewhere.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`More-specific announcements`}),`: announce a /24 from one site and the covering /22 everywhere, so the /24 attracts traffic for that range.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Selective announcement`}),`: announce a prefix only to certain transit providers or at certain internet exchanges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blackhole communities`}),` (RTBH): ask upstreams to drop traffic to a single attacked IP during a DDoS.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-anycast-works`,children:`How anycast works`}),`
`,t.jsxs(n.p,{children:[`Every PoP announces the `,t.jsx(n.strong,{children:`same prefix`}),` from the `,t.jsx(n.strong,{children:`same origin ASN`}),`. Each network on the internet sees several paths to that prefix and picks one using its own best-path rules. The result: users are drawn to a PoP that is close in BGP terms, which usually, but not always, means close in latency.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One prefix announced from three PoPs. Each ISP routes users to its preferred path.
flowchart LR
  U1(["User in Paris"]) --> ISP1["ISP A"]
  U2(["User in Tokyo"]) --> ISP2["ISP B"]
  U3(["User in Sao Paulo"]) --> ISP3["ISP C"]
  ISP1 -->|"AS path length 1"| P1["PoP Frankfurt announces 198.51.100.0/24"]
  ISP2 -->|"AS path length 1"| P2["PoP Tokyo announces 198.51.100.0/24"]
  ISP3 -->|"AS path length 2"| P3["PoP Sao Paulo announces 198.51.100.0/24"]
  ISP1 -.->|"longer path, backup"| P2
  ISP3 -.->|"backup"| P1
`})}),`
`,t.jsx(n.h3,{id:`health-driven-announcements`,children:`Health-driven announcements`}),`
`,t.jsxs(n.p,{children:[`On each PoP, a BGP daemon (BIRD, FRR, ExaBGP, GoBGP) announces the service prefix `,t.jsx(n.strong,{children:`only while local health checks pass`}),`. If the service fails, the daemon withdraws, the routers converge, and users drift to the next PoP.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`# BIRD 2 style: announce the anycast prefix to the upstream router
protocol static anycast_routes {
  ipv4;
  route 198.51.100.0/24 blackhole;     # local route used as the announcement source
}

protocol bgp upstream1 {
  local as 64500;
  neighbor 192.0.2.1 as 64496;
  hold time 90;
  ipv4 {
    import none;
    export where proto = "anycast_routes";
  };
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`#!/usr/bin/env python3
# ExaBGP health process: print announce or withdraw on stdout as health changes.
import sys, time, urllib.request

PREFIX = "198.51.100.0/24"
announced = False

def healthy() -> bool:
    try:
        return urllib.request.urlopen("http://127.0.0.1:8080/healthz", timeout=1).status == 200
    except Exception:
        return False

while True:
    ok = healthy()
    if ok and not announced:
        sys.stdout.write(f"announce route {PREFIX} next-hop self\\n"); announced = True
    elif not ok and announced:
        sys.stdout.write(f"withdraw route {PREFIX} next-hop self\\n"); announced = False
    sys.stdout.flush()
    time.sleep(2)
`})}),`
`,t.jsx(n.p,{children:`Damp flapping: require several consecutive failures before withdrawing and several successes before re-announcing, or a sick PoP will bounce traffic back and forth.`}),`
`,t.jsx(n.h3,{id:`inside-the-pop-ecmp-and-stateless-load-balancing`,children:`Inside the PoP: ECMP and stateless load balancing`}),`
`,t.jsxs(n.p,{children:[`Within a PoP, routers spread packets for the anycast IP across many servers with `,t.jsx(n.strong,{children:`ECMP`}),` (equal-cost multi-path), hashing the 5-tuple so a TCP flow consistently hits the same server. When servers are added or removed, plain hashing remaps flows, so large operators place an L4 load balancer tier (such as Maglev-style consistent hashing or Katran, Meta's XDP-based balancer) that keeps flows stable. See `,t.jsx(n.a,{href:`#/traffic-edge/load-balancers`,children:`load balancers`}),`.`]}),`
`,t.jsx(n.h3,{id:`walkthrough-anycast-failover`,children:`Walkthrough: anycast failover`}),`
`,t.jsx(l,{title:`Anycast resolver: normal path, PoP failure, BGP failover`,height:380,nodes:[{id:`user`,label:`Laptop`,sub:`resolver 198.51.100.1`,x:9,y:50,kind:`client`},{id:`isp`,label:`ISP router`,sub:`AS64496`,x:32,y:50,kind:`lb`},{id:`fra`,label:`PoP Frankfurt`,sub:`announces /24`,x:62,y:18,kind:`edge`},{id:`ams`,label:`PoP Amsterdam`,sub:`announces /24`,x:62,y:82,kind:`edge`},{id:`dns`,label:`DNS servers`,sub:`behind ECMP`,x:90,y:18,kind:`service`},{id:`dns2`,label:`DNS servers`,sub:`Amsterdam`,x:90,y:82,kind:`service`}],steps:[{from:`fra`,to:`isp`,label:`UPDATE 198.51.100.0/24 path 64500`,detail:`Both PoPs announce the same prefix with the same origin AS. The ISP router learns two paths and, by its policy and path length, prefers Frankfurt.`},{from:`user`,to:`isp`,label:`DNS query to 198.51.100.1`,detail:`The laptop sends a UDP query to the anycast resolver IP. It has no idea that many servers share this address.`},{from:`isp`,to:`fra`,label:`forward via best path`,detail:`Longest prefix match finds the /24, and the best path points to Frankfurt.`},{from:`fra`,to:`dns`,label:`ECMP hash to one server`,tone:`ok`,detail:`Inside the PoP, routers hash the flow to one of many resolver servers, which answers from cache in about a millisecond.`},{from:`dns`,to:`dns`,label:`health check fails`,tone:`bad`,detail:`A bad deploy breaks the resolver process in Frankfurt. The local BGP daemon sees several consecutive failed health checks.`},{from:`fra`,to:`isp`,label:`UPDATE withdraw /24`,tone:`warn`,detail:`The Frankfurt PoP withdraws its announcement. The ISP router removes that path and promotes the Amsterdam path within seconds.`},{from:`isp`,to:`ams`,label:`forward via new best path`,detail:`New queries now flow to Amsterdam. Users notice at most a retried query; nobody changed DNS records or client config.`},{from:`ams`,to:`dns2`,label:`answer`,tone:`ok`,detail:`Amsterdam serves the traffic. UDP queries are unaffected by the switch. Long-lived TCP connections that were pinned to Frankfurt are reset and must reconnect.`}]}),`
`,t.jsx(n.h2,{id:`anycast-and-tcp`,children:`Anycast and TCP`}),`
`,t.jsx(n.p,{children:`UDP request-response (DNS) is the natural fit, since every packet is independent. TCP works too, and large CDNs run HTTP over anycast at massive scale, but there are caveats:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`If routing changes mid-connection, packets start arriving at a `,t.jsx(n.strong,{children:`different PoP`}),` that has no state for that connection, and it sends a reset. In practice routes are stable for the lifetime of most connections, so this is rare.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-packet load balancing`}),` in some ISPs could split one flow across PoPs. Most networks hash per flow, which avoids it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-lived connections`}),` (WebSockets, large downloads) are the most exposed. Clients should reconnect gracefully.`]}),`
`,t.jsx(n.li,{children:`QUIC connection IDs make it easier for a PoP's load balancer to route packets of one connection to the right server even when client addresses change.`}),`
`]}),`
`,t.jsx(n.h2,{id:`anycast-vs-geodns`,children:`Anycast vs GeoDNS`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Anycast`}),t.jsx(n.th,{children:`GeoDNS / latency-based DNS`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Steering decision`}),t.jsx(n.td,{children:`Internet routing (BGP)`}),t.jsx(n.td,{children:`Authoritative DNS answer per resolver`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Granularity`}),t.jsx(n.td,{children:`Per network path, coarse`}),t.jsx(n.td,{children:`Per resolver, or per client subnet with ECS`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failover speed`}),t.jsx(n.td,{children:`Seconds (BGP convergence)`}),t.jsx(n.td,{children:`Bounded by DNS TTL and resolver caching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Control`}),t.jsx(n.td,{children:`Indirect: prepending, communities, selective announcement`}),t.jsx(n.td,{children:`Direct: pick any IP per region`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DDoS absorption`}),t.jsx(n.td,{children:`Natural, attack is spread across PoPs`}),t.jsx(n.td,{children:`Attack goes to whichever IPs are returned`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Requirements`}),t.jsx(n.td,{children:`Own ASN and provider-independent IP space, BGP operations`}),t.jsx(n.td,{children:`Just a DNS provider`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Many platforms combine them: anycast for the DNS servers and edge, GeoDNS for routing to regional origins. See `,t.jsx(n.a,{href:`#/traffic-edge/dns`,children:`DNS`}),` and `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`}),`.`]}),`
`,t.jsx(n.h2,{id:`how-bgp-fails-leaks-hijacks-and-withdrawals`,children:`How BGP fails: leaks, hijacks and withdrawals`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Route hijack`}),`: a network announces a prefix it does not own (often a more-specific). Traffic goes to the wrong place. Example: in 2008 Pakistan Telecom announced a more-specific of YouTube's prefix while trying to block YouTube domestically; it leaked globally and took YouTube offline for a couple of hours.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Route leak`}),`: a network re-advertises routes it learned from one provider to another provider, becoming an accidental transit path and overloading itself.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-inflicted withdrawal`}),`: in October 2021 Facebook's backbone was disconnected by a faulty maintenance command; their DNS servers, designed to withdraw their anycast routes when they could not reach the data centres, did so, and Facebook, Instagram and WhatsApp disappeared from the internet for about six hours.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slow convergence and flapping`}),`: unstable announcements cause path hunting across the internet. Route flap damping exists but is applied carefully.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`defences`,children:`Defences`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RPKI and ROV (Route Origin Validation)`}),`: prefix owners publish signed `,t.jsx(n.strong,{children:`ROAs`}),` stating which ASN may originate their prefixes and the maximum length. Routers that validate drop `,t.jsx(n.strong,{children:`invalid`}),` announcements. Adoption by major transit providers and clouds has grown a lot in recent years.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix filters and IRR data`}),`: providers filter customer announcements against registered route objects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Max-prefix limits`}),` on sessions so a peer that suddenly sends far too many routes is shut down.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ASPA`}),` (Autonomous System Provider Authorization), being standardised in the IETF, aims to detect route leaks by validating provider relationships along the AS path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BGPsec`}),` signs entire paths but has very little deployment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitoring`}),`: watch your prefixes with public route collectors and alerting services so you notice hijacks within minutes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`bgp-inside-the-data-centre`,children:`BGP inside the data centre`}),`
`,t.jsxs(n.p,{children:[`BGP is not only for the internet edge. Large data centres often run `,t.jsx(n.strong,{children:`eBGP between every switch tier`}),` (described in RFC 7938) because it is simple, scales well and gives fine-grained policy. On Kubernetes, `,t.jsx(n.strong,{children:`MetalLB`}),` (BGP mode), `,t.jsx(n.strong,{children:`Calico`}),` and `,t.jsx(n.strong,{children:`Cilium`}),` can announce service or pod IPs to the top-of-rack routers, which is anycast within one data centre.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS root servers`}),`: 13 named root server identities (A to M) are served by well over a thousand anycast instances worldwide.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Public resolvers`}),`: Cloudflare `,t.jsx(n.code,{children:`1.1.1.1`}),`, Google `,t.jsx(n.code,{children:`8.8.8.8`}),` and Quad9 `,t.jsx(n.code,{children:`9.9.9.9`}),` are anycast addresses served from many locations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloudflare`}),`: announces its IP ranges from every data centre, so all services, including DDoS absorption, run on anycast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS Global Accelerator`}),` and `,t.jsx(n.strong,{children:`Google Cloud global external load balancing`}),`: give customers static anycast IPs that enter the provider network at the nearest edge and then travel over the private backbone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook outage, October 2021`}),`: a reminder that anycast withdrawal logic, though designed as a safety feature, can take an entire service offline when its assumptions break.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`One static IP works globally and routes users to a nearby PoP`,`Automatic failover by withdrawing routes, no client or DNS change`,`Spreads DDoS traffic across all locations`,`Fast failover compared with DNS TTL-based approaches`,`Simple clients: nothing to configure, works with any resolver`],cons:[`BGP chooses by policy and path length, not latency, so some users land far away`,`Needs your own ASN, provider-independent prefixes and BGP expertise`,`Route changes can reset long-lived TCP connections`,`Hard to steer precisely or to drain one PoP gradually`,`Misconfiguration has global blast radius (leaks, withdrawals)`,`Debugging which PoP served a user requires extra tooling`]}),`
`,t.jsx(n.h2,{id:`when-to-use-it-and-when-not`,children:`When to use it (and when not)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Good fit`}),`: DNS servers and resolvers, CDN and edge proxies, DDoS scrubbing, global API entry points, NTP, any stateless or short-lived request service.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use carefully`}),`: long-lived TCP services; combine with graceful reconnects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bad fit`}),`: when you need precise per-user steering (data residency by country, A/B by region), when you cannot run BGP yourself (use a provider such as a CDN or global accelerator instead), or for stateful backends that must keep a user on one server.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tie announcements to health checks`}),` with hysteresis so a failing PoP withdraws, and a flapping one does not bounce.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Announce from many diverse transit providers and IXPs`}),` at each PoP so paths are short everywhere.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sign ROAs in RPKI`}),` for every prefix and set correct max-length; validate routes you receive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use BFD`}),` for fast failure detection between your routers and upstreams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep a covering aggregate`}),` announced so a missing more-specific does not black-hole traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure, do not assume`}),`: use RUM data or probes to see which PoP users actually hit, and tune with prepending and communities.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drain before maintenance`}),`: prepend or withdraw gracefully, wait, then work on the PoP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Have an out-of-band path`}),` to your routers and DNS that does not depend on the network you are changing.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Assuming anycast equals lowest latency; it equals shortest `,t.jsx(n.strong,{children:`routing policy`}),` path.`]}),`
`,t.jsxs(n.li,{children:[`Withdrawing `,t.jsx(n.strong,{children:`all`}),` PoPs at once because a shared dependency failed (the Facebook pattern).`]}),`
`,t.jsx(n.li,{children:`Announcing prefixes longer than /24 (IPv4) or /48 (IPv6), which many networks filter.`}),`
`,t.jsx(n.li,{children:`Forgetting that a PoP which stays announced but is unhealthy is a black hole.`}),`
`,t.jsx(n.li,{children:`Not monitoring for hijacks of your own prefixes.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RPKI ROV adoption`}),` has grown steadily: many large transit networks and cloud providers now drop RPKI-invalid routes, which makes accidental hijacks of signed prefixes far less effective.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ASPA`}),` is progressing through the IETF as a practical way to detect route leaks, with early implementations in open-source routing software.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anycast for everything at the edge`}),`: edge compute platforms and global accelerators expose anycast IPs as a standard product, so most teams consume anycast rather than run their own BGP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`QUIC and HTTP/3`}),` connection IDs make anycast edges more robust to address changes and help load balancers keep connections on the right server.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Anycast`,tagline:`Same IP, many places, routing picks`,points:[`Steering by BGP`,`Failover in seconds by withdrawal`,`Absorbs DDoS naturally`,`Needs ASN and BGP operations`]},{title:`GeoDNS`,tagline:`Different IP per region via DNS`,points:[`Steering by DNS answer`,`Failover limited by TTL and caching`,`Precise control per country or region`,`Easy with a managed DNS provider`]},{title:`Unicast with a global LB`,tagline:`One region, one IP`,points:[`Simplest to run`,`All users travel to one place`,`Failover needs DNS or IP moves`,`Fine for regional services`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A national emergency number.`}),` Everyone in the country dials the same short number, but your call is answered by the nearest call centre, chosen by how the phone network is wired, not by a map. If one call centre goes down, the network quietly sends calls to the next one. You never needed to know which centre exists or where. The catch: the phone network's idea of "nearest" sometimes differs from the actual distance.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is BGP and how does it differ from internal routing protocols like OSPF?`,children:t.jsxs(n.p,{children:[`BGP is the `,t.jsx(n.strong,{children:`inter-domain`}),` routing protocol: autonomous systems use it to exchange which prefixes they can reach. It is a `,t.jsx(n.strong,{children:`path-vector`}),` protocol that runs over TCP 179 and selects routes by `,t.jsx(n.strong,{children:`policy`}),` (local preference, AS-path length, MED, communities). OSPF and IS-IS are `,t.jsx(n.strong,{children:`link-state interior`}),` protocols that compute shortest paths by link cost inside one network. BGP is about business relationships and control between networks; IGPs are about fast, metric-based routing within one.`]})}),`
`,t.jsx(c,{q:`What is anycast and how does it route users to the nearest server?`,children:t.jsx(n.p,{children:`Anycast assigns the same IP prefix to servers in many locations, and each location announces it via BGP. Every router on the internet sees several paths to the prefix and picks one using normal best-path selection, typically the shortest AS path given its policies. Users therefore land on a PoP that is close in routing terms. If a PoP withdraws its announcement, routers pick the next best path automatically.`})}),`
`,t.jsx(c,{q:`Why is anycast great for DNS but trickier for TCP?`,children:t.jsx(n.p,{children:`DNS over UDP is a single request and response, so if routing changes between queries nothing breaks. TCP keeps state on one server; if the route shifts mid-connection, packets reach a different PoP that has no state and replies with a reset. In practice internet routes are stable enough that CDNs run TCP and TLS over anycast successfully, but long-lived connections must handle resets, and per-flow hashing at ISPs and within PoPs is essential.`})}),`
`,t.jsx(c,{q:`How does BGP pick the best route?`,children:t.jsx(n.p,{children:`After longest prefix match picks the most specific prefix, BGP compares candidate routes for that prefix in order: highest weight (vendor-specific), highest LOCAL_PREF, locally originated, shortest AS_PATH, lowest ORIGIN type, lowest MED, eBGP over iBGP, lowest IGP cost to the next hop, then deterministic tie-breakers such as router ID. Operators influence others with AS-path prepending, MED, communities and more-specific prefixes.`})}),`
`,t.jsx(c,{q:`What is a BGP hijack and how do you defend against it?`,children:t.jsxs(n.p,{children:[`A hijack is when an AS announces a prefix it does not own, often a more-specific one, which wins by longest prefix match and draws traffic away. Defences: sign `,t.jsx(n.strong,{children:`ROAs in RPKI`}),` so validating networks reject invalid origins, ask providers to enforce `,t.jsx(n.strong,{children:`ROV and prefix filters`}),`, set `,t.jsx(n.strong,{children:`max-prefix limits`}),`, announce your own `,t.jsx(n.strong,{children:`/24s`}),` where practical so hijackers cannot be more specific, and `,t.jsx(n.strong,{children:`monitor`}),` route collectors for unexpected origins. ASPA will add leak detection.`]})}),`
`,t.jsx(c,{q:`How would you build automatic failover for an anycast service?`,children:t.jsx(n.p,{children:`Run a BGP daemon (BIRD, FRR, ExaBGP, GoBGP) on each PoP or load balancer that announces the service prefix only while local health checks pass, with hysteresis to avoid flapping. Use BFD for fast link failure detection. Keep enough capacity at neighbouring PoPs to absorb a failed site. Guard against correlated withdrawal: if a health check depends on a shared backend, a global outage of that backend would withdraw every PoP at once, so health checks should reflect local ability to serve.`})}),`
`,t.jsxs(c,{q:`Compare anycast and GeoDNS for global traffic steering.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anycast`}),` steers with BGP: one IP, failover in seconds, natural DDoS spreading, but coarse control and you need an ASN and BGP skills.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GeoDNS`}),` steers with DNS answers: precise per-region control and easy to operate, but failover is limited by TTLs and resolver caching, and steering is by resolver location unless EDNS Client Subnet is used.`]}),`
`]}),t.jsx(n.p,{children:`Many systems use both: anycast for edge and DNS servers, GeoDNS for choosing regional origins.`})]}),`
`,t.jsx(c,{q:`What happened in the October 2021 Facebook outage and what is the lesson?`,children:t.jsx(n.p,{children:`A maintenance command unintentionally disconnected Facebook's backbone. Their DNS servers were designed to withdraw their anycast BGP routes if they could not reach the data centres, assuming the problem was local. Because every site lost connectivity at once, every DNS site withdrew, so Facebook's domains stopped resolving worldwide, and internal tools that depended on the same network made recovery slow. Lessons: avoid correlated withdrawal logic, keep out-of-band access, and test failure modes where every site fails together.`})}),`
`,t.jsxs(c,{q:`How do you steer traffic away from one anycast PoP without fully withdrawing it?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AS-path prepending`}),` from that PoP to make it look farther away.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BGP communities`}),` asking upstreams to lower local preference or not export to certain peers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Selective announcement`}),`: stop announcing to some transit providers or exchanges only.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`More-specific prefixes`}),` from other PoPs to pull specific ranges elsewhere.`]}),`
`]}),t.jsx(n.p,{children:`Effects are indirect and depend on other networks' policies, so measure the shift with real user data.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`BGP = `,t.jsx(n.strong,{children:`how networks tell each other what they can reach`}),`, chosen by policy, not latency. Anycast = `,t.jsx(n.strong,{children:`one prefix announced from many places`}),`, so routing delivers users to a nearby PoP, with failover by withdrawal and natural DDoS spreading. In interviews, cover best-path basics, health-driven announcements, the TCP caveat, anycast vs GeoDNS, and BGP failure modes with defences: RPKI, filters, monitoring and avoiding correlated withdrawals.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};