import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Deployment Strategies & CI/CD`,summary:`How code gets from a commit to production safely: pipelines, rolling, blue-green, canary, feature flags, GitOps and zero-downtime database changes.`,level:`Intermediate`,tags:[`CI/CD`,`rolling update`,`blue-green`,`canary`,`feature flags`,`GitOps`,`ArgoCD`,`Argo Rollouts`,`expand-contract`],order:3};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`CI/CD`}),` automates build, test and release so changes ship small and often. `,t.jsx(n.strong,{children:`Deployment strategies`}),` decide how a new version replaces the old one: all at once (recreate), a few instances at a time (rolling), by switching between two environments (blue-green), or by exposing a small slice of users first (canary). Pair them with `,t.jsx(n.strong,{children:`feature flags`}),` and `,t.jsx(n.strong,{children:`backward-compatible database migrations`}),` to make releases boring and rollbacks fast.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous Integration (CI)`}),`: every change is merged to the main branch frequently and verified automatically (build, unit tests, lint, security scans).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous Delivery`}),`: every change that passes CI produces a releasable artifact; deploying to production is a button press.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous Deployment`}),`: every change that passes the pipeline goes to production automatically, with no manual gate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deployment strategy`}),`: the method used to replace the running version with the new one while controlling downtime and risk.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-cicd-pipeline`,children:`The CI/CD pipeline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A typical pipeline: every stage is a gate; a failure stops the change
flowchart LR
  C([Commit / PR]) --> B["Build · compile"]
  B --> T["Test · unit + integration"]
  T --> S["Scan · SAST, deps, secrets"]
  S --> A[("Artifact · signed image + SBOM")]
  A --> STG["Deploy to staging"]
  STG --> E2E["E2E + smoke tests"]
  E2E --> PROD["Deploy to prod · canary"]
  PROD --> V{"Verify metrics"}
  V -->|healthy| FULL["Promote to 100%"]
  V -->|regression| RB["Automatic rollback"]
`})}),`
`,t.jsx(n.p,{children:`Key principles:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build once, deploy many`}),`: the same immutable artifact (container image by digest) moves through every environment; only configuration changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast feedback`}),`: keep CI under about 10 minutes so developers wait for it instead of context-switching.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Everything as code`}),`: pipeline definitions, infrastructure (Terraform) and deployment manifests live in Git.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verify after deploy`}),`: a deploy is not done when pods are running; it is done when metrics confirm it is healthy.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`deployment-strategies`,children:`Deployment strategies`}),`
`,t.jsx(n.h3,{id:`recreate`,children:`Recreate`}),`
`,t.jsxs(n.p,{children:[`Stop all old instances, then start the new ones. Simple and cheap, but there is `,t.jsx(n.strong,{children:`downtime`}),` between the two. Acceptable for dev environments, batch jobs, or apps that cannot run two versions side by side.`]}),`
`,t.jsx(n.h3,{id:`rolling-update`,children:`Rolling update`}),`
`,t.jsx(n.p,{children:`Replace instances gradually: start some new pods, wait until they are ready, stop some old ones, repeat. This is the Kubernetes Deployment default.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 10
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%        # up to 3 extra pods above 10 during the rollout (rounded up)
      maxUnavailable: 0    # never drop below 10 ready pods
  template:
    spec:
      containers:
        - name: orders
          image: registry.example.com/orders@sha256:4f1c...
          readinessProbe:
            httpGet: { path: /ready, port: 8080 }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`maxSurge`}),` controls how many extra pods may exist; `,t.jsx(n.code,{children:`maxUnavailable`}),` controls how many may be missing. `,t.jsx(n.code,{children:`maxUnavailable: 0`}),` with a positive `,t.jsx(n.code,{children:`maxSurge`}),` gives zero capacity loss at the cost of temporary extra resources.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Readiness probes`}),` gate traffic; without them, pods get traffic before they can serve.`]}),`
`,t.jsxs(n.li,{children:[`Both versions run at once during the rollout, so they must be `,t.jsx(n.strong,{children:`backward compatible`}),` (APIs, message formats, DB schema).`]}),`
`,t.jsxs(n.li,{children:[`Rollback is another rolling update (`,t.jsx(n.code,{children:`kubectl rollout undo`}),`), so it is not instant.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`blue-green`,children:`Blue-green`}),`
`,t.jsxs(n.p,{children:[`Run two full environments. `,t.jsx(n.strong,{children:`Blue`}),` serves live traffic; deploy the new version to `,t.jsx(n.strong,{children:`green`}),`, test it, then switch the router to green. Keep blue around for instant rollback.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Blue-green: the switch is one router change, and so is the rollback
flowchart LR
  U([Users]) --> R{{"Router / LB"}}
  R ==>|"100% live"| BLUE["Blue · v1"]
  R -.->|after switch| GREEN["Green · v2"]
  BLUE --> DB[(Shared database)]
  GREEN --> DB
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pros`}),`: near-instant cutover and rollback, full testing of the new environment before it takes traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cons`}),`: double the infrastructure during the release; the database is usually shared, so schema changes must still be compatible with both; all users switch at once, so a bug hits everyone until rolled back.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`canary-and-progressive-delivery`,children:`Canary and progressive delivery`}),`
`,t.jsxs(n.p,{children:[`Send a small share of real traffic (1%, 5%, 25%...) to the new version, compare its metrics with the stable version, and promote step by step. `,t.jsx(n.strong,{children:`Progressive delivery`}),` automates this: an analysis step queries Prometheus or Datadog and aborts automatically on regression.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Automated canary analysis with a progressive delivery controller
sequenceDiagram
  autonumber
  participant G as Git / CI
  participant R as Rollout controller
  participant M as Mesh / ingress
  participant P as Metrics (Prometheus)
  G->>R: new image v2
  R->>M: route 5% to v2
  R->>P: query error rate, p99 latency
  P-->>R: within thresholds
  R->>M: route 25%, then 50%
  R->>P: query again
  alt metrics regress
    R->>M: route 100% back to v1
  else metrics healthy
    R->>M: route 100% to v2, scale down v1
  end
