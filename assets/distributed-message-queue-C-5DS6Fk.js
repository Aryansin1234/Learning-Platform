import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Distributed Message Queue`,summary:`Design a Kafka-style distributed log from scratch: topics and partitions, append-only segments with indexes, leader and follower replication with an in-sync replica set, producer acks, consumer groups and offsets, retention and compaction, delivery semantics, delayed messages and dead-letter queues.`,level:`Advanced`,tags:[`HLD`,`message queue`,`Kafka`,`distributed log`,`partitions`,`ISR`,`consumer groups`,`exactly-once`,`DLQ`],order:21};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A distributed message queue lets producers write messages durably and lets many consumers read them at their own pace. The scalable design is a `,t.jsx(n.strong,{children:`partitioned, replicated, append-only log`}),`: each topic is split into partitions; each partition is a sequence of `,t.jsx(n.strong,{children:`segment files`}),` written sequentially; one broker is `,t.jsx(n.strong,{children:`leader`}),` per partition and followers copy from it, with an `,t.jsx(n.strong,{children:`in-sync replica set`}),` defining which copies count; producers choose durability with `,t.jsx(n.strong,{children:`acks`}),`; consumers in a `,t.jsx(n.strong,{children:`group`}),` split partitions between them and track progress as `,t.jsx(n.strong,{children:`offsets`}),`. On top sit retention, compaction, delivery semantics, delayed delivery and dead-letter queues.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`message queue`}),` decouples senders from receivers: the producer hands a message to the broker and moves on; consumers process it later. Classic queues (RabbitMQ, SQS) delete a message once it is acknowledged. A `,t.jsx(n.strong,{children:`log-based`}),` broker (Kafka, Pulsar, Redpanda, Kinesis) keeps messages for a retention period and lets each consumer group track its own position, so the same data can feed many independent readers and be replayed.`]}),`
`,t.jsxs(n.p,{children:[`This page designs the log-based broker, since it is what "design Kafka" interviews expect, and notes where queue semantics differ. Background: `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`Message queues`}),` for the patterns, `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka deep dive`}),` for Kafka specifics, `,t.jsx(n.a,{href:`#/data-storage/replication`,children:`Replication`}),`, `,t.jsx(n.a,{href:`#/foundations/consensus-raft`,children:`Consensus and Raft`}),`, `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),` and `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Producers publish messages (key, value, headers) to a named `,t.jsx(n.strong,{children:`topic`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Consumers subscribe to topics, receive messages `,t.jsx(n.strong,{children:`in order per key`}),`, and acknowledge progress.`]}),`
`,t.jsxs(n.li,{children:[`Multiple independent `,t.jsx(n.strong,{children:`consumer groups`}),` each see every message; within a group each message goes to one consumer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replay`}),` from an earlier position or timestamp.`]}),`
`,t.jsxs(n.li,{children:[`Configurable `,t.jsx(n.strong,{children:`retention`}),` by time or size, and `,t.jsx(n.strong,{children:`compaction`}),` (keep the latest value per key).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delayed`}),` messages and `,t.jsx(n.strong,{children:`dead-letter queues`}),` for messages that keep failing.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: millions of messages per second per cluster, horizontally scalable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: an acknowledged message survives the loss of any one broker (or zone).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: p99 publish-to-consume in tens of milliseconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: partition leadership fails over in seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ordering`}),`: strict within a partition; no global order.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Global ordering across partitions (it caps throughput at one machine).`}),`
`,t.jsx(n.li,{children:`Complex routing rules and per-message priorities (RabbitMQ territory); mention them as trade-offs.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 1M messages per second at peak, average 1 KB, replication factor 3, 7-day retention, 5 consumer groups reading everything, brokers with 12 TB disks and about 500 MB/s of usable network each way.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ingress`}),t.jsx(n.td,{children:`1M x 1 KB`}),t.jsx(n.td,{children:`about 1 GB/s`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replication traffic`}),t.jsx(n.td,{children:`1 GB/s x 2 followers`}),t.jsx(n.td,{children:`about 2 GB/s between brokers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Egress to consumers`}),t.jsx(n.td,{children:`1 GB/s x 5 groups`}),t.jsx(n.td,{children:`about 5 GB/s`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`1 GB/s x 86,400 x 7 x 3`}),t.jsx(n.td,{children:`about 1.8 PB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Brokers for storage`}),t.jsx(n.td,{children:`1.8 PB / 12 TB, keep 70% full`}),t.jsx(n.td,{children:`about 215 brokers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Brokers for network`}),t.jsx(n.td,{children:`(1 + 2 + 5) GB/s / 0.5 GB/s, with headroom`}),t.jsx(n.td,{children:`about 30 brokers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Partitions`}),t.jsx(n.td,{children:`target about 10 MB/s per partition, 1 GB/s / 10 MB/s`}),t.jsx(n.td,{children:`about 100, more for consumer parallelism`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Storage dominates with 7-day retention at this rate, so this is the classic case for `,t.jsx(n.strong,{children:`tiered storage`}),`: keep a few hours on local disk and the rest in object storage, cutting the broker count to what the network needs. Compression (zstd or lz4 on batches) commonly reduces volume several fold for text payloads.`]}),`
`,t.jsx(i,{items:[{value:`~1 GB/s`,label:`ingress at 1M msgs/s of 1 KB`},{value:`RF = 3`,label:`replication factor, min in-sync replicas = 2`},{value:`~1.8 PB`,label:`seven days retained at RF 3 without tiering`},{value:`1 GB`,label:`typical log segment size before rolling`},{value:`seconds`,label:`leader failover target per partition`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`interface Producer {
  send(topic: string, msg: { key?: Uint8Array; value: Uint8Array; headers?: Record<string, string>;
                            deliverAfterMs?: number }): Promise<{ partition: number; offset: bigint }>;
  flush(): Promise<void>;
}

interface Consumer {
  subscribe(topics: string[], groupId: string): void;
  poll(timeoutMs: number): Promise<Array<{ topic: string; partition: number; offset: bigint;
                                           key?: Uint8Array; value: Uint8Array }>>;
  commit(offsets?: Map<string, bigint>): Promise<void>;   // "topic/partition" -> next offset to read
  seek(topic: string, partition: number, offset: bigint): void;
}

// Admin
// POST /v1/topics { "name": "orders", "partitions": 64, "replicationFactor": 3,
//                   "retentionMs": 604800000, "cleanupPolicy": "delete" }
`})}),`
`,t.jsxs(n.p,{children:[`The wire protocol is binary over long-lived TCP connections, with `,t.jsx(n.strong,{children:`batching`}),` at every layer: the producer accumulates messages per partition (`,t.jsx(n.code,{children:`linger`}),` milliseconds or a batch-size limit), the broker writes the batch as one unit, and consumers fetch batches. Batching is what makes 1 GB/s possible.`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  TOPIC ||--|{ PARTITION : "split into"
  PARTITION ||--|{ REPLICA : "replicated as"
  BROKER ||--o{ REPLICA : hosts
  PARTITION ||--|{ SEGMENT : "stored as"
  GROUP ||--o{ OFFSET : commits
  PARTITION ||--o{ OFFSET : "tracked by"
  TOPIC {
    string name
    int partitions
    int replication_factor
    long retention_ms
  }
  PARTITION {
    int id
    int leader_broker
    int leader_epoch
    long high_watermark
  }
  SEGMENT {
    long base_offset
    long size_bytes
    long max_timestamp
  }
  OFFSET {
    string group_id
    long committed_offset
  }
`})}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`message`}),` on disk is a record inside a `,t.jsx(n.strong,{children:`record batch`}),`: offset delta, timestamp delta, key, value, headers, with a batch header carrying base offset, producer id, producer epoch, base sequence, CRC and compression codec.`]}),`
`,t.jsx(n.h2,{id:`step-5-the-partition-log-on-disk`,children:`Step 5: The partition log on disk`}),`
`,t.jsxs(n.p,{children:[`Each partition is a directory of `,t.jsx(n.strong,{children:`segments`}),`. Only the newest (active) segment is written; older ones are immutable.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`orders-17/
  00000000000000000000.log        records, appended sequentially
  00000000000000000000.index      sparse: offset -> byte position, every ~4 KB
  00000000000000000000.timeindex  sparse: timestamp -> offset
  00000000000005242880.log        segment named by its base offset
  00000000000005242880.index
  00000000000005242880.timeindex
`})}),`
`,t.jsx(n.p,{children:`Why this layout is fast:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sequential writes`}),` only. Even spinning disks sustain hundreds of MB/s sequentially; SSDs more.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Page cache`}),` does the caching. The broker writes to the OS page cache and lets the kernel flush; recent data is read from memory by consumers that keep up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-copy reads`}),`: `,t.jsx(n.code,{children:`sendfile`}),` moves bytes from page cache to the socket without copying through user space (when TLS is off).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Finding an offset`}),` is a binary search over segment base offsets, then over the sparse index, then a short scan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention is cheap`}),`: deleting old data means deleting whole segment files, not rows.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Durability comes from `,t.jsx(n.strong,{children:`replication, not fsync`}),`: by default Kafka does not fsync every write and relies on copies on other brokers. That is a deliberate trade-off worth stating.`]}),`
`,t.jsx(n.h2,{id:`step-6-replication-with-leaders-followers-and-the-isr`,children:`Step 6: Replication with leaders, followers and the ISR`}),`
`,t.jsxs(n.p,{children:[`Each partition has one `,t.jsx(n.strong,{children:`leader`}),` and N-1 `,t.jsx(n.strong,{children:`followers`}),` on different brokers (and zones). Producers and, by default, consumers talk to the leader. Followers continuously fetch from the leader, exactly like a consumer, and append to their own log.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`in-sync replica set (ISR)`}),` is the leader plus followers that have caught up within a time bound (`,t.jsx(n.code,{children:`replica.lag.time.max.ms`}),`). A slow or dead follower is removed from the ISR and re-added when it catches up.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`high watermark`}),` is the highest offset copied to every ISR member. Consumers only see messages below the high watermark, so they never read something that could be lost on failover.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`min.insync.replicas`}),` (for example 2 with RF 3) sets the minimum ISR size for accepting `,t.jsx(n.code,{children:`acks=all`}),` writes. If the ISR shrinks below it, the partition rejects those writes rather than pretend to be durable.`]}),`
`,t.jsxs(n.li,{children:[`On leader failure, the controller elects a new leader `,t.jsx(n.strong,{children:`from the ISR`}),`, bumping the `,t.jsx(n.strong,{children:`leader epoch`}),`. Followers truncate any entries past the point the new leader agrees on, using the epoch history, so logs never diverge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unclean leader election`}),` (electing an out-of-sync replica) restores availability but loses data; it should be off for important topics.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Why not majority quorum like Raft? With an ISR, a write needs acknowledgements from all current ISR members, so RF 3 tolerates 2 failures for durability while staying writable down to `,t.jsx(n.code,{children:`min.insync.replicas`}),`. A majority quorum needs 2F+1 replicas to tolerate F failures but is not slowed by one lagging follower. Kafka uses the ISR model for partition data and, in KRaft mode, a Raft quorum for cluster metadata. Redpanda uses Raft per partition.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant P as Producer
  participant L as Leader B1
  participant F1 as Follower B2
  participant F2 as Follower B3
  P->>L: produce batch, acks all, pid 7 seq 40
  L->>L: append at offsets 900 to 949
  F1->>L: fetch from offset 900
  L-->>F1: batch 900 to 949
  F2->>L: fetch from offset 900
  L-->>F2: batch 900 to 949
  F1->>L: fetch from 950, implies ack
  F2->>L: fetch from 950, implies ack
  L->>L: advance high watermark to 950
  L-->>P: ok, base offset 900
  Note over L,F2: consumers can now read up to 949
`})}),`
`,t.jsx(n.h2,{id:`step-7-producer-partitioning-acks-and-idempotence`,children:`Step 7: Producer: partitioning, acks and idempotence`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Partition choice`}),`: with a key, `,t.jsx(n.code,{children:`hash(key) mod partitions`}),`, so all events for one order go to one partition and stay ordered. Without a key, spread batches across partitions (modern clients use a "sticky" partitioner that fills one batch at a time, improving batching). Note that adding partitions later changes the key mapping, breaking per-key order across the change; plan partition counts upfront.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Acks`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Setting`}),t.jsx(n.th,{children:`Waits for`}),t.jsx(n.th,{children:`Risk`}),t.jsx(n.th,{children:`Use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`acks=0`})}),t.jsx(n.td,{children:`Nothing`}),t.jsx(n.td,{children:`Silent loss`}),t.jsx(n.td,{children:`Metrics where loss is fine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`acks=1`})}),t.jsx(n.td,{children:`Leader write`}),t.jsx(n.td,{children:`Lost if leader dies before followers copy`}),t.jsx(n.td,{children:`Moderate durability, low latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`acks=all`})}),t.jsxs(n.td,{children:[`All ISR members, at least `,t.jsx(n.code,{children:`min.insync.replicas`})]}),t.jsx(n.td,{children:`Higher latency`}),t.jsx(n.td,{children:`Anything important`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Idempotent producer`}),`: retries after a timeout can duplicate a batch that actually succeeded. The broker assigns each producer an id and the producer numbers its batches per partition; the leader rejects a sequence number it has already appended. This gives exactly-once `,t.jsx(n.strong,{children:`writes`}),` per partition per producer session. `,t.jsx(n.strong,{children:`Transactions`}),` extend it across partitions: a transactional producer writes to several partitions plus the consumer offsets topic, then commits atomically via a transaction coordinator; consumers in `,t.jsx(n.code,{children:`read_committed`}),` mode skip aborted data. That is how consume-transform-produce pipelines achieve end-to-end exactly-once inside the broker.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`Properties p = new Properties();
p.put("bootstrap.servers", "broker1:9092,broker2:9092");
p.put("acks", "all");
p.put("enable.idempotence", "true");
p.put("compression.type", "zstd");
p.put("linger.ms", "10");                    // wait up to 10 ms to fill a batch
p.put("batch.size", String.valueOf(256 * 1024));
p.put("delivery.timeout.ms", "120000");

try (KafkaProducer<String, byte[]> producer = new KafkaProducer<>(p)) {
    producer.send(new ProducerRecord<>("orders", order.id(), bytes), (meta, err) -> {
        if (err != null) log.error("publish failed for {}", order.id(), err);  // retries already exhausted
    });
}
`})}),`
`,t.jsx(n.h2,{id:`step-8-consumers-groups-and-offsets`,children:`Step 8: Consumers, groups and offsets`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`consumer group`}),` shares the work of reading a topic: each partition is assigned to exactly one consumer in the group, so the partition count caps the group's parallelism. Different groups are independent; each keeps its own offsets.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offsets`}),` are stored in an internal, compacted topic keyed by (group, topic, partition). Committing is just producing to that topic, so it scales like any other topic.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`group coordinator`}),` broker tracks membership via heartbeats and triggers a `,t.jsx(n.strong,{children:`rebalance`}),` when consumers join, leave or time out. Older eager rebalancing stopped the whole group; `,t.jsx(n.strong,{children:`cooperative incremental`}),` rebalancing moves only the partitions that need to move, and the newer consumer rebalance protocol moves assignment logic to the broker.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lag`}),` is the latest offset minus the committed offset, per partition. It is the main health metric and the input for autoscaling consumers.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Joining
  Joining --> Assigned: coordinator assigns partitions
  Assigned --> Consuming: fetch from committed offset
  Consuming --> Consuming: poll, process, commit
  Consuming --> Rebalancing: member joins or leaves
  Rebalancing --> Assigned: revoke and reassign partitions
  Consuming --> Dead: missed heartbeats or poll timeout
  Dead --> Joining: restart
