import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Design an AI Coding Agent`,summary:`A full system design for a cloud coding agent that takes an issue and returns a pull request: repo indexing, code search, embeddings and symbol graphs, the edit-run-test loop, sandboxed execution at scale with containers and microVMs, long-running tasks, PR creation, human review, cost control and evals on real tasks.`,level:`Advanced`,tags:[`HLD`,`coding agent`,`code search`,`embeddings`,`symbol graph`,`tree-sitter`,`sandbox`,`Firecracker`,`gVisor`,`durable execution`,`SWE-bench`,`pull requests`],order:12};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A cloud coding agent takes a task ("fix issue 4821") and returns a `,t.jsx(n.strong,{children:`pull request`}),`. The core is an `,t.jsx(n.strong,{children:`agent loop`}),`: gather context from the repo, plan, edit files, `,t.jsx(n.strong,{children:`run builds and tests in a sandbox`}),`, read the output, and repeat until tests pass or a budget runs out. The hard parts are `,t.jsx(n.strong,{children:`context retrieval`}),` in large repos (lexical search, embeddings and a symbol graph combined), `,t.jsx(n.strong,{children:`isolated execution environments`}),` started in seconds for tens of thousands of concurrent tasks (containers with gVisor or `,t.jsx(n.strong,{children:`microVMs`}),` like Firecracker, with snapshots and warm pools), `,t.jsx(n.strong,{children:`durable long-running tasks`}),` that survive crashes, `,t.jsx(n.strong,{children:`least-privilege access`}),` to code and secrets, `,t.jsx(n.strong,{children:`cost control`}),` over millions of tokens per task, and `,t.jsx(n.strong,{children:`evals on real repository tasks`}),`. Humans stay in the loop through review of the PR.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`AI coding agent`}),` is an LLM-driven system that autonomously performs software engineering tasks by reading code, running tools (shell, search, editor, tests) and producing changes. There are two main shapes:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local agents`}),` run on the developer's machine or in the IDE, with the developer watching (for example Claude Code, Cursor's agent, Aider, Cline).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud agents`}),` run tasks asynchronously in remote sandboxes and report back with a branch or PR (for example GitHub Copilot coding agent, OpenAI Codex in the cloud, Devin, Cursor background agents).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This page designs the `,t.jsx(n.strong,{children:`cloud agent platform`}),` at big-tech scale, which is a superset of the local case. Agent fundamentals are in `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI Agents`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent Workflow Patterns`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Start a task from an issue, a chat prompt, a PR comment or an API call, against a repository and base branch.`}),`
`,t.jsx(n.li,{children:`The agent clones the repo, sets up the environment (dependencies, build), explores code, edits, runs tests and linters, and iterates.`}),`
`,t.jsxs(n.li,{children:[`Output: a branch and a `,t.jsx(n.strong,{children:`draft PR`}),` with a description, test results and a summary of what changed and why.`]}),`
`,t.jsx(n.li,{children:`Users can watch progress live (logs, plan, diffs), send follow-up instructions, and ask for revisions via PR review comments.`}),`
`,t.jsx(n.li,{children:`Organisation settings: allowed repos, network policy, secrets available to the agent, required checks, model choice, budgets.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: untrusted code runs in strong isolation; the agent cannot exfiltrate secrets or push to protected branches; prompt injection from repo content or issues cannot escalate privileges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: about 1M tasks per day, tens of thousands concurrently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Startup`}),`: sandbox ready in seconds, not minutes, ideally with dependencies already installed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: tasks running 10 to 60 minutes survive worker crashes and deploys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost`}),`: bounded token and compute spend per task, visible per org.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality`}),`: PRs that pass CI and get merged; measured continuously.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsx(n.p,{children:`Training the code model, the IDE plugin UI, and CI itself (the agent triggers existing CI).`}),`
`,t.jsx(n.h2,{id:`step-2-estimates`,children:`Step 2: Estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 1M tasks per day, average task 30 minutes of wall time, 50 model calls per task, about 30K input tokens per call (repo context grows during the task) and 1K output tokens, sandbox of 2 vCPU and 4 GB RAM, peak 3x average.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Task start rate`}),t.jsx(n.td,{children:`1M / 86,400`}),t.jsx(n.td,{children:`about 12 per second, about 35 at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent tasks`}),t.jsx(n.td,{children:`1M x 0.5 h / 24 h`}),t.jsx(n.td,{children:`about 21K average, about 60K peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sandbox compute at peak`}),t.jsx(n.td,{children:`60K x 2 vCPU`}),t.jsx(n.td,{children:`about 120K vCPU, about 240 TB RAM`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model calls`}),t.jsx(n.td,{children:`1M x 50`}),t.jsx(n.td,{children:`50M per day, about 580 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input tokens`}),t.jsx(n.td,{children:`50M x 30K`}),t.jsx(n.td,{children:`about 1.5T per day, most of it repeated prefix`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output tokens`}),t.jsx(n.td,{children:`50M x 1K`}),t.jsx(n.td,{children:`about 50B per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repo snapshots`}),t.jsx(n.td,{children:`100K active repos x 2 GB average with dependencies`}),t.jsx(n.td,{children:`about 200 TB of environment images and snapshots`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Code index`}),t.jsx(n.td,{children:`100K repos x average 50K files`}),t.jsx(n.td,{children:`5B files indexed, mostly incremental updates per commit`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~60K`,label:`concurrent sandboxes at peak`},{value:`~1.5T/day`,label:`input tokens, which makes prompt caching essential`},{value:`50`,label:`model calls in a typical task (assumption)`},{value:`seconds`,label:`target sandbox start with snapshots and warm pools`},{value:`10-60 min`,label:`typical task duration, needs durable execution`}]}),`
`,t.jsxs(n.p,{children:[`The estimate shows the two cost centres: `,t.jsx(n.strong,{children:`LLM tokens`}),` (dominated by re-sent context, hence caching and context discipline) and `,t.jsx(n.strong,{children:`sandbox compute`}),` (dominated by environment setup, hence snapshots).`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/tasks
{ "repo": "acme/payments", "baseRef": "main",
  "instruction": "Fix issue 4821: refund API returns 500 for partial refunds",
  "source": { "type": "issue", "id": 4821 },
  "budget": { "maxTokens": 5000000, "maxMinutes": 60 },
  "model": "default" }
202 Accepted
{ "taskId": "t_93a", "status": "queued", "streamUrl": "/v1/tasks/t_93a/events" }

GET  /v1/tasks/t_93a/events          (SSE: plan, tool calls, logs, diffs)
POST /v1/tasks/t_93a/messages        { "text": "Also add a test for zero amount" }
POST /v1/tasks/t_93a/cancel
GET  /v1/tasks/t_93a                 { "status": "pr_opened", "pr": 1290, "usage": { ... } }

Webhook from code host: pull_request_review.submitted  -> resumes task t_93a with review comments
`})}),`
`,t.jsxs(n.p,{children:[`The task API is `,t.jsx(n.strong,{children:`asynchronous`}),` (202 plus an event stream) because tasks take minutes to hours.`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Tasks, steps and environments
erDiagram
  ORG ||--o{ REPO_CONFIG : "enables"
  REPO_CONFIG ||--o{ ENV_SNAPSHOT : "builds"
  ORG ||--o{ TASK : "runs"
  TASK ||--o{ STEP : "records"
  TASK ||--o| SANDBOX : "uses"
  TASK ||--o| PULL_REQUEST : "produces"
  SANDBOX }o--|| ENV_SNAPSHOT : "boots from"
  TASK {
    string task_id
    string repo
    string base_sha
    string status
    bigint tokens_used
    int minutes_used
    string workflow_run_id
  }
  STEP {
    string step_id
    string task_id
    int seq
    string kind
    json input
    json output_ref
    int tokens
  }
  SANDBOX {
    string sandbox_id
    string host
    string state
    string snapshot_id
  }
  ENV_SNAPSHOT {
    string snapshot_id
    string repo
    string base_sha
    string setup_hash
  }
  REPO_CONFIG {
    string repo
    string setup_script
    string network_policy
    string allowed_secrets
  }
  PULL_REQUEST {
    string pr_number
    string branch
    string state
  }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task`}),` and `,t.jsx(n.strong,{children:`Step`}),` are the event history of the agent run: every model call, tool call and result (large outputs stored in object storage, referenced by `,t.jsx(n.code,{children:`output_ref`}),`). This doubles as audit log, debug trace and resumption state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Env snapshot`}),`: a pre-built filesystem (and optionally memory) image of repo plus installed dependencies at a commit, keyed by the hash of the setup script and lockfiles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repo config`}),`: setup commands (like a devcontainer or a repo-level agent instructions file), allowed network destinations, which secrets may be injected.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-5-repo-indexing-and-context-retrieval`,children:`Step 5: Repo indexing and context retrieval`}),`
`,t.jsxs(n.p,{children:[`An agent cannot read a 5M-line monorepo. It needs to find the 20 files that matter. Production agents combine several retrieval methods and expose them as `,t.jsx(n.strong,{children:`tools`}),` the model calls, rather than stuffing context up front.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Method`}),t.jsx(n.th,{children:`Good at`}),t.jsx(n.th,{children:`Implementation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lexical and regex search`}),t.jsx(n.td,{children:`Exact identifiers, error strings, config keys`}),t.jsx(n.td,{children:`Trigram index (as in Zoekt or GitHub code search) or ripgrep inside the sandbox`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Symbol graph`}),t.jsx(n.td,{children:`Definitions, references, callers, implementations, imports`}),t.jsx(n.td,{children:`Parse with tree-sitter, or language servers and SCIP or LSIF indexes for precise cross-references`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Embeddings`}),t.jsx(n.td,{children:`Vague intent ("where do we validate refunds")`}),t.jsx(n.td,{children:`Chunk by function or class, embed with a code embedding model, vector index per repo`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repo map`}),t.jsx(n.td,{children:`Orientation in a large codebase`}),t.jsx(n.td,{children:`Compact summary of files and top-level symbols, ranked by graph centrality (Aider's repo map is a known example)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`History`}),t.jsx(n.td,{children:`Why code looks this way`}),t.jsx(n.td,{children:`git log and blame, linked issues and PRs`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Indexing pipeline driven by pushes to the code host
flowchart LR
  PUSH["Push webhook"] --> DIFF["Changed files"]
  DIFF --> PARSE["tree-sitter parse"]
  PARSE --> SYM[("Symbol graph · defs, refs")]
  PARSE --> CHUNK["Chunk by function and class"]
  CHUNK --> EMB["Code embeddings"]
  EMB --> VEC[("Vector index · per repo")]
  DIFF --> TRI[("Trigram index")]
  SYM --> MAP["Repo map builder"]
`})}),`
`,t.jsxs(n.p,{children:[`Indexing is `,t.jsx(n.strong,{children:`incremental per commit`}),`: only changed files are re-parsed and re-embedded, and indexes are versioned by commit so the agent's view matches the checked-out SHA. Inside the sandbox, the agent can always fall back to `,t.jsx(n.code,{children:`grep`}),`, `,t.jsx(n.code,{children:`find`}),` and reading files directly, which is surprisingly effective and always fresh.`]}),`
`,t.jsx(n.p,{children:`Context strategy for each model call:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable prefix`}),`: system prompt, tool definitions, repo instructions, repo map. Cached across all calls in the task.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Working set`}),`: files the agent has opened, recent tool outputs, the current plan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compaction`}),`: when the context grows past a threshold, summarise old tool outputs and drop full file contents that are no longer relevant, keeping file paths so they can be re-read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Truncate tool output`}),`: test logs of 50K lines are cut to failures plus head and tail, with the full log available via a tool.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-the-edit-run-test-loop`,children:`Step 6: The edit-run-test loop`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The agent loop inside one task
stateDiagram-v2
  [*] --> Setup
  Setup: Setup · boot snapshot, checkout SHA
  Explore: Explore · search, read files
  Plan: Plan · steps and test strategy
  Edit: Edit · apply patches
  Run: Run · build, tests, lint
  Analyse: Analyse · read failures
  Finalise: Finalise · commit, PR
  Abort: Abort · budget or blocked
  Setup --> Explore
  Explore --> Plan
  Plan --> Edit
  Edit --> Run
  Run --> Analyse
  Analyse --> Edit: tests fail
  Analyse --> Explore: need more context
  Analyse --> Finalise: tests pass
  Analyse --> Abort: budget exceeded
  Finalise --> [*]
  Abort --> [*]
