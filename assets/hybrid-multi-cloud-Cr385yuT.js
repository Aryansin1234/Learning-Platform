import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Hybrid & Multi-cloud`,summary:`Run workloads across on-premises data centres and more than one public cloud, and understand what that buys you and what it costs.`,level:`Advanced`,tags:[`hybrid cloud`,`multi-cloud`,`disaster recovery`,`egress`,`data gravity`,`Anthos`,`Azure Arc`,`EKS Anywhere`,`interconnect`,`federation`],order:9};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Hybrid cloud`}),` combines on-premises infrastructure with public cloud; `,t.jsx(n.strong,{children:`multi-cloud`}),` uses two or more public cloud providers. Teams do it for `,t.jsx(n.strong,{children:`compliance, resilience, avoiding lock-in, best-of-breed services or because of acquisitions`}),`. The bill comes as `,t.jsx(n.strong,{children:`egress fees, duplicated tooling, harder networking and identity, and a lowest-common-denominator design`}),`. Most successful setups keep each workload mostly in one place and use a second environment for specific reasons, such as disaster recovery.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid cloud`}),`: on-premises data centres or edge sites plus one or more public clouds, connected and managed as one estate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-cloud`}),`: workloads spread over two or more public clouds (AWS, Azure, Google Cloud, Oracle, others), with or without on-premises.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polycloud / best of breed`}),`: each workload runs on the cloud that suits it best (analytics on BigQuery, identity on Entra ID, core apps on AWS), without trying to make any single app portable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Portable multi-cloud`}),`: the same application can run on several clouds, usually through Kubernetes and Terraform.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Hybrid connects on-prem to cloud; multi-cloud spans providers
flowchart LR
  subgraph ONP [On-premises data centre]
    MF["Mainframe, core banking"]
    K1[Kubernetes cluster]
  end
  subgraph AWS [AWS]
    EKS[EKS services]
    RDS[(Aurora)]
  end
  subgraph GCP [Google Cloud]
    BQ[(BigQuery analytics)]
    GKE[GKE standby]
  end
  ONP <-->|"Direct Connect (private)"| AWS
  AWS <-->|"cross-cloud interconnect or VPN"| GCP
  ONP <-->|"Cloud Interconnect"| GCP
  MGMT{{"Common layer: Terraform, Kubernetes, identity federation, observability"}} -.-> ONP & AWS & GCP
`})}),`
`,t.jsx(n.h2,{id:`why-organisations-do-it`,children:`Why organisations do it`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Motivation`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Is it a good reason?`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Compliance and data residency`})}),t.jsx(n.td,{children:`Patient data must stay in-country or on-premises`}),t.jsx(n.td,{children:`Often a hard requirement`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Resilience`})}),t.jsx(n.td,{children:`Survive a full provider outage, not only a region outage`}),t.jsx(n.td,{children:`Valid for critical systems, but expensive`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Avoiding lock-in / negotiating leverage`})}),t.jsx(n.td,{children:`Keep the option to move`}),t.jsx(n.td,{children:`Usually cheaper to accept some lock-in and keep an exit plan`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Best-of-breed services`})}),t.jsx(n.td,{children:`Google for data and AI, Azure for Microsoft workloads`}),t.jsx(n.td,{children:`Common and practical`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Mergers and acquisitions`})}),t.jsx(n.td,{children:`Acquired company runs on a different cloud`}),t.jsx(n.td,{children:`Very common; migration takes years`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Latency and edge`})}),t.jsx(n.td,{children:`Factories, stores, telco sites need local compute`}),t.jsx(n.td,{children:`Hybrid or edge is the only option`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Existing investment`})}),t.jsx(n.td,{children:`Data centre lease and hardware still paid for`}),t.jsx(n.td,{children:`Valid during a transition`})]})]})]}),`
`,t.jsx(n.h2,{id:`costs-and-challenges`,children:`Costs and challenges`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Egress fees`}),`: moving data out of a cloud is charged per GB, while ingress is usually free. Chatty cross-cloud calls or replicating large datasets get expensive fast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data gravity`}),`: large datasets attract the apps and services that use them. Moving compute away from data adds latency and egress, so the data usually decides where workloads live.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Duplicated skills and tooling`}),`: different IAM models, networking, consoles, quotas and failure modes; teams must learn each.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lowest common denominator`}),`: to stay portable you avoid managed services (DynamoDB, Spanner, Cosmos DB) and run more yourself, giving up the main benefit of cloud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Networking complexity`}),`: overlapping CIDRs, routing, DNS, firewall rules and private connectivity across providers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security and identity`}),`: more control planes to secure, policies to keep in sync, and audit logs to correlate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Testing DR`}),`: an untested standby in another cloud is usually broken when you need it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`patterns`,children:`Patterns`}),`
`,t.jsx(n.h3,{id:`active-passive-dr-across-clouds`,children:`Active-passive DR across clouds`}),`
`,t.jsxs(n.p,{children:[`The primary runs in one cloud; a smaller `,t.jsx(n.strong,{children:`warm standby`}),` runs in another with data replicated asynchronously. On failure, the standby is promoted and DNS sends users to it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Warm standby in a second cloud with DNS failover
flowchart LR
  U([Users]) --> DNS{{"DNS failover routing"}}
  DNS -->|"PRIMARY, healthy"| AWS["AWS: EKS + Aurora PostgreSQL"]
  DNS -.->|"SECONDARY, on failure"| GCP["GCP: GKE scaled down + PostgreSQL replica"]
  AWS -->|"async replication (CDC / logical)"| GCP
  HC[Health checks] --> AWS
  HC --> GCP
  HC --> DNS
