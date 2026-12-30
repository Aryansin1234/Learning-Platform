import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`GitOps`,summary:`Declarative, versioned, pulled and continuously reconciled delivery: Argo CD and Flux, app-of-apps, repo layouts, drift detection, image automation, secrets, multi-cluster fleets and rollback by git revert.`,level:`Intermediate`,tags:[`GitOps`,`Argo CD`,`Flux`,`Kustomize`,`Helm`,`reconciliation`,`drift detection`,`sealed secrets`,`external secrets`,`multi-cluster`,`ApplicationSet`],order:2};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`GitOps`}),` makes a Git repository the `,t.jsx(n.strong,{children:`source of truth`}),` for what should run. An agent inside each cluster (for example `,t.jsx(n.strong,{children:`Argo CD`}),` or `,t.jsx(n.strong,{children:`Flux`}),`) `,t.jsx(n.strong,{children:`pulls`}),` that desired state and `,t.jsx(n.strong,{children:`continuously reconciles`}),` the live system toward it, fixing drift automatically. CI builds images; a commit to the config repo deploys them; a `,t.jsx(n.strong,{children:`git revert`}),` rolls back. The hard parts are repo layout, promotion between environments, secrets, and running it across many clusters.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsx(n.p,{children:`The OpenGitOps project (a CNCF working group) defines four principles:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Declarative`}),`: the desired state of the system is expressed declaratively (Kubernetes manifests, Helm values, Kustomize overlays), not as a sequence of commands.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioned and immutable`}),`: desired state is stored in a way that keeps a complete, immutable version history. In practice, Git.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pulled automatically`}),`: software agents pull the desired state from the source, rather than an external system pushing into the cluster.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuously reconciled`}),`: agents observe actual state and keep converging it toward the desired state, not just once at deploy time.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Reconciliation loop`}),`: the controller pattern that Kubernetes itself is built on, applied to the whole delivery process. Observe, diff, act, repeat.`]}),`
`,t.jsxs(n.p,{children:[`The basics of GitOps as one step in a release are introduced in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`. This page goes into how to run it in production.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit and compliance for free`}),`: every change to production is a commit with an author, a reviewer and a timestamp.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No cluster credentials in CI`}),`: the agent runs inside the cluster and only needs read access to Git and the registry. A compromised CI system cannot directly modify production.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drift correction`}),`: someone runs `,t.jsx(n.code,{children:`kubectl edit`}),` at 3 a.m.; the agent notices and either reverts it or flags it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disaster recovery`}),`: a new cluster pointed at the repo rebuilds itself to the declared state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fleet management`}),`: the same mechanism scales from one cluster to hundreds, which push scripts do not.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-reconciliation-loop`,children:`The reconciliation loop`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% CI produces images and commits desired state, the in-cluster agent pulls and applies
flowchart LR
  subgraph CIS["CI system"]
    PR([App PR merged]) --> BUILD["Build and push image"]
    BUILD --> BUMP["Commit new tag to config repo"]
  end
  subgraph GIT["Git"]
    CFG[("Config repo · manifests")]
  end
  subgraph K8S["Cluster"]
    AG["GitOps agent · Argo CD or Flux"]
    API["Kubernetes API"]
    LIVE["Live objects"]
  end
  BUMP --> CFG
  AG -->|"poll or webhook"| CFG
  AG -->|"diff and apply"| API
  API --> LIVE
  AG -.->|"watch live state"| LIVE
