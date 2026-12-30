import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Graceful Shutdown & Connection Draining`,summary:`What really happens when a pod or VM is told to stop: the SIGTERM lifecycle, the endpoint removal race, preStop hooks, probes, draining keep-alive, gRPC and WebSocket connections, in-flight jobs, and load balancer deregistration delay.`,level:`Intermediate`,tags:[`graceful shutdown`,`connection draining`,`SIGTERM`,`preStop`,`readiness probe`,`liveness probe`,`Kubernetes`,`GOAWAY`,`keep-alive`,`deregistration delay`],order:5};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Graceful shutdown`}),` means an instance stops receiving `,t.jsx(n.strong,{children:`new`}),` work, finishes or hands back the work it already has, and only then exits. In Kubernetes the signal is `,t.jsx(n.strong,{children:`SIGTERM`}),`, but endpoint removal happens `,t.jsx(n.strong,{children:`in parallel`}),`, not before it, so a naive server that exits immediately drops requests on every deploy. The standard fix is: a short `,t.jsx(n.strong,{children:`preStop sleep`}),` so load balancers stop routing, then `,t.jsx(n.strong,{children:`stop accepting`}),`, `,t.jsx(n.strong,{children:`drain`}),` in-flight requests and long-lived connections, `,t.jsx(n.strong,{children:`nack or finish`}),` queue messages, and exit before `,t.jsx(n.strong,{children:`terminationGracePeriodSeconds`}),` runs out.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graceful shutdown`}),`: an orderly stop in which a process refuses new work, completes or safely abandons in-flight work, releases resources (connections, locks, leases), and exits with a clean status.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection draining`}),`: the load balancer or proxy side of the same idea: stop sending new requests or connections to a target, but let existing ones finish for a bounded time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grace period`}),`: the maximum time the platform waits between the polite signal (SIGTERM) and the forced kill (SIGKILL). In Kubernetes this is `,t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),`, 30 seconds by default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hard shutdown`}),`: SIGKILL, OOM kill, node crash or power loss. No code runs. Your design must survive it anyway, which is why graceful shutdown is an optimisation on top of idempotency and retries, not a replacement.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Every rolling update, autoscaler scale-in, node drain, spot interruption and blue-green cutover terminates instances. If shutdown is not graceful, every one of those normal operations produces a small burst of errors. This is the hidden prerequisite for `,t.jsx(n.a,{href:`#/delivery/zero-downtime-deployments`,children:`Zero-Downtime Deployments`}),` and for the strategies in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deploys should be invisible.`}),` A service that deploys 20 times a day and drops 0.1% of requests for 10 seconds each time burns error budget for nothing (see `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and Error Budgets`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autoscaling is constant churn.`}),` Scale-in events happen all day; each one is a shutdown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-lived connections amplify the problem.`}),` A WebSocket or gRPC stream can live for hours. Killing it abruptly forces thousands of clients to reconnect at the same moment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Background work can be lost or duplicated.`}),` A worker killed halfway through a job may leave a half-written file, a held lock or a message that is redelivered and processed twice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviewers love it.`}),` "How do you deploy without dropping requests?" is a common follow-up, and the endpoint removal race is the detail that separates people who have run production Kubernetes from those who have not.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-kubernetes-termination-sequence`,children:`The Kubernetes termination sequence`}),`
`,t.jsxs(n.p,{children:[`When a pod is deleted (by a rollout, scale-in or `,t.jsx(n.code,{children:`kubectl drain`}),`), two things start `,t.jsx(n.strong,{children:`at the same time`}),`:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`kubelet`}),` on the node runs the container's `,t.jsx(n.code,{children:`preStop`}),` hook (if any), then sends `,t.jsx(n.strong,{children:`SIGTERM`}),` to PID 1 in each container, then waits up to `,t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),` (counted from the start of termination, including preStop time) before sending `,t.jsx(n.strong,{children:`SIGKILL`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`control plane`}),` marks the pod as terminating. The EndpointSlice controller removes the pod from Service endpoints. Every `,t.jsx(n.strong,{children:`kube-proxy`}),`, ingress controller, service mesh sidecar and cloud load balancer controller then has to `,t.jsx(n.strong,{children:`observe`}),` that change and reprogram itself.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Path 2 is eventually consistent and can take from milliseconds to several seconds, depending on cluster size, controller load and how the load balancer is wired. Path 1 is nearly instant. So if your app exits on SIGTERM, there is a window in which routers still send traffic to a process that is gone.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two independent paths start when a pod is deleted
sequenceDiagram
  autonumber
  participant API as API server
  participant K as Kubelet
  participant P as Pod
  participant E as EndpointSlice controller
  participant LB as kube-proxy / ingress / LB
  API->>K: pod marked Terminating
  API->>E: pod marked Terminating
  K->>P: run preStop hook, sleep 10s
  E->>LB: remove pod from endpoints
  LB->>LB: reprogram routes, takes seconds
  Note over P: still serving traffic during preStop
  K->>P: SIGTERM after preStop
  P->>P: stop accepting, drain in-flight
  P-->>K: exit 0
  Note over K: SIGKILL only if grace period expires
`})}),`
`,t.jsx(n.h3,{id:`the-endpoint-removal-race-and-the-prestop-sleep`,children:`The endpoint removal race and the preStop sleep`}),`
`,t.jsxs(n.p,{children:[`The widely used fix is a `,t.jsx(n.strong,{children:`preStop sleep`}),`: delay SIGTERM long enough that every router has stopped sending new traffic. The pod keeps serving normally during the sleep.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  template:
    spec:
      terminationGracePeriodSeconds: 45
      containers:
        - name: orders
          image: registry.example.com/orders:1.42.0
          lifecycle:
            preStop:
              sleep:
                seconds: 10
          readinessProbe:
            httpGet: { path: /readyz, port: 8080 }
            periodSeconds: 5
            failureThreshold: 2
          livenessProbe:
            httpGet: { path: /livez, port: 8080 }
            periodSeconds: 10
            failureThreshold: 3
          startupProbe:
            httpGet: { path: /livez, port: 8080 }
            periodSeconds: 5
            failureThreshold: 30
`})}),`
`,t.jsx(n.p,{children:`Notes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The native `,t.jsx(n.code,{children:`sleep`}),` lifecycle action is newer Kubernetes behaviour. On older clusters teams use `,t.jsx(n.code,{children:`exec: command: ["sleep", "10"]`}),`, which requires a `,t.jsx(n.code,{children:`sleep`}),` binary in the image (distroless images may not have one).`]}),`
`,t.jsxs(n.li,{children:[`Budget the grace period: `,t.jsx(n.strong,{children:`preStop sleep + longest expected drain + margin`}),`. Here 10 s + about 25 s drain + margin fits in 45 s.`]}),`
`,t.jsx(n.li,{children:`The sleep is a pragmatic workaround for an eventually consistent system, not a guarantee. Measure how long your ingress or cloud load balancer actually takes to stop routing.`}),`
`]}),`
`,t.jsx(n.h3,{id:`readiness-liveness-and-startup-probes`,children:`Readiness, liveness and startup probes`}),`
`,t.jsx(n.p,{children:`The three probes answer different questions and are frequently confused:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Probe`}),t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`On failure`}),t.jsx(n.th,{children:`Use during shutdown`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Readiness`}),t.jsx(n.td,{children:`Should this pod receive traffic right now?`}),t.jsx(n.td,{children:`Removed from Service endpoints, not restarted`}),t.jsx(n.td,{children:`Fail it on SIGTERM so routers that poll health see the pod as not ready`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Liveness`}),t.jsx(n.td,{children:`Is the process stuck beyond recovery?`}),t.jsx(n.td,{children:`Container is restarted`}),t.jsx(n.td,{children:`Keep it passing while draining, or the kubelet may restart a pod that is draining normally`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Startup`}),t.jsx(n.td,{children:`Has the app finished booting?`}),t.jsx(n.td,{children:`Container restarted after the threshold`}),t.jsx(n.td,{children:`Not relevant; it protects slow starts from liveness kills`})]})]})]}),`
`,t.jsx(n.p,{children:`Important details:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A terminating pod is already removed from endpoints regardless of readiness, so failing readiness on SIGTERM mainly helps `,t.jsx(n.strong,{children:`external`}),` load balancers that do their own health checks against the pod (for example a cloud load balancer targeting pod IPs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Liveness probes must not check dependencies.`}),` If the database is down and liveness checks it, every pod restarts at once, which turns a dependency outage into a total outage. Check dependencies, if at all, in readiness.`]}),`
`,t.jsx(n.li,{children:`Readiness checks run all the time, not only at shutdown. A pod that is overloaded can fail readiness to shed load, but if all pods do so together, the service has zero endpoints. Be conservative.`}),`
`]}),`
`,t.jsx(n.h3,{id:`draining-http-keep-alive-connections`,children:`Draining HTTP keep-alive connections`}),`
`,t.jsx(n.p,{children:`HTTP/1.1 clients and proxies reuse connections. "Stop accepting new connections" is not enough, because existing keep-alive connections will keep bringing new requests. Correct draining:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Close the `,t.jsx(n.strong,{children:`listener`}),` so no new TCP connections are accepted.`]}),`
`,t.jsxs(n.li,{children:[`For each idle keep-alive connection, close it now. For each busy connection, let the current request finish and respond with `,t.jsx(n.code,{children:`Connection: close`}),` so the client opens a new connection (which will land on another pod).`]}),`
`,t.jsx(n.li,{children:`Wait for in-flight requests to finish, with a deadline shorter than the remaining grace period.`}),`
`,t.jsx(n.li,{children:`Force-close whatever is left, flush telemetry, exit.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Go's `,t.jsx(n.code,{children:`http.Server.Shutdown`}),` does steps 1 to 3. Node's `,t.jsx(n.code,{children:`server.close()`}),` stops the listener and waits for connections; `,t.jsx(n.code,{children:`server.closeIdleConnections()`}),` and `,t.jsx(n.code,{children:`server.closeAllConnections()`}),` (available in recent Node versions) handle idle and leftover sockets.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Draining a keep-alive connection without dropping a request
sequenceDiagram
  autonumber
  participant LB as Load balancer
  participant S as Server pod
  LB->>S: GET /a on reused connection
  Note over S: SIGTERM arrives, draining starts
  S-->>LB: 200 with Connection close
  S->>S: close that socket after response
  S->>S: close idle sockets immediately
  LB->>LB: open new connection to another pod
  Note over S: wait for last in-flight request
  S->>S: exit before grace period ends
`})}),`
`,t.jsx(n.h3,{id:`http2-and-grpc-goaway`,children:`HTTP/2 and gRPC: GOAWAY`}),`
`,t.jsxs(n.p,{children:[`HTTP/2 multiplexes many streams over one long-lived connection, so "close the connection after this response" does not work. The protocol has a dedicated frame: `,t.jsx(n.strong,{children:`GOAWAY`}),`. The server sends it with the ID of the last stream it will process; the client must open new streams on a `,t.jsx(n.strong,{children:`new connection`}),` while existing streams finish. gRPC servers implement this as `,t.jsx(n.strong,{children:`graceful stop`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Go: `,t.jsx(n.code,{children:`grpcServer.GracefulStop()`}),` sends GOAWAY, stops accepting new RPCs, and blocks until in-flight RPCs finish. Wrap it with a timeout and fall back to `,t.jsx(n.code,{children:`Stop()`}),`.`]}),`
`,t.jsx(n.li,{children:`Long-lived server streams never "finish" by themselves. The server must cancel them (or send an application-level "reconnect" message) once the drain deadline is near.`}),`
`,t.jsxs(n.li,{children:[`gRPC servers can also set `,t.jsx(n.strong,{children:`MaxConnectionAge`}),` and `,t.jsx(n.strong,{children:`MaxConnectionAgeGrace`}),` keepalive options so connections are recycled periodically, which keeps client-side load balancing fresh even without deploys.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`websockets-and-other-long-lived-connections`,children:`WebSockets and other long-lived connections`}),`
`,t.jsx(n.p,{children:`A WebSocket can live for hours, much longer than any sensible grace period. You cannot wait for clients to leave; you must move them:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Stop accepting new upgrades and fail readiness.`}),`
`,t.jsxs(n.li,{children:[`Send each client an application-level "reconnect" message or a close frame with code `,t.jsx(n.strong,{children:`1001 (going away)`}),` or `,t.jsx(n.strong,{children:`1012 (service restart)`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spread the closes`}),` over the drain window with jitter, instead of closing 50,000 sockets in one millisecond.`]}),`
`,t.jsxs(n.li,{children:[`Clients reconnect with `,t.jsx(n.strong,{children:`exponential backoff and jitter`}),`, resume from the last acknowledged message ID, and land on healthy pods.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),` for session resumption and connection state.`]}),`
`,t.jsx(n.h3,{id:`in-flight-jobs-and-queue-consumers`,children:`In-flight jobs and queue consumers`}),`
`,t.jsx(n.p,{children:`Workers have no load balancer; their "traffic" is pulled from a queue. Draining means:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stop pulling`}),` new messages immediately on SIGTERM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Finish`}),` messages already in progress if they fit inside the grace period, then `,t.jsx(n.strong,{children:`ack`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Nack or release`}),` messages that cannot finish, so the broker redelivers them to another worker right away rather than after a long visibility timeout. Kafka consumers should `,t.jsx(n.strong,{children:`commit offsets`}),` for completed work and leave the group cleanly so rebalancing starts immediately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpoint`}),` long jobs (video transcodes, batch exports) so a restart resumes rather than starts over.`]}),`
`,t.jsxs(n.li,{children:[`Assume `,t.jsx(n.strong,{children:`at-least-once delivery`}),`: a SIGKILL or node crash can always cause a redelivery, so handlers must be idempotent (see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),` and `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`Message Queues`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`load-balancer-deregistration-delay`,children:`Load balancer deregistration delay`}),`
`,t.jsx(n.p,{children:`Cloud load balancers have their own draining setting, separate from Kubernetes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS`}),` target groups have a `,t.jsx(n.strong,{children:`deregistration delay`}),` (connection draining), 300 seconds by default. During it, the target receives no new requests but existing connections may continue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Cloud`}),` backend services have `,t.jsx(n.strong,{children:`connection draining timeout`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Envoy`}),` and many proxies support draining listeners and honour health checks and GOAWAY.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The pod's grace period and the load balancer's draining timeout must agree. If the load balancer keeps sending traffic for 15 seconds after the target is deregistered, but the pod exits after 5, requests fail. If the load balancer waits 300 seconds but the pod is gone after 30, the delay is merely slow for deploys. A common practice is to lower the deregistration delay to something close to the pod's grace period.`}),`
`,t.jsx(n.h3,{id:`putting-the-timeline-together`,children:`Putting the timeline together`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Shutdown states for one instance
stateDiagram-v2
  [*] --> Serving
  Serving --> PreStop: pod deleted
  PreStop: preStop sleep, still serving
  PreStop --> Draining: SIGTERM
  Draining: listener closed, readiness failing
  Draining --> Flushing: in-flight done
  Draining --> Forced: drain deadline hit
  Flushing: flush logs, metrics, close pools
  Forced: cancel leftovers, nack jobs
  Forced --> Flushing
  Flushing --> Exited
  Exited --> [*]
  PreStop --> Killed: grace period exceeded
  Draining --> Killed: grace period exceeded
  Killed: SIGKILL, no cleanup
  Killed --> [*]
`})}),`
`,t.jsx(l,{title:`A pod shuts down during a rolling update`,height:380,nodes:[{id:`api`,label:`API server`,sub:`rollout controller`,x:12,y:16,kind:`external`},{id:`kubelet`,label:`Kubelet`,sub:`node-3`,x:45,y:16,kind:`worker`},{id:`ing`,label:`Ingress`,sub:`Envoy-based`,x:12,y:76,kind:`lb`},{id:`old`,label:`orders pod A`,sub:`v1, terminating`,x:50,y:76,kind:`service`},{id:`new`,label:`orders pod B`,sub:`v2, ready`,x:85,y:76,kind:`service`},{id:`q`,label:`Job queue`,sub:`in-flight messages`,x:85,y:16,kind:`queue`}],steps:[{from:`api`,to:`kubelet`,label:`delete pod A`,detail:`Pod B passed readiness, so the rolling update deletes pod A. Both the kubelet and the endpoint controller see this at roughly the same time.`},{from:`kubelet`,to:`old`,label:`preStop: sleep 10s`,detail:`Pod A keeps serving normally. SIGTERM has not been sent yet. This sleep covers the endpoint propagation race.`},{from:`api`,to:`ing`,label:`endpoints: remove pod A`,tone:`warn`,detail:`The ingress reprograms its upstream list a few seconds later. Any request it sends to pod A in this window still succeeds because pod A is alive.`},{from:`ing`,to:`new`,label:`new requests go to pod B`,tone:`ok`,detail:`After propagation, no new requests reach pod A.`},{from:`kubelet`,to:`old`,label:`SIGTERM`,detail:`The app fails readiness, closes its listener, and starts draining. Idle keep-alive connections are closed, busy ones get Connection: close.`},{from:`old`,to:`q`,label:`stop pulling, nack 2 jobs`,detail:`The worker loop inside pod A stops fetching. Two jobs that would not finish in time are released so another worker picks them up immediately.`},{from:`old`,to:`old`,label:`in-flight requests finish`,tone:`ok`,detail:`The last slow request completes 4 seconds later. Logs and metrics are flushed, database pools closed.`},{from:`old`,to:`kubelet`,label:`exit 0 at 15s of 45s`,tone:`ok`,detail:`The process exits well inside the grace period, so SIGKILL is never needed. Zero requests were dropped.`}]}),`
`,t.jsx(n.h2,{id:`code-examples`,children:`Code examples`}),`
`,t.jsx(n.h3,{id:`go-http-server-with-signal-handling-and-a-deadline`,children:`Go: HTTP server with signal handling and a deadline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os/signal"
	"sync/atomic"
	"syscall"
	"time"
)

func main() {
	var shuttingDown atomic.Bool

	mux := http.NewServeMux()
	mux.HandleFunc("/livez", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK) // never checks dependencies
	})
	mux.HandleFunc("/readyz", func(w http.ResponseWriter, _ *http.Request) {
		if shuttingDown.Load() {
			w.WriteHeader(http.StatusServiceUnavailable)
			return
		}
		w.WriteHeader(http.StatusOK)
	})
	mux.HandleFunc("/orders", handleOrders)

	srv := &http.Server{Addr: ":8080", Handler: mux, ReadHeaderTimeout: 5 * time.Second}

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGTERM, syscall.SIGINT)
	defer stop()

	go func() {
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Fatalf("listen: %v", err)
		}
	}()

	<-ctx.Done() // SIGTERM arrives after the preStop sleep
	shuttingDown.Store(true)
	log.Println("draining")

	// Leave headroom below terminationGracePeriodSeconds for flushing.
	drainCtx, cancel := context.WithTimeout(context.Background(), 25*time.Second)
	defer cancel()
	if err := srv.Shutdown(drainCtx); err != nil {
		log.Printf("forced close after deadline: %v", err)
		_ = srv.Close()
	}
	flushTelemetry()
	closeDBPool()
	log.Println("exited cleanly")
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`Shutdown`}),` closes listeners, closes idle connections and waits for active ones. It does `,t.jsx(n.strong,{children:`not`}),` wait for hijacked connections such as WebSockets; track and close those yourself (`,t.jsx(n.code,{children:`srv.RegisterOnShutdown`}),` is a convenient hook).`]}),`
`,t.jsx(n.h3,{id:`go-grpc-graceful-stop-with-fallback`,children:`Go: gRPC graceful stop with fallback`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`func stopGRPC(s *grpc.Server, timeout time.Duration) {
	done := make(chan struct{})
	go func() {
		s.GracefulStop() // sends GOAWAY, waits for in-flight RPCs
		close(done)
	}()
	select {
	case <-done:
	case <-time.After(timeout):
		s.Stop() // cancels remaining streams
	}
}
`})}),`
`,t.jsx(n.h3,{id:`nodejs-http-server-plus-a-queue-consumer`,children:`Node.js: HTTP server plus a queue consumer`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`import http from 'node:http';

let shuttingDown = false;
let inFlightJobs = 0;

const server = http.createServer((req, res) => {
  if (req.url === '/readyz') {
    res.statusCode = shuttingDown ? 503 : 200;
    return res.end();
  }
  if (shuttingDown) res.setHeader('Connection', 'close');
  handle(req, res);
});
server.keepAliveTimeout = 65_000; // longer than the upstream LB idle timeout
server.listen(8080);

const consumer = startConsumer(async (msg) => {
  inFlightJobs++;
  try {
    await processIdempotently(msg);
    await msg.ack();
  } finally {
    inFlightJobs--;
  }
});

async function shutdown(signal: string) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(\`received \${signal}, draining\`);

  const hardDeadline = setTimeout(() => {
    console.error('drain deadline hit, forcing exit');
    server.closeAllConnections();
    process.exit(1);
  }, 25_000);

  await consumer.pause(); // stop fetching new messages
  await new Promise<void>((resolve) => {
    server.close(() => resolve()); // stop listener, wait for open sockets
    server.closeIdleConnections();
  });
  while (inFlightJobs > 0) await new Promise((r) => setTimeout(r, 100));
  await consumer.close(); // commit offsets, leave group
  await flushTelemetry();
  clearTimeout(hardDeadline);
  process.exit(0);
}

process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.code,{children:`keepAliveTimeout`}),` line addresses a classic bug: if the Node server closes idle connections `,t.jsx(n.strong,{children:`before`}),` the load balancer does, the load balancer may send a request on a socket the server just closed and return a 502. Keep the server's idle timeout longer than the load balancer's.`]}),`
`,t.jsx(n.h2,{id:`common-container-pitfalls`,children:`Common container pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Your app is not PID 1.`}),` `,t.jsx(n.code,{children:`CMD npm start`}),` or a shell-form `,t.jsx(n.code,{children:`CMD node server.js`}),` runs a shell or npm as PID 1, which may not forward SIGTERM. Use exec form (`,t.jsx(n.code,{children:`CMD ["node", "server.js"]`}),`) or a tiny init such as `,t.jsx(n.code,{children:`tini`}),` or `,t.jsx(n.code,{children:`dumb-init`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PID 1 has no default signal handlers.`}),` In Linux, a process running as PID 1 ignores SIGTERM unless it installs a handler. Without one, the container waits the full grace period and is killed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sidecars die first.`}),` If a service mesh sidecar exits before your app, in-flight outbound calls fail. Kubernetes native sidecar containers (init containers with `,t.jsx(n.code,{children:`restartPolicy: Always`}),`) are terminated after the main containers; with older meshes, teams configure the proxy to wait for the app to drain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grace period shorter than preStop plus drain.`}),` The preStop time counts against the grace period. A 30 s grace with a 30 s sleep leaves zero time to drain.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`variants-across-platforms`,children:`Variants across platforms`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Platform`}),t.jsx(n.th,{children:`Polite signal`}),t.jsx(n.th,{children:`Grace window`}),t.jsx(n.th,{children:`Draining mechanism`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kubernetes pod`}),t.jsx(n.td,{children:`SIGTERM after preStop`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),`, default 30 s`]}),t.jsx(n.td,{children:`Endpoint removal, preStop, readiness`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`VM behind cloud LB`}),t.jsx(n.td,{children:`Deregistration, then OS shutdown`}),t.jsx(n.td,{children:`LB deregistration delay, ASG lifecycle hook`}),t.jsx(n.td,{children:`Target draining, lifecycle hooks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spot or preemptible VM`}),t.jsx(n.td,{children:`Interruption notice`}),t.jsx(n.td,{children:`Roughly 2 minutes on AWS Spot, about 30 s on GCP preemptible`}),t.jsx(n.td,{children:`Watch metadata endpoint, drain node`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Serverless functions`}),t.jsx(n.td,{children:`Platform-managed`}),t.jsx(n.td,{children:`Function timeout`}),t.jsx(n.td,{children:`Platform drains; make handlers idempotent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`systemd service`}),t.jsx(n.td,{children:`SIGTERM, configurable`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`TimeoutStopSec`})}),t.jsx(n.td,{children:`App-level drain`})]})]})]}),`
`,t.jsx(o,{items:[{value:`30 s`,label:`Default Kubernetes terminationGracePeriodSeconds`},{value:`5-15 s`,label:`Typical preStop sleep to cover endpoint propagation`},{value:`300 s`,label:`Default AWS target group deregistration delay`},{value:`1001 / 1012`,label:`WebSocket close codes for going away and service restart`},{value:`~2 min`,label:`AWS Spot interruption notice before reclaim`}]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes documentation`}),` explicitly describes pod termination as running preStop and SIGTERM while endpoints are being updated, and recommends preStop hooks for graceful termination. Many ingress controller and service mesh guides recommend a preStop sleep for exactly this race.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Envoy and Istio`}),` support draining listeners on shutdown, and Istio exposes settings to make the sidecar wait for the application during termination.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`gRPC`}),` libraries implement GOAWAY-based graceful stop and connection age limits, which large gRPC users rely on to rotate connections without errors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS Auto Scaling lifecycle hooks`}),` and `,t.jsx(n.strong,{children:`ELB deregistration delay`}),` exist so VMs can finish work before termination. `,t.jsx(n.strong,{children:`Spot interruption notices`}),` give a short warning that tools such as the AWS Node Termination Handler turn into node drains.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Deploys, scale-ins and node drains become invisible to users`,`Fewer duplicate or lost background jobs`,`Avoids reconnect storms for long-lived connections`,`Clean release of locks, leases and connection pools`,`Cheap to implement once as a shared library or framework default`],cons:[`Slower rollouts: every pod waits preStop plus drain time`,`preStop sleep is a timing heuristic, not a guarantee`,`Long drains hold capacity and can block node maintenance`,`Hard to test; bugs only show up as small error spikes during deploys`,`Does nothing for crashes or SIGKILL, so idempotency is still required`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always`}),` for request-serving services behind any load balancer, and for queue consumers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Essential`}),` for long-lived connection services (WebSockets, gRPC streams, SSE) and stateful workers with leases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep it simple`}),` for short batch jobs that are idempotent and restartable: catch SIGTERM, stop picking up work, exit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` rely on graceful shutdown for correctness. It reduces errors in the common case; idempotency and retries handle the rest.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Put shutdown handling in a `,t.jsx(n.strong,{children:`shared service framework`}),` so every team gets it by default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Order matters`}),`: fail readiness, wait for routers, close listener, drain requests, stop consumers, close long-lived connections with jitter, flush telemetry, close pools, exit.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`drain deadline`}),` shorter than the grace period, then force-close.`]}),`
`,t.jsxs(n.li,{children:[`Align `,t.jsx(n.strong,{children:`idle timeouts`}),`: server keep-alive timeout greater than LB idle timeout.`]}),`
`,t.jsxs(n.li,{children:[`Align `,t.jsx(n.strong,{children:`LB deregistration delay`}),` with the pod grace period.`]}),`
`,t.jsxs(n.li,{children:[`Make the grace period `,t.jsx(n.strong,{children:`long enough for your slowest legitimate request`}),`, and give long jobs checkpoints.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`PodDisruptionBudgets`}),` so node drains do not take down too many replicas at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test`}),` it: run a load test while doing a rolling restart (`,t.jsx(n.code,{children:`kubectl rollout restart`}),`) and assert zero 5xx responses.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Exiting immediately on SIGTERM, causing 502 and 503 spikes on every deploy.`}),`
`,t.jsx(n.li,{children:`Liveness probes that check databases, causing fleet-wide restart loops.`}),`
`,t.jsx(n.li,{children:`Shell-form entrypoints that swallow signals, so every pod takes the full 30 s and is SIGKILLed.`}),`
`,t.jsx(n.li,{children:`Closing all WebSockets at once and triggering a thundering herd of reconnects.`}),`
`,t.jsx(n.li,{children:`Long visibility timeouts with no explicit nack, so abandoned messages sit invisible for minutes.`}),`
`,t.jsxs(n.li,{children:[`Forgetting that `,t.jsx(n.code,{children:`terminationGracePeriodSeconds`}),` includes the preStop hook time.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native preStop sleep`}),`: Kubernetes added a built-in `,t.jsx(n.code,{children:`sleep`}),` lifecycle action, removing the need for a `,t.jsx(n.code,{children:`sleep`}),` binary in minimal images.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native sidecar containers`}),`: sidecars declared as init containers with `,t.jsx(n.code,{children:`restartPolicy: Always`}),` start before and stop after the main containers, which fixes a long-standing mesh shutdown ordering problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pod readiness gates and load balancer integration`}),`: controllers such as the AWS Load Balancer Controller can make pod readiness depend on the cloud target being healthy, which tightens rollouts with IP-mode targets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graceful node shutdown`}),`: the kubelet can detect a node OS shutdown and terminate pods with their grace periods, instead of pods simply disappearing.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Graceful shutdown`,tagline:`Instance-side`,points:[`Handles SIGTERM inside the process`,`Stops accepting, drains, flushes, exits`,`Bounded by grace period`,`Needed for every instance that stops`]},{title:`Connection draining`,tagline:`Load balancer side`,points:[`Stops routing new requests to a target`,`Lets existing connections finish`,`Configured as deregistration delay or drain timeout`,`Must be aligned with the instance grace period`]},{title:`Zero-downtime deployment`,tagline:`Whole rollout`,points:[`Built on readiness, draining and shutdown`,`Adds surge capacity and rollout pacing`,`Requires backward-compatible changes`,`See the dedicated topic for schema and API concerns`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Graceful shutdown is a `,t.jsx(n.strong,{children:`restaurant closing for the night`}),`. First the host stops seating new guests and flips the sign (readiness fails, endpoints removed). But the sign takes a minute to be noticed, so the door stays unlocked briefly (preStop sleep). Diners already eating finish their meals (draining in-flight requests); people lingering over coffee are politely asked to settle up (closing idle keep-alive and WebSocket connections). Orders in the kitchen that cannot be cooked in time are handed to the sister restaurant down the road (nacking queue messages). Only then does the staff lock up. A `,t.jsx(n.strong,{children:`hard shutdown`}),` is the fire alarm: everyone leaves mid-meal, and the system must cope anyway.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why do some Kubernetes services return errors during every rolling deploy even with readiness probes?`,children:t.jsxs(n.p,{children:[`Because pod termination and endpoint removal happen `,t.jsx(n.strong,{children:`in parallel`}),`. When the pod is deleted, the kubelet sends SIGTERM (after preStop) while the EndpointSlice change still has to propagate to kube-proxy, ingress controllers, mesh sidecars and cloud load balancers. If the app exits on SIGTERM immediately, routers that have not yet updated keep sending traffic to a dead pod, producing connection refused or 502 errors. Readiness probes do not help here because the terminating pod is already being removed; the problem is propagation delay. The fix is a `,t.jsx(n.strong,{children:`preStop sleep`}),` of a few seconds so the pod keeps serving until routers have caught up, followed by a proper drain on SIGTERM, all within a grace period sized for preStop plus drain.`]})}),`
`,t.jsxs(c,{q:`Explain the difference between liveness, readiness and startup probes and how each behaves during shutdown.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Readiness`}),` decides whether the pod is in Service endpoints. Failing it removes traffic without restarting. On SIGTERM it is common to fail readiness so external health-checking load balancers stop routing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Liveness`}),` decides whether the container should be restarted. It must stay passing while draining and should check only the process itself, never dependencies, or a database outage causes fleet-wide restart loops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Startup`}),` protects slow-booting apps: liveness and readiness are not evaluated until startup succeeds.`]}),`
`]}),t.jsx(n.p,{children:`The common mistake is using one endpoint for all three, so a slow dependency triggers restarts instead of temporary traffic removal.`})]}),`
`,t.jsx(c,{q:`How would you drain a gRPC server with long-lived streams?`,children:t.jsxs(n.p,{children:[`Call graceful stop, which sends an HTTP/2 `,t.jsx(n.strong,{children:`GOAWAY`}),` frame: clients stop opening new streams on that connection and reconnect elsewhere, while in-flight unary RPCs complete. Long-lived server or bidirectional streams will not end on their own, so the server must signal them, either by cancelling them near the drain deadline or by sending an application message telling the client to reconnect and resume. Wrap graceful stop in a timeout and fall back to a hard stop before the grace period expires. Independently, set `,t.jsx(n.strong,{children:`MaxConnectionAge`}),` with a grace value so connections are recycled regularly, which keeps client-side load balancing balanced and makes deploy-time draining routine rather than special.`]})}),`
`,t.jsx(c,{q:`You run a WebSocket service with 2 million connections. How do you deploy it without a reconnect storm?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Roll out slowly with a small `,t.jsx(n.strong,{children:`maxUnavailable`}),`, so only a few percent of connections are affected at a time.`]}),`
`,t.jsxs(n.li,{children:[`On SIGTERM, fail readiness, stop accepting upgrades, and close existing sockets `,t.jsx(n.strong,{children:`gradually`}),` over the drain window with jitter, using close code 1001 or 1012 or an application-level reconnect message.`]}),`
`,t.jsx(n.li,{children:`Give a generous grace period for these pods, for example minutes rather than 30 seconds.`}),`
`,t.jsxs(n.li,{children:[`Clients reconnect with `,t.jsx(n.strong,{children:`exponential backoff and jitter`}),` and `,t.jsx(n.strong,{children:`resume`}),` from the last acknowledged message ID, so no messages are lost.`]}),`
`,t.jsx(n.li,{children:`Keep enough surge capacity so remaining pods can absorb reconnects, and monitor connection rate and handshake CPU during the rollout.`}),`
`]})}),`
`,t.jsx(c,{q:`How should a Kafka or SQS consumer handle SIGTERM?`,children:t.jsxs(n.p,{children:[`Stop fetching new messages immediately. Let in-progress messages finish if they fit inside the drain deadline, then ack (SQS delete) or commit offsets (Kafka). For work that cannot finish, `,t.jsx(n.strong,{children:`release it explicitly`}),`: in SQS set the visibility timeout to zero so another consumer picks it up now, in Kafka do not commit the offset and close the consumer so the group rebalances promptly. Long jobs should checkpoint progress. Because SIGKILL or a node crash can always interrupt processing, handlers must be `,t.jsx(n.strong,{children:`idempotent`}),` under at-least-once delivery, for example by recording processed message IDs or using upserts.`]})}),`
`,t.jsx(c,{q:`What is load balancer deregistration delay and how does it interact with the pod grace period?`,children:t.jsx(n.p,{children:`It is the time a load balancer keeps a deregistered target in a draining state: no new requests, but existing connections may continue. AWS target groups default to 300 seconds. If the pod exits before the load balancer has stopped sending it requests, clients see errors; if the delay is far longer than the pod lives, deploys are slow but safe. Align them: the pod should keep serving (preStop sleep) until the load balancer stops routing new requests, then drain within its grace period, and the deregistration delay should roughly match that grace period. Also ensure the server's keep-alive idle timeout is longer than the load balancer's idle timeout, to avoid 502s on reused sockets.`})}),`
`,t.jsx(c,{q:`Why might a container take exactly 30 seconds to stop on every deploy?`,children:t.jsxs(n.p,{children:[`Almost always because SIGTERM never reaches the application, so the kubelet waits the full default grace period and then sends SIGKILL. Typical causes: a shell-form entrypoint where `,t.jsx(n.code,{children:`sh`}),` is PID 1 and does not forward signals, `,t.jsx(n.code,{children:`npm start`}),` as PID 1, or an app running as PID 1 without a SIGTERM handler (PID 1 does not get default signal dispositions on Linux). Fix with exec-form `,t.jsx(n.code,{children:`CMD`}),`, an init process such as tini or dumb-init, or a handler in the app. The symptom is also a correctness risk: SIGKILL means no drain, no flush, and dropped connections.`]})}),`
`,t.jsx(c,{q:`How do you verify that shutdown is actually graceful?`,children:t.jsxs(n.p,{children:[`Run a steady load test against the service and trigger a `,t.jsx(n.code,{children:`kubectl rollout restart`}),` or scale-down, then assert `,t.jsx(n.strong,{children:`zero`}),` 5xx and zero connection resets at the client. Repeat while the load includes slow requests, keep-alive reuse, gRPC streams and WebSockets. Check pod termination durations (should be preStop plus a short drain, not the full grace period), look for SIGKILL events, and watch queue redelivery counts. Make this a regular automated test in CI or a staging environment, because regressions show up only as small error blips that are easy to miss in production dashboards.`]})}),`
`,t.jsx(c,{q:`Does graceful shutdown remove the need for retries and idempotency?`,children:t.jsxs(n.p,{children:[`No. Graceful shutdown handles the `,t.jsx(n.strong,{children:`planned`}),` case: deploys, scale-ins, drains. It cannot run on SIGKILL, OOM kills, kernel panics, hardware failures or network partitions. Clients still need timeouts and retries with backoff for idempotent operations, and servers need idempotency keys or deduplication for non-idempotent ones. Think of graceful shutdown as reducing the error rate of routine operations to near zero, while retries and idempotency make the system correct when the unplanned happens.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Shutting down is part of every deploy, so it has to be designed. In Kubernetes, SIGTERM and endpoint removal race each other; cover the gap with a `,t.jsx(n.strong,{children:`preStop sleep`}),`, then `,t.jsx(n.strong,{children:`drain`}),` in a fixed order inside `,t.jsx(n.strong,{children:`terminationGracePeriodSeconds`}),`: fail readiness, close listeners, finish in-flight requests, send `,t.jsx(n.strong,{children:`GOAWAY`}),` to HTTP/2 and gRPC clients, move WebSockets with jittered closes, nack queue work, flush, exit. Line up load balancer draining and idle timeouts with the pod's lifecycle, keep liveness probes free of dependency checks, and still build for SIGKILL with `,t.jsx(n.strong,{children:`idempotency`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};