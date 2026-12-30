import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Time-series Databases`,summary:`Databases built for timestamped measurements: huge append-only write rates, heavy compression and fast range queries over time.`,level:`Intermediate`,tags:[`TSDB`,`Prometheus`,`PromQL`,`InfluxDB`,`TimescaleDB`,`VictoriaMetrics`,`Gorilla`,`cardinality`],order:12};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A time-series database (TSDB) stores values that change over time, such as CPU usage, request rates or sensor readings. It is tuned for `,t.jsx(n.strong,{children:`appending millions of points per second`}),`, `,t.jsx(n.strong,{children:`compressing them to about one or two bytes each`}),`, and `,t.jsx(n.strong,{children:`answering queries over time ranges`}),` like "error rate per service over the last hour". The biggest operational risk is not volume but `,t.jsx(n.strong,{children:`cardinality`}),`: too many unique label combinations.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`time-series`}),` is a sequence of `,t.jsx(n.code,{children:`(timestamp, value)`}),` pairs identified by a metric name and a set of labels. A `,t.jsx(n.strong,{children:`time-series database`}),` is a storage engine designed around that shape of data.`]}),`
`,t.jsx(n.p,{children:`The data model has four parts:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Part`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metric name`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`http_requests_total`})}),t.jsx(n.td,{children:`What is being measured`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Labels / tags`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`service="checkout"`}),`, `,t.jsx(n.code,{children:`status="500"`}),`, `,t.jsx(n.code,{children:`region="eu-west-1"`})]}),t.jsx(n.td,{children:`Dimensions you filter and group by`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timestamp`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`1767052800000`}),` (ms since epoch)`]}),t.jsx(n.td,{children:`Almost always increasing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Value`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`48213`})}),t.jsx(n.td,{children:`Usually a 64-bit float or integer`})]})]})]}),`
`,t.jsxs(n.p,{children:[`One unique combination of metric name plus label values is `,t.jsx(n.strong,{children:`one series`}),`. `,t.jsx(n.code,{children:`http_requests_total`}),` with 20 services, 5 status codes and 3 regions is up to 300 series.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One metric name fans out into many series, one per label combination
flowchart LR
  M["http_requests_total"] --> S1["service=checkout, status=200"]
  M --> S2["service=checkout, status=500"]
  M --> S3["service=search, status=200"]
  S1 --> P1["(t1, 1020) (t2, 1043) (t3, 1061)"]
  S2 --> P2["(t1, 4) (t2, 4) (t3, 7)"]
  S3 --> P3["(t1, 880) (t2, 912) (t3, 950)"]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write-heavy, append-only`}),`: monitoring a fleet of 5,000 hosts with 1,000 series each at a 15 s scrape interval is about 330,000 samples per second, all inserts, almost never updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recent data is hot`}),`: dashboards and alerts read the last minutes or hours; older data is read rarely and at lower resolution.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Range and aggregate queries`}),`: "rate per second over 5 minutes, summed by service" is the typical query, not "fetch row 42".`]}),`
`,t.jsxs(n.li,{children:[`A general-purpose OLTP database with a B-tree on `,t.jsx(n.code,{children:`(series, time)`}),` works at small scale but wastes space and struggles with write amplification at millions of points per second.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`write-path-append-buffer-flush`,children:`Write path: append, buffer, flush`}),`
`,t.jsxs(n.p,{children:[`TSDBs follow an LSM-like pattern. Samples are appended to a `,t.jsx(n.strong,{children:`write-ahead log (WAL)`}),` for durability, kept in an `,t.jsx(n.strong,{children:`in-memory buffer`}),` per series, and periodically flushed as `,t.jsx(n.strong,{children:`immutable, compressed blocks`}),` on disk. Background `,t.jsx(n.strong,{children:`compaction`}),` merges small blocks into larger ones.`]}),`
`,t.jsx(n.h3,{id:`compression`,children:`Compression`}),`
`,t.jsxs(n.p,{children:[`Consecutive points in a series are very similar, so TSDBs compress aggressively. The classic scheme comes from Facebook's `,t.jsx(n.strong,{children:`Gorilla`}),` paper (2015), which Prometheus also uses:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timestamps: delta-of-delta.`}),` Scrapes arrive at regular intervals, so the difference between consecutive deltas is usually 0 and fits in a single bit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Values: XOR with the previous value.`}),` Similar floats share sign, exponent and leading mantissa bits, so the XOR has many leading and trailing zeros. Only the meaningful middle bits are stored.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`timestamps:     1000   1015   1030   1045   1061
delta:                  15     15     15     16
delta-of-delta:                 0      0      1     -> mostly 1-bit "0" codes

values:         42.0   42.0   42.5
XOR with prev:          0      (few bits differ)    -> 1 bit for an identical value
`})}),`
`,t.jsxs(n.p,{children:[`Gorilla reported about `,t.jsx(n.strong,{children:`1.37 bytes per sample`}),` versus 16 bytes raw. Columnar TSDBs (ClickHouse, TimescaleDB compression, InfluxDB 3 on Parquet) add dictionary, run-length and general codecs like ZSTD on top.`]}),`
`,t.jsx(n.h3,{id:`downsampling-and-retention`,children:`Downsampling and retention`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: drop data older than N days. Because data is stored in time-partitioned blocks or chunks, deleting is cheap: remove whole files, not individual rows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Downsampling (rollups)`}),`: keep raw 15 s data for 15 days, 5 min aggregates (min, max, sum, count) for a year, 1 h aggregates for longer. Thanos, VictoriaMetrics Enterprise, TimescaleDB continuous aggregates and InfluxDB tasks all do this.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Data ages into cheaper, coarser storage tiers
flowchart LR
  R["Raw 15s samples<br/>local SSD, 15 days"] -->|"compact + downsample"| F["5 min rollups<br/>object storage, 1 year"]
  F -->|downsample| H["1 h rollups<br/>object storage, 5 years"]
  H -->|retention| X["Deleted"]
`})}),`
`,t.jsx(n.h3,{id:`cardinality-explosion`,children:`Cardinality explosion`}),`
`,t.jsxs(n.p,{children:[`Every new label value creates a new series, and each series costs memory for its index entry and in-memory chunk. Putting `,t.jsx(n.code,{children:`user_id`}),`, `,t.jsx(n.code,{children:`request_id`}),`, full URLs or pod names with high churn into labels can turn 1,000 series into 10 million and run the TSDB out of memory.`]}),`
`,t.jsx(r,{type:`warning`,title:`Labels are for bounded dimensions`,children:t.jsxs(n.p,{children:[`Use labels for things with a small, stable set of values (service, region, status code, route template like `,t.jsx(n.code,{children:`/users/:id`}),`). Put unbounded values (user IDs, trace IDs, raw URLs) in logs or traces, and link them through exemplars.`]})}),`
`,t.jsx(n.h2,{id:`prometheus-tsdb-internals`,children:`Prometheus TSDB internals`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Prometheus local storage layout and the order data moves through it
flowchart TB
  SC["Scrape loop"] --> WAL["WAL segments<br/>data/wal, 128 MB each"]
  SC --> HEAD["Head block<br/>in memory, newest ~2-3 h"]
  HEAD -->|full chunks| MM["Memory-mapped chunks<br/>data/chunks_head"]
  HEAD -->|every 2 h| B1["Persistent block<br/>chunks + index + meta.json"]
  B1 -->|background compaction| B2["Larger block<br/>up to 10 percent of retention"]
  WAL -->|remote_write tails WAL| RW["Remote store<br/>Mimir, Thanos, VictoriaMetrics"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Head block`}),`: the most recent data lives in memory. Each series has an open chunk; samples are appended to it with Gorilla encoding. Full chunks (120 samples) are memory-mapped to disk to save RAM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WAL`}),`: every sample is written to the WAL before it is acknowledged, so a crash can be recovered by replaying the WAL into the head. Prometheus also writes checkpoints so replay stays short.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blocks`}),`: when the head spans about 3 hours, the oldest 2 hours are cut into an `,t.jsx(n.strong,{children:`immutable block`}),` directory containing chunk files, an inverted `,t.jsx(n.strong,{children:`index`}),` (label to series postings) and `,t.jsx(n.code,{children:`meta.json`}),`. The WAL before that point is truncated.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compaction`}),`: small blocks are merged into larger ones (up to 10% of retention or 31 days) so queries touch fewer files. Deletes are tombstones applied at compaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: default 15 days, by time or by size. Whole blocks past retention are deleted.`]}),`
`,t.jsxs(n.li,{children:[`Prometheus is a `,t.jsx(n.strong,{children:`single-node`}),` database. For high availability you run two identical replicas, and for long-term or global storage you use `,t.jsx(n.strong,{children:`remote write`}),` to Mimir, Thanos Receive, Cortex or VictoriaMetrics.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`promql-example`,children:`PromQL example`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-promql`,children:`# 5xx error ratio per service over the last 5 minutes
sum by (service) (rate(http_requests_total{status=~"5.."}[5m]))
/
sum by (service) (rate(http_requests_total[5m]))

# p99 latency from a histogram
histogram_quantile(0.99,
  sum by (le, service) (rate(http_request_duration_seconds_bucket[5m])))
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`rate()`}),` turns a monotonically increasing counter into a per-second rate and handles counter resets after restarts. `,t.jsx(n.code,{children:`sum by`}),` aggregates away labels you do not care about.`]}),`
`,t.jsx(n.h2,{id:`walkthrough-from-scrape-to-dashboard`,children:`Walkthrough: from scrape to dashboard`}),`
`,t.jsx(c,{title:`One metric sample from scrape to Grafana`,height:380,nodes:[{id:`app`,label:`checkout-svc`,sub:`:8080/metrics`,x:10,y:50,kind:`service`},{id:`prom`,label:`Prometheus`,sub:`scrape loop`,x:36,y:50,kind:`worker`},{id:`wal`,label:`WAL`,sub:`data/wal segment`,x:62,y:14,kind:`db`},{id:`head`,label:`Head block`,sub:`in memory`,x:62,y:50,kind:`cache`},{id:`block`,label:`2h block`,sub:`chunks + index`,x:62,y:86,kind:`db`},{id:`mimir`,label:`Grafana Mimir`,sub:`long-term, S3`,x:88,y:30,kind:`db`},{id:`grafana`,label:`Grafana`,sub:`dashboard`,x:88,y:76,kind:`client`}],steps:[{from:`prom`,to:`app`,label:`GET /metrics`,detail:`Every scrape_interval (say 15 s) Prometheus pulls the target it found through service discovery, for example Kubernetes pods.`},{from:`app`,to:`prom`,label:`200 text/plain exposition`,tone:`ok`,detail:`The app returns lines like http_requests_total with labels and the current counter value. Prometheus adds job and instance labels.`},{from:`prom`,to:`wal`,label:`append sample records`,detail:`Samples are written to the current WAL segment first, so a crash can be replayed on restart.`},{from:`prom`,to:`head`,label:`append to open chunk`,detail:`Each sample goes into its series chunk in memory with delta-of-delta timestamps and XOR-encoded values.`},{from:`head`,to:`block`,label:`cut oldest 2h, compact`,detail:`When the head spans about 3 hours, the oldest 2 hours become an immutable block with its own inverted index. Old WAL segments are truncated.`},{from:`wal`,to:`mimir`,label:`remote_write (snappy protobuf)`,detail:`A remote-write queue tails the WAL and ships batches to Mimir, which stores them durably in object storage for months or years.`},{from:`grafana`,to:`mimir`,label:`GET /api/v1/query_range`,detail:`The dashboard sends a PromQL query like the 5xx error ratio with start, end and step parameters.`},{from:`mimir`,to:`grafana`,label:`matrix: series x points`,tone:`ok`,detail:`Mimir uses its index to find matching series, decompresses only the chunks in range, evaluates PromQL and returns one point per step.`}]}),`
`,t.jsx(n.h2,{id:`popular-time-series-databases`,children:`Popular time-series databases`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`System`}),t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Storage`}),t.jsx(n.th,{children:`Query`}),t.jsx(n.th,{children:`Best for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prometheus`}),t.jsx(n.td,{children:`Pull scraping, labels`}),t.jsx(n.td,{children:`Local TSDB, 2 h blocks`}),t.jsx(n.td,{children:`PromQL`}),t.jsx(n.td,{children:`Kubernetes and service monitoring, alerting`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Grafana Mimir / Thanos / Cortex`}),t.jsx(n.td,{children:`Prometheus-compatible, horizontally scaled`}),t.jsx(n.td,{children:`Object storage (S3, GCS)`}),t.jsx(n.td,{children:`PromQL`}),t.jsx(n.td,{children:`Long-term, multi-cluster Prometheus`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`VictoriaMetrics`}),t.jsx(n.td,{children:`Prometheus-compatible, push or pull`}),t.jsx(n.td,{children:`Own compressed columnar format`}),t.jsx(n.td,{children:`MetricsQL (PromQL superset)`}),t.jsx(n.td,{children:`High ingest on little hardware, simple ops`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`InfluxDB`}),t.jsx(n.td,{children:`Measurements, tags, fields`}),t.jsx(n.td,{children:`v3: Apache Arrow + Parquet`}),t.jsx(n.td,{children:`SQL and InfluxQL (v3)`}),t.jsx(n.td,{children:`IoT, sensors, application metrics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TimescaleDB`}),t.jsx(n.td,{children:`PostgreSQL extension, hypertables`}),t.jsx(n.td,{children:`Time-partitioned chunks, columnar compression`}),t.jsx(n.td,{children:`Full SQL`}),t.jsx(n.td,{children:`Metrics next to relational data, SQL joins`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ClickHouse`}),t.jsx(n.td,{children:`Columnar OLAP tables`}),t.jsx(n.td,{children:`MergeTree parts`}),t.jsx(n.td,{children:`SQL`}),t.jsx(n.td,{children:`Very high cardinality metrics, logs and traces in one store`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- TimescaleDB: a hypertable plus a continuous aggregate for 5 minute rollups
CREATE TABLE metrics (time timestamptz NOT NULL, host text, cpu double precision);
SELECT create_hypertable('metrics', 'time');

CREATE MATERIALIZED VIEW cpu_5m WITH (timescaledb.continuous) AS
SELECT time_bucket('5 minutes', time) AS bucket, host, avg(cpu) AS avg_cpu
FROM metrics GROUP BY bucket, host;
`})}),`
`,t.jsx(i,{items:[{title:`Prometheus-style TSDB`,tagline:`Metric name + labels, PromQL`,points:[`Pull model with service discovery`,`Excellent for alerting and dashboards`,`Cardinality limited by memory per series`,`Needs Mimir, Thanos or VictoriaMetrics for scale and retention`]},{title:`Columnar SQL store (ClickHouse, TimescaleDB)`,tagline:`Rows in time-ordered columns, SQL`,points:[`Handles high cardinality better`,`Joins with business data`,`You design schema, partitioning and rollups`,`PromQL support is partial or via adapters`]}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Very high write throughput for append-only data`,`Compression to around 1-2 bytes per sample cuts storage cost by 10x or more`,`Cheap retention: drop whole time blocks instead of deleting rows`,`Built-in time functions: rate, downsampling, gap filling, quantiles`],cons:[`Cardinality explosion can exhaust memory quickly`,`Poor at updates, deletes and point lookups of individual records`,`Out-of-order and late data is harder to handle (Prometheus only added out-of-order ingestion in 2022)`,`Single-node systems like Prometheus need extra components for HA and long-term storage`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control cardinality`}),`: review label sets, drop or relabel high-cardinality labels at scrape time (`,t.jsx(n.code,{children:`metric_relabel_configs`}),`), and set per-tenant series limits.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`counters and histograms`}),`, not pre-computed averages; compute rates and quantiles at query time.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`raw data short and rollups long`}),`; set retention by business need, not "forever".`]}),`
`,t.jsxs(n.li,{children:[`Run Prometheus as an `,t.jsx(n.strong,{children:`HA pair`}),` and deduplicate in the long-term store.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`recording rules`}),` for expensive queries that dashboards run every few seconds.`]}),`
`,t.jsxs(n.li,{children:[`Monitor the monitor: `,t.jsx(n.code,{children:`prometheus_tsdb_head_series`}),`, WAL corruption, remote-write lag.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook`}),`: built Gorilla, an in-memory TSDB, whose compression scheme is now the industry default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),`: built M3, a distributed Prometheus-compatible TSDB, to handle billions of series.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloudflare and GitLab`}),`: run large Prometheus fleets with Thanos or Mimir for long-term storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IoT platforms`}),`: use InfluxDB or TimescaleDB to store sensor readings from millions of devices.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prometheus 3.0`}),` (November 2024) was the first major release in seven years: a new UI, native OTLP ingestion for OpenTelemetry metrics, UTF-8 metric and label names, and Remote Write 2.0 (experimental at launch) that sends metadata and native histograms more efficiently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native histograms`}),` in Prometheus replace many fixed `,t.jsx(n.code,{children:`le`}),` bucket series with one sparse, exponential histogram series, cutting cardinality for latency metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`InfluxDB 3`}),` was rewritten in Rust on Apache Arrow, DataFusion and Parquet; InfluxDB 3 Core (open source) and Enterprise became generally available in 2025, with SQL as a first-class query language.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timescale renamed itself TigerData`}),` in 2025; TimescaleDB remains the open-source PostgreSQL extension.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry`}),` has become the common way to emit metrics, and backends (Prometheus, Mimir, VictoriaMetrics, ClickHouse) increasingly accept OTLP directly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Object storage as the main tier`}),`: Mimir, Thanos and InfluxDB 3 keep long-term data in S3-compatible storage and treat local disk as a cache.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Time-series DB`}),t.jsx(n.th,{children:`Relational OLTP DB`}),t.jsx(n.th,{children:`Data warehouse`}),t.jsx(n.th,{children:`Log store`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main access`}),t.jsx(n.td,{children:`Append, range scan by time`}),t.jsx(n.td,{children:`Point reads, updates, transactions`}),t.jsx(n.td,{children:`Large analytical scans`}),t.jsx(n.td,{children:`Full-text search, filter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data shape`}),t.jsx(n.td,{children:`Numbers keyed by series + time`}),t.jsx(n.td,{children:`Normalised rows`}),t.jsx(n.td,{children:`Wide fact tables`}),t.jsx(n.td,{children:`Semi-structured text events`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical query`}),t.jsx(n.td,{children:`Rate over 5 min by service`}),t.jsx(n.td,{children:`Get order 42`}),t.jsx(n.td,{children:`Revenue by region per month`}),t.jsx(n.td,{children:`Find errors for trace ID`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Prometheus, InfluxDB`}),t.jsx(n.td,{children:`PostgreSQL, MySQL`}),t.jsx(n.td,{children:`Snowflake, BigQuery`}),t.jsx(n.td,{children:`Elasticsearch, Loki`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A TSDB is like a `,t.jsx(n.strong,{children:`ship's logbook`}),`. Every 15 minutes the crew writes speed, heading and weather on the next line, never erasing old lines. Because most lines look like the one above, you can write "same as above, plus 1 knot" instead of the whole line (delta compression). Old logbooks get summarised into a monthly report and the daily pages are archived (downsampling and retention). If someone started logging the name of every passenger on every line, the book would fill up in a day (cardinality explosion).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`Why not just store metrics in PostgreSQL or MySQL?`,children:[t.jsx(n.p,{children:`At small scale you can. At large scale a row-oriented B-tree store suffers:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write amplification`}),`: every insert updates B-tree pages and indexes; a TSDB appends sequentially.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage`}),`: a row with timestamp, series ID and value is 30+ bytes with overhead; a TSDB stores about 1-2 bytes per sample with Gorilla-style compression.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: deleting old rows is slow and causes bloat; a TSDB drops whole time blocks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queries`}),`: TSDBs have built-in functions for rates, rollups and quantiles.`]}),`
`]}),t.jsx(n.p,{children:`TimescaleDB is the middle ground: PostgreSQL with time partitioning and columnar compression.`})]}),`
`,t.jsxs(s,{q:`What is cardinality in a TSDB and how do you prevent cardinality explosion?`,children:[t.jsxs(n.p,{children:[`Cardinality is the number of unique series, which is the product of the distinct values of every label on a metric. Each series costs memory (index entry, head chunk), so unbounded labels like `,t.jsx(n.code,{children:`user_id`}),` or raw URLs can create millions of series and crash the TSDB.`]}),t.jsxs(n.p,{children:[`Prevention: only use bounded labels, normalise paths to route templates, drop labels with relabelling at scrape time, set per-tenant series limits in Mimir or VictoriaMetrics, track `,t.jsx(n.code,{children:`prometheus_tsdb_head_series`}),`, and use exemplars or traces for per-request detail.`]})]}),`
`,t.jsxs(s,{q:`Explain how Gorilla compression works.`,children:[t.jsx(n.p,{children:`Gorilla compresses timestamps and values separately per series:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timestamps`}),`: store the first timestamp, then the delta, then the delta of the delta. With regular scrape intervals the delta-of-delta is almost always 0, encoded in one bit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Values`}),`: XOR each float with the previous one. If identical, write a single 0 bit. Otherwise store only the meaningful bits between the leading and trailing zeros, reusing the previous window size when possible.`]}),`
`]}),t.jsx(n.p,{children:`The result is about 1.37 bytes per sample instead of 16. The trade-off is that chunks must be decoded sequentially, which is fine for time-range scans.`})]}),`
`,t.jsx(s,{q:`Walk through how Prometheus stores data on disk.`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Scraped samples are appended to the `,t.jsx(n.strong,{children:`WAL`}),` for crash recovery and to the `,t.jsx(n.strong,{children:`head block`}),` in memory.`]}),`
`,t.jsx(n.li,{children:`Each series has an open, Gorilla-encoded chunk; full chunks are memory-mapped to disk.`}),`
`,t.jsxs(n.li,{children:[`When the head covers about 3 hours, the oldest `,t.jsx(n.strong,{children:`2 hours are cut into an immutable block`}),`: chunk files, an inverted index of labels to series, and `,t.jsx(n.code,{children:`meta.json`}),`. The WAL is truncated.`]}),`
`,t.jsxs(n.li,{children:[`Background `,t.jsx(n.strong,{children:`compaction`}),` merges blocks into bigger ones to reduce files per query.`]}),`
`,t.jsx(n.li,{children:`Blocks older than retention (default 15 days) are deleted.`}),`
`,t.jsxs(n.li,{children:[`For durability beyond one node, `,t.jsx(n.strong,{children:`remote write`}),` ships samples from the WAL to Mimir, Thanos or VictoriaMetrics.`]}),`
`]})}),`
`,t.jsx(s,{q:`How would you design a metrics system for 10,000 services across many clusters?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Collection`}),`: Prometheus or an OpenTelemetry Collector or Grafana Alloy agent in each cluster, scraping local targets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingest`}),`: remote write to a horizontally scalable, multi-tenant store (Mimir, VictoriaMetrics cluster) with distributors, replication factor 3 and per-tenant limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage`}),`: recent data on ingesters, long-term blocks in object storage, compactors that merge and downsample.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query`}),`: query frontends with result caching and query splitting by time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alerting`}),`: rules evaluated close to the data, deduplicated through Alertmanager.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrails`}),`: cardinality limits, relabelling, and dashboards on series counts per team.`]}),`
`]})}),`
`,t.jsxs(s,{q:`What is downsampling and what do you lose by doing it?`,children:[t.jsx(n.p,{children:`Downsampling replaces raw samples with aggregates over a larger interval, for example min, max, sum and count per 5 minutes. It cuts storage and speeds up long-range queries.`}),t.jsx(n.p,{children:`You lose short spikes (a 10 second outage disappears into a 5 minute average unless you keep max), exact percentiles (you cannot average p99s correctly; keep histograms instead), and the ability to re-aggregate in arbitrary ways later. Keep sum and count, not just avg, so averages can be recomputed correctly.`})]}),`
`,t.jsxs(s,{q:`Pull versus push for metrics collection: what are the trade-offs?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Pull`}),` (Prometheus): the server scrapes targets. Easy to tell when a target is down (scrape fails), the server controls load, and targets need no knowledge of the backend. Harder for short-lived jobs and targets behind NAT.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Push`}),` (StatsD, OTLP, InfluxDB line protocol, remote write): clients send data. Works for batch jobs, serverless and edge devices, but the backend must defend against floods and cannot easily tell a dead target from a quiet one. Many setups combine both: pull locally, push to the central store.`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A TSDB is an `,t.jsx(n.strong,{children:`append-optimised, heavily compressed, time-partitioned`}),` store. In interviews, cover the data model (metric, labels, timestamp, value), the WAL plus in-memory head plus immutable blocks write path, Gorilla compression, retention and downsampling, and above all `,t.jsx(n.strong,{children:`cardinality control`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};