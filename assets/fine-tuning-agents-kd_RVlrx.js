import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Fine-tuning Models for Agents & Tool Use`,summary:`When fine-tuning beats prompting for agents, building trajectory datasets from production traces with outcome filtering and rejection sampling, SFT on tool calls, preference tuning on trajectories, reinforcement fine-tuning with verifiable rewards and environments, LoRA adapters per task or tenant with multi-LoRA serving, evaluation, base-model upgrades and data privacy.`,level:`Advanced`,tags:[`fine-tuning`,`agents`,`tool calling`,`trajectories`,`SFT`,`DPO`,`GRPO`,`RL`,`LoRA`,`multi-LoRA`,`TRL`,`PEFT`],order:20};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Fine-tune an agent model when you need `,t.jsx(n.strong,{children:`reliable tool-calling behaviour from a smaller, faster or private model`}),`, when your prompt has grown into thousands of tokens of rules, or when a narrow agent runs at high volume. The raw material is `,t.jsx(n.strong,{children:`trajectories`}),`: multi-turn traces of state, tool call, tool result and outcome. Filter for `,t.jsx(n.strong,{children:`successful`}),` ones, add more with `,t.jsx(n.strong,{children:`rejection sampling`}),` against a verifier, and train in stages: `,t.jsx(n.strong,{children:`SFT on tool calls`}),` with loss only on the model's turns, `,t.jsx(n.strong,{children:`preference tuning`}),` on good versus bad trajectories, and, if you have a reliable checker, `,t.jsx(n.strong,{children:`reinforcement fine-tuning`}),` in a sandboxed environment with `,t.jsx(n.strong,{children:`verifiable rewards`}),`. Serve per-task or per-tenant `,t.jsx(n.strong,{children:`LoRA adapters`}),` on one base model, evaluate on task success in replayed environments, and keep the whole pipeline reproducible because the next base-model upgrade will force a retrain.`]})}),`
`,t.jsxs(n.p,{children:[`The general mechanics of SFT, LoRA, QLoRA, DPO and distillation are covered in `,t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`Fine-tuning vs RAG vs Prompting`}),`. This page is about what changes when the thing being trained is an `,t.jsx(n.strong,{children:`agent`}),` that calls tools over many turns.`]}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trajectory`}),`: one full agent run: system prompt, tools offered, user message, then alternating assistant turns (text or tool calls) and tool results, ending in an outcome.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent SFT`}),`: supervised training on trajectories where the loss is computed only on assistant turns, teaching the model which tool to call, with what arguments, and when to stop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rejection sampling`}),`: generating several candidate trajectories per task and keeping only the ones a verifier accepts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trajectory preference tuning`}),`: training on pairs of better and worse trajectories (or steps) from the same starting state, for example with DPO.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reinforcement fine-tuning (RFT)`}),`: optimising the model with rewards from an environment, such as tests passing or a database ending in the right state, using algorithms such as PPO or GRPO.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-LoRA serving`}),`: one base model in GPU memory serving many small adapters, selected per request.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and latency`}),`: a small tuned model on the agent's hot path can be several times cheaper and faster than a frontier model, see `,t.jsx(n.a,{href:`#/agentic-ai/low-latency-agents`,children:`Low-latency Agents`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt bloat`}),`: agent prompts accumulate tool descriptions, rules and examples. Training those behaviours into weights cuts input tokens on every call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability`}),`: small models prompted to call tools often produce malformed JSON, invent tools or loop. Tuning on your exact tool schemas fixes most of this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy and control`}),`: regulated customers may require a model that runs in their environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compounding`}),`: per-step accuracy compounds over a trajectory, so a few points of tool-call accuracy translate into large task-level gains.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`1k-10k`,label:`Curated trajectories often enough for a narrow agent SFT`},{value:`about 27 MB`,label:`LoRA r=16 on attention of an 8B-class model in bf16`},{value:`about 84 MB`,label:`Same rank on all linear layers`},{value:`4-16`,label:`Typical candidate rollouts per task for rejection sampling or GRPO`},{value:`1-3`,label:`Typical SFT epochs before overfitting risk rises`}]}),`
`,t.jsx(n.p,{children:`The adapter sizes are worked out below. Dataset sizes are rules of thumb that depend heavily on task breadth.`}),`
`,t.jsx(n.h2,{id:`when-fine-tuning-beats-prompting-for-agents`,children:`When fine-tuning beats prompting for agents`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Situation`}),t.jsx(n.th,{children:`Prompting`}),t.jsx(n.th,{children:`Fine-tuning`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tools change weekly`}),t.jsx(n.td,{children:`Better: edit the schema`}),t.jsx(n.td,{children:`Worse: retrain each time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hard open-ended reasoning`}),t.jsx(n.td,{children:`Better: frontier model`}),t.jsx(n.td,{children:`Small models rarely catch up`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Narrow, high-volume executor role`}),t.jsx(n.td,{children:`Expensive per call`}),t.jsx(n.td,{children:`Better: small tuned model`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strict tool-call format on a small model`}),t.jsx(n.td,{children:`Fragile`}),t.jsx(n.td,{children:`Better`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt over several thousand tokens of rules`}),t.jsx(n.td,{children:`Slow TTFT, costly`}),t.jsx(n.td,{children:`Better: rules into weights`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Few or no traces yet`}),t.jsx(n.td,{children:`Only option`}),t.jsx(n.td,{children:`Not enough data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Must run on-premises`}),t.jsx(n.td,{children:`Limited to open models anyway`}),t.jsx(n.td,{children:`Better: tune the open model`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A practical sequence: launch with a strong prompted model, log everything, then fine-tune a small model for the highest-volume role once you have thousands of successful trajectories. Use it as the first tier of a cascade, see `,t.jsx(n.a,{href:`#/agentic-ai/model-routing-cascades`,children:`Model Routing, Cascades & Distillation for Agents`}),`.`]}),`
`,t.jsx(n.h2,{id:`building-trajectory-datasets`,children:`Building trajectory datasets`}),`
`,t.jsx(n.h3,{id:`what-to-log`,children:`What to log`}),`
`,t.jsx(n.p,{children:`Every production run should be reconstructable as a training example:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Exact system prompt version and tool schemas offered.`}),`
`,t.jsx(n.li,{children:`Every message, tool call, tool result and model setting.`}),`
`,t.jsx(n.li,{children:`Step-level signals: schema validity, tool errors, verifier verdicts.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outcome`}),`: task completed, user accepted, tests passed, ticket not reopened, no human handoff.`]}),`
`,t.jsx(n.li,{children:`Consent and tenant metadata, so you know what you are allowed to train on.`}),`
`]}),`
`,t.jsx(n.h3,{id:`pipeline`,children:`Pipeline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% From production traces to a training set
flowchart LR
  P["Production traces"] --> C["Consent and tenant filter"]
  C --> R["PII and secrets redaction"]
  R --> O["Outcome filter: success only"]
  O --> T["Trim loops and failed retries"]
  T --> D["Dedup and stratify by tool"]
  D --> S["SFT set"]
  O --> F["Failed trajectories"]
  F --> PR["Preference pairs"]
  RS["Rejection sampling on hard tasks"] --> S
`})}),`
`,t.jsx(n.h3,{id:`filtering-successes`,children:`Filtering successes`}),`
`,t.jsx(n.p,{children:`A successful trajectory can still contain bad steps: a failed tool call followed by a retry, a pointless search, a loop. Options:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trim`}),` retry loops: keep only the final successful version of a repeated call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop`}),` trajectories longer than, say, twice the median for that task type; they are often lucky recoveries, not good behaviour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Step-level filtering`}),`: keep a trajectory only if every step passed its checks.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`environment outcomes`}),` (tests passed, database state correct) over user thumbs, which are sparse and noisy.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`rejection-sampling`,children:`Rejection sampling`}),`
`,t.jsx(n.p,{children:`Production traffic under-represents hard cases. Generate more:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Collect tasks where the current model fails or that are rare.`}),`
`,t.jsxs(n.li,{children:[`For each, sample `,t.jsx(n.code,{children:`k`}),` trajectories (often 4 to 16) from the best available model at a non-zero temperature, in a sandboxed copy of the tools.`]}),`
`,t.jsx(n.li,{children:`Keep trajectories the verifier accepts, preferring the shortest correct one.`}),`
`,t.jsx(n.li,{children:`Add them to the SFT set. Repeating this with the improved model is the idea behind self-improvement methods such as STaR and expert iteration.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def rejection_sample(task, policy, env, k=8):
    accepted = []
    for _ in range(k):
        traj = env.rollout(policy, task, temperature=0.8, max_steps=20)
        if env.verify(task, traj.final_state):            # tests, DB state, rules
            accepted.append(traj)
    if not accepted:
        return None                                       # hard task, keep for RL or humans
    return min(accepted, key=lambda t: t.num_steps)       # prefer the efficient solution
`})}),`
`,t.jsx(n.h3,{id:`format-tool-calls-in-the-chat-template`,children:`Format: tool calls in the chat template`}),`
`,t.jsxs(n.p,{children:[`Train in the `,t.jsx(n.strong,{children:`same chat template and tool-call format`}),` the model uses at inference. Hugging Face tokenizers render tools through the model's chat template, for example `,t.jsx(n.code,{children:`tokenizer.apply_chat_template(messages, tools=tools)`}),`. Store trajectories as messages plus tool schemas:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "tools": [{"type": "function", "function": {"name": "lookup_order",
    "parameters": {"type": "object", "properties": {"order_id": {"type": "string"}}, "required": ["order_id"]}}}],
  "messages": [
    {"role": "system", "content": "You are a support agent for Acme."},
    {"role": "user", "content": "Where is order 8812?"},
    {"role": "assistant", "tool_calls": [{"type": "function", "function": {"name": "lookup_order", "arguments": {"order_id": "8812"}}}]},
    {"role": "tool", "name": "lookup_order", "content": "{\\"status\\": \\"shipped\\", \\"carrier\\": \\"DHL\\"}"},
    {"role": "assistant", "content": "Order 8812 has shipped with DHL."}
  ]
}
`})}),`
`,t.jsx(n.h2,{id:`sft-on-tool-calls`,children:`SFT on tool calls`}),`
`,t.jsx(n.p,{children:`Key decisions specific to agents:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Loss only on assistant turns.`}),` Tool results and user messages are inputs. Training on them teaches the model to hallucinate tool outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Whole trajectory vs per-step examples.`}),` Whole trajectories are efficient (one sequence, many supervised turns). Per-step examples allow different context truncation per step and are easier to balance by tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Include negative skills`}),`: asking for clarification, refusing out-of-policy actions, stopping when done, handling tool errors gracefully.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool schema dropout`}),`: randomly omit or reorder unused tools so the model reads the schema instead of memorising tool positions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Balance`}),`: cap examples per tool so the most common tool does not dominate.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Example with Hugging Face TRL and PEFT. Argument names change between TRL versions, so check the docs for the version you install.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from datasets import load_dataset
from peft import LoraConfig
from trl import SFTConfig, SFTTrainer

ds = load_dataset("json", data_files={"train": "traj_train.jsonl", "eval": "traj_eval.jsonl"})

peft_cfg = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05,
    target_modules="all-linear", task_type="CAUSAL_LM",
)

cfg = SFTConfig(
    output_dir="out/executor-lora-v3",
    num_train_epochs=2,
    learning_rate=1e-4,
    per_device_train_batch_size=4,
    gradient_accumulation_steps=8,
    max_length=8192,                  # long enough for full trajectories
    assistant_only_loss=True,         # loss on assistant turns only, in recent TRL versions
    bf16=True,
    eval_strategy="steps",
    eval_steps=200,
)

trainer = SFTTrainer(
    model=BASE_MODEL,
    args=cfg,
    train_dataset=ds["train"],
    eval_dataset=ds["eval"],
    peft_config=peft_cfg,
)
trainer.train()
trainer.save_model()
`})}),`
`,t.jsxs(n.p,{children:[`If your TRL version or model template does not support assistant-only masking, build `,t.jsx(n.code,{children:`labels`}),` yourself: tokenize with the chat template and set label ids to `,t.jsx(n.code,{children:`-100`}),` for every token outside assistant turns.`]}),`
`,t.jsx(n.h2,{id:`preference-tuning-on-trajectories`,children:`Preference tuning on trajectories`}),`
`,t.jsxs(n.p,{children:[`SFT teaches imitation. Preference tuning teaches `,t.jsx(n.strong,{children:`which of two behaviours is better`}),`, which is useful for efficiency (fewer steps), safety (ask before destructive actions) and recovery from errors.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trajectory pairs`}),`: from the same task, a successful trajectory is `,t.jsx(n.code,{children:`chosen`}),` and a failed or much longer one is `,t.jsx(n.code,{children:`rejected`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Step-level pairs`}),`: find the first step where two trajectories from the same state diverge; the prompt is the shared prefix, chosen and rejected are the two different next actions. Step pairs give much sharper credit assignment than whole-trajectory pairs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unpaired feedback`}),`: thumbs up or down without a matched alternative can be used with methods such as KTO, available in TRL.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from trl import DPOConfig, DPOTrainer

# Each row: shared prefix as "prompt", then the two diverging next assistant turns.
pairs = load_dataset("json", data_files="step_pairs.jsonl")["train"]

trainer = DPOTrainer(
    model=sft_model,                 # start from the SFT checkpoint
    args=DPOConfig(output_dir="out/executor-dpo-v3", beta=0.1,
                   learning_rate=5e-6, num_train_epochs=1, bf16=True),
    train_dataset=pairs,
    processing_class=tokenizer,
    peft_config=peft_cfg,
)
trainer.train()
`})}),`
`,t.jsx(n.h2,{id:`reinforcement-fine-tuning-with-verifiable-rewards`,children:`Reinforcement fine-tuning with verifiable rewards`}),`
`,t.jsx(n.p,{children:`When you can check outcomes automatically, RL can push beyond the quality of the trajectories you have, because the model learns from its own explorations.`}),`
`,t.jsx(n.h3,{id:`the-environment`,children:`The environment`}),`
`,t.jsxs(n.p,{children:[`An RL environment for agents is a `,t.jsx(n.strong,{children:`sandbox`}),` that exposes the same tools as production, a set of tasks, and a `,t.jsx(n.strong,{children:`reward function`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tasks`}),`: realistic user requests with known goal states.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools`}),`: real implementations against a disposable copy of the data, or high-fidelity simulators. Must be deterministic and resettable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reward`}),`: mostly outcome-based (tests pass, database row in the right state, answer matches), plus small shaping terms: a penalty per step, a penalty for malformed calls, a large penalty for forbidden actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Isolation`}),`: the policy will try strange things. Run in containers with no access to production systems or secrets. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One RL iteration over an agent environment
sequenceDiagram
  participant TR as Trainer
  participant PO as Policy model
  participant EN as Sandbox env
  participant VR as Verifier
  TR->>PO: sample G rollouts per task
  PO->>EN: tool calls over many turns
  EN-->>PO: tool results
  EN->>VR: final state
  VR-->>TR: reward per rollout
  TR->>TR: group-relative advantages
  TR->>PO: policy update with KL penalty
`})}),`
`,t.jsx(n.h3,{id:`algorithms`,children:`Algorithms`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PPO`}),`: classic; needs a value model, more memory and tuning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GRPO`}),` (Group Relative Policy Optimization): samples a group of completions per prompt and uses each one's reward relative to the group mean as its advantage, removing the value model. Widely used for reasoning and increasingly for tool use. TRL provides a `,t.jsx(n.code,{children:`GRPOTrainer`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Some hosted providers offer `,t.jsx(n.strong,{children:`reinforcement fine-tuning`}),` APIs where you supply tasks and a grader instead of running RL yourself.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from trl import GRPOConfig, GRPOTrainer

def outcome_reward(completions, task_id, **kwargs):
    """One reward per completion: replay its tool calls in a fresh sandbox and check the goal."""
    rewards = []
    for completion, tid in zip(completions, task_id):
        env = Sandbox.reset(tid)
        result = env.execute_tool_calls(parse_tool_calls(completion))
        r = 1.0 if env.goal_reached() else 0.0
        r -= 0.02 * result.num_calls                 # prefer short solutions
        r -= 1.0 if result.forbidden_action else 0.0
        r -= 0.2 if result.malformed_calls else 0.0
        rewards.append(r)
    return rewards

trainer = GRPOTrainer(
    model=sft_checkpoint,
    reward_funcs=[outcome_reward],
    args=GRPOConfig(output_dir="out/executor-grpo", num_generations=8,
                    learning_rate=1e-6, beta=0.04, bf16=True),
    train_dataset=tasks,                             # rows with "prompt" and "task_id"
    peft_config=peft_cfg,
)
trainer.train()
`})}),`
`,t.jsx(n.p,{children:`This simplified example scores a single generated turn of tool calls. True multi-turn RL, where the environment returns tool results and the policy continues, needs a rollout loop that interleaves generation and tool execution; libraries and frameworks are adding support for this, so check current documentation.`}),`
`,t.jsx(n.h3,{id:`rl-pitfalls`,children:`RL pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reward hacking`}),`: the policy finds a way to make the checker pass without solving the task (editing the tests, returning a cached answer). Harden verifiers and inspect samples.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sparse rewards`}),`: if the start policy never succeeds, there is nothing to learn. Start from a good SFT checkpoint and curate tasks of the right difficulty.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Environment cost`}),`: rollouts with real tools are slow. Simulate cheap tools, cache deterministic ones, and parallelise sandboxes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drift from the base`}),`: keep a KL penalty and run general regression evals.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`lora-adapters-per-task-and-per-tenant`,children:`LoRA adapters per task and per tenant`}),`
`,t.jsx(n.h3,{id:`adapter-size-worked-out`,children:`Adapter size, worked out`}),`
`,t.jsx(n.p,{children:`For an 8B-class model with hidden size 4096, 32 layers, and grouped-query attention where key and value projections are 4096 by 1024:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`LoRA on a `,t.jsx(n.code,{children:`d_in x d_out`}),` matrix adds `,t.jsx(n.code,{children:`r x (d_in + d_out)`}),` parameters.`]}),`
`,t.jsxs(n.li,{children:[`At `,t.jsx(n.code,{children:`r = 16`}),`: query and output projections each `,t.jsx(n.code,{children:`16 x 8192 = 131,072`}),`; key and value each `,t.jsx(n.code,{children:`16 x 5120 = 81,920`}),`. Per layer: `,t.jsx(n.code,{children:`425,984`}),`. Over 32 layers: about `,t.jsx(n.strong,{children:`13.6M parameters, about 27 MB`}),` in bf16.`]}),`
`,t.jsxs(n.li,{children:[`Adding the three MLP projections (4096 by 14336) adds `,t.jsx(n.code,{children:`3 x 16 x 18432 = 884,736`}),` per layer, for about `,t.jsx(n.strong,{children:`42M parameters, about 84 MB`}),` in total.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Either way it is well under 1% of the base model, so hundreds of adapters fit in the memory of one extra model copy.`}),`
`,t.jsx(n.h3,{id:`per-task-vs-per-tenant`,children:`Per task vs per tenant`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`When`}),t.jsx(n.th,{children:`Risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`One adapter per role (planner, executor, extractor)`}),t.jsx(n.td,{children:`Roles differ in skills`}),t.jsx(n.td,{children:`More adapters to evaluate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`One adapter per tenant`}),t.jsx(n.td,{children:`Tenants have different tools, policies or style`}),t.jsx(n.td,{children:`Tenant data must never leak across adapters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shared adapter plus tenant prompt`}),t.jsx(n.td,{children:`Many small tenants`}),t.jsx(n.td,{children:`Less customisation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Merged into base`}),t.jsx(n.td,{children:`One dominant task`}),t.jsx(n.td,{children:`One deployment per task`})]})]})]}),`
`,t.jsx(n.p,{children:`Never train a shared adapter on one tenant's data without contractual permission. A tuned model can regurgitate training data to any user of that adapter.`}),`
`,t.jsx(n.h3,{id:`multi-lora-serving`,children:`Multi-LoRA serving`}),`
`,t.jsx(n.p,{children:`Inference servers such as vLLM, SGLang, TGI and LoRAX keep one base model loaded and apply adapters per request, batching requests for different adapters together. Research systems such as S-LoRA and Punica showed how to serve thousands of adapters efficiently.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`vllm serve meta-llama/Llama-3.1-8B-Instruct \\
  --enable-lora \\
  --max-loras 8 \\
  --max-lora-rank 32 \\
  --lora-modules executor-v3=/adapters/executor-v3 acme-support=/adapters/acme-support-v5
`})}),`
`,t.jsxs(n.p,{children:[`Requests select an adapter by model name (for example `,t.jsx(n.code,{children:`"model": "acme-support"`}),` on the OpenAI-compatible endpoint). Operational points:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`max-loras`}),` bounds how many adapters are active in a batch on the GPU; others live in CPU memory or on disk and are swapped in, which adds latency on a cold adapter.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`adapter rank`}),` consistent; serving memory is sized for the maximum rank.`]}),`
`,t.jsx(n.li,{children:`Route requests for the same adapter to the same replicas to keep it warm, in the same way prefix-aware routing keeps prompt caches warm.`}),`
`,t.jsxs(n.li,{children:[`Version adapters with their base model, dataset snapshot and eval report. See `,t.jsx(n.a,{href:`#/delivery/ml-model-deployment`,children:`ML Model Deployment`}),`.`]}),`
`]}),`
`,t.jsx(l,{title:`From traces to a served per-tenant adapter`,height:360,nodes:[{id:`traces`,label:`Trace store`,sub:`tenant-tagged`,x:10,y:50,kind:`db`},{id:`curate`,label:`Curation`,sub:`consent, PII, outcome`,x:34,y:18,kind:`worker`},{id:`sandbox`,label:`Sandbox env`,sub:`rejection sampling`,x:34,y:82,kind:`worker`},{id:`train`,label:`Trainer`,sub:`SFT then DPO`,x:60,y:50,kind:`worker`},{id:`eval`,label:`Eval harness`,sub:`replayed tasks`,x:86,y:18,kind:`worker`},{id:`serve`,label:`vLLM`,sub:`base + adapters`,x:86,y:82,kind:`service`}],steps:[{from:`traces`,to:`curate`,label:`tenant acme, 90 days`,detail:`Only traces from tenants whose contract allows training, filtered to this tenant for a tenant-specific adapter.`},{from:`curate`,to:`curate`,label:`redact, filter success, trim loops`,tone:`warn`,detail:`PII and secrets are removed, failed and overly long trajectories dropped, retry loops collapsed. Failed runs are set aside for preference pairs.`},{from:`curate`,to:`sandbox`,label:`300 hard tasks`,detail:`Tasks the current model fails are rerun 8 times each in a sandbox. Verified successes are added to the dataset.`},{from:`sandbox`,to:`train`,label:`6k trajectories, 2k step pairs`,detail:`SFT with loss on assistant turns only, then DPO on step-level pairs from the shared prefix.`},{from:`train`,to:`eval`,label:`adapter acme-support v5`,detail:`Evaluated on held-out tasks in replayed environments: task success, tool-call accuracy, steps per task, and a general and safety regression suite.`},{from:`eval`,to:`eval`,label:`beats v4 and prompted baseline`,tone:`ok`,detail:`The adapter must beat both the previous adapter and the latest prompted base model. Otherwise it is not worth serving.`},{from:`eval`,to:`serve`,label:`register and load adapter`,detail:`The adapter is loaded beside others on the shared base model. Requests from this tenant select it by model name.`},{from:`serve`,to:`serve`,label:`shadow, then canary 10 percent`,tone:`ok`,detail:`Live traffic is compared with the previous version on task success and handoff rate before full rollout.`}]}),`
`,t.jsx(n.h2,{id:`evaluating-tuned-agents`,children:`Evaluating tuned agents`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task success`}),` on held-out tasks in replayed or sandboxed environments is the primary metric. Split held-out data by tenant, time or task template to avoid leakage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool-call metrics`}),`: correct tool name, argument exact match or semantic match, malformed call rate, hallucinated tool rate, unnecessary call rate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Efficiency`}),`: steps per task, tokens per task, latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safety`}),`: forbidden action rate, behaviour on prompt-injection tests, refusal correctness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`General regression`}),`: instruction following and capabilities the base model had, to catch forgetting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Public benchmarks`}),` for function calling and tool-using agents, such as the Berkeley Function Calling Leaderboard or tau-bench, are useful sanity checks but not a substitute for your own tasks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online`}),`: shadow, canary, A/B on task success, human handoff rate and cost per successful task.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),` for building the harness.`]}),`
`,t.jsx(n.h2,{id:`keeping-up-with-base-model-upgrades`,children:`Keeping up with base-model upgrades`}),`
`,t.jsx(n.p,{children:`Adapters are tied to the exact base model weights they were trained on. When a better base model ships:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`First evaluate the new base model prompted`}),`, with no tuning. New models often close much of the gap, and the tuned old model may no longer be worth its maintenance.`]}),`
`,t.jsxs(n.li,{children:[`If tuning still helps, `,t.jsx(n.strong,{children:`retrain on the new base`}),` from the same versioned dataset with the same pipeline. The dataset and the eval suite are the durable assets; the adapter is disposable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Re-generate`}),` rejection-sampled data with the new model, which is usually better at producing it.`]}),`
`,t.jsx(n.li,{children:`Re-calibrate any cascade thresholds that depended on the old model's confidence.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Artifacts and their lifetimes
classDiagram
  class Dataset {
    version
    source_trace_window
    consent_scope
  }
  class EvalSuite {
    tasks
    environments
    thresholds
  }
  class Adapter {
    base_model
    dataset_version
    config
    eval_report
  }
  Dataset --> Adapter : trains
  EvalSuite --> Adapter : gates
  Adapter --> BaseModel : bound to
`})}),`
`,t.jsx(n.h2,{id:`data-and-privacy-concerns`,children:`Data and privacy concerns`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consent and contracts`}),`: training on customer data must be allowed by the contract and privacy notice. Tag every trace with its permitted uses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PII and secrets`}),`: tool results often contain personal data, API keys and internal URLs. Redact before training; a tuned model can reproduce training text.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tenant isolation`}),`: per-tenant adapters must be trained only on that tenant's data and served only to that tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletion requests`}),`: if a user's data was in a training set, deleting it may require retraining. Keep lineage from trace to dataset to adapter so you know what to rebuild.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Teacher terms`}),`: check provider terms before training on another model's outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Residency`}),`: training jobs and datasets must respect the same data residency as production. See `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy & Compliance`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open tool-use models`}),`: several open model families release instruction-tuned variants trained specifically for function calling, and public datasets and leaderboards such as the Berkeley Function Calling Leaderboard track progress.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted fine-tuning`}),`: major providers offer supervised fine-tuning that accepts tool-call examples, and some offer reinforcement fine-tuning with custom graders.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` are a prominent use of RL with verifiable rewards, since unit tests provide a cheap, automatic check of success.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-LoRA platforms`}),` such as LoRAX and vLLM's LoRA support are used to serve many task- or customer-specific adapters on shared GPUs.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Smaller, faster, cheaper models that call your tools reliably`,`Shorter prompts because rules live in the weights`,`RL can exceed the quality of the demonstrations you have`,`Per-tenant adapters give customisation on shared infrastructure`,`Works in private or on-premises deployments with open models`],cons:[`Needs outcome-labelled traces, consent and redaction pipelines`,`Tool or policy changes require retraining`,`RL environments are expensive to build and prone to reward hacking`,`Adapters are tied to one base model and must be rebuilt on upgrades`,`Risk of memorising and leaking training data`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` for high-volume, narrow agent roles with stable tools, especially on small or self-hosted models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use`}),` RL only when you have a reliable automatic verifier and a resettable environment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` fine-tune to teach facts that change; use retrieval. See `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` fine-tune before you have an eval suite; you will not know if it worked.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` fine-tune when the latest prompted frontier model already meets quality and cost targets.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Log trajectories with outcomes and consent tags from day one.`}),`
`,t.jsx(n.li,{children:`Mask loss to assistant turns; never train on tool outputs as targets.`}),`
`,t.jsx(n.li,{children:`Balance by tool and include clarification, refusal and error-recovery examples.`}),`
`,t.jsx(n.li,{children:`Prefer step-level preference pairs over whole-trajectory pairs.`}),`
`,t.jsx(n.li,{children:`Start RL from a strong SFT checkpoint, with outcome rewards and small shaping penalties.`}),`
`,t.jsx(n.li,{children:`Gate every adapter against both the previous adapter and the latest prompted base model.`}),`
`,t.jsx(n.li,{children:`Version dataset, config, base model and eval report together; automate the retrain.`}),`
`,t.jsx(n.li,{children:`Serve adapters with multi-LoRA and adapter-aware routing to keep hot adapters warm.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Training on everything that ran`}),`, including failures and loops, which teaches the model to fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chat template mismatch`}),` between training and inference, which silently breaks tool-call parsing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leakage`}),` from evaluating on tasks that also appear in training, often via near-duplicate templates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Over-fitting to one tool order`}),` in the schema; use schema dropout and shuffling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reward hacking`}),` in RL that only shows up when someone reads the rollouts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-tenant contamination`}),` in shared adapters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forgetting`}),` safety behaviours because the regression suite only tested the task.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RL with verifiable rewards`}),` moved from maths and code into tool-using agents, with environments built around real tools in sandboxes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Group-relative methods such as GRPO`}),` are widely used because they avoid a separate value model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted reinforcement fine-tuning`}),` lets teams supply tasks and graders instead of running RL infrastructure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-turn RL support`}),` is being added to open-source training libraries, reducing the custom rollout code needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-LoRA serving`}),` is a standard feature in major open-source inference servers.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Agent SFT`,tagline:`Imitate good trajectories`,points:[`Needs successful traces`,`Simple, stable training`,`Capped by demonstration quality`,`Best first step`]},{title:`Preference tuning`,tagline:`Prefer better behaviour`,points:[`Needs paired or labelled outcomes`,`Teaches efficiency and safety`,`Step pairs give sharp credit`,`Run after SFT`]},{title:`RL with verifiable rewards`,tagline:`Learn from exploration`,points:[`Needs environment and verifier`,`Can exceed demonstrations`,`Expensive, reward hacking risk`,`Run after SFT when checks are reliable`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Training a `,t.jsx(n.strong,{children:`new support hire`}),`. First they shadow experienced colleagues and copy what worked (SFT on successful trajectories). Then a manager reviews pairs of their calls and says which handling was better (preference tuning). Finally they practise on a training system with simulated customers where the outcome is scored automatically (RL in a sandbox). Each regional office gets a short local playbook on top of the same training (per-tenant LoRA), and when the company changes its core systems, everyone is retrained from the same curriculum.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`When would you fine-tune a model for an agent instead of prompting?`,children:t.jsx(n.p,{children:`When a narrow, high-volume role (executor, extractor) needs reliable tool calls from a smaller, faster or self-hosted model, when the prompt has grown into thousands of tokens of rules, and when tools are stable enough that retraining is infrequent. Do not fine-tune for changing facts, for open-ended reasoning that needs a frontier model, or before you have an eval suite and thousands of successful trajectories.`})}),`
`,t.jsx(c,{q:`How do you build a training set from production agent traces?`,children:t.jsx(n.p,{children:`Log full trajectories with prompts, tool schemas, tool results, step checks, outcomes and consent tags. Filter by permitted use, redact PII and secrets, keep successful trajectories, trim retry loops and drop outliers in length, deduplicate and stratify by tool. Add rejection-sampled trajectories for hard or rare tasks. Keep failed trajectories for preference pairs. Hold out by tenant, time or task template to avoid leakage.`})}),`
`,t.jsx(c,{q:`Why mask the loss on tool outputs during SFT?`,children:t.jsx(n.p,{children:`Tool results are observations from the environment, not behaviour you want the model to produce. Training on them teaches the model to generate fake tool outputs and to continue without actually calling tools. Loss should cover only assistant turns: tool call names, arguments and final messages.`})}),`
`,t.jsx(c,{q:`What is rejection sampling and why is it useful for agents?`,children:t.jsx(n.p,{children:`Run several trajectories per task from a strong model at non-zero temperature in a sandbox, keep only those a verifier accepts, often the shortest. It creates training data for hard and rare tasks that production rarely covers, and repeating it with the improved model gives a self-improvement loop.`})}),`
`,t.jsx(c,{q:`How do you build preference pairs for multi-turn agents?`,children:t.jsx(n.p,{children:`Sample multiple trajectories from the same starting state. For trajectory-level pairs, successful is chosen and failed or much longer is rejected. Better, find the first step where two trajectories diverge and make the shared prefix the prompt, with the two different next actions as chosen and rejected. Step-level pairs give sharper credit assignment. For unpaired thumbs feedback, use methods such as KTO.`})}),`
`,t.jsx(c,{q:`Design an RL setup for a tool-using agent.`,children:t.jsx(n.p,{children:`A sandboxed, resettable environment with the same tools as production against disposable data, a task set with known goal states, and a reward that is mostly outcome-based (goal reached) with small penalties for steps, malformed calls and forbidden actions. Start from an SFT checkpoint, sample groups of rollouts per task, compute group-relative advantages as in GRPO, update with a KL penalty to the reference. Guard against reward hacking by hardening verifiers and reading rollouts, and run general and safety regressions.`})}),`
`,t.jsx(c,{q:`How would you serve 500 per-tenant adapters?`,children:t.jsx(n.p,{children:`One base model per replica with multi-LoRA serving (vLLM, SGLang, LoRAX). Keep a bounded number of adapters on GPU, others in CPU memory or on disk with LRU swapping. Route each tenant to a consistent subset of replicas so its adapter stays warm, keep ranks bounded for predictable memory, and version adapters with their base model and eval report. At r=16 on an 8B-class model, each adapter is tens of megabytes, so the memory cost is small compared with the base.`})}),`
`,t.jsx(c,{q:`A new base model is released. What do you do with your fine-tuned agent?`,children:t.jsx(n.p,{children:`Evaluate the new base model prompted first; it may already match the tuned old model. If tuning still adds value, retrain on the new base from the same versioned dataset and pipeline, regenerate rejection-sampled data with the new model, re-run the full eval suite and recalibrate cascade thresholds. The dataset and evals are the long-lived assets; adapters are disposable.`})}),`
`,t.jsx(c,{q:`What privacy risks are specific to fine-tuning on agent traces?`,children:t.jsx(n.p,{children:`Tool results contain personal data, secrets and internal data that a tuned model can memorise and reproduce. Risks include cross-tenant leakage through shared adapters, training without contractual consent, deletion requests that require retraining, and data residency violations in training jobs. Mitigate with consent tagging, redaction, per-tenant isolation, lineage from trace to adapter, and memorisation tests.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`For agents, the unit of training data is the `,t.jsx(n.strong,{children:`trajectory`}),`. Filter production traces for outcomes, add verified samples by `,t.jsx(n.strong,{children:`rejection sampling`}),`, train `,t.jsx(n.strong,{children:`SFT with loss on assistant turns`}),`, sharpen with `,t.jsx(n.strong,{children:`step-level preference pairs`}),`, and use `,t.jsx(n.strong,{children:`RL with verifiable rewards`}),` only when you have a solid sandbox and checker. Serve `,t.jsx(n.strong,{children:`multi-LoRA`}),` adapters per role or tenant, gate every adapter against the latest prompted base model, and treat the dataset and eval suite as the assets that outlive any base model.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};