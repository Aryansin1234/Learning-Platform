import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Metrics Monitoring & Alerting System`,summary:`A full system design walkthrough for a Prometheus or Datadog style metrics platform: push versus pull collection, time-series storage and Gorilla compression, downsampling, high cardinality, the query engine, alert rule evaluation, deduplication and grouping, and notification routing.`,level:`Advanced`,tags:[`HLD`,`monitoring`,`metrics`,`alerting`,`time-series`,`Prometheus`,`Gorilla compression`,`downsampling`,`cardinality`,`PromQL`,`Alertmanager`,`OpenTelemetry`],order:25};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A metrics platform collects numeric samples from every host and service, stores them as `,t.jsx(n.strong,{children:`time series`}),` identified by a metric name and labels, answers queries for dashboards, and fires alerts. Collection is `,t.jsx(n.strong,{children:`pull`}),` (scrape `,t.jsx(n.code,{children:`/metrics`}),` endpoints, as Prometheus does) or `,t.jsx(n.strong,{children:`push`}),` (agents and SDKs send to a gateway, as OpenTelemetry and Datadog agents do). Storage is a `,t.jsx(n.strong,{children:`time-series database`}),` that buffers recent samples in memory, compresses them with `,t.jsx(n.strong,{children:`delta-of-delta timestamps and XOR-encoded values`}),` to about 1 to 2 bytes per sample, writes immutable blocks, and `,t.jsx(n.strong,{children:`downsamples`}),` old data. The biggest scaling threat is `,t.jsx(n.strong,{children:`high cardinality`}),`, not sample volume. Alerts are `,t.jsx(n.strong,{children:`rules evaluated on a schedule`}),` against the query engine, with `,t.jsx(n.code,{children:`for`}),` durations to avoid flapping, then `,t.jsx(n.strong,{children:`deduplicated, grouped, silenced and routed`}),` to the right on-call channel by an alert manager. And the monitoring system must be `,t.jsx(n.strong,{children:`more reliable than what it monitors`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`metrics monitoring and alerting system`}),` gathers numeric measurements over time, such as CPU usage, request rate, error count and latency percentiles, from infrastructure and applications, and lets engineers graph them and get notified when something is wrong. Examples are Prometheus with Grafana and Alertmanager, Datadog, Google's Monarch and Uber's M3. Here we design an internal platform for a company running about 100,000 hosts and thousands of services. For the concepts behind it, see `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring`}),`, `,t.jsx(n.a,{href:`#/architecture-ops/observability-pipelines`,children:`Observability pipelines`}),` and `,t.jsx(n.a,{href:`#/data-storage/time-series-databases`,children:`Time-series databases`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Collect`}),` metrics from hosts, containers, services and managed cloud resources: counters, gauges, histograms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store`}),` them with labels (service, region, instance, endpoint, status code).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query`}),` with a language supporting rates, aggregations by label, percentiles and math across series, for dashboards and ad-hoc debugging.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alert`}),`: user-defined rules (thresholds, rates, absence of data, SLO burn rates), with notifications by page, chat, email and webhooks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Manage alerts`}),`: dedup, grouping, silences during maintenance, inhibition (do not page for symptoms when the cause already paged), escalation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: raw resolution for about 2 weeks, downsampled data for a year or more.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: tens of millions of active series, millions of samples per second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: data queryable within about 10 to 30 seconds of collection; alerts fire within about a minute.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query latency`}),`: dashboard queries over the last hour in under a second; long-range queries in a few seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability`}),`: alerting must work during partial outages, including outages of the systems it monitors. It is fine to lose a few samples, not fine to miss a page.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost`}),`: storage and memory efficient; cardinality controlled.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Logs and distributed traces in depth (separate pipelines, linked by labels and exemplars).`}),`
`,t.jsxs(n.li,{children:[`Full incident management workflows. See `,t.jsx(n.a,{href:`#/architecture-ops/incident-response`,children:`Incident response`}),`.`]}),`
`,t.jsx(n.li,{children:`Business analytics on event data.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 100K hosts, each exposing about 500 series (host plus per-container plus app metrics), scrape interval 15 s, raw retention 15 days, about 1.5 bytes per compressed sample.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Active series`}),t.jsx(n.td,{children:`100K x 500`}),t.jsx(n.td,{children:`50M`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Samples per second`}),t.jsx(n.td,{children:`50M / 15 s`}),t.jsx(n.td,{children:`about 3.3M`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Samples per day`}),t.jsx(n.td,{children:`3.3M x 86,400`}),t.jsx(n.td,{children:`about 290B`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw storage per day`}),t.jsx(n.td,{children:`290B x 1.5 B`}),t.jsx(n.td,{children:`about 430 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`15 days raw`}),t.jsx(n.td,{children:`430 GB x 15`}),t.jsx(n.td,{children:`about 6.5 TB, about 20 TB with 3x replication`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Index and head memory`}),t.jsx(n.td,{children:`50M series x a few KB each`}),t.jsx(n.td,{children:`hundreds of GB of RAM across ingesters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5 min downsampled, 1 year`}),t.jsx(n.td,{children:`50M series x 105K points x about 5 aggregates x 1.5 B`}),t.jsx(n.td,{children:`about 40 TB before compression gains, usually much less`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Alert rules`}),t.jsx(n.td,{children:`20K rules every 30 to 60 s`}),t.jsx(n.td,{children:`about 500 rule evaluations per second`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~50M`,label:`active series`},{value:`~3.3M/s`,label:`samples ingested`},{value:`~1.4 B`,label:`per sample with Gorilla-style compression`},{value:`16 B`,label:`raw size of one sample: 8 B time + 8 B value`},{value:`under 1 min`,label:`from problem to page`}]}),`
`,t.jsxs(n.p,{children:[`The numbers show that `,t.jsx(n.strong,{children:`sample volume compresses well`}),`; the real memory driver is the `,t.jsx(n.strong,{children:`number of series`}),`, since every active series costs index entries and an in-memory head chunk.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Push ingestion (agents, OpenTelemetry collectors -> gateway)
POST /api/v1/write                # Prometheus remote-write: snappy-compressed protobuf
POST /v1/metrics                  # OTLP/HTTP metrics

# Pull: every target exposes text exposition format
GET /metrics
http_requests_total{service="checkout",method="POST",code="500"} 1027
http_request_duration_seconds_bucket{service="checkout",le="0.25"} 18233

# Query
GET /api/v1/query_range?query=sum by (code) (rate(http_requests_total{service="checkout"}[5m]))&start=...&end=...&step=30s

# Alert rules (config, stored in git)
POST /v1/rules
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`groups:
  - name: checkout
    rules:
      - alert: CheckoutHighErrorRate
        expr: |
          sum(rate(http_requests_total{service="checkout",code=~"5.."}[5m]))
            / sum(rate(http_requests_total{service="checkout"}[5m])) > 0.02
        for: 5m
        labels:
          severity: page
          team: payments
        annotations:
          summary: "Checkout 5xx above 2 percent for 5 minutes"
          runbook: https://runbooks.example/checkout-errors
`})}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`series`}),` is identified by its metric name plus its set of label pairs. A `,t.jsx(n.strong,{children:`sample`}),` is `,t.jsx(n.code,{children:`(timestamp, float64 value)`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Concept`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metric name`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`http_requests_total`})}),t.jsx(n.td,{children:`Counter, gauge, histogram or summary`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Labels`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`service=checkout, region=eu-west-1, code=500`})}),t.jsx(n.td,{children:`Each unique combination is a separate series`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Series ID`}),t.jsx(n.td,{children:`hash of sorted labels`}),t.jsx(n.td,{children:`Internal 64-bit ID`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sample`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(1798675200000, 1027)`})}),t.jsx(n.td,{children:`Millisecond timestamp, double value`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chunk`}),t.jsx(n.td,{children:`about 120 samples or 2 hours of one series`}),t.jsx(n.td,{children:`Compressed unit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Block`}),t.jsx(n.td,{children:`all chunks for a 2 hour range plus an index`}),t.jsx(n.td,{children:`Immutable, later compacted`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inverted index`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`code=500 -> [series ids]`})}),t.jsx(n.td,{children:`Label matchers become posting list intersections`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  SERIES ||--o{ CHUNK : "stored in"
  BLOCK ||--|{ CHUNK : "contains"
  BLOCK ||--|| INDEX : "has"
  INDEX ||--o{ POSTING : "maps label to series"
  SERIES {
    bigint series_id
    string metric_name
    string labels
  }
  CHUNK {
    bigint series_id
    bigint min_time
    bigint max_time
    bytes data
  }
  BLOCK {
    string block_id
    bigint min_time
    bigint max_time
    int resolution
  }
  INDEX {
    string block_id
    int series_count
  }
  POSTING {
    string label_pair
    string series_ids
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Targets
    SVC["Services · /metrics"]
    AG["Host agents and OTel SDKs"]
  end
  subgraph Collect
    SCR["Scrapers · sharded by target"]
    GW["Push gateway · remote-write"]
    K[["Kafka buffer"]]
  end
  subgraph TSDB["Time-series storage"]
    DIST["Distributor · hash series"]
    ING["Ingesters · in-memory head + WAL"]
    OBJ[("Object storage · blocks")]
    COMP["Compactor and downsampler"]
  end
  subgraph Query
    QF["Query frontend · split and cache"]
    QE["Queriers"]
    GRAF["Dashboards"]
  end
  subgraph Alerting
    RULE["Rule evaluators"]
    AM["Alert manager · dedup, group, route"]
    NOTIF["Pager, chat, email, webhook"]
  end
  SVC --> SCR
  AG --> GW
  SCR --> K
  GW --> K
  K --> DIST
  DIST --> ING
  ING --> OBJ
  OBJ --> COMP
  COMP --> OBJ
  GRAF --> QF
  QF --> QE
  QE --> ING
  QE --> OBJ
  RULE --> QE
  RULE --> AM
  AM --> NOTIF
`})}),`
`,t.jsx(n.p,{children:`This mirrors horizontally scalable Prometheus-compatible systems such as Cortex, Grafana Mimir and Thanos: stateless distributors and queriers, stateful ingesters that hold recent data, and long-term blocks in object storage.`}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-push-versus-pull`,children:`Step 6: Deep dive: push versus pull`}),`
`,t.jsx(i,{items:[{title:`Pull (scrape)`,tagline:`Prometheus model`,points:[`Collector discovers targets (Kubernetes, Consul, cloud APIs) and fetches /metrics every N seconds`,`Free health check: a failed scrape sets up to 0, so dead targets are obvious`,`Collector controls rate, so a buggy service cannot flood it`,`Hard across firewalls and NAT, and for short-lived jobs that end before a scrape`,`Scrapers must be sharded by target as the fleet grows`]},{title:`Push`,tagline:`Agents, OTLP, StatsD, remote-write`,points:[`Works for short-lived jobs, serverless, edge devices and clients behind NAT`,`Simple network path: outbound only from targets`,`Needs authentication, rate limits and quotas per tenant, since anyone can send`,`Absence of data must be detected explicitly, as there is no scrape to fail`,`A buffer such as Kafka absorbs bursts`]}]}),`
`,t.jsxs(n.p,{children:[`Most large platforms run `,t.jsx(n.strong,{children:`both`}),`: pull inside Kubernetes clusters with local agents (Prometheus in agent mode, or an OpenTelemetry Collector), which then `,t.jsx(n.strong,{children:`push`}),` via remote-write or OTLP to the central backend. See `,t.jsx(n.a,{href:`#/architecture-ops/observability-pipelines`,children:`Observability pipelines`}),`.`]}),`
`,t.jsx(n.p,{children:`Collection details interviewers push on:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service discovery`}),` feeds the target list; scrapers are sharded by hashing targets, with two replicas per shard for HA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side aggregation`}),`: applications keep counters and histograms in memory and expose cumulative values. The collector never sees individual requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Counters are cumulative`}),`, so a missed scrape loses resolution but not totals; `,t.jsx(n.code,{children:`rate()`}),` handles counter resets on restart.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Staleness`}),`: when a series disappears, it is marked stale so queries stop showing a flat line.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-time-series-storage-and-compression`,children:`Step 7: Deep dive: time-series storage and compression`}),`
`,t.jsx(n.p,{children:`Write pattern: millions of tiny appends per second, almost always to the newest timestamp of each series. Read pattern: scans of a few series over a time range. A general-purpose database with one row per sample would need about 50 bytes or more per sample with indexes; a TSDB gets close to 1.4 bytes.`}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Write path inside an ingester:`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Append the sample to a `,t.jsx(n.strong,{children:`write-ahead log`}),` for crash recovery.`]}),`
`,t.jsxs(n.li,{children:[`Append to the series' `,t.jsx(n.strong,{children:`head chunk`}),` in memory.`]}),`
`,t.jsxs(n.li,{children:[`When a chunk is full (about 120 samples) it is sealed and compressed; every 2 hours the head is flushed as an immutable `,t.jsx(n.strong,{children:`block`}),` with its own index, uploaded to object storage.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`compactor`}),` merges small blocks into larger ones (for example 2 h into 24 h into multi-day blocks), dedups replicas, and applies retention.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Gorilla compression`}),` (from Facebook's Gorilla paper, used in Prometheus):`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timestamps`}),` use `,t.jsx(n.strong,{children:`delta-of-delta`}),`: with a 15 s scrape interval, deltas are 15, 15, 15, so delta-of-delta is 0, which is encoded in 1 bit. Jitter costs a few more bits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Values`}),` are `,t.jsx(n.strong,{children:`XORed`}),` with the previous value. Slowly changing doubles share sign, exponent and high mantissa bits, so the XOR has long runs of leading and trailing zeros; only the meaningful middle bits are stored.`]}),`
`,t.jsxs(n.li,{children:[`Facebook reported an average of about `,t.jsx(n.strong,{children:`1.37 bytes per sample`}),`, down from 16.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Delta-of-delta encoding of timestamps (simplified)
func encodeTimestamps(ts []int64, w *BitWriter) {
	w.WriteBits(uint64(ts[0]), 64)
	prevDelta := int64(0)
	for i := 1; i < len(ts); i++ {
		delta := ts[i] - ts[i-1]
		dod := delta - prevDelta
		switch {
		case dod == 0:
			w.WriteBit(0) // most common case: 1 bit
		case dod >= -63 && dod <= 64:
			w.WriteBits(0b10, 2); w.WriteBits(uint64(dod), 7)
		case dod >= -255 && dod <= 256:
			w.WriteBits(0b110, 3); w.WriteBits(uint64(dod), 9)
		default:
			w.WriteBits(0b1111, 4); w.WriteBits(uint64(dod), 32)
		}
		prevDelta = delta
	}
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Sharding and replication`}),`: the distributor hashes each series (tenant plus labels) onto a `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hash`}),` ring of ingesters and writes to 3 of them; a write succeeds on a quorum of 2. Queriers read from all replicas and dedup. Older blocks in object storage are naturally durable and cheap.`]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-downsampling-and-retention`,children:`Step 8: Deep dive: downsampling and retention`}),`
`,t.jsxs(n.p,{children:[`Querying a year at 15 s resolution would scan 2M points per series and draw far more points than a screen has pixels. `,t.jsx(n.strong,{children:`Downsampling`}),` precomputes lower resolutions.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The compactor creates `,t.jsx(n.strong,{children:`5 minute`}),` and `,t.jsx(n.strong,{children:`1 hour`}),` resolution blocks from raw blocks.`]}),`
`,t.jsxs(n.li,{children:[`Each downsampled point stores `,t.jsx(n.strong,{children:`several aggregates`}),`: min, max, sum, count and, for counters, the counter value with reset handling. Averages come from sum divided by count. Storing only the average would make max-based alerts and spikes disappear.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`query engine picks resolution`}),` automatically from the range and step: last 2 days raw, last 30 days at 5 minutes, beyond that 1 hour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: raw 15 days, 5 minute data 90 days, 1 hour data 1 to 2 years. Old blocks are deleted by the compactor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Percentiles do not downsample`}),` from stored percentiles: you cannot average p99s. Store `,t.jsx(n.strong,{children:`histogram buckets`}),` (or native or exponential histograms) and compute quantiles from summed buckets at query time.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Resolution`}),t.jsx(n.th,{children:`Retention`}),t.jsx(n.th,{children:`Points per series per day`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`15 s raw`}),t.jsx(n.td,{children:`15 days`}),t.jsx(n.td,{children:`5,760`}),t.jsx(n.td,{children:`live debugging, alerts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5 min`}),t.jsx(n.td,{children:`90 days`}),t.jsx(n.td,{children:`288`}),t.jsx(n.td,{children:`weekly and monthly dashboards`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1 hour`}),t.jsx(n.td,{children:`1 to 2 years`}),t.jsx(n.td,{children:`24`}),t.jsx(n.td,{children:`capacity planning, trends`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-high-cardinality`,children:`Step 9: Deep dive: high cardinality`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Cardinality`}),` is the number of unique series. Each label multiplies it: 200 endpoints x 10 status codes x 5 methods x 1,000 pods is already 10M series for one metric. Adding `,t.jsx(n.code,{children:`user_id`}),` or `,t.jsx(n.code,{children:`request_id`}),` as a label creates a new series per user or request, which blows up ingester memory and index size and makes queries slow. This is the most common way teams take down metrics systems.`]}),`
`,t.jsx(n.p,{children:`Controls:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guidelines and review`}),`: labels must have bounded value sets. Unbounded identifiers belong in logs and traces, linked from metrics through `,t.jsx(n.strong,{children:`exemplars`}),` (a trace ID attached to a sample).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-tenant limits`}),`: maximum active series per tenant and per metric, maximum labels per series, maximum label value length. Exceeding samples are rejected with a clear error and a metric about the rejection.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Relabeling at collection`}),`: drop or rewrite labels (for example collapse `,t.jsx(n.code,{children:`/users/123`}),` into `,t.jsx(n.code,{children:`/users/:id`}),`) in the agent before ingestion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregation at the edge`}),`: pre-aggregate away the `,t.jsx(n.code,{children:`pod`}),` label for metrics only needed per service, using recording rules or collector processors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cardinality analysis tools`}),`: top metrics and labels by series count, so owners can see what they cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Churn`}),`: Kubernetes pods change names on every deploy, so the series count over a day can be many times the instantaneous count; plan memory and indexes for churn, not just active series.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-the-query-engine`,children:`Step 10: Deep dive: the query engine`}),`
`,t.jsxs(n.p,{children:[`A query like `,t.jsx(n.code,{children:`sum by (code) (rate(http_requests_total{service="checkout"}[5m]))`}),` executes as:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Select series`}),` with label matchers: intersect the posting lists for `,t.jsx(n.code,{children:`__name__=http_requests_total`}),` and `,t.jsx(n.code,{children:`service=checkout`}),` in each block's inverted index.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fetch chunks`}),` for the time range from ingesters (recent data) and object storage (older blocks), via a caching layer for index and chunks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate functions`}),` per series at each step: `,t.jsx(n.code,{children:`rate`}),` over a 5 minute window, handling counter resets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregate`}),` across series by the `,t.jsx(n.code,{children:`code`}),` label.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Scaling the query path:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`query frontend`}),` splits long ranges into per-day sub-queries run in parallel and caches results by aligned time ranges, so refreshing a dashboard only computes the newest slice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recording rules`}),` precompute expensive expressions every minute into new, low-cardinality series, which dashboards and alerts query cheaply.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limits`}),`: maximum series touched, samples scanned and query duration, so one heavy query cannot starve others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shuffle sharding`}),` of tenants across queriers isolates noisy neighbours.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-alert-evaluation`,children:`Step 11: Deep dive: alert evaluation`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Inactive
  Inactive --> Pending: expression true
  Pending --> Inactive: false before for duration
  Pending --> Firing: true for the whole for duration
  Firing --> Firing: still true, resend periodically
  Firing --> Resolved: expression false
  Resolved --> Inactive: resolved notification sent
  Resolved --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rule evaluators`}),` run each rule group on a fixed interval (for example every 30 s), query the engine, and produce an alert instance per resulting label set (one per service and region, for example).`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`for`}),` clause`]}),` keeps an alert pending until the condition has held for the whole duration, which suppresses flapping on brief spikes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Absence alerts`}),` (`,t.jsx(n.code,{children:`absent()`}),` or `,t.jsx(n.code,{children:`up == 0`}),`) catch targets that stopped reporting, which threshold alerts never fire on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLO burn-rate alerts`}),` compare the error rate against the error budget over a short and a long window together, as popularized by the Google SRE workbook. See `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and error budgets`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharding rules`}),` across evaluators by rule group hash, with each group owned by one evaluator at a time. Running two evaluator replicas is acceptable because the alert manager deduplicates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluation close to data`}),`: for the most critical alerts, evaluate in each region or cluster against local data, so an alert can fire even if the central system or the cross-region network is down.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-dedup-grouping-and-routing`,children:`Step 12: Deep dive: dedup, grouping and routing`}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`alert manager`}),` receives alert instances from all evaluator replicas and decides who gets told what.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedup`}),`: identical alerts (same label set) from replicas and repeated evaluations collapse into one, identified by a fingerprint of labels.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grouping`}),`: alerts are grouped by labels such as `,t.jsx(n.code,{children:`alertname`}),`, `,t.jsx(n.code,{children:`cluster`}),` and `,t.jsx(n.code,{children:`service`}),`. A database outage that triggers 300 service alerts becomes one notification listing them. `,t.jsx(n.code,{children:`group_wait`}),` delays the first notification briefly to collect the group; `,t.jsx(n.code,{children:`group_interval`}),` controls updates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inhibition`}),`: if `,t.jsx(n.code,{children:`DatacenterDown`}),` is firing, suppress `,t.jsx(n.code,{children:`ServiceUnreachable`}),` alerts in that datacenter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silences`}),`: time-bounded mutes matching labels, created for maintenance or known issues, with an author and a reason.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing tree`}),`: match labels (`,t.jsx(n.code,{children:`team=payments, severity=page`}),`) to receivers: page the payments on-call, post `,t.jsx(n.code,{children:`severity=ticket`}),` to a chat channel, open tickets for warnings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notification delivery`}),`: retries with backoff, rate limits per receiver, and `,t.jsx(n.strong,{children:`escalation`}),` if a page is not acknowledged. Delivery to paging providers is idempotent by alert fingerprint. See `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HA`}),`: alert manager replicas gossip notification state and silences so a failover does not resend everything or forget silences. See `,t.jsx(n.a,{href:`#/foundations/gossip-protocols`,children:`Gossip protocols`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`route:
  receiver: default-chat
  group_by: [alertname, cluster, service]
  group_wait: 30s
  group_interval: 5m
  repeat_interval: 4h
  routes:
    - matchers: [ 'severity="page"', 'team="payments"' ]
      receiver: payments-pager
    - matchers: [ 'severity="ticket"' ]
      receiver: ticket-queue
inhibit_rules:
  - source_matchers: [ 'alertname="DatacenterDown"' ]
    target_matchers: [ 'severity="page"' ]
    equal: [ datacenter ]
`})}),`
`,t.jsx(n.h2,{id:`step-13-key-flow-from-a-spike-to-a-page`,children:`Step 13: Key flow: from a spike to a page`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant S as Checkout pod
  participant SC as Scraper
  participant I as Ingesters
  participant R as Rule evaluator
  participant Q as Querier
  participant A as Alert manager
  participant P as Pager
  SC->>S: GET /metrics every 15 s
  S-->>SC: counters with code 500 rising
  SC->>I: remote-write samples
  R->>Q: evaluate error ratio rule
  Q->>I: fetch last 5 min series
  I-->>Q: samples
  Q-->>R: 4.1 percent, above 2 percent
  R->>R: Pending, then Firing after 5 min
  R->>A: alert CheckoutHighErrorRate
  A->>A: dedup, group, check silences, route
  A->>P: page payments on-call
  P-->>A: acknowledged
`})}),`
`,t.jsx(n.h2,{id:`step-14-walkthrough-an-outage-without-an-alert-storm`,children:`Step 14: Walkthrough: an outage without an alert storm`}),`
`,t.jsx(l,{title:`One database failure, one page`,height:400,nodes:[{id:`db`,label:`Orders DB`,sub:`primary fails`,x:8,y:50,kind:`db`},{id:`svc`,label:`40 services`,sub:`errors rise`,x:27,y:20,kind:`service`},{id:`tsdb`,label:`TSDB`,sub:`ingesters`,x:27,y:80,kind:`db`},{id:`rule`,label:`Rule evaluators`,sub:`two replicas`,x:52,y:50,kind:`worker`},{id:`am`,label:`Alert manager`,sub:`dedup and group`,x:74,y:22,kind:`service`},{id:`pg`,label:`Pager`,sub:`on-call`,x:92,y:55,kind:`external`},{id:`chat`,label:`Team chat`,sub:`context`,x:74,y:85,kind:`external`}],steps:[{from:`db`,to:`svc`,label:`connections refused`,tone:`bad`,detail:`The orders database primary fails. Forty dependent services start returning errors within seconds.`},{from:`svc`,to:`tsdb`,label:`error counters rise`,detail:`Scrapers collect the rising 5xx counters and a database exporter reports the primary as down.`},{from:`rule`,to:`tsdb`,label:`evaluate 20K rules`,detail:`Both evaluator replicas run their rule groups every 30 seconds. The DB down rule and 40 service error-rate rules turn pending.`},{from:`rule`,to:`am`,label:`82 alert instances`,tone:`warn`,detail:`After their for durations, 41 alerts fire from each of two replicas. Without help that would be dozens of pages.`},{from:`am`,to:`am`,label:`dedup replicas to 41`,detail:`Identical fingerprints from the two evaluators collapse into one instance each.`},{from:`am`,to:`am`,label:`inhibit symptoms`,tone:`ok`,detail:`An inhibition rule says that when OrdersDBDown fires, service error alerts with the same dependency label do not page.`},{from:`am`,to:`pg`,label:`one page: OrdersDBDown`,tone:`ok`,detail:`The database on-call is paged once, with a runbook link and the list of affected services in the payload.`},{from:`am`,to:`chat`,label:`grouped summary`,detail:`Service teams get a single grouped chat message for context, not a page. When the DB recovers, resolved notifications follow.`}]}),`
`,t.jsx(n.h2,{id:`step-15-monitoring-the-monitoring`,children:`Step 15: Monitoring the monitoring`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meta-monitoring`}),`: a separate, small, independent system watches the main platform (ingestion lag, rule evaluation failures, notification delivery failures).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dead man's switch`}),`: an always-firing `,t.jsx(n.code,{children:`Watchdog`}),` alert is sent to an external service; if it stops arriving, that service pages, proving the alert path is alive end to end.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failure domains`}),`: per-region collection and alerting so a region failure does not blind other regions, and a cross-region view for global dashboards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graceful degradation`}),`: under overload, shed dashboard and ad-hoc queries before rule evaluation, and rule evaluation for low-severity rules before paging rules.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-summary`,children:`Scaling summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Component`}),t.jsx(n.th,{children:`Scales by`}),t.jsx(n.th,{children:`Watch`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scrapers and collectors`}),t.jsx(n.td,{children:`target sharding`}),t.jsx(n.td,{children:`scrape duration, missed scrapes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Distributors`}),t.jsx(n.td,{children:`stateless replicas`}),t.jsx(n.td,{children:`rejected samples, limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ingesters`}),t.jsx(n.td,{children:`series hash ring, replication 3`}),t.jsx(n.td,{children:`memory per series, WAL replay time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Object storage blocks`}),t.jsx(n.td,{children:`unbounded`}),t.jsx(n.td,{children:`compaction backlog`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Queriers and frontend`}),t.jsx(n.td,{children:`stateless replicas, result cache`}),t.jsx(n.td,{children:`series touched per query`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rule evaluators`}),t.jsx(n.td,{children:`rule group sharding`}),t.jsx(n.td,{children:`evaluation duration versus interval`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Alert manager`}),t.jsx(n.td,{children:`small HA cluster with gossip`}),t.jsx(n.td,{children:`notification failures`})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cardinality explosion`}),t.jsx(n.td,{children:`Ingester OOM, ingestion outage`}),t.jsx(n.td,{children:`Per-tenant and per-metric series limits, relabeling, alerts on growth`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ingester crash`}),t.jsx(n.td,{children:`Recent data unavailable`}),t.jsx(n.td,{children:`WAL replay, replication factor 3, quorum writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Central system down`}),t.jsx(n.td,{children:`No alerts`}),t.jsx(n.td,{children:`Regional evaluation, dead man's switch, meta-monitoring`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Slow heavy query`}),t.jsx(n.td,{children:`Starves dashboards and rules`}),t.jsx(n.td,{children:`Query limits, separate query paths for rules`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flapping metric`}),t.jsx(n.td,{children:`Pager noise`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`for`}),` durations, hysteresis, grouping`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Alert storm`}),t.jsx(n.td,{children:`Responder overload`}),t.jsx(n.td,{children:`Grouping, inhibition, symptom-based alerting`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Target silently disappears`}),t.jsx(n.td,{children:`No data, no alert`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`up`}),` and absence alerts`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Notification provider outage`}),t.jsx(n.td,{children:`Missed pages`}),t.jsx(n.td,{children:`Multiple providers, retries, escalation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clock skew on push sources`}),t.jsx(n.td,{children:`Out-of-order samples rejected`}),t.jsx(n.td,{children:`Accept small out-of-order windows, use collector timestamps`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Collection`}),t.jsx(n.td,{children:`Pull inside clusters, push to the backend`}),t.jsx(n.td,{children:`Pure push loses scrape-based health; pure pull struggles across networks and for short jobs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Purpose-built TSDB with compressed chunks and object storage`}),t.jsx(n.td,{children:`Row-per-sample SQL is about 30x larger and slower`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Long range`}),t.jsx(n.td,{children:`Downsampled blocks with min, max, sum, count`}),t.jsx(n.td,{children:`Raw only makes year-long queries unusable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Percentiles`}),t.jsx(n.td,{children:`Histogram buckets`}),t.jsx(n.td,{children:`Stored percentiles cannot be aggregated`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cardinality`}),t.jsx(n.td,{children:`Hard limits plus edge aggregation`}),t.jsx(n.td,{children:`Unlimited labels let one team take down the platform`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Alert noise`}),t.jsx(n.td,{children:`for durations, grouping, inhibition`}),t.jsx(n.td,{children:`Raw threshold alerts cause pager fatigue`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Alert reliability`}),t.jsx(n.td,{children:`Regional evaluation, watchdog`}),t.jsx(n.td,{children:`A single central evaluator fails exactly when needed most`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Handles tens of millions of series with compressed, cheap object storage`,`Horizontal scaling of every stateless tier, hash-ring sharding for ingesters`,`Fast dashboards through recording rules, query splitting and result caching`,`Alerts are deduplicated, grouped and routed, so responders get signal, not noise`,`Regional evaluation and a dead man switch keep alerting alive during outages`],cons:[`Many components to run: collectors, distributors, ingesters, compactors, queriers, evaluators, alert managers`,`Cardinality must be policed constantly`,`Downsampling loses detail for old data`,`Ingesters are stateful, so rollouts and rebalancing need care`,`Alert quality depends on good rules and runbooks, not just the platform`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prometheus`}),`, a CNCF graduated project inspired by Google's internal Borgmon, popularized pull-based scraping, label-based series and PromQL. Its TSDB uses Gorilla-style chunk compression and 2 hour blocks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook's Gorilla`}),` paper (VLDB 2015) introduced delta-of-delta timestamps and XOR value compression, reporting about 1.37 bytes per data point.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Monarch`}),` (VLDB 2020) describes a planet-scale, in-memory, multi-tenant time-series system with regional zones and global query fan-out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber M3`}),`, `,t.jsx(n.strong,{children:`Cortex`}),`, `,t.jsx(n.strong,{children:`Grafana Mimir`}),`, `,t.jsx(n.strong,{children:`Thanos`}),` and `,t.jsx(n.strong,{children:`VictoriaMetrics`}),` are open-source systems for horizontally scaling Prometheus-compatible metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alertmanager`}),` from the Prometheus project implements grouping, inhibition, silences and gossip-based HA as described here.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry`}),` has become the common vendor-neutral standard for emitting metrics, traces and logs, with OTLP as the wire protocol, and Prometheus has added OTLP ingestion support.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native or exponential histograms`}),` (in Prometheus and OpenTelemetry) give high-resolution, mergeable latency distributions at much lower series cost than classic fixed buckets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and cardinality management`}),` has become a major focus, with tools that show series cost per team and aggregate or drop unused metrics automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI-assisted triage`}),` features in observability products summarize firing alerts and correlate them with deploys and traces; they assist responders but do not replace well-designed alert rules.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`hospital ward's patient monitors`}),`. Every bed has sensors (exporters) reporting heart rate and oxygen; a central station polls them (pull) or receives readings from wearable devices (push). The station keeps a detailed recent chart and a summarized history (downsampling). Alarms do not sound for a single odd beat, only for a sustained problem (`,t.jsx(n.code,{children:`for`}),` duration). When the power fails on a whole floor, the nurse gets one alarm for the floor, not forty for each bed (grouping and inhibition), and it goes to the nurse responsible for that floor (routing). And the alarm system has its own battery and a test light, because a silent alarm is the worst failure (dead man's switch).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Push or pull for metrics collection? Which would you choose?`,children:t.jsx(n.p,{children:`Both, for different hops. Pull works well inside a cluster: service discovery provides targets, the collector controls load, and a failed scrape is itself a health signal. Push is needed for short-lived jobs, serverless, devices behind NAT and for shipping from clusters to a central backend. A common design is local scraping by agents or OpenTelemetry Collectors with remote-write or OTLP push to the central store, with authentication, per-tenant quotas and explicit absence detection on the push side.`})}),`
`,t.jsx(c,{q:`How does a time-series database store samples so compactly?`,children:t.jsx(n.p,{children:`It buffers recent samples per series in memory and seals them into chunks of about 120 samples. Timestamps use delta-of-delta encoding, which is often a single bit when the scrape interval is regular. Values are XORed with the previous value and only the meaningful bits are written, since consecutive values share most bits. This brings 16 raw bytes down to around 1.4 bytes per sample. Chunks are grouped into immutable time blocks with an inverted label index and uploaded to object storage.`})}),`
`,t.jsx(c,{q:`What is high cardinality and how do you protect the system from it?`,children:t.jsx(n.p,{children:`Cardinality is the number of unique label combinations, and each one is a separate series with memory and index cost. Labels like user ID, request ID or full URL paths create millions of series and can crash ingesters. Protect with per-tenant and per-metric series limits, label value length limits, relabeling or normalization at the collector, edge aggregation that removes unneeded labels, cardinality reports per team, and guidance to put unbounded identifiers in logs and traces, linked via exemplars.`})}),`
`,t.jsx(c,{q:`How do you query a year of data quickly?`,children:t.jsx(n.p,{children:`Downsample. A compactor builds 5 minute and 1 hour resolution blocks from raw data, storing min, max, sum and count for each point so averages and peaks remain correct. The query engine chooses resolution based on range and step. The query frontend splits long ranges into parallel sub-queries and caches aligned results. Recording rules precompute expensive expressions. For percentiles, store histogram buckets and compute quantiles after summing buckets.`})}),`
`,t.jsx(c,{q:`How do you avoid flapping and noisy alerts?`,children:t.jsx(n.p,{children:`Use a for duration so the condition must hold for several evaluations before firing, alert on rates and ratios over windows rather than instantaneous values, add hysteresis where needed, and prefer symptom-based alerts tied to SLOs, such as multi-window burn rates, over every possible cause. In the alert manager, group related alerts, inhibit symptom alerts when the cause is already firing, and route low-severity alerts to tickets instead of pages.`})}),`
`,t.jsx(c,{q:`How do you make sure alerting still works when the infrastructure is failing?`,children:t.jsx(n.p,{children:`Evaluate critical rules close to the data in each region or cluster so they do not depend on a central system or cross-region links. Run evaluators and alert managers as replicated HA sets, with the alert manager deduplicating. Use a dead man's switch: an always-firing watchdog alert sent to an external service that pages if the heartbeat stops. Use a separate meta-monitoring stack and more than one notification provider.`})}),`
`,t.jsx(c,{q:`How would you shard the storage layer?`,children:t.jsx(n.p,{children:`Hash each series, using tenant plus sorted labels, onto a consistent hash ring of ingesters and replicate each series to three of them, with quorum writes. Ingesters keep the recent head in memory with a WAL, and flush immutable blocks to object storage, which holds long-term data with no sharding needed. Queriers fan out to the ingesters for recent data and to a store gateway for older blocks, deduplicating replicas. Shuffle sharding limits each tenant to a subset of ingesters for isolation.`})}),`
`,t.jsx(c,{q:`Why can you not just average p99 latencies across instances?`,children:t.jsx(n.p,{children:`Percentiles are not additive: the average of each instance's p99 is not the fleet p99, and a downsampled average of p99 values is also meaningless. Instead, export histograms with buckets, sum the bucket counts across instances and over time, and compute the quantile from the merged histogram. Native or exponential histograms make this accurate with low series cost.`})}),`
`,t.jsx(c,{q:`How does the alert manager reduce 300 alerts into one useful notification?`,children:t.jsx(n.p,{children:`It deduplicates identical alerts from replicated evaluators using a fingerprint of labels, groups alerts by configured labels such as alert name, cluster and service with a short group wait, applies inhibition rules so a root-cause alert suppresses dependent symptom alerts, checks silences, and then walks a routing tree to pick the right receiver. One notification contains the grouped list, and updates are batched by the group interval.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Metrics monitoring = `,t.jsx(n.strong,{children:`label-based series, compressed time-series blocks, downsampling, cardinality limits and a noise-free, highly available alert path`}),`. In interviews: combine pull inside clusters with push to the backend, explain the head, WAL, chunks and blocks write path with delta-of-delta and XOR compression, shard series on a hash ring with replication, downsample with min, max, sum and count, use histograms for percentiles, police cardinality with limits, evaluate rules with for durations close to the data, and dedup, group, inhibit and route alerts, with a dead man's switch proving the whole path works.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};