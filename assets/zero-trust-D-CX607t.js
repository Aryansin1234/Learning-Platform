import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Zero Trust Architecture`,summary:`Never trust the network, always verify: every request is checked against user identity, device health and policy, wherever it comes from.`,level:`Intermediate`,tags:[`zero trust`,`NIST 800-207`,`BeyondCorp`,`ZTNA`,`identity-aware proxy`,`microsegmentation`,`SPIFFE`,`SPIRE`],order:4};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Zero trust drops the idea that anything inside the corporate network is safe. Every request, from a person or a service, is `,t.jsx(n.strong,{children:`authenticated, authorized and encrypted`}),` based on `,t.jsx(n.strong,{children:`identity, device posture and context`}),`, at the moment of access, and checked again over time. Access goes to `,t.jsx(n.strong,{children:`specific applications`}),`, not to whole networks.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Zero trust`}),` is a security model built on the principle `,t.jsx(n.strong,{children:`never trust, always verify`}),`. Network location (office LAN, VPN, VPC) grants no implicit trust. `,t.jsx(n.strong,{children:`NIST SP 800-207`}),` (2020) defines a `,t.jsx(n.strong,{children:`zero trust architecture (ZTA)`}),` as an enterprise plan that uses these ideas for components, workflows and access policies.`]}),`
`,t.jsx(n.p,{children:`Core tenets, in plain words:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`All data sources and services are `,t.jsx(n.strong,{children:`resources`}),`; the network is assumed hostile.`]}),`
`,t.jsxs(n.li,{children:[`Every connection is `,t.jsx(n.strong,{children:`secured`}),` (encrypted and authenticated) regardless of location.`]}),`
`,t.jsxs(n.li,{children:[`Access is granted `,t.jsx(n.strong,{children:`per session`}),` and `,t.jsx(n.strong,{children:`per resource`}),`, with `,t.jsx(n.strong,{children:`least privilege`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Decisions use `,t.jsx(n.strong,{children:`dynamic policy`}),`: who the user is, which device, its health, location, time and behaviour.`]}),`
`,t.jsxs(n.li,{children:[`The organisation `,t.jsx(n.strong,{children:`monitors`}),` asset health and `,t.jsx(n.strong,{children:`continuously re-evaluates`}),` trust.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.p,{children:[`The old `,t.jsx(n.strong,{children:`castle and moat`}),` model puts a firewall around the network and trusts everything inside. It fails because:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Attackers who get in move sideways`}),` freely (lateral movement), as in most ransomware cases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Work is not inside the castle`}),`: remote staff, SaaS apps, multiple clouds and contractors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VPNs`}),` give whole-network access to anyone with valid credentials, and VPN appliances themselves have been a frequent entry point.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Perimeter model vs zero trust model
flowchart LR
  subgraph Old ["Perimeter model"]
    V([Remote user]) -->|"VPN login once"| FW{{"Firewall / VPN"}}
    FW --> NET["Flat internal network"]
    NET --> A1[HR app]
    NET --> A2[Database]
    NET --> A3[Wiki]
  end
  subgraph New ["Zero trust model"]
    U([User + device]) --> PEP{{"Policy enforcement point"}}
    PEP -->|"allowed: wiki only"| B3[Wiki]
    PEP -.->|"denied"| B1[HR app]
  end
`})}),`
`,t.jsx(n.h2,{id:`nist-sp-800-207-components`,children:`NIST SP 800-207 components`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Control plane decides, data plane enforces
flowchart TB
  subgraph CP ["Control plane"]
    PE["Policy engine (PE) · makes the decision"]
    PA["Policy administrator (PA) · executes it"]
    PE <--> PA
  end
  S(["Subject · user or service on a device"]) --> PEP{{"Policy enforcement point (PEP)"}}
  PEP --> R[(Enterprise resource)]
  PA <-->|"open or close session"| PEP
  IDM["Identity provider"] --> PE
  CDM["Device inventory / MDM / EDR"] --> PE
  TI["Threat intelligence"] --> PE
  LOG["Activity logs / SIEM"] --> PE
  POL["Access policies"] --> PE
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Component`}),t.jsx(n.th,{children:`Role`}),t.jsx(n.th,{children:`Real examples`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Policy engine (PE)`}),t.jsx(n.td,{children:`Decides allow or deny using policy plus signals`}),t.jsx(n.td,{children:`Google Access Context Manager, Okta policies, OPA`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Policy administrator (PA)`}),t.jsx(n.td,{children:`Turns decisions into session setup or teardown, issues tokens`}),t.jsx(n.td,{children:`IAP control plane, Zscaler cloud, Cloudflare Access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Policy enforcement point (PEP)`}),t.jsx(n.td,{children:`Sits in the path and allows, blocks or ends connections`}),t.jsx(n.td,{children:`Identity-aware proxy, ZTNA connector, Envoy sidecar`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Signals`}),t.jsx(n.td,{children:`Feed the decision`}),t.jsx(n.td,{children:`IdP, MDM (Intune, Jamf), EDR (CrowdStrike), SIEM`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The PE and PA together form the `,t.jsx(n.strong,{children:`policy decision point (PDP)`}),`.`]}),`
`,t.jsx(n.h2,{id:`how-it-works-identity-aware-access`,children:`How it works: identity-aware access`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`BeyondCorp`}),` is Google's zero trust implementation, described in papers from 2014. Employees reach internal apps from any network through an `,t.jsx(n.strong,{children:`access proxy`}),`. There is no privileged corporate network, and the decision depends on the user, the device inventory record and its state.`]}),`
`,t.jsx(c,{title:`Employee opens an internal app through an identity-aware proxy`,height:360,nodes:[{id:`laptop`,label:`Laptop browser`,sub:`Asha, home Wi-Fi`,x:9,y:50,kind:`client`},{id:`iap`,label:`Identity-aware proxy`,sub:`PEP`,x:36,y:50,kind:`edge`},{id:`idp`,label:`Okta`,sub:`IdP · SSO`,x:36,y:14,kind:`external`},{id:`posture`,label:`Device posture`,sub:`MDM / EDR`,x:36,y:86,kind:`external`},{id:`pe`,label:`Policy engine`,sub:`PDP`,x:66,y:16,kind:`service`},{id:`app`,label:`Internal wiki`,sub:`no public IP`,x:88,y:62,kind:`service`}],steps:[{from:`laptop`,to:`iap`,label:`GET https://wiki.corp.example`,detail:`No VPN. The wiki hostname resolves to the proxy. The wiki itself only accepts connections from the proxy or its connector.`},{from:`iap`,to:`laptop`,label:`302 to IdP (no session)`,tone:`warn`,detail:`There is no valid session cookie, so the proxy sends the browser to the identity provider using OIDC or SAML.`},{from:`laptop`,to:`idp`,label:`SSO login + passkey (WebAuthn)`,detail:`Asha signs in with a phishing-resistant passkey. The IdP records strength of authentication, not just success.`},{from:`idp`,to:`iap`,label:`id_token: asha, groups=eng`,tone:`ok`,detail:`Via the browser redirect and code exchange, the proxy gets a signed token with her identity, groups and how she authenticated.`},{from:`iap`,to:`posture`,label:`lookup device cert CN=LT-4471`,detail:`The device presents a client certificate or agent token. The proxy asks the inventory and EDR what they know about this laptop.`},{from:`posture`,to:`iap`,label:`managed, disk encrypted, OS current`,tone:`ok`,detail:`The laptop is company-managed, has disk encryption, a recent OS patch level and no active EDR alerts.`},{from:`iap`,to:`pe`,label:`decide(user, groups, device, app)`,detail:`The proxy sends all signals to the policy engine, along with context such as location and risk score.`},{from:`pe`,to:`iap`,label:`ALLOW, re-evaluate in 15 min`,tone:`ok`,detail:`Policy: engineering group on a compliant device may use the wiki. The decision is short-lived and will be re-checked.`},{from:`iap`,to:`app`,label:`GET / + signed identity JWT`,detail:`The proxy forwards the request with a signed header asserting the user. The wiki verifies it rather than trusting the source IP.`},{from:`app`,to:`iap`,label:`200 OK`,tone:`ok`,detail:`The page returns through the proxy. If her EDR raises an alert later, the next evaluation revokes the session.`}]}),`
`,t.jsx(n.h2,{id:`key-building-blocks`,children:`Key building blocks`}),`
`,t.jsx(n.h3,{id:`strong-identity`,children:`Strong identity`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single sign-on`}),` through one IdP (Okta, Entra ID, Google) with `,t.jsx(n.strong,{children:`phishing-resistant MFA`}),` (passkeys, FIDO2 keys).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short sessions`}),` and step-up authentication for sensitive actions.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`device-posture`,children:`Device posture`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Is the device `,t.jsx(n.strong,{children:`managed`}),` and known in inventory? Is the disk encrypted, the OS patched, the EDR running?`]}),`
`,t.jsxs(n.li,{children:[`Usually proven with a `,t.jsx(n.strong,{children:`device certificate`}),` or an endpoint agent. Unmanaged devices may get limited, browser-only access.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`microsegmentation`,children:`Microsegmentation`}),`
`,t.jsxs(n.p,{children:[`Inside data centres and clouds, divide workloads into small zones with `,t.jsx(n.strong,{children:`default-deny`}),` rules, so a compromised service can only reach what it truly needs.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network level`}),`: security groups, Kubernetes NetworkPolicies, Cilium, Illumio.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Identity level`}),`: service mesh authorization (Istio `,t.jsx(n.code,{children:`AuthorizationPolicy`}),`) based on workload identity, not IPs.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`workload-identity-with-spiffe-and-spire`,children:`Workload identity with SPIFFE and SPIRE`}),`
`,t.jsxs(n.p,{children:[`Services need identity too. `,t.jsx(n.strong,{children:`SPIFFE`}),` is a standard for workload identity: each workload gets an ID like `,t.jsx(n.code,{children:`spiffe://prod.example.com/ns/payments/sa/api`}),` and a short-lived `,t.jsx(n.strong,{children:`SVID`}),`, as an X.509 certificate (for mTLS) or a JWT. `,t.jsx(n.strong,{children:`SPIRE`}),` is the reference implementation: it `,t.jsx(n.strong,{children:`attests`}),` a workload (which node, which Kubernetes service account, which binary) and then issues and rotates its SVID automatically. Both are CNCF graduated projects.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant W as Workload (payments pod)
  participant AG as SPIRE agent (on node)
  participant SV as SPIRE server
  AG->>SV: Node attestation (cloud instance identity or k8s PSAT)
  SV-->>AG: Node SVID + registration entries
  W->>AG: Workload API call (Unix socket)
  Note over AG: Attest workload via kernel (pid, k8s namespace, service account)
  AG-->>W: X.509 SVID spiffe://prod/ns/payments/sa/api (TTL 1h)
  Note over W: Use SVID for mTLS, agent rotates it before expiry
