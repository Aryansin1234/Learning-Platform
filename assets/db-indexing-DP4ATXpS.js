import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Database Indexing`,summary:`Extra data structures that let the database find rows without scanning the whole table, at the cost of storage and slower writes.`,level:`Core`,tags:[`B-tree`,`B+ tree`,`clustered`,`composite`,`covering index`,`EXPLAIN`,`LSM tree`,`GSI`],order:2};function r(e){let n={code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An index is a sorted lookup structure (usually a B+ tree) that points to rows, so the database can jump straight to matching data instead of reading every row. Indexes make `,t.jsx(n.strong,{children:`reads`}),` fast but cost `,t.jsx(n.strong,{children:`storage`}),` and slow down `,t.jsx(n.strong,{children:`writes`}),`, because every insert, update and delete must update each index too.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`database index`}),` is a data structure that speeds up data retrieval at the cost of extra storage and slower writes. It works like the `,t.jsx(n.strong,{children:`index at the back of a book`}),`: instead of reading every page to find "replication", you look it up in the index and go straight to page 214.`]}),`
`,t.jsxs(n.p,{children:[`Without an index, a query like `,t.jsx(n.code,{children:`WHERE email = 'a@x.com'`}),` must do a `,t.jsx(n.strong,{children:`full table scan`}),`, reading every row. With an index on `,t.jsx(n.code,{children:`email`}),`, it walks a tree in a handful of steps.`]}),`
`,t.jsx(n.h2,{id:`why-indexes-matter`,children:`Why indexes matter`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Speed up `,t.jsx(n.code,{children:`SELECT`}),` queries`]}),` by finding rows in O(log N) instead of O(N).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid full table scans`}),` on large tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Speed up `,t.jsx(n.code,{children:`WHERE`}),`, `,t.jsx(n.code,{children:`JOIN`}),`, `,t.jsx(n.code,{children:`ORDER BY`}),` and `,t.jsx(n.code,{children:`GROUP BY`})]}),`: the index is already sorted, so sorting and grouping can be skipped.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enforce uniqueness`}),`: a unique index rejects duplicate emails or account numbers.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Same query, two very different amounts of work
flowchart LR
  Q["SELECT * FROM users WHERE email = 'a@x.com'"] --> D{"Index on email?"}
  D -->|no| FS["Full table scan: read all 10M rows"]
  D -->|yes| IX["B+ tree lookup: about 3-4 page reads"]
  IX --> ROW["Fetch the matching row"]
`})}),`
`,t.jsx(n.h2,{id:`types-of-indexes`,children:`Types of indexes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`What it does`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Primary`}),t.jsx(n.td,{children:`Index on the primary key, unique and not null`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`product_id`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unique`}),t.jsx(n.td,{children:`Prevents duplicate values`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`email`}),`, `,t.jsx(n.code,{children:`account_number`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clustered`}),t.jsxs(n.td,{children:[`Table rows are physically stored in index order; only `,t.jsx(n.strong,{children:`one per table`})]}),t.jsx(n.td,{children:`InnoDB stores rows inside the primary key B+ tree`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Non-clustered (secondary)`}),t.jsx(n.td,{children:`Separate structure that points to rows (or to the primary key)`}),t.jsxs(n.td,{children:[`Index on `,t.jsx(n.code,{children:`last_name`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Composite (multi-column)`}),t.jsx(n.td,{children:`Index on several columns, sorted by the first, then the second`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(country, city)`}),`, `,t.jsx(n.code,{children:`(user_id, post_date)`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Full-text`}),t.jsx(n.td,{children:`Tokenised words for text search`}),t.jsx(n.td,{children:`Searching article bodies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hash`}),t.jsxs(n.td,{children:[`Hash table, `,t.jsx(n.strong,{children:`equality only`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`WHERE session_id = ?`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bitmap`}),t.jsxs(n.td,{children:[`One bit array per distinct value; great for `,t.jsx(n.strong,{children:`low-cardinality`}),` columns`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gender`}),`, `,t.jsx(n.code,{children:`status`}),` in data warehouses (Oracle)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Partial`}),t.jsx(n.td,{children:`Only indexes rows matching a condition`}),t.jsxs(n.td,{children:[`Only `,t.jsx(n.code,{children:`status = 'active'`}),` orders`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Expression (functional)`}),t.jsx(n.td,{children:`Indexes the result of an expression`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`lower(email)`})})]})]})]}),`
`,t.jsx(n.h3,{id:`clustered-vs-non-clustered`,children:`Clustered vs non-clustered`}),`
`,t.jsx(i,{items:[{title:`Clustered`,tagline:`The index is the table`,points:[`Leaf pages hold the full rows, sorted by the key`,`Only one per table`,`Range scans on the key are very fast`,`InnoDB: the primary key is always clustered`]},{title:`Non-clustered`,tagline:`A separate lookup structure`,points:[`Leaf pages hold the key plus a pointer (row ID or primary key)`,`Many per table`,`Extra lookup to fetch the full row unless the index covers the query`,`Postgres: all indexes are non-clustered over a heap`]}]}),`
`,t.jsx(n.h3,{id:`sql-vs-nosql-indexing`,children:`SQL vs NoSQL indexing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Relational databases`}),` (PostgreSQL, MySQL, SQL Server): B+ tree by default, plus hash, full-text, GIN, GiST, BRIN and others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB`}),`: single-field, `,t.jsx(n.strong,{children:`compound`}),`, multikey (arrays), `,t.jsx(n.strong,{children:`geospatial`}),` (`,t.jsx(n.code,{children:`2dsphere`}),`), `,t.jsx(n.strong,{children:`text`}),` and wildcard indexes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB`}),`: the table is indexed by its partition key (and sort key). For other access patterns you add a `,t.jsx(n.strong,{children:`GSI`}),` (global secondary index, different partition key, eventually consistent) or an `,t.jsx(n.strong,{children:`LSI`}),` (local secondary index, same partition key, different sort key, defined at table creation).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra`}),`: the primary key is the index; queries are designed around it. Secondary indexes exist but are used sparingly.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-indexes-work-internally`,children:`How indexes work internally`}),`
`,t.jsx(n.h3,{id:`b-tree--b-tree`,children:`B-tree / B+ tree`}),`
`,t.jsxs(n.p,{children:[`Most databases use a `,t.jsx(n.strong,{children:`B+ tree`}),`: a wide, shallow, balanced tree where internal nodes hold only keys for navigation and `,t.jsx(n.strong,{children:`leaf nodes hold the data (or pointers) and are linked together`}),` for range scans.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% B+ tree: navigate from root to leaf, then walk the leaf chain for ranges
flowchart TB
  R["Root: 30 | 60"] --> I1["10 | 20"]
  R --> I2["40 | 50"]
  R --> I3["70 | 80"]
  I1 --> L1["Leaf: 1-9"]
  I1 --> L2["Leaf: 10-19"]
  I1 --> L3["Leaf: 20-29"]
  I2 --> L4["Leaf: 30-39"]
  I2 --> L5["Leaf: 40-59"]
  I3 --> L6["Leaf: 60-79"]
  I3 --> L7["Leaf: 80+"]
  L1 -.-> L2 -.-> L3 -.-> L4 -.-> L5 -.-> L6 -.-> L7
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Lookup, insert and delete are `,t.jsx(n.strong,{children:`O(log N)`}),`. Because each node holds hundreds of keys, a table with a billion rows is only about 4 levels deep.`]}),`
`,t.jsxs(n.li,{children:[`Supports `,t.jsxs(n.strong,{children:[`equality, ranges (`,t.jsx(n.code,{children:`BETWEEN`}),`, `,t.jsx(n.code,{children:`>`}),`), prefix `,t.jsx(n.code,{children:`LIKE 'abc%'`}),` and sorting`]}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`hash-index`,children:`Hash index`}),`
`,t.jsxs(n.p,{children:[`A hash table from key to row location. `,t.jsx(n.strong,{children:`O(1)`}),` equality lookups, but `,t.jsx(n.strong,{children:`no ranges and no ordering`}),`. Used by Postgres hash indexes, MySQL MEMORY tables and many key-value stores.`]}),`
`,t.jsx(n.h3,{id:`gin-and-gist-postgresql`,children:`GIN and GiST (PostgreSQL)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GIN`}),` (generalized inverted index): maps each element (word, array item, JSON key) to the rows containing it. Used for full-text search, `,t.jsx(n.code,{children:`jsonb`}),` and arrays.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GiST`}),` (generalized search tree): a framework for tree indexes over complex types, used for geometric data (PostGIS), ranges and nearest-neighbour search.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`covering-indexes-and-index-only-scans`,children:`Covering indexes and index-only scans`}),`
`,t.jsxs(n.p,{children:[`If an index contains `,t.jsx(n.strong,{children:`every column a query needs`}),`, the database can answer from the index alone, never touching the table. This is an `,t.jsx(n.strong,{children:`index-only scan`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Query: list a user's recent post titles
SELECT post_date, title
FROM posts
WHERE user_id = 42
ORDER BY post_date DESC
LIMIT 20;

-- Covering index: filter column, sort column, then the selected column
CREATE INDEX idx_posts_user_date
  ON posts (user_id, post_date DESC) INCLUDE (title);
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`INCLUDE`}),` (Postgres, SQL Server) stores extra columns in the leaf pages without making them part of the sort key.`]}),`
`,t.jsx(n.h2,{id:`composite-indexes-and-the-leftmost-prefix-rule`,children:`Composite indexes and the leftmost prefix rule`}),`
`,t.jsxs(n.p,{children:[`A composite index on `,t.jsx(n.code,{children:`(country, city)`}),` is sorted by `,t.jsx(n.code,{children:`country`}),` first, then by `,t.jsx(n.code,{children:`city`}),` within each country, like a phone book sorted by last name then first name.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Query`}),t.jsxs(n.th,{children:[`Uses the `,t.jsx(n.code,{children:`(country, city)`}),` index?`]})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`WHERE country = 'IN'`})}),t.jsx(n.td,{children:`Yes, leftmost column`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`WHERE country = 'IN' AND city = 'Pune'`})}),t.jsx(n.td,{children:`Yes, both columns`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`WHERE city = 'Pune'`})}),t.jsx(n.td,{children:`Usually no: skips the leftmost column (Postgres 18 skip scan can help)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`WHERE country = 'IN' ORDER BY city`})}),t.jsx(n.td,{children:`Yes, and no extra sort is needed`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Column order rule of thumb`}),`: equality-filtered columns first, then range or sort columns.`]}),`
`,t.jsx(n.h2,{id:`selectivity-and-cardinality`,children:`Selectivity and cardinality`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cardinality`}),`: how many distinct values a column has. `,t.jsx(n.code,{children:`email`}),` is high, `,t.jsx(n.code,{children:`is_active`}),` is low.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Selectivity`}),`: the fraction of rows a condition returns. `,t.jsx(n.code,{children:`WHERE email = ?`}),` returns 1 row (highly selective); `,t.jsx(n.code,{children:`WHERE is_active = true`}),` might return 95% of rows (not selective).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A B-tree index helps most for `,t.jsx(n.strong,{children:`highly selective`}),` conditions. For a condition that returns most of the table, the planner will (correctly) choose a full scan, because random index lookups are slower than one sequential read. Low-cardinality columns are better served by bitmap indexes, partial indexes or as the second column of a composite index.`]}),`
`,t.jsx(n.h2,{id:`using-explain`,children:`Using EXPLAIN`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`CREATE INDEX idx_orders_customer ON orders (customer_id);

EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 1001;
-- Before: Seq Scan on orders  (actual time=0.02..812.4 rows=37)
-- After:  Index Scan using idx_orders_customer on orders  (actual time=0.03..0.21 rows=37)

-- Partial index: only the rows you actually query
CREATE INDEX idx_orders_pending ON orders (created_at) WHERE status = 'pending';

-- Expression index: make case-insensitive lookups indexable
CREATE INDEX idx_users_email_lower ON users (lower(email));
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`EXPLAIN`}),` shows the plan the optimizer chose; `,t.jsx(n.code,{children:`EXPLAIN ANALYZE`}),` actually runs the query and reports real timings and row counts.`]}),`
`,t.jsx(n.p,{children:`Here is what happens inside PostgreSQL when that indexed query runs: the planner picks the index, the executor walks the B-tree from root to leaf, then fetches the matching rows from the table heap.`}),`
`,t.jsx(c,{title:`PostgreSQL Index Scan: planner, B-tree seek, heap fetch`,height:360,nodes:[{id:`app`,label:`App`,sub:`psql / driver`,x:9,y:50,kind:`client`},{id:`pg`,label:`PostgreSQL`,sub:`planner + executor`,x:32,y:50,kind:`service`},{id:`root`,label:`Root page`,sub:`idx_orders_customer`,x:58,y:16,kind:`db`},{id:`inner`,label:`Internal page`,sub:`keys 1000-1999`,x:86,y:16,kind:`db`},{id:`leaf`,label:`Leaf page`,sub:`key → TID list`,x:86,y:54,kind:`db`},{id:`heap`,label:`Table heap`,sub:`orders pages`,x:58,y:86,kind:`db`}],steps:[{from:`app`,to:`pg`,label:`SELECT * ... WHERE customer_id=1001`,detail:`The query arrives. The planner sees a filter on customer_id and an index on that column.`},{from:`pg`,to:`pg`,label:`estimate 37 rows → Index Scan`,detail:`Using table statistics, the planner estimates very few matching rows, so an index scan is far cheaper than reading the whole table.`},{from:`pg`,to:`root`,label:`seek customer_id = 1001`,detail:`The executor starts at the root page of the B-tree, usually already in shared buffers.`},{from:`root`,to:`inner`,label:`follow child for 1000-1999`,detail:`Each page holds sorted separator keys. A binary search picks the child pointer that covers 1001.`},{from:`inner`,to:`leaf`,label:`follow child → leaf page`,detail:`Three or four levels are enough for hundreds of millions of rows, so this is only a few page reads.`},{from:`leaf`,to:`pg`,label:`TIDs (4521,7) (4521,9) ...`,detail:`The leaf holds entries for key 1001, each pointing to a tuple ID: heap page number and slot.`},{from:`pg`,to:`heap`,label:`read heap page 4521`,detail:`The executor follows each TID into the table. When many rows match, Postgres switches to a Bitmap Heap Scan to read each page once, in order.`},{from:`heap`,to:`pg`,label:`tuples + MVCC visibility check`,detail:`Postgres indexes do not store visibility, so each tuple is checked against the snapshot. An index-only scan can skip this when the visibility map says the page is all-visible.`},{from:`pg`,to:`app`,label:`37 rows in 0.2 ms`,tone:`ok`,detail:`Rows stream back. Without the index this was a sequential scan of every page.`}]}),`
`,t.jsx(n.h2,{id:`b-trees-vs-lsm-trees`,children:`B-trees vs LSM trees`}),`
`,t.jsxs(n.p,{children:[`Write-heavy databases often use a `,t.jsx(n.strong,{children:`log-structured merge tree (LSM tree)`}),` instead of a B-tree.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% LSM write path: append in memory, flush sorted files, compact in background
flowchart LR
  W["Write"] --> WAL["Write-ahead log on disk"]
  W --> MEM["Memtable in memory (sorted)"]
  MEM -->|"full: flush"| S0["SSTable L0"]
  S0 -->|compaction| S1["SSTable L1"]
  S1 -->|compaction| S2["SSTable L2"]
  RD["Read"] --> MEM
  RD -->|"check Bloom filters"| S0
`})}),`
`,t.jsx(i,{items:[{title:`B-tree / B+ tree`,tagline:`Read-optimized, update in place`,points:[`Fast point and range reads`,`Writes do random I/O to update pages`,`Predictable read latency`,`PostgreSQL, MySQL InnoDB, SQL Server, Oracle`]},{title:`LSM tree`,tagline:`Write-optimized, append and compact`,points:[`Writes are sequential appends, very high throughput`,`Reads may check several files (Bloom filters help)`,`Background compaction uses CPU and I/O`,`Cassandra, RocksDB, LevelDB, ScyllaDB, HBase`]}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Much faster reads: O(log N) instead of a full scan`,`Speeds up joins, sorting and grouping`,`Enforces uniqueness and supports constraints`,`Covering indexes can answer queries without touching the table`],cons:[`Extra storage, sometimes larger than the table itself`,`Slower writes: every index is updated on insert, update and delete`,`Too many indexes confuse the planner and waste memory`,`Unused or duplicate indexes are pure cost`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Index columns used in `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`WHERE`}),`, `,t.jsx(n.code,{children:`JOIN`}),` and `,t.jsx(n.code,{children:`ORDER BY`})]}),`, starting with the queries that run most often.`]}),`
`,t.jsxs(n.li,{children:[`Order composite indexes by the `,t.jsx(n.strong,{children:`leftmost prefix`}),` rule: equality columns first, then range or sort columns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid indexing low-selectivity columns`}),` on their own (booleans, status with 3 values).`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`covering indexes`}),` for hot queries, and `,t.jsx(n.strong,{children:`partial indexes`}),` when you only query a subset.`]}),`
`,t.jsxs(n.li,{children:[`Always check plans with `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`EXPLAIN`}),` / `,t.jsx(n.code,{children:`EXPLAIN ANALYZE`})]}),`, not intuition.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop unused indexes`}),` (Postgres `,t.jsx(n.code,{children:`pg_stat_user_indexes`}),`, MySQL `,t.jsx(n.code,{children:`sys.schema_unused_indexes`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Create indexes on large live tables without locking (`,t.jsx(n.code,{children:`CREATE INDEX CONCURRENTLY`}),` in Postgres, online DDL in MySQL).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`E-commerce`}),`: index on `,t.jsx(n.code,{children:`product_id`}),` for product pages, and on `,t.jsx(n.code,{children:`(category_id, price)`}),` for filtered, sorted listings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banking`}),`: unique index on `,t.jsx(n.code,{children:`account_number`}),` for instant lookups and to guarantee no duplicates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Social media`}),`: composite index on `,t.jsx(n.code,{children:`(user_id, post_date)`}),` to fetch a user's latest posts in order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logging and analytics`}),`: index (or BRIN) on `,t.jsx(n.code,{children:`timestamp`}),` for time-range queries.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector indexes`}),` for AI search: approximate nearest-neighbour indexes such as `,t.jsx(n.strong,{children:`HNSW`}),`, `,t.jsx(n.strong,{children:`IVF`}),` and `,t.jsx(n.strong,{children:`DiskANN`}),` are now standard. `,t.jsx(n.strong,{children:`pgvector`}),` brings HNSW and IVFFlat to PostgreSQL (with later releases adding half-precision vectors and iterative index scans for filtered search), and DiskANN-style indexes are available in services like Azure Cosmos DB and through extensions such as pgvectorscale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL 18`}),` (released September 2025) added `,t.jsx(n.strong,{children:`skip scan`}),` for multicolumn B-tree indexes, so a query that omits the leading column can still use the index when that column has few distinct values. It also introduced asynchronous I/O for faster scans.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL 17`}),` (2024) improved B-tree handling of `,t.jsx(n.code,{children:`IN (...)`}),` lists and other multi-value lookups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BRIN indexes`}),` (block range indexes) are popular for huge append-only time-series tables: they store only min and max per block range, so they are tiny compared with a B-tree.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Index`}),t.jsx(n.th,{children:`Materialized view`}),t.jsx(n.th,{children:`Cache`}),t.jsx(n.th,{children:`Partitioning`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`What it is`}),t.jsx(n.td,{children:`Sorted lookup structure inside the DB`}),t.jsx(n.td,{children:`Precomputed query result stored as a table`}),t.jsx(n.td,{children:`Copy of hot data in a faster store`}),t.jsx(n.td,{children:`Splitting a table into smaller pieces`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Speeds up`}),t.jsx(n.td,{children:`Finding rows`}),t.jsx(n.td,{children:`Expensive aggregations and joins`}),t.jsx(n.td,{children:`Repeated reads`}),t.jsx(n.td,{children:`Scans limited to one partition`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Freshness`}),t.jsx(n.td,{children:`Always in sync`}),t.jsx(n.td,{children:`Refreshed on schedule or on demand`}),t.jsx(n.td,{children:`Can be stale`}),t.jsx(n.td,{children:`Always in sync`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`index at the back of a book`}),`. To find every mention of "sharding" you don't read 600 pages; you look it up alphabetically and jump to the listed pages. A composite index is a `,t.jsx(n.strong,{children:`phone book`}),` sorted by last name then first name: easy to find all the Sharmas, useless for finding everyone named Priya. Adding a new chapter means updating the index too, which is why writes get slower.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is an index and why is it used?`,children:t.jsxs(n.p,{children:[`An index is a data structure (usually a B+ tree) that lets the database locate rows quickly without scanning the whole table. It speeds up `,t.jsx(n.code,{children:`SELECT`}),` queries, `,t.jsx(n.code,{children:`WHERE`}),` filters, `,t.jsx(n.code,{children:`JOIN`}),`s, `,t.jsx(n.code,{children:`ORDER BY`}),` and `,t.jsx(n.code,{children:`GROUP BY`}),`, and can enforce uniqueness. The cost is extra storage and slower writes, since every index must be updated on each insert, update and delete.`]})}),`
`,t.jsx(s,{q:`What is the difference between a clustered and a non-clustered index?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clustered`}),`: the table's rows are physically stored in the order of the index key; the leaf level of the index `,t.jsx(n.em,{children:`is`}),` the data. Only `,t.jsx(n.strong,{children:`one per table`}),`. In MySQL InnoDB the primary key is the clustered index.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-clustered`}),`: a separate structure holding the key and a pointer to the row (a row ID, or the primary key in InnoDB). A table can have many. Fetching non-indexed columns needs an extra lookup unless the index is covering.`]}),`
`]})}),`
`,t.jsx(s,{q:`When should you NOT use an index?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small tables`}),`, where a full scan is already cheap.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low-selectivity columns`}),` (booleans, a status with 3 values), where most rows match anyway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-heavy tables`}),` where read speed matters less than insert throughput.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Columns rarely used`}),` in filters, joins or sorting.`]}),`
`,t.jsxs(n.li,{children:[`When wrapping a column in a function (`,t.jsx(n.code,{children:`WHERE YEAR(created_at) = 2025`}),`) unless you build an expression index.`]}),`
`]})}),`
`,t.jsx(s,{q:`What is a composite index and what is the leftmost prefix rule?`,children:t.jsxs(n.p,{children:[`A composite index covers several columns, for example `,t.jsx(n.code,{children:`(country, city)`}),`. It is sorted by `,t.jsx(n.code,{children:`country`}),` first and `,t.jsx(n.code,{children:`city`}),` second. The `,t.jsx(n.strong,{children:`leftmost prefix rule`}),` says the index can be used for queries that filter on a leading prefix of its columns: `,t.jsx(n.code,{children:`country`}),`, or `,t.jsx(n.code,{children:`country`}),` and `,t.jsx(n.code,{children:`city`}),`, but generally not `,t.jsx(n.code,{children:`city`}),` alone. Put equality columns first and range or sort columns after. (PostgreSQL 18 skip scan relaxes this when the leading column has few distinct values.)`]})}),`
`,t.jsxs(s,{q:`B-tree vs hash index: what is the difference?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`B-tree`}),`: sorted and balanced, O(log N). Supports equality, ranges, prefix matches and ordering. The default in almost every relational database.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash`}),`: O(1) average for `,t.jsx(n.strong,{children:`equality only`}),`. No ranges, no sorting, no prefix search.`]}),`
`]}),t.jsx(n.p,{children:`Use a hash index only when every query is an exact match and the speed difference matters; otherwise B-tree is the safer choice.`})]}),`
`,t.jsx(s,{q:`What problems can indexes cause?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slower writes`}),`: each extra index adds work to every insert, update and delete.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage and memory`}),`: indexes compete with data for the buffer cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Over-indexing`}),`: redundant or unused indexes waste resources and can lead the planner to a worse plan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Index bloat and fragmentation`}),` over time, requiring maintenance (`,t.jsx(n.code,{children:`REINDEX`}),`, `,t.jsx(n.code,{children:`OPTIMIZE TABLE`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Locking during creation`}),` on large tables if not built online or concurrently.`]}),`
`]})}),`
`,t.jsx(s,{q:`How does indexing work in NoSQL databases?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB`}),`: B-tree indexes on single fields, `,t.jsx(n.strong,{children:`compound`}),` fields, arrays (multikey), `,t.jsx(n.strong,{children:`geospatial`}),` (`,t.jsx(n.code,{children:`2dsphere`}),`) and `,t.jsx(n.strong,{children:`text`}),`. Same leftmost-prefix rules as SQL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB`}),`: the primary key (partition key plus optional sort key) is the main index. A `,t.jsx(n.strong,{children:`GSI`}),` adds a different partition key and is eventually consistent; an `,t.jsx(n.strong,{children:`LSI`}),` keeps the same partition key with a different sort key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra`}),`: you model tables around queries; the partition and clustering keys are the index. Many stores (Cassandra, RocksDB) use `,t.jsx(n.strong,{children:`LSM trees`}),` for write-heavy workloads.`]}),`
`]})}),`
`,t.jsx(s,{q:`What is a covering index?`,children:t.jsxs(n.p,{children:[`An index that contains `,t.jsx(n.strong,{children:`all the columns a query needs`}),`, so the database can answer from the index alone (an `,t.jsx(n.strong,{children:`index-only scan`}),`) without reading the table. For `,t.jsx(n.code,{children:`SELECT title FROM posts WHERE user_id = ? ORDER BY post_date`}),`, an index on `,t.jsx(n.code,{children:`(user_id, post_date)`}),` with `,t.jsx(n.code,{children:`title`}),` included covers the query. It trades extra index size for fewer disk reads.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Index = `,t.jsx(n.strong,{children:`sorted shortcut to rows`}),`: faster reads, slower writes, more storage. In interviews, mention B+ trees and O(log N), clustered vs non-clustered, the leftmost prefix rule, selectivity, covering indexes, checking plans with `,t.jsx(n.code,{children:`EXPLAIN`}),`, and LSM trees for write-heavy systems.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};