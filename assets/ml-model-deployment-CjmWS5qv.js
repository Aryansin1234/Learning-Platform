import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Deploying ML & LLM Models`,summary:`Model registries and versioning, shadow, canary and A/B rollouts for models, online vs batch inference, feature stores and training/serving skew, prompt and model version rollouts for LLM apps, eval gates, GPU warm pools, rollback and drift monitoring.`,level:`Advanced`,tags:[`MLOps`,`model registry`,`shadow deployment`,`canary`,`A/B testing`,`feature store`,`training-serving skew`,`LLMOps`,`eval gates`,`GPU`,`model drift`,`KServe`,`MLflow`],order:9};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Deploying a model is deploying `,t.jsx(n.strong,{children:`code plus data plus weights`}),`, and the weights can be wrong in ways no unit test catches. A safe pipeline registers every model as an `,t.jsx(n.strong,{children:`immutable, versioned artifact`}),` with lineage, runs `,t.jsx(n.strong,{children:`offline eval gates`}),` before promotion, then rolls out through `,t.jsx(n.strong,{children:`shadow`}),`, `,t.jsx(n.strong,{children:`canary`}),` and `,t.jsx(n.strong,{children:`A/B`}),` stages judged on both system metrics and `,t.jsx(n.strong,{children:`model quality metrics`}),`. Training and serving must compute features the same way (a `,t.jsx(n.strong,{children:`feature store`}),` helps), GPU capacity must be `,t.jsx(n.strong,{children:`warm`}),` before traffic moves, rollback must be a pointer flip, and production must be watched for `,t.jsx(n.strong,{children:`drift`}),`. For LLM apps, the `,t.jsx(n.strong,{children:`prompt, model version, retrieval config and tools`}),` are one release unit and are rolled out the same way.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model deployment`}),`: making a trained model available to make predictions for real users or systems, and managing its lifecycle: promotion, rollout, monitoring, rollback and retirement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model artifact`}),`: the serialized weights plus everything needed to reproduce predictions: preprocessing code, feature definitions, tokenizer, dependency versions, and for LLM apps the prompt template and decoding parameters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model registry`}),`: a catalogue of model versions with metadata (training data snapshot, code commit, metrics, owner, approval status) and `,t.jsx(n.strong,{children:`aliases`}),` such as `,t.jsx(n.code,{children:`champion`}),` or `,t.jsx(n.code,{children:`production`}),` that point at a specific version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online inference`}),`: predictions computed per request with a latency budget. `,t.jsx(n.strong,{children:`Batch inference`}),`: predictions computed in bulk on a schedule and stored for later lookup.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Training/serving skew`}),`: any difference between how inputs look at training time and at serving time, which silently degrades a model that looked good offline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drift`}),`: the production input distribution (data drift) or the input to label relationship (concept drift) changing over time.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`General rollout mechanics (rolling, blue-green, canary, shadow traffic) are covered in `,t.jsx(n.a,{href:`#/architecture-ops/deployment-strategies`,children:`Deployment Strategies`}),`. This page focuses on what is `,t.jsx(n.strong,{children:`different`}),` when the thing being shipped is a model.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Models fail silently.`}),` A broken service returns 500s. A broken model returns 200 OK with confident, wrong answers. Error rate and latency dashboards stay green while revenue drops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline metrics lie.`}),` A model with better AUC on a held-out set can be worse in production because of skew, feedback loops, or because the business metric is not what the offline metric measures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expensive hardware.`}),` GPUs are scarce and costly. Cold GPU nodes take minutes to provision and load weights, so naive autoscaling causes outages during rollouts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast iteration.`}),` Teams retrain daily or weekly and LLM teams change prompts several times a day. Without a pipeline, each change is a manual, risky event.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regulation and audit.`}),` Credit, hiring, medical and other regulated uses need to show which model version made which decision, trained on what data.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-model-lifecycle`,children:`The model lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Trained
  Trained: Trained · artifact + lineage
  Registered: Registered · version N
  Validated: Passed offline eval gates
  Shadow: Shadow · no user impact
  Canary: Canary · small traffic share
  Champion: Champion · full traffic
  Archived: Archived · kept for rollback and audit
  Trained --> Registered
  Registered --> Validated: eval gates pass
  Registered --> Archived: eval gates fail
  Validated --> Shadow
  Shadow --> Canary: shadow metrics ok
  Shadow --> Archived: regression
  Canary --> Champion: guardrails ok
  Canary --> Archived: rollback
  Champion --> Archived: replaced by new champion
  Archived --> [*]
