import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Consistency Models`,summary:`The contract a distributed database makes about which values a read is allowed to return, from strict real-time order down to eventually the same.`,level:`Advanced`,tags:[`linearizability`,`sequential`,`causal`,`read-your-writes`,`monotonic reads`,`eventual`,`Spanner`,`DynamoDB`,`Cassandra`,`MongoDB`],order:9};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A consistency model is a promise about `,t.jsx(n.strong,{children:`what a read may return`}),` when data is replicated. At the strong end, `,t.jsx(n.strong,{children:`linearizability`}),` makes the whole cluster behave like one copy updated at a single instant. At the weak end, `,t.jsx(n.strong,{children:`eventual consistency`}),` only promises replicas converge some time later. In between sit `,t.jsx(n.strong,{children:`sequential`}),`, `,t.jsx(n.strong,{children:`causal`}),` and the per-client `,t.jsx(n.strong,{children:`session guarantees`}),` (read-your-writes, monotonic reads). Stronger models are easier to program against but cost latency and availability.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`When data lives on several replicas, two clients can read different values at the same moment. A `,t.jsx(n.strong,{children:`consistency model`}),` is the rule that says which of those outcomes are legal.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`It is a `,t.jsx(n.strong,{children:`contract between the storage system and the application`}),`. The database promises to only produce histories allowed by the model; the developer writes code assuming it.`]}),`
`,t.jsxs(n.li,{children:[`Models are defined over `,t.jsx(n.strong,{children:`single objects`}),` (a key, a register) for replication consistency, or over `,t.jsx(n.strong,{children:`transactions`}),` for isolation levels. The two families meet in `,t.jsx(n.strong,{children:`strict serializability`}),`.`]}),`
`,t.jsx(n.li,{children:`Stronger model = fewer surprising outcomes = more coordination between replicas.`}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correctness bugs hide here.`}),` A user who saves a profile and then sees the old name, a balance that goes backwards, a reply that appears before the question: each is a specific consistency anomaly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency and availability depend on it.`}),` Linearizable reads need a quorum or the leader. Eventual reads can go to the nearest replica. Under a network partition, CAP says a linearizable system must refuse some requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You pick it per request.`}),` Most modern databases let you choose per read or per write, so you need to know what each option actually guarantees.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-spectrum`,children:`The spectrum`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% From strongest (left) to weakest (right). Each model allows every history the one to its left allows, plus more.
flowchart LR
  SS["Strict serializability"] --> L["Linearizability"]
  L --> SQ["Sequential consistency"]
  SQ --> C["Causal consistency"]
  C --> PRAM["PRAM / FIFO"]
  PRAM --> E["Eventual consistency"]
  C -.- RYW["Read your writes"]
  C -.- MR["Monotonic reads"]
  C -.- MW["Monotonic writes"]
  C -.- WFR["Writes follow reads"]
`})}),`
`,t.jsxs(n.p,{children:[`The four dotted boxes are `,t.jsx(n.strong,{children:`session guarantees`}),`. Causal consistency is exactly what you get when all four hold together for every client.`]}),`
`,t.jsx(n.h3,{id:`linearizability`,children:`Linearizability`}),`
`,t.jsxs(n.p,{children:[`Every operation appears to take effect `,t.jsx(n.strong,{children:`atomically at one instant`}),` between its start and its end, and that order respects `,t.jsx(n.strong,{children:`real time`}),`. Once any client has seen a write, every later read (by anyone) sees it or something newer.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Behaves like a single copy of the data.`}),`
`,t.jsx(n.li,{children:`Needed for locks, leader election, unique usernames, compare-and-set counters.`}),`
`,t.jsx(n.li,{children:`Cost: every read and write coordinates with a leader or a majority. Cannot stay available on the minority side of a partition.`}),`
`]}),`
`,t.jsx(n.h3,{id:`sequential-consistency`,children:`Sequential consistency`}),`
`,t.jsxs(n.p,{children:[`All clients see operations in `,t.jsx(n.strong,{children:`one total order`}),`, and each client's own operations appear in the order it issued them. Unlike linearizability, that order does `,t.jsx(n.strong,{children:`not`}),` have to match wall-clock time: a read may return a slightly old value as long as everyone agrees on the same sequence. ZooKeeper reads behave this way (writes are linearizable, reads from a follower may lag until you call `,t.jsx(n.code,{children:`sync`}),`).`]}),`
`,t.jsx(n.h3,{id:`causal-consistency`,children:`Causal consistency`}),`
`,t.jsxs(n.p,{children:[`Operations that are `,t.jsx(n.strong,{children:`causally related`}),` (A happened before B because B read A, or the same client did A then B) are seen by everyone in that order. `,t.jsx(n.strong,{children:`Concurrent`}),` operations may be seen in different orders on different replicas.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Example: a comment and its reply. Everyone sees the comment before the reply, but two unrelated comments may appear in either order.`}),`
`,t.jsxs(n.li,{children:[`It is the strongest model that can stay `,t.jsx(n.strong,{children:`available during partitions`}),`, which is why it is popular for geo-replicated systems.`]}),`
`,t.jsx(n.li,{children:`Implemented with version vectors or dependency tracking (see Clocks, Lamport & Vector Clocks).`}),`
`]}),`
`,t.jsx(n.h3,{id:`session-guarantees`,children:`Session guarantees`}),`
`,t.jsx(n.p,{children:`Defined per client session rather than globally (Terry et al., Bayou, 1994):`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Guarantee`}),t.jsx(n.th,{children:`Promise`}),t.jsx(n.th,{children:`Anomaly it prevents`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read your writes`}),t.jsx(n.td,{children:`After you write, your reads see that write or newer`}),t.jsx(n.td,{children:`Saving a profile, refreshing, seeing the old one`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Monotonic reads`}),t.jsx(n.td,{children:`Once you saw version N, you never see anything older`}),t.jsx(n.td,{children:`A like count that jumps 10 → 12 → 10 between refreshes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Monotonic writes`}),t.jsx(n.td,{children:`Your writes are applied everywhere in the order you made them`}),t.jsx(n.td,{children:`Password change applied before the account creation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Writes follow reads`}),t.jsx(n.td,{children:`A write you make after reading X is ordered after X`}),t.jsx(n.td,{children:`A reply stored on a replica that has not seen the post yet`})]})]})]}),`
`,t.jsx(n.h3,{id:`eventual-consistency`,children:`Eventual consistency`}),`
`,t.jsxs(n.p,{children:[`If writes stop, all replicas `,t.jsx(n.strong,{children:`eventually`}),` return the same value. There is no bound on how long, and no promise about what you read meanwhile. Conflicts are settled by last-write-wins, version vectors or CRDTs. See Eventual Consistency for the full treatment.`]}),`
`,t.jsx(n.h2,{id:`linearizability-vs-serializability`,children:`Linearizability vs serializability`}),`
`,t.jsx(n.p,{children:`These two words sound alike and are often confused.`}),`
`,t.jsx(i,{items:[{title:`Linearizability`,tagline:`Recency guarantee on single objects`,points:[`About one key or register at a time`,`Respects real-time order`,`Says nothing about multi-key transactions`,`Example: an etcd key, a DynamoDB strongly consistent GetItem`]},{title:`Serializability`,tagline:`Isolation guarantee on transactions`,points:[`Transactions behave as if run one after another`,`The serial order may differ from real time`,`A read-only transaction may legally see stale data`,`Example: PostgreSQL SERIALIZABLE isolation`]},{title:`Strict serializability`,tagline:`Both at once`,points:[`Serializable, and the order matches real time`,`Spanner calls this external consistency`,`Also offered by FoundationDB`,`CockroachDB is serializable with linearizable single keys, not strict across keys`]}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two families of models meet at strict serializability
flowchart TB
  SS["Strict serializability<br/>transactions + real time"]
  SER["Serializability<br/>multi-object, no real time"]
  LIN["Linearizability<br/>single object, real time"]
  SI["Snapshot isolation"]
  SEQ["Sequential consistency"]
  SS --> SER
  SS --> LIN
  SER --> SI
  LIN --> SEQ
`})}),`
`,t.jsx(n.h2,{id:`how-it-works-what-real-databases-offer`,children:`How it works: what real databases offer`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`System`}),t.jsx(n.th,{children:`Default`}),t.jsx(n.th,{children:`Stronger option`}),t.jsx(n.th,{children:`How the strong option works`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Google Spanner`}),t.jsx(n.td,{children:`External consistency (strict serializability)`}),t.jsx(n.td,{children:`Already strongest; stale reads are opt-in`}),t.jsx(n.td,{children:`TrueTime timestamps plus commit wait, Paxos per split`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Amazon DynamoDB`}),t.jsx(n.td,{children:`Eventually consistent reads`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ConsistentRead: true`}),` on GetItem, Query, Scan`]}),t.jsx(n.td,{children:`Read goes to the partition leader. Not available on global secondary indexes, costs twice the read capacity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DynamoDB global tables`}),t.jsx(n.td,{children:`Multi-Region eventual (last writer wins)`}),t.jsx(n.td,{children:`Multi-Region strong consistency (MRSC, 2025)`}),t.jsx(n.td,{children:`Writes replicated synchronously to other Regions before ack`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache Cassandra`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ONE`}),` / `,t.jsx(n.code,{children:`LOCAL_ONE`})]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`QUORUM`}),`, `,t.jsx(n.code,{children:`LOCAL_QUORUM`}),`, `,t.jsx(n.code,{children:`ALL`}),`, `,t.jsx(n.code,{children:`SERIAL`}),` for Paxos LWT`]}),t.jsxs(n.td,{children:[`Tunable: strong when `,t.jsx(n.code,{children:`R + W > RF`}),`, per query`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MongoDB`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`w: majority`}),` writes (since 5.0), `,t.jsx(n.code,{children:`local`}),` read concern`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`readConcern: majority`}),`, `,t.jsx(n.code,{children:`linearizable`}),`, causally consistent sessions`]}),t.jsx(n.td,{children:`Majority commit point in the replica set; linearizable reads confirm the primary is still primary`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Azure Cosmos DB`}),t.jsx(n.td,{children:`Session`}),t.jsx(n.td,{children:`Strong, bounded staleness, session, consistent prefix, eventual`}),t.jsx(n.td,{children:`Five named levels chosen per account, relaxable per request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PostgreSQL with replicas`}),t.jsx(n.td,{children:`Primary is serializable if asked; async replicas lag`}),t.jsxs(n.td,{children:[`Synchronous replication with `,t.jsx(n.code,{children:`remote_apply`})]}),t.jsx(n.td,{children:`Commit waits until standby has applied the WAL`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cassandra tunable consistency with RF = 3: W = QUORUM and R = QUORUM overlap on at least one replica
sequenceDiagram
  autonumber
  participant C as Client
  participant CO as Coordinator
  participant A as Replica A
  participant B as Replica B
  participant R3 as Replica C
  C->>CO: INSERT, consistency level QUORUM
  CO->>A: write v2
  CO->>B: write v2
  CO->>R3: write v2 (slow)
  A-->>CO: ack
  B-->>CO: ack
  CO-->>C: success after 2 of 3
  C->>CO: SELECT, consistency level QUORUM
  CO->>B: read
  CO->>R3: read
  B-->>CO: v2
  R3-->>CO: v1
  Note over CO: newest timestamp wins, read repair sends v2 to Replica C
  CO-->>C: v2
`})}),`
`,t.jsx(n.h2,{id:`walkthrough-a-read-your-writes-violation-and-its-fix`,children:`Walkthrough: a read-your-writes violation and its fix`}),`
`,t.jsxs(n.p,{children:[`The most common anomaly in real apps. A user writes to the primary, the next read goes to an async replica that has not caught up, and the user sees their own change disappear. The fix shown here is a `,t.jsx(n.strong,{children:`causality token`}),`: the write returns its log position (PostgreSQL LSN), and reads are only served by a replica that has replayed at least that far.`]}),`
`,t.jsx(c,{title:`Stale replica read, then fixed with an LSN token`,height:320,nodes:[{id:`client`,label:`Browser`,sub:`user Ana`,x:10,y:50,kind:`client`},{id:`api`,label:`Profile API`,sub:`read/write split`,x:38,y:50,kind:`service`},{id:`primary`,label:`PostgreSQL`,sub:`primary`,x:76,y:18,kind:`db`},{id:`replica`,label:`PostgreSQL`,sub:`async replica`,x:76,y:82,kind:`db`}],steps:[{from:`client`,to:`api`,label:`PUT /profile name=Ana`,detail:`Ana fixes a typo in her display name. The API sends all writes to the primary.`},{from:`api`,to:`primary`,label:`UPDATE users SET name='Ana'`,detail:`The primary commits the row and writes it to its write-ahead log.`},{from:`primary`,to:`api`,label:`COMMIT, lsn 0/5A01`,tone:`ok`,detail:`The API asks for pg_current_wal_lsn() after commit, so it knows the log position of this write.`},{from:`api`,to:`client`,label:`200 OK + cookie min_lsn=0/5A01`,tone:`ok`,detail:`The response carries the LSN as a causality token. The client sends it back on later requests.`},{from:`primary`,to:`replica`,label:`WAL stream (2 s behind)`,tone:`warn`,detail:`Replication is asynchronous. The replica is busy and has only replayed up to 0/59F0.`},{from:`client`,to:`api`,label:`GET /profile + min_lsn`,detail:`Ana refreshes the page. Reads normally go to the replica to offload the primary.`},{from:`api`,to:`replica`,label:`SELECT name, replay_lsn`,detail:`The API reads the row together with pg_last_wal_replay_lsn() in the same query.`},{from:`replica`,to:`api`,label:`'Anna', replay_lsn 0/59F0`,tone:`bad`,detail:`Old name. Without the token check, the API would return this and Ana would see her edit vanish. That is a read-your-writes violation.`},{from:`api`,to:`primary`,label:`replica behind token, retry`,tone:`warn`,detail:`The API compares 0/59F0 with min_lsn 0/5A01, sees the replica is behind, and re-runs the read on the primary.`},{from:`primary`,to:`api`,label:`name = 'Ana'`,tone:`ok`,detail:`The primary returns the new value and the API sends it to Ana. Other users without a token keep reading from the replica.`}]}),`
`,t.jsx(n.p,{children:`Other ways to get read-your-writes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sticky reads to the primary`}),` for a short window (for example 5 seconds) after a user writes. Simple, but sends more load to the primary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session stickiness to one replica`}),` gives monotonic reads, but not read-your-writes if writes go elsewhere.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database-native sessions`}),`: MongoDB causally consistent sessions pass an `,t.jsx(n.code,{children:`operationTime`}),` / `,t.jsx(n.code,{children:`clusterTime`}),` token; Cosmos DB session consistency passes a session token; Aurora and many proxies offer similar features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synchronous replication`}),` (`,t.jsx(n.code,{children:`synchronous_commit = remote_apply`}),`) removes the lag at the cost of write latency.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Session guarantees with a token: the client carries its causal position between requests
sequenceDiagram
  autonumber
  participant U as Client
  participant API as API
  participant P as Primary
  participant R as Replica
  U->>API: write
  API->>P: commit
  P-->>API: position T
  API-->>U: ok + token T
  U->>API: read with token T
  API->>R: is replay position at least T?
  alt replica caught up
    R-->>API: data at position T or newer
  else replica behind
    API->>P: read on primary
    P-->>API: data
  end
  API-->>U: value that includes own write
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-strong-models`,children:`Advantages and disadvantages of strong models`}),`
`,t.jsx(o,{pros:[`Linearizable and strictly serializable systems behave like one machine, so application code stays simple`,`Safe for locks, uniqueness checks, counters and money movement`,`No conflict resolution code needed`,`Easier to test and reason about`],cons:[`Every operation pays for coordination: a leader round trip or a quorum, often cross-region`,`Minority side of a partition must reject requests (CAP)`,`Lower throughput, higher tail latency`,`Weaker models need careful app design: tokens, idempotency, CRDTs`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Name the guarantee each feature needs.`}),` Payments and inventory: linearizable or strictly serializable. Feeds and counters: eventual. Profiles and settings: read-your-writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use session guarantees as the default middle ground.`}),` Most user-facing surprise comes from seeing your own write disappear, not from global ordering.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer per-request strength.`}),` DynamoDB `,t.jsx(n.code,{children:`ConsistentRead`}),`, Cassandra per-query levels and MongoDB read concerns let you pay for strength only where needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not confuse isolation with replication consistency.`}),` A serializable primary with async replicas still returns stale reads from the replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test with fault injection.`}),` Jepsen-style tests (partitions, clock skew, pauses) regularly find databases not meeting their documented model.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Spanner`}),`: external consistency for global transactions, used by Google Ads and Gmail metadata.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon S3`}),`: moved to strong read-after-write consistency for all objects in December 2020, removing a classic eventual consistency gotcha.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Social feeds`}),`: likes and view counts are eventually consistent; your own posts use read-your-writes so you always see them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banking ledgers`}),`: strictly serializable transactions so a transfer is never seen half-applied.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strong consistency across regions is becoming a managed feature.`}),` DynamoDB global tables added multi-Region strong consistency (announced at re:Invent 2024, generally available in 2025), and Amazon Aurora DSQL (generally available in 2025) offers active-active multi-Region SQL with strong consistency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weaker isolation as an opt-in in strong databases.`}),` CockroachDB, serializable by default, added Read Committed isolation (generally available in 2024) for apps migrating from PostgreSQL that expect it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Precise clocks make strong reads cheaper.`}),` Cloud time services with microsecond-level error bounds (for example Amazon Time Sync with ClockBound) let new databases use TrueTime-style timestamps instead of extra coordination round trips.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jepsen-style verification is mainstream.`}),` Vendors increasingly publish independent consistency analyses, and tools like Elle check transactional histories for anomalies automatically.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Consistency model`}),t.jsx(n.th,{children:`Isolation level`}),t.jsx(n.th,{children:`CAP consistency`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Question it answers`}),t.jsx(n.td,{children:`Which value may a read return across replicas?`}),t.jsx(n.td,{children:`How do concurrent transactions interfere?`}),t.jsx(n.td,{children:`Can every node answer with the latest value during a partition?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unit`}),t.jsx(n.td,{children:`Single object or session`}),t.jsx(n.td,{children:`Transaction`}),t.jsx(n.td,{children:`Whole system under partition`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Linearizable, causal, eventual`}),t.jsx(n.td,{children:`Serializable, snapshot, read committed`}),t.jsx(n.td,{children:`C in CAP means linearizable`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A shared `,t.jsx(n.strong,{children:`whiteboard`}),` in one room is linearizable: everyone sees the same thing the moment it is written. Copies of the whiteboard mailed to branch offices are eventually consistent. If each branch keeps letters in the order they reference each other, that is causal. If you always phone the office where you last wrote, you get read-your-writes.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`What is the difference between linearizability and serializability?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Linearizability`}),` is a recency guarantee for single objects: each operation takes effect at one instant between its start and end, so once a write is visible to anyone, all later reads see it.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Serializability`}),` is an isolation guarantee for multi-object transactions: the result equals some serial execution, but that order need not match real time, so a read-only transaction may see old data.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Strict serializability`}),` combines both. Spanner calls it external consistency.`]})]}),`
`,t.jsxs(s,{q:`A user updates their profile and immediately sees the old version. What is happening and how do you fix it?`,children:[t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`read-your-writes`}),` violation. The write went to the primary; the read went to an async replica that has not replayed it yet.`]}),t.jsx(n.p,{children:`Fixes, from cheapest to most expensive:`}),t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Route that user's reads to the primary for a few seconds after a write.`}),`
`,t.jsxs(n.li,{children:[`Return a `,t.jsx(n.strong,{children:`causality token`}),` (LSN, MongoDB `,t.jsx(n.code,{children:`clusterTime`}),`, Cosmos session token) and only read from replicas that have caught up to it.`]}),`
`,t.jsx(n.li,{children:`Update the client-side cache optimistically with the value it just wrote.`}),`
`,t.jsx(n.li,{children:`Synchronous replication, paying write latency.`}),`
`]})]}),`
`,t.jsx(s,{q:`Why is causal consistency considered a sweet spot?`,children:t.jsxs(n.p,{children:[`It is the `,t.jsx(n.strong,{children:`strongest model that remains available during a network partition`}),` (shown formally by Mahajan, Alvisi and Dahlin). It preserves the orderings humans notice (a reply after its question, an edit after its creation) while letting concurrent, unrelated writes proceed locally without cross-region coordination. The cost is tracking dependencies with version vectors or similar metadata.`]})}),`
`,t.jsx(s,{q:`How do DynamoDB strongly consistent reads work and what are their limits?`,children:t.jsxs(n.p,{children:[`Setting `,t.jsx(n.code,{children:`ConsistentRead: true`}),` makes the read go to the leader replica of the partition, which has every acknowledged write. It costs `,t.jsx(n.strong,{children:`twice the read capacity`}),` of an eventually consistent read, can have higher latency, and is `,t.jsx(n.strong,{children:`not supported on global secondary indexes`}),` (they are updated asynchronously). For global tables, cross-Region reads were eventually consistent until the multi-Region strong consistency mode was added in 2025.`]})}),`
`,t.jsx(s,{q:`In Cassandra with RF = 3, which read and write consistency levels give strong reads?`,children:t.jsxs(n.p,{children:[`Any combination where `,t.jsx(n.code,{children:`R + W > RF`}),`, so the read and write sets overlap on at least one replica: `,t.jsx(n.code,{children:`QUORUM`}),` + `,t.jsx(n.code,{children:`QUORUM`}),` (2 + 2 > 3), or `,t.jsx(n.code,{children:`ONE`}),` writes with `,t.jsx(n.code,{children:`ALL`}),` reads, or `,t.jsx(n.code,{children:`ALL`}),` writes with `,t.jsx(n.code,{children:`ONE`}),` reads. With multiple data centres use `,t.jsx(n.code,{children:`LOCAL_QUORUM`}),` on both to stay strong within a DC without cross-DC latency. This gives up-to-date reads, but not full linearizability under concurrent writes; for compare-and-set use lightweight transactions (`,t.jsx(n.code,{children:`IF NOT EXISTS`}),`, Paxos, `,t.jsx(n.code,{children:`SERIAL`}),`).`]})}),`
`,t.jsxs(s,{q:`What do MongoDB read and write concerns control?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Write concern`}),` controls when a write is acknowledged: `,t.jsx(n.code,{children:`w: 1`}),` (primary only) can be rolled back after failover; `,t.jsx(n.code,{children:`w: majority`}),` (the default since 5.0) survives failover.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Read concern`}),` controls what a read sees: `,t.jsx(n.code,{children:`local`}),` returns the newest data on that node even if it may roll back; `,t.jsx(n.code,{children:`majority`}),` returns only majority-committed data; `,t.jsx(n.code,{children:`linearizable`}),` also confirms the primary is still primary before answering; `,t.jsx(n.code,{children:`snapshot`}),` is for transactions. `,t.jsx(n.strong,{children:`Causally consistent sessions`}),` add read-your-writes and monotonic reads across nodes.`]})]}),`
`,t.jsx(s,{q:`Is sequential consistency the same as linearizability?`,children:t.jsxs(n.p,{children:[`No. Both require one total order that respects each client's program order. `,t.jsx(n.strong,{children:`Linearizability`}),` additionally requires that order to match `,t.jsx(n.strong,{children:`real time`}),`. Under sequential consistency a client may read a value that is already overwritten, as long as all clients agree on the same sequence. ZooKeeper reads from followers are an example; calling `,t.jsx(n.code,{children:`sync`}),` before a read brings it up to date.`]})}),`
`,t.jsxs(s,{q:`How would you choose consistency levels for an e-commerce system?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inventory decrement and payment`}),`: linearizable or strictly serializable (conditional writes, transactions) to avoid overselling or double charging.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cart and profile`}),`: read-your-writes via session tokens or primary reads after writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Product catalogue, reviews, recommendations`}),`: eventual, served from replicas and caches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Order history`}),`: monotonic reads so orders never disappear between refreshes.`]}),`
`]}),t.jsx(n.p,{children:`The point is to pick per data type, not one level for the whole system.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Consistency models are a `,t.jsx(n.strong,{children:`spectrum of promises`}),`: linearizable (one copy, real time) → sequential → causal (plus session guarantees) → eventual. In interviews, name the anomaly you are preventing, say which model prevents it, and show how a real database exposes that choice per request.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};