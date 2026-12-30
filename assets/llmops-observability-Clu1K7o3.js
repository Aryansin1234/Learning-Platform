import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLMOps & Observability`,summary:`How to run LLM and agent features in production: tracing every model call and tool step, OpenTelemetry GenAI conventions, safe prompt logging, token and cost dashboards, quality and drift monitoring, feedback capture, prompt and model versioning, rollouts and incident response.`,level:`Intermediate`,tags:[`LLMOps`,`observability`,`tracing`,`OpenTelemetry`,`GenAI semantic conventions`,`token cost`,`drift`,`prompt versioning`,`evals`,`incident response`,`Langfuse`],order:9};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`LLM features fail differently from normal code: a request can return `,t.jsx(n.strong,{children:`200 OK and still be wrong`}),`, slow, expensive or unsafe. LLMOps adds three things to classic operations. `,t.jsx(n.strong,{children:`Traces`}),` with one span per model call, retrieval and tool step, so you can replay exactly what an agent did. `,t.jsx(n.strong,{children:`Quality signals`}),` (online evals, user feedback, guardrail hits) next to latency and errors, because correctness is no longer binary. And `,t.jsx(n.strong,{children:`versioned prompts, models and configs`}),` rolled out like code, with canaries, eval gates and fast rollback. OpenTelemetry's `,t.jsx(n.strong,{children:`GenAI semantic conventions`}),` give a vendor-neutral shape for all of it.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLMOps`}),`: the practices and tooling for building, shipping and operating applications that call large language models: prompt and model management, evaluation, deployment, monitoring, cost control and incident handling. It is the LLM-era cousin of MLOps, but most teams do not train the model; they `,t.jsx(n.strong,{children:`compose`}),` one (or several) via APIs or self-hosted inference.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM observability`}),`: the ability to answer, after the fact, "what did the model see, what did it do, how long did it take, what did it cost, and was the answer any good?" for any request, and to spot trends across millions of them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace`}),`: the tree of spans for one user request. In an agent, a trace typically contains an `,t.jsx(n.code,{children:`invoke_agent`}),` root, several `,t.jsx(n.code,{children:`chat`}),` spans (model calls), `,t.jsx(n.code,{children:`execute_tool`}),` spans, retrieval spans and guardrail spans.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`LLMOps builds on general `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring`}),`, `,t.jsx(n.a,{href:`#/architecture-ops/observability-pipelines`,children:`Observability Pipelines`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs and Error Budgets`}),`. This page covers what is different.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-determinism`}),`: the same input can give different outputs. You cannot reproduce a bug from a stack trace; you need the exact prompt, parameters, model version and retrieved context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silent failure`}),`: hallucinations, refusals, wrong tool arguments and off-brand tone all return HTTP 200. Error-rate dashboards stay green while users lose trust.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost is per request and unbounded`}),`: one runaway agent loop can burn more tokens than a thousand normal chats. Cost needs to be a first-class metric, attributed to features, tenants and users.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dependencies change under you`}),`: a provider updates a model alias, a retrieval index is rebuilt, a tool API changes its schema. Behaviour drifts without a deploy on your side.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents multiply the surface`}),`: a single request may involve 20 model calls and 15 tool calls. Without structured traces, debugging is guesswork.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regulation and trust`}),`: audit trails of what an AI system said and did are increasingly expected (for example under the EU AI Act for some system categories), and privacy law limits what you may store.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-telemetry-model-traces-for-agents`,children:`The telemetry model: traces for agents`}),`
`,t.jsx(n.p,{children:`Every unit of AI work becomes a span with standard attributes. The tree mirrors the agent's control flow.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One user request in an agent, as a span tree
flowchart TD
  ROOT["invoke_agent support-bot · 8.4 s"] --> G1["guardrail input · 40 ms"]
  ROOT --> C1["chat model-large · plan · 1.9 s"]
  ROOT --> R1["retrieval kb-search · 180 ms"]
  ROOT --> T1["execute_tool get_order · 220 ms"]
  ROOT --> C2["chat model-large · answer · 3.1 s"]
  ROOT --> T2["execute_tool create_refund · 2.6 s · ERROR"]
  ROOT --> C3["chat model-large · recover · 0.4 s"]
  ROOT --> G2["guardrail output · 35 ms"]
  R1 --> E1["embeddings model-embed · 30 ms"]