`})}),`
`,t.jsx(n.h3,{id:`model-registry-and-versioning`,children:`Model registry and versioning`}),`
`,t.jsx(n.p,{children:`The registry is the source of truth for "what is in production". Good registries share a few properties:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immutable versions.`}),` Version 17 of `,t.jsx(n.code,{children:`fraud-scorer`}),` always refers to the same bytes. Retraining produces version 18, never an overwrite.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lineage.`}),` Each version records the training data snapshot (a table version, a dataset hash or a lakehouse snapshot ID), the code commit, hyperparameters, environment (container image digest) and evaluation results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aliases instead of copies.`}),` Serving looks up `,t.jsx(n.code,{children:`fraud-scorer@champion`}),`. Promotion and rollback move the alias, not the artifact. MLflow, for example, moved from fixed stages to flexible aliases for this reason.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signatures.`}),` The input and output schema (feature names, types, shapes) are stored with the model so the serving layer can reject incompatible requests and the pipeline can block a model that expects features production does not provide.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Approval metadata.`}),` Who approved the promotion, against which eval report.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import mlflow
from mlflow import MlflowClient

client = MlflowClient()

# Register the run's model as a new immutable version
mv = mlflow.register_model("runs:/3f9c.../model", "fraud-scorer")

# Attach evaluation evidence used by the promotion gate
client.set_model_version_tag("fraud-scorer", mv.version, "eval.auc", "0.941")
client.set_model_version_tag("fraud-scorer", mv.version, "eval.report", "s3://ml-evals/fraud/3f9c/report.html")

