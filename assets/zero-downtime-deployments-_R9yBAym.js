import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Zero-downtime Deployments`,summary:`What zero downtime really takes end to end: connection draining, readiness, surge settings, backward-compatible APIs and clients, sessions, long-lived connections, caches, config, flags, synthetic verification and a full Kubernetes example.`,level:`Intermediate`,tags:[`zero downtime`,`rolling update`,`connection draining`,`readiness probe`,`maxSurge`,`PodDisruptionBudget`,`backward compatibility`,`websockets`,`synthetic monitoring`,`Kubernetes`],order:3};function r(e){let n={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`"Zero downtime" means `,t.jsx(n.strong,{children:`no user-visible errors or stalls`}),` while a new version replaces the old one. A rolling update alone does not give you that. You need, end to end: `,t.jsx(n.strong,{children:`readiness`}),` that tells the truth, `,t.jsx(n.strong,{children:`graceful shutdown`}),` with load balancer `,t.jsx(n.strong,{children:`draining`}),`, `,t.jsx(n.strong,{children:`surge capacity`}),` so you never drop below demand, `,t.jsx(n.strong,{children:`backward and forward compatibility`}),` between versions running side by side (APIs, messages, schema, caches), a plan for `,t.jsx(n.strong,{children:`sessions and long-lived connections`}),`, `,t.jsx(n.strong,{children:`config changes`}),` treated like code, and `,t.jsx(n.strong,{children:`synthetic checks`}),` that prove nothing broke.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-downtime deployment`}),`: a release during which every request that arrives is served successfully within its normal latency, and every in-flight request completes, even though instances are being replaced.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mixed-version window`}),`: the period when old and new versions run at the same time. With rolling or canary releases this can last minutes to hours; with mobile or desktop clients, old `,t.jsx(n.strong,{children:`client`}),` versions linger for months.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`N and N-1 compatibility`}),`: any version must work correctly alongside the version before it (and usually the one after, for rollback).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The strategies themselves (rolling, blue-green, canary) are covered in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`. This page is about everything else that has to be true for them to be invisible to users.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Most outages are triggered by changes. A deploy that causes 30 seconds of 502s, ten times a day, is real downtime and burns error budget (see `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and Error Budgets`}),`).`]}),`
`,t.jsx(n.li,{children:`Teams that fear deploys deploy less, batch more changes, and make each deploy riskier.`}),`
`,t.jsx(n.li,{children:`Interviewers commonly probe this: "you said rolling update, so what happens to requests on the pod being killed?"`}),`
`]}),`
`,t.jsx(n.h2,{id:`where-downtime-actually-comes-from`,children:`Where downtime actually comes from`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The usual sources of errors during a deploy, grouped by layer
flowchart TB
  subgraph EDGE["Traffic layer"]
    A["LB still sends to a terminating pod"]
    B["New pod gets traffic before warm-up"]
  end
  subgraph APP["Application layer"]
    C["In-flight requests killed on SIGTERM"]
    D["Long connections cut without reconnect"]
    E["Local sessions lost"]
  end
  subgraph COMPAT["Compatibility"]
    F["v2 API or message breaks v1 callers"]
    G["Schema change breaks old code"]
    H["Cache entries in new format break v1"]
  end
  subgraph CAP["Capacity"]
    I["Too few ready pods during rollout"]
    J["Cold caches and JIT after restart"]
  end
`})}),`
`,t.jsx(n.p,{children:`Every box needs its own fix. The sections below take them in turn.`}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`1-readiness-that-tells-the-truth`,children:`1. Readiness that tells the truth`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`readiness probe`}),` decides whether a pod receives traffic. It must mean "I can serve a real request now".`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Return ready only after dependencies the request path needs are initialised: connection pools open, config loaded, caches primed if serving without them would breach latency targets.`}),`
`,t.jsxs(n.li,{children:[`Do `,t.jsx(n.strong,{children:`not`}),` check downstream services deeply in readiness. If the database blips, every pod goes unready at once and you cause a total outage. Readiness is about this instance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Liveness`}),` is different: it restarts a stuck process. Keep it cheap, and never make it depend on other services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Startup probes`}),` protect slow-starting apps (JVM warm-up, large model load) from being killed by liveness before they are up.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`2-graceful-shutdown-and-draining`,children:`2. Graceful shutdown and draining`}),`
`,t.jsxs(n.p,{children:[`When Kubernetes terminates a pod, two things happen `,t.jsx(n.strong,{children:`in parallel`}),`: the kubelet sends SIGTERM to the container, and the endpoint controller removes the pod from Service endpoints, which then propagates to kube-proxy, ingress controllers and cloud load balancers. Propagation takes time, so for a few seconds after SIGTERM new requests can still arrive.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Why a preStop delay is needed: endpoint removal races with SIGTERM
sequenceDiagram
  autonumber
  participant K as Kubelet
  participant EP as Endpoints controller
  participant LB as Ingress or LB
  participant P as Old pod
  K->>P: preStop hook, sleep 10s
  EP->>LB: remove pod from endpoints
  LB-->>LB: config reload, stops routing
  Note over P: still serving in-flight and late requests
  K->>P: SIGTERM after preStop
  P->>P: stop accepting, finish in-flight
  P->>P: close DB pools, flush logs
  P-->>K: exit 0
  Note over K: SIGKILL only if grace period expires