`})}),`
`,t.jsx(n.h3,{id:`continuous-verification`,children:`Continuous verification`}),`
`,t.jsx(n.p,{children:`Trust is not decided once at login. Sessions are re-evaluated when signals change: a new location, a device falling out of compliance, an EDR alert, impossible travel. Shared Signals frameworks (CAEP) let IdPs and apps tell each other to revoke sessions in near real time.`}),`
`,t.jsx(n.h2,{id:`ztna-vs-vpn`,children:`ZTNA vs VPN`}),`
`,t.jsx(i,{items:[{title:`Traditional VPN`,tagline:`Connect to the network, then roam`,points:[`One login, then broad network access`,`Trust based on being on the network`,`VPN gateway is exposed to the internet`,`Hard to apply per-app policy and device checks`,`Hairpins traffic through a central concentrator`]},{title:`ZTNA`,tagline:`Connect to one app, after every check`,points:[`Access per application, never the whole network`,`Decision uses identity, device posture and context`,`Apps are hidden: outbound-only connectors, no inbound ports`,`Continuous re-evaluation of the session`,`Examples: Zscaler Private Access, Cloudflare Access, Google IAP, Tailscale`]}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Limits lateral movement: a stolen login or a compromised pod reaches little`,`Works the same for office, home, cloud and SaaS`,`Fine-grained, auditable access per user, device and app`,`Hides internal apps from the internet behind a proxy`,`Strong fit for compliance and for contractors with limited access`],cons:[`A journey, not a product: inventory, identity and policy work take years`,`Legacy apps and non-HTTP protocols are hard to put behind a proxy`,`IdP and policy engine become critical dependencies`,`Poorly tuned policies frustrate users or block work`,`Vendor marketing blurs what is real zero trust`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Start with an `,t.jsx(n.strong,{children:`inventory`}),` of users, devices, applications and data flows. You cannot protect what you cannot list.`]}),`
`,t.jsxs(n.li,{children:[`Centralise `,t.jsx(n.strong,{children:`identity`}),` with phishing-resistant MFA, then put the most sensitive apps behind an `,t.jsx(n.strong,{children:`identity-aware proxy`}),` first.`]}),`
`,t.jsxs(n.li,{children:[`Add `,t.jsx(n.strong,{children:`device posture`}),` checks and differentiate managed and unmanaged devices.`]}),`
`,t.jsx(n.li,{children:`Replace broad VPN access app by app; keep the VPN for the long tail until it is empty.`}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`workload identity and mTLS`}),` (SPIFFE, mesh) for service-to-service traffic, with default-deny authorization.`]}),`
`,t.jsx(n.li,{children:`Log every decision and feed it back into detection.`}),`
`,t.jsx(n.li,{children:`Follow a maturity model (CISA Zero Trust Maturity Model) to plan stages.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google BeyondCorp`}),`: employees work from any network without a VPN; access depends on user and device state. Offered commercially as BeyondCorp Enterprise (now Chrome Enterprise Premium) and IAP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloudflare`}),` replaced its internal VPN with Cloudflare Access and hardware security keys; this helped it resist a 2022 phishing campaign that compromised other companies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`US federal government`}),`: OMB memo M-22-09 (2022) required agencies to move toward zero trust, including phishing-resistant MFA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes platforms`}),` use Istio or Linkerd mTLS with SPIFFE identities and authorization policies between services.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VPN appliances under attack`}),`: in 2024 and 2025 critical flaws in widely used VPN and edge gateways (for example Ivanti Connect Secure and Palo Alto GlobalProtect in 2024) were mass-exploited, pushing many organisations to accelerate ZTNA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`NIST practice guide`}),`: NIST's National Cybersecurity Center of Excellence published SP 1800-35 in 2025, showing many example zero trust builds from commercial vendors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SSE and SASE convergence`}),`: ZTNA, secure web gateway and CASB are increasingly sold as one Security Service Edge platform, often bundled with SD-WAN as SASE.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Passkeys`}),` and phishing-resistant MFA are now standard requirements in zero trust programmes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-human and AI agent identities`}),`: extending zero trust to workloads and AI agents (short-lived, scoped credentials, workload identity) is a growing focus.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Perimeter security`}),t.jsx(n.th,{children:`Zero trust`}),t.jsx(n.th,{children:`Microsegmentation`}),t.jsx(n.th,{children:`Service mesh`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trust basis`}),t.jsx(n.td,{children:`Network location`}),t.jsx(n.td,{children:`Identity + device + context`}),t.jsx(n.td,{children:`Workload labels and rules`}),t.jsx(n.td,{children:`Workload identity (mTLS)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scope`}),t.jsx(n.td,{children:`Whole network`}),t.jsx(n.td,{children:`Users and workloads`}),t.jsx(n.td,{children:`East-west traffic`}),t.jsx(n.td,{children:`Service-to-service calls`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Granularity`}),t.jsx(n.td,{children:`Coarse`}),t.jsx(n.td,{children:`Per request or session`}),t.jsx(n.td,{children:`Per workload group`}),t.jsx(n.td,{children:`Per service and route`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Relationship`}),t.jsx(n.td,{children:`What zero trust replaces`}),t.jsx(n.td,{children:`The overall model`}),t.jsx(n.td,{children:`One technique within it`}),t.jsx(n.td,{children:`One way to implement it for services`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`The perimeter model is an `,t.jsx(n.strong,{children:`office building with one guard at the front door`}),`: once your badge works at the entrance, you can walk into any room. Zero trust is a `,t.jsx(n.strong,{children:`building where every door has a badge reader`}),` that checks who you are, whether your badge is current, whether you are allowed in this room right now, and logs it. Lose your badge and it stops working everywhere within minutes.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What does never trust, always verify mean in practice?`,children:t.jsxs(n.p,{children:[`No request is trusted because of where it comes from. Each access to each resource is `,t.jsx(n.strong,{children:`authenticated`}),` (who is the user or workload), `,t.jsx(n.strong,{children:`authorized`}),` against policy (is this allowed now), checked for `,t.jsx(n.strong,{children:`device posture`}),` and context, and `,t.jsx(n.strong,{children:`encrypted`}),`. Sessions are short and re-evaluated, privileges are minimal, and everything is logged. Being on the corporate LAN or VPN gives no extra rights.`]})}),`
`,t.jsxs(s,{q:`Explain the NIST SP 800-207 components.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy engine (PE)`}),`: makes the allow or deny decision using policy and signals (identity, device, threat intel, logs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy administrator (PA)`}),`: acts on the decision, setting up or tearing down the session and issuing credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy enforcement point (PEP)`}),`: sits in the data path between subject and resource and enforces the decision.`]}),`
`]}),t.jsxs(n.p,{children:[`PE and PA together are the `,t.jsx(n.strong,{children:`policy decision point`}),`. Example: Okta plus an access policy service as PE/PA, an identity-aware proxy as the PEP.`]})]}),`
`,t.jsx(s,{q:`How does ZTNA differ from a VPN?`,children:t.jsxs(n.p,{children:[`A VPN authenticates once and places the user `,t.jsx(n.strong,{children:`on the network`}),`, so they can reach anything routable; the gateway is exposed to the internet. `,t.jsx(n.strong,{children:`ZTNA`}),` brokers access to `,t.jsx(n.strong,{children:`individual applications`}),`, using identity, device posture and context for each one, hides applications behind outbound-only connectors, and keeps re-checking the session. The blast radius of stolen credentials is one app, not the whole network.`]})}),`
`,t.jsx(s,{q:`What is an identity-aware proxy and how does it work?`,children:t.jsxs(n.p,{children:[`A reverse proxy in front of internal apps that requires an authenticated identity before forwarding. It redirects unauthenticated users to the IdP (OIDC or SAML), checks device posture, asks the policy engine for a decision, and forwards allowed requests with a `,t.jsx(n.strong,{children:`signed identity header`}),` (for example a JWT the app can verify). The app itself is not reachable directly. Google IAP, Cloudflare Access and Pomerium are examples.`]})}),`
`,t.jsx(s,{q:`How do you apply zero trust to service-to-service traffic?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Give every workload a `,t.jsx(n.strong,{children:`cryptographic identity`}),` (SPIFFE IDs via SPIRE or a mesh CA), not an IP-based one.`]}),`
`,t.jsxs(n.li,{children:[`Enforce `,t.jsx(n.strong,{children:`mTLS`}),` on every connection.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`default-deny authorization`}),` policies: payments accepts calls only from orders on `,t.jsx(n.code,{children:`POST /charge`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Add `,t.jsx(n.strong,{children:`network microsegmentation`}),` as a second layer.`]}),`
`,t.jsx(n.li,{children:`Use short-lived credentials and log all decisions.`}),`
`]})}),`
`,t.jsx(s,{q:`What are SPIFFE and SPIRE?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`SPIFFE`}),` is an open standard for workload identity: a URI-style ID (`,t.jsx(n.code,{children:`spiffe://trust-domain/path`}),`) and a verifiable document called an `,t.jsx(n.strong,{children:`SVID`}),`, either an X.509 certificate or a JWT, delivered through a local Workload API. `,t.jsx(n.strong,{children:`SPIRE`}),` implements it: agents on each node attest the node and the workload (Kubernetes service account, process attributes), then the server issues short-lived SVIDs and rotates them automatically. It solves secret zero for services and works across clusters and clouds.`]})}),`
`,t.jsx(s,{q:`How would you migrate a company from a VPN to zero trust?`,children:t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Inventory apps, users and devices; consolidate identity in one IdP with strong MFA.`}),`
`,t.jsx(n.li,{children:`Deploy device management and posture signals.`}),`
`,t.jsx(n.li,{children:`Put web apps behind an identity-aware proxy, starting with high-value ones; measure and tune policies.`}),`
`,t.jsx(n.li,{children:`Add ZTNA connectors for non-web protocols (SSH, RDP, databases).`}),`
`,t.jsx(n.li,{children:`Microsegment the data centre and adopt mTLS between services.`}),`
`,t.jsx(n.li,{children:`Shrink VPN access group by group and finally retire it. Communicate and keep break-glass paths.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Zero trust means `,t.jsx(n.strong,{children:`identity and context, not network location, decide access`}),`, for every request and continuously. Know the NIST trio (policy engine, policy administrator, enforcement point), how an identity-aware proxy works, why ZTNA beats VPN, and how SPIFFE and mTLS extend the model to services.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};