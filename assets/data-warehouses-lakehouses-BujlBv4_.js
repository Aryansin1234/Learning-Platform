import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Data Warehouses, Lakes & Lakehouses`,summary:`Where companies put data for analytics: columnar warehouses, cheap object-storage lakes, and lakehouse table formats that combine both.`,level:`Intermediate`,tags:[`OLAP`,`columnar`,`star schema`,`ELT`,`Snowflake`,`BigQuery`,`Iceberg`,`Delta Lake`,`dbt`,`CDC`],order:13};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Production databases (OLTP) are built for many small reads and writes. Analytics (OLAP) needs to scan billions of rows across a few columns. A `,t.jsx(n.strong,{children:`data warehouse`}),` is a managed columnar database for that (Snowflake, BigQuery, Redshift). A `,t.jsx(n.strong,{children:`data lake`}),` is cheap files in object storage (S3). A `,t.jsx(n.strong,{children:`lakehouse`}),` puts an open `,t.jsx(n.strong,{children:`table format`}),` (Apache Iceberg, Delta Lake, Hudi) over lake files, so you get warehouse features like ACID transactions and schema evolution on cheap storage, readable by many engines.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data warehouse`}),`: a central, structured, query-optimised store of cleaned data from many sources, used for reporting and analysis. Storage and compute are usually managed by one vendor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data lake`}),`: a storage layer (S3, GCS, Azure Data Lake Storage) holding raw files of any format (JSON, CSV, Parquet, images) with schema applied when read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lakehouse`}),`: a data lake plus an open table format and a catalog, giving tables with transactions, time travel and schema evolution that engines such as Spark, Trino, Flink, Snowflake and DuckDB can all query.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Data flows from operational systems into analytical storage, then to consumers
flowchart LR
  subgraph SRC [Sources]
    PG[("PostgreSQL")]
    SAAS["SaaS APIs"]
    EV["Event streams"]
  end
  SRC -->|"CDC, batch, streaming"| ING["Ingestion<br/>Debezium, Fivetran, Kafka"]
  ING --> ST["Storage<br/>warehouse or lakehouse"]
  ST --> TR["Transform<br/>dbt, Spark"]
  TR --> ST
  ST --> BI["BI dashboards"]
  ST --> ML["ML and data science"]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Running heavy analytical queries on the production database slows down customers. Analytics needs its `,t.jsx(n.strong,{children:`own copy`}),` of the data.`]}),`
`,t.jsxs(n.li,{children:[`Business questions span many systems: orders in PostgreSQL, payments in Stripe, clicks in Kafka. The warehouse is where they are `,t.jsx(n.strong,{children:`joined`}),`.`]}),`
`,t.jsx(n.li,{children:`Storage format decides cost: scanning 1 TB of row-oriented data to sum one column is wasteful; columnar formats read only what the query needs.`}),`
`]}),`
`,t.jsx(n.h2,{id:`oltp-vs-olap`,children:`OLTP vs OLAP`}),`
`,t.jsx(i,{items:[{title:`OLTP`,tagline:`Run the business`,points:[`Many small transactions: insert order, update balance`,`Row-oriented storage, B-tree indexes`,`Normalised schema, strict consistency`,`Milliseconds per query, thousands of concurrent users`,`PostgreSQL, MySQL, DynamoDB`]},{title:`OLAP`,tagline:`Understand the business`,points:[`Few large queries: revenue by region per month`,`Columnar storage, compression, vectorised execution`,`Denormalised star schema`,`Seconds per query over billions of rows`,`Snowflake, BigQuery, Redshift, ClickHouse`]}]}),`
`,t.jsx(n.h3,{id:`columnar-storage`,children:`Columnar storage`}),`
`,t.jsx(n.p,{children:`A row store writes all columns of a row together. A column store writes each column together, which gives:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Less I/O`}),`: `,t.jsx(n.code,{children:`SELECT sum(amount) FROM orders`}),` reads only the `,t.jsx(n.code,{children:`amount`}),` column.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Better compression`}),`: a column has one type and repeating values, so dictionary and run-length encoding work well.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vectorised execution`}),`: the CPU processes batches of values from one column with SIMD instructions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pruning`}),`: files store min and max per column chunk (zone maps), so the engine skips files that cannot match a filter.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Parquet and ORC are the open columnar file formats used in lakes; warehouses have their own internal equivalents.`}),`
`,t.jsx(n.h3,{id:`star-schema-facts-and-dimensions`,children:`Star schema: facts and dimensions`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Fact table in the middle, dimension tables around it
erDiagram
  FACT_SALES }o--|| DIM_DATE : date_key
  FACT_SALES }o--|| DIM_PRODUCT : product_key
  FACT_SALES }o--|| DIM_CUSTOMER : customer_key
  FACT_SALES }o--|| DIM_STORE : store_key
  FACT_SALES {
    int date_key
    int product_key
    int customer_key
    int store_key
    int quantity
    decimal revenue
  }
  DIM_PRODUCT {
    int product_key
    string name
    string category
  }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fact table`}),`: one row per business event (a sale, a click), with numeric measures and foreign keys. Very tall.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dimension tables`}),`: descriptive attributes (product category, customer country, calendar month). Small and wide.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`snowflake schema`}),` normalises dimensions further (category in its own table). Star is usually preferred for simpler, faster joins.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slowly changing dimensions (SCD Type 2)`}),` keep history by adding a new row with valid-from and valid-to dates when an attribute changes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`etl-vs-elt`,children:`ETL vs ELT`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`ETL`}),t.jsx(n.th,{children:`ELT`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Order`}),t.jsx(n.td,{children:`Extract, Transform, Load`}),t.jsx(n.td,{children:`Extract, Load, Transform`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Where transforms run`}),t.jsx(n.td,{children:`Separate engine before loading (Informatica, Spark job)`}),t.jsx(n.td,{children:`Inside the warehouse or lakehouse with SQL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw data kept`}),t.jsx(n.td,{children:`Often not`}),t.jsx(n.td,{children:`Yes, raw layer is kept and can be replayed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical tools`}),t.jsx(n.td,{children:`Informatica, Talend, custom Spark`}),t.jsx(n.td,{children:`Fivetran or Airbyte to load, dbt to transform`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Why it won or lost`}),t.jsx(n.td,{children:`Needed when warehouse compute was expensive`}),t.jsx(n.td,{children:`Cheap elastic compute made ELT the default`})]})]})]}),`
`,t.jsx(n.h2,{id:`warehouses-and-lake-engines`,children:`Warehouses and lake engines`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`System`}),t.jsx(n.th,{children:`Architecture`}),t.jsx(n.th,{children:`Pricing model`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snowflake`}),t.jsx(n.td,{children:`Separate storage and virtual warehouses (compute clusters)`}),t.jsx(n.td,{children:`Credits per second of compute + storage`}),t.jsx(n.td,{children:`Zero-copy clones, time travel, data sharing, reads and writes Iceberg tables`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Google BigQuery`}),t.jsx(n.td,{children:`Serverless, Dremel engine, Colossus storage`}),t.jsx(n.td,{children:`Per TB scanned or reserved slots`}),t.jsx(n.td,{children:`Partition and cluster tables to control scan cost`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Amazon Redshift`}),t.jsx(n.td,{children:`MPP cluster or Serverless, RA3 nodes with managed storage`}),t.jsx(n.td,{children:`Per node-hour or RPU-hour`}),t.jsx(n.td,{children:`Redshift Spectrum queries S3 directly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`S3 + Athena`}),t.jsx(n.td,{children:`Serverless Trino over files in S3`}),t.jsx(n.td,{children:`Per TB scanned`}),t.jsx(n.td,{children:`Cheap for ad hoc queries on Parquet and Iceberg`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Databricks`}),t.jsx(n.td,{children:`Spark and Photon engine on Delta Lake`}),t.jsx(n.td,{children:`DBUs per compute`}),t.jsx(n.td,{children:`Coined the lakehouse term, Unity Catalog`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ClickHouse`}),t.jsx(n.td,{children:`Columnar MPP database`}),t.jsx(n.td,{children:`Self-hosted or cloud`}),t.jsx(n.td,{children:`Very fast real-time analytics`})]})]})]}),`
`,t.jsx(n.h2,{id:`data-lake-and-lakehouse-table-formats`,children:`Data lake and lakehouse table formats`}),`
`,t.jsx(n.p,{children:`A plain lake is just files. Problems: no transactions (readers see half-written data), no updates or deletes (GDPR erasure is painful), listing millions of files is slow, and schema drift breaks queries. That is the "data swamp".`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Table formats`}),` fix this by adding a metadata layer that tracks exactly which data files make up each version of a table.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Apache Iceberg metadata tree: a commit swaps one pointer in the catalog
flowchart TB
  CAT["Catalog<br/>Glue, Polaris, Unity, REST"] -->|current pointer| MD["metadata.json<br/>schema, partition spec, snapshots"]
  MD --> SNAP["Snapshot S42"]
  SNAP --> ML["Manifest list"]
  ML --> M1["Manifest A<br/>file paths + column stats"]
  ML --> M2["Manifest B"]
  M1 --> F1["data-001.parquet"]
  M1 --> F2["data-002.parquet"]
  M2 --> F3["data-003.parquet"]
`})}),`
`,t.jsxs(n.p,{children:[`A writer writes new Parquet files, writes new manifests and metadata, then atomically swaps the catalog pointer from the old `,t.jsx(n.code,{children:`metadata.json`}),` to the new one. Readers always see a complete snapshot. Old snapshots enable `,t.jsx(n.strong,{children:`time travel`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Apache Iceberg`}),t.jsx(n.th,{children:`Delta Lake`}),t.jsx(n.th,{children:`Apache Hudi`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Origin`}),t.jsx(n.td,{children:`Netflix`}),t.jsx(n.td,{children:`Databricks`}),t.jsx(n.td,{children:`Uber`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata`}),t.jsx(n.td,{children:`Tree of metadata files, manifests, catalog pointer`}),t.jsxs(n.td,{children:[`Transaction log of JSON commits plus Parquet checkpoints in `,t.jsx(n.code,{children:`_delta_log`})]}),t.jsx(n.td,{children:`Timeline of commits, record-level index`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strengths`}),t.jsx(n.td,{children:`Hidden partitioning, partition evolution, widest engine support`}),t.jsx(n.td,{children:`Deep Spark and Databricks integration`}),t.jsx(n.td,{children:`Upserts and incremental pulls, streaming ingestion`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Row-level changes`}),t.jsx(n.td,{children:`Copy-on-write or merge-on-read with delete files`}),t.jsx(n.td,{children:`Copy-on-write, deletion vectors`}),t.jsx(n.td,{children:`Copy-on-write or merge-on-read`})]})]})]}),`
`,t.jsx(n.h3,{id:`medallion-architecture`,children:`Medallion architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Data gets cleaner and more business-ready at each layer
flowchart LR
  B["Bronze<br/>raw CDC events, as received"] -->|"dedupe, cast types, apply deletes"| S["Silver<br/>clean, conformed tables"]
  S -->|"join, aggregate, model"| G["Gold<br/>facts, dimensions, metrics"]
  G --> D["Dashboards, ML features"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bronze`}),`: raw, append-only, replayable. Never edited.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silver`}),`: cleaned and deduplicated, one row per entity, current state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gold`}),`: business-level models (star schema, KPIs) used by dashboards.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`dbt`,children:`dbt`}),`