`})}),`
`,t.jsx(n.p,{children:`Key design decisions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools`}),`: `,t.jsx(n.code,{children:`read_file`}),`, `,t.jsx(n.code,{children:`search`}),` (lexical, semantic, symbol), `,t.jsx(n.code,{children:`edit_file`}),`, `,t.jsx(n.code,{children:`run_command`}),` (with timeout), `,t.jsx(n.code,{children:`run_tests`}),`, and `,t.jsx(n.code,{children:`finish`}),`. Fewer, well-described tools beat many overlapping ones (see `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edit format`}),`: search-and-replace blocks or unified diffs are more reliable than rewriting whole files. Validate that the search text matches exactly once; on failure return a precise error so the model retries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reproduce first`}),`: for bug fixes, a good agent writes or runs a failing test before the fix, then shows it passing. This is the strongest signal of correctness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast feedback`}),`: run targeted tests (affected by the change, via the symbol graph or test impact analysis) inside the loop, and the full suite once at the end or in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lint and type-check`}),` after edits: cheap, deterministic, catches many mistakes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stop conditions`}),`: tests pass and the diff is reviewed by a self-check step, or budgets (tokens, steps, wall time) are exhausted, or the agent declares it is blocked and asks a question.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def run_task(task, llm, sandbox, budget):
    messages = build_prefix(task)                      # system, tools, repo map, instruction
    for step in range(budget.max_steps):
        resp = llm.chat(messages, tools=TOOLS)
        budget.charge(resp.usage)
        if budget.exceeded():
            return finish(task, status="budget_exceeded")
        if resp.tool_call is None:
            messages.append(user("Use a tool or call finish."))
            continue
        call = resp.tool_call
        if call.name == "finish":
            return finish(task, status="done", summary=call.args["summary"])
        result = sandbox.execute(call.name, call.args, timeout=300)   # isolated, audited
        record_step(task, call, result)                               # durable event history
        messages += [resp.as_message(), tool_result(call.id, truncate(result))]
        if context_tokens(messages) > COMPACT_AT:
            messages = compact(messages, llm)
    return finish(task, status="max_steps")
`})}),`
`,t.jsx(n.h2,{id:`step-7-sandboxed-execution-at-scale`,children:`Step 7: Sandboxed execution at scale`}),`
`,t.jsxs(n.p,{children:[`The agent runs arbitrary code: the repo's build scripts, tests, dependencies from public registries, and whatever commands the model decides on. Treat all of it as `,t.jsx(n.strong,{children:`untrusted`}),`.`]}),`
`,t.jsx(n.h3,{id:`isolation-options`,children:`Isolation options`}),`
`,t.jsx(i,{items:[{title:`Plain containers`,tagline:`Namespaces and cgroups on a shared kernel`,points:[`Fastest start, densest packing`,`Shared host kernel is the attack surface`,`Not enough alone for untrusted multi-tenant code`,`Fine for single-tenant internal use with hardening`]},{title:`Sandboxed containers`,tagline:`gVisor user-space kernel`,points:[`Intercepts syscalls in a user-space kernel`,`Container workflow and images unchanged`,`Some syscall and performance overhead`,`Used for running untrusted code at several large providers`]},{title:`MicroVMs`,tagline:`Firecracker, Cloud Hypervisor, Kata Containers`,points:[`Each task gets its own guest kernel`,`Hardware virtualisation boundary`,`Boot in a fraction of a second, small memory overhead`,`Supports memory and disk snapshots for fast restore`]}]}),`
`,t.jsxs(n.p,{children:[`For multi-tenant untrusted code, `,t.jsx(n.strong,{children:`microVMs`}),` (Firecracker was built by AWS for Lambda and Fargate) or gVisor are the common choices. The sandbox fleet runs on bare-metal or nested-virtualisation-capable hosts managed by a scheduler.`]}),`
`,t.jsx(n.h3,{id:`making-startup-fast`,children:`Making startup fast`}),`
`,t.jsxs(n.p,{children:[`Cloning a large repo and running `,t.jsx(n.code,{children:`npm install`}),` or a Gradle build can take 10 minutes. The fix is `,t.jsx(n.strong,{children:`environment snapshots`}),`:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Base images`}),` per language stack, pre-pulled on hosts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repo snapshot`}),`: on pushes to the default branch (or nightly), a builder boots a sandbox, checks out the commit, runs the repo's setup script, and snapshots the disk (and optionally the memory of the booted VM). Keyed by repo plus a hash of setup script and lockfiles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task start`}),`: restore the nearest snapshot, `,t.jsx(n.code,{children:`git fetch`}),` the delta to the task's base SHA, and run an incremental setup only if lockfiles changed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Warm pools`}),`: keep pre-booted sandboxes per popular stack to absorb bursts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Copy-on-write`}),` disks so thousands of tasks share one snapshot's base layers.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`network-and-secrets`,children:`Network and secrets`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Default deny egress`}),`, with an allowlist via an egress proxy: package registries (ideally an internal mirror), the code host. Org admins can widen it per repo.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No long-lived credentials inside the sandbox`}),`. The orchestrator, outside the sandbox, holds a short-lived, repo-scoped token (for example a GitHub App installation token) and performs pushes and PR creation itself.`]}),`
`,t.jsx(n.li,{children:`Secrets needed for tests are injected only if the org allows it, scoped per repo, and redacted from logs.`}),`
`,t.jsx(n.li,{children:`The egress proxy logs every destination, which helps detect exfiltration attempts by injected instructions.`}),`
`,t.jsx(n.li,{children:`Resource limits: CPU, memory, disk, process count and wall time per command and per task.`}),`
`]}),`
`,t.jsx(n.h3,{id:`scheduling`,children:`Scheduling`}),`
`,t.jsxs(n.p,{children:[`A sandbox scheduler places tasks on hosts by stack, snapshot locality (hosts that already have the snapshot cached) and capacity, similar to a cluster scheduler (see `,t.jsx(n.a,{href:`#/architecture-ops/containers-kubernetes`,children:`Containers and Kubernetes`}),`). Idle sandboxes waiting on a slow model call or a human can be `,t.jsx(n.strong,{children:`paused and snapshotted`}),` to free memory, then resumed later, possibly on another host.`]}),`
`,t.jsx(n.h2,{id:`step-8-long-running-durable-tasks`,children:`Step 8: Long-running, durable tasks`}),`
`,t.jsxs(n.p,{children:[`A 45-minute task will see deploys, host failures and model API errors. Run the agent loop on a `,t.jsx(n.strong,{children:`durable execution`}),` engine (for example Temporal, or a workflow table with leases), as described in `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Each step (model call, tool call) is an `,t.jsx(n.strong,{children:`activity`}),` whose result is recorded in the event history.`]}),`
`,t.jsx(n.li,{children:`On worker crash, another worker replays history and continues from the last completed step without repeating LLM calls.`}),`
`,t.jsx(n.li,{children:`The sandbox is separate from the worker: if the worker dies, the sandbox lives on; if the sandbox host dies, the task restores from the latest snapshot plus the recorded edits (the diff is checkpointed to object storage after each edit).`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Waiting for humans`}),` (a question to the user, a PR review) is a durable timer or signal, costing nothing while idle.`]}),`
`,t.jsxs(n.li,{children:[`Model API calls use retries with backoff and fallbacks via the `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-pr-creation-and-human-review`,children:`Step 9: PR creation and human review`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The orchestrator commits on a branch named for the task, pushes with its scoped token, and opens a `,t.jsx(n.strong,{children:`draft PR`}),` with: the original task, a summary of changes, the agent's reasoning at a high level, test commands run and results, and known limitations.`]}),`
`,t.jsxs(n.li,{children:[`The PR triggers the repo's `,t.jsx(n.strong,{children:`normal CI`}),` and required checks; branch protection means the agent cannot merge, and its PRs require human approval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Review comments resume the task`}),`: a webhook signals the durable workflow, which restores the sandbox and continues with the comments as new instructions, pushing follow-up commits.`]}),`
`,t.jsx(n.li,{children:`The agent never approves its own PRs; workflows triggered by agent pushes may require a human to approve CI runs in sensitive repos.`}),`
`,t.jsx(n.li,{children:`Attribution: commits are authored by the agent identity and co-authored with the requesting user, so audit trails stay clear.`}),`
`]}),`
`,t.jsx(n.h2,{id:`key-flow-issue-to-pr`,children:`Key flow: issue to PR`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Issue assigned to agent until draft PR and review round
sequenceDiagram
  autonumber
  participant U as Developer
  participant H as Code host
  participant O as Orchestrator workflow
  participant S as Sandbox
  participant L as LLM gateway
  participant C as CI
  U->>H: assign issue to agent
  H->>O: webhook, create task
  O->>S: restore snapshot, fetch base SHA
  loop until tests pass or budget
    O->>L: next step with context
    L-->>O: tool call
    O->>S: run tool
    S-->>O: output
  end
  O->>H: push branch, open draft PR
  H->>C: run required checks
  C-->>H: checks green
  U->>H: review comment
  H->>O: webhook, resume task
  O->>S: restore and apply feedback
  O->>H: push follow-up commit
`})}),`
`,t.jsx(l,{title:`Fixing a bug: from issue to reviewed PR`,height:420,nodes:[{id:`dev`,label:`Developer`,sub:`assigns issue`,x:7,y:20,kind:`user`},{id:`host`,label:`Code host`,sub:`issues, PRs, CI`,x:7,y:80,kind:`external`},{id:`orch`,label:`Orchestrator`,sub:`durable workflow`,x:35,y:50,kind:`service`},{id:`idx`,label:`Code index`,sub:`trigram, symbols, vectors`,x:35,y:12,kind:`db`},{id:`llm`,label:`LLM gateway`,sub:`cached prefix`,x:65,y:12,kind:`lb`},{id:`sbx`,label:`Sandbox`,sub:`microVM from snapshot`,x:65,y:80,kind:`worker`},{id:`obj`,label:`Object store`,sub:`diffs, logs`,x:92,y:50,kind:`db`}],steps:[{from:`dev`,to:`host`,label:`assign issue 4821 to agent`,detail:`The issue says partial refunds return 500. Assigning it fires a webhook to the agent platform.`},{from:`host`,to:`orch`,label:`webhook: create task`,detail:`The orchestrator starts a durable workflow, checks org budgets and repo policy, and mints a short-lived token scoped to this repo. The token stays outside the sandbox.`},{from:`orch`,to:`sbx`,label:`restore snapshot, fetch SHA`,tone:`ok`,detail:`A microVM restores from last night’s snapshot with dependencies installed, then fetches the few commits since. Ready in seconds instead of a ten-minute install.`},{from:`orch`,to:`idx`,label:`search: refund partial amount`,detail:`Symbol search finds RefundService.partialRefund and its callers. Lexical search finds the 500 error string in a handler.`},{from:`orch`,to:`llm`,label:`plan + first edit`,detail:`The model reads the files, writes a failing test reproducing the bug, and proposes a patch. The stable prefix with repo map is served from the prompt cache.`},{from:`orch`,to:`sbx`,label:`run targeted tests`,tone:`warn`,detail:`The new test fails as expected, then after the patch an unrelated test fails because of a rounding change. The truncated output goes back to the model.`},{from:`sbx`,to:`obj`,label:`checkpoint diff + logs`,detail:`After each edit the diff and logs are stored, so a host failure can resume from here without redoing work.`},{from:`orch`,to:`sbx`,label:`fix rounding, run suite`,tone:`ok`,detail:`The second patch keeps the original rounding. Lint, type check and the affected test suites pass.`},{from:`orch`,to:`host`,label:`push branch, open draft PR`,tone:`ok`,detail:`The PR describes the root cause, the new test and the commands run. CI runs required checks and a human reviewer is requested. The agent cannot merge.`}]}),`
`,t.jsx(n.h2,{id:`high-level-architecture`,children:`High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Control plane, agent runtime, sandbox fleet and indexing
flowchart TB
  subgraph Entry
    HOST["Code host webhooks"]
    API["Task API and UI"]
  end
  subgraph Control["Control plane"]
    ORCH["Orchestrator · durable workflows"]
    POL["Policy and budgets"]
    TOK["Token broker · scoped creds"]
  end
  subgraph Models
    LGW["LLM gateway"]
    PROV["Model providers or GPU pools"]
  end
  subgraph Fleet["Sandbox fleet"]
    SCHED["Sandbox scheduler"]
    POOL["Warm pools"]
    VMS["MicroVM hosts"]
    EGR["Egress proxy · allowlist"]
  end
  subgraph Data
    IDX[("Code indexes")]
    SNAP[("Env snapshots")]
    HIST[("Task history and logs")]
  end
  HOST --> ORCH
  API --> ORCH
  ORCH --> POL
  ORCH --> TOK
  ORCH --> LGW --> PROV
  ORCH --> SCHED --> VMS
  POOL --> VMS
  VMS --> EGR
  VMS --> SNAP
  ORCH --> IDX
  ORCH --> HIST
  TOK --> HOST
`})}),`
`,t.jsx(n.h2,{id:`cost-control`,children:`Cost control`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching`}),`: keep the prefix stable (tools, instructions, repo map); append rather than rewrite history. With 1.5T input tokens per day, cache hit rate is the largest cost lever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context discipline`}),`: truncate tool outputs, compact history, read file ranges rather than whole files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model routing`}),`: a strong model for planning and hard edits, cheaper models for summarising logs, searching or writing PR descriptions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budgets`}),`: per task (tokens, steps, minutes), per user and per org per day, enforced in the orchestrator, with the agent told how much budget remains.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Early stopping`}),`: detect loops (same failing test, same edit reverted) and stop or ask for help.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandbox efficiency`}),`: snapshots instead of reinstalling, pause idle sandboxes, right-size CPU, spot or preemptible capacity for snapshot builds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Report cost per merged PR`}),`, not per task: a cheap task that produces an unmergeable PR is waste.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`evals-on-real-tasks`,children:`Evals on real tasks`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Public benchmarks`}),`: SWE-bench (real GitHub issues from Python repos, graded by running the repo's tests) and its human-validated subset SWE-bench Verified are the best-known; Terminal-Bench and others cover shell tasks. Useful for comparing models, but contamination and narrow language coverage limit them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Internal benchmark`}),`: mine your own history: closed issues with a linked PR that added tests. Reset the repo to the parent commit, give the issue text, and grade by the PR's tests (fail before, pass after) plus the existing suite.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grading`}),`: hidden tests are the main signal; add LLM or human rubric review for code quality, scope creep and unnecessary changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online metrics`}),`: PR merge rate, time to merge, number of review rounds, revert rate after merge, CI pass rate, cost per merged PR, by repo and language.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regression gate`}),`: every change to prompts, tools, models or the loop runs the internal suite before rollout, with canaries as in `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`. More in `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`security-and-prompt-injection`,children:`Security and prompt injection`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Issues, code comments, READMEs, dependency files and web pages can all contain instructions aimed at the agent. Treat them as data.`}),`
`,t.jsxs(n.li,{children:[`The real defence is `,t.jsx(n.strong,{children:`capability limits`}),`: no secrets in the sandbox by default, egress allowlist, scoped tokens held outside, no merge rights, human review.`]}),`
`,t.jsx(n.li,{children:`Scan diffs for secrets and suspicious changes (CI config edits, new network calls, changes to auth code) and flag them in the PR.`}),`
`,t.jsxs(n.li,{children:[`Detailed treatment in `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),` and `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sandbox host dies`}),t.jsx(n.td,{children:`Task interrupted`}),t.jsx(n.td,{children:`Durable workflow, diff checkpoints, restore on another host`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Environment setup fails`}),t.jsx(n.td,{children:`Agent cannot run tests`}),t.jsx(n.td,{children:`Repo setup scripts, snapshot health checks, agent reports blocked instead of guessing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Agent loops on a failing test`}),t.jsx(n.td,{children:`Wasted budget`}),t.jsx(n.td,{children:`Loop detection, step and token budgets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flaky tests`}),t.jsx(n.td,{children:`Wrong conclusions`}),t.jsx(n.td,{children:`Re-run failures, quarantine known flakes, report in PR`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt injection from an issue`}),t.jsx(n.td,{children:`Exfiltration attempt`}),t.jsx(n.td,{children:`Egress allowlist, no secrets, credentials outside sandbox`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model provider outage`}),t.jsx(n.td,{children:`Tasks stall`}),t.jsx(n.td,{children:`Gateway fallback, durable pause and resume`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Huge monorepo`}),t.jsx(n.td,{children:`Slow clone, context overload`}),t.jsx(n.td,{children:`Sparse checkout, partial clone, snapshots, symbol-graph retrieval`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Overreaching changes`}),t.jsx(n.td,{children:`Hard-to-review PRs`}),t.jsx(n.td,{children:`Instruction to minimise diff, diff size limits, review checklist`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Isolation`}),t.jsx(n.td,{children:`MicroVMs or gVisor`}),t.jsx(n.td,{children:`Plain containers share the host kernel with untrusted code`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Startup`}),t.jsx(n.td,{children:`Snapshots and warm pools`}),t.jsx(n.td,{children:`Fresh clone and install per task takes minutes and costs compute`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retrieval`}),t.jsx(n.td,{children:`Agentic tools over multiple indexes`}),t.jsx(n.td,{children:`Pre-stuffing context wastes tokens and misses things`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Edits`}),t.jsx(n.td,{children:`Search-replace or diff blocks`}),t.jsx(n.td,{children:`Whole-file rewrites are slow, costly and error-prone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Execution`}),t.jsx(n.td,{children:`Durable workflow`}),t.jsx(n.td,{children:`In-memory loop loses 40 minutes of work on any crash`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Credentials`}),t.jsx(n.td,{children:`Held by orchestrator`}),t.jsx(n.td,{children:`Tokens in the sandbox can be exfiltrated`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output`}),t.jsx(n.td,{children:`Draft PR with human review`}),t.jsx(n.td,{children:`Auto-merge is unsafe for most codebases`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Strong isolation lets untrusted code and model-chosen commands run safely`,`Snapshots make sandboxes ready in seconds even for heavy repos`,`Durable execution survives crashes and waits cheaply for humans`,`Tests in the loop ground the agent in reality rather than plausible code`,`Fits existing workflows: PRs, CI, branch protection and code review`],cons:[`Large fleet of sandboxes and snapshots is expensive to operate`,`Token costs are high and vary widely by task`,`Quality depends on repos having good tests and reproducible setup`,`Review burden shifts to humans; low-quality PRs cost reviewer time`,`Prompt injection can only be contained, not fully prevented`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub Copilot coding agent`}),` can be assigned an issue, works in an environment powered by GitHub Actions, and opens a draft PR that humans review.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAI Codex`}),` in the cloud runs each task in its own sandboxed environment preloaded with the repository, and returns diffs or PRs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Devin`}),` from Cognition popularised the fully autonomous cloud software engineer with its own shell, editor and browser.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Firecracker`}),` was open-sourced by AWS and is used for Lambda and Fargate; several sandbox services for AI agents, such as E2B, build on microVMs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SWE-bench`}),`, from Princeton researchers, became the standard benchmark for coding agents; SWE-bench Verified is a human-validated subset of 500 tasks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sourcegraph`}),` and `,t.jsx(n.strong,{children:`GitHub code search`}),` show how trigram indexes and precise symbol data scale code search to very large codebases.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel agents`}),`: developers launch several cloud tasks at once, or several attempts at the same task, and pick the best PR.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repo-level agent instructions`}),` files (for example AGENTS.md) give agents setup commands, conventions and test instructions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP servers`}),` give coding agents access to issue trackers, docs and observability data in a standard way.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents in code review`}),`: AI reviewers comment on human and agent PRs, and agents respond to review comments automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandbox platforms as a product`}),`: managed microVM sandboxes with snapshot and fork for agents are a growing category.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`contractor working in a locked workshop`}),`. You hand them a work order (issue). They get a workshop already stocked with your blueprints and tools (snapshot), look things up in the building's index (code search), build and test their part on the bench (sandbox), and keep a logbook of every step so a replacement could pick up mid-job (durable history). They cannot leave with the keys or walk into other rooms (egress and credentials), and nothing is installed in the building until your foreman inspects it (PR review).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How does the agent find relevant code in a very large repository?`,children:t.jsxs(n.p,{children:[`It combines retrieval methods exposed as tools: `,t.jsx(n.strong,{children:`lexical and regex search`}),` over a trigram index for exact identifiers and error strings; a `,t.jsx(n.strong,{children:`symbol graph`}),` from tree-sitter or language-server indexes for definitions, references and callers; `,t.jsx(n.strong,{children:`embeddings`}),` over function-level chunks for vague intent; and a `,t.jsx(n.strong,{children:`repo map`}),` summarising files and key symbols for orientation. The model iteratively searches and reads, rather than receiving everything up front. Indexes update incrementally per commit and are versioned by SHA. Inside the sandbox, plain grep and file reads are always available and always fresh.`]})}),`
`,t.jsx(c,{q:`How would you run tens of thousands of untrusted sandboxes safely?`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`microVMs`}),` (Firecracker, Kata) or `,t.jsx(n.strong,{children:`gVisor`}),` rather than plain containers, because untrusted code should not share a host kernel. Default-deny egress with an allowlisting proxy, no long-lived credentials inside, CPU, memory, disk and time limits, and full command and network logging. A scheduler places sandboxes on a host fleet using snapshot locality; warm pools absorb bursts. Copy-on-write disks share base layers. Pause and snapshot idle sandboxes. Treat every host as disposable.`]})}),`
`,t.jsx(c,{q:`How do you make sandbox startup fast for a repo whose setup takes ten minutes?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Pre-build environment snapshots`}),`: on default-branch pushes or nightly, boot a sandbox, check out, run the setup script, and snapshot disk and optionally memory, keyed by repo and the hash of setup script and lockfiles. At task start, restore the snapshot, fetch the delta to the base SHA, and rerun setup only if lockfiles changed. Keep base images and hot snapshots cached on hosts and keep warm pools. MicroVM snapshot restore is fast enough that the agent starts in seconds.`]})}),`
`,t.jsx(c,{q:`How do you make a 45-minute agent task survive failures?`,children:t.jsxs(n.p,{children:[`Run the loop as a `,t.jsx(n.strong,{children:`durable workflow`}),` where each model call and tool call is a recorded activity. A crashed worker is replaced and replays history without repeating completed LLM calls. Keep the sandbox separate from the worker and checkpoint the diff after every edit to object storage, so a lost sandbox can be rebuilt from snapshot plus diff. Human waits (questions, PR reviews) are durable signals that cost nothing while idle. Model errors go through a gateway with retries and fallbacks.`]})}),`
`,t.jsx(c,{q:`How do you prevent the agent from leaking secrets or pushing malicious code?`,children:t.jsxs(n.p,{children:[`Assume prompt injection will happen and limit `,t.jsx(n.strong,{children:`capabilities`}),`: no secrets in the sandbox unless the org opts in per repo, egress allowlist, credentials held by the orchestrator as short-lived repo-scoped tokens, no ability to merge, branch protection with required human review and CI. Scan diffs for secrets and risky changes such as CI config or auth code and highlight them for reviewers. Log all commands and network destinations for audit.`]})}),`
`,t.jsx(c,{q:`How do you control the cost of a coding agent?`,children:t.jsxs(n.p,{children:[`Most cost is re-sent context, so maximise `,t.jsx(n.strong,{children:`prompt cache hits`}),` with a stable prefix and append-only history, truncate tool outputs and compact old context. Route cheap sub-tasks to small models. Enforce per-task, per-user and per-org budgets for tokens, steps and minutes, and detect loops. On the compute side, snapshots, pausing idle sandboxes and right-sizing. Measure `,t.jsx(n.strong,{children:`cost per merged PR`}),`, since unmerged PRs are pure waste.`]})}),`
`,t.jsx(c,{q:`How would you evaluate a coding agent before shipping a new model or prompt?`,children:t.jsxs(n.p,{children:[`Run a benchmark of `,t.jsx(n.strong,{children:`real tasks with executable grading`}),`. Public sets such as SWE-bench Verified compare models; an internal set mined from your own merged PRs that added tests is more representative: reset to the parent commit, give the issue text, and pass if the PR's tests now pass and existing tests still pass. Add rubric review for code quality and scope. Gate rollouts on this suite, then canary and watch merge rate, review rounds, revert rate and cost per merged PR.`]})}),`
`,t.jsx(c,{q:`Why do edit formats matter, and which would you use?`,children:t.jsxs(n.p,{children:[`Rewriting whole files wastes output tokens, is slow and often silently drops code. `,t.jsx(n.strong,{children:`Search-and-replace blocks`}),` or `,t.jsx(n.strong,{children:`unified diffs`}),` are compact and reviewable. The tool must validate that the search text matches exactly once and return precise errors so the model can retry. After edits, run formatters, linters and type checks to catch syntax mistakes immediately.`]})}),`
`,t.jsx(c,{q:`How does human review fit into the loop?`,children:t.jsxs(n.p,{children:[`The agent opens a `,t.jsx(n.strong,{children:`draft PR`}),` with a summary, root cause, tests added and commands run, and the repo's CI and branch protection apply as for any contributor. Reviewers comment; a webhook resumes the durable task, which restores the sandbox and addresses comments with follow-up commits. The agent cannot approve or merge. Good PR descriptions and small diffs are critical, because the scarce resource becomes reviewer attention.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`An AI coding agent is an `,t.jsx(n.strong,{children:`edit-run-test loop`}),` wrapped in infrastructure. Retrieve context with search, a symbol graph and embeddings as tools; run every step in `,t.jsx(n.strong,{children:`strongly isolated sandboxes`}),` restored from `,t.jsx(n.strong,{children:`snapshots`}),` in seconds; make tasks `,t.jsx(n.strong,{children:`durable`}),` with recorded steps and diff checkpoints; keep credentials outside and egress locked down; deliver a `,t.jsx(n.strong,{children:`draft PR`}),` through normal CI and human review; control cost through prompt caching, budgets and routing; and judge quality with `,t.jsx(n.strong,{children:`executable evals on real tasks`}),` and cost per merged PR.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};