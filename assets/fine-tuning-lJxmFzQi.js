import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Fine-tuning vs RAG vs Prompting`,summary:`How to choose between prompting, retrieval and training: supervised fine-tuning, LoRA and QLoRA, preference tuning with RLHF and DPO, distillation into small models, data quality, forgetting, evaluation, adapter hosting and cost.`,level:`Intermediate`,tags:[`fine-tuning`,`SFT`,`LoRA`,`QLoRA`,`PEFT`,`RLHF`,`DPO`,`distillation`,`RAG`,`prompt engineering`],order:7};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`prompting`}),` first, add `,t.jsx(n.strong,{children:`RAG`}),` when the model needs knowledge it does not have, and `,t.jsx(n.strong,{children:`fine-tune`}),` when you need to change `,t.jsx(n.strong,{children:`behaviour`}),`: format, style, tone, a narrow skill, or the same quality from a smaller, cheaper, faster model. Fine-tuning is a poor way to store facts that change. Modern fine-tuning is mostly `,t.jsx(n.strong,{children:`parameter-efficient`}),` (LoRA, QLoRA), followed optionally by `,t.jsx(n.strong,{children:`preference tuning`}),` (DPO, RLHF). The success of any of these depends far more on `,t.jsx(n.strong,{children:`data quality and evaluation`}),` than on hyperparameters.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsx(n.p,{children:`There are three main ways to adapt a pre-trained LLM to a task:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompting`}),`: change the input. Instructions, examples (few-shot), and output schemas steer the model without touching its weights. See `,t.jsx(n.a,{href:`#/ai-llm/prompt-engineering`,children:`Prompt Engineering`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieval-augmented generation (RAG)`}),`: change the input automatically, by fetching relevant information at query time. See `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fine-tuning`}),`: change the `,t.jsx(n.strong,{children:`weights`}),` by further training the model on examples of the desired behaviour.`]}),`
`]}),`
`,t.jsx(n.p,{children:`They are not mutually exclusive. Many production systems use all three: a fine-tuned model, prompted with clear instructions, fed retrieved context.`}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`Picking the wrong lever is expensive. Teams commonly fine-tune to "teach the model our docs", then find it hallucinates outdated facts and cannot cite sources. Others spend months on 4,000-token prompts that a small fine-tuned model would follow more reliably at a tenth of the cost. Interviewers often ask for this decision explicitly, so a clear framework matters.`}),`
`,t.jsx(n.h2,{id:`decision-framework`,children:`Decision framework`}),`
`,t.jsx(n.p,{children:`Ask what is actually wrong with the baseline output.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TD
  S["Baseline: good prompt on a strong model"] --> Q1{"Good enough?"}
  Q1 -->|yes| SHIP["Ship and evaluate"]
  Q1 -->|no| Q2{"Missing knowledge or facts?"}
  Q2 -->|yes| RAG["Add RAG"]
  Q2 -->|no| Q3{"Wrong format, style or skill?"}
  Q3 -->|yes| Q4{"Fixable with examples or schema?"}
  Q4 -->|yes| PR["Improve prompt, few-shot, structured output"]
  Q4 -->|no| FT["Fine-tune"]
  Q3 -->|no| Q5{"Too slow or costly?"}
  Q5 -->|yes| DIS["Distill into a smaller model"]
  Q5 -->|no| EV["Improve evals and inspect failures"]
  RAG --> Q1
  PR --> Q1
  FT --> Q1
  DIS --> Q1
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Need`}),t.jsx(n.th,{children:`Best first lever`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Up-to-date or private facts`}),t.jsx(n.td,{children:`RAG`}),t.jsx(n.td,{children:`Update by re-indexing, cite sources, enforce ACLs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistent output format`}),t.jsx(n.td,{children:`Prompt + structured output`}),t.jsx(n.td,{children:`Schemas and constrained decoding are reliable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Specific tone or brand voice`}),t.jsx(n.td,{children:`Prompt, then fine-tune`}),t.jsx(n.td,{children:`Fine-tuning bakes in style that long prompts approximate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Narrow classification or extraction at scale`}),t.jsx(n.td,{children:`Fine-tune a small model`}),t.jsx(n.td,{children:`Cheaper and faster than a large prompted model`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`New domain language (legal, medical jargon)`}),t.jsx(n.td,{children:`RAG + fine-tune`}),t.jsx(n.td,{children:`Fine-tune for fluency, RAG for facts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lower latency and cost`}),t.jsx(n.td,{children:`Distillation`}),t.jsx(n.td,{children:`Small model learns the large model's behaviour on your task`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Refuse or prefer certain answers`}),t.jsx(n.td,{children:`Preference tuning`}),t.jsx(n.td,{children:`Teaches which of two answers is better`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rapid iteration, few examples`}),t.jsx(n.td,{children:`Prompting`}),t.jsx(n.td,{children:`Minutes to change, no training pipeline`})]})]})]}),`
`,t.jsx(r,{type:`tip`,children:t.jsxs(n.p,{children:[`A useful rule: `,t.jsx(n.strong,{children:`RAG for knowledge, fine-tuning for behaviour, prompting for everything you can get away with.`}),` Fine-tuning can teach facts, but they are hard to update, cannot be cited and blend with hallucinations.`]})}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`supervised-fine-tuning-sft`,children:`Supervised fine-tuning (SFT)`}),`
`,t.jsxs(n.p,{children:[`SFT continues training on `,t.jsx(n.strong,{children:`input and desired output pairs`}),`. The loss is the usual next-token prediction, typically computed only on the output (completion) tokens, so the model learns to produce the target given the input.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{"messages": [
  {"role": "system", "content": "Extract invoice fields as JSON."},
  {"role": "user", "content": "Invoice 8812 from Acme Ltd, total EUR 1,240.00, due 2026-03-01"},
  {"role": "assistant", "content": "{\\"invoice_id\\":\\"8812\\",\\"vendor\\":\\"Acme Ltd\\",\\"total\\":1240.00,\\"currency\\":\\"EUR\\",\\"due_date\\":\\"2026-03-01\\"}"}
]}
`})}),`
`,t.jsxs(n.p,{children:[`Typical knobs: learning rate (small for fine-tuning), number of epochs (often 1 to 3; more risks overfitting), batch size, maximum sequence length, and the `,t.jsx(n.strong,{children:`chat template`}),`, which must match what the model will see at inference.`]}),`
`,t.jsx(n.h3,{id:`full-fine-tuning-vs-parameter-efficient-fine-tuning-peft`,children:`Full fine-tuning vs parameter-efficient fine-tuning (PEFT)`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Full fine-tuning`}),` updates every weight. For a large model this needs memory for weights, gradients and optimiser states, often several times the model size, and produces a full new copy of the model per task.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`PEFT`}),` freezes the base model and trains a small number of new parameters. The most widely used method is `,t.jsx(n.strong,{children:`LoRA`}),`.`]}),`
`,t.jsx(n.h3,{id:`lora`,children:`LoRA`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`LoRA (Low-Rank Adaptation)`}),` adds, next to selected weight matrices `,t.jsx(n.code,{children:`W`}),` (usually attention and sometimes MLP projections), two small matrices `,t.jsx(n.code,{children:`A`}),` and `,t.jsx(n.code,{children:`B`}),` whose product is a low-rank update. The effective weight becomes `,t.jsx(n.code,{children:`W + (alpha / r) * B A`}),`, where `,t.jsx(n.code,{children:`r`}),` (the rank) is small, such as 8 to 64. Only `,t.jsx(n.code,{children:`A`}),` and `,t.jsx(n.code,{children:`B`}),` are trained.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Trainable parameters drop to well under 1 percent of the model in typical setups.`}),`
`,t.jsxs(n.li,{children:[`The output is a small `,t.jsx(n.strong,{children:`adapter`}),` file (megabytes to a few hundred megabytes) rather than a full model copy.`]}),`
`,t.jsxs(n.li,{children:[`Adapters can be `,t.jsx(n.strong,{children:`merged`}),` into the base weights for zero inference overhead, or kept separate and `,t.jsx(n.strong,{children:`swapped`}),` per request.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`qlora`,children:`QLoRA`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`QLoRA`}),` loads the frozen base model in `,t.jsx(n.strong,{children:`4-bit quantised`}),` form and trains LoRA adapters on top, with tricks to keep quality close to 16-bit fine-tuning. It made fine-tuning of large models feasible on a single high-memory GPU. Training is slower than plain LoRA, but memory is much lower.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM, BitsAndBytesConfig
import torch

bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                         bnb_4bit_compute_dtype=torch.bfloat16)
model = AutoModelForCausalLM.from_pretrained(BASE_MODEL, quantization_config=bnb)

lora = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                  target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
                  task_type="CAUSAL_LM")
model = get_peft_model(model, lora)
model.print_trainable_parameters()
`})}),`
`,t.jsx(n.p,{children:`Other PEFT methods include prefix tuning, prompt tuning and adapters inserted between layers; LoRA and its variants dominate in practice. Hugging Face PEFT, TRL, Axolotl and Unsloth are common open-source tools; major model providers also offer hosted fine-tuning APIs for some of their models.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Method`}),t.jsx(n.th,{children:`Trainable params`}),t.jsx(n.th,{children:`GPU memory`}),t.jsx(n.th,{children:`Output`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Full fine-tune`}),t.jsx(n.td,{children:`All`}),t.jsx(n.td,{children:`Very high`}),t.jsx(n.td,{children:`Full model copy`}),t.jsx(n.td,{children:`Large labs, big domain shifts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LoRA`}),t.jsx(n.td,{children:`Tiny fraction`}),t.jsx(n.td,{children:`Medium (base in 16-bit)`}),t.jsx(n.td,{children:`Small adapter`}),t.jsx(n.td,{children:`Default for most teams`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`QLoRA`}),t.jsx(n.td,{children:`Tiny fraction`}),t.jsx(n.td,{children:`Low (base in 4-bit)`}),t.jsx(n.td,{children:`Small adapter`}),t.jsx(n.td,{children:`Large models on limited GPUs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt tuning`}),t.jsx(n.td,{children:`Soft prompt vectors`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Tiny file`}),t.jsx(n.td,{children:`Niche, weaker on small models`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hosted fine-tuning API`}),t.jsx(n.td,{children:`Provider-managed`}),t.jsx(n.td,{children:`None for you`}),t.jsx(n.td,{children:`Hosted model ID`}),t.jsx(n.td,{children:`Teams without GPU infrastructure`})]})]})]}),`
`,t.jsx(n.h3,{id:`preference-tuning-rlhf-and-dpo`,children:`Preference tuning: RLHF and DPO`}),`
`,t.jsxs(n.p,{children:[`SFT teaches "produce this". `,t.jsx(n.strong,{children:`Preference tuning`}),` teaches "this answer is better than that one", which is how chat models learn helpfulness, tone and refusals.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RLHF (reinforcement learning from human feedback)`}),`: collect human rankings of model outputs, train a `,t.jsx(n.strong,{children:`reward model`}),` to predict them, then optimise the LLM against the reward model with a reinforcement learning algorithm (classically PPO), with a penalty that keeps it close to the SFT model. Powerful but complex and unstable to run.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DPO (Direct Preference Optimization)`}),`: skips the separate reward model and RL loop. It trains directly on `,t.jsx(n.code,{children:`(prompt, chosen, rejected)`}),` triples with a loss that increases the likelihood of the chosen answer relative to the rejected one, compared with a frozen reference model. Simpler and widely used.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RLAIF and AI feedback`}),`: preferences labelled by a strong model under a written set of principles, reducing human labelling cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RL with verifiable rewards`}),`: for maths and code, rewards come from checking answers or running tests rather than human preference, a key ingredient in recent reasoning models.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  B["Base model"] --> SFT["SFT on demonstrations"]
  SFT --> P["Sample answer pairs"]
  P --> H["Humans or AI judge rank"]
  H --> DPO["DPO on chosen vs rejected"]
  H --> RM["Reward model"]
  RM --> PPO["RL e.g. PPO"]
  DPO --> M["Aligned model"]
  PPO --> M
`})}),`
`,t.jsx(n.h3,{id:`distillation-into-small-models`,children:`Distillation into small models`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Distillation`}),` trains a small `,t.jsx(n.strong,{children:`student`}),` model to imitate a large `,t.jsx(n.strong,{children:`teacher`}),`. For LLM applications the common, practical form is:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Run the large model (with your best prompt, RAG and maybe chain of thought) on many real inputs.`}),`
`,t.jsx(n.li,{children:`Filter outputs with evals or human review, keep the good ones.`}),`
`,t.jsx(n.li,{children:`SFT a small model on those input and output pairs.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`The student can match the teacher on that `,t.jsx(n.strong,{children:`narrow task`}),` at a fraction of the cost and latency. Check the teacher provider's terms of service, since some restrict using outputs to train competing models.`]}),`
`,t.jsx(l,{title:`Distilling a large model into a small LoRA adapter`,height:360,nodes:[{id:`logs`,label:`Production inputs`,sub:`sampled, PII scrubbed`,x:10,y:50,kind:`db`},{id:`teacher`,label:`Teacher LLM`,sub:`large, best prompt`,x:36,y:18,kind:`external`},{id:`judge`,label:`Eval filter`,sub:`checks + human spot review`,x:36,y:82,kind:`worker`},{id:`train`,label:`Training job`,sub:`LoRA on small model`,x:64,y:50,kind:`worker`},{id:`reg`,label:`Model registry`,sub:`adapter v7`,x:90,y:20,kind:`db`},{id:`serve`,label:`Inference server`,sub:`base + adapters`,x:90,y:80,kind:`service`}],steps:[{from:`logs`,to:`teacher`,label:`20k real ticket texts`,detail:`Inputs are sampled from real traffic so the training distribution matches production. Personal data is removed first.`},{from:`teacher`,to:`judge`,label:`labels + rationales`,detail:`The large model produces outputs using the best prompt found so far. This is expensive once but not per request.`},{from:`judge`,to:`judge`,label:`drop 15 percent`,tone:`warn`,detail:`Schema validation, rule checks and an LLM judge remove bad outputs. Humans review a random sample to estimate label quality.`},{from:`judge`,to:`train`,label:`train and held-out split`,detail:`A held-out set that was never trained on is kept for evaluation, split by customer to avoid leakage.`},{from:`train`,to:`train`,label:`LoRA r=16, 2 epochs`,detail:`Only the small adapter matrices are trained, so a single GPU suffices for a small model.`},{from:`train`,to:`reg`,label:`adapter + eval report`,tone:`ok`,detail:`The adapter is versioned with its data snapshot, base model, config and scores on the task and on a general regression suite.`},{from:`reg`,to:`serve`,label:`load adapter v7`,detail:`The server keeps the base model in memory and loads the adapter, so many tasks share one GPU.`},{from:`serve`,to:`serve`,label:`shadow then canary`,tone:`ok`,detail:`The student first runs in shadow mode next to the teacher, then takes a small slice of traffic before full rollout.`}]}),`
`,t.jsx(n.h2,{id:`data-preparation-and-quality`,children:`Data preparation and quality`}),`
`,t.jsx(n.p,{children:`Data is where fine-tuning projects succeed or fail.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality over quantity`}),`: hundreds to a few thousand clean, diverse, correct examples often beat tens of thousands of noisy ones for a narrow task.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Match production`}),`: same chat template, same system prompt, same kinds of inputs, including messy and edge cases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cover the space`}),`: balance classes, include hard and rare cases, include examples where the right answer is "I do not know" or a refusal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deduplicate`}),` near-identical examples; they cause memorisation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remove PII and secrets`}),`; a fine-tuned model can regurgitate training data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hold out a test set`}),` that the model never sees, split to avoid leakage (by user, document or time).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version datasets`}),` like code, with lineage from source to training run.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Label consistency`}),`: write a labelling guide and measure agreement between annotators.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`catastrophic-forgetting`,children:`Catastrophic forgetting`}),`
`,t.jsxs(n.p,{children:[`Training on a narrow task can degrade `,t.jsx(n.strong,{children:`general abilities`}),` the base model had: following other instructions, safety behaviour, reasoning, or other languages. This is `,t.jsx(n.strong,{children:`catastrophic forgetting`}),`.`]}),`
`,t.jsx(n.p,{children:`Mitigations:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`PEFT`}),` (LoRA) rather than full fine-tuning; the base weights are frozen, so the adapter can be removed.`]}),`
`,t.jsx(n.li,{children:`Keep learning rate low and epochs few.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mix in general data`}),` (replay) alongside task data.`]}),`
`,t.jsxs(n.li,{children:[`Run a `,t.jsx(n.strong,{children:`general regression suite`}),` (instruction following, safety, a few public benchmarks) after every training run, not just the task eval.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`one adapter per task`}),` rather than one model trained on everything sequentially.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`evaluation`,children:`Evaluation`}),`
`,t.jsxs(n.p,{children:[`A fine-tuned model is only better if evals say so. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`Evaluating LLM Applications`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Baseline first`}),`: measure the prompted base model and the large model on the same held-out set.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task metrics`}),`: exact match, F1, schema validity, accuracy per class, or LLM-judge scores with a rubric.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regression suite`}),`: general capability and safety checks to catch forgetting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and latency`}),`: tokens per request, p50 and p95 latency on target hardware.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online`}),`: shadow mode, then A/B or canary on live traffic with business metrics.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant D as Data pipeline
  participant T as Trainer
  participant E as Eval harness
  participant R as Registry
  participant S as Serving
  D->>T: dataset v12 train split
  T->>E: candidate adapter
  E->>E: task eval + regression + safety
  alt beats baseline and no regressions
    E->>R: register adapter with report
    R->>S: deploy to shadow
    S-->>E: online metrics
  else fails
    E-->>D: error analysis, fix data
  end
