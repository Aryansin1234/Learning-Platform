import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Kafka Deep Dive`,summary:`How Kafka actually stores, replicates and delivers events: partitions and segments, ISR and acks, consumer groups, transactions, compaction and KRaft.`,level:`Advanced`,tags:[`Kafka`,`partitions`,`ISR`,`acks=all`,`consumer groups`,`exactly-once`,`log compaction`,`KRaft`,`tiered storage`,`share groups`],order:5};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Kafka is a `,t.jsx(n.strong,{children:`distributed, replicated, append-only log`}),`. Topics are split into `,t.jsx(n.strong,{children:`partitions`}),`, each partition has one `,t.jsx(n.strong,{children:`leader`}),` and some `,t.jsx(n.strong,{children:`followers`}),`, and a write is safe once every `,t.jsx(n.strong,{children:`in-sync replica`}),` has it (`,t.jsx(n.code,{children:`acks=all`}),` with `,t.jsx(n.code,{children:`min.insync.replicas=2`}),`). Consumers in a `,t.jsx(n.strong,{children:`group`}),` split partitions between them and track their own `,t.jsx(n.strong,{children:`offsets`}),`. On top of that sit idempotent producers, transactions for exactly-once, log compaction, and since Kafka 4.0 a ZooKeeper-free `,t.jsx(n.strong,{children:`KRaft`}),` control plane.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Apache Kafka`}),` is an open-source event streaming platform, created at LinkedIn and open-sourced in 2011. It stores streams of records durably, in order, and lets many independent applications read them at their own pace.`]}),`
`,t.jsx(n.p,{children:`Core vocabulary:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Broker`}),`: one Kafka server. A cluster has several.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Topic`}),`: a named stream of records, for example `,t.jsx(n.code,{children:`orders`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition`}),`: an ordered, append-only log. A topic has one or more partitions spread across brokers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offset`}),`: a record's position in its partition (0, 1, 2, ...). Offsets are never reused.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Record`}),`: key, value, headers and timestamp. The key decides the partition.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Producer / consumer`}),`: clients that write and read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Controller`}),`: the component that manages cluster metadata (which broker leads which partition). In Kafka 4.x this is a `,t.jsx(n.strong,{children:`KRaft`}),` quorum.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One topic, 3 partitions, replication factor 3: each broker leads one partition and follows the others
flowchart LR
  subgraph B1 ["Broker 1"]
    P0L["orders-0 LEADER"]
    P1F1["orders-1 follower"]
    P2F1["orders-2 follower"]
  end
  subgraph B2 ["Broker 2"]
    P1L["orders-1 LEADER"]
    P0F2["orders-0 follower"]
    P2F2["orders-2 follower"]
  end
  subgraph B3 ["Broker 3"]
    P2L["orders-2 LEADER"]
    P0F3["orders-0 follower"]
    P1F3["orders-1 follower"]
  end
  P0L -. replicate .-> P0F2
  P0L -. replicate .-> P0F3
  CTRL[("KRaft controller quorum")] -->|"leader + ISR metadata"| B1
  CTRL --> B2
  CTRL --> B3
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: sequential disk writes, page cache reads, batching, compression and zero-copy transfer let a modest cluster handle millions of records per second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replay`}),`: data stays for days, weeks or forever. A new service can read history from offset 0; a buggy consumer can rewind and reprocess.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out without copies`}),`: ten consumer groups read the same partitions independently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ordering per key`}),`: all events for `,t.jsx(n.code,{children:`order-42`}),` land in one partition and are read in order.`]}),`
`,t.jsx(n.li,{children:`It is the backbone of CDC pipelines, event-driven microservices, stream processing and log aggregation, so interviewers expect you to know how it really works.`}),`
`]}),`
`,t.jsx(n.h2,{id:`storage-partitions-segments-and-offsets`,children:`Storage: partitions, segments and offsets`}),`
`,t.jsxs(n.p,{children:[`Each partition is a directory on disk, split into `,t.jsx(n.strong,{children:`segments`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{children:`orders-0/
  00000000000000000000.log        # records, offsets 0 .. 1,048,575
  00000000000000000000.index      # offset -> byte position (sparse)
  00000000000000000000.timeindex  # timestamp -> offset (sparse)
  00000000000001048576.log        # active segment, only this one is appended to
  00000000000001048576.index
  00000000000001048576.timeindex
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`File names are the `,t.jsx(n.strong,{children:`base offset`}),` of the segment. To find offset N, Kafka picks the segment by name, then uses the sparse index to jump near the record.`]}),`
`,t.jsxs(n.li,{children:[`Only the newest `,t.jsx(n.strong,{children:`active segment`}),` is written. A new one is rolled when it reaches `,t.jsx(n.code,{children:`segment.bytes`}),` (default 1 GiB) or `,t.jsx(n.code,{children:`segment.ms`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention and compaction work on whole closed segments`}),`, which is why deletes are cheap: Kafka just deletes files.`]}),`
`,t.jsxs(n.li,{children:[`Reads mostly come from the OS `,t.jsx(n.strong,{children:`page cache`}),`, and Kafka uses `,t.jsx(n.code,{children:`sendfile`}),` (zero-copy) to send bytes from disk to the network without copying them through the JVM (not possible when TLS is on).`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`7 days`,label:`default retention.ms`},{value:`1 GiB`,label:`default segment.bytes`},{value:`30 s`,label:`default replica.lag.time.max.ms`},{value:`RF 3, min ISR 2`,label:`common durable setup`}]}),`
`,t.jsx(n.h2,{id:`replication-leader-isr-and-high-watermark`,children:`Replication: leader, ISR and high watermark`}),`
`,t.jsxs(n.p,{children:[`Every partition has a `,t.jsx(n.strong,{children:`replication factor`}),` (RF, usually 3). One replica is the `,t.jsx(n.strong,{children:`leader`}),`; all produce and (by default) consume traffic goes to it. `,t.jsx(n.strong,{children:`Followers`}),` continuously send `,t.jsx(n.code,{children:`Fetch`}),` requests to the leader, exactly like consumers, and append what they get.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LEO (log end offset)`}),`: the next offset a replica will write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ISR (in-sync replicas)`}),`: the leader plus followers that have caught up within `,t.jsx(n.code,{children:`replica.lag.time.max.ms`}),`. A follower that falls behind is removed from the ISR; when it catches up it is added back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High watermark (HW)`}),`: the highest offset that `,t.jsx(n.strong,{children:`every ISR member`}),` has replicated. Only records below the HW are `,t.jsx(n.strong,{children:`committed`}),`: consumers can read them and they survive a leader failure.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`acks-and-mininsyncreplicas`,children:`acks and min.insync.replicas`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsxs(n.th,{children:[`Producer `,t.jsx(n.code,{children:`acks`})]}),t.jsx(n.th,{children:`Leader replies when`}),t.jsx(n.th,{children:`Durability`}),t.jsx(n.th,{children:`Latency`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`0`})}),t.jsx(n.td,{children:`Never (fire and forget)`}),t.jsx(n.td,{children:`Lost if anything fails`}),t.jsx(n.td,{children:`Lowest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`1`})}),t.jsx(n.td,{children:`Leader wrote it locally`}),t.jsx(n.td,{children:`Lost if leader dies before followers copy it`}),t.jsx(n.td,{children:`Low`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`all`}),` (`,t.jsx(n.code,{children:`-1`}),`)`]}),t.jsx(n.td,{children:`All current ISR members have it`}),t.jsx(n.td,{children:`Survives loss of any ISR member except the last`}),t.jsx(n.td,{children:`Highest`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`acks=all`}),` alone is not enough: if the ISR has shrunk to just the leader, "all" means one copy. Set the topic or broker config `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`min.insync.replicas=2`})}),` with RF 3. Then a write needs at least two copies, and if only one replica is in sync the producer gets `,t.jsx(n.code,{children:`NOT_ENOUGH_REPLICAS`}),` instead of a false success. The cluster tolerates one broker down without losing availability or durability.`]}),`
`,t.jsxs(n.p,{children:[`Keep `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`unclean.leader.election.enable=false`})}),` (the default) so an out-of-sync replica can never become leader and silently drop committed data.`]}),`
`,t.jsx(l,{title:`Produce with acks=all, replicate to ISR, consume and commit`,height:360,nodes:[{id:`prod`,label:`Producer`,sub:`order-service`,x:9,y:50,kind:`service`},{id:`leader`,label:`Broker 1`,sub:`orders-0 leader`,x:38,y:50,kind:`queue`},{id:`f1`,label:`Broker 2`,sub:`orders-0 follower`,x:64,y:15,kind:`queue`},{id:`f2`,label:`Broker 3`,sub:`orders-0 follower`,x:64,y:85,kind:`queue`},{id:`cons`,label:`Consumer`,sub:`group billing`,x:90,y:50,kind:`worker`},{id:`coord`,label:`Group coordinator`,sub:`__consumer_offsets`,x:90,y:15,kind:`db`}],steps:[{from:`prod`,to:`leader`,label:`Produce acks=all, PID 7 seq 12`,detail:`The producer sends a compressed batch for partition 0. The producer ID and sequence number let the broker drop duplicates if this request is retried.`},{from:`leader`,to:`leader`,label:`append @1042, LEO=1043`,detail:`The leader appends the batch to the active segment (page cache). It does not reply yet, because acks=all waits for the ISR.`},{from:`leader`,to:`f1`,label:`FetchResponse: batch @1042`,detail:`Broker 2 already had a Fetch request parked on the leader. The leader answers it with the new batch, and broker 2 appends it.`},{from:`leader`,to:`f2`,label:`FetchResponse: batch @1042`,detail:`Broker 3 gets the same batch. Followers pull; the leader never pushes.`},{from:`f1`,to:`leader`,label:`Fetch offset=1043`,detail:`Broker 2 asks for the next offset. That request tells the leader broker 2 now has everything before 1043.`},{from:`f2`,to:`leader`,label:`Fetch offset=1043`,detail:`Broker 3 confirms the same way. Both ISR followers have offset 1042.`},{from:`leader`,to:`leader`,label:`HW 1042 -> 1043`,tone:`ok`,detail:`Every ISR member has the record, so the high watermark advances. The record is now committed and visible to consumers.`},{from:`leader`,to:`prod`,label:`ProduceResponse base offset 1042`,tone:`ok`,detail:`Only now does the producer get its ack. With min.insync.replicas=2 it would have failed fast if fewer than 2 replicas were in sync.`},{from:`leader`,to:`cons`,label:`FetchResponse @1042 (HW=1043)`,detail:`The consumer long-polls the leader. It only ever receives records below the high watermark.`},{from:`cons`,to:`coord`,label:`OffsetCommit orders-0 = 1043`,tone:`ok`,detail:`After processing, the consumer commits the next offset it wants. The coordinator stores it in the compacted __consumer_offsets topic.`}]}),`
`,t.jsx(n.h2,{id:`producers`,children:`Producers`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partitioning`}),`: records with a key go to `,t.jsx(n.code,{children:`murmur2(key) % partitions`}),`. Records without a key use `,t.jsx(n.strong,{children:`sticky partitioning`}),`: fill a batch for one partition, then switch, which gives bigger batches than round robin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batching`}),`: records for the same partition are grouped up to `,t.jsx(n.code,{children:`batch.size`}),` bytes. `,t.jsx(n.code,{children:`linger.ms`}),` adds a short wait (a few ms) so batches fill up. Bigger batches mean better compression and fewer requests, at the cost of a little latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compression`}),`: `,t.jsx(n.code,{children:`compression.type=lz4`}),` or `,t.jsx(n.code,{children:`zstd`}),` applies per batch. Brokers store batches compressed, so savings apply to disk, network and replication.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotence`}),` (`,t.jsx(n.code,{children:`enable.idempotence=true`}),`, default since Kafka 3.0, together with `,t.jsx(n.code,{children:`acks=all`}),`): the broker assigns a `,t.jsx(n.strong,{children:`producer ID`}),` and tracks a `,t.jsx(n.strong,{children:`sequence number`}),` per partition. A retried batch with an already seen sequence is dropped, and ordering is preserved with up to 5 in-flight requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries and timeouts`}),`: `,t.jsx(n.code,{children:`delivery.timeout.ms`}),` caps the total time to deliver a record, including retries.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Changing the number of partitions changes `,t.jsx(n.code,{children:`hash % partitions`}),`, so `,t.jsx(n.strong,{children:`keys move to different partitions`}),` and per-key ordering breaks across the change. Pick a partition count with headroom up front.`]}),`
`,t.jsx(n.h2,{id:`consumers-and-consumer-groups`,children:`Consumers and consumer groups`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Consumers with the same `,t.jsx(n.code,{children:`group.id`}),` form a `,t.jsx(n.strong,{children:`group`}),`. Each partition is assigned to `,t.jsx(n.strong,{children:`exactly one`}),` member, so the partition count caps parallelism.`]}),`
`,t.jsxs(n.li,{children:[`The consumer runs a `,t.jsx(n.strong,{children:`poll loop`}),`: `,t.jsx(n.code,{children:`poll()`}),` fetches records, the app processes them, then commits offsets (auto-commit every few seconds, or `,t.jsx(n.code,{children:`commitSync`}),` / `,t.jsx(n.code,{children:`commitAsync`}),` manually).`]}),`
`,t.jsxs(n.li,{children:[`Commit `,t.jsx(n.strong,{children:`after`}),` processing for at-least-once. Commit before processing gives at-most-once.`]}),`
`,t.jsxs(n.li,{children:[`If a member stops calling `,t.jsx(n.code,{children:`poll()`}),` within `,t.jsx(n.code,{children:`max.poll.interval.ms`}),`, or stops heartbeating within `,t.jsx(n.code,{children:`session.timeout.ms`}),`, the group `,t.jsx(n.strong,{children:`rebalances`}),` its partitions to others.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`rebalancing`,children:`Rebalancing`}),`
`,t.jsx(i,{items:[{title:`Eager (classic)`,tagline:`Stop the world`,points:[`Every member revokes all partitions, then all are reassigned`,`Whole group pauses during every rebalance`,`Painful with many members or frequent deploys`]},{title:`Cooperative incremental`,tagline:"`CooperativeStickyAssignor`",points:[`Only partitions that actually move are revoked`,`Others keep consuming throughout`,`May take two short rounds to settle`]},{title:`New consumer protocol`,tagline:"KIP-848, `group.protocol=consumer`",points:[`Broker-side group coordinator computes assignments`,`No global synchronization barrier`,`GA in Kafka 4.0; Kafka Streams got its own version (KIP-1071) in 4.2`]}]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Static membership`}),` (`,t.jsx(n.code,{children:`group.instance.id`}),`) lets a restarting pod rejoin with the same identity inside the session timeout, so a rolling deploy does not trigger a rebalance for every pod.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cooperative rebalance when a third consumer joins: only partition 2 moves
sequenceDiagram
  autonumber
  participant A as Consumer A
  participant B as Consumer B
  participant G as Group coordinator
  participant C as Consumer C new
  Note over A,B: A owns p0 p1, B owns p2 p3
  C->>G: JoinGroup
  G-->>A: Rebalance, keep p0, revoke p1
  G-->>B: Rebalance, keep p2 p3
  Note over A: Commits offset for p1 and releases it, still consuming p0
  A->>G: Rejoin with p0 only
  G-->>C: Assign p1
  Note over A,C: A p0, B p2 p3, C p1. No one stopped reading their kept partitions
`})}),`
`,t.jsx(n.h2,{id:`exactly-once-with-transactions`,children:`Exactly-once with transactions`}),`
`,t.jsxs(n.p,{children:[`Idempotence removes duplicates from a single producer session. `,t.jsx(n.strong,{children:`Transactions`}),` go further: a group of writes to several partitions `,t.jsx(n.strong,{children:`plus the consumer offsets`}),` either all become visible or none do. This gives exactly-once for `,t.jsx(n.strong,{children:`read-process-write`}),` pipelines inside Kafka.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Consume-transform-produce as one atomic unit
sequenceDiagram
  autonumber
  participant App as Processor billing-1
  participant TC as Transaction coordinator
  participant Out as Topic invoices
  participant OFS as __consumer_offsets
  App->>TC: initTransactions, gets epoch 5 and fences older instances
  Note over App: poll records from orders
  App->>TC: beginTransaction, partitions added
  App->>Out: send invoice records (uncommitted)
  App->>TC: sendOffsetsToTransaction
  App->>TC: commitTransaction
  TC->>Out: write COMMIT marker
  TC->>OFS: write COMMIT marker for offsets
  Note over Out: read_committed consumers now see the invoices
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Each producer has a stable `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`transactional.id`})}),`. On startup it bumps an `,t.jsx(n.strong,{children:`epoch`}),`, so a zombie instance with the old epoch is `,t.jsx(n.strong,{children:`fenced`}),` and its writes are rejected.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`transaction coordinator`}),` logs state in `,t.jsx(n.code,{children:`__transaction_state`}),` and writes commit or abort `,t.jsx(n.strong,{children:`markers`}),` into every partition involved.`]}),`
`,t.jsxs(n.li,{children:[`Consumers set `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`isolation.level=read_committed`})}),` to skip aborted records and stop at the last stable offset.`]}),`
`,t.jsxs(n.li,{children:[`Kafka Streams turns all this on with `,t.jsx(n.code,{children:`processing.guarantee=exactly_once_v2`}),`.`]}),`
`,t.jsx(n.li,{children:`The guarantee ends at Kafka's boundary. Writing to a database or calling an API still needs idempotency or an outbox on that side.`}),`
`]}),`
`,t.jsx(n.h2,{id:`retention-and-log-compaction`,children:`Retention and log compaction`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Policy`}),t.jsx(n.th,{children:t.jsx(n.code,{children:`cleanup.policy`})}),t.jsx(n.th,{children:`What is kept`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delete`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`delete`}),` (default)`]}),t.jsxs(n.td,{children:[`Everything newer than `,t.jsx(n.code,{children:`retention.ms`}),` or within `,t.jsx(n.code,{children:`retention.bytes`})]}),t.jsx(n.td,{children:`Event streams, logs, clickstreams`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compact`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`compact`})}),t.jsxs(n.td,{children:[`At least the `,t.jsx(n.strong,{children:`latest record per key`})]}),t.jsxs(n.td,{children:[`Current state: user profiles, CDC tables, `,t.jsx(n.code,{children:`__consumer_offsets`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Both`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`compact,delete`})}),t.jsx(n.td,{children:`Latest per key, and nothing older than retention`}),t.jsx(n.td,{children:`Changelogs that should not grow forever`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Compaction`}),` runs in background cleaner threads on closed segments. Older records for a key are removed once a newer one exists. A record with a key and a `,t.jsx(n.strong,{children:`null value`}),` is a `,t.jsx(n.strong,{children:`tombstone`}),`: it tells consumers 'this key is deleted' and is itself removed after `,t.jsx(n.code,{children:`delete.retention.ms`}),`. Offsets are preserved, so a compacted log has gaps. A new consumer reading a compacted topic from the start rebuilds the full current state.`]}),`
`,t.jsx(n.h2,{id:`kraft-kafka-without-zookeeper`,children:`KRaft: Kafka without ZooKeeper`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Older Kafka stored metadata in `,t.jsx(n.strong,{children:`ZooKeeper`}),`, a separate system to run, with slow controller failover on large clusters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KRaft`}),` (KIP-500) moves metadata into Kafka itself: a small quorum of `,t.jsx(n.strong,{children:`controller`}),` nodes (3 or 5) runs a Raft-based protocol over an internal `,t.jsx(n.code,{children:`__cluster_metadata`}),` log. One controller is active; the others are hot standbys.`]}),`
`,t.jsxs(n.li,{children:[`Brokers `,t.jsx(n.strong,{children:`fetch the metadata log`}),` and keep an in-memory copy, so failover and partition leadership changes are much faster and clusters can hold far more partitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.0 (March 2025) removed ZooKeeper mode entirely.`}),` Clusters must migrate to KRaft on a 3.x release (3.9 is the last bridge release) before upgrading to 4.x.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`tiered-storage`,children:`Tiered storage`}),`
`,t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`tiered storage`}),` (KIP-405), each broker keeps only recent segments on local disk and offloads closed segments to object storage like S3, GCS or Azure Blob. Consumers reading old data are served from the remote tier transparently.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Retention can be months or years without huge local disks.`}),`
`,t.jsx(n.li,{children:`Adding or replacing a broker is fast, because there is much less local data to copy.`}),`
`,t.jsx(n.li,{children:`It was early access in 3.6 and became production-ready in 3.9.`}),`
`]}),`
`,t.jsx(n.h2,{id:`share-groups-queues-for-kafka`,children:`Share groups (Queues for Kafka)`}),`
`,t.jsxs(n.p,{children:[`Classic consumer groups cap parallelism at the partition count and track one offset per partition. `,t.jsx(n.strong,{children:`Share groups`}),` (KIP-932) let `,t.jsx(n.strong,{children:`many consumers read from the same partition`}),`, with `,t.jsx(n.strong,{children:`per-record`}),` acknowledgement (accept, release for retry, reject, or renew the lock) and a delivery attempt count, much like a traditional work queue.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Status: early access in 4.0, preview in 4.1, `,t.jsx(n.strong,{children:`production-ready in Kafka 4.2 (February 2026)`}),`. Later 4.x releases add an optional dead letter topic for share groups.`]}),`
`,t.jsx(n.li,{children:`Trade-off: no per-partition ordering and no transactional exactly-once. Use them for independent jobs, not ordered event streams.`}),`
`]}),`
`,t.jsx(n.h2,{id:`kafka-connect-and-kafka-streams`,children:`Kafka Connect and Kafka Streams`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka Connect`}),` moves data in and out of Kafka without custom code. `,t.jsx(n.strong,{children:`Source connectors`}),` (Debezium for Postgres/MySQL CDC, JDBC, S3) write to topics; `,t.jsx(n.strong,{children:`sink connectors`}),` (Elasticsearch, S3, Snowflake, JDBC) read from them. Workers run in distributed mode, share tasks, and store their config, offsets and status in Kafka topics. Single Message Transforms (SMTs) do light per-record changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka Streams`}),` is a Java library (not a cluster) for stream processing. It models streams as `,t.jsx(n.code,{children:`KStream`}),` and tables as `,t.jsx(n.code,{children:`KTable`}),`, supports joins, windows and aggregations, keeps local `,t.jsx(n.strong,{children:`state stores`}),` (RocksDB) backed by compacted `,t.jsx(n.strong,{children:`changelog topics`}),`, and scales by running more instances of your app. Alternatives: `,t.jsx(n.strong,{children:`Apache Flink`}),` for larger or cross-system jobs, ksqlDB for SQL.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A typical pipeline: CDC in with Connect, enrich with Streams, sink out with Connect
flowchart LR
  PG[("PostgreSQL")] -->|"Debezium source connector"| T1[("topic: db.orders")]
  T1 --> KS["Kafka Streams app: join with customers KTable"]
  T2[("compacted topic: customers")] --> KS
  KS --> T3[("topic: orders.enriched")]
  T3 -->|"sink connector"| ES[("Elasticsearch")]
  T3 -->|"sink connector"| S3[("S3 data lake")]
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Very high throughput with durable, replicated storage`,`Replay from any offset; many independent consumer groups`,`Strict ordering per partition key`,`Exactly-once inside Kafka with idempotence and transactions`,`Huge ecosystem: Connect, Streams, Flink, Schema Registry, managed offerings`],cons:[`Partition count caps consumer parallelism (except with share groups) and is awkward to change`,`Operationally heavy: sizing, rebalancing partitions, monitoring lag and ISR`,`No per-message routing, priorities or delays like RabbitMQ`,`Cross-zone replication traffic is a big cloud cost`,`Hot keys create hot partitions`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Durable default: `,t.jsxs(n.strong,{children:[`RF 3, `,t.jsx(n.code,{children:`min.insync.replicas=2`}),`, `,t.jsx(n.code,{children:`acks=all`}),`, idempotence on`]}),`, unclean leader election off, replicas spread across racks or zones (`,t.jsx(n.code,{children:`broker.rack`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Choose `,t.jsx(n.strong,{children:`keys`}),` for ordering needs and even spread; watch for hot partitions.`]}),`
`,t.jsxs(n.li,{children:[`Size `,t.jsx(n.strong,{children:`partitions`}),` for peak consumer parallelism with headroom; avoid changing them on keyed topics.`]}),`
`,t.jsxs(n.li,{children:[`Commit offsets `,t.jsx(n.strong,{children:`after`}),` processing, make consumers idempotent, and use cooperative or the new KIP-848 protocol with static membership to keep rebalances cheap.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`schema registry`}),` (Avro, Protobuf or JSON Schema) with compatibility rules.`]}),`
`,t.jsxs(n.li,{children:[`Monitor `,t.jsx(n.strong,{children:`consumer lag`}),`, under-replicated partitions, ISR shrink/expand rate, request latency and disk usage.`]}),`
`,t.jsx(n.li,{children:`Use compacted topics for state, delete-policy topics for events, and tiered storage for long retention.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn`}),` created Kafka for activity tracking and metrics, and runs it at trillions of messages per day.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` uses Kafka for trip events, pricing signals and log pipelines, with large multi-region setups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` routes playback and operational events through Kafka into its real-time and batch analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC pipelines`}),`: Debezium streams every row change from Postgres or MySQL into Kafka, feeding search indexes, caches and warehouses.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.0 (March 2025)`}),`: ZooKeeper removed, KRaft only. The `,t.jsx(n.strong,{children:`new consumer rebalance protocol (KIP-848)`}),` became generally available. Brokers require Java 17.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.2 (February 2026)`}),`: `,t.jsx(n.strong,{children:`share groups (Queues for Kafka, KIP-932) are production-ready`}),`, and the server-side `,t.jsx(n.strong,{children:`Streams rebalance protocol (KIP-1071)`}),` is production-ready too, though the classic protocol remains the default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiered storage`}),` has been production-ready since 3.9 (November 2024), making long retention cheap.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Diskless Kafka`}),`: Confluent acquired `,t.jsx(n.strong,{children:`WarpStream`}),` (2024), which stores data directly in object storage, and Apache Kafka has proposals such as `,t.jsx(n.strong,{children:`KIP-1150 (Diskless Topics)`}),` to do the same and cut cross-zone replication cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka-compatible alternatives`}),` keep growing: Redpanda (C++, no JVM), AutoMQ and cloud services like Amazon MSK and Confluent Cloud.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Kafka is a set of `,t.jsx(n.strong,{children:`ledger books`}),` in a bank vault. Each book (partition) is only ever written at the end, with numbered lines (offsets). Every page is copied into two other vaults (replicas) before the clerk stamps your receipt (`,t.jsx(n.code,{children:`acks=all`}),`). Readers keep their own bookmarks (committed offsets), so ten departments can read the same book at different speeds. Compaction is rewriting the book to keep only each customer's latest balance.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How does Kafka guarantee that an acknowledged write is not lost?`,children:t.jsxs(n.p,{children:[`The producer uses `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`acks=all`})}),`, so the leader replies only after every `,t.jsx(n.strong,{children:`in-sync replica`}),` has the record, which is when the `,t.jsx(n.strong,{children:`high watermark`}),` passes it. With RF 3 and `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`min.insync.replicas=2`})}),`, at least two brokers hold it, and if fewer than two are in sync the write is rejected instead of being acked with one copy. `,t.jsx(n.strong,{children:`Unclean leader election is disabled`}),`, so only an ISR member, which has every committed record, can become the new leader. Idempotence prevents retries from creating duplicates.`]})}),`
`,t.jsxs(c,{q:`What is the ISR and what is the high watermark?`,children:[t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`ISR`}),` is the leader plus the followers that have caught up within `,t.jsx(n.code,{children:`replica.lag.time.max.ms`}),`. Slow followers drop out and rejoin once caught up.`]}),t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`high watermark`}),` is the highest offset replicated to all ISR members. Records below it are committed: consumers can read them and they survive leader failover. Records above it exist only on some replicas and may be truncated if the leader changes.`]})]}),`
`,t.jsxs(c,{q:`How do consumer groups work, and what happens if you have more consumers than partitions?`,children:[t.jsxs(n.p,{children:[`All consumers sharing a `,t.jsx(n.code,{children:`group.id`}),` split the topic's partitions so that each partition goes to exactly one member. Each consumer commits its offsets to `,t.jsx(n.code,{children:`__consumer_offsets`}),` through the group coordinator. Different groups read independently.`]}),t.jsxs(n.p,{children:[`With more consumers than partitions, the extra ones sit `,t.jsx(n.strong,{children:`idle`}),`. To scale further you need more partitions, or, for independent jobs, a `,t.jsx(n.strong,{children:`share group`}),` (Kafka 4.2+), where many consumers can share one partition.`]})]}),`
`,t.jsxs(c,{q:`Explain exactly-once semantics in Kafka. Where does it stop?`,children:[t.jsx(n.p,{children:`Two pieces:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent producer`}),`: producer ID plus per-partition sequence numbers let the broker drop duplicate retries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactions`}),`: a `,t.jsx(n.code,{children:`transactional.id`}),` producer writes output records and the `,t.jsx(n.strong,{children:`consumer offsets`}),` in one atomic transaction. The coordinator writes commit markers; `,t.jsx(n.code,{children:`read_committed`}),` consumers see all of it or none. Epochs fence zombie instances.`]}),`
`]}),t.jsxs(n.p,{children:[`That gives exactly-once for read-process-write `,t.jsx(n.strong,{children:`inside Kafka`}),`. Side effects outside Kafka (a database write, an email) need idempotent handling or an outbox, because Kafka cannot roll those back.`]})]}),`
`,t.jsxs(c,{q:`What is log compaction and when would you use it?`,children:[t.jsxs(n.p,{children:[`With `,t.jsx(n.code,{children:`cleanup.policy=compact`}),`, Kafka keeps at least the `,t.jsx(n.strong,{children:`latest record for each key`}),` and removes older ones in the background. A null value is a `,t.jsx(n.strong,{children:`tombstone`}),` that deletes the key after `,t.jsx(n.code,{children:`delete.retention.ms`}),`.`]}),t.jsxs(n.p,{children:[`Use it for `,t.jsx(n.strong,{children:`current state`}),` rather than history: CDC table snapshots, user settings, Kafka Streams changelogs, and Kafka's own `,t.jsx(n.code,{children:`__consumer_offsets`}),`. A new consumer can read the topic from the beginning and rebuild the full latest state without reading every historical change.`]})]}),`
`,t.jsxs(c,{q:`Why did Kafka replace ZooKeeper with KRaft?`,children:[t.jsx(n.p,{children:`ZooKeeper was a second distributed system to deploy, secure and monitor. Metadata lived outside Kafka, the controller had to load it all on failover, and that limited the number of partitions and slowed recovery.`}),t.jsx(n.p,{children:`KRaft stores metadata in an internal Raft-replicated log managed by a quorum of controllers. Brokers follow that log, so failover is quick and the cluster scales to many more partitions with one system to operate. Kafka 4.0 dropped ZooKeeper support completely.`})]}),`
`,t.jsx(c,{q:`How do you avoid long pauses from consumer group rebalances?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use the `,t.jsx(n.strong,{children:`cooperative sticky assignor`}),` or the new `,t.jsx(n.strong,{children:`KIP-848 consumer protocol`}),` (`,t.jsx(n.code,{children:`group.protocol=consumer`}),`), so only moving partitions are revoked.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`static membership`}),` (`,t.jsx(n.code,{children:`group.instance.id`}),`) so restarts within the session timeout do not trigger a rebalance.`]}),`
`,t.jsxs(n.li,{children:[`Keep processing per `,t.jsx(n.code,{children:`poll()`}),` short, or tune `,t.jsx(n.code,{children:`max.poll.records`}),` and `,t.jsx(n.code,{children:`max.poll.interval.ms`}),`, so members are not kicked out for being slow.`]}),`
`,t.jsx(n.li,{children:`Commit offsets in the revoke callback so the next owner does not reprocess much.`}),`
`]})}),`
`,t.jsx(c,{q:`How do you choose the number of partitions for a topic?`,children:t.jsxs(n.p,{children:[`Start from the target throughput and parallelism: partitions should be at least the `,t.jsx(n.strong,{children:`max number of consumers`}),` you want in one group, and enough that `,t.jsx(n.code,{children:`target MB/s / per-partition MB/s`}),` fits (per-partition throughput is limited by one consumer's processing speed). Add headroom because increasing partitions later `,t.jsx(n.strong,{children:`remaps keys`}),` and breaks ordering for keyed topics. Do not go extreme either: every partition adds open files, replication work and metadata. Hot keys are not fixed by more partitions; they need a better key or key salting.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Kafka = `,t.jsx(n.strong,{children:`replicated, partitioned, append-only log`}),` with consumer-tracked offsets. In interviews, explain leader, ISR and high watermark with `,t.jsx(n.code,{children:`acks=all`}),` plus `,t.jsx(n.code,{children:`min.insync.replicas=2`}),`, keys for per-partition ordering, consumer groups and cooperative rebalancing, idempotence and transactions for exactly-once, compaction vs retention, and that Kafka 4.x runs on KRaft with tiered storage and production-ready share groups.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};