`})}),`
`,t.jsx(n.p,{children:`The recipe:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`preStop sleep`}),` of a few seconds (5 to 15 is common) so routing stops before the app starts refusing connections.`]}),`
`,t.jsxs(n.li,{children:[`On SIGTERM, `,t.jsx(n.strong,{children:`stop accepting new connections`}),`, keep serving in-flight requests, then exit.`]}),`
`,t.jsxs(n.li,{children:[`Set `,t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),` longer than preStop plus the longest normal request.`]}),`
`,t.jsxs(n.li,{children:[`Behind cloud load balancers, configure `,t.jsx(n.strong,{children:`deregistration delay`}),` (connection draining) to match.`]}),`
`,t.jsxs(n.li,{children:[`For HTTP keep-alive, send `,t.jsx(n.code,{children:`Connection: close`}),` on responses during shutdown, or close idle connections, so clients reconnect elsewhere.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The full treatment, including language-specific code, is in `,t.jsx(n.a,{href:`#/delivery/graceful-shutdown`,children:`Graceful Shutdown`}),`.`]}),`
`,t.jsx(n.h3,{id:`3-capacity-during-the-rollout-maxsurge-and-maxunavailable`,children:`3. Capacity during the rollout: maxSurge and maxUnavailable`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`maxUnavailable: 0`}),` guarantees the number of `,t.jsx(n.strong,{children:`ready`}),` pods never drops below `,t.jsx(n.code,{children:`replicas`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`maxSurge`}),` sets how many extra pods can be created above `,t.jsx(n.code,{children:`replicas`}),`; it must be positive when `,t.jsx(n.code,{children:`maxUnavailable`}),` is 0, otherwise the rollout cannot progress.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`minReadySeconds`}),` makes Kubernetes wait until a new pod has been ready for that long before counting it available, catching pods that crash shortly after start.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`progressDeadlineSeconds`}),` marks a stuck rollout as failed so automation can react.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cluster capacity`}),`: surge pods need room. With tight node pools, surge pods sit Pending and the rollout stalls. Leave headroom or rely on the cluster autoscaler.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Warm-up`}),`: a new pod at full share of traffic with cold caches or an unwarmed JIT can be slow. Use slow-start features in the load balancer (Envoy and several cloud LBs support ramping traffic to new endpoints) or warm the instance before marking it ready.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`PodDisruptionBudgets`}),` protect against `,t.jsx(n.em,{children:`voluntary`}),` disruptions such as node drains during cluster upgrades, which can otherwise evict many replicas at once and look exactly like a botched deploy.`]}),`
`,t.jsx(n.h3,{id:`4-backward-compatible-apis-and-messages`,children:`4. Backward-compatible APIs and messages`}),`
`,t.jsxs(n.p,{children:[`During the mixed-version window, v1 and v2 servers both serve traffic, and v1 and v2 `,t.jsx(n.strong,{children:`clients`}),` both call them. Rules:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add, do not change or remove`}),`: new optional fields, new endpoints. Never rename or change the type of an existing field in one step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tolerant readers`}),`: ignore unknown fields, provide defaults for missing ones. Protobuf and Avro make this natural if you never reuse field numbers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enums`}),` are a trap: an old client that receives a new enum value may crash. Handle unknown values explicitly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Removal is a separate release`}),`, after you have evidence no caller uses the old field (logs, metrics, contract tests).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Messages on queues`}),` outlive deploys. A message written by v2 may be consumed by v1 if the consumer rolls back. Version message schemas and keep consumers tolerant.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Mixed-version window: every arrow must work in both versions
flowchart LR
  C1["Client v1"] --> S1["Server v1"]
  C1 --> S2["Server v2"]
  C2["Client v2"] --> S1
  C2 --> S2
  S1 --> DB[("Shared schema")]
  S2 --> DB
  S1 --> Q[["Queue"]]
  S2 --> Q
  Q --> W1["Consumer v1"]
  Q --> W2["Consumer v2"]