`})}),`
`,t.jsx(n.h2,{id:`hosting-adapters`,children:`Hosting adapters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Merged`}),`: fold LoRA into base weights and serve as a normal model. Simplest, no overhead, but one deployment per task.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-LoRA serving`}),`: keep one base model loaded and apply different adapters per request. Inference servers such as `,t.jsx(n.strong,{children:`vLLM`}),`, `,t.jsx(n.strong,{children:`TGI`}),` and `,t.jsx(n.strong,{children:`LoRAX`}),` support many adapters on one base model, so dozens or hundreds of tenant or task-specific adapters share the same GPUs. See `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference and Serving`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted fine-tuned models`}),`: provider APIs return a model ID; you pay per token, sometimes at a higher rate than the base model, plus training cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioning`}),`: store adapter, base model version, dataset version and eval report together in a registry. An adapter only works with the exact base model it was trained on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rollout`}),` like any model: shadow, canary, rollback. See `,t.jsx(n.a,{href:`#/delivery/ml-model-deployment`,children:`ML Model Deployment`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`cost-comparison`,children:`Cost comparison`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Dimension`}),t.jsx(n.th,{children:`Prompting`}),t.jsx(n.th,{children:`RAG`}),t.jsx(n.th,{children:`Fine-tuning (PEFT)`}),t.jsx(n.th,{children:`Distillation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upfront cost`}),t.jsx(n.td,{children:`Very low`}),t.jsx(n.td,{children:`Medium (pipeline, index)`}),t.jsx(n.td,{children:`Medium (data, GPUs, evals)`}),t.jsx(n.td,{children:`Medium to high (teacher calls, training)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-request cost`}),t.jsx(n.td,{children:`Grows with prompt length`}),t.jsx(n.td,{children:`Prompt + retrieved tokens + search`}),t.jsx(n.td,{children:`Shorter prompts, possibly higher hosted rate`}),t.jsx(n.td,{children:`Lowest (small model)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time to iterate`}),t.jsx(n.td,{children:`Minutes`}),t.jsx(n.td,{children:`Hours to days`}),t.jsx(n.td,{children:`Days`}),t.jsx(n.td,{children:`Days to weeks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Updating knowledge`}),t.jsx(n.td,{children:`Edit prompt`}),t.jsx(n.td,{children:`Re-index`}),t.jsx(n.td,{children:`Retrain`}),t.jsx(n.td,{children:`Retrain`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Skills needed`}),t.jsx(n.td,{children:`Prompt and eval`}),t.jsx(n.td,{children:`Search and data engineering`}),t.jsx(n.td,{children:`ML engineering`}),t.jsx(n.td,{children:`ML engineering`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ops burden`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Index and sync`}),t.jsx(n.td,{children:`Training pipeline, adapter hosting`}),t.jsx(n.td,{children:`Same as fine-tuning`})]})]})]}),`
`,t.jsx(o,{items:[{value:`100s-1000s`,label:`Clean examples often enough for a narrow SFT task`},{value:`r = 8-64`,label:`Typical LoRA rank`},{value:`well under 1%`,label:`Share of parameters trained with LoRA in common setups`},{value:`1-3`,label:`Typical SFT epochs before overfitting risk rises`},{value:`4-bit`,label:`Base model precision in QLoRA`}]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chat models`}),` from major labs are produced by pre-training, then SFT on demonstrations, then preference tuning (RLHF, DPO or variants), a pipeline described in public papers such as InstructGPT.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted fine-tuning`}),` is offered by several providers and clouds (for example OpenAI, Google Vertex AI, Amazon Bedrock, Azure), typically for selected models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open-weight models`}),` such as the Llama, Mistral, Qwen and Gemma families are widely fine-tuned with LoRA and QLoRA using Hugging Face PEFT and TRL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-adapter serving`}),` with vLLM or LoRAX lets platforms host per-customer adapters on shared GPUs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing and extraction models`}),`: many teams distill a large model's behaviour on classification, routing or extraction into a small model to cut cost and latency.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`Fine-tuning strengths`,consTitle:`Fine-tuning costs`,pros:[`Reliable format, style and tone without long prompts`,`Small fine-tuned models can match large ones on narrow tasks`,`Lower per-request latency and cost from shorter prompts and smaller models`,`Teaches skills that are hard to describe in instructions`,`LoRA adapters are small, cheap to store and swap`],cons:[`Poor at storing changing facts, no citations`,`Needs curated data, training infrastructure and evals`,`Risk of catastrophic forgetting and safety regressions`,`Adapters are tied to one base model version`,`Slower iteration than editing a prompt`,`Can memorise and leak sensitive training data`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Fine-tune when:`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Prompting is at its limit and failures are about `,t.jsx(n.strong,{children:`behaviour`}),`, not knowledge.`]}),`
`,t.jsxs(n.li,{children:[`You need a `,t.jsx(n.strong,{children:`small, fast, cheap`}),` model for a high-volume narrow task.`]}),`
`,t.jsx(n.li,{children:`You have, or can generate, a few hundred high-quality examples and an eval set.`}),`
`,t.jsx(n.li,{children:`You need consistent style that long prompts only approximate.`}),`
`]}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Do not fine-tune when:`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The problem is missing or changing `,t.jsx(n.strong,{children:`facts`}),` (use RAG).`]}),`
`,t.jsx(n.li,{children:`You have no eval set to prove improvement.`}),`
`,t.jsx(n.li,{children:`Requirements change weekly; prompts iterate faster.`}),`
`,t.jsx(n.li,{children:`A stronger base model or better prompt already solves it.`}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Exhaust `,t.jsx(n.strong,{children:`prompting`}),` with a strong model first and record the baseline.`]}),`
`,t.jsxs(n.li,{children:[`Build the `,t.jsx(n.strong,{children:`eval set before training data`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Start with `,t.jsx(n.strong,{children:`LoRA`}),` on the smallest model that might work.`]}),`
`,t.jsxs(n.li,{children:[`Train on the `,t.jsx(n.strong,{children:`exact production format`}),`, including system prompt and template.`]}),`
`,t.jsxs(n.li,{children:[`Always run a `,t.jsx(n.strong,{children:`general regression suite`}),` alongside task evals.`]}),`
`,t.jsxs(n.li,{children:[`Version `,t.jsx(n.strong,{children:`data, base model, config and adapter`}),` together.`]}),`
`,t.jsxs(n.li,{children:[`Roll out with `,t.jsx(n.strong,{children:`shadow and canary`}),`, and keep the previous model ready for rollback.`]}),`
`,t.jsx(n.li,{children:`Combine: fine-tune for behaviour, RAG for facts, prompts for task-specific instructions.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Fine-tuning on documentation to "teach knowledge", then getting confident outdated answers.`}),`
`,t.jsx(n.li,{children:`Training and inference using different chat templates or system prompts.`}),`
`,t.jsx(n.li,{children:`Evaluating on data that leaked from the training set.`}),`
`,t.jsx(n.li,{children:`Too many epochs, producing a model that parrots training examples.`}),`
`,t.jsx(n.li,{children:`Ignoring forgetting until users report the model can no longer do basic tasks.`}),`
`,t.jsx(n.li,{children:`Upgrading the base model and expecting old adapters to still work.`}),`
`,t.jsx(n.li,{children:`Training on unfiltered model outputs, which copies the teacher's mistakes.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DPO and related methods`}),` have made preference tuning accessible to teams without RL expertise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reinforcement learning with verifiable rewards`}),` (checking maths answers, running code tests) is a central technique behind recent reasoning-focused models, and hosted reinforcement fine-tuning offerings are appearing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-LoRA serving`}),` in mainstream inference servers makes per-tenant adapters practical.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synthetic data from strong models`}),` is now a standard source of training data, with filtering and human review as the quality gate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stronger base models and long context`}),` keep raising the bar: many tasks that needed fine-tuning a few years ago are solved by prompting today.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Prompting`,tagline:`Change the input`,points:[`Fastest to iterate`,`No training`,`Long prompts cost tokens`,`Limited control over style`]},{title:`RAG`,tagline:`Fetch knowledge at runtime`,points:[`Fresh, private, cited facts`,`Per-user access control`,`Retrieval quality is the ceiling`,`Pipeline to maintain`]},{title:`Fine-tuning`,tagline:`Change the weights`,points:[`Behaviour, format, skill`,`Smaller and cheaper models`,`Needs data and evals`,`Weak for changing facts`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Hiring a smart generalist. `,t.jsx(n.strong,{children:`Prompting`}),` is giving them a clear brief each morning. `,t.jsx(n.strong,{children:`RAG`}),` is giving them access to the company wiki so they can look things up. `,t.jsx(n.strong,{children:`Fine-tuning`}),` is sending them on a training course so certain habits become second nature. `,t.jsx(n.strong,{children:`Distillation`}),` is having your senior expert train a junior who then handles that one job quickly and cheaply. You would not send someone on a course to memorise this week's price list.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do you decide between prompting, RAG and fine-tuning?`,children:t.jsx(n.p,{children:`Start with a strong model and a good prompt, measured on an eval set. If failures come from missing or changing knowledge, add RAG. If failures come from format, style or a narrow skill and better prompts and examples do not fix them, fine-tune. If quality is fine but cost or latency is too high, distill into a smaller model. In practice they combine: fine-tuned model for behaviour, RAG for facts, prompts for per-task instructions. Every step is justified by eval results.`})}),`
`,t.jsx(c,{q:`Explain LoRA and why it is popular.`,children:t.jsx(n.p,{children:`LoRA freezes the base model and learns a low-rank update for selected weight matrices, represented by two small matrices whose product is added to the original weight, scaled by alpha over rank. Only those small matrices are trained, so memory and compute drop sharply, training fits on modest GPUs, and the result is a small adapter file. Adapters can be merged for zero overhead or served dynamically on one shared base model. Quality on narrow tasks is usually close to full fine-tuning.`})}),`
`,t.jsx(c,{q:`What does QLoRA add on top of LoRA?`,children:t.jsx(n.p,{children:`QLoRA stores the frozen base model in 4-bit quantised form while training LoRA adapters in higher precision, using techniques such as a 4-bit NormalFloat data type and paged optimisers. This cuts GPU memory dramatically, enabling fine-tuning of much larger models on a single GPU, at the cost of somewhat slower training. Quality is generally close to 16-bit LoRA.`})}),`
`,t.jsx(c,{q:`What is the difference between RLHF and DPO?`,children:t.jsx(n.p,{children:`Both use preference data (a chosen and a rejected answer for a prompt). RLHF trains a separate reward model on those preferences and then optimises the LLM against it with reinforcement learning such as PPO, with a penalty to stay close to the starting model. DPO removes the reward model and RL loop, optimising a classification-style loss directly on preference pairs relative to a frozen reference model. DPO is simpler, cheaper and more stable; RLHF can be more flexible, for example with online sampling.`})}),`
`,t.jsx(c,{q:`Why is fine-tuning a bad way to add knowledge?`,children:t.jsx(n.p,{children:`Facts learned in weights are hard to update (you must retrain), cannot be cited, cannot be access-controlled per user, and blend with the model's other knowledge, so the model may mix old and new facts or hallucinate confidently. Fine-tuning on small amounts of new facts can also increase hallucination. RAG keeps facts in an index you can update, delete, filter and cite.`})}),`
`,t.jsx(c,{q:`What is catastrophic forgetting and how do you guard against it?`,children:t.jsx(n.p,{children:`It is the loss of general abilities after training on a narrow task, for example worse instruction following, safety or reasoning. Guard against it with PEFT so base weights stay frozen, low learning rates and few epochs, mixing general data into training, and running a general regression and safety suite after every training run alongside the task eval.`})}),`
`,t.jsx(c,{q:`How would you prepare data for an SFT project?`,children:t.jsx(n.p,{children:`Sample real inputs from production, scrub PII, and create high-quality targets by expert labelling or a strong teacher model filtered by checks and human review. Use the exact chat template and system prompt used at inference. Balance classes and include edge cases and refusals. Deduplicate, write a labelling guide and measure annotator agreement. Hold out a test set split by user or time to prevent leakage, and version the dataset with lineage.`})}),`
`,t.jsx(c,{q:`How do you serve many fine-tuned variants efficiently?`,children:t.jsx(n.p,{children:`Use LoRA adapters on a shared base model with a server that supports multi-LoRA inference, such as vLLM, TGI or LoRAX. The base model is loaded once per GPU and adapters are applied per request, so many tenants or tasks share hardware. Keep adapters in a registry tied to the exact base model version, cache hot adapters in GPU memory, and roll out new versions with shadow and canary traffic.`})}),`
`,t.jsx(c,{q:`When does distillation make sense?`,children:t.jsx(n.p,{children:`When a large model solves a narrow, high-volume task well but costs too much or is too slow. You generate outputs from the large model on real inputs, filter them for quality, and fine-tune a small model on them. The small model can match the teacher on that task with much lower latency and cost. It needs an eval set to confirm parity, monitoring for drift, and a check that the teacher's terms of use allow it.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Prompt first, RAG for knowledge, fine-tune for behaviour, distill for cost.`}),` In interviews, show the decision process, name LoRA and QLoRA for efficient training and DPO or RLHF for preferences, stress `,t.jsx(n.strong,{children:`data quality, held-out evals and regression suites`}),`, and explain how adapters are versioned and served.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};