import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Quantization Deep Dive`,summary:`How LLM quantization really works: number formats bit by bit, scales and zero points, per-tensor vs per-channel vs per-group with worked numbers, GPTQ, AWQ and SmoothQuant, QAT, KV cache quantization, GGUF and vLLM formats, 70B memory and speed maths, and how to measure the quality you lose.`,level:`Advanced`,tags:[`quantization`,`FP8`,`INT4`,`NF4`,`GPTQ`,`AWQ`,`SmoothQuant`,`GGUF`,`llama.cpp`,`bitsandbytes`,`KV cache`,`vLLM`],order:13};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Quantization`}),` stores numbers with fewer bits: a weight that took 16 bits now takes 8 or 4, plus a small shared `,t.jsx(n.strong,{children:`scale`}),` that maps the integers back to real values. Because LLM decode is limited by how fast weights stream out of GPU memory, fewer bytes means more tokens per second and fewer GPUs. The craft is choosing `,t.jsx(n.strong,{children:`what`}),` to quantize (weights, activations, KV cache), `,t.jsx(n.strong,{children:`how finely`}),` to share scales (per tensor, per channel, per group), and `,t.jsx(n.strong,{children:`which method`}),` finds good integers (round-to-nearest, GPTQ, AWQ, SmoothQuant, QAT). FP8 is usually close to free on hardware that supports it. INT4 weight-only is the workhorse for fitting big models on fewer GPUs. Anything below that needs careful evals, especially for small models, long context and multi-step reasoning.`]})}),`
`,t.jsxs(n.p,{children:[`This page goes deeper than the quantization overview in `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),`. Read that first for KV cache, batching and why decode is memory-bound.`]}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quantization`}),`: mapping values from a high-precision set (for example BF16) to a low-precision set (for example 16 integer levels for INT4), with a rule to map back. In LLMs it is applied after or during training to shrink memory and speed up inference.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),` (`,t.jsx(n.code,{children:`s`}),`): the real-valued step size between adjacent integer levels. `,t.jsx(n.code,{children:`x ≈ s * q`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero point`}),` (`,t.jsx(n.code,{children:`z`}),`): an integer offset so an asymmetric range like `,t.jsx(n.code,{children:`[-0.5, 2.4]`}),` can use all levels. `,t.jsx(n.code,{children:`x ≈ s * (q - z)`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Granularity`}),`: how many values share one scale. One per tensor, one per output channel, or one per group of, for example, 128 consecutive weights.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Calibration`}),`: running a small sample of representative text through the model to observe activation ranges, used by most post-training methods.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`W4A16, W8A8, W8A8-FP8`}),`: shorthand for weight bits and activation bits. W4A16 means 4-bit weights, 16-bit activations.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory decides GPU count.`}),` A 70B model is about 140 GB in BF16, which needs two 80 GB GPUs before any KV cache. At 4 bits it is about 35 to 40 GB and fits on one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decode speed is bandwidth divided by bytes.`}),` Halving the bytes read per token roughly doubles the single-stream speed ceiling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It frees room for KV cache`}),`, which is what really limits concurrency at long context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It enables local and edge inference.`}),` Laptops, phones and single consumer GPUs run models only because of 4-bit and lower formats.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It is a classic interview probe.`}),` Commonly reported follow-ups: "Why does INT4 help decode but not prefill?", "Why are activations harder to quantize than weights?", "How would you prove the quantized model is still good enough?"`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`2 / 1 / 0.5 bytes`,label:`Per parameter at 16, 8 and 4 bits. Add roughly 0.1 to 0.25 bits per weight for group scales`},{value:`~140 GB`,label:`70B weights in BF16. ~70 GB in FP8. ~35-40 GB in INT4 with scales`},{value:`448`,label:`Largest normal value in FP8 E4M3 (OCP variant). E5M2 reaches 57,344`},{value:`65,504`,label:`Largest value in FP16. BF16 keeps the FP32 range of about 3.4e38`},{value:`128`,label:`A very common group size for INT4 weight quantization (GPTQ, AWQ)`},{value:`~128-512`,label:`Calibration samples typically used by GPTQ or AWQ, a few minutes to hours of GPU time`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`number-formats-bit-by-bit`,children:`Number formats bit by bit`}),`
`,t.jsxs(n.p,{children:[`Floating-point numbers split their bits into `,t.jsx(n.strong,{children:`sign`}),`, `,t.jsx(n.strong,{children:`exponent`}),` (range) and `,t.jsx(n.strong,{children:`mantissa`}),` (precision). Integers are evenly spaced levels with no exponent.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Format`}),t.jsx(n.th,{children:`Sign`}),t.jsx(n.th,{children:`Exponent`}),t.jsx(n.th,{children:`Mantissa`}),t.jsx(n.th,{children:`Range (approx.)`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP32`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`8`}),t.jsx(n.td,{children:`23`}),t.jsx(n.td,{children:`about 1e-38 to 3.4e38`}),t.jsx(n.td,{children:`Training master weights, reference`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`BF16`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`8`}),t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`Same as FP32`}),t.jsx(n.td,{children:`Default LLM training and serving format. Coarse precision, never overflows in practice`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP16`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`up to 65,504`}),t.jsx(n.td,{children:`More precision than BF16, less range. Overflow risk on large activations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP8 E4M3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`up to 448`}),t.jsx(n.td,{children:`Weights and activations in inference. Native on Hopper, Ada and newer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP8 E5M2`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`up to 57,344`}),t.jsx(n.td,{children:`More range, less precision. Mostly gradients in FP8 training`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`INT8`}),t.jsx(n.td,{children:`1 (two's complement)`}),t.jsx(n.td,{children:`none`}),t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`-128 to 127`}),t.jsx(n.td,{children:`Evenly spaced. Needs a scale. Wide hardware support`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`INT4`}),t.jsx(n.td,{children:`1 (two's complement)`}),t.jsx(n.td,{children:`none`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`-8 to 7`}),t.jsx(n.td,{children:`Two weights per byte. Weight-only in most deployments`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NF4`}),t.jsx(n.td,{children:`lookup table`}),t.jsx(n.td,{children:`none`}),t.jsx(n.td,{children:`none`}),t.jsx(n.td,{children:`16 fixed levels`}),t.jsx(n.td,{children:`Levels placed at quantiles of a normal distribution (QLoRA)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP4 E2M1`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`up to 6`}),t.jsx(n.td,{children:`Used inside block formats such as MXFP4 and NVFP4 on newest GPUs`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Same 16 bits, different split between range and precision
flowchart LR
  subgraph F16["FP16: 1 + 5 + 10"]
    A1["S"] --- A2["EEEEE"] --- A3["MMMMMMMMMM"]
  end
  subgraph B16["BF16: 1 + 8 + 7"]
    B1["S"] --- B2["EEEEEEEE"] --- B3["MMMMMMM"]
  end
  subgraph E4["FP8 E4M3: 1 + 4 + 3"]
    C1["S"] --- C2["EEEE"] --- C3["MMM"]
  end
  subgraph I4["INT4: evenly spaced"]
    D1["-8 ... 0 ... 7"]
  end
`})}),`
`,t.jsx(n.p,{children:`Why the distinction matters:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Floats are log-spaced.`}),` Small numbers get fine steps, big numbers get coarse ones. That suits neural network values, which cluster near zero with occasional large outliers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integers are linearly spaced.`}),` One scale must cover both the outlier and the crowd near zero, so outliers waste levels. Everything that follows (granularity, AWQ, SmoothQuant) is about fighting outliers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`NF4`}),` tries to get the best of both in 4 bits: since pretrained weights are roughly normally distributed, it places its 16 levels so each is equally likely to be used. QLoRA introduced it together with `,t.jsx(n.strong,{children:`double quantization`}),`, which quantizes the scales themselves to save another fraction of a bit per weight. See `,t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`Fine-tuning`}),` for QLoRA itself.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Block floating formats`}),` (MXFP4, NVFP4) give every small block of values (16 or 32) its own scale in hardware, so FP4 behaves like a fine-grained per-group scheme with native tensor core support.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`symmetric-vs-asymmetric-quantization`,children:`Symmetric vs asymmetric quantization`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Symmetric`}),`: the range is `,t.jsx(n.code,{children:`[-max|x|, +max|x|]`}),`, zero maps exactly to integer 0, no zero point needed.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`s = max(|x|) / qmax          qmax = 127 for INT8, 7 for INT4
q = clamp(round(x / s), -qmax - 1, qmax)
x_hat = s * q
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Asymmetric`}),`: the range is `,t.jsx(n.code,{children:`[min(x), max(x)]`}),` and a zero point shifts it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`s = (max(x) - min(x)) / (2^bits - 1)
z = round(-min(x) / s)
q = clamp(round(x / s) + z, 0, 2^bits - 1)
x_hat = s * (q - z)
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Weights are roughly centred on zero, so `,t.jsx(n.strong,{children:`symmetric`}),` is common for weights.`]}),`
`,t.jsxs(n.li,{children:[`Activations after ReLU-like functions or with a shifted distribution benefit from `,t.jsx(n.strong,{children:`asymmetric`}),`, which uses all levels instead of wasting half.`]}),`
`,t.jsx(n.li,{children:`Asymmetric costs a little more compute in the matmul (the zero point term) and stores an extra value per group.`}),`
`]}),`
`,t.jsx(n.h3,{id:`granularity-per-tensor-per-channel-per-group`,children:`Granularity: per-tensor, per-channel, per-group`}),`
`,t.jsx(n.p,{children:`The scale is set by the largest value it has to cover. Share it across fewer values and each group gets a tighter scale.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Granularity`}),t.jsx(n.th,{children:`One scale per`}),t.jsx(n.th,{children:`Overhead`}),t.jsx(n.th,{children:`Accuracy`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-tensor`}),t.jsx(n.td,{children:`Whole weight matrix`}),t.jsx(n.td,{children:`Negligible`}),t.jsx(n.td,{children:`Worst, one outlier ruins all`}),t.jsx(n.td,{children:`FP8 weights and activations, static INT8 activations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-channel`}),t.jsx(n.td,{children:`Output row of the matrix`}),t.jsx(n.td,{children:`Tiny`}),t.jsx(n.td,{children:`Good for 8-bit`}),t.jsx(n.td,{children:`INT8 weights, FP8 weights`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-token`}),t.jsx(n.td,{children:`Row of the activation matrix`}),t.jsx(n.td,{children:`Computed at runtime`}),t.jsx(n.td,{children:`Good for activations`}),t.jsx(n.td,{children:`Dynamic FP8 or INT8 activations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-group`}),t.jsx(n.td,{children:`Every g consecutive weights, for example 128`}),t.jsx(n.td,{children:`16-bit scale per group: about 0.125 bits per weight at g=128`}),t.jsx(n.td,{children:`Needed for 4-bit`}),t.jsx(n.td,{children:`GPTQ, AWQ, GGUF K-quants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-block (hardware)`}),t.jsx(n.td,{children:`16 or 32 values`}),t.jsx(n.td,{children:`8-bit scale per block`}),t.jsx(n.td,{children:`Good for FP4`}),t.jsx(n.td,{children:`MXFP4, NVFP4`})]})]})]}),`
`,t.jsx(n.h3,{id:`worked-example-one-outlier-three-schemes`,children:`Worked example: one outlier, three schemes`}),`
`,t.jsxs(n.p,{children:[`Take eight weights with one outlier, `,t.jsx(n.code,{children:`2.40`}),`, and quantize to INT4.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import numpy as np

w = np.array([0.12, -0.50, 0.33, 2.40, -0.07, 0.01, -0.28, 0.45])

def quant_sym(x, bits):
    qmax = 2 ** (bits - 1) - 1                 # 7 for INT4
    s = np.abs(x).max() / qmax
    q = np.clip(np.round(x / s), -qmax - 1, qmax)
    return q, s, q * s                         # integers, scale, dequantized

def quant_asym(x, bits):
    qmax = 2 ** bits - 1                       # 15 for INT4
    s = (x.max() - x.min()) / qmax
    z = np.round(-x.min() / s)
    q = np.clip(np.round(x / s) + z, 0, qmax)
    return q, s, z, (q - z) * s

def mse(a, b):
    return float(((a - b) ** 2).mean())

# 1. Per-tensor symmetric: one scale for all 8 values
q, s, w_hat = quant_sym(w, 4)
# s = 2.40 / 7 = 0.343
# q = [0, -1, 1, 7, 0, 0, -1, 1]
# w_hat = [0.0, -0.343, 0.343, 2.40, 0.0, 0.0, -0.343, 0.343]
print("per-tensor sym MSE", mse(w, w_hat))       # ~0.0075

# 2. Per-tensor asymmetric: uses all 16 levels over [-0.50, 2.40]
q, s, z, w_hat = quant_asym(w, 4)
# s = 2.90 / 15 = 0.193, z = 3
print("per-tensor asym MSE", mse(w, w_hat))      # ~0.0047

# 3. Per-group symmetric, group size 4: each half gets its own scale
w_hat = np.concatenate([quant_sym(g, 4)[2] for g in w.reshape(2, 4)])
# group 1 scale 0.343 (still has the outlier)
# group 2 scale 0.45 / 7 = 0.064 -> [-0.064, 0.0, -0.257, 0.45]
print("per-group sym MSE", mse(w, w_hat))        # ~0.0050

# For reference, INT8 per-tensor symmetric
print("int8 MSE", mse(w, quant_sym(w, 8)[2]))    # ~0.00004
`})}),`
`,t.jsx(n.p,{children:`What the numbers teach:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`With one scale, the outlier forces a step of 0.343, so `,t.jsx(n.strong,{children:`four of the eight weights collapse to 0`}),` or to the same level. The small values carry information and it is gone.`]}),`
`,t.jsx(n.li,{children:`Per-group scales isolate the damage: the group without the outlier gets a step of 0.064 and its error drops about 30x. The group with the outlier is unchanged, which is why methods like AWQ go further and treat salient channels specially.`}),`
`,t.jsx(n.li,{children:`INT8 has 16x more levels than INT4 and is about 180x more accurate here. That gap is why 8-bit is usually safe and 4-bit needs clever methods.`}),`
`,t.jsx(n.li,{children:`Group size is a dial: smaller groups are more accurate but store more scales. g=128 with a 16-bit scale costs 0.125 extra bits per weight, so "4-bit" is really about 4.1 to 4.25 bits.`}),`
`]}),`
`,t.jsx(n.h3,{id:`weight-only-vs-weight-and-activation-quantization`,children:`Weight-only vs weight and activation quantization`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Weight-only keeps activations in 16-bit and dequantizes weights inside the kernel
flowchart TB
  subgraph WO["W4A16 weight-only"]
    W1[("INT4 weights + scales")] --> DQ["Dequantize in registers"]
    DQ --> MM1["BF16 matmul"]
    X1["BF16 activations"] --> MM1
  end
  subgraph WA["W8A8 FP8"]
    W2[("FP8 weights")] --> MM2["FP8 tensor core matmul"]
    X2["BF16 activations"] --> QA["Quantize per token"]
    QA --> MM2
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scheme`}),t.jsx(n.th,{children:`Saves memory`}),t.jsx(n.th,{children:`Speeds decode (memory-bound)`}),t.jsx(n.th,{children:`Speeds prefill (compute-bound)`}),t.jsx(n.th,{children:`Difficulty`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W8A16`}),t.jsx(n.td,{children:`2x`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Easy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W4A16`}),t.jsx(n.td,{children:`about 4x`}),t.jsx(n.td,{children:`Yes, most`}),t.jsx(n.td,{children:`No, dequant overhead can even slow it`}),t.jsx(n.td,{children:`Moderate, needs GPTQ or AWQ`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W8A8 INT8`}),t.jsx(n.td,{children:`2x`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes, INT8 tensor cores`}),t.jsx(n.td,{children:`Hard: activation outliers, needs SmoothQuant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W8A8 FP8`}),t.jsx(n.td,{children:`2x`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes, roughly doubles peak tensor throughput vs BF16 on Hopper`}),t.jsx(n.td,{children:`Easy, float range absorbs outliers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W4A4 or FP4`}),t.jsx(n.td,{children:`about 4x`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes on hardware with FP4 tensor cores`}),t.jsx(n.td,{children:`Hard, active research and new hardware`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The key insight: `,t.jsx(n.strong,{children:`weight-only`}),` quantization reduces the bytes moved but the arithmetic still happens in 16 bits. At batch size 1 that is all that matters. At large batch sizes the GPU becomes compute-bound and W4A16 kernels gain less, while FP8 W8A8 keeps helping because the multiply itself is cheaper.`]}),`
`,t.jsx(n.h3,{id:`why-activations-are-harder-than-weights`,children:`Why activations are harder than weights`}),`
`,t.jsxs(n.p,{children:[`Weights are static and well behaved. Activations change with every input and, in large transformers, a few `,t.jsx(n.strong,{children:`hidden dimensions carry values many times larger`}),` than the rest, consistently across tokens. The LLM.int8() paper documented these outlier features emerging as models grow. With per-tensor INT8, those few channels set the scale and everything else rounds to almost nothing.`]}),`
`,t.jsxs(n.p,{children:[`Three responses: `,t.jsx(n.strong,{children:`keep outliers in high precision`}),` (LLM.int8() in bitsandbytes runs outlier columns in FP16 and the rest in INT8, accurate but slow), `,t.jsx(n.strong,{children:`migrate the difficulty`}),` to the weights (SmoothQuant, below), or `,t.jsx(n.strong,{children:`use a float format`}),` (FP8), whose exponent bits absorb the dynamic range.`]}),`
`,t.jsx(n.h2,{id:`post-training-quantization-methods`,children:`Post-training quantization methods`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Round-to-nearest (RTN)`}),` with per-group scales is the baseline. It is fast and fine at 8 bits, but at 4 bits it loses noticeable quality. Better methods change which integers you pick, using calibration data.`]}),`
`,t.jsx(n.h3,{id:`gptq-compensate-errors-as-you-go`,children:`GPTQ: compensate errors as you go`}),`
`,t.jsxs(n.p,{children:[`GPTQ works one linear layer at a time and asks: given the actual inputs this layer sees on calibration data, which quantized weights reproduce the layer's `,t.jsx(n.strong,{children:`output`}),` best?`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`It collects calibration inputs `,t.jsx(n.code,{children:`X`}),` and builds an approximation of the second-order sensitivity (the Hessian, proportional to `,t.jsx(n.code,{children:`X Xᵀ`}),`).`]}),`
`,t.jsxs(n.li,{children:[`It quantizes weight columns one by one. After rounding a column, it `,t.jsx(n.strong,{children:`adjusts the not-yet-quantized columns`}),` to cancel the error that rounding introduced, weighted by the Hessian. This lineage comes from Optimal Brain Surgeon style pruning.`]}),`
`,t.jsxs(n.li,{children:[`Optional `,t.jsx(n.strong,{children:`activation ordering`}),` quantizes the most sensitive columns first, which usually improves accuracy at some kernel cost.`]}),`
`,t.jsx(n.li,{children:`It needs no gradients and quantizes a 70B model on a single large GPU in hours, not days.`}),`
`]}),`
`,t.jsx(n.h3,{id:`awq-protect-the-salient-channels`,children:`AWQ: protect the salient channels`}),`
`,t.jsxs(n.p,{children:[`AWQ (activation-aware weight quantization) starts from an observation: a small fraction of weight channels matter far more than others, and you can find them by looking at `,t.jsx(n.strong,{children:`activation magnitudes`}),`, not weight magnitudes.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Instead of keeping those channels in FP16 (awkward for kernels), AWQ multiplies salient input channels of the weight by a scale greater than 1 and divides the matching activations by the same scale. The math is unchanged, but the important weights now use more of the integer grid, so their relative rounding error shrinks.`}),`
`,t.jsx(n.li,{children:`The per-channel scales are found by a small grid search that minimises output error on calibration data.`}),`
`,t.jsx(n.li,{children:`No backpropagation and no weight reconstruction, so it is fast and tends to overfit the calibration set less than GPTQ.`}),`
`]}),`
`,t.jsx(n.h3,{id:`smoothquant-make-activations-easy`,children:`SmoothQuant: make activations easy`}),`
`,t.jsxs(n.p,{children:[`SmoothQuant targets W8A8. For each input channel `,t.jsx(n.code,{children:`j`}),` it picks a smoothing factor`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`s_j = max(|X_j|)^alpha / max(|W_j|)^(1 - alpha)      alpha around 0.5
X' = X / s       W' = W * s       so X' W' = X W
`})}),`
`,t.jsxs(n.p,{children:[`Dividing activations by `,t.jsx(n.code,{children:`s_j`}),` tames the outlier channels. Multiplying the weights by `,t.jsx(n.code,{children:`s_j`}),` makes them slightly harder, but weights tolerate it. The factors are folded into the previous layer's normalisation weights, so there is no runtime cost. Both sides then quantize cleanly to INT8.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Method`}),t.jsx(n.th,{children:`Targets`}),t.jsx(n.th,{children:`Needs calibration`}),t.jsx(n.th,{children:`Core idea`}),t.jsx(n.th,{children:`Strength`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RTN`}),t.jsx(n.td,{children:`Any`}),t.jsx(n.td,{children:`Optional`}),t.jsx(n.td,{children:`Round each weight to nearest level`}),t.jsx(n.td,{children:`Simple, fine at 8 bits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GPTQ`}),t.jsx(n.td,{children:`W4A16, W3A16`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Second-order error compensation`}),t.jsx(n.td,{children:`Strong at 4 bits, widely supported`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AWQ`}),t.jsx(n.td,{children:`W4A16`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Scale salient channels by activation statistics`}),t.jsx(n.td,{children:`Strong at 4 bits, robust, fast`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SmoothQuant`}),t.jsx(n.td,{children:`W8A8 INT8`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Move outlier difficulty from activations to weights`}),t.jsx(n.td,{children:`Enables INT8 compute`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FP8 dynamic`}),t.jsx(n.td,{children:`W8A8 FP8`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Per-channel weight scale, per-token activation scale at runtime`}),t.jsx(n.td,{children:`Near lossless, trivial to apply`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rotation methods (for example QuaRot, SpinQuant)`}),t.jsx(n.td,{children:`W4A4`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Orthogonal transforms such as Hadamard matrices spread outliers across dimensions`}),t.jsx(n.td,{children:`Enables 4-bit activations and KV`})]})]})]}),`
`,t.jsx(n.h2,{id:`quantization-aware-training-qat`,children:`Quantization-aware training (QAT)`}),`
`,t.jsxs(n.p,{children:[`Post-training methods freeze the model and pick integers. `,t.jsx(n.strong,{children:`QAT`}),` lets the model adapt to quantization during training or fine-tuning.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`In the forward pass, weights pass through `,t.jsx(n.strong,{children:`fake quantization`}),`: quantize then immediately dequantize, so the loss sees the rounding error.`]}),`
`,t.jsxs(n.li,{children:[`Rounding has zero gradient almost everywhere, so the backward pass uses the `,t.jsx(n.strong,{children:`straight-through estimator`}),`: treat the rounding as identity for gradients.`]}),`
`,t.jsx(n.li,{children:`The model learns weights that sit comfortably on the integer grid.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import torch

class FakeQuantInt4(torch.autograd.Function):
    @staticmethod
    def forward(ctx, w, group=128):
        g = w.reshape(-1, group)
        s = g.abs().amax(dim=1, keepdim=True).clamp(min=1e-8) / 7
        q = torch.clamp(torch.round(g / s), -8, 7)
        return (q * s).reshape(w.shape)

    @staticmethod
    def backward(ctx, grad_out):
        return grad_out, None          # straight-through estimator

def qat_linear(x, weight):
    return x @ FakeQuantInt4.apply(weight).T
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`QAT recovers much of the 4-bit loss and is how some model publishers ship official low-bit checkpoints that hold up better than post-training versions.`}),`
`,t.jsx(n.li,{children:`It costs a training run, needs the training data distribution, and is usually done by the model provider rather than by teams serving the model.`}),`
`,t.jsxs(n.li,{children:[`Do not confuse it with `,t.jsx(n.strong,{children:`QLoRA`}),`: QLoRA freezes an NF4 base and trains BF16 adapters on top. The base weights never learn to live with quantization.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`kv-cache-quantization`,children:`KV cache quantization`}),`
`,t.jsx(n.p,{children:`At long context the KV cache can exceed the weights. Quantizing it multiplies the number of tokens that fit.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def kv_gb(tokens, layers=80, kv_heads=8, head_dim=128, bytes_per=2):
    return 2 * layers * kv_heads * head_dim * bytes_per * tokens / 1e9

# 70B-class GQA model, 64 concurrent requests of 32K tokens
tokens = 64 * 32_000
print(kv_gb(tokens, bytes_per=2))     # ~671 GB in BF16
print(kv_gb(tokens, bytes_per=1))     # ~335 GB in FP8
print(kv_gb(tokens, bytes_per=0.5))   # ~168 GB in 4-bit (plus scales)
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FP8 KV`}),` is the common production choice: engines such as vLLM expose it as a flag (for example `,t.jsx(n.code,{children:`--kv-cache-dtype fp8`}),`) with per-tensor or per-head scales. Quality impact is usually small, but check long-context retrieval evals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keys and values behave differently.`}),` Keys have outlier channels, values do not. Research such as KIVI quantizes keys `,t.jsx(n.strong,{children:`per channel`}),` and values `,t.jsx(n.strong,{children:`per token`}),` for that reason, reaching 2 bits with modest loss.`]}),`
`,t.jsx(n.li,{children:`Errors in KV accumulate across every attended token, so long-context and needle-in-a-haystack style tests are the right check, not short prompts.`}),`
`,t.jsx(n.li,{children:`The attention kernel must support the quantized layout, otherwise you pay dequantization cost on every step.`}),`
`]}),`
`,t.jsx(n.h2,{id:`file-formats-and-runtimes`,children:`File formats and runtimes`}),`
`,t.jsx(l,{title:`Taking a 70B model from BF16 to AWQ INT4 in production`,height:320,nodes:[{id:`hub`,label:`Model registry`,sub:`BF16 safetensors`,x:8,y:50,kind:`db`},{id:`calib`,label:`Calibration set`,sub:`512 real prompts`,x:30,y:15,kind:`cache`},{id:`job`,label:`Quantize job`,sub:`one 80 GB GPU`,x:30,y:82,kind:`worker`},{id:`eval`,label:`Eval harness`,sub:`task suites + KL`,x:58,y:15,kind:`service`},{id:`vllm`,label:`vLLM canary`,sub:`INT4 kernels, TP=1`,x:62,y:82,kind:`service`},{id:`users`,label:`Traffic`,sub:`5% canary`,x:90,y:50,kind:`user`}],steps:[{from:`hub`,to:`job`,label:`load BF16 layers one by one`,detail:`The quantizer streams layers through GPU memory, so a single GPU can quantize a model that would not fit whole.`},{from:`calib`,to:`job`,label:`activations from in-domain text`,detail:`Calibration prompts are sampled from real traffic with PII scrubbed. Generic web text can under-represent your domain, such as code or another language.`},{from:`job`,to:`hub`,label:`write W4A16 g128 checkpoint`,detail:`Output: packed INT4 weights, FP16 scales and zero points, plus a quantization config that engines read to pick kernels. lm_head and embeddings often stay in BF16.`},{from:`hub`,to:`eval`,label:`baseline vs quantized`,tone:`warn`,detail:`Run the same evals on both. Look at per-task deltas, flip rate and KL divergence of next-token distributions, not just one average.`},{from:`eval`,to:`vllm`,label:`gate passes: deploy canary`,tone:`ok`,detail:`The quantized model now fits on one GPU instead of two, freeing the second for another replica.`},{from:`users`,to:`vllm`,label:`real prompts`,detail:`Online metrics: thumbs down rate, tool-call parse failures, answer length drift and latency.`},{from:`vllm`,to:`users`,label:`faster TPOT, same quality`,tone:`ok`,detail:`If online metrics hold for a few days, promote. If a segment regresses, route that segment back to the BF16 or FP8 model.`}]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Ecosystem`}),t.jsx(n.th,{children:`Format`}),t.jsx(n.th,{children:`Typical bits`}),t.jsx(n.th,{children:`Runs on`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`llama.cpp, Ollama, LM Studio`}),t.jsx(n.td,{children:`GGUF single file`}),t.jsx(n.td,{children:`2 to 8 (Q4_K_M, Q5_K_M, Q8_0, IQ types)`}),t.jsx(n.td,{children:`CPU, Apple Silicon, consumer GPUs`}),t.jsx(n.td,{children:`Metadata and tokenizer in one file. Layers can be split between CPU and GPU`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`vLLM, SGLang`}),t.jsx(n.td,{children:`AWQ, GPTQ, compressed-tensors, FP8 checkpoints`}),t.jsx(n.td,{children:`4, 8`}),t.jsx(n.td,{children:`NVIDIA and AMD datacenter GPUs`}),t.jsx(n.td,{children:`Config auto-detected. Optimised INT4 kernels such as Marlin`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TensorRT-LLM`}),t.jsx(n.td,{children:`Engine built with ModelOpt`}),t.jsx(n.td,{children:`FP8, INT4 AWQ, FP4`}),t.jsx(n.td,{children:`NVIDIA`}),t.jsx(n.td,{children:`Compiled per GPU type, fastest kernels`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hugging Face Transformers`}),t.jsx(n.td,{children:`bitsandbytes on the fly`}),t.jsx(n.td,{children:`8, 4 (NF4)`}),t.jsx(n.td,{children:`NVIDIA, more over time`}),t.jsx(n.td,{children:`Easiest to try and to fine-tune with QLoRA. Slower for serving`})]})]})]}),`
`,t.jsx(n.h3,{id:`gguf-with-llamacpp`,children:`GGUF with llama.cpp`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# Convert a Hugging Face checkpoint to GGUF, then quantize
python convert_hf_to_gguf.py ./my-model --outfile my-model-f16.gguf --outtype f16

./llama-imatrix -m my-model-f16.gguf -f calibration.txt -o imatrix.dat
./llama-quantize --imatrix imatrix.dat my-model-f16.gguf my-model-Q4_K_M.gguf Q4_K_M

# Serve with an OpenAI-compatible API, offloading all layers to GPU
./llama-server -m my-model-Q4_K_M.gguf -c 8192 -ngl 99 --port 8080

# Compare against the original
./llama-perplexity -m my-model-Q4_K_M.gguf -f wiki.test.raw
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`K-quants`}),` (Q4_K_M and friends) use super-blocks with sub-block scales, and mix precision: the `,t.jsx(n.code,{children:`_M`}),` variants keep some sensitive tensors at higher bits. Effective size lands around 4.5 to 5 bits per weight.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Q8_0`}),` is close to lossless and a good reference. `,t.jsx(n.strong,{children:`Q4_K_M`}),` is a popular default. Below about 3 bits quality drops quickly.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`awq-gptq-and-fp8-in-vllm`,children:`AWQ, GPTQ and FP8 in vLLM`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# Pre-quantized checkpoints are detected from their config
vllm serve some-org/model-70b-instruct-awq --tensor-parallel-size 1 --max-model-len 16384

# FP8 can be applied at load time from a BF16 checkpoint (dynamic scales)
vllm serve some-org/model-70b-instruct --quantization fp8 --kv-cache-dtype fp8 --tensor-parallel-size 2
`})}),`
`,t.jsx(n.p,{children:`Producing your own checkpoint, for example with the llm-compressor library from the vLLM project (API shape shown, check current docs):`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from llmcompressor import oneshot
from llmcompressor.modifiers.quantization import GPTQModifier

recipe = GPTQModifier(targets="Linear", scheme="W4A16", ignore=["lm_head"])

oneshot(
    model="some-org/model-70b-instruct",
    dataset="my_calibration_set",
    recipe=recipe,
    max_seq_length=2048,
    num_calibration_samples=512,
    output_dir="model-70b-instruct-w4a16",
)
`})}),`
`,t.jsx(n.h3,{id:`bitsandbytes-for-experiments-and-qlora`,children:`bitsandbytes for experiments and QLoRA`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import torch
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

bnb = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_use_double_quant=True,       # quantize the scales too
    bnb_4bit_compute_dtype=torch.bfloat16,
)
model = AutoModelForCausalLM.from_pretrained("some-org/model-8b", quantization_config=bnb, device_map="auto")
`})}),`
`,t.jsx(n.p,{children:`Quantization happens at load time with no calibration. Great for notebooks and fine-tuning on one GPU. For high-throughput serving, prefer AWQ, GPTQ or FP8 checkpoints with dedicated kernels.`}),`
`,t.jsx(n.h2,{id:`memory-and-throughput-maths-for-a-70b-model`,children:`Memory and throughput maths for a 70B model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import math

GB = 1e9
params = 70e9
hbm_bw = 3.35e12            # H100 SXM, bytes per second
hbm = 80 * GB

formats = {"bf16": 16, "fp8": 8, "int4_g128": 4.25}

for name, bits in formats.items():
    weight_bytes = params * bits / 8
    gpus = math.ceil(weight_bytes / (hbm * 0.9))        # weights alone at 90% fill
    # Batch-1 decode ceiling: every token reads all weights once, spread over TP GPUs
    tok_s = hbm_bw * gpus / weight_bytes
    print(f"{name:10s} {weight_bytes/GB:6.1f} GB  min GPUs {gpus}  batch-1 ceiling ~{tok_s:.0f} tok/s")

# bf16        140.0 GB  min GPUs 2  batch-1 ceiling ~48 tok/s
# fp8          70.0 GB  min GPUs 1  batch-1 ceiling ~48 tok/s  (but almost no room for KV)
# int4_g128    37.2 GB  min GPUs 1  batch-1 ceiling ~90 tok/s
`})}),`
`,t.jsx(n.p,{children:`Reading the results:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BF16 on 2 GPUs and INT4 on 1 GPU have similar total cost per stream`}),`, but INT4 gives roughly double the per-GPU throughput and frees a GPU. Real kernels reach perhaps 60 to 80 percent of the ceiling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FP8 on 1 GPU is a trap`}),`: 70 GB of weights leave about 2 GB for KV cache, enough for only a few thousand tokens. In practice FP8 70B runs on 2 GPUs with lots of KV room, or on a GPU with more memory such as an H200 with 141 GB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrency depends on leftover memory.`}),` On 2 x 80 GB at 90 percent fill, BF16 leaves about 4 GB for KV, FP8 about 74 GB, INT4 about 107 GB. With FP8 KV at about 160 KB per token, INT4 weights give room for roughly 650K tokens of context in flight.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefill does not get faster with W4A16.`}),` If your workload is long prompts and short answers (RAG, classification), FP8 W8A8 may beat INT4.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`measuring-accuracy-loss`,children:`Measuring accuracy loss`}),`
`,t.jsx(n.p,{children:`Averages lie. A quantized model can match the baseline on a benchmark average while failing on a slice your product depends on.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Evaluation gate for a quantized checkpoint
flowchart TB
  Q["Quantized candidate"] --> P["Perplexity and KL vs baseline"]
  P -->|"KL small"| T["Task evals per slice"]
  P -->|"KL large"| R["Reject: try finer groups or FP8"]
  T --> F["Flip analysis: right to wrong"]
  F --> L["Long-context and tool-call checks"]
  L -->|"all within budget"| C["Canary on live traffic"]
  L -->|"slice regresses"| R
  C --> S["Promote"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Perplexity`}),` on held-out text is a cheap first filter. Small changes are expected, a large jump means something broke.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KL divergence`}),` between baseline and quantized next-token distributions is more sensitive, since it compares the whole distribution rather than one number.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task evals per slice`}),`: maths, code, each language you serve, tool calling, refusal behaviour, and your own golden set. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flip rate`}),`: the fraction of individual answers that change correctness. Two models with the same accuracy can disagree on many questions, and users notice. `,t.jsx(n.strong,{children:`Greedy agreement`}),` at temperature 0 on real prompts is a cheap companion signal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Set a budget up front`}),`, for example "no slice drops more than 1 point and flip rate under 3 percent", so the decision is not argued after the fact.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`when-quantization-hurts`,children:`When quantization hurts`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small models.`}),` A 1B to 3B model has less redundancy, so each lost bit costs relatively more. A larger model at 4 bits often beats a smaller model at 16 bits for the same memory, but the reverse holds at extreme low bits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long context.`}),` KV quantization errors add up over tens of thousands of attended tokens, and retrieval of a single fact from deep context degrades first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-step reasoning and maths.`}),` Tiny probability shifts compound over hundreds of reasoning tokens. A wrong early step derails the chain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code and structured output.`}),` One wrong token breaks a program or a JSON object. Watch parse and test-pass rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low-resource languages.`}),` Calibration data is usually English-heavy, so other languages are under-represented when choosing scales.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Heavily trained models.`}),` Some research suggests models trained on very many tokens per parameter pack information more densely and lose more under aggressive quantization. Re-quantizing an already quantized model also stacks errors.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`llama.cpp and GGUF`}),` made running open models on laptops mainstream. Ollama and LM Studio build on it and distribute 4-bit GGUF files by default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`QLoRA`}),` showed that fine-tuning a large model on a single GPU is possible by keeping the frozen base in NF4 with double quantization, and bitsandbytes ships those formats in Hugging Face Transformers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FP8 inference`}),` is a standard option in vLLM, SGLang and TensorRT-LLM on Hopper-class GPUs, and several open model families publish official FP8 checkpoints.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DeepSeek`}),` publicly described training large models with FP8 mixed precision using fine-grained block scaling, showing low precision moving into training, not just inference.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Two to four times less weight memory, so fewer GPUs per replica`,`Faster memory-bound decode, often close to proportional to bytes saved`,`More room for KV cache, so more concurrent users and longer contexts`,`FP8 W8A8 also speeds up compute-bound prefill on modern GPUs`,`Makes local, edge and on-device inference possible`],cons:[`Quality loss that is uneven across tasks and often hidden by averages`,`Kernel and hardware support varies by format, GPU generation and engine version`,`Calibration data choice can bias results toward its domain or language`,`W4A16 gives little or no prefill speed-up and can be slower at large batch`,`More artefacts to version, evaluate and keep in sync with the base model`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use FP8 by default`}),` on GPUs that support it, for weights, activations and usually KV cache. The quality cost is typically within noise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use INT4 weight-only (AWQ or GPTQ)`}),` when memory is the constraint: fitting a model on fewer GPUs, latency-sensitive single-stream decode, or consumer hardware.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use GGUF`}),` for local, CPU and Apple Silicon deployments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use QAT checkpoints`}),` when the publisher offers them and you need 4 bits or lower.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid aggressive quantization`}),` for small models, long-context retrieval, hard reasoning tasks, or when a hosted model is cheaper anyway. Consider a smaller dense model or `,t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`distillation`}),` instead of 2-bit.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Quantize from the `,t.jsx(n.strong,{children:`original BF16`}),` checkpoint with `,t.jsx(n.strong,{children:`in-domain calibration data`}),`: your prompts, languages and output formats.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.code,{children:`lm_head`}),`, embeddings and sometimes the first and last layers at higher precision. They are small and sensitive.`]}),`
`,t.jsxs(n.li,{children:[`Start with `,t.jsx(n.strong,{children:`FP8, then INT4 g128`}),`, and only go further if evals allow.`]}),`
`,t.jsxs(n.li,{children:[`Pin the `,t.jsx(n.strong,{children:`engine version and kernel`}),` together with the checkpoint. Kernel changes can shift numerics.`]}),`
`,t.jsxs(n.li,{children:[`Report `,t.jsx(n.strong,{children:`per-slice deltas and flip rate`}),`, and re-run long-context and tool-calling evals whenever KV cache precision changes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Judging by perplexity alone`}),`: perplexity barely moves while maths accuracy drops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring scale overhead`}),` in memory plans: INT4 g128 with zero points is over 4.25 bits, and unquantized layers add more.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FP8 on one GPU with no KV room`}),`, then blaming the engine for low concurrency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expecting INT4 to speed up a prefill-heavy workload`}),`, or using a format the GPU lacks native kernels for, so slow fallback paths erase the gain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Using a quantized model as a teacher or judge`}),` in evals without checking it against the full-precision one.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FP4 in hardware`}),`: newer NVIDIA GPUs add FP4 tensor cores with block-scaled formats such as NVFP4 and the OCP MXFP4 standard, making 4-bit weights and activations practical rather than weight-only.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Official low-bit releases`}),`: more model publishers ship FP8, and sometimes QAT-trained 4-bit, checkpoints at launch instead of leaving quantization to the community.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rotation methods`}),` that spread outliers with orthogonal transforms are moving from papers into tooling, enabling W4A4 and 4-bit KV cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low-precision training`}),`: FP8 mixed-precision training at scale is now publicly documented, which tends to make the resulting models friendlier to low-precision inference.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Quantization`,tagline:`Same model, fewer bits`,points:[`Keeps architecture and parameter count`,`Minutes to hours, no training needed for PTQ`,`Loss grows sharply below 4 bits`,`Speeds memory-bound decode`]},{title:`Distillation`,tagline:`Smaller model, trained to imitate`,points:[`Fewer parameters, so less compute too`,`Needs a training run and data`,`Can specialise for one task`,`Speeds both prefill and decode`]},{title:`Pruning and sparsity`,tagline:`Remove weights`,points:[`Zeros out weights or whole structures`,`Needs hardware support for sparse speed-ups`,`Often combined with quantization`,`Harder to keep quality at high sparsity`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Quantization is like `,t.jsx(n.strong,{children:`recording prices in a ledger with fewer digits`}),`. Rounding to the nearest cent is invisible (FP8, INT8). Rounding to the nearest ten dollars works for most items but wipes out the small ones (INT4 per-tensor). The fix is to group items by price range and write a separate unit at the top of each page (per-group scales). AWQ is noticing which items the accountant actually looks at and writing those more carefully. SmoothQuant is converting a few wildly expensive items into a different currency so the whole page fits the same format.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why does INT4 weight-only quantization speed up decode but not prefill?`,children:t.jsx(n.p,{children:`Decode at modest batch size is memory-bandwidth-bound: every step streams all weights from HBM to produce one token per sequence. INT4 cuts those bytes by about 4x, so the step finishes sooner. Prefill is compute-bound: thousands of tokens reuse each loaded weight, so the bottleneck is the matrix multiply. In W4A16 the multiply still happens in BF16 after dequantizing the weights, so the arithmetic is unchanged and the dequantization adds overhead. To speed up prefill you need lower-precision arithmetic, such as FP8 W8A8 on tensor cores.`})}),`
`,t.jsx(c,{q:`Why do we use per-group scales for 4-bit weights, and what does it cost?`,children:t.jsx(n.p,{children:`With one scale per tensor or channel, the largest value sets the step size, so small weights round to zero or collapse together. At only 16 levels that destroys information. Giving every block of, for example, 128 weights its own scale keeps outliers from affecting other groups. The cost is storage and compute: a 16-bit scale per 128 weights adds 0.125 bits per weight, more with zero points, and the kernel must apply the right scale per group. Smaller groups improve accuracy but raise overhead.`})}),`
`,t.jsx(c,{q:`Explain how GPTQ and AWQ differ.`,children:t.jsx(n.p,{children:`Both are post-training 4-bit weight methods using calibration data. GPTQ quantizes one layer at a time, column by column, and after rounding each column it updates the remaining unquantized weights to compensate the error, using a Hessian approximation built from calibration inputs. AWQ does not reconstruct weights. It finds the small set of input channels with large activations, scales those weight channels up and the activations down by the same factor so the function is unchanged, then quantizes. That makes salient weights use more of the integer grid. AWQ is simpler and often more robust to calibration choice. GPTQ can be slightly more accurate. Both are widely supported.`})}),`
`,t.jsx(c,{q:`Why are activations harder to quantize than weights, and how does SmoothQuant help?`,children:t.jsx(n.p,{children:`Weights are fixed and fairly smooth. Activations change per input, and large transformers develop a few hidden dimensions with values much larger than the rest. A shared INT8 scale must cover those outliers, so most values lose precision. SmoothQuant computes a per-channel factor from activation and weight ranges, divides activations by it and multiplies the corresponding weights by it. The product is unchanged, activation outliers shrink, and the weights absorb a bit of extra range they tolerate well. The factors fold into the preceding normalisation, so there is no runtime cost, and both sides then quantize to INT8.`})}),`
`,t.jsx(c,{q:`A 70B model needs to serve 32K-token contexts. How do you decide between FP8 and INT4?`,children:t.jsx(n.p,{children:`Compute the memory budget. BF16 weights are about 140 GB, FP8 about 70 GB, INT4 with group scales about 37 GB. On two 80 GB GPUs, FP8 leaves around 74 GB for KV and INT4 around 107 GB, and FP8 KV cache halves per-token KV again. Then look at the workload: long prompts mean prefill dominates, and FP8 W8A8 speeds prefill while INT4 does not. Then look at quality: FP8 is usually near lossless, INT4 needs evals on long-context retrieval and reasoning. A common answer is FP8 weights plus FP8 KV on two GPUs for quality and prefill speed, with INT4 only if you must fit on one GPU or maximise concurrency, after evals pass.`})}),`
`,t.jsx(c,{q:`How would you prove a quantized model is good enough to ship?`,children:t.jsx(n.p,{children:`Define a quality budget first. Compute perplexity and KL divergence against the BF16 baseline as a quick sanity check. Run task evals broken down by slice: maths, code, each language, tool calling, long context and the product golden set. Measure flip rate, the share of individual answers that change correctness, and greedy agreement on real prompts. Check structured output parse rates. Then canary on a small share of real traffic with online metrics such as user feedback and tool-call failures, and keep the full-precision model available for rollback or for slices that regress.`})}),`
`,t.jsx(c,{q:`What is the difference between QAT and QLoRA?`,children:t.jsx(n.p,{children:`QAT inserts fake quantization in the forward pass during training and uses the straight-through estimator for gradients, so the model's own weights adapt to sit well on the integer grid. The output is a model that quantizes with less loss. QLoRA is a memory-saving fine-tuning method: the base model is frozen in NF4 and only small BF16 LoRA adapters are trained. The base weights never adapt to quantization, the adapters only learn the task. QLoRA makes training cheap; QAT makes the quantized model better.`})}),`
`,t.jsx(c,{q:`What changes when you quantize the KV cache instead of the weights?`,children:t.jsx(n.p,{children:`The KV cache is created at runtime from activations, so its scales must be computed on the fly or calibrated. It grows with context length and concurrency, so quantizing it increases how many tokens fit rather than shrinking a fixed cost. Errors are attended to by every later token, so they compound over long contexts. Keys have outlier channels while values do not, which is why research schemes quantize keys per channel and values per token. Attention kernels must support the format. FP8 KV is a common safe step, lower bit widths need long-context evals.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Quantization is a trade of `,t.jsx(n.strong,{children:`bits for bandwidth and memory`}),`, with quality as the price. Know the formats (BF16 range vs FP16 precision, FP8 E4M3 vs E5M2, INT4 and NF4), the scale maths, and why `,t.jsx(n.strong,{children:`granularity and outliers`}),` decide accuracy. Weight-only INT4 helps memory-bound decode, FP8 W8A8 also helps prefill, KV quantization buys context. Pick GPTQ or AWQ for 4-bit weights and SmoothQuant or FP8 for activations, and never ship without `,t.jsx(n.strong,{children:`per-slice evals, flip rate and a canary`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};