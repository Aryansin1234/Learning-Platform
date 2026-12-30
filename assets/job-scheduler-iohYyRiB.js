import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Distributed Job Scheduler`,summary:`A full system design walkthrough for running cron and one-off jobs at scale: time-bucketed storage, timing wheels, leases and leader election, at-least-once execution with idempotent workers, retries with backoff, DAG dependencies, priorities, tenant fairness and missed-run policies.`,level:`Advanced`,tags:[`HLD`,`scheduler`,`cron`,`leases`,`leader election`,`timing wheel`,`at-least-once`,`idempotency`,`retries`,`DAG`,`fairness`],order:12};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A distributed job scheduler stores `,t.jsx(n.strong,{children:`job definitions`}),` (a cron expression or a one-off time, plus what to run) and makes sure each job `,t.jsx(n.strong,{children:`fires at the right time, exactly once in intent and at least once in practice`}),`. Due times live in `,t.jsx(n.strong,{children:`time-bucketed, sharded storage`}),`. `,t.jsx(n.strong,{children:`Scheduler nodes own shards through leases`}),` and move due jobs into `,t.jsx(n.strong,{children:`priority queues`}),`. `,t.jsx(n.strong,{children:`Workers`}),` pull tasks, hold a `,t.jsx(n.strong,{children:`heartbeat lease`}),` while running, and report results. Crashes are handled by `,t.jsx(n.strong,{children:`lease expiry and retries with backoff`}),`, so workers must be `,t.jsx(n.strong,{children:`idempotent`}),`. On top sit `,t.jsx(n.strong,{children:`DAG dependencies`}),`, `,t.jsx(n.strong,{children:`per-tenant fairness`}),` and a `,t.jsx(n.strong,{children:`missed-run policy`}),` for what happens after downtime.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`distributed job scheduler`}),` is a platform service that runs work at a given time or on a recurring schedule, across many machines, and survives the failure of any one of them. Think of it as `,t.jsx(n.code,{children:`cron`}),` that does not live on one box: it knows about every job in the company, knows which ones are due, hands them to a fleet of workers, and keeps a durable record of every run.`]}),`
`,t.jsxs(n.p,{children:[`The hard parts are not parsing cron expressions. They are: `,t.jsx(n.strong,{children:`never losing a due job`}),` when a node dies, `,t.jsx(n.strong,{children:`not running it twice at the same time`}),` when two nodes both think they own it, `,t.jsx(n.strong,{children:`spreading load`}),` when a million jobs all say "run at midnight", and `,t.jsx(n.strong,{children:`deciding what to do`}),` with runs that were missed during an outage.`]}),`
`,t.jsxs(n.p,{children:[`It is closely related to a `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queue`}),` with delayed delivery, but it adds recurring schedules, run history, dependencies, retries with policy, and an operator UI.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Create, update, pause, resume and delete jobs.`}),` A job has a schedule, a target (HTTP endpoint, container image, queue message or function), a payload, and policies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schedule types`}),`: cron expressions with a time zone (`,t.jsx(n.code,{children:`0 9 * * MON-FRI`}),` in `,t.jsx(n.code,{children:`Europe/Berlin`}),`), fixed intervals (every 15 minutes), and `,t.jsx(n.strong,{children:`one-off`}),` runs at a specific instant or after a delay.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Execution`}),`: dispatch due jobs to workers, track status per run (queued, running, succeeded, failed, timed out), capture logs and exit codes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries`}),` with a configurable policy: max attempts, exponential backoff, jitter, and which errors are retriable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeouts`}),` per run and `,t.jsx(n.strong,{children:`cancellation`}),` of a running job.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dependencies`}),`: a workflow of jobs as a `,t.jsx(n.strong,{children:`DAG`}),` (run B and C after A succeeds, run D after both).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Priorities`}),` and `,t.jsx(n.strong,{children:`per-tenant quotas`}),` so one team cannot starve everyone else.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Missed-run policy`}),`: after downtime, fire once, fire every missed run, or skip. `,t.jsx(n.strong,{children:`Concurrency policy`}),`: allow overlapping runs, forbid them, or replace the old one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Manual trigger`}),` and `,t.jsx(n.strong,{children:`backfill`}),` for a past time range.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: once the API returns success, the job will run, even if nodes fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeliness`}),`: fire within about 1 s of the due time at p99 for normal jobs. This is not a hard real-time system.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At-least-once execution`}),`, with tooling that makes duplicate effects avoidable (run ids, fencing tokens).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No duplicate concurrent runs`}),` of the same job run under normal operation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: no single scheduler node is a single point of failure. Target 99.99% for scheduling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Horizontal scale`}),` to hundreds of millions of jobs and tens of thousands of fires per second, with spiky peaks at the top of each minute and hour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-tenant isolation`}),` and auditability.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Building the compute platform itself (we dispatch to Kubernetes, a worker fleet or serverless functions).`}),`
`,t.jsx(n.li,{children:`A full data-pipeline authoring language (we accept DAG definitions, we do not design the SDK).`}),`
`,t.jsx(n.li,{children:`Hard real-time guarantees in the millisecond range.`}),`
`,t.jsx(n.li,{children:`Exactly-once side effects in external systems; that is the job's own responsibility, helped by idempotency keys.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 50M recurring job definitions, 300M one-off jobs created per day, on average each recurring job fires 10 times per day, run record about 500 bytes, job definition about 2 KB.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recurring fires per day`}),t.jsx(n.td,{children:`50M x 10`}),t.jsx(n.td,{children:`500M`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`One-off fires per day`}),t.jsx(n.td,{children:`300M`}),t.jsx(n.td,{children:`300M`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Total fires per day`}),t.jsx(n.td,{children:`500M + 300M`}),t.jsx(n.td,{children:`about 800M`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average fire rate`}),t.jsx(n.td,{children:`800M / 86,400 s`}),t.jsx(n.td,{children:`about 9.3K per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Top-of-minute and top-of-hour peak`}),t.jsx(n.td,{children:`many crons use minute 0 and second 0`}),t.jsx(n.td,{children:`20x to 50x average, about 200K to 450K in one second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Job definitions`}),t.jsx(n.td,{children:`50M x 2 KB`}),t.jsx(n.td,{children:`about 100 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pending one-off jobs`}),t.jsx(n.td,{children:`up to 7 days of backlog x 300M x 1 KB`}),t.jsx(n.td,{children:`about 2 TB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Run history`}),t.jsx(n.td,{children:`800M x 500 B`}),t.jsx(n.td,{children:`about 400 GB per day, about 12 TB for 30 days`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lease heartbeats`}),t.jsx(n.td,{children:`1M running tasks / 10 s interval`}),t.jsx(n.td,{children:`about 100K writes per second`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~800M/day`,label:`job executions`},{value:`~9K/s`,label:`average fire rate`},{value:`20-50x`,label:`peak at second 0 of minute 0`},{value:`under 1 s`,label:`target p99 fire delay`},{value:`10-30 s`,label:`typical worker lease length`},{value:`~12 TB`,label:`run history for 30 days`}]}),`
`,t.jsxs(n.p,{children:[`The average is easy. The `,t.jsx(n.strong,{children:`alignment peak`}),` is the real design driver: humans write `,t.jsx(n.code,{children:`0 * * * *`}),` far more often than `,t.jsx(n.code,{children:`37 * * * *`}),`. Expect a huge spike at every full hour and an even bigger one at midnight UTC. Smoothing that spike (Step 12) matters more than raw throughput.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Create a recurring job
POST /v1/jobs
Idempotency-Key: billing-nightly-invoices-v1
Content-Type: application/json

{ "name": "nightly-invoices",
  "tenant": "billing",
  "schedule": { "type": "cron", "expr": "0 2 * * *", "timezone": "America/New_York" },
  "target": { "type": "http", "url": "https://billing.internal/run-invoices", "method": "POST" },
  "payload": { "region": "us" },
  "priority": "high",                   # critical | high | normal | low
  "timeoutSec": 1800,
  "retry": { "maxAttempts": 5, "backoff": "exponential", "initialSec": 30, "maxSec": 1800, "jitter": true },
  "missedRunPolicy": "fire_once",       # fire_once | fire_all | skip
  "concurrencyPolicy": "forbid",        # allow | forbid | replace
  "startingDeadlineSec": 3600 }         # give up on a run older than this

201 Created
{ "jobId": "job_8f2", "nextFireTime": "2027-01-01T07:00:00Z" }

# One-off job
POST /v1/jobs   { "schedule": { "type": "once", "at": "2027-01-03T10:15:00Z" }, "target": {...} }

# Lifecycle
PATCH  /v1/jobs/{jobId}            { "paused": true }
DELETE /v1/jobs/{jobId}
POST   /v1/jobs/{jobId}:trigger    # run now
POST   /v1/jobs/{jobId}:backfill   { "from": "2026-12-01", "to": "2026-12-07" }

# Runs
GET    /v1/jobs/{jobId}/runs?status=failed&limit=50
GET    /v1/runs/{runId}
POST   /v1/runs/{runId}:cancel

# Workflows (DAGs)
POST /v1/workflows
{ "name": "daily-etl",
  "schedule": { "type": "cron", "expr": "0 1 * * *", "timezone": "UTC" },
  "tasks": [
    { "id": "extract",   "target": {...} },
    { "id": "transform", "target": {...}, "dependsOn": ["extract"] },
    { "id": "load",      "target": {...}, "dependsOn": ["transform"], "triggerRule": "all_success" } ] }

# Worker protocol (pull)
POST /v1/workers/poll       { "workerId": "w-17", "queues": ["high", "normal"], "max": 10 }
POST /v1/runs/{runId}/heartbeat  { "leaseToken": 42, "progress": 0.6 }
POST /v1/runs/{runId}/complete   { "leaseToken": 42, "status": "succeeded", "output": {...} }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The response returns `,t.jsx(n.code,{children:`nextFireTime`}),` so the caller can confirm the time zone was interpreted correctly.`]}),`
`,t.jsxs(n.li,{children:[`Workers `,t.jsx(n.strong,{children:`pull`}),` work instead of the scheduler pushing it. Pulling gives natural backpressure: a busy worker simply does not ask for more.`]}),`
`,t.jsxs(n.li,{children:[`Every worker call carries a `,t.jsx(n.strong,{children:`lease token`}),` (a fencing token). A completion with an old token is rejected, so a "zombie" worker that lost its lease cannot overwrite the result of the retry.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  JOB ||--o{ JOB_RUN : produces
  JOB ||--o| SCHEDULE_ENTRY : "next fire"
  WORKFLOW ||--o{ JOB : contains
  JOB ||--o{ DEPENDENCY : "depends on"
  JOB_RUN ||--o{ ATTEMPT : "tried as"
  JOB {
    string job_id
    string tenant_id
    string schedule_expr
    string timezone
    string target
    string priority
    string policies
    bool paused
    int version
  }
  SCHEDULE_ENTRY {
    int shard_id
    long fire_bucket
    string job_id
    long fire_time
    string status
  }
  JOB_RUN {
    string run_id
    string job_id
    long scheduled_time
    string status
    int attempt_count
  }
  ATTEMPT {
    string run_id
    int attempt_no
    string worker_id
    long lease_token
    long lease_expires_at
    string result
  }
  DEPENDENCY {
    string workflow_id
    string upstream_id
    string downstream_id
    string trigger_rule
  }
  WORKFLOW {
    string workflow_id
    string tenant_id
    string schedule_expr
  }
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Job definitions`}),t.jsx(n.td,{children:`PostgreSQL (sharded) or a distributed SQL DB`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`job_id`}),`, index on `,t.jsx(n.code,{children:`tenant_id`})]}),t.jsx(n.td,{children:`Source of truth, versioned on update`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Schedule entries (due index)`}),t.jsx(n.td,{children:`Same DB, or Cassandra`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(shard_id, fire_bucket)`}),`, cluster by `,t.jsx(n.code,{children:`fire_time`})]}),t.jsx(n.td,{children:`One row per next fire; the hot table`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runs`}),t.jsx(n.td,{children:`Cassandra or DynamoDB`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`run_id = job_id + scheduled_time`})}),t.jsx(n.td,{children:`Deterministic id gives natural dedupe`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Attempts and leases`}),t.jsx(n.td,{children:`Same DB as runs, or Redis for heartbeats`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`run_id`}),`, `,t.jsx(n.code,{children:`attempt_no`})]}),t.jsx(n.td,{children:`Lease token increments on every claim`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ready queues`}),t.jsx(n.td,{children:`Kafka, SQS or a DB-backed queue`}),t.jsx(n.td,{children:`per priority and tenant`}),t.jsx(n.td,{children:`Short-lived; holds only due work`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Workflow state`}),t.jsx(n.td,{children:`PostgreSQL`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`workflow_run_id`})}),t.jsx(n.td,{children:`Count of unfinished upstream tasks per node`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Logs`}),t.jsx(n.td,{children:`Object storage plus a search index`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`run_id`})}),t.jsx(n.td,{children:`Large, append-only`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The key trick is the `,t.jsx(n.strong,{children:`deterministic run id`}),`: `,t.jsx(n.code,{children:`run_id = hash(job_id, scheduled_time)`}),`. If two schedulers ever fire the same job for the same instant, both try to insert the same `,t.jsx(n.code,{children:`run_id`}),`, and a conditional insert lets only one win.`]}),`
`,t.jsx(n.h2,{id:`step-5-deep-dive-time-bucketed-storage`,children:`Step 5: Deep dive: time-bucketed storage`}),`
`,t.jsxs(n.p,{children:[`The scheduler's core question every second is "which jobs are due now?". Scanning 50M jobs to find them is impossible, so we store an `,t.jsx(n.strong,{children:`index by due time`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Each job has exactly one `,t.jsx(n.strong,{children:`schedule entry`}),` for its `,t.jsx(n.strong,{children:`next`}),` fire time. Only the next occurrence is materialised; when a recurring job fires, its next fire time is computed from the cron expression and a new entry is written.`]}),`
`,t.jsxs(n.li,{children:[`Entries are grouped into `,t.jsx(n.strong,{children:`buckets`}),` of, say, 1 second or 10 seconds: `,t.jsx(n.code,{children:`fire_bucket = floor(fire_time / bucket_size)`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The table is `,t.jsxs(n.strong,{children:[`partitioned by `,t.jsx(n.code,{children:`(shard_id, fire_bucket)`})]}),`, where `,t.jsx(n.code,{children:`shard_id = hash(job_id) mod N`}),`. This spreads a midnight spike across N shards instead of one hot partition (see `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`hotspot keys`}),`).`]}),`
`,t.jsxs(n.li,{children:[`A scheduler that owns shard 7 reads partition `,t.jsx(n.code,{children:`(7, current_bucket)`}),`, plus a small look-ahead of the next few buckets, and pulls those jobs into memory.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Claim due entries in one shard without blocking other pollers (PostgreSQL)
WITH due AS (
  SELECT job_id, fire_time
  FROM schedule_entry
  WHERE shard_id = $1
    AND fire_time <= now() + interval '5 seconds'
    AND status = 'PENDING'
  ORDER BY fire_time
  LIMIT 500
  FOR UPDATE SKIP LOCKED
)
UPDATE schedule_entry s
SET status = 'CLAIMED', claimed_by = $2, claimed_at = now()
FROM due
WHERE s.shard_id = $1 AND s.job_id = due.job_id
RETURNING s.job_id, s.fire_time;
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`FOR UPDATE SKIP LOCKED`}),` lets several pollers work on the same table without stepping on each other: each grabs rows nobody else has locked. This alone gives a solid scheduler at moderate scale (millions of jobs) and is the pattern behind many Postgres-backed job queues. At larger scale, shard ownership through leases (Step 8) avoids contention entirely.`]}),`
`,t.jsx(n.h3,{id:`computing-the-next-fire-time`,children:`Computing the next fire time`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`import java.time.*;
import com.cronutils.model.time.ExecutionTime; // any cron library works

public final class NextFire {
    /** Next fire strictly after 'after', evaluated in the job's own time zone. */
    public static Instant next(ExecutionTime cron, ZoneId zone, Instant after) {
        ZonedDateTime local = after.atZone(zone);
        return cron.nextExecution(local)
                   .map(ZonedDateTime::toInstant)
                   .orElseThrow(() -> new IllegalStateException("schedule has no future runs"));
    }
}
`})}),`
`,t.jsx(n.p,{children:`Points that bite in practice:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate cron in the job's time zone, store fire times in UTC.`}),` A "9 am Berlin" job must move with daylight saving time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DST gaps and overlaps`}),`: on spring-forward, 02:30 does not exist; on fall-back, 01:30 happens twice. Pick a rule (run once at the first valid instant) and document it. Classic cron implementations differ here.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compute from the scheduled time, not the actual run time`}),`, so delays do not drift the schedule.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate on create`}),`: reject expressions that fire more often than the tenant's minimum interval, and expressions that never fire (February 30th).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-timing-wheels`,children:`Step 6: Deep dive: timing wheels`}),`
`,t.jsxs(n.p,{children:[`Once a scheduler node has pulled the next few seconds of jobs into memory, it needs a structure that fires each one at the right moment. A priority queue (min-heap) costs `,t.jsx(n.code,{children:`O(log n)`}),` per insert and pop. With hundreds of thousands of timers per second, a `,t.jsx(n.strong,{children:`timing wheel`}),` is cheaper: `,t.jsx(n.code,{children:`O(1)`}),` insert and `,t.jsx(n.code,{children:`O(1)`}),` per tick.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph W1 ["Level 1 · 60 slots x 1 s"]
    S0["slot 0"] --> S1["slot 1 · current"] --> S2["slot 2"] --> S3["..."] --> S59["slot 59"]
  end
  subgraph W2 ["Level 2 · 60 slots x 1 min"]
    M0["min 0"] --> M1["min 1"] --> M2["..."]
  end
  subgraph W3 ["Level 3 · 24 slots x 1 h"]
    H0["hour 0"] --> H1["..."]
  end
  M1 -- "cascade down when reached" --> W1
  H0 -- "cascade down" --> W2
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`simple wheel`}),` is a circular array of N slots, each a list of timers. A pointer advances one slot per tick. A timer due in `,t.jsx(n.code,{children:`d`}),` ticks goes into slot `,t.jsx(n.code,{children:`(current + d) mod N`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`hierarchical wheel`}),` stacks wheels with coarser ticks (seconds, minutes, hours). A timer far in the future sits in a coarse slot; when that slot comes around, its timers are `,t.jsx(n.strong,{children:`cascaded`}),` down into the finer wheel. This is the design from the Varghese and Lauck paper, used by the Linux kernel, Netty's `,t.jsx(n.code,{children:`HashedWheelTimer`}),` and Kafka's delayed-operation purgatory.`]}),`
`,t.jsxs(n.li,{children:[`In our design the wheel only needs to cover the `,t.jsx(n.strong,{children:`look-ahead window`}),` (seconds to minutes). Anything further out stays in the durable bucketed table. That keeps memory small and makes a node restart cheap: it simply reloads the next window.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class TimingWheel {
    private final long tickMs;
    private final List<Deque<Timer>> slots;
    private long currentTick;

    public TimingWheel(long tickMs, int size, long startMs) {
        this.tickMs = tickMs;
        this.slots = new ArrayList<>(size);
        for (int i = 0; i < size; i++) slots.add(new ArrayDeque<>());
        this.currentTick = startMs / tickMs;
    }

    /** O(1): drop the timer in the slot for its due tick. Caller ensures it fits in the window. */
    public void add(Timer t) {
        long tick = Math.max(t.dueMs() / tickMs, currentTick);
        slots.get((int) (tick % slots.size())).add(t);
    }

    /** Called once per tick by a single thread; returns the timers that are now due. */
    public List<Timer> advance(long nowMs) {
        List<Timer> due = new ArrayList<>();
        while (currentTick <= nowMs / tickMs) {
            Deque<Timer> slot = slots.get((int) (currentTick % slots.size()));
            for (Iterator<Timer> it = slot.iterator(); it.hasNext(); ) {
                Timer t = it.next();
                if (t.dueMs() <= nowMs) { due.add(t); it.remove(); }
            }
            currentTick++;
        }
        return due;
    }
}
`})}),`
`,t.jsx(n.h2,{id:`step-7-high-level-architecture`,children:`Step 7: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Clients
    UI["Console and CLI"]
    SVC["Product services"]
  end
  subgraph Control ["Control plane"]
    API["Job API · stateless"]
    JDB[("Job definitions · SQL")]
    COORD["Coordinator · etcd or ZooKeeper"]
  end
  subgraph Sched ["Scheduling plane"]
    SDB[("Schedule entries · bucketed and sharded")]
    S1["Scheduler node A · shards 0-31"]
    S2["Scheduler node B · shards 32-63"]
  end
  subgraph Dispatch ["Dispatch plane"]
    Q[["Ready queues · priority x tenant"]]
    RDB[("Runs and leases")]
    WF["Workflow engine · DAG state"]
  end
  subgraph Exec ["Execution plane"]
    W1["Worker pool"]
    K8S["Kubernetes or serverless"]
  end
  UI --> API
  SVC --> API
  API --> JDB
  API --> SDB
  COORD -- "shard leases" --> S1
  COORD -- "shard leases" --> S2
  S1 --> SDB
  S2 --> SDB
  S1 --> Q
  S2 --> Q
  S1 --> RDB
  Q --> W1
  W1 --> K8S
  W1 -- "heartbeat and complete" --> RDB
  RDB --> WF
  WF --> Q
  RDB -- "expired leases" --> S1
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Job API`}),` validates definitions, computes the first fire time, and writes the job plus its schedule entry in one transaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coordinator`}),` (etcd or ZooKeeper, both built on consensus; see `,t.jsx(n.a,{href:`#/foundations/consensus-raft`,children:`Raft`}),`) hands out `,t.jsx(n.strong,{children:`shard leases`}),` to scheduler nodes and stores membership. It is not on the per-job hot path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scheduler nodes`}),` each own a set of shards. They poll their buckets, load the look-ahead window into a timing wheel, and on fire create a run record and push a task onto the ready queue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ready queues`}),` are split by priority and tenant. A `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queue`}),` like Kafka or SQS works, or a DB-backed queue for smaller systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workers`}),` pull tasks, take a lease on the run, heartbeat, and report completion. A `,t.jsx(n.strong,{children:`reaper`}),` inside the scheduler finds expired leases and re-queues the run.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workflow engine`}),` listens for run completions and releases downstream tasks of a DAG when their dependencies are met.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-leasing-and-leader-election`,children:`Step 8: Deep dive: leasing and leader election`}),`
`,t.jsx(n.p,{children:`Two kinds of ownership need protection:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Which scheduler owns a shard`}),`, so each due job is fired by one node.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Which worker owns a run`}),`, so each run executes on one worker at a time.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Both use the same tool: a `,t.jsx(n.strong,{children:`lease`}),`, which is a lock with an expiry. The holder must renew it before it expires. If the holder dies, the lease simply runs out and someone else takes over. No one has to detect the death explicitly.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant S as Scheduler A
  participant C as etcd
  participant D as Schedule DB
  participant Q as Ready queue
  participant W as Worker
  participant R as Runs DB
  S->>C: grant lease TTL 10s, put shard/7 owner=A
  C-->>S: ok, revision 812
  loop every 3 s
    S->>C: keepalive lease
  end
  S->>D: read bucket (7, 1735689600)
  D-->>S: job_8f2 due 07:00:00
  S->>R: insert run job_8f2@07:00 if not exists
  R-->>S: created
  S->>Q: enqueue run job_8f2@07:00
  W->>Q: poll
  Q-->>W: run job_8f2@07:00
  W->>R: claim run, set lease token 1, expires +30s
  R-->>W: ok token 1
  loop every 10 s
    W->>R: heartbeat token 1
  end
  W->>R: complete token 1 succeeded
  R-->>W: accepted