`})}),`
`,t.jsx(n.h2,{id:`step-9-delivery-semantics`,children:`Step 9: Delivery semantics`}),`
`,t.jsxs(n.p,{children:[`What the consumer sees depends on `,t.jsx(n.strong,{children:`when it commits relative to processing`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At most once`}),`: commit, then process. A crash after commit skips messages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At least once`}),`: process, then commit. A crash before commit reprocesses messages. This is the usual default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exactly once (effectively once)`}),`: either keep processing inside the broker with transactions (read, transform, write output and offsets atomically), or make the side effect `,t.jsx(n.strong,{children:`idempotent`}),`: store the offset or a message id with the result in the same database transaction, or use an idempotency key at the downstream API.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The interview point: the broker can give exactly-once only for effects it controls. Sending an email or charging a card needs `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`idempotency`}),` at the destination, or the `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`outbox and inbox patterns`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# At-least-once consumer with idempotent processing: offset stored with the result.
def handle_batch(records, db):
    with db.transaction() as tx:
        for r in records:
            if tx.exists("processed", key=(r.topic, r.partition, r.offset)):
                continue
            apply_business_change(tx, r.value)
            tx.insert("processed", key=(r.topic, r.partition, r.offset))
        tx.upsert("consumer_offsets", (r.topic, r.partition), records[-1].offset + 1)
    # On restart, seek to the offset stored in our DB, not the broker's, for true effectively-once.