`})}),`
`,t.jsx(n.p,{children:`An Argo Rollouts canary is declared like this:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: orders
spec:
  strategy:
    canary:
      steps:
        - setWeight: 5
        - pause: { duration: 10m }
        - analysis:
            templates:
              - templateName: error-rate-below-1pct
        - setWeight: 50
        - pause: { duration: 10m }
`})}),`
`,t.jsx(n.p,{children:`Here is that Rollout in action with Istio doing the traffic split. The first analysis passes, the second one catches a latency regression at 50% and the controller rolls back. On a passing run it would continue to 100% and scale down v1.`}),`
`,t.jsx(s,{title:`Canary with Argo Rollouts: promote one step, then roll back`,height:380,nodes:[{id:`ctl`,label:`Argo Rollouts`,sub:`controller`,x:36,y:14,kind:`worker`},{id:`prom`,label:`Prometheus`,sub:`metrics`,x:80,y:14,kind:`db`},{id:`users`,label:`Users`,sub:`live traffic`,x:9,y:62,kind:`user`},{id:`mesh`,label:`Istio gateway`,sub:`VirtualService weights`,x:40,y:66,kind:`lb`},{id:`v1`,label:`orders v1`,sub:`stable ReplicaSet`,x:80,y:50,kind:`service`},{id:`v2`,label:`orders v2`,sub:`canary ReplicaSet`,x:80,y:86,kind:`service`}],steps:[{from:`ctl`,to:`v2`,label:`create ReplicaSet orders-v2`,detail:`CI committed the new image tag, Argo CD synced the Rollout, and the controller starts canary pods next to the stable ones.`},{from:`ctl`,to:`mesh`,label:`setWeight 5: v1 95 / v2 5`,detail:`The controller rewrites the VirtualService route weights. No DNS or load balancer change is needed.`},{from:`users`,to:`mesh`,label:`GET /orders`,detail:`Real user requests keep arriving at the same gateway.`},{from:`mesh`,to:`v2`,label:`5% of requests`,detail:`One request in twenty reaches v2. The other 95% keep going to v1.`},{from:`ctl`,to:`prom`,label:`AnalysisRun: 5xx rate, p99`,detail:`After the 10 minute pause, the AnalysisTemplate runs PromQL queries scoped to the canary pods.`},{from:`prom`,to:`ctl`,label:`errors 0.2%, p99 180 ms`,tone:`ok`,detail:`Both values are inside the success condition, so the rollout moves on to the next step.`},{from:`ctl`,to:`mesh`,label:`setWeight 50: v1 50 / v2 50`,detail:`Promotion is gradual. Half the traffic now hits the new version.`},{from:`ctl`,to:`prom`,label:`AnalysisRun at 50%`,detail:`The same checks run again under more load, where problems like connection pool limits tend to show up.`},{from:`prom`,to:`ctl`,label:`p99 1.4 s > 500 ms limit`,tone:`bad`,detail:`The analysis fails. No human has to notice; the failed AnalysisRun aborts the rollout.`},{from:`ctl`,to:`mesh`,label:`abort: v1 100 / v2 0`,tone:`warn`,detail:`Traffic snaps back to v1 within seconds and the canary is scaled down. The Rollout is marked Degraded for the team to investigate.`}]}),`
`,t.jsxs(n.p,{children:[`Good canary metrics are `,t.jsx(n.strong,{children:`user-facing`}),`: error rate, latency percentiles, saturation, and business signals (checkout success). Compare canary against baseline over the same window, not against last week.`]}),`
`,t.jsx(n.h3,{id:`ab-testing-vs-canary`,children:`A/B testing vs canary`}),`
`,t.jsx(n.p,{children:`They look similar (split traffic) but answer different questions:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Canary`}),t.jsx(n.th,{children:`A/B test`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Question`}),t.jsx(n.td,{children:`Is the new version safe?`}),t.jsx(n.td,{children:`Which variant performs better for the business?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Split by`}),t.jsx(n.td,{children:`Random share of traffic, increasing over time`}),t.jsx(n.td,{children:`Stable user cohorts, held fixed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Duration`}),t.jsx(n.td,{children:`Minutes to hours`}),t.jsx(n.td,{children:`Days to weeks for statistical significance`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metrics`}),t.jsx(n.td,{children:`Errors, latency, saturation`}),t.jsx(n.td,{children:`Conversion, engagement, revenue`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Owner`}),t.jsx(n.td,{children:`Engineering / SRE`}),t.jsx(n.td,{children:`Product / data science`})]})]})]}),`
`,t.jsx(n.h3,{id:`feature-flags-and-dark-launches`,children:`Feature flags and dark launches`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`feature flag`}),` is a runtime switch that decides whether code paths are active, without redeploying. It `,t.jsx(n.strong,{children:`decouples deploy from release`}),`: code ships dark, then is turned on for internal users, then 1% of customers, then everyone.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Release flags`}),`: short-lived, removed after rollout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ops flags / kill switches`}),`: turn off an expensive feature under load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permission and experiment flags`}),`: plans, cohorts, A/B variants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dark launch`}),`: run the new code path in production (often for real traffic) but hide its results from users, to test performance.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Flags carry `,t.jsx(n.strong,{children:`debt`}),`: stale flags multiply code paths and test combinations. Give each one an owner and an expiry.`]}),`
`,t.jsx(n.h3,{id:`shadow-traffic-mirroring`,children:`Shadow traffic (mirroring)`}),`
`,t.jsxs(n.p,{children:[`Copy live requests to the new version and `,t.jsx(n.strong,{children:`discard its responses`}),`. You see how v2 behaves under real load and data with zero user impact. Careful with side effects: shadowed writes must go to a sandbox or be disabled. Envoy, Istio and NGINX support request mirroring.`]}),`
`,t.jsx(n.h2,{id:`rollback-strategies`,children:`Rollback strategies`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revert the router`}),` (blue-green) or shift canary weight back to 0: seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redeploy the previous artifact`}),` (rolling undo, Argo CD sync to a previous Git commit): minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Turn the feature flag off`}),`: seconds, no deploy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Roll forward`}),`: ship a fix quickly when rollback is impossible (e.g. after a one-way data migration).`]}),`
`,t.jsxs(n.li,{children:[`Rollbacks are only safe if the `,t.jsx(n.strong,{children:`database and message formats`}),` remain compatible with the old version, which is why schema changes need special handling.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`zero-downtime-database-migrations-expand-and-contract`,children:`Zero-downtime database migrations: expand and contract`}),`
`,t.jsx(n.p,{children:`The code can roll back in seconds; the database cannot. So schema changes are split into backward-compatible steps, each deployed separately.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Expand-contract: rename column full_name to display_name without downtime
stateDiagram-v2
  [*] --> Expand
  Expand: 1 Expand · add display_name, nullable
  DualWrite: 2 Deploy code that writes both columns
  Backfill: 3 Backfill old rows in batches
  SwitchReads: 4 Deploy code that reads display_name
  Contract: 5 Contract · stop writing and drop full_name
  Expand --> DualWrite
  DualWrite --> Backfill
  Backfill --> SwitchReads
  SwitchReads --> Contract
  Contract --> [*]
`})}),`
`,t.jsx(n.p,{children:`Rules of thumb:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Never rename or drop a column in the same release that stops using it.`}),`
`,t.jsxs(n.li,{children:[`Add columns as nullable or with a default; add indexes concurrently (`,t.jsx(n.code,{children:`CREATE INDEX CONCURRENTLY`}),` in PostgreSQL).`]}),`
`,t.jsx(n.li,{children:`Backfill in small batches to avoid long locks and replication lag.`}),`
`,t.jsx(n.li,{children:`At every step, both the current and previous application version must work.`}),`
`,t.jsx(n.li,{children:`Tools: Flyway, Liquibase, gh-ost and pt-online-schema-change (MySQL), pgroll and Reshape-style tools (PostgreSQL).`}),`
`]}),`
`,t.jsx(n.h2,{id:`gitops`,children:`GitOps`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`GitOps`}),` makes Git the single source of truth for what should run in each environment. A controller inside the cluster (`,t.jsx(n.strong,{children:`Argo CD`}),` or `,t.jsx(n.strong,{children:`Flux`}),`) continuously compares the live state with the manifests in Git and reconciles any difference.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Deploy = merge a PR that changes the image tag. Rollback = revert the commit.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pull-based`}),`: the cluster pulls changes, so CI does not need cluster credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drift detection`}),`: manual `,t.jsx(n.code,{children:`kubectl edit`}),` changes are flagged or reverted.`]}),`
`,t.jsx(n.li,{children:`Full audit trail through Git history and PR reviews.`}),`
`]}),`
`,t.jsx(n.h2,{id:`comparison-of-strategies`,children:`Comparison of strategies`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`Downtime`}),t.jsx(n.th,{children:`Extra cost`}),t.jsx(n.th,{children:`Rollback speed`}),t.jsx(n.th,{children:`Risk to users`}),t.jsx(n.th,{children:`Complexity`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recreate`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Slow (redeploy)`}),t.jsx(n.td,{children:`High, all at once`}),t.jsx(n.td,{children:`Very low`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rolling`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Small surge`}),t.jsx(n.td,{children:`Medium (another rollout)`}),t.jsx(n.td,{children:`Medium, grows over time`}),t.jsx(n.td,{children:`Low`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Blue-green`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Double during release`}),t.jsx(n.td,{children:`Instant (switch back)`}),t.jsx(n.td,{children:`High at switch, but short`}),t.jsx(n.td,{children:`Medium`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Canary`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Small`}),t.jsx(n.td,{children:`Fast (shift weight)`}),t.jsx(n.td,{children:`Low, small blast radius`}),t.jsx(n.td,{children:`High (needs metrics, routing)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shadow`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Extra capacity for copy`}),t.jsx(n.td,{children:`Not needed`}),t.jsx(n.td,{children:`None (responses discarded)`}),t.jsx(n.td,{children:`High (side effects)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feature flag`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Instant (toggle)`}),t.jsx(n.td,{children:`Very low, per cohort`}),t.jsx(n.td,{children:`Medium (flag debt)`})]})]})]}),`
`,t.jsx(n.h2,{id:`tools`,children:`Tools`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`Role`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Jenkins`}),t.jsx(n.td,{children:`Long-standing self-hosted CI server with a large plugin ecosystem`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GitHub Actions, GitLab CI`}),t.jsx(n.td,{children:`CI/CD defined as YAML in the repository`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Argo CD, Flux`}),t.jsx(n.td,{children:`GitOps continuous delivery controllers for Kubernetes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Argo Rollouts, Flagger`}),t.jsx(n.td,{children:`Progressive delivery: canary and blue-green with automated metric analysis`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spinnaker`}),t.jsx(n.td,{children:`Multi-cloud CD platform from Netflix with automated canary analysis (Kayenta)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LaunchDarkly, Unleash, Flagsmith, flagd`}),t.jsx(n.td,{children:`Feature flag management`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Small, frequent releases are easier to debug and roll back`,`Progressive strategies limit the blast radius of bad changes`,`Automation removes manual, error-prone release steps`,`Feature flags separate shipping code from exposing features`],cons:[`Canary and blue-green need good observability and traffic control`,`Running two versions at once forces backward compatibility everywhere`,`Blue-green doubles infrastructure cost during releases`,`Flags and pipelines add their own complexity and debt`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Ship `,t.jsx(n.strong,{children:`small changes`}),` often; large batches make failures hard to isolate.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`immutable, signed artifacts`}),` referenced by digest, not mutable tags like `,t.jsx(n.code,{children:`latest`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Gate traffic with `,t.jsx(n.strong,{children:`readiness probes`}),` and drain connections on shutdown.`]}),`
`,t.jsxs(n.li,{children:[`Automate `,t.jsx(n.strong,{children:`canary analysis`}),` with clear SLO-based thresholds and automatic rollback.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`every schema change backward compatible`}),` using expand-contract.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`feature flags`}),` for risky features, and delete them once rolled out.`]}),`
`,t.jsx(n.li,{children:`Deploy outside peak hours only if you must; better to make deploys safe enough to do any time.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` built Spinnaker and Kayenta for automated canary analysis that compares canary and baseline clusters statistically before promotion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` rolls out changes progressively across regions, a few cells at a time, a practice described in the SRE books.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook / Meta`}),` uses Gatekeeper feature flags to expose features to employees first, then small percentages of users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Intuit`}),` created Argo CD and Argo Rollouts, now graduated CNCF projects used widely for GitOps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub`}),` uses gh-ost (which it open-sourced) to run online MySQL schema migrations without locking tables.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Progressive delivery as default`}),`: Argo Rollouts and Flagger integrate with the Kubernetes Gateway API for traffic splitting, so canaries no longer require a full service mesh.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenFeature`}),`, a CNCF project, provides a vendor-neutral API and SDKs for feature flags, with providers for LaunchDarkly, Flagsmith, Unleash and its own `,t.jsx(n.code,{children:`flagd`}),`, so flag code is not locked to one vendor.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Supply-chain security`}),` is now part of the pipeline: `,t.jsx(n.strong,{children:`SLSA`}),` levels for build provenance, `,t.jsx(n.strong,{children:`Sigstore`}),` (cosign, keyless signing and the Rekor transparency log) for signing images, and `,t.jsx(n.strong,{children:`SBOMs`}),` in SPDX or CycloneDX format. Regulations such as the EU Cyber Resilience Act and US federal software requirements push SBOM adoption.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform engineering`}),`: internal developer platforms (often built on Backstage) give teams golden-path templates where CI/CD, scanning and progressive delivery come preconfigured.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Opening a new `,t.jsx(n.strong,{children:`restaurant menu`}),`. `,t.jsx(n.strong,{children:`Recreate`}),` closes the restaurant for a day to change everything. `,t.jsx(n.strong,{children:`Rolling`}),` swaps the menu table by table. `,t.jsx(n.strong,{children:`Blue-green`}),` prepares a second fully staffed dining room and moves everyone over at once, keeping the old room ready. `,t.jsx(n.strong,{children:`Canary`}),` gives the new dish to a few tables first and watches their faces. A `,t.jsx(n.strong,{children:`feature flag`}),` is the chef keeping the dish ready in the kitchen and deciding per table whether to serve it. `,t.jsx(n.strong,{children:`Shadow traffic`}),` is cooking each order twice and binning the test plate.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(o,{q:`Blue-green vs canary: when would you choose each?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Blue-green`}),` runs two full environments and switches all traffic at once. Choose it when you want a fully tested environment before cutover, instant rollback, and when doubling capacity briefly is affordable. Its weakness is that all users move at once, so a bug that only appears under real traffic hits everyone.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Canary`}),` sends a small percentage of traffic to the new version and increases it as metrics stay healthy. Choose it for high-traffic services where you want a small blast radius and real-user validation. It needs fine-grained traffic routing and solid metrics. Many teams combine both: a blue-green style environment with canary-weighted traffic shifting.`]})]}),`
`,t.jsxs(o,{q:`How do you do a zero-downtime database migration?`,children:[t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`expand and contract`}),`, so both the old and new application versions work at every step:`]}),t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expand`}),`: add the new column or table (nullable, no locks; build indexes concurrently).`]}),`
`,t.jsxs(n.li,{children:[`Deploy code that `,t.jsx(n.strong,{children:`writes to both`}),` old and new structures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backfill`}),` existing rows in small batches.`]}),`
`,t.jsxs(n.li,{children:[`Deploy code that `,t.jsx(n.strong,{children:`reads from the new`}),` structure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contract`}),`: stop writing the old structure, then drop it in a later release.`]}),`
`]}),t.jsx(n.p,{children:`Use online schema tools (gh-ost, pt-online-schema-change) for large MySQL tables. Because each step is backward compatible, application rollback stays safe throughout.`})]}),`
`,t.jsxs(o,{q:`A deployment caused errors in production. How do you roll back?`,children:[t.jsx(n.p,{children:`First reduce impact, then investigate:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feature flag`}),` off if the change is behind one: seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shift traffic back`}),`: canary weight to 0, or switch the blue-green router to the old environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redeploy the previous artifact`}),`: `,t.jsx(n.code,{children:`kubectl rollout undo`}),`, or revert the Git commit so Argo CD or Flux syncs the previous version.`]}),`
`,t.jsxs(n.li,{children:[`If the change included a one-way data migration, `,t.jsx(n.strong,{children:`roll forward`}),` with a fix instead.`]}),`
`]}),t.jsx(n.p,{children:`Prevention: automated canary analysis with auto-rollback, backward-compatible schemas, and keeping the previous version's artifact and config readily deployable.`})]}),`
`,t.jsxs(o,{q:`Feature flags vs canary releases: what is the difference?`,children:[t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`canary`}),` is a deployment-level technique: a new `,t.jsx(n.strong,{children:`binary version`}),` gets a share of traffic, and infrastructure (LB, mesh) does the routing. It protects against bad builds: crashes, memory leaks, latency regressions.`]}),t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`feature flag`}),` is an application-level switch: the same binary contains both paths and code decides per user or cohort which to run. It controls `,t.jsx(n.strong,{children:`feature exposure`}),`, can target specific users, and toggles instantly without a deploy.`]}),t.jsx(n.p,{children:`They complement each other: canary the binary to make sure it is healthy, then use flags to gradually release the features inside it.`})]}),`
`,t.jsxs(o,{q:`What is GitOps and what problems does it solve?`,children:[t.jsx(n.p,{children:`GitOps treats Git as the source of truth for the desired state of the system. An agent in the cluster (Argo CD, Flux) continuously reconciles the live state to match the manifests in Git.`}),t.jsxs(n.p,{children:[`It solves: `,t.jsx(n.strong,{children:`auditability`}),` (every change is a reviewed commit), `,t.jsx(n.strong,{children:`easy rollback`}),` (git revert), `,t.jsx(n.strong,{children:`drift`}),` (manual changes are detected and reverted), and `,t.jsx(n.strong,{children:`security`}),` (pull-based, so CI does not need production credentials). Deployments become PR merges, and the same process applies to every environment.`]})]}),`
`,t.jsx(o,{q:`In a Kubernetes rolling update, what do maxSurge and maxUnavailable do?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`maxSurge`}),` is how many pods above the desired replica count can exist during the update; `,t.jsx(n.code,{children:`maxUnavailable`}),` is how many below the desired count can be not ready. With 10 replicas, `,t.jsx(n.code,{children:`maxSurge: 25%`}),` and `,t.jsx(n.code,{children:`maxUnavailable: 0`}),`, Kubernetes creates up to 3 new pods, waits for them to pass readiness, then terminates old ones, never dropping below 10 ready pods. Higher values speed up the rollout at the cost of more temporary capacity or reduced availability. Readiness probes are what make this safe.`]})}),`
`,t.jsx(o,{q:`How does shadow traffic differ from a canary?`,children:t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`shadow traffic`}),` the new version receives a copy of real requests, but its responses are discarded, so users are never affected. It is good for testing performance and correctness against real data before any exposure. The catch is side effects: writes, emails or payments from the shadow must be disabled or sandboxed. A `,t.jsx(n.strong,{children:`canary`}),` serves real responses to real users, so it validates the full user experience but carries some risk.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Deploys should be `,t.jsx(n.strong,{children:`small, automated, observable and reversible`}),`. In interviews, describe the pipeline stages, pick a strategy (rolling, blue-green, canary) with its trade-offs, explain how you verify and roll back, and always mention backward-compatible database changes with expand-contract.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};