`})}),`
`,t.jsx(n.h3,{id:`shard-leases-for-schedulers`,children:`Shard leases for schedulers`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The coordinator stores `,t.jsx(n.code,{children:`shard/7 -> scheduler-A`}),` under an etcd lease with a TTL of about 10 s. The node renews every 3 s.`]}),`
`,t.jsxs(n.li,{children:[`Instead of one leader doing everything, `,t.jsx(n.strong,{children:`every node is a leader for some shards`}),`. A lightweight `,t.jsx(n.strong,{children:`rebalancer`}),` (itself elected through the coordinator) assigns shards when nodes join or leave, much like Kafka consumer group rebalancing.`]}),`
`,t.jsx(n.li,{children:`A single global leader is simpler but becomes the throughput ceiling. Sharding the leadership lets scheduling scale linearly.`}),`
`]}),`
`,t.jsx(n.h3,{id:`fencing-tokens`,children:`Fencing tokens`}),`
`,t.jsxs(n.p,{children:[`A lease alone is not safe. A node can pause (long GC, VM freeze) past its lease expiry, wake up, and still believe it owns the shard. By then another node has taken over: a `,t.jsx(n.strong,{children:`split brain`}),` (see `,t.jsx(n.a,{href:`#/foundations/quorums-and-split-brain`,children:`quorums and split brain`}),`).`]}),`
`,t.jsxs(n.p,{children:[`The fix is a `,t.jsx(n.strong,{children:`fencing token`}),`: a number that increases every time the lease is granted (the etcd revision works). Every write the owner makes carries the token, and the storage rejects writes with a token older than the newest it has seen. The same idea protects runs: each claim of a run increments `,t.jsx(n.code,{children:`lease_token`}),`, and heartbeats or completions with an older token are refused.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Worker heartbeat: only the current lease holder can extend it
UPDATE attempt
SET lease_expires_at = now() + interval '30 seconds'
WHERE run_id = $1 AND attempt_no = $2 AND lease_token = $3
  AND lease_expires_at > now();
-- 0 rows updated means the lease was lost: the worker must stop and abandon the run
`})}),`
`,t.jsx(n.h2,{id:`step-9-firing-a-job-and-recovering-from-a-worker-crash`,children:`Step 9: Firing a job and recovering from a worker crash`}),`
`,t.jsx(l,{title:`Cron fire, worker crash, lease expiry and a fenced retry`,height:420,nodes:[{id:`coord`,label:`etcd`,sub:`shard leases`,x:10,y:16,kind:`service`},{id:`sched`,label:`Scheduler A`,sub:`owns shard 7`,x:10,y:60,kind:`service`},{id:`sdb`,label:`Schedule entries`,sub:`bucketed`,x:36,y:88,kind:`db`},{id:`runs`,label:`Runs + leases`,sub:`Cassandra`,x:44,y:46,kind:`db`},{id:`q`,label:`high queue`,sub:`tenant billing`,x:62,y:16,kind:`queue`},{id:`w1`,label:`Worker w-17`,sub:`crashes`,x:88,y:30,kind:`worker`},{id:`w2`,label:`Worker w-42`,sub:`retry`,x:88,y:78,kind:`worker`}],steps:[{from:`sched`,to:`coord`,label:`keepalive lease shard/7`,tone:`ok`,detail:`Scheduler A renews its shard lease every few seconds. The lease revision acts as its fencing token for writes to shard 7.`},{from:`sched`,to:`sdb`,label:`read bucket 07:00:00..07:00:05`,detail:`A pulls the next five seconds of due entries for shard 7 into its in-memory timing wheel.`},{from:`sched`,to:`runs`,label:`INSERT run job_8f2@07:00 IF NOT EXISTS`,detail:`At the due tick, A creates the run with a deterministic id. If a stale scheduler raced it, only one insert would succeed.`},{from:`sched`,to:`q`,label:`enqueue run, priority=high`,detail:`A pushes the run onto the high-priority queue for tenant billing, then writes the next fire time (tomorrow 07:00 UTC) back to the schedule table.`},{from:`q`,to:`w1`,label:`poll -> run job_8f2@07:00`,detail:`Worker w-17 pulls the task and claims the run: lease_token becomes 1, lease expires in 30 s.`},{from:`w1`,to:`w1`,label:`process crashes at 40%`,tone:`bad`,detail:`The worker host dies. No heartbeat arrives, but nobody has to notice right away: the lease will simply run out.`},{from:`sched`,to:`runs`,label:`reaper: lease expired, attempt 2`,tone:`warn`,detail:`The reaper scans for expired leases. It marks attempt 1 as lost and schedules attempt 2 after a backoff of 30 s plus jitter.`},{from:`q`,to:`w2`,label:`run job_8f2@07:00 attempt 2`,detail:`Worker w-42 claims the run with lease_token 2. The job receives the same run id, so its own writes can be idempotent.`},{from:`w2`,to:`runs`,label:`complete token=2 succeeded`,tone:`ok`,detail:`The completion is accepted. If w-17 had only been paused and later tried to complete with token 1, its write would be rejected.`}]}),`
`,t.jsx(n.h2,{id:`step-10-run-lifecycle`,children:`Step 10: Run lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Scheduled
  Scheduled --> Queued: due time reached
  Scheduled --> Skipped: missed and policy is skip
  Queued --> Running: worker claims lease
  Running --> Succeeded: complete ok
  Running --> Failed: error, attempts left
  Running --> TimedOut: timeout reached
  Running --> Lost: lease expired
  Failed --> Queued: retry after backoff
  TimedOut --> Queued: retry after backoff
  Lost --> Queued: retry after backoff
  Failed --> Dead: no attempts left
  Queued --> Cancelled: user cancel
  Running --> Cancelled: user cancel
  Succeeded --> [*]
  Dead --> [*]
  Skipped --> [*]
  Cancelled --> [*]
`})}),`
`,t.jsx(n.p,{children:`Every transition is a conditional update (compare-and-set on the current state and lease token), so two actors cannot both move a run forward.`}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-at-least-once-idempotency-and-retries`,children:`Step 11: Deep dive: at-least-once, idempotency and retries`}),`
`,t.jsx(n.h3,{id:`why-at-least-once`,children:`Why at-least-once`}),`
`,t.jsxs(n.p,{children:[`A worker can finish the job and crash `,t.jsx(n.strong,{children:`before`}),` reporting success. The scheduler cannot tell this apart from a crash halfway through, so it must run the job again. Exactly-once execution is impossible in general; what we can offer is `,t.jsx(n.strong,{children:`at-least-once execution plus the tools to make effects happen once`}),`. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`idempotency`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable run id`}),`: every attempt of the same run gets the same `,t.jsx(n.code,{children:`run_id`}),`. Jobs use it as an idempotency key for downstream calls ("charge invoice for run `,t.jsx(n.code,{children:`job_8f2@2027-01-01T07:00Z`}),`").`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fencing tokens`}),` passed to the job, so storage the job writes to can reject a stale attempt.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional outbox`}),` for jobs that write to a DB and publish events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpoints`}),`: long jobs record progress so a retry resumes rather than restarts.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`retries-and-backoff`,children:`Retries and backoff`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exponential backoff with full jitter`}),`: delay = random between 0 and `,t.jsx(n.code,{children:`min(maxDelay, base x 2^attempt)`}),`. Jitter prevents a thousand failed jobs from retrying in the same second and hammering a recovering dependency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classify errors`}),`: retriable (timeout, 5xx, 429) versus permanent (bad payload, 4xx, validation error). Permanent errors go straight to `,t.jsx(n.code,{children:`Dead`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry budget`}),`: cap retries per tenant per minute so a broken downstream does not turn the scheduler into a `,t.jsx(n.a,{href:`#/security/ddos-waf`,children:`DDoS`}),` source. Combine with a `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`circuit breaker`}),` per target.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dead-letter`}),`: runs out of attempts are kept with their last error, alerted on, and replayable from the console.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries are new attempts, not new runs.`}),` The schedule does not shift because a run is retrying; the next cron fire is independent (subject to the concurrency policy).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-priorities-fairness-and-the-midnight-spike`,children:`Step 12: Deep dive: priorities, fairness and the midnight spike`}),`
`,t.jsx(n.h3,{id:`priorities`,children:`Priorities`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Separate ready queues per priority (`,t.jsx(n.code,{children:`critical`}),`, `,t.jsx(n.code,{children:`high`}),`, `,t.jsx(n.code,{children:`normal`}),`, `,t.jsx(n.code,{children:`low`}),`). Workers poll in `,t.jsx(n.strong,{children:`weighted`}),` order, for example 8 critical, 4 high, 2 normal, 1 low per round, so low priority still makes progress and never starves completely.`]}),`
`,t.jsxs(n.li,{children:[`Reserve a slice of worker capacity for `,t.jsx(n.code,{children:`critical`}),` so a flood of normal jobs cannot block it.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`fairness-between-tenants`,children:`Fairness between tenants`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Within a priority, keep `,t.jsx(n.strong,{children:`one sub-queue per tenant`}),` and serve them with `,t.jsx(n.strong,{children:`weighted fair queueing`}),` or deficit round robin. A tenant who enqueues 1M jobs only gets its share, and a tenant with 10 jobs still sees them start quickly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quotas`}),`: max concurrent runs per tenant, max fires per minute, minimum cron interval. Enforced at the dispatch step, not at create time only.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Admission control`}),`: when a tenant is over quota, its runs stay queued (or are delayed), rather than consuming worker slots.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`smoothing-the-alignment-spike`,children:`Smoothing the alignment spike`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jitter by design`}),`: offer `,t.jsx(n.code,{children:`H 2 * * *`}),` style hashed schedules (Jenkins popularised this) where the minute is derived from a hash of the job id. The job still runs once per hour, but load spreads across the hour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start window`}),`: let jobs declare "any time within 10 minutes of 02:00" (EventBridge Scheduler calls this a flexible time window). The scheduler spreads them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-load`}),`: scheduler nodes load the midnight bucket a minute early and pre-create run records, so the fire itself is only an enqueue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard count`}),` sized for the peak second, not the average.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-deep-dive-dag-dependencies`,children:`Step 13: Deep dive: DAG dependencies`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  E["extract · 01:00"] --> T1["transform orders"]
  E --> T2["transform users"]
  T1 --> L["load warehouse"]
  T2 --> L
  L --> R["refresh dashboards"]
  L --> N["notify on failure · trigger: one_failed"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A workflow run is created when its schedule fires. Each task node gets a counter of `,t.jsx(n.strong,{children:`unfinished upstream dependencies`}),`.`]}),`
`,t.jsxs(n.li,{children:[`When a task succeeds, the workflow engine decrements the counter of each downstream task in one transaction. A task whose counter reaches zero (and whose `,t.jsx(n.strong,{children:`trigger rule`}),` is satisfied) is enqueued.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trigger rules`}),`: `,t.jsx(n.code,{children:`all_success`}),` (default), `,t.jsx(n.code,{children:`all_done`}),` (run cleanup regardless), `,t.jsx(n.code,{children:`one_failed`}),` (alerting task), `,t.jsx(n.code,{children:`none_failed`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validation`}),`: reject cycles at submit time with a topological sort (Kahn's algorithm). A DAG with a cycle can never finish.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failure handling`}),`: a failed task blocks its descendants; operators can retry from the failed task without rerunning the whole workflow.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-workflow dependencies`}),` ("run after the upstream team's daily load for the same date") are modelled as `,t.jsx(n.strong,{children:`sensors`}),` or, better, as `,t.jsx(n.strong,{children:`data-aware triggers`}),`: the upstream publishes "dataset X for date D is ready" and the downstream fires on that event.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-deep-dive-missed-runs-and-concurrency-policy`,children:`Step 14: Deep dive: missed runs and concurrency policy`}),`
`,t.jsx(n.p,{children:`After an outage, a paused job, or a long-running previous run, the scheduler finds fire times in the past. What should happen?`}),`
`,t.jsx(i,{items:[{title:`Fire once (catch up)`,tagline:`Run one time now for all missed slots`,points:[`Good default for idempotent sync jobs: "make the state current"`,`Load after an outage stays bounded`,`Job receives the latest scheduled time, can look back further if needed`,`Kubernetes CronJob behaves roughly like this within startingDeadlineSeconds`]},{title:`Fire all (backfill)`,tagline:`Run every missed slot, in order`,points:[`Needed when each slot is a distinct unit of work (hourly partitions of data)`,`Can create a storm after a long outage: rate-limit the catch-up`,`Airflow calls this catchup`,`Combine with max active runs per job`]},{title:`Skip`,tagline:`Drop missed slots, wait for the next one`,points:[`Right for time-sensitive work: a 9 am reminder at 3 pm is wrong`,`Simplest and safest under load`,`Record skipped runs so gaps are visible`,`Pair with a starting deadline`]}]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Starting deadline`}),`: a run that could not start within `,t.jsx(n.code,{children:`startingDeadlineSec`}),` of its scheduled time is marked missed instead of starting late.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Concurrency policy`}),` for a recurring job whose previous run is still going:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Allow`}),`: start the new run anyway. Fine for independent work, dangerous for jobs that touch the same data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forbid`}),`: skip the new run (or queue it) until the old one finishes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replace`}),`: cancel the old run and start the new one. Useful when only the freshest result matters.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`storage-and-sharding`,children:`Storage and sharding`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Job definitions`}),` are read-mostly and modest in size (about 100 GB). A sharded relational DB or distributed SQL (CockroachDB, Spanner, Yugabyte) gives transactions between a job and its schedule entry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schedule entries`}),` are the hot table: about 9K inserts and 9K claims per second on average, with big spikes. Partition by `,t.jsx(n.code,{children:`(shard_id, fire_bucket)`}),`. Old buckets are dropped as whole partitions instead of deleting rows one by one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Number of logical shards`}),` is fixed and large (for example 1,024), mapped to physical DB nodes and to scheduler nodes. Rebalancing moves shards, not individual jobs (see `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`database sharding`}),` and `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hashing`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Runs and attempts`}),` are write-heavy, append-mostly, and queried by job and time: a wide-column store keyed by `,t.jsx(n.code,{children:`job_id`}),` with `,t.jsx(n.code,{children:`scheduled_time`}),` as the clustering key, with a TTL for history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Far-future one-off jobs`}),` (months ahead) can live in a cheaper cold table and be promoted into the hot bucketed table a day before they are due.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling`,children:`Scaling`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scheduler nodes scale by shard count.`}),` With 1,024 shards and 32 nodes, each owns 32. Add nodes and the rebalancer hands over shards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dispatch is decoupled from execution.`}),` Schedulers only create runs and enqueue; they never wait for jobs to finish. A slow job affects worker capacity, not timeliness of other fires.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workers autoscale on queue depth and age`}),` of the oldest ready task per priority.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Heartbeat load`}),`: 1M running tasks at a 10 s interval is 100K writes per second. Batch heartbeats per worker host, use longer leases for long jobs, or keep leases in Redis with periodic persistence.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read path for the UI`}),` (run history, logs) is served from replicas and a search index, never from the hot scheduling tables.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: each job has a home region; its shards are owned by schedulers in that region. On regional failover, another region's schedulers take over the shards from replicated storage, accepting possible duplicate fires around the switch (made safe by deterministic run ids). See `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`multi-region`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scheduler node dies`}),t.jsx(n.td,{children:`Its shards stop firing`}),t.jsx(n.td,{children:`Shard lease expires in about 10 s, rebalancer reassigns, new owner reloads the window and fires overdue entries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scheduler pauses past its lease (GC, VM freeze)`}),t.jsx(n.td,{children:`Two nodes fire the same shard`}),t.jsx(n.td,{children:`Fencing tokens on writes, deterministic run id with conditional insert`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Worker crashes mid-run`}),t.jsx(n.td,{children:`Run stuck in Running`}),t.jsx(n.td,{children:`Lease expires, reaper re-queues as a new attempt with backoff`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Worker finishes but crash before reporting`}),t.jsx(n.td,{children:`Job runs twice`}),t.jsx(n.td,{children:`Idempotent jobs keyed on run id, fencing token on job writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coordinator (etcd) unavailable`}),t.jsx(n.td,{children:`Leases cannot be renewed`}),t.jsx(n.td,{children:`Nodes keep firing until their lease ends, then stop; etcd runs as a 3 or 5 node quorum`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clock skew between nodes`}),t.jsx(n.td,{children:`Early or late fires`}),t.jsx(n.td,{children:`Use the DB or coordinator time for claims, NTP or PTP on hosts, small look-ahead only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Midnight spike`}),t.jsx(n.td,{children:`Fire delay grows to minutes`}),t.jsx(n.td,{children:`Hashed schedules, start windows, pre-load buckets, enough shards`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Downstream outage`}),t.jsx(n.td,{children:`Mass retries hammer it`}),t.jsx(n.td,{children:`Jittered backoff, per-target circuit breaker, per-tenant retry budget`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Poison job (always crashes worker)`}),t.jsx(n.td,{children:`Worker crash loop`}),t.jsx(n.td,{children:`Max attempts, then Dead, isolate by tenant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Long outage of the scheduler`}),t.jsx(n.td,{children:`Many missed runs`}),t.jsx(n.td,{children:`Missed-run policy and starting deadline, rate-limited catch-up`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Due-job index`}),t.jsx(n.td,{children:`Bucketed, sharded table of next fire times`}),t.jsx(n.td,{children:`Full scan of all jobs cannot keep up; storing all future occurrences explodes for frequent crons`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`In-memory timers`}),t.jsx(n.td,{children:`Timing wheel over a short look-ahead`}),t.jsxs(n.td,{children:[`Min-heap is fine at small scale but costs `,t.jsx(n.code,{children:`O(log n)`}),` per op; holding all timers in memory makes restarts slow`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ownership`}),t.jsx(n.td,{children:`Shard leases with fencing tokens`}),t.jsx(n.td,{children:`Single global leader limits throughput; no ownership needs DB locks on every row`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Execution semantics`}),t.jsx(n.td,{children:`At-least-once with stable run ids`}),t.jsx(n.td,{children:`Exactly-once is not achievable across crashes and external systems`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dispatch`}),t.jsx(n.td,{children:`Workers pull from priority and tenant queues`}),t.jsx(n.td,{children:`Push requires tracking worker capacity centrally and handles slow workers poorly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coordination store`}),t.jsx(n.td,{children:`etcd or ZooKeeper for leases only`}),t.jsx(n.td,{children:`Putting every job through consensus would not scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Missed runs`}),t.jsx(n.td,{children:`Per-job policy plus starting deadline`}),t.jsx(n.td,{children:`One global rule is wrong for either sync jobs or time-sensitive reminders`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`No single point of failure: shards, schedulers and workers all fail over through leases`,`Scheduling throughput grows with shard and node count, and spikes are smoothed by jitter and pre-loading`,`Deterministic run ids and fencing tokens make duplicate effects preventable`,`Priorities, tenant sub-queues and quotas keep noisy tenants from starving others`,`Missed-run and concurrency policies make behaviour after outages explicit`],cons:[`At-least-once means job authors must write idempotent jobs`,`Many moving parts: coordinator, sharded DB, queues, workflow engine, reaper`,`Lease timeouts trade fast failover against false expiries on slow networks or long GC pauses`,`Time zones, DST and cron edge cases need careful, well-tested code`,`Heartbeats for millions of running tasks are a real write load`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes CronJob`}),` creates Jobs from a cron schedule, with `,t.jsx(n.code,{children:`concurrencyPolicy`}),` (Allow, Forbid, Replace) and `,t.jsx(n.code,{children:`startingDeadlineSeconds`}),` for missed runs. The controller is a single active instance chosen by leader election.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Airflow`}),` schedules DAGs of tasks with trigger rules and `,t.jsx(n.code,{children:`catchup`}),`. Since Airflow 2.0, several schedulers can run at once and coordinate through the metadata database using row locks with `,t.jsx(n.code,{children:`SKIP LOCKED`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quartz`}),` (Java) runs clustered schedulers that coordinate through database row locks and supports misfire instructions, the same idea as a missed-run policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Temporal`}),` (a fork of Uber's Cadence) offers durable timers and schedules on top of a sharded history service, where each shard is owned by one host at a time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dropbox`}),` described ATF, its asynchronous task framework, and `,t.jsx(n.strong,{children:`Netflix`}),` open-sourced `,t.jsx(n.strong,{children:`Maestro`}),`, its workflow orchestrator, both built for very large numbers of scheduled tasks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` described its distributed cron in the SRE book: cron state replicated with Paxos so a new leader knows which runs already launched.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),` uses a hierarchical timing wheel for its delayed-operation purgatory, and Netty ships `,t.jsx(n.code,{children:`HashedWheelTimer`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time zones in Kubernetes CronJob`}),`: the `,t.jsx(n.code,{children:`timeZone`}),` field became stable in Kubernetes 1.27, so schedules no longer depend on the controller's local time zone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed schedulers`}),`: AWS `,t.jsx(n.strong,{children:`EventBridge Scheduler`}),` (launched 2022) supports one-time and recurring schedules, time zones, flexible time windows and retry policies at very large scale, removing the need to run your own for many use cases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution`}),` platforms (Temporal, Restate, AWS Step Functions, Azure Durable Functions) blur the line between scheduler and workflow engine: timers, retries and state are part of the code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Airflow 3.0`}),` (2025) added DAG versioning and a task execution interface that lets tasks run remotely, separate from the scheduler.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Postgres as the queue`}),`: libraries such as pg-boss, River (Go) and Oban (Elixir) use `,t.jsx(n.code,{children:`SKIP LOCKED`}),` to run jobs from PostgreSQL, a popular choice for small and medium systems that avoids extra infrastructure.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`hospital ward's medication schedule`}),`. Each patient chart (job) says when doses are due. The charts are filed by hour in a rack (time buckets), and each nurse is responsible for certain rooms (shard leases). When a dose is due, the nurse writes it in the log with the patient and the time (deterministic run id), so a second nurse arriving by mistake sees it was already given. If a nurse goes home sick, the shift lead reassigns her rooms after a short wait (lease expiry). A nurse who comes back from a break and finds her badge no longer works (fencing token) cannot sign the log any more. Urgent doses go first (priorities), and every room gets attention, not just the busiest one (fairness).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do you make sure a job does not run twice if two scheduler nodes both think they own it?`,children:t.jsxs(n.p,{children:[`Layer the defences. First, `,t.jsx(n.strong,{children:`shard leases`}),` in a consensus store (etcd or ZooKeeper) mean normally only one node owns each shard. Second, leases can be wrong during GC pauses or partitions, so every write carries a `,t.jsx(n.strong,{children:`fencing token`}),` (the lease revision) and storage rejects older tokens. Third, the run id is `,t.jsx(n.strong,{children:`deterministic`}),` (`,t.jsx(n.code,{children:`job_id`}),` plus scheduled time) and created with a conditional insert, so even if two nodes fire, only one run record is created and only one gets enqueued. Finally, since execution is at-least-once anyway, jobs should use the run id as an idempotency key for their side effects.`]})}),`
`,t.jsx(c,{q:`Why is exactly-once execution impossible, and what do you offer instead?`,children:t.jsxs(n.p,{children:[`A worker can complete the work and then crash, or lose its network, before the scheduler hears about it. From the outside this looks identical to a crash before the work was done. The scheduler must either retry (risking a duplicate) or not retry (risking a lost run). We choose `,t.jsx(n.strong,{children:`at-least-once`}),` because losing work is worse. To get effectively-once results, give each run a stable id, pass a fencing token, and make jobs idempotent: upserts keyed on run id, idempotency keys on payment or email APIs, outbox patterns, and checkpoints.`]})}),`
`,t.jsx(c,{q:`How do you find the jobs that are due right now among hundreds of millions?`,children:t.jsxs(n.p,{children:[`Do not scan jobs. Keep a `,t.jsx(n.strong,{children:`schedule index`}),` containing only the `,t.jsx(n.strong,{children:`next`}),` fire time for each job, partitioned by a shard id (hash of job id) and a time bucket (for example per second or per ten seconds). Each scheduler node reads only its own shards and the current and next few buckets, loads them into an in-memory timing wheel, and fires them on time. After firing a recurring job, compute its next time from the cron expression and insert a new entry. Old bucket partitions are dropped wholesale.`]})}),`
`,t.jsx(c,{q:`What is a timing wheel and why use it instead of a priority queue?`,children:t.jsxs(n.p,{children:[`A timing wheel is a circular array of slots, each holding the timers due in that tick. Inserting a timer is `,t.jsx(n.code,{children:`O(1)`}),` (compute the slot), and each tick processes one slot. A min-heap costs `,t.jsx(n.code,{children:`O(log n)`}),` per insert and removal, which adds up at hundreds of thousands of timers per second. `,t.jsx(n.strong,{children:`Hierarchical wheels`}),` (seconds, minutes, hours) cover long ranges with few slots by cascading timers down to finer wheels as their time approaches. Linux, Netty and Kafka use this design. In a scheduler, the wheel only covers a short look-ahead; durable storage holds everything further out.`]})}),`
`,t.jsx(c,{q:`A worker took a job and then went silent. What happens?`,children:t.jsxs(n.p,{children:[`The worker holds a `,t.jsx(n.strong,{children:`lease`}),` on the run, renewed by heartbeats every few seconds. When heartbeats stop, the lease expires. A `,t.jsx(n.strong,{children:`reaper`}),` finds runs whose lease has expired, marks the attempt as lost, and enqueues a new attempt after a backoff with jitter, with a higher lease token. If the silent worker was only paused and later tries to heartbeat or complete with the old token, the conditional update affects zero rows and it knows to stop. Lease length is a trade-off: short leases detect failure fast but risk false expiry; long leases are safer but slow down recovery. Long jobs use moderate leases and heartbeat often.`]})}),`
`,t.jsx(c,{q:`Everyone schedules jobs at midnight. How do you handle the spike?`,children:t.jsxs(n.p,{children:[`Several things together. `,t.jsx(n.strong,{children:`Shard`}),` the schedule index so the midnight bucket is spread across many partitions and scheduler nodes. `,t.jsx(n.strong,{children:`Pre-load`}),` the bucket a minute early and pre-create run records, so firing is just an enqueue. Offer `,t.jsx(n.strong,{children:`hashed schedules`}),` (the exact minute derived from the job id) and `,t.jsx(n.strong,{children:`flexible start windows`}),`, and make them the default in templates. Separate `,t.jsx(n.strong,{children:`priorities`}),` so critical midnight jobs go first. Let workers autoscale on queue age, and accept that low-priority jobs may start a few minutes late, which is within their contract.`]})}),`
`,t.jsx(c,{q:`How do you implement DAG dependencies between jobs?`,children:t.jsxs(n.p,{children:[`Store the workflow as nodes and edges, and validate it is acyclic with a topological sort when submitted. When the workflow fires, create a workflow run and, for each task, a counter of unfinished upstream tasks. Roots are enqueued immediately. On each task completion, the workflow engine updates downstream counters in a transaction and enqueues tasks whose counters reach zero and whose `,t.jsx(n.strong,{children:`trigger rule`}),` is satisfied (all success, all done, one failed). Failures block descendants; operators can retry from the failed node. Cross-workflow dependencies are best expressed as data-ready events rather than polling sensors.`]})}),`
`,t.jsx(c,{q:`What should happen to runs missed while the scheduler was down?`,children:t.jsxs(n.p,{children:[`Make it a `,t.jsx(n.strong,{children:`per-job policy`}),`. `,t.jsx(n.strong,{children:`Fire once`}),` suits idempotent sync jobs: run once now to catch up. `,t.jsx(n.strong,{children:`Fire all`}),` (backfill) suits jobs where each slot is distinct work, such as hourly data partitions; rate-limit the catch-up and cap active runs. `,t.jsx(n.strong,{children:`Skip`}),` suits time-sensitive jobs like reminders. Add a `,t.jsx(n.strong,{children:`starting deadline`}),` so a run that cannot start within a window is marked missed. Combine with a `,t.jsx(n.strong,{children:`concurrency policy`}),` (allow, forbid, replace) for runs that overlap with a still-running previous run.`]})}),`
`,t.jsx(c,{q:`How do you keep one tenant from starving the others?`,children:t.jsxs(n.p,{children:[`Split ready queues by priority, and within each priority keep a `,t.jsx(n.strong,{children:`sub-queue per tenant`}),`. Workers dequeue with `,t.jsx(n.strong,{children:`weighted fair queueing`}),` or deficit round robin, so each tenant gets a share proportional to its weight regardless of queue length. Enforce `,t.jsx(n.strong,{children:`quotas`}),` on concurrent runs, fires per minute and minimum cron interval at dispatch time. Reserve capacity for critical work. Add per-tenant `,t.jsx(n.strong,{children:`retry budgets`}),` so a tenant with a broken downstream does not consume the fleet with retries.`]})}),`
`,t.jsx(c,{q:`How do you handle time zones and daylight saving time in cron schedules?`,children:t.jsxs(n.p,{children:[`Store the cron expression together with an IANA time zone (`,t.jsx(n.code,{children:`America/New_York`}),`), evaluate the next occurrence in that zone, and store the resulting instant in UTC. On spring-forward, a local time like 02:30 does not exist; on fall-back, 01:30 occurs twice. Choose and document a rule, commonly run at the next valid instant for gaps and run once for overlaps. Always compute the next fire from the `,t.jsx(n.strong,{children:`scheduled`}),` time, not the actual start time, to avoid drift. Return `,t.jsx(n.code,{children:`nextFireTime`}),` from the API so users can verify, and keep the time zone database up to date.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Distributed job scheduler = `,t.jsx(n.strong,{children:`durable next-fire index, sharded ownership through leases, at-least-once execution made safe by stable run ids and fencing tokens`}),`. In interviews: store only the next fire time in a time-bucketed, sharded table; let scheduler nodes own shards via leases from etcd or ZooKeeper; fire from a timing wheel over a short look-ahead; dispatch through priority and per-tenant queues that workers pull from; hold worker leases with heartbeats and retry with jittered backoff; validate DAGs and release tasks on dependency counters; and make missed-run, concurrency and starting-deadline policies explicit per job.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};