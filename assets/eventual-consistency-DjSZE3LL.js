import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Eventual Consistency`,summary:`Replicas may disagree for a moment, but if writes stop they all converge to the same value.`,level:`Intermediate`,tags:[`BASE`,`quorum`,`read repair`,`vector clocks`,`CRDT`,`DynamoDB`,`Cassandra`,`anti-entropy`],order:4};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,CapExplorer:i,Compare:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`CapExplorer`,!0),o||a(`Compare`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Eventual consistency promises that if no new updates are made, all replicas will `,t.jsx(n.strong,{children:`eventually`}),` return the same value. Writes are acknowledged fast and replicated in the background, so reads can be briefly stale. It trades strict correctness for `,t.jsx(n.strong,{children:`availability, low latency and partition tolerance`}),`, the AP side of CAP.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Eventual consistency`}),` is a consistency model in which, if no new updates are made to a data item, all replicas will eventually converge to the same value.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`It favours `,t.jsx(n.strong,{children:`availability and partition tolerance`}),` (AP in CAP).`]}),`
`,t.jsxs(n.li,{children:[`It is the default in many NoSQL databases: `,t.jsx(n.strong,{children:`DynamoDB, Cassandra, Riak, Couchbase`}),`.`]}),`
`,t.jsxs(n.li,{children:[`It says nothing about `,t.jsx(n.strong,{children:`how long`}),` "eventually" is; in healthy systems it is usually milliseconds to seconds.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`A client writes to `,t.jsx(n.strong,{children:`one or a few`}),` replicas.`]}),`
`,t.jsxs(n.li,{children:[`The system `,t.jsx(n.strong,{children:`acknowledges quickly`}),`, without waiting for every replica.`]}),`
`,t.jsxs(n.li,{children:[`Updates `,t.jsx(n.strong,{children:`propagate asynchronously`}),` to the other replicas.`]}),`
`,t.jsxs(n.li,{children:[`Until propagation finishes, a read from a lagging replica may return `,t.jsx(n.strong,{children:`stale data`}),`.`]}),`
`,t.jsx(n.li,{children:`Background mechanisms (read repair, anti-entropy, hinted handoff) make sure every replica catches up.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Try it in `,t.jsx(n.strong,{children:`AP mode`}),`: turn on the partition, write to one replica, read the other and see the stale value. Then heal the partition and watch both replicas converge.`]}),`
`,t.jsx(i,{}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client A
  participant R1 as Replica 1
  participant R2 as Replica 2
  participant R3 as Replica 3
  participant D as Client B
  C->>R1: write photo = v2
  R1-->>C: OK (acknowledged fast)
  R1--)R2: async replicate v2
  D->>R3: read photo
  R3-->>D: v1 (stale)
  R1--)R3: async replicate v2
  D->>R3: read photo
  R3-->>D: v2 (converged)
