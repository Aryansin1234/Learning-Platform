import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design LeetCode (Online Judge)`,summary:`A system design walkthrough for an online judge like LeetCode or Codeforces: problem catalog, submission queue, sandboxed code execution, test case running, contest spikes, leaderboards and plagiarism detection.`,level:`Intermediate`,tags:[`HLD`,`online judge`,`LeetCode`,`sandbox`,`gVisor`,`Firecracker`,`job queue`,`contests`,`leaderboard`,`plagiarism`],order:29};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An online judge takes `,t.jsx(n.strong,{children:`untrusted code`}),` from strangers, runs it against hidden test cases and returns a verdict. The heart of the design is an `,t.jsx(n.strong,{children:`asynchronous submission pipeline`}),`: the API stores the submission and drops a job on a `,t.jsx(n.strong,{children:`queue`}),`, a fleet of `,t.jsx(n.strong,{children:`judge workers`}),` runs the code inside a `,t.jsx(n.strong,{children:`strongly isolated sandbox`}),` (containers hardened with seccomp and cgroups, or gVisor or Firecracker microVMs) with strict CPU, memory and time limits, and the verdict is pushed back to the user. Contests add a `,t.jsx(n.strong,{children:`predictable 10-50x spike`}),` at the start and end, which is handled with pre-warmed capacity, priority queues and a Redis sorted-set leaderboard.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`online judge`}),` is a service that hosts programming problems, accepts source code solutions in many languages, compiles and runs them against a set of test cases, and reports a verdict such as `,t.jsx(n.strong,{children:`Accepted`}),`, `,t.jsx(n.strong,{children:`Wrong Answer`}),`, `,t.jsx(n.strong,{children:`Time Limit Exceeded`}),`, `,t.jsx(n.strong,{children:`Memory Limit Exceeded`}),`, `,t.jsx(n.strong,{children:`Runtime Error`}),` or `,t.jsx(n.strong,{children:`Compilation Error`}),`. Examples are LeetCode, Codeforces, HackerRank, AtCoder and the judges used in university courses.`]}),`
`,t.jsxs(n.p,{children:[`What makes it an interesting design problem is that it is a `,t.jsx(n.strong,{children:`remote code execution service by design`}),`. Every submission is arbitrary code from an unknown user, so security and isolation matter as much as throughput.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Browse and search a `,t.jsx(n.strong,{children:`problem catalog`}),` (statement, examples, constraints, tags, difficulty).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Submit`}),` code in a choice of languages (C++, Java, Python, Go, JavaScript and so on) and get a verdict with runtime and memory usage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run`}),` code against custom input without a full judgement ("Run" vs "Submit").`]}),`
`,t.jsx(n.li,{children:`View submission history per problem.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contests`}),`: timed events with a fixed set of problems, a live `,t.jsx(n.strong,{children:`leaderboard`}),` and penalties for wrong attempts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plagiarism detection`}),` for contests, at a high level.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security first`}),`: user code must never escape the sandbox, reach the network, read other submissions or hidden test cases, or harm the host.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fair and repeatable timing`}),`: the same code should get roughly the same runtime every time, otherwise TLE verdicts feel random.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: verdict within a few seconds in normal load; during a contest, under 30 seconds at p99 is acceptable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Elastic`}),`: absorb contest spikes without failing submissions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable`}),`: a submission accepted by the API must eventually be judged, never lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),` of the catalog and submit endpoint: 99.9% or better.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Discussion forums, editorial content, payments for premium plans.`}),`
`,t.jsx(n.li,{children:`Interactive problems and special judges are mentioned but not designed in detail.`}),`
`,t.jsx(n.li,{children:`Full mock-interview video features.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10M monthly users, 1M daily active, each DAU submits about 5 times a day. A weekly contest has 50K participants. Average judging cost is about 2 seconds of CPU (compile plus 50-100 test cases).`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Daily submissions`}),t.jsx(n.td,{children:`1M x 5`}),t.jsx(n.td,{children:`5M per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average submit QPS`}),t.jsx(n.td,{children:`5M / 86,400`}),t.jsx(n.td,{children:`about 60 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Normal peak`}),t.jsx(n.td,{children:`3x average`}),t.jsx(n.td,{children:`about 180 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Contest peak`}),t.jsx(n.td,{children:`50K users, many submit in the first and last 10 minutes`}),t.jsx(n.td,{children:`500-1,000 per second for short bursts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CPU needed normally`}),t.jsx(n.td,{children:`180 per second x 2 CPU-seconds`}),t.jsx(n.td,{children:`about 360 cores busy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CPU needed at contest peak`}),t.jsx(n.td,{children:`1,000 x 2`}),t.jsx(n.td,{children:`about 2,000 cores busy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Submission storage`}),t.jsx(n.td,{children:`5M x 2 KB code + metadata`}),t.jsx(n.td,{children:`about 10 GB per day, 3.6 TB per year`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Test data`}),t.jsx(n.td,{children:`3,000 problems x 50 MB average`}),t.jsx(n.td,{children:`about 150 GB, cached on every worker`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~60/s`,label:`average submissions`},{value:`~1K/s`,label:`contest burst submissions`},{value:`~2 CPU-s`,label:`judging cost per submission`},{value:`~2K cores`,label:`needed at contest peak`},{value:`~150 GB`,label:`all hidden test data, cacheable per worker`}]}),`
`,t.jsxs(n.p,{children:[`The key insight from the numbers: request QPS is tiny, `,t.jsx(n.strong,{children:`compute is the bottleneck`}),`. This is a batch-compute system with a web front end, not a high-QPS web system.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET  /api/v1/problems?tag=graph&difficulty=medium&cursor=abc
GET  /api/v1/problems/{slug}

POST /api/v1/submissions
Authorization: Bearer <token>
Idempotency-Key: 6f1c...
{ "problemId": "two-sum", "language": "cpp17", "code": "...", "contestId": null }

202 Accepted
{ "submissionId": "sub_01HZX...", "status": "QUEUED" }

GET  /api/v1/submissions/{submissionId}
{ "status": "JUDGED", "verdict": "ACCEPTED", "runtimeMs": 12, "memoryKb": 8400,
  "passed": 63, "total": 63 }

POST /api/v1/run          # custom input, not recorded as a submission
GET  /api/v1/contests/{id}/leaderboard?page=1
WS   /ws/submissions      # server pushes verdict updates
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`202 Accepted`}),` with a submission id, because judging is asynchronous. The client then listens on a `,t.jsx(n.strong,{children:`WebSocket`}),` or `,t.jsx(n.strong,{children:`SSE`}),` channel, falling back to polling with backoff.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`Idempotency-Key`}),` stops a double-clicked submit from being judged twice and counted twice as a penalty (see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Rate limit per user (for example 1 submission every few seconds) at the gateway, see `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  PROBLEM ||--o{ TEST_CASE : has
  PROBLEM ||--o{ SUBMISSION : receives
  USER ||--o{ SUBMISSION : makes
  CONTEST ||--o{ CONTEST_PROBLEM : includes
  PROBLEM ||--o{ CONTEST_PROBLEM : appears_in
  CONTEST ||--o{ REGISTRATION : has
  USER ||--o{ REGISTRATION : joins
  PROBLEM {
    string problem_id PK
    string title
    string difficulty
    int time_limit_ms
    int memory_limit_mb
    string test_bundle_uri
    string checker_type
  }
  SUBMISSION {
    string submission_id PK
    string user_id
    string problem_id
    string contest_id
    string language
    string code_uri
    string status
    string verdict
    int runtime_ms
    int memory_kb
    timestamp created_at
  }
  TEST_CASE {
    string problem_id
    int idx
    string input_uri
    string output_uri
  }
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Problems, contests, users`}),t.jsx(n.td,{children:`Relational DB (PostgreSQL)`}),t.jsx(n.td,{children:`Small, relational, needs transactions for contest setup`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Problem statements`}),t.jsx(n.td,{children:`DB plus CDN-cached rendered pages`}),t.jsx(n.td,{children:`Read-heavy, rarely changes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Submissions metadata`}),t.jsxs(n.td,{children:[`Sharded SQL or wide-column store, keyed by `,t.jsx(n.code,{children:`user_id`}),` with index on `,t.jsx(n.code,{children:`problem_id`})]}),t.jsx(n.td,{children:`5M rows a day, mostly read by owner`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Source code`}),t.jsx(n.td,{children:`Object storage (S3), or inline if small`}),t.jsx(n.td,{children:`Cheap, immutable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hidden test bundles`}),t.jsx(n.td,{children:`Object storage, versioned, never exposed to users`}),t.jsx(n.td,{children:`Large files, pulled and cached by workers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Leaderboard`}),t.jsx(n.td,{children:`Redis sorted sets, snapshot to DB`}),t.jsx(n.td,{children:`Fast rank queries`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Test bundles are `,t.jsx(n.strong,{children:`versioned by content hash`}),`. A worker caches bundles on local disk keyed by hash, so a problem update cannot mix old and new test files mid-judgement.`]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  U([Users]) --> CDN["CDN · problem pages"]
  U --> GW["API gateway · auth, rate limit"]
  subgraph Web["Web tier"]
    PS["Problem service"]
    SS["Submission service"]
    CS["Contest service"]
    NS["Notifier · WebSocket"]
  end
  GW --> PS
  GW --> SS
  GW --> CS
  GW --> NS
  PS --> PDB[("Problems DB")]
  SS --> SDB[("Submissions DB")]
  SS --> OBJ[("Object storage · code and tests")]
  SS --> Q[["Job queue · priority lanes"]]
  subgraph Judge["Judge fleet · autoscaled"]
    W1["Judge worker"]
    W2["Judge worker"]
    SB["Sandboxes · gVisor or microVM"]
  end
  Q --> W1
  Q --> W2
  W1 --> SB
  W2 --> SB
  W1 --> R[["Result topic"]]
  W2 --> R
  R --> SS
  R --> NS
  R --> LB[("Redis leaderboard")]
  CS --> LB
  R --> PL["Plagiarism batch job"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`submission service`}),` is the only writer of submission state. It persists first, then enqueues, so nothing is lost.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`job queue`}),` (Kafka, RabbitMQ, SQS, or Redis Streams) holds judge jobs with separate lanes for contest, normal and "Run" traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Judge workers`}),` are separate machines in an isolated network segment with no outbound internet. They pull jobs, run sandboxes, and publish results.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`result topic`}),` fans results out to the database, the user's WebSocket, the leaderboard and the plagiarism pipeline.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-the-submission-lifecycle`,children:`Step 6: Deep dive: the submission lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Queued: API persisted and enqueued
  Queued --> Compiling: worker picked job
  Compiling --> CompileError: compiler failed
  Compiling --> Running: binary ready
  Running --> Running: next test case
  Running --> Accepted: all tests pass
  Running --> WrongAnswer: output mismatch
  Running --> TLE: time limit hit
  Running --> MLE: memory limit hit
  Running --> RuntimeError: crash or bad exit
  Queued --> Queued: worker died, lease expired
  CompileError --> [*]
  Accepted --> [*]
  WrongAnswer --> [*]
  TLE --> [*]
  MLE --> [*]
  RuntimeError --> [*]
