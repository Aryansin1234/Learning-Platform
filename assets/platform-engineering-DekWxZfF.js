import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Platform Engineering`,summary:`Build an internal developer platform that turns infrastructure, CI/CD and operations into self-service golden paths, run like a product for your own engineers.`,level:`Intermediate`,tags:[`internal developer platform`,`IDP`,`golden path`,`Backstage`,`self-service`,`platform as product`,`DORA`,`Team Topologies`,`Crossplane`],order:15};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Platform engineering`}),` is the discipline of building and running an `,t.jsx(n.strong,{children:`internal developer platform (IDP)`}),`: a curated set of self-service tools, templates and APIs that let product teams create, deploy and operate services without filing tickets or becoming Kubernetes experts. The platform offers `,t.jsx(n.strong,{children:`golden paths`}),` (opinionated, supported ways to do common tasks), is treated as a `,t.jsx(n.strong,{children:`product`}),` with developers as customers, and is judged by outcomes such as `,t.jsx(n.strong,{children:`DORA metrics`}),`, onboarding time and developer satisfaction.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform engineering`}),`: designing, building and maintaining a shared platform that reduces the `,t.jsx(n.strong,{children:`cognitive load`}),` on application teams by abstracting infrastructure and operational concerns behind self-service interfaces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Internal developer platform (IDP)`}),`: the sum of tools, workflows, APIs and documentation that the platform team provides. It is not one product; it is the integrated layer on top of cloud, Kubernetes, CI/CD, observability and security tooling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Internal developer portal`}),`: the user interface of the platform (for example `,t.jsx(n.strong,{children:`Backstage`}),`). It shows the service catalog, templates, docs and scorecards. The portal is part of the platform, not the platform itself.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Golden path`}),` (Spotify's term; Netflix calls it the `,t.jsx(n.strong,{children:`paved road`}),`): the opinionated, well-supported way to build a common kind of thing, such as a new HTTP service, with CI, security scanning, observability and deployment already wired in.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform as a product`}),`: the platform team runs the platform like a product team: user research, a roadmap, documentation, SLOs and adoption metrics, rather than as a ticket queue.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`As organisations adopt microservices, Kubernetes, cloud services, infrastructure as code and supply-chain security, the number of things a product engineer must know grows faster than any one person can keep up with. "You build it, you run it" without support turns into "you build it, you also learn 14 tools".`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cognitive load`}),`: developers spend time on YAML, IAM policies and pipeline plumbing instead of features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inconsistency`}),`: every team builds its own pipeline and Terraform modules, so security fixes and upgrades have to be done 50 times.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ticket-ops bottleneck`}),`: central ops teams that provision everything by ticket become the slowest step in delivery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance and security`}),`: baking controls into the golden path (signed images, SBOMs, least-privilege IAM, encryption) is far more reliable than auditing each team afterwards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Onboarding`}),`: a new engineer should be able to ship to production in days, not weeks.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The goal is not to take control away from teams. It is to make the `,t.jsx(n.strong,{children:`right way the easy way`}),`.`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`layers-of-an-internal-developer-platform`,children:`Layers of an internal developer platform`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% An IDP sits between developers and the raw infrastructure
flowchart TB
  DEV([Product developers]) --> UI["Developer portal · Backstage"]
  DEV --> CLI["CLI / API / Git"]
  UI --> ORCH["Platform orchestration · templates, workflows, APIs"]
  CLI --> ORCH
  ORCH --> CICD["CI/CD · GitHub Actions, Argo CD"]
  ORCH --> INFRA["Infra provisioning · Terraform, Crossplane"]
  ORCH --> OBS["Observability · OTel, Grafana"]
  ORCH --> SEC["Security · secrets, policy, scanning"]
  CICD --> RUN[("Runtime · Kubernetes, cloud services")]
  INFRA --> RUN
  OBS --> RUN
  SEC --> RUN
