import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Batch vs Stream Processing`,summary:`Process data in big scheduled chunks or continuously as it arrives, and how windows, watermarks and checkpoints make streaming correct.`,level:`Intermediate`,tags:[`batch`,`stream`,`Spark`,`Flink`,`Kafka Streams`,`watermarks`,`windows`,`Lambda`,`Kappa`,`MapReduce`],order:10};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Batch`}),` processing runs a job over a bounded, complete dataset (last night's logs) and is simple, cheap and easy to rerun, but results are hours old. `,t.jsx(n.strong,{children:`Stream`}),` processing handles an unbounded flow of events one by one or in small groups, giving results in seconds, but it must deal with out-of-order data, state and failures while running forever. Windows, watermarks and checkpoints are the tools that make streaming results correct.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch processing`}),`: input is `,t.jsx(n.strong,{children:`bounded`}),` (a known set of files or table partitions). A job reads all of it, computes, writes output and exits. Examples: Hadoop MapReduce, Apache Spark, dbt models in a warehouse, Hive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stream processing`}),`: input is `,t.jsx(n.strong,{children:`unbounded`}),` (events keep arriving). A long-running job processes each event as it comes and updates results continuously. Examples: Apache Flink, Kafka Streams, Spark Structured Streaming, Google Cloud Dataflow (Apache Beam).`]}),`
`]}),`
`,t.jsx(n.p,{children:`A useful view: a batch is just a stream that happens to end. Modern engines (Flink, Beam, Spark) use one programming model for both.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Same events, two ways to process them
flowchart LR
  E["Events: clicks, orders, logs"] --> K[("Kafka topic")]
  K --> S["Stream job: Flink, always running"]
  S --> R["Live results in seconds"]
  K --> L[("Data lake: S3 / Iceberg files")]
  L --> B["Batch job: Spark, runs nightly"]
  B --> W["Reports, hours old"]
`})}),`
`,t.jsx(n.h2,{id:`batch-processing`,children:`Batch processing`}),`
`,t.jsx(n.h3,{id:`mapreduce`,children:`MapReduce`}),`
`,t.jsx(n.p,{children:`MapReduce (Google, 2004; open-sourced as Hadoop) splits a job into:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Map`}),`: each worker reads a chunk of input and emits key/value pairs, for example `,t.jsx(n.code,{children:`(page, 1)`}),` per click.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shuffle`}),`: pairs are partitioned by key and moved across the network so all values for one key reach one reducer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reduce`}),`: each reducer combines values per key, for example sums counts.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Intermediate results are written to disk between stages. That makes it fault tolerant (rerun a failed task from its input) but slow for multi-step jobs.`}),`
`,t.jsx(n.h3,{id:`spark`,children:`Spark`}),`
`,t.jsxs(n.p,{children:[`Spark keeps intermediate data `,t.jsx(n.strong,{children:`in memory`}),` where possible and plans the whole job as a DAG of stages, so multi-step pipelines and iterative jobs (machine learning) run far faster than chained MapReduce. Lost partitions are recomputed from their lineage. Spark SQL and DataFrames made it the default engine for large batch ETL, alongside SQL warehouses like Snowflake, BigQuery and Databricks SQL.`]}),`
`,t.jsxs(n.p,{children:[`Batch strengths: the input is complete, so results are `,t.jsx(n.strong,{children:`deterministic and easy to rerun`}),`. Fix a bug, rerun the job for the affected days, overwrite the output partitions. That is still the simplest way to get correct numbers.`]}),`
`,t.jsx(n.h2,{id:`stream-processing`,children:`Stream processing`}),`
`,t.jsxs(n.p,{children:[`A stream job reads from a log like Kafka or Kinesis, keeps `,t.jsx(n.strong,{children:`state`}),` (counts, joins, sessions) in the operators, and emits results continuously.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Engine`}),t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`State and recovery`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache Flink`}),t.jsx(n.td,{children:`True per-event streaming`}),t.jsx(n.td,{children:`Local state (RocksDB, or remote state in Flink 2.x), distributed checkpoints to S3 or HDFS`}),t.jsx(n.td,{children:`Strongest event-time and windowing support; SQL and DataStream APIs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka Streams`}),t.jsx(n.td,{children:`Library inside your app, no cluster`}),t.jsx(n.td,{children:`Local RocksDB state backed by Kafka changelog topics`}),t.jsx(n.td,{children:`Kafka in, Kafka out; scale by running more app instances`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spark Structured Streaming`}),t.jsx(n.td,{children:`Micro-batches (default), each a small Spark job`}),t.jsx(n.td,{children:`Checkpointed offsets and state to a checkpoint directory`}),t.jsx(n.td,{children:`Same DataFrame API as batch; latency typically sub-second to seconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache Beam / Dataflow`}),t.jsx(n.td,{children:`Unified model, many runners`}),t.jsx(n.td,{children:`Depends on runner`}),t.jsx(n.td,{children:`Origin of the windows, watermarks and triggers model`})]})]})]}),`
`,t.jsx(n.h2,{id:`event-time-vs-processing-time`,children:`Event time vs processing time`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event time`}),`: when the event actually happened, stamped by the device or producer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Processing time`}),`: when the stream job sees it.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`They differ, sometimes a lot: a phone in a tunnel sends its clicks five minutes late; a Kafka partition lags; a job restarts and replays an hour of data. If you group by processing time, a replay or a delay puts events in the wrong bucket and results change from run to run. `,t.jsx(n.strong,{children:`Group by event time`}),` for correct, reproducible results, and accept that you must decide how long to wait for stragglers.`]}),`
`,t.jsx(n.h2,{id:`windows`,children:`Windows`}),`
`,t.jsx(n.p,{children:`Aggregations over an infinite stream need finite groups, called windows.`}),`
`,t.jsx(i,{items:[{title:`Tumbling`,tagline:`Fixed size, no overlap`,points:[`Every event belongs to exactly one window`,`Example: clicks per page per minute`,`12:00 to 12:01, 12:01 to 12:02, and so on`]},{title:`Sliding (hopping)`,tagline:`Fixed size, overlapping`,points:[`Size 10 min, slide 1 min: a new window starts every minute`,`An event belongs to several windows`,`Example: moving average, error rate in the last 10 minutes`]},{title:`Session`,tagline:`Gap-based, per key`,points:[`A window closes after N minutes of inactivity for that key`,`Window lengths vary`,`Example: user browsing sessions with a 30 min gap`]}]}),`
`,t.jsx(n.h2,{id:`watermarks-and-late-data`,children:`Watermarks and late data`}),`
`,t.jsxs(n.p,{children:[`A window over event time can only be finalised once the job believes no more events for it will arrive. A `,t.jsx(n.strong,{children:`watermark`}),` is that belief: a timestamp `,t.jsx(n.code,{children:`W`}),` carried through the stream meaning "I expect no more events with event time earlier than W". When the watermark passes a window's end, the window fires.`]}),`
`,t.jsxs(n.p,{children:[`A common strategy is `,t.jsx(n.strong,{children:`bounded out-of-orderness`}),`: watermark = highest event time seen minus a fixed delay (say 5 seconds).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Watermark decides when the 12:00 to 12:01 window fires
sequenceDiagram
  autonumber
  participant K as Kafka
  participant F as Flink window operator
  participant D as Dashboard sink
  K->>F: click ts=12:00:40
  K->>F: click ts=12:00:58
  K->>F: click ts=12:00:51 (out of order, still on time)
  K->>F: click ts=12:01:05
  Note over F: watermark = 12:01:05 - 5s = 12:01:00, window closes
  F->>D: page=/home count=3 for 12:00
  K->>F: click ts=12:00:59 arrives at 12:01:30 (late)
  Note over F: within allowed lateness, re-fire with updated count
  F->>D: page=/home count=4 for 12:00 (update)
`})}),`
`,t.jsxs(n.p,{children:[`Choices for `,t.jsx(n.strong,{children:`late data`}),` (events behind the watermark):`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop`}),` it (default in many engines).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Allowed lateness`}),`: keep window state a bit longer and emit an `,t.jsx(n.strong,{children:`updated`}),` result. Sinks must handle updates, ideally as idempotent upserts keyed by window and key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Side output`}),`: route late events to a separate stream for later correction by a batch job.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The trade-off is fixed: a longer watermark delay means more complete results but higher latency; a shorter one means faster results that miss more stragglers.`}),`
`,t.jsx(n.h2,{id:`state-checkpoints-and-exactly-once`,children:`State, checkpoints and exactly-once`}),`
`,t.jsx(n.p,{children:`Stream jobs are stateful (counts per window, join buffers, session data) and run for months, so they must survive crashes without losing or double-counting.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Flink checkpoints`}),` use the Chandy-Lamport style snapshot: the job injects `,t.jsx(n.strong,{children:`barriers`}),` into the stream at the sources. When an operator has received the barrier on all inputs, it snapshots its state to durable storage (S3, HDFS). A completed checkpoint contains the `,t.jsx(n.strong,{children:`source offsets and all operator state`}),` at one consistent point. On failure, Flink restores the last checkpoint and rewinds Kafka to the saved offsets.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Checkpoint barrier flows with the data; state + offsets saved together
flowchart LR
  SRC["Kafka source: offsets"] -->|"barrier n"| OP["Window operator: counts"]
  OP -->|"barrier n"| SNK["Sink"]
  SRC -. "snapshot offsets" .-> CP[("Checkpoint n on S3")]
  OP -. "snapshot state" .-> CP
  SNK -. "pre-commit transaction" .-> CP
`})}),`
`,t.jsxs(n.p,{children:[`That gives `,t.jsx(n.strong,{children:`exactly-once state`}),` inside the job. End-to-end exactly-once also needs the sink to cooperate:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional sinks`}),`: Flink's two-phase commit sink (Kafka transactions) only commits output when the checkpoint completes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent sinks`}),`: upsert by a deterministic key (window start plus page), so replayed output overwrites instead of duplicating.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka Streams`}),`: `,t.jsx(n.code,{children:`processing.guarantee=exactly_once_v2`}),` commits output records, changelog updates and input offsets in one Kafka transaction.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`code-example-tumbling-window-with-watermark-in-flink`,children:`Code example: tumbling window with watermark in Flink`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`WatermarkStrategy<Click> wm = WatermarkStrategy
    .<Click>forBoundedOutOfOrderness(Duration.ofSeconds(5))
    .withTimestampAssigner((click, kafkaTs) -> click.eventTimeMillis);

DataStream<Click> clicks = env.fromSource(kafkaSource, wm, "clicks");

clicks
    .keyBy(click -> click.page)
    .window(TumblingEventTimeWindows.of(Duration.ofMinutes(1)))
    .allowedLateness(Duration.ofMinutes(1))
    .sideOutputLateData(lateClicks)          // anything later still goes somewhere
    .aggregate(new CountClicks(), new ToPageCount())
    .sinkTo(redisUpsertSink);                // key = page + window start, so re-fires overwrite

env.enableCheckpointing(30_000);              // checkpoint every 30 s
`})}),`
`,t.jsx(c,{title:`Clickstream to live dashboard with a 1-minute tumbling window`,height:380,nodes:[{id:`web`,label:`Web app`,sub:`click collector`,x:9,y:50,kind:`client`},{id:`kafka`,label:`Kafka`,sub:`topic clicks`,x:32,y:50,kind:`queue`},{id:`flink`,label:`Flink job`,sub:`keyBy page, 1 min`,x:56,y:50,kind:`worker`},{id:`s3`,label:`S3`,sub:`checkpoints`,x:56,y:86,kind:`db`},{id:`redis`,label:`Redis`,sub:`live dashboard`,x:86,y:20,kind:`cache`},{id:`ch`,label:`ClickHouse`,sub:`ReplacingMergeTree`,x:86,y:80,kind:`db`}],steps:[{from:`web`,to:`kafka`,label:`produce page=/home ts=12:00:58`,detail:`The collector writes each click to Kafka, keyed by user so one user stays in order on one partition. The event carries its own event time.`},{from:`kafka`,to:`flink`,label:`poll partition 3, offset 88120`,detail:`The Flink Kafka source pulls records and assigns timestamps from the event, not from the clock.`},{from:`flink`,to:`flink`,label:`add to window 12:00 to 12:01`,detail:`The click is keyed by page and counted in the 12:00 tumbling window state, held in RocksDB.`},{from:`flink`,to:`flink`,label:`event 12:01:05, watermark 12:01:00`,detail:`With a 5 second out-of-orderness bound, the watermark now passes the end of the 12:00 window, so the window fires.`},{from:`flink`,to:`redis`,label:`HSET dash:1200 /home 4120`,tone:`ok`,detail:`The dashboard key is overwritten, not incremented, so a replay after a failure writes the same value again.`},{from:`flink`,to:`ch`,label:`INSERT page_counts (1200, /home, 4120)`,tone:`ok`,detail:`Rows for history and ad-hoc queries. ReplacingMergeTree keyed by window and page collapses re-fired rows.`},{from:`flink`,to:`s3`,label:`checkpoint 42: offsets + state`,detail:`Barriers flow through the job. Kafka offsets and window state are saved together, so a restart resumes from one consistent point.`},{from:`web`,to:`kafka`,label:`late click ts=12:00:59 at 12:01:30`,tone:`warn`,detail:`A phone reconnects and sends a click that is behind the watermark.`},{from:`flink`,to:`flink`,label:`within allowed lateness: re-fire`,tone:`warn`,detail:`The window state is still kept for one more minute, so Flink updates the count instead of dropping the event.`},{from:`flink`,to:`redis`,label:`HSET dash:1200 /home 4121`,tone:`ok`,detail:`The corrected value replaces the old one. The dashboard now matches what a batch recount would give.`}]}),`
`,t.jsx(n.h2,{id:`lambda-vs-kappa-architecture`,children:`Lambda vs Kappa architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lambda runs two pipelines; Kappa runs one and replays the log to recompute
flowchart TB
  subgraph LAMBDA ["Lambda architecture"]
    direction LR
    I1["Events"] --> BL["Batch layer: Spark over all data"]
    I1 --> SL["Speed layer: Flink, recent data"]
    BL --> SV["Serving layer merges both"]
    SL --> SV
  end
  subgraph KAPPA ["Kappa architecture"]
    direction LR
    I2["Events"] --> LOG[("Kafka log, long retention")]
    LOG --> SP["One stream job"]
    LOG -. "replay from offset 0 for v2" .-> SP2["New job version"]
    SP --> OUT["Serving store"]
    SP2 --> OUT
  end
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lambda`}),` (Nathan Marz): a batch layer recomputes accurate views over all data, a speed layer covers the last few hours with approximate streaming results, and the serving layer merges them. Robust, but you write and maintain the same logic `,t.jsx(n.strong,{children:`twice`}),`, in two systems, and the two can disagree.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kappa`}),` (Jay Kreps): only a stream layer. To reprocess, deploy a new version of the job that replays the log from the beginning (or from a tiered or lakehouse copy), then switch readers over. One codebase, but you need long log retention and a stream engine trusted for correctness.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Many teams today run a practical hybrid: streaming for fresh results, plus the same SQL or Beam/Flink code run in batch mode over lakehouse tables (Iceberg, Delta, Hudi) for backfills.`}),`
`,t.jsx(n.h2,{id:`batch-vs-stream-comparison`,children:`Batch vs stream comparison`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Batch`}),t.jsx(n.th,{children:`Stream`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input`}),t.jsx(n.td,{children:`Bounded, complete`}),t.jsx(n.td,{children:`Unbounded, arrives continuously`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Minutes to hours`}),t.jsx(n.td,{children:`Milliseconds to seconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical engines`}),t.jsx(n.td,{children:`Spark, MapReduce, dbt, warehouse SQL`}),t.jsx(n.td,{children:`Flink, Kafka Streams, Spark Structured Streaming, Beam`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Correctness`}),t.jsx(n.td,{children:`Easy: all data present, rerun on bug`}),t.jsx(n.td,{children:`Harder: out-of-order data, watermarks, late events`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State`}),t.jsx(n.td,{children:`Recomputed per run`}),t.jsx(n.td,{children:`Long-lived, checkpointed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failure handling`}),t.jsx(n.td,{children:`Retry failed tasks or rerun job`}),t.jsx(n.td,{children:`Restore checkpoint, rewind offsets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost`}),t.jsx(n.td,{children:`Cheap, can use spot capacity, runs and stops`}),t.jsx(n.td,{children:`Always-on resources`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Best for`}),t.jsx(n.td,{children:`Reports, ML training, backfills, billing reconciliation`}),t.jsx(n.td,{children:`Fraud detection, alerts, live dashboards, real-time features`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Stream: fresh results in seconds, enabling fraud checks, alerts and live features`,`Stream: spreads compute evenly instead of nightly peaks`,`Batch: simple, deterministic and easy to backfill or rerun`,`Batch: cheapest per record for large historical jobs`],cons:[`Stream: harder correctness (event time, late data, exactly-once sinks)`,`Stream: long-running stateful jobs need careful upgrades and state migration`,`Batch: results are stale by hours; not usable for real-time decisions`,`Running both (Lambda) duplicates logic and creates mismatched numbers`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Start with `,t.jsx(n.strong,{children:`batch`}),` unless the business genuinely needs results in seconds or minutes.`]}),`
`,t.jsxs(n.li,{children:[`In streaming, always use `,t.jsx(n.strong,{children:`event time`}),` and choose an explicit watermark delay and late-data policy.`]}),`
`,t.jsxs(n.li,{children:[`Make sinks `,t.jsx(n.strong,{children:`idempotent`}),` (upsert by window and key) or transactional, so replays after failure are harmless.`]}),`
`,t.jsxs(n.li,{children:[`Size `,t.jsx(n.strong,{children:`Kafka retention`}),` to cover the longest replay you might need, or keep a lakehouse copy for backfills.`]}),`
`,t.jsxs(n.li,{children:[`Monitor `,t.jsx(n.strong,{children:`consumer lag, checkpoint duration and state size`}),`; growing state usually means a missing TTL or a window that never closes.`]}),`
`,t.jsx(n.li,{children:`Keep one definition of business logic (shared SQL, Beam or Flink code run in both modes) to avoid Lambda-style drift.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber, Netflix, Alibaba`}),`: large Flink deployments for real-time pricing, fraud and monitoring; Alibaba runs Flink at very large scale for Singles' Day dashboards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn`}),`: created Kafka, and its engineers (Jay Kreps) proposed the Kappa architecture.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banks and payment companies`}),`: streaming fraud scoring on each transaction, with nightly batch reconciliation of the ledger.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Analytics teams everywhere`}),`: nightly Spark or dbt jobs build warehouse tables, while a Flink or Kafka Streams pipeline feeds a live ClickHouse or Druid dashboard.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Flink 2.0`}),` (March 2025) is the first major version since 1.0 in 2016: disaggregated state storage (state kept in remote object storage instead of only local disk) for faster rescaling and recovery, removal of the old DataSet API in favour of unified batch and stream APIs, and further work on materialized tables in Flink SQL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Spark 4.0`}),` (2025) added `,t.jsx(n.code,{children:`transformWithState`}),`, a more flexible API for custom stateful logic in Structured Streaming, plus a state data source for inspecting streaming state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.0`}),` (2025) runs only in KRaft mode, with ZooKeeper removed, which simplifies the log layer every streaming pipeline depends on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Streaming into the lakehouse`}),`: writing streams directly into Apache Iceberg tables became a mainstream pattern, with products such as Confluent Tableflow exposing Kafka topics as Iceberg tables so batch engines can query the same data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Streaming databases`}),` such as RisingWave and Materialize offer incrementally maintained SQL views, letting teams write streaming jobs as plain SQL.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Batch`}),` is the postal service collecting all letters during the day and sorting them overnight: efficient, complete, but you only see results tomorrow. `,t.jsx(n.strong,{children:`Stream`}),` is a live news ticker: every event shows up within seconds. A watermark is the editor saying "we will wait five more seconds for reporters to call in, then publish the minute's headline", and a late call becomes a correction.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`When would you choose batch over stream processing, and vice versa?`,children:t.jsxs(n.p,{children:[`Choose `,t.jsx(n.strong,{children:`batch`}),` when results can be hours old: reports, billing reconciliation, ML training, backfills. It is simpler, cheaper and easy to rerun. Choose `,t.jsx(n.strong,{children:`streaming`}),` when value decays fast: fraud detection, alerting, live dashboards, recommendations from recent activity, or real-time features for ML. Many systems use both: streaming for freshness and batch for backfills and reconciliation.`]})}),`
`,t.jsx(s,{q:`What is the difference between event time and processing time, and why does it matter?`,children:t.jsx(n.p,{children:`Event time is when the event happened at the source; processing time is when the engine handles it. Network delays, offline devices, lag and replays make them differ. Aggregating by processing time gives results that change with delays and replays. Aggregating by event time gives correct and reproducible results, at the cost of having to decide how long to wait for late events (watermarks).`})}),`
`,t.jsx(s,{q:`Explain tumbling, sliding and session windows with an example of each.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tumbling`}),`: fixed, non-overlapping. Orders per minute; each order is in exactly one window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sliding or hopping`}),`: fixed size, overlapping. Error rate over the last 10 minutes, updated every minute; one event is counted in up to 10 windows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session`}),`: per key, closed after a gap of inactivity. A user's browsing session ends after 30 minutes without clicks; window lengths vary by user.`]}),`
`]})}),`
`,t.jsx(s,{q:`What is a watermark, and how do you handle late data?`,children:t.jsxs(n.p,{children:[`A watermark is a moving timestamp that says the job expects no more events older than it. When it passes a window's end, the window emits its result. A typical strategy is max event time seen minus a fixed bound. Late events (behind the watermark) can be dropped, accepted within an `,t.jsx(n.strong,{children:`allowed lateness`}),` that re-emits an updated result, or sent to a `,t.jsx(n.strong,{children:`side output`}),` for later correction. Longer delays give more complete results but higher latency.`]})}),`
`,t.jsx(s,{q:`How does Flink achieve exactly-once processing after a failure?`,children:t.jsx(n.p,{children:`Flink takes periodic distributed snapshots. Sources inject checkpoint barriers into the stream; each operator snapshots its state when the barrier has arrived on all inputs, and sources record their Kafka offsets. A completed checkpoint is one consistent cut of offsets plus all state. After a crash, Flink restores that state and rewinds the sources to the saved offsets, so every event affects state exactly once. For end-to-end exactly-once the sink must be transactional (two-phase commit tied to checkpoints, as with Kafka transactions) or idempotent (upserts keyed deterministically).`})}),`
`,t.jsx(s,{q:`Compare the Lambda and Kappa architectures.`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Lambda`}),` runs a batch layer for accurate results over all data and a speed layer for recent data, merged at serving time. It is robust but duplicates logic in two systems that can disagree. `,t.jsx(n.strong,{children:`Kappa`}),` uses a single stream pipeline over a replayable log; reprocessing means running a new job version from the start of the log and switching over. It has one codebase but needs long retention and a stream engine trusted for correctness. Modern unified engines and lakehouse tables have made Kappa-style or hybrid setups the common choice.`]})}),`
`,t.jsx(s,{q:`Design a real-time dashboard showing page views per minute.`,children:t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Clients or a collector produce click events with event time into a Kafka topic, partitioned for parallelism.`}),`
`,t.jsx(n.li,{children:`A Flink job reads with a bounded out-of-orderness watermark (a few seconds), keys by page and counts in 1-minute tumbling event-time windows, with a small allowed lateness and a side output for later events.`}),`
`,t.jsx(n.li,{children:`Results are upserted into Redis for the live view and into ClickHouse (ReplacingMergeTree keyed by window and page) for history, so re-fires and replays overwrite instead of double counting.`}),`
`,t.jsx(n.li,{children:`Checkpoints every 30 seconds to S3 give recovery with exactly-once state.`}),`
`,t.jsx(n.li,{children:`Monitor consumer lag, checkpoint duration and late-event counts; a nightly batch job can reconcile counts from the lake.`}),`
`]})}),`
`,t.jsx(s,{q:`Is Spark Structured Streaming true streaming? How is it different from Flink?`,children:t.jsxs(n.p,{children:[`By default it runs `,t.jsx(n.strong,{children:`micro-batches`}),`: every trigger it plans and runs a small batch job over new data, which gives latency in the sub-second to seconds range and lets it reuse the Spark SQL engine and DataFrame API. Flink processes `,t.jsx(n.strong,{children:`each record as it arrives`}),` through long-running operators, so it can reach lower latency and has richer event-time features (flexible windows, timers, per-key state). Both support watermarks, checkpointing and exactly-once with suitable sinks; the choice usually comes down to latency needs and whether the team is already on Spark.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Batch is bounded, simple and late; streaming is unbounded, fresh and harder to get right. In interviews: say `,t.jsx(n.strong,{children:`event time`}),`, pick a `,t.jsx(n.strong,{children:`window`}),` type, explain the `,t.jsx(n.strong,{children:`watermark and late-data policy`}),`, show `,t.jsx(n.strong,{children:`checkpoints plus idempotent or transactional sinks`}),` for exactly-once, and justify Lambda vs Kappa.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};