`})}),`
`,t.jsx(n.h2,{id:`step-10-retention-compaction-and-tiered-storage`,children:`Step 10: Retention, compaction and tiered storage`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time or size retention`}),` (`,t.jsx(n.code,{children:`cleanup.policy=delete`}),`): segments older than the limit are deleted whole.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log compaction`}),` (`,t.jsx(n.code,{children:`cleanup.policy=compact`}),`): a background cleaner rewrites old segments keeping only the latest record per key; a record with a null value (tombstone) deletes the key after a delay. This turns a topic into a durable changelog, perfect for state restoration and CDC.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiered storage`}),`: closed segments are copied to object storage and deleted locally after a short local retention. Consumers reading old data fetch from the tier transparently. Brokers become lighter and recovery faster, since a replacement broker only needs recent data.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-delayed-messages-and-dead-letter-queues`,children:`Step 11: Delayed messages and dead-letter queues`}),`
`,t.jsx(n.p,{children:`A pure log has no per-message timers, so delays are layered on top:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delay topics with tiers`}),`: publish to `,t.jsx(n.code,{children:`orders.delay.1m`}),`, `,t.jsx(n.code,{children:`.5m`}),`, `,t.jsx(n.code,{children:`.30m`}),`. A consumer for each tier reads in order, and if the head message is not due yet, pauses that partition until it is. Since all messages in a tier have the same delay, order equals due order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timer service`}),`: store delayed messages in a time-indexed store (a sorted set or a hierarchical timing wheel) and publish them when due. Native in Pulsar (`,t.jsx(n.code,{children:`deliverAfter`}),`) and RabbitMQ via a plugin; SQS supports per-message delay up to 15 minutes.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Retry and DLQ`}),`: when processing fails, do not block the partition forever. Retry in-process a few times with backoff, then publish to a retry topic (with delay), and after N attempts publish to a `,t.jsx(n.strong,{children:`dead-letter topic`}),` with headers recording the error, attempt count and original offset. Alert on DLQ growth and provide a tool to inspect, fix and replay. Note that moving a message aside breaks strict per-key order; if order matters, park the whole key until it is fixed.`]}),`
`,t.jsx(n.h2,{id:`step-12-high-level-architecture`,children:`Step 12: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Producers
    P1["Order service"]
    P2["Clickstream"]
  end
  subgraph Cluster["Broker cluster · 3 zones"]
    subgraph Meta["Metadata quorum · KRaft or etcd"]
      C1["Controller"]
    end
    B1["Broker 1 · leader p0"]
    B2["Broker 2 · leader p1"]
    B3["Broker 3 · leader p2"]
    GC["Group coordinator"]
  end
  subgraph Tier["Tiered storage"]
    S3[("Object storage")]
  end
  subgraph Consumers
    G1["Group billing · 3 consumers"]
    G2["Group analytics · 6 consumers"]
  end
  P1 --> B1
  P2 --> B2
  B1 <-- "follower fetch" --> B2
  B2 <-- "follower fetch" --> B3
  C1 -. "leaders, ISR, configs" .-> B1
  C1 -.-> B2
  C1 -.-> B3
  B1 --> S3
  B3 --> S3
  G1 --> B1
  G1 --> GC
  G2 --> B2
  G2 --> B3
  G1 -- "after retries" --> DLQ[["orders.dlq"]]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`controller`}),` (Kafka's KRaft quorum, or an external etcd or ZooKeeper in older designs) owns metadata: topics, partition assignments, leaders, ISR, configs. Brokers cache it and receive updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Brokers`}),` are symmetric; each leads some partitions and follows others. Leadership is spread so no broker carries all the write load.`]}),`
`,t.jsx(n.li,{children:`Clients bootstrap from any broker, fetch metadata, and then talk to partition leaders directly.`}),`
`]}),`
`,t.jsx(c,{title:`One message, from produce to commit, with a broker failure`,height:420,nodes:[{id:`prod`,label:`Order service`,sub:`idempotent producer`,x:9,y:30,kind:`service`},{id:`b1`,label:`Broker 1`,sub:`leader orders-17`,x:38,y:30,kind:`queue`},{id:`b2`,label:`Broker 2`,sub:`follower, ISR`,x:66,y:12,kind:`queue`},{id:`b3`,label:`Broker 3`,sub:`follower, ISR`,x:66,y:50,kind:`queue`},{id:`ctrl`,label:`Controller`,sub:`metadata quorum`,x:38,y:82,kind:`service`},{id:`cons`,label:`Billing consumer`,sub:`group billing`,x:90,y:82,kind:`worker`}],steps:[{from:`prod`,to:`b1`,label:`produce, key order-42, acks all`,detail:`The key hashes to partition 17. The producer batches for up to 10 ms, compresses the batch and sends it with its producer id and sequence number to the partition leader.`},{from:`b1`,to:`b1`,label:`append at offset 900`,detail:`The leader checks the sequence is the next expected one (no duplicate), appends the batch to the active segment in the page cache, and waits for the ISR.`},{from:`b2`,to:`b1`,label:`fetch from 900`,detail:`Followers pull continuously. Each fetch for a higher offset tells the leader the follower has everything below it.`},{from:`b3`,to:`b1`,label:`fetch from 950`,tone:`ok`,detail:`Once both followers have fetched past the batch, the high watermark moves to 950. The message is now committed.`},{from:`b1`,to:`prod`,label:`ack offset 900`,tone:`ok`,detail:`Only now does the producer get success. With min.insync.replicas = 2 it would also succeed if one follower had dropped out of the ISR.`},{from:`cons`,to:`b1`,label:`fetch orders-17 from 880`,detail:`The billing consumer owns partition 17 in its group. It receives records up to the high watermark, processes them, and commits offset 950.`},{from:`ctrl`,to:`b2`,label:`Broker 1 lost, B2 is leader, epoch 8`,tone:`warn`,detail:`Broker 1 stops heartbeating. The controller picks a new leader from the ISR, bumps the leader epoch and publishes the change. Committed offsets up to 949 exist on B2.`},{from:`cons`,to:`b2`,label:`fetch from 950`,tone:`ok`,detail:`Clients refresh metadata, see the new leader and continue. A retried produce with the same sequence is deduplicated by the new leader, which replicated the producer state.`}]}),`
`,t.jsx(n.h2,{id:`step-13-scaling-and-operations`,children:`Step 13: Scaling and operations`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition count`}),` sets maximum consumer parallelism and spreads load. Too few caps throughput; too many increases metadata, open files, failover time and end-to-end latency. Pick for peak consumer parallelism with headroom, and prefer a modest number of large partitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rebalancing data`}),`: adding brokers does nothing until partitions are reassigned. Use a throttled reassignment tool (for example Cruise Control) to move replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rack awareness`}),`: place the replicas of each partition in different zones; let consumers fetch from the nearest replica to cut cross-zone cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quotas`}),` per client on produce and fetch bytes protect the cluster from one noisy tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: run a cluster per region and mirror topics asynchronously (MirrorMaker 2, Cluster Linking, or similar). Offsets differ between clusters, so failover needs offset translation. A stretched cluster across regions with synchronous replication pays WAN latency on every write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitoring`}),`: under-replicated partitions, ISR shrink rate, offline partitions, request latency by stage, consumer lag, disk usage and controller health.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Leader broker crash`}),t.jsx(n.td,{children:`Partitions briefly unavailable`}),t.jsx(n.td,{children:`ISR election in seconds, clients refresh metadata`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Follower slow`}),t.jsx(n.td,{children:`Drops out of ISR, less redundancy`}),t.jsx(n.td,{children:`Alert on under-replicated partitions, fix disk or network`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ISR below min.insync`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`acks=all`}),` writes rejected`]}),t.jsx(n.td,{children:`Restore replicas; do not lower settings in panic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unclean election`}),t.jsx(n.td,{children:`Committed data lost`}),t.jsx(n.td,{children:`Keep it disabled for critical topics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consumer crash`}),t.jsx(n.td,{children:`Partition reassigned, messages reprocessed`}),t.jsx(n.td,{children:`At-least-once plus idempotent handlers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Poison message`}),t.jsx(n.td,{children:`Partition stuck`}),t.jsx(n.td,{children:`Bounded retries, retry topics, DLQ`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consumer lag grows`}),t.jsx(n.td,{children:`Delayed processing, retention may delete unread data`}),t.jsx(n.td,{children:`Scale consumers up to partition count, alert on lag versus retention`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Disk full`}),t.jsx(n.td,{children:`Broker stops`}),t.jsx(n.td,{children:`Retention by size, tiered storage, capacity alerts`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and when it wins`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage model`}),t.jsx(n.td,{children:`Retained log`}),t.jsx(n.td,{children:`Delete-on-ack queue (SQS, RabbitMQ) for task queues with per-message acks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replication`}),t.jsx(n.td,{children:`Leader and ISR`}),t.jsx(n.td,{children:`Raft per partition (Redpanda) for simpler majority semantics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Durability`}),t.jsx(n.td,{children:`Replication, lazy fsync`}),t.jsx(n.td,{children:`fsync per batch when correlated power loss is a concern`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ordering`}),t.jsx(n.td,{children:`Per partition`}),t.jsx(n.td,{children:`Single partition for global order, at the cost of throughput`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delivery`}),t.jsx(n.td,{children:`At least once plus idempotency`}),t.jsx(n.td,{children:`Broker transactions for pure Kafka-to-Kafka pipelines`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delay`}),t.jsx(n.td,{children:`Tiered delay topics`}),t.jsx(n.td,{children:`Native delay (Pulsar, SQS) when available`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Sequential I/O, batching and zero-copy give very high throughput per broker`,`Retention and offsets let many groups read independently and replay history`,`Per-partition ordering with horizontal scale through more partitions`,`Replication with ISR keeps acknowledged data through broker loss`],cons:[`No per-message acknowledgement, priority or delay without extra machinery`,`Parallelism is capped by partition count and repartitioning breaks key order`,`Poison messages block a partition unless retries and DLQs are built`,`Operating partitions, rebalances and replication takes skill`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Kafka`}),`, created at LinkedIn, is the reference design for partitioned, replicated logs with ISR, consumer groups and compaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Pulsar`}),` separates serving brokers from storage in Apache BookKeeper, with native tiered storage, delayed delivery and per-message acknowledgement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redpanda`}),` implements the Kafka protocol in C++ with Raft per partition and a thread-per-core design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon Kinesis Data Streams`}),` offers shards with ordered records and retention, a managed version of the same idea.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon SQS`}),` and `,t.jsx(n.strong,{children:`RabbitMQ`}),` represent the delete-on-acknowledge queue model, with visibility timeouts and native DLQs.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KRaft`}),` replaced ZooKeeper for Kafka metadata; Kafka 4.0 (2025) removed ZooKeeper mode entirely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiered storage`}),` is now available in open-source Kafka and in most managed services, decoupling retention from broker disks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queues for Kafka`}),` (share groups, KIP-932) add queue-style consumption where several consumers share one partition with per-message acknowledgement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Diskless, object-storage-native`}),` Kafka-compatible systems (for example WarpStream) write directly to object storage, trading some latency for far lower cross-zone cost.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`new consumer rebalance protocol`}),` (KIP-848) moves assignment to the broker and reduces rebalance disruption.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A set of `,t.jsx(n.strong,{children:`numbered ledgers`}),` in a records office. Each topic has many ledgers (partitions); clerks only ever add lines at the bottom (append-only). Every ledger has two certified copies kept in other buildings, and a line is official only when the copies have it too (ISR and high watermark). Each department reading the ledgers keeps its own bookmark (offset), so accounting and auditing can read the same entries at different speeds, and anyone can flip back to re-read last week.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why is an append-only log so fast compared with a traditional queue?`,children:t.jsxs(n.p,{children:[`Writes are sequential appends to a segment file, which disks and SSDs handle at very high bandwidth. Data goes through the OS page cache, so consumers that keep up read from memory. Messages are batched and compressed end to end, so per-message overhead is tiny. Reads can use `,t.jsx(n.code,{children:`sendfile`}),` zero-copy from page cache to socket. Retention deletes whole files instead of individual messages. There is no per-message acknowledgement state to update; each consumer group stores one offset per partition.`]})}),`
`,t.jsx(s,{q:`Explain the ISR, high watermark and min.insync.replicas.`,children:t.jsxs(n.p,{children:[`The ISR is the leader plus followers that have caught up recently. The high watermark is the highest offset replicated to all ISR members; consumers only read below it, so they never see data that could vanish in a failover. `,t.jsx(n.code,{children:`min.insync.replicas`}),` is the minimum ISR size for accepting `,t.jsx(n.code,{children:`acks=all`}),` writes: with RF 3 and min ISR 2, the partition stays writable with one replica down, and rejects writes rather than accept them with only one copy. A new leader is chosen from the ISR, so committed data is never lost unless unclean election is enabled.`]})}),`
`,t.jsx(s,{q:`How do you get ordering guarantees, and what breaks them?`,children:t.jsx(n.p,{children:`Order is guaranteed only within a partition. Give related messages the same key so they hash to the same partition, and process each partition with a single consumer thread. Things that break order: adding partitions (keys remap), producer retries without idempotence when several batches are in flight, consumers that process a partition with a thread pool, and moving failed messages to a DLQ while later messages for the same key continue. Global order needs a single partition, which caps throughput.`})}),`
`,t.jsx(s,{q:`Is exactly-once delivery possible?`,children:t.jsx(n.p,{children:`Inside the broker, yes in a precise sense: the idempotent producer deduplicates retried batches per partition, and transactions let a consume-transform-produce job write outputs and its consumed offsets atomically, with consumers reading only committed data. For side effects outside the broker, such as database writes or payments, you need idempotency at the destination: store the offset or message id with the result in one transaction, or use idempotency keys. In practice the answer is at-least-once delivery plus idempotent processing, which gives effectively-once results.`})}),`
`,t.jsx(s,{q:`What happens during a consumer group rebalance, and how do you limit the pain?`,children:t.jsxs(n.p,{children:[`When a consumer joins, leaves or misses heartbeats, the coordinator reassigns partitions. With eager rebalancing all consumers stop and give up every partition, causing a pause and reprocessing from the last commit. Limit it with cooperative incremental rebalancing (only moved partitions are revoked), static group membership so restarts within a timeout do not trigger a rebalance, committing offsets on revocation, sensible `,t.jsx(n.code,{children:`max.poll.interval.ms`}),` so slow processing is not mistaken for death, and the newer broker-driven protocol where available.`]})}),`
`,t.jsx(s,{q:`How would you implement delayed messages on a log?`,children:t.jsx(n.p,{children:`Logs have no per-message timers. Use a small set of delay tiers, each a topic where every message has the same delay, so arrival order equals due order; the tier consumer pauses a partition until the head is due, then republishes to the target topic. For arbitrary delays, use a timer service backed by a sorted store or hierarchical timing wheel that publishes when due. Or choose a broker with native support, such as Pulsar's delayed delivery or SQS delay up to 15 minutes.`})}),`
`,t.jsx(s,{q:`How do you handle a poison message?`,children:t.jsx(n.p,{children:`Catch the failure, retry a few times in process with backoff for transient errors, then publish the message to a retry topic with a delay, and after a fixed number of attempts to a dead-letter topic with headers describing the error and original offset, and commit past it so the partition moves on. Alert on DLQ volume, build tooling to inspect and replay, and fix validation upstream. If per-key order matters, park all later messages for that key too.`})}),`
`,t.jsx(s,{q:`How many partitions should a topic have?`,children:t.jsx(n.p,{children:`Enough to meet peak throughput and peak consumer parallelism with headroom: for example target throughput divided by per-partition throughput (often measured at tens of MB/s), and at least the maximum number of consumers you will run in a group. Not too many, because each partition adds files, memory, metadata, replication work and failover time, and increases end-to-end latency at low traffic. Choose upfront for keyed topics, because increasing partitions later remaps keys.`})}),`
`,t.jsx(s,{q:`Kafka-style log or SQS-style queue for a background job system?`,children:t.jsx(n.p,{children:`For independent jobs where each message is handled by one worker, needs per-message acknowledgement, visibility timeouts, per-message delay and simple DLQs, and replay is not needed, an SQS or RabbitMQ style queue is simpler. Choose a log when multiple consumers need the same events, ordering per key matters, you want replay or event sourcing, or throughput is very high. Newer Kafka share groups blur this line by adding queue semantics on top of the log.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A distributed message queue at scale is a `,t.jsx(n.strong,{children:`partitioned, replicated, append-only log`}),`. Partitions give parallelism and per-key order, segments and the page cache give throughput, leader and ISR replication with the high watermark gives durability, producer acks and idempotence control write guarantees, and consumer groups with offsets give independent, replayable reading. Delivery is at-least-once plus idempotent processing; delays, retries and DLQs are layered on top; tiered storage decouples retention from broker disks.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};