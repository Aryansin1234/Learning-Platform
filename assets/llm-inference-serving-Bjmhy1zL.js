import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLM Inference & Serving`,summary:`How a model actually runs in production: prefill vs decode, KV cache memory math, continuous batching, PagedAttention, parallelism, quantization, speculative decoding, prefix caching and sizing a GPU fleet.`,level:`Advanced`,tags:[`inference`,`KV cache`,`vLLM`,`PagedAttention`,`continuous batching`,`quantization`,`speculative decoding`,`tensor parallelism`,`TensorRT-LLM`,`SGLang`,`GPU`],order:9};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Serving an LLM is two different workloads glued together: `,t.jsx(n.strong,{children:`prefill`}),` (read the whole prompt in one parallel pass, compute-bound) and `,t.jsx(n.strong,{children:`decode`}),` (generate one token at a time, memory-bandwidth-bound). The scarce resource is `,t.jsx(n.strong,{children:`GPU memory`}),`, split between model `,t.jsx(n.strong,{children:`weights`}),` and the `,t.jsx(n.strong,{children:`KV cache`}),` that grows with every token of every active request. Modern engines such as vLLM, SGLang, TGI and TensorRT-LLM win by packing more requests into that memory (`,t.jsx(n.strong,{children:`PagedAttention`}),`, `,t.jsx(n.strong,{children:`continuous batching`}),`, `,t.jsx(n.strong,{children:`prefix caching`}),`), shrinking the model (`,t.jsx(n.strong,{children:`quantization`}),`), splitting it across GPUs (`,t.jsx(n.strong,{children:`tensor/pipeline parallelism`}),`) and generating several tokens per step (`,t.jsx(n.strong,{children:`speculative decoding`}),`).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inference`}),`: running a trained model forward to produce outputs. For an LLM, that means producing tokens one after another given a prompt. Background on the model itself is in `,t.jsx(n.a,{href:`#/ai-llm/how-llms-work`,children:`How LLMs Work`}),` and `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`Tokens, Context & Sampling`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serving`}),`: the system around inference: request queues, schedulers, batching, GPU memory management, autoscaling, routing and an API (usually OpenAI-compatible HTTP with streaming).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefill`}),`: the first forward pass over all prompt tokens. Produces the first output token and fills the KV cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decode`}),`: every later step. Each step takes the previous token, attends over the KV cache and emits one new token.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV cache`}),`: the stored attention keys and values for every past token of every layer, so they are not recomputed on each decode step.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GPUs are expensive`}),`. A single high-end accelerator costs a few dollars per hour in the cloud. Utilisation decides whether a product is profitable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency is user-visible`}),`. Users notice time to first token and streaming speed. Agents that chain many calls multiply every millisecond.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Naive serving wastes most of the GPU`}),`. Running one request at a time leaves compute idle during decode. Batching badly wastes memory on padding and reserved space.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It is a classic interview deep dive`}),`. "Design a ChatGPT-like service" (see `,t.jsx(n.a,{href:`#/agentic-ai/design-chatgpt`,children:`Design ChatGPT`}),`) usually ends in a discussion of KV cache, batching and GPU sizing.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`2 bytes`,label:`Per parameter in FP16/BF16. 70B params is about 140 GB of weights`},{value:`~320 KB`,label:`KV cache per token for a Llama-style 70B model with GQA in FP16`},{value:`80 GB`,label:`HBM on an NVIDIA A100 80GB or H100 80GB`},{value:`~3.35 TB/s`,label:`HBM bandwidth of an H100 SXM, the ceiling for decode speed`},{value:`TTFT`,label:`Time to first token, dominated by queueing plus prefill`},{value:`TPOT`,label:`Time per output token (inter-token latency), dominated by decode`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-two-phases-prefill-and-decode`,children:`The two phases: prefill and decode`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Prefill processes the whole prompt at once, then decode loops one token at a time
flowchart LR
  P["Prompt: 2,000 tokens"] --> PF["Prefill: one parallel pass"]
  PF --> KV[("KV cache filled")]
  PF --> T1["First token"]
  T1 --> D["Decode step"]
  KV --> D
  D -->|"append K,V"| KV
  D --> TN["Next token"]
  TN -->|"until EOS or max_tokens"| D
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefill`}),` multiplies big matrices for thousands of tokens at once. The GPU's tensor cores are busy, so it is `,t.jsx(n.strong,{children:`compute-bound`}),`. Its cost grows with prompt length, and attention grows faster than linearly for very long prompts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decode`}),` processes a single new token per sequence, but must read `,t.jsx(n.strong,{children:`all model weights`}),` and that sequence's KV cache from HBM every step. Arithmetic per byte loaded is tiny, so it is `,t.jsx(n.strong,{children:`memory-bandwidth-bound`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A useful back-of-the-envelope: at batch size 1, decode speed is capped near `,t.jsx(n.code,{children:`HBM bandwidth / bytes of weights`}),`. An 8B model in FP16 is about 16 GB, and an H100 reads roughly 3.35 TB/s, so the ceiling is around 200 tokens/s for a single stream. Batching works because the weights read once per step serve `,t.jsx(n.strong,{children:`every`}),` sequence in the batch, so throughput rises almost linearly until compute or KV memory runs out.`]}),`
`,t.jsx(n.h3,{id:`the-kv-cache-and-memory-math`,children:`The KV cache and memory math`}),`
`,t.jsx(n.p,{children:`For each token, each layer stores one key vector and one value vector per KV head.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def kv_bytes_per_token(layers, kv_heads, head_dim, bytes_per_elem=2):
    # 2 = one K and one V tensor
    return 2 * layers * kv_heads * head_dim * bytes_per_elem

# Llama-style 8B: 32 layers, 8 KV heads (grouped-query attention), head_dim 128
small = kv_bytes_per_token(32, 8, 128)   # 131,072 B = 128 KB per token

# Llama-style 70B: 80 layers, 8 KV heads, head_dim 128
large = kv_bytes_per_token(80, 8, 128)   # 327,680 B = 320 KB per token

# One 8,000-token conversation on the 70B model
print(large * 8000 / 1e9, "GB")          # about 2.6 GB for a single request
`})}),`
`,t.jsx(n.p,{children:`Two things follow:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The KV cache, not the weights, limits concurrency.`}),` Weights are fixed; KV grows with `,t.jsx(n.code,{children:`active_requests x tokens_per_request`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Architecture choices matter.`}),` Grouped-query attention (GQA) and multi-query attention (MQA) share KV heads across query heads, shrinking the cache several-fold compared with full multi-head attention. Multi-head latent attention (used by DeepSeek models) compresses it further.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`static-batching-vs-continuous-batching`,children:`Static batching vs continuous batching`}),`
`,t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`static batching`}),`, the server collects N requests, runs them together and returns when the `,t.jsx(n.strong,{children:`longest`}),` one finishes. Short requests wait for long ones, and slots sit empty.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Continuous batching`}),` (also called in-flight or iteration-level batching, introduced by the Orca paper) schedules at the granularity of a `,t.jsx(n.strong,{children:`single decode step`}),`. When a sequence finishes, its slot is refilled by a waiting request at the next step.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The scheduler re-forms the batch on every iteration
stateDiagram-v2
  [*] --> Waiting
  Waiting --> Prefilling: "slot and KV blocks free"
  Prefilling --> Decoding: first token emitted
  Decoding --> Decoding: one token per step
  Decoding --> Preempted: "KV memory exhausted"
  Preempted --> Waiting: "swap out or recompute"
  Decoding --> Finished: "EOS or max_tokens"
  Finished --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`Engines also mix phases. `,t.jsx(n.strong,{children:`Chunked prefill`}),` splits a long prompt into chunks and runs them alongside ongoing decode steps, so a 30,000-token prompt does not freeze every other user's stream.`]}),`