`,t.jsxs(n.p,{children:[`dbt (data build tool) lets analysts write transformations as `,t.jsx(n.code,{children:`SELECT`}),` statements in version-controlled SQL files. dbt resolves dependencies with `,t.jsx(n.code,{children:`ref()`}),`, builds tables or views in the right order, runs tests (unique, not null, relationships) and generates documentation and lineage.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- models/silver/orders.sql
{{ config(materialized='incremental', unique_key='order_id') }}

select order_id, customer_id, amount_cents / 100.0 as amount, status, updated_at
from {{ source('bronze', 'orders_cdc') }}
where op != 'd'
{% if is_incremental() %}
  and updated_at > (select max(updated_at) from {{ this }})
{% endif %}
qualify row_number() over (partition by order_id order by updated_at desc) = 1
`})}),`
`,t.jsx(n.h3,{id:`cdc-ingestion`,children:`CDC ingestion`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Change data capture`}),` reads the database's own replication log (PostgreSQL WAL through logical decoding, MySQL binlog) instead of polling tables. Every insert, update and delete becomes an event with before and after values. It has low impact on the source, captures deletes, and keeps the lake minutes behind production instead of a day.`]}),`
`,t.jsx(n.h2,{id:`walkthrough-from-a-postgres-row-to-a-dashboard`,children:`Walkthrough: from a Postgres row to a dashboard`}),`
`,t.jsx(c,{title:`CDC from PostgreSQL to an Iceberg lakehouse and a BI query`,height:340,nodes:[{id:`pg`,label:`PostgreSQL`,sub:`orders DB`,x:10,y:22,kind:`db`},{id:`dbz`,label:`Debezium`,sub:`Kafka Connect`,x:34,y:22,kind:`worker`},{id:`kafka`,label:`Kafka`,sub:`shop.public.orders`,x:60,y:22,kind:`queue`},{id:`sink`,label:`Iceberg sink`,sub:`Kafka Connect`,x:88,y:22,kind:`worker`},{id:`s3`,label:`Iceberg on S3`,sub:`Glue catalog`,x:88,y:78,kind:`db`},{id:`trino`,label:`Trino`,sub:`query engine`,x:60,y:78,kind:`service`},{id:`dbt`,label:`dbt`,sub:`hourly job`,x:34,y:78,kind:`worker`},{id:`bi`,label:`BI dashboard`,sub:`Superset`,x:10,y:78,kind:`client`}],steps:[{from:`pg`,to:`dbz`,label:`pgoutput: UPDATE orders id=981`,detail:`Debezium reads the WAL through a logical replication slot. The app did not change; the database log is the source.`},{from:`dbz`,to:`kafka`,label:`event op=u, before, after`,detail:`The change becomes a keyed Kafka record (key = order id), so all changes for one order stay ordered in one partition.`},{from:`kafka`,to:`sink`,label:`poll batch, offsets 5120-5630`,detail:`The sink connector consumes a batch and buffers it until a commit interval, for example every 5 minutes.`},{from:`sink`,to:`s3`,label:`write Parquet + commit snapshot`,detail:`New Parquet files land in bronze.orders_cdc, then the catalog pointer swaps atomically to the new metadata.json.`},{from:`dbt`,to:`trino`,label:`dbt run: MERGE INTO silver.orders`,tone:`ok`,detail:`dbt compiles the models in dependency order and sends SQL to Trino: dedupe CDC into silver, then rebuild gold.fact_sales.`},{from:`trino`,to:`s3`,label:`read manifests, write new files`,detail:`Trino uses manifest column stats to read only changed partitions, then commits new silver and gold snapshots.`},{from:`bi`,to:`trino`,label:`SELECT region, sum(revenue) ...`,detail:`The dashboard queries the gold star schema, joining fact_sales with dim_date and dim_store.`},{from:`trino`,to:`bi`,label:`12 rows in 1.8 s`,tone:`ok`,detail:`Partition pruning and columnar reads mean only a few columns of recent files are scanned, not the whole table.`}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Analytics no longer loads the production database`,`Columnar storage makes large scans fast and cheap`,`Lakehouse formats keep data in open files on cheap object storage, readable by many engines`,`ELT keeps raw data, so transformations can be fixed and replayed`,`Separated storage and compute scale independently`],cons:[`Data is a copy, so it lags production by seconds to hours`,`Pay-per-scan and per-credit pricing can produce surprise bills`,`Lakehouses need maintenance: compaction of small files, snapshot expiry, orphan file cleanup`,`Many moving parts: CDC, Kafka, catalog, orchestration, dbt`,`Schema changes in the source can break pipelines without contracts`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition`}),` by date and `,t.jsx(n.strong,{children:`cluster or sort`}),` by common filter columns so queries prune files.`]}),`
`,t.jsxs(n.li,{children:[`Avoid the `,t.jsx(n.strong,{children:`small files problem`}),`: batch commits, and run compaction (`,t.jsx(n.code,{children:`rewrite_data_files`}),` in Iceberg, `,t.jsx(n.code,{children:`OPTIMIZE`}),` in Delta).`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`bronze immutable`}),` and rebuild downstream layers from it when logic changes.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`data contracts`}),` and schema registry checks so source changes do not silently break models.`]}),`
`,t.jsxs(n.li,{children:[`Add `,t.jsx(n.strong,{children:`dbt tests`}),` and freshness checks; alert when a source stops updating.`]}),`
`,t.jsxs(n.li,{children:[`Control cost: set query limits and auto-suspend on warehouses, select only needed columns, never `,t.jsx(n.code,{children:`SELECT *`}),` on large fact tables.`]}),`
`,t.jsxs(n.li,{children:[`Handle `,t.jsx(n.strong,{children:`deletes and PII`}),` deliberately: propagate CDC deletes and mask sensitive columns.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),`: created Apache Iceberg to manage petabyte-scale tables on S3 that Hive could not handle reliably.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),`: created Apache Hudi to apply upserts to its data lake quickly for near real-time analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airbnb, Spotify and many startups`}),`: Fivetran or Airbyte loading into Snowflake or BigQuery, with dbt modelling the gold layer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retail`}),`: nightly star schemas of sales by store, product and day feeding executive dashboards.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Iceberg won the format war in mindshare`}),`: Databricks acquired Tabular (founded by Iceberg's creators) in June 2024, and Snowflake, BigQuery, Redshift, Athena and Databricks all support Iceberg tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open catalogs`}),`: Snowflake open-sourced Polaris (now Apache Polaris, incubating) and Databricks open-sourced Unity Catalog in 2024. The Iceberg REST catalog API is the common interface.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon S3 Tables`}),` (December 2024) offer managed Iceberg tables built into S3, with automatic compaction and snapshot cleanup.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Iceberg format v3`}),` (2025) adds deletion vectors, a variant type for semi-structured data, row lineage and default column values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`dbt`}),`: dbt Labs launched the Rust-based dbt Fusion engine in 2025, and Fivetran and dbt Labs announced a merger in October 2025.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small-scale analytics`}),`: DuckDB and MotherDuck make single-node analytics on Parquet and Iceberg fast enough that many teams skip a big warehouse for small data.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Data warehouse`}),t.jsx(n.th,{children:`Data lake`}),t.jsx(n.th,{children:`Lakehouse`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data`}),t.jsx(n.td,{children:`Structured, modelled`}),t.jsx(n.td,{children:`Anything, raw files`}),t.jsx(n.td,{children:`Structured tables over open files`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Schema`}),t.jsx(n.td,{children:`On write`}),t.jsx(n.td,{children:`On read`}),t.jsx(n.td,{children:`On write, with evolution`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transactions`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes, via table format`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Vendor-managed`}),t.jsx(n.td,{children:`Object storage`}),t.jsx(n.td,{children:`Object storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Engines`}),t.jsx(n.td,{children:`The vendor's`}),t.jsx(n.td,{children:`Many`}),t.jsx(n.td,{children:`Many`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost`}),t.jsx(n.td,{children:`Higher`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Low storage, pay for compute`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Snowflake, BigQuery, Redshift`}),t.jsx(n.td,{children:`S3 + Athena, raw HDFS`}),t.jsx(n.td,{children:`Iceberg, Delta Lake, Hudi`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`data lake`}),` is a big storage unit where you throw every box as it arrives. A `,t.jsx(n.strong,{children:`data warehouse`}),` is a well-run library: every book is catalogued and shelved, but only the library's staff can put books in and you pay the library to read. A `,t.jsx(n.strong,{children:`lakehouse`}),` keeps the cheap storage unit but adds a precise card catalogue (the table format) that any reader can use, so you can find exactly which boxes make up the current edition of each book.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`What is the difference between OLTP and OLAP, and why do we separate them?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`OLTP`}),` serves the application: many small, concurrent reads and writes, row storage, normalised tables, strict consistency. `,t.jsx(n.strong,{children:`OLAP`}),` serves analysis: few large scans and aggregations over history, columnar storage, denormalised schemas.`]}),t.jsx(n.p,{children:`Separating them protects production latency from heavy queries, lets each use the storage layout that suits it, and lets the analytical side combine data from many sources. The cost is a copy that lags behind, which is why CDC is used to keep the lag small.`})]}),`
`,t.jsxs(s,{q:`Why are columnar formats faster for analytics?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Queries read only the columns they reference.`}),`
`,t.jsx(n.li,{children:`Values in one column share a type and repeat often, so dictionary, run-length and delta encoding compress them heavily, reducing I/O further.`}),`
`,t.jsx(n.li,{children:`Engines process column batches with vectorised, SIMD-friendly loops.`}),`
`,t.jsx(n.li,{children:`Per-file and per-row-group min and max statistics allow skipping data that cannot match a filter.`}),`
`]}),t.jsx(n.p,{children:`The trade-off: inserting or updating one row touches many column files, so column stores prefer batch writes.`})]}),`
`,t.jsxs(s,{q:`ETL vs ELT: which would you choose today and why?`,children:[t.jsxs(n.p,{children:[`Usually `,t.jsx(n.strong,{children:`ELT`}),`: load raw data into the warehouse or lakehouse first, then transform with SQL (dbt). Elastic compute is cheap, the raw layer can be replayed when logic changes, and analysts can own transformations.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`ETL`}),` still makes sense when data must be cleaned or masked before it lands (PII rules), when the destination cannot run heavy transforms, or for streaming enrichment in Flink before storage.`]})]}),`
`,t.jsx(s,{q:`What problems do table formats like Iceberg or Delta Lake solve over a plain data lake?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ACID commits`}),`: readers never see half-written data; writes commit by atomically swapping a metadata pointer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Row-level updates and deletes`}),` (MERGE, GDPR erasure) via copy-on-write or delete files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema and partition evolution`}),` without rewriting all data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time travel`}),` and rollback to earlier snapshots.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast planning`}),`: file lists and column stats live in metadata, so engines avoid slow object-store listings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Engine independence`}),`: Spark, Trino, Flink, Snowflake and others read the same tables.`]}),`
`]})}),`
`,t.jsx(s,{q:`Design a pipeline that keeps analytics within 5 minutes of the production PostgreSQL database.`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC`}),` with Debezium reading the WAL through a logical replication slot (or a managed equivalent).`]}),`
`,t.jsxs(n.li,{children:[`Changes go to `,t.jsx(n.strong,{children:`Kafka`}),` topics keyed by primary key, with a schema registry.`]}),`
`,t.jsxs(n.li,{children:[`A sink (Kafka Connect Iceberg sink or Flink) commits to `,t.jsx(n.strong,{children:`bronze Iceberg tables`}),` every 1-5 minutes.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`merge job`}),` (Flink, Spark or dbt incremental) applies upserts and deletes into silver tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gold`}),` models are refreshed incrementally; dashboards query through Trino, Snowflake or Athena.`]}),`
`,t.jsx(n.li,{children:`Operate it: monitor replication slot lag (an abandoned slot makes the source WAL grow), compact small files, expire snapshots, and alert on freshness.`}),`
`]})}),`
`,t.jsx(s,{q:`What is a star schema and why is it used in warehouses?`,children:t.jsxs(n.p,{children:[`A star schema has one central `,t.jsx(n.strong,{children:`fact table`}),` with measures and foreign keys (one row per sale) and surrounding `,t.jsx(n.strong,{children:`dimension tables`}),` with descriptive attributes (product, customer, date). It is denormalised compared to OLTP, so queries need only one join per dimension, which columnar engines handle well. It is also easy for analysts and BI tools to understand. Slowly changing dimensions keep the history of attributes over time.`]})}),`
`,t.jsxs(s,{q:`What is the medallion architecture?`,children:[t.jsx(n.p,{children:`A layering convention for lakehouses:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bronze`}),`: raw data exactly as ingested, append-only, replayable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silver`}),`: cleaned, deduplicated, typed, one row per entity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gold`}),`: business-ready aggregates and dimensional models.`]}),`
`]}),t.jsx(n.p,{children:`Each layer is built from the one before it, so a bug in logic is fixed by rebuilding downstream from bronze. Quality checks run between layers.`})]}),`
`,t.jsx(s,{q:`How do you control cost in BigQuery or Snowflake?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`BigQuery: `,t.jsx(n.strong,{children:`partition`}),` and `,t.jsx(n.strong,{children:`cluster`}),` tables, select only needed columns, require partition filters, use reservations for predictable workloads, and preview cost with a dry run.`]}),`
`,t.jsxs(n.li,{children:[`Snowflake: right-size virtual warehouses, set `,t.jsx(n.strong,{children:`auto-suspend`}),` to a short time, use resource monitors, and separate warehouses per workload.`]}),`
`,t.jsxs(n.li,{children:[`Both: materialise expensive repeated queries, avoid `,t.jsx(n.code,{children:`SELECT *`}),`, and expire unneeded time-travel and staging data.`]}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Keep OLTP and OLAP separate. Move data with `,t.jsx(n.strong,{children:`CDC and ELT`}),`, store it `,t.jsx(n.strong,{children:`columnar`}),`, model it as `,t.jsx(n.strong,{children:`facts and dimensions`}),`, and layer it `,t.jsx(n.strong,{children:`bronze, silver, gold`}),`. A lakehouse adds an open `,t.jsx(n.strong,{children:`table format`}),` (Iceberg, Delta, Hudi) to object storage to get warehouse guarantees on cheap, engine-neutral files.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};