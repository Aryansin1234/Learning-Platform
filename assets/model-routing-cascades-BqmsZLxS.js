import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Model Routing, Cascades & Distillation for Agents`,summary:`Per-step model selection inside an agent: planner, executor, extractor and verifier roles, router types from rules to learned routers, cascades with confidence and verification signals, expected-cost maths, distilling an expensive agent from its traces, evaluating routers on quality vs cost curves, drift and retraining.`,level:`Advanced`,tags:[`model routing`,`cascades`,`distillation`,`agents`,`cost optimization`,`calibration`,`router evaluation`,`drift`],order:18};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`In an agent, routing is not one decision per request but one decision `,t.jsx(n.strong,{children:`per step`}),`. Planning, tool-argument extraction, summarising tool output and verifying a result have very different difficulty, so they deserve different models. A router (rules, classifier, embedding kNN, small LLM or a learned router) picks a model up front; a `,t.jsx(n.strong,{children:`cascade`}),` tries a cheap model first and escalates when a `,t.jsx(n.strong,{children:`verification signal`}),` fails. The maths that matters is `,t.jsx(n.strong,{children:`cost per successful task`}),`, because per-step errors compound across a long trajectory. Once traces accumulate, `,t.jsx(n.strong,{children:`distil`}),` the expensive model's successful steps into a small model, keep the large model as a fallback, and evaluate the whole thing on a `,t.jsx(n.strong,{children:`quality vs cost curve`}),` that you re-measure as traffic and models drift.`]})}),`
`,t.jsxs(n.p,{children:[`This page goes deeper than the overview in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),` and the gateway-level routing in `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`. Here the focus is routing `,t.jsx(n.strong,{children:`inside`}),` an agent loop, at senior and staff level.`]}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model routing`}),`: choosing which model (and which settings, such as reasoning effort) handles a given LLM call, before the call is made.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cascade`}),`: an ordered list of models, cheapest first. Each tier's output is checked; if it fails the check, the request moves to the next tier.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verification signal`}),`: anything that predicts whether an output is correct: schema validity, tool execution success, log probabilities, self-consistency, a verifier model, unit tests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distillation for agents`}),`: training a smaller student model on the successful steps of a larger teacher agent, so the student can take over common steps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Router evaluation`}),`: measuring quality and cost of the routed system across thresholds, compared with always-small, always-large and an oracle.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents make many calls.`}),` A coding or support agent may make 10 to 50 model calls per task. Most are mechanical: read a file, pick the next tool, extract an ID. Paying frontier prices for every one of them is the main reason agent unit economics fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Errors compound.`}),` With per-step success probability `,t.jsx(n.code,{children:`p`}),` over `,t.jsx(n.code,{children:`n`}),` dependent steps, task success is roughly `,t.jsx(n.code,{children:`p^n`}),`. At `,t.jsx(n.code,{children:`p = 0.98`}),` and `,t.jsx(n.code,{children:`n = 10`}),`, task success is about 82%; at `,t.jsx(n.code,{children:`p = 0.95`}),` it falls to about 60%. A router that saves 30% per step but drops step accuracy by three points can make the task far more expensive once retries and failures are counted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency.`}),` Small models have lower time to first token and faster decode. Routing the hot path to a fast model is often the biggest single latency win, see `,t.jsx(n.a,{href:`#/agentic-ai/low-latency-agents`,children:`Low-latency Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviewers push here.`}),` A common follow-up after "add a cascade" is "how do you know the cheap model was right?" and "what happens when the traffic changes?". The answers are calibration and drift monitoring.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`10-100x`,label:`Typical price gap between small and frontier models`},{value:`p^n`,label:`Task success with n dependent steps at per-step success p`},{value:`60-80%`,label:`Share of agent steps that are often mechanical in practice`},{value:`1-5%`,label:`Typical exploration slice sent to the strong model for fresh labels`}]}),`
`,t.jsx(n.p,{children:`These are typical ranges, not benchmarks. Measure them on your own traces.`}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`step-roles-inside-an-agent`,children:`Step roles inside an agent`}),`
`,t.jsxs(n.p,{children:[`Most agent architectures, whatever the framework, decompose into a small set of roles. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent Workflow Patterns`}),` for the patterns themselves.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Role`}),t.jsx(n.th,{children:`What it does`}),t.jsx(n.th,{children:`Difficulty`}),t.jsx(n.th,{children:`Typical model choice`}),t.jsx(n.th,{children:`Best verification signal`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Planner`}),t.jsx(n.td,{children:`Decomposes the task, chooses strategy`}),t.jsx(n.td,{children:`High, open-ended`}),t.jsx(n.td,{children:`Frontier, higher reasoning effort`}),t.jsx(n.td,{children:`Plan critique, later task outcome`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Executor`}),t.jsx(n.td,{children:`Picks the next tool and its arguments`}),t.jsx(n.td,{children:`Medium, repetitive`}),t.jsx(n.td,{children:`Mid-size or fine-tuned small`}),t.jsx(n.td,{children:`Schema validity, tool success`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extractor`}),t.jsx(n.td,{children:`Pulls fields out of tool output`}),t.jsx(n.td,{children:`Low, narrow`}),t.jsx(n.td,{children:`Small or fine-tuned small`}),t.jsx(n.td,{children:`Schema plus rule checks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Summariser`}),t.jsx(n.td,{children:`Compresses tool output into memory`}),t.jsx(n.td,{children:`Low to medium`}),t.jsx(n.td,{children:`Small`}),t.jsx(n.td,{children:`Length, coverage checks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verifier`}),t.jsx(n.td,{children:`Judges whether the result satisfies the goal`}),t.jsx(n.td,{children:`Medium to high`}),t.jsx(n.td,{children:`Different family than the executor`}),t.jsx(n.td,{children:`Agreement with tests or humans`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Responder`}),t.jsx(n.td,{children:`Writes the final user-facing answer`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Mid-size, brand-tuned`}),t.jsx(n.td,{children:`Guardrails, judge score`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Per-step model selection: each role gets its own tier list
flowchart LR
  T["Task"] --> P["Planner"]
  P --> X["Executor loop"]
  X --> E["Extractor"]
  E --> X
  X --> V["Verifier"]
  V -->|"pass"| R["Responder"]
  V -->|"fail"| P
  subgraph Tiers["Model tiers"]
    L["Frontier model"]
    M["Mid-size model"]
    S["Small tuned model"]
  end
  P -.-> L
  X -.-> M
  E -.-> S
  V -.-> L
  R -.-> M
`})}),`
`,t.jsxs(n.p,{children:[`A useful rule: the `,t.jsx(n.strong,{children:`planner and verifier`}),` carry most of the task's quality, so they are the last place to economise. The `,t.jsx(n.strong,{children:`executor and extractor`}),` carry most of the call volume, so they are the first.`]}),`
`,t.jsx(n.h3,{id:`router-types`,children:`Router types`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Router`}),t.jsx(n.th,{children:`How it decides`}),t.jsx(n.th,{children:`Latency added`}),t.jsx(n.th,{children:`Needs labels`}),t.jsx(n.th,{children:`Strength`}),t.jsx(n.th,{children:`Weakness`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rules`}),t.jsx(n.td,{children:`Step role, input length, tenant plan, tool name`}),t.jsx(n.td,{children:`~0`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Predictable, debuggable`}),t.jsx(n.td,{children:`Coarse, no notion of difficulty`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Classifier`}),t.jsx(n.td,{children:`Small encoder predicts difficulty or best tier`}),t.jsx(n.td,{children:`1-10 ms`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Cheap, accurate on stable traffic`}),t.jsx(n.td,{children:`Needs retraining on drift`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Embedding kNN`}),t.jsx(n.td,{children:`Find nearest labelled examples, vote on tier`}),t.jsx(n.td,{children:`5-20 ms`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No training, easy to update`}),t.jsx(n.td,{children:`Index upkeep, weak on novel inputs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LLM router`}),t.jsx(n.td,{children:`A small LLM reads the request and picks a tier`}),t.jsx(n.td,{children:`100-500 ms`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Handles nuance, explainable`}),t.jsx(n.td,{children:`Adds a model call to every step`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Learned router`}),t.jsx(n.td,{children:`Trained on pairwise preference or outcome data`}),t.jsx(n.td,{children:`1-20 ms`}),t.jsx(n.td,{children:`Yes, many`}),t.jsx(n.td,{children:`Best quality vs cost when data exists`}),t.jsx(n.td,{children:`Data hungry, opaque`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Rules`}),` are the right start. Route by step role, then by obvious features: long context goes to long-context models, a tool that requires precise JSON goes to a model with strong structured output.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Classifiers`}),` predict a target such as "will the small model's output pass the verifier for this step". The label comes from your traces, which is why logging the verification result for every step is non-negotiable.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Embedding kNN`}),` keeps a vector index of past steps labelled with the cheapest tier that succeeded. At inference, embed the step input, retrieve the `,t.jsx(n.code,{children:`k`}),` nearest neighbours and take the cheapest tier that succeeded for a large enough fraction of them.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Learned routers`}),` generalise this: train a model to predict the quality gap between a strong and a weak model for a given input, then route to the strong model only when the predicted gap exceeds a threshold. Open-source research projects such as RouteLLM explore this using preference data. Treat published savings as a hint and validate on your own evals.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import numpy as np

class KnnRouter:
    """Route a step to the cheapest tier that succeeded for similar past steps."""

    def __init__(self, index, tiers=("small", "mid", "large"), k=20, min_success=0.9):
        self.index, self.tiers, self.k, self.min_success = index, tiers, k, min_success

    def route(self, step_role: str, step_input: str) -> str:
        if step_role in ("planner", "verifier"):
            return "large"                                   # rules first
        vec = embed(f"{step_role}\\n{step_input}")
        hits = self.index.search(vec, k=self.k, filter={"role": step_role})
        if len(hits) < self.k // 2:
            return "large"                                   # novel input, be safe
        for tier in self.tiers:
            outcomes = [h.payload["success"][tier] for h in hits
                        if tier in h.payload["success"]]
            if len(outcomes) >= 5 and np.mean(outcomes) >= self.min_success:
                return tier
        return self.tiers[-1]
`})}),`
`,t.jsx(n.h3,{id:`cascades-and-verification-signals`,children:`Cascades and verification signals`}),`
`,t.jsxs(n.p,{children:[`A cascade is only as good as its `,t.jsx(n.strong,{children:`check`}),`. The check must be cheap relative to the strong model and must catch most wrong outputs.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Signal`}),t.jsx(n.th,{children:`Cost`}),t.jsx(n.th,{children:`What it catches`}),t.jsx(n.th,{children:`What it misses`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Schema and type validation`}),t.jsx(n.td,{children:`~0`}),t.jsx(n.td,{children:`Malformed tool calls, missing fields`}),t.jsx(n.td,{children:`Valid but wrong values`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool execution result`}),t.jsx(n.td,{children:`One tool call`}),t.jsx(n.td,{children:`Bad IDs, failing queries, permission errors`}),t.jsx(n.td,{children:`Wrong but successful actions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Token log probabilities`}),t.jsx(n.td,{children:`~0 if exposed`}),t.jsx(n.td,{children:`Low-confidence spans`}),t.jsx(n.td,{children:`Confidently wrong answers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Self-consistency`}),t.jsx(n.td,{children:`k extra samples`}),t.jsx(n.td,{children:`Unstable answers`}),t.jsx(n.td,{children:`Consistent systematic errors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verifier model`}),t.jsx(n.td,{children:`One extra call`}),t.jsx(n.td,{children:`Semantic errors against the goal`}),t.jsx(n.td,{children:`Errors it shares with the generator`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tests or business rules`}),t.jsx(n.td,{children:`Varies`}),t.jsx(n.td,{children:`Hard correctness for code, maths, totals`}),t.jsx(n.td,{children:`Anything untested`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Prefer signals that come from the `,t.jsx(n.strong,{children:`environment`}),` (tests, tool results, database constraints) over signals from `,t.jsx(n.strong,{children:`models`}),`, because environment signals do not share the generator's blind spots. When you must use a model verifier, use a different model family than the generator.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cascade for one executor step with an environment check and a verifier
sequenceDiagram
  participant O as Orchestrator
  participant S as Small model
  participant C as Checks
  participant L as Large model
  O->>S: next action for step 4
  S-->>O: tool call lookup_order
  O->>C: schema, dry-run, logprob
  alt checks pass and confidence high
    C-->>O: accept
  else any check fails
    C-->>O: escalate
    O->>L: same step plus failure reason
    L-->>O: corrected tool call
  end
  O->>O: log tier, signals, outcome
`})}),`
`,t.jsxs(n.p,{children:[`Passing the failure reason ("argument `,t.jsx(n.code,{children:`order_id`}),` did not match pattern") to the larger model often lets it fix the step faster than starting from scratch.`]}),`
`,t.jsx(n.h3,{id:`the-expected-cost-maths`,children:`The expected-cost maths`}),`
`,t.jsxs(n.p,{children:[`For a two-tier cascade with small cost `,t.jsx(n.code,{children:`c_s`}),`, check cost `,t.jsx(n.code,{children:`c_v`}),`, large cost `,t.jsx(n.code,{children:`c_L`}),` and escalation rate `,t.jsx(n.code,{children:`e`}),`:`]}),`
`,t.jsx(n.p,{children:t.jsx(n.code,{children:`E[cost] = c_s + c_v + e * c_L`})}),`
`,t.jsxs(n.p,{children:[`The cascade beats always-large when `,t.jsx(n.code,{children:`c_s + c_v + e * c_L`}),` is less than `,t.jsx(n.code,{children:`c_L`}),`, so `,t.jsx(n.code,{children:`e`}),` must be below `,t.jsx(n.code,{children:`1 - (c_s + c_v) / c_L`}),`. With `,t.jsx(n.code,{children:`c_s = 1`}),`, `,t.jsx(n.code,{children:`c_v = 0.5`}),`, `,t.jsx(n.code,{children:`c_L = 15`}),`, the break-even escalation rate is 90%. Cost is rarely the problem; `,t.jsx(n.strong,{children:`quality`}),` is.`]}),`
`,t.jsxs(n.p,{children:[`Quality of the cascade depends on the `,t.jsx(n.strong,{children:`false accept rate`}),` `,t.jsx(n.code,{children:`f`}),`: the fraction of all requests where the small model was wrong but the check passed.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`quality = q_L - f`}),`, roughly, if the large model is right with probability `,t.jsx(n.code,{children:`q_L`}),` and everything escalated is handled by it.`]}),`
`,t.jsx(n.p,{children:`Now apply it to an agent. Assume a task of 10 executor steps.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Setup`}),t.jsx(n.th,{children:`Cost per step`}),t.jsx(n.th,{children:`Per-step success`}),t.jsx(n.th,{children:`Task success (p^10)`}),t.jsx(n.th,{children:`Model cost per task`}),t.jsx(n.th,{children:`Expected cost, failure = 400`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Always large`}),t.jsx(n.td,{children:`15`}),t.jsx(n.td,{children:`0.99`}),t.jsx(n.td,{children:`0.904`}),t.jsx(n.td,{children:`150`}),t.jsx(n.td,{children:`188`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Always small`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`0.93`}),t.jsx(n.td,{children:`0.484`}),t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`216`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cascade, f = 0.005, e = 0.2`}),t.jsx(n.td,{children:`1 + 0.5 + 0.2 x 15 = 4.5`}),t.jsx(n.td,{children:`0.985`}),t.jsx(n.td,{children:`0.860`}),t.jsx(n.td,{children:`45`}),t.jsx(n.td,{children:`101`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cascade, f = 0.03, e = 0.1`}),t.jsx(n.td,{children:`1 + 0.5 + 0.1 x 15 = 3.0`}),t.jsx(n.td,{children:`0.96`}),t.jsx(n.td,{children:`0.665`}),t.jsx(n.td,{children:`30`}),t.jsx(n.td,{children:`164`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Judged on model cost alone, always-small and the loose cascade look best. Once a failed task is priced (here 400 units, for example a human handoff), always-small becomes the most expensive option and the tight cascade wins clearly. Always price the `,t.jsx(n.strong,{children:`failure`}),`, not just the tokens:`]}),`
`,t.jsx(n.p,{children:t.jsx(n.code,{children:`cost per task = model cost + (1 - success) * failure cost`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def cascade_economics(c_s, c_v, c_l, esc_rate, false_accept, q_large, steps, failure_cost):
    per_step_cost = c_s + c_v + esc_rate * c_l
    per_step_success = q_large - false_accept
    task_success = per_step_success ** steps
    expected = steps * per_step_cost + (1 - task_success) * failure_cost
    return {"per_step_cost": per_step_cost, "task_success": round(task_success, 3),
            "expected_cost_per_task": round(expected, 1)}

for f, e in [(0.005, 0.2), (0.03, 0.1)]:
    print(f, e, cascade_economics(1, 0.5, 15, e, f, 0.99, 10, failure_cost=400))
# 0.005 0.2 -> task_success 0.86, expected ~101
# 0.03  0.1 -> task_success 0.665, expected ~164
`})}),`
`,t.jsx(n.h3,{id:`calibrating-the-threshold`,children:`Calibrating the threshold`}),`
`,t.jsx(n.p,{children:`Confidence scores are rarely calibrated out of the box. Pick thresholds on a held-out set of logged steps where you know the right answer (from the large model, tests or humans).`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Collect a few thousand steps per role with the small model's output, its confidence signal and a correctness label.`}),`
`,t.jsx(n.li,{children:`Sweep the threshold. For each value compute escalation rate and false accept rate.`}),`
`,t.jsxs(n.li,{children:[`Choose the threshold that meets a `,t.jsx(n.strong,{children:`false accept budget`}),` (for example, at most 0.5% of steps), not the one that minimises cost.`]}),`
`,t.jsx(n.li,{children:`Re-run monthly and whenever any model in the cascade changes.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def pick_threshold(scores, correct, max_false_accept=0.005):
    """scores: small-model confidence per step. correct: bool label per step."""
    best = None
    for t in sorted(set(scores)):
        accept = [s >= t for s in scores]
        false_acc = sum(a and not c for a, c in zip(accept, correct)) / len(scores)
        esc = 1 - sum(accept) / len(scores)
        if false_acc <= max_false_accept and (best is None or esc < best[1]):
            best = (t, esc, false_acc)
    return best   # (threshold, escalation_rate, false_accept_rate)
`})}),`
`,t.jsx(n.h3,{id:`routing-and-caching-interact`,children:`Routing and caching interact`}),`
`,t.jsxs(n.p,{children:[`Switching models mid-conversation throws away the `,t.jsx(n.strong,{children:`prompt cache`}),`: caches are per model, so a planner prefix cached on the large model gives no discount on the small one. Two practical rules follow. Keep each role on a stable model within one task so its prefix stays warm, and do not route individual steps of a long shared context back and forth. See `,t.jsx(n.a,{href:`#/agentic-ai/prompt-context-caching`,children:`Prompt & Context Caching`}),`.`]}),`
`,t.jsx(n.h2,{id:`distilling-an-expensive-agent-from-traces`,children:`Distilling an expensive agent from traces`}),`
`,t.jsxs(n.p,{children:[`Once the large-model agent has run in production for a while, its traces are a training set. The goal is not to replace the large model everywhere, but to make a small model good enough for the `,t.jsx(n.strong,{children:`common steps`}),` so the cascade escalates less.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log everything per step`}),`: role, input state, tools offered, model output, tool result, verification result, final task outcome, user feedback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filter by outcome`}),`: keep steps from trajectories that succeeded and whose step-level checks passed. Drop loops, retries and steps the verifier flagged.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Turn trajectories into per-step examples`}),`: input is the state the model saw, target is the action it took. Mask loss on tool outputs so the student learns actions, not observations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stratify`}),` by role and tool so rare but important actions are not drowned out by the most common tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Train`}),` a LoRA adapter on a small model per role. See `,t.jsx(n.a,{href:`#/agentic-ai/fine-tuning-agents`,children:`Fine-tuning Models for Agents & Tool Use`}),` for the training recipes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Insert the student as the first cascade tier`}),`, with the teacher as fallback. Measure escalation rate and false accepts in shadow before taking traffic.`]}),`
`]}),`
`,t.jsx(l,{title:`From expensive agent to distilled cascade`,height:360,nodes:[{id:`agent`,label:`Agent runtime`,sub:`large model today`,x:12,y:50,kind:`service`},{id:`traces`,label:`Trace store`,sub:`per-step logs`,x:38,y:18,kind:`db`},{id:`filter`,label:`Curation job`,sub:`outcome filter`,x:38,y:82,kind:`worker`},{id:`train`,label:`Trainer`,sub:`LoRA per role`,x:64,y:50,kind:`worker`},{id:`eval`,label:`Router eval`,sub:`cost vs quality`,x:88,y:18,kind:`worker`},{id:`small`,label:`Student model`,sub:`tier 1`,x:88,y:82,kind:`service`}],steps:[{from:`agent`,to:`traces`,label:`2M steps over 30 days`,detail:`Every step logs role, input state, tool call, tool result, verifier verdict and the final task outcome. Without outcome labels there is nothing to distil.`},{from:`traces`,to:`filter`,label:`successful trajectories only`,detail:`Keep trajectories that completed and were not reverted by the user. Drop steps the verifier flagged and collapse retry loops.`},{from:`filter`,to:`filter`,label:`stratify by role and tool`,tone:`warn`,detail:`One tool may be 60 percent of steps. Cap examples per tool so rare actions such as refunds stay represented.`},{from:`filter`,to:`train`,label:`80k executor examples`,detail:`Each example is the state the model saw and the action it took. Loss is masked on tool outputs.`},{from:`train`,to:`eval`,label:`student adapter v1`,detail:`Offline: per-step action accuracy against the teacher and task success on replayed environments.`},{from:`eval`,to:`eval`,label:`sweep thresholds`,detail:`Plot escalation rate against false accept rate. Choose the threshold that meets the false accept budget.`},{from:`eval`,to:`small`,label:`deploy as tier 1 in shadow`,tone:`ok`,detail:`The student runs alongside the teacher. Agreement and would-be false accepts are measured on live traffic before any user sees its output.`},{from:`small`,to:`agent`,label:`canary: 70 percent handled by student`,tone:`ok`,detail:`The student handles most executor steps, the teacher only the escalations. Exploration traffic keeps feeding fresh labels.`}]}),`
`,t.jsx(n.p,{children:`Check the teacher provider's terms of service before training on its outputs; some restrict using outputs to build competing models.`}),`
`,t.jsx(n.h2,{id:`evaluating-routers`,children:`Evaluating routers`}),`
`,t.jsx(n.h3,{id:`quality-vs-cost-curves`,children:`Quality vs cost curves`}),`
`,t.jsx(n.p,{children:`Plot quality (task success or judge score) on the y axis against average cost on the x axis. Sweep the router threshold to trace a curve. Then add three reference points:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always small`}),` and `,t.jsx(n.strong,{children:`always large`}),`: the two ends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Random mix`}),`: route a random fraction to the large model. Its curve is the straight line between the two ends. A router that does not beat this line is useless.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Oracle`}),`: route to the small model whenever it would have been right. This is the upper bound and tells you how much headroom routing has.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% How to read a router evaluation
flowchart LR
  A["Always small: cheap, low quality"] --> RND["Random mix: straight line"]
  RND --> B["Always large: expensive, high quality"]
  A --> RT["Your router curve"]
  RT --> B
  A --> OR["Oracle: upper bound"]
  OR --> B
  RT -.->|"gap shows headroom"| OR
`})}),`
`,t.jsx(n.p,{children:`A common single-number summary is the cost needed to reach a target fraction of the large model's quality, for example "95% of always-large quality at 35% of its cost".`}),`
`,t.jsx(n.h3,{id:`offline-vs-online`,children:`Offline vs online`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline`}),`: replay logged steps where you have labels for both tiers. Cheap, but biased: you only have large-model labels for steps that were escalated.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Counterfactual gap`}),`: fix it by sending a small random `,t.jsx(n.strong,{children:`exploration`}),` slice (1 to 5%) of steps to both tiers regardless of the router. That slice gives unbiased labels for retraining and for estimating false accepts. This is the same idea as exploration in contextual bandits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online`}),`: A/B test the routed system on task success, handoff rate, user feedback and cost per successful task.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`drift-and-retraining`,children:`Drift and retraining`}),`
`,t.jsx(n.p,{children:`Routers learn the traffic they were trained on. They degrade when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Traffic mix changes`}),`: a new customer, a new product feature, a new language.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools change`}),`: a new tool or a changed schema makes old routing labels meaningless for that tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Models change`}),`: a provider updates a model, or you upgrade the small tier, shifting both accuracy and confidence calibration.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of a router or cascade threshold
stateDiagram-v2
  [*] --> Shadow
  Shadow --> Canary: offline curve beats random mix
  Canary --> Live: online success within budget
  Live --> Drifting: escalation or false accept moves
  Drifting --> Retrain: alert fires
  Retrain --> Shadow: new router version
  Live --> Retrain: any model in cascade changes
