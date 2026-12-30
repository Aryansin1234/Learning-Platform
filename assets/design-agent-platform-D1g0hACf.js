import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Design a Large-scale Agent Platform`,summary:`A system design walkthrough for a multi-tenant platform running 10M+ agent tasks per day for many teams and customers: versioned agent definitions, a durable orchestration runtime, tool registry and MCP gateway, model gateway, memory and state stores, sandboxes, eval-gated releases, observability, cost attribution, quotas, isolation and cells.`,level:`Advanced`,tags:[`HLD`,`agent platform`,`multi-tenant`,`durable execution`,`MCP`,`tool registry`,`model gateway`,`sandboxes`,`cell architecture`,`evals`,`canary`,`cost attribution`,`quotas`,`isolation`],order:22};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An agent platform lets many teams ship agents without each rebuilding the hard parts. Teams submit `,t.jsx(n.strong,{children:`immutable, versioned agent definitions`}),` (prompt, model policy, tools, budgets, eval suite). A `,t.jsx(n.strong,{children:`durable orchestration runtime`}),` runs each task as an event-sourced workflow sharded by run ID, so runs survive crashes and wait for humans for days. Every model call goes through a `,t.jsx(n.strong,{children:`model gateway`}),` (routing, caching, quotas, failover), every tool call through a `,t.jsx(n.strong,{children:`tool gateway`}),` fronting a `,t.jsx(n.strong,{children:`tool registry and MCP servers`}),` with per-tenant credentials, and code runs in `,t.jsx(n.strong,{children:`microVM sandboxes`}),` from warm pools. `,t.jsx(n.strong,{children:`Evals gate releases`}),`, aliases do `,t.jsx(n.strong,{children:`canaries`}),`, and a `,t.jsx(n.strong,{children:`cost ledger keyed by run, tenant and agent version`}),` makes spend accountable. Tenants are grouped into `,t.jsx(n.strong,{children:`cells`}),` to bound blast radius. At 10M tasks a day, the binding constraints are `,t.jsx(n.strong,{children:`tokens, sandboxes and money`}),`, not CPU.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`agent platform`}),` is the shared infrastructure for building, releasing and running AI agents: a control plane where agents, tools and policies are defined and versioned, and a data plane that executes agent runs reliably, safely and cheaply at scale. Think of it as what Kubernetes plus a CI/CD system plus an API gateway are for services, specialised for long-running, non-deterministic, tool-using LLM workflows. Internal examples at large companies serve many product teams; external examples are cloud "agent runtime" services.`]}),`
`,t.jsxs(n.p,{children:[`This design builds on topics covered elsewhere and goes deeper on how they compose at scale: `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/scaling-agent-infrastructure`,children:`Scaling Agent Infrastructure`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Define agents`}),`: declarative spec with prompt templates, model policy, tool list, memory config, guardrails, budgets and eval suite. Code-defined agents (graphs or SDK code) packaged as containers are also supported.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version and release`}),`: immutable versions, aliases such as `,t.jsx(n.code,{children:`prod`}),` and `,t.jsx(n.code,{children:`canary`}),` with traffic weights, rollback in seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run tasks`}),`: synchronous (stream events) and asynchronous (submit, poll, webhook), scheduled and event-triggered runs, batch submission.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution`}),`: resume after crashes, human approval interrupts, timers, cancellation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools`}),`: registry of tools and MCP servers, per-tenant credentials and OAuth on behalf of users, approval policies for risky actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory`}),`: per-run state, per-user and per-tenant long-term memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandboxes`}),`: isolated code execution and browsers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evals`}),`: offline suites on every version, online sampling and scoring.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observability and cost`}),`: traces per run, cost per run, tenant, team and agent version; quotas and budgets.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: 10M+ tasks per day, thousands of agents, thousands of tenants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: 99.9% for run submission and execution; no accepted run lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: platform overhead per step in the tens of milliseconds; interactive first event under 1 second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Isolation`}),`: no data, credential or compute leakage across tenants; noisy tenants cannot degrade others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety`}),`: least-privilege tools, approvals for irreversible actions, audit of every action.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost efficiency`}),`: model spend is the dominant cost and must be attributable and controllable.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Training foundation models (we call hosted providers and serve some open-weights models).`}),`
`,t.jsx(n.li,{children:`The internals of any specific agent's reasoning.`}),`
`,t.jsx(n.li,{children:`End-user chat UI (teams build their own on the run API).`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-estimates`,children:`Step 2: Estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10M tasks per day, peak 3x average, 6 model steps per task on average, 8,000 input tokens and 400 output tokens per model call after compaction, 1.5 tool calls per step, 15% of tasks use a sandbox for about 4 minutes, average run 45 seconds with a 1% long tail running about an hour.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Task starts`}),t.jsx(n.td,{children:`10M / 86,400`}),t.jsx(n.td,{children:`about 116 per second, peak about 350`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model calls`}),t.jsx(n.td,{children:`10M x 6`}),t.jsx(n.td,{children:`60M per day, about 700 per second, peak about 2,100`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool calls`}),t.jsx(n.td,{children:`60M x 1.5`}),t.jsx(n.td,{children:`90M per day, about 1,000 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent runs`}),t.jsx(n.td,{children:`350 x 45 s plus long tail 100K x 3,600 s / 86,400`}),t.jsx(n.td,{children:`about 16K plus 4K, so about 20K at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input tokens`}),t.jsx(n.td,{children:`60M x 8,000`}),t.jsx(n.td,{children:`480B per day, about 330M per minute average`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output tokens`}),t.jsx(n.td,{children:`60M x 400`}),t.jsx(n.td,{children:`24B per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak TPM`}),t.jsx(n.td,{children:`3 x average`}),t.jsx(n.td,{children:`about 1B tokens per minute across all models`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent sandboxes`}),t.jsx(n.td,{children:`1.5M x 240 s / 86,400`}),t.jsx(n.td,{children:`about 4,200 average, about 12K at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Step events`}),t.jsx(n.td,{children:`60M steps x 10 KB`}),t.jsx(n.td,{children:`about 600 GB per day in the run store`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Large blobs`}),t.jsx(n.td,{children:`30% of steps x 100 KB`}),t.jsx(n.td,{children:`about 1.8 TB per day in object storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trace spans`}),t.jsx(n.td,{children:`about 10 per step`}),t.jsx(n.td,{children:`about 600M spans per day, sampled for detail`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Usage events`}),t.jsx(n.td,{children:`model plus tool calls`}),t.jsx(n.td,{children:`about 150M rows per day`})]})]})]}),`
`,t.jsx(n.p,{children:`Illustrative blended prices after caching and routing (replace with your contracts): $0.60 per 1M input tokens, $3 per 1M output tokens.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`input  = 480B x 0.60 / 1M  = about $288K per day
output =  24B x 3.00 / 1M  = about  $72K per day
model spend               = about $360K per day, roughly $130M per year
platform compute, sandboxes, storage = a small fraction of that
`})}),`
`,t.jsx(i,{items:[{value:`~2.1K/s`,label:`peak model calls`},{value:`~1B TPM`,label:`peak token demand, spread over many deployments and providers`},{value:`~20K`,label:`concurrent runs at peak`},{value:`~12K`,label:`concurrent sandboxes at peak`},{value:`~600 GB/day`,label:`run events, plus about 1.8 TB per day of blobs`},{value:`about 90%`,label:`share of total cost that is model tokens, so cost controls focus there`}]}),`
`,t.jsxs(n.p,{children:[`The lesson: workers and databases are ordinary distributed-systems problems; `,t.jsx(n.strong,{children:`model capacity and spend`}),` dominate. A 10% cut in tokens per task saves more than eliminating all compute.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Control plane: define and release agents
POST /v1/agents                                   { "name": "invoice-triage", "team": "finance-ops" }
POST /v1/agents/{agentId}/versions                { "spec": { ...agent spec... } }
201  { "version": "v42", "specHash": "sha256:9c1e...", "evalStatus": "PENDING" }
PUT  /v1/agents/{agentId}/aliases/prod            { "routes": [ { "version": "v41", "weight": 95 }, { "version": "v42", "weight": 5 } ] }

# Tools
POST /v1/tools                                    { "name": "erp.create_credit_note", "mcpServer": "mcp://erp", "risk": "WRITE_IRREVERSIBLE", "approval": "REQUIRED_ABOVE", "threshold": 500 }
POST /v1/tenants/{tenantId}/connections           { "tool": "crm", "auth": "oauth", "scopes": ["contacts.read"] }

# Data plane: run tasks
POST /v1/runs
Idempotency-Key: t-881:ticket-55120
{ "agent": "invoice-triage", "alias": "prod", "tenantId": "t-881", "input": { "ticketId": "55120" },
  "priority": "standard", "budget": { "maxUsd": 0.50, "maxSteps": 30 }, "callbackUrl": "https://..." }
202  { "runId": "run_7Hq", "status": "QUEUED", "agentVersion": "v41" }

GET  /v1/runs/{runId}                             -> status, result, cost, versions used
GET  /v1/runs/{runId}/events                      -> SSE stream: step, tool_call, approval_needed, token, done
POST /v1/runs/{runId}/signals                     { "type": "approval", "decision": "approve", "callId": "c_9" }
POST /v1/runs/{runId}/cancel
POST /v1/batches                                  { "agent": "invoice-triage", "inputsUrl": "s3://...", "priority": "batch" }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency keys`}),` on run creation so client retries do not start duplicate agents (see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version resolved at submission`}),` and returned, so every run is reproducible and attributable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budgets per run`}),` are part of the request, capped by tenant policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Events, not polling`}),`, for interactive use; webhooks for async integrations.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Table`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`agents`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`agent_id`})}),t.jsx(n.td,{children:`Owner team, tenant visibility, description`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`agent_versions`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(agent_id, version)`})}),t.jsx(n.td,{children:`Immutable spec, spec hash, container image digest, eval results, created by`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`aliases`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(agent_id, alias)`})}),t.jsx(n.td,{children:`Weighted routes to versions, updated by the release pipeline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`tools`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`tool_id`})}),t.jsx(n.td,{children:`Schema, MCP server, owner, risk level, rate limits, approval policy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`connections`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(tenant_id, tool_id)`})}),t.jsx(n.td,{children:`Reference to credentials in a vault, scopes, status`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`runs`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`run_id`}),`, shard by hash of `,t.jsx(n.code,{children:`run_id`})]}),t.jsx(n.td,{children:`Tenant, agent version, status, priority, budget, totals, parent run`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`run_events`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(run_id, seq)`})}),t.jsx(n.td,{children:`Append-only history: step started, model result, tool result, signal, timer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`approvals`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`approval_id`})}),t.jsx(n.td,{children:`Run, call, proposed args, approver, decision, expiry`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`memories`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(tenant_id, namespace, key)`})}),t.jsx(n.td,{children:`Long-term memory items with provenance and TTL, plus vectors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`usage_events`})}),t.jsx(n.td,{children:`columnar, partition by day`}),t.jsx(n.td,{children:`Run, step, tenant, team, agent version, model, tokens, cost, latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`quotas`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`(scope, scope_id)`})}),t.jsx(n.td,{children:`Concurrency, TPM share, daily budget per org, team, tenant, agent`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  AGENT ||--o{ AGENT_VERSION : "has"
  AGENT ||--o{ ALIAS : "exposes"
  ALIAS }o--o{ AGENT_VERSION : "routes to"
  AGENT_VERSION }o--o{ TOOL : "allows"
  TENANT ||--o{ CONNECTION : "authorises"
  CONNECTION }o--|| TOOL : "for"
  TENANT ||--o{ RUN : "submits"
  AGENT_VERSION ||--o{ RUN : "executes"
  RUN ||--o{ RUN_EVENT : "history"
  RUN ||--o{ APPROVAL : "waits on"
  RUN ||--o{ USAGE_EVENT : "costs"
  AGENT_VERSION {
    string agent_id
    string version
    string spec_hash
    string image_digest
    string eval_status
  }
  RUN {
    string run_id
    string tenant_id
    string agent_version
    string status
    string priority
    float cost_usd
  }
  RUN_EVENT {
    string run_id
    int seq
    string type
    string payload_ref
  }
`})}),`
`,t.jsxs(n.p,{children:[`Storage choices: `,t.jsx(n.code,{children:`runs`}),` and `,t.jsx(n.code,{children:`run_events`}),` in a horizontally sharded store with conditional writes (sharded Postgres, or a wide-column store such as Cassandra for the event log), keyed by `,t.jsx(n.code,{children:`run_id`}),`; blobs in object storage; usage in a columnar warehouse; memory in a vector database plus a key-value store; quotas and token buckets in Redis.`]}),`
`,t.jsx(n.h2,{id:`step-5-deep-dive-agent-definitions-and-versioning`,children:`Step 5: Deep dive: agent definitions and versioning`}),`
`,t.jsxs(n.p,{children:[`An agent version is a `,t.jsx(n.strong,{children:`build artefact`}),`, not a config row someone edits:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`agent: invoice-triage
version: v42
runtime: declarative-loop          # or: graph, container image for code agents
model_policy:
  default: logical/large
  simple_steps: logical/small       # routed by the gateway
  fallback: [logical/large-alt]
prompts:
  system: prompts/triage-system@3f1a  # content-addressed
tools: [erp.lookup_invoice, erp.create_credit_note, crm.get_account]
memory: { user: read, tenant_kb: read }
limits: { max_steps: 30, max_usd: 0.50, max_wall_clock: 15m }
guardrails: [pii-mask, injection-classifier]
approvals: { erp.create_credit_note: { above: 500, approver_group: finance-leads } }
evals: { suite: invoice-triage-golden, min_pass_rate: 0.92, max_cost_per_task: 0.08 }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immutable and content-addressed`}),`: prompts, tool schemas and code are referenced by hash, so a version always behaves the same, apart from model non-determinism.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Runs pin their version`}),` at start. A resumed run after a deploy uses the same version, which is essential for durable replay: the orchestration code that recorded the history must be the code that replays it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workers support multiple versions`}),` concurrently: declarative versions are data, so one worker can execute many; container-based agents keep old images running until their in-flight runs drain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aliases`}),` decouple callers from versions and carry weights for canaries.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Draft
  Draft --> Evaluating: version created
  Evaluating --> Rejected: below thresholds
  Evaluating --> Approved: passes evals and policy
  Approved --> Canary: alias weight 1 to 10 percent
  Canary --> Live: online metrics hold
  Canary --> RolledBack: regression detected
  Live --> Draining: newer version live
  Draining --> Retired: no in-flight runs
  RolledBack --> [*]
  Rejected --> [*]
  Retired --> [*]
`})}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-the-durable-orchestration-runtime`,children:`Step 6: Deep dive: the durable orchestration runtime`}),`
`,t.jsx(n.p,{children:`The runtime turns "call the model, call tools, repeat" into a crash-proof workflow, in the style of Temporal or similar engines:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event-sourced history`}),`: every step result (model reply, tool result, signal, timer) is appended to `,t.jsx(n.code,{children:`run_events`}),` with a sequence number. Run state is a fold over the history, and a snapshot every N events keeps replay fast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`History shards`}),`: runs are hashed into a fixed number of shards (thousands), each owned by one history service instance at a time via leases. 2,100 model steps per second plus tool events is roughly 5,000 to 10,000 appends per second, comfortably spread across shards. A fixed shard count with many shards per node makes rebalancing a matter of moving shard ownership, not data (see `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`Consistent Hashing`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task queues by cell, priority and agent pool`}),`: when a step is ready, a task goes to a matching service; workers long-poll for tasks they can execute. This gives backpressure for free: tasks wait if workers or tokens are scarce.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Activities are the side effects`}),`: model calls, tool calls and sandbox executions run as activities with timeouts, heartbeats and retry policies. Their results are recorded, so on replay they are not executed again. Tool calls carry an idempotency key derived from run, step and call ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timers and signals`}),`: approvals, scheduled follow-ups and webhooks from external systems arrive as signals; a run waiting for days holds no worker.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`History limits`}),`: a run with thousands of steps produces a huge history. Compact by `,t.jsx(n.strong,{children:`continuing as a new run`}),` with a summarised state, and store large payloads by reference.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fencing`}),`: every append is conditional on the expected sequence number, so a stale worker cannot write after its lease expired.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Build or buy: running a mature engine (Temporal, or a cloud workflow service) is usually wiser than writing one. The platform adds agent-specific layers on top: budgets, model and tool gateways, approvals, eval hooks.`}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-quotas-admission-and-scheduling`,children:`Step 7: Deep dive: quotas, admission and scheduling`}),`
`,t.jsxs(n.p,{children:[`Quotas are hierarchical: `,t.jsx(n.strong,{children:`organisation, team, agent, tenant`}),`, each with concurrency limits, a share of TPM per model class, and money budgets per day and month.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Admission`}),` at `,t.jsx(n.code,{children:`POST /runs`}),`: check tenant and agent concurrency and budget; queue or reject with `,t.jsx(n.code,{children:`retry-after`}),`. Batch submissions are expanded lazily so a 1M-input batch does not create 1M queued runs at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Step scheduling`}),`: before each model activity, reserve tokens from the right pool. Inside each priority class, deficit round robin on estimated tokens across tenants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Priority classes`}),`: interactive, standard, batch. Batch runs can be preempted at step boundaries because they are durable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity pools`}),`: provisioned throughput for the steady base, pay-as-you-go across regions for peaks, a second provider for failover, and self-hosted open-weights models for high-volume simple steps.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The detailed mechanics, worked numbers and autoscaling rules are in `,t.jsx(n.a,{href:`#/agentic-ai/scaling-agent-infrastructure`,children:`Scaling Agent Infrastructure`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-model-gateway-at-platform-scale`,children:`Step 8: Deep dive: model gateway at platform scale`}),`
`,t.jsxs(n.p,{children:[`All model traffic goes through the `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`. At 1B peak TPM, three platform-specific concerns stand out:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache-affinity routing`}),`: agent steps of one run share a long prefix (system prompt, tool schemas, earlier steps). Routing all steps of a run to the same deployment keeps the provider prompt cache warm; for self-hosted models, route by prefix hash to the replica holding the KV cache. With 8,000-token inputs where most is a repeated prefix, the cache hit rate is one of the biggest cost levers in the whole platform.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logical models per agent spec`}),`: agents name `,t.jsx(n.code,{children:`logical/large`}),`, not vendor model IDs, so the platform can move traffic between providers, regions and self-hosted fleets after evals, without touching agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Attribution headers`}),`: every call carries run ID, step, tenant, team and agent version, so the usage ledger can answer "which version of which agent spent this".`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-tool-registry-mcp-servers-and-the-tool-gateway`,children:`Step 9: Deep dive: tool registry, MCP servers and the tool gateway`}),`
`,t.jsx(n.p,{children:`Tools are where agents touch real systems, so they get the same governance as APIs:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registry entry per tool`}),`: JSON schema, description, owner team, MCP server or HTTP endpoint, `,t.jsx(n.strong,{children:`risk level`}),` (read, write, irreversible), data classification, rate limits, timeout, approval policy, and version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool gateway (MCP proxy)`}),`: workers never talk to MCP servers directly. The gateway terminates MCP sessions, checks the agent version allows the tool, checks the tenant has a connection, `,t.jsx(n.strong,{children:`injects credentials`}),` from the vault (short-lived, scoped to the tenant or end user), enforces per-tool bulkheads and rate limits, records audit events, and marks results as `,t.jsx(n.strong,{children:`untrusted content`}),` for the agent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delegated user auth`}),`: when an agent acts for a user (read their calendar), the platform runs an OAuth flow once and stores refresh tokens in a vault; the agent only ever sees a tool handle, never a token.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool selection`}),`: agents with access to hundreds of tools suffer from long schemas and confusion. Give each version an allow-list and optionally retrieve the most relevant tools per step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity`}),`: 1,000 tool calls per second land on internal systems built for humans. Owners publish limits in the registry; the gateway enforces them and queues rather than overloading.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-memory-state-and-sandboxes`,children:`Step 10: Deep dive: memory, state and sandboxes`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run state`}),` lives in the event history plus snapshots, with large tool outputs in object storage by reference. This is the agent's short-term memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-term memory`}),` is per tenant and per user, in namespaces that are part of every query key, with provenance (which run wrote it) so poisoned memories can be traced and purged. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandboxes`}),` run in a separate pool of hosts using microVMs (Firecracker-style) or gVisor. Each task gets a fresh sandbox, never reused across tenants. Warm pools sized at about 12,000 for peak, filled from snapshots of pre-booted images to cut start time. Default-deny network egress, with per-agent allow-lists through an egress proxy. CPU, memory, disk and wall-clock limits enforced per sandbox. Session sandboxes for long coding tasks hibernate when idle.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-evals-and-the-release-pipeline`,children:`Step 11: Deep dive: evals and the release pipeline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  PR["New agent version"] --> CI["Static checks: schema, tools allowed, budgets"]
  CI --> OFF["Offline evals: golden tasks, simulated users"]
  OFF --> SAFE["Safety and red team suite"]
  SAFE --> COST["Cost and latency regression"]
  COST -->|"pass"| CAN["Canary 1 percent via alias"]
  CAN --> ONL["Online evals: sampled judge scores, task success, escalations"]
  ONL -->|"holds"| RAMP["Ramp 10, 50, 100 percent"]
  ONL -->|"regresses"| RB["Automatic rollback"]
  COST -->|"fail"| REJ["Rejected with report"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline evals`}),` run each version against a golden task set with mocked or sandboxed tools, scoring task success, tool-call correctness, safety and cost per task. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Canaries by alias weight`}),`: new runs are assigned versions by weight; in-flight runs keep their version. Compare success rate, steps per run, cost per run, escalation and guardrail-trigger rates between versions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic rollback`}),` when a metric crosses its threshold, for example steps per run up 40%, which also shows in spend-rate monitoring.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model changes are releases too`}),`: when the gateway moves a logical model to a new provider model, the same eval gates apply per agent.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-observability-and-cost-attribution`,children:`Step 12: Observability and cost attribution`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One trace per run`}),` across workers, resumes and sub-agents, with spans for steps, model calls (tokens, model, cache hits), tool calls and sandbox executions, using OpenTelemetry with GenAI semantic conventions (see `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tail-based sampling`}),`: keep full detail for failed, slow, expensive or flagged runs and a small random sample of the rest; keep metrics and usage for 100%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost ledger`}),`: gateway and tool gateway usage events flow through a stream into the warehouse, joined on run ID. Dashboards and chargeback by team, tenant, agent and version; budgets enforced from near-real-time aggregates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt and output logging`}),` follows tenant retention policy, redacted, encrypted, access audited.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-security-and-isolation`,children:`Step 13: Security and isolation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cells`}),`: tenants are assigned to cells, each a full copy of the data plane (orchestrator shards, workers, queues, stores, sandbox pool) in a region. 20 cells at about 500K tasks per day each. A bad deploy or a poisoned queue hits one cell. Large or regulated tenants get dedicated cells.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data isolation`}),`: tenant ID in every key and query, row-level security in shared stores, per-tenant encryption keys for sensitive tenants, memory and cache namespaces per tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compute isolation`}),`: microVM sandboxes per task, no cross-tenant reuse, workers carry no secrets beyond short-lived per-run tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Least-privilege tools`}),`: per-version allow-lists, risk levels, approvals for irreversible actions, scoped credentials injected at the tool gateway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt injection`}),`: tool and web content treated as untrusted; policy checks on tool calls happen outside the model; sensitive actions need approval regardless of what the model says. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit`}),`: every tool call, approval, version change and credential use written to an append-only audit log.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-high-level-architecture`,children:`Step 14: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph CP["Control plane, global"]
    REG["Agent registry and versions"]
    TREG["Tool registry"]
    POL["Quotas and policy"]
    REL["Eval and release pipeline"]
    VAULT["Credential vault"]
    CR["Cell router"]
  end
  subgraph Cell["Cell, one of many"]
    API["Runs API and admission"]
    HIST["History service, sharded"]
    MATCH["Task queues"]
    WRK["Agent workers"]
    TGW["Tool gateway, MCP proxy"]
    SBX["Sandbox pool"]
    MEM["Memory service"]
    RS[("Run store")]
    OBJ[("Object storage")]
  end
  subgraph Shared["Shared services"]
    MGW["Model gateway"]
    PROV["Providers and regions"]
    SELF["Self-hosted models"]
    MCP["MCP servers and internal APIs"]
    OBS["Traces and metrics"]
    LED[("Usage ledger")]
  end
  CLIENT["Team apps and customers"] --> CR
  CR --> API
  API --> HIST
  HIST --> RS
  HIST --> MATCH
  MATCH --> WRK
  WRK --> HIST
  WRK --> MGW
  WRK --> TGW
  WRK --> SBX
  WRK --> MEM
  WRK --> OBJ
  MGW --> PROV
  MGW --> SELF
  TGW --> MCP
  TGW --> VAULT
  REG --> WRK
  TREG --> TGW
  POL --> API
  POL --> MGW
  REL --> REG
  MGW --> LED
  TGW --> LED
  WRK -.-> OBS
  OBS --> REL