`})}),`
`,t.jsx(n.p,{children:`Each loop iteration:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fetch`}),` the target revision of the repo (a branch, tag or commit).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Render`}),` manifests: run Kustomize, Helm template or plain YAML.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Diff`}),` the rendered desired state against live objects from the Kubernetes API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apply`}),` changes (server-side apply in modern setups), respecting ordering hints like sync waves or dependencies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Assess health`}),`: Deployments rolled out, Pods ready, custom health checks for CRDs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Report`}),` status: Synced or OutOfSync, Healthy or Degraded, and notify.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Polling intervals are typically a few minutes; webhooks from the Git host make sync near-immediate.`}),`
`,t.jsx(n.h3,{id:`sync-states`,children:`Sync states`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Argo CD tracks sync status and health separately
stateDiagram-v2
  [*] --> OutOfSync: new commit
  OutOfSync --> Syncing: auto or manual sync
  Syncing --> Synced: apply succeeded
  Syncing --> SyncFailed: apply error
  SyncFailed --> Syncing: retry with backoff
  Synced --> Progressing: rollout running
  Progressing --> Healthy: pods ready
  Progressing --> Degraded: probe failures
  Healthy --> OutOfSync: drift or new commit
  Degraded --> OutOfSync: fix committed
`})}),`
`,t.jsx(n.h3,{id:`argo-cd-and-flux`,children:`Argo CD and Flux`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Argo CD`}),t.jsx(n.th,{children:`Flux`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Core object`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Application`}),` (source plus destination)`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`GitRepository`}),` or `,t.jsx(n.code,{children:`OCIRepository`}),` plus `,t.jsx(n.code,{children:`Kustomization`}),` or `,t.jsx(n.code,{children:`HelmRelease`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UI`}),t.jsx(n.td,{children:`Rich web UI with resource tree and diffs`}),t.jsx(n.td,{children:`No built-in UI; CLI, and third-party UIs exist`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-cluster`}),t.jsx(n.td,{children:`One Argo CD can manage many registered clusters (hub and spoke)`}),t.jsx(n.td,{children:`Usually one Flux per cluster, each pulling its own path`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Templating fleets`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ApplicationSet`}),` with generators (list, cluster, git, matrix)`]}),t.jsx(n.td,{children:`Kustomize overlays and variable substitution per cluster`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Image automation`}),t.jsx(n.td,{children:`Argo CD Image Updater (separate project)`}),t.jsx(n.td,{children:`Built-in image reflector and image automation controllers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Progressive delivery`}),t.jsx(n.td,{children:`Argo Rollouts`}),t.jsx(n.td,{children:`Flagger`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-tenancy`}),t.jsx(n.td,{children:`Projects with RBAC, SSO`}),t.jsx(n.td,{children:`Kubernetes RBAC and service account impersonation`})]})]})]}),`
`,t.jsx(n.p,{children:`Both are CNCF graduated projects. Teams that want a central UI and fleet view often pick Argo CD; teams that prefer a lightweight, Kubernetes-native toolkit per cluster often pick Flux.`}),`
`,t.jsx(n.p,{children:`An Argo CD Application with automated sync, pruning and self-heal:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: orders-prod
  namespace: argocd
spec:
  project: payments
  source:
    repoURL: https://github.com/acme/platform-config.git
    targetRevision: main
    path: apps/orders/overlays/prod
  destination:
    server: https://kubernetes.default.svc
    namespace: orders
  syncPolicy:
    automated:
      prune: true      # delete objects removed from Git
      selfHeal: true   # revert manual changes in the cluster
    syncOptions:
      - ServerSideApply=true
    retry:
      limit: 5
      backoff: { duration: 10s, factor: 2, maxDuration: 3m }
`})}),`
`,t.jsx(n.p,{children:`The Flux equivalent:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: source.toolkit.fluxcd.io/v1
kind: GitRepository
metadata:
  name: platform-config
  namespace: flux-system
spec:
  interval: 1m
  url: https://github.com/acme/platform-config
  ref: { branch: main }
---
apiVersion: kustomize.toolkit.fluxcd.io/v1
kind: Kustomization
metadata:
  name: orders
  namespace: flux-system
spec:
  interval: 5m
  sourceRef: { kind: GitRepository, name: platform-config }
  path: ./apps/orders/overlays/prod
  prune: true
  wait: true
  timeout: 3m
`})}),`
`,t.jsx(n.h3,{id:`app-of-apps-and-applicationsets`,children:`App of apps and ApplicationSets`}),`
`,t.jsx(n.p,{children:`Managing hundreds of Application objects by hand is itself a problem. Two patterns solve it:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`App of apps`}),`: one root Application points at a folder that contains other Application manifests. Syncing the root creates or updates all children. Bootstrapping a cluster becomes "apply one Application".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ApplicationSet`}),`: a template plus a `,t.jsx(n.strong,{children:`generator`}),` that stamps out Applications. A cluster generator creates one per registered cluster; a git directory generator creates one per folder; a matrix combines them.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: argoproj.io/v1alpha1
kind: ApplicationSet
metadata:
  name: orders-all-clusters
  namespace: argocd
spec:
  generators:
    - clusters:
        selector:
          matchLabels:
            tier: prod
  template:
    metadata:
      name: 'orders-{{name}}'
    spec:
      project: payments
      source:
        repoURL: https://github.com/acme/platform-config.git
        targetRevision: main
        path: 'apps/orders/overlays/{{metadata.labels.region}}'
      destination:
        server: '{{server}}'
        namespace: orders
      syncPolicy:
        automated: { prune: true, selfHeal: true }
`})}),`
`,t.jsxs(n.p,{children:[`Flux achieves the same with a root `,t.jsx(n.code,{children:`Kustomization`}),` that points at a folder of other `,t.jsx(n.code,{children:`Kustomization`}),` objects, often per cluster.`]}),`
`,t.jsx(n.h3,{id:`repo-layout-environment-folders-vs-environment-repos-vs-branches`,children:`Repo layout: environment folders vs environment repos vs branches`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`platform-config/
  apps/
    orders/
      base/                 # Deployment, Service, HPA shared by all envs
        kustomization.yaml
        deployment.yaml
      overlays/
        dev/kustomization.yaml
        staging/kustomization.yaml
        prod/kustomization.yaml
  clusters/
    prod-eu-1/              # what this cluster should run
    prod-us-1/
  infrastructure/           # ingress, cert-manager, monitoring
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layout`}),t.jsx(n.th,{children:`How promotion works`}),t.jsx(n.th,{children:`Strengths`}),t.jsx(n.th,{children:`Weaknesses`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Folders per environment, one repo`}),t.jsx(n.td,{children:`PR changes the image tag in the next env folder`}),t.jsx(n.td,{children:`Simple, all in one view, easy diffs between envs`}),t.jsx(n.td,{children:`Repo-wide write access; need CODEOWNERS for prod`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Separate repo per environment`}),t.jsx(n.td,{children:`PR to the prod repo`}),t.jsx(n.td,{children:`Strong access separation for prod`}),t.jsx(n.td,{children:`Harder to see cross-env drift; more repos`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Branch per environment`}),t.jsx(n.td,{children:`Merge dev into staging into prod`}),t.jsx(n.td,{children:`Familiar to some teams`}),t.jsx(n.td,{children:`Widely discouraged: merges carry unrelated changes, branches drift, hard to reason about`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`App code and config in same repo`}),t.jsx(n.td,{children:`Same as folders`}),t.jsx(n.td,{children:`Fewer repos`}),t.jsx(n.td,{children:`CI loops when CI commits to the repo it triggers on; noisy history`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The community consensus favours `,t.jsx(n.strong,{children:`folders per environment`}),` (or per cluster) on a single main branch, with Kustomize overlays or Helm values files expressing differences, and promotion as a `,t.jsx(n.strong,{children:`PR that copies a version forward`}),`.`]}),`
`,t.jsx(n.h3,{id:`kustomize-and-helm-examples`,children:`Kustomize and Helm examples`}),`
`,t.jsx(n.p,{children:`A Kustomize prod overlay pins the image by digest and adjusts replicas:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - ../../base
namespace: orders
images:
  - name: ghcr.io/acme/orders
    digest: sha256:ab12f0c9e1d24b7a8f3e6c5d4b3a29180f7e6d5c4b3a2918f0e1d2c3b4a59687
replicas:
  - name: orders
    count: 12
patches:
  - path: resources-prod.yaml
`})}),`
`,t.jsx(n.p,{children:`Helm via Flux, with values per environment:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: helm.toolkit.fluxcd.io/v2
kind: HelmRelease
metadata:
  name: orders
  namespace: orders
spec:
  interval: 10m
  chart:
    spec:
      chart: ./charts/orders
      sourceRef: { kind: GitRepository, name: platform-config, namespace: flux-system }
  values:
    image:
      repository: ghcr.io/acme/orders
      tag: 1.42.0
    replicaCount: 12
  install:
    remediation: { retries: 3 }
  upgrade:
    remediation: { retries: 3, remediateLastFailure: true }
`})}),`
`,t.jsxs(n.p,{children:[`Rule of thumb: render to plain manifests in your head (or in CI with `,t.jsx(n.code,{children:`kustomize build`}),` and `,t.jsx(n.code,{children:`helm template`}),`) and `,t.jsx(n.strong,{children:`review the rendered diff`}),`, not only the values change. Argo CD shows this diff in its UI; for Flux, CI jobs or tools that comment rendered diffs on PRs fill the gap.`]}),`
`,t.jsx(n.h3,{id:`drift-detection-and-self-heal`,children:`Drift detection and self-heal`}),`
`,t.jsxs(n.p,{children:[`Drift is any difference between Git and the live cluster: a manual `,t.jsx(n.code,{children:`kubectl scale`}),`, a hotfix patch, a mutating webhook adding fields, an operator changing its own resources.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`With `,t.jsx(n.strong,{children:`self-heal on`}),`, the agent reverts manual changes, so Git always wins. This is the purist default for production.`]}),`
`,t.jsxs(n.li,{children:[`With `,t.jsx(n.strong,{children:`self-heal off`}),`, drift is reported as OutOfSync and someone decides.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expected drift`}),` must be ignored explicitly: the replica count managed by a HorizontalPodAutoscaler, fields set by admission webhooks, a CRD's status. Argo CD uses `,t.jsx(n.code,{children:`ignoreDifferences`}),`; omit `,t.jsx(n.code,{children:`replicas`}),` from manifests when an HPA owns it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Break-glass`}),`: during an incident you may need to change the cluster directly. Pause auto-sync for that app, make the change, then commit the same change to Git and resume. Document it in the runbook.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`image-update-automation`,children:`Image update automation`}),`
`,t.jsx(n.p,{children:`Someone has to write the new image reference into the config repo. Three options:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CI commits it`}),`: after pushing the image, the app pipeline opens a PR (or commits) to the config repo bumping the tag or digest. Explicit and easy to reason about; CI needs write access to the config repo only.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Controller watches the registry`}),`: Flux image automation or Argo CD Image Updater scans the registry for tags matching a policy (for example semver `,t.jsx(n.code,{children:`1.x`}),`), then commits the update back to Git. Good for dev environments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Promotion tooling`}),`: tools such as Kargo model stages and promote a verified version from one environment folder to the next.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Whatever the mechanism, the result should be a `,t.jsx(n.strong,{children:`commit in Git`}),`. Automation that changes the cluster without changing Git breaks the core guarantee.`]}),`
`,t.jsx(n.h3,{id:`secrets-with-gitops`,children:`Secrets with GitOps`}),`
`,t.jsx(n.p,{children:`Plain Kubernetes Secrets are only base64-encoded, so they cannot be committed. Common patterns:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`What is in Git`}),t.jsx(n.th,{children:`How it becomes a Secret`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sealed Secrets`}),t.jsxs(n.td,{children:[`Encrypted `,t.jsx(n.code,{children:`SealedSecret`})]}),t.jsx(n.td,{children:`In-cluster controller decrypts with its private key`}),t.jsx(n.td,{children:`Simple; key backup and per-cluster encryption to manage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SOPS`}),t.jsx(n.td,{children:`YAML encrypted with age, PGP or a cloud KMS key`}),t.jsx(n.td,{children:`Flux decrypts natively; Argo CD via plugins`}),t.jsx(n.td,{children:`Diffable; values encrypted, keys visible`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`External Secrets Operator`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ExternalSecret`}),` reference only`]}),t.jsx(n.td,{children:`Operator fetches from Vault, AWS Secrets Manager, GCP Secret Manager and others`}),t.jsx(n.td,{children:`No secret material in Git; rotation handled by the store`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Secrets Store CSI driver`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SecretProviderClass`}),` reference`]}),t.jsx(n.td,{children:`Mounted as files from the external store at pod start`}),t.jsx(n.td,{children:`Avoids Kubernetes Secret objects if desired`})]})]})]}),`
`,t.jsxs(n.p,{children:[`For most production setups, `,t.jsx(n.strong,{children:`referencing an external secrets manager`}),` is preferred: Git holds the pointer, the manager holds the value, rotation does not need a commit. See `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets Management`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: orders-db
  namespace: orders
spec:
  refreshInterval: 1h
  secretStoreRef: { kind: ClusterSecretStore, name: aws-secrets-manager }
  target: { name: orders-db }
  data:
    - secretKey: password
      remoteRef: { key: prod/orders/db, property: password }
`})}),`
`,t.jsx(n.h3,{id:`multi-cluster`,children:`Multi-cluster`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hub and spoke`}),` (typical with Argo CD): one management cluster runs the agent and holds credentials for many workload clusters. Central view, but the hub is a high-value target and a single point of failure for changes (running workloads keep running if it goes down).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent per cluster`}),` (typical with Flux, also possible with Argo CD): each cluster reconciles itself from its own folder. No central credentials, scales well, needs a separate dashboard for fleet visibility.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Waves of clusters`}),`: promote to a canary cluster or region first, then the rest, by updating folders in sequence. This is how GitOps implements `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),` at the fleet level.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Promotion across a fleet is a sequence of commits to cluster folders
sequenceDiagram
  autonumber
  participant D as Promotion PR
  participant R as Config repo
  participant C as Canary cluster
  participant E as prod-eu clusters
  participant U as prod-us clusters
  D->>R: bump digest in clusters/canary
  R-->>C: agent syncs
  C-->>D: healthy for 1 hour
  D->>R: bump digest in prod-eu folders
  R-->>E: agents sync
  E-->>D: healthy
  D->>R: bump digest in prod-us folders
  R-->>U: agents sync
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cluster bootstrapping`}),`: a new cluster gets the agent installed (for example `,t.jsx(n.code,{children:`flux bootstrap`}),` or a Terraform module), points at `,t.jsx(n.code,{children:`clusters/<name>`}),`, and builds itself.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`rollback-via-git-revert`,children:`Rollback via git revert`}),`
`,t.jsx(c,{title:`A bad release and a rollback by git revert`,height:380,nodes:[{id:`ci`,label:`App CI`,sub:`builds 1.43.0`,x:10,y:18,kind:`worker`},{id:`git`,label:`Config repo`,sub:`main branch`,x:40,y:18,kind:`db`},{id:`eng`,label:`On-call`,sub:`engineer`,x:10,y:80,kind:`user`},{id:`argo`,label:`Argo CD`,sub:`in cluster`,x:70,y:18,kind:`service`},{id:`k8s`,label:`Kubernetes`,sub:`prod-eu-1`,x:70,y:80,kind:`service`},{id:`mon`,label:`Monitoring`,sub:`SLO alerts`,x:94,y:50,kind:`external`}],steps:[{from:`ci`,to:`git`,label:`PR: orders digest -> 1.43.0`,detail:`CI built and signed the image, then opened a PR changing the digest in overlays/prod. A reviewer approved and merged it.`},{from:`argo`,to:`git`,label:`webhook, fetch commit 7a1c`,detail:`The Git host notifies Argo CD. It renders the Kustomize overlay and diffs it against live state: one Deployment image changed.`},{from:`argo`,to:`k8s`,label:`server-side apply Deployment`,detail:`Kubernetes starts a rolling update. Argo CD reports Synced and Progressing.`},{from:`k8s`,to:`mon`,label:`p99 latency 3x, errors rising`,tone:`bad`,detail:`Pods pass readiness but a slow query in 1.43.0 drags latency up. The SLO burn-rate alert fires.`},{from:`eng`,to:`git`,label:`git revert 7a1c, push`,tone:`warn`,detail:`The fastest safe action is reverting the commit, not editing the cluster. The revert is itself reviewed quickly or allowed by a break-glass rule.`},{from:`argo`,to:`k8s`,label:`apply previous digest`,tone:`ok`,detail:`The desired state is back to 1.42.0, an image still in the registry. Kubernetes rolls back the same way it rolled forward.`},{from:`k8s`,to:`mon`,label:`latency back to baseline`,tone:`ok`,detail:`The history shows exactly what was deployed, when, by whom, and when it was reverted. This is the audit trail for the postmortem.`}]}),`
`,t.jsxs(n.p,{children:[`Caveats: reverting a config commit does not revert `,t.jsx(n.strong,{children:`data`}),`. If 1.43.0 ran a destructive migration, reverting the image will not restore the column. That is why schema changes follow expand and contract (see `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-downtime Database Migrations`}),`). Also, if auto-sync is paused or the revert conflicts with later commits, you need a clear runbook. Progressive delivery controllers can abort a rollout automatically before anyone needs to revert.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Git history is the deployment audit log`,`Production credentials stay inside the cluster`,`Continuous drift detection and self-healing`,`Rollback by revert, and disaster recovery by re-pointing a cluster`,`Scales to fleets of clusters with templates and generators`],cons:[`Repo layout and promotion flow need careful design`,`Secrets need an extra mechanism`,`Imperative steps such as data migrations and one-off jobs fit awkwardly`,`Reconciliation delay and an extra system to operate`,`Rendered manifests can hide surprising changes behind small values edits`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for Kubernetes platforms with multiple environments or clusters, regulated environments needing audit, and platform teams managing shared infrastructure add-ons.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for cluster add-ons (ingress controllers, cert-manager, monitoring), not only apps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Less useful`}),` for a single small app on a PaaS or serverless platform with a built-in deploy command, where push-based CD is simpler.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Not a fit alone`}),` for imperative operations like database migrations; run them as Jobs with hooks or sync waves, designed to be safe to re-run.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`One main branch, `,t.jsx(n.strong,{children:`folders per environment or cluster`}),`, promotion by PR.`]}),`
`,t.jsxs(n.li,{children:[`Pin images by `,t.jsx(n.strong,{children:`digest`}),` in prod overlays; keep the tag as a comment for humans.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`prune and self-heal`}),` in production, and explicitly ignore fields owned by HPAs or operators.`]}),`
`,t.jsxs(n.li,{children:[`Render and `,t.jsx(n.strong,{children:`diff manifests in CI`}),` on every config PR.`]}),`
`,t.jsxs(n.li,{children:[`Protect prod paths with `,t.jsx(n.strong,{children:`CODEOWNERS`}),` and required reviews; allow a fast-track rule for reverts.`]}),`
`,t.jsxs(n.li,{children:[`Keep secrets out of Git: `,t.jsx(n.strong,{children:`External Secrets`}),` or encrypted values only.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`sync waves or dependencies`}),` so CRDs and namespaces come before the resources that need them.`]}),`
`,t.jsx(n.li,{children:`Monitor the agent itself: sync failures, OutOfSync duration, reconciliation latency.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Branch per environment`}),`, leading to painful merges and drift between branches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CI applying directly`}),` to the cluster alongside the agent, so two systems fight.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-heal fighting an HPA`}),` because `,t.jsx(n.code,{children:`replicas`}),` is in the manifest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Committing plain Secrets`}),` or base64 values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Giant mono-Applications`}),` where one broken manifest blocks the whole sync.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Manual hotfixes not backported to Git`}),`, silently undone at the next sync.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weaveworks`}),` coined the term GitOps in 2017 and created Flux, which is now a CNCF graduated project maintained by the community.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Intuit`}),` open-sourced Argo CD (the Argo project began at Applatix, which Intuit acquired), which is also a CNCF graduated project and widely used to manage large numbers of clusters and applications.`]}),`
`,t.jsxs(n.li,{children:[`Many platform teams publish public talks on running Argo CD ApplicationSets or Flux across hundreds of clusters for internal developer platforms (see `,t.jsx(n.a,{href:`#/architecture-ops/platform-engineering`,children:`Platform Engineering`}),`).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OCI artifacts as the source`}),`: Flux and Argo CD can pull manifests packaged as OCI artifacts from a registry instead of Git, letting teams sign and verify config like images.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Promotion tools`}),` such as Kargo add explicit stages and verified promotion on top of Argo CD.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fleet scale`}),`: ApplicationSets, Flux multi-tenancy and hub-and-spoke vs agent-per-cluster designs are a major focus of platform teams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy at admission`}),`: Kyverno and OPA Gatekeeper verify image signatures and enforce rules on everything GitOps applies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitOps for infrastructure`}),`: controllers like Crossplane and Terraform controllers bring the reconcile model to cloud resources (see `,t.jsx(n.a,{href:`#/architecture-ops/infrastructure-as-code`,children:`Infrastructure as Code`}),`).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Push-based CD`,tagline:`Pipeline applies changes`,points:[`CI holds cluster credentials`,`Applies once per run`,`No drift correction afterwards`,`Simple for small setups`]},{title:`GitOps`,tagline:`Agent pulls and reconciles`,points:[`Credentials stay in cluster`,`Continuous reconciliation`,`Git history is the audit log`,`Rollback by revert`]},{title:`Infrastructure as Code`,tagline:`Declarative infra, often push`,points:[`Terraform plan and apply`,`Usually run from CI`,`State file tracks reality`,`Can be combined with GitOps controllers`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`GitOps is like a `,t.jsx(n.strong,{children:`thermostat`}),`. You do not turn the heater on and off yourself; you set the desired temperature (commit to Git) and the thermostat (the agent) keeps measuring the room and adjusting until it matches. If someone opens a window (manual drift), the thermostat notices and compensates. To undo a change, you set the dial back to the old number (git revert), and the log of dial changes tells you exactly who changed what and when.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What are the core principles of GitOps, and how is it different from running kubectl apply in CI?`,children:t.jsxs(n.p,{children:[`GitOps is `,t.jsx(n.strong,{children:`declarative`}),`, `,t.jsx(n.strong,{children:`versioned and immutable`}),`, `,t.jsx(n.strong,{children:`pulled`}),` by an agent, and `,t.jsx(n.strong,{children:`continuously reconciled`}),`. Running `,t.jsx(n.code,{children:`kubectl apply`}),` from CI is declarative and versioned but `,t.jsx(n.strong,{children:`pushed`}),` and `,t.jsx(n.strong,{children:`one-shot`}),`: CI needs cluster credentials, and once the job finishes nothing notices drift. With GitOps, an in-cluster controller holds the credentials, compares live state to Git on a loop, reports OutOfSync, and can self-heal. Rollback is a revert, and a new cluster can be built from the repo.`]})}),`
`,t.jsx(s,{q:`How would you structure a GitOps repository for dev, staging and prod across several regions?`,children:t.jsxs(n.p,{children:[`One config repo on a single main branch. `,t.jsx(n.code,{children:`apps/<app>/base`}),` holds shared manifests; `,t.jsx(n.code,{children:`apps/<app>/overlays/<env-or-region>`}),` holds Kustomize patches or Helm values with the image digest and env-specific settings. `,t.jsx(n.code,{children:`clusters/<cluster>`}),` lists what each cluster runs, typically via an app-of-apps or a Flux root Kustomization. Promotion is a PR copying the digest from the staging overlay to the prod overlays, region by region. CODEOWNERS protects prod paths. Avoid branch-per-environment because merges carry unrelated changes and branches drift.`]})}),`
`,t.jsx(s,{q:`How do you handle secrets in a GitOps workflow?`,children:t.jsxs(n.p,{children:[`Never commit plain Secrets. Options: `,t.jsx(n.strong,{children:`Sealed Secrets`}),` (encrypted with a cluster controller's public key), `,t.jsx(n.strong,{children:`SOPS`}),` (values encrypted with KMS or age, decrypted by Flux or a plugin), or, preferably, `,t.jsx(n.strong,{children:`External Secrets Operator`}),` or the Secrets Store CSI driver, where Git holds only a reference and the value lives in Vault or a cloud secrets manager. External references avoid key management in Git, support rotation without commits, and keep the secret store as the single source for sensitive data.`]})}),`
`,t.jsx(s,{q:`Self-heal keeps reverting the replica count set by the autoscaler. What is wrong?`,children:t.jsxs(n.p,{children:[`The manifest in Git declares `,t.jsx(n.code,{children:`replicas`}),`, and the HPA also manages that field, so two controllers fight. Fix it by removing `,t.jsx(n.code,{children:`replicas`}),` from the Deployment manifest when an HPA owns it, or configuring the agent to ignore that field (`,t.jsx(n.code,{children:`ignoreDifferences`}),` in Argo CD). More generally, any field owned by another controller or a mutating webhook must be excluded from drift detection. Server-side apply with field managers helps make ownership explicit.`]})}),`
`,t.jsx(s,{q:`How does rollback work in GitOps, and what can it not roll back?`,children:t.jsxs(n.p,{children:[`You `,t.jsx(n.strong,{children:`revert the commit`}),` that changed the desired state, and the agent reconciles to the previous version, which is still in the registry. It is fast, reviewed, and recorded in history. It cannot roll back `,t.jsx(n.strong,{children:`side effects`}),`: data written by the new version, destructive schema migrations, messages already published, or external API calls. That is why migrations must be backward compatible and why progressive delivery should catch problems before the rollout completes.`]})}),`
`,t.jsx(s,{q:`Argo CD hub-and-spoke versus Flux per cluster: what are the trade-offs?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Hub and spoke`}),` gives a single UI and fleet-wide view, easy ApplicationSets across clusters, and centralised RBAC. The cost is a management cluster holding credentials to every workload cluster, which raises blast radius and needs network reachability. `,t.jsx(n.strong,{children:`Agent per cluster`}),` keeps credentials local, scales horizontally and continues working if a central component fails, but needs separate tooling for fleet visibility. Argo CD can also run per cluster, and Flux can be observed centrally, so the choice is about topology more than tool.`]})}),`
`,t.jsx(s,{q:`How do you get new image versions into the config repo automatically?`,children:t.jsxs(n.p,{children:[`Three ways. The `,t.jsx(n.strong,{children:`app CI pipeline`}),` commits or opens a PR updating the digest after pushing the image; this is explicit and easy to audit. A `,t.jsx(n.strong,{children:`registry-watching controller`}),` (Flux image automation or Argo CD Image Updater) finds new tags matching a policy and commits them back to Git, convenient for dev. A `,t.jsx(n.strong,{children:`promotion tool`}),` like Kargo moves verified versions between stages. In all cases the change must land in Git, otherwise you lose the audit and rollback guarantees.`]})}),`
`,t.jsx(s,{q:`How do you run database migrations with GitOps?`,children:t.jsxs(n.p,{children:[`Model the migration as a Kubernetes `,t.jsx(n.strong,{children:`Job`}),` that runs before the new version via Argo CD sync hooks and waves, or Flux dependencies, or run migrations from the application at startup with a lock. The migration must be `,t.jsx(n.strong,{children:`idempotent`}),` and `,t.jsx(n.strong,{children:`backward compatible`}),` with the version still running, following expand and contract. Never rely on rollback of the app to undo a migration. Some teams run migrations from a separate pipeline step entirely and only let GitOps handle stateless workloads.`]})}),`
`,t.jsx(s,{q:`What happens if the GitOps agent or Git host goes down?`,children:t.jsxs(n.p,{children:[`Running workloads are unaffected: Kubernetes keeps running what was last applied. You lose the ability to `,t.jsx(n.strong,{children:`deploy or roll back`}),` through the normal path and drift correction pauses. Mitigations: run the agent highly available, mirror the repo or use OCI artifacts from a replicated registry, and have a documented break-glass procedure for applying a change directly, then recording it in Git once service is restored.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`GitOps means `,t.jsx(n.strong,{children:`Git declares, the agent reconciles`}),`. Get the `,t.jsx(n.strong,{children:`repo layout`}),` right (folders per environment, promotion by PR), keep `,t.jsx(n.strong,{children:`secrets as references`}),`, tell the agent which fields `,t.jsx(n.strong,{children:`others own`}),`, scale with `,t.jsx(n.strong,{children:`app-of-apps or ApplicationSets`}),`, and remember that `,t.jsx(n.strong,{children:`git revert`}),` rolls back config, not data. Argo CD and Flux implement the same principles with different topologies and ergonomics.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};