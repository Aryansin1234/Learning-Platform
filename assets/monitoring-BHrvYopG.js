import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Monitoring & Observability`,summary:`Collect metrics, logs and traces so you can spot problems before users do, and ask new questions when something unexpected breaks.`,level:`Core`,tags:[`metrics`,`logs`,`traces`,`OpenTelemetry`,`Prometheus`,`golden signals`,`SLO`,`error budget`],order:4};function r(e){let n={code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Monitoring`}),` watches known signals and alerts when they cross a line. `,t.jsx(n.strong,{children:`Observability`}),` is being able to explain `,t.jsx(n.em,{children:`why`}),` a system behaves as it does from its outputs: `,t.jsx(n.strong,{children:`metrics, logs and traces`}),`. Alert on user-facing symptoms tied to `,t.jsx(n.strong,{children:`SLOs`}),`, and use the rest to diagnose.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Monitoring`}),` is the process of `,t.jsx(n.strong,{children:`collecting, analysing and visualising`}),` data about a system (metrics, logs, traces) to understand its health and performance, `,t.jsx(n.strong,{children:`detect problems early`}),` and `,t.jsx(n.strong,{children:`alert`}),` the right people.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Observability`}),` is a property of the system: how well you can understand its internal state from the data it emits, including for failures you never predicted.`]}),`
`,t.jsx(i,{items:[{title:`Monitoring`,tagline:`Is something wrong?`,points:[`Predefined dashboards and alerts`,`Answers known questions: CPU, error rate, latency`,`Works well for known failure modes`,`Like taking a temperature`]},{title:`Observability`,tagline:`Why is it wrong?`,points:[`Rich, high-cardinality, correlated telemetry`,`Lets you ask new questions without shipping new code`,`Needed for unknown-unknowns in distributed systems`,`Like a full diagnosis with tests and scans`]}]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Detect early`}),`: catch rising errors or latency before users complain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reduce MTTR`}),` (mean time to recovery): find the faulty service, version or dependency quickly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity planning`}),`: see trends in traffic and saturation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Accountability`}),`: measure against SLOs and SLAs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business insight`}),`: orders per minute or sign-ups dropping is often the first sign of a bug.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`types-of-monitoring`,children:`Types of monitoring`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`What it watches`}),t.jsx(n.th,{children:`Tools`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infrastructure`}),t.jsx(n.td,{children:`CPU, memory, disk, network of hosts and containers`}),t.jsx(n.td,{children:`Prometheus node exporter, CloudWatch, Datadog`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Application (APM)`}),t.jsx(n.td,{children:`Latency, errors, throughput, slow queries, traces`}),t.jsx(n.td,{children:`Datadog APM, New Relic, Dynatrace, OpenTelemetry`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network`}),t.jsx(n.td,{children:`Bandwidth, packet loss, DNS, connectivity`}),t.jsx(n.td,{children:`ThousandEyes, Cilium Hubble, VPC flow logs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Log`}),t.jsx(n.td,{children:`Errors and events from application and system logs`}),t.jsx(n.td,{children:`ELK, Splunk, Loki`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Security (SIEM)`}),t.jsx(n.td,{children:`Intrusions, suspicious logins, audit trails`}),t.jsx(n.td,{children:`Splunk, ELK (Elastic Security), Wazuh`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business metrics`}),t.jsx(n.td,{children:`Orders, payments, sign-ups, revenue per minute`}),t.jsx(n.td,{children:`Grafana, Datadog, custom dashboards`})]})]})]}),`
`,t.jsx(n.h2,{id:`the-three-pillars-plus-profiles`,children:`The three pillars (plus profiles)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metrics`}),`: numeric time series, cheap to store and fast to query. Good for dashboards and alerts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logs`}),`: timestamped event records with detail. Good for 'what exactly happened'. Use structured (JSON) logs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Traces`}),`: one request's path across services as a tree of spans. Good for 'where did the time go'.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Profiles`}),` (the emerging fourth signal): which functions burn CPU or memory in production.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The real value comes from `,t.jsx(n.strong,{children:`correlation`}),`: a trace ID in every log line, exemplars linking a latency spike to a sample trace.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Apps emit OTLP to a collector, which processes and routes each signal to a backend
flowchart LR
  subgraph Apps ["Instrumented services (OTel SDK / eBPF)"]
    A1[Order service]
    A2[Payment service]
  end
  A1 -->|OTLP| COL
  A2 -->|OTLP| COL
  COL["OpenTelemetry Collector: receive, batch, filter, sample, enrich"]
  COL -->|metrics| PM[("Prometheus / Mimir")]
  COL -->|logs| LG[("Loki / Elasticsearch")]
  COL -->|traces| TR[("Jaeger / Tempo")]
  PM --> G[Grafana dashboards]
  LG --> G
  TR --> G
  PM --> AM{{Alertmanager}}
  AM --> PD(["PagerDuty / Opsgenie"])
`})}),`
`,t.jsx(n.h2,{id:`four-golden-signals`,children:`Four golden signals`}),`
`,t.jsx(n.p,{children:`From the Google SRE book, the four signals to watch for any user-facing service:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Signal`}),t.jsx(n.th,{children:`Meaning`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Time to serve a request (track successes and errors separately)`}),t.jsx(n.td,{children:`p99 checkout latency 800 ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traffic`}),t.jsx(n.td,{children:`Demand on the system`}),t.jsx(n.td,{children:`12k requests per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Errors`}),t.jsx(n.td,{children:`Rate of failed requests (explicit 5xx and wrong answers)`}),t.jsx(n.td,{children:`0.4% of requests return 5xx`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Saturation`}),t.jsx(n.td,{children:`How full the system is`}),t.jsx(n.td,{children:`CPU 85%, queue depth, DB connection pool 95% used`})]})]})]}),`
`,t.jsx(n.h3,{id:`red-vs-use`,children:`RED vs USE`}),`
`,t.jsx(i,{items:[{title:`RED method`,tagline:`For request-driven services`,points:[`Rate: requests per second`,`Errors: failed requests per second`,`Duration: latency distribution (p50, p95, p99)`,`Tells you how users experience a service`]},{title:`USE method`,tagline:`For resources (CPU, disk, pools)`,points:[`Utilisation: percent of time busy`,`Saturation: queued work waiting`,`Errors: error events on the resource`,`Tells you which resource is the bottleneck`]}]}),`
`,t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`RED`}),` on every service dashboard and `,t.jsx(n.strong,{children:`USE`}),` when you need to find which resource is the bottleneck.`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% From signal to fix: the monitoring loop
flowchart LR
  I[Instrument] --> C[Collect]
  C --> S[Store]
  S --> V[Visualise]
  S --> AL[Alert on SLO burn]
  AL --> R[On-call responds]
  R --> D["Diagnose with traces, logs, profiles"]
  D --> F["Fix / auto-remediate"]
  F --> P[Postmortem and new alerts]
  P --> I
`})}),`
`,t.jsxs(n.p,{children:[`Below, one request is traced across three services. The W3C `,t.jsx(n.code,{children:`traceparent`}),` header carries the trace ID from hop to hop, the OpenTelemetry Collector gathers the spans, and an SLO alert fires with a link straight to the trace.`]}),`
`,t.jsx(l,{title:`Trace propagation to an alert`,height:360,nodes:[{id:`gw`,label:`API gateway`,sub:`OTel SDK`,x:10,y:25,kind:`lb`},{id:`ord`,label:`Orders service`,sub:`OTel SDK`,x:36,y:25,kind:`service`},{id:`pay`,label:`Payments service`,sub:`OTel SDK`,x:62,y:25,kind:`service`},{id:`alert`,label:`Alertmanager`,sub:`to PagerDuty`,x:88,y:25,kind:`external`},{id:`col`,label:`OTel Collector`,sub:`OTLP :4317`,x:40,y:80,kind:`worker`},{id:`be`,label:`Tempo + Prometheus`,sub:`traces + metrics`,x:80,y:80,kind:`db`}],steps:[{from:`gw`,to:`gw`,label:`new trace 4bf92f…, root span`,detail:`No traceparent arrived with the request, so the gateway SDK creates a 16-byte trace ID and a root span.`},{from:`gw`,to:`ord`,label:`traceparent: 00-4bf92f…-00f067…-01`,detail:`Format is version, trace ID, parent span ID, flags. The 01 flag means sampled.`},{from:`ord`,to:`pay`,label:`traceparent: 00-4bf92f…-b7ad6b…-01`,detail:`Same trace ID, but the parent ID is now the orders span. That is how the backend rebuilds the tree.`},{from:`pay`,to:`col`,label:`OTLP/gRPC ExportTraceRequest`,detail:`Each SDK batches finished spans and exports them asynchronously, so the request path is not slowed down.`},{from:`col`,to:`col`,label:`tail sampling: keep errors, slow`,detail:`The collector waits for the whole trace, keeps all errors and slow traces, and samples a small share of the rest.`},{from:`col`,to:`be`,label:`spans + spanmetrics (RED)`,detail:`Traces go to Tempo. The spanmetrics connector turns spans into rate, error and duration metrics for Prometheus, with exemplars pointing at trace IDs.`},{from:`be`,to:`alert`,label:`burn rate 14.4x over 1 h`,tone:`bad`,detail:`The payments error rate is eating the 30-day error budget fast. The burn-rate rule fires.`},{from:`alert`,to:`alert`,label:`page on-call + exemplar link`,tone:`warn`,detail:`The page includes a link to an example failing trace, so the engineer starts from the exact slow span instead of a dashboard.`}]}),`
`,t.jsx(n.h3,{id:`techniques-and-tools`,children:`Techniques and tools`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metrics`}),`: Prometheus (pull-based scraping), CloudWatch, Datadog.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logs`}),`: ELK (Elasticsearch, Logstash, Kibana), Splunk, Loki.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tracing`}),`: Jaeger, Zipkin, with `,t.jsx(n.strong,{children:`OpenTelemetry`}),` for instrumentation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health checks`}),`: Kubernetes `,t.jsx(n.strong,{children:`liveness`}),` (restart if dead) and `,t.jsx(n.strong,{children:`readiness`}),` (remove from load balancing until ready) probes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alerting and on-call`}),`: Alertmanager, PagerDuty, Opsgenie.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Visualisation`}),`: Grafana, Kibana.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`promql-example`,children:`PromQL example`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-promql`,children:`# Error ratio for the checkout service over 5 minutes
sum(rate(http_requests_total{service="checkout", status=~"5.."}[5m]))
/
sum(rate(http_requests_total{service="checkout"}[5m]))

# p99 latency from a histogram
histogram_quantile(0.99,
  sum by (le) (rate(http_request_duration_seconds_bucket{service="checkout"}[5m])))
`})}),`
`,t.jsx(n.h2,{id:`slis-slos-slas-and-error-budgets`,children:`SLIs, SLOs, SLAs and error budgets`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLI`}),` (indicator): a measured value, for example 'fraction of checkout requests served under 300 ms with a non-5xx status'.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLO`}),` (objective): the internal target for the SLI, for example 99.9% over 30 days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLA`}),` (agreement): a contract with customers, with penalties (credits) if missed. Always looser than the SLO.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Error budget`}),`: `,t.jsx(n.code,{children:`1 - SLO`}),`. At 99.9% over 30 days you may fail 0.1% of requests, about 43 minutes of full downtime. Budget left means ship faster; budget spent means freeze risky releases and fix reliability.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`99.9%`,label:`43.2 min error budget / 30 days`},{value:`99.95%`,label:`21.6 min error budget / 30 days`},{value:`99.99%`,label:`4.3 min error budget / 30 days`}]}),`
`,t.jsx(n.h3,{id:`alert-on-symptoms-not-causes`,children:`Alert on symptoms, not causes`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Symptoms`}),` are what users feel: high error rate, slow checkout, SLO burning. Page on these.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Causes`}),` are internal: high CPU, one pod restarted, disk at 70%. Put them on dashboards or low-urgency tickets; they often do not hurt users.`]}),`
`,t.jsxs(n.li,{children:[`Every page should be `,t.jsx(n.strong,{children:`urgent, actionable and user-impacting`}),`, with a runbook link.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`burn-rate-alerts`,children:`Burn-rate alerts`}),`
`,t.jsx(n.p,{children:`Burn rate is how fast you are spending the error budget. A burn rate of 1 uses exactly the budget over the SLO window; 14.4 would exhaust a 30-day budget in about 2 days.`}),`
`,t.jsxs(n.p,{children:[`Google's recommended `,t.jsx(n.strong,{children:`multi-window, multi-burn-rate`}),` setup:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Severity`}),t.jsx(n.th,{children:`Burn rate`}),t.jsx(n.th,{children:`Long window`}),t.jsx(n.th,{children:`Short window`}),t.jsx(n.th,{children:`Budget used when it fires`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Page`}),t.jsx(n.td,{children:`14.4`}),t.jsx(n.td,{children:`1 h`}),t.jsx(n.td,{children:`5 min`}),t.jsx(n.td,{children:`2%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Page`}),t.jsx(n.td,{children:`6`}),t.jsx(n.td,{children:`6 h`}),t.jsx(n.td,{children:`30 min`}),t.jsx(n.td,{children:`5%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ticket`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`3 days`}),t.jsx(n.td,{children:`6 h`}),t.jsx(n.td,{children:`10%`})]})]})]}),`
`,t.jsx(n.p,{children:`The short window makes the alert stop quickly once the problem is fixed. This catches fast outages and slow leaks while avoiding noisy static thresholds.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Detect and fix incidents before most users notice`,`Faster root cause analysis with correlated telemetry`,`Data-driven capacity planning and release decisions`,`SLOs and error budgets align engineering and product`],cons:[`Alert fatigue from noisy, non-actionable alerts`,`Cost: telemetry volume (especially logs and high-cardinality metrics) can rival compute bills`,`Unknown failures are not covered by predefined dashboards`,`Correlating signals across many services and tools is hard`,`Instrumentation and tooling take ongoing effort`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Define `,t.jsx(n.strong,{children:`SLIs and SLOs`}),` for every user-facing service, and alert on `,t.jsx(n.strong,{children:`SLO burn rate`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`distributed tracing`}),` with context propagation (W3C Trace Context) and put trace IDs in logs.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.strong,{children:`meaningful alert thresholds`}),`, page only on symptoms, and attach runbooks.`]}),`
`,t.jsxs(n.li,{children:[`Watch `,t.jsx(n.strong,{children:`technical and business metrics`}),` together; a drop in orders per minute catches bugs no CPU graph shows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auto-remediate`}),` known issues: restart unhealthy pods, scale out on saturation, roll back failed canaries.`]}),`
`,t.jsxs(n.li,{children:[`Practise `,t.jsx(n.strong,{children:`chaos engineering`}),` (Netflix Chaos Monkey, Gremlin, AWS FIS) to verify alerts and dashboards actually fire.`]}),`
`,t.jsxs(n.li,{children:[`Control `,t.jsx(n.strong,{children:`cardinality and cost`}),`: avoid user IDs as metric labels, sample traces, drop debug logs at the collector.`]}),`
`,t.jsxs(n.li,{children:[`Instrument with `,t.jsx(n.strong,{children:`OpenTelemetry`}),` to stay vendor-neutral.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix Atlas`}),`: in-memory dimensional time series database handling billions of metrics, built for Netflix's scale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon CloudWatch`}),`: metrics, logs, alarms and dashboards for all AWS services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber M3`}),`: open-source metrics platform (M3DB) built to store Uber's very large volume of time series.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google SRE`}),`: popularised golden signals, SLOs, error budgets and blameless postmortems.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry is the standard`}),`: it is one of the most active CNCF projects, and nearly every vendor accepts OTLP natively. Prometheus 3.0 (November 2024) added native OTLP ingestion. `,t.jsx(n.strong,{children:`Profiling`}),` was announced as a new OTel signal in 2024 and has been maturing since.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`eBPF-based observability`}),` captures metrics and traces from the kernel with no code changes: `,t.jsx(n.strong,{children:`Grafana Beyla`}),` (donated to OpenTelemetry in 2025 as OpenTelemetry eBPF Instrumentation), `,t.jsx(n.strong,{children:`Pixie`}),`, and `,t.jsx(n.strong,{children:`Cilium Hubble`}),` for network flows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous profiling`}),` in production with Grafana Pyroscope, Parca and Datadog, linked from traces to the exact slow function.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM and AI observability`}),`: OpenTelemetry `,t.jsx(n.strong,{children:`GenAI semantic conventions`}),` (still experimental) standardise spans for model calls, token usage and latency. Tools like Langfuse and Arize track prompts, costs and quality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost-aware telemetry pipelines`}),`: teams filter, sample (tail-based sampling), aggregate and route data in the OTel Collector or tools like Cribl before it hits expensive backends.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`car dashboard`}),`: the speedometer, fuel gauge and engine temperature are metrics, and warning lights are alerts. That is monitoring: it tells you something is wrong. Observability is the mechanic plugging in a diagnostic tool, reading the event log (logs) and tracing exactly which part failed and when (traces).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is monitoring and why is it important?`,children:t.jsxs(n.p,{children:[`Monitoring is collecting, analysing and visualising metrics, logs and traces about a system so you can understand its health, `,t.jsx(n.strong,{children:`detect problems early`}),` and `,t.jsx(n.strong,{children:`alert`}),` people before users are seriously affected. It reduces downtime and MTTR, supports capacity planning, and lets you measure whether you meet SLOs and SLAs.`]})}),`
`,t.jsx(c,{q:`What is the difference between monitoring and observability?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Monitoring`}),` tracks predefined signals and tells you `,t.jsx(n.strong,{children:`that`}),` something is wrong (CPU high, error rate up). `,t.jsx(n.strong,{children:`Observability`}),` is the ability to understand `,t.jsx(n.strong,{children:`why`}),` from the system's outputs, including failures you never anticipated, by exploring correlated, high-cardinality metrics, logs and traces. Monitoring is the temperature reading; observability is the diagnosis. You need monitoring to be alerted and observability to debug distributed systems.`]})}),`
`,t.jsxs(c,{q:`What are the four golden signals?`,children:[t.jsx(n.p,{children:`From Google SRE:`}),t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: time to serve requests, tracked separately for successes and errors, using percentiles (p95, p99) not averages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Traffic`}),`: demand, such as requests per second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Errors`}),`: rate of failed requests, explicit (5xx) and implicit (wrong content, too slow).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Saturation`}),`: how full the system is (CPU, memory, queue depth, connection pools), often the leading indicator before latency rises.`]}),`
`]})]}),`
`,t.jsx(c,{q:`How do you monitor a microservices architecture?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instrument with OpenTelemetry`}),` for metrics, logs and traces, with context propagated across every call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RED metrics`}),` per service and `,t.jsx(n.strong,{children:`USE metrics`}),` per resource, in Prometheus and Grafana.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Centralised structured logs`}),` with trace IDs (ELK, Loki).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed tracing`}),` (Jaeger, Tempo) to find which hop is slow or failing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Health probes`}),` (liveness, readiness) in Kubernetes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLOs per user journey`}),` with burn-rate alerts, routed to the owning team through PagerDuty or Opsgenie.`]}),`
`,t.jsx(n.li,{children:`Service maps from traces or the mesh to see dependencies.`}),`
`]})}),`
`,t.jsx(c,{q:`What are the main challenges in monitoring?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alert fatigue`}),`: too many noisy alerts, so real ones get ignored. Fix by paging only on symptoms and SLO burn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost`}),`: log and metric volume grows fast; control with sampling, filtering and retention tiers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cardinality`}),`: labels like user ID explode metric series.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unknown failures`}),`: dashboards cover only what you predicted; you need rich, explorable telemetry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correlation`}),`: linking a metric spike to the right traces and logs across many services and tools.`]}),`
`]})}),`
`,t.jsx(c,{q:`SLI vs SLO vs SLA, and what is an error budget?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLI`}),`: the measurement, for example 'percent of requests under 300 ms and non-5xx'.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLO`}),`: the internal target for that SLI, for example 99.9% over 30 days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLA`}),`: an external contract with penalties, set looser than the SLO so you have a safety margin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Error budget`}),`: `,t.jsx(n.code,{children:`1 - SLO`}),`, the amount of unreliability allowed (0.1% is about 43 minutes per 30 days). When the budget is healthy, teams ship features faster; when it is spent, they slow releases and invest in reliability. It turns reliability into a shared, measurable decision.`]}),`
`]})}),`
`,t.jsx(c,{q:`Why alert on symptoms rather than causes, and what is a burn-rate alert?`,children:t.jsxs(n.p,{children:[`Users feel `,t.jsx(n.strong,{children:`symptoms`}),` (errors, slowness), not causes (a CPU spike that may be harmless). Alerting on causes creates noise and still misses failures you did not predict. A `,t.jsx(n.strong,{children:`burn-rate alert`}),` fires when the error budget is being consumed faster than sustainable, for example 14.4 times the normal rate over both 1 hour and 5 minutes. Combining long and short windows catches real incidents quickly, ignores brief blips, and resets soon after recovery.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Monitoring tells you `,t.jsx(n.strong,{children:`something is wrong`}),`; observability tells you `,t.jsx(n.strong,{children:`why`}),`. In interviews, name the three pillars and OpenTelemetry, the four golden signals (plus RED and USE), define SLI, SLO, SLA and error budgets, and explain alerting on symptoms with burn-rate alerts to avoid alert fatigue.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};