`,t.jsx(n.h3,{id:`pagedattention-vllm`,children:`PagedAttention (vLLM)`}),`
`,t.jsxs(n.p,{children:[`Before vLLM, servers reserved a contiguous KV region sized for `,t.jsx(n.code,{children:`max_tokens`}),` per request. Most of it was never used, and fragmentation wasted much of the rest. `,t.jsx(n.strong,{children:`PagedAttention`}),` borrows the idea of virtual memory paging from operating systems:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`KV cache is split into fixed-size `,t.jsx(n.strong,{children:`blocks`}),` (for example 16 tokens each).`]}),`
`,t.jsxs(n.li,{children:[`Each sequence has a `,t.jsx(n.strong,{children:`block table`}),` mapping logical token positions to physical blocks, which need not be contiguous.`]}),`
`,t.jsxs(n.li,{children:[`Blocks are allocated `,t.jsx(n.strong,{children:`on demand`}),` as tokens are generated, so waste is limited to the last partially filled block.`]}),`
`,t.jsxs(n.li,{children:[`Blocks can be `,t.jsx(n.strong,{children:`shared`}),` with reference counts, which enables copy-on-write for parallel sampling and beam search, and makes prefix caching natural.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The result is far less wasted memory, which translates directly into larger batches and higher throughput.`}),`
`,t.jsx(l,{title:`A request through a vLLM-style server`,height:320,nodes:[{id:`client`,label:`Client`,sub:`chat UI`,x:8,y:50,kind:`client`},{id:`gw`,label:`API server`,sub:`OpenAI-compatible`,x:30,y:50,kind:`lb`},{id:`sched`,label:`Scheduler`,sub:`continuous batching`,x:54,y:20,kind:`service`},{id:`kv`,label:`KV block pool`,sub:`paged GPU memory`,x:54,y:80,kind:`cache`},{id:`gpu`,label:`Model workers`,sub:`GPUs, TP=4`,x:84,y:50,kind:`worker`}],steps:[{from:`client`,to:`gw`,label:`POST /v1/chat/completions stream=true`,detail:`The request arrives with a system prompt, history and the new user message, about 3,000 tokens after tokenization.`},{from:`gw`,to:`sched`,label:`enqueue request`,detail:`The API server tokenizes and hands the request to the engine scheduler, which keeps waiting, running and preempted queues.`},{from:`sched`,to:`kv`,label:`prefix lookup + allocate blocks`,detail:`The scheduler hashes prompt blocks. The shared 2,000-token system prompt is already cached, so only about 1,000 new tokens need prefill and new blocks.`},{from:`sched`,to:`gpu`,label:`prefill chunk in next step`,tone:`ok`,detail:`The new tokens are prefilled, possibly in chunks mixed with other users decode steps so nobody stalls.`},{from:`gpu`,to:`client`,label:`first token (TTFT)`,detail:`The first token streams back over server-sent events. TTFT is queue time plus prefill time.`},{from:`gpu`,to:`gpu`,label:`decode step, batch of 180`,detail:`Each step reads the weights once and produces one token for every running sequence. New K and V vectors fill the current block.`},{from:`sched`,to:`kv`,label:`block full, allocate next`,detail:`Every 16 tokens the sequence needs one more block. If the pool is empty, the scheduler preempts the lowest-priority sequence.`},{from:`gpu`,to:`client`,label:`EOS, finish_reason=stop`,tone:`ok`,detail:`Generation ends. Blocks are released, except prefix blocks that stay cached for the next request with the same system prompt.`}]}),`
`,t.jsx(n.h3,{id:`prefix-caching`,children:`Prefix caching`}),`
`,t.jsxs(n.p,{children:[`Many requests share a long prefix: the same system prompt, the same few-shot examples, the same RAG document, or the earlier turns of the same chat. `,t.jsx(n.strong,{children:`Prefix caching`}),` keeps the KV blocks for that prefix and reuses them, skipping its prefill entirely.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`vLLM's automatic prefix caching hashes each full block together with all tokens before it.`}),`
`,t.jsxs(n.li,{children:[`SGLang's `,t.jsx(n.strong,{children:`RadixAttention`}),` stores prefixes in a radix tree and evicts least recently used branches.`]}),`
`,t.jsxs(n.li,{children:[`The cache only hits on an `,t.jsx(n.strong,{children:`exact token prefix`}),`. Put stable content first and variable content (user question, timestamps) last.`]}),`
`,t.jsxs(n.li,{children:[`For a fleet, use `,t.jsx(n.strong,{children:`prefix-aware routing`}),`: send requests with the same prefix to the same replica, otherwise each replica holds a cold copy.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Provider-side "prompt caching" in hosted APIs is the same idea sold as a discount. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),`.`]}),`
`,t.jsx(n.h3,{id:`parallelism-when-one-gpu-is-not-enough`,children:`Parallelism: when one GPU is not enough`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`What is split`}),t.jsx(n.th,{children:`Communication`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Cost`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data parallel (replicas)`}),t.jsx(n.td,{children:`Nothing, full copy per replica`}),t.jsx(n.td,{children:`None between replicas`}),t.jsx(n.td,{children:`Scaling throughput`}),t.jsx(n.td,{children:`Each replica must fit the model`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tensor parallel (TP)`}),t.jsx(n.td,{children:`Each layer's matrices across GPUs`}),t.jsx(n.td,{children:`All-reduce every layer`}),t.jsx(n.td,{children:`Fitting large models, lower latency`}),t.jsx(n.td,{children:`Needs fast links (NVLink), usually within one node`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pipeline parallel (PP)`}),t.jsx(n.td,{children:`Groups of layers across GPUs`}),t.jsx(n.td,{children:`Activations between stages`}),t.jsx(n.td,{children:`Very large models across nodes`}),t.jsx(n.td,{children:`Pipeline bubbles, higher latency per token`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Expert parallel (EP)`}),t.jsx(n.td,{children:`Mixture-of-experts experts across GPUs`}),t.jsx(n.td,{children:`All-to-all token routing`}),t.jsx(n.td,{children:`MoE models`}),t.jsx(n.td,{children:`Load imbalance across experts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sequence/context parallel`}),t.jsx(n.td,{children:`The sequence across GPUs`}),t.jsx(n.td,{children:`Attention exchange`}),t.jsx(n.td,{children:`Very long contexts`}),t.jsx(n.td,{children:`Complex, engine-specific`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Rule of thumb: use `,t.jsx(n.strong,{children:`tensor parallelism inside a node`}),` (fast NVLink), `,t.jsx(n.strong,{children:`pipeline parallelism across nodes`}),` if the model still does not fit, and `,t.jsx(n.strong,{children:`replicas`}),` for everything else.`]}),`
`,t.jsx(n.h3,{id:`quantization`,children:`Quantization`}),`
`,t.jsx(n.p,{children:`Quantization stores weights (and sometimes activations or the KV cache) with fewer bits.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Format`}),t.jsx(n.th,{children:`Bytes per param`}),t.jsx(n.th,{children:`70B weights`}),t.jsx(n.th,{children:`Typical use`}),t.jsx(n.th,{children:`Quality risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP16 / BF16`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`~140 GB`}),t.jsx(n.td,{children:`Baseline`}),t.jsx(n.td,{children:`None`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP8 (E4M3)`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`~70 GB`}),t.jsx(n.td,{children:`Native on Hopper and newer GPUs, weights and activations`}),t.jsx(n.td,{children:`Usually small`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`INT8 (W8A8 or W8A16)`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`~70 GB`}),t.jsx(n.td,{children:`SmoothQuant-style, wide hardware support`}),t.jsx(n.td,{children:`Usually small`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`INT4 (W4A16)`}),t.jsx(n.td,{children:`0.5`}),t.jsx(n.td,{children:`~35 GB`}),t.jsx(n.td,{children:`GPTQ, AWQ, weight-only for memory-bound decode`}),t.jsx(n.td,{children:`Noticeable on hard tasks, needs evals`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weight-only quantization`}),` (INT4 W4A16) helps decode the most because decode is bound by reading weights.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weight and activation quantization`}),` (FP8, INT8 W8A8) also speeds up compute-bound prefill.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV cache quantization`}),` (FP8 KV) roughly halves KV memory and doubles how many tokens fit.`]}),`
`,t.jsxs(n.li,{children:[`Always run your own `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`evals`}),` after quantizing. Averages can hide regressions on maths, code or long context.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`speculative-decoding`,children:`Speculative decoding`}),`
`,t.jsxs(n.p,{children:[`Decode produces one token per expensive forward pass. `,t.jsx(n.strong,{children:`Speculative decoding`}),` has a cheap `,t.jsx(n.strong,{children:`draft`}),` propose several tokens, then the big `,t.jsx(n.strong,{children:`target`}),` model verifies them all in a single pass (verification is parallel, like prefill).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Draft proposes k tokens, target verifies in one pass and accepts a prefix
sequenceDiagram
  participant S as Scheduler
  participant D as Draft model
  participant T as Target model
  S->>D: context so far
  D-->>S: guesses t1 t2 t3 t4
  S->>T: verify t1..t4 in one forward pass
  T-->>S: accept t1 t2, reject t3, emit corrected t3
  Note over S,T: 3 tokens for roughly one target pass
  S->>D: continue from corrected t3
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`With the standard rejection-sampling acceptance rule, the output distribution is `,t.jsx(n.strong,{children:`identical`}),` to the target model's. It is a pure speed optimisation.`]}),`
`,t.jsx(n.li,{children:`Draft options: a small model from the same family, extra prediction heads (Medusa), feature-level drafters (EAGLE), or n-gram lookup from the prompt (great for code edits and RAG where output copies input).`}),`
`,t.jsxs(n.li,{children:[`Gains depend on the `,t.jsx(n.strong,{children:`acceptance rate`}),`. It shines at low batch sizes where the GPU has spare compute. At very high batch sizes the GPU is already busy and gains shrink or turn negative.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`disaggregated-prefill-and-decode`,children:`Disaggregated prefill and decode`}),`
`,t.jsx(n.p,{children:`Prefill and decode want different things: prefill wants raw compute, decode wants memory bandwidth and capacity. On the same GPU they interfere: a burst of long prompts inflates everyone's inter-token latency.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Disaggregated serving`}),` runs them on separate GPU pools. A prefill worker computes the KV cache, transfers it over a fast interconnect (NVLink, InfiniBand, RDMA) to a decode worker, which streams the rest. Research systems such as DistServe and Splitwise showed the benefit, and production stacks such as NVIDIA Dynamo, llm-d and the disaggregated modes of vLLM and SGLang support it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Separate pools for prefill and decode with KV transfer between them
flowchart LR
  R["Router: prefix and load aware"] --> PP
  subgraph PP["Prefill pool"]
    P1["Prefill GPU 1"]
    P2["Prefill GPU 2"]
  end
  subgraph DP["Decode pool"]
    D1["Decode GPU 1"]
    D2["Decode GPU 2"]
    D3["Decode GPU 3"]
  end
  P1 -->|"KV transfer RDMA"| D1
  P2 -->|"KV transfer RDMA"| D2
  D1 --> OUT["Token stream to client"]
  D2 --> OUT
  D3 --> OUT
`})}),`
`,t.jsx(n.p,{children:`Trade-off: you gain independent tuning of TTFT and TPOT, but pay for KV transfer bandwidth and more operational complexity. It pays off at large scale with long prompts.`}),`
`,t.jsx(n.h2,{id:`throughput-vs-latency`,children:`Throughput vs latency`}),`
`,t.jsx(n.p,{children:`Batch size is the main dial.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Larger batch`}),t.jsx(n.th,{children:`Smaller batch`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`More tokens/s per GPU, lower cost per token`}),t.jsx(n.td,{children:`Faster tokens for each user`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Higher inter-token latency`}),t.jsx(n.td,{children:`GPU compute under-used`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`More KV memory needed`}),t.jsx(n.td,{children:`Room for speculative decoding`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Good for offline jobs, evals, batch APIs`}),t.jsx(n.td,{children:`Good for voice, coding assistants, agents`})]})]})]}),`
`,t.jsx(n.p,{children:`Metrics to track:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTFT`}),` (time to first token): queueing plus prefill. Drives perceived responsiveness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TPOT / ITL`}),` (time per output token): decode speed. Streaming reading speed is roughly 5 to 10 tokens/s, so beyond some point faster decode only matters for agents and long outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`End-to-end latency`}),` = TTFT + TPOT x output tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),` (output tokens/s per GPU) and `,t.jsx(n.strong,{children:`goodput`}),` (requests per second that meet the latency SLO).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV cache utilisation`}),` and `,t.jsx(n.strong,{children:`preemption rate`}),`: early warnings of overload.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`worked-example-sizing-gpu-memory`,children:`Worked example: sizing GPU memory`}),`
`,t.jsx(n.p,{children:`Goal: serve a 70B dense model with GQA (80 layers, 8 KV heads, head_dim 128) at an average of 4,000 tokens per active request (prompt plus output). How many concurrent requests fit on a node of 8 GPUs with 80 GB each?`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`GB = 1e9
gpus, hbm_per_gpu = 8, 80 * GB
total_hbm = gpus * hbm_per_gpu                     # 640 GB

