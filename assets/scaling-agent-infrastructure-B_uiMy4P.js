import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Scaling Agent Infrastructure`,summary:`Capacity planning for agents in tokens per minute and concurrent runs, provider RPM and TPM limits, spreading load across deployments and regions, admission control and backpressure, priority classes, tenant fairness, batch APIs, autoscaling on queue depth, sandbox and state capacity, retry budgets, load testing and cost guardrails, with a full worked example.`,level:`Advanced`,tags:[`capacity planning`,`tokens per minute`,`rate limits`,`admission control`,`backpressure`,`fair queuing`,`priority classes`,`autoscaling`,`KEDA`,`batch API`,`retry budgets`,`load testing`,`sandboxes`,`cost guardrails`],order:21};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Agent systems rarely run out of CPU. They run out of `,t.jsx(n.strong,{children:`tokens per minute at the model provider`}),`, `,t.jsx(n.strong,{children:`sandbox slots`}),`, `,t.jsx(n.strong,{children:`downstream tool capacity`}),` and `,t.jsx(n.strong,{children:`money`}),`. Plan capacity in `,t.jsx(n.strong,{children:`concurrent runs`}),` (Little's law: arrival rate times run duration) and `,t.jsx(n.strong,{children:`tokens per minute`}),` (which grow roughly with the square of step count, because every step resends the context). Spread load over `,t.jsx(n.strong,{children:`many deployments, regions and providers`}),` using live headroom, put a `,t.jsx(n.strong,{children:`queue with token-aware admission control`}),` in front of them, split traffic into `,t.jsx(n.strong,{children:`priority classes`}),` with `,t.jsx(n.strong,{children:`fair sharing between tenants`}),`, send offline work to `,t.jsx(n.strong,{children:`batch APIs`}),`, autoscale workers on `,t.jsx(n.strong,{children:`queue depth capped by token capacity`}),`, make retries `,t.jsx(n.strong,{children:`budgeted at one layer`}),`, load test with a `,t.jsx(n.strong,{children:`simulated model`}),`, and enforce `,t.jsx(n.strong,{children:`cost guardrails`}),` that can stop a runaway loop in minutes, not at the end of the month.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent run`}),`: one task executed by an agent loop, made of many `,t.jsx(n.strong,{children:`steps`}),` (model call, then zero or more tool calls). A run holds context that grows step by step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RPM / TPM`}),`: requests per minute and tokens per minute, the two limits providers enforce, usually per model, per deployment or project, and per region. Some providers split TPM into input and output limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deployment`}),`: one quota-bearing endpoint for a model: an account or project, a region, a provisioned-throughput reservation, or a self-hosted replica set.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Admission control`}),`: deciding at the door whether a new run or step may start now, wait in a queue, or be rejected, based on available capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backpressure`}),`: propagating "slow down" from the saturated resource (the provider) back to producers, so queues stay bounded instead of growing until something falls over. See `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Priority class`}),`: a label such as interactive, standard or batch that decides who gets capacity first when it is scarce.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry budget`}),`: a cap on retries as a fraction of normal traffic, so failures do not multiply load.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This page is about the fleet. The per-request mechanics of quotas, failover and caching live in `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`; checkpointing and leases live in `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`; cost techniques live in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost and Latency`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The bottleneck is external and shared.`}),` Your whole company may share a few TPM pools. One team's eval sweep can starve every customer-facing agent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load is bursty and amplified.`}),` One user click can become 30 model calls and 50 tool calls. A marketing email can triple run starts within minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failure is contagious.`}),` A provider slowdown makes runs last longer, which raises concurrency (Little's law), which raises token demand, which triggers 429s, which trigger retries. Without admission control this spiral takes the platform down.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spend is unbounded by default.`}),` A looping agent costs real money every second. Cost is a capacity dimension, not a monthly report.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviewers push here.`}),` "Design an agent platform" quickly becomes "what happens at 10x traffic when the provider gives you 429s?". The strong answer is numbers plus control loops.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`capacity-in-two-units-concurrency-and-tokens`,children:`Capacity in two units: concurrency and tokens`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Little's law`}),` gives concurrency: `,t.jsx(n.code,{children:`L = lambda x W`}),`. If 5 runs start per second and each takes 40 seconds, about 200 runs are in flight. Concurrency sizes workers, memory, open streams, sandboxes and checkpoint write rates.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Tokens per minute`}),` size the model layer, and agents have a quirk: each step resends the whole context. If the fixed prefix (system prompt, tool schemas) is `,t.jsx(n.code,{children:`P`}),` tokens and each step adds `,t.jsx(n.code,{children:`d`}),` tokens (model output plus tool results), then step `,t.jsx(n.code,{children:`k`}),` sends about `,t.jsx(n.code,{children:`P + k x d`}),` input tokens. Over `,t.jsx(n.code,{children:`n`}),` steps:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`input_tokens(run) = n x P + d x (0 + 1 + ... + (n - 1))
                  = n x P + d x n x (n - 1) / 2