# Promotion is moving an alias, so rollback is moving it back
client.set_registered_model_alias("fraud-scorer", "challenger", mv.version)
`})}),`
`,t.jsxs(n.p,{children:[`Version `,t.jsx(n.strong,{children:`everything that changes predictions`}),`. A common mistake is versioning weights but not the preprocessing code or tokenizer, so "rolling back the model" does not actually restore old behaviour.`]}),`
`,t.jsx(n.h3,{id:`online-vs-batch-inference`,children:`Online vs batch inference`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Online (real-time)`}),t.jsx(n.th,{children:`Streaming / near-real-time`}),t.jsx(n.th,{children:`Batch`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trigger`}),t.jsx(n.td,{children:`Per request`}),t.jsx(n.td,{children:`Per event from a stream`}),t.jsx(n.td,{children:`Schedule (hourly, nightly)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency budget`}),t.jsx(n.td,{children:`Milliseconds to a few seconds`}),t.jsx(n.td,{children:`Seconds to minutes`}),t.jsx(n.td,{children:`Hours`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feature freshness`}),t.jsx(n.td,{children:`Must be fresh at request time`}),t.jsx(n.td,{children:`Fresh within the stream lag`}),t.jsx(n.td,{children:`As of the batch run`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infra`}),t.jsx(n.td,{children:`Always-on model servers, autoscaling, often GPUs`}),t.jsx(n.td,{children:`Stream processors calling a model`}),t.jsx(n.td,{children:`Spark or batch jobs, spot capacity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rollout`}),t.jsx(n.td,{children:`Traffic splitting at the router`}),t.jsx(n.td,{children:`Consumer group or topic split`}),t.jsx(n.td,{children:`Run old and new, compare outputs, swap the output table`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failure mode`}),t.jsx(n.td,{children:`Latency spikes, timeouts`}),t.jsx(n.td,{children:`Lag builds up`}),t.jsx(n.td,{children:`Stale or missing predictions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Fraud at checkout, search ranking, chat`}),t.jsx(n.td,{children:`Anomaly detection on metrics`}),t.jsx(n.td,{children:`Recommendations precomputed per user, churn scores`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Batch is often underrated. If predictions can be computed ahead of time (for example "top 50 recommendations per user"), batch is cheaper, easier to validate (you can diff the whole output before publishing) and rollback is swapping a table pointer. Many systems combine both: batch candidates plus an online re-ranker. See `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs Stream`}),`.`]}),`
`,t.jsx(n.h3,{id:`feature-stores-and-trainingserving-skew`,children:`Feature stores and training/serving skew`}),`
`,t.jsxs(n.p,{children:[`Skew usually comes from `,t.jsx(n.strong,{children:`two implementations of the same feature`}),`: a SQL query in the training pipeline and hand-written Java in the serving path. They differ in time zones, null handling, rounding or windows, and the model sees inputs at serving time that it never saw in training.`]}),`
`,t.jsx(n.p,{children:`Other sources of skew:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time travel leakage`}),`: training used a feature value computed after the label event (for example "number of chargebacks in the last 30 days" computed today, not at transaction time). The model looks brilliant offline and fails online.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness gaps`}),`: training used features computed with full data, serving reads a cache that is hours old.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Different defaults`}),`: missing value becomes 0 in training and -1 in serving.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Library versions`}),`: tokenizer or image resize differences between training and serving containers.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`feature store`}),` (for example Feast, Tecton, or the managed stores in Databricks, SageMaker and Vertex AI) addresses this:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Definitions
    DEF["Feature definitions · one source"]
  end
  subgraph Offline
    SRC[("Warehouse / lake")] --> BATCH["Batch transforms"]
    BATCH --> OFF[("Offline store · history")]
  end
  subgraph Online
    STREAM["Stream transforms"] --> ON[("Online store · low latency KV")]
  end
  DEF --> BATCH
  DEF --> STREAM
  BATCH -->|"materialize latest"| ON
  OFF -->|"point-in-time join"| TRAIN["Training job"]
  ON -->|"get features by entity key"| SERVE["Model server"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One definition, two stores`}),`: the same transformation feeds an offline store (full history, for training) and an online store (latest values, for serving, usually Redis, DynamoDB or similar).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Point-in-time correct joins`}),`: when building training data, each label row gets feature values `,t.jsx(n.strong,{children:`as they were at that timestamp`}),`, which prevents leakage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logging served features`}),`: the most reliable defence is to log the exact feature vector used at serving time and train future models on those logs. Skew then becomes impossible by construction for logged features.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`eval-gates-before-promotion`,children:`Eval gates before promotion`}),`
`,t.jsx(n.p,{children:`A model version should not reach users until automated checks pass. Typical gates, in order of cost:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema and contract`}),`: signature matches what serving provides, output ranges valid, model loads in the production serving image.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline quality`}),`: metrics on a frozen, versioned evaluation set must beat the current champion or stay within tolerance. Include `,t.jsx(n.strong,{children:`slices`}),` (country, device, new vs returning users) because an aggregate gain can hide a regression for a group.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Behavioural tests`}),`: invariance tests (changing a name should not change a credit decision), directional tests, known hard cases and regression cases from past incidents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fairness and safety checks`}),` where relevant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Performance`}),`: p99 latency, memory and throughput on production hardware. A model that is 1% better and 3 times slower may be a net loss.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human sign-off`}),` for high-risk domains, recorded in the registry.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Gates must compare against the `,t.jsx(n.strong,{children:`current champion on the same eval set`}),`, not against a fixed number, or quality slowly ratchets down.`]}),`
`,t.jsx(n.h2,{id:`rollout-patterns-for-models`,children:`Rollout patterns for models`}),`
`,t.jsx(n.h3,{id:`shadow-deployment`,children:`Shadow deployment`}),`
`,t.jsxs(n.p,{children:[`The new model receives a copy of production requests, makes predictions, and its outputs are `,t.jsx(n.strong,{children:`logged but never returned`}),` to users. It answers questions offline evals cannot: does it run within latency on real traffic, does it crash on real inputs, and how often does it disagree with the champion?`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Compare `,t.jsx(n.strong,{children:`prediction distributions`}),` and `,t.jsx(n.strong,{children:`disagreement rate`}),`, not accuracy (labels may arrive days later).`]}),`
`,t.jsx(n.li,{children:`Mirror asynchronously so shadow latency never affects users. Service meshes and inference platforms (for example Istio mirroring, KServe, SageMaker shadow variants) support this.`}),`
`,t.jsxs(n.li,{children:[`Shadow must be `,t.jsx(n.strong,{children:`side-effect free`}),`: the shadow model must not write to databases, send emails or call paid APIs.`]}),`
`,t.jsx(n.li,{children:`Shadow doubles inference cost, so mirror a sample if the model is expensive.`}),`
`]}),`
`,t.jsx(n.h3,{id:`canary-for-models`,children:`Canary for models`}),`
`,t.jsx(n.p,{children:`A small share of real traffic (1%, then 5%, 25%) gets the new model's predictions. The canary is judged on:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`System guardrails`}),`: errors, latency, GPU memory, timeouts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model guardrails`}),`: prediction distribution vs champion, confidence distribution, fallback rate, rate of empty results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast business proxies`}),`: click-through, add-to-cart, escalation to a human agent.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Assign canary traffic `,t.jsx(n.strong,{children:`by stable key`}),` (user or session hash), not per request, so a user does not bounce between models and so downstream metrics are attributable.`]}),`
`,t.jsx(n.h3,{id:`ab-testing`,children:`A/B testing`}),`
`,t.jsx(n.p,{children:`Canary asks "is it safe?". An A/B test asks "is it better?". It needs:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Randomised, sticky assignment`}),` and a pre-registered primary metric.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enough sample size and duration`}),` to detect the expected effect, including weekly cycles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrail metrics`}),` that end the test early if harmed.`]}),`
`,t.jsxs(n.li,{children:[`Awareness of `,t.jsx(n.strong,{children:`feedback loops`}),`: a recommender changes what users see, which changes the data the next model trains on. Hold out a small control group long term to measure the true effect.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Interleaving`}),` is a faster alternative for ranking models: results from both rankers are merged into one list and user clicks reveal which ranker's items are preferred, often needing far less traffic than a classic A/B test.`]}),`
`,t.jsx(n.h3,{id:`multi-armed-bandits`,children:`Multi-armed bandits`}),`
`,t.jsx(n.p,{children:`For many variants (for example several prompt versions or banner models), bandits shift traffic toward winners automatically. They converge faster but give weaker statistical guarantees and are harder to analyse; use them for optimisation, not for safety decisions.`}),`
`,t.jsx(l,{title:`Promoting a new fraud model from registry to champion`,height:420,nodes:[{id:`ci`,label:`Training pipeline`,sub:`retrain weekly`,x:10,y:15,kind:`worker`},{id:`reg`,label:`Model registry`,sub:`versions + aliases`,x:42,y:15,kind:`db`},{id:`eval`,label:`Eval gate`,sub:`frozen eval set`,x:75,y:15,kind:`worker`},{id:`router`,label:`Inference router`,sub:`split by user hash`,x:42,y:55,kind:`lb`},{id:`champ`,label:`Champion v17`,sub:`GPU pool A`,x:16,y:88,kind:`service`},{id:`chall`,label:`Challenger v18`,sub:`GPU pool B, warm`,x:68,y:88,kind:`service`},{id:`mon`,label:`Monitoring`,sub:`quality + drift`,x:92,y:55,kind:`db`}],steps:[{from:`ci`,to:`reg`,label:`register v18 with lineage`,detail:`Weights, preprocessing code, data snapshot ID, commit and container digest are stored as one immutable version.`},{from:`reg`,to:`eval`,label:`run gates vs champion v17`,detail:`Same frozen eval set for both versions. v18 must not regress on any key slice and must meet p99 latency on production GPUs.`},{from:`eval`,to:`reg`,label:`alias challenger to v18`,tone:`ok`,detail:`The eval report link is attached to the version. The alias move is the promotion record.`},{from:`chall`,to:`chall`,label:`pre-warm: load weights, warm up`,detail:`Pool B scales to target replicas and runs warm-up requests before any traffic, so the first users do not pay for cold GPU start.`},{from:`router`,to:`chall`,label:`shadow 100% mirrored`,detail:`Predictions are logged and compared with v17. Disagreement rate is 2.1%, distributions match, latency is fine.`},{from:`router`,to:`chall`,label:`canary 5% of users`,tone:`warn`,detail:`Now v18 decisions are real. Assignment is sticky by user hash so business metrics can be attributed.`},{from:`chall`,to:`mon`,label:`block rate +0.2 pts, losses flat`,tone:`ok`,detail:`Guardrails hold: false positive proxy (manual review overturns) is within tolerance.`},{from:`reg`,to:`router`,label:`alias champion to v18`,tone:`ok`,detail:`Traffic moves to 100%. v17 stays loaded on a smaller pool for fast rollback until v18 has been stable for a full business cycle.`}]}),`
`,t.jsx(n.h2,{id:`llm-applications-prompts-and-models-as-releases`,children:`LLM applications: prompts and models as releases`}),`
`,t.jsxs(n.p,{children:[`In LLM apps the behaviour is determined by a bundle, and changing `,t.jsx(n.strong,{children:`any`}),` part can change outputs:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model`}),` and its exact version or snapshot identifier (provider aliases like "latest" can change under you).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt templates`}),` and system prompts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decoding parameters`}),`: temperature, max tokens, stop sequences.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieval config`}),`: embedding model, chunking, top-k, reranker (see `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool definitions`}),` and schemas for agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrail rules`}),` and output parsers.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Treat this bundle as one `,t.jsx(n.strong,{children:`versioned release unit`}),` with an ID that is logged on every request.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# releases/support-assistant/v42.yaml
release: support-assistant-v42
model:
  provider: openai-compatible
  name: chat-model-2025-snapshot   # pinned snapshot, never a floating alias
  temperature: 0.2
  max_output_tokens: 800
prompt:
  system: prompts/support/system@sha256:9b1c...
  template: prompts/support/answer@sha256:44de...
retrieval:
  embedding_model: embed-v3
  index: kb-2026-12-28
  top_k: 8
  reranker: cross-encoder-small
tools: [lookup_order, create_ticket]
eval_report: s3://llm-evals/support/v42/report.json
`})}),`
`,t.jsx(n.h3,{id:`rollout-flow-for-an-llm-release`,children:`Rollout flow for an LLM release`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant Dev as Engineer
  participant CI as CI eval suite
  participant Reg as Prompt and config registry
  participant GW as LLM gateway
  participant M as Monitoring
  Dev->>CI: PR changes prompt template
  CI->>CI: run golden set and LLM judge evals
  CI-->>Dev: pass rate 94 vs 92 on champion
  Dev->>Reg: publish release v42
  Reg->>GW: v42 at 5 percent by user hash
  GW->>M: log release id, tokens, latency, feedback
  M-->>GW: guardrails ok after 24h
  Reg->>GW: v42 at 100 percent
`})}),`
`,t.jsx(n.p,{children:`Key differences from classic ML:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eval gates are fuzzier.`}),` There is often no single label. Teams combine `,t.jsx(n.strong,{children:`golden datasets`}),` with exact checks (JSON validity, tool call correctness, refusal on forbidden topics), `,t.jsx(n.strong,{children:`LLM-as-judge`}),` scoring with a rubric, and human review for samples. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Nondeterminism.`}),` Even at low temperature outputs vary. Run each eval case several times or compare score distributions, not single outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upstream model changes.`}),` When a provider retires a model snapshot you are forced to migrate; plan it like a release with evals and a canary, well before the retirement date.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast rollback through config.`}),` Prompts and model choices should live in a registry or flag system read at runtime (see `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature Flags`}),`), so rollback is a config change, not a redeploy. An `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM gateway`}),` is a natural place to do routing, splitting and logging by release ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online signals`}),`: thumbs up or down, regeneration rate, escalation to a human, conversation length, tool error rate, cost per conversation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost is a guardrail.`}),` A prompt change that doubles token usage is a regression even if quality is flat.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`serving-infrastructure-and-gpus`,children:`Serving infrastructure and GPUs`}),`
`,t.jsx(n.h3,{id:`gpu-deployment-and-warm-pools`,children:`GPU deployment and warm pools`}),`
`,t.jsx(n.p,{children:`Starting a GPU replica is slow: provisioning the node, pulling a multi-gigabyte image, downloading weights (tens to hundreds of gigabytes for large LLMs), loading them into GPU memory and compiling or capturing kernels. That can take minutes, versus seconds for a CPU service.`}),`
`,t.jsx(o,{items:[{value:`minutes`,label:`Typical cold start for a large-model GPU replica, dominated by weight loading`},{value:`2x`,label:`Peak GPU capacity during a blue-green model swap if both pools run at full size`},{value:`1-5%`,label:`Common starting canary share for a new model`},{value:`0.1 / 0.25`,label:`Commonly used PSI rule-of-thumb thresholds for minor and major drift`}]}),`
`,t.jsx(n.p,{children:`Techniques:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Warm pools`}),`: keep a minimum number of replicas loaded, and pre-scale the new version's pool `,t.jsx(n.strong,{children:`before`}),` shifting traffic. Do not rely on autoscaling to catch up during the shift.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster weight loading`}),`: bake weights into node-local disk or a cache, stream them from object storage in parallel, use formats designed for fast loading (for example safetensors), and share a read-only model cache across pods on a node.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale on the right signal`}),`: GPU utilisation is a poor signal for LLMs. Scale on queue depth, in-flight requests, or tokens per second against a target. See `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference Serving`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity reservations`}),`: in a GPU shortage, autoscaling may simply fail to get nodes. Reserve capacity for the rollout window, or roll out in place by replacing replicas gradually rather than running two full pools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-model serving`}),`: small models can share a GPU (for example multiple LoRA adapters on one base model, which serving engines like vLLM support), making per-version canaries cheap.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model servers`}),` such as KServe, NVIDIA Triton, Ray Serve, BentoML, vLLM or TGI handle batching, health checks and traffic splitting.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`a-model-serving-architecture`,children:`A model serving architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph Control["Control plane"]
    REG[("Model registry")]
    CD["Deploy controller · GitOps"]
    EV["Eval service"]
  end
  subgraph Serving["Serving plane"]
    RT["Inference router · split by key"]
    P1["Champion pool · GPU"]
    P2["Challenger pool · GPU"]
    FS[("Online feature store")]
  end
  subgraph Observe["Observability"]
    LOG[("Prediction log")]
    DRIFT["Drift and quality jobs"]
  end
  APP["Application"] --> RT
  RT --> P1
  RT --> P2
  P1 --> FS
  P2 --> FS
  P1 --> LOG
  P2 --> LOG
  LOG --> DRIFT
  DRIFT -->|"alert or retrain"| EV
  REG --> CD
  EV --> REG
  CD --> P1
  CD --> P2
