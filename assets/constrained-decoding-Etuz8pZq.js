import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Constrained Decoding & Reliable Structured Output`,summary:`How JSON mode, JSON-schema structured outputs and grammar-constrained decoding actually work: logit masking, finite-state machines, context-free grammars and token boundaries, libraries such as Outlines, XGrammar and llguidance, provider strict modes, performance cost, schema design, failure modes, validation and repair loops, and tool-call reliability at scale.`,level:`Advanced`,tags:[`constrained decoding`,`structured output`,`JSON schema`,`grammar`,`FSM`,`CFG`,`Outlines`,`XGrammar`,`llguidance`,`tool calling`,`validation`,`strict mode`],order:15};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An LLM picks each token from a probability distribution over its whole vocabulary. `,t.jsx(n.strong,{children:`Constrained decoding`}),` edits that distribution before sampling: a grammar engine tracks where the output is in a format (a regex, a JSON schema, a full grammar) and `,t.jsx(n.strong,{children:`masks every token that would make the output invalid`}),`. The model can then only produce text the grammar accepts, so the output always parses. That fixes `,t.jsx(n.strong,{children:`syntax`}),`, not `,t.jsx(n.strong,{children:`meaning`}),`: the JSON can still be truncated, a refusal, or confidently wrong. Reliable structured output in production is therefore three layers: constrained decoding for shape, `,t.jsx(n.strong,{children:`validation`}),` for types and business rules, and a bounded `,t.jsx(n.strong,{children:`repair loop`}),` with a safe fallback, all measured as rates at scale.`]})}),`
`,t.jsxs(n.p,{children:[`The basics (prompt-only JSON, JSON mode, schemas, a simple validate-and-retry loop) are in `,t.jsx(n.a,{href:`#/ai-llm/prompt-engineering`,children:`Prompt Engineering & Structured Output`}),`. This page explains the machinery underneath and how to run it reliably at volume.`]}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured output`}),`: model output that conforms to a machine-readable format, usually JSON matching a schema, or arguments for a tool call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Constrained (guided) decoding`}),`: modifying the logits at each decode step so only tokens allowed by a formal constraint can be sampled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token mask`}),`: a bit per vocabulary token saying whether it is allowed at this step. Disallowed tokens get a logit of negative infinity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Finite-state machine (FSM)`}),`: an automaton with a fixed set of states, enough to recognise regular languages such as regexes or flat JSON with bounded structure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context-free grammar (CFG)`}),`: rules that can nest, recognised by a pushdown automaton (an FSM plus a stack). Needed for arbitrarily nested JSON, recursive schemas, code or SQL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strict mode`}),`: a provider setting that guarantees output conforms to a supplied schema, implemented with constrained decoding on the server.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM output feeds code.`}),` A parser error in one of every few hundred calls becomes thousands of failures a day at scale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents chain calls.`}),` If each tool call is 99 percent valid, a 10-step agent succeeds end to end only about 90 percent of the time. See `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling & MCP`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries cost latency and money.`}),` Every repair round trip adds a full LLM call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It enables smaller models.`}),` Constraints let a small self-hosted model produce valid output it would often get wrong unaided.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interview depth.`}),` Commonly reported probes: "How does strict JSON mode guarantee validity?", "Why is valid JSON not enough?", "How would you make tool calling reliable for millions of requests?"`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`0.99^10 ≈ 0.90`,label:`End-to-end success of a 10-step chain when each step is 99% reliable`},{value:`~100K-260K`,label:`Vocabulary size of modern LLMs, so one mask is that many bits per sequence per step`},{value:`~16-32 KB`,label:`Size of one packed bitmask over such a vocabulary`},{value:`Tens of ms`,label:`Rough decode step budget at high batch. Mask computation must hide inside it`},{value:`1 call`,label:`Cost of each repair attempt. Budget retries, do not loop until valid`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`masking-logits-at-every-step`,children:`Masking logits at every step`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One decode step with a grammar engine in the loop
sequenceDiagram
  participant S as Scheduler
  participant M as Model on GPU
  participant G as Grammar engine on CPU
  S->>G: state for each sequence
  S->>M: forward pass for the batch
  G-->>S: bitmask of allowed tokens
  M-->>S: logits over the vocabulary
  S->>S: set disallowed logits to minus infinity
  S->>S: sample token from what remains
  S->>G: advance state with chosen token
  Note over S,G: mask for the next step can be computed while the GPU runs
`})}),`
`,t.jsx(n.p,{children:`The model is unchanged. Only the sampling step changes: after masking, the remaining probabilities are renormalised and sampling (greedy, temperature, top-p) proceeds as usual. This is why constrained decoding works with any model, but also why it can force the model into text it considers unlikely.`}),`
`,t.jsx(n.h3,{id:`a-toy-constrained-decoder`,children:`A toy constrained decoder`}),`
`,t.jsx(n.p,{children:`The core idea fits in a few lines. The output must be one of three JSON strings, and the vocabulary has multi-character tokens, some useless and some tempting.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import math, random
from functools import lru_cache

ALLOWED = ['{"answer": "yes"}', '{"answer": "no"}', '{"answer": "unsure"}']
VOCAB = ['{"', 'answer', '"', '":', ' "', 'yes', 'no', 'un', 'sure', '"}',
         'Sure', '!', ' Here', '{', 'ye', 's']

@lru_cache(maxsize=None)
def viable(prefix):
    """Can this prefix still be completed into an allowed string with our vocabulary?"""
    if prefix in ALLOWED:
        return True
    return any(viable(prefix + t) for t in VOCAB
               if any(a.startswith(prefix + t) for a in ALLOWED))

def allowed_tokens(prefix):
    return [t for t in VOCAB
            if any(a.startswith(prefix + t) for a in ALLOWED) and viable(prefix + t)]

def fake_logits(prefix):
    random.seed(len(prefix))
    # The "model" strongly prefers chatty openers like "Sure" and " Here"
    return {t: random.gauss(0, 1) + (3.0 if t in ("Sure", " Here") else 0.0) for t in VOCAB}

def constrained_greedy(max_steps=20):
    out = ""
    for _ in range(max_steps):
        if out in ALLOWED:
            return out
        ok = set(allowed_tokens(out))
        logits = fake_logits(out)
        masked = {t: (l if t in ok else -math.inf) for t, l in logits.items()}
        out += max(masked, key=masked.get)
    raise RuntimeError("max steps reached")

print(constrained_greedy())
# ''              allowed ['{', '{"']        -> '{'
# '{'             allowed ['"']              -> '"'
# '{"'            allowed ['answer']         -> 'answer'
# '{"answer'      allowed ['":']             -> '":'     (bare '"' pruned: dead end)
# '{"answer":'    allowed [' "']             -> ' "'
# '{"answer": "'  allowed ['no','un','ye','yes'] -> 'un'
# ... -> {"answer": "unsure"}
`})}),`
`,t.jsx(n.p,{children:`Three real lessons hide in this toy:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`"Sure" never wins`}),`, however high its logit. That is the whole guarantee.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The prefix check alone is not enough.`}),` After `,t.jsx(n.code,{children:`{"answer`}),` the single `,t.jsx(n.code,{children:`"`}),` token is a valid prefix, but our vocabulary has no `,t.jsx(n.code,{children:`:`}),` token to continue, so the output would be stuck forever. The `,t.jsx(n.code,{children:`viable`}),` check prunes dead ends. Real engines guarantee this by construction when they compile the grammar against the vocabulary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tokenization can become unnatural.`}),` The model wrote `,t.jsx(n.code,{children:`{`}),` then `,t.jsx(n.code,{children:`"`}),` instead of the usual single token `,t.jsx(n.code,{children:`{"`}),`. Constrained outputs can follow token splits the model rarely saw in training, which can quietly lower quality.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`regular-constraints-as-finite-state-machines`,children:`Regular constraints as finite-state machines`}),`
`,t.jsxs(n.p,{children:[`Checking every vocabulary token against every allowed string does not scale. For regular languages (regexes, enums, flat JSON with known keys) libraries compile the constraint into a `,t.jsx(n.strong,{children:`character-level FSM`}),`, then precompute an `,t.jsx(n.strong,{children:`index`}),`: for each FSM state, which tokens lead to another live state. Decoding is then a lookup per step. This is the approach described in the Outlines paper on efficient guided generation.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% FSM for the output: answer is yes or no
stateDiagram-v2
  [*] --> S0
  S0 --> S1: open brace
  S1 --> S2: answer key
  S2 --> S3: colon and quote
  S3 --> S4: yes
  S3 --> S4: no
  S4 --> Done: quote and close brace
  Done --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`A JSON schema with fixed keys, enums, numbers and bounded strings can be converted to a regex, then to an FSM.`}),`
`,t.jsxs(n.li,{children:[`Compilation can be slow for big schemas, so engines `,t.jsx(n.strong,{children:`cache compiled grammars`}),` by schema hash.`]}),`
`,t.jsx(n.li,{children:`The index is per vocabulary, so it must be rebuilt for each tokenizer.`}),`
`]}),`
`,t.jsx(n.h3,{id:`context-free-grammars-for-nesting`,children:`Context-free grammars for nesting`}),`
`,t.jsxs(n.p,{children:[`Regular languages cannot count brackets. Arbitrarily nested JSON, recursive schemas (a tree of comments), SQL or code need a `,t.jsx(n.strong,{children:`context-free grammar`}),` and a stack.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`# A small GBNF grammar (the format used by llama.cpp)
root    ::= "{" ws "\\"action\\":" ws action "," ws "\\"args\\":" ws object ws "}"
action  ::= "\\"search\\"" | "\\"open\\"" | "\\"answer\\""
object  ::= "{" ws ( pair ( ws "," ws pair )* )? ws "}"
pair    ::= string ws ":" ws value
value   ::= string | number | object | "true" | "false" | "null"
string  ::= "\\"" [^"\\\\]* "\\""
number  ::= "-"? [0-9]+ ("." [0-9]+)?
ws      ::= [ ]?
`})}),`
`,t.jsx(n.p,{children:`The catch: with a stack, the set of allowed tokens depends on the whole stack, so you cannot precompute one mask per state. Modern libraries attack this differently:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Library (examples)`}),t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Outlines`}),t.jsx(n.td,{children:`Regex and JSON schema compiled to FSM, precomputed token index`}),t.jsx(n.td,{children:`Very fast at runtime for regular constraints, compile cost up front`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`XGrammar`}),t.jsx(n.td,{children:`Pushdown automaton. Splits tokens into context-independent ones (precomputed per position) and a small set of context-dependent ones checked at runtime`}),t.jsx(n.td,{children:`Designed to keep mask time below the GPU step, used by engines such as vLLM and SGLang`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`llguidance`}),t.jsx(n.td,{children:`Lexer plus Earley-style parser, computes masks on the fly by walking a token trie`}),t.jsx(n.td,{children:`No heavy precompilation, handles large and dynamic grammars, used by Guidance and other engines`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`llama.cpp grammars`}),t.jsx(n.td,{children:`GBNF grammars applied during sampling`}),t.jsx(n.td,{children:`Convenient for local models, JSON schema converted to GBNF`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Describe them generally in interviews: the important ideas are `,t.jsx(n.strong,{children:`precompute what does not depend on the stack, compute the rest fast, and overlap mask work with the GPU forward pass`}),`.`]}),`
`,t.jsx(n.h3,{id:`levels-of-constraint`,children:`Levels of constraint`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Level`}),t.jsx(n.th,{children:`What is enforced`}),t.jsx(n.th,{children:`Typical API`}),t.jsx(n.th,{children:`Still possible`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt only`}),t.jsx(n.td,{children:`Nothing`}),t.jsx(n.td,{children:`Instructions and examples`}),t.jsx(n.td,{children:`Prose around JSON, broken syntax`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`JSON mode`}),t.jsx(n.td,{children:`Output is some valid JSON`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`response_format: json_object`})}),t.jsx(n.td,{children:`Wrong keys, wrong types, missing fields`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`JSON schema (strict)`}),t.jsx(n.td,{children:`Output matches your schema`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`json_schema`}),` with `,t.jsx(n.code,{children:`strict: true`}),`, `,t.jsx(n.code,{children:`response_schema`})]}),t.jsx(n.td,{children:`Wrong values, truncation, refusal`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Regex`}),t.jsx(n.td,{children:`A pattern, for example a date or ID`}),t.jsx(n.td,{children:`Engine-specific guided regex`}),t.jsx(n.td,{children:`Valid format, wrong content`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Grammar (CFG)`}),t.jsx(n.td,{children:`Any language you can write a grammar for`}),t.jsx(n.td,{children:`GBNF, Lark or engine grammars`}),t.jsx(n.td,{children:`Valid program, wrong logic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool calling with strict schema`}),t.jsx(n.td,{children:`Tool name from a list and schema-valid arguments`}),t.jsxs(n.td,{children:[`Tools with `,t.jsx(n.code,{children:`strict: true`})]}),t.jsx(n.td,{children:`Wrong tool chosen, wrong argument values`})]})]})]}),`
`,t.jsx(n.h2,{id:`provider-strict-modes`,children:`Provider strict modes`}),`
`,t.jsx(n.p,{children:`Hosted APIs implement the same machinery server-side.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from openai import OpenAI

client = OpenAI()
schema = {
    "type": "object",
    "properties": {
        "category": {"type": "string", "enum": ["billing", "bug", "feature_request", "other"]},
        "order_id": {"type": ["string", "null"], "description": "Format ORD-digits, null if absent"},
        "summary": {"type": "string"},
    },
    "required": ["category", "order_id", "summary"],   # strict mode: every key listed
    "additionalProperties": False,                     # strict mode: no extra keys
}

resp = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": ticket_text}],
    response_format={"type": "json_schema",
                     "json_schema": {"name": "ticket", "strict": True, "schema": schema}},
    max_tokens=500,
)
msg = resp.choices[0].message
if msg.refusal:                                   # safety refusal is reported separately
    handle_refusal(msg.refusal)
elif resp.choices[0].finish_reason == "length":   # truncated: valid prefix, invalid JSON
    handle_truncation()
else:
    ticket = Ticket.model_validate_json(msg.content)
`})}),`
`,t.jsx(n.p,{children:`What strict modes typically require (check your provider's documentation for the exact subset):`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`All properties required`}),`, with optional fields expressed as a union with `,t.jsx(n.code,{children:`null`}),`. The model must emit every key, which makes "absent" explicit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:t.jsx(n.code,{children:`additionalProperties: false`})}),` so the key set is closed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`A supported subset of JSON Schema.`}),` Some keywords, formats or very deep nesting may be rejected or not enforced. Never assume a keyword like `,t.jsx(n.code,{children:`pattern`}),` or `,t.jsx(n.code,{children:`minimum`}),` is enforced unless documented: validate it yourself.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema size and first-call latency.`}),` The first request with a new schema may be slower while it compiles, later ones hit a cache.`]}),`
`,t.jsxs(n.li,{children:[`Other providers offer equivalents, for example Gemini's `,t.jsx(n.code,{children:`response_schema`}),` with a JSON MIME type, and strict schema options for tool use. Self-hosted engines such as vLLM and SGLang accept JSON schema, regex and grammar constraints through their OpenAI-compatible APIs, with parameter names that vary by version.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`performance-cost`,children:`Performance cost`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Cost`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Grammar compilation`}),t.jsx(n.td,{children:`First request per schema`}),t.jsx(n.td,{children:`Cache by schema hash, warm common schemas at startup, keep schemas stable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mask computation per step`}),t.jsx(n.td,{children:`CPU, per sequence`}),t.jsx(n.td,{children:`Libraries with precomputed indexes, overlap with GPU forward pass, parallel per batch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Applying the mask`}),t.jsx(n.td,{children:`GPU, per step`}),t.jsx(n.td,{children:`Packed bitmask applied in a fused kernel, negligible when done well`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Batch interference`}),t.jsx(n.td,{children:`Slow grammars stall the whole batch`}),t.jsx(n.td,{children:`Timeouts and limits on grammar complexity, separate pools for heavy grammars`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Speculative decoding`}),t.jsx(n.td,{children:`Draft tokens must also pass the grammar`}),t.jsx(n.td,{children:`Engines that support both check drafted tokens against the mask`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Constrained decoding can also `,t.jsx(n.strong,{children:`save`}),` time:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jump-forward decoding`}),`: when the grammar allows exactly one continuation (a fixed key like `,t.jsx(n.code,{children:`"order_id": "`}),`), the engine appends those tokens directly without sampling them one by one. SGLang popularised this with a compressed FSM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fewer retries`}),`: a guaranteed parse removes most repair round trips.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shorter outputs`}),`: no preamble, no markdown fences, no apologies.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`schema-design-tips`,children:`Schema design tips`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Put reasoning before the answer.`}),` Keys are generated in order. A `,t.jsx(n.code,{children:`reasoning`}),` or `,t.jsx(n.code,{children:`evidence`}),` field before `,t.jsx(n.code,{children:`decision`}),` lets the model think first. Put a `,t.jsx(n.code,{children:`confidence`}),` or `,t.jsx(n.code,{children:`needs_review`}),` field after.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use enums for closed sets`}),`, with an explicit escape value such as `,t.jsx(n.code,{children:`other`}),` or `,t.jsx(n.code,{children:`unknown`}),`. Without one, the mask forces the model to pick a wrong option.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Make "not found" representable`}),`: nullable fields instead of required strings the model must invent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Descriptive names and descriptions.`}),` `,t.jsx(n.code,{children:`refund_amount_usd`}),` beats `,t.jsx(n.code,{children:`amt`}),`. Descriptions are read by the model as instructions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep it flat and small.`}),` Deep nesting and huge enums slow compilation and confuse the model. Split big extractions into several calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bound arrays and strings`}),` (`,t.jsx(n.code,{children:`maxItems`}),`, length limits where supported) so a loop cannot run until `,t.jsx(n.code,{children:`max_tokens`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version schemas`}),` like APIs, and keep the validator and the schema generated from one source (Pydantic or Zod).`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Avoid free-form `,t.jsx(n.code,{children:`object`}),` fields`]}),` unless you truly need them. They reintroduce everything constraints were meant to prevent.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from pydantic import BaseModel, Field
from typing import Literal

class RefundDecision(BaseModel):
    evidence: list[str] = Field(max_length=5, description="Quotes from the conversation supporting the decision")
    policy_rule: Literal["within_30_days", "damaged_item", "not_eligible", "unclear"]
    decision: Literal["approve", "deny", "escalate"]
    refund_amount_usd: float | None = Field(description="Null unless decision is approve")
    needs_review: bool
`})}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsx(n.p,{children:`Valid syntax is the start, not the finish.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`What it looks like`}),t.jsx(n.th,{children:`Detection`}),t.jsx(n.th,{children:`Handling`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Truncation`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`finish_reason`}),` length, JSON cut mid-string`]}),t.jsx(n.td,{children:`Finish reason, parse error`}),t.jsxs(n.td,{children:[`Raise `,t.jsx(n.code,{children:`max_tokens`}),`, bound arrays, or close and repair partial output only if safe`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Refusal`}),t.jsx(n.td,{children:`Provider refusal field or a refusal-like value`}),t.jsx(n.td,{children:`Refusal field, enum value`}),t.jsx(n.td,{children:`Route to a policy path, do not retry blindly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Forced wrong choice`}),t.jsx(n.td,{children:`Enum value picked because nothing better was allowed`}),t.jsx(n.td,{children:`Low logprob, evals`}),t.jsxs(n.td,{children:[`Add `,t.jsx(n.code,{children:`other`}),` or `,t.jsx(n.code,{children:`unknown`}),`, include evidence field`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hallucinated value`}),t.jsx(n.td,{children:`Required ID invented to satisfy the schema`}),t.jsx(n.td,{children:`Lookup fails`}),t.jsx(n.td,{children:`Nullable fields, semantic validation against your data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic contradiction`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`decision: approve`}),` with `,t.jsx(n.code,{children:`refund_amount_usd: null`})]}),t.jsx(n.td,{children:`Cross-field rules`}),t.jsx(n.td,{children:`Validator with business rules, repair with error message`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Whitespace or repetition loop`}),t.jsx(n.td,{children:`Endless spaces, newlines or repeated array items`}),t.jsx(n.td,{children:`Output length, repetition checks`}),t.jsxs(n.td,{children:[`Grammars that limit whitespace, `,t.jsx(n.code,{children:`maxItems`}),`, repetition penalties`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality drop from constraint`}),t.jsx(n.td,{children:`Worse answers in strict mode than free text`}),t.jsx(n.td,{children:`A/B evals`}),t.jsx(n.td,{children:`Reason first, two-step generate then format, or looser schema`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Unsupported keyword`}),t.jsxs(n.td,{children:[`Schema accepted but `,t.jsx(n.code,{children:`pattern`}),` not enforced`]}),t.jsx(n.td,{children:`Validator catches it`}),t.jsx(n.td,{children:`Validate everything yourself`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The quality drop deserves attention: forcing a model into a format it would not naturally use can lower answer quality, especially on reasoning tasks. A common fix is `,t.jsx(n.strong,{children:`two-step`}),`: let the model answer freely (or think in a reasoning field), then extract the structure with a cheap constrained call.`]}),`
`,t.jsx(n.h2,{id:`validation-and-repair-loops`,children:`Validation and repair loops`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Layered validation with targeted repair and a safe exit
flowchart TB
  G["Constrained generation"] --> F{"finish reason"}
  F -->|"length"| T["Truncation path"]
  F -->|"refusal"| P["Policy path"]
  F -->|"stop"| V1{"Schema valid?"}
  V1 -->|no| R["Repair call with error"]
  V1 -->|yes| V2{"Business rules pass?"}
  V2 -->|no| R
  V2 -->|yes| V3{"References exist?"}
  V3 -->|no| R
  V3 -->|yes| OK["Accept and record"]
  R -->|"attempts left"| G
  R -->|"budget spent"| FB["Fallback: default or human queue"]
  T -->|"retry with higher limit"| G
`})}),`
`,t.jsxs(n.p,{children:[`The loop in `,t.jsx(n.a,{href:`#/ai-llm/prompt-engineering`,children:`Prompt Engineering`}),` retries the whole call. At scale you want `,t.jsx(n.strong,{children:`typed errors, targeted repair and metrics`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`import { z } from "zod";

const Refund = z.object({
  evidence: z.array(z.string()).max(5),
  policy_rule: z.enum(["within_30_days", "damaged_item", "not_eligible", "unclear"]),
  decision: z.enum(["approve", "deny", "escalate"]),
  refund_amount_usd: z.number().nonnegative().nullable(),
  needs_review: z.boolean(),
}).superRefine((r, ctx) => {
  if (r.decision === "approve" && r.refund_amount_usd === null) {
    ctx.addIssue({ code: "custom", path: ["refund_amount_usd"], message: "required when decision is approve" });
  }
});

type Outcome =
  | { kind: "ok"; value: z.infer<typeof Refund> }
  | { kind: "truncated" | "refused" | "syntax" | "schema" | "semantic"; detail: string };

export async function decideRefund(convo: string, order: Order, llm: Llm, metrics: Metrics): Promise<Outcome> {
  let messages = buildMessages(convo, order);
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await llm.complete({ messages, schema: REFUND_JSON_SCHEMA, maxTokens: 600 });
    let outcome: Outcome;
    if (res.finishReason === "length") outcome = { kind: "truncated", detail: "max tokens" };
    else if (res.refusal) outcome = { kind: "refused", detail: res.refusal };
    else {
      let raw: unknown;
      try { raw = JSON.parse(res.text); } catch (e) { raw = undefined; }
      const parsed = raw === undefined ? null : Refund.safeParse(raw);
      if (!parsed) outcome = { kind: "syntax", detail: "invalid JSON" };
      else if (!parsed.success) outcome = { kind: "schema", detail: parsed.error.message };
      else if (parsed.data.refund_amount_usd !== null && parsed.data.refund_amount_usd > order.totalUsd)
        outcome = { kind: "semantic", detail: \`refund exceeds order total \${order.totalUsd}\` };
      else outcome = { kind: "ok", value: parsed.data };
    }
    metrics.increment("refund_llm_outcome", { kind: outcome.kind, attempt: String(attempt) });
    if (outcome.kind === "ok" || outcome.kind === "refused") return outcome;   // never retry refusals blindly
    messages = [...messages,
      { role: "assistant", content: res.text },
      { role: "user", content: \`Fix this problem and return the full JSON again: \${outcome.detail}\` }];
  }
  return { kind: "semantic", detail: "repair budget exhausted, sent to review queue" };
}
`})}),`
`,t.jsx(n.p,{children:`Design choices worth defending:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Typed outcomes`}),` turn "it failed" into rates per failure kind you can alert on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business rules and reference checks`}),` (the order exists, the amount is within the total) catch what no schema can.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Precise error messages`}),` in the repair prompt fix most errors in one round.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bounded attempts`}),`, then a deterministic fallback, so a bad input cannot burn unlimited tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Refusals and truncations get their own paths`}),`: retrying a refusal usually yields another refusal, and truncation needs a bigger limit, not a scolding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repair with a smaller model`}),` is an option for syntax-only problems in unconstrained setups. With constrained decoding, most remaining errors are semantic and need the original model and context.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`tool-call-reliability-at-scale`,children:`Tool-call reliability at scale`}),`
`,t.jsx(l,{title:`One tool call at a million calls a day`,height:320,nodes:[{id:`agent`,label:`Agent runtime`,sub:`orchestrator`,x:10,y:50,kind:`service`},{id:`gw`,label:`LLM gateway`,sub:`strict tools`,x:35,y:20,kind:`lb`},{id:`llm`,label:`Model`,sub:`constrained`,x:65,y:20,kind:`external`},{id:`val`,label:`Arg validator`,sub:`schema + rules`,x:35,y:82,kind:`worker`},{id:`tool`,label:`Orders API`,sub:`idempotent`,x:65,y:82,kind:`db`},{id:`obs`,label:`Metrics`,sub:`outcome rates`,x:90,y:50,kind:`queue`}],steps:[{from:`agent`,to:`gw`,label:`messages + tool schemas`,detail:`Tools are defined with closed schemas, enums for modes and nullable optional fields. Only tools relevant to this step are offered, which raises selection accuracy.`},{from:`gw`,to:`llm`,label:`strict mode on`,detail:`The provider or engine constrains decoding so the tool name is from the list and arguments match the schema.`},{from:`llm`,to:`agent`,label:`refund_order with order_id ORD-5521`,detail:`Syntax is guaranteed. Whether ORD-5521 is the right order, and whether refund is the right tool, is not.`},{from:`agent`,to:`val`,label:`validate args and permissions`,tone:`warn`,detail:`Checks: order exists and belongs to this customer, amount within total, tool allowed for this user role. Semantic failures go back to the model with the error.`},{from:`val`,to:`tool`,label:`call with idempotency key`,tone:`ok`,detail:`An idempotency key derived from the conversation and step means a retried agent step cannot refund twice. See the idempotency topic.`},{from:`tool`,to:`agent`,label:`structured result or typed error`,detail:`Tool errors are returned to the model as structured messages it can act on, such as order_not_found, rather than stack traces.`},{from:`agent`,to:`obs`,label:`record outcome per tool`,detail:`Parse rate, schema-valid rate, semantic-valid rate, wrong-tool rate and repair rate per tool and model version. At a million calls a day, 0.1 percent is a thousand incidents.`}]}),`
`,t.jsx(n.p,{children:`What to measure, per tool and per model version:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Meaning`}),t.jsx(n.th,{children:`Typical owner`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parse rate`}),t.jsx(n.td,{children:`Output parsed as JSON`}),t.jsx(n.td,{children:`Should be about 100 percent with strict mode`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Schema-valid rate`}),t.jsx(n.td,{children:`Matched the schema`}),t.jsx(n.td,{children:`Catches unsupported keywords and truncation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic-valid rate`}),t.jsx(n.td,{children:`Passed business rules and lookups`}),t.jsx(n.td,{children:`The real quality signal`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool selection accuracy`}),t.jsx(n.td,{children:`Right tool for the request, measured on an eval set`}),t.jsx(n.td,{children:`Prompt and tool design`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repair rate and repair success`}),t.jsx(n.td,{children:`How often a second call was needed, and whether it worked`}),t.jsx(n.td,{children:`Cost and latency budget`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fallback rate`}),t.jsx(n.td,{children:`Ended in default or human queue`}),t.jsx(n.td,{children:`Product impact`})]})]})]}),`
`,t.jsx(n.p,{children:`Reliability tactics beyond decoding:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fewer, sharper tools.`}),` Offer only the tools relevant to the current step, with distinct names and descriptions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent tools`}),` with keys, so retries at any layer are safe. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-side authorisation`}),` on every call. The model choosing a tool is a request, not a permission. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regression evals for tool calls`}),` on every prompt, schema or model change. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable steps`}),` so a failed call resumes rather than restarting the run. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted APIs`}),` from major providers offer schema-enforced structured outputs and strict tool calling, implemented with constrained decoding on their servers, after earlier JSON modes only guaranteed valid JSON.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`vLLM and SGLang`}),` support JSON schema, regex and grammar constraints in their OpenAI-compatible servers, with pluggable backends such as XGrammar, llguidance and Outlines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`llama.cpp`}),` ships GBNF grammars and converts JSON schemas to grammars, which local tools build on for reliable JSON from small models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pydantic, Zod and Instructor-style libraries`}),` are widely used to generate schemas from types and validate results, keeping the schema and the validator in one place.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Guaranteed parseable output and schema conformance`,`Fewer retries, lower latency and cost per successful call`,`Small models become usable for structured tasks`,`Works with any model, no fine-tuning required`,`Jump-forward decoding can skip fixed parts of the output`],cons:[`Guarantees syntax only: values can still be wrong or invented`,`Forcing a format can lower answer quality on reasoning tasks`,`Compile and per-step mask costs, especially for large grammars`,`Providers support only a subset of JSON Schema`,`Truncation and refusals still produce unusable output`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use strict schemas`}),` for every machine-consumed output: extraction, classification, routing decisions, tool arguments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use regex or grammar constraints`}),` for IDs, dates, SQL subsets, DSLs and code templates on self-hosted models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use two-step (free answer, then constrained extraction)`}),` when the task needs open reasoning or long-form writing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skip constraints`}),` for human-facing prose, and be careful when a schema would force the model to fill fields it cannot know.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never skip validation`}),`, even with strict mode.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Generate the schema and validator from `,t.jsx(n.strong,{children:`one typed source`}),` (Pydantic, Zod).`]}),`
`,t.jsxs(n.li,{children:[`Order fields so `,t.jsx(n.strong,{children:`reasoning comes before decisions`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Always include `,t.jsx(n.strong,{children:`escape values`}),` and `,t.jsx(n.strong,{children:`nullable`}),` fields for unknowns.`]}),`
`,t.jsxs(n.li,{children:[`Check `,t.jsx(n.strong,{children:`finish reason and refusal`}),` before parsing.`]}),`
`,t.jsxs(n.li,{children:[`Classify failures and track `,t.jsx(n.strong,{children:`rates per failure kind`}),` per tool and model version.`]}),`
`,t.jsxs(n.li,{children:[`Cap repair attempts and define a `,t.jsx(n.strong,{children:`deterministic fallback`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Cache compiled grammars and keep schemas `,t.jsx(n.strong,{children:`stable`}),` so caches hit, including prompt caches.`]}),`
`,t.jsxs(n.li,{children:[`Re-run structured output evals after any `,t.jsx(n.strong,{children:`model, engine or schema`}),` change.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Believing `,t.jsx(n.strong,{children:`strict mode means correct`}),` and skipping semantic checks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Required fields without escape hatches`}),`, which teaches the model to hallucinate.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`max_tokens`}),` too low for the worst-case output, causing silent truncation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrying refusals`}),` in a loop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Huge schemas`}),` with dozens of optional nested objects, slow to compile and hard for the model.`]}),`
`,t.jsxs(n.li,{children:[`Relying on `,t.jsx(n.strong,{children:`unenforced keywords`}),` such as patterns or numeric ranges.`]}),`
`,t.jsx(n.li,{children:`Measuring only parse rate and declaring victory at "100 percent valid".`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strict structured outputs are standard`}),` across major hosted APIs and open engines, so "the model returned invalid JSON" is increasingly a configuration bug rather than a model problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Faster grammar engines`}),` such as XGrammar and llguidance bring mask computation down to a small fraction of decode time, even for full context-free grammars and large batches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grammars beyond JSON`}),`: engines increasingly accept regex, Lark-style or GBNF grammars for SQL, DSLs and code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured output with reasoning models`}),`: providers let models reason internally and then emit a constrained final answer, reducing the quality cost of strict formats.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool protocols`}),` such as MCP standardise tool schemas, making schema quality and argument validation a shared concern across agents.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Prompt-only JSON`,tagline:`Ask nicely`,points:[`No guarantees`,`Works with any API`,`Needs parsing and retries`,`Fine for prototypes`]},{title:`Constrained decoding`,tagline:`Mask invalid tokens`,points:[`Guaranteed syntax and schema`,`Needs engine or provider support`,`Can reduce quality if overused`,`Still needs semantic validation`]},{title:`Fine-tuning for format`,tagline:`Teach the shape`,points:[`Model learns the format natively`,`No runtime grammar cost`,`No hard guarantee`,`Pairs well with constraints`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Constrained decoding is a `,t.jsx(n.strong,{children:`form with fixed boxes and drop-down menus`}),` instead of a blank sheet of paper. The person filling it in cannot write in the margins or skip the date box, so every form can be scanned by a machine. But the form cannot stop them from picking the wrong option in a drop-down, writing a made-up account number, or running out of space in the last box. That is why someone still checks the form (validation) and sends it back with a note when it is wrong (repair).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How does strict JSON schema mode guarantee valid output?`,children:t.jsx(n.p,{children:`The schema is compiled into a grammar, a finite-state machine for bounded schemas or a pushdown automaton for nested or recursive ones. At each decode step the engine knows the current grammar state and computes a bitmask over the vocabulary: tokens whose characters would lead the automaton into a dead state are masked to negative infinity. Sampling then only picks among valid tokens. The engine also guarantees the end-of-sequence token is allowed only in accepting states. As long as generation finishes normally, the output parses and matches the schema.`})}),`
`,t.jsx(c,{q:`Why is mapping a grammar to tokens harder than to characters?`,children:t.jsx(n.p,{children:`Grammars are defined over characters but models emit multi-character tokens that can span grammar boundaries, such as a token containing a closing quote and a comma. For each state the engine must test whether a whole token's characters keep the automaton alive, across a vocabulary of a hundred thousand or more tokens. It must also avoid dead ends where a valid prefix cannot be completed with available tokens. Libraries precompute indexes from automaton states to valid tokens, and for context-free grammars separate tokens whose validity is independent of the stack from the few that need runtime checks.`})}),`
`,t.jsx(c,{q:`What is the performance cost of constrained decoding and how is it hidden?`,children:t.jsx(n.p,{children:`There is a compile cost per new schema and a per-step mask cost per sequence. Compilation is cached by schema hash. Mask computation runs on CPU and is overlapped with the GPU forward pass, so if it finishes within the step time it adds almost nothing. Fast libraries precompute most of the mask. Applying the mask is a cheap GPU operation. Constraints can even speed things up via jump-forward decoding, where forced continuations like fixed keys are appended without sampling, and by eliminating retries.`})}),`
`,t.jsx(c,{q:`Your outputs are 100 percent valid JSON but the downstream team still sees errors. Why?`,children:t.jsx(n.p,{children:`Constrained decoding guarantees syntax and schema shape, not content. Common causes: invented values in required fields because there was no way to say unknown, forced enum choices when none fit, cross-field contradictions, references to orders or users that do not exist, truncation when output hit max tokens, and refusals. Fix with nullable fields and escape values, reasoning-first field order, business-rule and reference validation, finish reason and refusal handling, and a bounded repair loop with metrics per failure kind.`})}),`
`,t.jsx(c,{q:`Can constrained decoding hurt answer quality? What do you do about it?`,children:t.jsx(n.p,{children:`Yes. Masking renormalises the distribution over allowed tokens, so if the model wanted to explain or hedge, it is pushed into tokens it found less likely, and unnatural token splits can appear. On reasoning tasks a terse schema with the answer first removes the space to think. Mitigations: put a reasoning or evidence field before the decision, allow escape values, keep schemas simple, or use two steps: generate a free-form answer, then extract structure with a constrained call. Measure strict and free variants on the same eval set.`})}),`
`,t.jsx(c,{q:`How would you make tool calling reliable for millions of calls a day?`,children:t.jsx(n.p,{children:`Layer it. Use strict tool schemas so names and arguments are always valid. Offer only the relevant tools per step with clear names. Validate arguments against business rules, permissions and real data before executing. Make tools idempotent with keys so retries are safe. Return structured errors the model can act on. Bound repair attempts and fall back deterministically. Track parse, schema, semantic, wrong-tool and fallback rates per tool and model version, alert on changes, and run tool-call regression evals on every prompt, schema or model update.`})}),`
`,t.jsx(c,{q:`How do you handle truncated structured output?`,children:t.jsx(n.p,{children:`Check the finish reason before parsing. If it is length, the output is a valid prefix but incomplete. Options: retry with a higher max tokens, reduce output size by bounding arrays and string lengths in the schema, split the task into smaller calls, or for streaming partial results parse incrementally and only use complete elements. Repairing by closing brackets is acceptable only when the missing part is genuinely optional, such as a list of items where completed items are still correct.`})}),`
`,t.jsx(c,{q:`When do you need a context-free grammar rather than a regex or FSM?`,children:t.jsx(n.p,{children:`When the output can nest without a fixed depth: recursive JSON schemas such as trees, arbitrary JSON objects, SQL with subqueries, code or DSLs with nested blocks. Regular languages cannot count matching brackets, so an FSM can only handle bounded nesting by unrolling it, which explodes in size. A CFG with a pushdown automaton tracks nesting on a stack. The cost is that valid tokens depend on the stack, so less can be precomputed, which is what libraries such as XGrammar and llguidance optimise.`})}),`
`,t.jsx(c,{q:`How would you design a schema for an LLM that decides refunds?`,children:t.jsx(n.p,{children:`A flat object generated from a typed model. Evidence quotes first, then the applicable policy rule as an enum with an unclear value, then the decision as an enum including escalate, then a nullable amount required only for approvals, then a needs-review flag. All keys required with nullable unions for strict mode, no extra properties, bounded arrays. Validation checks the amount does not exceed the order total, the order belongs to the customer, and the policy rule is consistent with the order date. Failures go through one repair attempt, then to a human queue.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Constrained decoding `,t.jsx(n.strong,{children:`masks invalid tokens at each step`}),` using a grammar compiled from your schema, regex or CFG, so output always has the right `,t.jsx(n.strong,{children:`shape`}),`. It costs a little compile and mask time that good engines hide behind the GPU step. It does not make output `,t.jsx(n.strong,{children:`correct`}),`: design schemas with reasoning first and escape values, check finish reason and refusals, validate business rules and references, repair with precise errors under a budget, and measure every failure kind as a rate.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};