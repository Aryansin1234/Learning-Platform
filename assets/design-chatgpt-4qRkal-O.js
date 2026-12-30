import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Design a ChatGPT-style Assistant`,summary:`A full system design for a consumer AI assistant at 100M+ user scale: streaming over SSE, conversation storage, context assembly, model routing, GPU capacity and queueing, tiered rate limits, tools, file uploads, memory, safety and multi-region serving.`,level:`Advanced`,tags:[`HLD`,`ChatGPT`,`LLM serving`,`SSE`,`streaming`,`context window`,`model routing`,`GPU scheduling`,`rate limiting`,`memory`,`safety`,`multi-region`],order:10};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A ChatGPT-style assistant is a `,t.jsx(n.strong,{children:`chat product on top of a scarce, expensive resource: GPUs`}),`. The request path is: authenticate, check the tier's `,t.jsx(n.strong,{children:`token-based rate limit`}),`, load the conversation, `,t.jsx(n.strong,{children:`assemble context`}),` (system prompt, memory, history, files, tool results) within the context window, `,t.jsx(n.strong,{children:`route`}),` to a model, wait in a `,t.jsx(n.strong,{children:`priority queue`}),` for GPU capacity, and `,t.jsx(n.strong,{children:`stream tokens back over SSE`}),` while persisting the message. Conversations live in a sharded store keyed by user. The hard parts are `,t.jsx(n.strong,{children:`GPU capacity planning and admission control`}),`, `,t.jsx(n.strong,{children:`long-lived streaming connections`}),` at hundreds of thousands of concurrent streams, `,t.jsx(n.strong,{children:`context management`}),`, a `,t.jsx(n.strong,{children:`tool-calling loop`}),` with sandboxes, and a `,t.jsx(n.strong,{children:`safety layer`}),` that does not ruin latency.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`ChatGPT-style assistant`}),` is a multi-turn conversational product (ChatGPT, Gemini, Claude.ai, Microsoft Copilot are well-known examples) where users send messages and receive model-generated replies that stream in token by token. Beyond plain chat it offers tools (web search, code execution, image generation), file and image uploads, persistent memory across conversations, and paid tiers with higher limits and stronger models. OpenAI has publicly reported hundreds of millions of weekly users for ChatGPT, so "100M+ users" is a realistic design target.`]}),`
`,t.jsxs(n.p,{children:[`This page designs the `,t.jsx(n.strong,{children:`product and serving platform`}),`, not model training. Model internals are in `,t.jsx(n.a,{href:`#/ai-llm/how-llms-work`,children:`How LLMs Work`}),` and serving internals in `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference Serving`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Create conversations, send a message, receive a `,t.jsx(n.strong,{children:`streamed`}),` reply; stop generation mid-stream.`]}),`
`,t.jsx(n.li,{children:`List, rename, search, share and delete conversations; regenerate or edit a previous message (branching).`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model choice`}),`: an automatic default plus a picker for paid tiers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools`}),`: web search with citations, code execution in a sandbox, image generation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`File uploads`}),`: PDFs, documents, spreadsheets and images used as context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory`}),`: the assistant can remember user facts across conversations; users can view and delete them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiers`}),`: free, paid and enterprise with different models, limits and data policies.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time to first token`}),` p50 under about 1 s and p99 under a few seconds for the default model under normal load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Streaming smoothness`}),`: steady token flow, faster than reading speed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),` 99.9% or better for chat; degrade (smaller model, queue, disable tools) rather than fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: a message the user saw must not disappear from history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fairness and cost control`}),`: free users must not starve paid users; abuse must not exhaust GPUs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety and privacy`}),`: moderation of inputs and outputs, enterprise data not used for training, data residency options, deletion honoured.`]}),`
`,t.jsx(n.li,{children:`Global users with low latency.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.p,{children:[`Training and fine-tuning models, the voice pipeline in depth (see `,t.jsx(n.a,{href:`#/ai-llm/multimodal-voice`,children:`Multimodal and Voice`}),`), billing internals, and the developer API product (similar platform, different front door).`]}),`
`,t.jsx(n.h2,{id:`step-2-estimates`,children:`Step 2: Estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 100M daily active users, 10 messages per user per day, average assembled context 2,000 input tokens per message (history plus system prompt plus memory), average reply 500 output tokens, average generation time about 15 s, peak at 3x average.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Messages per day`}),t.jsx(n.td,{children:`100M x 10`}),t.jsx(n.td,{children:`1B`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average message rate`}),t.jsx(n.td,{children:`1B / 86,400`}),t.jsx(n.td,{children:`about 11.6K per second, peak about 35K`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output tokens per second`}),t.jsx(n.td,{children:`11.6K x 500`}),t.jsx(n.td,{children:`about 5.8M per second average, about 17M at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Input (prefill) tokens per second`}),t.jsx(n.td,{children:`11.6K x 2,000`}),t.jsx(n.td,{children:`about 23M per second average`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent streams`}),t.jsx(n.td,{children:`11.6K/s x 15 s`}),t.jsx(n.td,{children:`about 175K average, about 500K at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GPUs for decode`}),t.jsx(n.td,{children:`assume 1,500 output tokens per second per GPU for a large model with batching`}),t.jsx(n.td,{children:`about 3.9K average, about 12K at peak, before headroom and prefill`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Message storage`}),t.jsx(n.td,{children:`1B x about 2 KB with metadata`}),t.jsx(n.td,{children:`about 2 TB per day, about 730 TB per year before replication`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`File uploads`}),t.jsx(n.td,{children:`2% of messages x 1 MB`}),t.jsx(n.td,{children:`about 20 TB per day to object storage`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The GPU number is the one to discuss: throughput per GPU varies by an order of magnitude with model size, quantization, batch size and hardware, so state it as an assumption. The conclusion is robust: `,t.jsx(n.strong,{children:`thousands to tens of thousands of GPUs`}),`, which is why routing, caching and admission control matter more than anything in the web tier.`]}),`
`,t.jsx(i,{items:[{value:`~12K/s`,label:`average messages (1B per day), about 35K at peak`},{value:`~6M/s`,label:`output tokens generated on average`},{value:`~500K`,label:`concurrent SSE streams at peak`},{value:`10K+`,label:`GPUs at peak under the stated assumptions`},{value:`~2 TB/day`,label:`new conversation data before replication`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/conversations
201 Created
{ "conversationId": "c_8f2", "title": null }

POST /v1/conversations/c_8f2/messages
Authorization: Bearer <token>
Accept: text/event-stream
Idempotency-Key: 4c1e-...
{ "parentMessageId": "m_101",
  "content": [{ "type": "text", "text": "Summarise the attached PDF" },
              { "type": "file", "fileId": "f_77" }],
  "model": "auto",
  "tools": ["web_search", "code"] }

200 OK
Content-Type: text/event-stream

event: message.created
data: {"messageId":"m_102","model":"model-large-2026-10"}

event: delta
data: {"text":"The report argues"}

event: done
data: {"finishReason":"stop","usage":{"input":2140,"output":486}}

POST /v1/conversations/c_8f2/messages/m_102/stop
GET  /v1/conversations?cursor=...
GET  /v1/conversations/c_8f2            (messages tree)
POST /v1/files                          (presigned upload URL)
GET  /v1/memories     DELETE /v1/memories/{id}
`})}),`
`,t.jsx(n.p,{children:`Design notes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SSE over HTTP`}),` fits one-way token streaming, works through proxies and CDNs, and is what the major LLM APIs use for streaming. `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),` are an option for voice or full-duplex features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`parentMessageId`}),` makes the conversation a `,t.jsx(n.strong,{children:`tree`}),`, so edits and regenerations create branches instead of overwriting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency-Key`}),` prevents a retried POST (flaky mobile network) from generating twice and being billed twice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resumable streams`}),`: SSE `,t.jsx(n.code,{children:`id:`}),` fields per event let a client reconnect with `,t.jsx(n.code,{children:`Last-Event-ID`}),` and resume from a buffered position.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Core entities for conversations, memory and files
erDiagram
  USER ||--o{ CONVERSATION : "owns"
  CONVERSATION ||--o{ MESSAGE : "contains"
  MESSAGE ||--o{ MESSAGE : "parent of"
  USER ||--o{ MEMORY : "has"
  USER ||--o{ FILE : "uploads"
  MESSAGE }o--o{ FILE : "attaches"
  USER {
    string user_id
    string tier
    string region
    string data_policy
  }
  CONVERSATION {
    string conversation_id
    string user_id
    string title
    string current_leaf_id
    timestamp updated_at
  }
  MESSAGE {
    string message_id
    string conversation_id
    string parent_id
    string role
    json content
    string model
    int input_tokens
    int output_tokens
  }
  FILE {
    string file_id
    string object_key
    string status
    string extracted_text_key
  }
  MEMORY {
    string memory_id
    string text
    vector embedding
    timestamp created_at
  }
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key and reason`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conversations and messages`}),t.jsx(n.td,{children:`Wide-column or sharded relational (Cassandra, ScyllaDB, DynamoDB, Vitess, CockroachDB)`}),t.jsxs(n.td,{children:[`Partition by `,t.jsx(n.code,{children:`user_id`}),`, cluster by conversation and time: "list my chats" and "load this chat" are single-partition reads`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Files`}),t.jsx(n.td,{children:`Object storage plus metadata table`}),t.jsx(n.td,{children:`Large blobs, presigned uploads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extracted file chunks`}),t.jsx(n.td,{children:`Vector index per user or per conversation`}),t.jsx(n.td,{children:`Retrieval over long documents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memories`}),t.jsx(n.td,{children:`Small table plus embeddings per user`}),t.jsx(n.td,{children:`Few hundred items per user, loaded or searched per request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rate-limit counters`}),t.jsx(n.td,{children:`Redis cluster`}),t.jsx(n.td,{children:`Sub-millisecond atomic increments`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conversation search`}),t.jsx(n.td,{children:`Search index (OpenSearch) per user shard`}),t.jsx(n.td,{children:`Full-text search over own history`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Usage events`}),t.jsx(n.td,{children:`Kafka to a warehouse`}),t.jsx(n.td,{children:`Billing, analytics, abuse detection`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Messages are append-only. A partially streamed assistant message is written with status `,t.jsx(n.code,{children:`streaming`}),`, updated in chunks, and finalised with `,t.jsx(n.code,{children:`complete`}),` or `,t.jsx(n.code,{children:`stopped`}),`, so a crash never leaves a message the user saw but history lacks.`]}),`
`,t.jsx(n.h2,{id:`step-5-context-assembly`,children:`Step 5: Context assembly`}),`
`,t.jsx(n.p,{children:`Every turn, the orchestrator builds the prompt from many sources and must fit it in the model's context window and the cost budget.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Building the prompt for one turn
flowchart LR
  SYS["System prompt · versioned"] --> ASM["Context assembler"]
  MEM["Relevant memories"] --> ASM
  HIST["Conversation history · active branch"] --> ASM
  SUM["Rolling summary of old turns"] --> ASM
  FILES["File chunks · retrieved"] --> ASM
  TOOLS["Tool schemas · enabled tools"] --> ASM
  ASM --> BUDGET{"Fits token budget?"}
  BUDGET -- yes --> OUT["Final prompt"]
  BUDGET -- no --> TRIM["Trim: summarise, drop old turns, fewer chunks"]
  TRIM --> ASM
`})}),`
`,t.jsx(n.p,{children:`Rules of thumb:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Order for cache reuse`}),`: stable parts first (system prompt, tool schemas, memory), then history, then the new message. Inference engines and providers reuse the `,t.jsx(n.strong,{children:`KV cache for a shared prefix`}),`, so keeping the prefix stable across turns cuts time to first token and cost substantially. See `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`Tokens, Context and Sampling`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`History`}),`: walk the active branch from leaf to root, include recent turns verbatim, and replace older ones with a `,t.jsx(n.strong,{children:`rolling summary`}),` generated asynchronously after each turn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Files`}),`: small files go in whole; large ones are chunked, embedded and retrieved per question, as in `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reserve output budget`}),`: context window minus max output tokens is the input budget.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tokenize once`}),` with the target model's tokenizer; different models count differently.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-model-routing`,children:`Step 6: Model routing`}),`
`,t.jsxs(n.p,{children:[`Not every message needs the biggest model. A `,t.jsx(n.strong,{children:`router`}),` chooses per request:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tier entitlements`}),`: which models this user may use and how much of each.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request difficulty`}),`: a lightweight classifier (or heuristics: length, attachments, code, math) picks a fast small model, a large model, or a slower reasoning model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity`}),`: current queue depth and GPU availability per model pool and region; under pressure, free-tier "auto" traffic is downgraded first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Features`}),`: vision inputs need a multimodal model; long files need a long-context model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Experiments`}),`: a share of traffic goes to a candidate model version, with sticky bucketing.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Routing lives in an internal `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),` that also handles fallbacks, retries and token accounting.`]}),`
`,t.jsx(n.h2,{id:`step-7-gpu-capacity-batching-and-queueing`,children:`Step 7: GPU capacity, batching and queueing`}),`
`,t.jsx(n.p,{children:`This is the deep-dive interviewers push hardest on.`}),`
`,t.jsx(n.h3,{id:`how-inference-servers-use-gpus`,children:`How inference servers use GPUs`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefill`}),` processes all input tokens in parallel (compute-bound); `,t.jsx(n.strong,{children:`decode`}),` generates one token at a time per sequence (memory-bandwidth-bound).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuous batching`}),` (vLLM, TensorRT-LLM, SGLang, TGI) adds and removes sequences from the running batch every step, so the GPU stays busy and short requests are not stuck behind long ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV cache`}),` memory per sequence grows with context length; it, not compute, usually limits how many concurrent sequences a GPU holds. Paged KV memory (PagedAttention in vLLM) reduces fragmentation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix caching`}),` reuses KV for repeated system prompts and earlier turns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disaggregated prefill and decode`}),` on separate GPU pools is used at large scale so long prompts do not stall token streaming.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Speculative decoding`}),` and quantization raise tokens per second per GPU.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`admission-control-and-queues`,children:`Admission control and queues`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Priority admission in front of GPU pools
flowchart TB
  REQ["Incoming generation"] --> RL{"Tier rate limit OK?"}
  RL -- no --> R429["429 with retry-after or downgrade"]
  RL -- yes --> Q{"Priority queue per model pool"}
  Q --> P0["P0 · enterprise and paid"]
  Q --> P1["P1 · free interactive"]
  Q --> P2["P2 · batch and background"]
  P0 --> SCHED["Scheduler · KV-cache aware"]
  P1 --> SCHED
  P2 --> SCHED
  SCHED --> POOL1["GPU pool · model-large"]
  SCHED --> POOL2["GPU pool · model-small"]
  SCHED -.->|"queue too long"| DEG["Degrade · smaller model or wait message"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-pool queues with priorities`}),`: paid and enterprise first, free interactive next, background work (summaries, memory extraction, title generation) last and preemptible.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queue-time SLO`}),`: if estimated wait exceeds a threshold, degrade (route to a smaller model), show "high demand" messaging, or reject with `,t.jsx(n.code,{children:`Retry-After`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV-aware scheduling`}),`: send follow-up turns to a replica that already has this conversation's prefix cached (session affinity by conversation ID with consistent hashing), falling back to any replica.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autoscaling is slow`}),`: loading weights onto new GPUs takes minutes and GPUs are scarce, so capacity is provisioned for forecast peaks plus headroom, with spare capacity lent to batch workloads off-peak.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-rate-limits-per-tier`,children:`Step 8: Rate limits per tier`}),`
`,t.jsxs(n.p,{children:[`Limits are measured in `,t.jsx(n.strong,{children:`tokens and model-weighted units`}),`, not just requests, because a 100K-token request costs far more than a short one.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tier`}),t.jsx(n.th,{children:`Example policy`}),t.jsx(n.th,{children:`Enforcement`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Free`}),t.jsx(n.td,{children:`Small budget on the large model per rolling window, then fallback to small model`}),t.jsx(n.td,{children:`Token bucket in Redis keyed by user and model class`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Paid`}),t.jsx(n.td,{children:`Larger budgets, access to more models, priority P0`}),t.jsx(n.td,{children:`Same, larger buckets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Enterprise`}),t.jsx(n.td,{children:`Per-seat and per-org pooled limits, admin controls`}),t.jsx(n.td,{children:`Org-level bucket plus per-user bucket`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Abuse`}),t.jsx(n.td,{children:`Per-IP and per-device limits, anomaly detection`}),t.jsx(n.td,{children:`Edge WAF plus rate limiter`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def admit(user, model_class, est_input_tokens, max_output_tokens, redis):
    cost = weight[model_class] * (est_input_tokens + max_output_tokens)
    key = f"rl:{user.id}:{model_class}"
    # Atomic token bucket in a Lua script; returns remaining tokens or -1
    remaining = redis.evalsha(TOKEN_BUCKET_SHA, 1, key,
                              capacity[user.tier], refill_per_sec[user.tier], cost)
    if remaining < 0:
        return Decision.DOWNGRADE if user.tier == "free" else Decision.REJECT
    return Decision.ADMIT

# After generation, refund unused output tokens so limits reflect actual usage
def settle(user, model_class, reserved_output, actual_output, redis):
    refund = weight[model_class] * (reserved_output - actual_output)
    redis.incrbyfloat(f"rl:{user.id}:{model_class}", refund)
`})}),`
`,t.jsxs(n.p,{children:[`Reserve on admission, `,t.jsx(n.strong,{children:`settle`}),` on completion. Details of algorithms are in `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate Limiting`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-9-the-streaming-path`,children:`Step 9: The streaming path`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One turn with streaming and persistence
sequenceDiagram
  autonumber
  participant C as Client
  participant E as Edge and API gateway
  participant O as Chat orchestrator
  participant S as Conversation store
  participant M as Safety service
  participant G as LLM gateway
  participant I as Inference pool
  C->>E: POST message, Accept event-stream
  E->>O: forward, authenticated user
  O->>O: rate limit reserve
  O->>S: load branch, summary, memories
  O->>M: moderate input
  M-->>O: allowed
  O->>G: generate, routed model, priority
  G->>I: enqueue then schedule
  I-->>G: token stream
  G-->>O: token stream
  O-->>C: SSE delta events
  O->>S: append chunks, status streaming
  O->>M: scan output windows
  I-->>G: finish stop
  O->>S: finalise message, usage
  O-->>C: SSE done
  O--)O: async title, summary, memory extraction
`})}),`
`,t.jsx(n.p,{children:`Engineering details:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection tier`}),`: the edge and gateway must hold hundreds of thousands of idle-ish long-lived HTTP connections. Use event-driven proxies (Envoy, NGINX) with long timeouts, HTTP/2 or HTTP/3 to the client, and disable response buffering so tokens flush immediately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decouple generation from the connection`}),`: the orchestrator writes tokens to a per-message stream buffer (Redis Streams or an in-memory ring with replication). If the client drops, generation can continue and the client reconnects with `,t.jsx(n.code,{children:`Last-Event-ID`}),`; if the user presses stop, a cancel signal frees the GPU slot immediately.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch writes`}),`: persist every N tokens or every few hundred milliseconds, not per token.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backpressure`}),`: if a client reads slowly, buffer server-side rather than slowing the GPU batch.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`walkthrough-a-message-with-a-web-search-tool-call`,children:`Walkthrough: a message with a web search tool call`}),`
`,t.jsx(c,{title:`One turn: route, queue, tool call, stream, persist`,height:420,nodes:[{id:`client`,label:`Client`,sub:`web or mobile`,x:7,y:50,kind:`client`},{id:`edge`,label:`Edge gateway`,sub:`auth, SSE`,x:24,y:50,kind:`edge`},{id:`orch`,label:`Orchestrator`,sub:`context + tools`,x:45,y:50,kind:`service`},{id:`store`,label:`Conversation DB`,sub:`by user_id`,x:45,y:88,kind:`db`},{id:`rl`,label:`Rate limiter`,sub:`Redis buckets`,x:45,y:12,kind:`cache`},{id:`gw`,label:`LLM gateway`,sub:`route, queue`,x:68,y:30,kind:`lb`},{id:`gpu`,label:`GPU pool`,sub:`continuous batching`,x:90,y:30,kind:`worker`},{id:`search`,label:`Search tool`,sub:`web index`,x:80,y:78,kind:`external`}],steps:[{from:`client`,to:`edge`,label:`POST message (SSE)`,detail:`The user asks about today’s news. The edge terminates TLS, validates the session and keeps the connection open for streaming.`},{from:`orch`,to:`rl`,label:`reserve 4K weighted tokens`,tone:`ok`,detail:`The paid user has budget left. Tokens are reserved now and settled after generation.`},{from:`orch`,to:`store`,label:`load branch + memories`,detail:`One partition read by user ID returns the active branch, rolling summary and a handful of memories.`},{from:`orch`,to:`gw`,label:`generate: model auto, P0`,detail:`The router picks the default large model. The gateway places the request in the P0 queue for that pool, preferring the replica holding this conversation’s cached prefix.`},{from:`gpu`,to:`orch`,label:`tool call: web_search`,tone:`warn`,detail:`The model emits a structured tool call instead of text. The client receives a tool.call event so the UI shows Searching.`},{from:`orch`,to:`search`,label:`query, top results`,detail:`The orchestrator runs the search, fetches and cleans a few pages, and appends them with source URLs to the context.`},{from:`gw`,to:`gpu`,label:`continue with results`,detail:`The second model call reuses the KV cache for the shared prefix, so only the new tokens need prefill.`},{from:`orch`,to:`client`,label:`SSE deltas with citations`,tone:`ok`,detail:`Tokens stream to the client as they are produced, while an output scanner checks windows of text in parallel.`},{from:`orch`,to:`store`,label:`finalise message, usage`,tone:`ok`,detail:`The full message, citations, model and token usage are stored. Background jobs then update the title, summary and memory.`}]}),`
`,t.jsx(n.h2,{id:`step-10-tools`,children:`Step 10: Tools`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool calling`}),`: the model returns a structured call; the orchestrator executes it and loops (see `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`). Cap iterations per turn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Web search`}),`: query rewriting, a search backend, page fetch and cleaning, then citations in the answer. Cache popular results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code execution`}),`: each conversation gets an isolated sandbox (gVisor or Firecracker microVM style isolation), with no network or restricted egress, CPU and memory limits, a wall-clock timeout, and files mounted from the conversation. Pre-warmed pools keep startup fast; idle sandboxes are reclaimed after minutes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Image generation`}),`: a separate GPU pool and queue, usually asynchronous with a progress event.`]}),`
`,t.jsxs(n.li,{children:[`Tool outputs are `,t.jsx(n.strong,{children:`untrusted input`}),` to the model: web pages can contain prompt injections, so they are delimited, filtered and never granted authority (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-file-uploads`,children:`Step 11: File uploads`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Client requests a `,t.jsx(n.strong,{children:`presigned URL`}),` and uploads directly to object storage.`]}),`
`,t.jsx(n.li,{children:`An upload event triggers a pipeline: malware scan, type detection, text extraction (PDF parsing, OCR for scans), chunking, embedding into a per-user index.`}),`
`,t.jsxs(n.li,{children:[`File status goes `,t.jsx(n.code,{children:`uploaded`}),`, `,t.jsx(n.code,{children:`processing`}),`, `,t.jsx(n.code,{children:`ready`}),`; the message waits for `,t.jsx(n.code,{children:`ready`}),` or proceeds with partial content.`]}),`
`,t.jsx(n.li,{children:`Images go straight to multimodal models (resized), no extraction needed.`}),`
`,t.jsx(n.li,{children:`Retention follows the user's data policy; deleting a conversation deletes its derived chunks too.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-memory`,children:`Step 12: Memory`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extraction`}),`: after a turn, a background job asks a small model whether anything is worth remembering ("user is vegetarian", "prefers Python"). Candidates are deduplicated against existing memories.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage`}),`: a few hundred short facts per user, with embeddings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),`: at context time, include all memories if few, or retrieve the top relevant ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control`}),`: users can view, edit, delete and disable memory; temporary chats skip it. Enterprise admins can turn it off.`]}),`
`,t.jsxs(n.li,{children:[`Patterns are covered in `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-safety-layer`,children:`Step 13: Safety layer`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Input moderation`}),`: fast classifiers on the prompt for clear policy violations, run in parallel with context loading to hide latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Output moderation`}),`: stream-time scanning over windows of generated text; on a violation, stop the stream and replace the message. A small delay buffer trades a little latency for the ability to stop before showing bad text.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Abuse`}),`: account-level signals, rate limits, device fingerprinting, detection of automated scraping.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy`}),`: enterprise and opted-out data excluded from training; PII-safe logging as in `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`More in `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-14-high-level-architecture`,children:`Step 14: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Global view: stateless app tier per region, GPU pools as the scarce resource
flowchart LR
  subgraph Clients
    WEB([Web])
    MOB([Mobile])
  end
  subgraph Edge
    CDN["CDN and WAF"]
    GWY["API gateway · SSE"]
  end
  subgraph AppRegion["App region"]
    ORCH["Chat orchestrator"]
    TOOLS["Tool runners"]
    SBX["Code sandboxes"]
    SAFE["Safety service"]
    RLIM[("Redis · rate limits")]
    BUF[("Stream buffers")]
  end
  subgraph Data
    CONV[("Conversation store")]
    OBJ[("Object storage · files")]
    VEC[("Vector index · files, memory")]
    BUS[["Kafka · usage events"]]
  end
  subgraph Inference
    LGW["LLM gateway · router"]
    GPU1["GPU pool A · large"]
    GPU2["GPU pool B · small"]
    GPU3["GPU pool C · image"]
  end
  WEB --> CDN
  MOB --> CDN
  CDN --> GWY --> ORCH
  ORCH --> RLIM
  ORCH --> BUF
  ORCH --> SAFE
  ORCH --> CONV
  ORCH --> VEC
  ORCH --> TOOLS --> SBX
  ORCH --> LGW
  LGW --> GPU1
  LGW --> GPU2
  LGW --> GPU3
  ORCH --> BUS
  TOOLS --> OBJ