`})}),`
`,t.jsx(n.p,{children:`Reading this trace tells you immediately that the refund tool failed, the agent recovered with a third model call, and most latency was model time, not retrieval.`}),`
`,t.jsx(n.h3,{id:`opentelemetry-genai-semantic-conventions`,children:`OpenTelemetry GenAI semantic conventions`}),`
`,t.jsxs(n.p,{children:[`OpenTelemetry (OTel) defines `,t.jsx(n.strong,{children:`semantic conventions`}),` for generative AI so that every SDK, framework and backend uses the same names. They are still marked as in development, and some names have changed between releases, so pin the convention version you emit. At a high level:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Area`}),t.jsx(n.th,{children:`Examples of attributes and names`}),t.jsx(n.th,{children:`Purpose`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Operation`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gen_ai.operation.name`}),` (`,t.jsx(n.code,{children:`chat`}),`, `,t.jsx(n.code,{children:`embeddings`}),`, `,t.jsx(n.code,{children:`execute_tool`}),`, `,t.jsx(n.code,{children:`invoke_agent`}),`)`]}),t.jsx(n.td,{children:`What kind of AI step this span is`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Provider and model`}),t.jsxs(n.td,{children:[`provider name, `,t.jsx(n.code,{children:`gen_ai.request.model`}),`, `,t.jsx(n.code,{children:`gen_ai.response.model`})]}),t.jsx(n.td,{children:`Requested alias vs the exact model that answered`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Request params`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gen_ai.request.temperature`}),`, `,t.jsx(n.code,{children:`gen_ai.request.max_tokens`})]}),t.jsx(n.td,{children:`Reproduce the call`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Usage`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gen_ai.usage.input_tokens`}),`, `,t.jsx(n.code,{children:`gen_ai.usage.output_tokens`})]}),t.jsx(n.td,{children:`Cost and capacity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Outcome`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gen_ai.response.finish_reasons`}),`, `,t.jsx(n.code,{children:`gen_ai.response.id`})]}),t.jsx(n.td,{children:`Truncation, tool calls, content filtering`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tools`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gen_ai.tool.name`}),`, `,t.jsx(n.code,{children:`gen_ai.tool.call.id`})]}),t.jsx(n.td,{children:`Link tool spans to the model call that requested them`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metrics`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gen_ai.client.token.usage`}),`, `,t.jsx(n.code,{children:`gen_ai.client.operation.duration`})]}),t.jsx(n.td,{children:`Histograms for dashboards and alerts`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Span names follow the pattern operation plus model, such as `,t.jsx(n.code,{children:`chat model-large`}),`. `,t.jsx(n.strong,{children:`Message content`}),` (prompts, completions, tool arguments) is `,t.jsx(n.strong,{children:`opt-in`}),`, not captured by default, because it may contain personal data. Instrumentation libraries usually expose a flag or environment variable to turn content capture on, and recommend sending content as events or to a separate store rather than as span attributes.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from opentelemetry import trace

tracer = trace.get_tracer("support-bot")

def call_model(client, model: str, messages: list, prompt_version: str):
    with tracer.start_as_current_span(f"chat {model}") as span:
        span.set_attribute("gen_ai.operation.name", "chat")
        span.set_attribute("gen_ai.request.model", model)
        span.set_attribute("gen_ai.request.temperature", 0.2)
        # Custom attributes for our own versioning, namespaced to avoid clashes
        span.set_attribute("app.prompt.id", "refund-answer")
        span.set_attribute("app.prompt.version", prompt_version)

        resp = client.chat(model=model, messages=messages, temperature=0.2)

        span.set_attribute("gen_ai.response.model", resp.model)
        span.set_attribute("gen_ai.usage.input_tokens", resp.usage.input_tokens)
        span.set_attribute("gen_ai.usage.output_tokens", resp.usage.output_tokens)
        span.set_attribute("gen_ai.response.finish_reasons", [resp.finish_reason])
        return resp
`})}),`
`,t.jsxs(n.p,{children:[`In practice you rarely hand-write this: auto-instrumentation packages (for example OpenLLMetry, OpenInference, or the OTel contrib instrumentations for popular SDKs) and agent frameworks emit these spans for you. You add the `,t.jsx(n.strong,{children:`business attributes`}),`: tenant, feature, prompt version, experiment arm.`]}),`
`,t.jsx(n.h3,{id:`logging-prompts-and-outputs-safely`,children:`Logging prompts and outputs safely`}),`
`,t.jsx(n.p,{children:`Full prompts are the most useful debugging artifact and the most dangerous one. A safe design separates them from ordinary telemetry:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metadata everywhere, content selectively`}),`: spans always carry tokens, latency, model, versions and IDs. Content goes to a dedicated `,t.jsx(n.strong,{children:`prompt store`}),` with stricter access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redact before export`}),`: run PII detection (for example Microsoft Presidio or a provider's DLP service) in the collector or SDK, replacing emails, phone numbers, card numbers and secrets with typed placeholders.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash or tokenise identifiers`}),`: store a stable pseudonymous user ID, not the email.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sample content`}),`: keep 100% of metadata, but full content for, say, 1 to 10% of traffic, plus 100% of errors, flagged outputs and requests with user feedback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention and residency`}),`: short default retention (days to weeks), regional storage, deletion on user request, and tenant opt-out (many enterprise customers contractually forbid content logging).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Access control and audit`}),`: prompt viewers are a privileged role; every view is logged.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never log secrets`}),`: tool calls often carry API keys or tokens in arguments. Scrub by schema, not by regex alone.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two telemetry paths: metadata to APM, redacted content to a restricted store
sequenceDiagram
  autonumber
  participant A as Agent service
  participant C as OTel Collector
  participant P as APM backend
  participant S as Prompt store
  participant E as Online evaluator
  A->>C: spans with metadata and content events
  C->>C: drop content attributes, redact PII
  C->>P: metadata spans, all traffic
  C->>C: sample content, keep errors and flagged
  C->>S: redacted content, restricted access
  S->>E: sampled traces
  E-->>S: scores attached to trace
  E-->>P: quality metrics by version
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# OpenTelemetry Collector: drop raw content attributes and redact obvious PII before export
processors:
  attributes/strip_content:
    actions:
      - key: gen_ai.prompt
        action: delete
      - key: gen_ai.completion
        action: delete
  redaction/pii:
    allow_all_keys: true
    blocked_values:
      - "[0-9]{13,16}"                         # card-like numbers
      - "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+"     # emails
service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [attributes/strip_content, redaction/pii, batch]
      exporters: [otlphttp/apm]
`})}),`
`,t.jsx(n.h3,{id:`cost-and-token-dashboards`,children:`Cost and token dashboards`}),`
`,t.jsx(n.p,{children:`Tokens are the unit of both capacity and money. A useful cost model:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per call`}),`: input tokens, cached input tokens, output tokens (and reasoning tokens where the provider reports them), multiplied by the price for that exact model. Output tokens usually cost several times more than input tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per request`}),`: sum over all spans in the trace, including retries, embeddings and guardrail model calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Attribution`}),`: tag every span with feature, tenant, user tier and environment so finance can see cost per feature and per customer. This links to `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps and Cloud Cost`}),`.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Dashboard panel`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tokens per request, p50 and p99, by feature`}),t.jsx(n.td,{children:`Detect prompt bloat and runaway context growth`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost per day by model and feature`}),t.jsx(n.td,{children:`Budgeting, spotting a new expensive feature`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache hit rate (prompt or prefix caching)`}),t.jsx(n.td,{children:`Big lever on cost and time to first token`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model calls per agent run, distribution`}),t.jsx(n.td,{children:`Loops and runaway agents show up in the tail`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost per successful task`}),t.jsx(n.td,{children:`The number that actually matters for agents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rate-limit and quota errors by provider`}),t.jsx(n.td,{children:`Capacity planning, fallback triggers`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Set `,t.jsx(n.strong,{children:`budgets and alerts`}),`: per-tenant daily caps, per-run token ceilings for agents, and an alert when cost per request jumps after a release.`]}),`
`,t.jsx(n.h3,{id:`latency-metrics-specific-to-llms`,children:`Latency metrics specific to LLMs`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time to first token (TTFT)`}),`: what users feel in a streaming UI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inter-token latency`}),` or output tokens per second: how fast the answer streams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`End-to-end latency`}),`: dominated by output length, so always look at it alongside output tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queue time`}),` for self-hosted inference, separate from compute time (see `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference Serving`}),`).`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`1-10%`,label:`typical share of traffic with full content logged, plus all errors and flagged cases`},{value:`TTFT`,label:`the latency users notice first in streaming chat`},{value:`3-5x`,label:`output tokens often priced several times input tokens`},{value:`100%`,label:`of spans should carry model, version, tokens and tenant`},{value:`0`,label:`secrets that should ever reach a trace backend`}]}),`
`,t.jsx(n.h3,{id:`quality-monitoring`,children:`Quality monitoring`}),`
`,t.jsx(n.p,{children:`Quality is monitored with several imperfect signals, combined:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online evaluators`}),`: an LLM-as-judge or a small classifier scores a sample of production traces for faithfulness to retrieved context, relevance, toxicity, or task success. Scores attach to the trace as feedback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deterministic checks`}),`: JSON schema validity, tool argument validation, citation presence, refusal detection, response length bounds. Cheap enough to run on 100%.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guardrail hit rates`}),`: how often input or output filters fire (see `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`). A sudden rise usually means an attack or a regression.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`User signals`}),`: thumbs up and down, regenerate clicks, copy events, edits to drafts, escalation to a human, conversation abandonment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business outcomes`}),`: ticket resolution, PR merge rate, conversion. Slow but closest to truth.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Offline evaluation (golden datasets run in CI) is covered in `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`. The production loop feeds it: interesting failing traces become new test cases.`]}),`
`,t.jsx(n.h3,{id:`drift`,children:`Drift`}),`
`,t.jsx(n.p,{children:`Three kinds of drift matter for LLM applications:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Input drift`}),`: users start asking different things (a new product launch, a new language, a jailbreak trend). Detect by clustering prompt embeddings and watching cluster sizes, or by tracking topic classifier distributions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model drift`}),`: the provider changes the model behind an alias, or you upgrade. Detect by pinning dated model versions, recording `,t.jsx(n.code,{children:`gen_ai.response.model`}),`, and re-running eval suites on every change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data and tool drift`}),`: the retrieval corpus changes, an index is rebuilt with a new embedding model, or a tool's API returns a new shape. Detect via retrieval metrics (empty results, low similarity scores) and tool error rates.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`feedback-capture`,children:`Feedback capture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// Client sends feedback keyed by the trace ID returned with the response
await fetch('/api/feedback', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    traceId: response.headers.get('x-trace-id'),
    score: 0,                      // thumbs down
    reason: 'wrong_order_status',  // optional structured reason
    comment: 'It said shipped but it is still processing',
  }),
});
`})}),`
`,t.jsxs(n.p,{children:[`The key design point is `,t.jsx(n.strong,{children:`joinability`}),`: the response carries a trace ID, so feedback, evaluator scores and business events can all be attached to the exact prompt version, model and retrieved documents that produced the answer. Feedback is sparse (often a small percentage of users click anything) and biased towards negative experiences, so treat it as a signal for finding failures, not as an accuracy metric.`]}),`
`,t.jsx(n.h3,{id:`prompt-and-model-versioning`,children:`Prompt and model versioning`}),`
`,t.jsxs(n.p,{children:[`Prompts are code. Treat the full `,t.jsx(n.strong,{children:`configuration`}),` as one versioned artifact: prompt template, model ID (pinned, dated version), parameters, tool schemas, retrieval settings and guardrail config.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Store prompts in Git or a `,t.jsx(n.strong,{children:`prompt registry`}),` (Langfuse, LangSmith, MLflow and others offer one) with immutable versions and labels such as `,t.jsx(n.code,{children:`production`}),` and `,t.jsx(n.code,{children:`staging`}),`.`]}),`
`,t.jsx(n.li,{children:`Every span records the config version, so any trace can be replayed.`}),`
`,t.jsx(n.li,{children:`Changing a label is a production change: it needs review, an eval run and an audit trail.`}),`
`]}),`
`,t.jsx(n.h3,{id:`rollout-of-a-new-prompt-or-model`,children:`Rollout of a new prompt or model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of a prompt or model change
stateDiagram-v2
  [*] --> Draft
  Draft: Draft · edited in registry
  Offline: Offline evals · golden set and regression set
  Shadow: Shadow · runs on copied traffic, not shown
  Canary: Canary · 1 to 5 percent of users
  Ramp: Ramp · 25, 50, 100 percent
  Prod: Production label
  Rolled: Rolled back
  Draft --> Offline
  Offline --> Draft: score below baseline
  Offline --> Shadow
  Shadow --> Canary
  Canary --> Ramp: quality, cost, latency OK
  Canary --> Rolled: regression
  Ramp --> Prod
  Ramp --> Rolled: regression
  Rolled --> Draft
  Prod --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`Use the same machinery as `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature Flags`}),` and `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`Progressive Delivery`}),`: a flag picks the config version per user with sticky bucketing, metrics are split by version, and rollback is a flag flip, not a deploy. An `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),` is a natural place to enforce routing, fallbacks and version pinning centrally.`]}),`