`})}),`
`,t.jsxs(n.p,{children:[`The deploy controller reconciles serving pools from declarative config in Git (see `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`); the registry alias is the input.`]}),`
`,t.jsx(n.h2,{id:`rollback`,children:`Rollback`}),`
`,t.jsx(n.p,{children:`Rolling back a model should be as boring as rolling back a service:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep the previous champion loaded`}),` (possibly at reduced replicas) until the new one has survived a full business cycle. Rollback becomes an alias or routing change that takes seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Roll back the whole bundle`}),`: weights, preprocessing, feature definitions, prompt and retrieval config together.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feature compatibility`}),`: if the new model needed a new feature, keep producing the old features until the old model is retired. This is the ML version of expand and contract (see `,t.jsx(n.a,{href:`#/delivery/zero-downtime-db-migrations`,children:`Zero-Downtime DB Migrations`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch outputs`}),`: keep the previous prediction table and swap a view or pointer back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic rollback`}),` on guardrail breach during canary, using the same analysis tooling as services (see `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fallbacks`}),`: a simple rules model or a cached prediction is a valid degraded mode if all model versions fail.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`monitoring-drift-and-quality`,children:`Monitoring drift and quality`}),`
`,t.jsx(n.p,{children:`Labels often arrive late (fraud chargebacks take weeks, churn takes months), so monitoring combines several layers:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`What to watch`}),t.jsx(n.th,{children:`Example signal`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`System`}),t.jsx(n.td,{children:`Latency, errors, saturation, GPU memory`}),t.jsx(n.td,{children:`p99 above budget`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data quality`}),t.jsx(n.td,{children:`Nulls, schema changes, out-of-range values`}),t.jsx(n.td,{children:`A feature suddenly 40% null`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data drift`}),t.jsx(n.td,{children:`Input distributions vs training baseline`}),t.jsx(n.td,{children:`PSI or KS test per feature`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prediction drift`}),t.jsx(n.td,{children:`Output distribution`}),t.jsx(n.td,{children:`Approval rate moves from 62% to 71%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality`}),t.jsx(n.td,{children:`Accuracy against delayed labels, or proxies`}),t.jsx(n.td,{children:`Precision at threshold, user feedback`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business`}),t.jsx(n.td,{children:`The metric the model exists for`}),t.jsx(n.td,{children:`Fraud losses, conversion`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import numpy as np

def psi(expected: np.ndarray, actual: np.ndarray, bins: int = 10) -> float:
    """Population Stability Index between a training baseline and live data."""
    edges = np.quantile(expected, np.linspace(0, 1, bins + 1))
    edges[0], edges[-1] = -np.inf, np.inf
    e = np.histogram(expected, edges)[0] / len(expected)
    a = np.histogram(actual, edges)[0] / len(actual)
    e, a = np.clip(e, 1e-6, None), np.clip(a, 1e-6, None)
    return float(np.sum((a - e) * np.log(a / e)))
`})}),`
`,t.jsxs(n.p,{children:[`Drift alerts should lead to `,t.jsx(n.strong,{children:`investigation, not automatic retraining`}),`. Drift caused by an upstream bug (a unit change, a broken join) should be fixed at the source; retraining on broken data bakes the bug into the next model. Tools such as Evidently, WhyLabs, Arize and the cloud ML platforms provide drift and quality monitoring.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber's Michelangelo`}),` platform popularised the end-to-end pattern: a shared feature store, a model registry, deployment to online and batch serving, and monitoring of prediction distributions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix, Spotify and other recommender-heavy companies`}),` have written publicly about heavy use of online A/B testing and interleaving to evaluate ranking models, because offline metrics alone were not reliable predictors of member behaviour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feast`}),`, originally developed at Gojek with Google Cloud, became a widely used open-source feature store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KServe`}),` (from the Kubeflow community) offers canary rollouts by percentage and serverless scale-to-zero for model servers on Kubernetes; `,t.jsx(n.strong,{children:`SageMaker`}),` endpoints support production variants with weights and shadow variants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MLflow`}),` is a common open-source registry, with versions, aliases and lineage links to runs.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Registry with immutable versions makes every prediction traceable and every rollback a pointer move`,`Shadow and canary catch real-traffic failures that offline evals miss`,`Eval gates stop quality regressions before users see them`,`Feature stores and logged features eliminate most training/serving skew`,`Treating prompts and configs as releases gives LLM apps the same safety as code`],cons:[`More infrastructure: registry, feature store, eval service, prediction logs`,`Shadow and parallel pools double GPU cost during rollouts`,`Delayed labels make it slow to know whether a model is truly better`,`A/B tests need traffic and time, slowing iteration for small products`,`LLM evals are noisy and judge models have their own biases`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use the full pipeline`}),` (registry, gates, shadow, canary, A/B, drift) for models that make high-volume or high-stakes decisions: ranking, fraud, pricing, credit, customer-facing LLM assistants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use batch inference`}),` whenever predictions can be precomputed; it is simpler and cheaper to validate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use shadow`}),` when the model has side-effect-free inference and you can afford the extra compute.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skip heavy A/B testing`}),` for internal tools or low-traffic products; a canary plus offline evals and human review may be enough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not auto-retrain and auto-promote`}),` without gates. Continuous training is fine; continuous promotion without evals is not.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One artifact, all environments`}),`: the same model version and serving image move from staging to production. Never retrain for production.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin everything`}),`: model snapshot IDs, tokenizer versions, container digests, prompt hashes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log the release ID and inputs`}),` with every prediction (with privacy controls), so incidents can be traced and future training can use served features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gate against the champion`}),` on frozen eval sets with slice-level checks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-warm capacity`}),` before shifting traffic, and keep the previous version warm until the new one is proven.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sticky assignment by entity key`}),` for canaries and experiments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate safety from optimisation`}),`: canary guardrails decide rollback; A/B tests decide whether to keep a change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch cost per prediction`}),` or per conversation as a first-class metric.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retain old models and eval sets`}),` for audit and reproducibility.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioning weights only`}),`, so rollback restores weights but not the preprocessing that matches them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Point-in-time leakage`}),` in training data, giving offline results production can never reach.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Floating LLM aliases`}),` that change model behaviour without any deploy on your side.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Judging canaries only on HTTP metrics`}),`, missing a model that returns plausible but wrong outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow with side effects`}),`, such as a shadow model sending notifications or charging API quotas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cold GPU pools at cutover`}),`, causing timeouts as autoscaling tries to catch up.`]}),`
`,t.jsx(n.li,{children:t.jsx(n.strong,{children:`Retraining on drifted data caused by a pipeline bug.`})}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-request random assignment`}),`, so users see inconsistent behaviour and metrics cannot be attributed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt and config registries`}),` have become standard in LLMOps platforms: prompts are versioned, evaluated and rolled out with labels similar to model aliases, and tied to traces in tools built on OpenTelemetry. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps Observability`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eval-driven development`}),`: teams run eval suites in CI on every prompt or retrieval change, the way unit tests run on code changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM gateways`}),` centralise model routing, fallbacks between providers, percentage splits and cost tracking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adapter-based deployment`}),`: shipping LoRA adapters over a shared base model makes canaries and per-tenant models cheaper than deploying full model copies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster cold starts`}),` for GPU serving through weight streaming, node-local model caches and snapshotting are an active area for inference platforms.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Service deployment`,tagline:`Code changes behaviour`,points:[`Failures are mostly loud: errors, crashes`,`Unit and integration tests are strong gates`,`Rollback restores code`,`CPU capacity scales in seconds`]},{title:`ML model deployment`,tagline:`Data and weights change behaviour`,points:[`Failures are often silent: wrong but valid outputs`,`Offline evals plus shadow and A/B are needed`,`Rollback must restore weights, features and preprocessing`,`GPU capacity can take minutes and may be scarce`]},{title:`LLM app release`,tagline:`Prompt, model and retrieval bundle`,points:[`Nondeterministic outputs, fuzzy quality`,`Golden sets, LLM judges and human review`,`Rollback is usually a config change`,`Upstream model retirements force migrations`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Deploying a model is like `,t.jsx(n.strong,{children:`introducing a new chef`}),` in a restaurant. The tasting panel (offline evals) checks their dishes against the current head chef on the same menu. Then the new chef cooks alongside in the back, and their plates are inspected but thrown away (shadow). Next they serve a few tables (canary), and only after the reviews (A/B metrics) hold up do they take over the kitchen. The old chef stays on call for a while (warm rollback). And the recipes and ingredient suppliers must be the same in the test kitchen and the real one, or the dish changes (training/serving skew).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How would you safely roll out a new version of a fraud detection model?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Register`}),` the version immutably with data snapshot, code commit and container digest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline gates`}),`: compare against the champion on a frozen eval set, including slices (merchant category, country, new accounts), and check latency on production hardware.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow`}),`: mirror live traffic, log predictions, compare score distributions and disagreement rate. Labels for fraud arrive late, so this is about safety, not accuracy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Canary`}),` by stable key (merchant or user) at a few percent, with guardrails on block rate, manual review overturn rate, latency and errors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure`}),` with delayed labels (chargebacks) and business metrics before going to 100%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep the old model warm`}),` and roll back with an alias flip. Watch drift after promotion.`]}),`
`]})}),`
`,t.jsx(c,{q:`What is training/serving skew and how do you prevent it?`,children:t.jsxs(n.p,{children:[`It is any mismatch between the inputs a model saw in training and what it receives in production. Causes: two implementations of a feature (SQL offline, application code online), point-in-time leakage, stale online values, different defaults or library versions. Prevent it with a `,t.jsx(n.strong,{children:`single feature definition`}),` feeding both offline and online stores (a feature store), `,t.jsx(n.strong,{children:`point-in-time correct joins`}),` for training data, `,t.jsx(n.strong,{children:`logging the served feature vectors`}),` and training on them, the same preprocessing code and container in both paths, and monitoring that compares online feature distributions with training distributions.`]})}),`
`,t.jsxs(c,{q:`What is the difference between shadow, canary and A/B testing for models?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow`}),`: the new model sees real requests but its outputs are not used. Zero user risk. Tests stability, latency and distribution shifts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Canary`}),`: a small share of users get the new model's decisions. Tests safety with real impact, judged on guardrails, and is rolled back automatically if they break.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A/B test`}),`: a controlled experiment with randomised, sticky assignment and a primary metric, run long enough for statistical significance. Tests whether the model is `,t.jsx(n.strong,{children:`better`}),`.`]}),`
`]}),t.jsx(n.p,{children:`They are usually used in that order. Canary is about not breaking things; A/B is about deciding to keep the change.`})]}),`
`,t.jsx(c,{q:`When would you choose batch inference over online inference?`,children:t.jsx(n.p,{children:`When predictions can be computed ahead of time and do not need request-time context: daily recommendations per user, churn scores, lead scoring, email personalisation. Batch is cheaper (spot capacity, no always-on GPUs), easier to validate (you can diff the entire output against the previous run before publishing), and rollback is swapping a table. Choose online when inputs only exist at request time (the transaction amount, the search query, the conversation) or freshness matters. Hybrids are common: batch candidate generation plus an online re-ranker.`})}),`
`,t.jsx(c,{q:`How do you roll out a prompt change in a production LLM application?`,children:t.jsxs(n.p,{children:[`Treat the prompt as part of a `,t.jsx(n.strong,{children:`versioned release bundle`}),` with the model snapshot, decoding parameters, retrieval config and tools. In CI, run an eval suite on a golden dataset: deterministic checks (format, tool calls, refusals), LLM-as-judge scoring, and comparisons against the current release, repeated to account for nondeterminism. Publish to a prompt registry, then roll out by percentage through a gateway or flag with sticky assignment. Monitor release-tagged traces for user feedback, regeneration and escalation rates, latency and token cost. Roll back by switching the active release in config, without redeploying.`]})}),`
`,t.jsx(c,{q:`Your new model needs GPUs and takes several minutes to start. How do you avoid an outage during deployment?`,children:t.jsxs(n.p,{children:[`Never let traffic arrive at cold replicas. Pre-scale the new version's pool to the target size `,t.jsx(n.strong,{children:`before`}),` shifting traffic, wait for readiness checks that include loading weights and running warm-up inference, and shift gradually. Keep a warm minimum pool for the old version until rollback is no longer likely. Reduce startup time with node-local weight caches, parallel streaming from object storage and fast-loading formats. Reserve GPU capacity for the rollout window, or if capacity is tight, replace replicas in place a few at a time with surge limits. Autoscale on queue depth or in-flight requests, not GPU utilisation.`]})}),`
`,t.jsx(c,{q:`How do you monitor a model when labels arrive weeks later?`,children:t.jsxs(n.p,{children:[`Use leading indicators: `,t.jsx(n.strong,{children:`data quality`}),` checks (nulls, schema, ranges), `,t.jsx(n.strong,{children:`input drift`}),` per feature versus the training baseline (PSI, KS tests), `,t.jsx(n.strong,{children:`prediction drift`}),` (score distribution, approval rate), `,t.jsx(n.strong,{children:`proxy metrics`}),` (manual review overturns, user feedback, clicks) and system metrics. When labels arrive, compute true quality metrics and backfill dashboards by model version. Alerts should trigger investigation, because drift may be an upstream bug rather than a real-world change, and retraining on broken data makes things worse.`]})}),`
`,t.jsx(c,{q:`What should a model registry store and why use aliases?`,children:t.jsxs(n.p,{children:[`For each immutable version: the artifact, input and output signature, training data snapshot, code commit, hyperparameters, environment or container digest, eval results and report links, owner and approval records. `,t.jsx(n.strong,{children:`Aliases`}),` such as `,t.jsx(n.code,{children:`champion`}),` and `,t.jsx(n.code,{children:`challenger`}),` let serving resolve a name to a version at deploy or load time. Promotion and rollback then become a single atomic, audited pointer change, with no artifact copying, and the history of alias moves is the audit trail of what was in production when.`]})}),`
`,t.jsx(c,{q:`How do you handle a model that needs a new feature that the old model does not use?`,children:t.jsx(n.p,{children:`Use an expand and contract approach. First, add the feature to the pipelines and online store and backfill it, while the old model keeps running (expand). Deploy the new model that reads it, through shadow and canary. Keep producing the old features as long as the old model may need to be rolled back. Only after the old version is retired, remove features no model uses (contract). Changing the meaning of an existing feature in place is dangerous; create a new feature name instead.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A model is `,t.jsx(n.strong,{children:`code, data and weights`}),` together, and it can fail silently. Register `,t.jsx(n.strong,{children:`immutable versions with lineage`}),`, gate promotion on `,t.jsx(n.strong,{children:`evals against the champion`}),`, roll out through `,t.jsx(n.strong,{children:`shadow, canary and A/B`}),` with sticky assignment and model-quality guardrails, eliminate `,t.jsx(n.strong,{children:`training/serving skew`}),` with shared feature definitions and logged features, `,t.jsx(n.strong,{children:`pre-warm GPU capacity`}),` before shifting traffic, make rollback an `,t.jsx(n.strong,{children:`alias flip`}),`, and monitor `,t.jsx(n.strong,{children:`drift`}),` with leading indicators. For LLM apps, the prompt, model snapshot, retrieval and tools form one release that follows the same discipline.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};