`})}),`
`,t.jsx(n.h2,{id:`consistency-models`,children:`Consistency models`}),`
`,t.jsx(n.h3,{id:`the-spectrum`,children:`The spectrum`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Stronger guarantees on the left cost more latency and availability
flowchart LR
  L["Linearizable / strong"] --> S["Sequential"] --> CC["Causal"] --> SS["Session guarantees (read-your-writes, monotonic)"] --> E["Eventual"] --> W["Weak"]
  classDef strong stroke-width:3px
  class L strong
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Guarantee`}),t.jsx(n.th,{children:`Cost`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strong (linearizable)`}),t.jsx(n.td,{children:`Every read sees the latest committed write`}),t.jsx(n.td,{children:`Highest latency, unavailable during partitions`}),t.jsx(n.td,{children:`Spanner, etcd, DynamoDB strongly consistent reads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Causal`}),t.jsx(n.td,{children:`If A caused B, everyone sees A before B`}),t.jsx(n.td,{children:`Track dependencies`}),t.jsx(n.td,{children:`Comment appears after the post it replies to`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Eventual`}),t.jsx(n.td,{children:`Replicas converge if writes stop`}),t.jsx(n.td,{children:`Low latency, high availability`}),t.jsxs(n.td,{children:[`Cassandra `,t.jsx(n.code,{children:`ONE`}),`, DynamoDB default reads, DNS`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Weak`}),t.jsx(n.td,{children:`No guarantee a read sees a write at all`}),t.jsx(n.td,{children:`Lowest cost`}),t.jsx(n.td,{children:`Live video frames, VoIP, best-effort caches`})]})]})]}),`
`,t.jsx(n.h3,{id:`client-centric-variants`,children:`Client-centric variants`}),`
`,t.jsx(n.p,{children:`Plain eventual consistency can feel confusing to users. These stronger session guarantees fix the most visible anomalies:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read-your-writes`}),`: after you update something, `,t.jsx(n.strong,{children:`you`}),` always see your update (others may not yet). Example: after changing your profile name, your own page shows the new name.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monotonic reads`}),`: once you have seen a value, you never see an `,t.jsx(n.strong,{children:`older`}),` one later. Prevents "time travel" when bouncing between replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monotonic writes`}),`: your writes are applied in the `,t.jsx(n.strong,{children:`order you made them`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Causal consistency`}),`: operations that are causally related are seen in the same order by everyone; unrelated ones may appear in any order.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Common implementations: sticky routing a user to one replica, reading from the primary for a few seconds after a write, or attaching a version token to the session and refusing replicas that are behind it.`}),`
`,t.jsx(n.h2,{id:`quorums-tuning-how-eventual-it-is`,children:`Quorums: tuning how eventual it is`}),`
`,t.jsxs(n.p,{children:[`With `,t.jsx(n.code,{children:`N`}),` replicas, a write waits for `,t.jsx(n.code,{children:`W`}),` acks and a read queries `,t.jsx(n.code,{children:`R`}),` replicas.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`If `,t.jsx(n.code,{children:`R + W > N`}),`, the read set and write set `,t.jsx(n.strong,{children:`overlap`}),`, so at least one replica in every read has the latest write.`]}),`
`,t.jsxs(n.li,{children:[`If `,t.jsx(n.code,{children:`R + W ≤ N`}),`, reads may miss the latest write: faster and more available, but eventually consistent.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% N = 3, W = 2, R = 2: any two readers overlap any two writers
flowchart LR
  W(["Write v2, W = 2"]) --> A["Replica A: v2"]
  W --> B["Replica B: v2"]
  Cx["Replica C: v1 (lagging)"]
  RD(["Read, R = 2"]) --> B
  RD --> Cx
  B -.->|"newest version wins, then read repair"| Cx
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`N`}),t.jsx(n.th,{children:`W`}),t.jsx(n.th,{children:`R`}),t.jsxs(n.th,{children:[t.jsx(n.code,{children:`R + W > N`}),`?`]}),t.jsx(n.th,{children:`Trade-off`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Fastest, most available, stale reads possible`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Balanced; survives one node down`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Fast reads, writes fail if any node is down`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Fast writes, slow reads`})]})]})]}),`
`,t.jsx(n.p,{children:`Quorum overlap alone is not full linearizability (concurrent writes, sloppy quorums and clock-based conflict resolution can still surprise you), but it removes most stale reads.`}),`
`,t.jsx(n.h2,{id:`convergence-mechanisms`,children:`Convergence mechanisms`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read repair`}),`: on a read, the coordinator compares replica versions, returns the newest and writes it back to stale replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anti-entropy with Merkle trees`}),`: replicas periodically compare hash trees of their data. Matching hashes mean matching ranges, so only the differing branches are exchanged. Cassandra's `,t.jsx(n.code,{children:`nodetool repair`}),` does this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hinted handoff`}),`: if a target replica is down, another node stores the write as a "hint" and delivers it when the replica returns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gossip`}),`: nodes exchange membership and state information with random peers so changes spread through the cluster.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The walkthrough follows one update in a Cassandra-style cluster (three replicas), from a fast write through a stale read to read repair.`}),`
`,t.jsx(l,{title:`Write, stale read, then read repair`,height:380,nodes:[{id:`a`,label:`Client A`,sub:`writer`,x:9,y:22,kind:`client`},{id:`b`,label:`Client B`,sub:`reader`,x:9,y:78,kind:`client`},{id:`coord`,label:`Coordinator`,sub:`any node`,x:40,y:50,kind:`service`},{id:`r1`,label:`Replica 1`,sub:`has v2`,x:78,y:14,kind:`db`},{id:`r2`,label:`Replica 2`,sub:`has v2`,x:78,y:50,kind:`db`},{id:`r3`,label:`Replica 3`,sub:`lagging`,x:78,y:86,kind:`db`}],steps:[{from:`a`,to:`coord`,label:`UPDATE name=Ana (CL ONE)`,detail:`Client A changes a user name from Ann to Ana with consistency level ONE: one replica ack is enough.`},{from:`coord`,to:`r1`,label:`mutation name=Ana ts=t2`,detail:`The coordinator sends the write to all three replicas, stamped with timestamp t2.`},{from:`r1`,to:`coord`,label:`ack`,tone:`ok`,detail:`Replica 1 acknowledges first. That satisfies CL ONE.`},{from:`coord`,to:`a`,label:`OK`,tone:`ok`,detail:`Client A gets success right away, without waiting for the other replicas.`},{from:`coord`,to:`r3`,label:`mutation → dropped`,tone:`bad`,detail:`Replica 2 applies the write, but replica 3 is overloaded and drops it. It still holds Ann at t1.`},{from:`b`,to:`coord`,label:`SELECT name (CL ONE)`,detail:`Client B reads with CL ONE. The coordinator asks just one replica, and picks replica 3.`},{from:`coord`,to:`b`,label:`Ann (stale, ts=t1)`,tone:`warn`,detail:`A stale read: the write is acknowledged, but this reader does not see it yet. This is the window eventual consistency allows.`},{from:`b`,to:`coord`,label:`SELECT name (CL QUORUM)`,detail:`A later read uses QUORUM. The coordinator asks replica 1 for data and replica 3 for a digest.`},{from:`coord`,to:`r3`,label:`repair: name=Ana ts=t2`,tone:`ok`,detail:`The digests differ. The newest timestamp (t2) wins, and the coordinator writes it back to replica 3 before answering.`},{from:`coord`,to:`b`,label:`Ana`,tone:`ok`,detail:`Client B sees the new value and all three replicas have converged. Rows nobody reads are fixed later by anti-entropy repair.`}]}),`
`,t.jsx(n.h2,{id:`conflict-resolution`,children:`Conflict resolution`}),`
`,t.jsx(n.p,{children:`When two replicas accept different writes for the same key, the system must pick or merge.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Pros`}),t.jsx(n.th,{children:`Cons`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Last-write-wins (LWW)`}),t.jsx(n.td,{children:`Keep the write with the highest timestamp`}),t.jsx(n.td,{children:`Simple, default in Cassandra`}),t.jsx(n.td,{children:`Silently drops concurrent writes; depends on clocks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vector clocks`}),t.jsxs(n.td,{children:[`Each replica keeps a counter per node, e.g. `,t.jsx(n.code,{children:`[A:2, B:1]`}),`; compare to detect concurrent versions`]}),t.jsx(n.td,{children:`Detects true conflicts`}),t.jsx(n.td,{children:`Siblings returned to the app; metadata grows`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Application merge`}),t.jsx(n.td,{children:`App defines merge logic`}),t.jsx(n.td,{children:`Business-correct`}),t.jsx(n.td,{children:`More code; must be deterministic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CRDTs`}),t.jsx(n.td,{children:`Data types whose merges always converge (counters, sets, maps, text)`}),t.jsx(n.td,{children:`Automatic, no lost updates`}),t.jsx(n.td,{children:`Limited to supported types; metadata overhead`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Shopping cart example`}),` (Amazon's Dynamo paper): two replicas hold different carts after a partition. Merging by `,t.jsx(n.strong,{children:`union`}),` keeps every added item. The downside is that a deleted item can reappear, which is accepted as a minor annoyance compared to losing an item someone wanted to buy.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS propagation`}),`: a changed record reaches resolvers worldwide over minutes to hours as cached TTLs expire.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon DynamoDB`}),`: reads are eventually consistent by default; you can request `,t.jsx(n.strong,{children:`strongly consistent reads`}),` at higher cost and latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Cassandra`}),`: tunable per query with `,t.jsx(n.code,{children:`ONE`}),`, `,t.jsx(n.code,{children:`QUORUM`}),`, `,t.jsx(n.code,{children:`ALL`}),`, `,t.jsx(n.code,{children:`LOCAL_QUORUM`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Git`}),`: every clone is a replica; they diverge offline and converge through push, pull and merge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Social media profile pictures`}),`: friends may see your old picture for a few seconds after you change it.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`High availability: writes succeed even when some replicas are down or partitioned`,`Low latency: acknowledge after one or a few replicas, often in the local region`,`Scales horizontally and across regions with little coordination`,`Works offline and with poor networks (mobile, edge, local-first apps)`],cons:[`Stale reads: users may see old data for a while`,`Conflicts must be detected and resolved, sometimes by application code`,`Harder to reason about and to test; anomalies are rare and timing-dependent`,`Unsuitable for invariants like account balances, payments and stock levels`]}),`
`,t.jsx(n.h2,{id:`when-to-use-it-and-when-not`,children:`When to use it (and when not)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Good fit`}),`: social feeds, likes and view counters, user profiles, product catalogs, shopping carts, IoT telemetry, analytics, DNS, caches, collaborative editing with CRDTs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bad fit`}),`: bank balances, payments, inventory reservations, seat booking, unique username claims, leader election and locks. Anywhere a stale read can break a business rule needs strong consistency, at least on that path.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CRDTs and local-first software`}),`: libraries like `,t.jsx(n.strong,{children:`Automerge`}),` and `,t.jsx(n.strong,{children:`Yjs`}),` let apps edit data offline on each device and merge automatically. The local-first movement (named in Ink and Switch's 2019 essay) has grown into a community with its own conference since 2024, and sync engines built on these ideas are increasingly used in collaborative tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Causal+ consistency`}),` (causal consistency with guaranteed convergence) is getting more attention as a sweet spot: strong enough to avoid confusing anomalies, still available under partitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-request consistency`}),` is now standard: DynamoDB strongly consistent reads, Cosmos DB's five levels (strong, bounded staleness, session, consistent prefix, eventual), MongoDB read and write concerns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region active-active`}),` databases, such as DynamoDB global tables (which gained a multi-region strong consistency option, announced late 2024) and Redis active-active with CRDTs, make the consistency choice explicit per table or per request.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(o,{items:[{title:`Strong consistency`,tagline:`Everyone sees the latest write`,points:[`Reads wait for or contact the leader / a quorum`,`Higher latency, can be unavailable during partitions`,`Simple mental model for developers`,`Examples: Spanner, etcd, ZooKeeper, RDBMS primary`]},{title:`Eventual consistency`,tagline:`Everyone sees it soon`,points:[`Ack after one or a few replicas, replicate async`,`Low latency, available during partitions`,`Stale reads and conflicts to handle`,`Examples: Cassandra, DynamoDB default, Riak, DNS`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`WhatsApp profile pictures`}),`. You change your picture. Your phone shows it immediately (read-your-writes). Some friends see the new one right away, others still see the old one for a little while. Nobody is harmed by the delay, and after a short time everyone sees the same picture. That is eventual consistency.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is eventual consistency?`,children:t.jsx(n.p,{children:`A consistency model where, if no new updates are made, all replicas eventually converge to the same value. Writes are acknowledged quickly and replicated asynchronously, so a read may briefly return stale data. It is the AP choice in CAP: high availability and low latency in exchange for temporary inconsistency.`})}),`
`,t.jsx(c,{q:`Give examples of eventually consistent systems.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DNS`}),`: record changes propagate as caches expire.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB`}),` default reads (strongly consistent reads are optional).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra`}),` with `,t.jsx(n.code,{children:`ONE`}),` or other non-overlapping consistency levels.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Riak, Couchbase, CouchDB`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Git`}),` clones, and social media counters and profile pictures.`]}),`
`]})}),`
`,t.jsx(c,{q:`What is the difference between strong and eventual consistency?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strong`}),`: after a write completes, every subsequent read anywhere returns it. Requires coordination (leader, quorum, consensus), so higher latency and possible unavailability during partitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eventual`}),`: reads may return older values for a while, but replicas converge. Lower latency, stays available, but the application must tolerate staleness and handle conflicts.`]}),`
`]})}),`
`,t.jsx(c,{q:`When would you choose eventual consistency?`,children:t.jsx(n.p,{children:`When availability and latency matter more than seeing the very latest value, and a short delay does not break a business rule: feeds, likes, view counts, profiles, product catalogs, carts, telemetry, analytics and caches. Also for multi-region and offline-capable apps, where waiting for global coordination is too slow.`})}),`
`,t.jsxs(c,{q:`How are conflicts resolved in eventually consistent systems?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Last-write-wins`}),`: keep the highest timestamp. Simple but can silently lose concurrent updates and depends on clock accuracy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector clocks`}),`: detect whether two versions are concurrent; return both (siblings) to the application.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Application merge`}),`: domain logic, for example union of shopping cart items.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CRDTs`}),`: data types that merge deterministically without coordination (counters, sets, text).`]}),`
`]}),t.jsx(n.p,{children:`Convergence itself is driven by read repair, anti-entropy with Merkle trees and hinted handoff.`})]}),`
`,t.jsx(c,{q:`Is eventual consistency always acceptable?`,children:t.jsxs(n.p,{children:[`No. It is unacceptable wherever a stale read can violate an invariant: `,t.jsx(n.strong,{children:`bank balances, payments, inventory and stock reservations, seat booking, unique usernames, locks and leader election`}),`. Two customers could buy the last item, or money could be spent twice. Those paths need strong consistency (single leader, consensus, transactions), even if the rest of the system is eventually consistent.`]})}),`
`,t.jsx(c,{q:`Explain quorum reads and writes. Why does R + W > N matter?`,children:t.jsxs(n.p,{children:[`With `,t.jsx(n.code,{children:`N`}),` replicas, a write is acknowledged by `,t.jsx(n.code,{children:`W`}),` and a read contacts `,t.jsx(n.code,{children:`R`}),`. If `,t.jsx(n.code,{children:`R + W > N`}),`, any read set must overlap any write set by at least one replica, so the read sees the newest version (the coordinator picks it by version or timestamp and repairs the others). For `,t.jsx(n.code,{children:`N = 3`}),`, `,t.jsx(n.code,{children:`W = 2, R = 2`}),` tolerates one node down for both reads and writes. Lower `,t.jsx(n.code,{children:`R`}),` or `,t.jsx(n.code,{children:`W`}),` gives faster, more available, but eventually consistent behaviour.`]})}),`
`,t.jsxs(c,{q:`What are read-your-writes and monotonic reads, and how do you implement them?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read-your-writes`}),`: a user always sees their own updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monotonic reads`}),`: a user never sees data go backwards in time.`]}),`
`]}),t.jsx(n.p,{children:`Implement by routing a user's session to the same replica (sticky), reading from the leader for a short window after a write, or tracking a version or timestamp per session and only reading from replicas that have caught up to it.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Eventual consistency = `,t.jsx(n.strong,{children:`fast, available writes; replicas converge later`}),`. In interviews, explain the async replication flow, tune it with quorums (`,t.jsx(n.code,{children:`R + W > N`}),`), name the convergence tools (read repair, Merkle-tree anti-entropy, hinted handoff), pick a conflict strategy (LWW, vector clocks, CRDTs) and say clearly where you would `,t.jsx(n.strong,{children:`not`}),` use it: money and inventory.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};