`})}),`
`,t.jsxs(n.p,{children:[`Monitor per role and per tool: escalation rate, false accept rate on the exploration slice, downstream "accepted then failed" rate (the task failed after a step the small model handled), and cost per successful task. A sudden `,t.jsx(n.strong,{children:`drop`}),` in escalation rate is as suspicious as a rise: it may mean the confidence signal broke.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` commonly use a strong model for planning and multi-file edits and a faster model for search, file summarisation and applying edits. Several commercial coding tools describe a separate fast model for applying or completing edits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer support agents`}),` route intent classification and entity extraction to small fine-tuned models and keep a large model for policy reasoning and the final answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Research on learned routers`}),`, such as the open-source RouteLLM project, trains routers on human preference data to decide when a weaker model is good enough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM gateways`}),` such as LiteLLM and cloud AI gateways expose routing rules and fallbacks, which teams combine with their own per-step routing inside the agent.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Large cost reduction on high-volume mechanical steps`,`Lower latency on the hot path with small models`,`Distillation turns production traces into a compounding asset`,`Fallback tier gives graceful degradation if one provider is down`],cons:[`Compounding errors make small per-step drops costly at task level`,`Verification signals can share blind spots with the generator`,`Escalated steps pay twice and wait longer`,`Routers drift and need labels, monitoring and retraining`,`Model switching breaks prompt caches and changes tool-call formats`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when volume is high, step roles are clearly separable, and you have a cheap, reliable check (schemas, tool results, tests).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` distillation when one role dominates volume and its inputs are stable enough to learn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` per-step routing for low-volume, high-stakes agents where the engineering cost exceeds the savings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` cascades when no good check exists; you will either escalate everything or accept bad outputs silently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid`}),` routing the planner to a small model to save money. The planner sets up every later step.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Start with `,t.jsx(n.strong,{children:`rules by step role`}),`, then add a learned router only where volume justifies it.`]}),`
`,t.jsxs(n.li,{children:[`Log the `,t.jsx(n.strong,{children:`verification verdict and task outcome`}),` for every step from day one. They are your router's training labels.`]}),`
`,t.jsxs(n.li,{children:[`Set a `,t.jsx(n.strong,{children:`false accept budget`}),` per role and choose thresholds against it.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`different model family`}),` for verifiers than for generators.`]}),`
`,t.jsxs(n.li,{children:[`Keep an `,t.jsx(n.strong,{children:`exploration slice`}),` to both tiers to get unbiased labels.`]}),`
`,t.jsxs(n.li,{children:[`Measure `,t.jsx(n.strong,{children:`cost per successful task`}),`, including the cost of failures and human handoffs.`]}),`
`,t.jsx(n.li,{children:`Normalise tool-call formats behind an adapter layer so switching models does not break parsing.`}),`
`,t.jsx(n.li,{children:`Version routers like models: data snapshot, thresholds, eval report, rollback path.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluating each model alone`}),` instead of the routed system on the real traffic mix.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimising cost per call`}),` while task success drops because of compounding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trusting log probabilities`}),` as calibrated probabilities; they are often over-confident, especially after fine-tuning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-verification`}),`: asking the same small model whether its own output is right.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Biased retraining data`}),` that only contains large-model labels for escalated steps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache thrash`}),`: alternating models on a long shared prefix loses all prompt-cache savings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silent provider updates`}),` shifting calibration with no alert.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning effort as a routing dimension`}),`: many providers expose a reasoning effort or thinking budget setting, so routing now picks a model and an effort level. Low effort on mechanical steps and high effort on planning is a common pattern.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model families with several sizes`}),` sharing tokenizer and tool-call format make cascades within a family easier.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Learned routers as products`}),`: gateways and platforms increasingly offer automatic routing, usually trained on aggregate data; you still need your own evals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distillation pipelines in hosted platforms`}),`: some providers let you store production completions and fine-tune a smaller model on them directly.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Routing`,tagline:`Decide before the call`,points:[`One model call per step`,`Adds router latency only`,`Quality depends on router accuracy`,`Needs labelled traces to train`]},{title:`Cascade`,tagline:`Try cheap, then check`,points:[`One or two calls per step`,`Escalations pay twice in cost and time`,`Quality depends on the check`,`Works with no router training`]},{title:`Distillation`,tagline:`Make the cheap tier better`,points:[`Training, not inference-time logic`,`Lowers escalation rate over time`,`Needs outcome-labelled traces`,`Must be redone when tasks drift`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`hospital triage desk`}),`. A nurse (router) decides who sees a junior doctor and who sees a specialist. Junior doctors handle most cases, but every diagnosis is checked against test results (verification), and anything unclear is referred up (cascade). Over time the specialists teach the juniors from real case files (distillation), and the triage rules are reviewed when a new kind of patient starts arriving (drift).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How would you decide which model handles each step of an agent?`,children:t.jsxs(n.p,{children:[`Start from `,t.jsx(n.strong,{children:`step roles`}),`: planner, executor, extractor, summariser, verifier, responder. Map each to a default tier by difficulty and volume: frontier for planner and verifier, mid or small tuned models for executor and extractor. Then refine with data: log every step with its verification result and final outcome, and for each role measure the cheapest tier whose step success keeps task success within budget. Use rules first, then a classifier or kNN router only for high-volume roles where the data supports it.`]})}),`
`,t.jsx(c,{q:`Why is cost per successful task the right metric rather than cost per call?`,children:t.jsxs(n.p,{children:[`Because agents chain dependent steps, task success is roughly the product of step success rates. A small drop in step accuracy compounds: 0.99 to 0.96 over 10 steps moves task success from about 90% to about 66%. Failed tasks cost retries, human handoffs and user trust. So `,t.jsx(n.code,{children:`cost per task = model cost + (1 - success) x failure cost`}),`, and you optimise that, not tokens per call.`]})}),`
`,t.jsx(c,{q:`Walk through the expected-cost maths of a two-tier cascade.`,children:t.jsxs(n.p,{children:[`Expected cost is `,t.jsx(n.code,{children:`c_s + c_v + e x c_L`}),`, with small cost, check cost, escalation rate and large cost. With `,t.jsx(n.code,{children:`c_s = 1`}),`, `,t.jsx(n.code,{children:`c_v = 0.5`}),`, `,t.jsx(n.code,{children:`c_L = 15`}),` and `,t.jsx(n.code,{children:`e = 0.2`}),`, that is 4.5 versus 15 for always-large. Break-even escalation is `,t.jsx(n.code,{children:`1 - (c_s + c_v) / c_L`}),`, here 90%, so cost is rarely the problem. The real constraint is the `,t.jsx(n.strong,{children:`false accept rate`}),`: wrong small-model outputs that pass the check. Quality is roughly the large model's quality minus false accepts, so choose the threshold to meet a false accept budget.`]})}),`
`,t.jsx(c,{q:`What verification signals would you use for a cascade on tool calls?`,children:t.jsxs(n.p,{children:[`In order of preference: `,t.jsx(n.strong,{children:`schema and type validation`}),` (free), `,t.jsx(n.strong,{children:`dry-run or actual tool execution`}),` (catches bad IDs and permissions), `,t.jsx(n.strong,{children:`business rules`}),` (amounts, ranges, allowed transitions), `,t.jsx(n.strong,{children:`token log probabilities`}),` on argument tokens if exposed, `,t.jsx(n.strong,{children:`self-consistency`}),` across a few samples, and a `,t.jsx(n.strong,{children:`verifier model`}),` from a different family. Environment signals beat model signals because they do not share the generator's blind spots.`]})}),`
`,t.jsx(c,{q:`How do you evaluate a router offline without bias?`,children:t.jsxs(n.p,{children:[`Logged data only has large-model labels for escalated steps, so offline replay is biased toward cases the old router thought were hard. Fix this with an `,t.jsx(n.strong,{children:`exploration slice`}),`: a small random percentage of steps go to both tiers regardless of routing. Use that slice to build quality vs cost curves, compare with always-small, always-large, random mix and oracle, and report cost at a target quality level.`]})}),`
`,t.jsx(c,{q:`How do you distil an expensive agent into a smaller model?`,children:t.jsx(n.p,{children:`Log per-step state, action, tool result, verifier verdict and final outcome. Keep steps from successful trajectories that passed checks, drop loops and retries, convert to state-to-action examples with loss masked on tool outputs, stratify by tool, and train a LoRA adapter per role on a small model. Deploy it as tier 1 of a cascade with the teacher as fallback, in shadow first, and track escalation and false accept rates. Check the teacher's terms of service.`})}),`
`,t.jsx(c,{q:`What causes router drift and how do you detect it?`,children:t.jsx(n.p,{children:`Traffic mix changes, new or changed tools, and model updates that shift accuracy or calibration. Detect with per-role and per-tool dashboards of escalation rate, false accept rate on the exploration slice, accepted-then-failed rate and cost per successful task. A sudden drop in escalations is as suspicious as a rise. Retrain on a schedule and on any model change, through the same shadow and canary process as a model release.`})}),`
`,t.jsx(c,{q:`What breaks when you switch models in the middle of an agent run?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Prompt caches`}),` are per model, so you lose cached prefixes and pay full price and full prefill latency. `,t.jsx(n.strong,{children:`Tool-call formats`}),` and parallel tool call support differ, so parsers break unless normalised. `,t.jsx(n.strong,{children:`Context windows`}),` differ, so a long history may not fit. `,t.jsx(n.strong,{children:`Behaviour`}),` differs, so the plan written by one model may be interpreted differently by another. Keep roles on stable models within a task and normalise formats behind an adapter.`]})}),`
`,t.jsx(c,{q:`Would you ever route the planner to a small model?`,children:t.jsx(n.p,{children:`Rarely, and only for well-understood task types where the plan is close to a template, such as a fixed three-step lookup. In that case it is often better to remove the planner entirely and use a deterministic workflow. For open-ended tasks the planner's errors propagate to every later step, so it is the worst place to save money.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Route `,t.jsx(n.strong,{children:`per step`}),`, not per request. Use rules by role first, cascades with `,t.jsx(n.strong,{children:`environment-based checks`}),`, thresholds chosen against a `,t.jsx(n.strong,{children:`false accept budget`}),`, and measure `,t.jsx(n.strong,{children:`cost per successful task`}),` because errors compound. Distil successful traces into a cheap first tier, keep an exploration slice for unbiased labels, and treat routers as models that drift and need retraining.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};