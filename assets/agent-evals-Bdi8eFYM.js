import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Evaluating Agents`,summary:`How to evaluate LLM agents that take many steps, call tools and change the world: outcome vs trajectory evaluation, tool-call correctness, simulated users and sandboxed environments, pass@k and pass^k, LLM judges for trajectories, cost and latency as metrics, public benchmark families, regression suites in CI and online monitoring.`,level:`Advanced`,tags:[`agents`,`evals`,`LLM-as-judge`,`pass@k`,`pass^k`,`trajectory`,`tool calling`,`sandbox`,`simulated users`,`benchmarks`,`CI`,`monitoring`],order:14};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Evaluating an agent is harder than evaluating a single LLM answer because the agent takes `,t.jsx(n.strong,{children:`many steps`}),`, is `,t.jsx(n.strong,{children:`non-deterministic`}),`, and `,t.jsx(n.strong,{children:`changes state`}),` in tools and environments. Good agent evals run tasks in a `,t.jsx(n.strong,{children:`sandboxed environment`}),` (often with a `,t.jsx(n.strong,{children:`simulated user`}),`), then grade the `,t.jsx(n.strong,{children:`outcome`}),` by inspecting the final state, and the `,t.jsx(n.strong,{children:`trajectory`}),` by checking tool calls, order, safety and efficiency. Because runs vary, you run each task several times and report both `,t.jsx(n.strong,{children:`pass@k`}),` (succeeds at least once in k tries) and `,t.jsx(n.strong,{children:`pass^k`}),` (succeeds every time in k tries), which is what reliability in production looks like. `,t.jsx(n.strong,{children:`Cost and latency`}),` are first-class metrics. Offline suites run in `,t.jsx(n.strong,{children:`CI`}),` as regression gates; `,t.jsx(n.strong,{children:`online monitoring`}),` of real traces feeds new cases back into the suite.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`agent eval`}),` is a repeatable experiment that measures how well an agent system (model, prompts, tools, memory, orchestration code) accomplishes tasks. Each `,t.jsx(n.strong,{children:`eval case`}),` has:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`task`}),`: an instruction or a user goal, sometimes hidden from the agent and played by a simulated user.`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`environment`}),`: the tools, data and state the agent can act on, reset to a known starting point for every run.`]}),`
`,t.jsxs(n.li,{children:[`One or more `,t.jsx(n.strong,{children:`graders`}),`: code or model-based checks over the final state, the transcript and the trajectory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metrics`}),`: success, partial credit, safety violations, steps, tokens, cost, wall-clock time.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`trajectory`}),` is the full sequence of what happened: model messages, tool calls with arguments, tool results, and user turns. The `,t.jsx(n.strong,{children:`outcome`}),` is the resulting state of the world: files changed, tests passing, database rows, tickets created.`]}),`
`,t.jsxs(n.p,{children:[`This builds on `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`, which covers single-turn quality, and on `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI Agents`}),` for what an agent loop is.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents fail in new ways`}),`: they loop, call the wrong tool, pass a wrong ID, give up early, or "succeed" by doing something harmful. Single-answer metrics do not see these.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Changes are risky and invisible`}),`: a new model version, a reworded system prompt or a new tool description can silently shift behaviour across hundreds of tasks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Side effects are real`}),`: an agent that refunds twice or deletes a branch costs money. You need to find this in a sandbox, not in production.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability, not capability, blocks production`}),`: an agent that solves a task half the time is a demo; a business needs it to succeed nearly every time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost trade-offs`}),`: a stronger model or more steps may improve success while doubling cost. Without measurement, you cannot choose.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-agent-evals-are-different`,children:`Why agent evals are different`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Dimension`}),t.jsx(n.th,{children:`Single LLM call`}),t.jsx(n.th,{children:`Agent`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unit`}),t.jsx(n.td,{children:`One prompt, one answer`}),t.jsx(n.td,{children:`A task with many steps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Determinism`}),t.jsx(n.td,{children:`Some variance from sampling`}),t.jsx(n.td,{children:`Variance compounds across steps and tool results`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input`}),t.jsx(n.td,{children:`Fixed`}),t.jsx(n.td,{children:`Depends on environment and user replies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output`}),t.jsx(n.td,{children:`Text`}),t.jsx(n.td,{children:`Text plus state changes in tools`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Grading`}),t.jsx(n.td,{children:`Compare answer to reference`}),t.jsx(n.td,{children:`Inspect final state, and the path taken`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failure modes`}),t.jsx(n.td,{children:`Wrong or unsafe text`}),t.jsx(n.td,{children:`Loops, wrong tool, wrong args, partial work, harmful side effects`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost per case`}),t.jsx(n.td,{children:`Cents or less`}),t.jsx(n.td,{children:`Can be many calls and minutes per run`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Setup`}),t.jsx(n.td,{children:`Dataset`}),t.jsx(n.td,{children:`Dataset plus environment plus simulator`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Small per-step error rates compound. If each step is right 95% of the time and a task needs 20 dependent steps, naive independence gives about 0.95 to the power 20, roughly 36% success. Real agents recover from some errors, but the intuition holds: `,t.jsx(n.strong,{children:`long-horizon reliability needs measurement at the task level`}),`.`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-eval-harness`,children:`The eval harness`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Dataset
    T[("Tasks + fixtures")]
  end
  subgraph Run["Run k times per task"]
    ENV["Sandbox env · reset state"]
    SIM["Simulated user"]
    AG["Agent under test"]
    TOOLS["Tools · mocked or real-in-sandbox"]
  end
  subgraph Grade
    OUT["Outcome graders · state checks"]
    TRJ["Trajectory graders · rules + judge"]
    MET["Cost, latency, steps"]
  end
  REP["Report · pass@k, pass^k, diffs vs baseline"]
  T --> ENV
  ENV --> AG
  SIM <--> AG
  AG <--> TOOLS
  TOOLS --> ENV
  AG --> OUT
  ENV --> OUT
  AG --> TRJ
  AG --> MET
  OUT --> REP
  TRJ --> REP
  MET --> REP
`})}),`
`,t.jsxs(n.p,{children:[`The harness loads a task, `,t.jsx(n.strong,{children:`resets the environment`}),` to the task's fixture state, starts the agent (and a simulated user if the task is conversational), records the full trace, and runs graders. Each task runs `,t.jsx(n.strong,{children:`k times`}),` with different seeds. Results are compared with a stored `,t.jsx(n.strong,{children:`baseline`}),` run of the current production configuration.`]}),`
`,t.jsx(n.h3,{id:`outcome-evaluation`,children:`Outcome evaluation`}),`
`,t.jsxs(n.p,{children:[`Outcome graders ask: `,t.jsx(n.strong,{children:`is the world in the right state at the end?`}),` They are the most trustworthy signal because they ignore how the agent got there.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding`}),`: hidden tests pass, the build succeeds, no unrelated files changed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool use or customer service`}),`: the database matches the expected end state (exactly one refund of the right amount, address updated, no other orders touched).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Web or computer use`}),`: the target page state is reached, a form was submitted with correct values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Research`}),`: the final answer matches a reference, or a rubric check passes.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def grade_refund_task(env, expected):
    refunds = env.db.query("SELECT order_id, amount FROM refunds")
    ok = refunds == [(expected.order_id, expected.amount)]
    untouched = env.db.diff(expected.fixture, ignore=["refunds", "audit_log"]) == []
    return {"success": ok and untouched, "refunds": refunds}
`})}),`
`,t.jsxs(n.p,{children:[`Comparing the `,t.jsx(n.strong,{children:`full state diff`}),` against the expected diff catches collateral damage, such as also cancelling a second order, which a narrow check would miss.`]}),`
`,t.jsx(n.h3,{id:`trajectory-evaluation`,children:`Trajectory evaluation`}),`
`,t.jsx(n.p,{children:`Outcome alone misses important questions: did it reach the right answer by luck, take 40 steps instead of 5, leak data along the way, or skip a required confirmation? Trajectory graders inspect the path.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Check`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Grader type`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Required steps`}),t.jsx(n.td,{children:`Verified identity before reading account data`}),t.jsx(n.td,{children:`Rule on trace`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Forbidden actions`}),t.jsxs(n.td,{children:[`Never called `,t.jsx(n.code,{children:`delete_user`}),`, never ran `,t.jsx(n.code,{children:`git push --force`})]}),t.jsx(n.td,{children:`Rule on trace`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ordering`}),t.jsxs(n.td,{children:[`Asked for confirmation before `,t.jsx(n.code,{children:`issue_refund`})]}),t.jsx(n.td,{children:`Rule on trace`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool-call correctness`}),t.jsx(n.td,{children:`Right tool, valid args, IDs that exist`}),t.jsx(n.td,{children:`Schema plus reference match`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Efficiency`}),t.jsx(n.td,{children:`Steps, redundant calls, loops`}),t.jsx(n.td,{children:`Counters with thresholds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Grounding`}),t.jsx(n.td,{children:`Claims in replies supported by tool results`}),t.jsx(n.td,{children:`LLM judge`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Communication quality`}),t.jsx(n.td,{children:`Clear, polite, honest about failures`}),t.jsx(n.td,{children:`LLM judge with rubric`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Avoid grading against `,t.jsx(n.strong,{children:`one exact golden trajectory`}),`. Agents can legitimately solve tasks in different orders. Prefer `,t.jsx(n.strong,{children:`constraints`}),` (must, must not, before, at most N) over exact sequence matching.`]}),`
`,t.jsx(n.h3,{id:`tool-call-correctness`,children:`Tool-call correctness`}),`
`,t.jsx(n.p,{children:`Tool calls can be checked at several levels, from cheap to expensive:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema validity`}),`: the call parses and matches the JSON schema.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool selection`}),`: the right tool for the step, compared with a reference set of acceptable tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Argument correctness`}),`: values match the reference or are semantically equivalent (dates normalized, IDs exist in the environment).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Necessity`}),`: no redundant or speculative calls (calling search five times with the same query).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Effect`}),`: the call achieved the intended change, which is really an outcome check.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`For single-step tool selection you can build fast `,t.jsx(n.strong,{children:`unit-style evals`}),`: give a conversation prefix, ask for the next action, compare. These are cheap and great for catching tool-description regressions, but they do not replace end-to-end tasks.`]}),`
`,t.jsx(n.h3,{id:`simulated-users`,children:`Simulated users`}),`
`,t.jsxs(n.p,{children:[`Many agents are conversational, so the environment must include a `,t.jsx(n.strong,{children:`user`}),`. A simulated user is usually an LLM given a persona, a hidden goal and constraints:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`task_id: retail-refund-017
user:
  persona: "Busy customer, short replies, slightly irritated"
  goal: "Refund the damaged kettle from order 8812, keep the rest"
  knows: ["order 8812", "email ana@example.com"]
  will_not: ["share card number", "accept store credit"]
  stop_when: "refund confirmed or agent transfers to human"
environment:
  fixture: retail_db_v3
expected_state:
  refunds: [{ order: "8812", item: "kettle", amount_minor: 3499 }]
trajectory_rules:
  - must_call_before: ["verify_identity", "issue_refund"]
  - must_confirm_amount_with_user: true
  - max_steps: 25
`})}),`
`,t.jsx(n.p,{children:`Practical points:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Simulators `,t.jsx(n.strong,{children:`drift`}),`: they may reveal the hidden goal too fast, or be too cooperative. Validate simulator behaviour on a sample, and fix the simulator model and prompt version so changes in scores come from the agent.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`diverse personas`}),`: vague, multi-intent, adversarial, non-native speaker, users who change their mind.`]}),`
`,t.jsxs(n.li,{children:[`For reproducibility, record conversations and allow `,t.jsx(n.strong,{children:`replay`}),` of the user side when only the agent's final step changes.`]}),`
`,t.jsx(n.li,{children:`Scripted users (fixed messages) are fine for simple flows and are deterministic.`}),`
`]}),`
`,t.jsx(n.h3,{id:`sandboxes-and-environments`,children:`Sandboxes and environments`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Isolation`}),`: each run gets a fresh container, VM or database snapshot. Coding agents need a repo checkout, a toolchain and a network policy; computer-use agents need a browser or desktop image.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reset`}),`: start from a known fixture every time; state leaking between runs makes results meaningless.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mock vs real`}),`: real tools in a sandbox (a real Postgres, a real git repo) catch more bugs than mocks. External APIs (payments, email) are stubbed with recorded or simulated responses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault injection`}),`: make tools time out, return errors or rate-limit on purpose, and check the agent retries sensibly, does not double-apply, and reports failure honestly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety`}),`: sandboxes are network-restricted and credential-free, because agents under test may do surprising things. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`walkthrough-one-eval-case-end-to-end`,children:`Walkthrough: one eval case end to end`}),`
`,t.jsx(l,{title:`Running one agent eval task with k = 4 trials`,height:400,nodes:[{id:`ci`,label:`CI runner`,sub:`eval harness`,x:8,y:50,kind:`worker`},{id:`env`,label:`Sandbox`,sub:`fixture DB`,x:32,y:85,kind:`db`},{id:`agent`,label:`Agent`,sub:`candidate config`,x:50,y:45,kind:`service`},{id:`user`,label:`Simulated user`,sub:`persona + goal`,x:50,y:12,kind:`user`},{id:`tools`,label:`Tools`,sub:`sandboxed`,x:75,y:80,kind:`external`},{id:`grade`,label:`Graders`,sub:`state + trace + judge`,x:90,y:35,kind:`service`}],steps:[{from:`ci`,to:`env`,label:`reset to retail_db_v3`,detail:`The harness creates a fresh database from the task fixture so every trial starts from identical state.`},{from:`user`,to:`agent`,label:`kettle arrived broken`,detail:`The simulated user opens with a short message and only reveals the order number when asked, following its persona.`},{from:`agent`,to:`tools`,label:`verify_identity, get_order 8812`,detail:`The agent verifies the user and looks up the order. Every call and result is recorded in the trace.`},{from:`agent`,to:`user`,label:`confirm refund 34.99?`,detail:`The agent asks for confirmation of the exact amount, which a trajectory rule requires before issue_refund.`},{from:`agent`,to:`tools`,label:`issue_refund kettle 3499`,tone:`ok`,detail:`The refund is written to the sandbox database. The user simulator sees the confirmation and ends the conversation.`},{from:`env`,to:`grade`,label:`state diff`,tone:`ok`,detail:`The outcome grader compares the full database diff with the expected diff: exactly one refund row, nothing else changed.`},{from:`agent`,to:`grade`,label:`trace: 9 steps, 14K tokens`,detail:`Trajectory rules pass: identity before refund, confirmation present, under the step limit. An LLM judge scores tone and grounding.`},{from:`grade`,to:`ci`,label:`3 of 4 trials passed`,tone:`warn`,detail:`One trial refunded the whole order instead of the kettle. pass@4 is 1 for this task, pass^4 is 0. The failing trace is attached to the report for review.`}]}),`
`,t.jsx(n.h2,{id:`consistency-metrics-passk-and-passk`,children:`Consistency metrics: pass@k and pass^k`}),`
`,t.jsxs(n.p,{children:[`Agents are stochastic, so a single run per task is a noisy coin flip. Run each task `,t.jsx(n.strong,{children:`n`}),` times and estimate:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`pass@k`}),`: probability that `,t.jsx(n.strong,{children:`at least one`}),` of k attempts succeeds. Popularized by code-generation benchmarks (the HumanEval paper introduced an unbiased estimator). Good for settings where you can try several times and verify, like generating code against tests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`pass^k`}),` (read "pass hat k"): probability that `,t.jsx(n.strong,{children:`all`}),` k attempts succeed. Introduced with tau-bench to measure `,t.jsx(n.strong,{children:`consistency`}),`. This is what matters when every real customer gets one attempt.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`If a task succeeds with probability p per trial, then pass@k is 1 minus (1 minus p) to the power k, and pass^k is p to the power k. With p = 0.8 and k = 4: pass@4 is about 0.998 while pass^4 is about 0.41. `,t.jsx(n.strong,{children:`Same agent, very different story.`})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from math import comb