weights_fp16 = 70e9 * 2                           # 140 GB
weights_fp8  = 70e9 * 1                           # 70 GB

usable = total_hbm * 0.90                         # leave ~10% for activations, CUDA graphs, fragmentation
kv_per_token_fp16 = 2 * 80 * 8 * 128 * 2           # 327,680 B
tokens_per_req = 4000

for name, w in [("fp16", weights_fp16), ("fp8", weights_fp8)]:
    kv_budget = usable - w
    tokens = kv_budget / kv_per_token_fp16
    print(name, round(kv_budget / GB), "GB KV ->", int(tokens), "tokens ->",
          int(tokens / tokens_per_req), "concurrent requests")

# fp16 weights: ~436 GB KV -> ~1.33M tokens -> ~330 concurrent requests
# fp8 weights:  ~506 GB KV -> ~1.54M tokens -> ~385 concurrent requests
# fp8 weights + fp8 KV cache roughly doubles token capacity again
`})}),`
`,t.jsx(n.p,{children:`Interpretation:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`One 8-GPU node could hold a few hundred concurrent 4K-token conversations. Real throughput will be limited by compute and latency targets before memory, so benchmark with your actual prompt and output length distribution.`}),`
`,t.jsxs(n.li,{children:[`Doubling context to 32K tokens per request cuts concurrency by 8x. `,t.jsx(n.strong,{children:`Long context is a memory cost, not just a quality feature.`})]}),`
`,t.jsxs(n.li,{children:[`An alternative is `,t.jsx(n.strong,{children:`two replicas of TP=4`}),` instead of one TP=8. Each replica has half the KV budget but there is no cross-replica communication, and a failure takes out only half the capacity.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`autoscaling-gpu-fleets`,children:`Autoscaling GPU fleets`}),`
`,t.jsx(n.p,{children:`GPU autoscaling is harder than autoscaling web servers:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cold starts are slow.`}),` Pulling a large container, downloading 140 GB of weights and loading them can take minutes. Mitigate with weights on local NVMe or a fast shared cache, pre-pulled images, model streaming loaders and a pool of warm standby replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CPU and request-count metrics lie.`}),` Scale on `,t.jsx(n.strong,{children:`queue depth`}),`, `,t.jsx(n.strong,{children:`KV cache utilisation`}),`, `,t.jsx(n.strong,{children:`TTFT p95`}),` or `,t.jsx(n.strong,{children:`tokens/s in flight`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity is scarce.`}),` On-demand GPUs may not be available when you need them. Teams commonly mix reserved capacity for the base load with on-demand or spot capacity for bursts, and shed or delay low-priority work (batch jobs) first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Route smartly.`}),` A load balancer that is unaware of KV state sends requests to replicas with cold prefixes. Prefix-aware and load-aware routers (for example the Gateway API Inference Extension in Kubernetes, or llm-d) improve cache hit rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate traffic classes.`}),` Interactive chat, background agents and offline batch should have separate queues or priorities so a batch backfill never hurts p95 latency.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`serving-stacks`,children:`Serving stacks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Engine`}),t.jsx(n.th,{children:`Highlights`}),t.jsx(n.th,{children:`Typical fit`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`vLLM`}),t.jsx(n.td,{children:`PagedAttention, continuous batching, prefix caching, wide model and hardware support, OpenAI-compatible server`}),t.jsx(n.td,{children:`Default open-source choice`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SGLang`}),t.jsx(n.td,{children:`RadixAttention prefix cache, fast structured output, strong for multi-call agent programs`}),t.jsx(n.td,{children:`Agent workloads, heavy prefix reuse`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TensorRT-LLM`}),t.jsx(n.td,{children:`NVIDIA-optimised kernels, FP8 and in-flight batching, often served via Triton or Dynamo`}),t.jsx(n.td,{children:`Squeezing maximum performance from NVIDIA GPUs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hugging Face TGI`}),t.jsx(n.td,{children:`Production server integrated with the Hugging Face ecosystem`}),t.jsx(n.td,{children:`Teams already on Hugging Face tooling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`llama.cpp / Ollama`}),t.jsx(n.td,{children:`CPU and consumer GPU, GGUF quantized models`}),t.jsx(n.td,{children:`Local, edge and developer machines`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Managed options (Bedrock, Vertex AI, Azure AI Foundry, and dedicated inference providers) run these same ideas for you. Deployment practices for models are in `,t.jsx(n.a,{href:`#/delivery/ml-model-deployment`,children:`ML Model Deployment`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# Example: vLLM on Kubernetes, one replica spanning 4 GPUs
apiVersion: apps/v1
kind: Deployment
metadata:
  name: llm-70b
spec:
  replicas: 2
  template:
    spec:
      containers:
        - name: vllm
          image: vllm/vllm-openai:latest
          args:
            - --model=/models/llama-70b-instruct
            - --tensor-parallel-size=4
            - --max-model-len=32768
            - --gpu-memory-utilization=0.90
            - --enable-prefix-caching
            - --quantization=fp8
          resources:
            limits:
              nvidia.com/gpu: 4
          readinessProbe:
            httpGet: { path: /health, port: 8000 }
            initialDelaySeconds: 120
`})}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`vLLM`}),` came out of UC Berkeley research (the PagedAttention paper, 2023) and became one of the most widely deployed open-source engines, used by cloud providers and inference companies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SGLang`}),` (from LMSYS and collaborators) introduced RadixAttention for automatic prefix reuse across calls in a program.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted APIs`}),` from OpenAI, Anthropic and Google offer discounted `,t.jsx(n.strong,{children:`prompt caching`}),` and `,t.jsx(n.strong,{children:`batch`}),` endpoints, which are the business face of prefix caching and throughput-oriented scheduling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DeepSeek`}),` publicly described large-scale expert-parallel serving with prefill/decode disaggregation for its mixture-of-experts models.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-self-hosted-serving`,children:`Advantages and disadvantages of self-hosted serving`}),`
`,t.jsx(s,{pros:[`Full control over latency, batching and scheduling policy`,`Data stays inside your network`,`Lower cost per token at high, steady utilisation`,`Can serve fine-tuned or custom models and many LoRA adapters`],cons:[`GPU capacity is scarce and expensive when idle`,`Deep expertise needed: kernels, parallelism, memory tuning`,`Slow cold starts make bursty traffic hard`,`You own upgrades, security patches and on-call`]}),`
`,t.jsx(n.h2,{id:`when-to-use-which-technique`,children:`When to use which technique`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chat with many users`}),`: continuous batching, prefix caching, chunked prefill, FP8.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency-critical single stream`}),` (voice, coding autocomplete): small batch, speculative decoding, smaller or quantized model, TP for faster per-token speed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline batch`}),` (evals, data labelling, summarising archives): maximum batch size, long queues, cheapest capacity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Very long contexts`}),`: KV quantization, prefix caching, context parallelism, or reconsider with `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),` instead of stuffing everything in.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not self-host`}),` when traffic is small or spiky, or when a hosted frontier model is clearly better for the task.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Benchmark with `,t.jsx(n.strong,{children:`your real distribution`}),` of prompt and output lengths, not a fixed 512-in, 128-out test.`]}),`
`,t.jsxs(n.li,{children:[`Set SLOs on `,t.jsx(n.strong,{children:`TTFT p95`}),` and `,t.jsx(n.strong,{children:`TPOT p95`}),` separately, and measure goodput.`]}),`
`,t.jsx(n.li,{children:`Put stable content first in prompts to maximise prefix cache hits.`}),`
`,t.jsxs(n.li,{children:[`Cap `,t.jsx(n.code,{children:`max_tokens`}),` and `,t.jsx(n.code,{children:`max_model_len`}),` to what the product needs. Unbounded outputs reserve and burn KV memory.`]}),`
`,t.jsx(n.li,{children:`Leave memory headroom and watch the preemption rate.`}),`
`,t.jsx(n.li,{children:`Keep weights close to GPUs (local NVMe, pre-warmed caches) to make scale-out fast.`}),`
`,t.jsx(n.li,{children:`Evaluate quality after every quantization or engine upgrade.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sizing for weights only`}),` and forgetting the KV cache, then hitting out-of-memory at modest concurrency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scaling on GPU utilisation`}),`: the metric is often high even when the queue is fine, and vice versa.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Round-robin load balancing`}),` that destroys prefix cache locality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tensor parallelism across nodes`}),` over slow networking, which makes every layer wait on the network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggressive INT4`}),` without task-specific evals, discovered later as a silent quality drop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One queue for everything`}),`, so a batch job ruins interactive latency.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disaggregated serving goes mainstream`}),`: prefill/decode separation and KV cache transfer are now features of open stacks such as NVIDIA Dynamo, llm-d, vLLM and SGLang rather than research prototypes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV cache as a tiered resource`}),`: offloading cold KV blocks to CPU memory or SSD and sharing them across replicas (for example LMCache) to raise prefix hit rates for long documents and multi-turn agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lower precision formats`}),`: FP8 is common on Hopper-class GPUs, and newer GPUs add FP4 formats, pushing quantization further.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes-native inference routing`}),`: the Gateway API Inference Extension adds model-aware, KV-aware load balancing to standard gateways.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mixture-of-experts at scale`}),`: large MoE models make expert parallelism and all-to-all communication a first-class serving concern.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Training`,tagline:`Learn the weights`,points:[`Forward and backward passes`,`Huge batches, throughput is everything`,`Runs for days on fixed clusters`,`Memory goes to gradients and optimizer state`]},{title:`Inference serving`,tagline:`Use the weights`,points:[`Forward pass only, token by token`,`Latency SLOs per request`,`Traffic is bursty and user-driven`,`Memory goes to weights and KV cache`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`busy restaurant kitchen`}),`. Prefill is reading and prepping the whole order at once. Decode is plating one bite at a time for every table. The KV cache is counter space: each table's half-finished dishes occupy it, so counter space, not the number of chefs, limits how many tables you can serve. PagedAttention is using small trays instead of reserving a whole counter per table. Continuous batching seats a new table the moment one leaves. Speculative decoding is a junior cook plating several bites ahead and the head chef approving them in one glance.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why is decode memory-bound while prefill is compute-bound?`,children:t.jsx(n.p,{children:`Prefill processes many tokens at once, so every weight loaded from HBM is used in thousands of multiply-adds. Arithmetic intensity is high and tensor cores are the bottleneck. Decode processes one new token per sequence, so each weight read from memory is used for very few operations. The GPU spends its time waiting on memory bandwidth. Batching many sequences raises decode's arithmetic intensity because one weight read serves the whole batch, which is why batching is the main throughput lever.`})}),`
`,t.jsx(c,{q:`How do you calculate KV cache size and why does it matter?`,children:t.jsxs(n.p,{children:[`Per token: `,t.jsx(n.code,{children:`2 x layers x kv_heads x head_dim x bytes_per_element`}),`. For a Llama-style 70B model with 80 layers, 8 KV heads and head_dim 128 in FP16, that is about 320 KB per token, so an 8K-token conversation needs about 2.6 GB. Total KV equals that times all active tokens across all requests. After weights, the remaining memory divided by KV per token gives the token capacity, which caps concurrency. It is why long contexts are expensive and why GQA, KV quantization and paging matter.`]})}),`
`,t.jsx(c,{q:`What problem does PagedAttention solve?`,children:t.jsx(n.p,{children:`Older servers reserved one contiguous KV region per request sized for the maximum length. Most of that memory was reserved but unused, and fragmentation wasted more. PagedAttention splits KV into small fixed blocks allocated on demand and mapped through a per-sequence block table, like OS virtual memory pages. Waste drops to the last partial block, so many more sequences fit in a batch. Blocks can also be shared with reference counting, enabling prefix caching and cheap parallel sampling.`})}),`
`,t.jsx(c,{q:`Explain continuous batching and why it beats static batching.`,children:t.jsx(n.p,{children:`Static batching waits for a whole batch to finish, so short requests are held hostage by the longest one and finished slots sit idle. Continuous batching makes scheduling decisions every decode iteration: finished sequences leave, waiting ones join immediately. GPU slots stay full, queueing delay drops and throughput rises substantially. Chunked prefill extends this by mixing slices of long prompts into decode steps so new arrivals do not stall others.`})}),`
`,t.jsx(c,{q:`When does speculative decoding help and when does it hurt?`,children:t.jsx(n.p,{children:`It helps when decode is memory-bound and the GPU has spare compute, which is typical at low to moderate batch sizes and latency-sensitive workloads. It also needs a high acceptance rate: the draft must predict the target well, as with predictable text, code edits or outputs that copy from the prompt. It hurts at high batch sizes, where the GPU is already compute-saturated, and when the draft is poorly matched, since rejected tokens waste work. With proper rejection sampling the output distribution is unchanged.`})}),`
`,t.jsx(c,{q:`Tensor parallelism vs pipeline parallelism: how do you choose?`,children:t.jsx(n.p,{children:`Tensor parallelism splits each layer's matrices across GPUs and needs an all-reduce in every layer, so it requires very fast links like NVLink inside a node, but it lowers per-token latency. Pipeline parallelism assigns layer ranges to different GPUs and only passes activations between stages, so it tolerates slower inter-node links, but adds pipeline bubbles and latency. Common practice: TP within a node, PP across nodes only if needed, and data-parallel replicas to scale throughput.`})}),`
`,t.jsx(c,{q:`How would you autoscale an LLM serving fleet?`,children:t.jsx(n.p,{children:`Scale on signals that reflect LLM load: queue depth, KV cache utilisation, TTFT p95 and tokens in flight, not CPU. Because cold starts take minutes, keep warm standby replicas, cache weights on local NVMe, pre-pull images and scale out early using predictive or schedule-based policies. Reserve base capacity and burst onto on-demand or spot. Use prefix-aware routing to keep cache hit rates high, and use priority queues so batch work is shed before interactive work.`})}),`
`,t.jsx(c,{q:`What is disaggregated prefill and decode and what are the costs?`,children:t.jsx(n.p,{children:`Prefill and decode run on separate GPU pools. The prefill pool computes the prompt's KV cache and ships it over a fast interconnect to a decode worker. Benefits: prefill bursts no longer inflate inter-token latency, each pool can use the best parallelism and batch size for its phase, and TTFT and TPOT can be scaled independently. Costs: KV transfer bandwidth, more components, more complex routing and failure handling. Worth it at large scale with long prompts, overkill for a small deployment.`})}),`
`,t.jsx(c,{q:`Your team wants to quantize a model to INT4. What do you check?`,children:t.jsx(n.p,{children:`Measure the gain: weight-only INT4 cuts weight memory by about 4x versus FP16 and speeds up memory-bound decode, but may not help compute-bound prefill. Then measure the loss: run task-specific evals, especially on reasoning, code, multilingual and long-context cases where quantization hurts most. Compare methods (GPTQ, AWQ) and consider FP8 as a safer middle ground on hardware that supports it. Check engine and kernel support for the format, and roll out behind a canary with quality monitoring.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`LLM serving is `,t.jsx(n.strong,{children:`memory management plus scheduling`}),`. Know the two phases (compute-bound prefill, bandwidth-bound decode), compute KV cache size from model shape, and explain how continuous batching, PagedAttention, prefix caching, quantization, speculative decoding and parallelism each trade latency, throughput, memory and quality. Size the fleet from weights plus KV budget, and autoscale on queue and KV signals.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};