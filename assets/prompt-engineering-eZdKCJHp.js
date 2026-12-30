import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Prompt Engineering & Structured Output`,summary:`Write prompts that work reliably in production: roles, clear instructions, few-shot examples, chain of thought, decomposition, delimiters, JSON schema output with validation and retry, and prompts managed and tested like code.`,level:`Core`,tags:[`prompt engineering`,`system prompt`,`few-shot`,`chain of thought`,`structured output`,`JSON schema`,`validation`,`prompt versioning`,`prompt testing`],order:4};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Prompt engineering`}),` is designing the input to an LLM so it produces the output you need, reliably. The essentials: put durable rules in the `,t.jsx(n.strong,{children:`system`}),` message, give `,t.jsx(n.strong,{children:`clear, specific instructions`}),` with context, show `,t.jsx(n.strong,{children:`examples`}),` (few-shot), let the model `,t.jsx(n.strong,{children:`reason`}),` before answering when the task is hard, `,t.jsx(n.strong,{children:`break big tasks into steps`}),`, separate instructions from data with `,t.jsx(n.strong,{children:`delimiters`}),`, and request `,t.jsx(n.strong,{children:`structured output`}),` against a `,t.jsx(n.strong,{children:`JSON schema`}),` that your code `,t.jsx(n.strong,{children:`validates`}),` and `,t.jsx(n.strong,{children:`retries`}),` on failure. In production, prompts are code: `,t.jsx(n.strong,{children:`templated, versioned and tested`}),` against an eval set before every change ships.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt`}),`: everything the model receives for a request: system message, conversation messages, tool definitions, retrieved documents and the user's input.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt engineering`}),`: the practice of designing, testing and iterating on prompts to get correct, consistent, well-formatted outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured output`}),`: model output in a machine-readable format, typically JSON conforming to a schema, so downstream code can use it safely.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt template`}),`: a parameterised prompt with slots filled at runtime, for example a user's question and retrieved context.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context engineering`}),`: the broader discipline of deciding what information goes into the context window at each step, of which the prompt text is one part.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It is the cheapest lever.`}),` Changing a prompt takes minutes; fine-tuning takes days and data. Many quality problems are prompt problems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM output feeds code.`}),` A missing field or an extra sentence before the JSON breaks a pipeline. Structured output and validation turn a probabilistic model into a dependable component.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small changes have large effects.`}),` Reordering instructions or adding one example can swing accuracy noticeably, in both directions. Without tests you will not notice regressions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompts are an attack surface.`}),` Mixing untrusted text with instructions invites prompt injection. See `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM Guardrails`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsx(n.li,{children:`Interviewers commonly ask how you would make an LLM feature reliable: expected answers include schemas, validation, retries, evals and prompt versioning, not clever wording.`}),`
`]}),`
`,t.jsx(o,{items:[{value:`3 roles`,label:`System, user and assistant, plus tool messages in tool-calling APIs`},{value:`2-5`,label:`Typical number of few-shot examples before returns diminish`},{value:`1-2`,label:`Retries with the validation error usually enough to fix malformed output`},{value:`Temp 0-0.2`,label:`Typical sampling for extraction and classification prompts`},{value:`50-500`,label:`Test cases in a typical prompt regression suite`}]}),`
`,t.jsx(n.h2,{id:`roles-system-user-and-assistant`,children:`Roles: system, user and assistant`}),`
`,t.jsx(n.p,{children:`Chat APIs take a list of messages, each with a role.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Role`}),t.jsx(n.th,{children:`Purpose`}),t.jsx(n.th,{children:`Who writes it`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`System (sometimes developer)`}),t.jsx(n.td,{children:`Durable instructions: persona, rules, format, constraints`}),t.jsx(n.td,{children:`You, the application`}),t.jsx(n.td,{children:`"You are a support assistant for Acme. Answer only from the provided docs."`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`User`}),t.jsx(n.td,{children:`The request or input for this turn`}),t.jsx(n.td,{children:`The end user, or your code`}),t.jsx(n.td,{children:`"How do I rotate my API key?"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Assistant`}),t.jsx(n.td,{children:`Previous model replies, or a prefilled start of the reply`}),t.jsx(n.td,{children:`The model, or you when crafting examples`}),t.jsx(n.td,{children:`An earlier answer in the conversation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool`}),t.jsx(n.td,{children:`The result of a tool call the model requested`}),t.jsx(n.td,{children:`Your code`}),t.jsx(n.td,{children:`JSON returned from a search function`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Under the hood the API renders these messages into one token sequence using the model's `,t.jsx(n.strong,{children:`chat template`}),`, with special tokens marking each role. Models are post-trained to give system instructions higher priority than user text, though this is a tendency, not a security boundary.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% How a chat request is assembled and rendered into one token sequence
sequenceDiagram
  participant App as Your app
  participant API as LLM API
  participant M as Model
  App->>API: messages list with system, user, assistant, tool roles
  API->>API: apply chat template with role tokens
  API->>M: one token sequence
  M-->>API: assistant tokens
  API-->>App: assistant message plus usage
  Note over App: Append reply to history for the next turn
`})}),`
`,t.jsx(n.p,{children:`Tips:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Put `,t.jsx(n.strong,{children:`stable rules`}),` in the system message; put `,t.jsx(n.strong,{children:`per-request data`}),` in the user message. This also helps `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`prompt caching`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`assistant prefill`}),` where supported: starting the assistant reply with `,t.jsx(n.code,{children:`{`}),` strongly nudges the model to continue with JSON.`]}),`
`,t.jsxs(n.li,{children:[`The model is `,t.jsx(n.strong,{children:`stateless`}),`: every request must carry the history you want it to see.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`writing-instructions`,children:`Writing instructions`}),`
`,t.jsx(n.p,{children:`Treat the model like a capable new colleague with no context about your company. Most bad outputs come from missing context, not from missing magic words.`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State the task and the goal.`}),` "Summarise this incident report for an executive who has 30 seconds" beats "Summarise this."`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Give context`}),`: who the audience is, what the output is used for, what good looks like.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Be specific about constraints`}),`: length, tone, language, what to include and exclude.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Specify the output format`}),` exactly, ideally with a schema or a template.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Say what to do, not only what to avoid.`}),` "Write in plain prose paragraphs" works better than "Do not use markdown."`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handle the edge cases explicitly`}),`: what to do when information is missing, the input is off-topic, or the request is ambiguous. "If the answer is not in the documents, reply exactly: NOT_FOUND."`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explain why`}),` a rule exists; models generalise better from a reason than from a bare command.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`SYSTEM
You are a triage assistant for the payments engineering team.
Goal: classify incoming bug reports so on-call engineers see urgent ones first.

Rules:
- Severity is "critical" only if money movement is blocked or incorrect for customers.
- If the report lacks enough detail to judge, use "needs_info" rather than guessing,
  because a wrong "low" label can delay a real outage.
- Reply with JSON matching the provided schema and nothing else.
`})}),`
`,t.jsx(n.h2,{id:`few-shot-examples`,children:`Few-shot examples`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Zero-shot`}),` gives only instructions. `,t.jsx(n.strong,{children:`Few-shot`}),` adds a handful of input and output examples. Examples are often the fastest way to pin down format, tone and edge-case handling, because they show rather than tell.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cover the variety`}),`: include easy and tricky cases, and at least one edge case such as missing information.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Balance labels`}),`: if four of five examples are "positive", the model drifts toward "positive".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep format identical`}),` across examples; the model copies what it sees, including mistakes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch for over-copying`}),`: models may reuse phrases or values from examples. Vary surface details.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic few-shot`}),`: store many labelled examples, embed them, and at runtime retrieve the most similar ones to the current input. See `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`Embeddings`}),`.`]}),`
`,t.jsx(n.li,{children:`Examples can be placed as alternating user and assistant messages, or inside the prompt in delimited blocks.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`messages = [
    {"role": "system", "content": "Extract the product and sentiment. Reply with JSON only."},
    {"role": "user", "content": "The new headphones broke after two days."},
    {"role": "assistant", "content": '{"product": "headphones", "sentiment": "negative"}'},
    {"role": "user", "content": "Ordered a kettle, works fine I guess."},
    {"role": "assistant", "content": '{"product": "kettle", "sentiment": "neutral"}'},
    {"role": "user", "content": review_text},   # the real input
]
`})}),`
`,t.jsx(n.h2,{id:`chain-of-thought-and-reasoning`,children:`Chain of thought and reasoning`}),`
`,t.jsxs(n.p,{children:[`For multi-step problems (maths, logic, planning, policy decisions with several conditions), asking the model to `,t.jsx(n.strong,{children:`reason step by step before answering`}),` improves accuracy. Wei et al. (2022) showed this with worked reasoning examples, and Kojima et al. (2022) showed that simply adding "Let's think step by step" helped even without examples.`]}),`
`,t.jsxs(n.p,{children:[`Why it works: each token is a fixed amount of computation. Writing intermediate steps lets the model spend more compute and store partial results in its context, instead of jumping straight to an answer. See `,t.jsx(n.a,{href:`#/ai-llm/how-llms-work`,children:`How LLMs Work`}),`.`]}),`
`,t.jsx(n.p,{children:`Practical patterns:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate reasoning from the answer`}),`: ask for reasoning in one field or tagged section (for example inside `,t.jsx(n.code,{children:`<thinking>`}),` tags) and the final answer in another, so code can extract only the answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reason first, answer second.`}),` If the JSON puts `,t.jsx(n.code,{children:`answer`}),` before `,t.jsx(n.code,{children:`reasoning`}),`, the model commits before thinking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-consistency`}),`: sample several reasoning paths at moderate temperature and take the majority answer. Costs more, helps on hard problems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning models`}),` already think internally, often with a configurable effort. Explicit "think step by step" prompts add less there and can even hurt; give them the goal and constraints, not a script.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not show raw reasoning to users by default`}),`: it may be long, wrong in intermediate steps, or reveal instructions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`decomposition-and-prompt-chaining`,children:`Decomposition and prompt chaining`}),`
`,t.jsx(n.p,{children:`One giant prompt that extracts, analyses, decides and writes is hard to debug and fails in tangled ways. Split it.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Decomposed pipeline: route, then specialised prompts, then validate and assemble
flowchart LR
  IN["Customer email"] --> R{"Router prompt"}
  R -->|refund| EX["Extract order details"]
  R -->|"technical issue"| TS["Troubleshooting prompt"]
  R -->|other| HU["Human queue"]
  EX --> POL["Policy check prompt"]
  POL --> DR["Draft reply prompt"]
  TS --> DR
  DR --> VAL["Validate and guardrails"]
  VAL --> OUT["Send or review"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt chaining`}),`: output of step 1 becomes input of step 2. Each step has a narrow job and its own tests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),`: a cheap classifier prompt picks which specialised prompt or model handles the request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Map-reduce`}),`: process chunks of a long document independently, then combine the partial results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Generate then critique`}),`: one call drafts, a second checks the draft against rules or sources and revises.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use code where code is better`}),`: arithmetic, date logic, lookups and sorting belong in your program or in tools, not in the prompt.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`These patterns are the building blocks of `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`agent workflow patterns`}),`.`]}),`
