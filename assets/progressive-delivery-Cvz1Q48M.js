import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Progressive Delivery & Automated Canary Analysis`,summary:`How teams release by gradually shifting real traffic while machines judge the result: Argo Rollouts and Flagger, mesh and ingress traffic shifting, metric-based analysis, statistical baseline vs canary comparison, automatic rollback, cohort routing, rings and bake times.`,level:`Advanced`,tags:[`progressive delivery`,`canary analysis`,`Argo Rollouts`,`Flagger`,`Kayenta`,`service mesh`,`automatic rollback`,`ring deployment`,`bake time`,`traffic shifting`],order:6};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Progressive delivery`}),` releases a change to a small, controlled slice of real traffic, measures it automatically, and `,t.jsx(n.strong,{children:`promotes or rolls back without a human`}),` in the loop. A controller such as `,t.jsx(n.strong,{children:`Argo Rollouts`}),` or `,t.jsx(n.strong,{children:`Flagger`}),` shifts traffic through a service mesh or ingress (5%, 25%, 50%, 100%), runs `,t.jsx(n.strong,{children:`analysis`}),` queries against metrics after each step, and compares the `,t.jsx(n.strong,{children:`canary`}),` with a `,t.jsx(n.strong,{children:`baseline`}),` running the old version under the same conditions. Add `,t.jsx(n.strong,{children:`bake times`}),`, `,t.jsx(n.strong,{children:`cohort routing`}),` and `,t.jsx(n.strong,{children:`ring-based`}),` rollouts across regions and the blast radius of a bad change stays small.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Progressive delivery`}),`: an umbrella term for releasing changes gradually with fine-grained control over who is exposed, combined with automated verification. It includes canaries, blue-green with analysis, feature flag rollouts and ring deployments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Canary`}),`: a new version that receives a small share of production traffic while the stable version handles the rest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Baseline`}),`: a fresh deployment of the `,t.jsx(n.strong,{children:`current`}),` version, sized like the canary, used as a fair comparison. Comparing a 2-pod canary against a 100-pod stable fleet that has been warm for days is biased.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated canary analysis (ACA)`}),`: software that queries metrics for canary and baseline, applies statistical tests, and outputs pass, fail or inconclusive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bake time`}),`: the minimum time a change must run at a stage before promotion, so slow-burn issues (memory leaks, cache expiry, daily batch jobs) have a chance to appear.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ring`}),`: a deployment stage defined by audience or location (internal users, one cell, one region, all regions).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The basics of canary and blue-green are in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`. This topic goes deeper into the controller mechanics, the analysis, and the statistics.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Testing cannot reproduce production.`}),` Real traffic mixes, data shapes, client versions and load patterns find bugs staging never will.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Humans are slow and inconsistent judges.`}),` Watching dashboards at 2 a.m. is error-prone. Automated analysis applies the same criteria every time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blast radius becomes a dial.`}),` A bug that hits 1% of traffic for 10 minutes is an incident footnote; at 100% for an hour it is a headline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploy velocity depends on it.`}),` Teams that deploy many times a day cannot have a person approve each step. Automated gates make high frequency safe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Many large outages are change-induced.`}),` Postmortems across the industry repeatedly point to config or code pushes that went global too fast. Staged, verified rollout is the standard countermeasure.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-control-loop`,children:`The control loop`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Progressive delivery controller loop
flowchart LR
  GIT["Git: new image tag"] --> CD["Argo CD / Flux sync"]
  CD --> CTRL["Rollout controller"]
  subgraph Cluster
    CTRL --> RS1["Stable ReplicaSet v1"]
    CTRL --> RS2["Canary ReplicaSet v2"]
    CTRL --> RS3["Baseline ReplicaSet v1"]
    MESH["Mesh / ingress weights"]
  end
  CTRL -->|"set weights"| MESH
  MESH --> RS1
  MESH --> RS2
  MESH --> RS3
  RS1 -.-> PROM[("Prometheus / Datadog")]
  RS2 -.-> PROM
  RS3 -.-> PROM
  PROM -->|"analysis queries"| CTRL
  CTRL -->|"promote or abort"| MESH
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`A new version is declared (usually by a GitOps commit, see `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`).`]}),`
`,t.jsx(n.li,{children:`The controller creates canary pods next to the stable ones.`}),`
`,t.jsxs(n.li,{children:[`It sets `,t.jsx(n.strong,{children:`traffic weights`}),` in the mesh or ingress.`]}),`
`,t.jsxs(n.li,{children:[`It waits (pause or bake time), then runs an `,t.jsx(n.strong,{children:`analysis`}),`.`]}),`
`,t.jsxs(n.li,{children:[`On success it moves to the next step; on failure it `,t.jsx(n.strong,{children:`aborts`}),`, setting canary weight to 0.`]}),`
`,t.jsx(n.li,{children:`At 100%, the canary becomes the new stable, and the old ReplicaSet is scaled down.`}),`
`]}),`
`,t.jsx(n.h3,{id:`traffic-shifting-mechanisms`,children:`Traffic shifting mechanisms`}),`
`,t.jsx(n.p,{children:`How weights are actually applied matters because it determines precision:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Mechanism`}),t.jsx(n.th,{children:`How the split works`}),t.jsx(n.th,{children:`Precision`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pod ratio only`}),t.jsx(n.td,{children:`1 canary pod out of 10 behind one Service`}),t.jsx(n.td,{children:`Coarse, tied to replica count`}),t.jsx(n.td,{children:`No mesh needed, but 1% requires 100 pods`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ingress (NGINX, ALB, Traefik)`}),t.jsx(n.td,{children:`Weighted backends or canary annotations`}),t.jsx(n.td,{children:`Per request at the edge`}),t.jsx(n.td,{children:`North-south traffic only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Service mesh (Istio, Linkerd, Cilium)`}),t.jsx(n.td,{children:`VirtualService or HTTPRoute weights in sidecars or proxies`}),t.jsx(n.td,{children:`Per request, east-west too`}),t.jsx(n.td,{children:`Most flexible, supports header matching and mirroring`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gateway API`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`HTTPRoute`}),` with weighted `,t.jsx(n.code,{children:`backendRefs`})]}),t.jsx(n.td,{children:`Per request`}),t.jsx(n.td,{children:`Vendor-neutral spec many controllers now support`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DNS weighted records`}),t.jsx(n.td,{children:`Weighted DNS answers`}),t.jsx(n.td,{children:`Coarse and sticky due to caching`}),t.jsx(n.td,{children:`Used for region or cell level shifting`})]})]})]}),`
`,t.jsx(n.p,{children:`With a mesh, the controller can send 1% to the canary while running only 1 canary pod, because weights are decoupled from replica counts.`}),`
`,t.jsx(n.h3,{id:`argo-rollouts`,children:`Argo Rollouts`}),`
`,t.jsxs(n.p,{children:[`Argo Rollouts replaces a Deployment with a `,t.jsx(n.code,{children:`Rollout`}),` custom resource. Its canary strategy lists `,t.jsx(n.strong,{children:`steps`}),`, and it integrates with Istio, Linkerd, NGINX, ALB, Gateway API and others for traffic routing. Analysis is defined in reusable `,t.jsx(n.code,{children:`AnalysisTemplate`}),` resources.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: checkout
spec:
  replicas: 20
  revisionHistoryLimit: 3
  selector:
    matchLabels: { app: checkout }
  template:
    metadata:
      labels: { app: checkout }
    spec:
      containers:
        - name: checkout
          image: registry.example.com/checkout:2.8.0
  strategy:
    canary:
      canaryService: checkout-canary
      stableService: checkout-stable
      trafficRouting:
        managedRoutes:
          - name: internal-testers
        istio:
          virtualService:
            name: checkout
            routes: [primary]
      analysis:
        templates:
          - templateName: checkout-health
        startingStep: 4
        args:
          - name: service
            value: checkout
      steps:
        - setCanaryScale:
            replicas: 1
        - setHeaderRoute:
            name: internal-testers
            match:
              - headerName: x-cohort
                headerValue: { exact: internal }
        - pause: { duration: 15m }
        - setCanaryScale:
            matchTrafficWeight: true
        - setWeight: 1
        - pause: { duration: 10m }
        - setWeight: 10
        - pause: { duration: 15m }
        - setWeight: 50
        - pause: { duration: 30m }
`})}),`
`,t.jsxs(n.p,{children:[`Key ideas: the `,t.jsx(n.strong,{children:`background analysis`}),` (`,t.jsx(n.code,{children:`spec.strategy.canary.analysis`}),`) runs continuously from `,t.jsx(n.code,{children:`startingStep`}),` onward and aborts the rollout the moment it fails, while inline `,t.jsx(n.code,{children:`analysis`}),` steps act as gates. Header routes (which must be listed under `,t.jsx(n.code,{children:`managedRoutes`}),`) let internal users hit the canary before any random traffic does; `,t.jsx(n.code,{children:`setCanaryScale`}),` starts one canary pod for them while the traffic weight is still 0, and `,t.jsx(n.code,{children:`matchTrafficWeight`}),` hands scaling back to the weight steps.`]}),`
`,t.jsx(n.p,{children:`The analysis template, using Prometheus:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: argoproj.io/v1alpha1
kind: AnalysisTemplate
metadata:
  name: checkout-health
spec:
  args:
    - name: service
  metrics:
    - name: error-rate
      interval: 2m
      count: 5
      failureLimit: 1
      successCondition: result[0] < 0.01
      provider:
        prometheus:
          address: http://prometheus.monitoring:9090
          query: |
            sum(rate(http_requests_total{service="{{args.service}}",role="canary",code=~"5.."}[2m]))
            /
            sum(rate(http_requests_total{service="{{args.service}}",role="canary"}[2m]))
    - name: p99-latency
      interval: 2m
      count: 5
      failureLimit: 1
      successCondition: result[0] < 0.4
      provider:
        prometheus:
          address: http://prometheus.monitoring:9090
          query: |
            histogram_quantile(0.99,
              sum by (le) (rate(http_request_duration_seconds_bucket{service="{{args.service}}",role="canary"}[2m])))
`})}),`
`,t.jsxs(n.p,{children:[`Argo Rollouts also supports `,t.jsx(n.strong,{children:`experiments`}),` (run baseline and canary ReplicaSets side by side for a fixed time) and `,t.jsx(n.strong,{children:`blue-green with pre- and post-promotion analysis`}),`.`]}),`
`,t.jsx(n.h3,{id:`flagger`,children:`Flagger`}),`
`,t.jsxs(n.p,{children:[`Flagger, a Flux project, takes a different approach: you keep a normal `,t.jsx(n.code,{children:`Deployment`}),`, and a `,t.jsx(n.code,{children:`Canary`}),` resource tells Flagger to manage it. Flagger creates `,t.jsx(n.code,{children:`-primary`}),` and `,t.jsx(n.code,{children:`-canary`}),` copies, drives weights through the mesh or ingress, and checks built-in metrics (request success rate and duration) plus custom `,t.jsx(n.code,{children:`MetricTemplate`}),` queries.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: flagger.app/v1beta1
kind: Canary
metadata:
  name: checkout
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: checkout
  service:
    port: 8080
  analysis:
    interval: 1m
    threshold: 5
    maxWeight: 50
    stepWeight: 10
    metrics:
      - name: request-success-rate
        thresholdRange: { min: 99 }
        interval: 1m
      - name: request-duration
        thresholdRange: { max: 500 }
        interval: 1m
    webhooks:
      - name: load-test
        url: http://flagger-loadtester.test/
        metadata:
          cmd: "hey -z 1m -q 10 -c 2 http://checkout-canary.prod:8080/"
`})}),`
`,t.jsxs(n.p,{children:[`Here `,t.jsx(n.code,{children:`threshold: 5`}),` means five failed checks abort the rollout. Webhooks let Flagger run load tests, acceptance tests or call a manual gate.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Argo Rollouts`}),t.jsx(n.th,{children:`Flagger`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Resource model`}),t.jsx(n.td,{children:`Replaces Deployment with Rollout CRD`}),t.jsx(n.td,{children:`Wraps an existing Deployment with a Canary CRD`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Step definition`}),t.jsx(n.td,{children:`Explicit list of steps`}),t.jsx(n.td,{children:`Step weight, max weight, interval`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Analysis`}),t.jsx(n.td,{children:`AnalysisTemplate, many providers, background or inline`}),t.jsx(n.td,{children:`Built-in mesh metrics plus MetricTemplates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ecosystem`}),t.jsx(n.td,{children:`Pairs naturally with Argo CD`}),t.jsx(n.td,{children:`Pairs naturally with Flux`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UI`}),t.jsx(n.td,{children:`Kubectl plugin and dashboard`}),t.jsx(n.td,{children:`CLI, events, alerts`})]})]})]}),`
`,t.jsx(n.h3,{id:`choosing-metrics`,children:`Choosing metrics`}),`
`,t.jsxs(n.p,{children:[`Good canary metrics follow the golden signals, measured `,t.jsx(n.strong,{children:`only on canary traffic`}),` and compared with baseline:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Errors`}),`: 5xx rate, gRPC non-OK rate, client-visible error rate, exceptions per request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: p50, p95, p99. Tail latency regressions are common and invisible in averages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Saturation`}),`: CPU per request, memory growth, GC pause time, connection pool usage, queue depth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business signals`}),`: checkout success, login success, add-to-cart rate. These catch "200 OK but wrong" bugs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Downstream impact`}),`: error rate of services the canary calls, so a canary that floods a database is caught.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Avoid metrics with too few samples. At 1% of a low-traffic service, a single error can be a 5% error rate. Either use longer windows, more traffic, or synthetic load against the canary.`}),`
`,t.jsx(n.h3,{id:`statistical-comparison-baseline-vs-canary`,children:`Statistical comparison: baseline vs canary`}),`
`,t.jsxs(n.p,{children:[`Static thresholds (error rate below 1%) are simple but brittle: a noisy service fails them by chance, a critical one passes a real regression from 0.01% to 0.5%. `,t.jsx(n.strong,{children:`Relative`}),` comparison asks: is the canary `,t.jsx(n.strong,{children:`significantly worse`}),` than the baseline over the same window?`]}),`
`,t.jsxs(n.p,{children:[`The approach popularised by Netflix and Google's open-source `,t.jsx(n.strong,{children:`Kayenta`}),` (used with Spinnaker):`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Deploy `,t.jsx(n.strong,{children:`baseline`}),` (old version) and `,t.jsx(n.strong,{children:`canary`}),` (new version) with identical size and fresh start, receiving the same traffic share.`]}),`
`,t.jsx(n.li,{children:`For each metric, collect time series from both.`}),`
`,t.jsxs(n.li,{children:[`Run a `,t.jsx(n.strong,{children:`nonparametric test`}),` such as Mann-Whitney U to decide whether the canary distribution differs from the baseline, along with an effect size.`]}),`
`,t.jsx(n.li,{children:`Classify each metric as pass, high or low (direction matters: higher latency is bad, higher throughput may be fine).`}),`
`,t.jsxs(n.li,{children:[`Weight metrics into a `,t.jsx(n.strong,{children:`score`}),` from 0 to 100. Above a pass threshold, promote; below a marginal threshold, fail; between, inconclusive or manual.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from scipy.stats import mannwhitneyu

def judge(baseline, canary, higher_is_bad=True, alpha=0.01, tolerance=0.05):
    """Return 'pass' or 'fail' for one metric sampled per minute."""
    alt = 'greater' if higher_is_bad else 'less'
    _, p = mannwhitneyu(canary, baseline, alternative=alt)
    base_median = sorted(baseline)[len(baseline) // 2]
    can_median = sorted(canary)[len(canary) // 2]
    effect = (can_median - base_median) / max(base_median, 1e-9)
    regressed = p < alpha and (effect > tolerance if higher_is_bad else effect < -tolerance)
    return 'fail' if regressed else 'pass'

metrics = {
    'p99_ms': (baseline_p99, canary_p99, True),
    'error_rate': (baseline_err, canary_err, True),
    'cpu_per_req': (baseline_cpu, canary_cpu, True),
}
results = {name: judge(b, c, bad) for name, (b, c, bad) in metrics.items()}
score = 100 * sum(r == 'pass' for r in results.values()) / len(results)
`})}),`
`,t.jsx(n.p,{children:`Interview-level points:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Why a baseline?`}),` Fresh pods behave differently from warm ones (JIT, caches, connection pools). Comparing new against new isolates the code change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Why nonparametric?`}),` Latency and error metrics are not normally distributed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Effect size plus significance.`}),` With huge sample sizes, tiny irrelevant differences become statistically significant; a tolerance band prevents false failures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple comparisons.`}),` Testing 50 metrics at 5% significance will flag about 2 or 3 by chance. Use stricter alpha, fewer critical metrics, or weighting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inconclusive is a valid answer.`}),` Not enough data should mean "wait longer" or "ask a human", not "pass".`]}),`
`]}),`
`,t.jsx(n.h3,{id:`automatic-rollback`,children:`Automatic rollback`}),`
`,t.jsxs(n.p,{children:[`Rollback in progressive delivery is mostly `,t.jsx(n.strong,{children:`traffic`}),`, not redeploy: the controller sets canary weight to 0, which takes effect within seconds, then scales down the canary. Requirements for that to be safe:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The old version must still be `,t.jsx(n.strong,{children:`running`}),` (stable ReplicaSet untouched until promotion completes).`]}),`
`,t.jsxs(n.li,{children:[`The change must be `,t.jsx(n.strong,{children:`backward compatible`}),` with data written by the canary. Schema changes use expand and contract (see `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-Downtime DB Migrations`}),`).`]}),`
`,t.jsx(n.li,{children:`In GitOps setups, the Git state still says v2 after an abort; teams either revert the commit automatically or treat the Degraded rollout as a signal to fix forward.`}),`
`,t.jsx(n.li,{children:`Alerts fire on abort with links to the failed analysis, so someone investigates.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Rollout states with automated gates
stateDiagram-v2
  [*] --> Cohort
  Cohort: internal cohort via header route
  Cohort --> Step1: analysis pass
  Step1: 1% weight, bake 10m
  Step1 --> Step10: analysis pass
  Step10: 10% weight, bake 15m
  Step10 --> Step50: analysis pass
  Step50: 50% weight, bake 30m
  Step50 --> Promoted: analysis pass
  Promoted: 100%, old ReplicaSet scaled down
  Cohort --> Aborted: analysis fail
  Step1 --> Aborted: analysis fail
  Step10 --> Aborted: analysis fail
  Step50 --> Aborted: analysis fail
  Aborted: weight 0, alert on-call
  Promoted --> [*]
  Aborted --> [*]
`})}),`
`,t.jsx(n.h3,{id:`header-based-and-cohort-routing`,children:`Header-based and cohort routing`}),`
`,t.jsx(n.p,{children:`Random percentage splits are not always what you want:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Header routing`}),`: requests with `,t.jsx(n.code,{children:`x-cohort: internal`}),` or a test cookie go to the canary. Employees and test automation hit it first, with zero customer exposure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cohort routing`}),`: route by user segment (beta programme, free tier, a single tenant). This needs `,t.jsx(n.strong,{children:`stickiness`}),`: a user should stay on one version for a session, typically via consistent hashing on user ID or a cookie set at the edge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mirroring (shadow traffic)`}),`: copy requests to the canary and discard its responses. Safe for read paths; dangerous for writes unless side effects are suppressed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feature flags`}),` give per-user control inside the same binary (see `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature Flags`}),`). Mesh-level canaries test the `,t.jsx(n.strong,{children:`build`}),`; flags test the `,t.jsx(n.strong,{children:`feature`}),`. Mature teams use both.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`ring-deployments-and-bake-times`,children:`Ring deployments and bake times`}),`
`,t.jsxs(n.p,{children:[`For global systems, traffic percentage inside one cluster is only part of the story. The rollout also moves across `,t.jsx(n.strong,{children:`rings`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Ring-based rollout across environments and regions
flowchart LR
  R0["Ring 0: dogfood / employees"] --> R1["Ring 1: one canary cell"]
  R1 --> R2["Ring 2: one small region"]
  R2 --> R3["Ring 3: one large region"]
  R3 --> R4["Ring 4: remaining regions in waves"]
  R1 -.->|"bake 1h"| R2
  R2 -.->|"bake 4h"| R3
  R3 -.->|"bake 12h"| R4
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Each ring has its own canary steps and analysis.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bake times`}),` grow as rings get larger, since the cost of a missed bug grows too.`]}),`
`,t.jsxs(n.li,{children:[`Waves avoid deploying to `,t.jsx(n.strong,{children:`paired regions`}),` at the same time, so a failover target is always on the known-good version.`]}),`
`,t.jsxs(n.li,{children:[`Promotion between rings is gated by both automated analysis and `,t.jsx(n.strong,{children:`alarm health`}),` in the previous ring, often with automatic halt if any alarm fires during bake.`]}),`
`,t.jsxs(n.li,{children:[`This is closely tied to cell-based architecture (see `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-Region`}),` and `,t.jsx(n.a,{href:`#/delivery/release-engineering`,children:`Release Engineering`}),`).`]}),`
`]}),`
`,t.jsx(l,{title:`Canary with baseline comparison catches a CPU regression`,height:400,nodes:[{id:`git`,label:`Git`,sub:`image 2.8.0`,x:9,y:14,kind:`external`},{id:`ctl`,label:`Argo Rollouts`,sub:`controller`,x:40,y:14,kind:`worker`},{id:`judge`,label:`Analysis`,sub:`Mann-Whitney + score`,x:78,y:14,kind:`service`},{id:`mesh`,label:`Istio`,sub:`route weights`,x:14,y:70,kind:`lb`},{id:`stable`,label:`stable v2.7`,sub:`18 pods`,x:50,y:52,kind:`service`},{id:`base`,label:`baseline v2.7`,sub:`1 fresh pod`,x:50,y:88,kind:`service`},{id:`canary`,label:`canary v2.8`,sub:`1 fresh pod`,x:84,y:70,kind:`service`}],steps:[{from:`git`,to:`ctl`,label:`Rollout spec updated`,detail:`Argo CD syncs the new image tag. The controller starts an experiment with one canary pod on 2.8.0 and one fresh baseline pod on 2.7.`},{from:`ctl`,to:`mesh`,label:`weights 90 / 5 / 5`,detail:`Stable keeps 90%. Baseline and canary each get 5%, so both see the same traffic mix at the same time.`},{from:`mesh`,to:`canary`,label:`5% of live requests`,detail:`Real requests reach the canary. Internal testers were already routed there by header in the previous step.`},{from:`mesh`,to:`base`,label:`5% of live requests`,detail:`The baseline is just as cold as the canary, which removes warm-up bias from the comparison.`},{from:`ctl`,to:`judge`,label:`run analysis after 20m bake`,detail:`Twenty one-minute samples per metric per variant are pulled from Prometheus.`},{from:`judge`,to:`judge`,label:`errors pass, p99 pass, CPU/req fail`,tone:`bad`,detail:`CPU per request is 38% higher on the canary with p well below 0.01. Score is 67, under the pass threshold of 90.`},{from:`judge`,to:`ctl`,label:`verdict: fail`,tone:`bad`,detail:`No user-facing regression yet, but at 100% the extra CPU would saturate the fleet at peak.`},{from:`ctl`,to:`mesh`,label:`abort: stable 100%`,tone:`warn`,detail:`Weights snap back in seconds. Canary and baseline pods are deleted, the Rollout is marked Degraded, and the team is paged with a link to the analysis run.`}]}),`
`,t.jsx(o,{items:[{value:`1-5%`,label:`Typical first canary traffic step`},{value:`10-60 min`,label:`Common bake time per in-cluster step`},{value:`hours to days`,label:`Typical bake between regions for critical services`},{value:`seconds`,label:`Traffic rollback time with mesh weights`},{value:`~2-3 of 50`,label:`Metrics flagged by chance at 5% significance`}]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix and Google`}),` jointly open-sourced `,t.jsx(n.strong,{children:`Kayenta`}),`, the automated canary analysis engine integrated with `,t.jsx(n.strong,{children:`Spinnaker`}),`, which compares baseline and canary metrics using statistical tests and produces a score.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google's SRE books`}),` describe canarying as a core release practice and recommend gradual rollouts of both binaries and configuration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS`}),` has publicly written (in the Amazon Builders' Library) about rolling out changes in waves across regions and availability zones, starting with a single box and a single zone, with automated rollback on alarms and bake times between waves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microsoft`}),` describes `,t.jsx(n.strong,{children:`safe deployment practices`}),` for Azure with ring-based rollout starting in internal and canary regions before broad regions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Argo Rollouts`}),` and `,t.jsx(n.strong,{children:`Flagger`}),` are CNCF ecosystem projects widely used on Kubernetes for these patterns.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Bad changes reach only a small slice of traffic for a short time`,`Consistent, automated go or no-go decisions without dashboard watching`,`Fast rollback by traffic shift instead of redeploy`,`Enables high deploy frequency with low risk`,`Catches regressions that no pre-production test can (real data, real load)`],cons:[`Requires good, per-version metrics and labelling`,`Low-traffic services give weak statistical signal`,`Slower total rollout time because of bake periods`,`Mesh or ingress integration adds operational complexity`,`Does not help with incompatible schema or protocol changes on its own`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for user-facing, high-traffic services where a regression costs money or trust.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for configuration pushes too; many major outages were config changes, not code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use rings`}),` for anything deployed to many regions or cells.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Be careful`}),` with low-traffic services: add synthetic traffic, lengthen windows, or rely on pre-production tests and flags.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Not enough on its own`}),` for stateful changes like database migrations or message format changes; those need compatibility planning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Overkill`}),` for internal tools with a handful of users; a simple rolling update with health checks is fine.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Label metrics by version`}),` (pod label, `,t.jsx(n.code,{children:`role=canary`}),`) so queries can isolate canary traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a baseline`}),`, not the warm stable fleet, for statistical comparison.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Combine static guards and relative checks`}),`: hard ceilings for obviously bad values, relative tests for subtle regressions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Include business and downstream metrics`}),`, not just HTTP codes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start with internal cohorts`}),` via headers before random users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fail closed on missing data`}),`: if metrics are unavailable, pause rather than promote.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep analysis templates shared`}),` across services so good practice is the default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Roll out config the same way as code`}),`, and never push globally in one step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Record every rollout and verdict`}),`, so incident responders can ask what changed and when.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Analysing `,t.jsx(n.strong,{children:`all traffic`}),` instead of canary-only traffic, which dilutes a 1% canary's regression into noise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Too short`}),` a bake time, missing memory leaks and hourly jobs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sticky clients`}),` (long-lived connections, HTTP/2) making weights inaccurate, since connections rather than requests are balanced.`]}),`
`,t.jsx(n.li,{children:`Canary writes data the old version cannot read, so rollback breaks.`}),`
`,t.jsxs(n.li,{children:[`Treating `,t.jsx(n.strong,{children:`inconclusive`}),` as pass.`]}),`
`,t.jsx(n.li,{children:`Rolling out to a region and its failover pair at the same time.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateway API traffic routing`}),`: Argo Rollouts and Flagger support Kubernetes Gateway API, reducing dependence on mesh-specific APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLO-based gates`}),`: analysis increasingly checks error budget burn rate rather than raw thresholds, aligning rollouts with `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry as the metric source`}),`: version attributes on spans and metrics make canary-vs-baseline queries uniform across languages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Progressive delivery for ML and LLM features`}),`: model versions and prompts roll out with shadow traffic and online evaluation metrics (see `,t.jsx(n.a,{href:`#/delivery/ml-model-deployment`,children:`ML Model Deployment`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform defaults`}),`: internal developer platforms ship progressive delivery as the default deployment path rather than an opt-in.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Manual canary`,tagline:`Human watches dashboards`,points:[`Simple to start`,`Slow and inconsistent decisions`,`Rollback depends on someone noticing`,`Does not scale to many deploys per day`]},{title:`Automated canary analysis`,tagline:`Controller plus statistics`,points:[`Metric queries after each step`,`Baseline vs canary comparison`,`Automatic abort in seconds`,`Needs good metrics and labels`]},{title:`Feature flag rollout`,tagline:`Same binary, per-user exposure`,points:[`Targets specific users or tenants`,`Tests features, not builds`,`Instant kill switch`,`Complements, not replaces, canaries`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Progressive delivery is like a `,t.jsx(n.strong,{children:`pharmacy trial for a new medicine`}),`, compressed into minutes. You do not give it to the whole population at once. You give it to a small group (canary) and a matched control group gets the existing medicine (baseline), at the same time, under the same conditions. An independent statistician (the analysis engine) compares outcomes and stops the trial the moment side effects appear. Only after each phase passes, and after waiting long enough for delayed effects (bake time), does the next, larger group receive it.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Design an automated canary system for a service deployed to 20 regions.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pipeline`}),`: build once, deploy the same artifact everywhere. A GitOps commit triggers the rollout in ring 0.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-region`}),`: a controller (Argo Rollouts or Flagger) shifts traffic through the mesh or ingress in steps such as 1%, 10%, 50%, 100%, with a fresh `,t.jsx(n.strong,{children:`baseline`}),` alongside the canary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Analysis`}),`: canary-only metrics (error rate, p99, saturation, business success rate, downstream errors), statistical comparison against baseline, and hard guard rails. Missing data means pause.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rings`}),`: internal, one canary cell, one small region, one large region, then waves, never two paired regions in the same wave. Bake times grow with each ring.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rollback`}),`: traffic weight to 0 in-region, halt the pipeline globally, page the owner.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety`}),`: backward-compatible schema and APIs so rollback is always possible, and a global stop button.`]}),`
`]})}),`
`,t.jsx(c,{q:`Why compare a canary against a baseline rather than against the existing production fleet?`,children:t.jsxs(n.p,{children:[`The existing fleet differs from the canary in ways unrelated to the code change: it has warm caches, JIT-compiled code, established connection pools, long uptime, possibly different node types and much larger size. A newly started canary often looks worse simply because it is new. Deploying a `,t.jsx(n.strong,{children:`baseline`}),` with the old version, started at the same time, sized the same and given the same traffic share, isolates the only variable that matters: the code. It also controls for time-of-day effects because both are measured over the same window.`]})}),`
`,t.jsx(c,{q:`What statistical issues arise in automated canary analysis and how do you handle them?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small samples`}),` at low traffic produce noisy rates; use longer windows, minimum sample counts, or synthetic load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-normal distributions`}),` for latency and errors; use nonparametric tests such as Mann-Whitney U.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Significant but irrelevant`}),` differences at high volume; require an effect size tolerance as well as a p-value.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple comparisons`}),` across many metrics inflate false failures; use stricter alpha, weights, or a few critical metrics that fail the run alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Direction`}),`: higher latency is bad but higher throughput may be fine, so tests must be one-sided.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inconclusive results`}),` should pause or escalate, never auto-pass.`]}),`
`]})}),`
`,t.jsx(c,{q:`How does traffic splitting work with a service mesh, and why is it better than pod ratios?`,children:t.jsxs(n.p,{children:[`With pod ratios, a Kubernetes Service load balances across all matching pods, so the canary share equals canary pods divided by total pods. That ties traffic share to replica count: 1% needs 99 stable pods per canary pod. A `,t.jsx(n.strong,{children:`mesh`}),` (Istio VirtualService, Linkerd or Gateway API HTTPRoute weights) splits per request in the proxies using weights the controller updates, independent of replica counts. It also enables header-based routing, mirroring, and east-west splitting between services. One caveat: with long-lived HTTP/2 or gRPC connections, splitting must happen per request at an L7 proxy, otherwise connections, not requests, are balanced.`]})}),`
`,t.jsx(c,{q:`A canary passed all analysis but caused an outage two hours after reaching 100%. What went wrong and how do you prevent it?`,children:t.jsxs(n.p,{children:[`Typical causes: a `,t.jsx(n.strong,{children:`slow-burn`}),` problem (memory leak, cache TTL expiry, connection leak, a daily cron path), a `,t.jsx(n.strong,{children:`load-dependent`}),` issue that only appears at full traffic (pool exhaustion, lock contention, downstream overload), or a `,t.jsx(n.strong,{children:`metric gap`}),` (the broken behaviour was never measured, for example wrong but successful responses). Prevention: longer bake times at high percentages, saturation and resource-trend metrics, business correctness metrics, downstream service metrics, and keeping the previous version quickly restorable for some time after promotion. Ring-based rollout across regions also limits how much of the fleet a delayed failure can reach.`]})}),`
`,t.jsx(c,{q:`When is header or cohort routing preferable to random percentage canaries?`,children:t.jsxs(n.p,{children:[`When you want `,t.jsx(n.strong,{children:`zero customer exposure first`}),`, such as routing employees or test automation via a header. When the risk is `,t.jsx(n.strong,{children:`per tenant`}),`, such as a change affecting enterprise SSO, so you pick specific tenants. When `,t.jsx(n.strong,{children:`consistency per user`}),` matters, because random per-request routing can flip one user between versions mid-session and break multi-step flows. Cohort routing needs sticky assignment (consistent hashing on user ID or a cookie). Random percentages remain valuable because they give a representative sample for statistics.`]})}),`
`,t.jsx(c,{q:`How do you make rollback safe when the new version writes data?`,children:t.jsxs(n.p,{children:[`Ensure `,t.jsx(n.strong,{children:`forward and backward compatibility`}),`: the old version must read anything the new version writes. Use expand and contract for schema changes, so new columns are added and written by both versions before reads depend on them, and old columns are dropped only after the rollout is final. For message formats, add optional fields and use schema registries with compatibility checks. Avoid one-way migrations in the same release as the code that needs them. If something truly irreversible is required, separate it into its own release step with a manual gate.`]})}),`
`,t.jsx(c,{q:`What is a bake time and how do you choose it?`,children:t.jsx(n.p,{children:`A bake time is the minimum duration a change must run at a stage before promotion. It exists for problems that need time to appear: leaks, periodic jobs, cache expiry, traffic peaks. Choose it from the failure modes you care about and the cost of the next stage: short (minutes) for early small steps where statistical signal is the goal, longer (hours) before large regions where the blast radius is big, and ideally covering at least one daily traffic peak before global completion for critical services. Bake times trade rollout speed for safety, so urgent fixes often have a documented, audited fast path.`})}),`
`,t.jsx(c,{q:`Should configuration changes go through progressive delivery?`,children:t.jsx(n.p,{children:`Yes. Many large, well-publicised outages were caused by configuration pushes that went global instantly. Config is code that skips the compiler. Treat it the same way: version it, review it, validate it, and roll it out in stages with health checks between them. Where config is consumed at runtime by many services (feature flags, routing rules, rate limits), the config system itself should support staged rollout and instant rollback.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Progressive delivery is `,t.jsx(n.strong,{children:`gradual exposure plus automated judgement`}),`. A controller like `,t.jsx(n.strong,{children:`Argo Rollouts`}),` or `,t.jsx(n.strong,{children:`Flagger`}),` shifts traffic via mesh or ingress, runs `,t.jsx(n.strong,{children:`analysis`}),` on canary-only error, latency, saturation and business metrics, compares against a fresh `,t.jsx(n.strong,{children:`baseline`}),` with sound statistics, and `,t.jsx(n.strong,{children:`aborts by traffic shift`}),` in seconds. Scale it with `,t.jsx(n.strong,{children:`header and cohort routing`}),`, `,t.jsx(n.strong,{children:`ring deployments`}),` across cells and regions, and `,t.jsx(n.strong,{children:`bake times`}),`, and keep every change backward compatible so rollback is always possible.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};