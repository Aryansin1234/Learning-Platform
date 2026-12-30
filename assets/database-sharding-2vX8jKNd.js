import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Database Sharding`,summary:`Spread rows across many independent databases by a shard key, so writes and storage scale past one machine.`,level:`Intermediate`,tags:[`shard key`,`hash`,`range`,`directory`,`resharding`,`Vitess`,`Citus`,`MongoDB`,`Snowflake ID`],order:4};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,ShardingSim:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`ShardingSim`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Sharding is `,t.jsx(n.strong,{children:`horizontal partitioning across multiple databases`}),`. Each shard holds a slice of the rows, chosen by a `,t.jsx(n.strong,{children:`shard key`}),`. It is how you scale writes and storage once one server (even a very big one) is not enough. The price: cross-shard queries, resharding and hotspots become your problem.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Sharding`}),` splits a dataset by rows and stores each part (a `,t.jsx(n.strong,{children:`shard`}),`) on a different database server. Every shard has the same schema but different data. A `,t.jsx(n.strong,{children:`router`}),` (in the application, a proxy or the database itself) uses the `,t.jsx(n.strong,{children:`shard key`}),` to send each query to the right shard.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One logical database, many physical shards
flowchart LR
  C([Client]) --> R{{"Router / proxy"}}
  R -->|"user_id 1 to 1M"| S1[("Shard 1")]
  R -->|"user_id 1M to 2M"| S2[("Shard 2")]
  R -->|"user_id 2M to 3M"| S3[("Shard 3")]
`})}),`
`,t.jsx(n.h2,{id:`why-sharding-matters`,children:`Why sharding matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single server bottleneck`}),`: one primary can only take so many writes per second, connections and IOPS.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vertical scaling limits`}),`: bigger machines get expensive fast, and there is always a biggest one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High throughput`}),`: N shards give roughly N times the write capacity and storage, as long as load is even.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smaller blast radius`}),`: one shard failing affects only its slice of users.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Shard only when you need to. Indexes, caching, read replicas and partitioning on one node are far cheaper to run.`}),`
`,t.jsx(n.h2,{id:`types-of-sharding`,children:`Types of sharding`}),`
`,t.jsx(n.h3,{id:`by-shard-key-strategy`,children:`By shard key strategy`}),`
`,t.jsx(i,{items:[{title:`Hash-based`,tagline:"`shard = hash(user_id) % N`",points:[`Even distribution of keys and load`,`Range queries hit every shard`,`Changing N moves most rows unless you use consistent hashing or many virtual shards`,`Used by Cassandra, DynamoDB, MongoDB hashed sharding`]},{title:`Range-based`,tagline:`Contiguous key ranges per shard`,points:[`Efficient range queries and ordered scans`,`Easy to split a range that grows`,`Hot shards when keys are sequential (timestamps, auto-increment)`,`Used by HBase, Bigtable, Spanner, CockroachDB, TiDB`]},{title:`Directory-based`,tagline:`Lookup table: key to shard`,points:[`Fully flexible placement, move any tenant anywhere`,`Extra lookup hop (usually cached)`,`Directory must be highly available and consistent`,`Common for multi-tenant SaaS`]}]}),`
`,t.jsx(n.h3,{id:`by-data-type`,children:`By data type`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Entity-based`}),`: keep everything belonging to one entity on one shard (a user and their posts, a tenant and its tables). Joins inside the entity stay local.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geographic`}),`: shard by region (EU users in an EU shard). Lower latency and helps with data residency rules such as GDPR.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`client`}),` sends a query that includes the shard key, e.g. `,t.jsx(n.code,{children:`user_id = 42`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`router`}),` computes or looks up which shard holds that key.`]}),`
`,t.jsxs(n.li,{children:[`The query runs on `,t.jsx(n.strong,{children:`that shard only`}),`.`]}),`
`,t.jsxs(n.li,{children:[`If the query has no shard key, the router `,t.jsx(n.strong,{children:`fans out`}),` to all shards and `,t.jsx(n.strong,{children:`aggregates`}),` the results (scatter-gather).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant R as Router
  participant M as Shard map
  participant S2 as Shard 2
  C->>R: SELECT * FROM orders WHERE user_id = 42
  R->>M: Which shard owns user_id 42?
  M-->>R: Shard 2 (cached)
  R->>S2: Run query
  S2-->>R: Rows
  R-->>C: Rows
`})}),`
`,t.jsx(n.h3,{id:`routers-and-proxies`,children:`Routers and proxies`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`Database`}),t.jsx(n.th,{children:`How it routes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vitess (VTGate)`}),t.jsx(n.td,{children:`MySQL`}),t.jsx(n.td,{children:`Proxy with a keyspace / vindex map, used by YouTube, Slack, GitHub`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`mongos`}),t.jsx(n.td,{children:`MongoDB`}),t.jsx(n.td,{children:`Router that reads chunk ranges from the config servers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Citus coordinator`}),t.jsx(n.td,{children:`PostgreSQL`}),t.jsx(n.td,{children:`Extension, distributes tables by a distribution column`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ProxySQL`}),t.jsx(n.td,{children:`MySQL`}),t.jsx(n.td,{children:`Query rules route by schema, user or pattern`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`App-level library`}),t.jsx(n.td,{children:`Any`}),t.jsx(n.td,{children:`Application computes the shard itself (simple, but logic is spread everywhere)`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Each shard is normally a `,t.jsx(n.strong,{children:`replica set`}),` itself (one primary plus replicas), so sharding gives scale and replication gives availability inside each shard.`]}),`
`,t.jsx(n.h3,{id:`scatter-gather-queries`,children:`Scatter-gather queries`}),`
`,t.jsxs(n.p,{children:[`Queries without the shard key must ask every shard. Latency becomes the `,t.jsx(n.strong,{children:`slowest`}),` shard, and the cost grows with N.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% No shard key in the filter: fan out, then merge
flowchart LR
  Q["Top 10 products by sales"] --> R{{Router}}
  R --> S1[("Shard 1")]
  R --> S2[("Shard 2")]
  R --> S3[("Shard 3")]
  R --> S4[("Shard 4")]
  S1 -->|local top 10| AG["Merge and re-sort"]
  S2 -->|local top 10| AG
  S3 -->|local top 10| AG
  S4 -->|local top 10| AG
  AG --> OUT([Final top 10])
`})}),`
`,t.jsx(n.p,{children:`The walkthrough below shows both kinds of query through a Vitess router: a single-shard lookup by shard key, then a scatter-gather query that has to visit every shard.`}),`
`,t.jsx(l,{title:`Vitess router: single-shard query, then scatter-gather`,height:360,nodes:[{id:`app`,label:`Order service`,sub:`MySQL driver`,x:9,y:50,kind:`service`},{id:`gate`,label:`VTGate`,sub:`router`,x:36,y:50,kind:`lb`},{id:`s1`,label:`Shard -55`,sub:`MySQL primary`,x:80,y:16,kind:`db`},{id:`s2`,label:`Shard 55-aa`,sub:`MySQL primary`,x:80,y:50,kind:`db`},{id:`s3`,label:`Shard aa-`,sub:`MySQL primary`,x:80,y:84,kind:`db`}],steps:[{from:`app`,to:`gate`,label:`SELECT * FROM orders WHERE user_id=42`,detail:`The app talks to VTGate as if it were one MySQL server. It does not know how many shards exist.`},{from:`gate`,to:`gate`,label:`hash vindex(42) → keyspace id 0x6f..`,detail:`VTGate uses the VSchema: user_id is the sharding column with a hash vindex. The keyspace ID 0x6f.. falls in the range 55-aa.`},{from:`gate`,to:`s2`,label:`same query → shard 55-aa`,detail:`Only one shard is contacted. This is the fast, cheap path that a good shard key makes common.`},{from:`s2`,to:`gate`,label:`3 rows`,tone:`ok`,detail:`The shard answers from its own local indexes.`},{from:`gate`,to:`app`,label:`3 rows`,tone:`ok`,detail:`Latency is one shard plus one proxy hop.`},{from:`app`,to:`gate`,label:`ORDER BY total DESC LIMIT 10`,detail:`A global report: the top 10 orders by total. The filter has no user_id, so the router cannot pick a shard.`},{from:`gate`,to:`s1`,label:`scatter: LIMIT 10 to all shards`,tone:`warn`,detail:`VTGate sends the query to every shard in parallel (shown for one), each asked for its own top 10.`},{from:`s3`,to:`gate`,label:`local top 10 (slowest shard)`,tone:`warn`,detail:`Every shard answers. Total latency is set by the slowest shard, and load grows with the shard count.`},{from:`gate`,to:`gate`,label:`merge-sort 30 rows, keep 10`,detail:`The router merges the partial results and re-applies ORDER BY and LIMIT.`},{from:`gate`,to:`app`,label:`final top 10`,tone:`ok`,detail:`Correct result, but costlier than the single-shard path. Frequent queries like this belong in a precomputed table or analytics store.`}]}),`
`,t.jsx(n.h2,{id:`try-it`,children:`Try it`}),`
`,t.jsx(n.p,{children:`The simulator places keys on shards using hash or range strategies. Skew the keys, add a shard, and compare how many keys move and how uneven the load gets.`}),`
`,t.jsx(c,{}),`
`,t.jsx(n.h2,{id:`hard-problems`,children:`Hard problems`}),`
`,t.jsx(n.h3,{id:`hot-keys-the-celebrity-problem`,children:`Hot keys (the celebrity problem)`}),`
`,t.jsxs(n.p,{children:[`Even a perfect hash cannot split `,t.jsx(n.strong,{children:`one key`}),`. A celebrity account with 100M followers, or a viral product, sends all its traffic to one shard.`]}),`
`,t.jsx(n.p,{children:`Fixes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` hot reads in front of the shard (Redis, CDN).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key salting`}),`: write to `,t.jsx(n.code,{children:`celebrity_id#0`}),` to `,t.jsx(n.code,{children:`celebrity_id#9`}),` across shards, read all ten and merge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Special-case`}),` known hot entities: dedicated shard, or a different write path (Twitter-style fan-out on read for celebrities, fan-out on write for everyone else).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Split by a second key`}),`: for time-series, add a time bucket to the key.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`global-secondary-indexes`,children:`Global secondary indexes`}),`
`,t.jsxs(n.p,{children:[`If orders are sharded by `,t.jsx(n.code,{children:`user_id`}),`, how do you find an order by `,t.jsx(n.code,{children:`order_id`}),` or all orders for a seller? Options:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local secondary indexes`}),`: each shard indexes its own data. Lookups by that column become scatter-gather.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global secondary index`}),`: a separate table, itself sharded by the indexed column (`,t.jsx(n.code,{children:`seller_id`}),`), that maps to the primary key. Fast lookups, but every write updates two shards, so the index is usually `,t.jsx(n.strong,{children:`eventually consistent`}),` (DynamoDB GSIs) unless the system runs distributed transactions (Spanner, CockroachDB).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embed the shard in the ID`}),` so any ID tells you where it lives (next section).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`id-generation-across-shards`,children:`ID generation across shards`}),`
`,t.jsx(n.p,{children:`Auto-increment per shard collides. Common solutions:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scheme`}),t.jsx(n.th,{children:`Layout`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UUID v4`}),t.jsx(n.td,{children:`122 random bits`}),t.jsx(n.td,{children:`No coordination, but random inserts fragment B-tree indexes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UUID v7`}),t.jsx(n.td,{children:`Timestamp first, then random`}),t.jsx(n.td,{children:`Time-ordered, index friendly, standardised in RFC 9562 (2024)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Twitter Snowflake`}),t.jsx(n.td,{children:`41-bit ms timestamp, 10-bit machine id, 12-bit sequence`}),t.jsx(n.td,{children:`64-bit, sortable by time, about 4,096 ids per ms per machine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Instagram style`}),t.jsx(n.td,{children:`41-bit ms timestamp, 13-bit logical shard id, 10-bit sequence`}),t.jsx(n.td,{children:`The shard id is inside the ID, so routing by ID needs no lookup`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Instagram generated these in PostgreSQL with a function per logical shard, and mapped thousands of `,t.jsx(n.strong,{children:`logical shards`}),` onto a few physical servers. Moving a logical shard to a new server is then a copy, not a rehash.`]}),`
`,t.jsx(n.h2,{id:`resharding`,children:`Resharding`}),`
`,t.jsx(n.p,{children:`Adding shards means moving data while serving traffic. A typical online migration:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Online resharding: copy, catch up, verify, cut over
flowchart LR
  A["1. Add new shards"] --> B["2. Bulk copy existing rows"]
  B --> C["3. Catch up via CDC or dual writes"]
  C --> D["4. Verify counts and checksums"]
  D --> E["5. Shift reads, then writes, in the routing map"]
  E --> F["6. Clean up old copies"]
`})}),`
`,t.jsxs(n.p,{children:[`Tips: use `,t.jsx(n.strong,{children:`many virtual or logical shards`}),` from day one (e.g. 4,096 logical on 8 physical) so you move whole logical shards instead of rehashing rows. `,t.jsx(n.strong,{children:`Consistent hashing`}),` limits movement to about `,t.jsx(n.code,{children:`1/N`}),` of keys. Vitess (`,t.jsx(n.code,{children:`Reshard`}),` / `,t.jsx(n.code,{children:`MoveTables`}),`), MongoDB (balancer and `,t.jsx(n.code,{children:`reshardCollection`}),`) and Citus (shard rebalancer) automate most of this.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Scales writes and storage horizontally past one machine`,`Smaller datasets per shard: faster queries, faster backups`,`Fault isolation: one shard down affects only its users`,`Geographic shards put data near users and help with residency rules`],cons:[`Cross-shard joins and transactions are slow or need distributed transactions`,`Rebalancing and resharding are hard operational projects`,`Application or middleware complexity: routing, ID generation, global indexes`,`Hot shards and hot keys when the key or traffic is skewed`,`Harder backups, schema changes and consistent snapshots across shards`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pick a good shard key`}),`: high cardinality, even distribution, and present in almost every query.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid cross-shard joins`}),`: co-locate related data (entity-based), denormalise, or keep small reference tables copied on every shard.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`middleware`}),` (Vitess, Citus, mongos) instead of hand-rolled routing where possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replicate every shard`}),` for availability and read scaling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor hot shards`}),`: per-shard QPS, latency, storage and top keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate resharding`}),` and start with many logical shards.`]}),`
`,t.jsxs(n.li,{children:[`Generate `,t.jsx(n.strong,{children:`globally unique IDs`}),` that do not depend on one shard.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook`}),`: MySQL sharded by user ID, with thousands of logical shards mapped onto servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter`}),`: tweets and timelines sharded by user ID, with Snowflake for IDs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),`: order history sharded by customer ID, so one customer's orders are on one shard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instagram`}),`: PostgreSQL with thousands of logical shards and shard id embedded in every photo ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube, Slack, GitHub`}),`: Vitess in front of sharded MySQL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB`}),`: built-in sharding with `,t.jsx(n.code,{children:`mongos`}),` routers, config servers and hashed or ranged shard keys.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed SQL does sharding for you.`}),` CockroachDB, YugabyteDB, TiDB and Google Spanner split tables into ranges automatically, move them for balance and keep ACID transactions across them. Range splitting by load means hotspots are handled without app changes (except single hot rows).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon Aurora PostgreSQL Limitless Database`}),` went GA in late 2024: a managed sharded Postgres with routers, sharded and reference tables, and distributed transactions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vitess for Postgres`}),` became a 2025 theme: Supabase started Multigres, led by a Vitess co-creator, and PlanetScale, which runs Vitess for MySQL, announced its own sharded Postgres work alongside its managed Postgres offering.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Citus`}),` (open source, also Azure Cosmos DB for PostgreSQL) added schema-based sharding, where each tenant schema becomes a shard, which suits multi-tenant SaaS.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB 8.0`}),` (2024) made resharding much faster and added commands to move or unshard collections, lowering the cost of a bad shard key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`UUID v7`}),` (RFC 9562, 2024) gives time-ordered IDs without a central service, now supported by most languages and databases (PostgreSQL 18 added `,t.jsx(n.code,{children:`uuidv7()`}),`).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Sharding`}),t.jsx(n.th,{children:`Partitioning`}),t.jsx(n.th,{children:`Replication`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`What is split`}),t.jsx(n.td,{children:`Rows across servers`}),t.jsx(n.td,{children:`Rows or columns, often on one server`}),t.jsx(n.td,{children:`Nothing: full copies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scales`}),t.jsx(n.td,{children:`Writes and storage`}),t.jsx(n.td,{children:`Query speed, manageability`}),t.jsx(n.td,{children:`Reads and availability`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Each node holds`}),t.jsx(n.td,{children:`A subset of data`}),t.jsx(n.td,{children:`One server holds all partitions`}),t.jsx(n.td,{children:`All data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main pain`}),t.jsx(n.td,{children:`Cross-shard queries, resharding`}),t.jsx(n.td,{children:`Pruning, hot partitions`}),t.jsx(n.td,{children:`Lag, failover, conflicts`})]})]})]}),`
`,t.jsx(n.p,{children:`Real systems combine them: shard for scale, replicate each shard for availability.`}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`library with three librarians`}),`: one handles authors A to F, one G to M, one N to Z. Each only searches their own shelves, so three people serve readers in parallel. But when every reader wants `,t.jsx(n.strong,{children:`Harry Potter`}),` (Rowling, under R), the N to Z librarian is swamped while the other two sit idle. That is a hot shard. Splitting N to Z into smaller ranges, or keeping extra copies of the popular book at the front desk (a cache), fixes it.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is sharding and why is it used?`,children:t.jsxs(n.p,{children:[`Sharding is splitting a database horizontally across multiple servers, where each shard holds a subset of rows chosen by a shard key. It is used when one server cannot handle the `,t.jsx(n.strong,{children:`write throughput, storage or connection count`}),`, and vertical scaling is too expensive or maxed out. It also limits the blast radius of failures and can place data near users.`]})}),`
`,t.jsxs(s,{q:`How do you choose a good shard key?`,children:[t.jsx(n.p,{children:`A good shard key:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Has `,t.jsx(n.strong,{children:`high cardinality`}),` (many distinct values) so data can spread.`]}),`
`,t.jsxs(n.li,{children:[`Gives an `,t.jsx(n.strong,{children:`even distribution`}),` of both data and traffic, with no dominant values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Appears in most queries`}),`, so they hit one shard instead of all.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Co-locates data`}),` that is used together (a user and their orders).`]}),`
`,t.jsxs(n.li,{children:[`Is `,t.jsx(n.strong,{children:`stable`}),`: it rarely changes, because changing it means moving the row.`]}),`
`]}),t.jsxs(n.p,{children:[t.jsx(n.code,{children:`user_id`}),` or `,t.jsx(n.code,{children:`tenant_id`}),` is often good. `,t.jsx(n.code,{children:`country`}),`, `,t.jsx(n.code,{children:`status`}),` or a raw timestamp is usually bad (low cardinality or hot newest range).`]})]}),`
`,t.jsxs(s,{q:`What is the difference between sharding and replication?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharding`}),` splits data: each shard holds `,t.jsx(n.strong,{children:`different`}),` rows. It scales `,t.jsx(n.strong,{children:`writes and storage`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replication`}),` copies data: each replica holds the `,t.jsx(n.strong,{children:`same`}),` rows. It improves `,t.jsx(n.strong,{children:`availability and read scaling`}),`.`]}),`
`]}),t.jsx(n.p,{children:`They are complementary. Production systems shard for scale and replicate each shard for fault tolerance.`})]}),`
`,t.jsx(s,{q:`What are the main challenges of sharding?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-shard joins and transactions`}),`: need scatter-gather, denormalisation or two-phase commit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rebalancing / resharding`}),`: moving data online without downtime.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hotspots`}),`: skewed keys or celebrity keys overload one shard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Application complexity`}),`: routing, global unique IDs, secondary indexes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations`}),`: schema changes, backups and consistent snapshots across many databases.`]}),`
`]})}),`
`,t.jsxs(s,{q:`How would you reshard a live system?`,children:[t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add new shards`}),` (or new physical hosts for logical shards).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Update the routing logic`}),` to know about the new layout, but keep reads on the old one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Migrate data gradually`}),`: bulk copy, then catch up with CDC or `,t.jsx(n.strong,{children:`dual writes`}),` to old and new.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verify`}),` row counts and checksums.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cut over`}),`: switch reads, then writes, in the shard map. Keep the old data briefly for rollback, then delete it.`]}),`
`]}),t.jsx(n.p,{children:`Make it easier by starting with many logical shards and using consistent hashing, so only a fraction of data moves.`})]}),`
`,t.jsxs(s,{q:`Range-based vs hash-based sharding: which would you choose?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Range`}),`: keys in order, so range queries and scans are efficient and splitting a busy range is simple. Risk: sequential keys (timestamps, auto-increment IDs) send all new writes to the last shard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash`}),`: even spread of writes and data. Risk: range queries hit every shard, and `,t.jsx(n.code,{children:`hash % N`}),` moves most data when N changes (use consistent hashing).`]}),`
`]}),t.jsxs(n.p,{children:[`Choose `,t.jsx(n.strong,{children:`range`}),` for time-series reads or ordered scans, `,t.jsx(n.strong,{children:`hash`}),` for high-volume point reads and writes by ID. Composite keys (hash prefix plus range suffix) give both.`]})]}),`
`,t.jsxs(s,{q:`How do you handle a celebrity or hot-key problem in a sharded database?`,children:[t.jsx(n.p,{children:`One key cannot be split by hashing, so:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Put a `,t.jsx(n.strong,{children:`cache`}),` in front for reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Salt the key`}),` (`,t.jsx(n.code,{children:`id#0`}),` to `,t.jsx(n.code,{children:`id#N`}),`) to spread writes over several shards and merge on read.`]}),`
`,t.jsxs(n.li,{children:[`Give known hot entities a `,t.jsx(n.strong,{children:`dedicated shard`}),` or a different code path (fan-out on read for celebrities).`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`rate limiting`}),` or write batching for counters (e.g. aggregate likes in memory and flush).`]}),`
`]})]}),`
`,t.jsx(s,{q:`How do you generate unique IDs across shards?`,children:t.jsxs(n.p,{children:[`Avoid per-shard auto-increment. Use `,t.jsx(n.strong,{children:`Snowflake-style`}),` 64-bit IDs (timestamp + machine id + sequence), `,t.jsx(n.strong,{children:`UUID v7`}),` for time-ordered IDs with no coordination, or `,t.jsx(n.strong,{children:`Instagram-style`}),` IDs that embed the shard id so you can route by ID alone. Plain UUID v4 works but random inserts fragment indexes.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Sharding = `,t.jsx(n.strong,{children:`horizontal partitioning across servers to scale writes`}),`. In interviews, justify the shard key, say how queries without it are handled (scatter-gather or a global index), plan for hot keys and resharding, and replicate each shard.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};