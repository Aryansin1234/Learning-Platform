import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Tool Calling & MCP`,summary:`How function calling really works, parallel calls, designing tools models use well, the Model Context Protocol (hosts, clients, servers, transports, auth), writing an MCP server, permissions, and scaling to many tools.`,level:`Intermediate`,tags:[`tool calling`,`function calling`,`MCP`,`Model Context Protocol`,`JSON Schema`,`JSON-RPC`,`tool design`,`permissions`],order:2};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Tool calling`}),` lets a model ask your application to run a function. You send tool `,t.jsx(n.strong,{children:`schemas`}),` (name, description, JSON Schema for arguments); the model replies with a structured `,t.jsx(n.strong,{children:`tool call`}),`; `,t.jsx(n.strong,{children:`your code`}),` executes it and sends the `,t.jsx(n.strong,{children:`result`}),` back; the model continues. The model never runs anything itself. The `,t.jsx(n.strong,{children:`Model Context Protocol (MCP)`}),` standardizes the plumbing: tools, data and prompts live in `,t.jsx(n.strong,{children:`MCP servers`}),`, and any MCP-capable `,t.jsx(n.strong,{children:`host`}),` (chat app, IDE, agent) can connect to them over `,t.jsx(n.strong,{children:`stdio`}),` or `,t.jsx(n.strong,{children:`HTTP`}),`. Good tools have clear names, precise descriptions, strict schemas, helpful errors and safe retry behaviour.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool (function) calling`}),`: a model capability where, given tool definitions, the model can output a request to invoke a tool with specific arguments instead of, or alongside, plain text.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool schema`}),`: the contract for one tool: a `,t.jsx(n.code,{children:`name`}),`, a natural-language `,t.jsx(n.code,{children:`description`}),`, and a JSON Schema describing its parameters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool result`}),`: the output your application returns to the model, tied to the call by an ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model Context Protocol (MCP)`}),`: an open protocol, introduced by Anthropic in November 2024 and since adopted by many vendors and tools, that defines how AI applications discover and use external tools, data (resources) and prompt templates through a common client-server interface based on JSON-RPC 2.0.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Tool calling is the `,t.jsx(n.strong,{children:`mechanism`}),` inside one model API. MCP is the `,t.jsx(n.strong,{children:`integration standard`}),` that makes tools portable across applications, the way USB made peripherals portable across computers.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agents are tool loops`}),`: without tool calling there is no agent, just a chatbot. See `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`What AI Agents Are`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grounding`}),`: tools fetch live, authoritative data instead of relying on what the model memorized.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Actions`}),`: tools let the model create tickets, send messages, edit code and query databases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The N times M problem`}),`: without a standard, every app writes its own integration for every service. MCP turns it into N plus M: each service ships one server, each app implements one client.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security boundary`}),`: the tool layer is where permissions, approvals and auditing are enforced.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-function-calling-works`,children:`How function calling works`}),`
`,t.jsx(n.h3,{id:`the-round-trip`,children:`The round trip`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Tool calling round trip: the model asks, the app executes
sequenceDiagram
  autonumber
  participant U as User
  participant A as App
  participant M as Model API
  participant T as Tool or API
  U->>A: What is the weather in Paris?
  A->>M: messages + tools schema list
  M-->>A: tool_call get_weather city=Paris id=c1
  A->>A: validate args and check permission
  A->>T: GET weather for Paris
  T-->>A: 18 C, cloudy
  A->>M: messages + tool_result for c1
  M-->>A: It is 18 C and cloudy in Paris
  A-->>U: final answer
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Define tools`}),`: the app sends tool schemas with the request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model decides`}),`: based on the conversation and descriptions, the model either answers or emits one or more tool calls. It is trained to produce arguments that match the schema.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`App executes`}),`: your code parses the call, validates arguments, checks permissions, runs the function, and handles errors and timeouts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Return the result`}),`: the app appends a tool-result message linked by the call ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model continues`}),`: it may call more tools or produce the final answer.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`a-tool-schema`,children:`A tool schema`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "name": "search_orders",
  "description": "Search a customer's orders. Use when the user asks about order status, delivery or returns. Returns at most 10 orders, newest first.",
  "input_schema": {
    "type": "object",
    "properties": {
      "customer_id": { "type": "string", "description": "Internal customer ID, for example C-88213" },
      "status": { "type": "string", "enum": ["pending", "shipped", "delivered", "returned"] },
      "since": { "type": "string", "format": "date", "description": "Only orders on or after this date (YYYY-MM-DD)" }
    },
    "required": ["customer_id"],
    "additionalProperties": false
  }
}
`})}),`
`,t.jsxs(n.p,{children:[`Field names differ slightly between providers (for example `,t.jsx(n.code,{children:`input_schema`}),` in Anthropic's API, `,t.jsx(n.code,{children:`parameters`}),` in OpenAI's function format), but every major API uses JSON Schema for arguments.`]}),`
`,t.jsx(n.h3,{id:`calling-a-model-with-tools`,children:`Calling a model with tools`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import anthropic, json

client = anthropic.Anthropic()
tools = [{
    "name": "get_weather",
    "description": "Get current weather for a city. Returns temperature in Celsius and conditions.",
    "input_schema": {
        "type": "object",
        "properties": {"city": {"type": "string"}},
        "required": ["city"],
    },
}]

messages = [{"role": "user", "content": "Weather in Paris and Tokyo?"}]
resp = client.messages.create(model=MODEL, max_tokens=1024, tools=tools, messages=messages)

messages.append({"role": "assistant", "content": resp.content})
results = []
for block in resp.content:
    if block.type == "tool_use":
        data = get_weather(**block.input)               # your code runs the tool
        results.append({"type": "tool_result", "tool_use_id": block.id, "content": json.dumps(data)})

messages.append({"role": "user", "content": results})
final = client.messages.create(model=MODEL, max_tokens=1024, tools=tools, messages=messages)
print(final.content[0].text)
`})}),`
`,t.jsx(n.h3,{id:`controlling-tool-choice-and-output`,children:`Controlling tool choice and output`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool choice`}),`: most APIs let you say `,t.jsx(n.code,{children:`auto`}),` (model decides), `,t.jsx(n.code,{children:`required`}),` or `,t.jsx(n.code,{children:`any`}),` (must call some tool), a `,t.jsx(n.strong,{children:`specific`}),` tool (forced), or `,t.jsx(n.code,{children:`none`}),`. Forcing a tool is a reliable way to get `,t.jsx(n.strong,{children:`structured output`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strict schemas`}),`: some providers offer a strict or constrained-decoding mode that guarantees arguments match the schema. Without it, validate anyway.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Errors as results`}),`: return failures as a tool result (often with an error flag) so the model can recover, rather than throwing and ending the run.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`parallel-tool-calls`,children:`Parallel tool calls`}),`
`,t.jsxs(n.p,{children:[`A model can return `,t.jsx(n.strong,{children:`several tool calls in one turn`}),` when they are independent: weather for Paris and Tokyo, or reading three files. The app runs them concurrently and returns all results in the next message.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Cuts latency: one model round trip instead of three.`}),`
`,t.jsx(n.li,{children:`Requires the app to match each result to its call ID.`}),`
`,t.jsxs(n.li,{children:[`Unsafe when calls have `,t.jsx(n.strong,{children:`ordering dependencies`}),` or shared side effects; several APIs let you disable parallel calls (for example a `,t.jsx(n.code,{children:`parallel_tool_calls`}),` flag in OpenAI's API).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import asyncio

async def run_calls(calls):
    async def one(call):
        try:
            out = await asyncio.wait_for(TOOLS[call.name](**call.args), timeout=15)
            return {"id": call.id, "content": out}
        except Exception as exc:
            return {"id": call.id, "content": f"Error: {exc}", "is_error": True}
    return await asyncio.gather(*(one(c) for c in calls))
`})}),`
`,t.jsx(n.h2,{id:`tool-design-guidelines`,children:`Tool design guidelines`}),`
`,t.jsxs(n.p,{children:[`Models read your tool definitions the way a new engineer reads API docs. Most tool-use failures come from `,t.jsx(n.strong,{children:`unclear tools`}),`, not weak models.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Do`}),t.jsx(n.th,{children:`Avoid`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Name`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`search_orders`}),`, `,t.jsx(n.code,{children:`create_ticket`}),`: verb plus noun, unique, namespaced if many (`,t.jsx(n.code,{children:`github_create_issue`}),`)`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`do_action`}),`, `,t.jsx(n.code,{children:`helper2`}),`, near-duplicates`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Description`}),t.jsx(n.td,{children:`What it does, when to use it, when not to, what it returns, limits`}),t.jsx(n.td,{children:`One vague line`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parameters`}),t.jsx(n.td,{children:`Few, typed, enums for fixed choices, examples and formats in descriptions`}),t.jsx(n.td,{children:`Free-form strings for structured data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Granularity`}),t.jsx(n.td,{children:`One clear job per tool, matched to how a person would do the task`}),t.jsx(n.td,{children:`Thin wrappers over every REST endpoint`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output`}),t.jsx(n.td,{children:`Concise, relevant fields, human-readable IDs, pagination`}),t.jsx(n.td,{children:`Huge raw JSON, opaque UUIDs only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Errors`}),t.jsx(n.td,{children:`Actionable: "customer_id must look like C-12345; use find_customer first"`}),t.jsx(n.td,{children:`Stack traces, bare "400"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Side effects`}),t.jsx(n.td,{children:`Idempotent where possible, idempotency keys for writes, dry-run options`}),t.jsx(n.td,{children:`Blind retries that double-charge`})]})]})]}),`
`,t.jsx(n.p,{children:`Further guidance:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Design for the task, not the API`}),`: one `,t.jsx(n.code,{children:`schedule_meeting`}),` tool that checks availability and books is better than making the model chain `,t.jsx(n.code,{children:`list_calendars`}),`, `,t.jsx(n.code,{children:`get_free_busy`}),` and `,t.jsx(n.code,{children:`create_event`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Return what the model needs next`}),`: include IDs it will pass to the next tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Truncate and paginate`}),`: large outputs waste context and bury the signal. Offer `,t.jsx(n.code,{children:`page`}),` and `,t.jsx(n.code,{children:`limit`}),`, or a summary mode.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency`}),`: agents retry. A write tool should accept an idempotency key or be naturally idempotent (set status to X rather than toggle). See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mark risk`}),`: label which tools are read-only and which are destructive so the host can apply approvals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test with evals`}),`: run real tasks and read the transcripts; tool descriptions are prompts and deserve iteration.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`model-context-protocol-mcp`,children:`Model Context Protocol (MCP)`}),`
`,t.jsx(n.h3,{id:`architecture-hosts-clients-servers`,children:`Architecture: hosts, clients, servers`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One host runs one MCP client per server connection
flowchart LR
  subgraph HOST["Host application (IDE, chat app, agent)"]
    LLM["Model"]
    C1["MCP client 1"]
    C2["MCP client 2"]
    C3["MCP client 3"]
  end
  C1 -->|stdio| S1["Filesystem server (local process)"]
  C2 -->|stdio| S2["Git server (local process)"]
  C3 -->|"Streamable HTTP + OAuth"| S3["Remote SaaS server"]
  S3 --> API[("SaaS API")]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Host`}),`: the user-facing application that contains the model and decides what to expose and approve (a desktop chat app, an IDE, a custom agent).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client`}),`: a component inside the host that holds a `,t.jsx(n.strong,{children:`one-to-one connection`}),` with a single server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server`}),`: a program that exposes capabilities: a GitHub server, a Postgres server, a filesystem server, your internal ticketing server.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Messages are `,t.jsx(n.strong,{children:`JSON-RPC 2.0`}),`. A connection starts with an `,t.jsx(n.code,{children:`initialize`}),` handshake where both sides declare protocol version and capabilities, then the client discovers what the server offers.`]}),`
`,t.jsx(n.h3,{id:`server-primitives`,children:`Server primitives`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Primitive`}),t.jsx(n.th,{children:`Controlled by`}),t.jsx(n.th,{children:`What it is`}),t.jsx(n.th,{children:`Key methods`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tools`}),t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Functions the model can call, with JSON Schema inputs`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`tools/list`}),`, `,t.jsx(n.code,{children:`tools/call`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Resources`}),t.jsx(n.td,{children:`Application`}),t.jsx(n.td,{children:`Read-only data identified by URI (files, rows, docs) the host can attach to context`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`resources/list`}),`, `,t.jsx(n.code,{children:`resources/read`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompts`}),t.jsx(n.td,{children:`User`}),t.jsx(n.td,{children:`Reusable prompt templates with arguments, often surfaced as slash commands`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`prompts/list`}),`, `,t.jsx(n.code,{children:`prompts/get`})]})]})]})]}),`
`,t.jsxs(n.p,{children:[`Clients can also offer features `,t.jsx(n.strong,{children:`to`}),` servers: `,t.jsx(n.strong,{children:`sampling`}),` (the server asks the host's model to generate text, so the server needs no API key of its own), `,t.jsx(n.strong,{children:`roots`}),` (which directories or URIs the server may work within), and `,t.jsx(n.strong,{children:`elicitation`}),` (the server asks the user for extra input through the host). Servers can send notifications such as `,t.jsx(n.code,{children:`notifications/tools/list_changed`}),` when their tool set changes.`]}),`
`,t.jsx(n.h3,{id:`transports`,children:`Transports`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Transport`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Use for`}),t.jsx(n.th,{children:`Auth`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`stdio`}),t.jsx(n.td,{children:`Host launches server as a subprocess, JSON-RPC over stdin and stdout`}),t.jsx(n.td,{children:`Local tools: files, git, local databases, CLIs`}),t.jsx(n.td,{children:`Inherits the local user's environment and credentials`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Streamable HTTP`}),t.jsx(n.td,{children:`Client POSTs JSON-RPC to one endpoint; server may stream responses with Server-Sent Events`}),t.jsx(n.td,{children:`Remote and shared servers, SaaS integrations, multi-user`}),t.jsx(n.td,{children:`OAuth 2.1 based authorization defined in the spec`})]})]})]}),`
`,t.jsx(n.p,{children:`The earlier "HTTP with SSE" transport was superseded by Streamable HTTP in a 2025 revision of the spec; some older servers still use it.`}),`
`,t.jsx(n.h3,{id:`authorization`,children:`Authorization`}),`
`,t.jsx(n.p,{children:`For remote servers the spec defines an OAuth 2.1 based flow: the MCP server acts as a protected resource, the client obtains an access token from an authorization server (with PKCE), and sends it on each request. Practical points:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope tokens narrowly`}),` to what the tools need, per user.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not pass tokens through`}),`: a server should not forward the client's token to a downstream API that it was not issued for. Get proper downstream credentials.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local stdio servers`}),` run with the user's own permissions, so installing one is like installing any program: trust the source.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`mcp-message-flow`,children:`MCP message flow`}),`
`,t.jsx(l,{title:`MCP session: connect, discover, call a tool`,height:300,nodes:[{id:`user`,label:`User`,sub:`in IDE`,x:8,y:50,kind:`user`},{id:`host`,label:`Host`,sub:`IDE + MCP client`,x:34,y:50,kind:`client`},{id:`llm`,label:`Model`,sub:`tool calling`,x:60,y:14,kind:`external`},{id:`server`,label:`MCP server`,sub:`tickets`,x:66,y:82,kind:`service`},{id:`api`,label:`Ticket API`,sub:`internal`,x:92,y:50,kind:`db`}],steps:[{from:`host`,to:`server`,label:`initialize (version, capabilities)`,detail:`On startup the client launches or connects to the server and negotiates protocol version and capabilities.`},{from:`server`,to:`host`,label:`capabilities: tools, resources`,tone:`ok`,detail:`The server declares it offers tools and resources. The client then sends an initialized notification.`},{from:`host`,to:`server`,label:`tools/list`,detail:`The client discovers tool names, descriptions and input schemas.`},{from:`user`,to:`host`,label:`Open a ticket for the login bug`,detail:`The user asks for something that needs an external action.`},{from:`host`,to:`llm`,label:`messages + MCP tool schemas`,detail:`The host converts MCP tool definitions into the model API tool format and calls the model.`},{from:`llm`,to:`host`,label:`tool_call create_ticket`,detail:`The model chooses the tool. The host sees it is a write tool and asks the user to confirm.`},{from:`host`,to:`server`,label:`tools/call create_ticket`,detail:`After approval, the client sends a JSON-RPC tools/call request with the arguments.`},{from:`server`,to:`api`,label:`POST /tickets`,detail:`The server does the real work using its own credentials or the user token it was issued.`},{from:`server`,to:`host`,label:`result: TICKET-512 created`,tone:`ok`,detail:`The result returns to the host, which passes it to the model as a tool result for the final answer.`}]}),`
`,t.jsx(n.h2,{id:`writing-an-mcp-server`,children:`Writing an MCP server`}),`
`,t.jsx(n.p,{children:`Using the official Python SDK's FastMCP interface, a server is a few decorated functions. Type hints and docstrings become the schema and description.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from mcp.server.fastmcp import FastMCP

mcp = FastMCP("tickets")

TICKETS: dict[str, dict] = {}

@mcp.tool()
def create_ticket(title: str, body: str, priority: str = "medium", idempotency_key: str | None = None) -> str:
    """Create a support ticket. priority is one of low, medium, high.
    Pass idempotency_key when retrying so the same ticket is not created twice."""
    if priority not in {"low", "medium", "high"}:
        return "Error: priority must be low, medium or high."
    if idempotency_key:
        for tid, t in TICKETS.items():
            if t.get("key") == idempotency_key:
                return f"Ticket {tid} already exists for this key."
    tid = f"TICKET-{len(TICKETS) + 1}"
    TICKETS[tid] = {"title": title, "body": body, "priority": priority, "key": idempotency_key}
    return f"Created {tid}."

@mcp.tool()
def search_tickets(query: str, limit: int = 5) -> list[dict]:
    """Search tickets by text in the title. Returns at most \`limit\` results with id, title, priority."""
    hits = [{"id": k, "title": v["title"], "priority": v["priority"]}
            for k, v in TICKETS.items() if query.lower() in v["title"].lower()]
    return hits[: max(1, min(limit, 20))]

@mcp.resource("tickets://{ticket_id}")
def get_ticket(ticket_id: str) -> str:
    """Full ticket text, for attaching to context."""
    t = TICKETS.get(ticket_id)
    return f"{t['title']}\\n\\n{t['body']}" if t else "Not found"

@mcp.prompt()
def triage(ticket_id: str) -> str:
    """Prompt template: triage a ticket."""
    return f"Read tickets://{ticket_id} and propose priority, owner team and next step."

if __name__ == "__main__":
    mcp.run()                       # stdio by default; use transport="streamable-http" for remote
`})}),`
`,t.jsxs(n.p,{children:[`A host is configured to launch it, typically with a JSON entry naming the command, for example `,t.jsx(n.code,{children:`python tickets_server.py`}),`. TypeScript, Java, Go, C# and other official SDKs follow the same model.`]}),`
`,t.jsx(n.h2,{id:`tool-permissions-and-confirmation`,children:`Tool permissions and confirmation`}),`
`,t.jsx(n.p,{children:`The model is not a security boundary. Whatever a tool can do, a prompt-injected model can be tricked into doing. Design permissions around that fact.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Host-side policy decides what happens to each proposed call
flowchart TB
  TC["Model proposes tool call"] --> R{"Tool risk class"}
  R -->|"read-only"| AUTO["Run automatically"]
  R -->|"reversible write"| POL{"Allowed by policy for this user?"}
  R -->|"destructive or external"| ASK["Show exact action and ask user"]
  POL -->|yes| AUTO
  POL -->|no| DENY["Refuse with reason"]
  ASK -->|approve| AUTO
  ASK -->|reject| DENY
  AUTO --> LOG["Audit log: who, what, args, result"]
  DENY --> LOG
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Least privilege`}),`: give each server and tool the narrowest credentials. A read-only database user for a query tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Risk classes`}),`: read-only, reversible write, destructive, external communication (email, posting). MCP tool `,t.jsx(n.strong,{children:`annotations`}),` such as `,t.jsx(n.code,{children:`readOnlyHint`}),` and `,t.jsx(n.code,{children:`destructiveHint`}),` let servers describe this, but they are hints from the server, so hosts should not trust them from unknown servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Confirmation UX`}),`: show the exact tool and arguments, not the model's summary. Offer "allow once", "allow for this session", "always allow for this tool".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Allowlists`}),` per project or tenant: which servers and tools are enabled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sandboxing`}),`: run code and shell tools in containers or VMs with no network or a restricted one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit`}),`: log every call with user, arguments and result.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch the lethal trifecta`}),`: a combination of private data access, exposure to untrusted content, and an outbound channel lets injected instructions exfiltrate data. Break at least one leg. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-to-many-tools`,children:`Scaling to many tools`}),`
`,t.jsxs(n.p,{children:[`Every tool schema costs context tokens on `,t.jsx(n.strong,{children:`every`}),` call, and selection accuracy tends to fall as the number of similar tools grows. Connecting ten MCP servers can easily mean a hundred or more tools.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Trade-off`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Curate`}),t.jsx(n.td,{children:`Enable only servers and tools relevant to this agent`}),t.jsx(n.td,{children:`Manual, but the most effective`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Namespacing`}),t.jsxs(n.td,{children:[`Prefix names by server (`,t.jsx(n.code,{children:`github_`}),`, `,t.jsx(n.code,{children:`jira_`}),`)`]}),t.jsx(n.td,{children:`Reduces confusion, not token cost`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool search / retrieval`}),t.jsx(n.td,{children:`Embed tool descriptions; retrieve top-k for the current request, or give the model a search tool that loads definitions on demand`}),t.jsx(n.td,{children:`Extra step, retrieval can miss the right tool`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Routing`}),t.jsx(n.td,{children:`A classifier or small model picks a toolset or sub-agent first`}),t.jsx(n.td,{children:`Another hop, routing errors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hierarchical agents`}),t.jsx(n.td,{children:`Sub-agents each own a small toolset; an orchestrator delegates`}),t.jsxs(n.td,{children:[`More moving parts. See `,t.jsx(n.a,{href:`#/agentic-ai/multi-agent-systems`,children:`Multi-Agent Systems`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Code execution`}),t.jsx(n.td,{children:`Model writes code that calls tool APIs, loading only what it uses`}),t.jsx(n.td,{children:`Needs a secure sandbox`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consolidate`}),t.jsx(n.td,{children:`Merge fine-grained tools into task-level tools`}),t.jsx(n.td,{children:`Less flexible per tool`})]})]})]}),`
`,t.jsx(o,{items:[{value:`100-500`,label:`Rough tokens per tool definition, more with long descriptions and nested schemas`},{value:`1`,label:`Model round trip saved per batch of independent calls made in parallel`},{value:`N + M`,label:`Integrations needed with a shared protocol, instead of N times M`},{value:`2`,label:`Standard MCP transports: stdio and Streamable HTTP`}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Tool calling grounds the model in live data and lets it act`,`Structured arguments are easier to validate than free text`,`Parallel calls reduce round trips for independent work`,`MCP makes one integration usable from many hosts and models`,`Clear separation: model proposes, host executes and enforces policy`],cons:[`Every tool schema consumes context on every call`,`Tool selection degrades with many similar tools`,`Each tool is a new attack surface for prompt injection`,`Third-party MCP servers run code you must trust`,`Remote auth, rate limits and versioning add operational work`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Write tool descriptions as carefully as user documentation, then iterate using transcripts.`}),`
`,t.jsxs(n.li,{children:[`Use enums, formats and `,t.jsx(n.code,{children:`additionalProperties: false`}),`; validate arguments server-side regardless.`]}),`
`,t.jsx(n.li,{children:`Return concise results with the IDs the model will need next.`}),`
`,t.jsx(n.li,{children:`Return errors as results with a hint for recovery.`}),`
`,t.jsx(n.li,{children:`Make writes idempotent and accept idempotency keys.`}),`
`,t.jsx(n.li,{children:`Time out every tool call and cap output size.`}),`
`,t.jsx(n.li,{children:`Classify tools by risk and gate destructive ones behind confirmation.`}),`
`,t.jsxs(n.li,{children:[`Pin and review third-party MCP servers like any dependency. See `,t.jsx(n.a,{href:`#/security/supply-chain-security`,children:`Supply Chain Security`}),`.`]}),`
`,t.jsx(n.li,{children:`Keep the active toolset small; use search or routing when it must be large.`}),`
`,t.jsxs(n.li,{children:[`Trace tool calls with arguments, latency and outcome. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps & Observability`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Auto-generating one tool per REST endpoint from an OpenAPI spec and exposing hundreds of thin tools.`}),`
`,t.jsxs(n.li,{children:[`Descriptions that say what a tool is but not `,t.jsx(n.strong,{children:`when`}),` to use it.`]}),`
`,t.jsx(n.li,{children:`Trusting model-generated arguments without validation (SQL built from strings, unchecked paths).`}),`
`,t.jsx(n.li,{children:`Raising exceptions instead of returning errors, which ends the run.`}),`
`,t.jsx(n.li,{children:`Ignoring call IDs when handling parallel calls, so results get attached to the wrong call.`}),`
`,t.jsx(n.li,{children:`Giving a server broad admin credentials "for now".`}),`
`,t.jsx(n.li,{children:`Assuming MCP adds security by itself. It standardizes transport and discovery; authorization and approval are still your design.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IDEs and coding agents`}),` (for example VS Code with Copilot, Cursor, Claude Code) act as MCP hosts and connect to local servers for git, filesystems and databases, and remote servers for issue trackers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Desktop chat apps`}),` from major model providers support connecting MCP servers so the assistant can work with local files and SaaS tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SaaS vendors`}),` such as GitHub, Atlassian, Stripe and others publish official MCP servers for their APIs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model APIs`}),` from OpenAI, Anthropic and Google all support native function calling with JSON Schema and parallel calls, and several can connect to remote MCP servers directly.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`MCP reference servers`}),` repository includes examples such as filesystem, git and fetch servers.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Streamable HTTP`}),` replaced the original HTTP plus SSE transport, simplifying remote servers behind standard load balancers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OAuth-based authorization`}),` in the spec has matured for remote servers, with guidance on token audience and avoiding token passthrough.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Elicitation and structured tool output`}),` were added so servers can ask users for input and return typed results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP registries`}),` for discovering servers are emerging, along with enterprise gateways that proxy, allowlist and audit MCP traffic. See `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM Gateway`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool search and deferred loading`}),`: providers and frameworks are adding ways to load tool definitions on demand rather than all up front.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent-to-agent protocols`}),` such as A2A complement MCP: MCP connects an agent to tools, A2A connects agents to other agents.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Function calling`,tagline:`Model API feature`,points:[`Schemas sent with each request`,`Model returns a structured call`,`Your code runs it`,`Integration is app-specific`]},{title:`MCP`,tagline:`Integration protocol`,points:[`Tools, resources and prompts in servers`,`Any host can connect over stdio or HTTP`,`JSON-RPC with capability negotiation`,`Still uses function calling under the hood`]},{title:`Plain REST API`,tagline:`Service interface`,points:[`Designed for programmers, not models`,`No discovery for models`,`Often too fine-grained for agents`,`Usually wrapped by a tool or MCP server`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Tool calling is a `,t.jsx(n.strong,{children:`restaurant order slip`}),`. The diner (model) cannot walk into the kitchen; they write an order on a slip in a fixed format (tool call), the waiter (host) checks it is on the menu and allowed, the kitchen (tool) cooks, and the plate comes back to the table (tool result). MCP is the `,t.jsx(n.strong,{children:`standard menu and slip format`}),` shared by every restaurant in town, so any diner can order from any kitchen without learning a new system.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Explain exactly what happens during a tool call. Does the model execute the function?`,children:t.jsx(n.p,{children:`No. The app sends the conversation plus tool schemas. The model, trained to do so, outputs a structured tool call with a name, arguments and an ID. The app parses it, validates arguments, checks permissions, executes the function, and sends back a tool result linked by the ID. The model then continues with the result in context. Execution, permissions, timeouts and errors are all the application's responsibility.`})}),`
`,t.jsxs(c,{q:`What makes a good tool definition?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Clear, unique verb-noun name, namespaced when there are many tools.`}),`
`,t.jsx(n.li,{children:`A description covering what it does, when to use and not use it, what it returns, and limits.`}),`
`,t.jsx(n.li,{children:`Few typed parameters with enums and formats; strict schema.`}),`
`,t.jsx(n.li,{children:`Task-level granularity rather than one tool per endpoint.`}),`
`,t.jsx(n.li,{children:`Concise outputs with IDs needed for the next step, plus pagination.`}),`
`,t.jsx(n.li,{children:`Actionable error messages.`}),`
`,t.jsx(n.li,{children:`Idempotent writes, ideally with idempotency keys.`}),`
`]}),t.jsx(n.p,{children:`Then iterate using real transcripts and evals.`})]}),`
`,t.jsx(c,{q:`What are MCP hosts, clients and servers?`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`host`}),` is the user-facing app containing the model (IDE, chat app, agent). It runs one `,t.jsx(n.strong,{children:`client`}),` per server connection; each client has a one-to-one session with a `,t.jsx(n.strong,{children:`server`}),`. Servers expose tools (model-invoked), resources (app-attached data by URI) and prompts (user-selected templates). Clients may offer sampling, roots and elicitation to servers. Communication is JSON-RPC 2.0 after an initialize handshake that negotiates version and capabilities.`]})}),`
`,t.jsx(c,{q:`When would you use stdio versus Streamable HTTP for an MCP server?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`stdio`}),` for local tools: the host launches the server as a subprocess, there is no network exposure, and it runs with the user's own permissions. Good for filesystem, git and local CLIs. `,t.jsx(n.strong,{children:`Streamable HTTP`}),` for remote or shared servers: many users, central deployment, SaaS integrations. It needs proper authorization (OAuth 2.1 flow in the spec), TLS, rate limits and multi-tenant isolation.`]})}),`
`,t.jsx(c,{q:`How do parallel tool calls work and when are they unsafe?`,children:t.jsx(n.p,{children:`The model returns several tool calls in one response; the host runs them concurrently and returns all results, each with its matching call ID, in the next message. This saves round trips. They are unsafe when calls depend on each other's results, share mutable state, or have ordering-sensitive side effects such as two writes to the same record. Disable parallel calls or serialize those tools.`})}),`
`,t.jsx(c,{q:`How would you handle confirmation for dangerous tools?`,children:t.jsx(n.p,{children:`Classify tools by risk. Read-only tools run automatically. Reversible writes run under policy. Destructive or external-communication tools require explicit approval showing the exact tool and arguments, with options like allow once or allow for session. Enforce this in the host, not the prompt, since the model can be manipulated. Log every decision. Combine with least-privilege credentials so even an approved mistake has bounded impact.`})}),`
`,t.jsx(c,{q:`Your agent has 300 tools across 15 MCP servers and keeps picking the wrong one. What do you do?`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Curate: disable tools irrelevant to this agent.`}),`
`,t.jsx(n.li,{children:`Namespace names and rewrite overlapping descriptions so they clearly differ.`}),`
`,t.jsx(n.li,{children:`Consolidate fine-grained tools into task-level ones.`}),`
`,t.jsx(n.li,{children:`Add tool retrieval: embed descriptions and expose only the top-k for each request, or give the model a tool-search tool.`}),`
`,t.jsx(n.li,{children:`Route first: pick a domain toolset or a specialist sub-agent.`}),`
`,t.jsx(n.li,{children:`Measure tool-selection accuracy with an eval set before and after each change.`}),`
`]})}),`
`,t.jsx(c,{q:`Why should tools be idempotent in agent systems?`,children:t.jsx(n.p,{children:`Agents retry: the model may repeat a call, the host retries on timeout, or a durable runtime replays a step after a crash. A non-idempotent write (charge card, create ticket) then happens twice. Accept an idempotency key and return the original result on repeats, or design operations as set-state rather than increment. This is the same reasoning as in distributed systems generally.`})}),`
`,t.jsxs(c,{q:`What security risks does MCP introduce and how do you mitigate them?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Malicious or compromised servers: local servers run code on your machine. Pin versions, review, allowlist.`}),`
`,t.jsx(n.li,{children:`Tool poisoning: descriptions containing hidden instructions. Review descriptions and treat them as untrusted when they come from third parties.`}),`
`,t.jsx(n.li,{children:`Prompt injection from tool results leading to misuse of other tools. Use approvals and least privilege.`}),`
`,t.jsx(n.li,{children:`Token misuse: use audience-bound tokens and avoid passing a client's token through to other APIs.`}),`
`,t.jsx(n.li,{children:`Over-broad credentials. Scope per user and per tool.`}),`
`]}),t.jsx(n.p,{children:`A gateway that proxies, filters and audits MCP traffic helps in enterprises.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Tool calling = `,t.jsx(n.strong,{children:`model proposes a structured call, your code executes and returns the result`}),`. MCP standardizes how tools, resources and prompts are packaged in servers and reached over stdio or HTTP. Quality comes from `,t.jsx(n.strong,{children:`tool design`}),`; safety comes from `,t.jsx(n.strong,{children:`host-side permissions, approvals and least privilege`}),`; scale comes from `,t.jsx(n.strong,{children:`keeping the active toolset small`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};