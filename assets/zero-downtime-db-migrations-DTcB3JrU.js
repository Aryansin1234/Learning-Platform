import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Zero-downtime Database Migrations`,summary:`Changing schemas and moving data while the application keeps serving: expand and contract, batched backfills, dual writes vs CDC, online schema change tools, Postgres locking pitfalls, safe renames, table splits, database moves with shadow reads, and rollback.`,level:`Advanced`,tags:[`database migrations`,`expand and contract`,`parallel change`,`backfill`,`dual writes`,`CDC`,`gh-ost`,`pt-online-schema-change`,`PostgreSQL locks`,`shadow reads`],order:4};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Application code can be rolled back in seconds; data and schema cannot. So every schema change is split into `,t.jsx(n.strong,{children:`backward-compatible steps`}),` that each work with the code running before and after: `,t.jsx(n.strong,{children:`expand`}),` (add new structures), `,t.jsx(n.strong,{children:`migrate`}),` (backfill in small batches, write to both), `,t.jsx(n.strong,{children:`switch`}),` reads, then `,t.jsx(n.strong,{children:`contract`}),` (remove the old). Know your database's `,t.jsx(n.strong,{children:`locking`}),` behaviour (Postgres `,t.jsx(n.code,{children:`ACCESS EXCLUSIVE`}),` locks, lock queues, `,t.jsx(n.code,{children:`CREATE INDEX CONCURRENTLY`}),`), use `,t.jsx(n.strong,{children:`online schema change`}),` tools for big MySQL tables, prefer `,t.jsx(n.strong,{children:`CDC`}),` over naive dual writes for moving data, and verify with `,t.jsx(n.strong,{children:`shadow reads`}),` before cutting over.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema migration`}),`: a versioned change to database structure (tables, columns, indexes, constraints), usually applied by a tool like Flyway, Liquibase, Alembic, Rails migrations or golang-migrate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data migration`}),`: changing or moving the data itself (backfilling a column, splitting a table, moving to another database).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-downtime migration`}),`: one performed while the application continues to read and write normally, with no long locks, no errors from version mismatch, and a way back at each step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expand and contract`}),` (also called `,t.jsx(n.strong,{children:`parallel change`}),`): the pattern of adding the new form alongside the old, migrating usage, and only then removing the old.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The short version of expand and contract appears in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`. This page covers the mechanics and the traps.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`During a rolling deploy, `,t.jsx(n.strong,{children:`old and new code run against the same database at the same time`}),` (see `,t.jsx(n.a,{href:`#/delivery/zero-downtime-deployments`,children:`Zero-downtime Deployments`}),`). A schema that only the new code understands breaks the old code immediately.`]}),`
`,t.jsx(n.li,{children:`A migration that takes a table lock on a hot table for 30 seconds is a 30-second outage for every request touching that table, and often longer because of lock queues.`}),`
`,t.jsx(n.li,{children:`Rollback of code is easy; rollback of a dropped column is a restore from backup.`}),`
`,t.jsx(n.li,{children:`Interviewers commonly ask "how would you rename a column with no downtime?" or "how would you move this service to a new database?" because the answers reveal whether someone has run production systems.`}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`expand-and-contract`,children:`Expand and contract`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Each phase is a separate deploy, and each is safe to stop at
stateDiagram-v2
  [*] --> Expand
  Expand: Expand · add new column or table, nullable
  DualWrite: Dual write · code writes old and new
  Backfill: Backfill · copy history in batches
  ReadNew: Switch reads · read new, still write both
  StopOld: Stop writing old
  Contract: Contract · drop old column
  Expand --> DualWrite
  DualWrite --> Backfill
  Backfill --> ReadNew
  ReadNew --> StopOld
  StopOld --> Contract
  Contract --> [*]
  ReadNew --> DualWrite: problem, read old again
`})}),`
`,t.jsx(n.p,{children:`Rules that make it work:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Every step is its own deploy`}),` (or migration), and each must be compatible with the code version immediately before and after it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema changes go first for additions, last for removals.`}),` Add before code uses it; remove after no code uses it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pause between steps`}),` long enough to be confident, including at least one full deploy cycle so rollback of the code is still safe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The point of no return is contract.`}),` Until then, you can always go back.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`renaming-a-column-safely`,children:`Renaming a column safely`}),`
`,t.jsxs(n.p,{children:[`Renaming `,t.jsx(n.code,{children:`users.fullname`}),` to `,t.jsx(n.code,{children:`users.display_name`}),` directly breaks every running instance of the old code. The safe sequence:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Release 1 (expand): add the new column, nullable, no default rewrite
ALTER TABLE users ADD COLUMN display_name text;

-- Release 2 (code): write both columns on every insert and update,
-- still read fullname. Optionally a trigger keeps them in sync for writers you do not control:
CREATE OR REPLACE FUNCTION users_sync_name() RETURNS trigger AS $$
BEGIN
  IF NEW.display_name IS NULL THEN
    NEW.display_name := NEW.fullname;
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER users_sync_name BEFORE INSERT OR UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION users_sync_name();

-- Release 3 (backfill): copy history in batches, see the backfill section

-- Release 4 (code): read display_name, keep writing both

-- Release 5 (code): stop writing fullname

-- Release 6 (contract), days later:
DROP TRIGGER users_sync_name ON users;
ALTER TABLE users DROP COLUMN fullname;
`})}),`
`,t.jsxs(n.p,{children:[`Some teams use a `,t.jsx(n.strong,{children:`view`}),` or a generated column to present the old name during the transition. ORMs that cache column lists or use `,t.jsx(n.code,{children:`SELECT *`}),` need care: dropping a column can break code that still maps it, so remove it from the ORM model one release before dropping it.`]}),`
`,t.jsx(n.h3,{id:`backfills-in-batches`,children:`Backfills in batches`}),`
`,t.jsxs(n.p,{children:[`Never run one `,t.jsx(n.code,{children:`UPDATE`}),` across a large table. It holds row locks for the whole transaction, generates a huge amount of WAL (or binlog), bloats the table, and lags replicas.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Backfill in keyset-paginated batches, short transactions, idempotent
UPDATE users
SET    display_name = fullname
WHERE  id > $1 AND id <= $1 + 5000
  AND  display_name IS NULL;
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import time

BATCH = 5000
last_id = 0
max_id = db.scalar("SELECT max(id) FROM users")

while last_id < max_id:
    with db.transaction():
        db.execute(
            "UPDATE users SET display_name = fullname "
            "WHERE id > %s AND id <= %s AND display_name IS NULL",
            (last_id, last_id + BATCH),
        )
    last_id += BATCH
    checkpoint.save("users_display_name", last_id)   # resumable after a crash
    if replica_lag_seconds() > 5 or db_cpu() > 0.7:
        time.sleep(5)                                 # throttle on pressure
    else:
        time.sleep(0.05)
`})}),`
`,t.jsx(n.p,{children:`Properties of a good backfill:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keyset pagination`}),` by primary key, not `,t.jsx(n.code,{children:`OFFSET`}),`, which gets slower as it goes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short transactions`}),` of a few thousand rows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent`}),`: the `,t.jsx(n.code,{children:`IS NULL`}),` guard means re-running is safe, and concurrent writes from dual-writing code are not overwritten.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resumable`}),` via a stored checkpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throttled`}),` on replica lag, CPU or lock waits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observable`}),`: progress, rate and estimated time remaining on a dashboard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verified`}),` at the end: count rows where the new column is still null or differs from the old.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`postgres-locking-pitfalls`,children:`Postgres locking pitfalls`}),`
`,t.jsxs(n.p,{children:[`Most `,t.jsx(n.code,{children:`ALTER TABLE`}),` forms in Postgres take an `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`ACCESS EXCLUSIVE`})}),` lock, which conflicts with everything, including plain `,t.jsx(n.code,{children:`SELECT`}),`. Even a change that completes in a millisecond can cause an outage because of the `,t.jsx(n.strong,{children:`lock queue`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A fast ALTER waiting behind a slow query blocks everyone behind it
sequenceDiagram
  autonumber
  participant Q as Long report query
  participant M as Migration ALTER TABLE
  participant A as App requests
  participant T as orders table
  Q->>T: SELECT, holds ACCESS SHARE for 2 min
  M->>T: ALTER wants ACCESS EXCLUSIVE
  Note over M,T: waits for the report to finish
  A->>T: SELECT, queues behind the ALTER
  A->>T: INSERT, queues behind the ALTER
  Note over A,T: app requests pile up, pool exhausted
  Q-->>T: report finishes
  M-->>T: ALTER runs in 5 ms, releases
  A-->>T: queued requests proceed
`})}),`
`,t.jsxs(n.p,{children:[`The defence is a `,t.jsx(n.strong,{children:`lock timeout`}),` and retries:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`SET lock_timeout = '2s';
SET statement_timeout = '15s';
ALTER TABLE orders ADD COLUMN gift_note text;
-- If it times out, nothing changed. The migration tool retries with backoff.
`})}),`
`,t.jsx(n.p,{children:`Common operations and how to do them safely in Postgres:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Operation`}),t.jsx(n.th,{children:`Naive version`}),t.jsx(n.th,{children:`Problem`}),t.jsx(n.th,{children:`Safe approach`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add nullable column`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ADD COLUMN c text`})}),t.jsx(n.td,{children:`Brief exclusive lock only`}),t.jsxs(n.td,{children:[`Fine, with `,t.jsx(n.code,{children:`lock_timeout`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add column with constant default`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ADD COLUMN c int DEFAULT 0`})}),t.jsx(n.td,{children:`Rewrote the table before Postgres 11`}),t.jsxs(n.td,{children:[`Fine on Postgres 11 and later (metadata only). Volatile defaults like `,t.jsx(n.code,{children:`random()`}),` still rewrite`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add NOT NULL to existing column`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`SET NOT NULL`})}),t.jsx(n.td,{children:`Full table scan under exclusive lock`}),t.jsxs(n.td,{children:[`Add `,t.jsx(n.code,{children:`CHECK (c IS NOT NULL) NOT VALID`}),`, then `,t.jsx(n.code,{children:`VALIDATE CONSTRAINT`}),`, then `,t.jsx(n.code,{children:`SET NOT NULL`}),` (Postgres 12 and later use the validated check to skip the scan)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add foreign key`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ADD FOREIGN KEY ...`})}),t.jsx(n.td,{children:`Validates all rows while locking both tables`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ADD CONSTRAINT ... NOT VALID`}),`, then `,t.jsx(n.code,{children:`VALIDATE CONSTRAINT`}),` separately`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Create index`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`CREATE INDEX`})}),t.jsx(n.td,{children:`Blocks writes for the whole build`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`CREATE INDEX CONCURRENTLY`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Drop index`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`DROP INDEX`})}),t.jsx(n.td,{children:`Exclusive lock`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`DROP INDEX CONCURRENTLY`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Change column type`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ALTER COLUMN TYPE bigint`})}),t.jsx(n.td,{children:`Full table rewrite under exclusive lock (most type changes)`}),t.jsx(n.td,{children:`New column, dual write, backfill, switch, drop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rename column`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`RENAME COLUMN`})}),t.jsx(n.td,{children:`Instant, but breaks running old code`}),t.jsx(n.td,{children:`Expand and contract as above`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add unique constraint`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ADD UNIQUE`})}),t.jsx(n.td,{children:`Builds index under lock`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`CREATE UNIQUE INDEX CONCURRENTLY`}),`, then `,t.jsx(n.code,{children:`ADD CONSTRAINT ... UNIQUE USING INDEX`})]})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Index without blocking writes. Cannot run inside a transaction block.
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_customer
  ON orders (customer_id);

