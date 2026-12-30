import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Observability Pipelines`,summary:`Move telemetry from apps to backends reliably and affordably: OpenTelemetry Collector agents and gateways, head and tail sampling, cardinality control, routing, buffering and cost management.`,level:`Advanced`,tags:[`OpenTelemetry Collector`,`OTLP`,`tail sampling`,`head sampling`,`cardinality`,`telemetry pipeline`,`Vector`,`Fluent Bit`,`OTTL`,`cost control`],order:17};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`observability pipeline`}),` is the layer between instrumented applications and telemetry backends. It `,t.jsx(n.strong,{children:`receives`}),` metrics, logs and traces, `,t.jsx(n.strong,{children:`processes`}),` them (enrich, filter, redact, sample, aggregate), `,t.jsx(n.strong,{children:`buffers`}),` them through backend outages and `,t.jsx(n.strong,{children:`routes`}),` each piece of data to the right destination. The `,t.jsx(n.strong,{children:`OpenTelemetry Collector`}),` is the standard building block, usually deployed as `,t.jsx(n.strong,{children:`agents`}),` on every node plus a scalable `,t.jsx(n.strong,{children:`gateway`}),` tier. A good pipeline is how you keep telemetry `,t.jsx(n.strong,{children:`useful, compliant and affordable`}),` as volume grows.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Telemetry pipeline`}),`: a chain of components that collect, transform and deliver telemetry from sources (apps, hosts, Kubernetes, cloud services) to sinks (metric stores, log stores, trace stores, archives, SIEMs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry Collector`}),`: a vendor-neutral, pluggable process built from `,t.jsx(n.strong,{children:`receivers`}),`, `,t.jsx(n.strong,{children:`processors`}),`, `,t.jsx(n.strong,{children:`exporters`}),`, `,t.jsx(n.strong,{children:`connectors`}),` and `,t.jsx(n.strong,{children:`extensions`}),`, assembled into per-signal `,t.jsx(n.strong,{children:`pipelines`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OTLP`}),`: the OpenTelemetry Protocol, over gRPC (port 4317) or HTTP (port 4318), the common wire format for all three signals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent`}),`: a collector running next to workloads (DaemonSet per node, or sidecar per pod).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateway`}),`: a central, horizontally scaled pool of collectors that receives from agents and does heavier processing before export.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This topic builds on `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring and Observability`}),`, which covers the signals themselves.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost`}),`: telemetry bills grow with traffic and with the number of services. Logs and high-cardinality metrics often become one of the largest line items in the cloud bill. Filtering and sampling before ingest is far cheaper than paying to store data nobody queries (see `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decoupling`}),`: applications export OTLP to a local endpoint. Changing vendor, adding a second backend or moving logs to cheaper storage becomes a pipeline config change, not a code change in 300 services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability`}),`: a pipeline with queues and retries absorbs backend outages and traffic spikes instead of dropping data or slowing down apps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance`}),`: PII redaction, data residency routing and retention tiers are enforced in one place.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality`}),`: consistent resource attributes (service name, version, cluster, region) are added uniformly, so data can be correlated.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`collector-anatomy`,children:`Collector anatomy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Inside one collector: pipelines per signal, sharing receivers and exporters
flowchart LR
  subgraph Receivers
    R1["otlp · gRPC 4317, HTTP 4318"]
    R2["prometheus · scrape"]
    R3["filelog · container logs"]
  end
  subgraph Processors
    P1["memory_limiter"]
    P2["k8sattributes"]
    P3["filter / transform · OTTL"]
    P4["batch"]
  end
  subgraph Exporters
    E1["otlp · traces backend"]
    E2["prometheusremotewrite"]
    E3["otlphttp · log store"]
  end
  R1 --> P1
  R2 --> P1
  R3 --> P1
  P1 --> P2 --> P3 --> P4
  P4 --> E1
  P4 --> E2
  P4 --> E3
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Receivers`}),` accept data (push, like OTLP) or pull it (Prometheus scraping, reading log files, querying cloud APIs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Processors`}),` run in order. `,t.jsx(n.code,{children:`memory_limiter`}),` comes first so the collector refuses data before it runs out of memory; batching comes late so it groups processed data for efficient export.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exporters`}),` send to backends, each with its own `,t.jsx(n.strong,{children:`sending queue`}),` and `,t.jsx(n.strong,{children:`retry`}),` policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connectors`}),` join pipelines: they act as an exporter for one pipeline and a receiver for another. The `,t.jsx(n.code,{children:`spanmetrics`}),` connector turns traces into RED metrics; the `,t.jsx(n.code,{children:`routing`}),` connector sends data to different pipelines based on attributes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extensions`}),` provide health checks, authentication, and storage for persistent queues.`]}),`
`,t.jsxs(n.li,{children:[`Distributions: `,t.jsx(n.strong,{children:`core`}),` (minimal), `,t.jsx(n.strong,{children:`contrib`}),` (hundreds of components), Kubernetes-focused builds, vendor distributions, or a custom build with only the components you need using the `,t.jsx(n.strong,{children:`OpenTelemetry Collector Builder`}),` (smaller binary, smaller attack surface).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`deployment-topologies-agents-and-gateways`,children:`Deployment topologies: agents and gateways`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two-tier pipeline: lightweight agents per node, a stateful-aware gateway pool
flowchart LR
  subgraph Node1 ["Node 1"]
    A1[App pods] --> AG1["Agent · DaemonSet"]
  end
  subgraph Node2 ["Node 2"]
    A2[App pods] --> AG2["Agent · DaemonSet"]
  end
  AG1 -->|"OTLP, by traceID"| LB{{"loadbalancing exporter"}}
  AG2 -->|"OTLP, by traceID"| LB
  LB --> GW1["Gateway 1 · tail sampling"]
  LB --> GW2["Gateway 2 · tail sampling"]
  GW1 --> K[("Kafka buffer")]
  GW2 --> K
  K --> HOT[("Hot backend · 15 days")]
  K --> COLD[("Object storage · 1 year")]
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where it runs`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Watch out for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`No collector`}),t.jsx(n.td,{children:`SDK exports directly to backend`}),t.jsx(n.td,{children:`Tiny setups, prototypes`}),t.jsx(n.td,{children:`Vendor config in every app, no buffering or central control`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sidecar agent`}),t.jsx(n.td,{children:`One collector per pod`}),t.jsx(n.td,{children:`Strict tenant isolation, serverless-like platforms`}),t.jsx(n.td,{children:`Resource overhead per pod, many instances to upgrade`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DaemonSet agent`}),t.jsx(n.td,{children:`One collector per node`}),t.jsx(n.td,{children:`Host metrics, log files, adding k8s metadata, local offload`}),t.jsx(n.td,{children:`Must stay lightweight; one node's agent is a single point for that node`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gateway pool`}),t.jsx(n.td,{children:`Central deployment behind a load balancer`}),t.jsx(n.td,{children:`Tail sampling, heavy transforms, routing, credentials in one place`}),t.jsx(n.td,{children:`Needs scaling, trace-aware load balancing, is a shared dependency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Message queue tier`}),t.jsx(n.td,{children:`Kafka between gateway and backends`}),t.jsx(n.td,{children:`Large buffers, replay, many consumers`}),t.jsx(n.td,{children:`Operational cost of Kafka; another hop of latency`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The common production design is `,t.jsx(n.strong,{children:`agents for collection and enrichment, gateways for decisions`}),`. Agents keep the app's export path short (localhost or same node). Gateways hold backend credentials, apply organisation-wide policy, and can be scaled independently.`]}),`
`,t.jsx(n.h3,{id:`agent-configuration`,children:`Agent configuration`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# Agent (DaemonSet): receive locally, add Kubernetes metadata, forward by trace ID
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
      http:
        endpoint: 0.0.0.0:4318

processors:
  memory_limiter:
    check_interval: 1s
    limit_percentage: 80
    spike_limit_percentage: 20
  k8sattributes: {}
  batch:
    send_batch_size: 8192
    timeout: 200ms

exporters:
  loadbalancing:
    routing_key: traceID
    protocol:
      otlp:
        tls:
          insecure: true
    resolver:
      k8s:
        service: otel-gateway-headless.observability

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [memory_limiter, k8sattributes, batch]
      exporters: [loadbalancing]
`})}),`
`,t.jsx(n.h2,{id:`sampling`,children:`Sampling`}),`
`,t.jsx(n.p,{children:`Traces are the most voluminous signal per request. Sampling keeps a representative or interesting subset.`}),`
`,t.jsx(n.h3,{id:`head-sampling`,children:`Head sampling`}),`
`,t.jsxs(n.p,{children:[`The decision is made `,t.jsx(n.strong,{children:`at the start`}),` of the trace, in the SDK of the first service, and propagated in the `,t.jsx(n.code,{children:`traceparent`}),` sampled flag so every downstream service follows it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# Keep 10% of new traces, and respect the parent's decision for incoming requests
export OTEL_TRACES_SAMPLER=parentbased_traceidratio
export OTEL_TRACES_SAMPLER_ARG=0.1
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cheap`}),`: unsampled spans are never exported, so there is no pipeline cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blind`}),`: the decision is made before anyone knows whether the request will fail or be slow, so 90% of errors are dropped along with 90% of everything else.`]}),`
`,t.jsxs(n.li,{children:[`Ratio sampling hashes the `,t.jsx(n.strong,{children:`trace ID`}),`, so different services make consistent decisions. Recent OpenTelemetry specification work on consistent probability sampling records the sampling threshold in `,t.jsx(n.code,{children:`tracestate`}),`, so backends can correctly extrapolate counts.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`tail-sampling`,children:`Tail sampling`}),`
`,t.jsxs(n.p,{children:[`The decision is made `,t.jsx(n.strong,{children:`after the trace completes`}),`, in a gateway that has seen all its spans. It can keep every error and every slow request, plus a small share of normal traffic.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# Gateway: keep all errors and slow traces, 5% of the rest
processors:
  tail_sampling:
    decision_wait: 10s
    num_traces: 100000
    expected_new_traces_per_sec: 2000
    policies:
      - name: errors
        type: status_code
        status_code: { status_codes: [ERROR] }
      - name: slow
        type: latency
        latency: { threshold_ms: 1000 }
      - name: baseline
        type: probabilistic
        probabilistic: { sampling_percentage: 5 }
`})}),`
`,t.jsx(n.p,{children:`Tail sampling has real costs:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`All spans of a trace must reach the same gateway instance.`}),` Agents use the `,t.jsx(n.code,{children:`loadbalancing`}),` exporter with `,t.jsx(n.code,{children:`routing_key: traceID`}),` and a DNS or Kubernetes resolver, so traces are consistently hashed across gateways. When the gateway pool scales, some traces are split during the rebalance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory`}),`: every in-flight trace is held for `,t.jsx(n.code,{children:`decision_wait`}),` (default 30 seconds). Memory is roughly traces per second times wait time times average trace size.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Late spans`}),`: spans arriving after the decision (async work, long-running jobs) may be dropped or decided separately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metrics must come first`}),`: if you derive RED metrics from spans, compute them with `,t.jsx(n.code,{children:`spanmetrics`}),` `,t.jsx(n.strong,{children:`before`}),` sampling, or your error rates will reflect the sampled data.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Tail sampling across two services and two agents
sequenceDiagram
  autonumber
  participant A as Checkout SDK
  participant B as Payments SDK
  participant AG as Agents
  participant G2 as Gateway 2
  participant T as Trace backend
  A->>AG: spans for trace 4bf9
  B->>AG: spans for trace 4bf9
  AG->>G2: hash 4bf9 to gateway 2
  G2->>G2: buffer spans for decision_wait
  G2->>G2: policy errors matched
  G2->>T: export full trace
  Note over G2: traces with no match are kept at 5%
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Head sampling`}),t.jsx(n.th,{children:`Tail sampling`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decision point`}),t.jsx(n.td,{children:`First service, at request start`}),t.jsx(n.td,{children:`Gateway, after trace completes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Keeps all errors`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes, by policy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pipeline cost`}),t.jsx(n.td,{children:`Lowest, dropped at source`}),t.jsx(n.td,{children:`All spans travel to the gateway first`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infrastructure`}),t.jsx(n.td,{children:`None beyond the SDK`}),t.jsx(n.td,{children:`Trace-aware load balancing, memory for buffering`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical use`}),t.jsx(n.td,{children:`Very high volume, uniform traffic`}),t.jsx(n.td,{children:`Debugging-focused tracing, SLO investigations`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Many teams `,t.jsx(n.strong,{children:`combine both`}),`: a generous head sample (say 25 to 50%) to cap volume at the source, then tail sampling to keep the interesting part of that.`]}),`
`,t.jsx(n.h2,{id:`cardinality`,children:`Cardinality`}),`
`,t.jsxs(n.p,{children:[`For metrics, cost and performance are driven by `,t.jsx(n.strong,{children:`cardinality`}),`: the number of unique time series, which is the product of the number of distinct values of every label.`]}),`
`,t.jsx(o,{items:[{value:`30,000`,label:`series: 10 endpoints x 5 status codes x 3 methods x 200 pods`},{value:`3 billion`,label:`series if you add a user_id label with 100,000 values`},{value:`4317 / 4318`,label:`OTLP over gRPC and over HTTP`},{value:`30 s`,label:`default tail sampling decision_wait`}]}),`
`,t.jsx(n.p,{children:`Pipeline techniques for cardinality control:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop unbounded labels`}),` (user IDs, request IDs, full URLs, session tokens) before export. Put those in traces and logs, which handle high cardinality better.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Normalise values`}),`: replace `,t.jsx(n.code,{children:`/users/8812/orders`}),` with the route template `,t.jsx(n.code,{children:`/users/:id/orders`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregate away dimensions`}),` you do not query, such as pod name for a service-level metric. Keep it only where it is needed for debugging saturation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limit per-tenant series`}),` in the backend (Mimir and Cortex support per-tenant limits) so one team cannot explode the shared store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch the trend`}),`: alert on series count growth per metric name, so a bad label is caught in hours rather than at the end-of-month invoice.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`processors:
  transform/cardinality:
    error_mode: ignore
    metric_statements:
      - context: datapoint
        statements:
          - delete_key(attributes, "user_id")
          - delete_key(attributes, "request_id")
  filter/healthchecks:
    error_mode: ignore
    traces:
      span:
        - attributes["url.path"] == "/healthz"
  filter/debug-logs:
    error_mode: ignore
    logs:
      log_record:
        - severity_number < SEVERITY_NUMBER_INFO
  transform/redact:
    error_mode: ignore
    log_statements:
      - context: log
        statements:
          - delete_key(attributes, "user.email")
          - replace_pattern(body, "\\\\b\\\\d{16}\\\\b", "****************")