`})}),`
`,t.jsxs(n.p,{children:[`So input tokens grow `,t.jsx(n.strong,{children:`quadratically`}),` with step count. With `,t.jsx(n.code,{children:`P = 5,000`}),`, `,t.jsx(n.code,{children:`d = 1,200`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Steps per run`}),t.jsx(n.th,{children:`Fixed part`}),t.jsx(n.th,{children:`Growing part`}),t.jsx(n.th,{children:`Total input tokens`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`25,000`}),t.jsx(n.td,{children:`12,000`}),t.jsx(n.td,{children:`37,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`50,000`}),t.jsx(n.td,{children:`54,000`}),t.jsx(n.td,{children:`104,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20`}),t.jsx(n.td,{children:`100,000`}),t.jsx(n.td,{children:`228,000`}),t.jsx(n.td,{children:`328,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`200,000`}),t.jsx(n.td,{children:`936,000`}),t.jsx(n.td,{children:`1,136,000`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Doubling steps from 10 to 20 roughly triples token demand. This is why step limits, context compaction and tool-result trimming (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory`}),`) are capacity levers, not just cost levers. Prompt caching cuts the price and latency of the repeated prefix; whether cached tokens count against your TPM limit `,t.jsx(n.strong,{children:`depends on the provider`}),`, so measure it before relying on it in a capacity plan.`]}),`
`,t.jsx(o,{items:[{value:`L = lambda x W`,label:`Little law: in-flight runs equal start rate times run duration`},{value:`about n squared`,label:`how agent input tokens grow with step count when context is resent each step`},{value:`TPM, not RPM`,label:`the limit agents usually hit first, because each request is large`},{value:`60 to 80%`,label:`typical planning target for sustained use of a quota, leaving headroom for bursts and retries`},{value:`10% retry budget`,label:`a common cap on retries as a share of normal traffic`},{value:`minutes`,label:`how fast a cost guardrail should detect and stop a runaway loop`}]}),`
`,t.jsx(n.h3,{id:`provider-limits-and-spreading-load`,children:`Provider limits and spreading load`}),`
`,t.jsx(n.p,{children:`Limits are scoped in ways that matter for design:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per model and per deployment`}),`: a quota on one model in one region of one account. Large models usually have the tightest quota.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per minute, enforced over shorter windows`}),`: providers often smooth enforcement, so a burst in the first seconds of a minute can be rejected even when the minute total is under the limit. Pace traffic rather than spending the whole minute's budget at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Input and output may be separate`}),`, and `,t.jsx(n.code,{children:`max_tokens`}),` may be counted at request time. A huge `,t.jsx(n.code,{children:`max_tokens`}),` value can consume quota you never use.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provisioned throughput`}),` (reserved capacity units sold by major clouds) gives a guaranteed rate at a fixed price, good for the steady base. Pay-as-you-go quota absorbs the peaks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remaining-quota headers`}),`: providers commonly return remaining requests and tokens and a reset time on each response. These are the best live signal for a scheduler.`]}),`
`]}),`
`,t.jsx(n.p,{children:`To get more capacity than one deployment offers, pool many:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Sched["Token scheduler"]
    HR["Headroom table per deployment"]
    PICK["Pick: residency, model, cache affinity, headroom"]
  end
  subgraph Pool["Deployments for logical model large"]
    D1["Provisioned, region A"]
    D2["Pay as you go, region A"]
    D3["Pay as you go, region B"]
    D4["Second provider, same model family"]
    D5["Self-hosted replicas"]
  end
  REQ["Step ready to call model"] --> PICK
  HR --> PICK
  PICK -->|"base load"| D1
  PICK -->|"overflow"| D2
  PICK -->|"overflow"| D3
  PICK -.->|"failover"| D4
  PICK -->|"small model steps"| D5
  D1 -->|"remaining tokens headers"| HR
  D2 --> HR
  D3 --> HR
`})}),`
`,t.jsx(n.p,{children:`Rules that work well:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fill provisioned capacity first`}),` (you pay for it anyway), then overflow to pay-as-you-go, then to other regions, then to a second provider.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weight by live headroom`}),`, not static weights. A deployment that just returned 429 gets near-zero weight for its reset window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep cache affinity`}),`: steps of the same run should prefer the same deployment so the provider prompt cache stays warm. Break affinity only when headroom forces it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Respect residency`}),`: an EU tenant's pool contains only EU deployments, which means EU capacity must be planned on its own.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate equivalence`}),`: a "same model" on another provider can differ in tool-calling format, context limit and quality. Treat it as a separate route that passed evals.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`admission-control-and-backpressure`,children:`Admission control and backpressure`}),`
`,t.jsxs(n.p,{children:[`Without admission control, every run starts immediately and fights for tokens. With it, the platform decides `,t.jsx(n.strong,{children:`how many runs may be active`}),` and queues the rest.`]}),`
`,t.jsx(n.p,{children:`Two levels of gate:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run admission`}),`: a run starts only if its class and tenant are under their concurrency limit and estimated token demand fits. Otherwise it waits in a queue, and the API returns `,t.jsx(n.code,{children:`202`}),` with a position or `,t.jsx(n.code,{children:`429`}),` with `,t.jsx(n.code,{children:`retry-after`}),` if the queue itself is full.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Step admission`}),`: before each model call, the worker reserves tokens from the shared bucket for that deployment pool. If none are available, the step waits (the run is paused, not failed).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Adapt the limit to what the provider actually delivers, like TCP congestion control (`,t.jsx(n.strong,{children:`AIMD`}),`: additive increase, multiplicative decrease):`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`class AdaptiveLimit:
    """Concurrency limit for one deployment pool, adjusted from live signals."""

    def __init__(self, start=200, floor=20, ceiling=2000):
        self.limit, self.floor, self.ceiling = start, floor, ceiling

    def on_success(self, latency_s: float, target_s: float):
        if latency_s <= target_s:
            self.limit = min(self.ceiling, self.limit + 1)        # additive increase

    def on_throttle(self):                                         # 429 or overload error
        self.limit = max(self.floor, int(self.limit * 0.7))        # multiplicative decrease

    def on_latency_spike(self, p95_s: float, target_s: float):
        if p95_s > 2 * target_s:                                    # provider slowing down
            self.limit = max(self.floor, int(self.limit * 0.85))
`})}),`
`,t.jsxs(n.p,{children:[`Shed in a defined order when the queue grows: pause batch, then slow standard, then reject new low-priority runs, and protect interactive. Bound every queue by `,t.jsx(n.strong,{children:`age`}),` as well as length: an interactive run that waited 60 seconds has already failed its user, so reject it early with a clear message instead of starting it late.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Queued: submitted
  Queued --> Rejected: queue full or too old
  Queued --> Admitted: class and tenant under limit
  Admitted --> Running: worker leases run
  Running --> WaitingTokens: step reservation fails
  WaitingTokens --> Running: tokens available
  Running --> Preempted: higher class needs capacity
  Preempted --> Queued: checkpoint saved
  Running --> Completed
  Running --> Failed: budget or error
  Rejected --> [*]
  Completed --> [*]
  Failed --> [*]
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Preemption at step boundaries`}),` is a capability agents have that request-response services lack: because runs are checkpointed (see `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`), a batch run can be parked between steps and resumed later without losing work.`]}),`
`,t.jsx(n.h3,{id:`priority-classes-and-multi-tenant-fairness`,children:`Priority classes and multi-tenant fairness`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Class`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Latency target`}),t.jsx(n.th,{children:`Capacity policy`}),t.jsx(n.th,{children:`When short of capacity`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Interactive`}),t.jsx(n.td,{children:`Chat agent, copilot in an IDE`}),t.jsx(n.td,{children:`First token in seconds`}),t.jsx(n.td,{children:`Reserved share, can borrow`}),t.jsx(n.td,{children:`Protected, last to shed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Standard`}),t.jsx(n.td,{children:`Async tasks a user is waiting on, webhooks`}),t.jsx(n.td,{children:`Minutes`}),t.jsx(n.td,{children:`Guaranteed share, can borrow`}),t.jsx(n.td,{children:`Queue, slow down`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Batch`}),t.jsx(n.td,{children:`Backfills, evals, nightly reports`}),t.jsx(n.td,{children:`Hours`}),t.jsx(n.td,{children:`Only idle capacity, or batch API`}),t.jsx(n.td,{children:`Paused or preempted first`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Internal`}),t.jsx(n.td,{children:`Experiments, load tests`}),t.jsx(n.td,{children:`Best effort`}),t.jsx(n.td,{children:`Hard cap`}),t.jsx(n.td,{children:`Rejected`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Inside a class, tenants share capacity fairly. `,t.jsx(n.strong,{children:`Weighted fair queuing`}),` or its simple cousin `,t.jsx(n.strong,{children:`deficit round robin`}),` works well with token costs: each tenant gets a token quantum per round proportional to its weight, and a step is dispatched only if the tenant's deficit covers its estimated tokens.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from collections import deque

class TokenDRR:
    """Deficit round robin across tenants, where cost is estimated tokens."""

    def __init__(self, weights: dict[str, int], quantum: int = 50_000):
        self.weights, self.quantum = weights, quantum
        self.queues = {t: deque() for t in weights}
        self.deficit = {t: 0 for t in weights}
        self.active = deque(weights)

    def enqueue(self, tenant: str, step):
        self.queues[tenant].append(step)

    def next_batch(self, capacity_tokens: int):
        dispatched = []
        for _ in range(len(self.active)):
            t = self.active[0]
            self.active.rotate(-1)
            q = self.queues[t]
            if not q:
                self.deficit[t] = 0            # idle tenants do not bank credit
                continue
            self.deficit[t] += self.quantum * self.weights[t]
            while q and q[0].est_tokens <= self.deficit[t] and q[0].est_tokens <= capacity_tokens:
                step = q.popleft()
                self.deficit[t] -= step.est_tokens
                capacity_tokens -= step.est_tokens
                dispatched.append(step)
        return dispatched
`})}),`
`,t.jsx(n.p,{children:`Further fairness controls:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-tenant concurrency caps`}),` so a tenant that submits 50,000 runs gets a steady share, not the whole fleet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hierarchical shares`}),`: organisation, then team, then agent, so borrowing happens inside a team before across teams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shuffle sharding`}),` of tenants over worker pools and deployments, so one abusive tenant can only degrade a few shards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedicated capacity`}),` for top-tier customers, sold as provisioned throughput passed through.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`batch-apis-for-offline-work`,children:`Batch APIs for offline work`}),`
`,t.jsxs(n.p,{children:[`Provider batch APIs take a file of requests and return results within a completion window (commonly up to a day) at a large discount, and they usually draw from a `,t.jsx(n.strong,{children:`separate quota`}),` so they do not compete with online traffic. The catch for agents: a batch request is `,t.jsx(n.strong,{children:`one model call`}),`, and an agent run is a chain of dependent calls.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Good fits`}),`: single-step fan-out (classify 2M tickets, extract fields from documents), offline evals that score many transcripts, embedding backfills, generating synthetic test data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Step-synchronous batch agents`}),`: advance thousands of offline runs one step per batch round. Each run takes hours, but total cost drops. Works for nightly research or enrichment agents with no user waiting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Poor fits`}),`: anything with a human waiting, or runs with many steps where each round trip can take hours.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-hosted equivalent`}),`: run batch on your own GPUs in off-peak hours at high batch sizes, where throughput per GPU is much higher than at interactive latency targets (see `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference Serving`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`worker-pools-and-autoscaling`,children:`Worker pools and autoscaling`}),`
`,t.jsxs(n.p,{children:[`Agent workers are `,t.jsx(n.strong,{children:`I/O bound`}),`: they wait seconds on models and tools. An async worker can drive many runs at once; the limits are memory (each run holds its context and tool outputs), event-loop CPU for JSON and tokenizing, and open connections.`]}),`
`,t.jsxs(n.p,{children:[`The right scaling signal is `,t.jsx(n.strong,{children:`demand that can actually be served`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`desired_workers = ceil( min(runnable_runs, runs_supported_by_token_capacity) / runs_per_worker )
`})}),`
`,t.jsxs(n.p,{children:[`Scaling on queue depth alone is a trap: if the queue is long `,t.jsx(n.strong,{children:`because`}),` the provider is throttling, more workers only produce more 429s. Feed the autoscaler a metric that excludes runs waiting on tokens.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: agent-workers-standard
spec:
  scaleTargetRef:
    name: agent-worker-standard
  minReplicaCount: 4
  maxReplicaCount: 120
  cooldownPeriod: 300
  triggers:
    - type: prometheus
      metadata:
        serverAddress: http://prometheus.monitoring:9090
        query: |
          min(
            sum(agent_runnable_runs{class="standard"}),
            sum(agent_token_capacity_runs{class="standard"})
          )
        threshold: "40"          # runs per worker replica
