import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Database Federation`,summary:`Split one big database into several smaller ones by business domain, so each can scale, fail and change on its own.`,level:`Intermediate`,tags:[`functional partitioning`,`postgres_fdw`,`Trino`,`Presto`,`microservices`,`database per service`,`saga`,`data ownership`],order:8};function r(e){let n={code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Federation`}),` (functional partitioning) splits a database `,t.jsx(n.strong,{children:`by domain`}),`: users in one database, products in another, orders in a third. Each database is smaller, takes less write traffic and can be tuned separately. The price is that joins and transactions no longer work across domains, so the application (or a federated query engine) has to stitch data together.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Database federation`}),` means dividing data across multiple independent databases according to `,t.jsx(n.strong,{children:`function or business domain`}),` rather than keeping everything in one monolithic database. Each database owns a coherent set of tables, for example:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Users DB`}),`: accounts, profiles, addresses, auth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Products DB`}),`: catalogue, prices, categories.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Orders DB`}),`: orders, order items, payments references.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The term is also used for the `,t.jsx(n.strong,{children:`query side`}),`: a `,t.jsx(n.em,{children:`federated query engine`}),` (Trino, Presto, PostgreSQL foreign data wrappers) lets one SQL statement read from several separate databases as if they were one.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One monolith split by domain into three databases
flowchart LR
  subgraph Before ["Before: one database"]
    M[("app_db: users, products, orders, reviews")]
  end
  subgraph After ["After: federated by domain"]
    U[("users_db")]
    P[("products_db")]
    O[("orders_db")]
  end
  Before ==>|"split by function"| After
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Less load per database`}),`: write traffic and connections are divided across several primaries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smaller working sets`}),`: each database's hot data fits in memory more easily, so cache hit rates rise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Independent scaling and tuning`}),`: the product catalogue can have many read replicas while the orders DB gets fast storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault isolation`}),`: a runaway reporting query on the reviews DB does not slow checkout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Team ownership`}),`: each team owns its schema and can migrate it without coordinating with everyone.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`federation-vs-sharding-vs-partitioning`,children:`Federation vs sharding vs partitioning`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Federation (functional partitioning)`}),t.jsx(n.th,{children:`Sharding (horizontal)`}),t.jsx(n.th,{children:`Table partitioning`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Split by`}),t.jsx(n.td,{children:`Domain or feature: users, orders, products`}),t.jsx(n.td,{children:`Rows of the same table, by a shard key`}),t.jsx(n.td,{children:`Rows of a table, inside one database`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Each piece holds`}),t.jsx(n.td,{children:`Different tables`}),t.jsx(n.td,{children:`Same tables, different rows`}),t.jsx(n.td,{children:`Same table, different ranges`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Across machines`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No (one server)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cross-piece joins`}),t.jsx(n.td,{children:`Across domains, done in the app or a query engine`}),t.jsx(n.td,{children:`Across shards, scatter-gather`}),t.jsx(n.td,{children:`Handled by the database`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scales a single huge table`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Helps maintenance, not capacity`})]})]})]}),`
`,t.jsx(n.p,{children:`Federation and sharding combine well: first split by domain, then shard the one domain that keeps growing (usually orders or events).`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Federate first, then shard the domain that outgrows one machine
flowchart TB
  APP["Application"] --> U[("users_db")]
  APP --> P[("products_db")]
  APP --> OR{{"orders router"}}
  OR --> O1[("orders shard 1")]
  OR --> O2[("orders shard 2")]
  OR --> O3[("orders shard 3")]
`})}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`routing-in-the-application`,children:`Routing in the application`}),`
`,t.jsx(n.p,{children:`The application keeps one connection pool per database and sends each query to the database that owns the data. In a monolith this is often a small repository layer; in microservices each service simply connects only to its own database.`}),`
`,t.jsx(n.h3,{id:`joins-at-the-application-layer`,children:`Joins at the application layer`}),`
`,t.jsx(n.p,{children:`A query like "order with customer name and product names" used to be one SQL join. After federation it becomes several queries and an in-memory merge.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant A as Order API
  participant O as orders_db
  participant U as users_db
  participant P as products_db
  A->>O: SELECT order and its items
  O-->>A: user_id 42, product_ids 7 and 19
  par in parallel
    A->>U: SELECT name FROM users WHERE id = 42
    A->>P: SELECT name, price FROM products WHERE id IN (7, 19)
  end
  U-->>A: Asha
  P-->>A: 2 products
  Note over A: merge rows in memory by id
`})}),`
`,t.jsx(n.p,{children:`Tips for app-level joins:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch`}),` lookups (`,t.jsx(n.code,{children:`WHERE id IN (...)`}),`) instead of one query per row, to avoid the N+1 problem.`]}),`
`,t.jsxs(n.li,{children:[`Run independent lookups `,t.jsx(n.strong,{children:`in parallel`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` slow-changing reference data (product names, user display names).`]}),`
`,t.jsx(n.li,{children:`Copy small, stable fields at write time (store the product name and price on the order item) so the hot path needs fewer lookups.`}),`
`]}),`
`,t.jsx(c,{title:`Order page assembled from three federated databases`,height:360,nodes:[{id:`browser`,label:`Browser`,sub:`order page`,x:9,y:50,kind:`client`},{id:`api`,label:`Order API`,sub:`3 connection pools`,x:38,y:50,kind:`service`},{id:`users`,label:`users_db`,sub:`PostgreSQL`,x:82,y:16,kind:`db`},{id:`orders`,label:`orders_db`,sub:`PostgreSQL`,x:82,y:50,kind:`db`},{id:`products`,label:`products_db`,sub:`MySQL`,x:82,y:84,kind:`db`}],steps:[{from:`browser`,to:`api`,label:`GET /orders/9001`,detail:`The user opens an order. The page needs order status, the customer name and product details.`},{from:`api`,to:`orders`,label:`SELECT ... FROM orders, order_items`,detail:`The orders database owns orders and their line items, so this join still happens inside one database.`},{from:`orders`,to:`api`,label:`user_id=42, skus [7, 19]`,detail:`The order holds only IDs that point into other domains. There are no foreign keys across databases.`},{from:`api`,to:`users`,label:`SELECT name FROM users WHERE id=42`,detail:`The API now fans out. This lookup and the next one run in parallel, so the page waits for the slower of the two.`},{from:`api`,to:`products`,label:`SELECT ... WHERE id IN (7, 19)`,detail:`One batched query for all products on the order, not one query per item.`},{from:`users`,to:`api`,label:`Asha`,tone:`ok`,detail:`The users database answers. A cached display name would skip this hop entirely.`},{from:`products`,to:`api`,label:`2 rows`,tone:`ok`,detail:`If one product had been deleted, the API must still render the order, using the name copied onto the order item.`},{from:`api`,to:`api`,label:`merge by id (app-level join)`,detail:`The API joins the three result sets in memory with a map keyed by ID. This is the work the database used to do in one SQL join.`},{from:`api`,to:`browser`,label:`200 OK order JSON`,tone:`ok`,detail:`Three databases, one response. Each database stayed small and was queried only on its own primary key.`}]}),`
`,t.jsx(n.h3,{id:`federated-queries-in-sql`,children:`Federated queries in SQL`}),`
`,t.jsx(n.p,{children:`For reporting and ad hoc analysis you may not want to write merge code. Two common tools:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- PostgreSQL foreign data wrapper: expose users_db tables inside orders_db
CREATE EXTENSION postgres_fdw;

CREATE SERVER users_srv FOREIGN DATA WRAPPER postgres_fdw
  OPTIONS (host 'users-db.internal', dbname 'users_db');

CREATE USER MAPPING FOR app_reporting SERVER users_srv
  OPTIONS (user 'reporting_ro', password '...');

IMPORT FOREIGN SCHEMA public LIMIT TO (users)
  FROM SERVER users_srv INTO remote_users;

-- Looks like a local join; filters are pushed down to the remote server where possible
SELECT o.id, u.name
FROM orders o
JOIN remote_users.users u ON u.id = o.user_id
WHERE o.created_at > now() - interval '1 day';
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Trino: one query across catalogs backed by different systems
SELECT u.country, count(*) AS orders, sum(o.total) AS revenue
FROM postgresql_orders.public.orders o
JOIN mysql_users.app.users u ON u.id = o.user_id
WHERE o.created_at >= DATE '2026-12-01'
GROUP BY u.country;
`})}),`
`,t.jsxs(n.p,{children:[`Federated engines are excellent for `,t.jsx(n.strong,{children:`analytics and exploration`}),`, but every query pulls data over the network and depends on every source being up. Do not put them in the hot path of user requests.`]}),`
`,t.jsx(n.h2,{id:`consistency-across-federated-databases`,children:`Consistency across federated databases`}),`
`,t.jsxs(n.p,{children:[`Each database still gives you ACID `,t.jsx(n.strong,{children:`inside`}),` itself. Across databases, a single transaction is gone:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed transactions (2PC / XA)`}),` exist but are slow, block on coordinator failure and are poorly supported in many managed services. Most teams avoid them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sagas`}),`: break the business operation into local transactions, each with a compensating action (reserve stock, then charge, and release stock if the charge fails).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional outbox`}),`: write the business change and an event row in the same local transaction, then publish the event (via CDC or a poller) so other domains update themselves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Accept eventual consistency`}),` for read-side copies, like a customer name duplicated into the orders database.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Outbox: local commit first, then events update other domains
flowchart LR
  API["Order service"] -->|"one local transaction"| ODB[("orders_db: orders + outbox")]
  ODB -->|"CDC reads outbox"| K[["Kafka: order-events"]]
  K --> INV["Inventory service"] --> PDB[("products_db")]
  K --> NOTIF["Notification service"]
`})}),`
`,t.jsx(n.h2,{id:`data-ownership-in-microservices`,children:`Data ownership in microservices`}),`
`,t.jsxs(n.p,{children:[`Federation is the storage side of `,t.jsx(n.strong,{children:`database per service`}),`: each service is the only writer, and ideally the only reader, of its database. Others get the data through the service API or through events.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never share tables between services`}),`. Shared tables couple deploys and schemas, recreating the monolith.`]}),`
`,t.jsxs(n.li,{children:[`A service that needs another domain's data either `,t.jsx(n.strong,{children:`calls the owner`}),` (fresh, but adds a runtime dependency) or `,t.jsx(n.strong,{children:`keeps a local read copy`}),` fed by events (fast and resilient, but eventually consistent).`]}),`
`,t.jsxs(n.li,{children:[`Draw boundaries along `,t.jsx(n.strong,{children:`business capabilities`}),` that rarely need to change together. If two domains need joins on every request, they probably belong together.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Spreads write load and connections across several primaries`,`Smaller databases: better cache hit rate, faster backups and migrations`,`Each domain can pick its own engine, hardware and replica count`,`Fault isolation between domains, and clear team ownership`],cons:[`No SQL joins or foreign keys across domains; merge logic moves into the app`,`No single ACID transaction across domains; need sagas or outbox events`,`More databases to operate, monitor, back up and secure`,`Does not help when one domain (or one table) alone outgrows a machine`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Split along `,t.jsx(n.strong,{children:`domain boundaries with few cross-domain joins`}),`; check real query logs before deciding.`]}),`
`,t.jsxs(n.li,{children:[`Make `,t.jsx(n.strong,{children:`one database the owner`}),` of each entity; others store only IDs or cached copies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch and parallelise`}),` cross-database lookups, and cache stable reference data.`]}),`
`,t.jsxs(n.li,{children:[`Use the `,t.jsx(n.strong,{children:`outbox pattern`}),` or CDC rather than dual writes to propagate changes.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`analytics joins`}),` in a warehouse or a Trino layer, not in production request paths.`]}),`
`,t.jsxs(n.li,{children:[`Plan the next step: when one domain keeps growing, `,t.jsx(n.strong,{children:`shard that domain`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microservice platforms`}),` (Amazon, Netflix, Uber) give each service its own datastore, which is federation at organisational scale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monolith break-ups`}),` typically start by moving the noisiest domain (sessions, notifications, audit logs) into its own database.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Analytics teams`}),` use Trino (Starburst) or Presto (Meta, where it was created) to query Postgres, MySQL, Kafka and data lakes in one SQL statement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL shops`}),` use `,t.jsx(n.code,{children:`postgres_fdw`}),` to let a reporting database read selected tables from production databases.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lakehouse federation`}),`: open table formats, mainly `,t.jsx(n.strong,{children:`Apache Iceberg`}),`, became the common layer that Trino, Spark, Snowflake, Databricks and DuckDB all read. Databricks acquired Tabular (the Iceberg founders) in 2024, and AWS launched S3 Tables, managed Iceberg tables on S3, at re:Invent 2024.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-ETL integrations`}),`: cloud providers now replicate operational databases (Aurora, RDS, DynamoDB) into warehouses automatically, reducing the need for live federated queries in analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DuckDB as a small federation engine`}),`: its extensions can attach PostgreSQL, MySQL and SQLite databases and query them alongside Parquet files on a laptop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GraphQL federation`}),` (Apollo Federation, and the GraphQL Foundation composite schema work) is the API-layer version of the same idea: one graph stitched from many services, each owning its own data.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Federation`,tagline:`Split by domain`,points:[`users_db, products_db, orders_db`,`Different tables per database`,`App-level joins across domains`]},{title:`Sharding`,tagline:`Split by row`,points:[`orders split by user_id across N databases`,`Same schema on every shard`,`Scatter-gather for queries without the key`]},{title:`Federated query engine`,tagline:`Join at read time`,points:[`Trino, Presto, postgres_fdw`,`One SQL statement over many sources`,`Best for analytics, not hot paths`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A big company moves from `,t.jsx(n.strong,{children:`one giant filing cabinet`}),` to `,t.jsx(n.strong,{children:`separate department cabinets`}),`: HR keeps employee files, Sales keeps customer files, Warehouse keeps stock files. Each department works faster and nobody blocks anyone else. But a report that needs all three now means walking to three cabinets and putting the pages together yourself, and if you change an employee's name, Sales' copies do not update by magic.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`What is database federation and how is it different from sharding?`,children:[t.jsxs(n.p,{children:[`Federation splits data `,t.jsx(n.strong,{children:`by domain`}),`: different tables live in different databases (users, products, orders). Sharding splits `,t.jsx(n.strong,{children:`one table's rows`}),` across databases by a shard key, so every shard has the same schema.`]}),t.jsx(n.p,{children:`Federation spreads load across domains but cannot help if one table is too big for a machine; sharding scales a single table but makes queries without the shard key expensive. Large systems often do both: federate first, then shard the domain that keeps growing.`})]}),`
`,t.jsxs(s,{q:`How do you join data that lives in different federated databases?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Application-level join`}),`: query the owning database, collect IDs, batch-fetch from the others in parallel, merge in memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Denormalise`}),`: copy small, stable fields (product name, price) onto the record at write time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local read models`}),`: keep a copy of another domain's data, updated by events or CDC.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Federated query engine`}),` (Trino, postgres_fdw) or a `,t.jsx(n.strong,{children:`warehouse`}),` for reporting and ad hoc analysis.`]}),`
`]}),t.jsx(n.p,{children:`Avoid N+1 lookups and keep federated SQL engines out of latency-sensitive paths.`})]}),`
`,t.jsx(s,{q:`How do you keep data consistent across federated databases without distributed transactions?`,children:t.jsxs(n.p,{children:[`Use local transactions plus messaging. The `,t.jsx(n.strong,{children:`transactional outbox`}),` writes the change and an event in one local transaction; a relay or CDC publishes the event, and other domains update themselves. For multi-step business operations, a `,t.jsx(n.strong,{children:`saga`}),` runs local steps in order with compensating actions on failure (release stock if payment fails). Make consumers `,t.jsx(n.strong,{children:`idempotent`}),` because events can be delivered more than once, and accept that read copies are eventually consistent.`]})}),`
`,t.jsx(s,{q:`When should you not federate a database?`,children:t.jsx(n.p,{children:`When the domains are tightly coupled: if most requests need joins or atomic updates across the proposed split, you will spend more effort on app-level joins and sagas than you save. Also when the real problem is one huge table (shard or partition it instead), or when the database is not actually overloaded (tune indexes and add replicas first). Federation adds operational cost, so it should solve a measured problem.`})}),`
`,t.jsxs(s,{q:`What is a PostgreSQL foreign data wrapper and when would you use one?`,children:[t.jsxs(n.p,{children:[`A foreign data wrapper (FDW) lets PostgreSQL treat tables in another system as local `,t.jsx(n.strong,{children:`foreign tables`}),`. `,t.jsx(n.code,{children:`postgres_fdw`}),` connects to other Postgres databases; other FDWs exist for MySQL, files and more. Postgres pushes filters, and sometimes joins and aggregates, down to the remote server where it can.`]}),t.jsx(n.p,{children:`Use it for reporting, migrations and occasional cross-database queries. Avoid it on hot request paths: every query crosses the network and fails if the remote database is down.`})]}),`
`,t.jsx(s,{q:`How does database-per-service relate to federation, and what are the rules?`,children:t.jsx(n.p,{children:`Database per service is federation applied to microservices: each service owns its schema and is the only writer. Rules: no shared tables, other services get data through the owner's API or events, and each service may choose its own engine. It gives independent deploys and fault isolation, at the cost of cross-service joins and consistency, which you handle with API composition, read models, outbox events and sagas.`})}),`
`,t.jsxs(s,{q:`Trino vs an app-level join: which would you choose for a dashboard and for a product page?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Dashboard`}),`: Trino or a warehouse. Analysts need flexible SQL across sources, latency of seconds is fine, and it keeps reporting load off application code.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Product page`}),`: app-level join with batched, parallel lookups and caching, or a precomputed read model. It must be fast and predictable, and should not depend on a query engine that touches several databases per request.`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Federation = `,t.jsx(n.strong,{children:`split by domain`}),`. It cuts load per database and gives teams clear ownership, but turns joins into application work and transactions into sagas or events. In interviews, name the domains, say who owns each entity, explain how cross-domain reads are assembled, and mention sharding as the next step for the domain that keeps growing.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};