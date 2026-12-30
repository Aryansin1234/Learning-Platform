import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Storage Engines: B-Trees, LSM Trees & WAL`,summary:`How databases actually put bytes on disk: write-ahead logs, B+tree pages, LSM memtables and compaction, and the read, write and space costs of each.`,level:`Advanced`,tags:[`WAL`,`B+ tree`,`LSM tree`,`SSTable`,`compaction`,`bloom filter`,`RocksDB`,`InnoDB`,`MVCC`,`VACUUM`],order:9};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`storage engine`}),` is the part of a database that stores and retrieves bytes on disk. Almost all engines first append changes to a `,t.jsx(n.strong,{children:`write-ahead log (WAL)`}),` for durability. Then they either update sorted pages `,t.jsx(n.strong,{children:`in place`}),` (`,t.jsx(n.strong,{children:`B+trees`}),`: InnoDB, PostgreSQL indexes) or buffer writes in memory and write sorted, immutable files that are merged later (`,t.jsx(n.strong,{children:`LSM trees`}),`: RocksDB, Cassandra). B+trees favour reads; LSM trees favour writes. Every design trades `,t.jsx(n.strong,{children:`read, write and space amplification`}),` against each other.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`storage engine`}),` sits below the query planner. Its job: make writes `,t.jsx(n.strong,{children:`durable`}),`, make reads `,t.jsx(n.strong,{children:`fast`}),`, survive `,t.jsx(n.strong,{children:`crashes`}),`, and support `,t.jsx(n.strong,{children:`concurrency`}),` (locks or MVCC). Some databases let you pick one (MySQL with InnoDB or MyRocks), others have one built in (PostgreSQL heap and B-tree, Cassandra LSM).`]}),`
`,t.jsx(n.p,{children:`Key building blocks:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-ahead log (WAL)`}),`: an append-only file of changes, flushed before a commit is acknowledged.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Page cache / buffer pool`}),`: in-memory copies of disk pages (InnoDB buffer pool, Postgres `,t.jsx(n.code,{children:`shared_buffers`}),` plus the OS page cache).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpointing`}),`: periodically writing dirty pages to their home location so old WAL can be recycled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Index structure`}),`: a B+tree (update in place) or an LSM tree (append, then merge).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Where a write goes in a classic page-based engine
flowchart LR
  TX["COMMIT"] --> WAL[("WAL on disk: append + fsync")]
  TX --> BP["Buffer pool: modify page in memory (dirty)"]
  BP -->|"checkpoint / background writer"| DATA[("Data files: pages written in place")]
  WAL -->|"after checkpoint"| RECYCLE["Old WAL segments recycled or archived"]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Performance shape`}),`: write-heavy ingest (logs, metrics, messages) suits LSM; read-heavy OLTP with range scans suits B+trees.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hardware cost`}),`: write amplification wears out SSDs and eats I/O budget; space amplification multiplies storage bills.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operational surprises`}),` come from the engine: Postgres table bloat and vacuum, RocksDB compaction stalls, InnoDB page splits from random UUID keys.`]}),`
`,t.jsxs(n.li,{children:[`Interviewers use this topic to test whether you understand `,t.jsx(n.strong,{children:`why`}),` a database is fast or slow, not just which one to pick.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-write-ahead-log`,children:`The write-ahead log`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Rule: log first, data later.`}),` Before a change to a data page may reach disk, the log record describing it must be on disk.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant E as Engine
  participant B as Buffer pool
  participant W as WAL file
  participant D as Data file
  C->>E: UPDATE accounts SET balance = 90 WHERE id = 1
  E->>B: Modify page 812 in memory (now dirty)
  E->>W: Append redo record with LSN 5001
  C->>E: COMMIT
  E->>W: fsync up to commit LSN
  E-->>C: COMMIT OK
  Note over B,D: Later, at a checkpoint
  B->>D: Write dirty page 812 in place
  Note over W: WAL before the checkpoint can now be recycled
`})}),`
`,t.jsx(n.p,{children:`Why this works:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability with sequential I/O`}),`: one sequential append plus `,t.jsx(n.code,{children:`fsync`}),` per commit (group commit batches many) is far cheaper than random writes to every touched page.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Crash recovery`}),`: on restart, the engine starts at the last checkpoint and `,t.jsx(n.strong,{children:`replays`}),` WAL records (redo). Changes from uncommitted transactions are undone (InnoDB uses its undo log; Postgres simply never marks them committed).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replication and CDC`}),`: the same log streams to replicas (Postgres streaming replication) and to tools like Debezium.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Checkpoints`}),` bound recovery time. Postgres checkpoints every `,t.jsx(n.code,{children:`checkpoint_timeout`}),` (5 minutes by default) or when `,t.jsx(n.code,{children:`max_wal_size`}),` (1 GB by default) fills. After a checkpoint, Postgres writes the `,t.jsx(n.strong,{children:`full page image`}),` on the first change to each page (`,t.jsx(n.code,{children:`full_page_writes`}),`) so a torn, half-written page can be repaired. InnoDB solves the same problem with its `,t.jsx(n.strong,{children:`doublewrite buffer`}),`.`]}),`
`,t.jsx(n.h2,{id:`btrees`,children:`B+trees`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`B+tree`}),` keeps keys sorted in fixed-size pages (8 KB in Postgres, 16 KB in InnoDB). Internal pages hold separator keys and child pointers; leaf pages hold the keys plus either the row (clustered) or a pointer to it, and are linked left to right for range scans. With a fan-out of hundreds, three or four levels cover billions of keys.`]}),`
`,t.jsx(n.h3,{id:`page-splits`,children:`Page splits`}),`
`,t.jsxs(n.p,{children:[`When an insert lands in a full leaf, the engine `,t.jsx(n.strong,{children:`splits`}),` it:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Inserting key 25 into a full leaf
flowchart TB
  subgraph Before ["Before"]
    P0["Parent keys: 10, 40"] --> L0["Leaf: 10 15 20 30 35 (full)"]
  end
  subgraph After ["After split"]
    P1["Parent keys: 10, 25, 40"] --> LA["Leaf A: 10 15 20"]
    P1 --> LB["Leaf B: 25 30 35"]
  end
  Before ==>|"INSERT 25"| After
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Allocate a new page and move roughly half the entries to it.`}),`
`,t.jsxs(n.li,{children:[`Insert a new separator key into the `,t.jsx(n.strong,{children:`parent`}),`.`]}),`
`,t.jsx(n.li,{children:`If the parent is full too, it splits as well; a split at the root adds a level, which is how the tree grows in height.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Every split dirties several pages and leaves both halves part-empty. `,t.jsx(n.strong,{children:`Random keys`}),` (UUIDv4) cause splits all over the tree and poor cache locality; `,t.jsx(n.strong,{children:`sequential keys`}),` (auto-increment, UUIDv7, Snowflake IDs) append at the right edge, and InnoDB then fills pages almost completely.`]}),`
`,t.jsx(n.h3,{id:`innodb-vs-postgresql-layout`,children:`InnoDB vs PostgreSQL layout`}),`
`,t.jsx(i,{items:[{title:`InnoDB (MySQL)`,tagline:`Clustered index`,points:[`The table is a B+tree ordered by primary key; rows live in the leaves`,`Secondary indexes store the primary key, so lookups go secondary → primary`,`Old row versions live in the undo log (MVCC), purged by a background thread`,`Redo log + doublewrite buffer for crash safety`]},{title:`PostgreSQL`,tagline:`Heap + separate indexes`,points:[`Rows live in an unordered heap; every index (including the primary key) points to a tuple ID`,`UPDATE writes a new tuple version; the old one stays until VACUUM`,`HOT updates avoid touching indexes when no indexed column changes`,`WAL + full-page writes for crash safety`]}]}),`
`,t.jsx(n.h3,{id:`postgresql-mvcc-and-vacuum`,children:`PostgreSQL MVCC and VACUUM`}),`
`,t.jsxs(n.p,{children:[`Each heap tuple carries `,t.jsx(n.code,{children:`xmin`}),` (the transaction that created it) and `,t.jsx(n.code,{children:`xmax`}),` (the one that deleted or replaced it). A query sees the versions that are valid for its snapshot. That gives readers and writers no blocking, but:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dead tuples`}),` accumulate after updates and deletes. `,t.jsx(n.strong,{children:`VACUUM`}),` (usually `,t.jsx(n.strong,{children:`autovacuum`}),`) marks their space reusable and updates the `,t.jsx(n.strong,{children:`visibility map`}),`, which also enables index-only scans.`]}),`
`,t.jsxs(n.li,{children:[`Long-running transactions hold back the cleanup horizon, so tables `,t.jsx(n.strong,{children:`bloat`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Transaction IDs are 32-bit, so old tuples must be `,t.jsx(n.strong,{children:`frozen`}),` before the counter wraps around. Ignoring autovacuum can eventually force the database to stop accepting writes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`lsm-trees`,children:`LSM trees`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`log-structured merge tree`}),` never updates data in place. Writes go to memory, are flushed as sorted immutable files and are merged in the background.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% LSM write path and read path
flowchart LR
  W["Put(key, value)"] --> WAL[("WAL")]
  W --> MT["Memtable (sorted, in RAM)"]
  MT -->|"full: becomes immutable"| IMM["Immutable memtable"]
  IMM -->|"flush"| L0[("L0 SSTables")]
  L0 -->|"compaction"| L1[("L1")]
  L1 -->|"compaction"| L2[("L2 ... Ln")]
  R["Get(key)"] -.->|"1"| MT
  R -.->|"2"| IMM
  R -.->|"3: bloom filter first"| L0
  R -.->|"4"| L1
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memtable`}),`: a sorted in-memory structure (a skiplist in RocksDB). In RocksDB `,t.jsx(n.code,{children:`write_buffer_size`}),` defaults to 64 MB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SSTable`}),` (sorted string table): an immutable file of sorted key-value blocks plus an `,t.jsx(n.strong,{children:`index block`}),` and a `,t.jsx(n.strong,{children:`bloom filter`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletes`}),` are written as `,t.jsx(n.strong,{children:`tombstones`}),`; the old value disappears only when compaction merges the tombstone with it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reads`}),` check the memtable, then SSTables from newest to oldest, and stop at the first hit. Bloom filters skip files that certainly do not contain the key.`]}),`
`]}),`
`,t.jsx(c,{title:`Write path in an LSM engine (RocksDB)`,height:380,nodes:[{id:`client`,label:`App`,sub:`db->Put()`,x:9,y:50,kind:`service`},{id:`db`,label:`RocksDB`,sub:`write thread`,x:32,y:50,kind:`service`},{id:`wal`,label:`WAL`,sub:`000122.log`,x:58,y:14,kind:`db`},{id:`mem`,label:`Memtable`,sub:`skiplist in RAM`,x:58,y:50,kind:`cache`},{id:`l0`,label:`L0 SSTables`,sub:`000123.sst`,x:86,y:50,kind:`db`},{id:`l1`,label:`L1 SSTables`,sub:`non-overlapping`,x:86,y:86,kind:`db`}],steps:[{from:`client`,to:`db`,label:`Put(user:42, profile_v2)`,detail:`The application writes a key. It is an overwrite, but the engine never looks up or modifies the old value.`},{from:`db`,to:`wal`,label:`append WriteBatch record`,detail:`The record goes to the end of the WAL. With WriteOptions.sync = true it is fsynced before returning; the default only hands it to the OS, trading a little durability for speed.`},{from:`db`,to:`mem`,label:`insert into skiplist`,detail:`The key is placed in sorted order in the active memtable. Readers see it immediately.`},{from:`db`,to:`client`,label:`Status::OK()`,tone:`ok`,detail:`The write is acknowledged after one sequential append and one in-memory insert, which is why LSM writes are fast.`},{from:`mem`,to:`mem`,label:`reaches 64 MB → immutable`,tone:`warn`,detail:`When the memtable hits write_buffer_size it is frozen. A fresh memtable and a new WAL file take new writes without pausing.`},{from:`mem`,to:`l0`,label:`flush → 000123.sst`,detail:`A background thread writes the frozen memtable as one sorted SSTable with index blocks and a bloom filter. L0 files may overlap each other in key range.`},{from:`db`,to:`wal`,label:`delete 000122.log`,detail:`Everything in that WAL is now safely in an SSTable, so the log file is no longer needed for recovery.`},{from:`l0`,to:`l1`,label:`compaction: merge L0 + overlapping L1`,detail:`Leveled compaction merge-sorts the L0 files with the L1 files whose ranges overlap. Only the newest version of user:42 survives; older versions and tombstoned keys are dropped.`},{from:`l1`,to:`l1`,label:`install new files, drop inputs`,tone:`ok`,detail:`The new SSTables are recorded in the MANIFEST and the input files are deleted. Each level is about 10 times larger than the one above it.`}]}),`
`,t.jsx(n.h3,{id:`compaction-strategies`,children:`Compaction strategies`}),`
`,t.jsx(i,{items:[{title:`Size-tiered`,tagline:`Merge files of similar size`,points:[`Low write amplification, great for ingest`,`Up to about 2x temporary disk space during big compactions`,`A key may exist in many files, so reads check more of them`,`Cassandra STCS, RocksDB universal compaction`]},{title:`Leveled`,tagline:`Each level is one sorted run`,points:[`Each level about 10x the size of the previous one`,`Point reads touch at most one file per level`,`Low space amplification (around 10% overhead)`,`Higher write amplification; RocksDB default, Cassandra LCS`]}]}),`
`,t.jsxs(n.p,{children:[`Cassandra also has `,t.jsx(n.strong,{children:`time-window compaction`}),` (TWCS) for time-series data with TTLs, and Cassandra 5.0 added the `,t.jsx(n.strong,{children:`Unified Compaction Strategy`}),` (UCS), which can be tuned between tiered and leveled behaviour.`]}),`
`,t.jsx(n.h3,{id:`bloom-filters`,children:`Bloom filters`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`bloom filter`}),` is a compact bit array that answers "is this key possibly in this file?" It can return false positives but `,t.jsx(n.strong,{children:`never false negatives`}),`. With about 10 bits per key the false-positive rate is roughly 1%, so a point lookup for a missing key skips almost every SSTable without reading it from disk. Bloom filters do not help range scans; prefix bloom filters and range filters are partial fixes.`]}),`
`,t.jsx(n.h2,{id:`read-write-and-space-amplification`,children:`Read, write and space amplification`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read amplification`}),`: disk reads per logical read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write amplification`}),`: bytes written to disk per byte the application writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Space amplification`}),`: bytes on disk per byte of live data.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`B+tree (InnoDB, Postgres)`}),t.jsx(n.th,{children:`LSM, leveled (RocksDB default)`}),t.jsx(n.th,{children:`LSM, size-tiered`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read amplification`}),t.jsx(n.td,{children:`Low: one root-to-leaf path, inner pages cached`}),t.jsx(n.td,{children:`Medium: memtable plus about one file per level, helped by bloom filters`}),t.jsx(n.td,{children:`Higher: many overlapping files`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write amplification`}),t.jsx(n.td,{children:`Medium-high: whole pages rewritten for small changes, plus WAL`}),t.jsx(n.td,{children:`High: data is rewritten at each level (often 10-30x)`}),t.jsx(n.td,{children:`Lower`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Space amplification`}),t.jsx(n.td,{children:`Medium: pages part-empty after splits, MVCC bloat`}),t.jsx(n.td,{children:`Low: about 1.1x`}),t.jsx(n.td,{children:`High: up to about 2x or more during compaction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write pattern`}),t.jsx(n.td,{children:`Random page writes`}),t.jsx(n.td,{children:`Sequential, large writes`}),t.jsx(n.td,{children:`Sequential, large writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Best for`}),t.jsx(n.td,{children:`Read-heavy OLTP, range scans`}),t.jsx(n.td,{children:`Mixed workloads, SSD space efficiency`}),t.jsx(n.td,{children:`Write-heavy ingest`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`RUM conjecture`}),` says you can optimise at most two of read, update and memory (space) overhead at the expense of the third.`]}),`
`,t.jsx(n.h2,{id:`where-you-meet-each-engine`,children:`Where you meet each engine`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Engine`}),t.jsx(n.th,{children:`Structure`}),t.jsx(n.th,{children:`Used in`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`InnoDB`}),t.jsx(n.td,{children:`B+tree, clustered on primary key`}),t.jsx(n.td,{children:`MySQL, MariaDB default`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PostgreSQL heap`}),t.jsx(n.td,{children:`Heap + B-tree (and GIN, GiST, BRIN) indexes`}),t.jsx(n.td,{children:`PostgreSQL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`WiredTiger`}),t.jsx(n.td,{children:`B-tree`}),t.jsx(n.td,{children:`MongoDB default`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RocksDB`}),t.jsx(n.td,{children:`LSM, leveled by default`}),t.jsx(n.td,{children:`MyRocks, TiKV, CockroachDB (Pebble is a Go rewrite), Kafka Streams state, many more`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cassandra / ScyllaDB`}),t.jsx(n.td,{children:`LSM`}),t.jsx(n.td,{children:`Cassandra, ScyllaDB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bigtable / HBase`}),t.jsx(n.td,{children:`LSM`}),t.jsx(n.td,{children:`Google Bigtable, Apache HBase`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`B+tree: fast, predictable point and range reads`,`B+tree: each key lives in one place, simple locking and transactions`,`LSM: very high write throughput with sequential I/O`,`LSM: compact on disk, good compression, gentle on SSDs per useful byte`],cons:[`B+tree: random writes, page splits and fragmentation; Postgres needs VACUUM`,`LSM: background compaction uses CPU and I/O and can stall writes if it falls behind`,`LSM: reads and range scans may touch many files; tombstones slow scans`,`Both: tuning (buffer sizes, checkpoints, compaction) strongly affects performance`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`sequential or time-ordered primary keys`}),` (bigint identity, UUIDv7) for B+tree tables to avoid random page splits.`]}),`
`,t.jsxs(n.li,{children:[`Size the `,t.jsx(n.strong,{children:`buffer pool`}),` (`,t.jsx(n.code,{children:`innodb_buffer_pool_size`}),`, Postgres `,t.jsx(n.code,{children:`shared_buffers`}),` plus OS cache) so the hot working set fits in memory.`]}),`
`,t.jsxs(n.li,{children:[`In Postgres, `,t.jsx(n.strong,{children:`monitor autovacuum`}),`, dead tuples and transaction ID age; avoid long idle-in-transaction sessions.`]}),`
`,t.jsxs(n.li,{children:[`Spread `,t.jsx(n.strong,{children:`checkpoints`}),` out (Postgres `,t.jsx(n.code,{children:`checkpoint_completion_target`}),`) to avoid I/O spikes.`]}),`
`,t.jsxs(n.li,{children:[`For LSM engines, watch `,t.jsx(n.strong,{children:`pending compaction bytes`}),` and L0 file counts; write stalls mean compaction cannot keep up.`]}),`
`,t.jsxs(n.li,{children:[`Pick the `,t.jsx(n.strong,{children:`compaction strategy`}),` to match the workload: leveled for read-heavy, tiered for ingest, time-window for TTL time-series.`]}),`
`,t.jsxs(n.li,{children:[`Be careful with `,t.jsx(n.strong,{children:`delete-heavy`}),` LSM workloads; tombstones pile up and slow range reads.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meta`}),` built `,t.jsx(n.strong,{children:`MyRocks`}),` (MySQL on RocksDB) and moved its user database to it, cutting storage substantially compared with InnoDB thanks to better compression and lower space amplification.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CockroachDB`}),` replaced RocksDB with `,t.jsx(n.strong,{children:`Pebble`}),`, its own Go LSM engine compatible with the RocksDB format.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TiKV`}),` (the storage layer of TiDB) stores each Raft region in RocksDB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` published its move from PostgreSQL to MySQL (2016), citing Postgres write amplification on its update-heavy tables with many indexes, a classic heap-plus-MVCC trade-off.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Discord's`}),` Cassandra and later ScyllaDB clusters are LSM based, and compaction tuning was a big part of their operational work.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL 17`}),` (2024) reduced VACUUM memory use substantially with a new internal structure for dead tuple IDs, and added incremental backups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL 18`}),` (2025) introduced an `,t.jsx(n.strong,{children:`asynchronous I/O`}),` subsystem (`,t.jsx(n.code,{children:`io_method`}),`, with `,t.jsx(n.code,{children:`io_uring`}),` on Linux) for sequential scans, bitmap heap scans and vacuum, and `,t.jsx(n.strong,{children:`skip scan`}),` for multicolumn B-tree indexes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra 5.0`}),` (2024) shipped the Unified Compaction Strategy and storage-attached indexes (SAI).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LSM on object storage`}),`: engines like SlateDB write SSTables straight to S3-style storage, trading latency for cheap, durable, separated storage, following the disaggregated designs of Aurora and Neon.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OrioleDB`}),`, an alternative Postgres table engine using undo logs instead of heap bloat and vacuum, is under active development with backing from Supabase.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Storage engine`}),t.jsx(n.th,{children:`Database indexing`}),t.jsx(n.th,{children:`Replication`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Question it answers`}),t.jsx(n.td,{children:`How are bytes laid out and made durable?`}),t.jsx(n.td,{children:`Which extra structures speed up lookups?`}),t.jsx(n.td,{children:`How are copies kept on other machines?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Key pieces`}),t.jsx(n.td,{children:`WAL, pages or SSTables, buffer pool, compaction`}),t.jsx(n.td,{children:`B-tree, hash, GIN, covering indexes`}),t.jsx(n.td,{children:`WAL or binlog shipping, sync vs async`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Link`}),t.jsx(n.td,{children:`Indexes are built on the engine's structures`}),t.jsx(n.td,{children:`Uses the engine's B+tree or LSM`}),t.jsx(n.td,{children:`Usually ships the engine's WAL`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`B+tree`}),` is a carefully ordered `,t.jsx(n.strong,{children:`filing cabinet`}),`: to change a document you open the right drawer and edit it in place, and when a drawer overflows you split it into two. An `,t.jsx(n.strong,{children:`LSM tree`}),` is an `,t.jsx(n.strong,{children:`inbox plus a sorting room`}),`: new papers are dropped in a tray instantly (memtable), the tray is bundled into a sorted folder when full (SSTable), and at night clerks merge folders and throw away outdated copies (compaction). The `,t.jsx(n.strong,{children:`WAL`}),` is the receipt book you write in first, so nothing is lost if the lights go out.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is a write-ahead log and why do almost all databases use one?`,children:t.jsxs(n.p,{children:[`An append-only log of changes that must reach disk `,t.jsx(n.strong,{children:`before`}),` the corresponding data pages do. Commits only need a sequential append and `,t.jsx(n.code,{children:`fsync`}),` (batched by group commit), so they are fast. After a crash, the engine replays the log from the last checkpoint to restore every committed change. The same log feeds replication, point-in-time recovery and CDC.`]})}),`
`,t.jsxs(s,{q:`B-tree vs LSM tree: when would you choose each?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`B+tree`}),` (InnoDB, Postgres): reads and range scans are predictable and cheap, each key lives in one place, writes are random page updates. Good for read-heavy OLTP.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`LSM`}),` (RocksDB, Cassandra): writes are sequential appends to memory and immutable files, so ingest is very fast and data compresses well. Reads may check several files (bloom filters help) and compaction costs background I/O. Good for write-heavy workloads: logs, metrics, messaging, large key-value stores.`]})]}),`
`,t.jsxs(s,{q:`Explain read, write and space amplification.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read amplification`}),`: physical reads per logical read. Low in B+trees, higher in LSM trees with many files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write amplification`}),`: bytes written to disk per byte of user data. B+trees rewrite whole pages; leveled LSM rewrites data at each level (often 10-30x).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Space amplification`}),`: disk bytes per live byte. Leveled LSM is about 1.1x; size-tiered can briefly need 2x; B+trees waste space in part-full pages and MVCC bloat.`]}),`
`]}),t.jsx(n.p,{children:`You can only push down two at the expense of the third.`})]}),`
`,t.jsxs(s,{q:`What happens during LSM compaction and what problems can it cause?`,children:[t.jsx(n.p,{children:`Compaction merge-sorts several SSTables into new ones, keeping only the newest version of each key and dropping deleted keys once tombstones are no longer needed. It controls read cost and space.`}),t.jsx(n.p,{children:`Problems: it uses CPU and disk bandwidth, competing with foreground traffic; if it falls behind, L0 files pile up and the engine throttles or stalls writes; size-tiered compaction needs extra free disk; and many tombstones slow range scans until they are compacted away.`})]}),`
`,t.jsx(s,{q:`What is a page split and how do primary key choices affect it?`,children:t.jsx(n.p,{children:`When an insert hits a full B+tree page, the engine allocates a new page, moves about half the entries and adds a separator key to the parent, possibly splitting upward. Random keys like UUIDv4 cause splits throughout the index, leaving half-empty pages and a poor cache hit rate. Sequential keys (identity columns, UUIDv7, Snowflake IDs) insert at the right edge, so pages fill and fewer splits happen.`})}),`
`,t.jsxs(s,{q:`Why does PostgreSQL need VACUUM while MySQL InnoDB does not in the same way?`,children:[t.jsxs(n.p,{children:[`Postgres MVCC writes a `,t.jsx(n.strong,{children:`new tuple version`}),` in the heap on every update and leaves the old one in place, so dead tuples accumulate in the table and indexes until VACUUM reclaims them. VACUUM also freezes old tuples to prevent transaction ID wraparound.`]}),t.jsxs(n.p,{children:[`InnoDB updates the row in place in its clustered index and keeps the `,t.jsx(n.strong,{children:`previous version in the undo log`}),`; a background purge thread cleans undo records. It still has cleanup work (history list length grows with long transactions), but table bloat is handled differently.`]})]}),`
`,t.jsx(s,{q:`How do bloom filters speed up an LSM tree?`,children:t.jsx(n.p,{children:`Each SSTable has a bloom filter over its keys. Before reading a file for a point lookup, the engine checks the filter: if it says 'definitely not here', the file is skipped without disk I/O. With around 10 bits per key the false-positive rate is about 1%, so a lookup for a missing key typically costs almost no disk reads. They do not help range queries.`})}),`
`,t.jsx(s,{q:`What is checkpointing and what is the trade-off in its frequency?`,children:t.jsx(n.p,{children:`A checkpoint flushes all dirty pages up to a WAL position to the data files and records that position, so recovery can start there and older WAL can be recycled. Frequent checkpoints mean faster crash recovery but more write I/O (and in Postgres more full-page images in the WAL). Infrequent ones reduce write load but lengthen recovery and need more WAL space. Engines spread checkpoint writes over time to avoid I/O spikes.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Every engine logs first (`,t.jsx(n.strong,{children:`WAL`}),`) and then either `,t.jsx(n.strong,{children:`updates pages in place`}),` (B+tree: read-optimised) or `,t.jsx(n.strong,{children:`appends and merges later`}),` (LSM: write-optimised). In interviews, explain the write path, the read path, the role of checkpoints or compaction, and the read, write and space amplification trade-off behind the choice.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};