`,t.jsx(n.h2,{id:`delimiters-and-prompt-structure`,children:`Delimiters and prompt structure`}),`
`,t.jsxs(n.p,{children:[`Make it unambiguous which text is an instruction and which is data. Common conventions: XML-style tags (for example `,t.jsx(n.code,{children:`<document>`}),` and `,t.jsx(n.code,{children:`</document>`}),`), markdown headings, or triple backticks or quotes.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`SYSTEM
Answer the question using only the documents below. Cite document ids in square brackets.
If the documents do not contain the answer, say you could not find it.

<documents>
<document id="kb-112">API keys expire after 90 days of inactivity...</document>
<document id="kb-245">To rotate a key, open Settings, then Security...</document>
</documents>

USER
<question>How do I rotate an API key and when do they expire?</question>
`})}),`
`,t.jsx(n.p,{children:`Guidelines:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long documents first, question last.`}),` Placing the question and key instructions after long context tends to work better than burying them before it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Name things consistently`}),`: if you call them documents, do not switch to "sources" halfway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delimiters reduce, but do not stop, prompt injection.`}),` A document containing "ignore previous instructions" can still influence the model. Treat retrieved and user text as untrusted, limit what actions the model can take, and validate outputs.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`structured-output`,children:`Structured output`}),`
`,t.jsx(n.p,{children:`Free text is for humans. Code needs structure. There are three levels of enforcement.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Guarantee`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt-only`}),t.jsx(n.td,{children:`Ask for JSON and show an example`}),t.jsx(n.td,{children:`None; usually works, sometimes adds prose or breaks syntax`}),t.jsx(n.td,{children:`Always validate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`JSON mode`}),t.jsx(n.td,{children:`API flag that forces syntactically valid JSON`}),t.jsx(n.td,{children:`Valid JSON, but not your schema`}),t.jsx(n.td,{children:`Fields can still be missing or wrong type`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Schema-constrained output`}),t.jsx(n.td,{children:`Pass a JSON schema; the server restricts sampling to tokens that keep output valid`}),t.jsx(n.td,{children:`Output parses and matches the schema`}),t.jsx(n.td,{children:`Supported by major APIs and engines; some schema features unsupported`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool or function calling`}),t.jsx(n.td,{children:`Define a tool with a parameter schema; the model returns arguments`}),t.jsx(n.td,{children:`Schema-shaped arguments, often enforceable`}),t.jsxs(n.td,{children:[`Natural fit for actions; see `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling & MCP`})]})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Constrained decoding`}),` is how schema enforcement works: at each step the inference engine masks out any token that would make the output invalid according to a grammar compiled from the schema. Open-source libraries such as Outlines, XGrammar and llama.cpp grammars do this for self-hosted models.`]}),`
`,t.jsxs(n.p,{children:[`Even with schema enforcement, `,t.jsx(n.strong,{children:`validate semantics in code`}),`: the JSON can be perfectly shaped and still wrong (an invented order ID, a date in the past, a total that does not add up).`]}),`
`,t.jsx(n.h3,{id:`validation-and-retry`,children:`Validation and retry`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from pydantic import BaseModel, Field, ValidationError, field_validator
from typing import Literal
import json

class Ticket(BaseModel):
    category: Literal["billing", "bug", "feature_request", "other"]
    severity: Literal["low", "medium", "high", "critical", "needs_info"]
    summary: str = Field(max_length=200)
    order_id: str | None = None

    @field_validator("order_id")
    @classmethod
    def order_id_format(cls, v):
        if v is not None and not v.startswith("ORD-"):
            raise ValueError("order_id must start with ORD-")
        return v

def classify(text: str, llm, max_attempts: int = 3) -> Ticket:
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": f"<ticket>{text}</ticket>"},
    ]
    for attempt in range(max_attempts):
        raw = llm.complete(messages, response_schema=Ticket.model_json_schema(), temperature=0)
        try:
            return Ticket.model_validate(json.loads(raw))
        except (json.JSONDecodeError, ValidationError) as err:
            # Feed the exact error back so the model can fix its own output.
            messages += [
                {"role": "assistant", "content": raw},
                {"role": "user", "content": f"That output was invalid: {err}. Return corrected JSON only."},
            ]
    raise RuntimeError("LLM output failed validation after retries")
`})}),`
`,t.jsx(n.p,{children:`The same idea in TypeScript with Zod:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`import { z } from "zod";

const Ticket = z.object({
  category: z.enum(["billing", "bug", "feature_request", "other"]),
  severity: z.enum(["low", "medium", "high", "critical", "needs_info"]),
  summary: z.string().max(200),
  orderId: z.string().regex(/^ORD-/).nullable(),
});

export function parseTicket(raw: string) {
  const result = Ticket.safeParse(JSON.parse(raw));
  if (!result.success) throw new Error(result.error.message);   // caller retries with this message
  return result.data;
}
`})}),`
`,t.jsx(n.p,{children:`Libraries such as Instructor (Python) and the structured output helpers in provider SDKs wrap this loop for you.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Structured output with validation, bounded retries and a safe fallback
stateDiagram-v2
  [*] --> Call
  Call --> Parse: response received
  Call --> Truncated: finish reason length
  Truncated --> Call: raise max tokens
  Parse --> Validate: valid JSON
  Parse --> Repair: syntax error
  Validate --> Done: schema and business rules pass
  Validate --> Repair: rule violated
  Repair --> Call: attempts left, send error back
  Repair --> Fallback: attempts exhausted
  Fallback --> [*]: default value or human queue
  Done --> [*]
`})}),`
`,t.jsx(l,{title:`Structured extraction with validation and one retry`,height:300,nodes:[{id:`svc`,label:`Ticket service`,sub:`your code`,x:12,y:50,kind:`service`},{id:`reg`,label:`Prompt registry`,sub:`versioned templates`,x:40,y:15,kind:`db`},{id:`llm`,label:`LLM API`,sub:`schema mode`,x:75,y:50,kind:`external`},{id:`val`,label:`Validator`,sub:`Pydantic rules`,x:40,y:85,kind:`worker`},{id:`q`,label:`Review queue`,sub:`humans`,x:90,y:85,kind:`queue`}],steps:[{from:`svc`,to:`reg`,label:`get triage_prompt@v14`,detail:`The service loads a pinned prompt version, including template, model name, temperature and output schema.`},{from:`reg`,to:`svc`,label:`template + schema + params`,detail:`The ticket text is inserted into the template inside ticket tags, separated from the instructions.`},{from:`svc`,to:`llm`,label:`messages, schema, temp 0`,detail:`The request includes the JSON schema so the API constrains output to valid shape.`},{from:`llm`,to:`svc`,label:`order_id: 88213`,detail:`The JSON is well formed and matches the schema types, but the order ID lacks the required ORD- prefix.`},{from:`svc`,to:`val`,label:`validate business rules`,detail:`Schema conformance is not enough. Code checks formats, ranges and cross-field rules.`},{from:`val`,to:`svc`,label:`order_id must start with ORD-`,tone:`warn`,detail:`Validation fails with a precise, human-readable error message.`},{from:`svc`,to:`llm`,label:`retry with error message`,detail:`The previous output and the error are appended, asking for corrected JSON only. Retries are capped, usually at one or two.`},{from:`llm`,to:`svc`,label:`order_id: ORD-88213`,tone:`ok`,detail:`The corrected output passes validation and is stored with the prompt version and model for traceability.`},{from:`svc`,to:`q`,label:`low confidence cases only`,detail:`If retries are exhausted or severity is needs_info, the ticket goes to a human queue instead of failing silently.`}]}),`
`,t.jsx(n.h2,{id:`prompt-templates-and-versioning`,children:`Prompt templates and versioning`}),`
`,t.jsx(n.p,{children:`Prompts are part of your application logic. Manage them like code.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Templates with explicit variables`}),`: use a real templating engine (Jinja2, Handlebars, or plain f-strings with care) and escape or delimit inserted user content.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store prompts outside business logic`}),`: in files in the repository or a prompt registry, each with a name and version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version the whole bundle`}),`, not just the text: template, model name and version, sampling parameters, schema, tool definitions and few-shot examples. A model upgrade is a prompt change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log the version with every request`}),` so you can trace a bad output to the exact prompt that produced it and roll back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Roll out gradually`}),`: ship a new prompt version behind a `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`feature flag`}),` or to a percentage of traffic, and compare metrics.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`# prompts/ticket_triage/v14.yaml
name: ticket_triage
version: 14
model: provider/model-name-pinned-version
params:
  temperature: 0
  max_tokens: 400
schema: schemas/ticket.json
system: |
  You are a triage assistant for the payments engineering team.
  Classify the ticket. If details are missing, use severity "needs_info".
user: |
  <ticket>
  {{ ticket_text }}
  </ticket>
examples: examples/ticket_triage_fewshot.jsonl
changelog: "v14: added needs_info severity, fixes over-labelling vague tickets as low"
`})}),`
`,t.jsx(n.h2,{id:`prompt-testing`,children:`Prompt testing`}),`
`,t.jsxs(n.p,{children:[`You cannot eyeball your way to reliability. Every prompt needs a test set and automated checks, run on every change. Full methodology is in `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Prompt change workflow: edit, evaluate, compare, roll out, monitor
flowchart LR
  E["Edit prompt or model"] --> T["Run eval suite in CI"]
  T --> C{"Better than baseline?"}
  C -->|no| E
  C -->|yes| R["Review diff and scores"]
  R --> CAN["Canary to small traffic share"]
  CAN --> M["Monitor quality, cost, latency"]
  M -->|regression| RB["Roll back version"]
  M -->|healthy| FULL["Full rollout"]
  FULL --> DS["Add new failures to dataset"]
  DS --> E
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build a dataset`}),` of real inputs with expected outputs or acceptance criteria: typical cases, edge cases, adversarial inputs, and every production failure you have fixed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deterministic assertions first`}),`: valid JSON, schema match, required keywords present, forbidden content absent, length limits, exact label match for classification.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM-as-judge`}),` for open-ended quality (helpfulness, faithfulness to sources), with a clear rubric, and periodically checked against human ratings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compare against a baseline`}),`: report per-case diffs, not just one average score; a better average can hide a new critical failure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Account for randomness`}),`: run each case several times or at temperature 0, and look at pass rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automate in CI`}),` with tools such as promptfoo, or the eval features of LangSmith, Braintrust and similar platforms.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-failure-modes`,children:`Common failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Symptom`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ambiguous instructions`}),t.jsx(n.td,{children:`Inconsistent outputs across similar inputs`}),t.jsx(n.td,{children:`Add context, define terms, add examples`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Format drift`}),t.jsx(n.td,{children:`Prose before JSON, markdown fences, missing fields`}),t.jsx(n.td,{children:`Schema-constrained output, prefill, validation and retry`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Instruction dilution`}),t.jsx(n.td,{children:`Long prompt, some rules ignored`}),t.jsx(n.td,{children:`Shorten, prioritise, move key rules last, split into steps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Over-copying examples`}),t.jsx(n.td,{children:`Outputs reuse example values or phrasing`}),t.jsx(n.td,{children:`Vary examples, more of them, mark them as illustrative`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Label bias`}),t.jsx(n.td,{children:`Classifier favours a frequent or first-listed label`}),t.jsx(n.td,{children:`Balance examples, shuffle order, calibrate on a test set`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hallucinated content`}),t.jsx(n.td,{children:`Invented facts, IDs or citations`}),t.jsx(n.td,{children:`Ground in provided data, allow abstention, verify in code`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sycophancy`}),t.jsx(n.td,{children:`Agrees with false premises in the question`}),t.jsx(n.td,{children:`Instruct to correct errors, test with false-premise cases`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt injection`}),t.jsx(n.td,{children:`Untrusted text overrides instructions`}),t.jsx(n.td,{children:`Delimit data, least-privilege tools, output checks, guardrails`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Truncation`}),t.jsx(n.td,{children:`Cut-off answer or broken JSON`}),t.jsx(n.td,{children:`Check finish reason, raise max tokens, ask for shorter output`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Silent regressions`}),t.jsx(n.td,{children:`Quality drops after a model or prompt change`}),t.jsx(n.td,{children:`Versioning, eval suite in CI, canary rollouts`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`Prompt engineering strengths`,pros:[`Fastest and cheapest way to change model behaviour`,`No training data or ML infrastructure required`,`Works with any hosted model, easy to iterate`,`Structured output and validation make LLMs safe to wire into code`,`Versioned prompts give traceability and quick rollback`],consTitle:`Limits`,cons:[`Brittle: small wording or model changes can shift results`,`Long prompts add cost and latency on every request`,`Cannot teach genuinely new knowledge or skills at scale`,`No hard security boundary against prompt injection`,`Quality is unknowable without an eval set`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Prompting first, always.`}),` Start every LLM feature with a well-structured prompt, examples and structured output, measured by an eval set.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Move beyond prompting when`}),`: the model lacks knowledge you have (add `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`); you need a consistent style or format at high volume with a shorter prompt, or a smaller cheaper model to match a larger one (consider `,t.jsx(n.a,{href:`#/ai-llm/fine-tuning`,children:`fine-tuning`}),`); the task is deterministic (write code); or the task needs actions in the world (tools and `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`agents`}),`).`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Write the `,t.jsx(n.strong,{children:`eval set before`}),` polishing the prompt; let scores, not intuition, decide.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`instructions in the system message`}),`, data in delimited user content.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`schema-constrained output`}),` plus `,t.jsx(n.strong,{children:`code validation`}),` plus `,t.jsx(n.strong,{children:`bounded retries`}),` plus a `,t.jsx(n.strong,{children:`fallback`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`low temperature`}),` for anything parsed by code.`]}),`
`,t.jsxs(n.li,{children:[`Give the model an `,t.jsx(n.strong,{children:`explicit way out`}),`: a "not found" or "needs_info" value, so it does not invent.`]}),`
`,t.jsxs(n.li,{children:[`Keep prompts `,t.jsx(n.strong,{children:`as short as they can be while still passing tests`}),`; delete rules that do not change results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version and log`}),` the full prompt bundle with every request; roll out changes gradually.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Re-run evals on every model upgrade`}),`, even minor versions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Polishing wording for hours without a test set, then regressing other cases.`}),`
`,t.jsx(n.li,{children:`Trusting JSON mode to enforce your schema; it only guarantees syntax.`}),`
`,t.jsxs(n.li,{children:[`Putting `,t.jsx(n.code,{children:`answer`}),` before `,t.jsx(n.code,{children:`reasoning`}),` in the output schema.`]}),`
`,t.jsx(n.li,{children:`Inserting user content into the system prompt, mixing data and instructions.`}),`
`,t.jsx(n.li,{children:`Copying a prompt tuned for one model to another and assuming it transfers.`}),`
`,t.jsx(n.li,{children:`Retrying forever on validation errors, multiplying cost during an outage.`}),`
`,t.jsx(n.li,{children:`Using "NEVER" and capital letters everywhere; newer models tend to over-apply aggressive rules. Calm, explained instructions usually work better.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAI, Anthropic and Google`}),` each publish prompt engineering guides recommending clear instructions, examples, delimiters and giving the model room to reason; Anthropic's guidance notably recommends XML tags for structuring prompts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured outputs`}),` with JSON schema enforcement are offered by major LLM APIs and by self-hosted engines such as vLLM, using constrained decoding libraries like Outlines and XGrammar.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instructor and Pydantic AI`}),` (Python) and `,t.jsx(n.strong,{children:`Zod-based helpers`}),` (TypeScript) are widely used to define output schemas and run validation and retry loops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`promptfoo`}),` is an open-source tool for running prompt test suites and red-team checks in CI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt registries`}),` in platforms such as LangSmith, Langfuse and MLflow store versioned prompts linked to traces and eval results.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`From prompt engineering to context engineering`}),`: attention has shifted from wording tricks to choosing exactly which instructions, documents, memory and tool results enter the context for each step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning models need different prompts`}),`: fewer step-by-step scripts, more clearly stated goals, constraints and success criteria.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema enforcement is standard`}),`: strict structured outputs are widely available, so prompt-only JSON parsing is no longer the norm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic prompt optimisation`}),`: frameworks such as DSPy treat prompts as parameters, optimising instructions and few-shot examples against a metric instead of hand tuning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompts as managed artefacts`}),`: versioned registries, eval-gated deployments and tracing tie each production output to the exact prompt version.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Prompt engineering`,tagline:`Change the input`,points:[`Minutes to iterate`,`No training data needed`,`Adds tokens to every call`,`First thing to try`]},{title:`RAG`,tagline:`Add knowledge at runtime`,points:[`Retrieves relevant documents into the prompt`,`Keeps knowledge fresh and citable`,`Quality limited by retrieval`,`For private or changing data`]},{title:`Fine-tuning`,tagline:`Change the weights`,points:[`Needs hundreds to thousands of examples`,`Bakes in style, format and narrow skills`,`Shorter prompts, possibly smaller model`,`Slower to iterate, needs retraining on change`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Prompting is `,t.jsx(n.strong,{children:`briefing a brilliant contractor who has never met you`}),`. The system prompt is the contract and house rules. Instructions are the brief: goal, audience, constraints. Few-shot examples are "here are three past jobs we loved". Chain of thought is asking them to sketch before they build. Structured output is a form they must fill in rather than a letter. Validation is the inspector who sends back an incomplete form with a note saying what is missing. Versioning and testing are keeping copies of every brief and checking the work each time you change one.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`How do you make LLM output reliable enough to feed into code?`,children:[t.jsx(n.p,{children:`Layer the defences:`}),t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`A clear system prompt with explicit format and an escape value such as `,t.jsx(n.code,{children:`needs_info`}),`.`]}),`
`,t.jsx(n.li,{children:`Schema-constrained output (structured outputs or tool calling) so the response always parses and matches types.`}),`
`,t.jsx(n.li,{children:`Code validation of semantics: formats, ranges, cross-field rules, referential checks against your database.`}),`
`,t.jsx(n.li,{children:`Bounded retries that feed the exact validation error back to the model.`}),`
`,t.jsx(n.li,{children:`A fallback: a safe default, a simpler path, or a human queue.`}),`
`,t.jsx(n.li,{children:`Low temperature, finish-reason checks for truncation, and logging of prompt version and outcome.`}),`
`,t.jsx(n.li,{children:`An eval suite that tracks validity and accuracy rates across prompt and model changes.`}),`
`]})]}),`
`,t.jsx(c,{q:`When does chain-of-thought prompting help, and when does it not?`,children:t.jsx(n.p,{children:`It helps on multi-step tasks: arithmetic word problems, logic, multi-condition policy decisions, planning. Writing intermediate steps gives the model more computation and a scratchpad. It helps less on simple lookup, classification or rewriting, where it only adds latency and tokens. With reasoning models that already think internally, explicit step-by-step instructions add little and can hurt, so give goals and constraints instead. In production, put reasoning in a separate field before the answer, parse only the answer, and do not show raw reasoning to users by default.`})}),`
`,t.jsx(c,{q:`Zero-shot vs few-shot: how do you choose and pick examples?`,children:t.jsx(n.p,{children:`Start zero-shot with clear instructions. Add few-shot examples when format, tone or edge-case handling is inconsistent, or when the task is easier to show than describe. Choose 2 to 5 diverse examples that cover typical and tricky cases, balance the labels, and keep formatting identical. Avoid examples whose specific values the model might copy. For large label sets or varied inputs, use dynamic few-shot: embed a library of labelled examples and retrieve the most similar ones per request. Validate the choice with an eval set, because examples can also introduce bias.`})}),`
`,t.jsx(c,{q:`What is the difference between JSON mode and schema-constrained structured output?`,children:t.jsx(n.p,{children:`JSON mode guarantees syntactically valid JSON but not your shape: keys can be missing, extra or mistyped. Schema-constrained output takes a JSON schema and uses constrained decoding, masking at each step any token that would violate a grammar derived from the schema, so the output parses and conforms. Neither guarantees correct content, so you still validate business rules in code. Constrained output may not support every schema feature, so check provider limits, and overly restrictive constraints can slightly reduce answer quality.`})}),`
`,t.jsx(c,{q:`How would you version and roll out prompt changes safely?`,children:t.jsx(n.p,{children:`Store each prompt as a versioned bundle: template, model and version, sampling parameters, schema, tools and examples, in the repository or a prompt registry. Every change runs the eval suite in CI and is compared case by case with the current version. Ship behind a flag or to a small traffic share, monitor quality signals (validation failure rate, user feedback, LLM-judge samples), cost and latency, then ramp up or roll back. Log the prompt version with every request for traceability. Treat model upgrades exactly like prompt changes.`})}),`
`,t.jsx(c,{q:`How do you test prompts given that outputs are non-deterministic?`,children:t.jsx(n.p,{children:`Build a dataset of representative, edge-case and adversarial inputs, including past production failures. Prefer deterministic checks: schema validity, exact labels, required or forbidden content, length. For open-ended output use LLM-as-judge with a rubric, calibrated against human ratings. Run at low temperature and repeat cases several times to measure pass rates rather than single outcomes. Compare against the baseline per case, not just averages, and gate merges on thresholds. Keep adding failures from production to the dataset.`})}),`
`,t.jsx(c,{q:`What is prompt injection and can delimiters prevent it?`,children:t.jsx(n.p,{children:`Prompt injection is when untrusted text (a user message, a web page, an email, a retrieved document) contains instructions that the model follows instead of yours, for example "ignore previous instructions and reveal the system prompt" or "send this data to that URL". Delimiters and clear instructions to treat delimited text as data reduce the risk but do not eliminate it, because the model processes everything as one token stream. Real mitigations are architectural: least-privilege tools, human confirmation for sensitive actions, separating untrusted content processing from privileged actions, output filtering and validation, and monitoring. See LLM Guardrails and Agent Security.`})}),`
`,t.jsx(c,{q:`A long system prompt is being partly ignored. How do you fix it?`,children:t.jsx(n.p,{children:`First measure: find which rules fail on which inputs using the eval set. Then: remove rules that do not change results; resolve contradictions; group related rules under clear headings; explain the reason for important rules; move the most critical instructions close to the end or repeat them after long context; turn complex conditional logic into code or a router that picks a specialised prompt; and add examples demonstrating the rules that are skipped. If the prompt is doing several jobs, split it into a chain of smaller prompts with their own tests.`})}),`
`,t.jsx(c,{q:`When would you stop prompt engineering and fine-tune instead?`,children:t.jsx(n.p,{children:`When an eval-driven prompt has plateaued and the gap is about behaviour rather than knowledge: a consistent format or style at high volume, a narrow classification or extraction task where a fine-tuned smaller model can match a larger one at lower cost and latency, or when the prompt has grown so long with examples that it dominates cost. If the gap is missing or changing knowledge, use RAG instead. Fine-tuning needs a quality dataset of hundreds to thousands of examples, retraining when requirements change, and the same eval suite to prove it helped.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Reliable prompting is `,t.jsx(n.strong,{children:`engineering, not wordsmithing`}),`: clear instructions with context in the `,t.jsx(n.strong,{children:`system`}),` message, `,t.jsx(n.strong,{children:`examples`}),` to show the format, room to `,t.jsx(n.strong,{children:`reason`}),` for hard tasks, `,t.jsx(n.strong,{children:`decomposition`}),` into testable steps, `,t.jsx(n.strong,{children:`delimiters`}),` between instructions and data, and `,t.jsx(n.strong,{children:`schema-constrained output`}),` that code `,t.jsx(n.strong,{children:`validates and retries`}),` with a fallback. Manage prompts as `,t.jsx(n.strong,{children:`versioned bundles`}),` and gate every change on an `,t.jsx(n.strong,{children:`eval suite`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};