import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Multi-region Architectures`,summary:`Run in more than one region so a whole-region outage becomes a failover, and decide how much data and time you can afford to lose.`,level:`Advanced`,tags:[`active-active`,`active-passive`,`RPO`,`RTO`,`failover`,`global tables`,`Spanner`,`CockroachDB`,`anycast`,`cells`],order:11};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A multi-region architecture runs your system in two or more cloud regions so a whole region can fail without taking you down. The two big choices are `,t.jsx(n.strong,{children:`how many regions take traffic`}),` (active-passive vs active-active) and `,t.jsx(n.strong,{children:`how data gets between regions`}),` (async replication with some data loss, or synchronous consensus with higher write latency). Everything else, from routing to conflict resolution, follows from those two.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`region`}),` is a separate geographic area (for example `,t.jsx(n.code,{children:`us-east-1`}),`, `,t.jsx(n.code,{children:`eu-west-1`}),`) made of several `,t.jsx(n.strong,{children:`availability zones`}),` (AZs), which are separate data centres a few kilometres apart. Multi-AZ protects you from a data centre failure. `,t.jsx(n.strong,{children:`Multi-region`}),` protects you from a whole region failing, from a bad regional deploy, and also brings data closer to users far away.`]}),`
`,t.jsx(n.p,{children:`Two numbers define what you are buying:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RPO (recovery point objective)`}),`: how much recent data you can lose. "RPO 5 seconds" means up to 5 seconds of writes may vanish.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RTO (recovery time objective)`}),`: how long until service is back. "RTO 15 minutes" means users are down at most 15 minutes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Region outages happen.`}),` Large cloud providers have had region-wide incidents that lasted hours, usually caused by a control-plane or networking fault that hit every AZ at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency.`}),` Light takes roughly 70 to 80 ms one way across the Atlantic over fibre. Users in Sydney served from Virginia feel every round trip.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data residency.`}),` Laws such as GDPR or local banking rules may require some data to stay in a given country.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blast radius.`}),` Deploying region by region means one bad release breaks one region, not the world.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The cost: often 1.5x to 2x the infrastructure, much harder data consistency, and failover paths that rot if you never test them.`}),`
`,t.jsx(n.h2,{id:`deployment-models`,children:`Deployment models`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Active-passive: one region serves, the other waits. Active-active: both serve
flowchart LR
  subgraph AP ["Active-passive"]
    U1([Users]) --> G1{{"Global DNS"}}
    G1 -->|all traffic| A1["us-east-1: app + primary DB"]
    G1 -. failover only .-> B1["eu-west-1: standby app + replica"]
    A1 -- async replication --> B1
  end
  subgraph AA ["Active-active"]
    U2([Users]) --> G2{{"Anycast / latency DNS"}}
    G2 -->|US users| A2["us-east-1: app + DB"]
    G2 -->|EU users| B2["eu-west-1: app + DB"]
    A2 <-->|replication both ways| B2
  end
`})}),`
`,t.jsx(n.h3,{id:`disaster-recovery-strategies`,children:`Disaster recovery strategies`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`What runs in the second region`}),t.jsx(n.th,{children:`Typical RPO`}),t.jsx(n.th,{children:`Typical RTO`}),t.jsx(n.th,{children:`Cost`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Backup and restore`})}),t.jsx(n.td,{children:`Nothing; backups copied there`}),t.jsx(n.td,{children:`Hours (last backup)`}),t.jsx(n.td,{children:`Hours to a day`}),t.jsx(n.td,{children:`Lowest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Pilot light`})}),t.jsx(n.td,{children:`Data replicated, core infra defined but app servers off or minimal`}),t.jsx(n.td,{children:`Seconds to minutes`}),t.jsx(n.td,{children:`Tens of minutes`}),t.jsx(n.td,{children:`Low`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Warm standby`})}),t.jsx(n.td,{children:`Full stack running at reduced size, scales up on failover`}),t.jsx(n.td,{children:`Seconds`}),t.jsx(n.td,{children:`Minutes`}),t.jsx(n.td,{children:`Medium`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Active-passive hot standby`})}),t.jsx(n.td,{children:`Full-size stack, idle until failover`}),t.jsx(n.td,{children:`Seconds`}),t.jsx(n.td,{children:`Minutes`}),t.jsx(n.td,{children:`High`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Active-active (multi-site)`})}),t.jsx(n.td,{children:`Every region serves real traffic`}),t.jsx(n.td,{children:`Near zero to seconds`}),t.jsx(n.td,{children:`Near zero (reroute)`}),t.jsx(n.td,{children:`Highest`})]})]})]}),`
`,t.jsx(n.p,{children:`Pilot light and warm standby are both active-passive; they differ in how much compute is already running.`}),`
`,t.jsx(n.h2,{id:`data-replication-options`,children:`Data replication options`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Option`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Write latency`}),t.jsx(n.th,{children:`RPO on region loss`}),t.jsx(n.th,{children:`Conflicts`}),t.jsx(n.th,{children:`Examples`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Async primary to replica`})}),t.jsx(n.td,{children:`One writer region streams changes to read replicas elsewhere`}),t.jsx(n.td,{children:`Local`}),t.jsx(n.td,{children:`Replication lag (usually under a second, can grow)`}),t.jsx(n.td,{children:`None (single writer)`}),t.jsx(n.td,{children:`Aurora Global Database, PostgreSQL streaming replication, MySQL replicas`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Multi-writer async`})}),t.jsx(n.td,{children:`Every region accepts writes, changes replicate in the background`}),t.jsx(n.td,{children:`Local`}),t.jsx(n.td,{children:`Lag`}),t.jsx(n.td,{children:`Yes, resolved by last-writer-wins or app logic`}),t.jsx(n.td,{children:`DynamoDB global tables, Cosmos DB multi-region writes, Cassandra`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Synchronous consensus`})}),t.jsx(n.td,{children:`Each write is committed by a quorum (Paxos/Raft) spread across regions`}),t.jsx(n.td,{children:`At least one cross-region round trip`}),t.jsx(n.td,{children:`Zero`}),t.jsx(n.td,{children:`None (serializable)`}),t.jsx(n.td,{children:`Google Spanner, CockroachDB, YugabyteDB, Aurora DSQL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Event replication`})}),t.jsx(n.td,{children:`Services publish events, other regions consume them`}),t.jsx(n.td,{children:`Local`}),t.jsx(n.td,{children:`Topic lag`}),t.jsx(n.td,{children:`App-level`}),t.jsx(n.td,{children:`Kafka MirrorMaker 2, Confluent Cluster Linking`})]})]})]}),`
`,t.jsx(n.p,{children:`The core trade-off is the CAP and PACELC one: during a partition you pick availability or consistency, and when everything is fine you still pick latency or consistency.`}),`
`,t.jsx(n.h2,{id:`write-routing-a-home-region-per-user`,children:`Write routing: a home region per user`}),`
`,t.jsxs(n.p,{children:[`The simplest way to get active-active without conflicts is to give each user (or tenant, or account) a `,t.jsx(n.strong,{children:`home region`}),`. All writes for that user go to its home region; reads can be served anywhere from replicas.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as User in Berlin (home us-east-1)
  participant E as eu-west-1 API
  participant D as Directory service
  participant H as us-east-1 API
  participant DB as us-east-1 DB
  U->>E: PUT /profile
  E->>D: lookup home region for user 42
  D-->>E: us-east-1
  E->>H: forward PUT /profile
  H->>DB: UPDATE users SET ... WHERE id=42
  DB-->>H: OK
  H-->>E: 200 OK
  E-->>U: 200 OK
  Note over DB: change replicates async to eu-west-1 for local reads
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Usually the home region is the one closest to where the user signed up. It can be moved by a controlled migration.`}),`
`,t.jsx(n.li,{children:`Writes from a traveller cost one extra cross-region hop; that is usually acceptable.`}),`
`,t.jsx(n.li,{children:`On home-region failure you either reassign users to another region (accepting RPO loss) or keep them read-only until recovery.`}),`
`]}),`
`,t.jsx(n.h2,{id:`conflict-resolution`,children:`Conflict resolution`}),`
`,t.jsx(n.p,{children:`When two regions can write the same record, you need a rule for concurrent updates:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Last writer wins (LWW)`}),`: keep the update with the latest timestamp. Simple, used by DynamoDB global tables and Cassandra, but silently drops one write and depends on clocks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version vectors`}),`: detect that two updates were concurrent and keep both as siblings for the app to merge (Riak, the original Dynamo paper).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CRDTs`}),`: data types that merge automatically (counters, sets, text). Used by Redis Enterprise Active-Active and collaborative editors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Application rules`}),`: for example "a cart merge is the union of items" or "for a balance, never merge; route to the home region".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid it`}),`: home-region ownership or a consensus database means no conflicts at all. For money, avoid it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`global-traffic-routing`,children:`Global traffic routing`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Mechanism`}),t.jsx(n.th,{children:`How failover happens`}),t.jsx(n.th,{children:`Speed`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`DNS failover / latency routing`}),` (Route 53, Cloudflare, Azure Traffic Manager)`]}),t.jsx(n.td,{children:`Health checks fail, DNS stops returning the region's IPs`}),t.jsx(n.td,{children:`TTL plus resolver caching, often 1 to 5 minutes`}),t.jsx(n.td,{children:`Some clients ignore TTL; keep TTLs low (30 to 60 s)`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`Anycast`}),` (AWS Global Accelerator, GCP global load balancer, Cloudflare)`]}),t.jsx(n.td,{children:`Same IP announced from many places; the edge stops sending to an unhealthy region`}),t.jsx(n.td,{children:`Seconds`}),t.jsx(n.td,{children:`No DNS caching problem; client keeps the same IP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Client-side`})}),t.jsx(n.td,{children:`Mobile app or SDK has a list of regional endpoints and retries the next one`}),t.jsx(n.td,{children:`Seconds`}),t.jsx(n.td,{children:`Needs app releases to change`})]})]})]}),`
`,t.jsx(n.h2,{id:`a-real-flow-region-outage-and-failover`,children:`A real flow: region outage and failover`}),`
`,t.jsx(c,{title:`Region outage: traffic shifts and the standby database is promoted`,height:400,nodes:[{id:`user`,label:`Users`,sub:`web + mobile`,x:9,y:50,kind:`user`},{id:`dns`,label:`Route 53`,sub:`failover records`,x:32,y:14,kind:`edge`},{id:`appA`,label:`API us-east-1`,sub:`primary region`,x:58,y:30,kind:`service`},{id:`dbA`,label:`Aurora writer`,sub:`us-east-1`,x:87,y:22,kind:`db`},{id:`appB`,label:`API eu-west-1`,sub:`warm standby`,x:58,y:76,kind:`service`},{id:`dbB`,label:`Aurora secondary`,sub:`eu-west-1, read-only`,x:87,y:80,kind:`db`},{id:`ops`,label:`Failover runbook`,sub:`on-call + automation`,x:30,y:86,kind:`worker`}],steps:[{from:`dns`,to:`appA`,label:`GET /health → timeout`,tone:`bad`,detail:`Route 53 health checkers in several locations probe the us-east-1 endpoint. The region has a networking failure and probes time out.`},{from:`dns`,to:`dns`,label:`mark primary unhealthy`,tone:`warn`,detail:`After the failure threshold is reached, the primary failover record is considered unhealthy and the secondary record becomes active.`},{from:`user`,to:`dns`,label:`resolve api.example.com`,detail:`Clients whose cached answer expired (TTL 60 s) ask again.`},{from:`dns`,to:`user`,label:`A → eu-west-1 ALB`,detail:`DNS now returns the eu-west-1 load balancer. Traffic moves over the next few minutes as caches expire.`},{from:`user`,to:`appB`,label:`POST /orders`,detail:`The standby region scales out its API pods to absorb full traffic. Reads already work from the local replica.`},{from:`appB`,to:`dbB`,label:`INSERT → read-only error`,tone:`bad`,detail:`Writes fail: the eu-west-1 cluster is still a secondary and cannot accept writes.`},{from:`ops`,to:`dbB`,label:`failover-global-cluster`,tone:`warn`,detail:`The runbook promotes the secondary. For an unplanned outage this uses the allow-data-loss option because the old writer cannot be reached.`},{from:`dbB`,to:`dbB`,label:`promoted to writer`,tone:`ok`,detail:`eu-west-1 is now the primary. Any writes in us-east-1 that had not replicated yet, usually under a second worth, are lost. That gap is the RPO.`},{from:`appB`,to:`dbB`,label:`INSERT orders … OK`,tone:`ok`,detail:`Writes resume. RTO is the time from first failure to here: detection plus DNS shift plus promotion, often a few minutes.`},{from:`appB`,to:`user`,label:`201 Created`,tone:`ok`,detail:`Users are served from Europe. Later, after us-east-1 recovers, the team rebuilds it as the new secondary and reconciles the lost writes.`}]}),`
`,t.jsx(n.p,{children:`Important details the walkthrough hides:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not let both regions write.`}),` If us-east-1 comes back and still thinks it is the writer, you get split brain. Fence the old primary (block its traffic, or rely on the database's global cluster to demote it) before promoting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity`}),`: the surviving region must handle 100% of traffic. Keep headroom or pre-scale, and remember the cloud provider's capacity in that region may be under pressure as everyone fails over at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dependencies`}),`: secrets, container images, DNS zones, certificates and feature flag services must also be available in the second region. A failover that needs the dead region's control plane will not work.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`cell-based-architecture`,children:`Cell-based architecture`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`cell`}),` is a complete, independent copy of the stack (API, workers, data) that serves a slice of customers. A thin `,t.jsx(n.strong,{children:`routing layer`}),` maps each customer to a cell.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cells limit blast radius: one broken cell hurts only its customers
flowchart TB
  U([Requests]) --> R{{"Cell router: tenant to cell map"}}
  R --> C1
  R --> C2
  R --> C3
  subgraph C1 ["Cell 1 · tenants A-F"]
    A1[API] --> D1[(DB)]
  end
  subgraph C2 ["Cell 2 · tenants G-M"]
    A2[API] --> D2[(DB)]
  end
  subgraph C3 ["Cell 3 · tenants N-Z"]
    A3[API] --> D3[(DB)]
  end
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A bad deploy or poison request takes out `,t.jsx(n.strong,{children:`one cell`}),`, not everyone.`]}),`
`,t.jsx(n.li,{children:`Cells have a fixed maximum size, so you scale by adding cells instead of growing one huge system past limits nobody has tested.`}),`
`,t.jsx(n.li,{children:`Cells can live in different regions, which gives multi-region and blast-radius control with one model.`}),`
`,t.jsx(n.li,{children:`The router must be extremely simple and highly available, because it is shared.`}),`
`]}),`
`,t.jsx(n.h2,{id:`failover-testing`,children:`Failover testing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Game days`}),`: fail a region on purpose in a scheduled window, with everyone watching.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regular switchovers`}),`: some teams flip the primary region every month or quarter, so failover is a routine operation and not a scary one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault injection tools`}),`: AWS Fault Injection Service, Azure Chaos Studio, Gremlin, Chaos Mesh for Kubernetes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure`}),` real RTO and RPO each time and compare with targets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test the failback`}),` too; returning to the original region is often harder than leaving it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Survives a full region outage`,`Lower latency for users far from the main region`,`Can satisfy data residency rules`,`Region-by-region rollouts reduce blast radius`],cons:[`Roughly 1.5x to 2x infrastructure cost, plus cross-region data transfer charges`,`Consistency is hard: async loses data on failover, sync adds write latency`,`Failover paths break silently unless tested regularly`,`More complex deploys, config and observability`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Get `,t.jsx(n.strong,{children:`multi-AZ`}),` right first. It handles most failures at a fraction of the cost.`]}),`
`,t.jsxs(n.li,{children:[`Agree `,t.jsx(n.strong,{children:`RPO and RTO per service`}),` with the business; not everything needs active-active.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`static stability`}),`: the standby region should work without making control-plane calls (creating instances, changing DNS records by API) during the outage. Pre-provision instead.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`DNS TTLs short`}),` or use anycast for faster shifting.`]}),`
`,t.jsxs(n.li,{children:[`Make writes `,t.jsx(n.strong,{children:`idempotent`}),` so retries during failover do not create duplicates.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`failover drills`}),` on a schedule and automate the runbook.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: runs active-active across several AWS regions and has practised evacuating a whole region by shifting traffic to the others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Spanner`}),`: synchronous Paxos replication across regions with TrueTime timestamps gives externally consistent transactions worldwide, used by Google Ads and other services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slack`}),`: has described moving critical services to a cellular design so that a problem in one AZ can be drained without affecting the rest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banks and payment providers`}),`: typically run a hot standby region with tested failover, because regulators require documented RTO and RPO.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region strong consistency in managed databases`}),`: AWS announced Aurora DSQL at re:Invent 2024 (active-active, strongly consistent, generally available in 2025), and DynamoDB global tables added a multi-region strong consistency option alongside the classic last-writer-wins mode.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zonal shift and autoshift`}),`: Route 53 Application Recovery Controller can move traffic away from an impaired AZ automatically, which makes multi-AZ failover a managed feature.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cell-based design is mainstream`}),`: AWS published guidance on cell-based architecture, and more SaaS platforms now shard customers into cells to limit blast radius.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Region outages still teach lessons`}),`: the October 2025 AWS us-east-1 incident, triggered by a DNS automation fault affecting DynamoDB endpoints, cascaded into many other services and reminded teams that global features often depend on one region's control plane.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Multi-AZ`,tagline:`Same region, separate data centres`,points:[`Sync replication is cheap (about 1 to 2 ms)`,`Protects against data centre failure`,`Does not help with region-wide outages`]},{title:`Active-passive multi-region`,tagline:`One region serves, one waits`,points:[`Simple data model, single writer`,`RPO equals replication lag`,`RTO of minutes`]},{title:`Active-active multi-region`,tagline:`All regions serve`,points:[`Lowest latency and RTO`,`Needs conflict handling or consensus`,`Highest cost and complexity`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A company with `,t.jsx(n.strong,{children:`two offices in different cities`}),`. Active-passive is a spare office with desks and copies of the files, but staff only move there if the main office floods. Active-active is two busy offices sharing work, which is faster for local customers but means they must agree on who edits which file. RPO is how many hours of paperwork were still only in the flooded office; RTO is how long until the spare office is answering phones.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`What is the difference between RPO and RTO?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`RPO`}),` (recovery point objective) is the maximum data loss you accept, measured in time: RPO 1 minute means up to the last minute of writes can be lost. It is driven by how you replicate.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`RTO`}),` (recovery time objective) is the maximum time you can be down. It is driven by detection, traffic shifting and how much of the standby stack is already running. Async replication with warm standby might give RPO of seconds and RTO of minutes; synchronous consensus gives RPO of zero.`]})]}),`
`,t.jsxs(s,{q:`Active-active or active-passive: how do you decide?`,children:[t.jsx(n.p,{children:`Ask what the business needs and what the data allows.`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Active-passive`}),` is simpler: one writer, no conflicts, easier to reason about. Accept RTO of minutes and RPO of the replication lag.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Active-active`}),` is for global latency or near-zero RTO. It needs either a consensus database (higher write latency) or partitioned ownership (home region per user) or conflict resolution.`]}),`
`]}),t.jsx(n.p,{children:`Many systems mix them: active-active for stateless reads and caches, home-region writes for user data, single global writer for money.`})]}),`
`,t.jsx(s,{q:`How do you avoid write conflicts in an active-active setup?`,children:t.jsxs(n.p,{children:[`Best is to avoid them by design: give each record an `,t.jsx(n.strong,{children:`owner region`}),` (home region per user or tenant) and route its writes there. If you must allow writes anywhere, use a `,t.jsx(n.strong,{children:`consensus database`}),` (Spanner, CockroachDB) so there are no conflicts, or pick a merge strategy: last-writer-wins for low-value data, CRDTs for counters and sets, or app-specific merges. Never use last-writer-wins for balances or inventory.`]})}),`
`,t.jsx(s,{q:`Walk through what happens when your primary region goes down.`,children:t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Health checks from the global layer (Route 53, Global Accelerator) fail for the region.`}),`
`,t.jsx(n.li,{children:`Traffic shifts: DNS stops returning the region, or anycast routes to the next region.`}),`
`,t.jsx(n.li,{children:`The standby region scales out to full capacity.`}),`
`,t.jsxs(n.li,{children:[`The standby database is `,t.jsx(n.strong,{children:`promoted`}),` to writer; the old primary is fenced so it cannot accept writes if it returns.`]}),`
`,t.jsx(n.li,{children:`Writes resume. Anything not yet replicated is lost (RPO); time to this point is the RTO.`}),`
`,t.jsx(n.li,{children:`Later: rebuild the failed region as a replica, reconcile lost writes, and fail back in a planned window.`}),`
`]})}),`
`,t.jsx(s,{q:`Why is DNS-based failover slower than anycast?`,children:t.jsxs(n.p,{children:[`DNS answers are cached by resolvers and clients for the TTL, and some ignore the TTL entirely, so traffic drains over minutes. With `,t.jsx(n.strong,{children:`anycast`}),` the IP never changes; the provider's edge simply stops forwarding to the unhealthy region, so shifts take seconds and clients do not need to resolve again.`]})}),`
`,t.jsx(s,{q:`What is a cell-based architecture and why use it?`,children:t.jsxs(n.p,{children:[`The system is split into many independent, identical `,t.jsx(n.strong,{children:`cells`}),`, each serving a subset of customers with its own compute and data. A thin router maps customers to cells. A failure, bad deploy or noisy tenant affects only one cell, and you scale by adding cells of a tested, fixed size. The trade-offs are the router as a critical shared component, cross-cell features (global search, admin views) and the work of moving customers between cells.`]})}),`
`,t.jsx(s,{q:`What is static stability and why does it matter for failover?`,children:t.jsxs(n.p,{children:[`A statically stable system keeps working during a failure `,t.jsx(n.strong,{children:`without needing to make changes`}),` through a control plane. For failover, that means the standby region already has its capacity, config, secrets and DNS records in place, instead of calling APIs to create them during the outage. Control planes are often what is broken during a regional incident, so a plan that depends on them can fail exactly when you need it.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`Multi-region is a data problem dressed up as a routing problem. State your RPO and RTO, pick active-passive or active-active from them, choose replication (async, multi-writer or consensus) and how writes are routed, and then show how you test failover regularly.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};