`})}),`
`,t.jsxs(n.p,{children:[`Other worker practices: separate pools per priority class so a batch surge cannot evict interactive workers; scale up fast and down slowly; drain gracefully on scale-in by checkpointing and releasing leases (see `,t.jsx(n.a,{href:`#/delivery/graceful-shutdown`,children:`Graceful Shutdown`}),`); keep a warm minimum for interactive pools because node and image start-up take tens of seconds.`]}),`
`,t.jsx(n.h3,{id:`sandbox-and-tool-capacity`,children:`Sandbox and tool capacity`}),`
`,t.jsx(n.p,{children:`Tools are the second bottleneck, and often the one nobody planned for.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code sandboxes`}),` (microVMs such as Firecracker, or gVisor containers) take time and memory to start. Keep a `,t.jsx(n.strong,{children:`warm pool`}),` sized by Little's law: `,t.jsx(n.code,{children:`executions per second x average duration`}),`, plus burst headroom, and replenish asynchronously. Snapshot-restore of a prepared VM is a common way to cut cold starts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session-scoped sandboxes`}),` (a coding agent's workspace) live for the whole run, so their concurrency equals the number of active runs using them, which can be far larger than per-call sandboxes. Idle-timeout and hibernate them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Headless browsers`}),` are memory heavy; give them their own pool and strict per-tenant caps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Internal APIs and MCP servers`}),` were sized for human traffic. An agent fleet can hit them at machine speed. Put `,t.jsx(n.strong,{children:`bulkheads`}),` (per-tool concurrency limits), per-tool rate limits and circuit breakers in the tool layer, and tell owners your expected peak. See `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`Resilience Patterns`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`state-store-sizing`,children:`State store sizing`}),`
`,t.jsx(n.p,{children:`Each step writes a checkpoint or event. Size the store from steps, not runs:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write rate`}),` = run starts per second x steps per run (plus status updates). 100 run starts per second at 10 steps each is about 1,000 step writes per second: fine for one well-tuned Postgres primary with small rows, but plan sharding by `,t.jsx(n.code,{children:`run_id`}),` well before it reaches several thousand.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Size`}),`: store `,t.jsx(n.strong,{children:`deltas`}),` (new messages, tool results) rather than the full context each step, and put large tool outputs in object storage with a reference. Full-context checkpoints multiply storage by the step count.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: hot for active runs and a few days for debugging, then compact to a final transcript in cheaper storage for evals and audit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot keys`}),`: a run is written by one worker at a time, so per-row contention is low; the hot spot is usually the queue table or a global counter, so avoid both. See `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database Sharding`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`retries-without-retry-storms`,children:`Retries without retry storms`}),`
`,t.jsxs(n.p,{children:[`Retry amplification is multiplicative. If the SDK, the worker and the orchestrator each retry 3 times, one failing call can become `,t.jsx(n.code,{children:`4 x 4 x 4 = 64`}),` attempts. During a provider incident that turns a 30% error rate into a self-inflicted outage.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant W as Agent worker
  participant S as Token scheduler
  participant G as Gateway
  participant P as Provider deployment
  W->>S: reserve 9k tokens for step 6
  S-->>W: granted on deployment A
  W->>G: model call, retries owned by gateway
  G->>P: request
  P-->>G: 429 retry after 4 s
  G->>S: report throttle on A
  S->>S: limit for A times 0.7, weight near zero
  G->>G: retry budget has room, try deployment B
  G->>P: request on B
  P-->>G: 200 with usage
  G-->>W: result
  W->>S: reconcile actual tokens
`})}),`
`,t.jsx(n.p,{children:`Rules:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One retrying layer per call`}),`, usually the gateway. Set SDK retries to zero.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry budget`}),`: retries allowed only while they are under about 10% of successful calls in the window; beyond that, fail fast and let the run pause.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Full jitter`}),` on backoff and honour `,t.jsx(n.code,{children:`retry-after`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry the step, never the run`}),`. Durable runs resume from the checkpoint; restarting a 20-step run because step 19 failed multiplies cost by up to 20.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Circuit breakers per deployment`}),` turn sustained failures into fast rerouting instead of slow timeouts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pause, do not fail`}),`: when all deployments are throttled, park runs in `,t.jsx(n.code,{children:`WaitingTokens`}),` and resume them as capacity returns.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`load-testing-agents`,children:`Load testing agents`}),`
`,t.jsx(n.p,{children:`You cannot load test an agent fleet against real models at full scale without paying for it and without hitting your real quota. Use layers:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simulated model`}),`: an OpenAI-compatible mock server that returns responses with realistic latency distributions, token counts, streaming pace and injected 429s and 5xx, replayed from production traces. This tests workers, queues, schedulers and state stores at 10x load for little money.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recorded tool stubs`}),` with realistic latency, plus a few real sandbox and tool calls to find their limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small real-model test`}),` at, say, 5% of target, to validate that the provider headers, limits and latencies match the simulation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chaos drills`}),`: throttle a deployment, kill a region, slow the provider by 3x, and check that admission control sheds batch first and interactive stays within its SLO.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Measure what users feel and what the system pays: queue wait by class, time to first token, run completion time, steps per run, tokens per run, 429 rate, retry rate, cost per run, and `,t.jsx(n.strong,{children:`goodput`}),` (successful runs per minute, not attempts).`]}),`
`,t.jsx(n.h3,{id:`cost-guardrails`,children:`Cost guardrails`}),`
`,t.jsx(n.p,{children:`Cost is enforced in layers that catch different failure shapes:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Guardrail`}),t.jsx(n.th,{children:`Scope`}),t.jsx(n.th,{children:`Catches`}),t.jsx(n.th,{children:`Action`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Step, token and wall-clock limits`}),t.jsx(n.td,{children:`Per run`}),t.jsx(n.td,{children:`Loops, runaway context`}),t.jsx(n.td,{children:`Stop run, mark failed, alert owner`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-run money budget`}),t.jsx(n.td,{children:`Per run`}),t.jsx(n.td,{children:`Expensive model chosen for long task`}),t.jsx(n.td,{children:`Downgrade model or stop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tenant daily and monthly budget`}),t.jsx(n.td,{children:`Per tenant`}),t.jsx(n.td,{children:`Abuse, unexpected usage`}),t.jsx(n.td,{children:`Warn, degrade, block per plan`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spend-rate anomaly`}),t.jsx(n.td,{children:`Per agent version`}),t.jsx(n.td,{children:`Bad release that doubles steps`}),t.jsx(n.td,{children:`Page on-call, auto-rollback`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Global spend circuit breaker`}),t.jsx(n.td,{children:`Platform`}),t.jsx(n.td,{children:`Incident, bug in a shared prompt`}),t.jsx(n.td,{children:`Pause batch and internal classes`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The spend-rate check is the one most teams lack: compare cost per minute per agent version against its baseline and alert within minutes. A new version that averages 30 steps instead of 10 shows up there long before the invoice. Tie it to the release pipeline so the canary is rolled back automatically (see `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps and Cost`}),`).`]}),`
`,t.jsx(n.h2,{id:`capacity-worked-example`,children:`Capacity worked example`}),`
`,t.jsx(n.p,{children:`A company runs two agent workloads on one large model, with a small model for simple steps.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Interactive support agent`}),`: peak 6 run starts per second, 8 steps per run, 4 seconds per step (3 s model, 1 s tools), prefix 5,000 tokens, 1,200 tokens added per step, 350 output tokens per step. `,t.jsx(n.strong,{children:`Nightly research agent`}),`: 120,000 runs per night, 25 steps each, same token shape.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`lam, steps, step_s = 6, 8, 4.0
P, d, out = 5_000, 1_200, 350

