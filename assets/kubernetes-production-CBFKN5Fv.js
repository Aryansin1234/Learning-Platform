import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Running Kubernetes in Production`,summary:`Requests, limits and QoS, HPA, VPA, cluster autoscaling and KEDA, PodDisruptionBudgets, topology spread and multi-AZ, Helm vs Kustomize, multi-tenancy and network policies, zero-downtime cluster upgrades, cost, observability and a production-ready Deployment.`,level:`Advanced`,tags:[`Kubernetes`,`QoS`,`HPA`,`VPA`,`Cluster Autoscaler`,`Karpenter`,`KEDA`,`PodDisruptionBudget`,`topology spread`,`Helm`,`Kustomize`,`NetworkPolicy`,`multi-tenancy`,`cluster upgrades`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Getting a Deployment running on Kubernetes takes an afternoon. Keeping it `,t.jsx(n.strong,{children:`available, secure and affordable`}),` takes deliberate settings: honest `,t.jsx(n.strong,{children:`requests and limits`}),` (they decide scheduling, QoS and eviction), `,t.jsx(n.strong,{children:`autoscaling at two levels`}),` (pods with HPA, VPA or KEDA, and nodes with Cluster Autoscaler or Karpenter), `,t.jsx(n.strong,{children:`PodDisruptionBudgets`}),` and `,t.jsx(n.strong,{children:`topology spread`}),` across zones so maintenance and zone failures do not take the service down, `,t.jsx(n.strong,{children:`namespaces, RBAC, quotas and network policies`}),` for multi-tenancy, a repeatable way to `,t.jsx(n.strong,{children:`package`}),` config (Helm or Kustomize), and a `,t.jsx(n.strong,{children:`zero-downtime upgrade`}),` process for the cluster itself. The defaults are not production defaults.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Running Kubernetes in production`}),` means operating clusters so that workloads meet their SLOs through normal events: deploys, traffic spikes, node failures, zone outages, cluster upgrades and noisy neighbours, at an acceptable cost.`]}),`
`,t.jsxs(n.p,{children:[`Kubernetes fundamentals (architecture, Pods, Deployments, Services, probes, the basics of requests and autoscaling) are covered in `,t.jsx(n.a,{href:`#/architecture-ops/containers-kubernetes`,children:`Containers & Kubernetes`}),`. This page goes deeper on the production concerns interviewers and on-call engineers care about.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Most outages are self-inflicted`}),`: a node drain evicting every replica at once, a pod OOM-killed because limits were guessed, a rollout that removed old pods before new ones were ready.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disruptions are constant`}),`: autoscalers remove nodes, upgrades replace nodes, spot instances are reclaimed. Workloads must expect to be moved.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared clusters need isolation`}),`: without quotas and network policies, one team's bug can starve or reach another team's services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost scales with mistakes`}),`: inflated requests leave nodes mostly idle while the bill grows.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`resources-requests-limits-and-qos`,children:`Resources: requests, limits and QoS`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request`}),`: what the scheduler reserves on a node. A pod is placed only on a node with enough unreserved capacity. It is a guarantee under contention.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limit`}),`: a hard cap enforced at runtime. Exceeding the `,t.jsx(n.strong,{children:`memory`}),` limit gets the container `,t.jsx(n.strong,{children:`OOM-killed`}),`. Exceeding the `,t.jsx(n.strong,{children:`CPU`}),` limit gets it `,t.jsx(n.strong,{children:`throttled`}),` (it is not killed).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Requests and limits determine the pod's `,t.jsx(n.strong,{children:`Quality of Service class`}),`, which decides who is evicted first when a node runs low on memory:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`QoS class`}),t.jsx(n.th,{children:`Rule`}),t.jsx(n.th,{children:`Eviction priority`}),t.jsx(n.th,{children:`Use for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Guaranteed`}),t.jsx(n.td,{children:`Every container has requests equal to limits for both CPU and memory`}),t.jsx(n.td,{children:`Evicted last`}),t.jsx(n.td,{children:`Latency-critical services, databases`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Burstable`}),t.jsx(n.td,{children:`At least one request or limit set, but not Guaranteed`}),t.jsx(n.td,{children:`Middle, ranked by usage above request`}),t.jsx(n.td,{children:`Most stateless services`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`BestEffort`}),t.jsx(n.td,{children:`No requests or limits at all`}),t.jsx(n.td,{children:`Evicted first`}),t.jsx(n.td,{children:`Never in production, except truly disposable jobs`})]})]})]}),`
`,t.jsx(n.p,{children:`Practical guidance that most production teams converge on:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always set memory requests and limits`}),`, usually equal or close. Memory is not compressible; overcommitting it leads to OOM kills and evictions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always set CPU requests.`}),` They drive scheduling and the CPU share under contention.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Be careful with CPU limits.`}),` CFS throttling works in short periods, so a multi-threaded service can be throttled and see latency spikes even when average CPU use is low. Many teams omit CPU limits for latency-sensitive services, or set them well above requests, and enforce fairness with requests and quotas instead. Others keep them for predictability in multi-tenant clusters. Know the trade-off.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Size from data`}),`, not guesses: start from observed usage percentiles (VPA in recommendation mode is useful), then revisit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Language runtimes must respect limits`}),`: modern JVMs read container memory limits, but heap settings (for example `,t.jsx(n.code,{children:`MaxRAMPercentage`}),`) still need headroom for off-heap memory. Go services may benefit from setting `,t.jsx(n.code,{children:`GOMEMLIMIT`}),` and aligning `,t.jsx(n.code,{children:`GOMAXPROCS`}),` with the CPU allotment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use PriorityClasses`}),` so critical workloads preempt less important ones when capacity is short.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`autoscaling-at-two-levels`,children:`Autoscaling at two levels`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph Pods["Pod-level autoscaling"]
    HPA["HPA · replicas from CPU, memory, custom metrics"]
    KEDA["KEDA · replicas from queue lag, events, scale to zero"]
    VPA["VPA · right-size requests"]
  end
  subgraph Nodes["Node-level autoscaling"]
    CA["Cluster Autoscaler · node groups"]
    KAR["Karpenter · provisions fitting nodes"]
  end
  MS["metrics-server / Prometheus adapter"] --> HPA
  SRC["Kafka, SQS, Redis, cron, HTTP"] --> KEDA
  KEDA -->|"drives"| HPA
  HPA -->|"more pods"| PEND["Pending pods"]
  PEND --> CA
  PEND --> KAR
  CA -->|"add or remove nodes"| CL["Cluster capacity"]
  KAR -->|"add or consolidate nodes"| CL
`})}),`
`,t.jsx(n.h3,{id:`horizontal-pod-autoscaler-hpa`,children:`Horizontal Pod Autoscaler (HPA)`}),`
`,t.jsxs(n.p,{children:[`HPA adjusts replica count so a metric approaches a target: `,t.jsx(n.code,{children:`desired = ceil(current * currentMetric / targetMetric)`}),`. Metrics can be resource (CPU, memory relative to `,t.jsx(n.strong,{children:`requests`}),`), custom (requests per second from Prometheus via an adapter) or external.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`CPU utilisation is measured `,t.jsx(n.strong,{children:`against requests`}),`, so wrong requests make HPA wrong too.`]}),`
`,t.jsxs(n.li,{children:[`Use the `,t.jsx(n.code,{children:`behavior`}),` field to scale up fast and scale down slowly, avoiding flapping.`]}),`
`,t.jsxs(n.li,{children:[`HPA reacts to load; it does not anticipate it. For predictable peaks, schedule a higher `,t.jsx(n.code,{children:`minReplicas`}),` ahead of time.`]}),`
`,t.jsx(n.li,{children:`Memory is a poor HPA signal for most runtimes, since memory rarely drops when load does.`}),`
`]}),`
`,t.jsx(n.h3,{id:`vertical-pod-autoscaler-vpa`,children:`Vertical Pod Autoscaler (VPA)`}),`
`,t.jsxs(n.p,{children:[`VPA recommends or applies new requests based on observed usage. Modes range from recommendation only to automatically updating pods. Historically, applying a new size meant `,t.jsx(n.strong,{children:`recreating the pod`}),`; Kubernetes has been adding `,t.jsx(n.strong,{children:`in-place pod resize`}),` in recent releases, which reduces that disruption. Do not let VPA and HPA both act on the `,t.jsx(n.strong,{children:`same`}),` resource metric for the same workload; a common pattern is HPA on CPU or custom metrics and VPA in recommendation mode for sizing.`]}),`
`,t.jsx(n.h3,{id:`event-driven-autoscaling-with-keda`,children:`Event-driven autoscaling with KEDA`}),`
`,t.jsxs(n.p,{children:[`KEDA (a CNCF graduated project) scales workloads from external event sources: Kafka consumer lag, queue length in SQS or RabbitMQ, Redis lists, Prometheus queries, cron schedules and many more. It manages an HPA under the hood and adds `,t.jsx(n.strong,{children:`scale to zero`}),` and back. It is the usual choice for queue consumers, where CPU says little about backlog.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: order-consumer
spec:
  scaleTargetRef:
    name: order-consumer
  minReplicaCount: 0
  maxReplicaCount: 50
  triggers:
    - type: kafka
      metadata:
        bootstrapServers: kafka:9092
        consumerGroup: order-consumer
        topic: orders
        lagThreshold: "500"
`})}),`
`,t.jsxs(n.p,{children:[`Note that useful consumer parallelism is capped by the number of partitions (see `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka Deep Dive`}),`).`]}),`
`,t.jsx(n.h3,{id:`node-autoscaling`,children:`Node autoscaling`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cluster Autoscaler`}),` watches for pods that are `,t.jsx(n.strong,{children:`Pending`}),` because nothing fits, and grows a matching node group. It removes nodes whose pods can be moved elsewhere. It works with predefined node groups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Karpenter`}),` (originally from AWS, now also used on other clouds) provisions nodes directly, choosing instance types that fit the pending pods, and `,t.jsx(n.strong,{children:`consolidates`}),` by replacing underused nodes with cheaper ones. It handles mixed spot and on-demand capacity well.`]}),`
`,t.jsxs(n.li,{children:[`Both `,t.jsx(n.strong,{children:`respect PodDisruptionBudgets`}),` when removing nodes, which is one more reason to set them.`]}),`
`,t.jsxs(n.li,{children:[`Node scale-up takes minutes. For bursty traffic, keep headroom: slightly higher HPA targets, or low-priority `,t.jsx(n.strong,{children:`placeholder pods`}),` that are preempted to make room instantly.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`15 s`,label:`Default HPA sync period for evaluating metrics`},{value:`minutes`,label:`Typical time for a new node to join and become Ready`},{value:`3`,label:`Minimum replicas for a multi-AZ service that should survive a zone loss`},{value:`~14 months`,label:`Approximate support window for each Kubernetes minor release upstream`}]}),`
`,t.jsx(n.h2,{id:`surviving-disruptions`,children:`Surviving disruptions`}),`
`,t.jsx(n.h3,{id:`poddisruptionbudgets`,children:`PodDisruptionBudgets`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`PodDisruptionBudget (PDB)`}),` limits `,t.jsx(n.strong,{children:`voluntary`}),` disruptions: node drains, autoscaler scale-down, upgrades. The eviction API refuses to evict a pod if that would violate the budget, so a drain waits.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: checkout
spec:
  maxUnavailable: 1
  selector:
    matchLabels:
      app: checkout
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.code,{children:`maxUnavailable: 1`}),` (or a percentage) over `,t.jsx(n.code,{children:`minAvailable`}),` equal to the replica count, which blocks drains forever and stalls upgrades.`]}),`
`,t.jsxs(n.li,{children:[`PDBs do `,t.jsx(n.strong,{children:`not`}),` protect against involuntary disruptions (node crash, kernel panic, zone outage). Replicas and spreading do.`]}),`
`,t.jsx(n.li,{children:`A PDB with a single-replica Deployment either blocks all drains or protects nothing. Run at least two replicas.`}),`
`,t.jsxs(n.li,{children:[`Consider `,t.jsx(n.code,{children:`unhealthyPodEvictionPolicy: AlwaysAllow`}),` so already broken pods do not block a drain.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`topology-spread-and-anti-affinity`,children:`Topology spread and anti-affinity`}),`
`,t.jsxs(n.p,{children:[`Three replicas on the same node or zone is a single point of failure. Use `,t.jsx(n.strong,{children:`topology spread constraints`}),` to distribute replicas across zones and nodes:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`topologyKey: topology.kubernetes.io/zone`}),` spreads across availability zones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`topologyKey: kubernetes.io/hostname`}),` spreads across nodes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`maxSkew`}),` sets the allowed imbalance; `,t.jsx(n.code,{children:`whenUnsatisfiable: DoNotSchedule`}),` makes it a hard rule, `,t.jsx(n.code,{children:`ScheduleAnyway`}),` a preference.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Pod anti-affinity`}),` is the older tool ("do not put two of these on the same node"). It works but scales poorly in large clusters and is all-or-nothing; topology spread is generally preferred for even distribution. Node `,t.jsx(n.strong,{children:`affinity`}),`, `,t.jsx(n.strong,{children:`taints and tolerations`}),` steer pods to specific hardware (GPU nodes, spot pools) and keep others off it.`]}),`
`,t.jsx(n.h3,{id:`multi-az-design`,children:`Multi-AZ design`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Run node pools in `,t.jsx(n.strong,{children:`at least three zones`}),` so a zone loss removes a third of capacity, not half.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spread replicas`}),` across zones and size so the remaining zones can carry the load: if each zone runs a third of the pods, the others need headroom to absorb the lost third (or the autoscaler must be able to add it fast, which may fail during a regional capacity crunch).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateful workloads`}),`: block volumes are usually zonal, so a pod with a volume can only reschedule in its zone. Use replicated data stores across zones instead of relying on one volume. Use `,t.jsx(n.code,{children:`WaitForFirstConsumer`}),` volume binding so volumes are created in the zone where the pod lands.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-zone traffic costs money`}),` on most clouds. Topology-aware routing for Services can prefer same-zone endpoints when traffic is balanced across zones.`]}),`
`,t.jsxs(n.li,{children:[`For multi-region, run separate clusters per region with global traffic management; one cluster stretched across regions is fragile. See `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-Region`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`a-production-ready-deployment`,children:`A production-ready Deployment`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: checkout
  namespace: payments
  labels:
    app: checkout
spec:
  replicas: 3                      # HPA owns this after creation
  revisionHistoryLimit: 5
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 0            # never drop below desired capacity during rollout
  selector:
    matchLabels:
      app: checkout
  template:
    metadata:
      labels:
        app: checkout
    spec:
      serviceAccountName: checkout
      automountServiceAccountToken: false
      priorityClassName: business-critical
      terminationGracePeriodSeconds: 45
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: DoNotSchedule
          labelSelector:
            matchLabels:
              app: checkout
        - maxSkew: 1
          topologyKey: kubernetes.io/hostname
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels:
              app: checkout
      securityContext:
        runAsNonRoot: true
        seccompProfile:
          type: RuntimeDefault
      containers:
        - name: app
          image: registry.example.com/checkout@sha256:5d1e...   # pinned by digest
          ports:
            - name: http
              containerPort: 8080
          resources:
            requests:
              cpu: 500m
              memory: 512Mi
            limits:
              memory: 512Mi        # no CPU limit to avoid throttling, fairness via requests
          env:
            - name: GOMEMLIMIT
              value: "450MiB"
          envFrom:
            - secretRef:
                name: checkout-secrets
          startupProbe:
            httpGet: { path: /healthz, port: http }
            periodSeconds: 5
            failureThreshold: 30
          readinessProbe:
            httpGet: { path: /ready, port: http }
            periodSeconds: 5
          livenessProbe:
            httpGet: { path: /healthz, port: http }
            periodSeconds: 10
            failureThreshold: 3
          lifecycle:
            preStop:
              exec:
                command: ["sleep", "10"]   # let endpoints and load balancers deregister
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
`})}),`
`,t.jsx(n.p,{children:`Why each part is there:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`maxUnavailable: 0 with surge`}),`: rollouts add new pods before removing old ones, so capacity never drops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Digest-pinned image`}),`: the exact bytes that passed CI run in production (see `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Three probes with different jobs`}),`: startup protects slow boots, readiness gates traffic, liveness restarts only truly stuck processes. Liveness must not check dependencies, or a database blip restarts the whole fleet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`preStop sleep plus grace period`}),`: endpoint removal propagates asynchronously, so the pod keeps serving briefly while load balancers stop sending to it, then drains in-flight requests on SIGTERM. See `,t.jsx(n.a,{href:`#/delivery/graceful-shutdown`,children:`Graceful Shutdown`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spread across zones and nodes`}),`, a `,t.jsx(n.strong,{children:`PDB`}),` (above), and a `,t.jsx(n.strong,{children:`PriorityClass`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security context`}),`: non-root, read-only filesystem, no capabilities, default seccomp, no auto-mounted token unless needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HPA owns replicas`}),`: pair the Deployment with an HPA (minReplicas 3, scale up fast, scale down after a stabilization window); when HPA manages a Deployment, avoid re-applying a fixed `,t.jsx(n.code,{children:`replicas`}),` from GitOps on every sync; many teams omit the field after creation.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`packaging-helm-vs-kustomize`,children:`Packaging: Helm vs Kustomize`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Helm`}),t.jsx(n.th,{children:`Kustomize`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Templates plus values, packaged as charts`}),t.jsx(n.td,{children:`Plain YAML base plus overlays and patches`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Logic`}),t.jsx(n.td,{children:`Go templating, conditionals, loops`}),t.jsx(n.td,{children:`No templating, declarative patches`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Distribution`}),t.jsx(n.td,{children:`Chart repositories and OCI registries, versioned releases`}),t.jsx(n.td,{children:`Directories in Git`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lifecycle`}),t.jsx(n.td,{children:`Install, upgrade, rollback, hooks`}),t.jsx(n.td,{children:`None itself; relies on kubectl or GitOps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strength`}),t.jsx(n.td,{children:`Reusable third-party software, many configurable options`}),t.jsx(n.td,{children:`Readable environment differences for your own apps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Weakness`}),t.jsx(n.td,{children:`Templates get hard to read, YAML-in-strings errors`}),t.jsx(n.td,{children:`Repetitive for highly parameterised apps`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Common practice: install `,t.jsx(n.strong,{children:`third-party`}),` components (ingress controllers, cert-manager, Prometheus) from `,t.jsx(n.strong,{children:`Helm charts`}),`, and manage `,t.jsx(n.strong,{children:`your own services`}),` with Kustomize overlays (base, staging, production) or a small internal Helm chart. GitOps tools such as Argo CD and Flux render either and apply the result (see `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`). Whatever you choose, `,t.jsx(n.strong,{children:`render and diff`}),` in CI so reviewers see the actual manifests that will change.`]}),`
`,t.jsx(n.h2,{id:`namespaces-and-multi-tenancy`,children:`Namespaces and multi-tenancy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph Cluster["Shared cluster"]
    subgraph NSA["namespace: payments"]
      QA1["ResourceQuota + LimitRange"]
      RA["RBAC: payments-team"]
      PA["Pods"]
    end
    subgraph NSB["namespace: search"]
      QB["ResourceQuota + LimitRange"]
      RB["RBAC: search-team"]
      PB["Pods"]
    end
    NP["NetworkPolicies · default deny"]
    ADM["Admission policy · Pod Security, Kyverno or Gatekeeper"]
  end
  NP --- NSA
  NP --- NSB
  ADM --- NSA
  ADM --- NSB
`})}),`
`,t.jsx(n.p,{children:`Namespaces are the unit of soft multi-tenancy. On their own they isolate nothing; you add controls per namespace:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RBAC`}),`: teams get roles scoped to their namespaces; cluster-wide permissions are rare and audited.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ResourceQuota`}),`: caps total CPU, memory, pods, load balancers and storage per namespace, so one team cannot consume the cluster.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LimitRange`}),`: default and maximum requests and limits per container, so pods without resources do not slip in as BestEffort.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pod Security Admission`}),`: enforce the `,t.jsx(n.code,{children:`restricted`}),` or `,t.jsx(n.code,{children:`baseline`}),` standard per namespace (no privileged containers, no host networking).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy engines`}),` such as Kyverno or OPA Gatekeeper enforce organisation rules: required labels, image registries allow-list, digest pinning, mandatory probes and PDBs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Node isolation`}),` for sensitive tenants with taints, tolerations and dedicated node pools.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Namespaces share the kernel, control plane and CRDs. For `,t.jsx(n.strong,{children:`hostile`}),` tenants (customer code, different security domains) use `,t.jsx(n.strong,{children:`separate clusters`}),`, or stronger isolation such as sandboxed runtimes (gVisor, Kata Containers) or virtual control planes (for example vcluster). Many organisations choose a middle path: a few clusters per environment and business area, many namespaces inside. See `,t.jsx(n.a,{href:`#/architecture-ops/platform-engineering`,children:`Platform Engineering`}),`.`]}),`
`,t.jsx(n.h2,{id:`network-policies`,children:`Network policies`}),`
`,t.jsxs(n.p,{children:[`By default every pod can talk to every pod in the cluster. A `,t.jsx(n.strong,{children:`NetworkPolicy`}),` selects pods and allows specific ingress and egress; once a pod is selected by any policy for a direction, everything not allowed is denied. Policies are enforced by the CNI plugin (for example Calico or Cilium), so check that yours supports them.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# 1. Default deny for the namespace
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny
  namespace: payments
spec:
  podSelector: {}
  policyTypes: ["Ingress", "Egress"]
---
# 2. Allow checkout to receive from the gateway and reach its DB and DNS
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: checkout
  namespace: payments
spec:
  podSelector:
    matchLabels: { app: checkout }
  policyTypes: ["Ingress", "Egress"]
  ingress:
    - from:
        - namespaceSelector:
            matchLabels: { kubernetes.io/metadata.name: gateway }
      ports: [{ port: 8080 }]
  egress:
    - to:
        - podSelector:
            matchLabels: { app: payments-db }
      ports: [{ port: 5432 }]
    - to:
        - namespaceSelector:
            matchLabels: { kubernetes.io/metadata.name: kube-system }
          podSelector:
            matchLabels: { k8s-app: kube-dns }
      ports: [{ port: 53, protocol: UDP }, { port: 53, protocol: TCP }]
`})}),`
`,t.jsxs(n.p,{children:[`Forgetting the `,t.jsx(n.strong,{children:`DNS egress rule`}),` is the classic mistake after enabling default deny. NetworkPolicy works at layers 3 and 4; for identity-based authorisation and mTLS between services, add a service mesh or Cilium's layer 7 policies (see `,t.jsx(n.a,{href:`#/architecture-ops/service-mesh`,children:`Service Mesh`}),` and `,t.jsx(n.a,{href:`#/security/zero-trust`,children:`Zero Trust`}),`).`]}),`
`,t.jsx(n.h2,{id:`zero-downtime-cluster-upgrades`,children:`Zero-downtime cluster upgrades`}),`
`,t.jsxs(n.p,{children:[`Kubernetes releases several minor versions a year and each is supported upstream for a limited time, so upgrades are routine, not rare. The order matters: `,t.jsx(n.strong,{children:`control plane first, then nodes`}),`, one minor version at a time, because kubelets may lag the API server by a limited number of minor versions but never be newer.`]}),`
`,t.jsx(n.p,{children:`Before an upgrade:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Check deprecated and removed APIs`}),` in your manifests and charts (tools such as Pluto or kubent scan for them), and read the release notes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upgrade add-ons`}),` (CNI, CSI drivers, ingress controllers, autoscalers) to versions compatible with the target.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rehearse on a staging cluster`}),` with the same add-ons.`]}),`
`,t.jsxs(n.li,{children:[`Make sure every workload has `,t.jsx(n.strong,{children:`multiple replicas, PDBs, readiness probes and graceful shutdown`}),`, because node upgrades are a fleet-wide drain.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Node upgrade strategies:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Surge upgrade in place`}),`: the managed node group adds a new node at the new version, cordons and drains an old one, and repeats. Control speed with max surge and max unavailable settings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blue-green node pools`}),`: create a new node pool at the new version, cordon the old pool, drain it gradually, and delete it once empty. Easy rollback (uncordon the old pool) at the cost of temporary double capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Blue-green clusters`}),`: build an entirely new cluster and shift traffic at the load balancer or DNS. Most expensive but safest for big jumps, and also a test of your disaster recovery.`]}),`
`]}),`
`,t.jsx(l,{title:`Upgrading a node pool with zero downtime`,height:420,nodes:[{id:`op`,label:`Platform engineer`,sub:`upgrade runbook`,x:10,y:14,kind:`user`},{id:`cp`,label:`Control plane`,sub:`upgraded first`,x:45,y:14,kind:`service`},{id:`old`,label:`Old node pool`,sub:`previous version`,x:20,y:60,kind:`worker`},{id:`new`,label:`New node pool`,sub:`target version`,x:72,y:60,kind:`worker`},{id:`pdb`,label:`PDB checkout`,sub:`maxUnavailable 1`,x:45,y:92,kind:`db`},{id:`lb`,label:`Load balancer`,sub:`ready endpoints only`,x:88,y:20,kind:`lb`}],steps:[{from:`op`,to:`cp`,label:`upgrade control plane one minor`,detail:`Deprecated APIs were removed from manifests beforehand. Existing kubelets keep working because they are within the supported version skew.`},{from:`op`,to:`new`,label:`create new pool at target version`,detail:`Same labels and taints as the old pool, spread across three zones. Capacity is added before any pod moves.`},{from:`op`,to:`old`,label:`cordon all old nodes`,tone:`warn`,detail:`Cordoning stops new pods landing on old nodes, but running pods are untouched.`},{from:`old`,to:`pdb`,label:`drain node 1: evict checkout pod`,detail:`The eviction API checks the PDB. Two of three checkout pods remain ready, so one eviction is allowed.`},{from:`old`,to:`pdb`,label:`second eviction refused`,tone:`bad`,detail:`Another checkout pod is on node 1 too. The PDB would be violated, so the drain waits instead of dropping capacity.`},{from:`new`,to:`lb`,label:`replacement pod ready`,tone:`ok`,detail:`The new pod passes readiness on the new pool and is added to endpoints. The PDB budget frees up and the drain continues.`},{from:`old`,to:`old`,label:`preStop, SIGTERM, drain requests`,detail:`Evicted pods stop receiving traffic, finish in-flight requests within the grace period and exit cleanly.`},{from:`op`,to:`old`,label:`delete empty old pool`,tone:`ok`,detail:`After all nodes drain and error rates stayed flat, the old pool is deleted. Rollback until now was uncordoning it.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant D as kubectl drain
  participant API as API server
  participant P as Pod
  participant EP as Endpoints controller
  participant LB as Load balancer
  D->>API: cordon node
  D->>API: evict pod, PDB allows
  API->>P: set deletionTimestamp
  API->>EP: pod terminating, remove endpoint
  EP->>LB: update targets
  P->>P: preStop sleep 10s
  P->>P: SIGTERM, finish in-flight requests
  P-->>API: exit 0
  API->>API: ReplicaSet creates replacement elsewhere
`})}),`
`,t.jsx(n.h2,{id:`cost`,children:`Cost`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Requests drive cost`}),`: nodes are sized for the sum of requests, not actual usage. Inflated requests are the biggest source of waste. Track the gap between requested and used per namespace.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Right-size`}),` with VPA recommendations or tools that analyse usage, and review regularly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bin packing and consolidation`}),`: Karpenter consolidation or Cluster Autoscaler scale-down removes underused nodes; PDBs that are too strict block it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spot or preemptible nodes`}),` for stateless, fault-tolerant workloads, with diverse instance types and graceful handling of termination notices.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale to zero`}),` non-production environments and event-driven consumers (KEDA) when idle.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch hidden costs`}),`: cross-zone data transfer, load balancers per Service, persistent volumes left behind, oversized logs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Showback`}),`: allocate cost per namespace or team with tools such as OpenCost or Kubecost, so owners see what they spend. See `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps & Cost`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`observability`,children:`Observability`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cluster metrics`}),`: kube-state-metrics (desired vs actual state, pending pods, restarts) plus node exporter and cAdvisor metrics, scraped by Prometheus or a managed equivalent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Golden signals per service`}),`: latency, traffic, errors, saturation, tied to SLOs (see `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs & Error Budgets`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alerts that matter`}),`: pods restarting or OOM-killed, CPU throttling ratio, Pending pods, HPA at max replicas, PDBs with zero allowed disruptions for a long time, certificate expiry, node NotReady.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logs`}),`: collected by a node agent (Fluent Bit, Vector or the OpenTelemetry Collector) and shipped with Kubernetes metadata.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Traces`}),`: OpenTelemetry instrumentation with resource attributes for namespace, pod and deployment version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Events and audit logs`}),`: Kubernetes events expire quickly, so export them; API audit logs show who changed what. See `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/observability-pipelines`,children:`Observability Pipelines`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed Kubernetes`}),` services (Amazon EKS, Google GKE, Azure AKS) run the control plane for you and offer node pool surge upgrades, but node configuration, add-ons, workloads and upgrade timing remain your job.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Karpenter`}),` was open-sourced by AWS and is widely used for fast, cost-aware node provisioning and consolidation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KEDA`}),` began as a collaboration between Microsoft and Red Hat and is now a CNCF graduated project used for queue-driven scaling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy engines`}),` such as Kyverno and OPA Gatekeeper are commonly used to enforce production standards like required probes, resource requests and approved registries.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Self-healing, rolling updates and autoscaling built into the platform`,`Declarative config enables GitOps, review and reproducible environments`,`PDBs and topology spread make maintenance and zone failures non-events`,`Good bin packing and spot usage can cut compute cost significantly`,`One platform for services, jobs, consumers and GPU workloads`],cons:[`Many settings are unsafe by default and must be added deliberately`,`Frequent upgrades and add-on compatibility are ongoing work`,`Namespaces give only soft isolation, hard multi-tenancy needs more`,`Misconfigured requests and limits cause OOM kills, throttling or waste`,`Large surface area: networking, storage, security and observability each need expertise`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when you run many services, need consistent deploys and autoscaling across teams, want portability, or need long-running processes, GPUs and custom networking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` with a platform team, or with a managed service and a paved-road template.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` for a handful of simple services or a small team without platform capacity; serverless or managed containers may be cheaper in total effort (see `,t.jsx(n.a,{href:`#/delivery/edge-serverless-deployment`,children:`Deploying to Edge & Serverless Platforms`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` stretching one cluster across regions; use one cluster per region.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Set requests for everything`}),`, memory limits always, CPU limits deliberately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At least three replicas across three zones`}),` for anything user-facing, with a PDB of `,t.jsx(n.code,{children:`maxUnavailable: 1`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rollouts with surge and maxUnavailable 0`}),`, readiness gates, graceful shutdown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Default-deny network policies`}),` and Pod Security `,t.jsx(n.code,{children:`restricted`}),` where possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Render and diff manifests in CI`}),`; deploy through GitOps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upgrade regularly`}),`, one minor version at a time, rehearsed in staging.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No requests`}),`, so pods are BestEffort and evicted first under pressure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tight CPU limits`}),` causing throttling and tail latency spikes while average CPU looks fine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PDB equal to replica count`}),`, blocking every drain and stalling upgrades.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Liveness probes that call the database`}),`, causing cascading restarts during a database blip.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No preStop delay`}),`, so pods exit before load balancers stop sending traffic, producing 502s during every rollout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Default deny without DNS egress`}),`, breaking every service at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skipping upgrades`}),` until a version is out of support, then facing several jumps at once.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-place pod resource resize`}),` has been maturing in recent Kubernetes releases, making vertical scaling less disruptive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateway API`}),` is the successor to Ingress for traffic routing, with role-oriented resources and built-in support for weighted traffic splitting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sidecar containers`}),` are now a native concept (init containers with a restart policy), fixing long-standing ordering problems for proxies and log agents at startup and shutdown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic Resource Allocation (DRA)`}),` improves how GPUs and other accelerators are requested and shared, important for AI workloads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Karpenter-style provisioning`}),` and `,t.jsx(n.strong,{children:`automatic modes`}),` in managed services take more of node management off teams' hands.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Helm`,tagline:`Templates plus values`,points:[`Best for third-party software`,`Install, upgrade and rollback lifecycle`,`Powerful but templates get complex`,`Distributed as versioned charts`]},{title:`Kustomize`,tagline:`Base plus overlays`,points:[`Plain YAML, no templating`,`Clear diffs between environments`,`Built into kubectl`,`Repetitive for many parameters`]},{title:`HPA vs VPA vs KEDA`,tagline:`Three pod autoscalers`,points:[`HPA: more replicas from metrics`,`VPA: right-size requests per pod`,`KEDA: event-driven, scale to zero`,`Node autoscaler adds capacity for all three`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A production cluster is like `,t.jsx(n.strong,{children:`running an airport`}),`. Requests are reserved gates: the scheduler will not send a plane to a gate that is already booked. Limits are the weight limit on the runway: exceed memory and you are towed off (OOM kill). Autoscaling is opening more gates (HPA) and building more terminal space (node autoscaler). A PodDisruptionBudget is the rule that only one gate per airline closes for maintenance at a time. Topology spread is making sure an airline's flights use several terminals, so one terminal fire does not ground them all. Network policies are security checkpoints between terminals, and upgrades are renovating terminals one at a time while flights keep running.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Explain requests, limits and QoS classes, and how they affect scheduling and eviction.`,children:t.jsxs(n.p,{children:[`Requests are reservations used by the scheduler: a pod only lands on a node with enough unreserved capacity. Limits are runtime caps: exceeding memory gets the container OOM-killed, exceeding CPU gets it throttled. QoS is derived from them: `,t.jsx(n.strong,{children:`Guaranteed`}),` (requests equal limits for CPU and memory in all containers), `,t.jsx(n.strong,{children:`Burstable`}),` (some set), `,t.jsx(n.strong,{children:`BestEffort`}),` (none). Under node memory pressure the kubelet evicts BestEffort first, then Burstable pods using the most above their requests, and Guaranteed last. HPA CPU utilisation is also measured relative to requests, so bad requests break autoscaling too.`]})}),`
`,t.jsx(c,{q:`Why might you not set CPU limits on a latency-sensitive service?`,children:t.jsxs(n.p,{children:[`CPU limits are enforced by CFS quota over short periods (100 ms by default). A multi-threaded process can use its whole quota early in a period and then be throttled for the rest, adding latency spikes even when average utilisation is low. Without a limit the container can use idle CPU on the node, while its `,t.jsx(n.strong,{children:`request`}),` still guarantees its share under contention. The trade-off is less predictability and potential noisy-neighbour effects, so teams that drop CPU limits still set accurate requests, use quotas per namespace, and monitor throttling and node saturation. Memory limits should still be set.`]})}),`
`,t.jsx(c,{q:`How do HPA, VPA, KEDA and the cluster autoscaler work together?`,children:t.jsx(n.p,{children:`HPA changes replica counts from metrics such as CPU relative to requests or requests per second. KEDA feeds external event metrics (queue lag, stream lag, cron) into an HPA and adds scale to zero. VPA adjusts the requests of each pod, usually in recommendation mode alongside HPA, and should not act on the same metric HPA uses. When new pods cannot fit, they go Pending, and the node autoscaler (Cluster Autoscaler or Karpenter) adds nodes; when nodes are underused it drains and removes them, respecting PDBs. Pod scaling is seconds, node scaling is minutes, so keep headroom for bursts.`})}),`
`,t.jsx(c,{q:`What is a PodDisruptionBudget and what does it not protect against?`,children:t.jsxs(n.p,{children:[`A PDB limits how many pods of a set can be down due to `,t.jsx(n.strong,{children:`voluntary`}),` disruptions at once: drains, autoscaler scale-down, upgrades. Evictions that would violate it are refused and retried, so maintenance proceeds slowly instead of taking the service down. It does not protect against `,t.jsx(n.strong,{children:`involuntary`}),` disruptions such as node crashes, hardware failure or zone outages, and it does not stop direct pod deletes or a Deployment rollout. Those are handled by replica count, topology spread and rollout settings. A PDB that allows zero disruptions blocks upgrades indefinitely.`]})}),`
`,t.jsx(c,{q:`How would you make a service survive the loss of an availability zone?`,children:t.jsx(n.p,{children:`Node pools in at least three zones, at least three replicas with a topology spread constraint on the zone key so replicas are balanced, and enough capacity in the remaining zones to absorb a third of the load (either headroom or an autoscaler that can get nodes during a zonal event, which is not guaranteed). Dependencies must also be multi-AZ: databases with replicas in other zones, zonal volumes avoided for critical state. Load balancers must health check and stop routing to the failed zone. Test it by cordoning and draining a whole zone in a game day.`})}),`
`,t.jsx(c,{q:`Walk through upgrading a production cluster with zero downtime.`,children:t.jsxs(n.p,{children:[`Read release notes and scan for removed APIs, fix manifests and charts. Upgrade add-ons to compatible versions. Rehearse in staging. Upgrade the control plane one minor version. Then nodes, either with surge upgrades in the existing pool or a `,t.jsx(n.strong,{children:`blue-green node pool`}),`: create the new pool, cordon old nodes, drain them gradually. Drains respect PDBs; pods with readiness probes, preStop hooks and graceful shutdown hand traffic over cleanly; spread constraints keep replicas across zones. Monitor SLOs throughout, keep the old pool for rollback until done, then delete it. Repeat per minor version.`]})}),`
`,t.jsx(c,{q:`Helm or Kustomize: which would you choose and why?`,children:t.jsxs(n.p,{children:[`For `,t.jsx(n.strong,{children:`third-party`}),` components, Helm, because vendors publish charts with tested options and upgrade paths. For `,t.jsx(n.strong,{children:`your own`}),` services, Kustomize overlays are often clearer: a plain base plus small patches per environment, no templating language, easy diffs. Helm suits your own services when many teams consume a shared chart with many parameters, such as a platform's standard service chart. In both cases render manifests in CI, validate them with schema checks and policies, show the diff in the PR, and deploy through GitOps.`]})}),`
`,t.jsx(c,{q:`How do you implement multi-tenancy in a shared cluster?`,children:t.jsx(n.p,{children:`Namespace per team or tenant, with RBAC scoped to it, ResourceQuotas and LimitRanges for fair capacity, Pod Security Admission at baseline or restricted, default-deny NetworkPolicies with explicit allows, and an admission policy engine for organisation rules (registries, labels, probes). Dedicated node pools with taints for sensitive or noisy tenants. Cost showback per namespace. For untrusted or hostile tenants, namespaces are not enough because the kernel and control plane are shared; use separate clusters, sandboxed runtimes or virtual clusters.`})}),`
`,t.jsx(c,{q:`Your pods return 502s for a few seconds during every rollout. What is wrong?`,children:t.jsxs(n.p,{children:[`Usually termination ordering. When a pod is deleted, removing it from endpoints and load balancer targets happens asynchronously, while the container gets SIGTERM at roughly the same time. If the app exits immediately, traffic still routed to it fails. Fix: a `,t.jsx(n.strong,{children:`preStop`}),` sleep of a few seconds so deregistration propagates, then handle SIGTERM by stopping new connections and draining in-flight requests, with `,t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),` longer than the total. Also check readiness probes so new pods only receive traffic when actually ready, `,t.jsx(n.code,{children:`maxUnavailable: 0`}),` with surge, and connection keep-alive behaviour at the load balancer.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Production Kubernetes is about `,t.jsx(n.strong,{children:`honest resources`}),` (requests always, memory limits always, CPU limits deliberately), `,t.jsx(n.strong,{children:`two-level autoscaling`}),` (HPA, VPA or KEDA for pods, Cluster Autoscaler or Karpenter for nodes), `,t.jsx(n.strong,{children:`disruption tolerance`}),` (PDBs with room to drain, topology spread across three zones, surge rollouts, graceful shutdown), `,t.jsx(n.strong,{children:`isolation`}),` (namespaces with RBAC, quotas, Pod Security and default-deny network policies), `,t.jsx(n.strong,{children:`reviewed packaging`}),` (Helm or Kustomize rendered and diffed in CI), and `,t.jsx(n.strong,{children:`routine upgrades`}),` done control plane first, nodes by surge or blue-green pools. Watch requested vs used for cost and alert on throttling, OOMs, Pending pods and stuck PDBs.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};