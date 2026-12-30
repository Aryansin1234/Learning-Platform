import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`AI & ML System Design Interviews`,summary:`How ML and LLM system design rounds differ from classic ones, a framework from problem framing to safety and cost, and 12 commonly reported questions with answer outlines.`,level:`Intermediate`,tags:[`interview`,`ML system design`,`LLM`,`RAG`,`recommendation`,`evals`,`serving`,`agents`],order:4};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An AI or ML system design round keeps the classic structure but adds four things interviewers push hard on: `,t.jsx(n.strong,{children:`how the problem is framed as a learning task`}),`, `,t.jsx(n.strong,{children:`where the data and labels come from`}),`, `,t.jsx(n.strong,{children:`how quality is measured offline and online`}),`, and `,t.jsx(n.strong,{children:`what the model costs to serve safely at the target latency`}),`. For LLM products, the common shape is `,t.jsx(n.strong,{children:`retrieval plus a model plus tools plus guardrails plus evals`}),`, behind a gateway with caching and observability. A strong answer treats the model as one replaceable component inside a measured, monitored system.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`AI or ML system design interview`}),` asks you to design a product or platform whose core behaviour depends on a learned model: a recommender, a classifier, a search ranker, a chatbot, an agent or a model-serving platform. Two flavours are commonly reported:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classic ML system design`}),` (recommendations, ranking, fraud, moderation): focus on problem framing, features, training pipelines, offline and online metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM and generative AI system design`}),` (chat assistants, RAG, coding assistants, agents): focus on retrieval, prompting, orchestration, inference serving, evals, safety and cost.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Many loops now ask a hybrid: a classic product with an AI feature added.`}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI features are in most products now`}),`, so AI prompts appear even in general system design loops (`,t.jsx(n.a,{href:`#/interview-prep/big-tech-question-bank`,children:`Question bank`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Different failure modes`}),`: models fail silently (wrong but confident answers, drift), which classic designs do not account for.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Different cost profile`}),`: GPU inference can dominate infrastructure cost, so cost per request is a first-class requirement (`,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM cost and latency`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluation is the hard part`}),`: without a measurement plan, no design choice can be justified (`,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM evals`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-these-rounds-differ`,children:`How these rounds differ`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Classic system design`}),t.jsx(n.th,{children:`ML / LLM system design`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Core question`}),t.jsx(n.td,{children:`How do we store and move data at scale?`}),t.jsx(n.td,{children:`How do we produce good predictions or answers, and know they are good?`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Correctness`}),t.jsx(n.td,{children:`Deterministic`}),t.jsx(n.td,{children:`Probabilistic; measured by metrics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Key requirements`}),t.jsx(n.td,{children:`QPS, latency, availability`}),t.jsx(n.td,{children:`Plus quality, cost per request, safety, freshness`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data`}),t.jsx(n.td,{children:`Stored and served`}),t.jsx(n.td,{children:`Also collected, labelled, versioned, used for training`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Testing`}),t.jsx(n.td,{children:`Unit and integration tests`}),t.jsx(n.td,{children:`Offline evals, online A/B tests, red-teaming`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Monitoring`}),t.jsx(n.td,{children:`Errors, latency, saturation`}),t.jsx(n.td,{children:`Plus drift, quality, hallucination, safety incidents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Main bottleneck`}),t.jsx(n.td,{children:`Database, network`}),t.jsx(n.td,{children:`Often GPU memory and throughput`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical deep dive`}),t.jsx(n.td,{children:`Sharding, caching, consistency`}),t.jsx(n.td,{children:`Retrieval quality, ranking, serving efficiency, evals`})]})]})]}),`
`,t.jsx(o,{items:[{value:`2 stages`,label:`candidate generation then ranking in most recommenders`},{value:`TTFT`,label:`time to first token, the latency users feel in chat`},{value:`offline + online`,label:`evals needed before and after launch`},{value:`cost / request`,label:`a first-class requirement for LLM systems`},{value:`8 steps`,label:`in the framework below`}]}),`
`,t.jsx(n.h2,{id:`the-framework`,children:`The framework`}),`
`,t.jsxs(n.p,{children:[`The same timeline as the `,t.jsx(n.a,{href:`#/interview-prep/system-design-framework`,children:`classic framework`}),`, with AI-specific content at each step.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% ML and LLM system design framework, with feedback from monitoring back to data
flowchart LR
  P["1. Problem framing"] --> D["2. Data and labels"]
  D --> M["3. Model choice"]
  M --> E["4. Offline evals"]
  E --> S["5. Serving"]
  S --> O["6. Online evals"]
  O --> MON["7. Monitoring"]
  MON --> SAF["8. Safety and cost"]
  MON -.->|"feedback and drift"| D
`})}),`
`,t.jsx(n.h3,{id:`1-problem-framing`,children:`1. Problem framing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Translate the business goal into an ML task: classification, ranking, retrieval, generation, or a combination.`}),`
`,t.jsxs(n.li,{children:[`Define the `,t.jsx(n.strong,{children:`business metric`}),` (watch time, resolution rate, fraud loss) and the `,t.jsx(n.strong,{children:`model metric`}),` that proxies it (NDCG, recall at K, precision at a fixed recall, answer faithfulness).`]}),`
`,t.jsx(n.li,{children:`Ask: does this need ML at all? Would rules or search do? Interviewers reward this question.`}),`
`,t.jsx(n.li,{children:`Non-functional: latency budget, QPS, freshness, cost per request, privacy constraints.`}),`
`]}),`
`,t.jsx(n.h3,{id:`2-data-and-labels`,children:`2. Data and labels`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Sources: logs, user interactions (implicit labels like clicks and dwell time), human labels, synthetic data.`}),`
`,t.jsx(n.li,{children:`Biases: position bias in click data, selection bias, class imbalance.`}),`
`,t.jsxs(n.li,{children:[`Pipelines: `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`batch vs stream`}),` feature computation, a feature store for training and serving consistency, versioned datasets in a `,t.jsx(n.a,{href:`#/data-storage/data-warehouses-lakehouses`,children:`lakehouse`}),`.`]}),`
`,t.jsxs(n.li,{children:[`For LLM apps: the document corpus, chunking, metadata, access controls and freshness (`,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`3-model-choice`,children:`3. Model choice`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Start with a baseline (popularity, heuristics, logistic regression, BM25) and justify each step of added complexity.`}),`
`,t.jsx(n.li,{children:`Classic ML: two-tower models for retrieval, gradient-boosted trees or deep models for ranking.`}),`
`,t.jsxs(n.li,{children:[`LLMs: hosted API vs open-weight self-hosted; small vs large model; prompting vs `,t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`fine-tuning`}),` vs RAG. See `,t.jsx(n.a,{href:`#/ai-llm/how-llms-work`,children:`How LLMs work`}),` and `,t.jsx(n.a,{href:`#/ai-llm/prompt-engineering`,children:`Prompt engineering`}),`.`]}),`
`,t.jsx(n.li,{children:`Routing: send easy requests to a small, cheap model and hard ones to a large one.`}),`
`]}),`
`,t.jsx(n.h3,{id:`4-offline-evaluation`,children:`4. Offline evaluation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Held-out test sets that reflect production distribution; time-based splits to avoid leakage.`}),`
`,t.jsxs(n.li,{children:[`LLM evals: golden question sets, LLM-as-judge with calibrated rubrics, human review for a sample, regression suites in CI. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM evals`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent evals`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`5-serving`,children:`5. Serving`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Latency budget split across retrieval, features, model and post-processing.`}),`
`,t.jsx(n.li,{children:`Classic ML: precompute embeddings and candidates offline; real-time features from a low-latency store; model servers behind a load balancer.`}),`
`,t.jsxs(n.li,{children:[`LLMs: continuous batching, KV cache management, streaming tokens, quantisation, speculative decoding, using engines such as vLLM or TensorRT-LLM. See `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM inference serving`}),` and `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`Tokens, context and sampling`}),`.`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM gateway`}),` for routing, quotas, fallbacks, caching and logging.`]}),`
`,t.jsxs(n.li,{children:[`Deployment: shadow, canary and rollback for models. See `,t.jsx(n.a,{href:`#/delivery/ml-model-deployment`,children:`ML model deployment`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`6-online-evaluation`,children:`6. Online evaluation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A/B tests on the business metric, with guardrail metrics (latency, complaints, safety flags). See `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature flags`}),`.`]}),`
`,t.jsx(n.li,{children:`Interleaving for ranking changes; user feedback (thumbs, edits, escalations) for LLM features.`}),`
`]}),`
`,t.jsx(n.h3,{id:`7-monitoring`,children:`7. Monitoring`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Data and prediction drift, feature freshness, model latency and GPU utilisation.`}),`
`,t.jsxs(n.li,{children:[`For LLMs: traces of every prompt, retrieval and tool call, token usage, refusal and hallucination rates. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps observability`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`8-safety-and-cost`,children:`8. Safety and cost`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Input and output guardrails, PII handling, prompt injection defences, abuse rate limits. See `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM guardrails`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent security`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Cost levers: caching, smaller models, shorter prompts, batching, quotas per tenant. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM cost and latency`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`model-lifecycle`,children:`Model lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Training
  Training --> OfflineEval
  OfflineEval --> Training: below baseline
  OfflineEval --> Shadow: beats baseline
  Shadow --> Canary: no regressions
  Canary --> ABTest
  ABTest --> Production: wins on business metric
  ABTest --> Training: loses
  Production --> Monitoring
  Monitoring --> Training: drift detected
  Monitoring --> Rollback: incident
  Rollback --> Production
`})}),`
`,t.jsx(n.h2,{id:`reference-architecture-an-llm-product`,children:`Reference architecture: an LLM product`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  U([User]) --> GW["API gateway"]
  GW --> ORCH["Orchestrator"]
  subgraph Retrieval
    EMB["Embedding model"]
    VDB[("Vector index")]
    KW[("Keyword index")]
    RR["Reranker"]
  end
  subgraph Models
    LG["LLM gateway"]
    SM["Small model"]
    LM["Large model"]
  end
  ORCH --> EMB --> VDB
  ORCH --> KW
  VDB --> RR
  KW --> RR
  RR --> ORCH
  ORCH --> G1["Input guardrails"]
  ORCH --> LG
  LG --> SM
  LG --> LM
  ORCH --> G2["Output guardrails"]
  ORCH --> T["Tools and APIs"]
  ORCH -.-> OBS[("Traces and evals")]
`})}),`
`,t.jsxs(n.p,{children:[`Related: `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`Embeddings`}),`, `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector databases`}),`, `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search engines`}),`, `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool calling and MCP`}),`.`]}),`
`,t.jsx(n.h2,{id:`walkthrough-one-rag-chatbot-request`,children:`Walkthrough: one RAG chatbot request`}),`
`,t.jsx(l,{title:`RAG assistant answering a question over company documents`,height:380,nodes:[{id:`user`,label:`Employee`,sub:`asks a question`,x:8,y:50,kind:`user`},{id:`gw`,label:`Gateway`,sub:`auth, quotas`,x:26,y:50,kind:`edge`},{id:`orch`,label:`Orchestrator`,sub:`RAG pipeline`,x:48,y:50,kind:`service`},{id:`cache`,label:`Semantic cache`,sub:`similar questions`,x:48,y:12,kind:`cache`},{id:`vdb`,label:`Vector + keyword`,sub:`ACL-filtered`,x:72,y:15,kind:`db`},{id:`llm`,label:`LLM serving`,sub:`streams tokens`,x:72,y:85,kind:`worker`},{id:`obs`,label:`Traces and evals`,sub:`quality signals`,x:92,y:50,kind:`queue`}],steps:[{from:`user`,to:`gw`,label:`How many leave days do I get`,detail:`The gateway authenticates the user, attaches their groups for access control and checks per-user token quotas.`},{from:`gw`,to:`orch`,label:`question and user context`,detail:`Input guardrails check for prompt injection and sensitive data. The question may be rewritten using chat history into a standalone query.`},{from:`orch`,to:`cache`,label:`lookup similar question`,tone:`warn`,detail:`A semantic cache can return a recent answer for a near-identical question, but only when the cached answer was built from documents this user is allowed to see.`},{from:`orch`,to:`vdb`,label:`hybrid search, top 50`,detail:`Embedding search and keyword search run in parallel with a filter on the user groups, so retrieval never returns documents the user cannot access.`},{from:`vdb`,to:`orch`,label:`chunks, then rerank to top 5`,tone:`ok`,detail:`A cross-encoder reranker orders candidates. The top chunks are packed into the prompt with source ids for citations.`},{from:`orch`,to:`llm`,label:`prompt with context`,detail:`The model is instructed to answer only from the provided sources and to say it does not know otherwise. Tokens stream back so first output arrives quickly.`},{from:`llm`,to:`user`,label:`streamed answer with citations`,tone:`ok`,detail:`Output guardrails check for leaked PII and unsupported claims. The answer shows clickable source links.`},{from:`orch`,to:`obs`,label:`trace and feedback`,detail:`The full trace, token counts, latency and user feedback are logged. A sample is scored offline for faithfulness and relevance, feeding the eval set.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as User
  participant O as Orchestrator
  participant R as Retriever
  participant L as LLM
  participant E as Eval store
  U->>O: question
  O->>R: hybrid search with ACL filter
  R-->>O: top chunks
  O->>L: prompt with sources
  L-->>U: streamed tokens
  O--)E: trace, tokens, feedback
`})}),`
`,t.jsx(n.h2,{id:`code-sketch-a-minimal-rag-step`,children:`Code sketch: a minimal RAG step`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def answer(question: str, user: User) -> Iterator[str]:
    q = rewrite_with_history(question, user.session)
    candidates = hybrid_search(q, top_k=50, acl=user.groups)   # vector + BM25
    context = rerank(q, candidates)[:5]
    prompt = build_prompt(q, context, rules="Answer only from sources. Cite ids.")
    if not input_guardrails_ok(prompt):
        yield "I cannot help with that request."
        return
    for token in llm_gateway.stream(prompt, model=route(q), max_tokens=600):
        yield token
    log_trace(user, q, context, model=route(q))
`})}),`
`,t.jsx(n.h2,{id:`12-commonly-reported-questions-with-answer-outlines`,children:`12 commonly reported questions with answer outlines`}),`
`,t.jsx(c,{q:`Design a RAG chatbot over internal company documents`,children:t.jsxs(n.p,{children:[`Frame: answer employee questions with citations; metrics are answer correctness, faithfulness and deflection of support tickets. Data: ingestion pipeline from document sources, chunking with overlap, embeddings, metadata and ACLs, incremental re-indexing via change events. Retrieval: hybrid vector and keyword search filtered by ACL, reranker. Generation: grounded prompt, citations, refusal when unsupported. Evals: golden Q and A set, LLM-as-judge for faithfulness, human review sampling. Risks: permission leaks, stale documents, prompt injection inside documents. See `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`, `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/design-rag-assistant`,children:`Design a RAG assistant`}),`.`]})}),`
`,t.jsx(c,{q:`Design a recommendation system like YouTube or Netflix home`,children:t.jsxs(n.p,{children:[`Frame: rank items to maximise long-term engagement or satisfaction, not just clicks. Two stages: candidate generation (two-tower embeddings with approximate nearest neighbour search, collaborative filtering, trending) narrowing millions to hundreds; then a ranking model scoring hundreds with rich features; then re-ranking for diversity, freshness and policy. Data: implicit feedback logs, position bias correction. Serving: precomputed embeddings, real-time features, latency budget around 100-200 ms. Evals: offline recall and NDCG, online A/B on watch time and retention. Cold start for new users and items. See `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`Embeddings`}),`, `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector databases`}),`.`]})}),`
`,t.jsx(c,{q:`Design a content moderation system`,children:t.jsxs(n.p,{children:[`Frame: detect policy-violating text, images and video at upload and on report; metrics are precision and recall per policy at a chosen operating point, plus time to action. Pipeline: fast hash matching for known bad content, cheap classifiers on every item, expensive models (including LLMs or multimodal models) on flagged items, human review queues prioritised by severity and reach. Feedback: reviewer decisions become labels. Concerns: adversarial users, multiple languages, appeals, reviewer wellbeing, regional laws. See `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM guardrails`}),`, `,t.jsx(n.a,{href:`#/ai-llm/multimodal-voice`,children:`Multimodal and voice`}),`.`]})}),`
`,t.jsx(c,{q:`Design an AI coding assistant`,children:t.jsxs(n.p,{children:[`Frame: inline completion (latency-critical, small fast model) and chat or agent mode (larger model, tools). Context: current file, open tabs, repository index with embeddings and symbol search, retrieved within a token budget. Serving: very low TTFT for completions, request cancellation as the user types, caching of prefixes. Agent mode: plan, edit, run tests in a sandbox, iterate. Evals: acceptance rate, retained code, offline benchmarks of task completion. Security: secrets, licence filters, sandboxing tool execution. See `,t.jsx(n.a,{href:`#/agentic-ai/design-coding-agent`,children:`Design a coding agent`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool calling and MCP`}),`.`]})}),`
`,t.jsx(c,{q:`Design an AI-powered search engine with answers`,children:t.jsxs(n.p,{children:[`Frame: return a synthesised answer with citations plus classic results. Pipeline: query understanding, web or index retrieval, reranking, LLM answer synthesis grounded in top sources, citation linking. Latency: stream the answer, show results first. Freshness: crawl and index pipeline. Evals: answer accuracy, citation correctness, user satisfaction. Cost: cache popular queries, route simple ones to small models. See `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search engines`}),`, `,t.jsx(n.a,{href:`#/hld-case-studies/web-crawler`,children:`Web crawler`}),`, `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]})}),`
`,t.jsx(c,{q:`Design ChatGPT`,children:t.jsxs(n.p,{children:[`Frame: multi-turn chat for many millions of users with streaming. Components: gateway with auth and quotas, conversation service storing history, context assembly (history truncation or summarisation, memory, system prompt), LLM inference cluster with continuous batching and KV cache, streaming via server-sent events or WebSockets, safety filters on input and output, tools such as search and code execution. Scaling: GPU capacity planning, priority tiers, graceful degradation to smaller models. See `,t.jsx(n.a,{href:`#/agentic-ai/design-chatgpt`,children:`Design ChatGPT`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent memory`}),`, `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM inference serving`}),`.`]})}),`
`,t.jsx(c,{q:`Design an LLM inference serving platform`,children:t.jsxs(n.p,{children:[`Frame: serve several models to many tenants with latency SLOs and maximum GPU utilisation. Key ideas: continuous batching, paged KV cache (as in vLLM), prefill and decode characteristics differ (compute-bound vs memory-bandwidth-bound), quantisation, tensor parallelism for large models, autoscaling on queue depth and tokens per second rather than CPU, model loading time, multi-LoRA serving for fine-tuned variants. Metrics: TTFT, inter-token latency, throughput, cost per million tokens. See `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM inference serving`}),`, `,t.jsx(n.a,{href:`#/delivery/kubernetes-production`,children:`Kubernetes in production`}),`.`]})}),`
`,t.jsx(c,{q:`Design a customer support agent`,children:t.jsxs(n.p,{children:[`Frame: resolve tickets automatically where safe, hand off otherwise; metrics are resolution rate, customer satisfaction and escalation correctness. Design: intent classification, RAG over help articles, tools for account lookup and refunds with strict permissions and limits, human handoff with full context, durable workflow state for multi-step cases. Safety: confirm before irreversible actions, refund caps, audit logs. Evals: replay historical tickets, simulate conversations. See `,t.jsx(n.a,{href:`#/agentic-ai/design-support-agent`,children:`Design a support agent`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable agents`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent workflow patterns`}),`.`]})}),`
`,t.jsx(c,{q:`Design a fraud detection system for payments`,children:t.jsxs(n.p,{children:[`Frame: score each transaction in real time; metrics are fraud loss caught at an acceptable false-positive rate, measured in money, not just counts. Features: real-time velocity counters (per card, device, IP) from a stream processor, historical aggregates, graph features linking accounts. Model: gradient-boosted trees are a common strong baseline. Serving: tight latency budget inside the payment authorisation path, with rules as a fallback. Labels arrive late (chargebacks weeks later), so training must handle delay. See `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`}),`, `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs stream`}),`.`]})}),`
`,t.jsx(c,{q:`Design a multi-agent research assistant`,children:t.jsxs(n.p,{children:[`Frame: answer complex questions requiring many searches and synthesis. Design: a planner agent decomposes the task, worker agents search and read in parallel, a synthesiser writes the report with citations. Concerns: cost and latency blow-up, loops and runaway tool calls (budgets and step limits), shared state, failure recovery with durable execution, evaluation of final reports. Often a single agent with good tools beats multiple agents; justify the split. See `,t.jsx(n.a,{href:`#/agentic-ai/multi-agent-systems`,children:`Multi-agent systems`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI agents`}),`.`]})}),`
`,t.jsx(c,{q:`Design an LLM gateway for a company`,children:t.jsxs(n.p,{children:[`Frame: one entry point for all teams calling hosted and self-hosted models. Features: unified API, authentication and per-team quotas in tokens, routing and fallback between providers, prompt and response caching, PII redaction, logging and cost attribution, rate limiting, policy enforcement. Concerns: added latency, streaming passthrough, provider outages. See `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM gateway`}),`, `,t.jsx(n.a,{href:`#/traffic-edge/api-gateway`,children:`API gateway`}),`, `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`}),`.`]})}),`
`,t.jsx(c,{q:`Design an evaluation platform for LLM applications`,children:t.jsxs(n.p,{children:[`Frame: let teams measure quality before and after every change to prompts, models or retrieval. Components: versioned datasets of test cases, runners that execute the application against them, scorers (exact match, LLM-as-judge with rubrics, human review), dashboards comparing runs, CI gates on regressions, sampling of production traces into new test cases. Concerns: judge bias and calibration, cost of eval runs, dataset leakage. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM evals`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent evals`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps observability`}),`.`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-llm-based-designs`,children:`Advantages and disadvantages of LLM-based designs`}),`
`,t.jsx(s,{pros:[`One general model can replace many task-specific models`,`Fast to prototype with prompting and retrieval`,`Handles open-ended language and multimodal input`,`Quality can improve by swapping in a better model behind a gateway`],cons:[`Non-deterministic outputs make testing and debugging harder`,`High and variable cost and latency per request`,`Hallucinations and prompt injection need dedicated defences`,`Dependence on external providers and fast-changing models`]}),`
`,t.jsx(n.h2,{id:`when-to-use-ml-and-when-not`,children:`When to use ML and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` when the rules are too many or too fuzzy to write by hand, there is enough data or a capable pre-trained model, and errors are tolerable or reviewable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not use`}),` when a deterministic rule or a database query solves it, when every error is unacceptable and unreviewable, or when you cannot measure quality.`]}),`
`,t.jsx(n.li,{children:`Saying "start with a rules baseline and only add a model if it beats it" is a strong interview signal.`}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State the metric first.`}),` Every model decision is justified against it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Baseline before complexity.`}),` Popularity, BM25, a heuristic or a small model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate offline and online evaluation`}),`, and say what guardrail metrics stop a launch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design the data loop`}),`: how production feedback becomes training or eval data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budget latency and cost explicitly`}),`, per stage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treat the model as replaceable`}),` behind an interface or gateway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apply least privilege to tools`}),` and confirm irreversible actions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Jumping to "fine-tune a model" before trying prompting and retrieval.`}),`
`,t.jsx(n.li,{children:`No evaluation plan, or only offline metrics.`}),`
`,t.jsx(n.li,{children:`Ignoring access control in retrieval, which leaks documents.`}),`
`,t.jsx(n.li,{children:`Forgetting cold start, position bias or label delay in classic ML.`}),`
`,t.jsx(n.li,{children:`Treating GPU serving like stateless CPU services: ignoring batching, memory and model load time.`}),`
`,t.jsx(n.li,{children:`No safety story for user-generated prompts or tool use.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Two-stage recommenders`}),` (candidate generation then ranking) are described in Google's widely cited paper on deep neural networks for YouTube recommendations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`vLLM`}),` popularised paged attention for KV cache memory management, now a common reference in serving discussions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieval-augmented generation`}),` is a standard pattern for enterprise assistants because it grounds answers in current, permissioned documents without retraining.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model Context Protocol (MCP)`}),` is an open protocol, introduced by Anthropic, for connecting models to tools and data sources. See `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool calling and MCP`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic prompts`}),` are increasingly reported: design agents that use tools, keep memory and run long tasks safely. See `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI agents`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evals as a core component`}),`, not an afterthought; interviewers often ask how you would know a prompt change made things better.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost engineering`}),`: routing, caching and smaller models are expected parts of an answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voice and multimodal`}),` assistants add real-time streaming constraints. See `,t.jsx(n.a,{href:`#/ai-llm/multimodal-voice`,children:`Multimodal and voice`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Prompting`,tagline:`Change instructions`,points:[`Fastest to iterate`,`No training cost`,`Limited by model knowledge and context window`]},{title:`RAG`,tagline:`Change the context`,points:[`Fresh, permissioned knowledge`,`Citations and traceability`,`Quality depends on retrieval`]},{title:`Fine-tuning`,tagline:`Change the weights`,points:[`Style, format and narrow skills`,`Needs data and eval discipline`,`Does not reliably add fresh facts`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsx(n.p,{children:`Designing an AI system is like running a newsroom with a brilliant but sometimes overconfident writer. You give the writer research files (retrieval), house rules (prompts and guardrails), editors who check facts before publishing (evals and output filters), a budget for overtime (cost controls) and reader feedback that shapes next week's training. The writer can be replaced by a better one without rebuilding the newsroom.`})}),`
`,t.jsx(n.h2,{id:`more-interview-questions`,children:`More interview questions`}),`
`,t.jsx(c,{q:`How would you evaluate a RAG system end to end?`,children:t.jsx(n.p,{children:`Evaluate retrieval and generation separately and together. Retrieval: recall at K and MRR on a labelled set of questions with known relevant chunks. Generation: faithfulness to retrieved sources, answer relevance and correctness, scored with LLM-as-judge rubrics calibrated against human labels. End to end: task success and user feedback in production, with A/B tests for changes. Keep a regression suite that runs in CI whenever prompts, models, chunking or embeddings change.`})}),`
`,t.jsx(c,{q:`How do you reduce LLM latency and cost in production?`,children:t.jsxs(n.p,{children:[`Route simple requests to smaller models, cache exact and semantically similar responses, reuse prompt prefixes, trim context with better retrieval, cap output tokens, stream to reduce perceived latency, batch on the server side, and use quantised models for self-hosting. Measure cost per successful task, not per call. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM cost and latency`}),`.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`An AI system design answer is a classic system design answer plus problem framing, a data loop, an evaluation plan, efficient serving and safety. Start from the metric, build a baseline, keep the model replaceable behind a gateway, measure offline and online, and budget latency and cost per stage.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};