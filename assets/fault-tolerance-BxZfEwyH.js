import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Fault Tolerance`,summary:`Keeping a system working correctly when parts of it break, by detecting, isolating and recovering from failures.`,level:`Core`,tags:[`redundancy`,`failover`,`replication`,`high availability`,`chaos engineering`,`circuit breaker`,`nines`],order:2};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A fault-tolerant system keeps operating correctly when hardware, software or network components fail. The recipe is always the same: `,t.jsx(n.strong,{children:`redundancy`}),` so there is a spare, `,t.jsx(n.strong,{children:`detection`}),` so you know something broke, `,t.jsx(n.strong,{children:`isolation`}),` so the failure does not spread, and `,t.jsx(n.strong,{children:`recovery`}),` so the system heals itself.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fault tolerance`}),` is the ability of a system to continue operating correctly even when some of its components fail.`]}),`
`,t.jsx(n.p,{children:`It rests on three abilities:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Detect`}),`: notice a failure quickly (health checks, heartbeats, error rates).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Isolate`}),`: stop it spreading (bulkheads, circuit breakers, separate zones).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recover`}),`: switch to a spare or repair automatically (failover, restart, replay).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Detect, isolate, recover: the fault tolerance loop
flowchart LR
  F(["Component fails"]) --> D["Detect: heartbeat / health check"]
  D --> I["Isolate: remove from pool, open circuit"]
  I --> R["Recover: failover, restart, re-replicate"]
  R --> N(["Normal operation"])
  N -. next failure .-> F
`})}),`
`,t.jsx(n.h3,{id:`fault-error-failure`,children:`Fault, error, failure`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`fault`}),` is the root defect (a dead disk, a bug, a cut cable).`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`error`}),` is the wrong internal state it causes.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`failure`}),` is when the user sees wrong or missing service.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Fault tolerance stops faults from becoming failures.`}),`
`,t.jsx(n.h2,{id:`fault-tolerance-vs-high-availability`,children:`Fault tolerance vs high availability`}),`
`,t.jsx(i,{items:[{title:`Fault tolerance`,tagline:`Zero visible impact`,points:[`Keeps working through a failure with no interruption`,`Usually fully redundant, hot spares, lockstep or replicated state`,`Expensive: you pay for capacity that sits idle`,`Examples: aircraft flight control, RAID 1 mirror, synchronous DB replica`]},{title:`High availability`,tagline:`Minimal downtime`,points:[`Recovers quickly, but a short blip is acceptable`,`Failover takes seconds to minutes`,`Cheaper: standby can be smaller or shared`,`Example: RDS Multi-AZ failover in about 60-120 seconds`]}]}),`
`,t.jsxs(n.p,{children:[`In practice the terms are often used loosely. Interviewers want to hear the difference: fault tolerance aims for `,t.jsx(n.strong,{children:`no interruption`}),`, high availability aims for `,t.jsx(n.strong,{children:`little interruption`}),`.`]}),`
`,t.jsx(n.h2,{id:`measuring-availability-the-nines`,children:`Measuring availability: the nines`}),`
`,t.jsx(o,{items:[{value:`99%`,label:`~3.65 days downtime / year`},{value:`99.9%`,label:`~8.77 hours downtime / year`},{value:`99.99%`,label:`~52.6 minutes downtime / year`},{value:`99.999%`,label:`~5.26 minutes downtime / year`}]}),`
`,t.jsx(n.h3,{id:`series-vs-parallel-availability`,children:`Series vs parallel availability`}),`
`,t.jsx(n.p,{children:`How you connect components changes the total availability.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Series multiplies availability down; parallel multiplies failure down
flowchart LR
  subgraph S ["Series: all must work"]
    direction LR
    A1["LB 99.9%"] --> A2["App 99.9%"] --> A3["DB 99.9%"]
  end
  subgraph P ["Parallel: one is enough"]
    direction TB
    B1["Replica A 99.9%"]
    B2["Replica B 99.9%"]
  end
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Series`}),` (every component must be up): multiply availabilities. `,t.jsx(n.code,{children:`0.999 × 0.999 × 0.999 ≈ 99.7%`}),`. Each dependency `,t.jsx(n.strong,{children:`lowers`}),` total availability.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel`}),` (any one copy is enough): multiply the failure chances. `,t.jsx(n.code,{children:`1 - (0.001 × 0.001) = 99.9999%`}),`. Redundancy `,t.jsx(n.strong,{children:`raises`}),` availability.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This is why long chains of synchronous calls hurt and why redundancy at every tier helps. The parallel math assumes failures are `,t.jsx(n.strong,{children:`independent`}),`; two replicas on the same rack or the same buggy config fail together.`]}),`
`,t.jsx(n.h2,{id:`techniques-for-fault-tolerance`,children:`Techniques for fault tolerance`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`How it helps`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redundancy`}),t.jsx(n.td,{children:`Spare components take over`}),t.jsx(n.td,{children:`RAID disks, multiple servers, dual power supplies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replication`}),t.jsx(n.td,{children:`Copies of data on several nodes`}),t.jsx(n.td,{children:`DB replicas, Kafka partitions with replication factor 3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Load balancing`}),t.jsx(n.td,{children:`Routes around unhealthy nodes`}),t.jsx(n.td,{children:`ALB health checks remove dead instances`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failover`}),t.jsx(n.td,{children:`Standby is promoted when primary dies`}),t.jsx(n.td,{children:`AWS RDS Multi-AZ, Redis Sentinel`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Monitoring and self-healing`}),t.jsx(n.td,{children:`Detect and restart automatically`}),t.jsx(n.td,{children:`Kubernetes restarts crashed pods, auto-scaling replaces instances`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Checkpointing and rollback`}),t.jsx(n.td,{children:`Resume from last good state`}),t.jsx(n.td,{children:`Spark and Flink checkpoints, DB transaction logs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consensus`}),t.jsx(n.td,{children:`Replicas agree on one truth despite failures`}),t.jsx(n.td,{children:`Paxos, Raft (etcd), ZooKeeper (ZAB)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chaos testing`}),t.jsx(n.td,{children:`Break things on purpose to prove recovery works`}),t.jsx(n.td,{children:`Netflix Chaos Monkey, AWS Fault Injection Service`})]})]})]}),`
`,t.jsx(n.h3,{id:`failover-in-action`,children:`Failover in action`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant App
  participant DNS as DB endpoint (DNS)
  participant P as Primary (AZ-a)
  participant S as Standby (AZ-b)
  App->>DNS: Connect to db.example
  DNS-->>App: Primary IP
  App->>P: Write
  P->>S: Synchronous replication
  S-->>P: Ack
  P-->>App: Commit OK
  Note over P: AZ-a outage
  Note over S: Health monitor detects failure, promotes standby
  DNS->>DNS: Point endpoint to standby
  App->>DNS: Reconnect
  DNS-->>App: Standby IP
  App->>S: Write continues
`})}),`
`,t.jsx(n.p,{children:`Step through the same failover below, the way a managed database such as Amazon RDS Multi-AZ performs it.`}),`
`,t.jsx(l,{title:`Primary database fails, standby takes over`,height:340,nodes:[{id:`app`,label:`App server`,sub:`connection pool`,x:9,y:50,kind:`service`},{id:`dns`,label:`DB endpoint`,sub:`DNS · TTL 5 s`,x:36,y:18,kind:`external`},{id:`mon`,label:`Health monitor`,sub:`control plane`,x:36,y:82,kind:`worker`},{id:`primary`,label:`Primary`,sub:`AZ-a · 10.0.1.20`,x:76,y:22,kind:`db`},{id:`standby`,label:`Standby`,sub:`AZ-b · 10.0.2.20`,x:76,y:78,kind:`db`}],steps:[{from:`app`,to:`primary`,label:`INSERT INTO orders …`,detail:`Normal operation: the app resolved db.example to the primary and sends writes there.`},{from:`primary`,to:`standby`,label:`replicate WAL (sync)`,detail:`The primary ships the change to the standby in another availability zone before confirming.`},{from:`standby`,to:`primary`,label:`ack`,tone:`ok`,detail:`The standby has the change on disk, so no committed write can be lost if the primary dies now.`},{from:`primary`,to:`app`,label:`COMMIT OK`,tone:`ok`,detail:`Only now does the app see success.`},{from:`mon`,to:`primary`,label:`health probe → no reply`,tone:`bad`,detail:`AZ-a has an outage. The monitor misses several probes in a row and declares the primary dead. A single miss is not enough, to avoid flapping.`},{from:`mon`,to:`standby`,label:`promote to primary`,detail:`The standby finishes applying any received WAL, leaves recovery mode and starts accepting writes.`},{from:`mon`,to:`dns`,label:`db.example → 10.0.2.20`,detail:`The endpoint record is flipped to the new primary. The name the app uses never changes.`},{from:`app`,to:`dns`,label:`resolve db.example`,tone:`warn`,detail:`Old connections broke with errors. The pool reconnects, which forces a fresh DNS lookup.`},{from:`dns`,to:`app`,label:`A 10.0.2.20`,detail:`The short TTL means the app gets the new address within seconds. A typical RDS Multi-AZ failover takes about one to two minutes end to end.`},{from:`app`,to:`standby`,label:`retry INSERT (idempotent)`,tone:`ok`,detail:`The app retries the failed request with an idempotency key, so a write that may have landed is not applied twice.`}]}),`
`,t.jsx(n.h3,{id:`isolation-patterns`,children:`Isolation patterns`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Circuit breaker`}),`: stop calling a failing dependency for a while, return a fallback, then probe again.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bulkheads`}),`: separate thread pools, connection pools or cells so one overloaded part cannot drain the rest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeouts and retries with backoff and jitter`}),`: never wait forever, never retry in a synchronized storm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graceful degradation`}),`: turn off recommendations but keep checkout working.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Circuit breaker states
stateDiagram-v2
  [*] --> Closed
  Closed --> Open: failure rate over threshold
  Open --> HalfOpen: cool-down timer expires
  HalfOpen --> Closed: trial requests succeed
  HalfOpen --> Open: trial request fails
`})}),`
`,t.jsx(n.h2,{id:`levels-of-fault-tolerance`,children:`Levels of fault tolerance`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hardware`}),`: redundant disks (RAID), power supplies, network cards, ECC memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Software`}),`: process supervisors, restarts, exception handling, checkpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network`}),`: multiple network paths, redundant switches and links, multi-homing, anycast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Application`}),`: retries, idempotency, circuit breakers, fallbacks, replicated state, multi-region deployments.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Service keeps running through hardware, software and network failures`,`Protects revenue and user trust; meets SLAs`,`Self-healing reduces 3 a.m. pages and manual recovery`,`Forces clean designs: stateless services, idempotent operations`],cons:[`Cost: redundant hardware and idle standby capacity`,`Complexity: replication, failover logic, consensus`,`CAP trade-offs: under partition you must choose consistency or availability`,`Hard to test: rare failures are hard to reproduce without chaos engineering`,`Failover itself can fail or cause split-brain if done wrong`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No single point of failure`}),`: every tier (DNS, LB, app, cache, DB) has at least two of everything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spread across zones and regions`}),` so one datacenter outage is survivable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate recovery`}),`: health checks, auto-scaling groups, Kubernetes controllers, automated DB failover.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`circuit breakers, timeouts and bulkheads`}),` to contain failures.`]}),`
`,t.jsxs(n.li,{children:[`Make operations `,t.jsx(n.strong,{children:`idempotent`}),` so retries are safe.`]}),`
`,t.jsxs(n.li,{children:[`Practice `,t.jsx(n.strong,{children:`chaos engineering`}),` and game days; a failover you have never tested is a hope, not a plan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static stability`}),`: design so the system keeps working during a failure without needing to make changes (pre-provision capacity instead of launching instances in a crisis).`]}),`
`,t.jsxs(n.li,{children:[`Monitor the `,t.jsx(n.strong,{children:`monitoring`}),`: alerting that dies with the system is useless.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix Chaos Monkey`}),`: randomly terminates production instances so engineers must build services that survive losing any server. Later tools (Chaos Kong) simulated losing a whole AWS region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Search`}),`: queries are served from many datacenters; if one fails, traffic is shifted to others and users rarely notice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS RDS Multi-AZ`}),`: a synchronous standby in another availability zone is promoted automatically if the primary fails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airplanes`}),`: multiple redundant hydraulic, electrical and flight-control systems, often triple redundant with voting, so no single failure brings the plane down.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cell-based architecture`}),`: AWS published guidance (2023) on splitting services into independent cells so a bad deploy or poison request only hits a fraction of customers. Slack and DoorDash have described similar moves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static stability`}),`: AWS Builders' Library popularised designing data planes that keep working when their control plane is down, now a common resilience review question.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed chaos engineering`}),`: AWS Fault Injection Service added a scenario library including AZ power interruption and cross-region connectivity tests; Azure Chaos Studio and open-source tools like LitmusChaos and Chaos Mesh cover Kubernetes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zonal shift and autoshift`}),`: Amazon Application Recovery Controller can move load balancer traffic away from an impaired availability zone, either on command or automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resilience as code`}),`: SLOs, error budgets and automated recovery runbooks checked into the repo and tested in CI.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Fault tolerance`}),t.jsx(n.th,{children:`High availability`}),t.jsx(n.th,{children:`Disaster recovery`}),t.jsx(n.th,{children:`Resilience`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Goal`}),t.jsx(n.td,{children:`No interruption when parts fail`}),t.jsx(n.td,{children:`Minimal downtime`}),t.jsx(n.td,{children:`Restore after a major disaster`}),t.jsx(n.td,{children:`Absorb and adapt to any stress`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical scope`}),t.jsx(n.td,{children:`Component or node`}),t.jsx(n.td,{children:`Service`}),t.jsx(n.td,{children:`Region or whole site`}),t.jsx(n.td,{children:`Whole system and organisation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Measured by`}),t.jsx(n.td,{children:`Failures survived without impact`}),t.jsx(n.td,{children:`Uptime percentage`}),t.jsx(n.td,{children:`RTO and RPO`}),t.jsx(n.td,{children:`Recovery time, blast radius`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Example`}),t.jsx(n.td,{children:`RAID 1, synchronous replica`}),t.jsx(n.td,{children:`Multi-AZ with auto failover`}),t.jsx(n.td,{children:`Backups restored in another region`}),t.jsx(n.td,{children:`Cells, chaos testing, degradation`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`car with multiple braking systems`}),`. If the main hydraulic brakes fail, the second circuit still stops the car, and the handbrake is a last resort. The dashboard warning light is your monitoring. You do not stop driving because one circuit failed; you keep going safely and fix it later.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is fault tolerance?`,children:t.jsxs(n.p,{children:[`The ability of a system to keep operating correctly when some components fail. It is achieved by `,t.jsx(n.strong,{children:`redundancy`}),` (spares), `,t.jsx(n.strong,{children:`detection`}),` (health checks, heartbeats), `,t.jsx(n.strong,{children:`isolation`}),` (circuit breakers, bulkheads, separate zones) and `,t.jsx(n.strong,{children:`automatic recovery`}),` (failover, restart, re-replication).`]})}),`
`,t.jsxs(c,{q:`What is the difference between fault tolerance and high availability?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault tolerance`}),`: zero visible impact. The system keeps working through the failure, usually with fully redundant, hot components.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: minimal downtime. A short interruption during failover (seconds to minutes) is acceptable.`]}),`
`]}),t.jsx(n.p,{children:`Fault tolerance costs more because the spare capacity must be ready instantly. Most web systems target high availability and make specific critical paths fault tolerant.`})]}),`
`,t.jsx(c,{q:`How would you build a fault-tolerant system?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remove single points of failure`}),`: at least two of every component, across multiple availability zones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replicate data`}),` (synchronously for critical data, asynchronously elsewhere) and automate failover.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balance with health checks`}),` so dead nodes are removed automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contain failures`}),` with timeouts, retries with backoff, circuit breakers and bulkheads.`]}),`
`,t.jsxs(n.li,{children:[`Make writes `,t.jsx(n.strong,{children:`idempotent`}),` so retries are safe.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`consensus`}),` (etcd, ZooKeeper) for leader election and config.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor, alert and self-heal`}),`; test it all with `,t.jsx(n.strong,{children:`chaos engineering`}),`.`]}),`
`]})}),`
`,t.jsx(c,{q:`Give a real-world example of fault tolerance.`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Netflix`}),`: services run across multiple AWS availability zones behind load balancers, with fallbacks for non-critical features. Chaos Monkey kills instances in production to prove the system survives. `,t.jsx(n.strong,{children:`AWS RDS Multi-AZ`}),` keeps a synchronous standby in another zone and promotes it automatically on failure. Outside software, `,t.jsx(n.strong,{children:`aircraft`}),` use triple-redundant flight computers that vote on outputs.`]})}),`
`,t.jsx(c,{q:`What are the trade-offs of fault tolerance?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost`}),`: redundant hardware and standby capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Complexity`}),`: replication, failover, consensus and their edge cases (split-brain).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistency vs availability`}),` (CAP): during a partition you either reject requests or risk stale data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: synchronous replication adds write latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Testing`}),`: rare failures are hard to reproduce, so you need chaos engineering.`]}),`
`]})}),`
`,t.jsx(c,{q:`Three services each have 99.9% availability and a request needs all three. What is the overall availability, and how do you improve it?`,children:t.jsxs(n.p,{children:[`In series, multiply: `,t.jsx(n.code,{children:`0.999 × 0.999 × 0.999 ≈ 99.7%`}),`, about 26 hours of downtime a year instead of 8.77. To improve it: run each service `,t.jsx(n.strong,{children:`redundantly in parallel`}),` (two independent copies at 99.9% give about 99.9999%), remove synchronous dependencies from the critical path (queues, caching, fallbacks), and make sure the copies fail independently (different zones).`]})}),`
`,t.jsx(c,{q:`What is static stability?`,children:t.jsxs(n.p,{children:[`A system is statically stable if it keeps working during a failure `,t.jsx(n.strong,{children:`without having to change anything`}),`. For example, run enough capacity in each of three zones that losing one zone needs no new instances, rather than relying on auto-scaling during an outage when the control plane may itself be impaired. Data planes should keep serving with the last known good config even if the control plane is down.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Fault tolerance = `,t.jsx(n.strong,{children:`redundancy + detection + isolation + automatic recovery`}),`. In interviews, say "no single point of failure", spread across zones, explain failover and its risks (split-brain), contain failures with circuit breakers and timeouts, and prove it with chaos testing.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};