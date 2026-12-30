import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`SLIs, SLOs, SLAs & Error Budgets`,summary:`Measure what users feel, set a target that is good enough, and spend the gap between that target and perfection on shipping.`,level:`Intermediate`,tags:[`SLI`,`SLO`,`SLA`,`error budget`,`burn rate`,`SRE`,`alerting`,`Sloth`,`OpenSLO`],order:10};function r(e){let n={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`SLI`}),` is a measurement of what users experience (for example, the share of requests that succeed). An `,t.jsx(n.strong,{children:`SLO`}),` is the target for that measurement over a window (99.9% over 30 days). The `,t.jsx(n.strong,{children:`error budget`}),` is what is left over (0.1%), and teams spend it on releases and experiments. An `,t.jsx(n.strong,{children:`SLA`}),` is a contract with customers that says what happens, usually money back, when a promise is missed.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Term`}),t.jsx(n.th,{children:`What it is`}),t.jsx(n.th,{children:`Who cares`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`SLI`}),` (service level indicator)`]}),t.jsx(n.td,{children:`A ratio of good events to valid events`}),t.jsx(n.td,{children:`Engineers`}),t.jsxs(n.td,{children:[`Successful `,t.jsx(n.code,{children:`GET /checkout`}),` requests ÷ all valid requests`]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`SLO`}),` (service level objective)`]}),t.jsx(n.td,{children:`Target for an SLI over a time window`}),t.jsx(n.td,{children:`Engineering + product`}),t.jsx(n.td,{children:`99.9% of checkout requests succeed over a rolling 28 days`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Error budget`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`1 − SLO`}),`, the allowed unreliability`]}),t.jsx(n.td,{children:`Engineering + product`}),t.jsx(n.td,{children:`0.1% of requests, about 40 minutes of full outage in 28 days`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`SLA`}),` (service level agreement)`]}),t.jsx(n.td,{children:`A legal or commercial promise with penalties`}),t.jsx(n.td,{children:`Customers, sales, legal`}),t.jsx(n.td,{children:`Below 99.9% monthly uptime: 10% service credit`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The SLA is usually `,t.jsx(n.strong,{children:`looser`}),` than the internal SLO. If your SLO is 99.95% and your SLA is 99.9%, you get warned (budget gone) well before you owe anyone money.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% SLIs feed SLOs, SLOs define the budget, the SLA sits below as a safety margin
flowchart LR
  M["Raw telemetry: logs, metrics, traces"] --> SLI["SLI: good / valid events"]
  SLI --> SLO["SLO: 99.95% over 28 days"]
  SLO --> EB["Error budget: 0.05%"]
  EB --> P{"Budget left?"}
  P -->|yes| R["Ship features and experiments"]
  P -->|no| F["Freeze risky releases, fix reliability"]
  SLO -. stricter than .-> SLA["SLA: 99.9% with service credits"]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`100% is the wrong target.`}),` Users cannot tell 99.999% from 100% because their own Wi-Fi and phone fail more often than that. Each extra nine costs a lot more engineering and money.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It ends the dev vs ops argument.`}),` Instead of opinions about whether a release is risky, the budget decides: budget left means ship, budget gone means fix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It makes alerts meaningful.`}),` You page on things that threaten the user-facing objective, not on CPU at 80%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It gives product a lever.`}),` A product owner can choose to trade reliability for speed, explicitly, with a number.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`choosing-good-slis`,children:`Choosing good SLIs`}),`
`,t.jsxs(n.p,{children:[`An SLI should be measured `,t.jsx(n.strong,{children:`as close to the user as possible`}),` (load balancer logs, client telemetry, synthetic probes) and expressed as a ratio so it always sits between 0% and 100%.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`SLI type`}),t.jsx(n.th,{children:`Good event`}),t.jsx(n.th,{children:`Valid event`}),t.jsx(n.th,{children:`Fits`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Availability`})}),t.jsx(n.td,{children:`Response is not a 5xx (and not a timeout)`}),t.jsx(n.td,{children:`All requests except health checks and bad client requests`}),t.jsx(n.td,{children:`APIs, web front ends`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Latency`})}),t.jsx(n.td,{children:`Response served in under 300 ms`}),t.jsx(n.td,{children:`All successful requests`}),t.jsx(n.td,{children:`Interactive APIs, search`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Freshness`})}),t.jsx(n.td,{children:`Data updated in the last 10 minutes`}),t.jsx(n.td,{children:`All reads of the dataset`}),t.jsx(n.td,{children:`Pipelines, dashboards, caches`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Correctness`})}),t.jsx(n.td,{children:`Output matches a known-good check`}),t.jsx(n.td,{children:`All checked records`}),t.jsx(n.td,{children:`Billing, ML pipelines`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Throughput / coverage`})}),t.jsx(n.td,{children:`Job processed in its window`}),t.jsx(n.td,{children:`All scheduled jobs`}),t.jsx(n.td,{children:`Batch and streaming jobs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Durability`})}),t.jsx(n.td,{children:`Object still readable`}),t.jsx(n.td,{children:`All stored objects`}),t.jsx(n.td,{children:`Storage systems`})]})]})]}),`
`,t.jsx(n.p,{children:`Tips:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Pick `,t.jsx(n.strong,{children:`3 to 5 SLIs per user journey`}),`, not 50. "Can I log in", "can I search", "can I pay".`]}),`
`,t.jsxs(n.li,{children:[`For latency use `,t.jsx(n.strong,{children:`percentile thresholds as ratios`}),`: "99% of requests faster than 300 ms" instead of "average latency".`]}),`
`,t.jsx(n.li,{children:`Exclude what is not your fault on purpose (4xx caused by bad input), and write the exclusion down.`}),`
`,t.jsx(n.li,{children:`Request-based SLIs (count of good requests) handle low and high traffic better than time-based ones ("minutes the service was up").`}),`
`]}),`
`,t.jsx(n.h2,{id:`slo-targets-and-windows`,children:`SLO targets and windows`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start from what users tolerate and what you achieve today`}),`, then tighten. A target you already miss every month is useless.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rolling windows`}),` (last 28 or 30 days) are best for engineering decisions because they never reset. `,t.jsx(n.strong,{children:`Calendar windows`}),` (this month) match how SLAs and invoices work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`28 days`}),` is popular because every window contains exactly four of each weekday.`]}),`
`,t.jsx(n.li,{children:`Your SLO cannot be higher than the product of the SLOs of the hard dependencies on the request path. Three serial dependencies at 99.9% each give about 99.7% at best.`}),`
`]}),`
`,t.jsx(o,{items:[{value:`99%`,label:`7.2 h of budget per 30 days`},{value:`99.5%`,label:`3.6 h per 30 days`},{value:`99.9%`,label:`43.2 min per 30 days`},{value:`99.95%`,label:`21.6 min per 30 days`},{value:`99.99%`,label:`4.3 min per 30 days`},{value:`99.999%`,label:`26 s per 30 days`}]}),`
`,t.jsx(n.h2,{id:`error-budget-math`,children:`Error budget math`}),`
`,t.jsxs(n.p,{children:[`With a request-based SLO the budget is a `,t.jsx(n.strong,{children:`count of bad requests`}),`, not minutes.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`SLO 99.9%, 30 days, 100 million requests in the window.`}),`
`,t.jsxs(n.li,{children:[`Budget = `,t.jsx(n.code,{children:`0.001 × 100,000,000`}),` = `,t.jsx(n.strong,{children:`100,000 failed requests`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A bad deploy that fails 5% of traffic for 20 minutes at 1,000 req/s fails `,t.jsx(n.code,{children:`0.05 × 1,000 × 1,200`}),` = `,t.jsx(n.strong,{children:`60,000 requests`}),`, so it burns `,t.jsx(n.strong,{children:`60% of the month's budget`}),` in 20 minutes.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Burn rate`}),` is how fast you are spending the budget compared with the speed that would use it up exactly at the end of the window.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Burn rate 1 = you will run out exactly when the window ends.`}),`
`,t.jsxs(n.li,{children:[`Burn rate = `,t.jsx(n.code,{children:`observed error ratio ÷ (1 − SLO)`}),`. An error ratio of 1.44% with a 99.9% SLO is a burn rate of `,t.jsx(n.strong,{children:`14.4`}),`.`]}),`
`,t.jsxs(n.li,{children:[`At burn rate 14.4 a 30-day budget is gone in about `,t.jsx(n.strong,{children:`2 days`}),`; 2% of it goes in 1 hour.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`burn-rate-alerts-multi-window-multi-burn-rate`,children:`Burn-rate alerts (multi-window, multi-burn-rate)`}),`
`,t.jsxs(n.p,{children:[`Alerting on "error rate above 0.1% for 5 minutes" pages too often on blips and too late on slow leaks. The Google SRE Workbook recommends alerting on `,t.jsx(n.strong,{children:`burn rate over two windows at once`}),`: a long window that proves the problem is significant and a short window (about 1/12 of the long one) that proves it is `,t.jsx(n.strong,{children:`still happening`}),`, so the alert clears quickly after a fix.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Severity`}),t.jsx(n.th,{children:`Long window`}),t.jsx(n.th,{children:`Short window`}),t.jsx(n.th,{children:`Burn rate`}),t.jsx(n.th,{children:`Budget used when it fires`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Page`}),t.jsx(n.td,{children:`1 h`}),t.jsx(n.td,{children:`5 min`}),t.jsx(n.td,{children:`14.4`}),t.jsx(n.td,{children:`2%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Page`}),t.jsx(n.td,{children:`6 h`}),t.jsx(n.td,{children:`30 min`}),t.jsx(n.td,{children:`6`}),t.jsx(n.td,{children:`5%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ticket`}),t.jsx(n.td,{children:`3 days`}),t.jsx(n.td,{children:`6 h`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`10%`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Both windows must be over the threshold before the page fires
flowchart TB
  E["Error ratio from SLI metrics"] --> L["1 h window burn rate"]
  E --> S["5 min window burn rate"]
  L --> C{"Both above 14.4?"}
  S --> C
  C -->|yes| PG["Page on-call"]
  C -->|no| N["No page"]
  E --> L2["6 h window"] --> C2{"6 h and 30 min above 6?"}
  C2 -->|yes| PG
  E --> L3["3 day window"] --> C3{"3 day and 6 h above 1?"}
  C3 -->|yes| TK["Open ticket"]
`})}),`
`,t.jsx(n.p,{children:`In Prometheus the fast-burn rule looks like this (tools such as Sloth and Pyrra generate these rules for you):`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`- alert: CheckoutErrorBudgetFastBurn
  expr: |
    (sum(rate(http_requests_total{job="checkout",code=~"5.."}[1h]))
      / sum(rate(http_requests_total{job="checkout"}[1h]))) > (14.4 * 0.001)
    and
    (sum(rate(http_requests_total{job="checkout",code=~"5.."}[5m]))
      / sum(rate(http_requests_total{job="checkout"}[5m]))) > (14.4 * 0.001)
  labels:
    severity: page
`})}),`
`,t.jsx(n.h2,{id:`a-real-flow-a-bad-deploy-burns-the-budget`,children:`A real flow: a bad deploy burns the budget`}),`
`,t.jsx(l,{title:`Bad deploy, fast-burn page, rollback, budget policy`,height:380,nodes:[{id:`cd`,label:`CD pipeline`,sub:`Argo CD`,x:10,y:18,kind:`service`},{id:`api`,label:`Checkout API`,sub:`v2.14.0`,x:40,y:18,kind:`service`},{id:`prom`,label:`Prometheus`,sub:`SLI + burn rules`,x:70,y:18,kind:`db`},{id:`am`,label:`Alertmanager`,sub:`routing`,x:88,y:55,kind:`queue`},{id:`pd`,label:`PagerDuty`,sub:`on-call rota`,x:62,y:85,kind:`external`},{id:`eng`,label:`On-call engineer`,sub:`checkout team`,x:30,y:85,kind:`user`},{id:`board`,label:`SLO review`,sub:`eng + product`,x:10,y:55,kind:`user`}],steps:[{from:`cd`,to:`api`,label:`sync v2.14.0 (100% rollout)`,detail:`A release goes to all pods at once. It contains a bug that makes about 3% of payment calls return 500.`},{from:`api`,to:`prom`,label:`5xx ratio 3% (SLO 99.9%)`,tone:`bad`,detail:`Prometheus scrapes request counters. The error ratio is 30 times the allowed 0.1%, a burn rate of 30.`},{from:`prom`,to:`prom`,label:`1h and 5m burn > 14.4`,tone:`warn`,detail:`After a few minutes both the 1 hour and 5 minute windows cross 14.4, so the fast-burn rule fires. About 2% of the month is already gone.`},{from:`prom`,to:`am`,label:`alert CheckoutFastBurn`,detail:`The firing alert goes to Alertmanager, which groups it and routes severity=page to the checkout team.`},{from:`am`,to:`pd`,label:`create incident (high urgency)`,detail:`PagerDuty opens an incident and starts the escalation policy.`},{from:`pd`,to:`eng`,label:`phone + push: page`,detail:`The primary on-call is paged. The alert links to the SLO dashboard and the runbook.`},{from:`eng`,to:`cd`,label:`rollback to v2.13.2`,detail:`The dashboard shows the error jump lines up with the deploy. Roll back first, debug later.`},{from:`api`,to:`prom`,label:`5xx ratio 0.02%`,tone:`ok`,detail:`Errors drop. The 5 minute window falls below the threshold, so the alert resolves quickly even though the 1 hour window is still high.`},{from:`eng`,to:`board`,label:`budget used: 35% in 40 min`,detail:`The incident spent a third of the 30 day budget. The postmortem is attached to the SLO review.`},{from:`board`,to:`cd`,label:`policy: canary required, freeze`,tone:`warn`,detail:`Per the budget policy, risky launches pause if the budget runs out, and this service must use canary rollouts from now on.`}]}),`
`,t.jsx(n.h2,{id:`error-budget-policy`,children:`Error budget policy`}),`
`,t.jsx(n.p,{children:`An error budget only works if everyone agreed in advance what happens when it runs out. A typical written policy:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budget healthy`}),`: ship as normal, run chaos experiments, take planned risks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budget under 25% left`}),`: extra review on risky changes, prefer canaries and feature flags.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budget exhausted`}),`: freeze feature releases for that service (security fixes and reliability work are allowed) until the rolling window recovers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One incident burns more than 20%`}),`: mandatory postmortem with at least one P0 action item.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disagreements`}),` escalate to a named person (for example the CTO), not to whoever is loudest.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Budget state decides release behaviour
stateDiagram-v2
  [*] --> Healthy
  Healthy --> Caution: under 25% left
  Caution --> Healthy: window rolls forward
  Caution --> Exhausted: budget at 0
  Exhausted --> Caution: budget recovers
  Exhausted --> Exhausted: only fixes and security patches ship
`})}),`
`,t.jsx(n.h2,{id:`slas-and-penalties`,children:`SLAs and penalties`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`SLAs usually measure `,t.jsx(n.strong,{children:`monthly uptime`}),` and pay `,t.jsx(n.strong,{children:`service credits`}),`, not cash. For example, many cloud compute SLAs give 10% credit below 99.99% and more credit at lower tiers.`]}),`
`,t.jsx(n.li,{children:`Credits rarely cover your real loss, so an SLA is a commercial promise, not a reliability strategy.`}),`
`,t.jsx(n.li,{children:`Define precisely: what counts as downtime, how it is measured, exclusions (planned maintenance, customer misuse), and how a customer claims the credit.`}),`
`,t.jsx(n.li,{children:`Your SLA can never be better than the SLAs of the providers you depend on, unless you add redundancy across them.`}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Shared, numeric definition of reliable enough`,`Fewer noisy alerts: page only when user experience is at risk`,`Objective rule for when to slow down releases`,`Lets teams take sensible risks while budget remains`],cons:[`Picking good SLIs takes real effort and iteration`,`Budget policies fail without leadership support`,`Low-traffic services give noisy ratios; need synthetic traffic or longer windows`,`Easy to game by excluding too many events`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Measure at the `,t.jsx(n.strong,{children:`edge`}),` (LB or client), not inside the service that may be the one failing.`]}),`
`,t.jsxs(n.li,{children:[`Write SLOs per `,t.jsx(n.strong,{children:`user journey`}),`, owned by one team.`]}),`
`,t.jsxs(n.li,{children:[`Keep the SLO `,t.jsx(n.strong,{children:`below`}),` what you can achieve in a good month, and the SLA below the SLO.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`multi-window burn-rate alerts`}),`; delete threshold alerts on causes like CPU unless they predict user pain.`]}),`
`,t.jsx(n.li,{children:`Review SLOs every quarter: too easy (never close to budget) or too hard (always exhausted) both mean the target is wrong.`}),`
`,t.jsx(n.li,{children:`Store SLO definitions as code (OpenSLO YAML, Sloth or Pyrra specs) next to the service.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google SRE`}),`: introduced error budgets and the release freeze policy; the SRE Workbook (2018) is the source of the multi-window burn-rate alerting table.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS, Azure and GCP`}),`: publish SLAs per service with tiered service credits, while running internal targets that are stricter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data pipelines`}),`: a freshness SLO such as "dashboard data no older than 15 minutes for 99% of the day" is common for analytics platforms.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLOs as code`}),`: OpenSLO (a vendor-neutral YAML spec), Sloth and Pyrra generate Prometheus recording and burn-rate rules from short definitions, and Grafana, Datadog, Dynatrace, New Relic and Honeycomb all ship built-in SLO and burn-rate features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry`}),` semantic conventions for HTTP became stable, so SLIs built on span and metric attributes are more portable across vendors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safer rollouts after big outages`}),`: the July 2024 CrowdStrike incident, where one content update crashed millions of Windows machines, pushed many teams to tie staged rollouts and automatic rollback to SLO signals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLOs for AI features`}),`: LLM-backed services now define SLIs such as time to first token, tokens per second and the share of answers that pass an evaluation check.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`SLO`,tagline:`Internal target`,points:[`Owned by engineering and product`,`Missing it triggers the budget policy`,`Tighter than the SLA`]},{title:`SLA`,tagline:`External contract`,points:[`Owned by sales and legal`,`Missing it costs credits or money`,`Looser than the SLO`]},{title:`KPI`,tagline:`Business metric`,points:[`Revenue, conversion, sign-ups`,`Not about reliability directly`,`SLO misses often show up here later`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`monthly phone data plan`}),`. The SLO is the plan size, the error budget is the data you can use, and burn rate is how fast you are using it. Streaming 4K video on day 2 (a bad deploy) means a text warning (fast-burn page). Once the data is gone, you stop streaming (release freeze) until next cycle. The SLA is what the carrier refunds you if the network itself was down.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is the difference between an SLI, an SLO and an SLA?`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`SLI`}),` is a measurement, a ratio of good events to valid events (for example successful requests ÷ all requests). An `,t.jsx(n.strong,{children:`SLO`}),` is a target for that SLI over a window (99.9% over 28 days). An `,t.jsx(n.strong,{children:`SLA`}),` is a contract with customers that states consequences, usually service credits, when a promise is missed. The SLA is set looser than the SLO so the team gets warned before money is owed.`]})}),`
`,t.jsxs(c,{q:`How do you calculate an error budget, and what is burn rate?`,children:[t.jsxs(n.p,{children:[`Budget = `,t.jsx(n.code,{children:`1 − SLO`}),` applied to the window. For 99.9% over 30 days that is 43.2 minutes of total outage, or 0.1% of requests (100,000 bad requests out of 100 million).`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Burn rate`}),` = observed error ratio ÷ allowed error ratio. Burn rate 1 spends the budget exactly at the end of the window. Burn rate 14.4 spends a 30 day budget in about 2 days and uses 2% of it per hour.`]})]}),`
`,t.jsxs(c,{q:`Why use multi-window, multi-burn-rate alerts instead of a simple error-rate threshold?`,children:[t.jsx(n.p,{children:`A simple threshold is either too sensitive (pages on every short blip) or too slow (misses a slow leak). Burn-rate alerts tie the alert to budget impact: a fast burn (14.4 over 1 hour) pages, a slow burn (1 over 3 days) creates a ticket.`}),t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`short window`}),` (about 1/12 of the long one) must also be over the threshold. This confirms the problem is still happening and lets the alert clear minutes after a fix instead of an hour later.`]})]}),`
`,t.jsxs(c,{q:`How would you choose SLIs for a checkout service?`,children:[t.jsx(n.p,{children:`Start from the user journey: the user wants to pay and get a confirmation.`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: share of `,t.jsx(n.code,{children:`POST /checkout`}),` requests that do not return 5xx or time out, measured at the load balancer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: share of successful checkouts that finish under, say, 800 ms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correctness`}),`: share of orders whose payment and order records match (checked by a reconciliation job).`]}),`
`]}),t.jsx(n.p,{children:`Exclude 4xx caused by bad input, and measure from the edge so a dead service still counts as failing.`})]}),`
`,t.jsx(c,{q:`What happens when a team runs out of error budget?`,children:t.jsxs(n.p,{children:[`Whatever the `,t.jsx(n.strong,{children:`error budget policy`}),` says, agreed in advance with product and leadership. Usually: freeze feature launches for that service, allow only reliability and security fixes, require a postmortem for the incidents that spent it, and resume when the rolling window recovers. Without that prior agreement the budget is just a chart.`]})}),`
`,t.jsx(c,{q:`Your service depends on three services each with a 99.9% SLO. What SLO can you offer?`,children:t.jsxs(n.p,{children:[`If all three are hard, serial dependencies, the best case is roughly `,t.jsx(n.code,{children:`0.999³ ≈ 99.7%`}),`, before counting your own failures. To offer more you must reduce coupling: cache responses, degrade gracefully when a dependency is down, call dependencies in parallel with fallbacks, or make some of them asynchronous.`]})}),`
`,t.jsx(c,{q:`How do you handle SLOs for a low-traffic service?`,children:t.jsxs(n.p,{children:[`With a few hundred requests a day, a handful of failures swings the ratio wildly and burn-rate alerts become noisy. Options: add `,t.jsx(n.strong,{children:`synthetic probes`}),` to create steady traffic, use `,t.jsx(n.strong,{children:`longer windows`}),`, group several small endpoints into one SLO, or use a time-based SLI (minutes with at least one successful probe).`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`SLI = measurement, SLO = target, error budget = allowed failure, SLA = contract. In interviews, show the budget math (99.9% is 43 minutes a month), explain burn-rate alerts with a long and a short window, and say what the budget policy does when the budget runs out.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};