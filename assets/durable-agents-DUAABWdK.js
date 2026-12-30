import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Resilient Agents: Durable Execution`,summary:`Why agents fail in production, checkpointing, durable execution engines such as Temporal and LangGraph checkpointers, idempotent tools, retries and model fallback, async agents on queues, human-in-the-loop interrupts and horizontal scaling.`,level:`Advanced`,tags:[`durable execution`,`checkpointing`,`Temporal`,`LangGraph`,`idempotency`,`retries`,`model fallback`,`human-in-the-loop`,`long-running agents`,`queues`,`workers`,`resilience`],order:6};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An agent run is a `,t.jsx(n.strong,{children:`long, expensive, non-deterministic workflow`}),` with side effects. In production it will hit timeouts, rate limits, process crashes and deploys halfway through. `,t.jsx(n.strong,{children:`Durable execution`}),` makes the run survive all of that: every step's result is `,t.jsx(n.strong,{children:`checkpointed`}),`, so after a crash a new worker `,t.jsx(n.strong,{children:`resumes from the last completed step`}),` instead of starting over or repeating side effects. Combine checkpoints with `,t.jsx(n.strong,{children:`idempotent tools`}),`, `,t.jsx(n.strong,{children:`retries with backoff at one layer`}),`, `,t.jsx(n.strong,{children:`model fallback`}),`, `,t.jsx(n.strong,{children:`queues and stateless workers`}),` for scale, and `,t.jsx(n.strong,{children:`interrupts`}),` that pause for human approval for hours and resume exactly where they stopped.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution`}),`: a programming model where a function's progress is persisted step by step, so it can survive crashes, restarts and long waits and continue as if nothing happened. Temporal, Restate, AWS Step Functions, Azure Durable Functions and DBOS are examples of engines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpoint`}),`: a persisted snapshot of agent state (messages, tool results, plan, counters) after a step completes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Activity / step`}),`: a unit of work with side effects (a model call, a tool call). Its result is recorded so it is never executed again on replay once it has succeeded.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workflow`}),`: the orchestration logic that decides which steps to run. In engines like Temporal it must be `,t.jsx(n.strong,{children:`deterministic`}),` so it can be replayed from history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent operation`}),`: one that produces the same effect whether it runs once or several times, usually by using an `,t.jsx(n.strong,{children:`idempotency key`}),` (see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interrupt`}),`: a deliberate pause in a run, persisted, waiting for an external signal such as a human approval.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.p,{children:[`A chat completion takes seconds. An agent run can take `,t.jsx(n.strong,{children:`minutes to hours`}),`, make `,t.jsx(n.strong,{children:`dozens of model calls`}),` and `,t.jsx(n.strong,{children:`touch real systems`}),`: send emails, open pull requests, issue refunds. That changes the failure math:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long runs meet failures`}),`: the longer a run, the more likely it overlaps a deploy, a node eviction or a provider incident.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Restarts are expensive`}),`: rerunning 40 model calls costs real money and time, and may produce a different answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Restarts are dangerous`}),`: rerunning means repeating side effects. Two refunds, two emails, two tickets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Humans are slow`}),`: an approval can take a day. You cannot hold a process, a socket or a GPU slot open that long.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale needs statelessness`}),`: to run thousands of concurrent agents you want any worker to pick up any run, which requires state outside the process.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-agents-fail-in-production`,children:`Why agents fail in production`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Typical cause`}),t.jsx(n.th,{children:`What naive code does`}),t.jsx(n.th,{children:`Durable answer`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model call timeout`}),t.jsx(n.td,{children:`Long generation, provider overload`}),t.jsx(n.td,{children:`Whole run errors`}),t.jsx(n.td,{children:`Retry step with backoff, fallback model`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rate limit (HTTP 429)`}),t.jsx(n.td,{children:`Tokens per minute or requests per minute exceeded`}),t.jsx(n.td,{children:`Crash or tight retry loop`}),t.jsx(n.td,{children:`Respect retry-after, queue, gateway quotas`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Provider 5xx or outage`}),t.jsx(n.td,{children:`Incident at model vendor`}),t.jsx(n.td,{children:`Run fails`}),t.jsx(n.td,{children:`Failover to another provider or region`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Worker crash or OOM`}),t.jsx(n.td,{children:`Large context, bug, node eviction`}),t.jsx(n.td,{children:`All progress lost`}),t.jsx(n.td,{children:`Resume from last checkpoint on another worker`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deploy mid-run`}),t.jsx(n.td,{children:`Rolling update kills pods`}),t.jsx(n.td,{children:`Run killed`}),t.jsx(n.td,{children:`Graceful drain, resume after restart`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Partial side effect`}),t.jsx(n.td,{children:`Crash after tool call, before recording result`}),t.jsx(n.td,{children:`Repeat on restart, duplicate effect`}),t.jsx(n.td,{children:`Idempotency keys, record-then-ack`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool flakiness`}),t.jsx(n.td,{children:`Downstream API errors`}),t.jsx(n.td,{children:`Agent improvises or loops`}),t.jsx(n.td,{children:`Typed errors, retry policy per tool, circuit breaker`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bad model output`}),t.jsx(n.td,{children:`Invalid JSON, wrong tool args`}),t.jsx(n.td,{children:`Exception`}),t.jsx(n.td,{children:`Validate, repair prompt, bounded re-ask`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Human delay`}),t.jsx(n.td,{children:`Approval needed`}),t.jsx(n.td,{children:`Process blocks for hours`}),t.jsx(n.td,{children:`Interrupt, persist, resume on signal`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runaway loop`}),t.jsx(n.td,{children:`Model never decides it is done`}),t.jsx(n.td,{children:`Unbounded cost`}),t.jsx(n.td,{children:`Step, token and time budgets`})]})]})]}),`
`,t.jsx(o,{items:[{value:`0.99^50`,label:`about 60%: chance that 50 steps all succeed if each succeeds 99% of the time without retries`},{value:`429`,label:`the rate-limit status code you will see most, often with a retry-after header`},{value:`ms vs s`,label:`a checkpoint write takes milliseconds, a model call takes seconds, so saving after every step is cheap`},{value:`hours to days`,label:`how long a human approval interrupt may need to wait without holding resources`},{value:`1 layer`,label:`where retries should live for a given call, to avoid multiplied retry storms`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`checkpointing-state`,children:`Checkpointing state`}),`
`,t.jsx(n.p,{children:`The simplest durable agent persists its state after every step. The state is the source of truth; the process is disposable.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Queued
  Queued --> Running: worker leases run
  Running --> Running: step done, checkpoint saved
  Running --> WaitingTool: async tool started
  WaitingTool --> Running: callback received
  Running --> Interrupted: needs approval
  Interrupted --> Running: human approves
  Interrupted --> Cancelled: human rejects
  Running --> Retrying: transient error
  Retrying --> Running: backoff elapsed
  Running --> Queued: worker lost, lease expired
  Running --> Completed: final answer
  Running --> Failed: retries exhausted or budget hit
  Completed --> [*]
  Failed --> [*]
  Cancelled --> [*]
`})}),`
`,t.jsx(n.p,{children:`What a checkpoint contains:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run identity`}),`: run ID, tenant, user, agent version, prompt version, model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conversation state`}),`: messages so far, or a compacted summary plus recent turns (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pending work`}),`: which tool calls were requested, which completed, with their results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Counters and budgets`}),`: tokens used, tool calls made, deadline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version`}),`: a monotonically increasing step number for optimistic concurrency, so two workers cannot both advance the same run.`]}),`
`]}),`
`,t.jsx(n.p,{children:`A minimal checkpoint loop:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`async def run_agent(run_id: str):
    state = await store.load(run_id)                  # latest checkpoint
    while not state.done:
        step = state.step + 1
        if state.pending_tool_calls:
            call = state.pending_tool_calls[0]
            result = await execute_tool(call, idempotency_key=f"{run_id}:{step}:{call.id}")
            state = state.with_tool_result(call.id, result)
        else:
            reply = await llm_with_retry(state.messages, budget=state.budget)
            state = state.with_model_reply(reply)     # may add pending tool calls or finish
        state.step = step
        # Conditional write: fails if another worker already wrote this step
        await store.save(run_id, state, expected_step=step - 1)
`})}),`
`,t.jsxs(n.p,{children:[`The important property: after a crash, `,t.jsx(n.code,{children:`store.load`}),` returns the last saved state, and the loop continues from there. Model calls that already completed are not repeated, because their outputs are in the state.`]}),`
`,t.jsx(n.h3,{id:`the-side-effect-gap`,children:`The side-effect gap`}),`
`,t.jsxs(n.p,{children:[`There is always a window between "tool executed" and "result checkpointed". If the worker dies inside that window, the resumed run does not know whether the side effect happened. You cannot close this gap with checkpointing alone. You close it with `,t.jsx(n.strong,{children:`idempotency`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Derive a `,t.jsx(n.strong,{children:`deterministic idempotency key`}),` from run ID, step number and tool call ID.`]}),`
`,t.jsxs(n.li,{children:[`Pass it to the downstream API (payment providers such as Stripe accept an `,t.jsx(n.code,{children:`Idempotency-Key`}),` header) or store it in your own dedupe table with a unique constraint.`]}),`
`,t.jsx(n.li,{children:`On retry, the downstream system recognises the key and returns the original result instead of acting again.`}),`
`,t.jsxs(n.li,{children:[`For APIs that do not support keys, `,t.jsx(n.strong,{children:`check before acting`}),` (does a ticket with this external reference already exist?) or wrap them in your own service that does.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`export async function sendEmail(args: { to: string; subject: string; body: string }, ctx: { idempotencyKey: string }) {
  // Unique index on idempotency_key makes a second insert fail
  const existing = await db.query('SELECT message_id FROM sent_emails WHERE idempotency_key = $1', [ctx.idempotencyKey]);
  if (existing.rows.length) return { status: 'already_sent', messageId: existing.rows[0].message_id };

  const messageId = await mailer.send(args);       // the real side effect
  await db.query(
    'INSERT INTO sent_emails (idempotency_key, message_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [ctx.idempotencyKey, messageId],
  );
  return { status: 'sent', messageId };
}
`})}),`
`,t.jsxs(n.p,{children:[`This version still has a small gap between `,t.jsx(n.code,{children:`mailer.send`}),` and the insert. For high-stakes actions use the `,t.jsx(n.strong,{children:`outbox pattern`}),`: write the intent with the key in the same transaction as your state, then a relay performs the action with the key, so the provider deduplicates.`]}),`
`,t.jsx(n.h3,{id:`durable-execution-engines`,children:`Durable execution engines`}),`
`,t.jsxs(n.p,{children:[`Instead of hand-rolling checkpoints, a durable execution engine records an `,t.jsx(n.strong,{children:`event history`}),` for each workflow. Every activity (model call, tool call) result is appended to the history. If a worker dies, another worker `,t.jsx(n.strong,{children:`replays`}),` the workflow code from the start, but completed activities return their recorded results instantly instead of running again. The workflow ends up in exactly the same state and continues.`]}),`
`,t.jsx(n.p,{children:`A Temporal-style agent workflow in Python:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from datetime import timedelta
from temporalio import workflow
from temporalio.common import RetryPolicy

with workflow.unsafe.imports_passed_through():
    from activities import call_llm, run_tool

LLM_RETRY = RetryPolicy(
    initial_interval=timedelta(seconds=2),
    backoff_coefficient=2.0,
    maximum_interval=timedelta(seconds=60),
    maximum_attempts=6,
    non_retryable_error_types=["InvalidRequest", "ContentPolicy"],
)

@workflow.defn
class AgentWorkflow:
    def __init__(self) -> None:
        self.approved: bool | None = None

    @workflow.signal
    def approve(self, decision: bool) -> None:
        self.approved = decision

    @workflow.run
    async def run(self, task: str) -> str:
        messages = [{"role": "user", "content": task}]
        for step in range(30):                                  # hard step budget
            reply = await workflow.execute_activity(
                call_llm, messages,
                start_to_close_timeout=timedelta(minutes=3),
                retry_policy=LLM_RETRY,
            )
            messages.append(reply.message)
            if reply.final:
                return reply.text
            for call in reply.tool_calls:
                if call.risky:                                  # human-in-the-loop
                    self.approved = None
                    await workflow.wait_condition(lambda: self.approved is not None)
                    if not self.approved:
                        messages.append(tool_msg(call.id, "rejected by reviewer"))
                        continue
                result = await workflow.execute_activity(
                    run_tool, call,
                    start_to_close_timeout=timedelta(minutes=5),
                    retry_policy=RetryPolicy(maximum_attempts=3),
                )
                messages.append(tool_msg(call.id, result))
        return "Stopped: step budget reached"
`})}),`
`,t.jsx(n.p,{children:`Key rules of this model:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workflow code must be deterministic`}),`: no direct network calls, random numbers or wall-clock reads. All of that goes into activities, whose results are recorded. LLM calls are activities precisely because they are non-deterministic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Activities must be idempotent or safe to retry`}),`, because an activity can run more than once if a worker dies after executing but before reporting completion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Waiting is free`}),`: `,t.jsx(n.code,{children:`wait_condition`}),` on a signal can last days without holding a worker thread. The workflow is evicted from memory and rebuilt from history when the signal arrives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeouts are first-class`}),`: start-to-close for each attempt, schedule-to-close for the total, heartbeats for long activities.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioning`}),`: changing workflow code while runs are in flight needs the engine's versioning or patching features, otherwise replay breaks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`History size`}),`: long agent runs with big payloads bloat history. Store large blobs (documents, long tool outputs) in object storage and keep references in the history, and use continue-as-new for very long runs.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`graph-checkpointers-langgraph-style`,children:`Graph checkpointers (LangGraph-style)`}),`
`,t.jsxs(n.p,{children:[`Agent frameworks offer a lighter form of durability. LangGraph models an agent as a graph of nodes and saves a checkpoint of the graph state after each super-step, keyed by a `,t.jsx(n.strong,{children:`thread ID`}),`, to a checkpointer backend such as Postgres, SQLite or Redis. That enables:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resume after failure`}),`: invoke the graph again with the same thread ID and it continues from the latest checkpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interrupts`}),`: a node can call `,t.jsx(n.code,{children:`interrupt()`}),` to pause for human input; the run resumes when you invoke it with a resume command.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time travel`}),`: load an earlier checkpoint, edit state and fork a new branch, which helps debugging.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from langgraph.checkpoint.postgres import PostgresSaver
from langgraph.types import interrupt, Command

def approve_refund(state):
    decision = interrupt({"question": "Approve refund?", "amount": state["amount"]})
    return {"approved": decision == "yes"}

with PostgresSaver.from_conn_string(DB_URL) as saver:
    graph = builder.compile(checkpointer=saver)
    config = {"configurable": {"thread_id": "ticket-48213"}}
    graph.invoke({"ticket": "..."}, config)               # runs until interrupt, checkpoint saved
    # hours later, possibly on a different machine
    graph.invoke(Command(resume="yes"), config)           # continues after the interrupt
`})}),`
`,t.jsxs(n.p,{children:[`A checkpointer gives you `,t.jsx(n.strong,{children:`state persistence`}),`, but not a scheduler, timers, retry orchestration or worker leasing. Many teams run a graph framework `,t.jsx(n.strong,{children:`inside`}),` a durable engine or a queue-based worker system to get both.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`You get`}),t.jsx(n.th,{children:`You still build`}),t.jsx(n.th,{children:`Good fit`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hand-rolled checkpoints in a DB`}),t.jsx(n.td,{children:`Full control, simple`}),t.jsx(n.td,{children:`Leasing, retries, timers, recovery sweeper`}),t.jsx(n.td,{children:`Small teams, simple agents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Graph checkpointer`}),t.jsx(n.td,{children:`Resume, interrupts, time travel`}),t.jsx(n.td,{children:`Workers, queues, retries, timeouts`}),t.jsx(n.td,{children:`Framework-based agents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Durable execution engine`}),t.jsx(n.td,{children:`Replay, retries, timers, signals, visibility`}),t.jsx(n.td,{children:`Idempotent activities, versioning discipline`}),t.jsx(n.td,{children:`Long, high-value, side-effecting runs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Managed workflow service`}),t.jsx(n.td,{children:`Same, operated for you`}),t.jsx(n.td,{children:`Fit its state and payload limits`}),t.jsx(n.td,{children:`Cloud-native teams`})]})]})]}),`
`,t.jsx(n.h3,{id:`retries-with-backoff`,children:`Retries with backoff`}),`
`,t.jsx(n.p,{children:`Model APIs fail in characteristic ways. Classify errors before retrying:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retryable`}),`: timeouts, connection resets, 429 rate limits, 500, 502, 503, 529-style overload codes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Not retryable`}),`: 400 invalid request, 401 or 403 auth, content policy refusals, context length exceeded (needs a different request, not the same one again).`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Respect `,t.jsx(n.code,{children:`retry-after`})]}),` headers on 429 and 503.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exponential backoff with full jitter`}),`, capped, with a maximum attempt count and a total deadline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry at one layer`}),`: if the gateway retries, the agent should not also retry the same call five times. See `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`Resilience Patterns`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`func backoff(attempt int, base, max time.Duration) time.Duration {
	exp := base << attempt // base * 2^attempt
	if exp > max || exp <= 0 {
		exp = max
	}
	return time.Duration(rand.Int63n(int64(exp))) // full jitter
}
`})}),`
`,t.jsx(n.h3,{id:`model-fallback`,children:`Model fallback`}),`
`,t.jsx(n.p,{children:`When a model or provider is degraded, fall back instead of failing:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Same model, another region or provider`}),` that hosts it (several models are offered by more than one cloud).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Equivalent model from another vendor`}),`, with a prompt variant tested for it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smaller, cheaper model`}),` for degraded mode, possibly with reduced features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graceful failure`}),`: save the checkpoint, tell the user the run is paused, and resume later.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Fallbacks are not free: tool-calling formats, context limits and behaviour differ. Keep a `,t.jsx(n.strong,{children:`fallback chain per task`}),` that your evals have validated, and log which model served each step. This logic usually lives in the `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`.`]}),`
`,t.jsx(n.h3,{id:`long-running-and-async-agents-with-queues`,children:`Long-running and async agents with queues`}),`
`,t.jsx(n.p,{children:`For anything longer than a request timeout, decouple the API from the work:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The API `,t.jsx(n.strong,{children:`accepts`}),` the task, creates a run row, enqueues a message and returns `,t.jsx(n.code,{children:`202 Accepted`}),` with a run ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateless workers`}),` pull from the queue, `,t.jsx(n.strong,{children:`lease`}),` the run, execute steps and checkpoint.`]}),`
`,t.jsxs(n.li,{children:[`Progress streams to the client via SSE or WebSocket from a pub/sub channel, or the client polls `,t.jsx(n.code,{children:`GET /runs/:id`}),`. Completion can trigger a webhook.`]}),`
`,t.jsxs(n.li,{children:[`If a worker dies, its `,t.jsx(n.strong,{children:`lease expires`}),` and the message becomes visible again (visibility timeout), so another worker resumes from the checkpoint.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant API as Runs API
  participant Q as Queue
  participant W1 as Worker 1
  participant W2 as Worker 2
  participant S as State store
  C->>API: POST /runs task
  API->>S: insert run, status queued
  API->>Q: enqueue run_id
  API-->>C: 202 with run_id
  W1->>Q: receive, visibility 5 min
  W1->>S: load checkpoint step 0
  W1->>S: save step 1, 2, 3
  Note over W1: pod evicted during step 4
  Q-->>W2: message visible again
  W2->>S: load checkpoint step 3
  W2->>S: save step 4 with same idempotency key
  W2->>S: status completed
  W2->>Q: delete message
  C->>API: GET /runs/run_id
  API-->>C: completed with result
`})}),`
`,t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`heartbeats`}),` to extend leases for long steps, and a `,t.jsx(n.strong,{children:`fencing token`}),` (the checkpoint version) so a slow worker that wakes up after its lease expired cannot overwrite newer state. Queue mechanics are covered in `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`Message Queues`}),` and `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),`.`]}),`
`,t.jsx(n.h3,{id:`human-in-the-loop-interrupts-and-resume`,children:`Human-in-the-loop interrupts and resume`}),`
`,t.jsx(n.p,{children:`Durability turns approval from a blocking call into a state:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The agent proposes an action and the run moves to `,t.jsx(n.strong,{children:`Interrupted`}),`, saving the proposed tool call and its arguments.`]}),`
`,t.jsx(n.li,{children:`A notification goes to a reviewer with a link that shows exactly what will happen.`}),`
`,t.jsxs(n.li,{children:[`No worker is held. The run can wait for days, subject to an `,t.jsx(n.strong,{children:`expiry`}),` after which it is cancelled or escalated.`]}),`
`,t.jsxs(n.li,{children:[`The reviewer approves, edits the arguments, or rejects. The decision is recorded with identity and time in the `,t.jsx(n.strong,{children:`audit log`}),`.`]}),`
`,t.jsx(n.li,{children:`A signal (Temporal), a resume command (LangGraph) or a queue message wakes the run, which continues from the checkpoint.`}),`
`,t.jsx(n.li,{children:`Re-validate on resume: the world may have changed while waiting (the order was already refunded), so check preconditions again before acting.`}),`
`]}),`
`,t.jsx(l,{title:`Crash mid-run, resume, then human approval`,height:400,nodes:[{id:`client`,label:`Client app`,sub:`run status via SSE`,x:8,y:50,kind:`client`},{id:`api`,label:`Runs API`,sub:`returns 202`,x:28,y:18,kind:`service`},{id:`q`,label:`Run queue`,sub:`visibility timeout`,x:28,y:82,kind:`queue`},{id:`w1`,label:`Worker 1`,sub:`pod a`,x:56,y:18,kind:`worker`},{id:`w2`,label:`Worker 2`,sub:`pod b`,x:56,y:82,kind:`worker`},{id:`store`,label:`Checkpoint store`,sub:`Postgres, versioned`,x:82,y:50,kind:`db`},{id:`pay`,label:`Refund API`,sub:`idempotency keys`,x:94,y:14,kind:`external`},{id:`rev`,label:`Reviewer`,sub:`support lead`,x:94,y:86,kind:`user`}],steps:[{from:`client`,to:`api`,label:`POST /runs refund dispute`,detail:`The API creates a run row, enqueues its ID and returns 202 with the run ID immediately. No HTTP request stays open for the run.`},{from:`q`,to:`w1`,label:`lease run r-77, step 0`,detail:`Worker 1 receives the message with a 5 minute visibility timeout and heartbeats while it works.`},{from:`w1`,to:`store`,label:`checkpoint steps 1 to 3`,tone:`ok`,detail:`Each model reply and tool result is saved with a version number. The run has read the order, the payment and the policy.`},{from:`w1`,to:`w1`,label:`pod evicted during step 4`,tone:`bad`,detail:`A node drain kills Worker 1 mid model call. Heartbeats stop. Nothing after step 3 was saved.`},{from:`q`,to:`w2`,label:`message visible again`,detail:`The lease expires and Worker 2 picks up the same run. It loads checkpoint version 3 and redoes only step 4, the model call.`},{from:`w2`,to:`store`,label:`interrupt: approve 180 EUR refund`,tone:`warn`,detail:`Policy says refunds above 100 EUR need a human. The proposed tool call and arguments are saved and the run goes to Interrupted. Worker 2 moves on to other runs.`},{from:`rev`,to:`api`,label:`approve after 3 hours`,detail:`The reviewer sees the exact refund call. The decision is audited and a resume message is enqueued.`},{from:`w2`,to:`pay`,label:`refund, key r-77:5:call_2`,tone:`ok`,detail:`Preconditions are re-checked first. The idempotency key is derived from run, step and call, so even if this step is retried the customer is refunded once.`},{from:`w2`,to:`client`,label:`run completed`,tone:`ok`,detail:`The final message and a summary of actions are pushed to the client and stored with the run for audit and evals.`}]}),`
`,t.jsx(n.h3,{id:`scaling-workers-horizontally`,children:`Scaling workers horizontally`}),`
`,t.jsxs(n.p,{children:[`Once all state lives in the store and the queue, workers are `,t.jsx(n.strong,{children:`stateless and interchangeable`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale on queue depth and age`}),`, not CPU. Agent workers spend most time waiting on model APIs, so they are I/O bound. Async runtimes let one worker drive many runs concurrently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrency limits per worker`}),` keep memory bounded (long contexts are large) and match upstream rate limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate queues by priority and tenant`}),`: interactive runs on a fast lane, batch and background agents on a slow lane, per-tenant fairness so one customer's 10,000 runs do not starve others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The real bottleneck is usually upstream tokens per minute`}),`, not your workers. Adding workers beyond your provider quota only creates 429s. Coordinate concurrency with the gateway's quotas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graceful shutdown`}),`: on SIGTERM, stop leasing new runs, finish or checkpoint the current step, release leases (see `,t.jsx(n.a,{href:`#/delivery/graceful-shutdown`,children:`Graceful Shutdown`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandboxed tool execution`}),` (code runners, browsers) often scales separately as its own pool.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`full-architecture`,children:`Full architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Clients
    UI["Web and mobile"]
    WH["Webhook consumers"]
  end
  subgraph Control["Control plane"]
    API["Runs API"]
    HITL["Approval service"]
    SCH["Scheduler and timers"]
  end
  subgraph Exec["Execution plane"]
    Q[["Run queues by priority"]]
    W1["Agent worker"]
    W2["Agent worker"]
    W3["Agent worker"]
    SBX["Tool sandbox pool"]
  end
  subgraph State["State"]
    CP[("Checkpoint store")]
    OBJ[("Object storage for blobs")]
    IDEM[("Idempotency table")]
    AUD[("Audit log")]
  end
  subgraph Models["Model access"]
    GW["LLM gateway"]
    P1["Provider A"]
    P2["Provider B"]
  end
  TOOLS["Business APIs"]
  OBS["Tracing and metrics"]
  UI --> API
  API --> CP
  API --> Q
  Q --> W1
  Q --> W2
  Q --> W3
  W1 --> CP
  W2 --> CP
  W1 --> OBJ
  W2 --> GW
  W3 --> GW
  GW --> P1
  GW -.->|"failover"| P2
  W1 --> SBX
  W2 --> TOOLS
  TOOLS --> IDEM
  W3 --> HITL
  HITL --> UI
  HITL --> Q
  SCH --> Q
  W1 --> AUD
  API --> WH
  W1 -.-> OBS
  GW -.-> OBS
`})}),`
`,t.jsx(n.p,{children:`How the pieces divide responsibility:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Runs API`}),`: accepts tasks, authenticates, creates runs, exposes status and streams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queues`}),`: buffer and distribute work, provide redelivery on worker loss, and separate priorities.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workers`}),`: stateless executors of the agent loop. Any worker can resume any run.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkpoint store`}),`: source of truth for run state, with versioned conditional writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Object storage`}),`: large tool outputs and documents, referenced from checkpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency table and outbox`}),`: make side effects safe to retry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Approval service`}),`: interrupts, notifications, decisions, expiry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scheduler`}),`: timers, delayed retries, scheduled agents, and a sweeper that finds stuck runs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM gateway`}),`: quotas, retries, failover, caching and cost attribution for every model call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observability`}),`: one trace per run across workers and resumes (see `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Runs survive crashes, deploys and provider incidents without starting over`,`No repeated model spend for steps that already completed`,`Side effects happen once when combined with idempotency keys`,`Human approvals can wait for days without holding resources`,`Stateless workers scale horizontally and recover each other`,`Run history doubles as an audit trail and debugging tool`],cons:[`More infrastructure: queue, state store, engine, sweepers`,`Deterministic workflow rules and versioning add a learning curve`,`Checkpoint size and history growth need active management`,`Idempotency must be designed into every side-effecting tool`,`Resuming hours later can act on stale assumptions unless rechecked`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for runs longer than a request timeout, runs with real side effects, runs that wait on humans or external callbacks, and high-volume background agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` a full durable engine when runs are long, valuable and side-effecting (payments, provisioning, multi-step operations).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` a lighter checkpointer when you mainly need resume and interrupts in a framework-based agent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` for short, read-only chat turns where a retry from scratch is cheap and safe.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` over-engineering prototypes, but design tools to be idempotent from day one, because retrofitting is painful.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Make every side-effecting tool idempotent`}),`, with keys derived from run, step and call ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classify errors`}),` as retryable or not, and retry at exactly one layer with jittered backoff.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Put budgets in state`}),`: steps, tokens, dollars and deadlines survive restarts too.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep checkpoints small`}),`: references to blobs, compacted history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version agents and prompts`}),` and record the version on each run, so resumed runs use compatible code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Re-validate preconditions after any long wait`}),` or resume.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Run a sweeper`}),` that detects runs stuck in Running with expired leases or Interrupted past expiry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test failure on purpose`}),`: kill workers mid-step in staging, inject 429s and timeouts, and verify no duplicate side effects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drain gracefully on deploy`}),` and use rolling updates.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrying non-idempotent tools`}),`, causing duplicate emails, tickets or payments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Nondeterministic workflow code`}),` (calling the model or reading the clock directly in workflow logic), which breaks replay.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry storms`}),`: SDK, gateway, agent and engine all retrying, turning a provider blip into an outage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Holding HTTP connections open`}),` for long runs, so load balancer timeouts kill them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Giant checkpoints`}),` with full documents in every step, slowing saves and exceeding engine payload limits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No lease fencing`}),`, so two workers advance the same run in parallel.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring context length errors`}),` by retrying the identical request.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Temporal`}),` is widely used for durable workflows such as payments and provisioning, and its documentation and community describe patterns for running AI agents as workflows with LLM calls as activities.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LangGraph`}),` ships checkpointers for Postgres, SQLite and other stores, and its platform offering adds task queues and workers for long-running agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS Step Functions`}),` and `,t.jsx(n.strong,{children:`Azure Durable Functions`}),` provide managed durable orchestration that teams use to chain model and tool calls with retries and human approval steps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Restate`}),` and `,t.jsx(n.strong,{children:`DBOS`}),` offer durable execution with a lighter footprint, recording steps in a log or in Postgres.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents and background agents`}),` from several vendors run tasks asynchronously in cloud sandboxes and notify the user when a pull request is ready, which requires exactly this queue, worker and checkpoint architecture.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution vendors now target agents directly`}),`, with SDK integrations for popular agent frameworks so each model and tool call becomes a recorded step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Background agents`}),` that run for long periods and report back are becoming a standard product shape, pushing async APIs, webhooks and resumable streams into mainstream design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interrupt and resume primitives`}),` are built into agent frameworks rather than bolted on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resumable streaming`}),`: clients reconnect to an in-progress run and replay missed events from an offset, instead of losing output when a connection drops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provider-side background modes`}),` for long model calls, where you poll or receive a callback instead of holding a connection.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Plain agent loop`,tagline:`State in process memory`,points:[`Simplest to write`,`Crash loses all progress`,`Retries repeat side effects`,`Fine for short read-only runs`]},{title:`Checkpointed agent`,tagline:`State saved after each step`,points:[`Resume from last step`,`Supports interrupts`,`You build queues, leases, retries`,`Good middle ground`]},{title:`Durable workflow`,tagline:`Engine replays event history`,points:[`Retries, timers, signals built in`,`Deterministic workflow code required`,`Best for long, side-effecting runs`,`Extra platform to operate`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A durable agent is like a `,t.jsx(n.strong,{children:`video game with autosave`}),`. Every time you clear a room, the game saves. If the power goes out, you reload and continue from the last room, not from the title screen, and the boss you already beat stays beaten. Idempotency is the rule that `,t.jsx(n.strong,{children:`picking up the same treasure twice does not give you two`}),`. A human-in-the-loop interrupt is pausing the game to ask a friend whether to open the door: you can leave the console off for a week, and when you come back it resumes at exactly that door.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`An agent run crashes after 20 steps. How do you avoid starting over?`,children:t.jsx(n.p,{children:`Persist state after every step: messages, tool results, pending calls, counters and a version number, keyed by run ID. On restart, a worker loads the latest checkpoint and continues the loop from there, so completed model calls are not repeated. For long or high-value runs, use a durable execution engine that records each model and tool call as an activity in an event history and replays the workflow deterministically. Either way, the process is disposable and the store is the source of truth.`})}),`
`,t.jsx(c,{q:`How do you guarantee a refund tool does not run twice after a crash?`,children:t.jsxs(n.p,{children:[`Checkpointing alone cannot, because the worker can die between executing the refund and saving the result. Make the tool `,t.jsx(n.strong,{children:`idempotent`}),`: derive a deterministic key from run ID, step and tool call ID, pass it to the payment provider's idempotency mechanism or record it in a table with a unique constraint, and return the original result on a repeat. For providers without idempotency support, check for an existing refund with that reference before acting, or use an `,t.jsx(n.strong,{children:`outbox`}),`: write the intent transactionally and let a relay perform it with deduplication.`]})}),`
`,t.jsx(c,{q:`Why must Temporal workflow code be deterministic, and where do LLM calls go?`,children:t.jsxs(n.p,{children:[`On recovery the engine `,t.jsx(n.strong,{children:`replays`}),` workflow code against the recorded event history to rebuild state. If the code makes different decisions on replay (because it read the clock, generated random numbers or called a model directly), the replay diverges from history and fails. So all non-deterministic work, including `,t.jsx(n.strong,{children:`LLM calls and tool calls`}),`, goes into `,t.jsx(n.strong,{children:`activities`}),`, whose results are recorded once and returned from history on replay. The workflow only contains orchestration logic based on those results.`]})}),`
`,t.jsx(c,{q:`How would you handle rate limits from the model provider at scale?`,children:t.jsxs(n.p,{children:[`Classify 429s as retryable and honour `,t.jsx(n.code,{children:`retry-after`}),` with jittered exponential backoff, retrying at one layer only, usually the gateway. More importantly, `,t.jsx(n.strong,{children:`prevent`}),` them: enforce token-based rate limits and per-tenant quotas in the `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`, size worker concurrency to your provider tokens-per-minute budget, put background work on a separate queue that yields to interactive traffic, and fail over to another region or provider for the same model. Scaling workers past the provider quota only creates more 429s.`]})}),`
`,t.jsx(c,{q:`Design human approval for risky agent actions that may take a day.`,children:t.jsxs(n.p,{children:[`The agent proposes the action, and the run moves to an `,t.jsx(n.strong,{children:`Interrupted`}),` state with the exact tool name and arguments checkpointed. No worker or connection is held. An approval service notifies a reviewer, shows the proposed action, and records approve, edit or reject with identity and timestamp in an audit log. The decision is delivered as a signal or resume command that re-enqueues the run. On resume, the agent `,t.jsx(n.strong,{children:`re-checks preconditions`}),`, then executes with an idempotency key. Interrupts have an `,t.jsx(n.strong,{children:`expiry`}),` that cancels or escalates.`]})}),`
`,t.jsx(c,{q:`How do you scale agent workers horizontally?`,children:t.jsxs(n.p,{children:[`Make workers stateless: all run state in a checkpoint store, work distributed through queues with visibility timeouts or leases. Any worker can resume any run. Autoscale on `,t.jsx(n.strong,{children:`queue depth and age`}),` rather than CPU, since workers are I/O bound waiting on models, and use async concurrency within each worker. Use `,t.jsx(n.strong,{children:`fencing`}),` (checkpoint version) so a stale worker cannot overwrite newer state. Separate queues by priority and tenant for fairness. Cap total concurrency to upstream token quotas, and drain gracefully on SIGTERM.`]})}),`
`,t.jsx(c,{q:`What should a model fallback chain look like?`,children:t.jsx(n.p,{children:`Ordered by similarity: the same model in another region or provider, then an equivalent model from another vendor with a prompt variant validated on evals, then a smaller model in degraded mode, then a graceful pause with the checkpoint saved. Triggers are timeouts, 5xx, overload and sustained 429s, not invalid requests or policy refusals. Record which model served each step for debugging and evals, and use circuit breakers so you stop hammering a failing provider.`})}),`
`,t.jsx(c,{q:`A worker resumes a run whose lease another worker still holds. What goes wrong and how do you prevent it?`,children:t.jsxs(n.p,{children:[`Two workers can execute the same step in parallel, double-calling tools and overwriting each other's checkpoints. Prevent it with `,t.jsx(n.strong,{children:`leases plus fencing`}),`: a worker must hold a lease (renewed via heartbeats) to work on a run, and every checkpoint write is a `,t.jsx(n.strong,{children:`conditional write`}),` on the expected version. A stale worker whose lease expired fails its write and abandons the step. Idempotency keys on tools cover the remaining window where both may have called the same tool.`]})}),`
`,t.jsx(c,{q:`What breaks when you deploy a new agent version while runs are in flight?`,children:t.jsx(n.p,{children:`In-flight runs were started with an older prompt, tool schema and workflow logic. With replay-based engines, changed workflow code can make replay diverge, so you need the engine's versioning or patching APIs or must route old runs to old workers. With checkpointers, the saved state may not match the new state schema, so version the schema and migrate or keep compatibility. Record agent and prompt versions on each run, drain workers gracefully, and prefer letting old runs finish on old code.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Production agents are `,t.jsx(n.strong,{children:`long-running, non-deterministic workflows with side effects`}),`, so treat them like payments, not like chat. `,t.jsx(n.strong,{children:`Checkpoint every step`}),`, or run on a `,t.jsx(n.strong,{children:`durable execution engine`}),` that records model and tool calls as replayable activities. Make tools `,t.jsx(n.strong,{children:`idempotent`}),`, retry `,t.jsx(n.strong,{children:`once, at one layer`}),`, with backoff, and `,t.jsx(n.strong,{children:`fall back`}),` across models and providers. Decouple with `,t.jsx(n.strong,{children:`queues and stateless leased workers`}),` to scale, use `,t.jsx(n.strong,{children:`interrupts`}),` for human approval, and re-check preconditions on resume. Those properties together are what make an agent resilient.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};