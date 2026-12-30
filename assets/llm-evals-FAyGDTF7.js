import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Evaluating LLM Applications`,summary:`Evals are the unit tests of AI: golden datasets, offline and online evaluation, reference-based metrics, LLM-as-judge and its biases, human review, prompt regression tests in CI, A/B tests, and an eval flywheel built from production traces.`,level:`Intermediate`,tags:[`evals`,`LLM-as-judge`,`golden dataset`,`regression testing`,`A/B testing`,`RAG evaluation`,`faithfulness`,`human review`,`observability`,`CI`],order:8};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`LLM outputs are non-deterministic and open-ended, so you cannot trust a change by reading three examples. `,t.jsx(n.strong,{children:`Evals`}),` are automated tests that score your application on a fixed `,t.jsx(n.strong,{children:`golden dataset`}),` (offline) and on sampled live traffic (online). Use `,t.jsx(n.strong,{children:`code checks`}),` where you can (schema valid, exact match, tests pass), `,t.jsx(n.strong,{children:`LLM-as-judge`}),` with a clear rubric where you must (calibrated against humans), and `,t.jsx(n.strong,{children:`human review`}),` for the hard cases. Run evals in `,t.jsx(n.strong,{children:`CI`}),` on every prompt or model change, and grow the dataset from `,t.jsx(n.strong,{children:`production failures`}),`: that loop is the eval flywheel.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`eval`}),` is a repeatable measurement of how well an LLM application performs a task. It has three parts:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dataset`}),`: inputs (and often reference outputs or labels) that represent real usage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task`}),`: the system under test, run on each input: a prompt, a RAG pipeline, an agent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scorers`}),`: functions that grade each output, from exact-match code to an LLM judge to a human.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Aggregated scores, sliced by category, tell you whether a change made things better or worse.`}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`Traditional software has deterministic outputs and unit tests. LLM applications have:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-determinism`}),`: the same input can give different outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open-ended outputs`}),`: many correct answers, no single expected string.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fragility`}),`: a one-word prompt change or a model upgrade can fix one case and break ten others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silent failures`}),`: wrong answers look as fluent as right ones.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Without evals, teams ship on "vibes" and discover regressions from users. With evals, a prompt change is like a code change: it runs against a suite and is merged only if scores hold. That is why evals are commonly described as the `,t.jsx(n.strong,{children:`unit tests of AI`}),`, and why interviewers for AI roles often ask how you would measure quality before asking how you would build.`]}),`
`,t.jsx(o,{items:[{value:`50-200`,label:`Examples for a useful first golden set`},{value:`1000+`,label:`Examples for fine-grained comparisons between close variants`},{value:`1-5%`,label:`Common sampling rate of production traffic for online judging`},{value:`0.7-0.9`,label:`Rough target agreement between an LLM judge and humans before trusting it`},{value:`minutes`,label:`Target CI eval run time so developers actually run it`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Offline
    GD[("Golden dataset")] --> RUN["Run app version"]
    RUN --> SC["Scorers"]
    SC --> REP["Report and diff vs baseline"]
  end
  subgraph Online
    PROD["Production traffic"] --> TR[("Traces")]
    TR --> SAMP["Sample"]
    SAMP --> OJ["Online judges and feedback"]
    OJ --> DASH["Dashboards and alerts"]
  end
  OJ --> TRI["Triage failures"]
  TRI --> GD
  REP --> GATE{"Ship?"}
`})}),`
`,t.jsx(n.h3,{id:`golden-datasets`,children:`Golden datasets`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`golden dataset`}),` is a curated, versioned set of examples you trust.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sources`}),`: real production queries (best), queries written by domain experts, edge cases from bug reports, adversarial inputs, and synthetic examples generated by an LLM and reviewed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contents`}),`: input, optional context (for example chat history), and either a `,t.jsx(n.strong,{children:`reference answer`}),`, `,t.jsx(n.strong,{children:`labels`}),` (expected class, expected tool call), or `,t.jsx(n.strong,{children:`criteria`}),` (must mention X, must not promise Y).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coverage`}),`: tag examples by category (intent, language, difficulty, customer tier) so you can slice scores. A 2 percent overall gain can hide a 20 percent drop in one category.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hygiene`}),`: version it, remove PII, never train on it, and keep a `,t.jsx(n.strong,{children:`held-out`}),` subset nobody tunes against.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`- id: refund-017
  tags: [refunds, eu, edge-case]
  input: "I bought it 20 days ago in Germany, can I still return it?"
  context:
    customer_region: DE
  reference: "Yes. EU customers can return within 30 days of delivery."
  must_include: ["30 days"]
  must_not_include: ["14 days"]
  expected_tool: lookup_order
`})}),`
`,t.jsx(n.h3,{id:`offline-vs-online-evals`,children:`Offline vs online evals`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Offline evals`}),t.jsx(n.th,{children:`Online evals`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data`}),t.jsx(n.td,{children:`Fixed golden dataset`}),t.jsx(n.td,{children:`Live production traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`When`}),t.jsx(n.td,{children:`Before release, in CI`}),t.jsx(n.td,{children:`After release, continuously`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ground truth`}),t.jsx(n.td,{children:`Often available`}),t.jsx(n.td,{children:`Usually not; use judges and feedback`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Purpose`}),t.jsx(n.td,{children:`Catch regressions, compare variants`}),t.jsx(n.td,{children:`Detect drift, find new failure types, measure business impact`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Speed`}),t.jsx(n.td,{children:`Minutes, repeatable`}),t.jsx(n.td,{children:`Continuous, noisy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Accuracy, faithfulness, schema validity`}),t.jsx(n.td,{children:`Thumbs up rate, escalation rate, judge scores on samples, latency, cost`})]})]})]}),`
`,t.jsx(n.p,{children:`You need both. Offline evals are the gate; online evals tell you whether the gate measures the right things.`}),`
`,t.jsx(n.h3,{id:`scorer-types`,children:`Scorer types`}),`
`,t.jsx(n.p,{children:`From cheapest and most reliable to most flexible:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deterministic code checks`}),`: JSON parses, schema validates, regex matches, required fields present, length limits, forbidden phrases absent, SQL executes, code compiles and `,t.jsx(n.strong,{children:`tests pass`}),`. Use these wherever possible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reference-based metrics`}),`: compare to a reference answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model-based metrics`}),`: embedding similarity, classifiers (toxicity, PII), and `,t.jsx(n.strong,{children:`LLM-as-judge`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human review`}),`: experts score or compare outputs.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`reference-based-metrics`,children:`Reference-based metrics`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`What it measures`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Limitation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exact match`}),t.jsx(n.td,{children:`Output equals reference`}),t.jsx(n.td,{children:`Classification, extraction, short answers`}),t.jsx(n.td,{children:`Too strict for free text`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Precision, recall, F1`}),t.jsx(n.td,{children:`Overlap of predicted vs expected labels or fields`}),t.jsx(n.td,{children:`Classification, extraction, tool selection`}),t.jsx(n.td,{children:`Needs labels`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`BLEU, ROUGE`}),t.jsx(n.td,{children:`N-gram overlap with reference`}),t.jsx(n.td,{children:`Translation, summarisation (historically)`}),t.jsx(n.td,{children:`Poor correlation with quality for open-ended LLM output`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Embedding similarity`}),t.jsx(n.td,{children:`Semantic closeness to reference`}),t.jsx(n.td,{children:`Paraphrase-tolerant answers`}),t.jsx(n.td,{children:`Similar wording can hide wrong facts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pass@k`}),t.jsx(n.td,{children:`Fraction of problems solved within k attempts`}),t.jsx(n.td,{children:`Code generation`}),t.jsx(n.td,{children:`Needs executable tests`})]})]})]}),`
`,t.jsx(n.p,{children:`For open-ended generation, n-gram metrics such as BLEU and ROUGE correlate weakly with human judgement, which is why LLM-as-judge became common.`}),`
`,t.jsx(n.h3,{id:`llm-as-judge`,children:`LLM-as-judge`}),`
`,t.jsxs(n.p,{children:[`A strong model grades outputs using a `,t.jsx(n.strong,{children:`rubric`}),`. Common forms:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pointwise`}),`: score one output, for example pass or fail, or 1 to 5, against criteria.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pairwise`}),`: which of two outputs is better? Good for comparing prompt or model variants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reference-guided`}),`: grade an answer against a reference answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context-grounded`}),`: is every claim supported by the provided context (faithfulness)?`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`JUDGE = """You are grading a customer support answer.
Question: {question}
Retrieved policy: {context}
Answer: {answer}

Criteria:
1. Every factual claim is supported by the retrieved policy.
2. The answer addresses the question directly.
3. The answer does not promise anything the policy does not allow.

First explain your reasoning briefly, then output a JSON object:
{{"supported": true|false, "addresses_question": true|false,
  "overpromises": true|false}}"""

def judge(item, answer):
    out = judge_llm.complete(JUDGE.format(question=item.input,
                                          context=item.context,
                                          answer=answer), temperature=0)
    return parse_json(out)
`})}),`
`,t.jsx(n.h4,{id:`judge-biases`,children:`Judge biases`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Bias`}),t.jsx(n.th,{children:`What happens`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Position bias`}),t.jsx(n.td,{children:`Prefers the first (or second) answer in pairwise tests`}),t.jsx(n.td,{children:`Run both orders, count only consistent wins`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Verbosity bias`}),t.jsx(n.td,{children:`Prefers longer answers`}),t.jsx(n.td,{children:`Rubric that rewards concision, length-controlled comparisons`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Self-preference`}),t.jsx(n.td,{children:`Prefers outputs from its own model family`}),t.jsx(n.td,{children:`Use a different model family as judge, or several judges`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Leniency`}),t.jsx(n.td,{children:`Scores everything 4 out of 5`}),t.jsx(n.td,{children:`Binary pass or fail criteria, few-shot graded examples`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Format sensitivity`}),t.jsx(n.td,{children:`Swayed by confident tone or markdown`}),t.jsx(n.td,{children:`Explicit criteria about substance`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Weak domain knowledge`}),t.jsx(n.td,{children:`Cannot tell if a medical or legal claim is right`}),t.jsx(n.td,{children:`Reference answers, expert review`})]})]})]}),`
`,t.jsx(n.h4,{id:`calibrating-a-judge`,children:`Calibrating a judge`}),`
`,t.jsxs(n.p,{children:[`Treat the judge as a `,t.jsx(n.strong,{children:`model that needs its own eval`}),`:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Have humans label 100 to 300 outputs with the same rubric.`}),`
`,t.jsx(n.li,{children:`Run the judge on the same outputs.`}),`
`,t.jsx(n.li,{children:`Measure agreement (accuracy, Cohen's kappa, or precision and recall on the fail class).`}),`
`,t.jsx(n.li,{children:`Inspect disagreements, refine the rubric and few-shot examples, repeat.`}),`
`,t.jsx(n.li,{children:`Re-check periodically and whenever the judge model changes.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Prefer `,t.jsx(n.strong,{children:`binary, specific criteria`}),` ("does the answer state the refund window?") over vague scales ("rate helpfulness 1 to 10"). They are more reliable for both humans and judges.`]}),`
`,t.jsx(n.h3,{id:`human-review`,children:`Human review`}),`
`,t.jsx(n.p,{children:`Humans remain the ground truth for subjective and high-stakes quality.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expert review`}),` for domain correctness (legal, medical, finance).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pairwise preference`}),` studies for comparing variants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Annotation queues`}),` fed by low judge scores, negative user feedback and random samples.`]}),`
`,t.jsxs(n.li,{children:[`Write a `,t.jsx(n.strong,{children:`labelling guide`}),`, measure inter-annotator agreement, and rotate reviewers.`]}),`
`,t.jsx(n.li,{children:`Use human labels to calibrate judges and to grow the golden set.`}),`
`]}),`
`,t.jsx(n.h2,{id:`regression-testing-prompts-in-ci`,children:`Regression testing prompts in CI`}),`
`,t.jsxs(n.p,{children:[`Prompts, model versions, retrieval settings and tool definitions are `,t.jsx(n.strong,{children:`code`}),`. Treat changes to them like code changes.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`name: llm-evals
on:
  pull_request:
    paths: ["prompts/**", "rag/**", "agents/**", "evals/**"]
jobs:
  evals:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -r requirements.txt
      - run: python -m evals.run --suite smoke --compare-to main --out report.json
      - run: python -m evals.gate report.json --min-pass-rate 0.92 --max-regression 0.02
`})}),`
`,t.jsx(n.p,{children:`Practical rules:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiered suites`}),`: a fast `,t.jsx(n.strong,{children:`smoke`}),` suite (dozens of cases, deterministic checks) on every PR, a full suite nightly or before release.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compare against the baseline`}),`, not an absolute number, and show per-example diffs: which cases flipped from pass to fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control non-determinism`}),`: temperature 0 where possible, fixed seeds where supported, multiple runs for flaky cases, and confidence intervals for small differences.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin model versions`}),`; an unpinned alias can change behaviour without a code change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` task outputs by input and config hash to keep CI fast and cheap.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fail the build`}),` on hard checks (schema, safety) and on regressions beyond a threshold.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/delivery/ci-cd-pipelines`,children:`CI/CD Pipelines`}),`.`]}),`
`,t.jsx(l,{title:`A prompt change goes through the eval gate`,height:360,nodes:[{id:`dev`,label:`Engineer`,sub:`edits prompt`,x:8,y:50,kind:`user`},{id:`ci`,label:`CI runner`,sub:`eval job`,x:32,y:50,kind:`worker`},{id:`gold`,label:`Golden set`,sub:`v14, 400 cases`,x:58,y:15,kind:`db`},{id:`app`,label:`App under test`,sub:`prompt v23`,x:58,y:50,kind:`service`},{id:`judge`,label:`Judge LLM`,sub:`calibrated rubric`,x:58,y:85,kind:`external`},{id:`prod`,label:`Production`,sub:`canary 5 percent`,x:88,y:50,kind:`service`}],steps:[{from:`dev`,to:`ci`,label:`PR: shorten system prompt`,detail:`The engineer shortens the system prompt to cut tokens. The PR touches prompts, so the eval workflow triggers.`},{from:`ci`,to:`gold`,label:`load smoke + full suites`,detail:`The CI job loads a pinned version of the golden dataset with tags for slicing.`},{from:`ci`,to:`app`,label:`run 400 cases`,detail:`Each case runs through the real pipeline with the new prompt at temperature 0. Outputs are cached by input and config hash.`},{from:`ci`,to:`ci`,label:`code checks`,detail:`Deterministic scorers check schema validity, required phrases and tool selection. All pass.`},{from:`ci`,to:`judge`,label:`grade faithfulness`,detail:`The judge grades each answer against its retrieved context with binary criteria.`},{from:`judge`,to:`ci`,label:`refunds slice -6 percent`,tone:`warn`,detail:`Overall pass rate is flat, but the refunds category dropped because a removed sentence told the model to mention regional rules.`},{from:`dev`,to:`ci`,label:`restore rule, re-run`,tone:`ok`,detail:`The engineer restores the rule in fewer words. All slices are within tolerance and token use is still lower.`},{from:`ci`,to:`prod`,label:`merge, canary`,tone:`ok`,detail:`The change ships to a small slice of traffic. Online judges and user feedback are compared with the control before full rollout.`}]}),`
`,t.jsx(n.h2,{id:`ab-tests-and-online-evaluation`,children:`A/B tests and online evaluation`}),`
`,t.jsx(n.p,{children:`Offline scores do not guarantee real-world impact. Online, measure:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explicit feedback`}),`: thumbs up or down, ratings, written comments (sparse and biased toward unhappy users, but valuable).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Implicit signals`}),`: copy or accept rate (for code suggestions), regenerate clicks, follow-up rephrasing, escalation to a human, session abandonment, task completion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online judges`}),`: run LLM judges on a sample of traces for faithfulness, safety and policy compliance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operational`}),`: latency (time to first token, total), cost per request, error and refusal rates.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A/B tests`}),` randomly split users between control and variant and compare business metrics with statistical significance. Use `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`feature flags`}),` or `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`progressive delivery`}),` to control exposure, and guardrail metrics (cost, latency, safety) that abort the test if breached. `,t.jsx(n.strong,{children:`Interleaving`}),` and side-by-side comparisons can detect differences with less traffic for ranking and search-like features.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant U as User
  participant F as Flag service
  participant A as App
  participant T as Trace store
  participant J as Online judge
  U->>A: request
  A->>F: variant for user?
  F-->>A: B (new prompt)
  A-->>U: response
  A->>T: trace with variant B
  U->>A: thumbs down
  A->>T: feedback event
  T->>J: sampled traces
  J-->>T: scores per variant
  Note over T,J: Compare A vs B on judge scores, feedback, cost, latency
`})}),`
`,t.jsx(n.h2,{id:`metrics-for-different-application-types`,children:`Metrics for different application types`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Application`}),t.jsx(n.th,{children:`Key offline metrics`}),t.jsx(n.th,{children:`Key online metrics`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Classification, routing, extraction`}),t.jsx(n.td,{children:`Accuracy, per-class precision and recall, F1, schema validity`}),t.jsx(n.td,{children:`Override rate by humans, downstream errors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RAG`}),t.jsx(n.td,{children:`Retrieval recall@k, context precision and recall, faithfulness, answer correctness, citation accuracy`}),t.jsx(n.td,{children:`Thumbs rate, "not found" rate, escalation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Summarisation`}),t.jsx(n.td,{children:`Faithfulness to source, coverage of key points, length`}),t.jsx(n.td,{children:`Edit rate, read time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Code generation`}),t.jsx(n.td,{children:`Tests pass (pass@k), compiles, lint clean`}),t.jsx(n.td,{children:`Acceptance rate, retained code after N days`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Agents`}),t.jsx(n.td,{children:`Task success, correct tool calls and arguments, steps and cost per task, trajectory quality, safety violations`}),t.jsx(n.td,{children:`Completion rate, human takeover rate, cost per task`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chat assistants`}),t.jsx(n.td,{children:`Rubric scores (helpfulness, correctness, tone), policy compliance`}),t.jsx(n.td,{children:`Satisfaction, retention, conversation length`})]})]})]}),`
`,t.jsxs(n.p,{children:[`For RAG, separate `,t.jsx(n.strong,{children:`retrieval`}),` from `,t.jsx(n.strong,{children:`generation`}),` metrics, as described in `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`. For agents, evaluate the `,t.jsx(n.strong,{children:`trajectory`}),` (were the right tools called with valid arguments, in a sensible order, within budget), not just the final answer. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`.`]}),`
`,t.jsx(n.h2,{id:`eval-tooling`,children:`Eval tooling`}),`
`,t.jsx(n.p,{children:`Tools change quickly, so focus on capabilities. Common categories with well-known examples:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open-source eval frameworks`}),`: OpenAI Evals, DeepEval, Ragas (RAG metrics), promptfoo (prompt testing in CI), Inspect (from the UK AI Security Institute), lm-evaluation-harness (benchmarks).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tracing and eval platforms`}),`: LangSmith, Langfuse, Braintrust, Arize Phoenix, Weights and Biases Weave, MLflow. They store traces, datasets, experiments and human annotations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observability standards`}),`: OpenTelemetry and its generative AI semantic conventions let traces flow into general observability tools. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`.`]}),`
`]}),`
`,t.jsx(n.p,{children:`What to look for: dataset versioning, experiment comparison with per-example diffs, custom scorers, LLM-judge support, human annotation queues, CI integration, and the ability to turn a production trace into a dataset example in one click.`}),`
`,t.jsx(n.h2,{id:`the-eval-flywheel`,children:`The eval flywheel`}),`
`,t.jsxs(n.p,{children:[`The best eval sets are built from `,t.jsx(n.strong,{children:`real failures`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  P["Production traces"] --> S["Sample and flag: low judge score, thumbs down, errors"]
  S --> R["Human triage and labelling"]
  R --> C["Categorise failure modes"]
  C --> G["Add cases to golden set"]
  G --> F["Fix: prompt, retrieval, model, tools"]
  F --> E["Offline evals pass"]
  E --> D["Deploy behind flag"]
  D --> P
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace everything`}),`: inputs, retrieved context, tool calls, outputs, latency, cost, user feedback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flag candidates`}),`: negative feedback, low online judge scores, errors, unusual cost or latency, and a random sample to catch unknown unknowns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Triage`}),` with humans; label what went wrong and `,t.jsx(n.strong,{children:`categorise`}),` into failure modes (wrong retrieval, ignored instruction, hallucinated policy, wrong tool).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add to the golden set`}),` with tags, so the failure is tested forever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fix`}),` the root cause and prove it with offline evals, checking other slices did not regress.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ship`}),` behind a flag and watch online metrics.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Over time the golden set mirrors the real distribution and the hardest cases, and each release is safer than the last.`}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model providers`}),` publish evaluation results on public benchmarks and offer eval tooling (for example OpenAI Evals) and guidance on building task-specific evals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chatbot Arena`}),` (LMArena) popularised large-scale `,t.jsx(n.strong,{children:`pairwise human preference`}),` ranking of models, a form of online pairwise evaluation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code assistants`}),` commonly report acceptance rate and retained code as online metrics, alongside offline benchmarks such as HumanEval and SWE-bench that check results by running tests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Research on LLM-as-judge`}),` (for example the MT-Bench paper) documented position, verbosity and self-preference biases and showed strong judges can agree with humans at rates comparable to inter-human agreement on some tasks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Teams in production`}),` commonly wire tracing platforms such as Langfuse or LangSmith into CI so prompt changes are gated by eval suites.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Catch regressions before users do`,`Make prompt and model changes safe and fast`,`Turn quality debates into measurable numbers`,`Enable objective model and vendor comparisons`,`Slices reveal which user segments are failing`,`Production-derived cases keep tests realistic`],cons:[`Building and labelling datasets takes real effort`,`LLM judges are biased and need calibration`,`Running evals costs tokens and time`,`Metrics can be gamed or overfit to the golden set`,`Online signals are sparse, noisy and delayed`,`Datasets go stale as products and users change`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always`}),` have at least a small eval set before shipping an LLM feature; even 30 well-chosen cases beat none.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use code checks`}),` for anything verifiable; do not ask a judge whether JSON is valid.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use LLM judges`}),` for open-ended quality at scale, only after calibrating them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use humans`}),` for high-stakes domains, calibration and new failure discovery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` rely on public benchmarks to choose a model for your task; they rarely match your data. Run your own evals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` over-invest in perfect metrics early; start simple, grow with the flywheel.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Define `,t.jsx(n.strong,{children:`success criteria`}),` with product owners before building.`]}),`
`,t.jsxs(n.li,{children:[`Start with `,t.jsx(n.strong,{children:`real queries`}),`; supplement with synthetic and adversarial cases.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`binary, specific`}),` criteria over vague numeric scales.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slice`}),` results by tag; report per-category changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version`}),` datasets, prompts, models, judges and scorers together.`]}),`
`,t.jsxs(n.li,{children:[`Keep a `,t.jsx(n.strong,{children:`held-out`}),` set to detect overfitting to the golden set.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gate CI`}),` on hard checks and regression thresholds.`]}),`
`,t.jsxs(n.li,{children:[`Sample `,t.jsx(n.strong,{children:`production traces`}),` continuously and feed failures back.`]}),`
`,t.jsxs(n.li,{children:[`Track `,t.jsx(n.strong,{children:`cost and latency`}),` as first-class eval metrics.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Eyeballing five examples and declaring victory.`}),`
`,t.jsx(n.li,{children:`Using BLEU or ROUGE as the main metric for open-ended answers.`}),`
`,t.jsx(n.li,{children:`Trusting an uncalibrated LLM judge, or using the same model as both generator and judge without checking self-preference.`}),`
`,t.jsx(n.li,{children:`Only tracking an overall average, hiding regressions in important slices.`}),`
`,t.jsx(n.li,{children:`Golden sets that never change, so they no longer reflect real traffic.`}),`
`,t.jsx(n.li,{children:`Leaking eval examples into few-shot prompts or fine-tuning data.`}),`
`,t.jsx(n.li,{children:`Evaluating agents only on the final answer while they make unsafe or wasteful tool calls.`}),`
`,t.jsx(n.li,{children:`Comparing variants on 20 examples and treating a 3 percent difference as real.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evals as a product discipline`}),`: AI product teams increasingly treat writing evals as core engineering work, with dedicated eval and annotation tooling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent and trajectory evaluation`}),` is growing quickly, with benchmarks that run agents in sandboxed environments and score task completion and tool use.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry generative AI conventions`}),` are standardising how LLM calls, tokens and tool calls appear in traces, making online evaluation easier to plug into existing observability stacks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Judge models fine-tuned specifically for grading`}),` and multi-judge panels are used to reduce bias and cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Benchmark contamination`}),` concerns have pushed teams toward private, regularly refreshed, task-specific eval sets.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Unit tests`,tagline:`Deterministic software`,points:[`Exact expected output`,`Pass or fail per case`,`Fast and cheap`,`Run on every commit`]},{title:`LLM evals`,tagline:`Probabilistic software`,points:[`Many acceptable outputs`,`Scores and pass rates over datasets`,`Judges and humans needed`,`Run on every prompt or model change`]},{title:`Public benchmarks`,tagline:`Model capability`,points:[`Generic tasks`,`Compare base models`,`Risk of contamination`,`Rarely predict your use case`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Evals are a `,t.jsx(n.strong,{children:`driving test`}),` for your AI. A written test (code checks) covers the rules with clear right answers. A road test with an examiner (LLM judge or human) judges behaviour where many choices are acceptable, and examiners must be trained to be consistent. After the licence, the dashcam footage (production traces) shows new mistakes, and those situations get added to the next test.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How would you evaluate a new LLM feature before launch?`,children:t.jsx(n.p,{children:`Agree success criteria with product. Build a golden set of 100 to 200 real or realistic inputs tagged by category, with references or explicit criteria. Score with code checks for anything verifiable, a calibrated LLM judge with binary rubric items for open-ended quality, and expert review for a sample. Compare against a baseline (current system or simple prompt), slice by category, and include cost and latency. Gate the launch on thresholds, then canary with online judges and user feedback.`})}),`
`,t.jsx(c,{q:`What is LLM-as-judge and what are its weaknesses?`,children:t.jsx(n.p,{children:`A strong model grades outputs against a rubric, pointwise, pairwise or against a reference or context. It scales open-ended evaluation cheaply. Weaknesses: position bias, verbosity bias, self-preference, leniency, sensitivity to formatting, and limited domain expertise. Mitigate with binary specific criteria, few-shot graded examples, randomised order in pairwise tests, a different model family as judge, and calibration against human labels with periodic re-checks.`})}),`
`,t.jsx(c,{q:`How do you calibrate an LLM judge?`,children:t.jsx(n.p,{children:`Have humans label a few hundred outputs with the same rubric, run the judge on the same items, and measure agreement such as accuracy, Cohen's kappa, or precision and recall for the failure class. Study disagreements, refine the rubric and examples, and repeat until agreement approaches human-to-human agreement. Re-run calibration when the judge model, rubric or data distribution changes.`})}),`
`,t.jsx(c,{q:`How do you regression-test prompts in CI?`,children:t.jsx(n.p,{children:`Treat prompts, model versions and pipeline configs as code. On each PR touching them, run a fast smoke suite of deterministic checks and key cases, and run the full suite nightly or before release. Compare against the main branch baseline, show per-example flips and per-slice changes, and fail the build on hard-check failures or regressions above a threshold. Pin model versions, use temperature 0 where possible, repeat flaky cases, and cache outputs to keep runs fast and cheap.`})}),`
`,t.jsx(c,{q:`Offline evals look good but users are unhappy. What happened?`,children:t.jsx(n.p,{children:`The golden set probably does not match real traffic, or metrics do not capture what users value. Check distribution shift (new intents, languages, longer conversations), latency, and failure modes the rubric ignores, such as tone or over-refusal. Sample production traces with negative feedback, triage them with humans, add them to the golden set and adjust the rubric. Then validate that offline metric changes predict online changes.`})}),`
`,t.jsx(c,{q:`How would you evaluate a RAG system?`,children:t.jsx(n.p,{children:`Separate retrieval from generation. For retrieval, label relevant documents per question and measure recall@k, MRR or nDCG, and context precision and recall. For generation, measure faithfulness to the retrieved context, answer relevance, correctness against a reference, and citation accuracy. Online, track not-found rate, feedback and escalations. Separating stages tells you whether to fix chunking and search or the prompt and model.`})}),`
`,t.jsx(c,{q:`How do you evaluate an agent?`,children:t.jsx(n.p,{children:`Measure task success on realistic tasks in a sandbox with checkable end states. Also score the trajectory: correct tools, valid arguments, sensible order, no unsafe actions, number of steps, tokens and cost per task. Use deterministic checks for tool calls and end state, judges for reasoning quality, and run multiple trials because agents are highly non-deterministic. Online, track completion rate, human takeover rate and cost.`})}),`
`,t.jsx(c,{q:`How many examples do you need, and how do you know a difference is real?`,children:t.jsx(n.p,{children:`A first useful set is often 50 to 200 examples, enough to catch big regressions. Distinguishing close variants needs more, often hundreds to thousands, because a pass rate measured on a small set has a wide confidence interval. Use bootstrap confidence intervals or paired tests on the same examples, repeat runs to measure noise from non-determinism, and look at per-example flips rather than just averages.`})}),`
`,t.jsx(c,{q:`What is an eval flywheel?`,children:t.jsx(n.p,{children:`A loop that turns production into better tests. Trace all requests, flag candidates via negative feedback, low judge scores, errors and random sampling, triage and label them with humans, categorise failure modes, add them to the golden set, fix root causes, verify with offline evals, and ship behind a flag. Over time the eval set reflects real usage and the hardest cases, and regressions become rare.`})}),`
`,t.jsx(c,{q:`Why are BLEU and ROUGE not enough for LLM applications?`,children:t.jsx(n.p,{children:`They measure n-gram overlap with a reference, which suits tasks with narrow correct outputs. LLM answers can be correct with entirely different wording, or share many words with the reference while getting a key fact wrong. Research has repeatedly found weak correlation with human judgement for open-ended generation. Use task-specific checks, faithfulness and correctness judges, and human review instead, keeping overlap metrics only as secondary signals.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Evals are the `,t.jsx(n.strong,{children:`unit tests of AI`}),`. Build a tagged `,t.jsx(n.strong,{children:`golden set`}),` from real usage, score with `,t.jsx(n.strong,{children:`code checks first`}),`, `,t.jsx(n.strong,{children:`calibrated LLM judges`}),` second and `,t.jsx(n.strong,{children:`humans`}),` for ground truth, gate `,t.jsx(n.strong,{children:`every prompt and model change in CI`}),`, validate with `,t.jsx(n.strong,{children:`online metrics and A/B tests`}),`, and keep the set alive with an `,t.jsx(n.strong,{children:`eval flywheel`}),` from production traces.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};