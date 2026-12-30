import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Replication`,summary:`Keep copies of the same data on several servers so the system survives failures and serves more reads.`,level:`Core`,tags:[`primary-replica`,`multi-primary`,`leaderless`,`sync`,`async`,`semi-sync`,`replication lag`,`CDC`,`failover`],order:5};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Replication keeps `,t.jsx(n.strong,{children:`copies of the same data`}),` on multiple servers. It gives you `,t.jsx(n.strong,{children:`high availability`}),` (a replica takes over when the primary dies), `,t.jsx(n.strong,{children:`read scaling`}),` (spread reads over replicas) and `,t.jsx(n.strong,{children:`disaster recovery`}),` (a copy in another region). The core trade-off is `,t.jsx(n.strong,{children:`sync vs async`}),`: wait for replicas and pay latency, or don't wait and risk losing the latest writes.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Replication`}),` is copying and continuously syncing the same data across multiple servers (nodes). Every write applied on one node is shipped to the others, so each copy converges to the same state.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Writes go to the primary, reads spread across replicas
flowchart LR
  APP([Application]) -->|writes| P[("Primary")]
  APP -->|reads| R1[("Replica 1")]
  APP -->|reads| R2[("Replica 2")]
  P -->|"replication log (WAL / binlog)"| R1
  P -->|"replication log (WAL / binlog)"| R2
`})}),`
`,t.jsx(n.h2,{id:`why-replication-matters`,children:`Why replication matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: if the primary fails, a replica is promoted and the service keeps running.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault tolerance`}),`: a disk or machine failure does not lose data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disaster recovery`}),`: a replica in another region survives a whole-region outage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read scalability`}),`: reporting, search and feed reads go to replicas, freeing the primary for writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geo-distribution`}),`: replicas near users cut read latency.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`types-of-replication`,children:`Types of replication`}),`
`,t.jsx(n.h3,{id:`by-timing-sync-async-semi-sync`,children:`By timing: sync, async, semi-sync`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Mode`}),t.jsx(n.th,{children:`Primary commits when`}),t.jsx(n.th,{children:`Latency`}),t.jsx(n.th,{children:`Data loss on primary crash`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Synchronous`}),t.jsx(n.td,{children:`All (or a quorum of) replicas confirm`}),t.jsx(n.td,{children:`Higher, bounded by slowest required replica`}),t.jsx(n.td,{children:`None for acknowledged writes`}),t.jsx(n.td,{children:`Financial systems, ledgers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Asynchronous`}),t.jsx(n.td,{children:`Primary has written locally`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Recent writes not yet shipped are lost`}),t.jsx(n.td,{children:`Social feeds, analytics, most web apps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semi-synchronous`}),t.jsx(n.td,{children:`At least one replica has received the change`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Very small, usually none`}),t.jsx(n.td,{children:`MySQL production setups, a common default`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant P as Primary
  participant R as Replica
  Note over C,R: Synchronous
  C->>P: INSERT
  P->>R: Ship change
  R-->>P: ACK (durable)
  P-->>C: Commit OK
  Note over C,R: Asynchronous
  C->>P: INSERT
  P-->>C: Commit OK
  P->>R: Ship change later
  Note over P,R: If P crashes here, the write is lost
`})}),`
`,t.jsxs(n.p,{children:[`Semi-sync sits in between: the primary waits until one replica has `,t.jsx(n.strong,{children:`received`}),` (not necessarily applied) the change, then commits. If no replica answers within a timeout, MySQL falls back to async.`]}),`
`,t.jsxs(n.p,{children:[`Walk through one semi-synchronous commit in MySQL (lossless `,t.jsx(n.code,{children:`AFTER_SYNC`}),` mode, the default), where the binlog plays the role of the replication log, with one semi-sync replica and one async replica.`]}),`
`,t.jsx(c,{title:`MySQL semi-sync commit with one async replica`,height:360,nodes:[{id:`client`,label:`App`,sub:`checkout service`,x:9,y:50,kind:`service`},{id:`p`,label:`Primary`,sub:`MySQL · binlog`,x:40,y:50,kind:`db`},{id:`ra`,label:`Replica A`,sub:`semi-sync · same region`,x:82,y:18,kind:`db`},{id:`rb`,label:`Replica B`,sub:`async · other region`,x:82,y:82,kind:`db`}],steps:[{from:`client`,to:`p`,label:`INSERT INTO orders ... COMMIT`,detail:`The app commits a transaction on the primary.`},{from:`p`,to:`p`,label:`InnoDB prepare, binlog write + fsync`,detail:`The primary prepares the transaction in InnoDB, writes it to the binary log and syncs it to disk. The change is durable locally but not yet visible.`},{from:`p`,to:`ra`,label:`binlog event GTID ...:1043`,detail:`The binlog dump thread streams the event to every replica. Replica A is the one the primary will wait for.`},{from:`ra`,to:`ra`,label:`write to relay log + fsync`,detail:`Replica A stores the event in its relay log. It has not applied it yet; it only needs to have received it.`},{from:`ra`,to:`p`,label:`semi-sync ACK`,tone:`ok`,detail:`The ACK means at least two machines now hold the transaction. If no ACK arrives within rpl_semi_sync_source_timeout (10 s by default), the primary falls back to async.`},{from:`p`,to:`p`,label:`commit in InnoDB`,detail:`Only now does the transaction commit in the storage engine and become visible to other sessions.`},{from:`p`,to:`client`,label:`OK`,tone:`ok`,detail:`The app gets its acknowledgement. If the primary dies now, Replica A can be promoted without losing this order.`},{from:`p`,to:`rb`,label:`binlog events (no wait)`,tone:`warn`,detail:`Replica B received the same stream, but the primary never waits for it. Across regions it may be a few hundred milliseconds or more behind.`},{from:`rb`,to:`rb`,label:`apply relay log, lag → 0`,detail:`Replica B applies events in order and catches up. Reads sent to it in the meantime can still see the old state.`}]}),`
`,t.jsx(n.h3,{id:`by-topology`,children:`By topology`}),`
`,t.jsx(i,{items:[{title:`Primary-replica`,tagline:`Single leader (master-slave)`,points:[`All writes go to one primary, replicas copy it`,`Simple, no write conflicts`,`Write throughput limited to one node`,`MySQL, PostgreSQL streaming, MongoDB replica sets, Redis`]},{title:`Multi-primary`,tagline:`Multi-leader (master-master)`,points:[`Several nodes accept writes, replicate to each other`,`Good for multi-region writes and offline clients`,`Write conflicts must be detected and resolved`,`MySQL Group Replication, Galera Cluster, BDR for Postgres`]},{title:`Leaderless`,tagline:`Peer-to-peer, quorum based`,points:[`Client writes to several replicas directly`,"Quorum rule `W + R > N` for overlap between reads and writes",`Read repair and anti-entropy heal stale copies`,`Cassandra, ScyllaDB, DynamoDB-style, Riak`]}]}),`
`,t.jsx(n.h3,{id:`by-what-is-shipped-physical-vs-logical`,children:`By what is shipped: physical vs logical`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Physical replication`}),t.jsx(n.th,{children:`Logical replication`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ships`}),t.jsx(n.td,{children:`Byte-level page changes (WAL blocks)`}),t.jsx(n.td,{children:`Row changes: insert, update, delete per table`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replica is`}),t.jsx(n.td,{children:`Exact copy, read-only`}),t.jsx(n.td,{children:`Independent database, can have extra tables and indexes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Versions`}),t.jsx(n.td,{children:`Same major version and platform`}),t.jsx(n.td,{children:`Can cross major versions (used for upgrades)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Granularity`}),t.jsx(n.td,{children:`Whole cluster`}),t.jsx(n.td,{children:`Selected tables (publications)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`PostgreSQL streaming replication, Aurora storage`}),t.jsx(n.td,{children:`PostgreSQL logical replication, MySQL row-based binlog, Debezium CDC`})]})]})]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`primary`}),` applies a write and records it in its `,t.jsx(n.strong,{children:`replication log`}),` (PostgreSQL WAL, MySQL binlog, MongoDB oplog).`]}),`
`,t.jsxs(n.li,{children:[`Replicas `,t.jsx(n.strong,{children:`pull or receive`}),` the log stream and replay it in order.`]}),`
`,t.jsx(n.li,{children:`Each replica tracks its position (LSN in Postgres, GTID in MySQL, optime in MongoDB).`}),`
`,t.jsxs(n.li,{children:[`The application or a proxy sends `,t.jsx(n.strong,{children:`writes to the primary`}),` and `,t.jsx(n.strong,{children:`reads to replicas`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`change-data-capture-cdc`,children:`Change data capture (CDC)`}),`
`,t.jsxs(n.p,{children:[`The same replication log can feed other systems. `,t.jsx(n.strong,{children:`CDC`}),` tools read the log and publish row changes as events.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% CDC: the database log becomes an event stream
flowchart LR
  DB[("PostgreSQL / MySQL")] -->|"WAL / binlog"| DZ["Debezium (Kafka Connect)"]
  DZ --> K[["Kafka topics"]]
  K --> ES["Search index"]
  K --> DW["Data warehouse"]
  K --> CA["Cache invalidation"]
`})}),`
`,t.jsx(n.p,{children:`This avoids dual writes from the application (write DB, then write Kafka), which break when one of the two fails.`}),`
`,t.jsx(n.h2,{id:`replication-lag-and-its-anomalies`,children:`Replication lag and its anomalies`}),`
`,t.jsx(n.p,{children:`With async replicas, a replica is always slightly behind. Usually milliseconds, but seconds or minutes under load. Lag causes three classic anomalies:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read-your-writes violation`}),`: a user updates their profile, refreshes, and sees the old value because the read hit a lagging replica.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monotonic reads violation`}),`: two reads hit different replicas, so the user sees a new comment, then it disappears.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistent prefix violation`}),`: an answer appears before the question it replies to, because they came from different partitions or replicas.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as User
  participant P as Primary
  participant R as Lagging replica
  U->>P: UPDATE name = 'Asha'
  P-->>U: OK
  P--)R: Change shipped (delayed)
  U->>R: SELECT name
  R-->>U: 'Ana' (old value)
  Note over U,R: Read-your-writes violated
`})}),`
`,t.jsx(n.p,{children:`Fixes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read from the primary after a write`}),`: for a short window (e.g. 5 to 10 seconds) or for the user's own data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sticky reads`}),`: pin each user to one replica so reads never go backwards (fixes monotonic reads).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Position tracking`}),`: remember the LSN or GTID of the user's last write, and only read from a replica that has replayed past it (MySQL `,t.jsx(n.code,{children:`WAIT_FOR_EXECUTED_GTID_SET`}),`, PostgreSQL `,t.jsx(n.code,{children:`pg_last_wal_replay_lsn()`}),`, MongoDB causal consistency sessions).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synchronous replicas`}),` for data that must never be stale.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failover-and-split-brain`,children:`Failover and split-brain`}),`
`,t.jsxs(n.p,{children:[`When the primary fails, a replica must be promoted. The risk is `,t.jsx(n.strong,{children:`split-brain`}),`: two nodes both believe they are primary and accept conflicting writes.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Failover with fencing to avoid two primaries
stateDiagram-v2
  [*] --> Healthy
  Healthy --> Suspected: heartbeats missed
  Suspected --> Healthy: heartbeat back
  Suspected --> Electing: quorum agrees primary is down
  Electing --> Fencing: pick most up-to-date replica
  Fencing --> Promoted: old primary fenced (STONITH, revoke VIP)
  Promoted --> Healthy: clients reconnect to new primary
`})}),`
`,t.jsxs(n.p,{children:[`Prevent split-brain with a `,t.jsx(n.strong,{children:`quorum`}),` (majority of nodes or an external consensus store such as etcd or ZooKeeper must agree), `,t.jsx(n.strong,{children:`fencing`}),` (shut down or isolate the old primary, revoke its virtual IP, bump an epoch or term number) and `,t.jsx(n.strong,{children:`odd-sized`}),` clusters. Tools: Patroni (PostgreSQL), Orchestrator (MySQL), Keepalived (VIP), MongoDB's built-in Raft-like elections.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`High availability: automatic failover to a replica`,`Read scaling: add replicas for read-heavy workloads`,`Disaster recovery with cross-region replicas`,`Lower read latency with replicas near users`,`Replicas can serve backups and analytics without loading the primary`],cons:[`Replication lag: stale reads with async replicas`,`Sync replication adds write latency and can stall on a slow replica`,`Write conflicts in multi-primary setups`,`Failover is tricky: split-brain, lost async writes`,`More storage and network cost, more nodes to operate`,`Does not scale writes in single-leader setups`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Combine `,t.jsx(n.strong,{children:`async replicas`}),` for read scaling with `,t.jsx(n.strong,{children:`semi-sync or one sync replica`}),` for durability.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor replication lag`}),` and alert on it; take lagging replicas out of the read pool.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`connection poolers or proxies with read routing`}),` (ProxySQL, PgBouncer with HAProxy, Pgpool-II, RDS Proxy) so the app does not hard-code hosts.`]}),`
`,t.jsxs(n.li,{children:[`Place replicas `,t.jsx(n.strong,{children:`across availability zones`}),`, and at least one `,t.jsx(n.strong,{children:`in another region`}),` for DR.`]}),`
`,t.jsxs(n.li,{children:[`In multi-primary setups, define `,t.jsx(n.strong,{children:`conflict resolution`}),` up front (last-write-wins, CRDTs, application merge) or avoid conflicts by routing each key's writes to one home region.`]}),`
`,t.jsxs(n.li,{children:[`Automate `,t.jsx(n.strong,{children:`failover with heartbeats and fencing`}),` (Patroni, Orchestrator, Keepalived), and practise it.`]}),`
`,t.jsxs(n.li,{children:[`Remember `,t.jsx(n.strong,{children:`replication is not a backup`}),`: a `,t.jsx(n.code,{children:`DROP TABLE`}),` replicates instantly. Keep point-in-time backups too.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook / Meta`}),`: MySQL with semi-sync replication across regions for years, later moved to a Raft-based MySQL replication (MySQL Raft) for safer automatic failover.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube`}),`: video metadata in MySQL (behind Vitess) with many read replicas serving the read-heavy load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB replica sets`}),`: one primary, secondaries, automatic elections when the primary is unreachable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fintech on PostgreSQL`}),`: synchronous standby in another zone for zero data loss, async replicas for reporting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra at Netflix`}),`: leaderless replication across regions with tunable consistency per query.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL logical replication keeps maturing.`}),` PostgreSQL 16 (2023) allowed logical decoding from standbys and parallel apply of large transactions. PostgreSQL 17 (2024) added failover-safe logical slots synced to standbys, `,t.jsx(n.code,{children:`pg_createsubscriber`}),` to turn a physical standby into a logical replica, and slot preservation across `,t.jsx(n.code,{children:`pg_upgrade`}),`. PostgreSQL 18 (2025) can replicate stored generated columns and reports logical replication conflicts in statistics views.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC is everywhere`}),`: Debezium 3.x, managed CDC in cloud services, and Kafka or Flink pipelines make the replication log the standard way to feed search, caches and warehouses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage-compute separation`}),`: Amazon Aurora replicates storage six ways across three AZs, and its read replicas share that storage, so replica lag is typically tens of milliseconds and adding a replica copies no data. Neon (acquired by Databricks in 2025) takes a similar approach for Postgres with a separate page server and WAL safekeepers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Active-active multi-region SQL`}),`: Amazon Aurora DSQL (GA 2025) offers strongly consistent multi-region writes, joining Spanner, CockroachDB and YugabyteDB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Terminology`}),`: MySQL 8.4 LTS (2024) completed the move from master/slave to source/replica in commands and variables.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Replication`}),t.jsx(n.th,{children:`Backup`}),t.jsx(n.th,{children:`Sharding`}),t.jsx(n.th,{children:`Clustering (e.g. Oracle RAC)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Purpose`}),t.jsx(n.td,{children:`Availability, read scaling`}),t.jsx(n.td,{children:`Recovery from mistakes and corruption`}),t.jsx(n.td,{children:`Scale writes and storage`}),t.jsx(n.td,{children:`Many compute nodes on one shared database`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data on each node`}),t.jsx(n.td,{children:`Full copy, kept live`}),t.jsx(n.td,{children:`Point-in-time snapshot`}),t.jsx(n.td,{children:`Subset of data`}),t.jsx(n.td,{children:`Shared storage, not copied`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Protects against bad deletes`}),t.jsx(n.td,{children:`No, they replicate`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write scaling`}),t.jsx(n.td,{children:`No (single leader)`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Limited, needs cache coordination`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`teacher writes notes on the board`}),` (primary) and students copy them into their notebooks (replicas). Anyone can read from a student's notebook, so the teacher is not swamped with questions. Fast writers are nearly up to date, slow ones lag a line or two (replication lag). If the teacher leaves, the student with the most complete notes takes over the board (failover). If two students both start writing on the board at once, that is split-brain.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is database replication?`,children:t.jsxs(n.p,{children:[`Copying the same data to multiple servers and keeping the copies in sync. One node (or several) accepts writes and ships its change log to the others. It is used for `,t.jsx(n.strong,{children:`high availability, fault tolerance, disaster recovery, read scaling and geo-distribution`}),`.`]})}),`
`,t.jsx(s,{q:`Synchronous vs asynchronous replication: what is the difference?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synchronous`}),`: the primary waits for replicas to confirm before telling the client the write succeeded. Strong durability, no loss on failover, but higher latency and a slow replica can block writes. Used in financial systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asynchronous`}),`: the primary commits immediately and ships changes afterwards. Fast, but replicas lag and a primary crash can lose recent writes. Used for social feeds and analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semi-synchronous`}),`: the primary waits for at least one replica to receive the change. A practical middle ground.`]}),`
`]})}),`
`,t.jsx(s,{q:`How is replication different from sharding?`,children:t.jsxs(n.p,{children:[`Replication `,t.jsx(n.strong,{children:`copies`}),` the same data to many nodes, improving availability and read throughput. Sharding `,t.jsx(n.strong,{children:`splits`}),` different data across nodes, improving write throughput and storage capacity. They are used together: each shard is a replica set.`]})}),`
`,t.jsxs(s,{q:`What happens when the primary fails?`,children:[t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Failure is detected through missed `,t.jsx(n.strong,{children:`heartbeats`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A replica, ideally the most up to date, is `,t.jsx(n.strong,{children:`promoted`}),` to primary (by Patroni, Orchestrator, MongoDB elections or the cloud provider).`]}),`
`,t.jsxs(n.li,{children:[`The old primary is `,t.jsx(n.strong,{children:`fenced`}),` so it cannot accept writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connections are updated`}),`: DNS, virtual IP, proxy or driver discovery points clients to the new primary.`]}),`
`,t.jsx(n.li,{children:`Other replicas re-point to the new primary.`}),`
`]}),t.jsxs(n.p,{children:[`With async replication, writes that never reached the promoted replica are `,t.jsx(n.strong,{children:`lost`}),`. Semi-sync or sync replicas reduce or eliminate that.`]})]}),`
`,t.jsx(s,{q:`What is master-master (multi-primary) replication and what are its problems?`,children:t.jsxs(n.p,{children:[`Several nodes accept writes and replicate changes to each other, often one per region, so users write locally. Problems: `,t.jsx(n.strong,{children:`write conflicts`}),` (the same row updated in two places), which need a resolution strategy such as last-write-wins, CRDTs or application merge logic. Also harder to reason about, auto-increment collisions, and replication loops. MySQL Group Replication and Galera use certification to reject conflicting transactions. A common safer pattern is to give each key a `,t.jsx(n.strong,{children:`home region`}),` for writes.`]})}),`
`,t.jsxs(s,{q:`How do you monitor replication lag?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database views`}),`: `,t.jsx(n.code,{children:`SHOW REPLICA STATUS`}),` (`,t.jsx(n.code,{children:`Seconds_Behind_Source`}),`) in MySQL, `,t.jsx(n.code,{children:`pg_stat_replication`}),` (`,t.jsx(n.code,{children:`replay_lag`}),`, LSN diff) in PostgreSQL, `,t.jsx(n.code,{children:`rs.printSecondaryReplicationInfo()`}),` in MongoDB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Heartbeat tables`}),`: `,t.jsx(n.strong,{children:`pt-heartbeat`}),` writes a timestamp on the primary and measures when it appears on replicas, which is more accurate than built-in counters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Orchestrator`}),` for MySQL topology and lag.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prometheus exporters with Grafana dashboards`}),` and alerts on thresholds.`]}),`
`]}),t.jsx(n.p,{children:`Remove replicas from the read pool when lag passes a limit.`})]}),`
`,t.jsx(s,{q:`A user updates their profile and the page still shows the old value. Why, and how do you fix it?`,children:t.jsxs(n.p,{children:[`The read went to an `,t.jsx(n.strong,{children:`async replica`}),` that had not yet replayed the write: a `,t.jsx(n.strong,{children:`read-your-writes`}),` violation caused by replication lag. Fixes: read the user's own data from the `,t.jsx(n.strong,{children:`primary`}),` for a short window after a write, track the `,t.jsx(n.strong,{children:`LSN or GTID`}),` of the write and read only from replicas that have reached it, or use `,t.jsx(n.strong,{children:`sticky sessions`}),` to one replica plus a sync path for the critical data.`]})}),`
`,t.jsx(s,{q:`What is split-brain and how do you prevent it?`,children:t.jsxs(n.p,{children:[`Split-brain is when a network partition leaves two nodes both acting as primary, each accepting writes, so data diverges. Prevent it with `,t.jsx(n.strong,{children:`quorum-based`}),` leader election (a majority must agree, using etcd, ZooKeeper or Raft), `,t.jsx(n.strong,{children:`fencing`}),` the old primary (STONITH, revoking its virtual IP, epoch or term numbers that make stale leaders' writes rejected), and odd-sized clusters so a majority always exists on one side.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Replication = `,t.jsx(n.strong,{children:`same data, many copies`}),`, for availability and read scale. In interviews, state the topology (single leader, multi-leader, leaderless), sync vs async and its data-loss window, how you handle lag (read-your-writes), and how failover avoids split-brain. Replication is not a backup.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};