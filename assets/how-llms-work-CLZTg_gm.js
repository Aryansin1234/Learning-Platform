import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`How LLMs Work`,summary:`From a single neuron to a reasoning model: next-token prediction, transformers, self-attention, training stages, scaling laws, hallucinations and mixture of experts, explained for software engineers.`,level:`Core`,tags:[`LLM`,`transformer`,`self-attention`,`next-token prediction`,`pretraining`,`RLHF`,`DPO`,`scaling laws`,`reasoning models`,`mixture of experts`],order:1};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A large language model (LLM) is a very large neural network trained to do one thing: `,t.jsx(n.strong,{children:`predict the next token`}),` of text. It is built from stacked `,t.jsx(n.strong,{children:`transformer`}),` blocks whose core operation, `,t.jsx(n.strong,{children:`self-attention`}),`, lets every token look at every earlier token and pull in the information it needs. Trained on trillions of tokens (`,t.jsx(n.strong,{children:`pretraining`}),`) and then shaped into a helpful assistant (`,t.jsx(n.strong,{children:`post-training`}),`: SFT, RLHF, DPO), that single skill turns into writing, coding, translation and reasoning. Everything an LLM says is generated one token at a time, which explains its strengths, its cost model and why it sometimes `,t.jsx(n.strong,{children:`hallucinates`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`large language model`}),` is a neural network with billions of learned numbers (`,t.jsx(n.strong,{children:`parameters`}),` or `,t.jsx(n.strong,{children:`weights`}),`) that maps a sequence of tokens to a probability distribution over the next token. Generating text means running that prediction in a loop: pick a token, append it, predict again.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token`}),`: a chunk of text, often a word or part of a word. See `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`Tokens, Context Windows & Sampling`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parameters`}),`: the weights of the network. "A 7B model" has about 7 billion of them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transformer`}),`: the neural network architecture almost every modern LLM uses, introduced in the 2017 paper "Attention Is All You Need".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Base model`}),`: the network after pretraining. It continues text but does not follow instructions well.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chat or instruct model`}),`: a base model after post-training, tuned to follow instructions, hold a conversation and refuse harmful requests.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`As a software engineer you will treat LLMs as a component: an API you call, or a model you host. Knowing what happens inside changes your design decisions.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and latency scale with tokens`}),`, because the model does a full forward pass for every output token. Long answers are slow; long prompts cost compute up front.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The model has no database of facts.`}),` Knowledge is smeared across weights, so it can be confidently wrong. You add grounding with `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),` and verify with `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context is the only memory.`}),` The model is stateless between calls; your application must send history, documents and tool results every time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Behaviour comes from training data and post-training`}),`, which is why prompting, fine-tuning and preference tuning are levers you can pull.`]}),`
`,t.jsx(n.li,{children:`Interviewers at AI-heavy companies commonly expect you to explain attention, the KV cache, why output tokens dominate latency, and where hallucinations come from.`}),`
`]}),`
`,t.jsx(o,{items:[{value:`1 token`,label:`Produced per forward pass in standard decoding`},{value:`~6 x N x D`,label:`Approximate training FLOPs for N parameters and D tokens`},{value:`~20 : 1`,label:`Compute-optimal tokens per parameter from the Chinchilla paper`},{value:`O(n²)`,label:`Attention compute grows with the square of sequence length`},{value:`2 bytes`,label:`Per parameter in fp16 or bf16, so 7B params is about 14 GB of weights`},{value:`Trillions`,label:`Tokens of text used to pretrain current frontier-class models`}]}),`
`,t.jsx(n.h2,{id:`neural-networks-in-one-page`,children:`Neural networks in one page`}),`
`,t.jsx(n.p,{children:`You do not need calculus to follow the rest of this topic, but you do need this mental model.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A neuron`}),` takes numbers in, multiplies each by a weight, adds them up with a bias, and passes the result through a simple non-linear function (an `,t.jsx(n.strong,{children:`activation`}),`, such as ReLU, which turns negatives into zero, or GELU, a smooth version of it).`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A layer`}),` is many neurons side by side. Mathematically a layer is a `,t.jsx(n.strong,{children:`matrix multiplication`}),` followed by the activation: `,t.jsx(n.code,{children:`y = activation(W · x + b)`}),`. This is why GPUs, which are built for matrix multiplication, run neural networks so well.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A network`}),` stacks layers. Each layer transforms its input into a slightly more useful representation. Early layers in a language model capture spelling and syntax; later layers capture meaning and task structure.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Training`}),` finds good weights:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Run an input forward through the network to get a prediction.`}),`
`,t.jsxs(n.li,{children:[`Measure how wrong it is with a `,t.jsx(n.strong,{children:`loss function`}),`. For language models this is `,t.jsx(n.strong,{children:`cross-entropy`}),`: the negative log of the probability the model gave to the correct next token. If the model gave the right token probability 0.9, loss is small; if 0.01, loss is large.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backpropagation`}),` computes, for every weight, which direction to nudge it to reduce the loss (the `,t.jsx(n.strong,{children:`gradient`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gradient descent`}),` nudges every weight a tiny step in that direction. Optimisers such as Adam or AdamW adapt the step size per weight.`]}),`
`,t.jsx(n.li,{children:`Repeat over billions of examples.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import numpy as np

# One neuron learning y = 2x + 1 with gradient descent.
w, b, lr = 0.0, 0.0, 0.05
xs = np.array([0.0, 1.0, 2.0, 3.0])
ys = 2 * xs + 1

for step in range(500):
    pred = w * xs + b                 # forward pass
    loss = ((pred - ys) ** 2).mean()  # how wrong are we
    dw = (2 * (pred - ys) * xs).mean()  # gradient of loss w.r.t. w
    db = (2 * (pred - ys)).mean()       # gradient of loss w.r.t. b
    w -= lr * dw                      # step downhill
    b -= lr * db

print(round(w, 2), round(b, 2))  # close to 2.0 and 1.0
`})}),`
`,t.jsx(n.p,{children:`An LLM is this exact recipe with billions of weights instead of two, cross-entropy instead of squared error, and text instead of numbers. Nobody writes rules; the behaviour emerges from minimising prediction error over a huge corpus.`}),`
`,t.jsx(n.h2,{id:`next-token-prediction`,children:`Next-token prediction`}),`
`,t.jsx(n.p,{children:`The model's whole interface is: given tokens so far, output a probability for every token in its vocabulary (typically tens of thousands to a few hundred thousand entries). Generation is a loop around it.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Autoregressive generation: predict, sample, append, repeat
flowchart LR
  P["Prompt tokens"] --> M["Transformer forward pass"]
  M --> L["Logits over vocabulary"]
  L --> S["Softmax + sampling"]
  S --> T["Next token"]
  T --> C{"Stop token or max length?"}
  C -->|no| A["Append to sequence"]
  A --> M
  C -->|yes| O["Return text"]
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def generate(model, tokenizer, prompt, max_new_tokens=100):
    ids = tokenizer.encode(prompt)
    for _ in range(max_new_tokens):
        logits = model(ids)[-1]          # scores for the next position only
        next_id = sample(logits)         # greedy, temperature, top-p ...
        if next_id == tokenizer.eos_id:
            break
        ids.append(next_id)
    return tokenizer.decode(ids)
`})}),`
`,t.jsx(n.p,{children:`Why such a simple objective produces capable models: to predict the next word of a physics textbook, a legal contract or a Python file well, the network has to internally model grammar, facts, arithmetic, code semantics and the intent of the writer. Prediction is compression, and good compression requires understanding structure.`}),`
`,t.jsx(n.p,{children:`Two consequences engineers should remember:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Output is sequential.`}),` 500 output tokens means 500 forward passes. Input tokens, in contrast, are processed in parallel in one pass (the `,t.jsx(n.strong,{children:`prefill`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The model only sees tokens.`}),` It does not see characters, so counting letters or reversing strings is surprisingly hard for it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-transformer-architecture`,children:`The transformer architecture`}),`
`,t.jsx(n.p,{children:`A decoder-only transformer, the design behind GPT-style chat models, has three parts.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Decoder-only transformer: embed, N repeated blocks, then project to vocabulary
flowchart TB
  IN["Token IDs"] --> EMB["Token embedding lookup"]
  EMB --> POS["Add position information"]
  subgraph BLOCK ["Transformer block x N layers"]
    N1["LayerNorm"] --> ATT["Masked multi-head self-attention"]
    ATT --> R1["Residual add"]
    R1 --> N2["LayerNorm"]
    N2 --> MLP["Feed-forward MLP"]
    MLP --> R2["Residual add"]
  end
  POS --> N1
  R2 --> FN["Final LayerNorm"]
  FN --> UN["Unembedding to vocab logits"]
  UN --> SM["Softmax: next-token probabilities"]
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding`}),`: each token ID is looked up in a table and becomes a vector of, say, 4,096 numbers. This vector is the token's working representation, often called the `,t.jsx(n.strong,{children:`residual stream`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`N transformer blocks`}),` (dozens of layers in large models). Each block has:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-attention`}),`: tokens exchange information with earlier tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feed-forward network (MLP)`}),`: each token's vector is processed independently by a two-layer network. Much of the model's factual knowledge is thought to live in these weights, and they hold the majority of parameters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Residual connections`}),`: each sub-layer adds its output to its input instead of replacing it, which keeps training stable in deep stacks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Normalisation`}),` (LayerNorm or RMSNorm) keeps the numbers in a healthy range.`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unembedding`}),`: the final vector of the last position is multiplied by a matrix to give one score (`,t.jsx(n.strong,{children:`logit`}),`) per vocabulary token. Softmax turns logits into probabilities.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A useful summary: `,t.jsx(n.strong,{children:`attention moves information between tokens, the MLP processes information within a token.`})]}),`
`,t.jsx(n.h2,{id:`self-attention-with-a-tiny-worked-example`,children:`Self-attention, with a tiny worked example`}),`
`,t.jsxs(n.p,{children:[`Consider "The animal didn't cross the street because `,t.jsx(n.strong,{children:`it`}),` was tired." To understand "it", the model must pull information from "animal". Attention is the mechanism for that.`]}),`
`,t.jsx(n.p,{children:`For every token, the model computes three vectors by multiplying the token's vector by three learned matrices:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query (Q)`}),`: what am I looking for?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key (K)`}),`: what do I contain, as an advertisement to others?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Value (V)`}),`: what information do I hand over if someone attends to me?`]}),`
`]}),`
`,t.jsx(n.p,{children:`Each token's query is compared with every earlier token's key using a dot product. High dot product means "relevant". Scores are scaled by the square root of the key dimension, turned into weights with softmax, and used to take a weighted average of the values.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Attention(Q, K, V) = softmax( Q · Kᵀ / sqrt(d_k) ) · V
`})}),`
`,t.jsx(n.h3,{id:`worked-example`,children:`Worked example`}),`
`,t.jsx(n.p,{children:`Three tokens: "the", "cat", "sat". We compute the new representation of "sat". Use 2-dimensional vectors so you can check the arithmetic by hand (real models use 64 to 128 dimensions per head).`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Token`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Value`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`the`}),t.jsx(n.td,{children:`[0, 1]`}),t.jsx(n.td,{children:`[1, 0]`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`cat`}),t.jsx(n.td,{children:`[2, 0]`}),t.jsx(n.td,{children:`[0, 1]`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`sat`}),t.jsx(n.td,{children:`[1, 1]`}),t.jsx(n.td,{children:`[1, 1]`})]})]})]}),`
`,t.jsx(n.p,{children:`Query of "sat" = [1, 0].`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dot products`}),` of the query with each key: the = 1·0 + 0·1 = 0, cat = 1·2 + 0·0 = 2, sat = 1·1 + 0·1 = 1.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),` by sqrt(2) ≈ 1.414: scores become 0, 1.414, 0.707.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Softmax`}),`: e^0 = 1.000, e^1.414 ≈ 4.113, e^0.707 ≈ 2.028. Sum ≈ 7.141. Weights ≈ `,t.jsx(n.strong,{children:`0.140, 0.576, 0.284`}),`. They add up to 1.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Weighted sum of values`}),`: 0.140·[1, 0] + 0.576·[0, 1] + 0.284·[1, 1] = `,t.jsx(n.strong,{children:`[0.424, 0.860]`}),`.`]}),`
`]}),`
`,t.jsx(n.p,{children:`"sat" attends mostly to "cat" (57.6 percent), so its new vector is mostly made of what "cat" offered. In a trained model, a head like this might learn "a verb looks for its subject".`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import numpy as np

q = np.array([1.0, 0.0])                     # query for "sat"
K = np.array([[0, 1], [2, 0], [1, 1]], float)  # keys: the, cat, sat
V = np.array([[1, 0], [0, 1], [1, 1]], float)  # values

scores = K @ q / np.sqrt(K.shape[1])
weights = np.exp(scores) / np.exp(scores).sum()
print(weights.round(3))         # [0.14  0.576 0.284]
print((weights @ V).round(3))   # [0.424 0.86 ]
`})}),`
`,t.jsx(n.h3,{id:`what-makes-it-work-at-scale`,children:`What makes it work at scale`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Causal mask`}),`: in a decoder, a token may only attend to itself and earlier tokens. Future positions get a score of negative infinity before softmax, so their weight is zero. This is what lets the model be trained on "predict every next token" in one parallel pass.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-head attention`}),`: the model runs many attention heads in parallel (for example 32), each with its own Q, K, V matrices, so different heads can track different relations: syntax, coreference, the previous token, matching brackets in code. Their outputs are concatenated and projected back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grouped-query and multi-query attention (GQA, MQA)`}),`: several query heads share one set of keys and values. This shrinks the memory needed for cached keys and values, which matters a lot for serving.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost`}),`: every token compares itself with every earlier token, so attention compute grows as O(n²) in sequence length. That is a main reason long contexts are expensive. Optimised kernels such as `,t.jsx(n.strong,{children:`FlashAttention`}),` compute exactly the same result while reading and writing GPU memory far less.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KV cache`}),`: during generation, keys and values of earlier tokens never change, so servers cache them and only compute Q, K, V for the new token. Covered in `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`generating-one-token-through-the-stack`,children:`Generating one token through the stack`}),`
`,t.jsx(l,{title:`One decoding step inside a decoder-only LLM`,height:320,nodes:[{id:`client`,label:`Your app`,sub:`prompt text`,x:10,y:20,kind:`client`},{id:`tok`,label:`Tokenizer`,sub:`text to IDs`,x:36,y:20,kind:`worker`},{id:`emb`,label:`Embedding`,sub:`ID to vector`,x:64,y:20,kind:`service`},{id:`attn`,label:`Attention`,sub:`x N layers`,x:64,y:78,kind:`service`},{id:`kv`,label:`KV cache`,sub:`GPU memory`,x:90,y:50,kind:`cache`},{id:`mlp`,label:`MLP`,sub:`x N layers`,x:36,y:78,kind:`service`},{id:`head`,label:`LM head`,sub:`logits + sample`,x:10,y:78,kind:`worker`}],steps:[{from:`client`,to:`tok`,label:`The cat sat on the`,detail:`The application sends plain text. The model never sees characters, only token IDs.`},{from:`tok`,to:`emb`,label:`[464, 3797, 3332, 319, 262]`,detail:`The tokenizer splits text into known subword pieces and maps each to an integer ID. The IDs shown are illustrative.`},{from:`emb`,to:`attn`,label:`5 vectors of d_model floats`,detail:`Each ID is looked up in the embedding table, giving one vector per token. Position information is added or applied inside attention.`},{from:`attn`,to:`kv`,label:`store K, V for each position`,tone:`ok`,detail:`In every layer, keys and values for the prompt tokens are computed once in parallel (prefill) and stored, so later steps can reuse them.`},{from:`kv`,to:`attn`,label:`read all earlier K, V`,detail:`The newest position computes its query and attends over every cached key. The causal mask prevents attention to future positions.`},{from:`attn`,to:`mlp`,label:`context-mixed vector`,detail:`Attention output is added to the residual stream. The MLP then transforms each position independently. This repeats for every layer.`},{from:`mlp`,to:`head`,label:`final hidden state`,detail:`After the last layer, only the last position matters for predicting the next token. It is normalised and projected to vocabulary size.`},{from:`head`,to:`head`,label:`softmax, sample: mat`,tone:`ok`,detail:`Logits become probabilities. The sampler picks a token according to temperature and top-p. Here it picks the token for mat.`},{from:`head`,to:`client`,label:`stream token, loop again`,detail:`The token is streamed back and appended. The next step only processes this single new token, thanks to the KV cache.`}]}),`
`,t.jsx(n.h2,{id:`positional-encoding`,children:`Positional encoding`}),`
`,t.jsx(n.p,{children:`Attention by itself is order-blind: "dog bites man" and "man bites dog" contain the same tokens, so without extra information they would produce the same set of dot products. Models inject position in one of several ways.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Method`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Used by (examples)`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sinusoidal`}),t.jsx(n.td,{children:`Add fixed sine and cosine waves of different frequencies to each embedding`}),t.jsx(n.td,{children:`Original 2017 transformer`}),t.jsx(n.td,{children:`No learned parameters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Learned absolute`}),t.jsx(n.td,{children:`Learn one vector per position index and add it`}),t.jsx(n.td,{children:`GPT-2, BERT`}),t.jsx(n.td,{children:`Hard limit at the trained maximum length`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RoPE (rotary)`}),t.jsx(n.td,{children:`Rotate Q and K vectors by an angle that depends on position, so their dot product depends on relative distance`}),t.jsx(n.td,{children:`LLaMA family, many open models`}),t.jsx(n.td,{children:`Dominant choice today; supports context extension tricks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ALiBi`}),t.jsx(n.td,{children:`Subtract a penalty from attention scores proportional to distance`}),t.jsx(n.td,{children:`BLOOM, some MPT models`}),t.jsx(n.td,{children:`Extrapolates to longer inputs reasonably`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Context extension`}),`: models are often pretrained on shorter sequences and then extended. With RoPE, techniques such as position interpolation and YaRN rescale the rotation frequencies, followed by a short phase of training on long documents. This is how many models reach context windows of 128K tokens or more without pretraining at that length from the start.`]}),`
`,t.jsx(n.h2,{id:`from-base-model-to-assistant-the-training-pipeline`,children:`From base model to assistant: the training pipeline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Training stages from raw text to a deployed assistant
stateDiagram-v2
  [*] --> Pretraining
  Pretraining --> BaseModel: trillions of tokens
  BaseModel --> SFT: instruction and chat examples
  SFT --> PreferenceTuning: human or AI preference pairs
  PreferenceTuning --> ReasoningRL: verifiable tasks
  ReasoningRL --> SafetyEvals
  PreferenceTuning --> SafetyEvals
  SafetyEvals --> Deployed: passes release gates
  SafetyEvals --> SFT: regressions found
  Deployed --> [*]
`})}),`
`,t.jsx(n.h3,{id:`pretraining`,children:`Pretraining`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data`}),`: web crawls, books, code, papers, filtered for quality and deduplicated. Data quality and mixture are among the most guarded secrets of labs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Objective`}),`: next-token prediction on every position. This is `,t.jsx(n.strong,{children:`self-supervised`}),`: the labels are just the text itself, so no human labelling is needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: thousands of GPUs or TPUs for weeks to months, using data, tensor and pipeline parallelism.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Result`}),`: a `,t.jsx(n.strong,{children:`base model`}),` with broad knowledge. Ask it "What is the capital of France?" and it might continue with more quiz questions instead of answering, because that is what such text looks like on the web.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`supervised-fine-tuning-sft`,children:`Supervised fine-tuning (SFT)`}),`
`,t.jsxs(n.p,{children:[`Train further on curated (prompt, ideal response) pairs written or reviewed by people, plus synthetic data. Loss is computed only on the response tokens. The model learns the assistant format: answer the question, follow instructions, use a chat template with roles. See `,t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`Fine-Tuning`}),`.`]}),`
`,t.jsx(n.h3,{id:`preference-tuning-rlhf-and-dpo`,children:`Preference tuning: RLHF and DPO`}),`
`,t.jsx(n.p,{children:`Some qualities are easier to judge than to write: which of two answers is more helpful, more honest, safer.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RLHF (reinforcement learning from human feedback)`}),`: people rank pairs of model outputs. A `,t.jsx(n.strong,{children:`reward model`}),` is trained to predict those preferences. The LLM is then optimised with reinforcement learning (classically PPO) to produce outputs the reward model scores highly, with a penalty (KL divergence) that keeps it close to the SFT model so it does not drift into gibberish that games the reward. This was popularised by OpenAI's InstructGPT work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DPO (direct preference optimisation)`}),`: skips the separate reward model and the RL loop. It uses a closed-form loss directly on preference pairs: raise the probability of the chosen answer, lower the rejected one, relative to a reference model. Simpler and cheaper, and widely used in open models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RLAIF and constitutional approaches`}),`: an AI model, guided by written principles, produces the preference labels instead of or alongside humans.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RL with verifiable rewards`}),`: for maths and code, the reward is computed by checking the answer or running tests. This is central to training reasoning models.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Stage`}),t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`What it teaches`}),t.jsx(n.th,{children:`Typical cost`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pretraining`}),t.jsx(n.td,{children:`Trillions of raw tokens`}),t.jsx(n.td,{children:`Language, world knowledge, coding`}),t.jsx(n.td,{children:`By far the largest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SFT`}),t.jsx(n.td,{children:`Thousands to millions of curated examples`}),t.jsx(n.td,{children:`Format, instruction following`}),t.jsx(n.td,{children:`Small fraction of pretraining`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RLHF / DPO`}),t.jsx(n.td,{children:`Preference pairs`}),t.jsx(n.td,{children:`Helpfulness, tone, safety, honesty`}),t.jsx(n.td,{children:`Small, but labour intensive`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RL on verifiable tasks`}),t.jsx(n.td,{children:`Problems with checkable answers`}),t.jsx(n.td,{children:`Multi-step reasoning, self-correction`}),t.jsx(n.td,{children:`Growing share of compute`})]})]})]}),`
`,t.jsx(n.h2,{id:`scaling-laws`,children:`Scaling laws`}),`
`,t.jsxs(n.p,{children:[`A surprising empirical result: model loss falls smoothly and predictably as a `,t.jsx(n.strong,{children:`power law`}),` when you increase parameters (N), training tokens (D) and compute (C). Plot loss against compute on log-log axes and you get close to a straight line over many orders of magnitude.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kaplan et al. (OpenAI, 2020)`}),` established these laws and suggested putting most extra compute into bigger models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hoffmann et al. (DeepMind, 2022, "Chinchilla")`}),` revised this: for a fixed compute budget, parameters and tokens should grow roughly together, at about `,t.jsx(n.strong,{children:`20 training tokens per parameter`}),`. Their 70B-parameter Chinchilla, trained on 1.4 trillion tokens, outperformed larger models trained on fewer tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compute rule of thumb`}),`: training costs about `,t.jsx(n.strong,{children:`6 x N x D`}),` floating point operations (forward plus backward pass).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inference changes the optimum.`}),` Chinchilla-optimal minimises training cost only. If a model will serve billions of requests, it is cheaper overall to train a smaller model on far more tokens than 20 per parameter, so it is faster and cheaper to run. Many recent open models are deliberately "over-trained" this way.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Emergent abilities and caveats`}),`: some capabilities appear to jump at a certain scale, though research suggests part of this is an artefact of how they are measured. Loss is predictable; specific downstream skills less so.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`New axes`}),`: data quality, synthetic data and test-time compute (below) now matter alongside raw parameter count.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-hallucinations-happen`,children:`Why hallucinations happen`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`hallucination`}),` is fluent, confident output that is false or unsupported by the given sources. It is not a bug in the usual sense; it follows from how the model works.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The objective rewards plausibility, not truth.`}),` Pretraining teaches the model to produce likely continuations. A made-up but well-formed citation is a likely-looking continuation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Knowledge is compressed and lossy.`}),` Billions of facts are squeezed into weights. Common facts are stored robustly; rare ones (a niche paper, a small company's founder) are fuzzy, and the model fills gaps with plausible patterns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No built-in "I don't know".`}),` Training data rarely contains abstentions, and evaluations that grade only accuracy reward guessing over admitting uncertainty.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Knowledge cutoff.`}),` The model knows nothing after its training data ends, but may answer questions about later events anyway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sampling randomness.`}),` With temperature above zero, a low-probability wrong token can be picked, and subsequent tokens then commit to it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sycophancy.`}),` Preference tuning can teach models to agree with the user's framing, including false premises.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snowballing.`}),` Once a wrong claim is in the context, the model tends to stay consistent with it.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Mitigations, in rough order of impact: ground answers in retrieved sources (`,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`) and require citations, let the model call tools for facts and maths, instruct and train it to abstain, lower temperature for factual tasks, verify outputs with a second pass or rules, and measure hallucination rates with `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`evals`}),`. You reduce hallucinations; you do not eliminate them.`]}),`
`,t.jsx(n.h2,{id:`reasoning-models-thinking-tokens-and-test-time-compute`,children:`Reasoning models: thinking tokens and test-time compute`}),`
`,t.jsxs(n.p,{children:[`Classic chat models answer immediately. `,t.jsx(n.strong,{children:`Reasoning models`}),` first generate a long internal chain of thought, often called `,t.jsx(n.strong,{children:`thinking tokens`}),` or reasoning tokens, then write the final answer.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chain of thought as computation.`}),` Each generated token is one more forward pass. A model that writes out intermediate steps literally spends more compute on the problem and can store partial results in its own context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trained, not just prompted.`}),` These models are trained with reinforcement learning on tasks with checkable answers (maths, code, logic). The model learns behaviours such as breaking down the problem, checking work, backtracking and trying another approach, because those lead to correct answers more often.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test-time compute`}),`: accuracy improves with more thinking tokens. This is a second scaling axis next to model size: you can buy quality at inference time instead of at training time. Many APIs expose a knob such as a reasoning effort level or a thinking token budget.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Other test-time strategies`}),`: sample many answers and take a majority vote (`,t.jsx(n.strong,{children:`self-consistency`}),`), or generate candidates and pick with a verifier or reward model (`,t.jsx(n.strong,{children:`best-of-n`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trade-offs`}),`: higher latency (seconds to minutes), higher cost since thinking tokens are typically billed as output tokens, and little gain on simple lookup or chit-chat tasks. Providers often hide or summarise raw thinking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Examples`}),`: OpenAI's o-series, DeepSeek-R1 (whose paper described the RL training recipe openly), Anthropic Claude with extended thinking, and Google Gemini thinking models.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Reasoning model: a hidden thinking phase precedes the visible answer
sequenceDiagram
  participant U as User
  participant M as Reasoning model
  U->>M: Hard maths or coding question
  Note over M: Thinking tokens: plan, try, check, backtrack
  M->>M: Attempt 1 fails a self-check
  M->>M: Attempt 2 passes
  M-->>U: Final answer, with optional reasoning summary
  Note over U,M: Billed for thinking plus answer tokens
`})}),`
`,t.jsx(n.h2,{id:`decoder-only-vs-encoder-models`,children:`Decoder-only vs encoder models`}),`
`,t.jsxs(n.p,{children:[`The original transformer had an `,t.jsx(n.strong,{children:`encoder`}),` (reads input with full bidirectional attention) and a `,t.jsx(n.strong,{children:`decoder`}),` (generates output with causal attention). Three families grew from it.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Family`}),t.jsx(n.th,{children:`Attention`}),t.jsx(n.th,{children:`Training objective`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Best for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encoder-only`}),t.jsx(n.td,{children:`Bidirectional: every token sees every token`}),t.jsx(n.td,{children:`Masked language modelling: fill in hidden words`}),t.jsx(n.td,{children:`BERT, RoBERTa`}),t.jsx(n.td,{children:`Classification, named entities, embeddings, reranking`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decoder-only`}),t.jsx(n.td,{children:`Causal: only earlier tokens`}),t.jsx(n.td,{children:`Next-token prediction`}),t.jsx(n.td,{children:`GPT family, LLaMA, Mistral, Claude, Gemini`}),t.jsx(n.td,{children:`General generation, chat, code, reasoning`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encoder-decoder`}),t.jsx(n.td,{children:`Encoder bidirectional, decoder causal plus cross-attention`}),t.jsx(n.td,{children:`Span corruption, sequence to sequence`}),t.jsx(n.td,{children:`T5, BART`}),t.jsx(n.td,{children:`Translation, summarisation`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Why decoder-only won for general models: one simple objective that uses every token as a training signal, a single stack that scales cleanly, and any task can be phrased as "continue this text". Encoder models remain the workhorses for `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`embeddings`}),` and cross-encoder rerankers because bidirectional attention gives a better representation of a fixed input, and they are small and fast.`]}),`
`,t.jsx(n.h2,{id:`mixture-of-experts-moe`,children:`Mixture of experts (MoE)`}),`
`,t.jsxs(n.p,{children:[`In a dense model every parameter is used for every token. In a `,t.jsx(n.strong,{children:`mixture-of-experts`}),` model, the MLP in each block is replaced by many parallel MLPs (`,t.jsx(n.strong,{children:`experts`}),`) plus a small `,t.jsx(n.strong,{children:`router`}),` that picks a few of them per token.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% MoE layer: the router sends each token to its top-k experts
flowchart LR
  T["Token vector"] --> R{"Router"}
  R -->|"weight 0.7"| E2["Expert 2"]
  R -->|"weight 0.3"| E5["Expert 5"]
  R -.->|unused| E1["Expert 1"]
  R -.->|unused| E3["Expert 3"]
  E2 --> SUM["Weighted sum"]
  E5 --> SUM
  SUM --> OUT["To next layer"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Total vs active parameters.`}),` Mixtral 8x7B has 8 experts per layer and uses 2 per token: about 47B total parameters but only about 13B active per token. DeepSeek-V3 is reported at 671B total with 37B active. Compute per token tracks active parameters; quality tracks something closer to total.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Why`}),`: more knowledge capacity for the same per-token compute, so better quality per FLOP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Costs`}),`: all experts must sit in GPU memory, so memory needs follow total parameters. Serving requires expert parallelism across GPUs and all-to-all communication. Training needs load-balancing losses so the router does not send everything to a few favourite experts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Experts are not topics.`}),` Experts tend to specialise in token-level patterns rather than clean human subjects like "biology" or "law".`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`One general model handles many tasks through instructions, with no task-specific training`,`Strong at language, summarisation, extraction, translation and code`,`Capabilities improve predictably with scale, data and test-time compute`,`Easy to integrate: text in, text out over an API`,`Can be steered through prompts, retrieval, tools and fine-tuning`],cons:[`Hallucinations: fluent but wrong output, with no reliable built-in confidence`,`Non-deterministic and sensitive to small prompt changes`,`Expensive and slow per token compared with traditional code or models`,`Stateless with a bounded context window; knowledge frozen at a cutoff`,`Opaque: hard to explain why a given output was produced`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Use an LLM when`}),` the input is unstructured language or code, the task needs flexible judgement (summarise, classify by fuzzy criteria, draft, extract), errors can be caught or tolerated, and writing explicit rules would be impractical.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Do not use one when`}),` a deterministic algorithm exists (sorting, tax calculation, date arithmetic), exact correctness is mandatory without verification, latency budgets are in single-digit milliseconds, or a small classical model (logistic regression, gradient-boosted trees, a fine-tuned BERT) already solves the problem at a fraction of the cost.`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Treat outputs as untrusted input`}),`: validate structure, check facts against sources, and never execute generated code or SQL without guardrails. See `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pick the smallest model that passes your evals`}),`, and route only hard requests to larger or reasoning models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ground factual tasks`}),` with retrieval and tool calls instead of relying on parametric memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budget tokens, not requests`}),`: estimate input and output tokens per call when sizing cost and latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin model versions`}),` and re-run evals when upgrading; behaviour shifts between versions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep a human in the loop`}),` for high-stakes actions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Assuming the model "knows" your company data, or anything after its cutoff.`}),`
`,t.jsx(n.li,{children:`Asking for exact character-level operations (counting letters, exact string reversal) and trusting the result.`}),`
`,t.jsx(n.li,{children:`Believing temperature 0 guarantees identical outputs; batching and floating-point effects can still cause variation.`}),`
`,t.jsx(n.li,{children:`Treating a reasoning model as always better: it is slower and costlier, and can overthink simple tasks.`}),`
`,t.jsx(n.li,{children:`Comparing models by parameter count alone, ignoring training data, post-training and MoE active parameters.`}),`
`,t.jsx(n.li,{children:`Thinking the model remembers previous API calls. It only sees what you send.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ChatGPT, Claude, Gemini`}),`: decoder-only transformers with extensive post-training, served behind chat products and APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub Copilot and coding agents`}),`: LLMs specialised or prompted for code completion, edits and multi-step tasks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Search`}),`: BERT, an encoder model, was publicly described by Google in 2019 as improving query understanding, an early large-scale production use of transformers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open-weight models`}),` such as Meta's LLaMA family, Mistral's models including Mixtral, Qwen and DeepSeek let companies self-host with tools like vLLM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DeepSeek-R1`}),`: an open reasoning model whose report showed reinforcement learning on verifiable rewards producing long chain-of-thought behaviour.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning and test-time compute`}),` are now a standard product tier, with controls for how much the model thinks before answering.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mixture of experts`}),` is mainstream in both frontier and open-weight models, pushing total parameter counts up while keeping per-token compute manageable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long context`}),` of hundreds of thousands to millions of tokens is offered by several providers, although quality over very long inputs still varies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small, over-trained models`}),` that run on laptops and phones are increasingly capable, aided by distillation from larger models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interpretability research`}),` (for example sparse autoencoders that find human-readable features inside models) is starting to explain what individual components represent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alternative architectures`}),` such as state-space models (Mamba) and hybrid attention designs aim to reduce the quadratic cost of attention.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`LLM (decoder-only)`,tagline:`Generates text`,points:[`Predicts the next token in a loop`,`Causal attention`,`Chat, code, reasoning, agents`,`Billions of parameters, GPU heavy`]},{title:`Encoder model (BERT-style)`,tagline:`Understands fixed input`,points:[`Reads the whole input at once`,`Bidirectional attention`,`Embeddings, classification, reranking`,`Millions to hundreds of millions of parameters, cheap`]},{title:`Classical ML`,tagline:`Learns one task from features`,points:[`Logistic regression, gradient-boosted trees`,`Needs labelled data per task`,`Fast, cheap, explainable`,`Best for tabular and well-defined predictions`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An LLM is like an `,t.jsx(n.strong,{children:`extremely well-read autocomplete`}),` that has read a large share of the public internet. Ask it to continue a sentence and it draws on patterns from everything it has seen. `,t.jsx(n.strong,{children:`Attention`}),` is it glancing back over the page to find which earlier words matter for the next one. `,t.jsx(n.strong,{children:`Post-training`}),` is a period of coaching that turned the autocomplete into a polite assistant. And like a person speaking from memory without notes, it can confidently misremember, which is why you hand it the right documents (RAG) and a calculator (tools).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`Explain how an LLM generates a response, end to end.`,children:[t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`The prompt is tokenized into integer IDs.`}),`
`,t.jsx(n.li,{children:`Each ID becomes an embedding vector; position information is added or applied via RoPE.`}),`
`,t.jsx(n.li,{children:`The vectors pass through N transformer blocks. In each, masked self-attention mixes information from earlier tokens and an MLP transforms each position. All prompt tokens are processed in parallel (prefill) and their keys and values are stored in the KV cache.`}),`
`,t.jsx(n.li,{children:`The last position's final vector is projected to vocabulary logits, softmax gives probabilities, and a sampler picks one token.`}),`
`,t.jsx(n.li,{children:`The token is streamed out and appended. The next step processes only that new token, reusing the KV cache.`}),`
`,t.jsx(n.li,{children:`The loop stops at an end-of-sequence token, a stop sequence, or the max tokens limit.`}),`
`]}),t.jsx(n.p,{children:`Key implications: output tokens are sequential and dominate latency; prompt tokens are parallel and dominate time to first token for long inputs.`})]}),`
`,t.jsxs(c,{q:`What is self-attention and why is it divided by the square root of the dimension?`,children:[t.jsx(n.p,{children:`Each token produces a query, key and value vector via learned projections. A token's query is dot-producted with every allowed token's key to get relevance scores; softmax turns them into weights; the output is the weighted sum of values. It lets every token directly pull information from any earlier token in one step, unlike RNNs that pass information along a chain.`}),t.jsx(n.p,{children:`The scaling by sqrt(d_k): dot products of random vectors grow in magnitude with dimension. Large scores push softmax into a nearly one-hot regime where gradients vanish. Dividing by sqrt(d_k) keeps score variance around 1, so training is stable.`})]}),`
`,t.jsxs(c,{q:`Why do LLMs hallucinate, and how would you reduce it in a product?`,children:[t.jsx(n.p,{children:`Causes: the training objective rewards plausible continuations rather than truth; knowledge is compressed lossily into weights, so rare facts are fuzzy; there is little incentive to say "I don't know"; knowledge has a cutoff; sampling can pick wrong tokens and the model then stays consistent with them; preference tuning can cause sycophancy.`}),t.jsx(n.p,{children:`Reduction: ground with retrieval and require citations to provided sources; use tools for facts, search and arithmetic; instruct and allow the model to abstain; lower temperature for factual tasks; add a verification step (rules, a second model, or citation checking); constrain outputs with schemas; and track a hallucination or faithfulness metric in evals and production sampling.`})]}),`
`,t.jsxs(c,{q:`What is the difference between pretraining, SFT and RLHF or DPO?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pretraining`}),`: self-supervised next-token prediction on trillions of tokens. Produces broad knowledge and a base model that continues text. Most of the compute.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SFT`}),`: supervised training on curated prompt and response pairs so the model follows instructions and uses the chat format.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RLHF`}),`: train a reward model on human preference rankings, then optimise the policy with RL (for example PPO) to maximise reward while a KL penalty keeps it near the SFT model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DPO`}),`: optimises directly on preference pairs with a simple classification-style loss against a reference model, no separate reward model or RL loop. Cheaper and more stable.`]}),`
`]}),t.jsx(n.p,{children:`Reasoning models add RL on verifiable rewards, where correctness is checked automatically.`})]}),`
`,t.jsxs(c,{q:`What are scaling laws and what did Chinchilla change?`,children:[t.jsx(n.p,{children:`Scaling laws are empirical power-law relationships showing that loss decreases predictably as parameters, data and compute increase. They let labs forecast the performance of a large run from small runs.`}),t.jsx(n.p,{children:`Kaplan et al. (2020) suggested scaling parameters faster than data. Chinchilla (2022) found that for a fixed compute budget, parameters and tokens should scale roughly equally, about 20 tokens per parameter, and showed a 70B model trained on 1.4T tokens beating larger, under-trained models. In practice, because inference cost dominates for popular models, teams often train smaller models well beyond 20 tokens per parameter.`})]}),`
`,t.jsxs(c,{q:`What is a reasoning model and when would you not use one?`,children:[t.jsx(n.p,{children:`A reasoning model generates a long chain of thinking tokens before its final answer. It is trained with reinforcement learning on verifiable tasks, so it learns to plan, check and backtrack. Quality improves with more test-time compute, which is a separate scaling axis from model size.`}),t.jsx(n.p,{children:`Avoid it when latency matters (interactive autocomplete, voice), when tasks are simple (classification, extraction, rewriting), or when cost per request must be low, because thinking tokens are usually billed as output. A common design is a router: a fast model by default, escalate to a reasoning model for hard or failed cases.`})]}),`
`,t.jsxs(c,{q:`Encoder-only vs decoder-only: when would you choose each?`,children:[t.jsx(n.p,{children:`Encoder-only models (BERT-style) use bidirectional attention and are trained to fill in masked tokens. They produce excellent fixed representations of an input, so they are used for embeddings, classification, NER and cross-encoder reranking. They are small, fast and cheap to fine-tune.`}),t.jsx(n.p,{children:`Decoder-only models use causal attention and are trained on next-token prediction. They generate text and handle open-ended tasks through prompting. Choose them for chat, generation, code, reasoning and agents. For a high-volume, narrow classification task, a fine-tuned encoder is often cheaper and just as accurate.`})]}),`
`,t.jsxs(c,{q:`How does mixture of experts work, and what are its serving trade-offs?`,children:[t.jsx(n.p,{children:`Each MoE layer contains many expert MLPs and a router. For each token, the router scores experts and sends the token to the top few (often 1 or 2, sometimes more), combining their outputs with the router weights. So compute per token depends on active parameters, while capacity depends on total parameters.`}),t.jsx(n.p,{children:`Trade-offs: memory must hold all experts, so GPU memory scales with total size; serving needs expert parallelism and all-to-all communication between GPUs; batches can become unbalanced if many tokens pick the same expert; and training needs auxiliary load-balancing losses. In return you get better quality per FLOP than a dense model of the same active size.`})]}),`
`,t.jsxs(c,{q:`Why is attention quadratic and how do models handle long contexts?`,children:[t.jsx(n.p,{children:`Every token computes a score with every earlier token, so for n tokens there are about n²/2 scores per head per layer. Doubling context roughly quadruples attention compute, and the KV cache grows linearly with context, consuming GPU memory.`}),t.jsx(n.p,{children:`Mitigations: FlashAttention (exact attention with far less memory traffic), GQA or MQA to shrink the KV cache, sliding-window or sparse attention in some layers, RoPE scaling methods to extend trained context, KV cache quantization and paging on the serving side, and alternative architectures such as state-space models. At the application level: retrieve only relevant chunks rather than stuffing everything into the context.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`An LLM is a `,t.jsx(n.strong,{children:`next-token predictor`}),` built from transformer blocks: `,t.jsx(n.strong,{children:`attention`}),` mixes information across tokens, `,t.jsx(n.strong,{children:`MLPs`}),` process it, and the loop runs once per output token. Capability comes from `,t.jsx(n.strong,{children:`pretraining at scale`}),`; assistant behaviour from `,t.jsx(n.strong,{children:`SFT and preference tuning`}),`; extra reasoning from `,t.jsx(n.strong,{children:`RL and test-time compute`}),`. Hallucinations follow from optimising plausibility, so production systems add grounding, tools, validation and evals around the model.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};