`})}),`
`,t.jsx(n.h3,{id:`cloud-bursting`,children:`Cloud bursting`}),`
`,t.jsxs(n.p,{children:[`Steady load runs on-premises (or on one cloud); when demand exceeds capacity, extra work overflows to public cloud. Works best for `,t.jsx(n.strong,{children:`stateless batch or compute jobs`}),` (rendering, simulations, CI) where data can be shipped with the job. It is hard for interactive apps because of data gravity and latency.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Bursting: overflow to cloud when the local queue grows
flowchart LR
  JOBS[Job queue] --> SCHED{Local capacity free?}
  SCHED -->|yes| ONP[On-prem cluster]
  SCHED -->|no| CLOUD["Cloud spot instances"]
  CLOUD --> OUT[(Results to object storage)]
  ONP --> OUT
`})}),`
`,t.jsx(n.h3,{id:`other-patterns`,children:`Other patterns`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partitioned by workload (polycloud)`}),`: each app lives in one cloud; only integration traffic crosses. The most common and cheapest form.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data stays, compute moves`}),`: keep regulated data on-premises, run stateless front ends in cloud and call back over private links.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Active-active across clouds`}),`: both serve traffic with multi-writer data. Rare, because it needs conflict-free data design and doubles operational load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SaaS control plane, customer data plane`}),`: vendor runs management in its cloud, workloads run in the customer's cloud or data centre.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`tools`,children:`Tools`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`What it does`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Kubernetes`})}),t.jsx(n.td,{children:`Common runtime across clouds and on-premises; manifests and Helm charts carry over`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Google GKE Enterprise (formerly Anthos)`})}),t.jsx(n.td,{children:`Manage and configure GKE and attached clusters on other clouds and on-premises from one fleet`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Azure Arc`})}),t.jsx(n.td,{children:`Project servers, Kubernetes clusters and data services anywhere into Azure management, policy and RBAC`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`EKS Anywhere / EKS Hybrid Nodes / Outposts`})}),t.jsx(n.td,{children:`Run EKS clusters on your hardware, attach on-premises nodes to a cloud EKS control plane, or have AWS hardware in your data centre`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Azure Local / Google Distributed Cloud`})}),t.jsx(n.td,{children:`Provider-managed stacks on-premises or at the edge`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Terraform / OpenTofu / Pulumi`})}),t.jsx(n.td,{children:`One workflow for provisioning all clouds, though resources are still provider-specific`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Crossplane, Argo CD, Flux`})}),t.jsx(n.td,{children:`Kubernetes-native provisioning and GitOps across clusters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`HashiCorp Vault, Consul, Cilium Cluster Mesh`})}),t.jsx(n.td,{children:`Secrets, service discovery and networking across environments`})]})]})]}),`
`,t.jsx(n.h2,{id:`networking-and-identity`,children:`Networking and identity`}),`
`,t.jsx(n.h3,{id:`connectivity`,children:`Connectivity`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Site-to-site IPsec VPN`}),` over the internet: quick and cheap, limited bandwidth and variable latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedicated private links`}),`: AWS Direct Connect, Azure ExpressRoute, Google Cloud Interconnect, Oracle FastConnect. Higher bandwidth, predictable latency, usually lower egress rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud-to-cloud`}),`: Google Cross-Cloud Interconnect, Oracle and Azure interconnect, or a neutral exchange such as Equinix Fabric or Megaport where all clouds meet.`]}),`
`,t.jsxs(n.li,{children:[`Plan `,t.jsx(n.strong,{children:`non-overlapping IP ranges`}),` early, and design `,t.jsx(n.strong,{children:`DNS`}),` so names resolve across environments (conditional forwarding, Route 53 Resolver endpoints, Cloud DNS forwarding).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`identity-federation`,children:`Identity federation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`People`}),`: one identity provider (Entra ID, Okta, Google) with SAML or OIDC single sign-on into every cloud console and CLI, instead of separate users per cloud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workloads`}),`: avoid copying long-lived keys between clouds. Use `,t.jsx(n.strong,{children:`workload identity federation`}),`: a pod in GKE or an AWS role presents a signed OIDC token, which the other cloud exchanges for short-lived credentials (GCP Workload Identity Federation, AWS IAM OIDC providers, Azure federated credentials). `,t.jsx(n.strong,{children:`AWS IAM Roles Anywhere`}),` does the same with X.509 certificates for on-premises servers. `,t.jsx(n.strong,{children:`SPIFFE / SPIRE`}),` gives workloads a cloud-neutral identity.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failover-walkthrough`,children:`Failover walkthrough`}),`
`,t.jsx(n.p,{children:`A warm standby on Google Cloud takes over when the AWS primary stops responding. DNS failover is automatic; promoting the database is a deliberate, one-way step, which many teams gate behind a human decision to avoid split brain.`}),`
`,t.jsx(s,{title:`DR failover from AWS primary to GCP standby`,height:360,nodes:[{id:`user`,label:`Users`,sub:`web and mobile`,x:9,y:50,kind:`user`},{id:`hc`,label:`Health checkers`,sub:`many locations`,x:36,y:14,kind:`edge`},{id:`dns`,label:`DNS`,sub:`failover records, TTL 60`,x:36,y:62,kind:`edge`},{id:`aws`,label:`AWS primary`,sub:`EKS + Aurora, us-east-1`,x:80,y:22,kind:`service`},{id:`gcp`,label:`GCP standby`,sub:`GKE + PG replica`,x:80,y:80,kind:`service`}],steps:[{from:`aws`,to:`gcp`,label:`async replication (CDC)`,detail:`In normal operation, changes stream continuously from Aurora to a PostgreSQL replica on GCP. Replica lag defines how much data you could lose (RPO).`},{from:`hc`,to:`gcp`,label:`GET /health → 200`,tone:`ok`,detail:`The standby is checked too, so DNS never fails over to a site that is also down.`},{from:`hc`,to:`aws`,label:`GET /health → timeout (3x)`,tone:`bad`,detail:`Checks every 10 to 30 seconds from many locations. After the failure threshold is reached in most locations, the primary is marked unhealthy.`},{from:`hc`,to:`dns`,label:`primary record: Unhealthy`,tone:`warn`,detail:`The PRIMARY failover record stops being returned; DNS starts answering with the SECONDARY record.`},{from:`gcp`,to:`gcp`,label:`promote replica, scale GKE up`,tone:`warn`,detail:`A runbook, run from outside AWS, promotes the replica to read-write and scales the GKE deployments and node pools to full size.`},{from:`user`,to:`dns`,label:`A? api.example.com`,detail:`Once cached answers expire after the 60 second TTL, clients query again. Some clients cache longer than the TTL, which stretches recovery.`},{from:`dns`,to:`user`,label:`A 34.120.8.15 (SECONDARY)`,detail:`The answer now points at the Google Cloud load balancer.`},{from:`user`,to:`gcp`,label:`HTTPS GET /orders`,detail:`Requests reach the standby. The TLS certificate for api.example.com must already be deployed there.`},{from:`gcp`,to:`user`,label:`200 OK`,tone:`ok`,detail:`Service is restored. Recovery time (RTO) is health-check detection plus TTL plus promotion and scale-up time.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Failover timeline: detection, DNS switch, promotion
sequenceDiagram
  autonumber
  participant HC as Health checks
  participant D as DNS
  participant A as AWS primary
  participant G as GCP standby
  participant U as Users
  A->>G: continuous async replication
  HC->>A: probe fails 3 times
  HC->>D: mark PRIMARY unhealthy
  Note over G: promote replica, scale up
  U->>D: resolve after TTL expiry
  D-->>U: SECONDARY address
  U->>G: requests served from GCP
  Note over A,G: Later: rebuild AWS as replica, fail back in a planned window
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Meets residency and regulatory rules that one cloud cannot`,`Survives a full provider outage when DR is built and tested`,`Use the best service from each provider`,`Negotiating leverage and a credible exit plan`,`Keeps existing on-premises investment useful during migration`],cons:[`Egress fees and duplicated infrastructure cost`,`More skills, tooling, security policies and audit surfaces`,`Pushes designs towards self-managed, lowest-common-denominator services`,`Complex networking, DNS and identity across providers`,`DR across clouds is hard to keep tested and in sync`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Start from a `,t.jsx(n.strong,{children:`specific requirement`}),` (regulation, DR target, acquisition), not from 'avoid lock-in' in general.`]}),`
`,t.jsxs(n.li,{children:[`Keep each workload `,t.jsx(n.strong,{children:`primarily in one place`}),`; minimise chatty cross-cloud calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Put data first`}),`: decide where data lives, then place compute next to it.`]}),`
`,t.jsxs(n.li,{children:[`Standardise the `,t.jsx(n.strong,{children:`common layer`}),`: Terraform or OpenTofu, Kubernetes, GitOps, OpenTelemetry, a single identity provider, central logging and policy.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`private interconnects`}),` for steady traffic and model `,t.jsx(n.strong,{children:`egress costs`}),` before designing.`]}),`
`,t.jsxs(n.li,{children:[`For DR, define `,t.jsx(n.strong,{children:`RTO and RPO`}),`, automate failover runbooks, keep DNS and the runbook tooling independent of the primary cloud, and `,t.jsx(n.strong,{children:`run game days`}),` regularly.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banks and insurers`}),` keep core ledgers on-premises or in a private cloud, and run digital channels and analytics in public cloud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retail and manufacturing`}),` run edge clusters in stores and factories (EKS Anywhere, Azure Local, Google Distributed Cloud) that sync with a central cloud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enterprises after acquisitions`}),` commonly end up on AWS and Azure at once and manage both with Terraform and Azure Arc or GKE Enterprise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Oracle Database@Azure, @Google Cloud and @AWS`}),` run Oracle Exadata inside other providers' data centres, a sign of providers cooperating on multi-cloud.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Egress fee waivers for leaving`}),`: Google Cloud (January 2024), then AWS and Microsoft Azure (March 2024) waived data transfer charges for customers moving data out to another provider, under regulatory pressure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`EU Data Act`}),`: in force from September 2025, it requires providers to make switching easier and to phase out switching charges entirely by January 2027.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provider-built cross-cloud links`}),`: Google Cross-Cloud Interconnect connects directly to AWS, Azure and Oracle, and in late 2025 AWS and Google announced a jointly engineered private interconnect between their clouds (in preview).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid Kubernetes from the providers`}),`: Amazon EKS Hybrid Nodes (late 2024) attach on-premises servers to a cloud-managed EKS control plane; Azure Stack HCI was renamed `,t.jsx(n.strong,{children:`Azure Local`}),` (late 2024).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sovereign cloud offerings`}),` (AWS European Sovereign Cloud, Microsoft and Google sovereign options) are a new driver for hybrid designs in Europe.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Multi-region (one cloud)`}),t.jsx(n.th,{children:`Multi-cloud`}),t.jsx(n.th,{children:`Hybrid`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Protects against`}),t.jsx(n.td,{children:`Region failure`}),t.jsx(n.td,{children:`Provider-wide failure, lock-in`}),t.jsx(n.td,{children:`Depends on design; mainly compliance and locality`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Same APIs and tools`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Managed services usable`}),t.jsx(n.td,{children:`All of them`}),t.jsx(n.td,{children:`Only provider-specific per side`}),t.jsx(n.td,{children:`Limited on-premises`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Complexity`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`High`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical use`}),t.jsx(n.td,{children:`Default for high availability`}),t.jsx(n.td,{children:`DR, best-of-breed, M&A`}),t.jsx(n.td,{children:`Regulated data, edge, legacy`})]})]})]}),`
`,t.jsx(n.p,{children:`Multi-region in one cloud covers the vast majority of availability needs at much lower complexity than multi-cloud.`}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Multi-cloud is like a company with `,t.jsx(n.strong,{children:`offices in buildings owned by different landlords`}),`. If one landlord shuts the building, you can move staff to another, but only if desks, keys and phone lines are already set up there. Every move of boxes between buildings costs a courier fee (egress), and each landlord has different rules. Hybrid is keeping your `,t.jsx(n.strong,{children:`own head office`}),` while renting extra floors when you need them.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`What is the difference between hybrid cloud and multi-cloud?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Hybrid`}),` combines private infrastructure (on-premises data centres, edge sites) with public cloud. `,t.jsx(n.strong,{children:`Multi-cloud`}),` uses two or more public cloud providers. They often overlap: an enterprise can be hybrid and multi-cloud at the same time. The design questions are similar: connectivity, identity, consistent tooling and where data lives.`]})}),`
`,t.jsx(o,{q:`A CTO wants multi-cloud to avoid lock-in. How do you respond?`,children:t.jsxs(n.p,{children:[`Ask what risk they want to reduce. Full portability means avoiding managed services, building on Kubernetes and self-run databases, duplicating skills, and paying egress, which often costs more than the lock-in it prevents. Alternatives: stay in one cloud with `,t.jsx(n.strong,{children:`multi-region`}),` HA, keep an `,t.jsx(n.strong,{children:`exit plan`}),` (IaC, containerised apps, data export tested), use open interfaces where cheap (Kubernetes, PostgreSQL, OpenTelemetry), and use a second cloud only for specific workloads or DR where the business case is clear.`]})}),`
`,t.jsx(o,{q:`How would you design DR from AWS to GCP?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.strong,{children:`RTO and RPO`}),` targets with the business.`]}),`
`,t.jsx(n.li,{children:`Replicate data asynchronously (database CDC or logical replication, object storage sync), monitoring lag.`}),`
`,t.jsxs(n.li,{children:[`Keep a `,t.jsx(n.strong,{children:`warm standby`}),` on GCP: same container images, infra in Terraform, small node pools ready to scale.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`DNS failover`}),` with health checks on both sites, short TTLs, certificates already deployed. Prefer DNS and runbook tooling that do not depend on the primary cloud.`]}),`
`,t.jsx(n.li,{children:`Automate promotion, but guard it against split brain (fence the old primary, often with a human approval).`}),`
`,t.jsxs(n.li,{children:[`Test with regular failover drills and plan the `,t.jsx(n.strong,{children:`failback`}),` path.`]}),`
`]})}),`
`,t.jsx(o,{q:`What is data gravity and why does it matter in multi-cloud designs?`,children:t.jsx(n.p,{children:`Data gravity means large datasets attract the applications and services that use them, because moving data is slow and expensive (egress, bandwidth, latency, compliance). In multi-cloud, it means you should place compute next to data and avoid architectures where one cloud constantly queries data in another. It also makes migrations and DR harder: the larger the data, the earlier and more continuously it must be replicated.`})}),`
`,t.jsx(o,{q:`How do workloads in one cloud authenticate to another without static keys?`,children:t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`workload identity federation`}),`. The source workload gets a signed identity token from its own platform (a Kubernetes service account token, an AWS role session, an OIDC token from GitHub Actions). The target cloud is configured to trust that issuer and exchanges the token for `,t.jsx(n.strong,{children:`short-lived credentials`}),` scoped to a role. GCP Workload Identity Federation, AWS IAM OIDC identity providers and Azure federated credentials all support this; `,t.jsx(n.strong,{children:`IAM Roles Anywhere`}),` does it with X.509 certificates for servers outside AWS.`]})}),`
`,t.jsxs(o,{q:`What networking options connect on-premises to cloud and clouds to each other?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IPsec VPN`}),` over the internet: fast to set up, cheap, but limited throughput and variable latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedicated interconnects`}),`: Direct Connect, ExpressRoute, Cloud Interconnect, FastConnect, for steady high-bandwidth private traffic and often lower transfer rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud-to-cloud`}),`: Google Cross-Cloud Interconnect, provider partnerships, or exchanges like Equinix Fabric and Megaport.`]}),`
`]}),t.jsx(n.p,{children:`Plan non-overlapping CIDRs, redundant links in separate locations, and cross-environment DNS resolution.`})]}),`
`,t.jsx(o,{q:`When does cloud bursting work and when does it not?`,children:t.jsxs(n.p,{children:[`It works for `,t.jsx(n.strong,{children:`stateless, batch or compute-heavy`}),` jobs whose inputs are small or already available in the cloud: rendering, simulations, CI builds, scientific workloads. It fails for `,t.jsx(n.strong,{children:`interactive, data-heavy`}),` applications: latency between sites, egress for data access and keeping state consistent make overflow impractical. You also need the same images, security policies and network access ready in the cloud before the burst.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Hybrid and multi-cloud are `,t.jsx(n.strong,{children:`tools for specific needs`}),` (compliance, DR, acquisitions, best-of-breed), not defaults. In interviews, name the motivation, then cover data gravity and egress, connectivity, identity federation, a common tooling layer, and a tested DR plan with RTO and RPO.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};