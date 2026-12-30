import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Containers & Kubernetes`,summary:`Package an app with everything it needs into a container image, then let Kubernetes schedule, heal, scale and connect those containers across a cluster.`,level:`Core`,tags:[`Docker`,`containers`,`Kubernetes`,`pods`,`Deployment`,`Service`,`Gateway API`,`HPA`,`Karpenter`,`probes`],order:5};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`container`}),` is a normal Linux process isolated with `,t.jsx(n.strong,{children:`namespaces`}),` and limited with `,t.jsx(n.strong,{children:`cgroups`}),`, started from an `,t.jsx(n.strong,{children:`image`}),` that bundles the app and its dependencies. `,t.jsx(n.strong,{children:`Kubernetes`}),` runs many containers across many machines: you declare the desired state in YAML, and controllers keep working until reality matches it, restarting, rescheduling and scaling as needed.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Container`}),`: an isolated process (or group of processes) that shares the host kernel but has its own view of the filesystem, network, process IDs and users. It starts in milliseconds to seconds because there is no guest OS to boot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Container image`}),`: a read-only, layered filesystem plus metadata (entrypoint, env, ports), described by the `,t.jsx(n.strong,{children:`OCI`}),` image spec and stored in a registry (Docker Hub, ECR, GCR/Artifact Registry, GHCR).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes (K8s)`}),`: an open-source `,t.jsx(n.strong,{children:`container orchestrator`}),`. It decides which machine runs each container, restarts failed ones, gives them stable network names, rolls out new versions and scales them.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`containers-vs-virtual-machines`,children:`Containers vs virtual machines`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% VMs virtualise hardware; containers share one kernel
flowchart TB
  subgraph VM [Virtual machines]
    direction TB
    A1[App A] --> G1[Guest OS] --> H1[Hypervisor]
    A2[App B] --> G2[Guest OS] --> H1
    H1 --> HW1[Physical server]
  end
  subgraph CT [Containers]
    direction TB
    C1[App A + libs] --> RT[Container runtime]
    C2[App B + libs] --> RT
    RT --> K["Host OS kernel (namespaces, cgroups)"]
    K --> HW2[Physical server]
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Virtual machine`}),t.jsx(n.th,{children:`Container`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Isolation`}),t.jsx(n.td,{children:`Hardware level, own kernel`}),t.jsx(n.td,{children:`Process level, shared kernel`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Start time`}),t.jsx(n.td,{children:`Tens of seconds to minutes`}),t.jsx(n.td,{children:`Milliseconds to seconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Size`}),t.jsx(n.td,{children:`Gigabytes (full OS)`}),t.jsx(n.td,{children:`Megabytes (app and libraries)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Density`}),t.jsx(n.td,{children:`Tens per host`}),t.jsx(n.td,{children:`Hundreds per host`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Security boundary`}),t.jsx(n.td,{children:`Strong`}),t.jsx(n.td,{children:`Weaker; harden with seccomp, AppArmor, rootless, or sandboxes like gVisor and Kata`})]})]})]}),`
`,t.jsx(n.h3,{id:`the-linux-building-blocks`,children:`The Linux building blocks`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Namespaces`}),` give the process its own view: `,t.jsx(n.code,{children:`pid`}),` (own process tree, the app is PID 1), `,t.jsx(n.code,{children:`net`}),` (own interfaces and IP), `,t.jsx(n.code,{children:`mnt`}),` (own filesystem mounts), `,t.jsx(n.code,{children:`uts`}),` (hostname), `,t.jsx(n.code,{children:`ipc`}),`, `,t.jsx(n.code,{children:`user`}),` (map root inside to an unprivileged user outside) and `,t.jsx(n.code,{children:`cgroup`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`cgroups`}),` (control groups, v2 on modern distros) cap and account for `,t.jsx(n.strong,{children:`CPU, memory, I/O and PIDs`}),`. When a container exceeds its memory limit, the kernel OOM-kills it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Union filesystem`}),` (overlayfs): image layers are stacked read-only, with a thin writable layer on top for the running container. Ten containers from one image share the same layers on disk.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`images-and-layers`,children:`Images and layers`}),`
`,t.jsx(n.p,{children:`Each instruction in a Dockerfile that changes the filesystem creates a layer. Layers are cached and content-addressed by SHA-256 digest, so put rarely changing steps first.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-dockerfile`,children:`# Build stage: has the full toolchain
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci                      # cached until the lockfile changes
COPY . .
RUN npm run build && npm prune --omit=dev

# Runtime stage: only what is needed to run
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node                       # do not run as root
EXPOSE 8080
CMD ["node", "dist/server.js"]
`})}),`
`,t.jsx(n.p,{children:`Multi-stage builds keep compilers and dev dependencies out of the final image, which makes it smaller and gives attackers less to work with. Pin base images by digest in production and scan them (Trivy, Grype) in CI.`}),`
`,t.jsx(n.h2,{id:`kubernetes-architecture`,children:`Kubernetes architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Control plane stores and reconciles desired state; nodes run the pods
flowchart LR
  U(["kubectl, CI, Argo CD"]) --> API
  subgraph CP [Control plane]
    API[kube-apiserver] <--> ETCD[(etcd)]
    SCH[kube-scheduler] --> API
    CM[kube-controller-manager] --> API
    CCM[cloud-controller-manager] --> API
  end
  subgraph N1 [Worker node]
    KL[kubelet] --> CRI["containerd (CRI)"]
    CRI --> P1[Pod] & P2[Pod]
    KP["kube-proxy or eBPF (Cilium)"]
  end
  KL --> API
  KP --> API
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Component`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Job`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`kube-apiserver`})}),t.jsx(n.td,{children:`Control plane`}),t.jsx(n.td,{children:`The only component that talks to etcd. Authenticates, authorises (RBAC), runs admission, validates and stores objects. Everything else watches it.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`etcd`})}),t.jsx(n.td,{children:`Control plane`}),t.jsx(n.td,{children:`Consistent key-value store (Raft) holding all cluster state. Back it up.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`kube-scheduler`})}),t.jsx(n.td,{children:`Control plane`}),t.jsx(n.td,{children:`Picks a node for each unscheduled pod: filter nodes that fit (resources, taints, affinity), score them, then bind.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`kube-controller-manager`})}),t.jsx(n.td,{children:`Control plane`}),t.jsx(n.td,{children:`Runs control loops: Deployment, ReplicaSet, Node, Job, EndpointSlice and more. Each compares desired vs actual state and acts.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`cloud-controller-manager`})}),t.jsx(n.td,{children:`Control plane`}),t.jsx(n.td,{children:`Talks to the cloud: creates load balancers for Services, manages node lifecycle and routes.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`kubelet`})}),t.jsx(n.td,{children:`Every node`}),t.jsx(n.td,{children:`Watches pods bound to its node, asks the container runtime to start them, runs probes, reports status.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Container runtime`})}),t.jsx(n.td,{children:`Every node`}),t.jsx(n.td,{children:`containerd or CRI-O, via the Container Runtime Interface. Docker Engine support (dockershim) was removed in 1.24.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`kube-proxy / CNI`})}),t.jsx(n.td,{children:`Every node`}),t.jsx(n.td,{children:`CNI plugin (Calico, Cilium, AWS VPC CNI) gives each pod an IP. kube-proxy programs iptables or IPVS so Service IPs reach pods; Cilium can replace it with eBPF.`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The key idea is `,t.jsx(n.strong,{children:`reconciliation`}),`: nothing calls the scheduler or kubelet directly. Each component watches the API server and moves the world one step closer to what is stored there.`]}),`
`,t.jsx(n.h2,{id:`core-objects`,children:`Core objects`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pod`}),`: the smallest deployable unit. One or more containers that share a network namespace (same IP, talk over localhost) and volumes. Pods are disposable; they get new IPs when recreated.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ReplicaSet`}),`: keeps N identical pods running.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deployment`}),`: manages ReplicaSets to do rolling updates and rollbacks. Use it for stateless apps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`StatefulSet`}),`: stable pod names (`,t.jsx(n.code,{children:`db-0`}),`, `,t.jsx(n.code,{children:`db-1`}),`), ordered start, and a persistent volume per pod. For databases and brokers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DaemonSet`}),`: one pod per node (log shippers, CNI agents, node exporters).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Job / CronJob`}),`: run to completion, once or on a schedule.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Service`}),`: a stable virtual IP and DNS name (`,t.jsx(n.code,{children:`orders.shop.svc.cluster.local`}),`) in front of a changing set of pods selected by labels. Types: `,t.jsx(n.code,{children:`ClusterIP`}),` (internal), `,t.jsx(n.code,{children:`NodePort`}),`, `,t.jsx(n.code,{children:`LoadBalancer`}),` (cloud LB), `,t.jsx(n.code,{children:`Headless`}),` (DNS returns pod IPs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingress / Gateway API`}),`: L7 HTTP routing from outside the cluster. `,t.jsx(n.strong,{children:`Gateway API`}),` (`,t.jsx(n.code,{children:`Gateway`}),`, `,t.jsx(n.code,{children:`HTTPRoute`}),`, `,t.jsx(n.code,{children:`GRPCRoute`}),`) is the successor to Ingress, with role separation between platform and app teams and built-in traffic splitting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ConfigMap / Secret`}),`: configuration injected as env vars or files. Secrets are only base64-encoded by default; enable encryption at rest for etcd and prefer an external store (Vault, AWS Secrets Manager via External Secrets Operator).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Namespace`}),`: a scope for names, RBAC, quotas and network policies.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% How a request reaches a pod
flowchart LR
  C([Client]) --> GW["Gateway (HTTPRoute /orders)"]
  GW --> SVC["Service orders (ClusterIP)"]
  SVC --> ES["EndpointSlice: ready pod IPs"]
  ES --> P1[orders pod 1]
  ES --> P2[orders pod 2]
  D[Deployment] --> RS[ReplicaSet] --> P1 & P2
`})}),`
`,t.jsx(n.h3,{id:`a-deployment-and-service`,children:`A Deployment and Service`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: shop
spec:
  replicas: 3
  selector:
    matchLabels: { app: web }
  strategy:
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  template:
    metadata:
      labels: { app: web }
    spec:
      containers:
        - name: web
          image: ghcr.io/acme/web:1.4.2
          ports: [{ containerPort: 8080 }]
          resources:
            requests: { cpu: 250m, memory: 256Mi }
            limits: { memory: 512Mi }
          readinessProbe:
            httpGet: { path: /ready, port: 8080 }
            periodSeconds: 5
          livenessProbe:
            httpGet: { path: /healthz, port: 8080 }
            initialDelaySeconds: 10
          envFrom:
            - configMapRef: { name: web-config }
            - secretRef: { name: web-secrets }
---
apiVersion: v1
kind: Service
metadata:
  name: web
  namespace: shop
spec:
  selector: { app: web }
  ports: [{ port: 80, targetPort: 8080 }]
`})}),`
`,t.jsx(n.h2,{id:`what-happens-on-kubectl-apply`,children:`What happens on kubectl apply`}),`
`,t.jsx(s,{title:`From kubectl apply to a pod receiving traffic`,height:400,nodes:[{id:`user`,label:`kubectl`,sub:`developer or CI`,x:9,y:50,kind:`user`},{id:`cm`,label:`controller-manager`,sub:`Deployment, RS, EPS`,x:36,y:13,kind:`worker`},{id:`api`,label:`kube-apiserver`,sub:`control plane`,x:36,y:50,kind:`lb`},{id:`etcd`,label:`etcd`,sub:`cluster state`,x:36,y:88,kind:`db`},{id:`sch`,label:`kube-scheduler`,sub:`control plane`,x:66,y:13,kind:`worker`},{id:`kl`,label:`kubelet`,sub:`node-3 + containerd`,x:66,y:62,kind:`service`},{id:`reg`,label:`Registry`,sub:`ghcr.io`,x:90,y:88,kind:`external`}],steps:[{from:`user`,to:`api`,label:`PATCH apps/v1 deployments/web`,detail:`kubectl apply sends the new spec. The API server authenticates the caller, checks RBAC, runs admission webhooks and validates the object.`},{from:`api`,to:`etcd`,label:`txn put /registry/deployments/…`,detail:`The desired state is persisted. Nothing is running yet; only the record changed.`},{from:`cm`,to:`api`,label:`POST ReplicaSet, then POST pods`,detail:`The Deployment controller sees the change and creates a ReplicaSet; the ReplicaSet controller creates Pod objects with no node assigned.`},{from:`sch`,to:`api`,label:`POST pods/web-7d9f/binding`,detail:`The scheduler filters nodes with enough free requests and matching taints and affinity, scores them, and binds the pod to node-3. The API server stores spec.nodeName.`},{from:`api`,to:`kl`,label:`watch event: pod on node-3`,detail:`The kubelet on node-3 is watching for pods bound to it and picks this one up.`},{from:`kl`,to:`reg`,label:`pull ghcr.io/acme/web:1.4.2`,detail:`containerd pulls only the layers not already cached on the node.`},{from:`kl`,to:`kl`,label:`sandbox, CNI IP, start container`,detail:`Through CRI the runtime creates the pod sandbox, the CNI plugin assigns IP 10.244.3.17, and the container starts inside its cgroup limits.`},{from:`kl`,to:`kl`,label:`readinessProbe GET /ready → 200`,tone:`ok`,detail:`Until the readiness probe passes, the pod gets no Service traffic, even though it is running.`},{from:`kl`,to:`api`,label:`PATCH pod status: Ready=True`,detail:`The kubelet reports the pod condition back to the API server.`},{from:`cm`,to:`api`,label:`EndpointSlice += 10.244.3.17`,tone:`ok`,detail:`The EndpointSlice controller adds the ready pod IP. kube-proxy or Cilium on every node updates its rules, and the pod starts receiving requests.`}]}),`
`,t.jsx(n.h2,{id:`health-and-resources`,children:`Health and resources`}),`
`,t.jsx(n.h3,{id:`probes`,children:`Probes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Probe`}),t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`On failure`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`startupProbe`})}),t.jsx(n.td,{children:`Has the app finished starting?`}),t.jsx(n.td,{children:`Other probes wait; after too many failures the container restarts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`readinessProbe`})}),t.jsx(n.td,{children:`Can it take traffic right now?`}),t.jsx(n.td,{children:`Removed from Service endpoints, not restarted`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`livenessProbe`})}),t.jsx(n.td,{children:`Is it stuck beyond repair?`}),t.jsx(n.td,{children:`Container is restarted`})]})]})]}),`
`,t.jsx(n.p,{children:`Keep liveness checks cheap and local. A liveness probe that calls the database will restart every pod when the database is slow, turning a slowdown into an outage.`}),`
`,t.jsx(n.h3,{id:`requests-and-limits`,children:`Requests and limits`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Requests`}),` are what the scheduler reserves. A pod is only placed on a node with that much unreserved CPU and memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limits`}),` are what cgroups enforce. Going over the CPU limit causes `,t.jsx(n.strong,{children:`throttling`}),`; going over the memory limit causes an `,t.jsx(n.strong,{children:`OOM kill`}),`.`]}),`
`,t.jsxs(n.li,{children:[`QoS classes follow from them: `,t.jsx(n.strong,{children:`Guaranteed`}),` (requests = limits), `,t.jsx(n.strong,{children:`Burstable`}),`, `,t.jsx(n.strong,{children:`BestEffort`}),` (none set, evicted first).`]}),`
`,t.jsx(n.li,{children:`A common pattern: set memory request = limit, set a CPU request, and skip the CPU limit for latency-sensitive services to avoid throttling.`}),`
`]}),`
`,t.jsx(n.h2,{id:`autoscaling`,children:`Autoscaling`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Pods scale first; nodes follow when pods cannot be scheduled
flowchart LR
  M["metrics-server or Prometheus adapter"] --> HPA["HPA: change replica count"]
  HPA --> D[Deployment replicas 3 to 8]
  D --> PEND{Pods Pending?}
  PEND -->|yes| CA["Cluster Autoscaler or Karpenter"]
  CA --> NODE[New node joins]
  NODE --> SCH[Scheduler places pods]
  VPA["VPA: right-size requests"] -.-> D
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scaler`}),t.jsx(n.th,{children:`Scales`}),t.jsx(n.th,{children:`Based on`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`HPA`}),` (Horizontal Pod Autoscaler)`]}),t.jsx(n.td,{children:`Number of pods`}),t.jsx(n.td,{children:`CPU, memory, or custom and external metrics (requests per second, queue length)`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.strong,{children:`VPA`}),` (Vertical Pod Autoscaler)`]}),t.jsx(n.td,{children:`Requests and limits per pod`}),t.jsx(n.td,{children:`Observed usage; often run in recommendation mode`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`KEDA`})}),t.jsx(n.td,{children:`Pods, including to zero`}),t.jsx(n.td,{children:`Event sources: Kafka lag, SQS depth, cron`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Cluster Autoscaler`})}),t.jsx(n.td,{children:`Nodes in predefined node groups`}),t.jsx(n.td,{children:`Pending pods and underused nodes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Karpenter`})}),t.jsx(n.td,{children:`Nodes, picked per workload`}),t.jsx(n.td,{children:`Pending pods; chooses instance types directly, consolidates and replaces nodes`})]})]})]}),`
`,t.jsx(n.p,{children:`Do not let HPA and VPA both act on CPU for the same Deployment; they will fight.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Same image runs on a laptop, in CI and in production`,`Self-healing: failed containers restart, failed nodes are rescheduled`,`Declarative rollouts and rollbacks, built-in service discovery`,`High density and fast scaling compared with VMs`,`Portable across clouds and on-premises, huge ecosystem`],cons:[`Steep learning curve and many moving parts`,`Operating the cluster itself (upgrades every few months, CNI, ingress, security) is real work`,`Shared kernel is a weaker isolation boundary than VMs`,`Easy to waste money with oversized requests and idle nodes`,`Overkill for a handful of services; managed PaaS or serverless may fit better`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`managed Kubernetes`}),` (EKS, GKE, AKS) unless you have a strong reason not to.`]}),`
`,t.jsx(n.li,{children:`Small images, multi-stage builds, non-root user, pinned digests, image scanning and signing (Sigstore cosign).`}),`
`,t.jsxs(n.li,{children:[`Always set `,t.jsx(n.strong,{children:`requests`}),`, a `,t.jsx(n.strong,{children:`readiness probe`}),` and a `,t.jsx(n.strong,{children:`PodDisruptionBudget`}),` for important services.`]}),`
`,t.jsxs(n.li,{children:[`Spread replicas across zones with `,t.jsx(n.code,{children:`topologySpreadConstraints`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Keep manifests in Git and deploy with `,t.jsx(n.strong,{children:`GitOps`}),` (Argo CD, Flux) instead of manual `,t.jsx(n.code,{children:`kubectl apply`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Default-deny `,t.jsx(n.strong,{children:`NetworkPolicies`}),`, least-privilege RBAC, Pod Security Admission at `,t.jsx(n.code,{children:`restricted`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Handle `,t.jsx(n.code,{children:`SIGTERM`}),`: finish in-flight requests before exiting, within `,t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` ran containers at massive scale on Borg for years before open-sourcing Kubernetes in 2014; Kubernetes is a redesign of those ideas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spotify`}),` moved from its in-house orchestrator Helios to Kubernetes on GKE.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAI`}),` has written about scaling Kubernetes clusters to 7,500 nodes for research workloads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Typical SaaS`}),`: EKS with Karpenter, Argo CD, Gateway API for ingress and HPA on request rate.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateway API`}),` reached v1.0 in late 2023 and is now the recommended way to model ingress; the community `,t.jsx(n.code,{children:`ingress-nginx`}),` controller was retired in 2026.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native sidecar containers`}),` (init containers with `,t.jsx(n.code,{children:`restartPolicy: Always`}),`) went GA in Kubernetes 1.33 (2025), fixing start and shutdown ordering for proxies and log agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-place pod resize`}),` (change CPU and memory without restarting the pod) graduated to GA in 1.35 (late 2025).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic Resource Allocation (DRA)`}),` went GA in 1.34, giving a proper API for GPUs and other accelerators, driven by AI workloads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Karpenter`}),` reached v1.0 in 2024, and `,t.jsx(n.strong,{children:`EKS Auto Mode`}),` (late 2024) and GKE Autopilot push more node management onto the provider.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Kubernetes`}),t.jsx(n.th,{children:`Serverless containers (Cloud Run, Fargate)`}),t.jsx(n.th,{children:`FaaS (Lambda)`}),t.jsx(n.th,{children:`VMs + autoscaling groups`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`You manage`}),t.jsx(n.td,{children:`Workloads, plus cluster config`}),t.jsx(n.td,{children:`Container image and settings`}),t.jsx(n.td,{children:`Function code`}),t.jsx(n.td,{children:`OS, runtime, app`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scale to zero`}),t.jsx(n.td,{children:`With KEDA or Knative`}),t.jsx(n.td,{children:`Yes (Cloud Run)`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Control`}),t.jsx(n.td,{children:`Very high`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`High`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ops effort`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Lowest`}),t.jsx(n.td,{children:`Medium`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`container`}),` is a standard shipping container: whatever is inside, cranes and ships handle it the same way. `,t.jsx(n.strong,{children:`Kubernetes`}),` is the port authority. You hand it a manifest saying "keep three containers of this kind moving", and it decides which ship carries each one, replaces any that fall overboard and updates the harbour signs (Services) so deliveries still find them.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`What is the difference between a container and a virtual machine?`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`VM`}),` virtualises hardware: each VM runs its own guest kernel on a hypervisor, so isolation is strong but boot is slow and images are large. A `,t.jsx(n.strong,{children:`container`}),` is a process on the host kernel, isolated with `,t.jsx(n.strong,{children:`namespaces`}),` (what it can see) and limited with `,t.jsx(n.strong,{children:`cgroups`}),` (what it can use). Containers start in milliseconds and pack densely, but share the kernel, so a kernel exploit can escape. Many platforms combine both: containers inside VMs, or microVMs like Firecracker and Kata for stronger isolation.`]})}),`
`,t.jsxs(o,{q:`Walk through what happens when you run kubectl apply on a Deployment.`,children:[t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`API server`}),` authenticates, authorises (RBAC), runs admission and stores the Deployment in `,t.jsx(n.strong,{children:`etcd`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`Deployment controller`}),` creates or updates a ReplicaSet; the `,t.jsx(n.strong,{children:`ReplicaSet controller`}),` creates Pod objects.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`scheduler`}),` sees unbound pods, filters and scores nodes, and writes a binding.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`kubelet`}),` on that node sees the pod, pulls the image through containerd, the CNI assigns an IP, and the container starts.`]}),`
`,t.jsxs(n.li,{children:[`When the `,t.jsx(n.strong,{children:`readiness probe`}),` passes, the pod is marked Ready and the `,t.jsx(n.strong,{children:`EndpointSlice`}),` controller adds its IP, so kube-proxy or eBPF routes Service traffic to it.`]}),`
`]}),t.jsx(n.p,{children:`No component calls another directly; they all watch the API server.`})]}),`
`,t.jsxs(o,{q:`Readiness vs liveness probe: what is the difference and what goes wrong if you mix them up?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Readiness`}),` decides if the pod gets traffic; failing it removes the pod from endpoints without restarting it. `,t.jsx(n.strong,{children:`Liveness`}),` decides if the container is broken; failing it restarts the container.`]}),t.jsx(n.p,{children:`If you put dependency checks (database, downstream API) in the liveness probe, a slow database makes every pod restart at once, which turns a slowdown into an outage and adds cold-start load. Keep liveness cheap and local; use readiness for 'can I serve right now', and a startup probe for slow-starting apps.`})]}),`
`,t.jsxs(o,{q:`Explain requests and limits. Why might you not set a CPU limit?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Requests`}),` are reserved capacity used by the scheduler for placement. `,t.jsx(n.strong,{children:`Limits`}),` are enforced by cgroups at runtime. Exceeding memory limit means OOM kill; exceeding CPU limit means throttling within each CFS period.`]}),t.jsx(n.p,{children:`CPU throttling can add large tail latency even when the node has idle CPU. Many teams therefore set CPU requests (for fair sharing and scheduling) but no CPU limit, while keeping memory request equal to limit to avoid surprise OOMs and evictions.`})]}),`
`,t.jsx(o,{q:`How does a Service route traffic to pods whose IPs keep changing?`,children:t.jsxs(n.p,{children:[`A Service has a `,t.jsx(n.strong,{children:`label selector`}),` and a stable virtual IP and DNS name. The EndpointSlice controller keeps a list of IPs of `,t.jsx(n.strong,{children:`ready`}),` pods matching the selector. On each node, `,t.jsx(n.strong,{children:`kube-proxy`}),` (iptables or IPVS) or an `,t.jsx(n.strong,{children:`eBPF`}),` dataplane like Cilium translates traffic for the Service IP to one of those pod IPs. Pods come and go; the Service name and IP stay the same. A headless Service skips the virtual IP and returns pod IPs from DNS directly, which StatefulSets use.`]})}),`
`,t.jsxs(o,{q:`HPA, VPA, Cluster Autoscaler and Karpenter: how do they fit together?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HPA`}),` changes the `,t.jsx(n.strong,{children:`number of pods`}),` based on metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VPA`}),` changes `,t.jsx(n.strong,{children:`requests per pod`}),` based on observed usage.`]}),`
`,t.jsxs(n.li,{children:[`When new pods cannot fit, they stay `,t.jsx(n.strong,{children:`Pending`}),`; the `,t.jsx(n.strong,{children:`Cluster Autoscaler`}),` grows a predefined node group, while `,t.jsx(n.strong,{children:`Karpenter`}),` launches a right-sized instance directly and later consolidates underused nodes.`]}),`
`]}),t.jsx(n.p,{children:`So pods scale first, nodes follow. Avoid HPA and VPA both acting on CPU for the same workload.`})]}),`
`,t.jsx(o,{q:`How do you get zero-downtime deploys on Kubernetes?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Rolling update with `,t.jsx(n.code,{children:`maxUnavailable: 0`}),` and some `,t.jsx(n.code,{children:`maxSurge`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A correct `,t.jsx(n.strong,{children:`readiness probe`}),`, so new pods only get traffic when ready.`]}),`
`,t.jsxs(n.li,{children:[`Graceful shutdown: handle `,t.jsx(n.code,{children:`SIGTERM`}),`, stop accepting new work, finish in-flight requests; a short `,t.jsx(n.code,{children:`preStop`}),` sleep covers the delay before endpoints update everywhere.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`PodDisruptionBudget`}),` so node drains do not take too many replicas at once.`]}),`
`,t.jsx(n.li,{children:`Backward-compatible schema changes, since old and new versions run side by side.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Containers = `,t.jsx(n.strong,{children:`namespaces + cgroups + layered images`}),`. Kubernetes = `,t.jsx(n.strong,{children:`desired state in etcd, reconciled by controllers`}),`. In interviews, walk the apply-to-traffic path, explain probes and requests/limits, and know which autoscaler scales pods versus nodes.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};