import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`NAT, VPCs & VPNs`,summary:`How private networks are carved out, how private machines reach the internet through NAT, and how networks and people connect securely.`,level:`Intermediate`,tags:[`CIDR`,`NAT`,`VPC`,`subnets`,`security groups`,`NACL`,`Transit Gateway`,`PrivateLink`,`IPsec`,`WireGuard`,`zero trust`],order:8};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`VPC`}),` is your own private IP network in the cloud, split into `,t.jsx(n.strong,{children:`public subnets`}),` (route to an internet gateway) and `,t.jsx(n.strong,{children:`private subnets`}),` (no inbound path from the internet). Private machines reach out through `,t.jsx(n.strong,{children:`NAT`}),`, which rewrites their private source address to a shared public one. `,t.jsx(n.strong,{children:`Peering, Transit Gateway and PrivateLink`}),` connect VPCs, `,t.jsx(n.strong,{children:`VPNs`}),` connect offices and people, and `,t.jsx(n.strong,{children:`zero-trust access`}),` is the modern alternative to giving users the whole network.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IP address`}),`: a 32-bit IPv4 (`,t.jsx(n.code,{children:`203.0.113.25`}),`) or 128-bit IPv6 (`,t.jsx(n.code,{children:`2001:db8::25`}),`) address identifying a network interface.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CIDR`}),` (Classless Inter-Domain Routing) notation writes a network as address/prefix length. `,t.jsx(n.code,{children:`10.0.0.0/16`}),` means the first 16 bits are fixed, leaving 16 bits for hosts: 65,536 addresses. `,t.jsx(n.code,{children:`/24`}),` gives 256, `,t.jsx(n.code,{children:`/28`}),` gives 16. AWS reserves 5 addresses in every subnet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Private ranges`}),` (RFC 1918), not routable on the public internet: `,t.jsx(n.code,{children:`10.0.0.0/8`}),`, `,t.jsx(n.code,{children:`172.16.0.0/12`}),`, `,t.jsx(n.code,{children:`192.168.0.0/16`}),`. Carrier-grade NAT uses `,t.jsx(n.code,{children:`100.64.0.0/10`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`NAT`}),` (Network Address Translation) rewrites IP addresses (and usually ports) in packets as they cross a boundary, so many private hosts can share one public IP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VPC`}),` (Virtual Private Cloud; VNet in Azure) is an isolated virtual network in a cloud region where you choose the address range, subnets, routes and firewall rules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VPN`}),` (Virtual Private Network) is an encrypted tunnel that carries private network traffic over the public internet.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security by default`}),`: databases and internal services live in private subnets with no inbound route from the internet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IPv4 scarcity`}),`: NAT lets thousands of machines share a few public addresses, and public IPv4 now costs money in the cloud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connectivity design`}),`: multi-VPC, multi-account and hybrid (office or data centre) networks are core system design topics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and failure points`}),`: NAT gateways, cross-AZ traffic and VPN tunnels are common sources of surprise bills and outages.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`nat-and-pat`,children:`NAT and PAT`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static NAT (1:1)`}),`: one private IP always maps to one public IP. The cloud internet gateway does this for instances with a public or Elastic IP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PAT / NAPT (many:1)`}),`, often just called NAT: many private hosts share one public IP; the NAT device tells flows apart by `,t.jsx(n.strong,{children:`rewriting the source port`}),` and remembering the mapping in a `,t.jsx(n.strong,{children:`translation table`}),`.`]}),`
`,t.jsxs(n.li,{children:[`NAT is `,t.jsx(n.strong,{children:`outbound-only`}),` by nature: replies to connections a host started are allowed back, but unsolicited inbound packets have no table entry and are dropped. That is why peer-to-peer apps need NAT traversal (STUN, TURN, ICE).`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Inside (private)`}),t.jsx(n.th,{children:`Outside (public)`}),t.jsx(n.th,{children:`Destination`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`10.0.2.15:49152`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`198.51.100.20:31337`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`203.0.113.50:443`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`10.0.2.16:50211`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`198.51.100.20:31338`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`203.0.113.50:443`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`10.0.3.40:41000`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`198.51.100.20:31339`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`192.0.2.80:443`})})]})]})]}),`
`,t.jsx(n.h2,{id:`vpc-layout`,children:`VPC layout`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical VPC: public subnets for gateways and LBs, private subnets for apps and data
flowchart TB
  NET((Internet)) <--> IGW["Internet gateway"]
  subgraph VPC ["VPC 10.0.0.0/16"]
    subgraph PUB ["Public subnet 10.0.1.0/24"]
      ALB["Load balancer"]
      NAT["NAT gateway + Elastic IP"]
    end
    subgraph PRIV ["Private subnet 10.0.2.0/24"]
      APP["App instances"]
    end
    subgraph DATA ["Private subnet 10.0.3.0/24"]
      DB[("Database")]
    end
  end
  IGW <--> ALB
  IGW <--> NAT
  ALB --> APP
  APP --> DB
  APP -->|"0.0.0.0/0"| NAT
`})}),`
`,t.jsx(n.h3,{id:`route-tables`,children:`Route tables`}),`
`,t.jsxs(n.p,{children:[`A subnet is public or private `,t.jsx(n.strong,{children:`only because of its route table`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Route table`}),t.jsx(n.th,{children:`Destination`}),t.jsx(n.th,{children:`Target`}),t.jsx(n.th,{children:`Meaning`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Public`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`10.0.0.0/16`})}),t.jsx(n.td,{children:`local`}),t.jsx(n.td,{children:`Traffic inside the VPC stays inside`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Public`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`0.0.0.0/0`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`igw-...`})}),t.jsx(n.td,{children:`Everything else goes to the internet gateway`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Private`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`10.0.0.0/16`})}),t.jsx(n.td,{children:`local`}),t.jsx(n.td,{children:`Same`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Private`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`0.0.0.0/0`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`nat-...`})}),t.jsx(n.td,{children:`Outbound internet traffic goes via the NAT gateway`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Run `,t.jsx(n.strong,{children:`one NAT gateway per availability zone`}),` and point each private subnet at the one in its own zone; otherwise losing one AZ cuts outbound access everywhere and you pay cross-AZ data charges.`]}),`
`,t.jsx(n.h3,{id:`how-outbound-traffic-flows`,children:`How outbound traffic flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant I as Instance 10.0.2.15
  participant N as NAT gateway 10.0.1.20
  participant G as Internet gateway
  participant E as api.partner.com 203.0.113.50
  I->>N: src 10.0.2.15:49152
  Note over N: SNAT to 10.0.1.20:31337, store mapping
  N->>G: src 10.0.1.20:31337
  Note over G: 1:1 NAT to Elastic IP 198.51.100.20
  G->>E: src 198.51.100.20:31337
  E-->>G: dst 198.51.100.20:31337
  G-->>N: dst 10.0.1.20:31337
  N-->>I: dst 10.0.2.15:49152
`})}),`
`,t.jsx(c,{title:`Private instance calls an external API through NAT`,height:320,nodes:[{id:`ec2`,label:`App instance`,sub:`private 10.0.2.15`,x:10,y:50,kind:`service`},{id:`nat`,label:`NAT gateway`,sub:`10.0.1.20 · EIP 198.51.100.20`,x:37,y:50,kind:`lb`},{id:`igw`,label:`Internet gateway`,sub:`igw-0a1b`,x:63,y:50,kind:`edge`},{id:`api`,label:`api.partner.com`,sub:`203.0.113.50:443`,x:89,y:50,kind:`external`}],steps:[{from:`ec2`,to:`ec2`,label:`route 0.0.0.0/0 → nat-0c3d`,detail:`The destination is outside 10.0.0.0/16, so the private subnet’s route table sends the packet to the NAT gateway. The security group allows outbound 443.`},{from:`ec2`,to:`nat`,label:`SYN 10.0.2.15:49152 → 203.0.113.50:443`,detail:`The instance has no public IP. The packet leaves with its private source address.`},{from:`nat`,to:`nat`,label:`SNAT → 10.0.1.20:31337`,detail:`The NAT gateway rewrites the source to its own address and a free port, and records the mapping in its translation table.`},{from:`nat`,to:`igw`,label:`src 10.0.1.20:31337`,detail:`The public subnet’s route table sends 0.0.0.0/0 to the internet gateway.`},{from:`igw`,to:`api`,label:`src 198.51.100.20:31337`,detail:`The internet gateway does 1:1 NAT from the NAT gateway’s private IP to its Elastic IP. The API only ever sees 198.51.100.20.`},{from:`api`,to:`igw`,label:`SYN-ACK → 198.51.100.20:31337`,detail:`The partner replies to the public address. This is also the IP they would put on an allowlist.`},{from:`igw`,to:`nat`,label:`dst → 10.0.1.20:31337`,detail:`The internet gateway reverses its 1:1 mapping.`},{from:`nat`,to:`ec2`,label:`dst → 10.0.2.15:49152`,tone:`ok`,detail:`The table entry for port 31337 maps back to the instance. The connection is established and HTTPS proceeds over it.`},{from:`api`,to:`igw`,label:`new SYN → 198.51.100.20:22`,tone:`bad`,detail:`An unsolicited inbound connection reaches the IGW and is passed to the NAT gateway, which has no matching table entry and drops it, so private hosts cannot be reached from outside.`}]}),`
`,t.jsx(n.h2,{id:`security-groups-vs-network-acls`,children:`Security groups vs network ACLs`}),`
`,t.jsx(i,{items:[{title:`Security group`,tagline:`Firewall on each network interface`,points:[`Stateful: replies to allowed traffic are allowed automatically`,`Allow rules only; everything else is denied`,`Can reference other security groups (app SG may reach DB SG on 5432)`,`All rules are evaluated together`,`The main tool for day-to-day access control`]},{title:`Network ACL`,tagline:`Firewall on each subnet boundary`,points:[`Stateless: return traffic needs its own rule, including ephemeral ports 1024-65535`,`Allow and deny rules`,`Numbered rules, evaluated in order, first match wins`,`Works with CIDR ranges only`,`Useful for broad deny rules, such as blocking a bad IP range`]}]}),`
`,t.jsx(n.h2,{id:`connecting-vpcs`,children:`Connecting VPCs`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Peering is point to point and non-transitive; Transit Gateway is a hub
flowchart LR
  subgraph Peering ["VPC peering mesh"]
    A1[VPC A] <--> B1[VPC B]
    B1 <--> C1[VPC C]
    A1 <--> C1
  end
  subgraph Hub ["Transit Gateway hub"]
    TGW{{Transit Gateway}}
    A2[VPC A] <--> TGW
    B2[VPC B] <--> TGW
    C2[VPC C] <--> TGW
    ONP["On-prem via VPN / Direct Connect"] <--> TGW
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Option`}),t.jsx(n.th,{children:`What it does`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Limits`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`VPC peering`}),t.jsx(n.td,{children:`Direct private route between two VPCs`}),t.jsx(n.td,{children:`A few VPCs, low latency, no per-hour fee`}),t.jsx(n.td,{children:`Non-transitive, CIDRs must not overlap, N squared links`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transit Gateway`}),t.jsx(n.td,{children:`Regional router hub for many VPCs and VPNs`}),t.jsx(n.td,{children:`Tens to thousands of VPCs, central routing and inspection`}),t.jsx(n.td,{children:`Per-attachment and per-GB charges`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PrivateLink`}),t.jsx(n.td,{children:`Exposes one service as an endpoint (ENI) in consumer VPCs`}),t.jsx(n.td,{children:`SaaS and internal platform services, overlapping CIDRs`}),t.jsx(n.td,{children:`One direction, one service, not full network access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gateway endpoints`}),t.jsx(n.td,{children:`Private route to S3 or DynamoDB`}),t.jsx(n.td,{children:`Keeping storage traffic off the NAT gateway`}),t.jsx(n.td,{children:`AWS-specific, those two services`})]})]})]}),`
`,t.jsx(n.p,{children:`Equivalents: Azure VNet peering and Virtual WAN, Google Cloud VPC peering, Shared VPC and Private Service Connect.`}),`
`,t.jsx(n.h2,{id:`vpns`,children:`VPNs`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Site-to-site VPN`}),`: connects a whole office or data centre network to a VPC. Usually `,t.jsx(n.strong,{children:`IPsec`}),` with IKEv2 key exchange; AWS gives two tunnels per connection for redundancy, and routes are exchanged with BGP or set statically. For higher, steadier bandwidth use a private link such as `,t.jsx(n.strong,{children:`AWS Direct Connect`}),` or `,t.jsx(n.strong,{children:`Azure ExpressRoute`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client (remote access) VPN`}),`: connects individual laptops. Protocols: IPsec, OpenVPN (TLS-based) and `,t.jsx(n.strong,{children:`WireGuard`}),`, a small, modern protocol on UDP using Curve25519 and ChaCha20-Poly1305, built into the Linux kernel.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Split tunnelling`}),` sends only corporate ranges through the tunnel; full tunnelling sends everything, which is safer but heavier.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`zero-trust-network-access-ztna`,children:`Zero-trust network access (ZTNA)`}),`
`,t.jsxs(n.p,{children:[`A classic VPN puts the user `,t.jsx(n.strong,{children:`on the network`}),`: once connected, they can often reach far more than they need. `,t.jsx(n.strong,{children:`Zero trust`}),` removes the idea of a trusted inside: every request to every application is authenticated and authorised based on user identity, device health and context, through an identity-aware proxy.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% VPN grants network access; ZTNA grants per-application access
flowchart LR
  U1([Remote user]) --> VPN["VPN concentrator"] --> LAN["Whole private network"]
  U2([Remote user]) --> ZT{"Identity-aware proxy · checks user, device, policy"}
  ZT -->|allowed| APP1["App: wiki"]
  ZT -.->|denied| APP2["App: payroll DB"]