-- If it fails it leaves an INVALID index behind: check and clean up
SELECT indexrelid::regclass FROM pg_index WHERE NOT indisvalid;
DROP INDEX CONCURRENTLY IF EXISTS idx_orders_customer;

-- Foreign key in two steps: the first is quick, the second only takes a weaker lock
ALTER TABLE orders
  ADD CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id)
  REFERENCES customers (id) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT fk_orders_customer;
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`CREATE INDEX CONCURRENTLY`}),` takes longer (two table scans) and waits for existing transactions, but allows reads and writes throughout. Migration frameworks that wrap every migration in a transaction need a per-migration opt-out for it. See `,t.jsx(n.a,{href:`#/data-storage/db-indexing`,children:`DB Indexing`}),` for index design itself.`]}),`
`,t.jsx(n.h3,{id:`online-schema-change-tools-for-mysql`,children:`Online schema change tools for MySQL`}),`
`,t.jsxs(n.p,{children:[`Historically many MySQL `,t.jsx(n.code,{children:`ALTER TABLE`}),` operations copied the table. MySQL 8 supports `,t.jsx(n.code,{children:`ALGORITHM=INSTANT`}),` for some changes (such as adding a column) and `,t.jsx(n.code,{children:`INPLACE`}),` with concurrent DML for others, but large changes on big tables, and replicas that apply the DDL serially, still cause problems. Online schema change tools take a different route:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Create an empty `,t.jsx(n.strong,{children:`ghost table`}),` with the new schema.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Copy rows`}),` from the original in small chunks, throttled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capture ongoing changes`}),` to the original during the copy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cut over`}),` with a quick atomic rename once the ghost table is caught up.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`How it captures changes`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`pt-online-schema-change (Percona Toolkit)`}),t.jsx(n.td,{children:`Triggers on the original table write into the new one`}),t.jsx(n.td,{children:`Mature, widely used; triggers add write load and locking on busy tables`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`gh-ost (GitHub)`}),t.jsxs(n.td,{children:[`Reads the `,t.jsx(n.strong,{children:`binary log`}),` as a replica would, applies changes asynchronously`]}),t.jsx(n.td,{children:`Triggerless, can be paused and throttled, controllable cut-over timing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vitess online DDL, PlanetScale`}),t.jsx(n.td,{children:`Built into the platform, uses similar ghost-table approach`}),t.jsx(n.td,{children:`Schedules and runs migrations across shards`})]})]})]}),`
`,t.jsx(n.p,{children:`For Postgres, logical replication based tools such as pg-osc, pgroll and Reshape follow similar ideas: pgroll in particular automates expand and contract by serving old and new schema versions through views at the same time.`}),`
`,t.jsx(n.h3,{id:`splitting-a-table`,children:`Splitting a table`}),`
`,t.jsxs(n.p,{children:[`Example: move `,t.jsx(n.code,{children:`address_*`}),` columns out of `,t.jsx(n.code,{children:`customers`}),` into a new `,t.jsx(n.code,{children:`addresses`}),` table.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expand`}),`: create `,t.jsx(n.code,{children:`addresses`}),` with a foreign key to `,t.jsx(n.code,{children:`customers`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dual write`}),`: application writes address changes to both places (or a trigger copies them).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backfill`}),` existing rows in batches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verify`}),`: compare counts and checksums between the two representations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Switch reads`}),` to `,t.jsx(n.code,{children:`addresses`}),`, behind a flag so you can flip back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stop writing`}),` the old columns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contract`}),`: drop the old columns after a soak period.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The same pattern applies to merging tables, or extracting a table into a new service's database, the first step of breaking up a monolith (see `,t.jsx(n.a,{href:`#/architecture-ops/microservices`,children:`Microservices`}),`).`]}),`
`,t.jsx(n.h3,{id:`dual-writes-vs-cdc`,children:`Dual writes vs CDC`}),`
`,t.jsx(n.p,{children:`When data must exist in two places during a migration, how do the two stay in sync?`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Application dual writes versus change data capture from the source log
flowchart LR
  subgraph DW["Dual write"]
    APP1["App"] --> OLD1[("Old DB")]
    APP1 --> NEW1[("New DB")]
  end
  subgraph CDCF["Change data capture"]
    APP2["App"] --> OLD2[("Old DB")]
    OLD2 -->|"WAL or binlog"| DBZ["CDC connector"]
    DBZ --> KQ[["Kafka topic"]]
    KQ --> SINK["Sink writer"]
    SINK --> NEW2[("New DB")]
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`Consistency`}),t.jsx(n.th,{children:`Failure behaviour`}),t.jsx(n.th,{children:`Effort`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Application dual write`}),t.jsx(n.td,{children:`Two independent writes, no atomicity across them`}),t.jsx(n.td,{children:`If the second write fails or the process crashes between them, the stores diverge silently. Race conditions can reorder writes`}),t.jsx(n.td,{children:`Simple to start, hard to make correct`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dual write with outbox`}),t.jsx(n.td,{children:`Write to old DB plus an outbox row in one transaction, relay to new`}),t.jsx(n.td,{children:`Reliable and ordered per key`}),t.jsx(n.td,{children:`Moderate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDC (for example Debezium)`}),t.jsx(n.td,{children:`Changes read from the commit log in commit order`}),t.jsx(n.td,{children:`Connector lag, but nothing lost; replayable from offsets`}),t.jsx(n.td,{children:`Infrastructure to run, but app code unchanged`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Triggers`}),t.jsx(n.td,{children:`Same transaction as the original write`}),t.jsx(n.td,{children:`Strong consistency within one database only`}),t.jsx(n.td,{children:`Adds write latency, only works within one DB`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Naive dual writes are the classic trap: they look fine in testing and diverge in production. `,t.jsx(n.strong,{children:`CDC`}),` reads the source of truth's own log, so ordering and completeness come from the database. See `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`Change Data Capture`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed Transactions`}),` for the outbox pattern.`]}),`
`,t.jsx(n.h3,{id:`moving-to-a-new-database-with-shadow-reads`,children:`Moving to a new database with shadow reads`}),`
`,t.jsx(n.p,{children:`The hardest case: moving from one database to another (a self-managed MySQL to a managed Postgres, or a single database to a sharded cluster). A proven sequence:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bulk copy`}),` a consistent snapshot into the new database.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stream changes`}),` with CDC from the snapshot position so the new database keeps up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow reads`}),`: for a sample of requests, read from both, return the `,t.jsx(n.strong,{children:`old`}),` result to the user, and `,t.jsx(n.strong,{children:`compare`}),` asynchronously. Log mismatches with keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix`}),` mismatches until the mismatch rate is effectively zero for a sustained period.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Switch reads`}),` to the new database, progressively by percentage or tenant, still writing to the old (via the CDC direction or the app).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Switch writes`}),`: the riskiest step. Briefly pause writes or use a short write freeze per shard, wait for CDC to catch up fully, flip the primary, then `,t.jsx(n.strong,{children:`reverse the CDC direction`}),` so the old database keeps receiving changes as a fallback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decommission`}),` the old database only after a long soak.`]}),`
`]}),`
`,t.jsx(l,{title:`Migrating orders to a new database with shadow reads`,height:400,nodes:[{id:`app`,label:`Orders service`,sub:`migration flags`,x:12,y:50,kind:`service`},{id:`old`,label:`Old DB`,sub:`source of truth`,x:42,y:16,kind:`db`},{id:`cdc`,label:`CDC connector`,sub:`reads binlog`,x:72,y:16,kind:`worker`},{id:`q`,label:`Kafka`,sub:`change topic`,x:92,y:50,kind:`queue`},{id:`new`,label:`New DB`,sub:`target`,x:42,y:84,kind:`db`},{id:`cmp`,label:`Comparator`,sub:`mismatch log`,x:72,y:84,kind:`worker`}],steps:[{from:`old`,to:`new`,label:`snapshot copy at binlog position P`,detail:`A consistent snapshot is bulk loaded into the new database. Its binlog position is recorded so streaming can start exactly there.`},{from:`old`,to:`cdc`,label:`stream changes from P`,detail:`The CDC connector reads every committed change in order. Nothing in the application changes yet.`},{from:`cdc`,to:`q`,label:`publish change events by key`,detail:`Events are partitioned by primary key so updates to the same row stay ordered.`},{from:`q`,to:`new`,label:`apply changes, lag under 1s`,tone:`ok`,detail:`A sink writer applies events idempotently. The new database now tracks the old one continuously.`},{from:`app`,to:`old`,label:`read order 991, return to user`,detail:`User traffic is still served from the old database. Nothing the user sees depends on the new one.`},{from:`app`,to:`new`,label:`shadow read order 991, 5% sample`,detail:`For a sample of requests the service also reads the new database, off the request path, and passes both results to the comparator.`},{from:`cmp`,to:`cmp`,label:`0.4% mismatch: timezone on created_at`,tone:`bad`,detail:`The comparator finds a systematic difference: the new schema stores timestamps without timezone. The mapping is fixed and affected rows re-copied.`},{from:`app`,to:`new`,label:`reads 100% new, writes flipped`,tone:`warn`,detail:`After weeks with zero mismatches, reads move over by percentage, then a short write freeze lets CDC catch up and the primary flips.`},{from:`new`,to:`old`,label:`reverse CDC keeps old DB as fallback`,tone:`ok`,detail:`Changes now flow back to the old database. If something goes wrong, flipping back loses no data. The old one is retired only after a long soak.`}]}),`
`,t.jsx(n.h3,{id:`rollback-strategy`,children:`Rollback strategy`}),`
`,t.jsxs(n.p,{children:[`Plan the rollback for `,t.jsx(n.strong,{children:`each step`}),` before you start:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Step`}),t.jsx(n.th,{children:`How to roll back`}),t.jsx(n.th,{children:`Data loss risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Expand (add column or table)`}),t.jsx(n.td,{children:`Leave it, or drop it; old code ignores it`}),t.jsx(n.td,{children:`None`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dual write deployed`}),t.jsx(n.td,{children:`Redeploy previous code; new column becomes stale`}),t.jsx(n.td,{children:`None, re-backfill later`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Backfill running`}),t.jsx(n.td,{children:`Stop it; it is idempotent and resumable`}),t.jsx(n.td,{children:`None`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reads switched to new`}),t.jsx(n.td,{children:`Flip the flag back to read old`}),t.jsx(n.td,{children:`None, because old is still written`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stopped writing old`}),t.jsx(n.td,{children:`Resume writing old and re-backfill the gap`}),t.jsx(n.td,{children:`Gap must be repaired`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Contract (dropped old)`}),t.jsx(n.td,{children:`Restore from backup or rebuild from new`}),t.jsx(n.td,{children:`This is the point of no return`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Database cutover with reverse CDC`}),t.jsx(n.td,{children:`Flip primary back; reverse stream kept old current`}),t.jsx(n.td,{children:`Small window during the flip`})]})]})]}),`
`,t.jsx(n.p,{children:`Guidelines:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Down migrations`}),` in migration tools rarely help in production; for destructive changes they cannot restore data. Prefer `,t.jsx(n.strong,{children:`roll forward`}),` with a fix, and design steps so rollback of code alone is always safe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Take a backup or snapshot`}),` before contract steps, and test restoring it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decouple migrations from deploys`}),`: run schema changes as their own pipeline step, not on application startup across 50 pods racing for a lock.`]}),`
`,t.jsxs(n.li,{children:[`Make migrations `,t.jsx(n.strong,{children:`idempotent`}),` (`,t.jsx(n.code,{children:`IF NOT EXISTS`}),`, guards) so retries are safe.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`1-10k`,label:`rows per backfill batch, a common range`},{value:`2-5 s`,label:`typical lock_timeout for DDL on hot tables`},{value:`11+`,label:`Postgres version where constant-default ADD COLUMN avoids a rewrite`},{value:`6`,label:`releases for a fully safe column rename`},{value:`0`,label:`tolerated shadow-read mismatch rate before cutover`},{value:`2 scans`,label:`CREATE INDEX CONCURRENTLY makes, versus one`}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`No maintenance windows, even for large structural changes`,`Each step is small, observable and reversible until contract`,`Code rollback stays safe throughout`,`Shadow reads give evidence before risky cutovers`],cons:[`Many releases and weeks of calendar time for one logical change`,`Temporary complexity: dual writes, triggers, flags, extra columns`,`Backfills and CDC add load and need monitoring`,`Contract steps get forgotten, leaving schema debt`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for any table on the request path of a service with availability targets, and for any table large enough that a rewrite takes more than a second or so.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` CDC and shadow reads for database moves, re-sharding (see `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database Sharding`}),`) and service extraction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simplify`}),` for small tables, new tables nobody reads yet, or internal tools with an acceptable maintenance window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` run destructive or rewriting DDL directly on hot production tables, even if it is "only a rename".`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Review every migration for the `,t.jsx(n.strong,{children:`lock it takes`}),` and `,t.jsx(n.strong,{children:`whether it rewrites`}),` the table; linters such as squawk (Postgres) can catch dangerous statements in CI.`]}),`
`,t.jsxs(n.li,{children:[`Always set `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`lock_timeout`})}),` and `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`statement_timeout`})}),` for DDL, with retry.`]}),`
`,t.jsxs(n.li,{children:[`Test migrations against a `,t.jsx(n.strong,{children:`production-sized`}),` copy to measure duration.`]}),`
`,t.jsxs(n.li,{children:[`Keep migrations `,t.jsx(n.strong,{children:`separate from application deploys`}),`, ordered so expansion precedes code and contraction follows it.`]}),`
`,t.jsxs(n.li,{children:[`Track multi-step migrations as a `,t.jsx(n.strong,{children:`checklist with owners`}),`, including the contract step.`]}),`
`,t.jsx(n.li,{children:`Monitor replica lag, lock waits and connection pool saturation while migrating.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Renaming or dropping a column`}),` in the same release as the code change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unbatched backfills`}),` that lock rows for minutes and lag replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forgetting the lock queue`}),`: a 5 ms `,t.jsx(n.code,{children:`ALTER`}),` waiting behind a long query blocks the whole table.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`CREATE INDEX`}),` without `,t.jsx(n.code,{children:`CONCURRENTLY`})]}),`, or a failed concurrent build leaving an invalid index nobody cleans up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Naive dual writes`}),` that diverge on partial failure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Running migrations on app startup`}),` from many pods at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never doing the contract step`}),`, so the schema accumulates dead columns.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub`}),` built and open-sourced `,t.jsx(n.strong,{children:`gh-ost`}),` to run triggerless online schema migrations on large MySQL tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Percona Toolkit's pt-online-schema-change`}),` is a long-standing standard for MySQL online DDL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),` has written publicly about online migrations at scale using a dual-write, backfill, switch-reads, cleanup sequence.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub's`}),` scientist library (Ruby) popularised running old and new code paths side by side and comparing results, the same idea as shadow reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vitess`}),` and `,t.jsx(n.strong,{children:`PlanetScale`}),` offer managed online DDL with deploy requests and revertible migrations.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expand and contract as a tool`}),`: projects like pgroll serve old and new schema versions simultaneously through views, automating the dual-version window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database branching`}),` in managed Postgres and MySQL services lets teams test a migration against a copy of production data before running it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Migration linting in CI`}),` that flags locking or rewriting statements is becoming standard in platform templates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instant DDL`}),` coverage keeps growing in MySQL and Postgres, but each database version differs, so checking the specific lock level remains necessary.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Expand and contract`,tagline:`Schema change within one database`,points:[`Add, migrate, switch, remove`,`Each step a separate release`,`Reversible until contract`,`Works with any migration tool`]},{title:`Online schema change`,tagline:`Rebuild a big table without locking`,points:[`Ghost table plus change capture`,`gh-ost, pt-osc, Vitess`,`Single atomic cut-over`,`For rewrites expand and contract cannot avoid`]},{title:`Database migration with CDC`,tagline:`Move data to another store`,points:[`Snapshot plus change stream`,`Shadow reads to verify`,`Progressive read then write cutover`,`Reverse stream for fallback`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A zero-downtime migration is like `,t.jsx(n.strong,{children:`moving a shop to a new building next door while staying open`}),`. You first rent and fit out the new building (expand). For a while every delivery goes to both buildings (dual write), and staff carry the old stock across a box at a time without blocking the aisles (batched backfill). You send some customers to the new shop and check they find what they need (shadow reads, switch reads). Only once everyone shops there happily do you hand back the keys to the old building (contract). Handing back the keys first is the mistake you cannot undo.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do you rename a column without downtime?`,children:t.jsxs(n.p,{children:[`Expand and contract over several releases. Add the new column (nullable). Deploy code that writes both columns but reads the old. Backfill the new column in idempotent batches. Deploy code that reads the new column, still writing both. Deploy code that stops writing the old column, and remove it from the ORM model. After a soak period, drop the old column. Each step works with the code before and after it, so rolling deploys and code rollbacks are safe throughout. A direct `,t.jsx(n.code,{children:`RENAME COLUMN`}),` is instant in the database but breaks every running instance of the old code.`]})}),`
`,t.jsx(c,{q:`Why can a fast ALTER TABLE in Postgres cause an outage?`,children:t.jsxs(n.p,{children:[`Because of the `,t.jsx(n.strong,{children:`lock queue`}),`. Most `,t.jsx(n.code,{children:`ALTER TABLE`}),` forms need an `,t.jsx(n.code,{children:`ACCESS EXCLUSIVE`}),` lock, which must wait for existing transactions on the table, such as a long-running report. While it waits, every new query on that table, even simple `,t.jsx(n.code,{children:`SELECT`}),`s, queues behind it, so the application's connection pool fills up and requests time out. The ALTER itself may take milliseconds once it gets the lock. The fix is `,t.jsx(n.code,{children:`SET lock_timeout`}),` to a couple of seconds and retry, plus avoiding long transactions on hot tables.`]})}),`
`,t.jsx(c,{q:`How would you add an index to a 500 million row table in Postgres?`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.code,{children:`CREATE INDEX CONCURRENTLY`}),`, which allows reads and writes during the build at the cost of taking longer and doing two scans. Run it outside a transaction block, with a statement timeout suited to its duration and during lower traffic if possible. Monitor I/O and replica lag. If it fails, it leaves an INVALID index that still adds write overhead, so detect it via `,t.jsx(n.code,{children:`pg_index.indisvalid`}),` and drop it concurrently before retrying. For a unique constraint, build the unique index concurrently and attach it with `,t.jsx(n.code,{children:`ADD CONSTRAINT ... USING INDEX`}),`.`]})}),`
`,t.jsx(c,{q:`How do you backfill a new column on a very large table safely?`,children:t.jsxs(n.p,{children:[`In small batches with `,t.jsx(n.strong,{children:`keyset pagination`}),` on the primary key, each in a short transaction. Make the update `,t.jsx(n.strong,{children:`idempotent`}),` (only rows where the new column is null) so it can be retried and does not overwrite values written by dual-writing code. Store a `,t.jsx(n.strong,{children:`checkpoint`}),` so it resumes after failure. `,t.jsx(n.strong,{children:`Throttle`}),` based on replica lag, CPU and lock waits. Expose progress metrics. At the end, verify with a query counting rows still missing or mismatched. Never run a single update over the whole table.`]})}),`
`,t.jsx(c,{q:`Dual writes versus CDC for keeping two data stores in sync: which and why?`,children:t.jsxs(n.p,{children:[`Naive application dual writes are two independent writes with no atomicity, so a crash or failure between them, or concurrent updates arriving in different orders, makes the stores diverge silently. `,t.jsx(n.strong,{children:`CDC`}),` reads the source database's commit log, which gives completeness and per-row ordering, and is replayable from offsets, with no application changes. If you must write from the app, use the `,t.jsx(n.strong,{children:`transactional outbox`}),` so the second write is derived from a committed record. CDC adds infrastructure and some lag, but is the safer default for migrations.`]})}),`
`,t.jsx(c,{q:`How would you migrate a live service from one database to another?`,children:t.jsxs(n.p,{children:[`Snapshot the old database into the new one at a known log position, then stream changes with CDC so the new one stays current. Add `,t.jsx(n.strong,{children:`shadow reads`}),`: read both, serve the old result, compare asynchronously, and fix mismatches until they reach zero for a sustained period. Move reads progressively behind a flag. Cut over writes with a brief freeze while CDC catches up, then `,t.jsx(n.strong,{children:`reverse the replication`}),` so the old database remains a fallback. Decommission only after a long soak. Each step has an explicit rollback.`]})}),`
`,t.jsx(c,{q:`How do gh-ost and pt-online-schema-change work, and how do they differ?`,children:t.jsxs(n.p,{children:[`Both create a `,t.jsx(n.strong,{children:`ghost table`}),` with the new schema, copy rows from the original in throttled chunks, keep it updated with ongoing changes, and finish with a quick atomic rename. pt-online-schema-change captures changes with `,t.jsx(n.strong,{children:`triggers`}),` on the original table, which run inside every write transaction and add load and lock contention. gh-ost is `,t.jsx(n.strong,{children:`triggerless`}),`: it reads the `,t.jsx(n.strong,{children:`binary log`}),` like a replica and applies changes asynchronously, so it can be paused, throttled and has controllable cut-over. Both need extra disk space for the copy.`]})}),`
`,t.jsx(c,{q:`What is your rollback strategy for a multi-step schema migration?`,children:t.jsxs(n.p,{children:[`Design every step so rolling back `,t.jsx(n.strong,{children:`code`}),` is enough: expansions are harmless to old code, dual writes keep the old representation current, read switches are flags. The only irreversible step is `,t.jsx(n.strong,{children:`contract`}),`, so delay it, take and test a backup first, and confirm via metrics or query logs that nothing reads the old structure. Prefer roll-forward fixes over down migrations, which cannot restore dropped data. For database cutovers, keep a reverse replication stream so you can switch back without data loss.`]})}),`
`,t.jsx(c,{q:`Should migrations run on application startup?`,children:t.jsx(n.p,{children:`Usually not in production. With many replicas starting at once they race for locks, a slow migration delays every pod's readiness, a failed migration can crash-loop the whole fleet, and it couples schema changes to code deploys, which expand and contract needs to separate. Run migrations as a dedicated pipeline step or a Kubernetes Job before (for expansions) or after (for contractions) the deploy, with timeouts, a single runner and a migration lock. Startup migrations are acceptable for small apps or development environments.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Schema and data changes are the part of a deploy you `,t.jsx(n.strong,{children:`cannot roll back by redeploying`}),`. Split every change into `,t.jsx(n.strong,{children:`expand, migrate, switch, contract`}),`, each compatible with the code on both sides. Respect `,t.jsx(n.strong,{children:`locks`}),` (lock timeouts, `,t.jsx(n.code,{children:`CONCURRENTLY`}),`, `,t.jsx(n.code,{children:`NOT VALID`}),` then validate), backfill in `,t.jsx(n.strong,{children:`idempotent, throttled batches`}),`, sync stores with `,t.jsx(n.strong,{children:`CDC or an outbox`}),`, not naive dual writes, and earn the cutover with `,t.jsx(n.strong,{children:`shadow reads`}),`. Contract last, after a backup, because that is the point of no return.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};