`})}),`
`,t.jsx(n.p,{children:`Key points interviewers look for:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Persist, then enqueue.`}),` Use the `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`outbox pattern`}),` or a transactional outbox table so a crash between the DB write and the enqueue does not lose a job.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At-least-once delivery.`}),` A worker holds a `,t.jsx(n.strong,{children:`visibility timeout`}),` or lease on the job. If it dies, the job reappears and another worker judges it. Judging is deterministic and the result write is `,t.jsx(n.strong,{children:`idempotent`}),` on `,t.jsx(n.code,{children:`submission_id`}),`, so double judging is harmless.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fail fast.`}),` Tests run in order and stop at the first failure for normal submissions; this saves a lot of CPU because most wrong submissions fail early. Some judges run all tests to show a pass count, which costs more.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small tests first.`}),` Ordering tests from small to large catches most bugs in milliseconds.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-sandboxed-execution`,children:`Step 7: Deep dive: sandboxed execution`}),`
`,t.jsxs(n.p,{children:[`This is the part a big tech interviewer pushes on hardest. The threat model: user code tries to fork-bomb, fill the disk, open sockets, read `,t.jsx(n.code,{children:`/etc/passwd`}),` or other users' code, read the expected outputs, mine crypto, or exploit a kernel bug to escape.`]}),`
`,t.jsx(n.h3,{id:`isolation-layers`,children:`Isolation layers`}),`
`,t.jsx(i,{items:[{title:`Plain containers`,tagline:`Docker or containerd with namespaces and cgroups`,points:[`Fast start (tens to hundreds of ms)`,`Shares the host kernel: one kernel exploit escapes`,`Must add seccomp, no-new-privileges, read-only root, dropped capabilities`,`Fine for trusted code, risky alone for untrusted code`]},{title:`gVisor`,tagline:`User-space kernel that intercepts syscalls`,points:[`Syscalls handled by a sandboxed Go kernel (Sentry), not the host kernel`,`Much smaller host attack surface`,`Some syscall overhead, noticeable for I/O-heavy code`,`Runs as an OCI runtime (runsc), drops into Kubernetes`]},{title:`Firecracker microVMs`,tagline:`Lightweight KVM virtual machines`,points:[`Hardware virtualization boundary, strongest isolation of the three`,`Boot in roughly a hundred-plus milliseconds, small memory overhead`,`Used by AWS Lambda and Fargate`,`Needs bare metal or nested virtualization support`]}]}),`
`,t.jsxs(n.p,{children:[`A practical design uses `,t.jsx(n.strong,{children:`defence in depth`}),`: a gVisor sandbox or microVM as the outer boundary, and inside it a minimal process jail (for example nsjail or isolate, a sandbox used by competitive programming judges) with these controls:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Control`}),t.jsx(n.th,{children:`Mechanism`}),t.jsx(n.th,{children:`Stops`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CPU time`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`RLIMIT_CPU`}),`, cgroup CPU quota, wall-clock watchdog`]}),t.jsx(n.td,{children:`Infinite loops, TLE detection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memory`}),t.jsxs(n.td,{children:[`cgroup memory limit, `,t.jsx(n.code,{children:`RLIMIT_AS`})]}),t.jsx(n.td,{children:`MLE, memory bombs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Processes`}),t.jsxs(n.td,{children:[`cgroup pids limit, `,t.jsx(n.code,{children:`RLIMIT_NPROC`})]}),t.jsx(n.td,{children:`Fork bombs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Disk`}),t.jsx(n.td,{children:`Read-only root, small tmpfs scratch with size cap`}),t.jsx(n.td,{children:`Disk filling, tampering`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network`}),t.jsx(n.td,{children:`No network namespace interfaces, egress firewall on the host`}),t.jsx(n.td,{children:`Exfiltration, crypto mining, attacks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Syscalls`}),t.jsx(n.td,{children:`seccomp allowlist`}),t.jsx(n.td,{children:`Kernel attack surface, ptrace, mount`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Privileges`}),t.jsx(n.td,{children:`Non-root uid, all capabilities dropped, no setuid`}),t.jsx(n.td,{children:`Privilege escalation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output`}),t.jsx(n.td,{children:`Cap stdout size, e.g. 64 MB`}),t.jsx(n.td,{children:`Output floods`})]})]})]}),`
`,t.jsx(n.h3,{id:`keeping-the-test-answers-secret`,children:`Keeping the test answers secret`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`expected output never enters the sandbox`}),`. The program writes stdout to a pipe; the `,t.jsx(n.strong,{children:`checker runs outside the sandbox`}),` (in the worker) and compares.`]}),`
`,t.jsx(n.li,{children:`Each test case is run in a fresh process, ideally a fresh sandbox per submission, so state cannot leak between users.`}),`
`,t.jsxs(n.li,{children:[`For problems with many valid answers, a `,t.jsx(n.strong,{children:`special checker`}),` (a trusted program written by the problem setter) validates output. Interactive problems run the user program and an interactor connected by pipes.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`fair-timing`,children:`Fair timing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Measure `,t.jsx(n.strong,{children:`CPU time`}),`, not wall time, for the verdict, but also enforce a wall-clock limit (for example 2-3x the CPU limit) to catch programs that sleep or block.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin each sandbox to dedicated cores`}),` with cpusets, disable turbo boost or use the same instance type across the fleet, and avoid running two heavy jobs on hyper-thread siblings. Noisy neighbours are the top cause of "it passed yesterday" complaints.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`per-language time multipliers`}),` or separate limits (Python is often given more time than C++).`]}),`
`,t.jsx(n.li,{children:`Re-judge borderline TLE cases once on a quiet machine if fairness matters (contests).`}),`
`]}),`
`,t.jsx(n.h3,{id:`warm-pools`,children:`Warm pools`}),`
`,t.jsxs(n.p,{children:[`Creating a sandbox and starting a JVM costs real time. Workers keep a `,t.jsx(n.strong,{children:`pool of pre-booted sandboxes per language`}),` (compiler and runtime already loaded, or Firecracker snapshots restored), take one per job, and destroy it after use rather than reusing it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def judge(job, sandbox_pool, test_cache):
    tests = test_cache.get(job.problem_id, job.test_bundle_hash)  # local disk cache
    sb = sandbox_pool.acquire(job.language)                       # pre-warmed, single use
    try:
        build = sb.compile(job.code, timeout_s=10, mem_mb=1024)
        if not build.ok:
            return Verdict("COMPILE_ERROR", detail=build.stderr[:4096])
        worst_ms, worst_kb = 0, 0
        for i, case in enumerate(tests):
            r = sb.run(stdin=case.input, cpu_ms=job.time_limit_ms,
                       wall_ms=job.time_limit_ms * 3, mem_mb=job.memory_limit_mb,
                       max_output=64 << 20, network=False)
            if r.timed_out:   return Verdict("TLE", failed_test=i)
            if r.oom_killed:  return Verdict("MLE", failed_test=i)
            if r.exit_code:   return Verdict("RUNTIME_ERROR", failed_test=i)
            # checker runs OUTSIDE the sandbox and sees the expected answer
            if not checker(job.problem_id).accept(case.input, case.expected, r.stdout):
                return Verdict("WRONG_ANSWER", failed_test=i)
            worst_ms, worst_kb = max(worst_ms, r.cpu_ms), max(worst_kb, r.peak_kb)
        return Verdict("ACCEPTED", runtime_ms=worst_ms, memory_kb=worst_kb)
    finally:
        sandbox_pool.destroy(sb)  # never reuse a sandbox across submissions
`})}),`
`,t.jsx(n.h2,{id:`step-8-submit-flow`,children:`Step 8: Submit flow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant S as Submission svc
  participant D as Submissions DB
  participant Q as Job queue
  participant W as Judge worker
  participant X as Sandbox
  participant N as Notifier
  C->>S: POST /submissions with code
  S->>D: insert status QUEUED
  S->>Q: enqueue job with lane
  S-->>C: 202 submissionId
  C->>N: subscribe to submissionId
  W->>Q: pull job and take lease
  W->>X: compile and run tests
  X-->>W: stdout, cpu ms, peak memory
  W->>W: checker compares output
  W->>Q: ack job
  W--)S: result event
  S->>D: update verdict idempotently
  S--)N: verdict ready
  N-->>C: push ACCEPTED 12 ms
`})}),`
`,t.jsx(l,{title:`One submission from click to verdict`,height:400,nodes:[{id:`client`,label:`Browser`,sub:`code editor`,x:9,y:50,kind:`client`},{id:`api`,label:`Submission svc`,sub:`stateless`,x:30,y:25,kind:`service`},{id:`db`,label:`Submissions DB`,sub:`sharded`,x:30,y:80,kind:`db`},{id:`queue`,label:`Job queue`,sub:`priority lanes`,x:52,y:50,kind:`queue`},{id:`worker`,label:`Judge worker`,sub:`isolated subnet`,x:74,y:25,kind:`worker`},{id:`store`,label:`Test cache`,sub:`local disk + S3`,x:92,y:55,kind:`cache`},{id:`notify`,label:`Notifier`,sub:`WebSocket`,x:74,y:85,kind:`service`}],steps:[{from:`client`,to:`api`,label:`POST /submissions`,detail:`The client sends code, language and problem id with an idempotency key. The gateway has already checked auth and the per-user rate limit.`},{from:`api`,to:`db`,label:`insert QUEUED`,detail:`The submission row and an outbox record are written in one transaction, so the job cannot be lost even if the service crashes right after.`},{from:`api`,to:`queue`,label:`enqueue job`,detail:`A relay publishes the outbox record to the queue. Contest submissions go into the contest lane, which workers drain first.`},{from:`api`,to:`client`,label:`202 submissionId`,tone:`ok`,detail:`The client gets an id immediately and opens a WebSocket subscription for it. Nothing blocks on judging.`},{from:`queue`,to:`worker`,label:`pull with lease`,detail:`A worker pulls the job and holds a lease. If the worker dies, the lease expires and another worker picks the job up again.`},{from:`worker`,to:`store`,label:`get tests by hash`,detail:`Hidden tests are fetched by content hash. They are almost always on local disk already; otherwise they are pulled once from object storage.`},{from:`worker`,to:`worker`,label:`compile and run in sandbox`,tone:`warn`,detail:`A pre-warmed gVisor or microVM sandbox compiles and runs the code with CPU, memory, process and output limits and no network. The checker outside the sandbox compares outputs.`},{from:`worker`,to:`notify`,label:`result event`,detail:`The verdict goes to the result topic. The submission service updates the row idempotently, and the leaderboard updates if it is a contest.`},{from:`notify`,to:`client`,label:`push verdict`,tone:`ok`,detail:`The browser shows Accepted with runtime and memory, typically a couple of seconds after the click.`}]}),`
`,t.jsx(n.h2,{id:`step-9-contest-mode-and-spikes`,children:`Step 9: Contest mode and spikes`}),`
`,t.jsx(n.p,{children:`Contests are the scaling story. 50K people open the same problems at the same second and many submit in the first minutes and the final minutes.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The spike is scheduled.`}),` Unlike a viral event, you know the start time. `,t.jsx(n.strong,{children:`Pre-scale`}),` the judge fleet 15-30 minutes before start; do not rely on reactive autoscaling, which lags by minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Priority lanes.`}),` Separate queues or priorities: contest submissions first, then normal submissions, then "Run custom input". Practice users may see slower verdicts during a contest, which is acceptable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queue as shock absorber.`}),` If workers fall behind, the queue grows and verdicts slow down, but nothing fails. Show the user "In queue, position about N".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static problem pages.`}),` Pre-render contest problem statements to the CDN and reveal them by switching a flag at start time; do not let 50K users hit the database at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cheaper retries.`}),` Cache verdicts by `,t.jsx(n.code,{children:`hash(problem, language, code)`}),`: identical resubmissions of the same code return the stored verdict, which helps during panicked resubmits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rejudge capacity.`}),` If a test case is found wrong mid-contest, a rejudge of all submissions for that problem needs spare capacity; queue it in a low-priority lane.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spot instances`}),` are a good fit for normal traffic because jobs are retryable; keep on-demand capacity for contests.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-leaderboard`,children:`Step 10: Leaderboard`}),`
`,t.jsxs(n.p,{children:[`Contest ranking is typically: more problems solved ranks higher; ties are broken by `,t.jsx(n.strong,{children:`penalty time`}),` (sum of solve times plus a fixed penalty, often 10 or 20 minutes, per wrong attempt before the accepted one).`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Store per contest a `,t.jsx(n.strong,{children:`Redis sorted set`}),` keyed by a composite score. Encode `,t.jsx(n.code,{children:`solved`}),` in the high part and `,t.jsx(n.code,{children:`penalty`}),` inverted in the low part so one `,t.jsx(n.code,{children:`ZREVRANGE`}),` gives the order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`ZREVRANK`}),` returns a user's rank in O(log N); a page of 50 rows is `,t.jsx(n.code,{children:`ZREVRANGE start stop`}),`.`]}),`
`,t.jsx(n.li,{children:`Per-user, per-problem attempt state (attempts, first accepted time) lives in a Redis hash and is persisted to the DB.`}),`
`,t.jsxs(n.li,{children:[`Results are processed in submission time order per user, so a late-arriving verdict for an earlier submission still computes penalty correctly. Penalty uses `,t.jsx(n.strong,{children:`submission time`}),`, not judge completion time, so slow judging during the spike does not penalise anyone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freeze`}),` the public board in the last hour (as many contests do) by serving a snapshot while still computing the real one.`]}),`
`,t.jsxs(n.li,{children:[`See `,t.jsx(n.a,{href:`#/hld-case-studies/leaderboard`,children:`Leaderboard`}),` for sharding very large boards.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def score(solved: int, penalty_min: int) -> float:
    # higher solved first, then lower penalty; penalty bounded well under 1e7
    return solved * 10_000_000 + (9_999_999 - penalty_min)

redis.zadd(f"contest:{cid}:board", {user_id: score(solved, penalty)})
rank = redis.zrevrank(f"contest:{cid}:board", user_id)
`})}),`
`,t.jsx(n.h2,{id:`step-11-plagiarism-detection-high-level`,children:`Step 11: Plagiarism detection (high level)`}),`
`,t.jsx(n.p,{children:`Run after the contest, as a batch job, never in the verdict path.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Normalise`}),` code: strip comments and whitespace, rename identifiers, tokenise into a language-aware token stream.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fingerprint`}),` with k-gram hashing and `,t.jsx(n.strong,{children:`winnowing`}),` (the technique behind MOSS), then compare fingerprints across all accepted submissions for a problem. Use MinHash and LSH to avoid comparing every pair.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AST or token similarity`}),` for candidate pairs above a threshold, plus signals like identical rare mistakes, submission timing and shared IPs.`]}),`
`,t.jsxs(n.li,{children:[`Flag for `,t.jsx(n.strong,{children:`human review`}),`; do not auto-ban on similarity alone, because short problems have few distinct correct solutions.`]}),`
`,t.jsx(n.li,{children:`Newer concern: solutions generated by AI models look different from copied code; detection there relies on behaviour signals (paste events, solve time) more than similarity.`}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-caching-summary`,children:`Scaling and caching summary`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Catalog`}),`: read-heavy, CDN plus Redis, plain `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`caching`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Submissions DB`}),`: shard by `,t.jsx(n.code,{children:`user_id`}),` (user history is the main read); a secondary index or a separate table keyed by `,t.jsx(n.code,{children:`(problem_id, contest_id)`}),` for rejudges and plagiarism.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Judge fleet`}),`: stateless workers, autoscale on `,t.jsx(n.strong,{children:`queue depth and age of oldest job`}),`, not CPU.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test data`}),`: content-addressed, pre-fetched to every worker for contest problems before start.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: the web tier can be global; judging can stay in one or two regions because a few hundred ms of extra latency is invisible next to multi-second judging.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Worker crash mid-judge`}),t.jsx(n.td,{children:`Job stuck`}),t.jsx(n.td,{children:`Lease or visibility timeout re-delivers; idempotent result write`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sandbox escape attempt`}),t.jsx(n.td,{children:`Host compromise`}),t.jsx(n.td,{children:`gVisor or microVM boundary, no network, seccomp, single-use sandboxes, workers in isolated subnet with no credentials`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Noisy neighbour`}),t.jsx(n.td,{children:`Flaky TLE verdicts`}),t.jsx(n.td,{children:`Core pinning, one heavy job per core, uniform hardware, rejudge borderline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Queue backlog at contest start`}),t.jsx(n.td,{children:`Slow verdicts`}),t.jsx(n.td,{children:`Pre-scale, priority lanes, show queue position`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wrong test case discovered`}),t.jsx(n.td,{children:`Unfair verdicts`}),t.jsx(n.td,{children:`Versioned bundles, targeted rejudge in low-priority lane`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Notifier disconnect`}),t.jsx(n.td,{children:`User never sees verdict`}),t.jsxs(n.td,{children:[`Client falls back to polling `,t.jsx(n.code,{children:`GET /submissions/id`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Poison job (crashes worker repeatedly)`}),t.jsx(n.td,{children:`Wasted capacity`}),t.jsx(n.td,{children:`Retry limit, then dead-letter queue and "System Error" verdict`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Judging`}),t.jsx(n.td,{children:`Asynchronous via queue`}),t.jsx(n.td,{children:`Synchronous HTTP ties up connections and fails under spikes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Isolation`}),t.jsx(n.td,{children:`gVisor or microVM plus process jail`}),t.jsx(n.td,{children:`Plain containers share the kernel, too risky for untrusted code`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sandbox reuse`}),t.jsx(n.td,{children:`Single use, from a warm pool`}),t.jsx(n.td,{children:`Reuse is faster but risks cross-submission leakage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Test order`}),t.jsx(n.td,{children:`Fail fast, small tests first`}),t.jsx(n.td,{children:`Running all tests gives pass counts but costs more CPU`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verdict push`}),t.jsx(n.td,{children:`WebSocket or SSE with polling fallback`}),t.jsx(n.td,{children:`Polling only is simpler but wastes requests`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Leaderboard`}),t.jsx(n.td,{children:`Redis sorted set`}),t.jsxs(n.td,{children:[`SQL `,t.jsx(n.code,{children:`ORDER BY`}),` on every refresh does not scale to live contests`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Plagiarism`}),t.jsx(n.td,{children:`Offline batch`}),t.jsx(n.td,{children:`Inline checks would slow verdicts`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Queue decouples the web tier from compute, so spikes slow verdicts instead of failing requests`,`Defence-in-depth sandboxing makes running untrusted code acceptable`,`Stateless, retryable judge jobs fit autoscaling and spot capacity`,`Content-hashed test bundles make judging reproducible and rejudges safe`],cons:[`Strong isolation (microVMs) costs start-up time and needs bare-metal or nested virtualization`,`Fair timing requires careful hardware uniformity and core pinning`,`Contest capacity sits idle most of the week unless shared with other workloads`,`Sandbox security needs constant patching and review`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Codeforces`}),` and other competitive programming judges are well known for long "In queue" times during big rounds, a visible sign that the judge fleet, not the web tier, is the bottleneck.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`isolate`}),` sandbox, developed for the International Olympiad in Informatics, is used by contest systems such as CMS and uses Linux namespaces and cgroups to limit programs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Judge0`}),` is an open-source code execution system built on isolate, used by many education platforms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS Lambda`}),` runs on `,t.jsx(n.strong,{children:`Firecracker`}),` microVMs, and `,t.jsx(n.strong,{children:`Google`}),` uses `,t.jsx(n.strong,{children:`gVisor`}),` for sandboxing in services such as Cloud Run and App Engine, showing both are production-grade choices for untrusted code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MOSS`}),` (Measure Of Software Similarity) from Stanford has long been used by universities for code plagiarism detection, using winnowing fingerprints.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MicroVM snapshots`}),`: restoring a pre-booted Firecracker snapshot with the language runtime already loaded makes VM-level isolation nearly as fast to start as a container.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI coding agents need sandboxes too`}),`: the same design (isolated execution, resource limits, no network) now powers code interpreters for LLM agents, see `,t.jsx(n.a,{href:`#/agentic-ai/design-coding-agent`,children:`Design a coding agent`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI-assisted cheating`}),` in contests has pushed platforms to combine similarity detection with behavioural signals and to adjust contest rules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WebAssembly runtimes`}),` (Wasmtime, WASI) are used for some lightweight, language-limited sandboxes where fast start matters more than supporting every language.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An online judge is an `,t.jsx(n.strong,{children:`exam hall with a sealed answer key`}),`. Students hand in papers at the front desk (submission service), which stamps them and puts them in a tray (queue). Examiners (workers) take one paper at a time into a locked, soundproof room (sandbox) with a stopwatch and a fixed amount of scrap paper (time and memory limits). The answer key never enters the room: the examiner compares outside. On exam day (contest) the school hires extra examiners before the bell rings, not after the tray overflows.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why is judging asynchronous instead of a synchronous HTTP call?`,children:t.jsx(n.p,{children:`Judging takes seconds and its cost varies wildly by problem and language. A synchronous call would hold an HTTP connection and a server thread for the whole time, timeouts would fail submissions under load, and a contest spike would cascade into gateway failures. With a queue, the API returns 202 in milliseconds, the queue absorbs bursts, workers process at their own pace, and a crash simply re-delivers the job. Users see slower verdicts under load rather than errors. The verdict is pushed by WebSocket or SSE, with polling as a fallback.`})}),`
`,t.jsx(c,{q:`How do you safely run untrusted code?`,children:t.jsxs(n.p,{children:[`Defence in depth. The outer boundary is a `,t.jsx(n.strong,{children:`gVisor`}),` sandbox (user-space kernel intercepting syscalls) or a `,t.jsx(n.strong,{children:`Firecracker microVM`}),` (hardware virtualization), so a Linux kernel bug alone does not give host access. Inside, a process jail applies cgroup limits on CPU, memory and pids, rlimits, a seccomp syscall allowlist, a non-root user with no capabilities, a read-only filesystem with a small tmpfs, and `,t.jsx(n.strong,{children:`no network`}),`. Sandboxes are single use. Workers live in an isolated subnet with no credentials to the main databases, and the expected outputs and checker stay outside the sandbox. Plain Docker alone is not enough because it shares the host kernel.`]})}),`
`,t.jsx(c,{q:`How do you make runtime measurements fair and repeatable?`,children:t.jsxs(n.p,{children:[`Measure `,t.jsx(n.strong,{children:`CPU time`}),` for the verdict and enforce a looser wall-clock limit to catch sleeping programs. Run on uniform hardware, pin each sandbox to dedicated physical cores with cpusets, avoid co-scheduling heavy jobs on hyper-thread siblings, disable frequency scaling variation where possible, and keep I/O off shared disks. Set per-language limits. For contests, optionally rejudge submissions that are within a small margin of the limit on a quiet machine.`]})}),`
`,t.jsx(c,{q:`How do you handle the spike at the start of a contest?`,children:t.jsxs(n.p,{children:[`It is scheduled, so `,t.jsx(n.strong,{children:`pre-scale`}),` the judge fleet and pre-fetch the contest's test data to every worker before the start. Pre-render problem pages to the CDN and flip visibility with a flag. Use `,t.jsx(n.strong,{children:`priority lanes`}),` so contest jobs go ahead of practice and custom-run jobs. Let the queue absorb the rest and show queue position. Compute penalties from `,t.jsx(n.strong,{children:`submission time`}),`, not judge completion time, so slow verdicts do not hurt rankings. Autoscale on queue depth and oldest-job age to handle anything beyond the plan.`]})}),`
`,t.jsx(c,{q:`What happens if a judge worker dies halfway through a submission?`,children:t.jsxs(n.p,{children:[`The worker holds a lease on the job (a visibility timeout in SQS, an unacked message in RabbitMQ, or a claimed entry in Redis Streams). When it dies the lease expires and the job is re-delivered to another worker. Judging is deterministic and the verdict write is idempotent on `,t.jsx(n.code,{children:`submission_id`}),` (for example only update if status is not final), so running it twice is harmless. After a few failed attempts, the job goes to a dead-letter queue and the user sees a system error with an automatic retry later, which stops a poison submission from crashing the fleet.`]})}),`
`,t.jsx(c,{q:`How do you stop users from reading the hidden test cases?`,children:t.jsx(n.p,{children:`The expected outputs never enter the sandbox: the program only receives input on stdin and writes to stdout, and the comparison happens in the worker outside the sandbox. The sandbox has no network and no access to the worker's filesystem. Verdicts reveal only the failing test number, not its content (or only for the first few sample tests). Output size and stderr are capped so a program cannot leak data through huge outputs. Rate limits and anomaly detection catch users who try to extract tests one bit at a time through verdict differences.`})}),`
`,t.jsx(c,{q:`How would you design the contest leaderboard?`,children:t.jsxs(n.p,{children:[`A Redis sorted set per contest with a composite score: problems solved in the high digits, inverted penalty in the low digits, so higher is better. Each accepted result updates the user's per-problem state (attempts, first solve time) and recomputes the score. `,t.jsx(n.code,{children:`ZREVRANK`}),` gives a user's rank in O(log N), `,t.jsx(n.code,{children:`ZREVRANGE`}),` gives pages. Snapshot to the database periodically and at the end. For huge contests, cache the top pages for a few seconds and support a frozen public board in the final hour. Penalty uses submission time for fairness.`]})}),`
`,t.jsx(c,{q:`How does plagiarism detection work at a high level?`,children:t.jsx(n.p,{children:`After the contest, a batch job normalises every accepted submission (remove comments and whitespace, canonicalise identifiers, tokenise), builds k-gram fingerprints with winnowing as MOSS does, and uses MinHash with locality-sensitive hashing to find candidate pairs without comparing all pairs. Candidate pairs get a more precise token or AST similarity score and are combined with signals like timing and shared IP. High scores go to human review, because short problems naturally have very similar correct solutions.`})}),`
`,t.jsx(c,{q:`Containers, gVisor or Firecracker: which would you pick?`,children:t.jsxs(n.p,{children:[`For untrusted code at scale, gVisor or Firecracker, not plain containers. `,t.jsx(n.strong,{children:`gVisor`}),` fits naturally into Kubernetes as a runtime class, needs no special hardware and has a much smaller host kernel surface, at the cost of syscall overhead for I/O-heavy programs. `,t.jsx(n.strong,{children:`Firecracker`}),` gives a hardware-virtualization boundary and the strongest isolation with fast boot and snapshots, but needs KVM on bare metal or nested virtualization. A judge mostly runs CPU-bound code, so either is fine; I would choose Firecracker if I control the hardware, gVisor if I am on managed Kubernetes, and always add a process jail with resource limits inside.`]})}),`
`,t.jsx(c,{q:`How do you scale storage for submissions over years?`,children:t.jsxs(n.p,{children:[`Metadata goes in a sharded store keyed by `,t.jsx(n.code,{children:`user_id`}),`, since users read their own history most. A second access pattern, all submissions for a problem in a contest, is served by a secondary index or a separate table written from the result stream. Source code goes to object storage (or inline if small) and old data moves to cheaper tiers. Identical code across users can be deduplicated by hash. Analytics such as acceptance rates are computed in a warehouse from the result stream, not from the OLTP database.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`LeetCode design = `,t.jsx(n.strong,{children:`asynchronous queue plus a sandboxed compute fleet`}),`. Show that compute, not QPS, is the bottleneck (about 2 CPU-seconds per submission), persist before enqueue, use leases and idempotent verdict writes, isolate with gVisor or Firecracker plus cgroups, seccomp and no network, keep the answer key outside the sandbox, pre-scale for scheduled contest spikes with priority lanes, and rank with a Redis sorted set using submission-time penalties.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};