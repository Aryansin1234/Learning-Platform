import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Change Data Capture`,summary:`Turn every committed insert, update and delete in a database into an ordered stream of events that other systems can consume.`,level:`Intermediate`,tags:[`CDC`,`Debezium`,`WAL`,`binlog`,`logical replication`,`outbox`,`Kafka Connect`,`DynamoDB Streams`],order:18};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Change Data Capture (CDC) reads a database's `,t.jsx(n.strong,{children:`own change log`}),` (PostgreSQL WAL, MySQL binlog, MongoDB oplog) and publishes every committed row change as an `,t.jsx(n.strong,{children:`event`}),`, in commit order, usually to Kafka. Downstream systems such as search indexes, caches, warehouses and other services stay in sync `,t.jsx(n.strong,{children:`without dual writes`}),` and without polling. The hard parts are the `,t.jsx(n.strong,{children:`initial snapshot`}),`, `,t.jsx(n.strong,{children:`schema changes`}),`, `,t.jsx(n.strong,{children:`ordering and duplicates`}),`, and keeping the log reader healthy.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Change Data Capture`}),` is the practice of detecting changes made to data in a source database and delivering them, as a stream of change events, to other systems.`]}),`
`,t.jsx(n.p,{children:`A change event typically contains:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`the `,t.jsx(n.strong,{children:`operation`}),`: create, update, delete (and read, for snapshot rows),`]}),`
`,t.jsxs(n.li,{children:[`the row `,t.jsx(n.strong,{children:`before`}),` and `,t.jsx(n.strong,{children:`after`}),` the change,`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`source metadata`}),`: database, table, transaction id, log position (LSN or binlog offset), commit timestamp.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The database stays the `,t.jsx(n.strong,{children:`single source of truth`}),`. Everything else becomes a `,t.jsx(n.strong,{children:`derived view`}),` that is updated from the change stream.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.p,{children:[`The naive way to keep two systems in sync is a `,t.jsx(n.strong,{children:`dual write`}),`: the application writes to the database and then to Elasticsearch, Redis or Kafka. That breaks in subtle ways:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`If the second write fails, the systems `,t.jsx(n.strong,{children:`diverge`}),` silently.`]}),`
`,t.jsxs(n.li,{children:[`Two concurrent requests can apply their writes to the two systems in `,t.jsx(n.strong,{children:`different orders`}),`.`]}),`
`,t.jsx(n.li,{children:`There is no atomic transaction across a database and a message broker.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`CDC fixes this by making the database commit the `,t.jsx(n.strong,{children:`only`}),` write. The change log already records every committed change, in order, exactly once, because the database needs it for crash recovery and replication. CDC just reads it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Dual writes can diverge, CDC derives everything from one commit log
flowchart LR
  subgraph Dual["Dual write"]
    A1["App"] -->|"1 write"| D1[("DB")]
    A1 -->|"2 write, may fail"| S1["Search index"]
  end
  subgraph Cdc["CDC"]
    A2["App"] -->|"only write"| D2[("DB")]
    D2 -->|"WAL / binlog"| C2["CDC connector"]
    C2 --> K2["Kafka topic"]
    K2 --> S2["Search index"]
    K2 --> R2["Cache invalidator"]
    K2 --> W2["Warehouse"]
  end
`})}),`
`,t.jsx(o,{items:[{value:`sub-second`,label:`Typical end-to-end lag for log-based CDC in a healthy pipeline`},{value:`24 hours`,label:`DynamoDB Streams record retention`},{value:`0 extra queries`,label:`Log-based CDC adds no polling queries to the source tables`},{value:`1 slot per consumer`,label:`PostgreSQL logical replication slot per connector, which retains WAL until acknowledged`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`approaches-to-capturing-changes`,children:`Approaches to capturing changes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Captures deletes`}),t.jsx(n.th,{children:`Load on source`}),t.jsx(n.th,{children:`Ordering and fidelity`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timestamp polling`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SELECT ... WHERE updated_at > last_seen`}),` on a schedule`]}),t.jsx(n.td,{children:`No (unless soft deletes)`}),t.jsx(n.td,{children:`Repeated queries`}),t.jsx(n.td,{children:`Misses intermediate updates, clock and transaction visibility gaps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Triggers`}),t.jsx(n.td,{children:`DB triggers write each change to an audit table`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Extra write in every transaction`}),t.jsx(n.td,{children:`Accurate but slows writes, hard to manage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Diff snapshots`}),t.jsx(n.td,{children:`Compare full table dumps`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Very high`}),t.jsx(n.td,{children:`Batch only, no intermediate states`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Log-based`}),t.jsx(n.td,{children:`Read the transaction log (WAL, binlog, oplog, redo log)`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Very low`}),t.jsx(n.td,{children:`Every committed change, in commit order`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Native streams`}),t.jsx(n.td,{children:`Managed feed from the DB (DynamoDB Streams, MongoDB change streams, Spanner change streams)`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Ordered per key or shard`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Log-based CDC`}),` is the default choice for production systems. Polling is still common in simple ETL tools because it needs no special database privileges.`]}),`
`,t.jsx(n.h3,{id:`log-based-cdc-internals`,children:`Log-based CDC internals`}),`
`,t.jsxs(n.p,{children:[`Every serious database writes changes to an append-only log before applying them, for durability and replication (see `,t.jsx(n.a,{href:`#/data-storage/replication`,children:`Replication`}),` and `,t.jsx(n.a,{href:`#/data-storage/storage-engines`,children:`Storage Engines`}),`). CDC connectors attach to that log like a replica would.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL`}),`: logical decoding turns the physical WAL into logical row changes using an output plugin (`,t.jsx(n.code,{children:`pgoutput`}),`, which is built in, or `,t.jsx(n.code,{children:`wal2json`}),`). A `,t.jsx(n.strong,{children:`publication`}),` selects tables and a `,t.jsx(n.strong,{children:`replication slot`}),` tracks how far the consumer has read. Tables need `,t.jsx(n.code,{children:`REPLICA IDENTITY`}),` set so updates and deletes carry the old key (or `,t.jsx(n.code,{children:`FULL`}),` for the entire old row).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MySQL / MariaDB`}),`: the connector registers as a replica and reads the `,t.jsx(n.strong,{children:`binlog`}),`, which must be in `,t.jsx(n.code,{children:`binlog_format = ROW`}),` (with `,t.jsx(n.code,{children:`binlog_row_image = FULL`}),` for complete before images). Positions are tracked with GTIDs or file plus offset.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB`}),`: `,t.jsx(n.strong,{children:`change streams`}),` built on the oplog, with a resume token per event.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SQL Server`}),`: built-in CDC writes changes to change tables from the transaction log; connectors read those tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Oracle`}),`: LogMiner, XStream or GoldenGate read the redo logs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB`}),`: `,t.jsx(n.strong,{children:`DynamoDB Streams`}),` (24 hours retention, ordered per item) or Kinesis Data Streams for DynamoDB.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Log-based CDC from PostgreSQL to Kafka with Debezium
sequenceDiagram
  autonumber
  participant App
  participant PG as PostgreSQL
  participant DBZ as Debezium connector
  participant K as Kafka
  participant ES as Search consumer
  App->>PG: UPDATE orders SET status = shipped WHERE id = 7
  PG->>PG: write to WAL, COMMIT at LSN 0/16B3748
  PG-->>App: OK
  DBZ->>PG: stream from replication slot
  PG-->>DBZ: decoded change, before and after row
  DBZ->>K: produce to dbserver.public.orders, key id = 7
  K-->>DBZ: ack
  DBZ->>PG: confirm flushed LSN 0/16B3748
  Note over PG: WAL up to this LSN can now be recycled
  ES->>K: poll
  K-->>ES: change event for order 7
  ES->>ES: upsert document 7, commit offset
`})}),`
`,t.jsxs(n.p,{children:[`The key detail is the `,t.jsx(n.strong,{children:`acknowledgement loop`}),`: the connector only confirms an LSN back to PostgreSQL after Kafka has durably accepted the event. If the connector crashes, it resumes from the last confirmed LSN and may `,t.jsx(n.strong,{children:`re-send`}),` some events, but never skips one. That is `,t.jsx(n.strong,{children:`at-least-once`}),` delivery.`]}),`
`,t.jsx(n.h3,{id:`anatomy-of-a-change-event`,children:`Anatomy of a change event`}),`
`,t.jsx(n.p,{children:`Debezium, the most widely used open-source CDC platform, emits an envelope like this:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "before": { "id": 7, "status": "paid", "total": 4999 },
  "after":  { "id": 7, "status": "shipped", "total": 4999 },
  "source": {
    "connector": "postgresql",
    "db": "shop",
    "schema": "public",
    "table": "orders",
    "txId": 88213,
    "lsn": 23803720,
    "ts_ms": 1767139200000
  },
  "op": "u",
  "ts_ms": 1767139200042
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`op`}),` is `,t.jsx(n.code,{children:`c`}),` (create), `,t.jsx(n.code,{children:`u`}),` (update), `,t.jsx(n.code,{children:`d`}),` (delete) or `,t.jsx(n.code,{children:`r`}),` (read during a snapshot). A delete has `,t.jsx(n.code,{children:`after: null`}),` and is usually followed by a `,t.jsx(n.strong,{children:`tombstone`}),` (a record with the same key and a null value) so Kafka `,t.jsx(n.strong,{children:`log compaction`}),` can eventually remove the key entirely.`]}),`
`,t.jsxs(n.p,{children:[`The Kafka message `,t.jsx(n.strong,{children:`key is the primary key`}),` of the row. Because Kafka preserves order within a partition and all events for a key go to the same partition, consumers see changes to any single row `,t.jsx(n.strong,{children:`in order`}),`. There is no global order across rows unless you use a single partition. See `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka Deep Dive`}),`.`]}),`
`,t.jsx(n.h3,{id:`snapshot-then-stream`,children:`Snapshot then stream`}),`
`,t.jsxs(n.p,{children:[`A new connector has a problem: the log only holds recent changes, but consumers need `,t.jsx(n.strong,{children:`all existing rows`}),` too. CDC tools solve it with an initial snapshot followed by streaming.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of a CDC connector
stateDiagram-v2
  [*] --> Snapshotting
  Snapshotting --> Streaming: snapshot complete, switch to log at recorded position
  Streaming --> Streaming: new committed changes
  Streaming --> Paused: connector stopped or rebalanced
  Paused --> Streaming: resume from last confirmed offset
  Streaming --> IncrementalSnapshot: signal to re-snapshot a table
  IncrementalSnapshot --> Streaming: chunks merged with live changes
  Paused --> Snapshotting: offset lost or log purged
  Streaming --> Failed: schema error or slot dropped
  Failed --> Snapshotting: reset and re-sync
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Record the current log position`}),` (for example the LSN or binlog GTID set).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read every row`}),` of the selected tables in a consistent snapshot and emit them as `,t.jsx(n.code,{children:`op: r`}),` events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Switch to streaming`}),` from the recorded position, so no change between the snapshot and the switch is lost.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Classic snapshots of very large tables can take hours and may hold locks or long transactions. `,t.jsx(n.strong,{children:`Incremental snapshots`}),` (based on Netflix's DBLog watermark algorithm, supported by Debezium) read the table in `,t.jsx(n.strong,{children:`chunks by primary key`}),` while streaming continues. Watermark events written to a signalling table let the connector drop snapshot rows that were changed by live events in the same window, so the newest version always wins.`]}),`
`,t.jsx(n.p,{children:`The walkthrough follows one connector from setup to a crash and recovery.`}),`
`,t.jsx(l,{title:`CDC pipeline: snapshot, stream, crash and resume`,height:340,nodes:[{id:`app`,label:`Order service`,sub:`writes orders`,x:10,y:22,kind:`service`},{id:`pg`,label:`PostgreSQL`,sub:`WAL + slot`,x:10,y:78,kind:`db`},{id:`dbz`,label:`Debezium`,sub:`Kafka Connect`,x:42,y:50,kind:`worker`},{id:`kafka`,label:`Kafka`,sub:`orders topic`,x:70,y:50,kind:`queue`},{id:`es`,label:`Search indexer`,sub:`Elasticsearch`,x:92,y:18,kind:`service`},{id:`cache`,label:`Cache invalidator`,sub:`Redis DEL`,x:92,y:82,kind:`cache`}],steps:[{from:`dbz`,to:`pg`,label:`create slot, note LSN 0/A100`,detail:`The connector creates a logical replication slot and records the current WAL position before reading any data.`},{from:`pg`,to:`dbz`,label:`snapshot rows (op r)`,detail:`All existing orders are read inside a consistent snapshot and emitted as read events, so consumers start with a full copy.`},{from:`dbz`,to:`kafka`,label:`2M snapshot events`,detail:`Each row becomes a message keyed by order id. Consumers build their initial index and cache state from these.`},{from:`app`,to:`pg`,label:`UPDATE order 7 status shipped`,detail:`Normal traffic continues. The service writes only to PostgreSQL, with no second write to search or cache.`},{from:`pg`,to:`dbz`,label:`decoded change at LSN 0/A2F0`,detail:`Streaming mode: logical decoding delivers the committed change with the before and after row from the slot.`},{from:`dbz`,to:`kafka`,label:`produce key 7 (op u)`,tone:`ok`,detail:`The event lands in the partition for key 7, after every earlier change to the same order, so per-row ordering is preserved.`},{from:`kafka`,to:`es`,label:`consume, upsert doc 7`,tone:`ok`,detail:`The indexer applies the after image. Applying it twice gives the same result, which makes the consumer idempotent.`},{from:`kafka`,to:`cache`,label:`consume, DEL order:7`,detail:`A second consumer group deletes the cached order so the next read reloads fresh data.`},{from:`dbz`,to:`pg`,label:`crash, restart from confirmed LSN`,tone:`warn`,detail:`The connector died after producing but before confirming the LSN. On restart it re-reads from the last confirmed position and re-sends a few events. Consumers must tolerate these duplicates.`}]}),`
`,t.jsx(n.h2,{id:`types-and-variants`,children:`Types and variants`}),`
`,t.jsx(n.h3,{id:`by-capture-method`,children:`By capture method`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log-based`}),` (Debezium, AWS DMS, Google Datastream, Fivetran and Airbyte log connectors, Flink CDC): lowest overhead and highest fidelity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trigger-based`}),`: simple to reason about, but adds write latency and is hard to evolve. Still useful on databases without accessible logs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query-based`}),` (polling on `,t.jsx(n.code,{children:`updated_at`}),` or an incrementing id): easy, but misses deletes and intermediate states, and needs indexes on the polling column.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`by-delivery-shape`,children:`By delivery shape`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Row-level change events`}),` (the usual CDC output): one event per changed row.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional events`}),`: events grouped with transaction boundaries (Debezium can emit BEGIN and END markers with event counts) so consumers can apply whole transactions atomically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outbox events`}),`: the application writes a business event to an `,t.jsx(n.code,{children:`outbox`}),` table in the same transaction as the state change, and CDC publishes only that table. This is the `,t.jsx(n.strong,{children:`transactional outbox pattern`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`the-transactional-outbox`,children:`The transactional outbox`}),`
`,t.jsxs(n.p,{children:[`Raw table changes leak your internal schema to every consumer. The outbox pattern publishes `,t.jsx(n.strong,{children:`intentional domain events`}),` instead, while keeping atomicity.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`BEGIN;
UPDATE orders SET status = 'shipped' WHERE id = 7;
INSERT INTO outbox (id, aggregate_type, aggregate_id, type, payload)
VALUES (gen_random_uuid(), 'order', '7', 'OrderShipped',
        '{"orderId": 7, "carrier": "UPS", "tracking": "1Z999"}');
COMMIT;
`})}),`
`,t.jsxs(n.p,{children:[`CDC tails the `,t.jsx(n.code,{children:`outbox`}),` table and routes each row to a topic based on `,t.jsx(n.code,{children:`aggregate_type`}),` (Debezium ships an outbox event router transform for this). Either both the state change and the event are committed, or neither is. Outbox rows can be deleted right after insert; the log still holds the insert. See `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed Transactions`}),` and `,t.jsx(n.a,{href:`#/communication/event-sourcing-cqrs`,children:`Event Sourcing and CQRS`}),`.`]}),`
`,t.jsx(n.h2,{id:`common-use-cases`,children:`Common use cases`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Use case`}),t.jsx(n.th,{children:`Consumer`}),t.jsx(n.th,{children:`Why CDC helps`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Search indexing`}),t.jsx(n.td,{children:`Elasticsearch or OpenSearch indexer`}),t.jsxs(n.td,{children:[`Index stays close to the DB without dual writes, see `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search Engines`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache invalidation`}),t.jsx(n.td,{children:`Service that deletes or refreshes keys`}),t.jsxs(n.td,{children:[`Invalidate exactly the rows that changed, see `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Analytics and lakehouse`}),t.jsx(n.td,{children:`Warehouse loader, Iceberg or Delta sink`}),t.jsxs(n.td,{children:[`Near real-time data without nightly full dumps, see `,t.jsx(n.a,{href:`#/data-storage/data-warehouses-lakehouses`,children:`Data Warehouses and Lakehouses`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Microservice integration`}),t.jsx(n.td,{children:`Other services via outbox events`}),t.jsxs(n.td,{children:[`Reliable events with no distributed transaction, see `,t.jsx(n.a,{href:`#/architecture-ops/microservices`,children:`Microservices`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Database migration`}),t.jsx(n.td,{children:`New database kept in sync`}),t.jsx(n.td,{children:`Zero-downtime migrations: snapshot, stream, verify, cut over`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Audit and history`}),t.jsx(n.td,{children:`Audit store`}),t.jsx(n.td,{children:`Every change with before and after images`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Materialised views and CQRS`}),t.jsx(n.td,{children:`Read models`}),t.jsx(n.td,{children:`Build query-optimised views from the write model`})]})]})]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn Databus`}),`: one of the earliest large-scale CDC systems, streaming changes from Oracle and MySQL to caches, search indexes and the social graph.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix DBLog`}),`: Netflix built DBLog for MySQL and PostgreSQL CDC and published its watermark-based algorithm for taking full snapshots while streaming continues without locking tables. Debezium's incremental snapshots follow the same idea.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airbnb SpinalTap`}),`: a CDC service that tails MySQL binlogs and publishes changes to Kafka for cache invalidation, search and offline pipelines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Debezium on Kafka Connect`}),` is the most common open-source CDC setup, used by many companies to feed search, analytics and service integration from PostgreSQL, MySQL and MongoDB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Supabase Realtime`}),` uses PostgreSQL logical replication to push database changes to browser clients over WebSockets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS`}),`: DMS for migrations with ongoing replication, DynamoDB Streams feeding Lambda, and zero-ETL integrations that replicate Aurora and other databases into Redshift without a self-managed pipeline.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Removes dual writes: the database commit is the only write, so systems cannot silently diverge`,`Captures every change including deletes, in commit order per row`,`Very low overhead on the source compared with polling or triggers`,`Near real-time propagation, often under a second`,`Decouples consumers: new consumers replay from Kafka without touching the source`,`Enables zero-downtime migrations and audit history`],cons:[`Couples consumers to the source schema unless you use an outbox or a transformation layer`,`Operational complexity: connectors, Kafka Connect, schema registry, monitoring lag`,`At-least-once delivery: consumers must be idempotent`,`Unconsumed replication slots or binlog retention can fill the source disk`,`Derived systems are eventually consistent with the source`,`Requires elevated privileges and database configuration changes (replication role, ROW binlog)`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsx(n.p,{children:`Use CDC when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Several systems must reflect the same data (search, cache, warehouse, other services) and `,t.jsx(n.strong,{children:`dual writes are risky`}),`.`]}),`
`,t.jsxs(n.li,{children:[`You need `,t.jsx(n.strong,{children:`deletes and every intermediate change`}),`, not just the latest state.`]}),`
`,t.jsxs(n.li,{children:[`You are `,t.jsx(n.strong,{children:`migrating`}),` between databases or splitting a monolith and need the old and new stores in sync.`]}),`
`,t.jsxs(n.li,{children:[`You want `,t.jsx(n.strong,{children:`near real-time analytics`}),` without heavy batch extracts.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Avoid or postpone it when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`One system needs a daily copy and a nightly batch export is simpler and enough.`}),`
`,t.jsx(n.li,{children:`The database is managed in a way that does not expose its log or replication privileges.`}),`
`,t.jsxs(n.li,{children:[`Consumers need `,t.jsx(n.strong,{children:`strong, synchronous consistency`}),` with the source on every read. CDC is asynchronous.`]}),`
`,t.jsx(n.li,{children:`You would be exposing an unstable internal schema to many teams. Use an outbox or a stable API instead.`}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer log-based CDC`}),` over polling and triggers for production pipelines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key events by primary key`}),` so per-row order is preserved across partitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Make consumers idempotent`}),`: upserts by key, or track the source LSN or offset per key and ignore older events. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a schema registry`}),` (Avro, Protobuf or JSON Schema) with compatibility rules, and treat source schema changes as API changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use the outbox pattern`}),` for cross-service events instead of exposing raw tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor lag and slot health`}),`: replication slot retained WAL, binlog retention, connector lag in seconds and Kafka consumer lag. Alert before the disk fills.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop unused slots`}),`: an abandoned PostgreSQL slot retains WAL forever. Set `,t.jsx(n.code,{children:`max_slot_wal_keep_size`}),` as a safety limit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan snapshots`}),`: use incremental snapshots for large tables, and run them against a replica where supported.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enable compaction with tombstones`}),` for topics that represent current state, so new consumers can rebuild from a compact log.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filter at the source`}),`: capture only the tables and columns you need, and mask sensitive columns before they leave the database boundary.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WAL or binlog bloat`}),`: the connector is down for a weekend, the slot pins WAL, and the primary runs out of disk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Losing position`}),`: binlogs are purged before a stopped connector resumes, forcing a full re-snapshot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Assuming exactly once`}),`: duplicates after restarts break non-idempotent consumers, such as one that sends an email per event.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Assuming global ordering`}),`: events for different keys in different partitions can be consumed in any relative order. Cross-row invariants need transaction metadata or a single partition.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Breaking schema changes`}),`: renaming a column upstream breaks every consumer at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Missing before images`}),`: without `,t.jsx(n.code,{children:`REPLICA IDENTITY FULL`}),` or `,t.jsx(n.code,{children:`binlog_row_image = FULL`}),`, update and delete events may only carry the primary key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover surprises`}),`: on older PostgreSQL versions, logical slots did not move to the new primary after failover, so the connector had to re-snapshot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Large transactions`}),`: a bulk update of 50 million rows becomes 50 million events and a lag spike for every consumer.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover-safe logical slots in PostgreSQL 17`}),`: logical replication slots can be synchronised to physical standbys, so CDC connectors can continue after a primary failover instead of re-snapshotting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-ETL integrations`}),`: cloud providers offer managed replication from operational databases to warehouses (for example AWS zero-ETL from Aurora to Redshift, and Google Datastream into BigQuery), hiding the CDC pipeline entirely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC straight into open table formats`}),`: pipelines increasingly land change streams in Apache Iceberg, Delta Lake or Apache Hudi tables with upserts and deletes, rather than in a warehouse first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flink CDC`}),` is now part of the Apache Flink project and lets you define end-to-end CDC pipelines (source database to sink) with schema evolution handled by the framework.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Change Data Capture`,tagline:`Derive events from the DB log`,points:[`Source of truth is the table state`,`Events describe row changes`,`No application changes needed`,`Consumers may couple to the schema`]},{title:`Event sourcing`,tagline:`Events are the source of truth`,points:[`State is rebuilt by replaying events`,`Events describe business facts`,`Designed into the application`,`Full history by design`]},{title:`Batch ETL`,tagline:`Periodic bulk copies`,points:[`Extract full or incremental snapshots on a schedule`,`Minutes to hours of latency`,`Misses intermediate changes and often deletes`,`Simple to operate`]}]}),`
`,t.jsxs(n.p,{children:[`CDC and event sourcing often meet in the middle through the outbox pattern: the application stores state normally, writes a domain event to the outbox, and CDC publishes it. Related: `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`Message Queues`}),`, `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs Stream Processing`}),`, `,t.jsx(n.a,{href:`#/foundations/eventual-consistency`,children:`Eventual Consistency`}),`, `,t.jsx(n.a,{href:`#/data-storage/replication`,children:`Replication`}),`.`]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A bank keeps a `,t.jsx(n.strong,{children:`ledger`}),` of every transaction it posts. Instead of each department phoning the teller to ask what changed (polling), or the teller trying to call every department after each deposit (dual writes), the departments get a `,t.jsx(n.strong,{children:`photocopy of each new ledger line`}),` as soon as it is written. They all see the same entries, in the same order, and if a department was out for a day it just reads the lines it missed.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`What is CDC and why is it better than dual writes?`,children:[t.jsx(n.p,{children:`CDC captures committed changes from a database's transaction log and publishes them as events. With dual writes, the application writes to the database and then to another system; if the second write fails or two requests interleave, the systems diverge and nothing detects it, because there is no atomic transaction spanning both.`}),t.jsx(n.p,{children:`With CDC the database commit is the only write. The log already holds every committed change in order, so derived systems (search, cache, analytics) are updated from the same truth. They lag slightly, but they converge, and a failed consumer can replay from its last offset.`})]}),`
`,t.jsxs(c,{q:`How does log-based CDC work in PostgreSQL?`,children:[t.jsxs(n.p,{children:[`PostgreSQL writes all changes to the WAL. With `,t.jsx(n.code,{children:`wal_level = logical`}),`, logical decoding converts WAL records into row-level changes using an output plugin such as `,t.jsx(n.code,{children:`pgoutput`}),`. A publication selects tables, and a replication slot tracks the position the consumer has confirmed.`]}),t.jsxs(n.p,{children:[`The connector (for example Debezium) streams changes from the slot, produces them to Kafka keyed by primary key, and confirms the LSN after Kafka acknowledges. PostgreSQL retains WAL until it is confirmed, which guarantees no change is missed but means an idle slot can fill the disk. `,t.jsx(n.code,{children:`REPLICA IDENTITY`}),` controls whether updates and deletes include old column values.`]})]}),`
`,t.jsxs(c,{q:`How do you handle the initial load when you start CDC on an existing table?`,children:[t.jsx(n.p,{children:`Record the current log position, take a consistent snapshot of all rows and emit them as snapshot events, then start streaming from the recorded position. Nothing is lost because changes during the snapshot are in the log after that position.`}),t.jsx(n.p,{children:`For very large tables, use an incremental snapshot: read the table in primary-key chunks while streaming continues, and use watermarks (the DBLog approach) to discard snapshot rows that were changed by live events in the same window. This avoids long-running transactions and lets you re-snapshot individual tables later.`})]}),`
`,t.jsxs(c,{q:`What delivery guarantees does CDC give, and how should consumers cope?`,children:[t.jsxs(n.p,{children:[`Typically `,t.jsx(n.strong,{children:`at-least-once`}),`. The connector confirms its log position only after the broker accepts events, so a crash in between causes some events to be re-sent. Within a key, order is preserved because all events for a primary key go to the same partition.`]}),t.jsxs(n.p,{children:[`Consumers should be `,t.jsx(n.strong,{children:`idempotent`}),`: apply the after image as an upsert, treat deletes as idempotent deletes, or store the source LSN per key and ignore events with an older LSN. Side-effecting consumers (sending emails, charging cards) need a deduplication table keyed by event id. Kafka transactions can give exactly-once inside Kafka, but external sinks still need idempotent writes.`]})]}),`
`,t.jsxs(c,{q:`What is the transactional outbox pattern and how does CDC relate to it?`,children:[t.jsxs(n.p,{children:[`The service writes its state change and a row in an `,t.jsx(n.code,{children:`outbox`}),` table in the same local transaction. A CDC connector tails the outbox table and publishes each row as a domain event, routed by aggregate type.`]}),t.jsx(n.p,{children:`This gives atomicity (state and event are committed together or not at all) without a distributed transaction, and it decouples consumers from internal tables because the outbox payload is a deliberate, versioned event contract. The outbox rows can be deleted immediately, since CDC reads the insert from the log.`})]}),`
`,t.jsx(c,{q:`How would you keep Elasticsearch in sync with a PostgreSQL product catalogue?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Enable logical replication on PostgreSQL and run Debezium to stream the `,t.jsx(n.code,{children:`products`}),` table (and related tables) to Kafka, keyed by product id.`]}),`
`,t.jsx(n.li,{children:`An indexer consumer reads the topic and upserts documents by id; deletes remove the document. Use the source LSN or an updated version number as the Elasticsearch external version so older events cannot overwrite newer ones.`}),`
`,t.jsx(n.li,{children:`If a document needs data from several tables, either denormalise in a stream processor (Flink or Kafka Streams joins) or re-read the full product from a replica on each change.`}),`
`,t.jsx(n.li,{children:`Do the initial load with a snapshot, monitor connector and consumer lag, and accept that search is eventually consistent, typically under a second behind.`}),`
`]})}),`
`,t.jsxs(c,{q:`What can go wrong operationally with CDC?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disk exhaustion`}),` on the source when a replication slot is not consumed or binlogs are retained too long.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lost position`}),` when logs are purged before a stopped connector resumes, forcing a full re-snapshot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema changes`}),` that break consumers or serialisation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover`}),`: logical slots historically did not survive primary failover in PostgreSQL (addressed by slot synchronisation in PostgreSQL 17).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lag spikes`}),` from huge transactions or bulk backfills.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Duplicates`}),` after restarts hitting non-idempotent consumers.`]}),`
`]}),t.jsxs(n.p,{children:[`Mitigate with lag and slot alerts, `,t.jsx(n.code,{children:`max_slot_wal_keep_size`}),`, schema registry compatibility checks, idempotent consumers and incremental snapshots.`]})]}),`
`,t.jsxs(c,{q:`CDC versus event sourcing: what is the difference?`,children:[t.jsxs(n.p,{children:[`In `,t.jsx(n.strong,{children:`CDC`}),`, the database tables are the source of truth and events are derived from row changes after the fact. Events are low-level (row before and after) unless you use an outbox, and you can add CDC to an existing application without changing it.`]}),t.jsxs(n.p,{children:[`In `,t.jsx(n.strong,{children:`event sourcing`}),`, the event log is the source of truth and the current state is computed by replaying events. Events are business facts designed up front (`,t.jsx(n.code,{children:`OrderShipped`}),`), and the whole application is built around them. CDC is an integration technique; event sourcing is an application architecture.`]})]}),`
`,t.jsxs(c,{q:`How would you use CDC for a zero-downtime database migration?`,children:[t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Snapshot the old database into the new one and start CDC streaming changes from the old to the new.`}),`
`,t.jsx(n.li,{children:`Wait until replication lag is near zero and verify with row counts and checksums on sample ranges.`}),`
`,t.jsx(n.li,{children:`Optionally run shadow reads against the new database and compare results.`}),`
`,t.jsx(n.li,{children:`Briefly stop writes or put the old database in read-only mode, let the last changes drain, then switch the application to the new database.`}),`
`,t.jsx(n.li,{children:`Optionally run reverse CDC from new to old for a while so you can roll back.`}),`
`]}),t.jsx(n.p,{children:`The old system stays live until cutover, so downtime is limited to seconds.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`CDC turns the database's `,t.jsx(n.strong,{children:`own commit log`}),` into an ordered stream of row-change events, so search, caches, warehouses and other services stay in sync `,t.jsx(n.strong,{children:`without dual writes`}),`. In interviews, say log-based capture (WAL, binlog), snapshot then stream, key by primary key for per-row order, at-least-once delivery with idempotent consumers, the outbox pattern for domain events, and monitoring of slot retention and lag.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};