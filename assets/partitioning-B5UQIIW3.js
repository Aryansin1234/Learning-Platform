import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Partitioning`,summary:`Split one big table into smaller pieces that still behave like one table, so queries touch less data and old data is easy to drop.`,level:`Core`,tags:[`horizontal`,`vertical`,`range`,`list`,`hash`,`partition pruning`,`PostgreSQL`,`Iceberg`],order:3};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,ShardingSim:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`ShardingSim`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Partitioning splits a large table into smaller `,t.jsx(n.strong,{children:`partitions`}),` while it stays `,t.jsx(n.strong,{children:`logically one table`}),`. Queries that filter on the partition key only read the partitions they need (`,t.jsx(n.strong,{children:`partition pruning`}),`), indexes stay small, and old data can be dropped a whole partition at a time. When the partitions live on different machines, it is called `,t.jsx(n.strong,{children:`sharding`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Partitioning`}),` is dividing a large table (or dataset) into smaller, more manageable pieces called `,t.jsx(n.strong,{children:`partitions`}),`. To the application it is still one table: you `,t.jsx(n.code,{children:`SELECT`}),` from `,t.jsx(n.code,{children:`orders`}),`, and the database figures out which partitions hold the rows.`]}),`
`,t.jsx(n.p,{children:`Partitions can live:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`On the same machine`}),`: one database server, many physical sub-tables. This is what "partitioning" usually means in PostgreSQL, MySQL or Oracle.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Across machines`}),`: each partition on a different server. This is `,t.jsx(n.strong,{children:`sharding`}),` (see Database Sharding).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One logical table, many physical partitions
flowchart TB
  APP([Application]) -->|"SELECT * FROM orders"| T{{"orders (logical table)"}}
  T --> P1["orders_2024"]
  T --> P2["orders_2025"]
  T --> P3["orders_2026"]
  subgraph DB ["One database server"]
    P1
    P2
    P3
  end
`})}),`
`,t.jsx(n.h2,{id:`why-partitioning-matters`,children:`Why partitioning matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Large datasets`}),`: a single table with billions of rows is slow to scan, vacuum, back up and index.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query performance`}),`: a query for March 2026 only reads the March 2026 partition, not ten years of history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallelism`}),`: the database can scan several partitions at once on different CPU cores (or machines).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Archiving and retention`}),`: dropping an old partition is an instant metadata operation; `,t.jsx(n.code,{children:`DELETE FROM ... WHERE year = 2019`}),` on a huge table is slow and bloats it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smaller indexes`}),`: each partition has its own, smaller index, which fits in memory more easily.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`types-of-partitioning`,children:`Types of partitioning`}),`
`,t.jsx(n.h3,{id:`by-direction-horizontal-vs-vertical`,children:`By direction: horizontal vs vertical`}),`
`,t.jsx(i,{items:[{title:`Horizontal partitioning`,tagline:`Split by rows`,points:[`Every partition has the same columns`,`Each partition holds a subset of rows`,`Example: users with id 1 to 1M in one partition, 1M to 2M in the next`,`The basis for range, list, hash and sharding`]},{title:`Vertical partitioning`,tagline:`Split by columns`,points:[`Each partition holds a subset of columns, linked by the primary key`,"Example: `(id, name, email)` in one table, `(id, address, preferences)` in another",`Keeps hot, small columns separate from wide, rarely read ones`,`Joins needed when you want the full row`]}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Horizontal cuts rows, vertical cuts columns
flowchart LR
  subgraph ORIG ["users (original)"]
    O["id, name, email, address, preferences"]
  end
  ORIG -->|horizontal| H1["users_p1: rows id 1 to 1M"]
  ORIG -->|horizontal| H2["users_p2: rows id 1M to 2M"]
  ORIG -->|vertical| V1["users_core: id, name, email"]
  ORIG -->|vertical| V2["users_profile: id, address, preferences"]
`})}),`
`,t.jsx(n.h3,{id:`by-strategy-how-rows-are-assigned`,children:`By strategy: how rows are assigned`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`Rule`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Best for`}),t.jsx(n.th,{children:`Watch out`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Range`}),t.jsx(n.td,{children:`Rows fall into value ranges`}),t.jsx(n.td,{children:`Sales partitioned by year: 2024, 2025, 2026`}),t.jsx(n.td,{children:`Time-series, logs, anything queried by date`}),t.jsx(n.td,{children:`Latest range gets all the writes (hot partition)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`List`}),t.jsx(n.td,{children:`Rows match an explicit list of values`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`country`}),` in USA, India, UK`]}),t.jsx(n.td,{children:`Regions, categories, tenants with known values`}),t.jsx(n.td,{children:`Uneven sizes if one value dominates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hash`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`hash(key) % N`}),` picks the partition`]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`hash(user_id) % 4`})}),t.jsx(n.td,{children:`Even spread of writes, point lookups by key`}),t.jsx(n.td,{children:`Range queries hit every partition; changing N moves most rows`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Composite`}),t.jsx(n.td,{children:`Two levels, e.g. range then hash`}),t.jsxs(n.td,{children:[`Orders by month, then by `,t.jsx(n.code,{children:`hash(customer_id)`}),` inside each month`]}),t.jsx(n.td,{children:`Big time-series tables with heavy writes`}),t.jsx(n.td,{children:`More partitions to manage`})]})]})]}),`
`,t.jsx(n.h2,{id:`how-it-works-partition-pruning`,children:`How it works: partition pruning`}),`
`,t.jsxs(n.p,{children:[`When a query filters on the partition key, the planner skips partitions that cannot contain matching rows. This is `,t.jsx(n.strong,{children:`partition pruning`}),`, and it is where most of the speed-up comes from.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Only the March 2026 partition is read; the rest are pruned
flowchart LR
  Q["WHERE order_date between 2026-03-01 and 2026-03-31"] --> PL{{Query planner}}
  PL -->|scan| M3["orders_2026_03"]
  PL -.->|pruned| M1["orders_2026_01"]
  PL -.->|pruned| M2["orders_2026_02"]
  PL -.->|pruned| M4["orders_2026_04"]
  classDef skip stroke-dasharray: 4 4,opacity:0.5
  class M1,M2,M4 skip
`})}),`
`,t.jsxs(n.p,{children:[`If the query does `,t.jsx(n.strong,{children:`not`}),` filter on the partition key (say, `,t.jsx(n.code,{children:`WHERE customer_email = '...'`}),` on a date-partitioned table), the database must check every partition. Pick the key that matches your most common filter.`]}),`
`,t.jsx(n.p,{children:`Follow a date-range query through the planner, then a second query that cannot be pruned.`}),`
`,t.jsx(l,{title:`Partition pruning for a March 2026 report`,height:360,nodes:[{id:`app`,label:`Reporting job`,sub:`SQL client`,x:9,y:50,kind:`client`},{id:`pg`,label:`PostgreSQL`,sub:`planner + executor`,x:36,y:50,kind:`service`},{id:`p02`,label:`orders_2026_02`,sub:`Feb partition`,x:80,y:16,kind:`db`},{id:`p03`,label:`orders_2026_03`,sub:`Mar partition`,x:80,y:50,kind:`db`},{id:`p04`,label:`orders_2026_04`,sub:`Apr partition`,x:80,y:84,kind:`db`}],steps:[{from:`app`,to:`pg`,label:`WHERE order_date >= '2026-03-01' ...`,detail:`The query filters on order_date, the partition key, with a range from 1 March up to (but not including) 1 April.`},{from:`pg`,to:`pg`,label:`compare with partition bounds`,detail:`The planner reads each partition bound from the catalog, for example FROM 2026-03-01 TO 2026-04-01, and tests which ones can overlap the filter.`},{from:`pg`,to:`pg`,label:`prune Feb, Apr, default`,tone:`warn`,detail:`Partitions whose range cannot match are removed from the plan. EXPLAIN shows only one child table under the Append node.`},{from:`pg`,to:`p03`,label:`Seq Scan on orders_2026_03`,detail:`Only the March partition is read. Scanning one month is fast even without an index, because the other months never get touched.`},{from:`p03`,to:`pg`,label:`41,280 rows`,detail:`Rows from the single surviving partition flow back to the executor.`},{from:`pg`,to:`pg`,label:`Aggregate sum(amount)`,detail:`The sum is computed over March only.`},{from:`pg`,to:`app`,label:`1 row in 38 ms`,tone:`ok`,detail:`The same query on an unpartitioned table would read years of orders.`},{from:`app`,to:`pg`,label:`WHERE customer_id = 7 (no date)`,detail:`A second query filters only on customer_id. Nothing in it tells the planner which months can match.`},{from:`pg`,to:`p02`,label:`scan every partition`,tone:`bad`,detail:`No pruning is possible, so the plan visits all partitions (using the per-partition customer_id index if it exists). This is why the partition key should match the most common filter.`}]}),`
`,t.jsx(n.h3,{id:`postgresql-declarative-partitioning`,children:`PostgreSQL declarative partitioning`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Parent table: holds no rows itself
CREATE TABLE orders (
  order_id    bigint      NOT NULL,
  customer_id bigint      NOT NULL,
  order_date  date        NOT NULL,
  amount      numeric(12,2),
  PRIMARY KEY (order_id, order_date)   -- partition key must be in the PK
) PARTITION BY RANGE (order_date);

-- One partition per month
CREATE TABLE orders_2026_03 PARTITION OF orders
  FOR VALUES FROM ('2026-03-01') TO ('2026-04-01');
CREATE TABLE orders_2026_04 PARTITION OF orders
  FOR VALUES FROM ('2026-04-01') TO ('2026-05-01');

-- Catch-all for unexpected dates
CREATE TABLE orders_default PARTITION OF orders DEFAULT;

-- Index on the parent is created on every partition
CREATE INDEX ON orders (customer_id);

-- Retention: drop a whole month instantly
ALTER TABLE orders DETACH PARTITION orders_2026_03;
DROP TABLE orders_2026_03;

-- Check pruning
EXPLAIN SELECT * FROM orders
WHERE order_date >= '2026-04-01' AND order_date < '2026-05-01';
`})}),`
`,t.jsxs(n.p,{children:[`List and hash work the same way: `,t.jsx(n.code,{children:`PARTITION BY LIST (country)`}),` with `,t.jsx(n.code,{children:`FOR VALUES IN ('USA')`}),`, or `,t.jsx(n.code,{children:`PARTITION BY HASH (user_id)`}),` with `,t.jsx(n.code,{children:`FOR VALUES WITH (MODULUS 4, REMAINDER 0)`}),`. Tools like `,t.jsx(n.code,{children:`pg_partman`}),` create future partitions and drop old ones on a schedule.`]}),`
`,t.jsx(n.h3,{id:`hash-vs-range-in-action`,children:`Hash vs range in action`}),`
`,t.jsx(n.p,{children:`The simulator below shows the same keys placed by range and by hash. Skew the keys (for example, mostly recent timestamps) and watch range partitioning pile everything into one partition while hash keeps them even.`}),`
`,t.jsx(c,{}),`
`,t.jsx(n.h2,{id:`partitioning-vs-sharding`,children:`Partitioning vs sharding`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Partitioning`}),t.jsx(n.th,{children:`Sharding`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Where data lives`}),t.jsx(n.td,{children:`Usually one database server`}),t.jsx(n.td,{children:`Many servers, each a separate database`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who routes queries`}),t.jsx(n.td,{children:`The database planner`}),t.jsx(n.td,{children:`A router, proxy or the application`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main goal`}),t.jsx(n.td,{children:`Manageability, pruning, retention`}),t.jsx(n.td,{children:`Scale writes and storage beyond one machine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cross-piece queries`}),t.jsx(n.td,{children:`Handled by the database, still one transaction`}),t.jsx(n.td,{children:`Expensive scatter-gather, distributed transactions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Relationship`}),t.jsx(n.td,{children:`The general idea`}),t.jsx(n.td,{children:`Horizontal partitioning across machines`})]})]})]}),`
`,t.jsx(n.p,{children:`Every shard is a partition, but not every partition is a shard.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Faster queries through partition pruning`,`Smaller indexes per partition, more likely to fit in memory`,`Instant archiving: detach or drop a whole partition`,`Parallel scans and maintenance (vacuum, reindex) per partition`,`Natural path to sharding later`],cons:[`Queries without the partition key scan every partition`,`Cross-partition joins and aggregates are slower`,`Rebalancing when data grows unevenly or N changes`,`Hot partitions: e.g. the current month takes all inserts`,`Uniqueness constraints usually must include the partition key`,`Too many partitions slows planning and adds overhead`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Choose a `,t.jsx(n.strong,{children:`high-cardinality partition key`}),` that matches your most common `,t.jsx(n.code,{children:`WHERE`}),` clause.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid skew`}),`: if one value (one country, one tenant) dominates, list partitioning gives you one giant partition. Hash or composite fixes it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor hotspots`}),`: track rows and I/O per partition, not just per table.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`composite partitioning`}),` (range + hash) for large time-series tables with heavy writes.`]}),`
`,t.jsxs(n.li,{children:[`Make sure queries can use `,t.jsx(n.strong,{children:`partition pruning`}),`: check with `,t.jsx(n.code,{children:`EXPLAIN`}),`, and avoid wrapping the key in functions.`]}),`
`,t.jsx(n.li,{children:`Keep the partition count reasonable (hundreds to low thousands, not hundreds of thousands).`}),`
`,t.jsx(n.li,{children:`Automate creation of future partitions and retention of old ones.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banking`}),`: accounts partitioned by account number range.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`E-commerce`}),`: orders partitioned by region (list), so each region's queries and compliance rules stay local. Amazon-style order systems do this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitoring and search`}),`: Prometheus stores data in 2-hour time blocks, InfluxDB uses time-based shard groups, and Elasticsearch uses daily or rollover indices. All partition by timestamp so old data is dropped by deleting whole chunks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Video platforms`}),`: YouTube and Netflix spread video metadata by `,t.jsx(n.code,{children:`hash(video_id)`}),` for even load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Social`}),`: Twitter-style systems hash by `,t.jsx(n.code,{children:`user_id`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lakehouse tables manage partitions for you.`}),` Apache Iceberg's `,t.jsx(n.strong,{children:`hidden partitioning`}),` stores a transform (for example `,t.jsx(n.code,{children:`day(event_ts)`}),` or `,t.jsx(n.code,{children:`bucket(16, user_id)`}),`) in table metadata, so users filter on the raw column and still get pruning. `,t.jsx(n.strong,{children:`Partition evolution`}),` lets you change the scheme (daily to hourly) without rewriting old data. Iceberg support became standard across Snowflake, Databricks (which bought Tabular in 2024), BigQuery and AWS S3 Tables (launched late 2024).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clustering instead of fixed partitions`}),`: Delta Lake liquid clustering (GA 2024) and similar features let the engine reorganise data by key without you picking static partition boundaries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic split for heat`}),`: DynamoDB's adaptive capacity moves throughput to busy partitions instantly and splits partitions that stay hot, so a moderately skewed key no longer throttles a table. It does not fix a single extremely hot item.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL keeps improving declarative partitioning`}),`: each release since 11 has made pruning and planning with many partitions cheaper. PostgreSQL 17 (2024) added identity columns and exclusion constraints on partitioned tables. `,t.jsx(n.code,{children:`SPLIT PARTITION`}),` and `,t.jsx(n.code,{children:`MERGE PARTITIONS`}),` were committed for 17 but reverted before release and are still being reworked.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`library`}),` does not keep every book in one giant pile. It splits them into sections: fiction, science, history. It is still one library with one catalogue, but to find a physics book you only walk to the science section. That is partition pruning. Opening a second library building across town for some sections is sharding.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is partitioning?`,children:t.jsxs(n.p,{children:[`Splitting a large table into smaller pieces (partitions) that together still act as one logical table. The database routes each row to a partition by a `,t.jsx(n.strong,{children:`partition key`}),` and, at query time, reads only the partitions that can match. Benefits: faster queries through pruning, smaller indexes, parallel work and cheap archiving. Partitions can be on one server or spread across servers (sharding).`]})}),`
`,t.jsx(s,{q:`What is the difference between horizontal and vertical partitioning?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Horizontal`}),`: split by `,t.jsx(n.strong,{children:`rows`}),`. Every partition has the same columns but different rows, e.g. users 1 to 1M and 1M to 2M. Used for scale and retention.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vertical`}),`: split by `,t.jsx(n.strong,{children:`columns`}),`. E.g. `,t.jsx(n.code,{children:`(id, name, email)`}),` in one table and `,t.jsx(n.code,{children:`(id, address, preferences)`}),` in another, joined by `,t.jsx(n.code,{children:`id`}),`. Used to separate hot narrow columns from wide rarely used ones, or sensitive columns from public ones.`]}),`
`]})}),`
`,t.jsxs(s,{q:`How is partitioning different from sharding?`,children:[t.jsxs(n.p,{children:[`Partitioning is the general idea of splitting data. It often happens `,t.jsx(n.strong,{children:`inside one database server`}),`, with the database planner handling routing, and queries across partitions are still single-node transactions.`]}),t.jsxs(n.p,{children:[`Sharding is `,t.jsx(n.strong,{children:`horizontal partitioning across multiple servers`}),`. Each shard is an independent database, so you need a router, and cross-shard joins or transactions are expensive. Sharding scales writes and storage beyond one machine; plain partitioning mainly improves manageability and query speed.`]})]}),`
`,t.jsxs(s,{q:`Which partitioning strategy would you use for time-series data?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Range partitioning by date`}),` (day, week or month depending on volume). Queries almost always filter by time, so pruning works, and retention is just dropping the oldest partition.`]}),t.jsxs(n.p,{children:[`If write volume is very high, the newest partition becomes a hotspot, so use `,t.jsx(n.strong,{children:`composite`}),` partitioning: range by time, then hash by device or user inside each time range. Automate creation of upcoming partitions so inserts never fail.`]})]}),`
`,t.jsx(s,{q:`What are the main challenges with partitioning?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Choosing the key`}),`: a bad key leads to scans of every partition or to skew.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot partitions`}),`: one partition takes most of the traffic (current month, a big tenant).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-partition joins and aggregates`}),` are slower.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rebalancing`}),` when partitions grow unevenly or the count changes; with plain `,t.jsx(n.code,{children:`hash % N`}),`, changing N moves most rows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Constraints`}),`: unique keys usually must include the partition key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operational overhead`}),`: too many partitions slow down planning.`]}),`
`]})}),`
`,t.jsx(s,{q:`Give real-world examples of partitioning.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon orders`}),`: list partitioning by region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter`}),`: hash partitioning by `,t.jsx(n.code,{children:`user_id`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logs and metrics`}),` (Elasticsearch, Prometheus, InfluxDB): range by timestamp, with old time chunks deleted for retention.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banking`}),`: account number ranges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube / Netflix`}),`: hash of `,t.jsx(n.code,{children:`video_id`}),` for even spread.`]}),`
`]})}),`
`,t.jsxs(s,{q:`What is partition pruning and how can it fail?`,children:[t.jsx(n.p,{children:`Partition pruning is the planner skipping partitions whose key range cannot match the query's filter, so a one-month query on a ten-year table reads one partition.`}),t.jsxs(n.p,{children:[`It fails when the query does not filter on the partition key, when the key is wrapped in a function or cast the planner cannot reason about (e.g. `,t.jsx(n.code,{children:`WHERE to_char(order_date, 'YYYY') = '2026'`}),`), or when the value is only known at run time and the engine cannot prune at execution. Always check with `,t.jsx(n.code,{children:`EXPLAIN`}),`.`]})]}),`
`,t.jsx(s,{q:`When would you choose hash partitioning over range partitioning?`,children:t.jsxs(n.p,{children:[`Choose `,t.jsx(n.strong,{children:`hash`}),` when writes and point lookups by key dominate and you need even load, e.g. user profiles by `,t.jsx(n.code,{children:`user_id`}),`. Choose `,t.jsx(n.strong,{children:`range`}),` when queries scan ranges (dates, IDs in order) or when you need cheap retention. Hash spreads load but makes range queries touch every partition; range makes range queries cheap but tends to create a hot newest partition. Composite (range then hash) gets some of both.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Partitioning = `,t.jsx(n.strong,{children:`one logical table, many physical pieces`}),`. In interviews, name the strategy (range, list, hash, composite), justify the partition key from the query pattern, mention pruning and retention, and call out hot partitions and how you would avoid them.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};