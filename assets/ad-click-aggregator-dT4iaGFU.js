import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design an Ad Click Aggregator`,summary:`A full system design walkthrough for aggregating ad clicks at scale: click ingestion and redirects, deduplication and fraud filtering, exactly-once stream aggregation, tumbling windows, late events and watermarks, an OLAP store for queries, and reconciliation with a batch pipeline.`,level:`Advanced`,tags:[`HLD`,`ad click aggregation`,`stream processing`,`Flink`,`Kafka`,`exactly-once`,`watermarks`,`tumbling window`,`OLAP`,`ClickHouse`,`Druid`,`reconciliation`,`lambda`],order:24};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An ad click aggregator turns a firehose of raw clicks into accurate counts per ad, campaign and advertiser per minute, because `,t.jsx(n.strong,{children:`advertisers are billed on them`}),`. Clicks are logged durably to `,t.jsx(n.strong,{children:`Kafka`}),` at the redirect, `,t.jsx(n.strong,{children:`deduplicated`}),` by click ID and `,t.jsx(n.strong,{children:`filtered for fraud`}),`, then counted by a `,t.jsx(n.strong,{children:`stream processor`}),` (for example Flink) in `,t.jsx(n.strong,{children:`one-minute tumbling windows`}),` keyed by ad. `,t.jsx(n.strong,{children:`Event time with watermarks`}),` decides when a window is complete, and `,t.jsx(n.strong,{children:`allowed lateness`}),` plus updates handle stragglers. `,t.jsx(n.strong,{children:`Checkpoints and transactional or idempotent sinks`}),` give exactly-once results in an `,t.jsx(n.strong,{children:`OLAP store`}),` (ClickHouse, Druid, Pinot) that serves dashboards. A `,t.jsx(n.strong,{children:`daily batch job`}),` over the raw log recomputes everything and `,t.jsx(n.strong,{children:`reconciles`}),` with the stream, and the batch number is what billing trusts.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`When a user clicks an ad, the ad platform records the click, redirects the user to the advertiser's site, and later reports and bills the advertiser. An `,t.jsx(n.strong,{children:`ad click aggregator`}),` is the pipeline that ingests those click events and produces queryable aggregates such as "clicks per ad per minute", "clicks per campaign per country per hour" and "spend so far today", used by advertiser dashboards, budget pacing (stop serving when a budget is spent) and billing. It is a commonly reported big-tech interview question because it combines high throughput, streaming semantics and money-grade correctness.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Record clicks`}),` at the click redirect endpoint and send the user on to the advertiser's landing page.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregate`}),` clicks per `,t.jsx(n.code,{children:`ad_id`}),` per minute, with rollups to campaign, advertiser, country and device, and hourly and daily granularity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query`}),` aggregates for a time range and filters, for advertiser dashboards (last minutes to last year).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feed budget pacing`}),` with near-real-time spend per campaign.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filter`}),` invalid traffic: duplicates, bots, click fraud.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Produce billing data`}),` that is exact and auditable.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: 10B clicks per day, peaks of about 1M clicks per second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: redirect p99 under 50 ms; aggregates visible within about 1 minute for dashboards and pacing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correctness`}),`: no lost clicks, no double counts. Billing numbers must be exact and reproducible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: raw clicks kept for months for audit and recomputation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: the redirect must never fail because the analytics pipeline is slow.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Ad serving, auctions and targeting.`}),`
`,t.jsx(n.li,{children:`Impression tracking (similar pipeline, larger volume).`}),`
`,t.jsx(n.li,{children:`Conversion attribution (post-click purchases) beyond a mention.`}),`
`,t.jsxs(n.li,{children:[`Advertiser invoicing and payment collection. See `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10B clicks per day, 2M active ads, raw click event about 500 bytes (IDs, user and device info, IP, user agent, timestamps), aggregate row about 100 bytes.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average click rate`}),t.jsx(n.td,{children:`10B / 86,400 s`}),t.jsx(n.td,{children:`about 115K per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak`}),t.jsx(n.td,{children:`5x to 10x`}),t.jsx(n.td,{children:`about 1M per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw ingest bandwidth`}),t.jsx(n.td,{children:`1M x 500 B`}),t.jsx(n.td,{children:`about 500 MB per second at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw storage per day`}),t.jsx(n.td,{children:`10B x 500 B`}),t.jsx(n.td,{children:`about 5 TB, about 150 TB per month before compression`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Minute aggregates`}),t.jsx(n.td,{children:`2M ads x 1,440 minutes, only active pairs`}),t.jsx(n.td,{children:`at most about 3B rows per day, realistically far fewer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dedup state`}),t.jsx(n.td,{children:`click IDs for a 24 h window, 10B x about 16 B`}),t.jsx(n.td,{children:`about 160 GB, partitioned across tasks`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~1M/s`,label:`peak clicks`},{value:`~5 TB/day`,label:`raw click log`},{value:`1 min`,label:`tumbling window granularity`},{value:`under 50 ms`,label:`redirect p99`},{value:`T+1`,label:`billing-grade reconciliation`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Click redirect (user browser -> click service)
GET /c?ad=ad_123&imp=imp_9f2&sig=8c1e...&dest=https%3A%2F%2Fshop.example%2Fsale
302 Found
Location: https://shop.example/sale?click_id=clk_7a91

# Aggregation query (advertiser dashboard -> query service)
GET /v1/aggregates?advertiser=adv_5&groupBy=campaign,country&granularity=hour
    &from=2026-12-30T00:00Z&to=2026-12-31T00:00Z&filter=valid

200 OK
{ "rows": [ { "campaign": "cmp_1", "country": "IN", "hour": "2026-12-30T10:00Z",
              "clicks": 18233, "invalidClicks": 412, "spendMicros": 9116500000 } ],
  "dataFreshness": "2026-12-31T10:14:00Z", "final": false }

# Budget pacing (internal) -> streamed, not polled
topic: spend.by_campaign   key: campaign_id   value: { campaign_id, minute, spendMicros }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The click URL carries a `,t.jsx(n.strong,{children:`signed impression ID`}),`, so a click can be tied to a real ad impression and forged clicks are rejected.`]}),`
`,t.jsxs(n.li,{children:[`The click service generates a unique `,t.jsx(n.strong,{children:`click ID`}),` and logs the event before redirecting.`]}),`
`,t.jsxs(n.li,{children:[`Money is in `,t.jsx(n.strong,{children:`integer micros`}),` of the currency, never floats.`]}),`
`,t.jsxs(n.li,{children:[`Query responses state `,t.jsx(n.strong,{children:`freshness`}),` and whether the numbers are `,t.jsx(n.strong,{children:`final`}),` (reconciled) or provisional.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Shape`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`Kafka `,t.jsx(n.code,{children:`clicks.raw`})]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`click_id`}),`, `,t.jsx(n.code,{children:`impression_id`}),`, `,t.jsx(n.code,{children:`ad_id`}),`, `,t.jsx(n.code,{children:`user_id`}),`, `,t.jsx(n.code,{children:`ip`}),`, `,t.jsx(n.code,{children:`ua`}),`, `,t.jsx(n.code,{children:`event_ts`}),`, `,t.jsx(n.code,{children:`ingest_ts`})]}),t.jsxs(n.td,{children:[`Partitioned by `,t.jsx(n.code,{children:`ad_id`}),` or `,t.jsx(n.code,{children:`click_id`}),`, retained 7 days`]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`Data lake `,t.jsx(n.code,{children:`clicks/date=/hour=`})]}),t.jsx(n.td,{children:`Parquet copy of raw clicks`}),t.jsx(n.td,{children:`Retained for months or years, source for batch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stream state`}),t.jsxs(n.td,{children:[`dedup set of `,t.jsx(n.code,{children:`click_id`}),`, open window counts per ad`]}),t.jsx(n.td,{children:`Checkpointed`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`OLAP `,t.jsx(n.code,{children:`ad_clicks_minute`})]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`minute`}),`, `,t.jsx(n.code,{children:`ad_id`}),`, `,t.jsx(n.code,{children:`campaign_id`}),`, `,t.jsx(n.code,{children:`advertiser_id`}),`, `,t.jsx(n.code,{children:`country`}),`, `,t.jsx(n.code,{children:`device`}),`, `,t.jsx(n.code,{children:`clicks`}),`, `,t.jsx(n.code,{children:`invalid_clicks`}),`, `,t.jsx(n.code,{children:`spend_micros`})]}),t.jsx(n.td,{children:`Columnar, partitioned by day, sorted by advertiser and time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OLAP rollups`}),t.jsx(n.td,{children:`hourly and daily tables`}),t.jsx(n.td,{children:`Precomputed for long ranges`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recon table`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(date, ad_id)`}),`, `,t.jsx(n.code,{children:`stream_count`}),`, `,t.jsx(n.code,{children:`batch_count`}),`, `,t.jsx(n.code,{children:`diff`}),`, `,t.jsx(n.code,{children:`status`})]}),t.jsx(n.td,{children:`Drives corrections`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- ClickHouse style minute table; ReplacingMergeTree keeps the latest version per key,
-- so re-emitted window results replace earlier ones instead of adding to them
CREATE TABLE ad_clicks_minute (
  minute         DateTime,
  advertiser_id  UInt64,
  campaign_id    UInt64,
  ad_id          UInt64,
  country        LowCardinality(String),
  device         LowCardinality(String),
  clicks         UInt64,
  invalid_clicks UInt64,
  spend_micros   UInt64,
  version        UInt64
) ENGINE = ReplacingMergeTree(version)
PARTITION BY toYYYYMMDD(minute)
ORDER BY (advertiser_id, campaign_id, ad_id, country, device, minute);
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Edge
    U(["User browser"])
    CS["Click service · redirect"]
  end
  subgraph Ingest
    K1[["Kafka · clicks.raw"]]
  end
  subgraph Stream["Stream path"]
    DD["Dedup and validate"]
    FR["Fraud scoring"]
    AGG["Windowed aggregation · 1 min"]
    K2[["Kafka · aggregates"]]
  end
  subgraph Serve
    OLAP[("OLAP store · ClickHouse or Druid")]
    QS["Query service"]
    PACE["Budget pacing"]
  end
  subgraph Batch["Batch path"]
    LAKE[("Data lake · raw Parquet")]
    BJ["Daily batch job · Spark"]
    REC["Reconciliation"]
    BILL[("Billing ledger")]
  end
  U --> CS
  CS -- "302" --> U
  CS --> K1
  K1 --> DD
  DD --> FR
  FR --> AGG
  AGG --> K2
  K2 --> OLAP
  K2 --> PACE
  OLAP --> QS
  K1 --> LAKE
  LAKE --> BJ
  BJ --> REC
  OLAP --> REC
  REC --> OLAP
  REC --> BILL
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Click service`}),`: verifies the signature, assigns `,t.jsx(n.code,{children:`click_id`}),`, produces to Kafka with `,t.jsx(n.code,{children:`acks=all`}),`, and returns the 302. If Kafka is slow, it writes to a local disk buffer and still redirects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedup and validate`}),`: drops exact duplicates by `,t.jsx(n.code,{children:`click_id`}),` and replays of the same impression.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fraud scoring`}),`: rules and models mark clicks invalid; invalid clicks are counted separately, not dropped silently, for transparency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Windowed aggregation`}),`: counts by key per one-minute event-time window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OLAP store`}),`: serves arbitrary slices and rollups for dashboards. See `,t.jsx(n.a,{href:`#/data-storage/data-warehouses-lakehouses`,children:`Data warehouses and lakehouses`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch path`}),`: recomputes from the immutable raw log and reconciles.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-click-ingestion`,children:`Step 6: Deep dive: click ingestion`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log first, redirect second`}),`, but never block the redirect on the pipeline. The producer uses an async send with a small local buffer. A typical design spools to local disk if the broker is unreachable and ships later.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Click ID`}),`: generated at the edge (for example a time-ordered unique ID, see `,t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID generator`}),`). It is the idempotency key for the whole pipeline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Producer settings`}),`: idempotent producer, `,t.jsx(n.code,{children:`acks=all`}),`, replication factor 3, so a broker failure does not lose acknowledged clicks. See `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka deep dive`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partitioning`}),`: by `,t.jsx(n.code,{children:`ad_id`}),` makes aggregation local but creates hot partitions for big campaigns; by `,t.jsx(n.code,{children:`click_id`}),` spreads load evenly and the stream job re-keys. A common choice is to partition raw clicks evenly and key by `,t.jsx(n.code,{children:`ad_id`}),` only after local pre-aggregation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Two timestamps`}),`: `,t.jsx(n.code,{children:`event_ts`}),` from the click service clock (what we aggregate on) and `,t.jsx(n.code,{children:`ingest_ts`}),` (for monitoring lag).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-dedup-and-fraud-filtering`,children:`Step 7: Deep dive: dedup and fraud filtering`}),`
`,t.jsx(n.p,{children:`Sources of duplicates: browser double clicks, retries by the client or the producer, replays after failures, and deliberate fraud.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exact dedup`}),`: keyed state per `,t.jsx(n.code,{children:`click_id`}),` in the stream job with a TTL (for example 24 hours). Flink keyed state in RocksDB handles billions of keys spread across tasks. A `,t.jsx(n.a,{href:`#/data-storage/bloom-filters`,children:`Bloom filter`}),` in front can cheaply answer "definitely new" for most clicks, with the exact state checked only for possible duplicates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Impression-level dedup`}),`: one billable click per impression; a second click on the same impression within a window is recorded but not billed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fraud rules`}),`: click rate per IP or device far above normal, known data-center IP ranges, impossible click timing after the impression, missing or forged signatures, mismatched user agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Models`}),`: scored asynchronously; some fraud is only visible later (patterns across hours), so the `,t.jsx(n.strong,{children:`batch path can invalidate clicks retroactively`}),` and issue credits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep everything`}),`: invalid clicks are kept with a reason code. Advertisers and auditors ask why clicks were not billed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-windows-watermarks-and-late-events`,children:`Step 8: Deep dive: windows, watermarks and late events`}),`
`,t.jsxs(n.p,{children:[`Clicks must be counted in the minute they `,t.jsx(n.strong,{children:`happened`}),` (event time), not the minute they arrived (processing time), because a mobile client offline for 3 minutes or a lagging Kafka partition would otherwise shift spend between minutes and distort pacing.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tumbling window`}),`: fixed, non-overlapping one-minute windows `,t.jsx(n.code,{children:`[10:14:00, 10:15:00)`}),`. Every click belongs to exactly one window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watermark`}),`: the stream processor's estimate that "no more events older than T will arrive". A common strategy is the maximum event time seen minus a bounded out-of-orderness, for example 30 seconds. When the watermark passes 10:15:00, the 10:14 window `,t.jsx(n.strong,{children:`fires`}),` and emits its counts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Allowed lateness`}),`: events after the watermark but within, say, 10 minutes update the window and `,t.jsx(n.strong,{children:`re-emit`}),` a corrected result with a higher version. The OLAP table replaces by version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Very late events`}),` (beyond allowed lateness) go to a `,t.jsx(n.strong,{children:`side output`}),` and are picked up by the batch job.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Open
  Open --> Open: click with event time in window
  Open --> Fired: watermark passes window end
  Fired --> Updated: late click within allowed lateness
  Updated --> Fired: corrected result re-emitted
  Fired --> Closed: watermark passes end plus lateness
  Closed --> SideOutput: later clicks routed to batch
  Closed --> [*]
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Flink DataStream sketch
clicks
  .assignTimestampsAndWatermarks(
      WatermarkStrategy.<Click>forBoundedOutOfOrderness(Duration.ofSeconds(30))
          .withTimestampAssigner((c, ts) -> c.eventTs)
          .withIdleness(Duration.ofMinutes(1)))
  .keyBy(c -> c.clickId)
  .process(new DedupFunction(Duration.ofHours(24)))     // keyed state with TTL
  .keyBy(c -> c.adId)
  .window(TumblingEventTimeWindows.of(Time.minutes(1)))
  .allowedLateness(Time.minutes(10))
  .sideOutputLateData(lateTag)
  .aggregate(new CountAndSpend(), new EmitWithWindowVersion())
  .sinkTo(kafkaTransactionalSink);
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.code,{children:`withIdleness`}),` setting stops one idle partition from holding the watermark back forever.`]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-exactly-once-aggregation`,children:`Step 9: Deep dive: exactly-once aggregation`}),`
`,t.jsxs(n.p,{children:[`Exactly-once `,t.jsx(n.strong,{children:`delivery`}),` is impossible across networks; what we need is `,t.jsx(n.strong,{children:`exactly-once effect on the results`}),`. The pieces:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replayable source`}),`: Kafka offsets are part of the processor's state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistent checkpoints`}),`: Flink periodically snapshots all operator state (dedup sets, open windows) together with source offsets, using barriers that flow through the job. On failure, every operator rolls back to the same checkpoint and the source rewinds to the matching offsets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional or idempotent sink`}),`:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional`}),`: the Kafka sink writes inside a Kafka transaction that commits only when the checkpoint completes (two-phase commit). Downstream readers use `,t.jsx(n.code,{children:`read_committed`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent`}),`: write results as upserts keyed by `,t.jsx(n.code,{children:`(window, ad_id, dimensions)`}),` with a version. Replays rewrite the same row. This also handles late-event corrections naturally.`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedup by click ID`}),` removes duplicates introduced before Kafka (client retries, producer retries).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant K as Kafka clicks.raw
  participant J as Flink job
  participant S as State backend
  participant O as Kafka aggregates
  participant DB as OLAP store
  K->>J: clicks up to offset 5000
  J->>J: dedup and count into window 10:14
  J->>S: checkpoint 42 with offsets and state
  J->>O: pre-commit txn for checkpoint 42
  S-->>J: checkpoint 42 complete
  J->>O: commit txn 42
  O->>DB: upsert ad_123 10:14 clicks 1830 v1
  Note over J,S: crash, restore from checkpoint 42
  K->>J: replay from offset 5000
  J->>O: same results, new txn 43
  O->>DB: upsert by key, no double count