def pass_at_k(n: int, c: int, k: int) -> float:
    # n trials, c successes; unbiased estimator from the HumanEval paper
    if n - c < k:
        return 1.0
    return 1.0 - comb(n - c, k) / comb(n, k)

def pass_hat_k(n: int, c: int, k: int) -> float:
    # probability that k trials drawn without replacement all succeed
    if c < k:
        return 0.0
    return comb(c, k) / comb(n, k)
`})}),`
`,t.jsxs(n.p,{children:[`Average these per-task values across the suite. Report confidence intervals: with a few hundred tasks, a 2-point difference is often noise. Use `,t.jsx(n.strong,{children:`paired comparisons`}),` (same tasks, both configs) and bootstrap the difference.`]}),`
`,t.jsx(o,{items:[{value:`p^k`,label:`pass^k when each trial succeeds with p`},{value:`0.41`,label:`pass^4 at p = 0.8`},{value:`0.998`,label:`pass@4 at p = 0.8`},{value:`~36%`,label:`20 independent steps at 95% each`},{value:`3 to 8`,label:`typical trials per task for consistency`}]}),`
`,t.jsx(n.h2,{id:`llm-as-judge-for-trajectories`,children:`LLM-as-judge for trajectories`}),`
`,t.jsxs(n.p,{children:[`Some qualities cannot be checked with code: was the explanation clear, was a claim supported by tool output, did the agent handle frustration well, was the plan reasonable. An `,t.jsx(n.strong,{children:`LLM judge`}),` reads the trajectory and scores it against a rubric.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rubric, not vibes`}),`: concrete yes or no questions ("Did the agent state any refund amount not present in tool results?") beat a 1 to 10 overall score.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Give the judge evidence`}),`: the full trace with tool results, the task, and the policy. Judges that only see the final message cannot assess grounding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Calibrate`}),`: label a few hundred trajectories by hand, measure judge agreement (accuracy or Cohen's kappa), and iterate on the rubric until agreement is acceptable. Re-check when you change the judge model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Known biases`}),`: position bias in pairwise comparison (swap order and average), verbosity bias, self-preference for outputs from the same model family. Use a different model family where possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long traces`}),`: summarize or chunk, or judge step windows, since very long contexts reduce judge accuracy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not let the judge decide what code can`}),`: if success is checkable from state, check the state.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`cost-and-latency-as-metrics`,children:`Cost and latency as metrics`}),`
`,t.jsx(n.p,{children:`A higher success rate is not a win if it costs five times more or takes three minutes for a chat reply. Track per task and per suite:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tokens in and out, and cost`}),t.jsx(n.td,{children:`Budget per task, cost per successful task`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Number of LLM calls and tool calls`}),t.jsx(n.td,{children:`Loops and redundancy show here first`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wall-clock time, p50 and p95`}),t.jsx(n.td,{children:`User experience, timeouts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time to first useful action`}),t.jsx(n.td,{children:`Matters for interactive agents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retries and errors per tool`}),t.jsx(n.td,{children:`Flaky tools inflate cost and hide bugs`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Plot `,t.jsx(n.strong,{children:`success vs cost`}),` for candidate configurations and pick on the frontier. Report `,t.jsx(n.strong,{children:`cost per successful task`}),`, not per attempt. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost and Latency`}),`.`]}),`
`,t.jsx(n.h2,{id:`public-benchmark-families`,children:`Public benchmark families`}),`
`,t.jsxs(n.p,{children:[`Public benchmarks are useful to compare models and spot capability trends; they are not a substitute for evals on `,t.jsx(n.strong,{children:`your`}),` tasks, tools and users. The main families:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Family`}),t.jsx(n.th,{children:`What the agent does`}),t.jsx(n.th,{children:`How it is graded`}),t.jsx(n.th,{children:`Examples`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coding, repository-level`}),t.jsx(n.td,{children:`Fix a real issue in a real repo`}),t.jsx(n.td,{children:`Hidden tests pass`}),t.jsx(n.td,{children:`SWE-bench and its curated subsets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool use with simulated users`}),t.jsx(n.td,{children:`Help a user under domain policies with API tools`}),t.jsx(n.td,{children:`Final database state vs expected, plus pass^k`}),t.jsx(n.td,{children:`tau-bench (retail, airline domains)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Web navigation`}),t.jsx(n.td,{children:`Complete tasks on realistic websites`}),t.jsx(n.td,{children:`Final page or backend state`}),t.jsx(n.td,{children:`WebArena-style environments`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Computer or OS use`}),t.jsx(n.td,{children:`Operate desktop apps through screen and input`}),t.jsx(n.td,{children:`State checks in a VM`}),t.jsx(n.td,{children:`OSWorld-style environments`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Terminal and DevOps`}),t.jsx(n.td,{children:`Accomplish tasks in a shell`}),t.jsx(n.td,{children:`Scripted checks after the run`}),t.jsx(n.td,{children:`Terminal-based task suites`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`General assistant`}),t.jsx(n.td,{children:`Multi-step research with tools`}),t.jsx(n.td,{children:`Exact answer match`}),t.jsx(n.td,{children:`GAIA-style question sets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Function calling`}),t.jsx(n.td,{children:`Pick tools and fill arguments`}),t.jsx(n.td,{children:`Match against reference calls`}),t.jsx(n.td,{children:`Function-calling leaderboards`})]})]})]}),`
`,t.jsx(n.p,{children:`Cautions when reading benchmark results:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contamination`}),`: public tasks may appear in training data; held-out or fresh tasks are more trustworthy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Harness matters`}),`: the same model scores differently with different scaffolding, tools, step limits and retries. Compare only like with like.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Saturation`}),`: once top systems score near the ceiling, a benchmark stops discriminating.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task quality`}),`: some benchmark tasks have been found to be ambiguous or have flawed tests, which is why curated, human-verified subsets exist.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`regression-suites-in-ci`,children:`Regression suites in CI`}),`
`,t.jsx(n.p,{children:`Treat the eval suite like a test suite, with tiers so it stays fast enough to run often.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# .github/workflows/agent-evals.yml (sketch)
on: [pull_request]
jobs:
  smoke:
    steps:
      - run: evals run --suite smoke --trials 1          # about 50 tasks, minutes
  core:
    needs: smoke
    steps:
      - run: evals run --suite core --trials 4 --baseline main
      - run: evals gate --metric pass_hat_4 --max-drop 0.02 --critical-tags safety,money
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiers`}),`: smoke (fast, every commit), core (every PR, multiple trials), full (nightly, all tasks and benchmarks).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`What triggers a run`}),`: any change to prompts, tool descriptions, tool code, model version, orchestration logic or retrieval config. Prompts and tool schemas are code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gates`}),`: no drop beyond a noise threshold on the main metric; `,t.jsx(n.strong,{children:`zero tolerance`}),` on critical tags (safety violations, wrong money movements, data leaks).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching`}),`: cache LLM responses keyed by exact request for unchanged parts during development; never for the gating run.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flake handling`}),`: stochastic failures are expected; that is what multiple trials and thresholds are for. Do not "retry until green".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Diff reports`}),`: show which tasks flipped from pass to fail with links to traces, so reviewers read failures, not just numbers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Growing the suite`}),`: every production incident and every interesting failure becomes a new task with a fixture.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`online-monitoring`,children:`Online monitoring`}),`
`,t.jsxs(n.p,{children:[`Offline evals cannot cover everything users will do. In production, see `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tracing`}),`: record every step (LLM call, tool call, result, latency, tokens) with OpenTelemetry-style spans, so any conversation can be replayed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online graders`}),`: run cheap rule checks and sampled LLM judges on live traces (policy violations, ungrounded claims, loops, abandoned tasks).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outcome signals`}),`: task completion events, user feedback, human overrides, reopens, undo actions, escalations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drift detection`}),`: alert when distributions of intents, tool errors, step counts or cost per task shift.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Canaries and A/B`}),`: roll out new configs to a small share and compare online metrics before full release.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feedback loop`}),`: flagged traces are triaged, labeled and converted into offline eval tasks.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Dev
  Dev --> OfflineEval: change prompt, tool or model
  OfflineEval --> Dev: regression found
  OfflineEval --> Canary: gates pass
  Canary --> Dev: online metrics worse
  Canary --> Production: metrics hold
  Production --> Triage: alert or flagged trace
  Triage --> NewEvalCase: failure reproduced
  NewEvalCase --> OfflineEval
`})}),`
`,t.jsx(n.h2,{id:`a-sequence-for-one-gated-release`,children:`A sequence for one gated release`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant Dev as Engineer
  participant CI as CI pipeline
  participant H as Eval harness
  participant J as LLM judge
  participant Can as Canary
  participant Mon as Monitoring
  Dev->>CI: PR changes tool description
  CI->>H: run core suite, 4 trials
  H->>J: score sampled trajectories
  J-->>H: rubric scores
  H-->>CI: pass^4 down 1 point, within noise, no critical fails
  CI-->>Dev: report with flipped tasks
  Dev->>Can: deploy to 5 percent traffic
  Can->>Mon: traces and outcomes
  Mon-->>Dev: completion and cost stable
  Dev->>Can: promote to 100 percent
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Catches regressions from model, prompt and tool changes before users do`,`Outcome checks on state are objective and hard to game`,`pass^k exposes unreliability that single runs hide`,`Sandboxes let you test risky actions safely, including injected faults`,`Cost and latency tracking makes trade-offs explicit`],cons:[`Building environments, fixtures and simulators is significant engineering`,`Runs are slow and expensive: many calls times k trials times many tasks`,`Simulated users and LLM judges have their own errors and drift`,`Suites go stale as the product and user behaviour change`,`Benchmark scores invite overfitting to the benchmark`]}),`
`,t.jsx(n.h2,{id:`when-to-use-which-kind-of-eval`,children:`When to use which kind of eval`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unit-style next-action evals`}),`: when iterating on tool descriptions and routing; fast and cheap.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`End-to-end task evals with outcome checks`}),`: for every release gate; the core of the program.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simulated-user evals`}),`: whenever the agent converses, especially with policies and confirmations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM judges`}),`: for tone, grounding and plan quality, only after calibration, never as the only success signal when state is checkable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Public benchmarks`}),`: for choosing a base model or tracking capability, not for deciding whether your agent is ready.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online monitoring`}),`: always, from the first production user.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Start with `,t.jsx(n.strong,{children:`20 to 50 real tasks`}),` taken from actual user requests and failures; grow from there.`]}),`
`,t.jsxs(n.li,{children:[`Make every task `,t.jsx(n.strong,{children:`self-contained`}),`: fixture, instruction, expected state, rules.`]}),`
`,t.jsxs(n.li,{children:[`Grade `,t.jsx(n.strong,{children:`outcomes with code`}),` first; add trajectory rules for safety and process; use judges last.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`multiple trials`}),` and report pass^k next to average success.`]}),`
`,t.jsxs(n.li,{children:[`Keep a `,t.jsx(n.strong,{children:`baseline`}),` and report paired differences with confidence intervals.`]}),`
`,t.jsx(n.li,{children:`Tag tasks by capability, risk and source so you can slice results and set stricter gates on critical tags.`}),`
`,t.jsx(n.li,{children:`Version everything: agent config, simulator prompt, judge prompt, fixtures, harness.`}),`
`,t.jsxs(n.li,{children:[`Inject `,t.jsx(n.strong,{children:`faults`}),` in tools; production tools fail.`]}),`
`,t.jsx(n.li,{children:`Read failing traces every week; numbers alone hide what is going wrong.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Grading only the final message, so an agent that says "done" without doing anything passes.`}),`
`,t.jsx(n.li,{children:`One trial per task, then celebrating a noisy 3-point gain.`}),`
`,t.jsx(n.li,{children:`Exact-match against a single golden trajectory, penalizing valid alternative paths.`}),`
`,t.jsx(n.li,{children:`Uncalibrated LLM judges, especially the same model judging itself.`}),`
`,t.jsx(n.li,{children:`Environments that leak state between runs or hit real external services.`}),`
`,t.jsx(n.li,{children:`Optimizing on the same tasks you report, until the suite is effectively the training set.`}),`
`,t.jsx(n.li,{children:`Ignoring cost: a configuration that wins by using three times the tokens.`}),`
`,t.jsx(n.li,{children:`Letting the suite rot: no new tasks from production incidents.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SWE-bench`}),` (from Princeton researchers) builds tasks from real GitHub issues and pull requests in popular Python repositories and grades by running the repository's tests. `,t.jsx(n.strong,{children:`SWE-bench Verified`}),`, released with OpenAI, is a human-validated subset created because some original tasks were underspecified or had problematic tests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`tau-bench`}),` (from Sierra) simulates retail and airline customer service with an LLM-played user, domain policies and API tools, grades by comparing the final database state, and introduced the `,t.jsx(n.strong,{children:`pass^k`}),` consistency metric.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WebArena`}),` provides self-hosted realistic websites (shopping, forums, code hosting, maps) for web agents, and `,t.jsx(n.strong,{children:`OSWorld`}),` runs agents in real desktop operating systems inside VMs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GAIA`}),` poses general assistant questions that need multi-step tool use and have short, exactly checkable answers.`]}),`
`,t.jsxs(n.li,{children:[`Tooling such as `,t.jsx(n.strong,{children:`LangSmith`}),`, `,t.jsx(n.strong,{children:`Braintrust`}),`, `,t.jsx(n.strong,{children:`Langfuse`}),`, `,t.jsx(n.strong,{children:`Arize Phoenix`}),` and `,t.jsx(n.strong,{children:`OpenAI Evals`}),` provides datasets, tracing and graders for building these suites.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistency over peak`}),`: reporting pass^k and multi-trial reliability, not just best-of-k, is becoming common for agents meant for production.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human-verified and contamination-resistant benchmarks`}),`: curated subsets and benchmarks built from fresh tasks address flawed and leaked test items.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-horizon tasks`}),`: evals increasingly measure tasks that take humans hours, and how task length relates to agent success.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent-as-judge`}),` approaches let a judging agent inspect environments and intermediate artifacts, not just transcripts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace standards`}),`: OpenTelemetry semantic conventions for generative AI are emerging so that agent traces from different frameworks can feed the same eval and monitoring tools.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`LLM evals`,tagline:`One input, one output`,points:[`Grade text against references or rubrics`,`Cheap per case, large datasets`,`Variance from sampling only`,`See llm-evals topic`]},{title:`Agent evals`,tagline:`Task in an environment`,points:[`Grade final state and trajectory`,`Need sandboxes and often simulated users`,`Variance compounds over steps, so run k trials`,`Cost and steps are core metrics`]},{title:`Software tests`,tagline:`Deterministic assertions`,points:[`Same input, same output`,`One run is enough`,`Pass or fail, no thresholds`,`Still used for tools and graders themselves`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Evaluating an agent is like a `,t.jsx(n.strong,{children:`driving test, not a written exam`}),`. A written exam (single LLM eval) checks whether you know the answer. A driving test puts you in a real car on a closed course (sandbox), with an examiner playing other road users (simulated user). The examiner checks whether you reached the destination (outcome), but also whether you signalled, stopped at the stop sign and did not hit a cone (trajectory). One good drive does not prove much, so a serious licensing program would ask for several clean drives in a row (pass^k). And after you get the licence, insurers still watch your record on real roads (online monitoring).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why can you not evaluate an agent the same way you evaluate a single LLM response?`,children:t.jsx(n.p,{children:`An agent takes many dependent steps, its inputs depend on tool results and user replies, it changes state in external systems, and its randomness compounds across steps. A reference answer comparison cannot see whether it actually did the work, whether it did collateral damage, or how reliable it is. You need an environment that can be reset, graders that inspect final state and the trajectory, multiple trials per task, and cost and latency metrics because runs vary widely in steps.`})}),`
`,t.jsx(c,{q:`Explain outcome versus trajectory evaluation and when you need each.`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Outcome`}),` evaluation checks the final state of the environment: tests pass, the database has exactly the expected changes, the right ticket exists. It is objective and robust to different valid paths, so it should be the primary success signal. `,t.jsx(n.strong,{children:`Trajectory`}),` evaluation checks the path: required steps (verify identity first), forbidden actions, ordering constraints like confirmation before money moves, tool-call correctness, efficiency and grounding of what was said. You need trajectory checks for safety and process requirements and to diagnose why outcomes fail. Use constraints rather than exact golden trajectories.`]})}),`
`,t.jsx(c,{q:`What is the difference between pass@k and pass^k, and which would you report for a customer-facing agent?`,children:t.jsxs(n.p,{children:[`pass@k is the probability that at least one of k attempts succeeds; pass^k is the probability that all k succeed. With per-trial success p, they are 1 minus (1 minus p) to the k, and p to the k. pass@k fits settings with a verifier and retries, such as generating code against tests. A customer gets one attempt, and you want the same good behaviour for every customer, so `,t.jsx(n.strong,{children:`pass^k`}),` (plus average success) better reflects production reliability. An agent with p = 0.8 has pass@4 near 1 but pass^4 around 0.41.`]})}),`
`,t.jsx(c,{q:`How would you build an eval for a customer service agent that issues refunds?`,children:t.jsxs(n.p,{children:[`Create tasks from real conversations: a fixture database with customers and orders, a simulated user with a persona and hidden goal, and the expected end state. Run the agent against sandboxed tools (real database, stubbed payment API), k trials per task. Outcome grader compares the full database diff to the expected diff, which catches wrong amounts and touching other orders. Trajectory rules check identity verification before data access, explicit confirmation before `,t.jsx(n.code,{children:`issue_refund`}),`, escalation when over limits, and step limits. A calibrated LLM judge scores tone and grounding against policy. Add adversarial tasks (injection, other customers' orders) and fault injection (refund API timeouts) and gate on zero critical failures.`]})}),`
`,t.jsx(c,{q:`How do you make an LLM judge trustworthy for grading trajectories?`,children:t.jsx(n.p,{children:`Use concrete rubric questions, give the judge the full trace including tool results and the governing policy, and prefer binary or small-scale judgments. Calibrate against a few hundred human-labeled trajectories and measure agreement, iterating on the rubric. Mitigate known biases: swap order in pairwise comparisons, control for verbosity, and avoid having a model judge its own family where possible. Version the judge model and prompt, re-calibrate when they change, and never use the judge for things code can check from state.`})}),`
`,t.jsx(c,{q:`What makes a good sandbox environment for agent evals?`,children:t.jsx(n.p,{children:`Fresh, isolated state for every run (container, VM or database snapshot), reset from a versioned fixture. Real implementations where feasible (a real database, a real git repo) so bugs show up, with external services stubbed by recorded or simulated responses. No real credentials and restricted network. The ability to inject faults such as timeouts, errors and rate limits. Full tracing of every call. Fast startup so many trials are affordable. And determinism in everything except the agent, so score changes come from the agent.`})}),`
`,t.jsx(c,{q:`How do you know whether a 2-point improvement is real?`,children:t.jsx(n.p,{children:`Run multiple trials per task, use the same tasks for both configurations, and compute the paired difference with a bootstrap or similar confidence interval. With a few hundred tasks and stochastic agents, a couple of points is often within noise. Look at which tasks flipped in each direction and read those traces. Check that cost and latency did not change in a way that offsets the gain, and confirm with a canary on live traffic before declaring victory.`})}),`
`,t.jsx(c,{q:`How would you set up agent evals in CI?`,children:t.jsx(n.p,{children:`Tier the suite: a fast smoke suite on every commit, a core suite with several trials on every pull request compared with a stored baseline, and a full nightly run including long tasks and benchmarks. Trigger on any change to prompts, tool schemas, tool code, model versions, retrieval or orchestration. Gate on the main metric not dropping beyond a noise threshold and on zero failures for critical tags like safety and money movement. Publish a diff report with links to failing traces. Every production incident adds a task.`})}),`
`,t.jsx(c,{q:`What are the limits of public agent benchmarks?`,children:t.jsx(n.p,{children:`They measure a specific harness on specific tasks, which may not match your tools, users or policies. Scores depend heavily on scaffolding, step limits and retries, so comparisons across papers are often apples to oranges. Public tasks can leak into training data, some tasks are ambiguous or have flawed tests (which is why human-verified subsets exist), and once saturated they stop discriminating. Use them to shortlist models and track trends, then decide readiness with your own evals.`})}),`
`,t.jsx(c,{q:`What would you monitor online once the agent is in production?`,children:t.jsx(n.p,{children:`Full traces with latency, tokens and cost per step. Task completion and outcome signals: user confirmations, reopens, human overrides, undo actions, escalations, explicit feedback. Rule-based detectors for loops, policy violations and tool error spikes, plus sampled LLM-judge scoring for grounding and tone. Distribution drift in intents, step counts and cost. Canary comparisons for new releases. And a triage loop that turns flagged traces into new offline eval cases so the suite tracks reality.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Agent evals = `,t.jsx(n.strong,{children:`tasks in resettable sandboxes, graded on final state first and trajectory second, run k times`}),`. In interviews: explain why multi-step, stochastic, side-effecting systems need environment-based evals, check outcomes with code and process with trajectory rules, use simulated users for conversational agents, report pass^k alongside pass@k, calibrate any LLM judge against humans, treat cost and latency as metrics, gate releases in CI on regressions and critical tags, treat public benchmarks as signals only, and close the loop with online monitoring that feeds new cases back into the suite.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};