`})}),`
`,t.jsx(n.h2,{id:`step-15-key-flow-an-async-run-with-a-tool-approval`,children:`Step 15: Key flow: an async run with a tool approval`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant App as Team app
  participant API as Runs API
  participant H as History service
  participant W as Worker
  participant M as Model gateway
  participant T as Tool gateway
  participant R as Reviewer
  App->>API: POST runs, idempotency key, alias prod
  API->>API: resolve alias to v41, check quota and budget
  API->>H: create run, append RunStarted
  API-->>App: 202 run id
  H->>W: step task via queue
  W->>M: model call with run and tenant tags
  M-->>W: tool call lookup invoice
  W->>T: erp lookup with idempotency key
  T-->>W: result marked untrusted
  W->>H: append step results
  W->>M: next model call
  M-->>W: tool call create credit note 800 EUR
  W->>H: append ApprovalRequested, run waits
  H-->>R: notify with exact arguments
  R->>API: signal approve
  API->>H: append signal
  H->>W: resume task
  W->>T: create credit note, same idempotency key
  T-->>W: done
  W->>H: append RunCompleted with cost
  H-->>App: webhook run completed
`})}),`
`,t.jsx(c,{title:`One run through the platform, including a crash and a canary`,height:420,nodes:[{id:`app`,label:`Team app`,sub:`tenant t-881`,x:6,y:50,kind:`client`},{id:`api`,label:`Runs API`,sub:`cell 7`,x:26,y:20,kind:`service`},{id:`hist`,label:`History service`,sub:`shard 1042`,x:26,y:80,kind:`db`},{id:`w1`,label:`Worker A`,sub:`standard pool`,x:50,y:20,kind:`worker`},{id:`w2`,label:`Worker B`,sub:`standard pool`,x:50,y:80,kind:`worker`},{id:`mgw`,label:`Model gateway`,sub:`cache affinity`,x:74,y:12,kind:`lb`},{id:`tgw`,label:`Tool gateway`,sub:`MCP proxy, vault`,x:74,y:50,kind:`lb`},{id:`sbx`,label:`Sandbox`,sub:`microVM, warm`,x:74,y:88,kind:`worker`},{id:`led`,label:`Usage ledger`,sub:`cost per version`,x:94,y:50,kind:`db`}],steps:[{from:`app`,to:`api`,label:`POST /runs alias prod`,detail:`The cell router sent tenant t-881 to cell 7. The API checks the idempotency key, tenant concurrency and budget, and resolves alias prod by weight: this run gets canary version v42 at 5 percent.`},{from:`api`,to:`hist`,label:`RunStarted v42, shard 1042`,tone:`ok`,detail:`The run is hashed to a history shard and the first event is appended. The API returns 202 with the run ID and the pinned version.`},{from:`hist`,to:`w1`,label:`step task 1`,detail:`Worker A long-polls the standard queue for cell 7 and receives the first step. It loads the v42 spec from the registry cache.`},{from:`w1`,to:`mgw`,label:`model call, 8.1k in`,tone:`ok`,detail:`The gateway reserves tokens from the tenant share, routes to the deployment already holding this agent prefix in its prompt cache, and tags usage with run, tenant and v42.`},{from:`w1`,to:`sbx`,label:`run reconciliation script`,detail:`The model asks to compute totals in code. A warm microVM is claimed, egress is denied by default, and the script runs with a 30 second limit.`},{from:`w1`,to:`w1`,label:`worker A killed by node drain`,tone:`bad`,detail:`The sandbox result was recorded in history, but the worker dies before the next model call. Its task lease stops heartbeating.`},{from:`hist`,to:`w2`,label:`lease expired, resume at step 3`,tone:`warn`,detail:`Worker B gets the task, replays the history (no model or sandbox call is repeated), and continues with the same pinned version v42.`},{from:`w2`,to:`tgw`,label:`erp.update_invoice, key run:3:c1`,tone:`ok`,detail:`The tool gateway checks that v42 allows this tool and t-881 has an ERP connection, injects a short-lived credential, applies the ERP bulkhead and audits the call.`},{from:`tgw`,to:`led`,label:`cost 0.06 USD, 5 steps`,tone:`ok`,detail:`Model and tool usage events land in the ledger. The release pipeline compares v42 with v41 on success rate, steps and cost per run before ramping the canary.`}]}),`
`,t.jsx(n.h2,{id:`scaling-sharding-and-caching`,children:`Scaling, sharding and caching`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cells`}),` scale the platform horizontally; inside a cell, history shards, queues and worker pools scale independently.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Shard runs by `,t.jsx(n.code,{children:`run_id`})]}),` for even spread. Tenant-level queries (list my runs) go to a secondary index or the warehouse, not across shards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot tenants`}),` are handled by quotas and by spreading their runs across shards, never by tenant-sharding the run store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registry and policy caches`}),` in every worker and gateway, invalidated on version and alias changes. Specs are immutable so caching them is safe; only aliases change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt and KV caches`}),` maintained by affinity routing; `,t.jsx(n.strong,{children:`tool result caches`}),` for idempotent reads, scoped by tenant with short TTLs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global control plane, regional data planes`}),`: if the control plane is down, cells keep running with cached specs and policies.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Provider outage or throttling`}),t.jsx(n.td,{children:`Steps stall, runs time out`}),t.jsx(n.td,{children:`Multi-deployment pools, failover chains validated by evals, pause runs in a waiting state, shed batch first`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Worker crash or deploy`}),t.jsx(n.td,{children:`In-flight steps lost`}),t.jsx(n.td,{children:`Leases and heartbeats, resume from history, idempotent activities`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`History shard overloaded`}),t.jsx(n.td,{children:`Slow appends for many runs`}),t.jsx(n.td,{children:`Many small shards, move shard ownership, snapshot to bound replay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bad agent version`}),t.jsx(n.td,{children:`Wrong actions or cost spike`}),t.jsx(n.td,{children:`Eval gates, canary by alias, automatic rollback on success or spend regression`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runaway agent loop`}),t.jsx(n.td,{children:`Cost and quota burn`}),t.jsx(n.td,{children:`Step, token, time and money limits per run, spend-rate alerts per version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sandbox pool exhausted`}),t.jsx(n.td,{children:`Code steps wait`}),t.jsx(n.td,{children:`Warm pool autoscaling, per-tenant sandbox caps, queue with timeout`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MCP server or internal API down`}),t.jsx(n.td,{children:`Tool calls fail`}),t.jsx(n.td,{children:`Circuit breaker per tool, typed errors to the agent, retry later via timer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Noisy tenant`}),t.jsx(n.td,{children:`Others queue`}),t.jsx(n.td,{children:`Fair queuing, per-tenant caps, shuffle sharding, dedicated cells for large tenants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replay mismatch after code change`}),t.jsx(n.td,{children:`Run cannot resume`}),t.jsx(n.td,{children:`Version pinning, workers keep old versions until drained, replay tests in CI`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memory poisoning by injected content`}),t.jsx(n.td,{children:`Bad behaviour in later runs`}),t.jsx(n.td,{children:`Provenance on memory writes, write policies, purge by source run`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cell failure`}),t.jsx(n.td,{children:`Tenants in that cell affected`}),t.jsx(n.td,{children:`Bounded blast radius, regional failover of cell with replicated stores`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Agent definition`}),t.jsx(n.td,{children:`Declarative spec, plus containers for code agents`}),t.jsx(n.td,{children:`Code only: flexible but hard to govern, evaluate and run multi-version in one worker`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Execution model`}),t.jsx(n.td,{children:`Durable, event-sourced workflows`}),t.jsx(n.td,{children:`Stateless loops in request handlers: lose work on crash, cannot wait for humans`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runtime`}),t.jsx(n.td,{children:`Mature workflow engine plus agent layers`}),t.jsx(n.td,{children:`Custom engine: years of edge cases in leases, timers and replay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool access`}),t.jsx(n.td,{children:`Central tool gateway with injected credentials`}),t.jsx(n.td,{children:`Direct MCP from workers: credentials spread, no central audit or limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Isolation`}),t.jsx(n.td,{children:`Cells plus per-task microVMs`}),t.jsx(n.td,{children:`One global fleet: simpler, but every incident is global`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model access`}),t.jsx(n.td,{children:`Logical models via gateway`}),t.jsx(n.td,{children:`Vendor SDKs in agents: lock-in, no attribution or failover`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Release`}),t.jsx(n.td,{children:`Eval gates and alias canaries`}),t.jsx(n.td,{children:`Edit prompts in place: no rollback, no attribution of regressions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Run store sharding`}),t.jsx(n.td,{children:`By run ID`}),t.jsx(n.td,{children:`By tenant: hot tenants become hot shards`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Teams ship agents quickly on shared, hardened infrastructure`,`Runs survive crashes, deploys and long human waits`,`Versioned agents with eval gates make changes safe and reversible`,`Central model and tool gateways give governance, attribution and failover`,`Cells and fair queuing bound blast radius and noisy neighbours`,`Cost is visible per run, tenant, team and agent version`],cons:[`Large platform surface to build and operate, with many stateful components`,`Durable workflow constraints (determinism, version pinning) add developer friction`,`Extra hops through gateways add latency to every step`,`Declarative specs cannot express every agent, so two runtimes coexist`,`Cells complicate cross-tenant features and capacity planning`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution engines`}),` such as Temporal are widely used for long-running workflows and increasingly for agent orchestration; LangGraph provides checkpointing for graph-based agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed agent runtimes`}),` from cloud providers (for example Amazon Bedrock AgentCore, Google Vertex AI Agent Engine and Azure AI Foundry Agent Service) package runtime, memory, tool access and observability as services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP`}),` has become a common standard for exposing tools to agents, and several gateways now proxy and govern MCP traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cell-based architecture`}),` is a pattern AWS has written about extensively for limiting blast radius in multi-tenant services.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandboxes`}),`: Firecracker microVMs and gVisor are common foundations for isolated code execution; hosted sandbox services such as E2B and Modal offer this as an API.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent platforms as an internal product`}),`: large companies increasingly treat agent infrastructure like their service platform, with golden paths, registries and paved-road security.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP gateways and registries`}),`: central discovery, auth and audit of MCP servers is becoming a standard platform component.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Longer, more autonomous runs`}),` shift the design toward session sandboxes, context compaction and continue-as-new style history management.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent identity`}),`: treating each agent version and run as a workload identity with its own scoped credentials, rather than borrowing a service account.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online evals in the release loop`}),`: sampled LLM-judge scoring of production runs feeding canary decisions automatically.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`The platform is a `,t.jsx(n.strong,{children:`staffing agency for robots`}),`. Each agent version is a job description signed off after an exam (evals). The agency keeps a shift log for every job (event history), so if a worker goes home sick mid-task, another picks up exactly where the log ends. Workers never hold the keys to client buildings; the front desk (tool gateway) lends them a badge for one room for one hour, and certain doors need a manager's signature (approvals). Clients are split across branch offices (cells), so a fire in one branch does not stop the others, and every hour worked is billed to the right client (cost ledger).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Walk through the capacity estimate for 10M agent tasks per day.`,children:t.jsx(n.p,{children:`10M per day is about 116 starts per second, say 350 at peak. At 6 model steps per task that is 60M model calls, about 2,100 per second at peak. With 8,000 input and 400 output tokens per call, that is 480B input and 24B output tokens per day, around 1B tokens per minute at peak, which needs many deployments across regions and providers plus self-hosted models for simple steps. Little's law gives about 16K concurrent runs from 45-second runs plus about 4K from the long tail. Sandboxes: 1.5M per day for 4 minutes is about 4K concurrent, 12K at peak. At illustrative blended prices, model spend is several hundred thousand dollars a day, so it dominates design priorities.`})}),`
`,t.jsx(s,{q:`Why pin agent versions per run, and how do you deploy without breaking in-flight runs?`,children:t.jsx(n.p,{children:`Durable runs replay their history through the orchestration logic; if the logic or spec changes mid-run, replay can diverge and runs can take different actions than recorded. Pinning makes runs reproducible and attributable. Aliases route only new runs to new versions; declarative specs are data so workers execute any version; container-based agents keep old images running until in-flight runs drain. CI includes replay tests of recorded histories against new runtime code.`})}),`
`,t.jsx(s,{q:`How do you isolate tenants on a shared agent platform?`,children:t.jsx(n.p,{children:`At several layers: cells assign groups of tenants to separate data-plane copies, with dedicated cells for large or regulated tenants. Inside a cell, tenant IDs are in every key, with row-level security and per-tenant encryption keys where needed, plus per-tenant namespaces for memory and caches. Compute isolation uses a fresh microVM per sandbox task, never reused across tenants. Credentials are per-tenant, held in a vault and injected by the tool gateway. Fairness controls (quotas, fair queuing, shuffle sharding) stop noisy neighbours.`})}),`
`,t.jsx(s,{q:`Why put a tool gateway in front of MCP servers instead of letting agents connect directly?`,children:t.jsx(n.p,{children:`Direct connections spread credentials into workers and prompts, give no central audit, and let an agent fleet overload internal APIs. A gateway checks the agent version's tool allow-list and the tenant's connection, injects short-lived scoped credentials, enforces per-tool rate limits and bulkheads, applies approval policies on risky calls, marks outputs as untrusted, and records every call for audit and cost. It also gives one place to version tools and to block a compromised MCP server.`})}),`
`,t.jsx(s,{q:`How would you design the release process for agent versions?`,children:t.jsx(n.p,{children:`Treat versions as build artefacts: immutable, content-addressed. CI runs static checks (schema, allowed tools, budgets), offline evals on golden tasks with sandboxed tools, safety suites and cost and latency regression. A passing version goes to canary through alias weights, typically 1 to 5%, comparing success rate, steps per run, cost per run, escalations and guardrail triggers with the current version, plus sampled online judge scores. Ramp up if metrics hold, roll back automatically if they regress. Model changes in the gateway go through the same gates per agent.`})}),`
`,t.jsx(s,{q:`What is the hardest scaling bottleneck and how do you handle it?`,children:t.jsx(n.p,{children:`Model token capacity. At about 1B peak tokens per minute no single provider deployment is enough, so the gateway pools provisioned throughput, pay-as-you-go across regions, a second provider and self-hosted models, routes by live headroom while keeping prompt-cache affinity, and enforces hierarchical quotas with fair queuing and priority classes. Batch work uses batch APIs or is preempted at step boundaries. Reducing tokens per step through compaction and small-model routing raises effective capacity more than anything else.`})}),`
`,t.jsx(s,{q:`How do you attribute cost when one run spans many models, tools and sub-agents?`,children:t.jsx(n.p,{children:`Every model and tool call carries run ID, parent run ID, step, tenant, team and agent version as metadata. The model and tool gateways emit usage events with tokens, cached tokens, compute seconds and computed cost from a versioned price table. A stream joins them into a ledger by run ID and rolls up through parent runs. Dashboards, budgets, chargeback and canary comparisons all read the ledger, and per-run budgets are enforced in near real time from the same events.`})}),`
`,t.jsx(s,{q:`What happens when a cell fails?`,children:t.jsx(n.p,{children:`Tenants in that cell lose new run admission and in-flight runs stall, while other cells are unaffected, which is the point of cells. The run store and queues are replicated across zones within the region, so most failures are zone-level and recover automatically. For a regional loss, the cell is failed over to a standby region from replicated stores, and runs resume from their histories with idempotent tool calls preventing duplicate effects. The cell router updates the tenant mapping.`})}),`
`,t.jsx(s,{q:`How do you stop prompt injection from making agents misuse tools?`,children:t.jsx(n.p,{children:`Assume the model can be manipulated. Tool outputs and fetched content are labelled untrusted; the tool gateway enforces allow-lists, argument validation and risk-based policy outside the model; irreversible or high-value actions require human approval showing the exact arguments; credentials are scoped to the tenant and task with short lifetimes; sandboxes deny egress by default; memory writes carry provenance so poisoned content can be purged. Injection classifiers help but are one layer, not the defence.`})}),`
`,t.jsx(s,{q:`Would you build or buy the orchestration runtime?`,children:t.jsx(n.p,{children:`Usually buy or adopt a mature durable execution engine (open-source or managed) and build agent-specific layers on top: specs and versioning, budgets, approvals, model and tool gateways, eval hooks and cost attribution. Correct leases, timers, replay and history management are hard and well solved. Build your own only with unusual requirements, such as extreme scale with a narrow workload, and a team prepared to own it for years.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A large-scale agent platform separates a `,t.jsx(n.strong,{children:`control plane`}),` (versioned agents, tool registry, policies, eval-gated releases) from `,t.jsx(n.strong,{children:`cell-based data planes`}),` running `,t.jsx(n.strong,{children:`durable, event-sourced runs`}),` sharded by run ID. `,t.jsx(n.strong,{children:`Model and tool gateways`}),` concentrate routing, credentials, limits, audit and cost attribution; `,t.jsx(n.strong,{children:`microVM sandboxes`}),` and tenant-scoped memory provide isolation. Estimate in `,t.jsx(n.strong,{children:`tokens, concurrent runs, sandboxes and dollars`}),`, because at 10M tasks a day model spend dominates, and every design choice from compaction to cache affinity to canary metrics should be judged by its effect on that.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};