`})}),`
`,t.jsx(n.h2,{id:`step-10-walkthrough-a-late-click-after-a-network-hiccup`,children:`Step 10: Walkthrough: a late click after a network hiccup`}),`
`,t.jsx(c,{title:`Click counted once, in the right minute`,height:400,nodes:[{id:`u`,label:`User phone`,sub:`flaky network`,x:8,y:50,kind:`client`},{id:`cs`,label:`Click service`,sub:`redirect`,x:27,y:20,kind:`service`},{id:`k`,label:`Kafka`,sub:`clicks.raw`,x:27,y:80,kind:`queue`},{id:`dd`,label:`Dedup`,sub:`click_id state`,x:50,y:50,kind:`worker`},{id:`win`,label:`Window agg`,sub:`1 min event time`,x:72,y:20,kind:`worker`},{id:`olap`,label:`OLAP`,sub:`ReplacingMergeTree`,x:92,y:50,kind:`db`},{id:`batch`,label:`Batch job`,sub:`daily recompute`,x:72,y:82,kind:`worker`}],steps:[{from:`u`,to:`cs`,label:`GET /c ad_123 at 10:14:50`,detail:`The user taps an ad. The click service verifies the signed impression, assigns clk_7a91 with event time 10:14:50 and redirects.`},{from:`cs`,to:`k`,label:`produce clk_7a91`,tone:`warn`,detail:`The broker acknowledgement is slow, so the idempotent producer retries. The broker may receive the record twice, or a local spool ships it 40 seconds later.`},{from:`k`,to:`dd`,label:`two copies of clk_7a91`,detail:`Both copies reach the dedup operator, partitioned by click_id so they land on the same task.`},{from:`dd`,to:`dd`,label:`first seen, second dropped`,tone:`ok`,detail:`Keyed state remembers clk_7a91 for 24 hours. The second copy is counted as a duplicate metric and discarded.`},{from:`dd`,to:`win`,label:`clk_7a91 event 10:14:50`,tone:`warn`,detail:`It arrives after the watermark passed 10:15:00, so the 10:14 window already fired with 1,829 clicks. It is within the 10 minute allowed lateness.`},{from:`win`,to:`olap`,label:`upsert 10:14 = 1,830 v2`,tone:`ok`,detail:`The window re-fires with a higher version. The OLAP table keeps the latest version per key, so the minute now shows 1,830, not 3,659.`},{from:`batch`,to:`batch`,label:`recount day from lake`,detail:`Overnight, the batch job recounts all deduplicated, valid clicks from the raw log, including any beyond allowed lateness.`},{from:`batch`,to:`olap`,label:`reconcile, mark final`,tone:`ok`,detail:`Stream and batch agree for ad_123, so the day is marked final and billing reads the batch figure.`}]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-the-olap-store-and-queries`,children:`Step 11: Deep dive: the OLAP store and queries`}),`
`,t.jsx(n.p,{children:`Dashboards ask ad-hoc questions: "clicks by country for campaign X in the last 7 days, by hour". Requirements: sub-second group-by over billions of rows, high ingest rate, time-partitioned data.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Columnar OLAP engines`}),` such as ClickHouse, Apache Druid and Apache Pinot fit: column compression, vectorized scans, partition pruning by time, and real-time ingestion from Kafka.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-aggregate`}),` in the stream to minute grain; the store rolls up to hour and day with materialized views. Never store raw clicks in the hot query tier.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sort key`}),` starts with `,t.jsx(n.code,{children:`advertiser_id`}),`, because every dashboard query filters by advertiser; this also isolates tenants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention tiers`}),`: minute data for 30 to 90 days, hourly for 2 years, daily forever; older data in the lake.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query service`}),` enforces tenant filters, caches common dashboard queries for 30 to 60 seconds, and labels provisional versus final data.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store type`}),t.jsx(n.th,{children:`Fit`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Row-store SQL`}),t.jsx(n.td,{children:`poor at this scale`}),t.jsx(n.td,{children:`Large scans and aggregates are slow`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wide-column (Cassandra)`}),t.jsx(n.td,{children:`counters by key only`}),t.jsx(n.td,{children:`No ad-hoc group-by, counter columns are not idempotent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time-series DB`}),t.jsx(n.td,{children:`partial`}),t.jsx(n.td,{children:`Good for per-series metrics, weak for many dimensions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Columnar OLAP`}),t.jsx(n.td,{children:`good`}),t.jsx(n.td,{children:`Fast group-by on many dimensions with streaming ingest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data warehouse (BigQuery, Snowflake)`}),t.jsx(n.td,{children:`batch and reports`}),t.jsx(n.td,{children:`Great for history, higher latency and per-query cost for live dashboards`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-reconciliation-with-batch`,children:`Step 12: Deep dive: reconciliation with batch`}),`
`,t.jsxs(n.p,{children:[`The stream is fast but can be wrong in edge cases: very late events, bugs, fraud detected later, operator errors. The `,t.jsx(n.strong,{children:`raw log is immutable`}),`, so a batch job can recompute the truth.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Every night, a Spark or SQL job reads the day's raw clicks from the lake, applies the `,t.jsx(n.strong,{children:`same dedup and fraud logic`}),` (shared library, versioned), and counts by `,t.jsx(n.code,{children:`(day, ad_id, dimensions)`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconciliation`}),` compares batch and stream totals per ad. Differences above a tolerance raise alerts and are investigated.`]}),`
`,t.jsxs(n.li,{children:[`The batch result `,t.jsx(n.strong,{children:`overwrites`}),` the day's rollups and is marked `,t.jsx(n.strong,{children:`final`}),`. Billing reads only final numbers.`]}),`
`,t.jsxs(n.li,{children:[`Retroactive fraud findings generate `,t.jsx(n.strong,{children:`credits`}),` on the advertiser account rather than silently changing past invoices.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This is a `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`lambda architecture`}),`: the stream path for freshness, the batch path for authority. A kappa alternative replays the log through a corrected stream job instead of maintaining separate batch code.`]}),`
`,t.jsx(n.h2,{id:`budget-pacing`,children:`Budget pacing`}),`
`,t.jsx(n.p,{children:`Pacing needs spend per campaign within seconds to stop serving ads when the budget runs out. It consumes the aggregate stream, keeps a running total per campaign in memory or Redis, and tells ad servers to throttle. Because results are slightly delayed, pacing aims slightly under budget and accepts a small overspend tolerance, which ad platforms typically cover.`}),`
`,t.jsx(n.h2,{id:`scaling`,children:`Scaling`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Concern`}),t.jsx(n.th,{children:`Approach`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak ingest`}),t.jsx(n.td,{children:`Stateless click services behind load balancers, Kafka partitions sized for peak plus headroom`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot ads`}),t.jsx(n.td,{children:`Partition raw clicks evenly, pre-aggregate locally per task, then key by ad`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dedup state size`}),t.jsx(n.td,{children:`Keyed state in RocksDB spread across tasks, TTL, Bloom filter fast path`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Checkpoint size`}),t.jsx(n.td,{children:`Incremental checkpoints, reasonable intervals such as 30 to 60 seconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OLAP ingest`}),t.jsx(n.td,{children:`Batch inserts from the aggregate topic, partition by day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-region`}),t.jsx(n.td,{children:`Aggregate per region, then merge into a global view; click IDs are globally unique`})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka unavailable at click time`}),t.jsx(n.td,{children:`Lost clicks`}),t.jsx(n.td,{children:`Local disk spool on click hosts, replication, acks=all`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Duplicate events`}),t.jsx(n.td,{children:`Overbilling`}),t.jsx(n.td,{children:`Click ID dedup, idempotent upserts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stream job crash`}),t.jsx(n.td,{children:`Gaps or double counts`}),t.jsx(n.td,{children:`Checkpoints with offsets, transactional sink`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Idle partition`}),t.jsx(n.td,{children:`Watermark stalls, windows never fire`}),t.jsx(n.td,{children:`Source idleness detection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Very late events`}),t.jsx(n.td,{children:`Undercount in stream`}),t.jsx(n.td,{children:`Allowed lateness, side output, batch correction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Logic bug in stream`}),t.jsx(n.td,{children:`Wrong dashboards`}),t.jsx(n.td,{children:`Batch recompute, reconciliation alert, replay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fraud found days later`}),t.jsx(n.td,{children:`Advertisers billed for bad clicks`}),t.jsx(n.td,{children:`Retroactive invalidation, credits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OLAP node loss`}),t.jsx(n.td,{children:`Slow or missing queries`}),t.jsx(n.td,{children:`Replicas, re-ingest from aggregate topic`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time semantics`}),t.jsx(n.td,{children:`Event time with watermarks`}),t.jsx(n.td,{children:`Processing time shifts counts when pipelines lag`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Window`}),t.jsx(n.td,{children:`One-minute tumbling, rolled up`}),t.jsx(n.td,{children:`Per-second windows explode row counts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exactly-once`}),t.jsx(n.td,{children:`Checkpoints plus transactional or idempotent sinks`}),t.jsx(n.td,{children:`At-least-once counting overbills on replay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dedup`}),t.jsx(n.td,{children:`Keyed state per click ID with TTL`}),t.jsx(n.td,{children:`Dedup in the OLAP store is late and costly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Serving`}),t.jsx(n.td,{children:`Columnar OLAP`}),t.jsx(n.td,{children:`Row stores or KV counters cannot do ad-hoc group-by`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Truth for billing`}),t.jsx(n.td,{children:`Batch recompute plus reconciliation`}),t.jsx(n.td,{children:`Trusting only the stream leaves edge cases unchecked`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fraud`}),t.jsx(n.td,{children:`Mark invalid, keep, credit later`}),t.jsx(n.td,{children:`Dropping silently is not auditable`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Redirects stay fast and available even when analytics lags`,`Exactly-once effects through checkpoints, dedup and idempotent upserts`,`Event-time windows keep counts in the right minute despite delays`,`Immutable raw log allows recomputation and auditing at any time`,`OLAP store gives advertisers flexible, fast dashboards`],cons:[`Two paths (stream and batch) to build, keep consistent and reconcile`,`Watermarks and allowed lateness trade freshness against completeness`,`Large keyed state for dedup needs careful tuning and checkpointing`,`Provisional numbers can change, which must be explained to advertisers`,`Many systems to operate: Kafka, Flink, OLAP, lake, batch, recon`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google's MillWheel`}),` and `,t.jsx(n.strong,{children:`Dataflow model`}),` papers describe low-watermark-based, exactly-once stream processing, with ad and click processing among the motivating uses. The Dataflow model is the basis of Apache Beam.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Flink`}),` popularized distributed snapshots for consistent checkpoints and provides a two-phase commit Kafka sink for end-to-end exactly-once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Druid`}),` was created at Metamarkets for interactive analytics over advertising event streams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` and other large companies have written about using Apache Pinot for real-time OLAP on event streams.`]}),`
`,t.jsxs(n.li,{children:[`Ad platforms publicly describe `,t.jsx(n.strong,{children:`invalid traffic filtering`}),` and credit advertisers for invalid clicks detected after the fact.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Streaming databases and streaming SQL`}),` (Flink SQL, RisingWave, Materialize) make windowed aggregations with watermarks expressible in SQL with managed state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open table formats`}),` such as Apache Iceberg and Delta Lake let streaming jobs write directly to lake tables with transactional commits, narrowing the gap between stream and batch paths.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy changes`}),` (third-party cookie restrictions, mobile tracking consent, aggregated attribution APIs) push ad measurement toward aggregated, delayed and noise-added reporting, which makes late data and reconciliation even more central.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`toll plaza on a highway`}),`. Every car passing a gate is photographed with a unique ticket number (click ID) before the barrier opens, and the barrier never waits for the accounting office (fast redirect). Clerks tally cars per minute (tumbling windows); if a photo arrives late from a jammed camera, they amend that minute's tally (late events). Duplicate photos of the same ticket are ignored (dedup), and cars with fake plates are flagged (fraud). Each night the full photo archive is recounted and compared with the live tallies, and only the recounted number goes on the monthly bill (batch reconciliation).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How do you make sure a click is not lost if the pipeline is down?`,children:t.jsx(n.p,{children:`Write the click to a durable, replicated log before or as you redirect: Kafka with acks=all, replication factor 3 and an idempotent producer. If Kafka is unreachable, spool to local disk on the click host and ship later, rather than blocking or dropping. Keep raw clicks in the lake for months so anything can be recomputed. Monitor the gap between clicks served and clicks ingested.`})}),`
`,t.jsx(s,{q:`How do you get exactly-once counts?`,children:t.jsx(n.p,{children:`Combine a replayable source, consistent checkpoints and an idempotent or transactional sink. The stream processor snapshots operator state and Kafka offsets together; after a crash it restores both and replays. Results are committed in a Kafka transaction tied to the checkpoint, or upserted by window key and version so replays overwrite rather than add. Separately, dedup by click ID removes duplicates created before Kafka. The result is exactly-once effect on aggregates, even though delivery is at least once.`})}),`
`,t.jsx(s,{q:`What are watermarks and why do you need them?`,children:t.jsx(n.p,{children:`A watermark is the stream processor's assertion that no more events with an event time earlier than T are expected. It lets an event-time window know when to emit. A typical strategy is the maximum seen event time minus a bounded out-of-orderness. Too small a bound fires windows early and drops more late events into correction paths; too large adds latency. Idle partitions must be detected so they do not hold the watermark back.`})}),`
`,t.jsx(s,{q:`How do you handle a click that arrives 20 minutes late?`,children:t.jsx(n.p,{children:`Beyond allowed lateness, the stream sends it to a side output and does not change the live window. The daily batch job recounts everything from the raw log, including very late clicks, and its result overwrites the day and becomes final. Within allowed lateness, the window re-fires with a corrected count and a higher version, which the OLAP table applies as an upsert.`})}),`
`,t.jsx(s,{q:`Why use event time instead of processing time?`,children:t.jsx(n.p,{children:`Because billing and pacing must reflect when the click happened. With processing time, any pipeline lag, consumer restart or offline mobile client moves clicks into later minutes, and a replay after a failure would put a whole hour of clicks into the current minute. Event time with watermarks gives the same answer no matter when or how often the data is processed.`})}),`
`,t.jsx(s,{q:`How do you deduplicate billions of clicks per day?`,children:t.jsx(n.p,{children:`Partition by click ID and keep keyed state per click ID with a TTL of about a day in the stream processor's state backend, such as RocksDB, so the state is spread over many tasks and checkpointed. A Bloom filter per time slice can answer definitely-new for most clicks to reduce state lookups. For billing, one click per impression is often the rule, enforced by deduping on impression ID too.`})}),`
`,t.jsx(s,{q:`Which database would you use for advertiser queries and why?`,children:t.jsx(n.p,{children:`A columnar OLAP store such as ClickHouse, Druid or Pinot. Queries are group-bys over many dimensions and time ranges for a single advertiser, which columnar storage, compression, partition pruning and vectorized execution handle in sub-second times over billions of rows. They ingest from Kafka in near real time. Row stores struggle with such scans, and key-value counters cannot answer ad-hoc slices. Long-range historical analysis can live in a warehouse.`})}),`
`,t.jsx(s,{q:`Why keep a batch path if the stream is exactly-once?`,children:t.jsx(n.p,{children:`Exactly-once covers the processing mechanics, not every real-world issue: very late data, code bugs, fraud discovered later, schema mistakes and operator errors. Billing needs an authoritative, reproducible number, so a batch job recomputes from the immutable raw log with the same logic, reconciles with the stream, and marks days final. It is also how you backfill after changing the logic.`})}),`
`,t.jsx(s,{q:`How do you handle a single huge campaign that overloads one partition?`,children:t.jsx(n.p,{children:`Do not partition raw clicks by ad ID. Partition evenly, dedup by click ID, pre-aggregate counts per ad locally on each task for a short interval, and only then key by ad ID for the final window. That turns millions of events per second for one ad into a handful of partial counts per task. If needed, salt the ad key and add a final merge step.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Ad click aggregation = `,t.jsx(n.strong,{children:`durable raw log, dedup and fraud filtering, event-time tumbling windows with watermarks, exactly-once effects, OLAP serving and batch reconciliation`}),`. In interviews: never block the redirect, generate a click ID at the edge and dedup on it, aggregate by event time and explain watermarks and allowed lateness, get exactly-once results from checkpoints plus transactional or idempotent sinks, serve dashboards from columnar OLAP, and let a batch recompute of the immutable log be the number that billing trusts.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};