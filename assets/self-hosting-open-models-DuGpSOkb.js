import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Self-hosting Open Models`,summary:`Running open-weight LLMs in production: build vs buy with break-even maths, choosing a model and checking its licence, GPU sizing, vLLM, SGLang and TGI configuration, OpenAI-compatible endpoints, multi-LoRA, autoscaling and scale-to-zero, cold starts, multi-region, observability, security, upgrades and a full Kubernetes deployment.`,level:`Advanced`,tags:[`self-hosting`,`open-weight models`,`vLLM`,`SGLang`,`TGI`,`GPU sizing`,`multi-LoRA`,`autoscaling`,`KEDA`,`Kubernetes`,`licensing`,`cold start`],order:14};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Self-hosting means `,t.jsx(n.strong,{children:`you`}),` run the model weights on GPUs you rent or own, behind an API you operate. It pays off when volume is `,t.jsx(n.strong,{children:`high and steady`}),`, when data must stay in your network, or when you need things hosted APIs will not give you (a fine-tuned model, many LoRA adapters, custom decoding). It loses when traffic is small or spiky, because idle GPUs cost the same as busy ones. The production recipe: pick a model whose `,t.jsx(n.strong,{children:`licence`}),` fits, size GPUs from `,t.jsx(n.strong,{children:`weights plus KV cache`}),`, serve with an engine such as `,t.jsx(n.strong,{children:`vLLM or SGLang`}),` behind an `,t.jsx(n.strong,{children:`OpenAI-compatible`}),` endpoint, autoscale on `,t.jsx(n.strong,{children:`queue depth`}),`, attack `,t.jsx(n.strong,{children:`cold starts`}),` with local weight caches, and treat every model or engine upgrade as a `,t.jsx(n.strong,{children:`gated release with evals`}),`.`]})}),`
`,t.jsxs(n.p,{children:[`This page builds on `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),` (KV cache, batching, parallelism) and the quick break-even sketch in `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),`. Here we do the full decision and the operations.`]}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open-weight model`}),`: a model whose trained weights you can download and run, under a licence that may or may not be an open-source licence. Training data and code are often not released.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-hosting`}),`: operating inference yourself, on cloud GPUs, a GPU cloud provider, or on-premises hardware. You own capacity, scaling, upgrades and on-call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dedicated endpoint`}),`: a middle ground where a provider runs an open model on GPUs reserved for you. You pay per GPU-hour without operating the stack.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Serving engine`}),`: the process that loads the model and runs batched inference (vLLM, SGLang, TGI, TensorRT-LLM, llama.cpp).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost at scale`}),`: a busy GPU produces tokens far more cheaply than per-token list prices, an idle one does not.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data control`}),`: prompts and outputs never leave your network, which can simplify compliance and customer contracts. See `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy & Compliance`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customisation`}),`: fine-tuned weights, dozens of LoRA adapters on one base, grammar-constrained decoding, custom samplers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Independence`}),`: no surprise deprecations or rate limits, and a fixed model version for as long as you want.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviews`}),`: commonly reported questions include "When would you self-host instead of using an API?" and "Design the serving platform for our fine-tuned models". Interviewers look for break-even reasoning, not enthusiasm.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`24 / 48 / 80 GB`,label:`Memory on L4, L40S and A100 or H100 class GPUs`},{value:`141 GB`,label:`HBM on an H200. AMD MI300X has 192 GB`},{value:`1-10 min`,label:`Typical cold start for a large model: node, image, weights, warm-up`},{value:`2`,label:`Minimum replicas for any production model that must survive a node failure`},{value:`~2.5x`,label:`A common peak-to-average ratio for user-facing daily traffic`}]}),`
`,t.jsx(n.h2,{id:`build-vs-buy`,children:`Build vs buy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Decision flow for hosted API, dedicated endpoint or full self-hosting
flowchart TB
  S["New LLM workload"] --> Q1{"Best hosted frontier model clearly needed?"}
  Q1 -->|yes| API["Hosted API"]
  Q1 -->|no| Q2{"Data must stay in your network?"}
  Q2 -->|yes| SH["Self-host"]
  Q2 -->|no| Q3{"Steady volume above break-even?"}
  Q3 -->|no| API
  Q3 -->|yes| Q4{"Team can run GPUs and on-call?"}
  Q4 -->|no| DED["Dedicated endpoint"]
  Q4 -->|yes| SH
  SH --> H["Often hybrid: API for the long tail"]
`})}),`
`,t.jsx(n.h3,{id:`break-even-maths`,children:`Break-even maths`}),`
`,t.jsxs(n.p,{children:[`Per-token pricing scales linearly with volume. Self-hosting is a staircase: a fixed floor (two replicas and an engineer's time), then one more replica per chunk of traffic. The crossover depends mostly on `,t.jsx(n.strong,{children:`utilisation`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import math

def api_monthly(in_m_per_day, out_m_per_day, price_in=0.50, price_out=1.50):
    """Hosted price for a model of similar quality, USD per 1M tokens (illustrative)."""
    return 30 * (in_m_per_day * price_in + out_m_per_day * price_out)

def self_monthly(out_m_per_day, tok_s_per_replica=1500,      # measured at your SLO and prompt mix
                 gpus_per_replica=2, gpu_hour=2.50,             # e.g. 70B in FP8 with TP=2
                 peak_to_avg=2.5, autoscale=True, min_replicas=2,
                 eng_monthly=15_000):                           # share of engineers, on-call, tooling
    avg_tok_s = out_m_per_day * 1e6 / 86_400
    if autoscale:
        replicas = max(min_replicas, avg_tok_s * 1.3 / tok_s_per_replica)   # follow load, 30% headroom
    else:
        replicas = max(min_replicas, math.ceil(avg_tok_s * peak_to_avg / tok_s_per_replica))
    gpu_cost = replicas * gpus_per_replica * gpu_hour * 24 * 30
    return gpu_cost + eng_monthly

for out_m in [20, 100, 300, 1000]:            # million output tokens per day
    in_m = out_m * 5                          # 5 input tokens per output token
    print(out_m, round(api_monthly(in_m, out_m)),
          round(self_monthly(out_m)), round(self_monthly(out_m, autoscale=False)))
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Output tokens per day`}),t.jsx(n.th,{children:`Hosted API per month`}),t.jsx(n.th,{children:`Self-host, autoscaled`}),t.jsx(n.th,{children:`Self-host, sized for peak`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20M`}),t.jsx(n.td,{children:`about 2,400 USD`}),t.jsx(n.td,{children:`about 22,200 USD`}),t.jsx(n.td,{children:`about 22,200 USD`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`100M`}),t.jsx(n.td,{children:`about 12,000 USD`}),t.jsx(n.td,{children:`about 22,200 USD`}),t.jsx(n.td,{children:`about 22,200 USD`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`300M`}),t.jsx(n.td,{children:`about 36,000 USD`}),t.jsx(n.td,{children:`about 25,800 USD`}),t.jsx(n.td,{children:`about 36,600 USD`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1B`}),t.jsx(n.td,{children:`about 120,000 USD`}),t.jsx(n.td,{children:`about 51,100 USD`}),t.jsx(n.td,{children:`about 87,000 USD`})]})]})]}),`
`,t.jsx(n.p,{children:`All prices are illustrative. What the shape teaches:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Below the floor, the API wins by a mile.`}),` Two always-on replicas plus engineering time cost the same whether you serve 1 token or 100 million.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autoscaling moves break-even`}),` by roughly the peak-to-average ratio. Sizing for peak at 1B tokens per day wastes over 35,000 USD a month.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput is the most important input`}),` and the one most often guessed. Benchmark it at your latency SLO with your real input-to-output ratio (RAG and agents run 5 to 50 input tokens per output token).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fill the valleys and compare equal quality.`}),` Batch work on idle GPUs raises utilisation for free. If the open model needs longer prompts or more retries to match, include that.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`picking-an-open-weight-model`,children:`Picking an open-weight model`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task quality first.`}),` Shortlist two or three model families and sizes, then run your own eval set. Public leaderboards are a starting point, not a decision. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Size for the hardware you can get.`}),` A dense 8B model runs on one 24 to 48 GB GPU. A 70B model needs one to two 80 GB GPUs quantized, two to four in BF16. Large mixture-of-experts models have small active parameters (fast per token) but large total parameters (memory), so they need many GPUs per replica.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context length you actually need.`}),` Long context costs KV memory. Do not pay for 128K if requests are 8K.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool calling, structured output and ecosystem`}),`: chat template support for tools, engine support, quantized checkpoints, fine-tuning recipes.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`licence-concerns`,children:`Licence concerns`}),`
`,t.jsx(n.p,{children:`Read the licence before you build on a model. Checklist:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`Why it matters`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Is it an OSI-style licence (Apache 2.0, MIT) or a custom model licence?`}),t.jsx(n.td,{children:`Custom licences can restrict use, distribution or scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Is commercial use allowed? Are there user-count thresholds?`}),t.jsx(n.td,{children:`Some licences (for example the Llama community licences) require a separate agreement above a very large monthly active user count`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Is there an acceptable use policy?`}),t.jsx(n.td,{children:`Prohibited uses become your contractual obligation, and may need enforcing for your customers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Are outputs restricted, for example from training other models?`}),t.jsx(n.td,{children:`Affects distillation and synthetic data plans`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Attribution or naming rules for derivatives?`}),t.jsx(n.td,{children:`Fine-tuned models may need specific names or notices`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Can you redistribute weights to customers or on-premises?`}),t.jsxs(n.td,{children:[`Matters for `,t.jsx(n.a,{href:`#/forward-deployed/customer-environment-deployments`,children:`customer environment deployments`})]})]})]})]}),`
`,t.jsx(n.p,{children:`Have legal review the exact licence version, keep a copy with the model artefact, and record it in your model registry next to the weights hash.`}),`
`,t.jsx(n.h2,{id:`gpu-choice-and-sizing`,children:`GPU choice and sizing`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`GPU class`}),t.jsx(n.th,{children:`Memory`}),t.jsx(n.th,{children:`Bandwidth (approx.)`}),t.jsx(n.th,{children:`Good for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NVIDIA L4`}),t.jsx(n.td,{children:`24 GB`}),t.jsx(n.td,{children:`300 GB/s`}),t.jsx(n.td,{children:`Small models (up to about 8B quantized), embeddings, cheap inference`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NVIDIA L40S`}),t.jsx(n.td,{children:`48 GB`}),t.jsx(n.td,{children:`860 GB/s`}),t.jsx(n.td,{children:`8B to 30B models, multi-LoRA on mid-sized bases`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NVIDIA A100 80GB`}),t.jsx(n.td,{children:`80 GB`}),t.jsx(n.td,{children:`2.0 TB/s`}),t.jsx(n.td,{children:`70B quantized on 1 to 2 GPUs, still widely available`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NVIDIA H100 80GB`}),t.jsx(n.td,{children:`80 GB`}),t.jsx(n.td,{children:`3.35 TB/s`}),t.jsx(n.td,{children:`Default for 70B-class, native FP8`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NVIDIA H200`}),t.jsx(n.td,{children:`141 GB`}),t.jsx(n.td,{children:`4.8 TB/s`}),t.jsx(n.td,{children:`Long context and large models with fewer GPUs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AMD MI300X`}),t.jsx(n.td,{children:`192 GB`}),t.jsx(n.td,{children:`5.3 TB/s`}),t.jsx(n.td,{children:`Very large models per GPU, supported by vLLM and SGLang`})]})]})]}),`
`,t.jsx(n.p,{children:`Sizing procedure:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def gpus_needed(params_b, bits, ctx_tokens_in_flight, kv_bytes_per_token, gpu_gb, fill=0.9):
    weights = params_b * 1e9 * bits / 8
    kv = ctx_tokens_in_flight * kv_bytes_per_token
    overhead = 0.08 * weights                 # activations, CUDA graphs, fragmentation
    need = weights + kv + overhead
    n = 1
    while n * gpu_gb * 1e9 * fill < need:
        n *= 2                                # tensor parallel sizes are powers of two
    return n, round(need / 1e9)

# 70B, FP8 weights, FP8 KV (~160 KB per token), 64 users x 16K tokens
print(gpus_needed(70, 8, 64 * 16_000, 163_840, 80))    # (4, 243): 4 x H100 per replica
print(gpus_needed(70, 8, 64 * 16_000, 163_840, 141))   # (2, 243): 2 x H200 per replica
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory decides the minimum GPU count; throughput decides the replica count.`}),` Fit the model first, then benchmark tokens per second per replica and divide your peak demand by it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer more, smaller replicas`}),` when the model fits: a failure removes less capacity and there is no cross-GPU communication. Use larger tensor parallelism when you need lower per-token latency or more KV room.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep tensor parallelism inside one node`}),` on NVLink. Crossing nodes needs pipeline parallelism and fast networking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quantize deliberately.`}),` FP8 is a near-free halving on supported GPUs; INT4 trades quality for fitting on fewer GPUs. See `,t.jsx(n.a,{href:`#/ai-llm/quantization`,children:`Quantization Deep Dive`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-serving-stack`,children:`The serving stack`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Production self-hosting architecture
flowchart LR
  C["Apps and agents"] --> GW["LLM gateway: auth, quotas, routing"]
  subgraph CL["GPU cluster"]
    R["Inference router: prefix and load aware"]
    subgraph P1["Model A pool"]
      A1["vLLM replica 1"]
      A2["vLLM replica 2"]
    end
    subgraph P2["Model B pool, multi-LoRA"]
      B1["vLLM base + adapters"]
    end
    KEDA["Autoscaler: queue depth"]
  end
  subgraph ST["Storage"]
    OBJ[("Object store: weights")]
    NV[("Node NVMe cache")]
  end
  GW --> R
  R --> A1
  R --> A2
  R --> B1
  OBJ --> NV
  NV --> A1
  NV --> B1
  KEDA -.-> P1
  GW -->|"fallback"| EXT["Hosted API"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM gateway`}),` in front handles API keys, tenant quotas, logging and fallback to a hosted model when your pool is saturated or down.`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`inference-aware router`}),` keeps requests with the same prefix on the same replica for prefix-cache hits and avoids replicas with a deep queue. Round robin wastes cache.`]}),`
`,t.jsxs(n.li,{children:[`Each model has its own `,t.jsx(n.strong,{children:`pool`}),` so one model's load cannot starve another.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`engine-choice`,children:`Engine choice`}),`
`,t.jsxs(n.p,{children:[`Engine trade-offs are compared in `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),`. For self-hosting the practical default is `,t.jsx(n.strong,{children:`vLLM`}),` for breadth of model and hardware support, `,t.jsx(n.strong,{children:`SGLang`}),` for heavy prefix reuse and agent workloads, and `,t.jsx(n.strong,{children:`TensorRT-LLM`}),` when squeezing NVIDIA hardware justifies a per-GPU build step. Whatever you choose, pin the version and re-test on every upgrade.`]}),`
`,t.jsx(n.h3,{id:`vllm-configuration-that-matters`,children:`vLLM configuration that matters`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`vllm serve /models/llama-70b-instruct \\
  --served-model-name chat-70b \\
  --tensor-parallel-size 2 \\
  --quantization fp8 \\
  --kv-cache-dtype fp8 \\
  --max-model-len 32768 \\
  --max-num-seqs 256 \\
  --gpu-memory-utilization 0.90 \\
  --enable-prefix-caching \\
  --enable-chunked-prefill \\
  --enable-lora --max-loras 8 --max-lora-rank 64 \\
  --lora-modules support-v3=/adapters/support-v3 legal-v1=/adapters/legal-v1 \\
  --api-key "$VLLM_API_KEY" \\
  --port 8000
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Flag`}),t.jsx(n.th,{children:`What it controls`}),t.jsx(n.th,{children:`Tuning advice`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`--max-model-len`})}),t.jsx(n.td,{children:`Longest prompt plus output accepted`}),t.jsx(n.td,{children:`Set to what the product needs. Larger values reserve more KV per sequence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`--max-num-seqs`})}),t.jsx(n.td,{children:`Maximum sequences batched at once`}),t.jsx(n.td,{children:`Raise for throughput, lower to protect inter-token latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`--gpu-memory-utilization`})}),t.jsx(n.td,{children:`Share of GPU memory the engine claims`}),t.jsx(n.td,{children:`0.85 to 0.92. Too high risks out-of-memory during spikes`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`--max-loras`}),`, `,t.jsx(n.code,{children:`--max-lora-rank`})]}),t.jsx(n.td,{children:`Adapters resident per batch and their rank`}),t.jsx(n.td,{children:`Size for the adapters you actually serve concurrently`})]})]})]}),`
`,t.jsxs(n.p,{children:[`SGLang (`,t.jsx(n.code,{children:`python -m sglang.launch_server --model-path ... --tp 2`}),`) and TGI (`,t.jsx(n.code,{children:`text-generation-launcher --model-id ... --num-shard 2`}),`) expose equivalent settings.`]}),`
`,t.jsx(n.h3,{id:`openai-compatible-endpoints`,children:`OpenAI-compatible endpoints`}),`
`,t.jsxs(n.p,{children:[`Engines expose `,t.jsx(n.code,{children:`/v1/chat/completions`}),`, `,t.jsx(n.code,{children:`/v1/completions`}),` and `,t.jsx(n.code,{children:`/v1/models`}),`, so existing SDKs work by changing the base URL. The `,t.jsx(n.code,{children:`model`}),` field picks the base model or a LoRA adapter.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from openai import OpenAI

client = OpenAI(base_url="https://llm.internal.example.com/v1", api_key=TOKEN)
resp = client.chat.completions.create(
    model="support-v3",                 # LoRA adapter served on the chat-70b base
    messages=[{"role": "user", "content": "Where is my order ORD-1182?"}],
    max_tokens=400, temperature=0.2, stream=True,
)
`})}),`
`,t.jsx(n.p,{children:`Compatibility is good but not perfect: check tool-calling formats (which depend on the model's chat template and a tool parser setting), structured output parameters, logprobs and usage reporting in streams. Keep a contract test suite that runs against every engine upgrade.`}),`
`,t.jsx(n.h3,{id:`multi-lora-serving`,children:`Multi-LoRA serving`}),`
`,t.jsx(n.p,{children:`One base model in GPU memory, many small adapters on top. Each request names its adapter, and the engine batches requests for different adapters together using kernels that apply the right low-rank update per row.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory`}),`: a rank-16 adapter on a 70B model is a few hundred MB, versus 140 GB for a separate full fine-tune.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: mixed-adapter batches are slightly slower than base-only batches, and more resident adapters mean less KV room. Treat adapter files as code: scan, sign and review them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot set vs cold set`}),`: keep popular adapters resident, load the long tail on demand from local disk or CPU memory with LRU eviction.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`autoscaling-and-scale-to-zero`,children:`Autoscaling and scale-to-zero`}),`
`,t.jsx(n.p,{children:`Scale on LLM signals, not CPU:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queue depth`}),` (for example vLLM's `,t.jsx(n.code,{children:`vllm:num_requests_waiting`}),` metric) is the most direct signal. `,t.jsx(n.strong,{children:`KV cache usage`}),` near full predicts preemptions, and `,t.jsx(n.strong,{children:`TTFT p95`}),` tells you users are already waiting.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: chat-70b
spec:
  scaleTargetRef:
    name: chat-70b
  minReplicaCount: 2
  maxReplicaCount: 12
  cooldownPeriod: 900                  # GPUs are slow to come back, scale in gently
  triggers:
    - type: prometheus
      metadata:
        serverAddress: http://prometheus.monitoring:9090
        query: sum(vllm:num_requests_waiting{model_name="chat-70b"})
        threshold: "8"                 # target waiting requests per replica
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Policy`}),t.jsx(n.th,{children:`Cost`}),t.jsx(n.th,{children:`User experience`}),t.jsx(n.th,{children:`Fits`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fixed, sized for peak`}),t.jsx(n.td,{children:`Highest`}),t.jsx(n.td,{children:`Best, no cold starts`}),t.jsx(n.td,{children:`Small fleets, strict latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Autoscale with a warm floor`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Good if scale-out starts early`}),t.jsx(n.td,{children:`Most interactive products`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scheduled scaling plus autoscale`}),t.jsx(n.td,{children:`Low to medium`}),t.jsx(n.td,{children:`Good for predictable daily curves`}),t.jsx(n.td,{children:`Business-hours internal tools`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scale to zero`}),t.jsx(n.td,{children:`Lowest at low volume`}),t.jsx(n.td,{children:`First request waits minutes`}),t.jsx(n.td,{children:`Dev, staging, rarely used adapters or models`})]})]})]}),`
`,t.jsx(n.p,{children:`Scale-to-zero makes sense only when a multi-minute first response is acceptable or a fallback exists. A common compromise: scale the dedicated model to zero but route its traffic to a hosted API or a shared base-plus-LoRA pool while it warms up.`}),`
`,t.jsx(n.h2,{id:`cold-starts-and-model-loading`,children:`Cold starts and model loading`}),`
`,t.jsx(l,{title:`Scaling out one 70B replica under load`,height:320,nodes:[{id:`prom`,label:`Prometheus`,sub:`queue depth`,x:10,y:20,kind:`service`},{id:`keda`,label:`Autoscaler`,sub:`KEDA`,x:30,y:50,kind:`worker`},{id:`node`,label:`Node pool`,sub:`GPU nodes`,x:55,y:20,kind:`external`},{id:`obj`,label:`Weights`,sub:`object store`,x:55,y:82,kind:`db`},{id:`pod`,label:`New vLLM pod`,sub:`TP=2`,x:82,y:50,kind:`service`},{id:`router`,label:`Router`,sub:`inference aware`,x:30,y:85,kind:`lb`}],steps:[{from:`prom`,to:`keda`,label:`waiting requests above target`,detail:`Queue depth crosses the threshold for a sustained window. Scaling on a short spike would thrash expensive GPUs.`},{from:`keda`,to:`pod`,label:`replicas 4 to 5`,detail:`A new pod is created but stays Pending if no free GPU node exists.`},{from:`keda`,to:`node`,label:`cluster autoscaler adds a node`,tone:`warn`,detail:`Provisioning a GPU VM and joining the cluster often takes several minutes, and may fail if the region has no capacity. Warm spare nodes avoid this step.`},{from:`node`,to:`pod`,label:`pull pre-cached image`,detail:`Engine images are many GB. Pre-pulling them onto node images or using a local registry mirror saves minutes.`},{from:`obj`,to:`pod`,label:`stream 70 GB of FP8 weights`,detail:`From local NVMe this takes tens of seconds. From remote object storage it depends on bandwidth, which is why weights are cached per node or streamed directly into GPU memory.`},{from:`pod`,to:`pod`,label:`warm-up and CUDA graph capture`,detail:`The engine profiles memory, allocates the KV pool and captures graphs. The startup probe allows for this, the readiness probe only passes after.`},{from:`pod`,to:`router`,label:`ready, join pool`,tone:`ok`,detail:`The router starts sending traffic gradually, since the new replica has an empty prefix cache.`}]}),`
`,t.jsxs(n.p,{children:[`Mitigations, roughly in order of impact: `,t.jsx(n.strong,{children:`warm spare capacity`}),` (one idle GPU node beats any optimisation), `,t.jsx(n.strong,{children:`weights close to GPUs`}),` (local NVMe, a fast shared filesystem, or streaming loaders that read safetensors shards in parallel straight into GPU memory), `,t.jsx(n.strong,{children:`smaller weights`}),` (FP8 or INT4), `,t.jsx(n.strong,{children:`pre-baked node images`}),` with drivers and engine present, and engine `,t.jsx(n.strong,{children:`sleep or wake features`}),` that release GPU memory but keep the process resident, where supported.`]}),`
`,t.jsx(n.h2,{id:`multi-region`,children:`Multi-region`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weights replicated`}),` to object storage in each region, with checksums, so a region never depends on another to start.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity differs by region`}),`, so plan per region with a fallback. `,t.jsx(n.strong,{children:`Data residency`}),` may pin tenants to a region: route by tenant at the gateway, not by latency alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Active-active`}),` for interactive traffic, with each region sized to absorb part of a neighbour's load. Batch work can move to whichever region has spare GPUs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Same versions everywhere`}),`: identical engine, model hash and config across regions, deployed by `,t.jsx(n.a,{href:`#/delivery/gitops`,children:`GitOps`}),`, otherwise answers differ by region.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-region Architecture`}),` for the general patterns.`]}),`
`,t.jsx(n.h2,{id:`observability`,children:`Observability`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Metrics`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Request`}),t.jsx(n.td,{children:`TTFT, TPOT, end-to-end latency, tokens in and out, error rate, finish reason`}),t.jsx(n.td,{children:`User experience and cost per tenant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Engine`}),t.jsx(n.td,{children:`Waiting and running requests, KV cache usage, preemptions, prefix cache hit rate, batch size`}),t.jsx(n.td,{children:`Saturation before users notice`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GPU`}),t.jsx(n.td,{children:`Utilisation, memory, power, temperature, ECC and XID errors (for example via the NVIDIA DCGM exporter)`}),t.jsx(n.td,{children:`Hardware faults and throttling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality`}),t.jsx(n.td,{children:`Eval scores on a schedule, parse failures, refusal rate, user feedback`}),t.jsx(n.td,{children:`Silent regressions after upgrades`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Trace each request across gateway, router and engine with `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`OpenTelemetry`}),` to attribute slowness to queueing, prefill or decode. Alert on `,t.jsx(n.strong,{children:`queue depth and TTFT p95`}),`, not GPU utilisation, and log prompts only under a retention and redaction policy.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`security`,children:`Security`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never expose an engine directly.`}),` Default engine servers have minimal or no authentication. Put them behind the gateway, require an API key or mTLS, and lock them down with network policies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weights are a supply chain.`}),` Prefer safetensors over pickle-based formats, which can execute code on load. Avoid `,t.jsx(n.code,{children:`trust_remote_code`}),` unless you have reviewed the code. Verify hashes and pin a specific revision. See `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Secrets and patching`}),`: hub tokens and API keys from a `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`secret manager`}),`, never in images. Engine, CUDA, drivers and base images all receive security fixes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-tenant isolation`}),`: separate quotas, adapters and logs per tenant. Prefix caches are shared memory, so consider per-tenant cache salting if timing side channels are a concern for your threat model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model-level risks`}),` such as prompt injection still apply. See `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`upgrade-process`,children:`Upgrade process`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Every new model or engine version is a gated release
stateDiagram-v2
  [*] --> Candidate: new model or engine version
  Candidate --> OfflineEval: pinned hash and config
  OfflineEval --> Rejected: quality or contract tests fail
  OfflineEval --> LoadTest: evals pass
  LoadTest --> Rejected: throughput or latency regress
  LoadTest --> Shadow: capacity plan updated
  Shadow --> Canary: outputs compared on live prompts
  Canary --> Rollback: online metrics drop
  Canary --> Promoted: metrics hold
  Rollback --> [*]
  Rejected --> [*]
  Promoted --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin everything`}),`: engine image digest, model revision hash, tokenizer and chat template, quantization config and flags, as one versioned release. Engine upgrades are model changes too: new kernels and schedulers can change outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expose model aliases`}),` (for example `,t.jsx(n.code,{children:`chat-default`}),`) and move the alias, keeping the previous release cached for fast rollback. Shift traffic with `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`progressive delivery`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`a-production-kubernetes-deployment`,children:`A production Kubernetes deployment`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: chat-70b
  labels: { app: chat-70b }
spec:
  replicas: 2
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxUnavailable: 0, maxSurge: 1 }
  selector:
    matchLabels: { app: chat-70b }
  template:
    metadata:
      labels: { app: chat-70b }
    spec:
      nodeSelector:
        gpu.example.com/type: h100
      tolerations:
        - key: nvidia.com/gpu
          operator: Exists
          effect: NoSchedule
      terminationGracePeriodSeconds: 120          # let in-flight streams finish
      initContainers:
        - name: fetch-weights
          image: registry.example.com/tools/model-sync:1.4
          args: ["--src=s3://models/llama-70b-instruct/rev-3f2a9c", "--dst=/models/llama-70b-instruct", "--verify-sha256"]
          volumeMounts:
            - { name: model-cache, mountPath: /models }
      containers:
        - name: vllm
          image: vllm/vllm-openai@sha256:PINNED_DIGEST
          args:
            - --model=/models/llama-70b-instruct
            - --served-model-name=chat-70b
            - --tensor-parallel-size=2
            - --quantization=fp8
            - --kv-cache-dtype=fp8
            - --max-model-len=32768
            - --gpu-memory-utilization=0.90
            - --enable-prefix-caching
          env:
            - name: VLLM_API_KEY
              valueFrom:
                secretKeyRef: { name: vllm-api-key, key: token }
          ports:
            - { name: http, containerPort: 8000 }
          resources:
            limits:
              nvidia.com/gpu: 2
              memory: 200Gi
            requests:
              cpu: "16"
          startupProbe:
            httpGet: { path: /health, port: http }
            periodSeconds: 10
            failureThreshold: 60                  # up to 10 minutes to load
          readinessProbe:
            httpGet: { path: /health, port: http }
            periodSeconds: 5
          volumeMounts:
            - { name: model-cache, mountPath: /models, readOnly: true }
            - { name: dshm, mountPath: /dev/shm }
      volumes:
        - name: model-cache
          hostPath: { path: /mnt/nvme/models, type: DirectoryOrCreate }
        - name: dshm
          emptyDir: { medium: Memory, sizeLimit: 16Gi }   # shared memory for tensor parallel workers
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: chat-70b
spec:
  minAvailable: 1
  selector:
    matchLabels: { app: chat-70b }
`})}),`
`,t.jsx(n.p,{children:`Why each piece is there:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`maxUnavailable 0 and maxSurge 1`}),`: never drop below current capacity during a rollout. This needs one spare GPU slot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Init container with checksum`}),`: weights land on node NVMe once, verified, and are reused by later pods on that node.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Image by digest`}),`: the engine version cannot drift under you.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`startupProbe with a long budget`}),` separate from readiness, so slow loads are not killed and unready pods get no traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long grace period`}),` (add a short preStop sleep if your load balancer deregisters slowly): streams in progress finish instead of being cut. See `,t.jsx(n.a,{href:`#/delivery/graceful-shutdown`,children:`Graceful Shutdown`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`/dev/shm in memory`}),`: tensor-parallel worker processes communicate through shared memory, and the container default is too small.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PodDisruptionBudget`}),`: node maintenance cannot take all replicas at once. Add a NetworkPolicy so only the gateway namespace can reach port 8000.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`More on GPU node pools, operators and cluster practices in `,t.jsx(n.a,{href:`#/delivery/kubernetes-production`,children:`Kubernetes in Production`}),`.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`vLLM`}),` is widely used by teams running their own models, and its OpenAI-compatible server has become a de facto interface for self-hosted LLMs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KServe`}),` and `,t.jsx(n.strong,{children:`Ray Serve`}),` are common open-source layers for running model servers on Kubernetes with autoscaling, including scale-to-zero via Knative in KServe's case.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud providers`}),` offer managed endpoints for open-weight models (for example Amazon Bedrock, Google Vertex AI and Azure AI Foundry) and GPU clouds sell dedicated deployments, which is the "buy" side of the same decision.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`llm-d`}),` and the Kubernetes Gateway API Inference Extension are open projects aimed specifically at inference-aware routing and distributed serving on Kubernetes.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Lowest cost per token at high, steady utilisation`,`Prompts and outputs stay inside your network`,`Fine-tuned models and many LoRA adapters on one base`,`Pinned model versions with no surprise deprecations`,`Full control over decoding, batching and latency trade-offs`],cons:[`Fixed floor cost: idle GPUs and engineers cost the same as busy ones`,`GPU capacity can be hard to obtain, especially at short notice`,`Cold starts make bursty traffic expensive to serve well`,`Open models may trail the best hosted models on hard tasks`,`You own security patches, upgrades, evals and on-call`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-host`}),` for steady high-volume narrow tasks (classification, extraction, support with a fine-tuned model), strict data residency, on-premises or air-gapped customers, many tenant adapters, or research needing custom decoding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a dedicated endpoint`}),` when you want GPU-hour pricing and model control without running the stack.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a hosted API`}),` for prototypes, spiky or low traffic, and tasks where frontier quality clearly wins.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Go hybrid`}),` in most real systems: self-host the bulk, route hard or overflow requests to an API through the gateway. See `,t.jsx(n.a,{href:`#/agentic-ai/model-routing-cascades`,children:`Model Routing & Cascades`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Benchmark `,t.jsx(n.strong,{children:`throughput at your latency SLO`}),` with your real prompt and output length distribution before committing.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`at least two replicas`}),` per production model, in different failure domains, and scale on `,t.jsx(n.strong,{children:`queue depth`}),` with a warm floor and slow scale-in.`]}),`
`,t.jsxs(n.li,{children:[`Put weights on `,t.jsx(n.strong,{children:`local NVMe`}),`, use FP8 to cut load time, and backfill idle capacity with low-priority batch work.`]}),`
`,t.jsxs(n.li,{children:[`Pin `,t.jsx(n.strong,{children:`engine digest, model hash, tokenizer and chat template`}),` as one release, and run `,t.jsx(n.strong,{children:`contract tests`}),` for the API, tool calling and structured output on every upgrade.`]}),`
`,t.jsxs(n.li,{children:[`Keep a `,t.jsx(n.strong,{children:`hosted fallback`}),` wired in the gateway.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Break-even maths with guessed throughput`}),`, 100 percent utilisation, or no floor for two replicas, staging and engineering time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exposing the engine port`}),` without authentication.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Pulling `,t.jsx(n.code,{children:`latest`}),` images or unpinned model revisions`]}),`, so a restart silently changes behaviour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Readiness that passes before weights load`}),`, sending traffic to a replica that times out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scaling on GPU utilisation`}),` and never scaling in.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring the chat template`}),` or the `,t.jsx(n.strong,{children:`licence`}),`: one quietly degrades quality and tool calls, the other surprises you after launch.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes-native inference`}),`: the Gateway API Inference Extension and projects such as llm-d add model-aware routing, prefix-aware load balancing and disaggregated prefill and decode on standard clusters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster model loading`}),`: streaming loaders, GPU-direct storage paths and engine sleep or wake features are shrinking cold starts from minutes toward seconds for cached models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Large open mixture-of-experts models`}),` make expert parallelism and multi-node replicas part of normal self-hosting, not just frontier labs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`More hardware choice`}),`: AMD Instinct GPUs and other accelerators are increasingly supported by mainstream engines, giving more capacity options.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permissive licences`}),` are more common among strong open-weight releases, but custom licences remain, so the licence check stays.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Hosted API`,tagline:`Pay per token`,points:[`Zero ops, instant scale`,`Best frontier models`,`Data leaves your network`,`Cost grows linearly with volume`]},{title:`Dedicated endpoint`,tagline:`Pay per GPU-hour, provider operates`,points:[`Your model or adapters`,`Predictable latency`,`Still pay for idle capacity`,`Less control over the stack`]},{title:`Self-hosted`,tagline:`You operate everything`,points:[`Cheapest at high utilisation`,`Full control and data residency`,`Fixed floor cost and on-call`,`Capacity planning is your problem`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Self-hosting is `,t.jsx(n.strong,{children:`owning a delivery fleet instead of using a courier`}),`. The courier charges per parcel and is cheaper until you ship a lot every day. Owning vans makes each parcel cheap, but only if the vans are full: a parked van still costs lease, insurance and a driver. You also need a depot (cluster), maintenance schedule (upgrades), dispatch (router and autoscaler), and a plan for peak season (warm spares or hiring couriers again for overflow).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How would you decide whether to self-host an open model or use an API?`,children:t.jsx(n.p,{children:`Start with quality: if only a frontier hosted model meets the eval bar, use it. If an open model is good enough, compute break-even. Hosted cost is volume times per-token price, including input tokens. Self-hosted cost is a floor of at least two replicas plus engineering time, then one replica per measured throughput chunk, scaled by real utilisation. Benchmark throughput at your latency SLO with your prompt mix. Add non-cost factors: data residency, customisation like LoRA, version pinning, team capacity. Most often the answer is hybrid: self-host the high-volume narrow workload and keep the API for the long tail and overflow.`})}),`
`,t.jsx(c,{q:`How do you size GPUs for a 70B model serving 64 concurrent 16K-token sessions?`,children:t.jsx(n.p,{children:`Weights in FP8 are about 70 GB. KV per token for a 70B GQA model is about 320 KB in BF16, 160 KB in FP8. 64 sessions times 16K tokens is about 1M tokens, so about 170 GB of FP8 KV. Add overhead for activations and fragmentation, around 240 GB total. At 90 percent fill of 80 GB GPUs that needs four GPUs per replica, or two 141 GB GPUs. Then benchmark tokens per second per replica at the SLO and divide peak demand by that to get the replica count, plus at least one for redundancy.`})}),`
`,t.jsx(c,{q:`Which metric would you autoscale on and why not GPU utilisation?`,children:t.jsx(n.p,{children:`Queue depth of waiting requests, optionally combined with KV cache usage and TTFT p95. GPU utilisation reports whether a kernel is running, not how much headroom is left, so it is often near 100 percent at moderate load and gives no signal for scale-in or scale-out. Queue depth directly measures users waiting. Because GPU replicas take minutes to start, scale out early on a sustained signal, keep a warm minimum, and scale in slowly with a long cooldown.`})}),`
`,t.jsx(c,{q:`What makes cold starts slow and how do you reduce them?`,children:t.jsx(n.p,{children:`Four steps: provisioning a GPU node, pulling a multi-GB image, loading tens to hundreds of GB of weights, and engine warm-up such as KV allocation and CUDA graph capture. Remove node provisioning with warm spare nodes. Remove image pull with pre-baked node images or a local mirror. Speed weight loading with node NVMe caches, streaming loaders that read shards in parallel straight to GPU, and smaller quantized weights. Keep a warm floor of replicas so scale-out absorbs bursts while new ones load, and use a fallback model during warm-up.`})}),`
`,t.jsx(c,{q:`How does multi-LoRA serving work and what are its limits?`,children:t.jsx(n.p,{children:`The base model is loaded once. Each LoRA adapter is a pair of small low-rank matrices per targeted layer. Requests name an adapter, and the engine batches requests for different adapters together, applying each row's adapter update with specialised kernels. This lets dozens or hundreds of fine-tunes share one GPU pool. Limits: adapters must share the same base and compatible rank, mixed batches are somewhat slower, resident adapters use memory that would otherwise hold KV cache, and loading cold adapters adds latency, so keep a hot set resident with LRU eviction.`})}),`
`,t.jsx(c,{q:`What security controls do you put around a self-hosted model?`,children:t.jsx(n.p,{children:`Never expose the engine port: route through a gateway with authentication, quotas and logging, and restrict network access to the gateway only. Treat weights as supply chain: safetensors only, no unreviewed remote code, pinned revision with verified hashes, scanned adapters. Keep secrets in a secret manager. Patch engine, CUDA, drivers and base images. Apply data handling policy to prompt logs with redaction and retention limits. Isolate tenants by quotas and adapters, and still apply guardrails against prompt injection and unsafe output.`})}),`
`,t.jsx(c,{q:`How do you upgrade the model or the engine safely?`,children:t.jsx(n.p,{children:`Treat it as a release. Pin engine digest, model hash, tokenizer, chat template and flags as one versioned bundle. Run offline evals and API contract tests, then load tests to confirm throughput and latency. Shadow live traffic and compare outputs, then canary to a small share or a set of tenants and watch quality and latency metrics. Promote by moving a model alias, and keep the previous bundle deployed or cached for instant rollback. Engine-only upgrades get the same process because kernels and schedulers can change outputs.`})}),`
`,t.jsx(c,{q:`What licence questions do you ask before adopting an open-weight model?`,children:t.jsx(n.p,{children:`Whether it is a standard open-source licence or a custom model licence. Whether commercial use is permitted and whether there are thresholds such as monthly active users. What the acceptable use policy prohibits and how you will enforce it for your own customers. Whether outputs can be used to train other models. Whether derivatives need specific naming or attribution. Whether you can redistribute weights to customers or on-premises sites. Legal reviews the exact version, and the licence is stored with the model artefact in the registry.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Self-hosting is a `,t.jsx(n.strong,{children:`utilisation business`}),`. Do the break-even with measured throughput, real utilisation and a fixed floor of two replicas plus people. Size GPUs from `,t.jsx(n.strong,{children:`weights plus KV`}),`, serve through a gateway to an engine like vLLM with an OpenAI-compatible API, scale on `,t.jsx(n.strong,{children:`queue depth`}),` with a warm floor, kill cold starts with `,t.jsx(n.strong,{children:`local weights`}),`, pin every version and ship upgrades through `,t.jsx(n.strong,{children:`evals, shadow and canary`}),`. Most mature setups are hybrid.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};