`,t.jsx(n.h3,{id:`walkthrough-debugging-a-bad-answer-from-a-thumbs-down`,children:`Walkthrough: debugging a bad answer from a thumbs-down`}),`
`,t.jsx(l,{title:`From a user complaint to a fixed prompt version`,height:400,nodes:[{id:`user`,label:`User`,sub:`support chat`,x:8,y:20,kind:`user`},{id:`app`,label:`Agent service`,sub:`prompt v14`,x:34,y:20,kind:`service`},{id:`llm`,label:`LLM provider`,sub:`pinned model`,x:62,y:20,kind:`external`},{id:`coll`,label:`OTel Collector`,sub:`redact, sample`,x:34,y:78,kind:`worker`},{id:`obs`,label:`Trace store`,sub:`spans + content`,x:62,y:78,kind:`db`},{id:`eng`,label:`Engineer`,sub:`on-call`,x:90,y:50,kind:`user`}],steps:[{from:`user`,to:`app`,label:`Where is order 5521?`,detail:`The agent plans, calls the order tool, and composes an answer. Every step is a span in one trace.`},{from:`app`,to:`llm`,label:`chat: plan + answer`,detail:`Two model calls with prompt version 14. Spans record model, tokens, finish reason and prompt version.`},{from:`app`,to:`user`,label:`It has shipped`,tone:`bad`,detail:`The tool actually returned status processing. The model misread a field. HTTP status is 200, so no error alarm fires.`},{from:`user`,to:`app`,label:`thumbs down + trace ID`,tone:`warn`,detail:`Feedback is posted with the trace ID that came back in a response header, so it attaches to the exact trace.`},{from:`app`,to:`coll`,label:`spans, feedback event`,detail:`The collector strips raw content attributes from the APM path, redacts PII, and keeps full content because the trace has negative feedback.`},{from:`coll`,to:`obs`,label:`store trace`,detail:`The trace store indexes by prompt version, tenant and feedback score.`},{from:`eng`,to:`obs`,label:`filter v14 + thumbs down`,detail:`A dashboard shows negative feedback for v14 is three times v13. Opening traces reveals the tool returns a new status enum the prompt does not explain.`},{from:`eng`,to:`app`,label:`flip label back to v13`,tone:`ok`,detail:`Rollback is a label change in the prompt registry, live in seconds. The failing traces are added to the regression eval set before v15 is drafted.`}]}),`
`,t.jsx(n.h3,{id:`incident-response-for-ai-features`,children:`Incident response for AI features`}),`
`,t.jsxs(n.p,{children:[`AI incidents look different, so runbooks must say how to detect and contain them. General practice is in `,t.jsx(n.a,{href:`#/architecture-ops/incident-response`,children:`Incident Response`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Incident type`}),t.jsx(n.th,{children:`Detection`}),t.jsx(n.th,{children:`Containment`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Provider outage or rate limiting`}),t.jsx(n.td,{children:`Error and 429 rates by provider`}),t.jsx(n.td,{children:`Fail over to a secondary model or region via the gateway, degrade gracefully`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality regression after a change`}),t.jsx(n.td,{children:`Eval scores, feedback ratio, guardrail hits by version`}),t.jsx(n.td,{children:`Roll back prompt or model label`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Silent model change behind an alias`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`gen_ai.response.model`}),` changes, eval drift`]}),t.jsx(n.td,{children:`Pin dated versions, re-run evals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost spike or runaway agent`}),t.jsx(n.td,{children:`Tokens per run tail, budget alerts`}),t.jsx(n.td,{children:`Per-run ceilings, kill switch on the feature`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt injection or data leak`}),t.jsx(n.td,{children:`Guardrail alerts, output scanners, user reports`}),t.jsx(n.td,{children:`Disable affected tools, block patterns, purge logs that captured leaked data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Harmful or embarrassing output`}),t.jsx(n.td,{children:`Moderation flags, social reports`}),t.jsx(n.td,{children:`Kill switch, stricter output filter, human review queue`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Important habits: have a `,t.jsx(n.strong,{children:`kill switch`}),` per AI feature, keep a `,t.jsx(n.strong,{children:`non-AI fallback`}),` (search results, a form, a human handoff), and write postmortems that include the prompt and model versions involved and the eval case that would have caught it.`]}),`
`,t.jsx(n.h2,{id:`types-of-tooling`,children:`Types of tooling`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Category`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LLM-native tracing and evals`}),t.jsx(n.td,{children:`Langfuse, LangSmith, Arize Phoenix, W&B Weave, Braintrust`}),t.jsx(n.td,{children:`Prompt views, eval runs, datasets, feedback`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`General APM with LLM support`}),t.jsx(n.td,{children:`Datadog, New Relic, Dynatrace, Grafana, Honeycomb`}),t.jsx(n.td,{children:`Good when AI spans should sit next to the rest of the stack`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Instrumentation`}),t.jsx(n.td,{children:`OpenLLMetry, OpenInference, OTel GenAI instrumentations`}),t.jsx(n.td,{children:`Emit OTel spans from SDKs and frameworks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gateways and proxies`}),t.jsx(n.td,{children:`LiteLLM, Portkey, Helicone, cloud AI gateways`}),t.jsx(n.td,{children:`Central logging, cost, routing and limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt registries`}),t.jsx(n.td,{children:`Built into most of the above, or Git`}),t.jsx(n.td,{children:`Versioning and labels`})]})]})]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LangSmith`}),` (from the LangChain team) and `,t.jsx(n.strong,{children:`Langfuse`}),` (open source) both model applications as traces of nested runs or observations, with datasets and evaluators built on top of production traces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Arize Phoenix`}),` and the `,t.jsx(n.strong,{children:`OpenInference`}),` conventions are open source and built on OpenTelemetry, so traces can go to any OTLP backend.`]}),`
`,t.jsxs(n.li,{children:[`Major APM vendors such as `,t.jsx(n.strong,{children:`Datadog`}),` have added LLM observability products that understand token usage and prompt content alongside normal service traces.`]}),`
`,t.jsxs(n.li,{children:[`Model providers publish `,t.jsx(n.strong,{children:`status pages`}),` and dated model snapshots; production teams pin versions precisely because aliases can move.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateways`}),` such as LiteLLM and Portkey centralise logging, token accounting, budgets and fallbacks across providers, which is a common pattern in companies running many AI features.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Any bad answer can be traced to the exact prompt, model, context and tool results`,`Cost becomes visible per feature, tenant and run, so it can be controlled`,`Prompt and model changes ship safely with canaries and one-click rollback`,`Production failures feed eval sets, so quality improves over time`,`Standard OTel conventions avoid vendor lock-in for telemetry`],cons:[`Content logging creates privacy, security and compliance risk`,`Telemetry volume is large: prompts can be tens of thousands of tokens each`,`Quality signals are noisy; LLM judges have their own biases and cost`,`Conventions are still evolving, so attribute names shift between versions`,`Another set of tools and processes for teams to learn and run`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` full tracing for any agent or multi-step workflow; debugging without it is impractical.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` cost attribution as soon as more than one feature or tenant shares a model budget.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` prompt versioning and eval-gated rollouts once prompts are edited by more than one person or change more than occasionally.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Go lighter`}),` for an internal prototype: metadata spans and a small eval set are enough at first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` log content by default for regulated tenants or data you are not allowed to retain; rely on metadata and synthetic replays.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace ID in every response`}),` so feedback and support tickets can be joined to traces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin model versions`}),` and record both requested and served model names.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One versioned config`}),` for prompt, model, params, tools and retrieval settings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eval gate in CI`}),` for every prompt or model change; block on regressions against a baseline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost guardrails`}),`: per-run token ceilings, per-tenant budgets, alerts on cost per request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sample content smartly`}),`: all errors, all negative feedback, all guardrail hits, a small random share of the rest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redact at the edge`}),` of your system, before telemetry leaves the service or collector.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate dashboards`}),` for reliability (errors, latency), quality (evals, feedback) and cost, all filterable by version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kill switch and fallback`}),` for every AI feature, rehearsed in game days.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Only watching HTTP errors`}),`: quality regressions are invisible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logging everything forever`}),`: a privacy breach waiting to happen, and an expensive one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Floating model aliases`}),` in production: behaviour changes with no deploy on your side.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Untraceable prompt edits`}),` made directly in a UI with no version or review.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Averages hide agents`}),`: mean tokens per run looks fine while the p99 run loops 200 times.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treating thumbs-up rate as accuracy`}),`: most users never click, and those who do are not representative.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Judge drift`}),`: upgrading the LLM used as a judge changes your quality scores; pin and version the judge too.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenTelemetry GenAI conventions`}),` have expanded from single model calls to agents and tools (`,t.jsx(n.code,{children:`invoke_agent`}),`, `,t.jsx(n.code,{children:`execute_tool`}),`), and many frameworks now emit them natively. They are still evolving, so expect renames.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent-level metrics`}),`: teams track task success, steps per task and cost per successful task, not only per-call latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online evals as a service`}),`: trace platforms run LLM judges and classifiers continuously on sampled production traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateways as the control point`}),` for routing, caching, budgets and logging across many providers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching`}),` discounts from providers have made cache hit rate a key cost metric.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Classic APM`,tagline:`Is the service up and fast?`,points:[`Errors, latency, throughput`,`Deterministic code paths`,`Stack traces explain failures`,`Cost is infrastructure, mostly fixed`]},{title:`MLOps`,tagline:`Train, deploy, monitor your own models`,points:[`Feature stores, training pipelines`,`Model registry and retraining`,`Drift on numeric features`,`Labels arrive later for accuracy`]},{title:`LLMOps`,tagline:`Compose and operate foundation models`,points:[`Prompts, tools and retrieval as config`,`Traces of multi-step agent runs`,`Quality via evals and feedback`,`Per-token cost per request`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of a `,t.jsx(n.strong,{children:`flight data recorder plus a cockpit dashboard`}),` for a pilot who is creative but occasionally makes things up. The dashboard (metrics) shows speed, fuel burn (tokens and cost) and warnings in real time. The black box (traces with content) records every instruction and every action so investigators can replay a bad landing. The airline only lets a new pilot procedure (prompt version) fly after simulator checks (offline evals), then on a few routes first (canary), and can ground it with one call (rollback).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How would you instrument a multi-step agent for observability?`,children:t.jsxs(n.p,{children:[`Create one `,t.jsx(n.strong,{children:`trace per user request`}),` with a root `,t.jsx(n.code,{children:`invoke_agent`}),` span. Each model call is a `,t.jsx(n.code,{children:`chat`}),` span, each tool call an `,t.jsx(n.code,{children:`execute_tool`}),` span with the tool name and call ID, plus spans for retrieval, embeddings and guardrails. Use the `,t.jsx(n.strong,{children:`OpenTelemetry GenAI semantic conventions`}),` for attribute names: requested and served model, token usage, finish reasons. Add business attributes: tenant, feature, prompt and config version, experiment arm. Propagate trace context into tools and downstream services so their spans join the same trace. Store prompt and output content separately, redacted and sampled. Return the trace ID to the client so feedback joins to it. From spans, derive metrics: steps per run, tokens per run, tool error rate, cost per successful task.`]})}),`
`,t.jsx(c,{q:`How do you log prompts and responses without creating a privacy problem?`,children:t.jsxs(n.p,{children:[`Separate `,t.jsx(n.strong,{children:`metadata`}),` (always kept: tokens, model, latency, versions, pseudonymous IDs) from `,t.jsx(n.strong,{children:`content`}),` (kept selectively). Redact PII and secrets before telemetry leaves your boundary, using detectors plus schema-aware scrubbing of tool arguments. Sample content: all errors and flagged traces, a small share of normal traffic. Apply short retention, regional storage, deletion on request, and tenant-level opt-out. Make viewing content a privileged, audited action. For tenants that forbid logging, rely on metadata, aggregated eval scores and synthetic replays. Make sure your trace vendor's data processing terms match your commitments.`]})}),`
`,t.jsx(c,{q:`A prompt change shipped and quality dropped, but no alert fired. How would you prevent this?`,children:t.jsxs(n.p,{children:[`The gap is that only reliability metrics were monitored. Fixes: an `,t.jsx(n.strong,{children:`offline eval gate`}),` in CI that runs the golden and regression sets on every prompt change and blocks on drops versus baseline; `,t.jsx(n.strong,{children:`canary rollout`}),` of the new version to a small sticky cohort via a flag; `,t.jsx(n.strong,{children:`online quality metrics split by version`}),` (LLM-judge scores on sampled traffic, deterministic checks, thumbs-down ratio, regenerate rate, escalations), with alerts on relative change between canary and control; and `,t.jsx(n.strong,{children:`instant rollback`}),` by flipping the prompt label. Finally, turn the failing traces into new eval cases.`]})}),`
`,t.jsx(c,{q:`How do you attribute and control LLM cost in a multi-tenant product?`,children:t.jsx(n.p,{children:`Tag every model span with tenant, feature and user tier, and compute cost from token usage times the price of the exact served model, including cached-token discounts, embeddings, judge calls and retries. Aggregate per trace, then per feature and tenant. Controls: per-tenant budgets and rate limits at the gateway, per-run token and step ceilings for agents, routing simple requests to cheaper models, prompt and response caching, context trimming, and alerts when cost per request or per successful task jumps after a release.`})}),`
`,t.jsx(c,{q:`What is drift in an LLM application and how do you detect it?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Input drift`}),`: user requests change; detect by clustering prompt embeddings or classifying topics and watching distributions. `,t.jsx(n.strong,{children:`Model drift`}),`: the model behind an alias changes or you upgrade; detect by pinning versions, recording the served model and re-running evals. `,t.jsx(n.strong,{children:`Data or tool drift`}),`: the retrieval corpus, embedding model or tool API changes; detect through retrieval health (empty results, similarity score distributions) and tool error rates. Respond by updating eval sets, prompts or routing, and by re-indexing when embedding models change.`]})}),`
`,t.jsx(c,{q:`Why is user feedback not enough as a quality metric?`,children:t.jsxs(n.p,{children:[`It is `,t.jsx(n.strong,{children:`sparse`}),` (few users click), `,t.jsx(n.strong,{children:`biased`}),` (people react more to bad answers, and some never complain), `,t.jsx(n.strong,{children:`delayed`}),`, and `,t.jsx(n.strong,{children:`ambiguous`}),` (a thumbs-down may be about the product, not the answer). It is excellent for finding failure examples, but for measuring quality you combine it with implicit signals (regenerate, edits, abandonment), online evaluator scores on random samples, deterministic checks, and downstream business outcomes.`]})}),`
`,t.jsx(c,{q:`How do you version prompts and roll them out safely?`,children:t.jsxs(n.p,{children:[`Treat the whole config (template, pinned model, parameters, tool schemas, retrieval settings) as one immutable, versioned artifact in Git or a prompt registry, with labels like `,t.jsx(n.code,{children:`production`}),`. Changes go through review and an eval run. Rollout uses a flag with sticky bucketing: shadow on copied traffic if risky, canary at 1 to 5%, ramp while comparing quality, cost and latency by version. Every span records the version so you can compare and replay. Rollback is a label flip.`]})}),`
`,t.jsx(c,{q:`What belongs in an incident runbook for an AI feature?`,children:t.jsx(n.p,{children:`How to detect each AI-specific failure (provider outage, quality regression, cost spike, prompt injection, harmful output) and what to do: fail over models via the gateway, roll back the prompt or model label, hit the feature kill switch, disable a dangerous tool, tighten guardrails, switch to a non-AI fallback, and purge logs if sensitive data was captured. Include where the dashboards are, who owns provider escalation, and how to find traces by version. Postmortems should record versions involved and add a regression eval case.`})}),`
`,t.jsx(c,{q:`Which latency metrics matter for a streaming LLM feature?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Time to first token`}),`, which drives perceived responsiveness; `,t.jsx(n.strong,{children:`output tokens per second`}),` or inter-token latency, which drives how fast the answer reads; `,t.jsx(n.strong,{children:`end-to-end latency`}),`, always interpreted with output length; and for self-hosted models, `,t.jsx(n.strong,{children:`queue time`}),` versus compute time. For agents, add total steps and per-tool latency, since tool calls often dominate. Track p50 and p99 by model and feature, and alert on TTFT, because that is what users notice first.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`LLMOps = `,t.jsx(n.strong,{children:`traces, quality signals and versioned configs`}),`. Instrument every model, tool and retrieval step as OTel GenAI spans, keep content separate, redacted and sampled, and attribute tokens and cost to features and tenants. Measure quality with evals, checks and feedback, all split by prompt and model version. Ship prompt and model changes like code: eval gate, canary, sticky flags and one-flip rollback, with a kill switch and fallback for every AI feature.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};