`})}),`
`,t.jsxs(n.p,{children:[`The CNCF Platforms white paper describes the same idea as a set of `,t.jsx(n.strong,{children:`platform capabilities`}),` (provisioning, environments, CI/CD, observability, secrets, identity, messaging, data) exposed through consistent `,t.jsx(n.strong,{children:`interfaces`}),` (portal, CLI, APIs, templates, docs). A typical IDP is assembled from these parts:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Purpose`}),t.jsx(n.th,{children:`Example tools`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Developer portal`}),t.jsx(n.td,{children:`Single pane: catalog, templates, docs, scorecards`}),t.jsx(n.td,{children:`Backstage, Port, Cortex, OpsLevel`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Service catalog`}),t.jsx(n.td,{children:`Who owns what, dependencies, links to runbooks and dashboards`}),t.jsx(n.td,{children:`Backstage Software Catalog`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scaffolding`}),t.jsx(n.td,{children:`Create new services and resources from golden-path templates`}),t.jsx(n.td,{children:`Backstage Software Templates, Cookiecutter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infrastructure APIs`}),t.jsx(n.td,{children:`Declarative, self-service resources (databases, queues, buckets)`}),t.jsx(n.td,{children:`Crossplane, Terraform modules, Kratix`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delivery`}),t.jsx(n.td,{children:`Build, test, sign, deploy, progressive rollout`}),t.jsx(n.td,{children:`GitHub Actions, GitLab CI, Argo CD, Flux, Argo Rollouts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runtime`}),t.jsx(n.td,{children:`Where workloads run`}),t.jsx(n.td,{children:`Kubernetes, serverless, managed PaaS`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Policy and security`}),t.jsx(n.td,{children:`Guardrails enforced automatically`}),t.jsx(n.td,{children:`OPA Gatekeeper, Kyverno, Vault, Sigstore`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observability`}),t.jsx(n.td,{children:`Default dashboards, alerts and SLOs per service`}),t.jsx(n.td,{children:`OpenTelemetry, Prometheus, Grafana`})]})]})]}),`
`,t.jsx(n.h3,{id:`golden-paths`,children:`Golden paths`}),`
`,t.jsx(n.p,{children:`A golden path is an end-to-end, supported route for a common job, not just a template file. A good one covers:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Create`}),`: a template generates a repo with code skeleton, Dockerfile, tests, CI pipeline and catalog entry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provision`}),`: the service declares what it needs (a PostgreSQL database, a Kafka topic) and the platform creates it with sane defaults.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploy`}),`: GitOps manifests and a progressive delivery strategy are already present.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operate`}),`: logs, metrics and traces flow by default, with a starter dashboard and SLO-based alerts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evolve`}),`: the platform team can push upgrades (base images, library versions) across all services that use the path.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Golden paths are `,t.jsx(n.strong,{children:`optional but attractive`}),`. Teams can step off the path when they have a real reason, but they then own the extra work. If most teams avoid the path, the path is wrong, not the teams.`]}),`
`,t.jsx(n.h3,{id:`self-service-through-declarative-apis`,children:`Self-service through declarative APIs`}),`
`,t.jsxs(n.p,{children:[`Self-service does not mean "everyone gets admin on the AWS console". It means developers ask for `,t.jsx(n.strong,{children:`abstract resources`}),` and the platform turns them into compliant infrastructure. With Crossplane, the platform team publishes a composite resource and developers request it with a short manifest:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# What a product team writes: an abstract, opinionated database claim
apiVersion: platform.example.com/v1alpha1
kind: PostgresDatabase
metadata:
  name: orders-db
  namespace: team-orders
spec:
  size: small            # platform maps this to instance class, storage, IOPS
  version: "16"
  backups: daily
  writeConnectionSecretToRef:
    name: orders-db-conn # credentials land here as a Kubernetes Secret
`})}),`
`,t.jsx(n.p,{children:`Behind it, a Composition owned by the platform team creates the RDS or Cloud SQL instance, subnet group, parameter group, encryption key, backup policy and monitoring, all with the organisation's standards applied. Developers get a stable interface; the platform team can change the implementation underneath.`}),`
`,t.jsx(n.h3,{id:`the-service-catalog`,children:`The service catalog`}),`
`,t.jsx(n.p,{children:`The catalog answers "what exists, who owns it, and how does it fit together". In Backstage each component describes itself in a file in its own repo:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# catalog-info.yaml at the root of the repository
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: orders-service
  description: Creates and tracks customer orders
  annotations:
    github.com/project-slug: example/orders-service
    backstage.io/techdocs-ref: dir:.
  tags: [java, grpc]
spec:
  type: service
  lifecycle: production
  owner: team-orders
  system: checkout
  providesApis: [orders-api]
  dependsOn: [resource:orders-db]
`})}),`
`,t.jsx(n.p,{children:`With ownership in the catalog, incident tooling can page the right team, scorecards can show which services lack an SLO, and migrations can be tracked across the whole estate.`}),`
`,t.jsx(n.h3,{id:`end-to-end-a-new-service-in-under-an-hour`,children:`End-to-end: a new service in under an hour`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Self-service creation of a new service through the portal
sequenceDiagram
  autonumber
  participant D as Developer
  participant P as Backstage portal
  participant G as GitHub
  participant CI as CI pipeline
  participant X as Crossplane
  participant A as Argo CD
  D->>P: choose Java gRPC service template
  P->>G: create repo from skeleton + catalog-info.yaml
  P->>G: open PR in GitOps repo with manifests
  G->>CI: first build, tests, scan, sign image
  CI-->>G: image pushed by digest
  A->>G: detect merged manifests
  A->>X: apply PostgresDatabase claim
  X-->>A: database ready, secret written
  A-->>D: service running in dev, links in portal
`})}),`
`,t.jsx(n.p,{children:`Here is the same flow step by step, including a policy guardrail catching a mistake before it reaches production.`}),`
`,t.jsx(l,{title:`Golden path: from template to running service`,height:380,nodes:[{id:`dev`,label:`Developer`,sub:`team-orders`,x:9,y:18,kind:`user`},{id:`portal`,label:`Backstage`,sub:`scaffolder`,x:38,y:18,kind:`service`},{id:`git`,label:`GitHub`,sub:`app + GitOps repos`,x:70,y:18,kind:`external`},{id:`ci`,label:`CI pipeline`,sub:`build, scan, sign`,x:92,y:55,kind:`worker`},{id:`argo`,label:`Argo CD`,sub:`GitOps controller`,x:62,y:84,kind:`worker`},{id:`policy`,label:`Kyverno`,sub:`admission policy`,x:34,y:84,kind:`lb`},{id:`xp`,label:`Crossplane`,sub:`PostgresDatabase`,x:9,y:62,kind:`db`}],steps:[{from:`dev`,to:`portal`,label:`template: java-grpc-service`,detail:`The developer fills in a form: name, owner team, system, and whether a database is needed. No tickets, no YAML from scratch.`},{from:`portal`,to:`git`,label:`create repo + catalog-info.yaml`,detail:`The scaffolder renders the skeleton, Dockerfile, CI workflow and catalog file, then registers the component in the catalog with its owner.`},{from:`git`,to:`ci`,label:`push triggers first build`,detail:`The shared, versioned CI workflow runs tests, SAST and dependency scans, builds the image, signs it and attaches an SBOM.`},{from:`ci`,to:`git`,label:`bump image digest in GitOps repo`,tone:`ok`,detail:`CI never touches the cluster directly. It commits the new digest, and the cluster pulls the change.`},{from:`argo`,to:`policy`,label:`apply Deployment`,detail:`Argo CD syncs the manifests. Every object passes through admission control on the way into the cluster.`},{from:`policy`,to:`argo`,label:`denied: no resource limits`,tone:`bad`,detail:`An early edit removed CPU and memory limits. The platform policy rejects it with a message that links to the docs, instead of letting a noisy neighbour reach production.`},{from:`argo`,to:`xp`,label:`PostgresDatabase size small`,detail:`After the fix is merged, the database claim is applied. Crossplane creates an encrypted, backed-up instance with the standard parameter group.`},{from:`xp`,to:`argo`,label:`secret orders-db-conn ready`,tone:`ok`,detail:`Credentials are written to a Secret the pod mounts. The developer never sees or copies the password.`},{from:`argo`,to:`dev`,label:`Healthy: dashboards + SLO linked`,tone:`ok`,detail:`The service runs in dev with default telemetry. The portal page shows deploys, dashboards, alerts and the owning team.`}]}),`
`,t.jsx(n.h3,{id:`platform-as-a-product`,children:`Platform as a product`}),`
`,t.jsx(n.p,{children:`The difference between a platform and a pile of shared scripts is product thinking:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Know the users`}),`: interview developers, watch them onboard, measure where they get stuck.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thinnest viable platform`}),` (from Team Topologies): start with the smallest useful layer, even a well-written wiki page and a few templates, and grow it based on demand.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Roadmap and versioning`}),`: publish what is coming, deprecate with notice, version templates and APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Documentation and support`}),`: a platform without docs pushes the load back onto a support channel.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SLOs for the platform`}),`: CI queue time, deploy success rate, portal availability. The platform is production for its users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adoption is earned, not mandated`}),`: if teams must be forced onto the platform, it is not yet better than the alternative.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`team-topologies-view`,children:`Team Topologies view`}),`
`,t.jsx(n.p,{children:`Team Topologies (Skelton and Pais) defines four team types. Platform engineering maps onto them directly:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Team type`}),t.jsx(n.th,{children:`Role`}),t.jsx(n.th,{children:`Relation to the platform`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stream-aligned`}),t.jsx(n.td,{children:`Delivers features for a product or user journey`}),t.jsx(n.td,{children:`Main customer of the platform, consumes it "as a service"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Platform`}),t.jsx(n.td,{children:`Builds internal services that reduce load on stream-aligned teams`}),t.jsx(n.td,{children:`Owns the IDP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Enabling`}),t.jsx(n.td,{children:`Coaches teams on new practices for a limited time`}),t.jsx(n.td,{children:`Helps teams adopt golden paths`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Complicated-subsystem`}),t.jsx(n.td,{children:`Owns a part that needs deep specialist knowledge`}),t.jsx(n.td,{children:`May be offered through the platform (for example a video codec library)`})]})]})]}),`
`,t.jsx(n.h2,{id:`measuring-success`,children:`Measuring success`}),`
`,t.jsx(n.p,{children:`You cannot claim a platform is working without data. Common measures:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DORA metrics`}),`: deployment frequency, lead time for changes, change failure rate and time to restore service. DORA's 2023 report renamed the last one `,t.jsx(n.strong,{children:`failed deployment recovery time`}),` to focus on deploy-caused failures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Developer experience`}),`: survey-based measures such as the `,t.jsx(n.strong,{children:`SPACE`}),` framework (satisfaction, performance, activity, communication, efficiency) and the `,t.jsx(n.strong,{children:`DevEx`}),` framework (feedback loops, cognitive load, flow state).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform-specific`}),`: time to first deploy for a new hire, time to create a new service, percentage of services on the golden path, ticket volume to ops, number of manual steps left.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business and risk`}),`: share of services with SLOs, critical CVEs fixed within target, cost per service.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`4`,label:`DORA key metrics: 2 for throughput, 2 for stability`},{value:`On demand`,label:`Elite deployment frequency: multiple deploys per day`},{value:`Under 1 day`,label:`Elite lead time from commit to production`},{value:`Under 1 hour`,label:`Elite time to restore service`}]}),`
`,t.jsx(n.p,{children:`Avoid turning these into targets for individual teams: when deployment frequency becomes a KPI, people split deploys to game it. Use them to find bottlenecks.`}),`
`,t.jsx(n.h2,{id:`variants-and-maturity`,children:`Variants and maturity`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical evolution of internal platforms
stateDiagram-v2
  [*] --> TicketOps
  TicketOps: Ticket ops · central team provisions by request
  SharedScripts: Shared scripts · wikis, modules, copy-paste pipelines
  Golden: Golden paths · templates and self-service for common cases
  Product: Platform as product · APIs, portal, SLOs, roadmap
  TicketOps --> SharedScripts
  SharedScripts --> Golden
  Golden --> Product
  Product --> Golden: scope too broad, refocus
`})}),`
`,t.jsx(n.p,{children:`Common shapes of a platform:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PaaS-style`}),`: developers push code, the platform handles everything (Heroku-like experience, Cloud Foundry, Google Cloud Run behind an internal wrapper). Simplest for users, least flexible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes-based IDP`}),`: Kubernetes as the substrate, with templates, GitOps and Crossplane or Terraform modules on top. Most common in large organisations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Portal-first`}),`: start with Backstage as a catalog and docs hub, then add self-service actions gradually.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workload specification`}),`: developers describe their workload once in a platform-neutral format (for example `,t.jsx(n.strong,{children:`Score`}),`, a CNCF sandbox project) and the platform translates it to Compose, Kubernetes or Helm.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Lower cognitive load: developers focus on product code, not infrastructure plumbing`,`Consistency: security, compliance and observability are built into every service by default`,`Faster onboarding and new-service creation, from weeks to hours`,`Upgrades and fixes can be rolled out once, across all services on the golden path`,`Removes ticket-based bottlenecks through self-service`],cons:[`Significant investment: a dedicated team and ongoing maintenance`,`Risk of building a platform nobody wants if user needs are not researched`,`Abstractions leak: when something breaks, teams may lack the skills to debug underneath`,`A rigid platform slows teams with unusual needs and pushes them to shadow IT`,`Portal tools like Backstage need real engineering effort to customise and keep current`]}),`
`,t.jsx(n.h2,{id:`when-to-use-it`,children:`When to use it`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use it`}),` when you have many teams (often cited as roughly 10 or more, or 50 plus engineers) repeating the same infrastructure work, inconsistent pipelines, slow onboarding, or a central ops team drowning in tickets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use it`}),` when compliance requirements (SOC 2, PCI DSS, regulated industries) need consistent controls across all services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not start with it`}),` in a small startup with one or two teams. A managed PaaS and a handful of conventions give most of the benefit without a platform team.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` create a platform team just to rename the ops team. If it still works from tickets, nothing has changed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start from developer pain`}),`, measured through surveys and observation, not from a tool you want to try.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build the thinnest viable platform`}),` and iterate. Ship one golden path end to end before adding a second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer composition over invention`}),`: integrate managed services and open-source tools, write glue, avoid building your own orchestrator.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Everything as code and through Git`}),`: templates, policies and infrastructure definitions are versioned and reviewed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrails, not gates`}),`: enforce policies automatically with clear error messages and docs links, rather than manual approvals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep escape hatches`}),`: allow teams to go off the path, but make the trade-off visible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Own ownership data`}),`: a catalog where every service has an owner is the foundation for incidents, security and cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure and publish`}),` platform SLOs and adoption. Treat breaking changes like a public API would.`]}),`
`,t.jsxs(n.li,{children:[`Link to and reuse existing practices: `,t.jsx(n.a,{href:`#/architecture-ops/infrastructure-as-code`,children:`Infrastructure as Code`}),`, `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`, `,t.jsx(n.a,{href:`#/architecture-ops/containers-kubernetes`,children:`Containers and Kubernetes`}),`, `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and error budgets`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Building in isolation`}),`: a platform team that spends a year on a "v1" without users usually ships the wrong thing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Portal without platform`}),`: installing Backstage with an empty catalog and no self-service actions adds a website, not capability.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mandating adoption`}),` before the path is better than what teams already have.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Over-abstraction`}),`: hiding Kubernetes so completely that nobody can debug a failing pod.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Template rot`}),`: scaffolding that generates code once and is never updated. Prefer shared, versioned pipeline steps and libraries that can be upgraded centrally.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No ownership of cost`}),`: self-service without quotas and cost visibility leads to forgotten, expensive resources. See `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measuring activity`}),` (number of templates, portal page views) instead of outcomes (lead time, onboarding time, satisfaction).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spotify`}),` built `,t.jsx(n.strong,{children:`Backstage`}),` internally to tame hundreds of microservices and thousands of components, then open-sourced it in 2020 and donated it to the CNCF, where it is one of the most widely adopted projects in the platform space.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` popularised the `,t.jsx(n.strong,{children:`paved road`}),`: a supported set of libraries, tools and deployment paths (including Spinnaker) that teams are encouraged, but not forced, to use.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Red Hat Developer Hub`}),` and `,t.jsx(n.strong,{children:`Spotify Portal for Backstage`}),` are commercial products built on Backstage, a sign of how standard the portal pattern has become.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mercado Libre`}),`, `,t.jsx(n.strong,{children:`Zalando`}),` and many large banks have described internal platforms that let teams create production-ready services from templates in minutes, with compliance controls applied automatically.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform engineering went mainstream`}),`: Gartner predicted that by 2026, 80% of large software engineering organisations would have platform teams, and CNCF published a Platforms white paper and a Platform Engineering Maturity Model in 2023.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DORA research on platforms`}),`: the 2024 DORA report studied internal platforms directly and found they can raise developer productivity, while poorly designed ones can hurt throughput and stability. The lesson: user-centred design matters more than the tooling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI on the golden path`}),`: platforms increasingly offer AI coding assistants, model gateways and approved LLM access as platform capabilities, with the platform handling credentials, cost limits and data policies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Declarative platform APIs`}),`: Crossplane compositions, Kratix promises and workload specs such as Score push platforms toward "platform as an API", with the portal as just one client.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`DevOps`,tagline:`Culture and practices`,points:[`Breaks down walls between development and operations`,`You build it, you run it`,`Not a team or a product`,`Platform engineering is one way to make DevOps scale`]},{title:`SRE`,tagline:`Reliability as engineering`,points:[`Owns reliability of production services`,`SLOs, error budgets, toil reduction, incident response`,`Often a consumer and contributor to the platform`,`Focus is the running system, not developer workflow`]},{title:`Platform engineering`,tagline:`Product for developers`,points:[`Builds the internal developer platform`,`Self-service golden paths, catalog, templates`,`Measured by developer outcomes and adoption`,`Reduces cognitive load across many teams`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An internal developer platform is like a `,t.jsx(n.strong,{children:`well-run shared kitchen`}),` in a food hall. Each restaurant (product team) cooks its own menu, but nobody installs their own gas lines, fire suppression or health inspections. The kitchen operator (platform team) provides standard stations, pre-approved suppliers and a clear process for opening a new stall. A chef who needs a wood-fired oven can still ask for one, but the standard station is ready on day one and already passes inspection.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`What is platform engineering and how is it different from DevOps?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`DevOps`}),` is a culture and set of practices: development and operations collaborate, automate delivery and share responsibility for production. `,t.jsx(n.strong,{children:`Platform engineering`}),` is a concrete way to make that work at scale: a dedicated team builds an internal developer platform that gives product teams self-service access to infrastructure, CI/CD, observability and security, through golden paths.`]}),t.jsx(n.p,{children:`DevOps on its own can push too much operational knowledge onto every team. Platform engineering keeps "you build it, you run it" but makes the running part easier by providing well-designed, supported building blocks.`})]}),`
`,t.jsxs(c,{q:`What is a golden path, and how do you stop it becoming a golden cage?`,children:[t.jsx(n.p,{children:`A golden path is an opinionated, supported, end-to-end way to do a common task, such as creating a new HTTP service, with CI, scanning, deployment and observability included.`}),t.jsx(n.p,{children:`To avoid a cage:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Make the path `,t.jsx(n.strong,{children:`optional but clearly better`}),`, so adoption is pulled, not pushed.`]}),`
`,t.jsxs(n.li,{children:[`Provide `,t.jsx(n.strong,{children:`escape hatches`}),`: teams can replace components (a different database, custom pipeline steps) and take ownership of that part.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Listen to teams that leave the path`}),`; their reasons show where the path is missing capabilities.`]}),`
`,t.jsxs(n.li,{children:[`Keep the path `,t.jsx(n.strong,{children:`composable`}),` (shared pipeline steps, libraries, modules) rather than a single monolithic template.`]}),`
`]})]}),`
`,t.jsxs(c,{q:`What is Backstage and what are its main features?`,children:[t.jsx(n.p,{children:`Backstage is an open-source framework for building developer portals, created by Spotify and now a CNCF project. Core features:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Software Catalog`}),`: every component, API, resource, system and owner, described in `,t.jsx(n.code,{children:`catalog-info.yaml`}),` files stored in each repo.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Software Templates`}),` (scaffolder): forms that create repos, PRs and resources from golden-path templates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TechDocs`}),`: docs-as-code, rendered from Markdown in each repo.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plugins`}),`: a large ecosystem integrating CI, Kubernetes, cloud costs, incidents, security scanners and more.`]}),`
`]}),t.jsx(n.p,{children:`It is a framework, not a finished product. Teams must host it, write or configure plugins and keep it updated, which is why commercial distributions exist.`})]}),`
`,t.jsxs(c,{q:`How would you measure whether a platform is successful?`,children:[t.jsx(n.p,{children:`Combine delivery, experience and adoption metrics:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DORA`}),`: deployment frequency, lead time, change failure rate, recovery time. Compare teams before and after adoption.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Developer experience surveys`}),` (SPACE, DevEx): perceived cognitive load, satisfaction, feedback loop speed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform-specific`}),`: time to first production deploy for new hires, time to create a new service, percentage of services on golden paths, ops ticket volume.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Platform reliability`}),`: CI queue time, deploy success rate, portal uptime, all with SLOs.`]}),`
`]}),t.jsx(n.p,{children:`Avoid vanity metrics like number of templates, and do not turn DORA metrics into per-team targets.`})]}),`
`,t.jsxs(c,{q:`How would you design self-service database provisioning?`,children:[t.jsxs(n.p,{children:[`Expose an `,t.jsx(n.strong,{children:`abstract, declarative API`}),` rather than raw cloud access. For example, a `,t.jsx(n.code,{children:`PostgresDatabase`}),` resource with a few fields (size, version, backup policy) that a team commits to Git.`]}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A controller such as `,t.jsx(n.strong,{children:`Crossplane`}),` (or a Terraform module run by a pipeline) maps the request to the real cloud resources, applying encryption, networking, backups, monitoring and tagging standards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Credentials`}),` are generated and delivered as secrets, never handed to humans.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy`}),` (OPA or Kyverno) enforces quotas, allowed sizes and regions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and ownership`}),` tags come from the catalog, so every database has an owner.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Day-2 operations`}),`: upgrades, scaling and deletion follow the same declarative path, with deletion protection for production.`]}),`
`]})]}),`
`,t.jsx(c,{q:`What is the difference between an internal developer platform and a developer portal?`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`platform`}),` is the capability: APIs, automation, templates, pipelines, infrastructure abstractions and the team that runs them. The `,t.jsx(n.strong,{children:`portal`}),` is one interface to that capability, a website showing the catalog, docs and self-service actions. You can have a platform used only through Git and a CLI, and you can install a portal with nothing behind it. A useful platform usually offers several interfaces (portal, CLI, API, Git) over the same underlying capabilities.`]})}),`
`,t.jsx(c,{q:`When should a company not invest in a platform team?`,children:t.jsx(n.p,{children:`When it is small: one to a few teams can share conventions and use a managed PaaS or serverless without a dedicated platform. Also when there is no clear, repeated pain (each team's needs are genuinely different), or when leadership expects the platform team to simply take over operations tickets. A platform team makes sense when many teams repeat the same infrastructure work and the cost of that duplication, inconsistency and slow onboarding exceeds the cost of a few engineers building shared capabilities.`})}),`
`,t.jsxs(c,{q:`What does platform as a product mean in practice?`,children:[t.jsx(n.p,{children:`It means the platform team behaves like a product team whose customers are internal developers:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`User research`}),`: interviews, surveys, onboarding observation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Product management`}),`: a roadmap, prioritisation by impact, clear scope.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thinnest viable platform`}),`: start small, deliver value early, iterate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Docs, support and versioning`}),`: changes are announced, breaking changes deprecated with notice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Success metrics`}),` based on adoption and outcomes, and `,t.jsx(n.strong,{children:`SLOs`}),` for platform services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voluntary adoption`}),` as the main signal that the platform is better than alternatives.`]}),`
`]})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Platform engineering turns infrastructure and operations into `,t.jsx(n.strong,{children:`self-service golden paths`}),`, run as a `,t.jsx(n.strong,{children:`product`}),` for developers. In interviews, describe the layers (portal, catalog, templates, infra APIs, delivery, observability, policy), explain how a new service goes from template to production, stress `,t.jsx(n.strong,{children:`guardrails over gates`}),` and `,t.jsx(n.strong,{children:`escape hatches`}),`, and measure success with `,t.jsx(n.strong,{children:`DORA`}),`, developer experience and adoption rather than tool counts.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};