`})}),`
`,t.jsx(n.h2,{id:`step-15-multi-region`,children:`Step 15: Multi-region`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`User data has a home region`}),` (residency, latency): conversations are stored there and replicated to a secondary region for disaster recovery. See `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-Region Architecture`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GPU pools are global`}),`: GPU capacity is scarcer than data-center locations, so inference may run in a different region from the app tier. The gateway routes to the region with capacity, constrained by residency rules for enterprise tenants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover`}),`: if a GPU region fails, traffic shifts to others; queues grow and the router degrades free traffic first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge`}),`: anycast or geo-DNS to the nearest edge; stream connections terminate close to users.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-caching`,children:`Scaling and caching`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`App tier`}),`: stateless orchestrators scale horizontally on connection count and CPU.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conversation store`}),`: shard by `,t.jsx(n.code,{children:`user_id`}),`; hot users are not a problem because each user is bounded.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix and KV cache`}),`: the biggest cache in the system; affinity routing raises hit rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Background work`}),` (titles, summaries, memory, embeddings) goes to cheap models and off-peak capacity.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GPU capacity exhausted`}),t.jsx(n.td,{children:`Long queues, timeouts`}),t.jsx(n.td,{children:`Priority queues, downgrade to smaller model, high-demand message, preempt background work`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inference replica crashes mid-stream`}),t.jsx(n.td,{children:`Partial reply`}),t.jsx(n.td,{children:`Resume from stream buffer on a new replica with the partial output as prefix, or mark message incomplete with retry`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client disconnects`}),t.jsx(n.td,{children:`Wasted GPU or lost reply`}),t.jsx(n.td,{children:`Continue and persist, resumable SSE, cancel on explicit stop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conversation store slow`}),t.jsx(n.td,{children:`Slow time to first token`}),t.jsx(n.td,{children:`Cache recent branch in Redis, timeouts, read replicas`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Safety service down`}),t.jsx(n.td,{children:`Unsafe output risk`}),t.jsx(n.td,{children:`Fail closed for high-risk categories, cached lightweight classifier in-process`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Region outage`}),t.jsx(n.td,{children:`Users in region affected`}),t.jsx(n.td,{children:`DR replica promotion, global inference routing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runaway tool loop`}),t.jsx(n.td,{children:`Cost and latency`}),t.jsx(n.td,{children:`Iteration caps and per-turn token ceilings`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Streaming transport`}),t.jsx(n.td,{children:`SSE`}),t.jsx(n.td,{children:`WebSockets add complexity for one-way streams; long polling is wasteful`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rate limit unit`}),t.jsx(n.td,{children:`Weighted tokens`}),t.jsx(n.td,{children:`Requests ignore the huge cost variance between prompts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conversation storage`}),t.jsx(n.td,{children:`Partition by user`}),t.jsx(n.td,{children:`Partition by conversation spreads one user's list query`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Model selection`}),t.jsx(n.td,{children:`Router with tier and capacity`}),t.jsx(n.td,{children:`Single model is simpler but far more expensive`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Generation lifecycle`}),t.jsx(n.td,{children:`Decoupled from client connection`}),t.jsx(n.td,{children:`Tying to the socket wastes GPU work on reconnects`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output safety`}),t.jsx(n.td,{children:`Streaming scan with small buffer`}),t.jsx(n.td,{children:`Full post-hoc check kills streaming; no check is unsafe`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`History`}),t.jsx(n.td,{children:`Recent turns plus rolling summary`}),t.jsx(n.td,{children:`Full history hits context limits and cost`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Priority queues and routing protect paid users and GPU budgets under load`,`Stable prompt prefixes and affinity routing make KV caching effective`,`Resumable streams survive flaky mobile networks without regenerating`,`Per-user partitioning keeps every chat read a single-partition lookup`,`Global GPU pools use scarce hardware efficiently across regions`],cons:[`GPU capacity cannot autoscale quickly, so forecasting errors hurt`,`Cross-region inference adds latency and complicates residency`,`Many moving parts: router, queues, sandboxes, safety, memory jobs`,`Downgrading models under load can surprise users with lower quality`,`Streaming safety checks are inherently imperfect`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAI's API`}),` streams responses with server-sent events and offers different rate limits by usage tier, measured in requests and tokens per minute.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ChatGPT`}),` shows "high demand" style degradation, offers different models by plan, and has a user-controlled `,t.jsx(n.strong,{children:`memory`}),` feature that can be viewed and deleted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`vLLM`}),` popularised PagedAttention and continuous batching; it, TensorRT-LLM and SGLang are widely used open-source serving engines.`]}),`
`,t.jsxs(n.li,{children:[`Major providers offer `,t.jsx(n.strong,{children:`prompt caching`}),` with discounted pricing for reused prefixes, which rewards stable context ordering.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning models`}),` spend many hidden tokens before answering, making latency and cost far more variable; routers decide when deep reasoning is worth it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disaggregated serving`}),`, with prefill and decode on separate GPU pools and KV cache transfer between them, is a common pattern at large scale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic modes`}),` inside chat (browsing, long research tasks) turn some turns into minutes-long background jobs with progress updates, closer to `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connectors and MCP`}),` let assistants reach user apps (mail, drive, calendars), adding permission and security concerns.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`busy restaurant with a small number of very expensive chefs`}),`. The host (gateway) seats guests and checks reservations (tier limits). The waiter (orchestrator) collects the order history and allergies (context and memory) and writes a clear ticket. Tickets queue by priority; VIP tables go first and the kitchen can suggest a simpler dish (smaller model) when slammed. Chefs cook many dishes at once (batching), and dishes go out course by course as soon as each is ready (streaming). Nobody hires extra chefs in five minutes, so the manager plans capacity for Friday night.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why use SSE for streaming and how do you handle disconnects?`,children:t.jsxs(n.p,{children:[`SSE is a simple, one-directional stream over plain HTTP: easy through proxies and load balancers, supported natively in browsers, and enough for token streaming because the client only sends one request per turn. Disconnects are handled by `,t.jsx(n.strong,{children:`decoupling generation from the connection`}),`: tokens go to a per-message buffer with event IDs; the client reconnects with `,t.jsx(n.code,{children:`Last-Event-ID`}),` and resumes. Generation continues and the message is persisted, so the reply is not lost. An explicit stop sends a cancel that frees the GPU slot. Proxies must disable buffering and allow long idle timeouts.`]})}),`
`,t.jsx(s,{q:`How do you estimate GPU capacity for 100M daily users?`,children:t.jsx(n.p,{children:`Start from messages per second (1B per day is about 12K per second, 35K peak), multiply by average output tokens (500) to get about 6M output tokens per second average and 17M at peak, then divide by an assumed decode throughput per GPU for your model and batch size. At 1,500 tokens per second per GPU that is about 12K GPUs at peak, before prefill, headroom, redundancy and tools. Then discuss levers: smaller models via routing, quantization, speculative decoding, prefix caching, and shaving average output length. Always state the per-GPU throughput as an assumption.`})}),`
`,t.jsx(s,{q:`How do you keep free users from starving paid users during a spike?`,children:t.jsxs(n.p,{children:[`Rate limits per tier in weighted tokens, enforced before queuing. `,t.jsx(n.strong,{children:`Separate priority queues`}),` per model pool, with paid and enterprise first. Under pressure, `,t.jsx(n.strong,{children:`downgrade`}),` free "auto" traffic to a smaller model, then delay with a high-demand message, then reject with `,t.jsx(n.code,{children:`Retry-After`}),`. Background work is preemptible and runs last. Some capacity can be reserved for enterprise contracts. Monitor queue time per priority as an SLO.`]})}),`
`,t.jsx(s,{q:`How do you assemble context for a long conversation?`,children:t.jsx(n.p,{children:`Walk the active branch, keep recent turns verbatim, and replace older turns with an asynchronously maintained rolling summary. Add system prompt, tool schemas and relevant memories first so the prefix is stable and cacheable. Retrieve only relevant chunks from large files. Count tokens with the target model's tokenizer and reserve space for output. If over budget, trim retrieval results, then older turns, then shorten the summary. Store the exact assembled context version for debugging.`})}),`
`,t.jsx(s,{q:`How would you store conversations, and what is the partition key?`,children:t.jsxs(n.p,{children:[`Partition by `,t.jsx(n.code,{children:`user_id`}),`, cluster by conversation and message time, in a horizontally scalable store (Cassandra, DynamoDB, or sharded SQL). The two hot queries, list my conversations and load this conversation, then hit one partition. Messages form a tree via `,t.jsx(n.code,{children:`parent_id`}),` so edits and regenerations branch. Messages are append-only with a status field for streaming. Files go to object storage; search uses a separate index. Deletion cascades to files, chunks and memories.`]})}),`
`,t.jsx(s,{q:`How does the safety layer avoid adding too much latency?`,children:t.jsxs(n.p,{children:[`Input classifiers run `,t.jsx(n.strong,{children:`in parallel`}),` with loading history and memory, so they rarely add to time to first token. Output is scanned in `,t.jsx(n.strong,{children:`windows while streaming`}),`, with a short buffer so a violation can stop the stream early. Fast small classifiers handle the common path; heavier checks run asynchronously for review and account action. Rules about which categories fail closed if the safety service is down are decided in advance.`]})}),`
`,t.jsx(s,{q:`How do you run code execution tools safely for millions of users?`,children:t.jsx(n.p,{children:`Each session gets an isolated sandbox with strong isolation (microVMs like Firecracker or a user-space kernel like gVisor), no or tightly allowlisted network egress, CPU, memory, disk and time limits, and no access to internal credentials. Pre-warmed pools hide cold starts; sandboxes are reclaimed after idle time. Files are mounted from the user's storage and outputs copied back. Treat outputs as untrusted text to the model. Monitor for crypto mining and abuse.`})}),`
`,t.jsx(s,{q:`What happens if an inference replica dies halfway through a reply?`,children:t.jsx(n.p,{children:`The gateway detects the broken stream. Options: re-schedule on another replica, passing the already-streamed text as part of the prompt so the model continues, which the user sees as a short pause; or mark the message incomplete and offer a retry. Already-streamed tokens are in the stream buffer and partially persisted, so nothing the user saw is lost. Rate-limit settlement charges only generated tokens.`})}),`
`,t.jsx(s,{q:`How would you design memory across conversations?`,children:t.jsx(n.p,{children:`After a turn, a background job with a small model extracts candidate facts, deduplicates and stores them as short text with embeddings per user. At context time, include all if few or retrieve the top relevant ones. Users can see, edit, delete and disable memories, and temporary chats skip them. Guard against storing sensitive data without consent and against prompt-injected memories coming from web content or files.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A ChatGPT-style assistant is a `,t.jsx(n.strong,{children:`chat product wrapped around a scarce GPU fleet`}),`. Do the estimates (about 12K messages per second, millions of output tokens per second, hundreds of thousands of concurrent streams, thousands of GPUs), stream over `,t.jsx(n.strong,{children:`SSE`}),` with generation decoupled from the connection, partition conversations by user, assemble a `,t.jsx(n.strong,{children:`cache-friendly context`}),`, `,t.jsx(n.strong,{children:`route`}),` by tier, difficulty and capacity, admit through `,t.jsx(n.strong,{children:`token-based limits and priority queues`}),`, sandbox tools, and keep safety streaming-aware.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};