`})}),`
`,t.jsx(n.p,{children:`Products: Google BeyondCorp (now part of Chrome Enterprise), Cloudflare Access, Zscaler Private Access, Tailscale (WireGuard mesh with identity-based ACLs), AWS Verified Access.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-nat`,children:`Advantages and disadvantages of NAT`}),`
`,t.jsx(o,{pros:[`Many private hosts share few public IPv4 addresses`,`Private hosts are not directly reachable from the internet`,`Stable public egress IP that partners can allowlist`,`Lets you renumber internal networks freely`],cons:[`Breaks end-to-end connectivity; peer-to-peer needs STUN or TURN`,`Managed NAT gateways charge per hour and per GB processed`,`Port exhaustion when many connections go to one destination`,`Hides the real source, complicating logging and abuse tracking`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Plan `,t.jsx(n.strong,{children:`non-overlapping CIDRs`}),` across all VPCs, accounts and offices up front; overlap blocks peering and VPNs later.`]}),`
`,t.jsx(n.li,{children:`Put only load balancers, NAT gateways and bastions (or nothing) in public subnets; keep apps and data private.`}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`one NAT gateway per AZ`}),` and `,t.jsx(n.strong,{children:`gateway endpoints`}),` for S3 and DynamoDB so bulk storage traffic avoids NAT charges.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`security groups referencing security groups`}),` rather than IP ranges for app-to-app rules.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`Transit Gateway`}),` (or a hub VNet) once you pass a handful of VPCs.`]}),`
`,t.jsxs(n.li,{children:[`Replace SSH bastions with `,t.jsx(n.strong,{children:`SSM Session Manager`}),` or a zero-trust access proxy.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`VPC flow logs`}),` for troubleshooting and security analysis.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Three-tier web app on AWS`}),`: ALB in public subnets, app servers in private subnets with NAT for outbound calls, RDS in isolated subnets with no internet route at all.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payment partners`}),`: many payment providers and banks require a fixed set of source IPs, which is exactly what NAT gateway Elastic IPs provide.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enterprise landing zones`}),`: hundreds of accounts connected through a Transit Gateway, with a central inspection VPC and shared egress NAT.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google BeyondCorp`}),`: Google moved employees off the corporate VPN to per-application, identity-based access, which became the model for ZTNA products.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Public IPv4 costs money`}),`: since February 2024 AWS charges for every public IPv4 address, including those attached to running instances. This pushes teams to fewer public IPs, shared NAT and IPv6 (with `,t.jsx(n.strong,{children:`egress-only internet gateways`}),` for outbound-only IPv6).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IPv6 keeps growing`}),`: Google measures close to half of its users reaching it over IPv6, and clouds increasingly support IPv6-only subnets with DNS64/NAT64 for reaching IPv4 services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VPN appliances under attack`}),`: in 2024 critical, actively exploited flaws hit Ivanti Connect Secure (prompting a US CISA emergency directive), Palo Alto GlobalProtect and Fortinet devices, accelerating moves from VPN concentrators to ZTNA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service-level networking`}),`: AWS VPC Lattice and PrivateLink (which added cross-region connectivity in late 2024) connect services by name and policy across VPCs and accounts, instead of routing whole networks together.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`company office building`}),`. The VPC is the building, subnets are floors, the route table is the signage. The reception desk with the company's one phone number is NAT: employees make outbound calls that all show the main number, and the switchboard remembers who called whom so replies reach the right desk, but strangers cannot dial an internal extension directly. A VPN is a private tunnel from a branch office; zero trust is a badge reader on every single door instead of one at the entrance.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How does an instance in a private subnet reach the internet?`,children:t.jsxs(n.p,{children:[`Its subnet's route table sends `,t.jsx(n.code,{children:`0.0.0.0/0`}),` to a `,t.jsx(n.strong,{children:`NAT gateway`}),` in a public subnet. The NAT gateway rewrites the source IP and port to its own and records the mapping; the public subnet routes to the `,t.jsx(n.strong,{children:`internet gateway`}),`, which maps the NAT gateway's private IP to its `,t.jsx(n.strong,{children:`Elastic IP`}),`. Replies come back to the Elastic IP and are translated back to the instance. Inbound connections that the instance did not start are dropped.`]})}),`
`,t.jsx(s,{q:`What is the difference between a public and a private subnet?`,children:t.jsxs(n.p,{children:[`Only the route table. A `,t.jsx(n.strong,{children:`public`}),` subnet has a route to an `,t.jsx(n.strong,{children:`internet gateway`}),`, so instances with a public IP can be reached from and reach the internet. A `,t.jsx(n.strong,{children:`private`}),` subnet has no route to the internet gateway; outbound traffic, if allowed, goes through a NAT gateway, and nothing on the internet can initiate a connection in.`]})}),`
`,t.jsx(s,{q:`Security groups vs NACLs: what is the difference?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Security groups`}),` are stateful, attached to network interfaces, allow-only, and can reference other security groups. `,t.jsx(n.strong,{children:`NACLs`}),` are stateless, attached to subnets, support allow and deny, and evaluate numbered rules in order, so you must also allow return traffic on ephemeral ports. Use security groups as the primary control and NACLs for coarse subnet-wide denies.`]})}),`
`,t.jsx(s,{q:`When would you use VPC peering, Transit Gateway or PrivateLink?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Peering`}),` for a few VPCs that need full private connectivity: simple and cheap, but non-transitive and no overlapping CIDRs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transit Gateway`}),` for many VPCs plus VPN or Direct Connect: a hub with transitive routing, central inspection and route tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PrivateLink`}),` to expose `,t.jsx(n.strong,{children:`one service`}),` to other VPCs or customers without connecting networks: works with overlapping CIDRs, one direction only.`]}),`
`]})}),`
`,t.jsx(s,{q:`What is PAT, and what is NAT port exhaustion?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`PAT`}),` (port address translation) lets many private hosts share one public IP by giving each flow a unique source port on the public side. Each public IP has about 64,000 ports per destination IP and port, so a fleet making many simultaneous connections to the `,t.jsx(n.strong,{children:`same`}),` destination (one API, one database) can run out. Fixes: add more public IPs to the NAT gateway, reuse connections with keep-alive and pooling, or use private connectivity such as PrivateLink.`]})}),`
`,t.jsx(s,{q:`IPsec vs WireGuard: what are the differences?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`IPsec`}),` is the long-standing standard, supported by every router and cloud VPN, with IKE for key exchange and many configurable algorithms, which makes it powerful but complex. `,t.jsx(n.strong,{children:`WireGuard`}),` is much smaller, uses a fixed set of modern cryptography, runs over UDP, is fast and easy to audit, and roams well across network changes. Site-to-site cloud VPNs mostly use IPsec; many modern client VPNs and mesh tools (Tailscale) use WireGuard.`]})}),`
`,t.jsx(s,{q:`Why are companies replacing VPNs with zero-trust network access?`,children:t.jsxs(n.p,{children:[`A VPN grants `,t.jsx(n.strong,{children:`network-level`}),` access: once in, a compromised laptop can scan and reach many systems, and the VPN concentrator itself is an internet-facing target. `,t.jsx(n.strong,{children:`ZTNA`}),` grants `,t.jsx(n.strong,{children:`per-application`}),` access through an identity-aware proxy that checks user identity, device posture and policy on every request, with nothing exposed directly. It also removes the hairpin of routing all remote traffic through a central data centre.`]})}),`
`,t.jsx(s,{q:`How would you design the network for a three-tier app in one region?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`One VPC, for example `,t.jsx(n.code,{children:`10.0.0.0/16`}),`, spanning at least two AZs.`]}),`
`,t.jsx(n.li,{children:`Per AZ: a public subnet (ALB, NAT gateway), a private app subnet, and an isolated data subnet.`}),`
`,t.jsx(n.li,{children:`Route tables: public to the internet gateway, app subnets to their AZ's NAT gateway, data subnets local only.`}),`
`,t.jsx(n.li,{children:`Security groups: ALB accepts 443 from the internet; app accepts traffic only from the ALB's group; database accepts 5432 only from the app's group.`}),`
`,t.jsx(n.li,{children:`Gateway endpoints for S3, flow logs on, and admin access through Session Manager or ZTNA rather than open SSH.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Private by default, public by exception. In interviews explain CIDR and private ranges, how `,t.jsx(n.strong,{children:`route tables`}),` make subnets public or private, how `,t.jsx(n.strong,{children:`NAT`}),` rewrites source addresses and blocks unsolicited inbound traffic, `,t.jsx(n.strong,{children:`security groups vs NACLs`}),`, when to use `,t.jsx(n.strong,{children:`peering, Transit Gateway or PrivateLink`}),`, and why `,t.jsx(n.strong,{children:`zero trust`}),` is replacing the VPN.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};