duration_s   = steps * step_s                                   # 32 s per run
in_flight    = lam * duration_s                                 # 192 concurrent runs (Little)
in_per_run   = steps * P + d * steps * (steps - 1) / 2          # 40,000 + 33,600 = 73,600
out_per_run  = steps * out                                      # 2,800
runs_per_min = lam * 60                                         # 360
tpm_peak     = runs_per_min * (in_per_run + out_per_run)        # about 27.5M tokens per minute
rpm_peak     = runs_per_min * steps                             # 2,880 requests per minute

deployment_tpm = 2_000_000          # illustrative quota per deployment
target_util    = 0.7                # headroom for bursts and retries
deployments    = tpm_peak / (deployment_tpm * target_util)      # about 19.6, so 20

# 40 percent of steps routed to a small self-hosted model
tpm_large      = tpm_peak * 0.6                                 # about 16.5M
deployments_large = tpm_large / (deployment_tpm * target_util)  # about 11.8, so 12
`})}),`
`,t.jsx(n.p,{children:`What the numbers say:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RPM is irrelevant`}),` at 2,880 per minute; `,t.jsx(n.strong,{children:`TPM binds`}),` at 27.5M per minute. Agents hit token limits long before request limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing simple steps to a small model`}),` cuts large-model deployments from 20 to 12. Trimming tool results so `,t.jsx(n.code,{children:`d`}),` falls from 1,200 to 600 cuts input per run from 73,600 to 56,800, another 23%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workers are trivial`}),`: 192 runs in flight at 50 runs per async worker is 4 workers; run 8 across zones for redundancy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandboxes`}),`: if 30% of the 48 steps per second (6 starts x 8 steps) run code for 1.5 s, that is `,t.jsx(n.code,{children:`14.4 x 1.5`}),`, about 22 concurrent sandboxes. Keep a warm pool of about 50 for bursts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpoints`}),`: 48 step writes per second at peak, small deltas of about 8 KB, about 0.4 MB per second. One database handles it; plan retention, not throughput.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Research agent`}),`: 25 steps gives `,t.jsx(n.code,{children:`25 x 5,000 + 1,200 x 25 x 24 / 2 = 485,000`}),` input tokens per run, about 6.6 times a support run. 120,000 runs is about 58 billion input tokens per night. Online, over 8 hours, that needs about 121M TPM, far more than the 20 deployments. Options: step-synchronous batch API (separate quota, large discount), self-hosted GPUs overnight, or compaction to cut context growth. This is the decision the numbers force.`]}),`
`]}),`
`,t.jsx(l,{title:`A batch surge meets a provider slowdown`,height:400,nodes:[{id:`api`,label:`Runs API`,sub:`admission control`,x:8,y:50,kind:`service`},{id:`qi`,label:`Interactive queue`,sub:`reserved share`,x:30,y:18,kind:`queue`},{id:`qb`,label:`Batch queue`,sub:`idle capacity only`,x:30,y:82,kind:`queue`},{id:`sched`,label:`Token scheduler`,sub:`DRR per tenant`,x:54,y:50,kind:`service`},{id:`wk`,label:`Worker pools`,sub:`KEDA scaled`,x:54,y:12,kind:`worker`},{id:`da`,label:`Deployment A`,sub:`provisioned`,x:86,y:25,kind:`external`},{id:`db`,label:`Deployment B`,sub:`other region`,x:86,y:75,kind:`external`},{id:`cost`,label:`Spend monitor`,sub:`per version rate`,x:54,y:90,kind:`db`}],steps:[{from:`api`,to:`qb`,label:`50k eval runs submitted`,tone:`warn`,detail:`An internal team submits a large eval sweep at 10:00. Admission control places all of it in the batch class, which only uses capacity the other classes leave idle.`},{from:`api`,to:`qi`,label:`interactive peak, 6 starts per s`,detail:`Customer traffic rises at the same time. Interactive runs keep their reserved share of the token pool and start within a second.`},{from:`sched`,to:`da`,label:`fill provisioned first`,tone:`ok`,detail:`The scheduler dispatches steps to the provisioned deployment until its headroom is used, keeping each run on the same deployment for prompt cache affinity.`},{from:`da`,to:`sched`,label:`429 and p95 latency 2x`,tone:`bad`,detail:`The provider slows down. Remaining-token headers fall and some calls are throttled. AIMD cuts the concurrency limit for A by 30 percent.`},{from:`sched`,to:`db`,label:`overflow to region B`,tone:`warn`,detail:`Headroom-weighted routing moves new steps to deployment B. Runs pinned to A for cache affinity are moved only when they would otherwise wait.`},{from:`sched`,to:`qb`,label:`preempt batch at step boundary`,tone:`warn`,detail:`Capacity is still short, so batch runs are parked after their current step with checkpoints saved. Nothing is lost, they resume when capacity returns.`},{from:`wk`,to:`wk`,label:`no scale-up on throttled backlog`,tone:`ok`,detail:`Queue depth is high, but the autoscaler metric is capped by token capacity, so it does not add workers that would only produce more 429s.`},{from:`cost`,to:`api`,label:`spend rate normal, no action`,tone:`ok`,detail:`Cost per minute per agent version is within baseline. Interactive p95 stayed within SLO, and the eval sweep finishes later in the afternoon.`}]}),`
`,t.jsx(n.h2,{id:`variants-and-choices`,children:`Variants and choices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Central token scheduler versus per-worker limits`}),`: a central scheduler (often inside the gateway) sees global headroom and enforces fairness exactly; per-worker local limits avoid a hop but drift. A hybrid is common: the scheduler leases token slices to workers every second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Push versus pull dispatch`}),`: workers pulling from queues is simpler and self-balancing; a scheduler pushing steps allows finer fairness and preemption.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provisioned versus pay-as-you-go`}),`: reserve for the steady base, burst on demand. Reserving for peak wastes money off-peak.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted versus self-hosted capacity`}),`: self-hosting gives control over limits and batch scheduling but turns token capacity into GPU capacity planning, with its own utilisation problem.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Predictable latency for interactive users even during batch surges and provider slowdowns`,`Fair sharing so one tenant or team cannot starve others`,`Higher effective capacity by pooling deployments, regions and providers`,`Lower cost through batch APIs, provisioned base load and small-model routing`,`Retry storms and runaway loops contained by budgets and guardrails`],cons:[`More moving parts: scheduler, headroom tracking, classes and control loops to tune`,`Queueing adds latency for lower classes, and tuning shares is political as well as technical`,`Cache affinity and headroom-based spreading pull in opposite directions`,`Multi-provider pools need separate evals and prompt variants per route`,`Load testing realism depends on simulated models that can drift from reality`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` the full set once several teams or tenants share model quota, or once 429s show up in production.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` priority classes as soon as batch and interactive work share a pool. This is the cheapest big win.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start smaller`}),` for one product with modest traffic: a gateway with per-tenant limits, step budgets and one retry layer covers most needs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` build a custom token scheduler before you have measured that per-deployment limits and simple queues are not enough.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan in tokens per minute and concurrent runs`}),`, and recompute when steps per run change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treat step count as a capacity parameter`}),`: compaction and trimming buy capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fill provisioned capacity first`}),`, overflow by live headroom, keep cache affinity when possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gate admission per class and tenant`}),`, bound queues by age, shed batch before interactive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale workers on servable demand`}),`, never on a backlog caused by throttling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Size sandbox warm pools and tool bulkheads`}),` with Little's law, and warn tool owners of agent peaks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Own retries in one layer with a budget`}),`, retry steps not runs, pause rather than fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load test with a simulated model`}),` replaying production traces, then validate with a small real-model test.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch spend rate per agent version`}),` and wire it to automatic rollback.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Planning in requests per second`}),` and discovering TPM is the real limit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring quadratic context growth`}),`, so a prompt change that adds steps triples demand.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autoscaling on raw queue depth`}),`, adding workers that only produce more 429s.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One shared queue`}),` where a backfill blocks customers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries at every layer`}),`, turning a partial outage into a total one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Restarting whole runs`}),` on failure instead of resuming from the last step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forgetting downstream tools`}),`, so an agent fleet takes down an internal API built for humans.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budget checks only at month end`}),`, long after a loop has burned the budget.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provider quotas`}),`: major model APIs publish per-model RPM and TPM limits that rise with usage tier, and return remaining-quota headers on responses. Cloud platforms offer `,t.jsx(n.strong,{children:`provisioned throughput`}),` for reserved capacity alongside on-demand quota.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch APIs`}),`: OpenAI and Anthropic offer batch endpoints at roughly half price with completion windows of up to about a day, which teams use for evals and bulk classification.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autoscaling on queues`}),`: KEDA is widely used on Kubernetes to scale consumers on queue length or Prometheus metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandboxes`}),`: Firecracker microVMs (built for AWS Lambda) and gVisor are common foundations for isolated code execution, and hosted sandbox services build warm pools on top of them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adaptive concurrency`}),`: Netflix open-sourced a concurrency-limits library that applies TCP-style congestion control to service calls, the same idea as AIMD for token pools.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateways become schedulers`}),`: AI gateways are adding priority, fairness and token-aware queuing rather than plain rate limiting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inference-aware load balancing`}),` for self-hosted fleets uses KV-cache use and queue length per replica (for example the Kubernetes Gateway API Inference Extension).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Priority and flex tiers`}),`: some providers now sell cheaper, lower-priority processing tiers and premium priority tiers, which map directly onto internal priority classes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Longer-running agents`}),` (hours of autonomous work) shift capacity planning from requests to sessions: sandboxes, state and context compaction dominate.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Web service scaling`,tagline:`CPU and connections`,points:[`Short requests, millisecond latency`,`Bottleneck is your own compute`,`Scale on CPU or RPS`,`Retries are cheap`]},{title:`Agent infrastructure scaling`,tagline:`Tokens, sandboxes and money`,points:[`Long runs, seconds per step`,`Bottleneck is external token quota`,`Scale on servable demand`,`Retries cost money and quota`]},{title:`Batch data processing`,tagline:`Throughput over latency`,points:[`Jobs measured in hours`,`Bottleneck is cluster size`,`Scale on backlog`,`Agents borrow its tools for batch class`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of an `,t.jsx(n.strong,{children:`airport with a fixed number of runway slots`}),` per hour, the provider's TPM. Adding more gates and ground crew (workers) does not land more planes. Air traffic control (admission control) holds planes at their origin rather than letting them circle and burn fuel (retries). Scheduled passenger flights (interactive) get priority over cargo (batch), cargo flies at night (batch API), and each airline gets a fair share of slots. Long-haul flights (many-step runs) need far more fuel than short hops, and not in proportion to distance.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do you estimate model capacity for an agent workload?`,children:t.jsxs(n.p,{children:[`Start with Little's law for concurrency: run starts per second times run duration. Then compute tokens per run from the step structure: each step resends the prefix and the accumulated context, so input tokens are about `,t.jsx(n.code,{children:`n x P + d x n x (n - 1) / 2`}),`, plus output per step. Multiply by runs per minute at peak to get TPM, compare with RPM (usually far lower relative to limits), divide by per-deployment quota at 60 to 80% target use to get deployment count. Then size sandboxes, workers and checkpoint writes from steps per second. State assumptions and show which knob (steps, trimming, routing) moves the number most.`]})}),`
`,t.jsx(c,{q:`Your agents are getting 429s. Should you add workers?`,children:t.jsx(n.p,{children:`No. 429s mean the token quota is the bottleneck, and more workers only add concurrent demand and more throttling. Instead: check the remaining-quota headers and which deployments are saturated, spread load to deployments with headroom, add an adaptive concurrency limit (AIMD), pause batch work, make sure only one layer retries with a budget, cut tokens per step (trimming, compaction, small-model routing), and buy more quota or provisioned throughput if the sustained demand really exceeds it. The autoscaler should use servable demand, not raw queue depth.`})}),`
`,t.jsx(c,{q:`How do you keep one tenant from starving others on a shared agent platform?`,children:t.jsx(n.p,{children:`Per-tenant concurrency caps and token budgets at admission, then weighted fair queuing or deficit round robin on estimated tokens inside each priority class, so heavy tenants get a steady share instead of everything. Use hierarchical shares (org, team, agent), shuffle sharding over worker pools and deployments to contain abusive tenants, separate classes so tenants' batch work never competes with interactive work, and dedicated provisioned capacity for customers who pay for guarantees.`})}),`
`,t.jsx(c,{q:`When would you use a batch API for agents, given agents are multi-step?`,children:t.jsx(n.p,{children:`For single-call fan-out work (classification, extraction, scoring transcripts in evals, embeddings) batch APIs are ideal: discounted and on a separate quota. For multi-step agents with no one waiting, you can run step-synchronous batches: advance every run one step per batch round. Each run takes much longer, but cost and online quota pressure drop. For anything interactive or with tight deadlines, use online capacity, possibly a lower-priority tier.`})}),`
`,t.jsx(c,{q:`How do you prevent a retry storm during a provider incident?`,children:t.jsxs(n.p,{children:[`Retries live in one layer (usually the gateway) with SDK retries off. A retry budget caps retries at about 10% of successful traffic, backoff uses full jitter and honours `,t.jsx(n.code,{children:`retry-after`}),`, and circuit breakers per deployment fail fast and reroute. Failed steps are retried, not whole runs, because runs resume from checkpoints. When everything is throttled, runs are paused in a waiting state and admission stops starting new low-priority runs, so demand falls instead of multiplying.`]})}),`
`,t.jsx(c,{q:`What would you autoscale agent workers on?`,children:t.jsxs(n.p,{children:[`On runnable work that the model layer can actually serve: `,t.jsx(n.code,{children:`min(runnable runs, runs supported by current token capacity) / runs per worker`}),`. Workers are I/O bound, so CPU is a poor signal, and raw queue depth is misleading when the queue is long because of throttling. Use separate pools per priority class, scale up fast and down slowly, keep a warm floor for interactive, and drain by checkpointing and releasing leases on scale-in.`]})}),`
`,t.jsx(c,{q:`How do you load test an agent platform without spending a fortune?`,children:t.jsx(n.p,{children:`Replace the model with an OpenAI-compatible mock that replays production latency, token counts and streaming pace and injects 429s and errors. Replay real run traces to get realistic step and tool distributions. That exercises queues, schedulers, workers, sandboxes and state stores at 10x for little cost. Validate with a small real-model run to calibrate the simulation, and run chaos drills: throttle a deployment, slow the provider, lose a region. Measure queue wait per class, TTFT, run completion, goodput, retries and cost per run.`})}),`
`,t.jsx(c,{q:`What cost guardrails would you put on a fleet of agents?`,children:t.jsx(n.p,{children:`Per run: step, token, wall-clock and money limits. Per tenant: daily and monthly budgets with warn, degrade and block behaviour by plan. Per agent version: a spend-rate monitor that compares cost per minute and steps per run with the baseline and auto-rolls back a canary that regresses. Platform-wide: a spend circuit breaker that pauses batch and internal classes. All are enforced in the request path from gateway usage data, so a loop is caught in minutes.`})}),`
`,t.jsx(c,{q:`Why does a provider slowdown turn into an outage for agent systems?`,children:t.jsx(n.p,{children:`Little's law: if each step slows from 4 to 8 seconds, runs last twice as long, so concurrency doubles at the same start rate. Double concurrency means double in-flight token demand, which hits TPM limits and produces 429s, which trigger retries, which add more demand, while timeouts restart work. Without admission control, adaptive limits and retry budgets, the system spirals. The fix is to limit concurrency to what the provider delivers, shed low-priority work, and pause rather than retry.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Scaling agents is `,t.jsx(n.strong,{children:`capacity planning for a scarce, shared, external resource`}),`. Count `,t.jsx(n.strong,{children:`concurrent runs`}),` with Little's law and `,t.jsx(n.strong,{children:`tokens per minute`}),` with the quadratic context model, then pool `,t.jsx(n.strong,{children:`deployments, regions and providers`}),` by live headroom. Put `,t.jsx(n.strong,{children:`admission control, priority classes and fair queuing`}),` in front, use `,t.jsx(n.strong,{children:`batch APIs and preemption`}),` for offline work, scale workers on `,t.jsx(n.strong,{children:`servable demand`}),`, size `,t.jsx(n.strong,{children:`sandboxes and tools`}),` explicitly, keep `,t.jsx(n.strong,{children:`one budgeted retry layer`}),`, load test with a `,t.jsx(n.strong,{children:`simulated model`}),`, and let `,t.jsx(n.strong,{children:`spend-rate guardrails`}),` stop bad releases in minutes.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};