`})}),`
`,t.jsxs(n.p,{children:[`These use `,t.jsx(n.strong,{children:`OTTL`}),` (OpenTelemetry Transformation Language), a small expression language shared by the filter, transform and routing components.`]}),`
`,t.jsx(n.h2,{id:`routing`,children:`Routing`}),`
`,t.jsx(n.p,{children:`Not all data deserves the same destination:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`By signal`}),`: traces to Tempo or Jaeger, metrics to Prometheus or Mimir, logs to Loki or Elasticsearch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`By value`}),`: errors and audit logs to the hot store; debug and access logs to cheap object storage for rare queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`By tenant or team`}),`: separate backends or projects per business unit, with separate cost attribution.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`By compliance`}),`: EU data to EU backends; security events copied to the SIEM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan out`}),`: during a vendor migration, send the same data to old and new backends in parallel.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`connectors:
  routing:
    default_pipelines: [logs/standard]
    table:
      - statement: route() where attributes["service.namespace"] == "payments"
        pipelines: [logs/audit]
`})}),`
`,t.jsx(n.h2,{id:`buffering-backpressure-and-reliability`,children:`Buffering, backpressure and reliability`}),`
`,t.jsxs(n.p,{children:[`A pipeline must decide what happens when a destination is slow or down. The options are to `,t.jsx(n.strong,{children:`slow the sender`}),` (backpressure), `,t.jsx(n.strong,{children:`buffer`}),`, or `,t.jsx(n.strong,{children:`drop`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-memory sending queues`}),` absorb short blips; their contents are lost if the collector restarts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Persistent queues`}),` (the `,t.jsx(n.code,{children:`file_storage`}),` extension behind an exporter's `,t.jsx(n.code,{children:`sending_queue`}),`) survive restarts, bounded by disk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries`}),` with exponential backoff and a maximum elapsed time, after which data is dropped and counted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),` between tiers gives hours of buffering, replay, and multiple independent consumers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`memory_limiter`}),` makes receivers refuse data when memory is high; OTLP senders then retry, which pushes backpressure upstream instead of crashing the collector. See `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),` and `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`extensions:
  file_storage:
    directory: /var/lib/otelcol/queue

exporters:
  otlphttp/backend:
    endpoint: https://otlp.backend.example.com
    sending_queue:
      enabled: true
      storage: file_storage
      queue_size: 5000
    retry_on_failure:
      enabled: true
      initial_interval: 5s
      max_interval: 30s
      max_elapsed_time: 300s

service:
  extensions: [file_storage]
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Exporter states under a backend outage
stateDiagram-v2
  [*] --> Healthy
  Healthy: Healthy · exporting batches
  Retrying: Retrying · backoff, queue growing
  QueueFull: Queue full · new data rejected
  Dropping: Dropping · retries exhausted, counted
  Healthy --> Retrying: backend 5xx or timeout
  Retrying --> Healthy: backend recovers, queue drains
  Retrying --> QueueFull: outage longer than buffer
  QueueFull --> Dropping: max elapsed time reached
  QueueFull --> Healthy: backend recovers
  Dropping --> Healthy: backend recovers
`})}),`
`,t.jsx(l,{title:`Backend outage: buffer, backpressure, recover`,height:380,nodes:[{id:`app`,label:`Checkout pods`,sub:`OTel SDK`,x:9,y:20,kind:`service`},{id:`agent`,label:`Agent`,sub:`DaemonSet`,x:34,y:20,kind:`worker`},{id:`gw`,label:`Gateway`,sub:`tail sampling`,x:62,y:20,kind:`worker`},{id:`q`,label:`Persistent queue`,sub:`file_storage`,x:62,y:80,kind:`queue`},{id:`be`,label:`Trace backend`,sub:`vendor SaaS`,x:92,y:20,kind:`external`},{id:`mon`,label:`Collector metrics`,sub:`self-monitoring`,x:92,y:80,kind:`db`}],steps:[{from:`app`,to:`agent`,label:`OTLP gRPC to node agent`,detail:`The SDK batches spans and exports to the agent on the same node. Short hop, no backend credentials in the app.`},{from:`agent`,to:`gw`,label:`loadbalancing by traceID`,detail:`All spans of a trace land on the same gateway, which waits for the trace to complete before applying sampling policies.`},{from:`gw`,to:`be`,label:`export: 503 Service Unavailable`,tone:`bad`,detail:`The vendor has an ingestion incident. The exporter starts retrying with exponential backoff.`},{from:`gw`,to:`q`,label:`enqueue batches to disk`,tone:`warn`,detail:`New batches go to the persistent sending queue. A collector restart now would not lose them.`},{from:`gw`,to:`mon`,label:`otelcol_exporter_queue_size rising`,tone:`warn`,detail:`Self-monitoring metrics show queue growth and failed sends. An alert fires on queue fill ratio, not on the first failure.`},{from:`gw`,to:`agent`,label:`memory_limiter: refuse data`,tone:`warn`,detail:`As memory approaches its limit, the gateway rejects new data. Agents retry and buffer themselves, pushing backpressure upstream instead of crashing.`},{from:`gw`,to:`be`,label:`backend back: 200 OK`,tone:`ok`,detail:`Ingestion recovers. The exporter drains the queue while still accepting new data.`},{from:`q`,to:`be`,label:`queue drained, gap closed`,tone:`ok`,detail:`Traces from the outage window arrive late but complete. Only data older than max_elapsed_time was dropped, and that count is visible in metrics.`}]}),`
`,t.jsx(n.h3,{id:`monitor-the-pipeline-itself`,children:`Monitor the pipeline itself`}),`
`,t.jsxs(n.p,{children:[`The collector emits its own metrics. Alert on them, ideally into a `,t.jsx(n.strong,{children:`separate`}),` monitoring path so a pipeline failure does not hide itself:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`otelcol_receiver_refused_spans`}),` (and the metric and log equivalents): data rejected at the door.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`otelcol_exporter_send_failed_spans`}),`: exports that failed after retries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`otelcol_exporter_queue_size`}),` versus `,t.jsx(n.code,{children:`otelcol_exporter_queue_capacity`}),`: how close you are to dropping.`]}),`
`,t.jsx(n.li,{children:`CPU, memory and GC of the collector processes, and gateway pool autoscaling events.`}),`
`]}),`
`,t.jsx(n.h2,{id:`cost-control-playbook`,children:`Cost control playbook`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure first`}),`: volume and cost per signal, per service, per team. Add `,t.jsx(n.code,{children:`service.name`}),` and team attributes so you can attribute spend.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop what nobody uses`}),`: health checks, debug logs in production, duplicate metrics from multiple exporters, unused histogram buckets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sample traces`}),` with head plus tail sampling; keep errors and slow requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Convert logs to metrics`}),` where you only count things (requests per status code), using connectors or log-to-metric processors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tier storage`}),`: hot store for days, object storage for months, rehydrate on demand.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cap cardinality`}),` with label allow-lists and per-tenant limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Review regularly`}),`: telemetry grows silently with every new service and label.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`tools`,children:`Tools`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`Role`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OpenTelemetry Collector`}),t.jsx(n.td,{children:`Vendor-neutral agent and gateway for all signals, the de facto standard`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OpenTelemetry Operator`}),t.jsx(n.td,{children:`Kubernetes operator for collectors, auto-instrumentation and Prometheus target allocation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fluent Bit, Fluentd`}),t.jsx(n.td,{children:`Lightweight log and metric forwarders, widely used as Kubernetes log agents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vector`}),t.jsx(n.td,{children:`High-performance pipeline in Rust; also underpins Datadog Observability Pipelines`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cribl Stream`}),t.jsx(n.td,{children:`Commercial pipeline focused on routing, reduction and replay of logs and security data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Grafana Alloy`}),t.jsx(n.td,{children:`Grafana's OpenTelemetry Collector distribution that replaced Grafana Agent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka`}),t.jsx(n.td,{children:`Durable buffer and fan-out between pipeline tiers`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Decouples applications from backends, so vendor changes are config changes`,`Large cost savings from filtering, sampling and tiered routing`,`Buffers through backend outages and traffic spikes`,`Central place for PII redaction, enrichment and compliance routing`,`Consistent metadata across all signals improves correlation`],cons:[`Another distributed system to run, scale, upgrade and monitor`,`Tail sampling needs trace-aware load balancing and significant memory`,`Misconfigured filters can silently drop the data you need in an incident`,`Extra hops add delivery latency to telemetry`,`Sampling and aggregation make some questions unanswerable later`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use agents`}),` almost always in Kubernetes: they add metadata, collect logs and host metrics, and offload export from apps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add a gateway`}),` when you need tail sampling, central credentials, organisation-wide filtering, or multiple backends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add Kafka`}),` when outages must not lose data for hours, or many consumers (SIEM, data lake, vendor) need the same stream.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skip the heavy tiers`}),` for small systems; direct SDK export to a managed backend is fine until cost or control becomes a problem.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Put `,t.jsx(n.strong,{children:`memory_limiter first`}),` and batching near the end of every pipeline; size limits from load tests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standardise resource attributes`}),` (`,t.jsx(n.code,{children:`service.name`}),`, `,t.jsx(n.code,{children:`service.version`}),`, `,t.jsx(n.code,{children:`deployment.environment`}),`, cluster, region) using semantic conventions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Derive metrics before sampling`}),` (`,t.jsx(n.code,{children:`spanmetrics`}),`), so dashboards and SLOs see 100% of traffic.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`persistent queues`}),` on gateways and size buffers for your longest expected backend outage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version and test pipeline config`}),` like code: lint, run in staging with replayed data, roll out gradually.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build custom distributions`}),` with only needed components to reduce binary size and attack surface.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`redaction at the earliest hop`}),` possible (agent), so sensitive data never crosses the network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alert on the pipeline`}),` from an independent path.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unbounded labels`}),` reaching the metrics store, discovered only on the invoice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tail sampling without trace-aware routing`}),`, producing broken, partial traces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Computing error rates from sampled spans`}),`, under-reporting incidents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silent drops`}),`: queues full or retries exhausted, with nobody watching the collector metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One giant gateway config`}),` shared by all teams, where a bad filter from one team drops another team's data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Too-short decision_wait`}),`, so long requests are decided before their last spans arrive.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Many large Kubernetes users run the `,t.jsx(n.strong,{children:`OpenTelemetry Collector`}),` as a DaemonSet agent plus gateway pool, managed by the `,t.jsx(n.strong,{children:`OpenTelemetry Operator`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),`, which created Jaeger, and other large companies have described tracing pipelines that keep errors and slow requests while sampling routine traffic heavily, because storing every span at their scale is impractical.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Datadog Observability Pipelines`}),` is built on `,t.jsx(n.strong,{children:`Vector`}),`, which Datadog acquired along with its creator Timber in 2021.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cribl Stream`}),` is widely used by security and IT teams to reduce and route log data before it reaches Splunk or a SIEM, often cutting ingest volume substantially.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OTLP everywhere`}),`: most vendors accept OTLP natively, and Prometheus 3.0 added native OTLP ingestion, so a single collector pipeline can feed open-source and commercial backends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grafana Alloy`}),` (2024) replaced Grafana Agent as an OpenTelemetry Collector distribution with its own configuration language.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpAMP`}),` (Open Agent Management Protocol) lets a control plane manage fleets of collectors remotely: push config, report health, upgrade.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OTel Arrow`}),` adds a column-oriented protocol between collectors to compress high-volume telemetry much better than plain OTLP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`eBPF instrumentation`}),` (OpenTelemetry eBPF Instrumentation, originally Grafana Beyla) creates spans and metrics without code changes, which increases data volume and makes pipeline-side filtering more important.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Profiles`}),` as a fourth OpenTelemetry signal are flowing through the same collector pipelines.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Direct SDK export`,tagline:`App to backend`,points:[`Simplest setup, fewest moving parts`,`Backend config and credentials in every app`,`No central filtering or tail sampling`,`Outage handling limited to SDK retries`]},{title:`Agent only`,tagline:`Collector per node`,points:[`Local offload, k8s metadata, log files`,`Cheap and close to workloads`,`Cannot tail sample across services`,`Config spread across many instances`]},{title:`Agent plus gateway`,tagline:`Two-tier pipeline`,points:[`Tail sampling and central policy`,`Credentials and routing in one tier`,`Scales independently of apps`,`Extra hop and a system to operate`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An observability pipeline is like a `,t.jsx(n.strong,{children:`postal sorting network`}),`. Local post offices (agents) collect letters from every street and stamp them with the sender's district (Kubernetes metadata). Regional sorting centres (gateways) open bulk mail, throw away junk (filtering), keep one sample from each campaign (sampling), black out sensitive details (redaction) and route each item to the right destination. When a destination city is snowed in, mail waits in the warehouse (persistent queue) instead of being thrown away, and if the warehouse is full, the local offices are told to hold mail for a while (backpressure).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Design a telemetry pipeline for 500 microservices on Kubernetes.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instrumentation`}),`: OpenTelemetry SDKs (plus auto-instrumentation via the Operator) exporting OTLP to a node-local endpoint, with standard resource attributes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents`}),`: Collector DaemonSet with `,t.jsx(n.code,{children:`memory_limiter`}),`, `,t.jsx(n.code,{children:`k8sattributes`}),`, early PII redaction, log collection via `,t.jsx(n.code,{children:`filelog`}),`, host metrics, and the `,t.jsx(n.code,{children:`loadbalancing`}),` exporter keyed by trace ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateways`}),`: an autoscaled pool doing `,t.jsx(n.code,{children:`spanmetrics`}),`, tail sampling (errors, slow, small baseline), cardinality controls, routing by signal and tenant, with persistent queues and retries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Buffer`}),`: optionally Kafka between gateways and backends for long outages and fan-out to a SIEM or data lake.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backends`}),`: metrics (Prometheus-compatible store), traces, logs, plus object storage for cheap long-term retention.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations`}),`: config in Git, staged rollouts, OpAMP or GitOps for fleet management, and pipeline health alerts on an independent path.`]}),`
`]})}),`
`,t.jsxs(c,{q:`Head sampling vs tail sampling: what are the trade-offs?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Head sampling`}),` decides at the root span, before the outcome is known, using a ratio on the trace ID; the decision propagates via `,t.jsx(n.code,{children:`traceparent`}),`. It is nearly free (unsampled spans are never sent) but drops errors and slow requests at the same rate as everything else.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Tail sampling`}),` decides after the trace completes, in a gateway that has all spans, so it can keep every error and slow trace. It requires routing all spans of a trace to the same instance, buffering traces in memory for the decision window, and paying to move 100% of spans to the gateway. A common combination is moderate head sampling to cap volume, then tail sampling for interesting traces.`]})]}),`
`,t.jsx(c,{q:`Why does tail sampling need a load-balancing exporter?`,children:t.jsxs(n.p,{children:[`A sampling decision needs `,t.jsx(n.strong,{children:`every span`}),` of a trace. In a distributed system, spans for one trace are produced by many services on many nodes and would naturally land on different gateway instances, each seeing a fragment. The `,t.jsx(n.code,{children:`loadbalancing`}),` exporter in the agent tier hashes the `,t.jsx(n.strong,{children:`trace ID`}),` to pick a gateway, so all spans of that trace reach the same instance. It discovers gateways via DNS or the Kubernetes API, and uses consistent hashing so scaling the pool moves only a fraction of traces, though some traces may still be split during the change.`]})}),`
`,t.jsxs(c,{q:`What is metric cardinality and how do you control it in the pipeline?`,children:[t.jsxs(n.p,{children:[`Cardinality is the number of unique time series: the product of the distinct values of every label on a metric. Adding a label like `,t.jsx(n.code,{children:`user_id`}),` multiplies series by the number of users, which drives storage, memory and query cost, and can make the metrics backend fall over.`]}),t.jsxs(n.p,{children:[`In the pipeline: `,t.jsx(n.strong,{children:`delete`}),` unbounded labels with OTTL transforms, `,t.jsx(n.strong,{children:`normalise`}),` values such as URL paths to route templates, `,t.jsx(n.strong,{children:`aggregate away`}),` unneeded dimensions, use `,t.jsx(n.strong,{children:`allow-lists`}),` of labels per metric, and enforce `,t.jsx(n.strong,{children:`per-tenant limits`}),` in the backend. Move high-cardinality detail into traces and logs, and alert on series growth.`]})]}),`
`,t.jsx(c,{q:`What happens when the telemetry backend is down?`,children:t.jsxs(n.p,{children:[`With a well-built pipeline: exporters `,t.jsx(n.strong,{children:`retry`}),` with backoff, data goes into `,t.jsx(n.strong,{children:`sending queues`}),` (persistent on disk if configured), and the queue drains when the backend recovers. If the outage outlasts the buffer, the queue fills and data is `,t.jsx(n.strong,{children:`dropped and counted`}),`. As memory rises, `,t.jsx(n.code,{children:`memory_limiter`}),` makes receivers `,t.jsx(n.strong,{children:`refuse`}),` data, and OTLP senders retry, pushing backpressure upstream. For long outages or zero-loss requirements, put `,t.jsx(n.strong,{children:`Kafka`}),` between tiers. Importantly, telemetry should never block the application: SDKs export asynchronously and drop rather than slow requests.`]})}),`
`,t.jsxs(c,{q:`Agents vs gateways: what belongs where?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Agents`}),` (per node or sidecar) do work that needs locality or must happen early: receiving from local apps, reading log files, host metrics, adding Kubernetes metadata, PII redaction, and forwarding. They stay lightweight because they share nodes with workloads.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Gateways`}),` do work that needs a global view or central control: tail sampling, `,t.jsx(n.code,{children:`spanmetrics`}),`, cross-team filtering and routing, backend credentials, and large persistent queues. They scale independently and can be upgraded without touching every node.`]})]}),`
`,t.jsx(c,{q:`How would you cut a telemetry bill by half without losing debugging ability?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Attribute cost`}),` by service and team to find the biggest sources.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop noise`}),`: health checks, debug logs, duplicate metrics, unused histogram buckets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix cardinality`}),`: remove unbounded labels and normalise paths.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sample traces`}),` with tail sampling, keeping errors and slow traces, and compute RED metrics before sampling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Convert count-only logs to metrics`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tier storage`}),`: short hot retention, archive to object storage with rehydration.`]}),`
`,t.jsx(n.li,{children:`Validate with on-call engineers that the data they use during incidents is still present, and watch for regressions in time to diagnose.`}),`
`]})}),`
`,t.jsx(c,{q:`Where should PII redaction happen?`,children:t.jsxs(n.p,{children:[`As `,t.jsx(n.strong,{children:`early`}),` as possible: ideally in the application (do not log it at all), otherwise in the `,t.jsx(n.strong,{children:`agent`}),` on the same node, so sensitive data never crosses the network or reaches a shared gateway. Use OTTL transforms or attribute processors to delete or hash known keys and regex-replace patterns such as card numbers in log bodies. Keep a second check at the gateway as defence in depth, and route regulated data to region-specific backends where residency rules apply.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`An observability pipeline `,t.jsx(n.strong,{children:`receives, processes, buffers and routes`}),` telemetry between apps and backends. In interviews, describe the `,t.jsx(n.strong,{children:`agent plus gateway`}),` topology with the OpenTelemetry Collector, explain `,t.jsx(n.strong,{children:`head vs tail sampling`}),` (and why tail sampling needs trace-ID load balancing), control `,t.jsx(n.strong,{children:`cardinality`}),` and `,t.jsx(n.strong,{children:`cost`}),` with filtering and routing, and make the pipeline `,t.jsx(n.strong,{children:`reliable`}),` with memory limits, persistent queues, backpressure and self-monitoring.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};