`})}),`
`,t.jsx(n.p,{children:`Note the arrow from client v2 to server v1: during a rollout or after a rollback, a newer client can hit an older server, so new clients must cope with old responses too.`}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/communication/api-versioning`,children:`API Versioning`}),` for versioning schemes.`]}),`
`,t.jsx(n.h3,{id:`5-versioned-clients`,children:`5. Versioned clients`}),`
`,t.jsx(n.p,{children:`Web frontends, mobile apps and SDKs are the longest-lived "old version".`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single-page apps`}),`: a user may keep a tab open for days, running old JavaScript against new APIs. Keep APIs compatible and detect version skew (a header with the app version, prompting a reload when too old).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static assets`}),`: content-hash file names (`,t.jsx(n.code,{children:`app.3f9a1c.js`}),`) and keep old assets available for a while after deploy, otherwise old HTML references files that no longer exist and the page breaks mid-deploy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mobile apps`}),`: you cannot force upgrades instantly. Support several versions, use server-driven flags, and plan a minimum supported version (see `,t.jsx(n.a,{href:`#/delivery/mobile-client-releases`,children:`Mobile Client Releases`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`6-sessions-and-state`,children:`6. Sessions and state`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instance-local sessions`}),` (in-memory) are lost when the pod dies. Store sessions in a shared store (Redis) or make them stateless (signed tokens).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sticky sessions`}),` reduce the problem but do not remove it: the sticky target still gets replaced.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session format changes`}),`: if v2 writes a session v1 cannot read, rollback logs everyone out. Version the session payload and make both versions read both formats.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In-memory work queues`}),` and local caches of user state must be flushed or handed off during shutdown.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`7-websockets-and-long-lived-connections`,children:`7. WebSockets and long-lived connections`}),`
`,t.jsxs(n.p,{children:[`A rolling deploy of a WebSocket or gRPC streaming tier can disconnect every client, and if they all reconnect at once you get a `,t.jsx(n.strong,{children:`thundering herd`}),` onto the remaining pods.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drain slowly`}),`: on SIGTERM, stop accepting new connections and close existing ones gradually over the grace period, rather than all at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tell clients to reconnect`}),`: send an application-level "reconnect" message or a close frame, so clients reconnect proactively to a healthy pod.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client reconnect with jitter and backoff`}),`, and resume from the last acknowledged message (sequence numbers or offsets), so a reconnect is invisible to the user.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long grace periods`}),`: these tiers often need minutes of `,t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`gRPC`}),`: HTTP/2 connections are long-lived, so clients pin to old servers. Servers can send GOAWAY during shutdown; setting a maximum connection age forces periodic rebalancing.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),` for connection management basics.`]}),`
`,t.jsx(n.h3,{id:`8-caches-and-schema`,children:`8. Caches and schema`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache key versioning`}),`: if the serialised format of a cached object changes, include a version in the key (`,t.jsx(n.code,{children:`user:v2:42`}),`) so v1 and v2 do not read each other's entries. Expect a cold-cache period after deploy and make sure the database can take it (see `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database schema`}),`: both versions run against the same database. Schema changes must be compatible with both: expand first, deploy code, contract later. This is a topic of its own: `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-downtime Database Migrations`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`9-configuration-changes`,children:`9. Configuration changes`}),`
`,t.jsx(n.p,{children:`Many outages come from config changes, not code. Treat them the same:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Version config in Git and `,t.jsx(n.strong,{children:`validate`}),` it in CI (schema, types, ranges).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Roll it out progressively`}),`: one canary instance or region first, not the whole fleet at once.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`last known good`}),` config and fall back to it if a new one fails to parse.`]}),`
`,t.jsx(n.li,{children:`Avoid changing config and code in the same release, so you know which one broke things.`}),`
`]}),`
`,t.jsx(n.h3,{id:`10-feature-flags`,children:`10. Feature flags`}),`
`,t.jsxs(n.p,{children:[`Deploy the code dark, then release behaviour with a `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`feature flag`}),`. The deploy only ships bytes; the risky change is a flag flip you can undo in seconds. This shortens the mixed-version problem too: both versions can run the same behaviour until the flag changes.`]}),`
`,t.jsx(n.h3,{id:`11-verify-with-synthetic-checks`,children:`11. Verify with synthetic checks`}),`
`,t.jsxs(n.p,{children:[`You only know there was zero downtime if you `,t.jsx(n.strong,{children:`measured`}),` it.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synthetic probes`}),` run user journeys (login, search, checkout) continuously from outside, every few seconds, during and after the deploy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`During the rollout`}),`, watch 5xx rate, latency percentiles and connection errors at the load balancer, split by version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated analysis`}),` (Argo Rollouts, Flagger, Spinnaker Kayenta) compares canary metrics with baseline and aborts on regression.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test the deploy itself`}),`: run a load test in staging while deploying, and assert zero failed requests. This catches missing preStop hooks and bad grace periods.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`a-full-kubernetes-example`,children:`A full Kubernetes example`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 12
  minReadySeconds: 10
  progressDeadlineSeconds: 600
  revisionHistoryLimit: 10
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 0
  selector:
    matchLabels: { app: orders }
  template:
    metadata:
      labels: { app: orders }
    spec:
      terminationGracePeriodSeconds: 45
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels: { app: orders }
      containers:
        - name: orders
          image: ghcr.io/acme/orders@sha256:ab12f0c9e1d2
          ports:
            - containerPort: 8080
          resources:
            requests: { cpu: 500m, memory: 512Mi }
            limits: { memory: 512Mi }
          startupProbe:
            httpGet: { path: /healthz, port: 8080 }
            periodSeconds: 2
            failureThreshold: 60
          readinessProbe:
            httpGet: { path: /ready, port: 8080 }
            periodSeconds: 5
            failureThreshold: 2
          livenessProbe:
            httpGet: { path: /healthz, port: 8080 }
            periodSeconds: 10
            failureThreshold: 3
          lifecycle:
            preStop:
              exec:
                command: ["sh", "-c", "sleep 10"]
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: orders
spec:
  minAvailable: 90%
  selector:
    matchLabels: { app: orders }
`})}),`
`,t.jsxs(n.p,{children:[`What each piece buys you: `,t.jsx(n.code,{children:`maxUnavailable: 0`}),` keeps capacity, `,t.jsx(n.code,{children:`minReadySeconds`}),` catches early crashes, the startup probe protects slow boots, the preStop sleep covers endpoint propagation, the grace period covers preStop plus in-flight work, topology spread keeps zones balanced during surge, and the PDB keeps node drains from taking out many replicas at once. Newer Kubernetes versions also support a native `,t.jsx(n.code,{children:`sleep`}),` action for preStop, which avoids needing a shell in the image.`]}),`
`,t.jsx(n.p,{children:`And the application side, in Go:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`srv := &http.Server{Addr: ":8080", Handler: mux}
go func() {
    if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
        log.Fatal(err)
    }
}()

stop := make(chan os.Signal, 1)
signal.Notify(stop, syscall.SIGTERM, syscall.SIGINT)
<-stop

ready.Store(false) // readiness now fails, belt and braces with preStop
ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
defer cancel()
if err := srv.Shutdown(ctx); err != nil { // stops accepting, waits for in-flight
    log.Printf("forced shutdown: %v", err)
}
db.Close()
`})}),`
`,t.jsx(n.h2,{id:`a-rollout-step-by-step`,children:`A rollout, step by step`}),`
`,t.jsx(l,{title:`One pod replaced with zero failed requests`,height:380,nodes:[{id:`user`,label:`Users`,sub:`steady traffic`,x:8,y:50,kind:`user`},{id:`lb`,label:`Ingress`,sub:`endpoint list`,x:32,y:50,kind:`lb`},{id:`old`,label:`Pod v1`,sub:`being replaced`,x:62,y:22,kind:`service`},{id:`new`,label:`Pod v2`,sub:`surge pod`,x:62,y:80,kind:`service`},{id:`ctl`,label:`Deployment ctl`,sub:`maxUnavailable 0`,x:90,y:50,kind:`worker`},{id:`syn`,label:`Synthetic probe`,sub:`every 5s`,x:8,y:12,kind:`external`}],steps:[{from:`ctl`,to:`new`,label:`create surge pod v2`,detail:`maxSurge allows one extra pod, so capacity goes to 13 instead of dropping to 11. The new pod starts, its startup probe holds off liveness.`},{from:`new`,to:`new`,label:`warm pools, load config, ready`,tone:`ok`,detail:`Readiness returns 200 only after the DB pool and config are loaded. minReadySeconds then waits 10 more seconds to catch an early crash.`},{from:`lb`,to:`new`,label:`added to endpoints, slow start`,detail:`The ingress begins routing to v2, ramping its share so a cold JIT and empty cache do not get a full share at once.`},{from:`ctl`,to:`old`,label:`terminate v1: preStop sleep 10s`,tone:`warn`,detail:`Endpoint removal and preStop start at the same time. The pod keeps serving while every proxy learns it is leaving.`},{from:`lb`,to:`old`,label:`removed from endpoints`,detail:`Within a few seconds no new requests are routed to v1. Requests already in flight continue.`},{from:`old`,to:`old`,label:`SIGTERM: finish in-flight, exit 0`,tone:`ok`,detail:`After preStop, the app stops accepting, completes in-flight requests, closes keep-alive and DB connections, and exits well within the 45 second grace period.`},{from:`syn`,to:`lb`,label:`checkout journey: 200, p99 normal`,tone:`ok`,detail:`Synthetic checks running throughout show no errors. Metrics split by version show v2 error rate equal to v1.`},{from:`ctl`,to:`ctl`,label:`repeat for remaining 11 pods`,detail:`The controller repeats until all pods run v2. If a new pod never becomes ready, the rollout stalls safely with full v1 capacity, and progressDeadlineSeconds flags it.`}]}),`
`,t.jsx(n.h2,{id:`the-checklist`,children:`The checklist`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Area`}),t.jsx(n.th,{children:`Requirement`}),t.jsx(n.th,{children:`Failure if missed`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Readiness`}),t.jsx(n.td,{children:`Probe reflects ability to serve, not downstream health`}),t.jsx(n.td,{children:`Traffic to unready pods, or fleet-wide unready on a DB blip`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Draining`}),t.jsx(n.td,{children:`preStop delay plus graceful SIGTERM handling`}),t.jsx(n.td,{children:`502s and reset connections on every pod replacement`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Grace period`}),t.jsx(n.td,{children:`Longer than preStop plus slowest normal request`}),t.jsx(n.td,{children:`In-flight requests SIGKILLed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Capacity`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`maxUnavailable: 0`}),`, surge headroom, PDB`]}),t.jsx(n.td,{children:`Overload during rollout or node drains`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Warm-up`}),t.jsx(n.td,{children:`Slow start or pre-warm before ready`}),t.jsx(n.td,{children:`Latency spike after each new pod`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`API compatibility`}),t.jsx(n.td,{children:`Additive changes, tolerant readers`}),t.jsx(n.td,{children:`Errors between mixed versions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clients`}),t.jsx(n.td,{children:`Old SPA tabs and app versions keep working, old assets retained`}),t.jsx(n.td,{children:`Broken pages mid-deploy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sessions`}),t.jsx(n.td,{children:`Shared or stateless, versioned format`}),t.jsx(n.td,{children:`Users logged out`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Long connections`}),t.jsx(n.td,{children:`Gradual drain, reconnect with jitter and resume`}),t.jsx(n.td,{children:`Reconnect storm`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache`}),t.jsx(n.td,{children:`Versioned keys, DB sized for cold cache`}),t.jsx(n.td,{children:`Deserialisation errors or DB overload`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Schema`}),t.jsx(n.td,{children:`Expand and contract, decoupled from deploy`}),t.jsx(n.td,{children:`Old code fails on new schema`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Config`}),t.jsx(n.td,{children:`Validated, progressive, last known good`}),t.jsx(n.td,{children:`Fleet-wide outage from one bad value`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verification`}),t.jsx(n.td,{children:`Synthetic checks and per-version metrics, automated abort`}),t.jsx(n.td,{children:`Downtime you never notice until users complain`})]})]})]}),`
`,t.jsx(o,{items:[{value:`5-15 s`,label:`common preStop delay to cover endpoint propagation`},{value:`30 s`,label:`Kubernetes default terminationGracePeriodSeconds`},{value:`25%`,label:`Kubernetes default maxSurge and maxUnavailable`},{value:`0`,label:`maxUnavailable for no capacity loss`},{value:`minutes`,label:`grace periods often needed for WebSocket tiers`},{value:`2 versions`,label:`minimum that must interoperate: N and N-1`}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Deploy any time, including peak hours, without user impact`,`Encourages small, frequent releases`,`Rollback uses the same safe path as rollout`,`Protects error budgets from routine change`],cons:[`Requires discipline across APIs, schema, caches and clients`,`Mixed-version windows add testing combinations`,`Surge capacity and long grace periods cost resources and time`,`Stateful and long-connection services need extra engineering`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for any user-facing or service-to-service API with availability targets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Relax`}),` for internal batch jobs or admin tools where a short maintenance window is acceptable and far cheaper.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use recreate or a maintenance window`}),` when two versions genuinely cannot coexist (some single-writer legacy systems), and say so explicitly rather than pretending a rolling update is safe.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Make every change `,t.jsx(n.strong,{children:`N-1 compatible`}),` by default; treat breaking changes as multi-release projects.`]}),`
`,t.jsx(n.li,{children:`Standardise probes, preStop and grace periods in a shared Helm chart or platform template, so every service gets them.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load test the deploy`}),`: run traffic while rolling out in staging, and fail the pipeline on any error.`]}),`
`,t.jsxs(n.li,{children:[`Watch metrics `,t.jsx(n.strong,{children:`by version`}),` during rollouts.`]}),`
`,t.jsxs(n.li,{children:[`Decouple `,t.jsx(n.strong,{children:`deploy from release`}),` with flags, and `,t.jsx(n.strong,{children:`schema from code`}),` with expand and contract.`]}),`
`,t.jsx(n.li,{children:`Keep old static assets and old message consumers around longer than you think.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No preStop delay`}),`, so each replaced pod produces a burst of 502s.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Readiness checks the database`}),`, so a DB failover marks every pod unready simultaneously.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grace period shorter than the longest request`}),`, killing uploads and long queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:t.jsx(n.code,{children:`maxUnavailable: 25%`})}),` on a service already running hot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deleting old assets on deploy`}),`, breaking every open browser tab.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache format change without versioned keys`}),`, causing errors in whichever version reads the other's data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pushing config fleet-wide at once`}),`, a common root cause in large public outages.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud load balancers`}),` such as AWS ALB and NLB expose a deregistration delay (connection draining) setting for exactly this reason, defaulting to several minutes on ALB target groups.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Envoy`}),` and service meshes built on it support graceful draining and slow-start for new endpoints.`]}),`
`,t.jsx(n.li,{children:`Several widely discussed large outages, including Cloudflare's 2019 WAF incident, were triggered by a global configuration push rather than a code deploy, which is why progressive config rollout is now common advice.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native sidecar containers`}),` in Kubernetes allow sidecars such as proxies to start before and stop after the main container, removing a long-standing source of shutdown errors in meshes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`preStop sleep action`}),` is supported natively in recent Kubernetes versions, so images without a shell can still delay shutdown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Progressive config delivery`}),`: config and flag systems increasingly support staged rollouts with automatic rollback, matching what code deploys already have.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automated canary analysis`}),` is becoming a default in platform templates rather than an advanced add-on (see `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),`).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Zero-downtime deploy`,tagline:`No errors while replacing versions`,points:[`Draining, readiness, surge`,`Mixed-version compatibility`,`Applies to every strategy`,`Measured by synthetic checks`]},{title:`Graceful shutdown`,tagline:`One instance leaving cleanly`,points:[`SIGTERM handling`,`Finish in-flight work`,`A building block of zero downtime`,`Also needed for autoscaling and node drains`]},{title:`Progressive delivery`,tagline:`Limit blast radius of a bad version`,points:[`Canary, waves, analysis`,`Catches bugs, not just restarts`,`Automated abort`,`Builds on zero-downtime mechanics`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Zero-downtime deployment is like `,t.jsx(n.strong,{children:`changing the crew of a restaurant during dinner service`}),`. New cooks arrive and set up their stations before anyone leaves (surge). The host stops seating tables in a section before that waiter goes home (draining), and the waiter finishes serving the tables they already have (in-flight requests). The new cooks must use the same recipes and the same menu numbers (compatibility), because diners ordered from the old menu. And a manager who keeps tasting dishes from the pass (synthetic checks) knows whether service was really uninterrupted.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`You have a rolling update with readiness probes, yet you see 502s during every deploy. Why?`,children:t.jsxs(n.p,{children:[`Most likely the `,t.jsx(n.strong,{children:`endpoint removal race`}),`: when a pod is terminated, SIGTERM and removal from load balancer endpoints happen in parallel, and the proxies learn about removal a few seconds later. If the app stops accepting on SIGTERM, requests routed in those seconds fail. Fix with a `,t.jsx(n.strong,{children:`preStop sleep`}),`, graceful SIGTERM handling that drains in-flight requests, a grace period longer than both, and LB deregistration delay. Other causes: keep-alive connections reused after the server closes them, `,t.jsx(n.code,{children:`maxUnavailable`}),` reducing capacity, or new pods marked ready before they can actually serve.`]})}),`
`,t.jsx(c,{q:`What should a readiness probe check, and what should it not check?`,children:t.jsxs(n.p,{children:[`It should check that `,t.jsx(n.strong,{children:`this instance`}),` can serve a request now: the server is listening, required config is loaded, connection pools are initialised, and warm-up is done if needed. It should not deeply check shared dependencies like the database or downstream services, because a blip there would make every pod unready at the same moment and turn a partial problem into a total outage. Handle dependency failures with timeouts, circuit breakers and degraded responses instead. Liveness should be even narrower: is the process stuck.`]})}),`
`,t.jsx(c,{q:`How do maxSurge, maxUnavailable and minReadySeconds interact?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`maxSurge`}),` is how many pods above `,t.jsx(n.code,{children:`replicas`}),` may exist; `,t.jsx(n.code,{children:`maxUnavailable`}),` is how many below `,t.jsx(n.code,{children:`replicas`}),` may be unavailable. With `,t.jsx(n.code,{children:`maxUnavailable: 0`}),` and `,t.jsx(n.code,{children:`maxSurge: 25%`}),` on 12 replicas, Kubernetes creates up to 3 new pods, waits for them to become available, then removes 3 old ones, never dropping below 12. `,t.jsx(n.code,{children:`minReadySeconds`}),` defines "available": a pod must stay ready that long before it counts, which catches pods that crash shortly after start. Higher surge is faster but needs spare cluster capacity.`]})}),`
`,t.jsx(c,{q:`How do you deploy a WebSocket service without disconnecting everyone at once?`,children:t.jsxs(n.p,{children:[`Drain gradually. On SIGTERM, stop accepting new connections, then close existing ones in batches over a long grace period, ideally sending an application-level reconnect message first. Clients reconnect with `,t.jsx(n.strong,{children:`jittered exponential backoff`}),` and `,t.jsx(n.strong,{children:`resume`}),` from the last acknowledged sequence number so no messages are lost. Keep surge capacity so the remaining pods can absorb reconnects. Roll out slowly, a few pods at a time. For gRPC streams, use GOAWAY and a max connection age to rebalance.`]})}),`
`,t.jsx(c,{q:`What does backward compatibility mean in practice during a rolling deploy?`,children:t.jsx(n.p,{children:`Both versions serve the same traffic and share the same database, caches and queues. So v2 must accept requests from v1 clients, v1 must tolerate responses or messages produced by v2 (in case of rollback or mixed routing), both must work with the current schema, and cache entries written by one must be readable by the other or isolated with versioned keys. Practically: additive API changes, tolerant readers, explicit handling of unknown enum values, expand and contract for schema, and removals only in a later release.`})}),`
`,t.jsx(c,{q:`How would you prove a deploy had zero downtime?`,children:t.jsxs(n.p,{children:[`Measure from the user's side and the edge. Run `,t.jsx(n.strong,{children:`synthetic probes`}),` of key journeys every few seconds from outside, look at load balancer 5xx and connection reset counts and latency percentiles during the rollout window, and split service metrics by version. In staging, run a constant load test during the deploy and assert zero failed requests as a pipeline gate. Automated canary analysis catches regressions in the new version itself.`]})}),`
`,t.jsx(c,{q:`A single-page app breaks for some users right after every deploy. What is happening?`,children:t.jsxs(n.p,{children:[`Classic `,t.jsx(n.strong,{children:`version skew`}),`. Users with the old page loaded request JavaScript chunks by their old hashed names, which the deploy deleted, or call APIs that changed shape. Fix by keeping old static assets available for a retention period (upload new assets alongside old ones in the CDN or object store), keeping APIs backward compatible, and detecting stale clients via a version header so the app can prompt a reload or handle errors loading chunks by refreshing.`]})}),`
`,t.jsx(c,{q:`Your service has local in-memory sessions. How do you make deploys zero downtime?`,children:t.jsx(n.p,{children:`Move session state out of the process: into a shared store such as Redis with replication, or into a signed, encrypted token the client holds. Sticky sessions alone are not enough because the sticky pod still gets replaced. Version the session format so both old and new code read it, otherwise a rollback logs everyone out. As an interim step, drain sticky pods slowly so most sessions expire naturally before the pod leaves.`})}),`
`,t.jsx(c,{q:`How do config changes cause outages, and how do you make them safe?`,children:t.jsxs(n.p,{children:[`Config often bypasses the code pipeline and is pushed to the whole fleet at once, so one bad value (a regex, a limit, a routing rule) hits everything simultaneously. Make config changes go through `,t.jsx(n.strong,{children:`review and validation`}),` in CI, `,t.jsx(n.strong,{children:`progressive rollout`}),` to a canary instance, cell or region first with health checks, `,t.jsx(n.strong,{children:`last known good`}),` fallback if parsing fails, and audit logging. Keep config and code changes in separate releases so the cause of a regression is clear.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Zero downtime is an `,t.jsx(n.strong,{children:`end-to-end property`}),`, not a rollout setting. Get the instance lifecycle right (`,t.jsx(n.strong,{children:`truthful readiness, preStop drain, graceful SIGTERM, enough grace and surge`}),`), keep every shared contract `,t.jsx(n.strong,{children:`N-1 compatible`}),` (APIs, messages, schema, caches, sessions, static assets), handle `,t.jsx(n.strong,{children:`long connections`}),` with gradual drain and resumable reconnects, roll out `,t.jsx(n.strong,{children:`config`}),` like code, and `,t.jsx(n.strong,{children:`measure`}),` with synthetic checks so you know it worked.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};