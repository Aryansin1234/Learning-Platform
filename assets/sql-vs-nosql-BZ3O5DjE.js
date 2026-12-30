import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`SQL vs NoSQL`,summary:`Relational tables with joins and transactions versus purpose-built stores that trade some of that for scale, flexible schemas or a better fit to the data.`,level:`Core`,tags:[`relational`,`PostgreSQL`,`DynamoDB`,`MongoDB`,`Cassandra`,`ACID`,`denormalization`,`NewSQL`,`polyglot persistence`],order:7};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`SQL (relational)`}),` databases store data in tables with a fixed schema, join them at query time and give you strong multi-row transactions. `,t.jsx(n.strong,{children:`NoSQL`}),` is a family of non-relational stores (key-value, document, wide-column, graph and more) that usually design data around known access patterns and scale out by partitioning. Default to a relational database, and reach for NoSQL when a specific need (massive scale, very flexible data, a graph or search workload) justifies it.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`relational (SQL) database`}),` organises data into `,t.jsx(n.strong,{children:`tables`}),` of rows and columns. Every table has a `,t.jsx(n.strong,{children:`schema`}),` enforced on write, rows are linked by `,t.jsx(n.strong,{children:`keys`}),`, and you query with `,t.jsx(n.strong,{children:`SQL`}),`, which can `,t.jsx(n.strong,{children:`join`}),` tables on the fly. Relational engines give you `,t.jsx(n.strong,{children:`ACID transactions`}),` across any number of rows and tables. Examples: PostgreSQL, MySQL, SQL Server, Oracle, SQLite.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`NoSQL`}),` ("not only SQL") is an umbrella term for databases that do not use the relational table model. Each family picks a different data model, and most were built to `,t.jsx(n.strong,{children:`partition data across many machines`}),` from day one, often relaxing joins, schema enforcement or cross-partition transactions to get there.`]}),`
`,t.jsxs(n.p,{children:[`The line has blurred: PostgreSQL stores and indexes JSON (`,t.jsx(n.code,{children:`jsonb`}),`), MongoDB has had multi-document ACID transactions since 4.0, DynamoDB has had transactions since 2018, and distributed SQL databases scale out like NoSQL while keeping SQL.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The two big camps and the NoSQL families
flowchart TB
  DB["Databases"] --> SQL["Relational (SQL)"]
  DB --> NOSQL["Non-relational (NoSQL)"]
  DB --> NEW["Distributed SQL (NewSQL)"]
  SQL --> PG["PostgreSQL, MySQL, SQL Server"]
  NEW --> SP["Spanner, CockroachDB, YugabyteDB, TiDB"]
  NOSQL --> KV["Key-value: Redis, DynamoDB"]
  NOSQL --> DOC["Document: MongoDB, Firestore"]
  NOSQL --> WC["Wide-column: Cassandra, ScyllaDB, Bigtable"]
  NOSQL --> GR["Graph: Neo4j, Neptune"]
  NOSQL --> TS["Time-series: InfluxDB, Prometheus"]
  NOSQL --> SE["Search: Elasticsearch, OpenSearch"]
  NOSQL --> VEC["Vector: Pinecone, Milvus, Qdrant"]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`The database is the hardest part of a system to change later. Picking a model decides:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Which queries are cheap.`}),` Relational databases answer new, unplanned questions with a join. Most NoSQL stores answer only the questions you designed the keys for.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`How you scale.`}),` One relational primary scales up well, and out with effort (replicas, then sharding). Most NoSQL stores shard automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`What correctness you get for free.`}),` Foreign keys, constraints and multi-row transactions protect your data in SQL. In many NoSQL designs the application must take on that work.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-relational-model`,children:`The relational model`}),`
`,t.jsxs(n.p,{children:[`Data is `,t.jsx(n.strong,{children:`normalised`}),`: each fact is stored once, and tables reference each other.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`CREATE TABLE users (
  id     bigint PRIMARY KEY,
  email  text UNIQUE NOT NULL,
  name   text NOT NULL
);

CREATE TABLE orders (
  id         bigint PRIMARY KEY,
  user_id    bigint NOT NULL REFERENCES users(id),
  status     text NOT NULL CHECK (status IN ('pending', 'paid', 'shipped')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  order_id bigint REFERENCES orders(id),
  sku      text   NOT NULL,
  qty      int    NOT NULL CHECK (qty > 0),
  PRIMARY KEY (order_id, sku)
);

-- Any question, answered with a join
SELECT u.name, o.id, sum(i.qty)
FROM users u
JOIN orders o      ON o.user_id = u.id
JOIN order_items i ON i.order_id = o.id
WHERE o.created_at > now() - interval '7 days'
GROUP BY u.name, o.id;
`})}),`
`,t.jsxs(n.p,{children:[`The schema, the `,t.jsx(n.code,{children:`REFERENCES`}),` foreign keys and the `,t.jsx(n.code,{children:`CHECK`}),` constraints are enforced by the database itself. Bad data is rejected before it lands.`]}),`
`,t.jsx(n.h2,{id:`nosql-families`,children:`NoSQL families`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Family`}),t.jsx(n.th,{children:`Data model`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Great at`}),t.jsx(n.th,{children:`Weak at`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Key-value`}),t.jsx(n.td,{children:`Opaque value looked up by key`}),t.jsx(n.td,{children:`Redis, Valkey, DynamoDB, etcd`}),t.jsx(n.td,{children:`Very fast get/put by key, sessions, caches, counters`}),t.jsx(n.td,{children:`Queries by anything other than the key`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Document`}),t.jsx(n.td,{children:`JSON-like documents, nested fields`}),t.jsx(n.td,{children:`MongoDB, Couchbase, Firestore`}),t.jsx(n.td,{children:`Objects that are read whole, evolving fields`}),t.jsx(n.td,{children:`Many-to-many relations, cross-document joins`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wide-column`}),t.jsx(n.td,{children:`Partition key plus sorted clustering columns`}),t.jsx(n.td,{children:`Cassandra, ScyllaDB, HBase, Bigtable`}),t.jsx(n.td,{children:`Huge write volume, time-ordered data per key`}),t.jsx(n.td,{children:`Ad hoc queries, joins, aggregations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Graph`}),t.jsx(n.td,{children:`Nodes and edges with properties`}),t.jsx(n.td,{children:`Neo4j, Amazon Neptune`}),t.jsx(n.td,{children:`Multi-hop relationship queries (friends of friends, fraud rings)`}),t.jsx(n.td,{children:`Bulk scans and simple tabular workloads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time-series`}),t.jsx(n.td,{children:`Timestamped points, tags, retention`}),t.jsx(n.td,{children:`InfluxDB, Prometheus, TimescaleDB (on Postgres)`}),t.jsx(n.td,{children:`Metrics, IoT, downsampling and rollups`}),t.jsx(n.td,{children:`General transactional data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Search`}),t.jsx(n.td,{children:`Inverted index over text`}),t.jsx(n.td,{children:`Elasticsearch, OpenSearch, Solr`}),t.jsx(n.td,{children:`Full-text relevance, facets, typo tolerance`}),t.jsx(n.td,{children:`Being the source of truth, transactions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vector`}),t.jsx(n.td,{children:`High-dimensional embeddings, ANN index`}),t.jsx(n.td,{children:`Pinecone, Milvus, Qdrant, Weaviate, pgvector`}),t.jsx(n.td,{children:`Semantic similarity, RAG retrieval`}),t.jsx(n.td,{children:`Exact filters and joins (needs hybrid queries)`})]})]})]}),`
`,t.jsx(n.p,{children:`The same order, modelled two ways:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`// Document (MongoDB): embed what is read together
{
  _id: 9001,
  user: { id: 42, name: "Asha" },          // copied, not joined
  status: "paid",
  items: [ { sku: "SKU-7", qty: 2, price: 499 } ]
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Wide-column (Cassandra CQL): one table per query
CREATE TABLE orders_by_user (
  user_id    bigint,
  created_at timestamp,
  order_id   bigint,
  status     text,
  PRIMARY KEY ((user_id), created_at)
) WITH CLUSTERING ORDER BY (created_at DESC);
`})}),`
`,t.jsx(n.h2,{id:`schema-on-write-vs-schema-on-read`,children:`Schema-on-write vs schema-on-read`}),`
`,t.jsx(i,{items:[{title:`Schema-on-write`,tagline:`The database enforces structure`,points:["`CREATE TABLE` defines columns and types up front",`Invalid rows are rejected at insert time`,"Changing structure needs a migration (`ALTER TABLE`)",`Typical of SQL databases`]},{title:`Schema-on-read`,tagline:`The reader interprets structure`,points:[`Documents can have different fields`,`New fields ship without a migration`,`Every reader must handle old and new shapes`,`Typical of document stores and data lakes`]}]}),`
`,t.jsxs(n.p,{children:[`"Schemaless" never really means no schema; it means the schema lives in `,t.jsx(n.strong,{children:`application code`}),` instead of the database. Many teams add one back with MongoDB JSON Schema validation or typed models.`]}),`
`,t.jsx(n.h2,{id:`joins-vs-denormalization`,children:`Joins vs denormalization`}),`
`,t.jsxs(n.p,{children:[`Relational design starts from the `,t.jsx(n.strong,{children:`data`}),` and normalises it. NoSQL design starts from the `,t.jsx(n.strong,{children:`access patterns`}),` and stores data the way it will be read, duplicating it where needed.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Same data: joined at read time vs pre-joined at write time
flowchart LR
  subgraph N ["Normalised (SQL)"]
    U["users"] --- O["orders"]
    O --- I["order_items"]
    I --- P["products"]
  end
  subgraph D ["Denormalised (NoSQL)"]
    DOC["order document: user name, items, product names, prices"]
  end
  N -->|"read = join 4 tables"| R1(["Order page"])
  D -->|"read = 1 key lookup"| R1
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Join at read time`}),` (SQL): flexible and no duplicates, but each read does more work, and joins across shards are expensive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Denormalise at write time`}),` (NoSQL): reads are one lookup, but a changed product name must be updated in every copy, or you accept that old orders keep the old name (often the right business answer anyway).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`transactions-and-consistency`,children:`Transactions and consistency`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Database`}),t.jsx(n.th,{children:`Atomic unit`}),t.jsx(n.th,{children:`Multi-row / multi-item transactions`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PostgreSQL, MySQL`}),t.jsx(n.td,{children:`Any set of statements`}),t.jsx(n.td,{children:`Full ACID with isolation levels up to serializable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MongoDB`}),t.jsx(n.td,{children:`One document is always atomic`}),t.jsx(n.td,{children:`Multi-document ACID on replica sets (4.0) and sharded clusters (4.2)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DynamoDB`}),t.jsx(n.td,{children:`One item`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`TransactWriteItems`}),` / `,t.jsx(n.code,{children:`TransactGetItems`}),`, up to 100 items, within one region`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cassandra`}),t.jsx(n.td,{children:`One partition write`}),t.jsxs(n.td,{children:[`Lightweight transactions (`,t.jsx(n.code,{children:`IF`}),` conditions, Paxos) on a single partition`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis`}),t.jsx(n.td,{children:`One command`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`MULTI`}),`/`,t.jsx(n.code,{children:`EXEC`}),` and Lua scripts run atomically, with no rollback`]})]})]})]}),`
`,t.jsxs(n.p,{children:[`Many NoSQL systems default to `,t.jsx(n.strong,{children:`eventual or tunable consistency`}),` (BASE: basically available, soft state, eventually consistent). DynamoDB reads are eventually consistent unless you ask for `,t.jsx(n.code,{children:`ConsistentRead`}),`; Cassandra lets you choose `,t.jsx(n.code,{children:`ONE`}),`, `,t.jsx(n.code,{children:`QUORUM`}),` or `,t.jsx(n.code,{children:`ALL`}),` per query.`]}),`
`,t.jsx(n.h2,{id:`how-it-works-the-same-order-in-two-databases`,children:`How it works: the same order in two databases`}),`
`,t.jsx(n.p,{children:`Placing an order must decrement stock and create the order together, or not at all. In PostgreSQL that is a normal transaction across three tables.`}),`
`,t.jsx(c,{title:`Place order in PostgreSQL: one transaction, three tables`,height:280,nodes:[{id:`client`,label:`Mobile app`,sub:`checkout`,x:10,y:50,kind:`client`},{id:`api`,label:`Order service`,sub:`Go · pgx`,x:42,y:50,kind:`service`},{id:`pg`,label:`PostgreSQL`,sub:`primary`,x:84,y:50,kind:`db`}],steps:[{from:`client`,to:`api`,label:`POST /orders`,detail:`The user buys two units of SKU-7.`},{from:`api`,to:`pg`,label:`BEGIN`,detail:`The service opens a transaction. Everything until COMMIT is all or nothing.`},{from:`api`,to:`pg`,label:`UPDATE inventory SET stock=stock-2 ...`,detail:`The full statement adds WHERE sku = SKU-7 AND stock >= 2. The row is now locked against other buyers until this transaction ends.`},{from:`pg`,to:`api`,label:`UPDATE 1`,tone:`ok`,detail:`One row changed, so there was enough stock. UPDATE 0 would mean sold out, and the service would ROLLBACK.`},{from:`api`,to:`pg`,label:`INSERT INTO orders ... RETURNING id`,detail:`The order row is created with user_id = 42, and the database returns the new id 9001.`},{from:`api`,to:`pg`,label:`INSERT INTO order_items (9001, SKU-7, 2)`,detail:`The foreign key to orders is checked inside the same transaction.`},{from:`api`,to:`pg`,label:`COMMIT`,detail:`The commit record is written to the WAL and flushed. Other sessions now see the order and the lower stock at the same moment.`},{from:`pg`,to:`api`,label:`COMMIT ok`,tone:`ok`,detail:`If the service crashed before this point, Postgres would roll everything back automatically.`},{from:`api`,to:`client`,label:`201 Created`,tone:`ok`,detail:`Later, any new report (orders by city, by hour) is just another SQL query with joins.`}]}),`
`,t.jsxs(n.p,{children:[`In DynamoDB with `,t.jsx(n.strong,{children:`single-table design`}),`, every entity lives in one table with generic `,t.jsx(n.code,{children:`PK`}),` and `,t.jsx(n.code,{children:`SK`}),` keys chosen for the access patterns, and the cross-item guarantee comes from `,t.jsx(n.code,{children:`TransactWriteItems`}),`.`]}),`
`,t.jsx(c,{title:`Place order in DynamoDB: single table, TransactWriteItems`,height:280,nodes:[{id:`client`,label:`Mobile app`,sub:`checkout`,x:10,y:50,kind:`client`},{id:`api`,label:`Order service`,sub:`AWS SDK`,x:42,y:50,kind:`service`},{id:`ddb`,label:`DynamoDB`,sub:`table: shop`,x:84,y:50,kind:`db`}],steps:[{from:`client`,to:`api`,label:`POST /orders`,detail:`Same purchase: two units of SKU-7 for user 42.`},{from:`api`,to:`api`,label:`build 3 items for table shop`,detail:`Order: PK USER#42, SK ORDER#9001. Line item: PK ORDER#9001, SK ITEM#SKU-7. Stock: PK PRODUCT#SKU-7, SK STOCK. Keys are designed so each later read is one Query.`},{from:`api`,to:`ddb`,label:`TransactWriteItems (3 actions)`,detail:`An Update on the stock item with ConditionExpression stock >= 2, plus two Puts with attribute_not_exists(PK). A ClientRequestToken makes retries idempotent.`},{from:`ddb`,to:`ddb`,label:`check conditions, commit all`,detail:`DynamoDB coordinates the items, which may live on different partitions. Either all three writes apply or none do. Transactional writes cost twice the normal write capacity.`},{from:`ddb`,to:`api`,label:`200 OK`,tone:`ok`,detail:`Had stock been below 2, the call would fail with TransactionCanceledException and reason ConditionalCheckFailed.`},{from:`api`,to:`client`,label:`201 Created`,tone:`ok`,detail:`The write path is done, with no joins and no single primary to outgrow.`},{from:`client`,to:`api`,label:`GET /users/42/orders`,detail:`Order history is a planned access pattern, so it was built into the keys.`},{from:`api`,to:`ddb`,label:`Query PK=USER#42, SK begins_with ORDER#`,detail:`One Query reads a contiguous, sorted range in a single partition. A question nobody planned for, like orders by city, would need a new GSI or a full Scan.`},{from:`ddb`,to:`api`,label:`Items: [ORDER#9001, ...]`,tone:`ok`,detail:`Single-digit millisecond reads at any scale, in exchange for designing access patterns up front.`}]}),`
`,t.jsx(n.h2,{id:`scaling`,children:`Scaling`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical scaling paths
flowchart LR
  subgraph S ["Relational"]
    direction TB
    S1["Bigger machine"] --> S2["Read replicas"] --> S3["Partition tables"] --> S4["Shard: Vitess, Citus or app-level"]
  end
  subgraph Q ["NoSQL (DynamoDB, Cassandra)"]
    direction TB
    Q1["Choose partition key"] --> Q2["Add nodes or capacity"] --> Q3["Data rebalances automatically"]
  end
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`A single modern PostgreSQL or MySQL primary handles a lot: terabytes of data and tens of thousands of transactions per second with good indexing. Most products never outgrow it.`}),`
`,t.jsxs(n.li,{children:[`Relational databases scale `,t.jsx(n.strong,{children:`reads`}),` easily (replicas) but `,t.jsx(n.strong,{children:`writes`}),` need sharding, which breaks cross-shard joins and transactions unless you use a distributed SQL engine.`]}),`
`,t.jsxs(n.li,{children:[`Partitioned NoSQL stores scale writes nearly linearly, `,t.jsx(n.strong,{children:`as long as the partition key spreads load evenly`}),`. A hot key still melts one partition.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`choosing-a-decision-flow`,children:`Choosing: a decision flow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A practical default-first decision path
flowchart TD
  A["New service needs a database"] --> B{"Need multi-row transactions, joins or ad hoc queries?"}
  B -->|Yes| C{"Fits on one primary plus replicas?"}
  C -->|Yes| PG["Relational: PostgreSQL or MySQL"]
  C -->|No| DS["Distributed SQL or sharded SQL"]
  B -->|No| D{"Main shape of the workload?"}
  D -->|"Get/put by key at huge scale"| KV["Key-value: DynamoDB, Redis"]
  D -->|"Self-contained objects, changing fields"| DOC["Document: MongoDB"]
  D -->|"Massive append writes per key"| WC["Wide-column: Cassandra, ScyllaDB"]
  D -->|"Deep relationship traversal"| GR["Graph: Neo4j"]
  D -->|"Text relevance or similarity"| SE["Search or vector index next to a primary DB"]
`})}),`
`,t.jsx(n.h2,{id:`newsql-and-distributed-sql`,children:`NewSQL and distributed SQL`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Distributed SQL`}),` databases keep SQL, schemas and ACID transactions, but split data into ranges replicated with consensus (Raft or Paxos) across many nodes.`]}),`
`,t.jsx(i,{items:[{title:`Classic SQL`,tagline:`One primary, replicas`,points:[`Simplest to run and reason about`,`Writes limited to one node`,`PostgreSQL, MySQL, Aurora`]},{title:`Distributed SQL`,tagline:`SQL over a sharded, replicated store`,points:[`Automatic sharding and rebalancing`,`Serializable transactions across shards`,`Higher write latency (consensus round trips)`,`Spanner, CockroachDB, YugabyteDB, TiDB, Aurora DSQL`]},{title:`NoSQL`,tagline:`Access-pattern-first, partitioned`,points:[`Predictable latency at huge scale`,`Limited joins and transactions`,`DynamoDB, Cassandra, MongoDB`]}]}),`
`,t.jsx(n.p,{children:`Google Spanner uses TrueTime (GPS and atomic clocks) to order transactions globally; CockroachDB and YugabyteDB use hybrid logical clocks instead.`}),`
`,t.jsx(n.h2,{id:`polyglot-persistence`,children:`Polyglot persistence`}),`
`,t.jsxs(n.p,{children:[`Large systems rarely use one database. Each workload gets the store that fits it, and `,t.jsx(n.strong,{children:`change data capture`}),` keeps the derived stores in sync with the source of truth.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One source of truth, several purpose-built views
flowchart LR
  API["Services"] -->|"orders, payments"| PG[("PostgreSQL")]
  API -->|"sessions, carts"| RD[("Redis")]
  API -->|"product images"| S3[("S3")]
  PG -->|"CDC (Debezium)"| K[["Kafka"]]
  K --> ES[("Elasticsearch: product search")]
  K --> WH[("Warehouse: analytics")]
  K --> VEC[("Vector index: recommendations")]
`})}),`
`,t.jsx(n.p,{children:`The cost is operational: more systems to run, monitor, secure and keep consistent. Add a store only when the primary database genuinely cannot serve the workload.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(n.h3,{id:`relational`,children:`Relational`}),`
`,t.jsx(o,{pros:[`ACID transactions across any rows and tables`,`Flexible ad hoc queries and joins for questions you did not plan for`,`Constraints and foreign keys keep data clean`,`Mature tooling, SQL skills are everywhere`],cons:[`Horizontal write scaling needs sharding or a distributed SQL engine`,`Schema migrations on huge tables need care`,`Object-to-table mapping can be awkward for nested data`]}),`
`,t.jsx(n.h3,{id:`nosql`,children:`NoSQL`}),`
`,t.jsx(o,{pros:[`Built-in partitioning: scale out writes and storage by adding nodes`,`Predictable low latency for known access patterns`,`Flexible or nested data models that match the application objects`,`Specialised models (graph, search, vector, time-series) do one job very well`],cons:[`Access patterns must be designed up front; new queries can mean new tables or indexes`,`Duplicated data must be kept in sync by the application`,`Weaker or narrower transactions and consistency by default`,`Each product has its own query language and operational model`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start with PostgreSQL or MySQL`}),` unless you can name the requirement it cannot meet.`]}),`
`,t.jsxs(n.li,{children:[`For NoSQL, `,t.jsx(n.strong,{children:`write down every access pattern first`}),`, then design keys and indexes from them.`]}),`
`,t.jsxs(n.li,{children:[`Choose a `,t.jsx(n.strong,{children:`partition key with high cardinality and even traffic`}),` (user ID, order ID), never a status or a date alone.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`one source of truth`}),` and derive search, cache and analytics copies from it via CDC rather than dual writes.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.code,{children:`jsonb`}),` in Postgres for genuinely flexible attributes before adding a separate document store.`]}),`
`,t.jsxs(n.li,{children:[`Treat "schemaless" data as versioned: add a `,t.jsx(n.code,{children:`schemaVersion`}),` field and handle old shapes on read.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Discord`}),` moved message storage from MongoDB to Cassandra, then to ScyllaDB, as it grew to trillions of messages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),` retail runs heavily on DynamoDB; during Prime Day peaks DynamoDB serves over 100 million requests per second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notion`}),` and `,t.jsx(n.strong,{children:`Figma`}),` stayed on PostgreSQL and sharded it horizontally rather than switching models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instagram`}),` keeps core data in sharded PostgreSQL and uses Cassandra for high-volume feeds and inbox data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn`}),` built graph services for its connection graph alongside relational and key-value stores.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Postgres keeps absorbing workloads`}),`: pgvector for embeddings, `,t.jsx(n.code,{children:`jsonb`}),` for documents, and PostgreSQL 18 (September 2025) added asynchronous I/O and a built-in `,t.jsx(n.code,{children:`uuidv7()`}),` function. Databricks bought Neon and Snowflake bought Crunchy Data in 2025 to offer managed Postgres.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serverless distributed SQL`}),`: Amazon Aurora DSQL was announced at re:Invent 2024 and became generally available in 2025, with active-active multi-region writes and PostgreSQL compatibility.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB global tables`}),` gained a multi-region strong consistency option, announced in late 2024 and generally available in 2025.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis license changes`}),` led to the Linux Foundation fork `,t.jsx(n.strong,{children:`Valkey`}),` in 2024; Redis 8 (2025) added an AGPL open-source option again.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector search everywhere`}),`: MongoDB Atlas, Elasticsearch, OpenSearch, Redis and Postgres all ship vector indexes, so a separate vector database is no longer the automatic choice.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A relational database is a `,t.jsx(n.strong,{children:`well-run library catalogue`}),`: every book has one card, cross-references point between cards, and a librarian can answer any question by combining them, though it takes a moment. A NoSQL store is a set of `,t.jsx(n.strong,{children:`pre-packed lunch boxes`}),`: each box holds exactly what one person needs, so handing it out is instant, but if the menu changes you must repack every box, and asking "which boxes contain cheese?" means opening all of them.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`When would you choose NoSQL over SQL?`,children:[t.jsx(n.p,{children:`When a concrete requirement favours it:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale beyond one primary`}),` for writes or storage, with simple key-based access (DynamoDB, Cassandra).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flexible, nested, fast-changing data`}),` read as whole objects (MongoDB).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A specialised query shape`}),`: deep graph traversals (Neo4j), full-text relevance (Elasticsearch), similarity search (vector DB), high-rate metrics (time-series DB).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Predictable single-digit millisecond latency`}),` at any scale for known access patterns.`]}),`
`]}),t.jsx(n.p,{children:`If the workload needs ad hoc queries, joins and multi-row transactions and fits on one primary plus replicas, a relational database is the safer default.`})]}),`
`,t.jsxs(s,{q:`What does single-table design in DynamoDB mean and why do people use it?`,children:[t.jsxs(n.p,{children:[`All entity types (users, orders, line items) share one table with generic keys like `,t.jsx(n.code,{children:`PK`}),` and `,t.jsx(n.code,{children:`SK`}),`. Keys are chosen so that each access pattern is one `,t.jsx(n.code,{children:`Query`}),` over one partition: for example `,t.jsx(n.code,{children:`PK = USER#42`}),` with `,t.jsx(n.code,{children:`SK`}),` values `,t.jsx(n.code,{children:`PROFILE`}),`, `,t.jsx(n.code,{children:`ORDER#9001`}),`, `,t.jsx(n.code,{children:`ORDER#9002`}),` returns a user and their orders in one call, sorted.`]}),t.jsxs(n.p,{children:[`It replaces joins with `,t.jsx(n.strong,{children:`pre-joined item collections`}),`, reduces round trips and keeps latency flat at scale. The downside: it is hard to read, hard to change when new access patterns appear, and needs GSIs for alternative lookups.`]})]}),`
`,t.jsxs(s,{q:`Can NoSQL databases do transactions?`,children:[t.jsxs(n.p,{children:[`Many can, with limits. MongoDB supports multi-document ACID transactions (replica sets since 4.0, sharded clusters since 4.2). DynamoDB has `,t.jsx(n.code,{children:`TransactWriteItems`}),` and `,t.jsx(n.code,{children:`TransactGetItems`}),` for up to 100 items in one region. Cassandra offers lightweight transactions on a single partition using Paxos. Redis has `,t.jsx(n.code,{children:`MULTI`}),`/`,t.jsx(n.code,{children:`EXEC`}),` and Lua scripts.`]}),t.jsx(n.p,{children:`They are usually more expensive than normal operations (DynamoDB charges double capacity) and narrower than a relational database, so the data model should keep most writes inside one item or partition.`})]}),`
`,t.jsxs(s,{q:`What are the trade-offs of denormalization?`,children:[t.jsx(n.p,{children:`Pros: reads become a single lookup with no joins, which is fast and works well across partitions.`}),t.jsx(n.p,{children:`Cons: the same fact lives in several places, so updates must touch every copy (often asynchronously through events or streams), storage grows, and copies can drift. It works best for data that rarely changes after it is written, or where an old copy is acceptable, like the product name on a past order.`})]}),`
`,t.jsxs(s,{q:`How do you scale a relational database when writes outgrow one machine?`,children:[t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`First tune: indexes, query fixes, connection pooling, bigger hardware.`}),`
`,t.jsxs(n.li,{children:[`Move read traffic to `,t.jsx(n.strong,{children:`replicas`}),` and cache hot reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition`}),` large tables to keep indexes and maintenance manageable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Functional partitioning`}),` (federation): split unrelated domains into separate databases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard`}),` by a key such as tenant or user ID, with Vitess (MySQL) or Citus (Postgres), or move to `,t.jsx(n.strong,{children:`distributed SQL`}),` (CockroachDB, Spanner, YugabyteDB, Aurora DSQL).`]}),`
`]}),t.jsx(n.p,{children:`Each step adds complexity, so do them in this order.`})]}),`
`,t.jsxs(s,{q:`What is NewSQL or distributed SQL and how is it different from NoSQL?`,children:[t.jsx(n.p,{children:`Distributed SQL keeps the relational model, SQL and ACID transactions, but stores data as ranges replicated with consensus across many nodes, so it scales out automatically. NoSQL usually gives up joins or general transactions to get scale.`}),t.jsx(n.p,{children:`The price of distributed SQL is higher write latency (each commit needs a consensus round trip, more across regions) and more complex operations or higher cost. Examples: Google Spanner, CockroachDB, YugabyteDB, TiDB, Amazon Aurora DSQL.`})]}),`
`,t.jsxs(s,{q:`What is polyglot persistence and what are its risks?`,children:[t.jsx(n.p,{children:`Using different databases for different workloads in one system: Postgres for orders, Redis for sessions, Elasticsearch for search, S3 for files, a warehouse for analytics.`}),t.jsxs(n.p,{children:[`Risks: more systems to operate and secure, more skills needed, and keeping copies consistent. Mitigate with one clear source of truth per piece of data and `,t.jsx(n.strong,{children:`CDC`}),` (Debezium plus Kafka) to update derived stores, instead of the application writing to several databases at once.`]})]}),`
`,t.jsxs(s,{q:`Is MongoDB schemaless? What does schema-on-read mean in practice?`,children:[t.jsx(n.p,{children:`Not really. MongoDB does not force a schema, so the schema moves into the application. Every reader must handle documents written by older code, which is schema-on-read.`}),t.jsx(n.p,{children:`In practice teams add structure back: JSON Schema validators on collections, typed models in code, and a version field on documents with migration-on-read or background backfills.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`SQL vs NoSQL is a choice of `,t.jsx(n.strong,{children:`data model and trade-offs`}),`, not old versus new. Relational gives you joins, constraints and transactions; NoSQL gives you access-pattern-driven speed and easy horizontal scale. In interviews, start from the access patterns and consistency needs, default to a relational database, and justify each specialised store you add.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};