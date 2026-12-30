import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`What AI Agents Are`,summary:`LLM call vs workflow vs agent, the observe-think-act loop, ReAct, planning, tools, memory, stopping conditions, autonomy levels, cost of loops and the classic failure modes.`,level:`Core`,tags:[`AI agents`,`agent loop`,`ReAct`,`tool use`,`planning`,`autonomy`,`stopping conditions`,`LLM`],order:1};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`AI agent`}),` is a program where a language model `,t.jsx(n.strong,{children:`decides what to do next`}),` in a loop: it observes the current state, reasons, picks an action (usually a `,t.jsx(n.strong,{children:`tool call`}),`), sees the result, and repeats until it decides the goal is met or a `,t.jsx(n.strong,{children:`stopping condition`}),` fires. A plain LLM call answers once. A `,t.jsx(n.strong,{children:`workflow`}),` runs LLM calls along a path `,t.jsx(n.strong,{children:`you`}),` wrote. An agent chooses its own path at runtime. That flexibility costs latency, tokens and predictability, so the first design question is always: does this task actually need an agent?`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM call`}),`: one request, one response. Text in, text out. No actions in the world.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workflow`}),`: LLM calls and tools arranged in a fixed, code-defined path (chain, router, fan-out). The control flow lives in your code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent`}),`: an LLM that `,t.jsx(n.strong,{children:`dynamically directs its own process and tool use`}),`, choosing the next step based on what it has observed so far. The control flow lives in the model's output.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A useful working definition: an agent is `,t.jsx(n.strong,{children:`a model, a set of tools, and a loop`}),`, plus some memory and a way to stop. Everything else (planners, critics, multi-agent teams) is an elaboration on that core.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Three levels of autonomy: who decides the next step
flowchart LR
  subgraph L1["LLM call"]
    A1["Prompt"] --> A2["Model"] --> A3["Answer"]
  end
  subgraph L2["Workflow"]
    B1["Input"] --> B2["Step 1 LLM"] --> B3["Tool"] --> B4["Step 2 LLM"] --> B5["Output"]
  end
  subgraph L3["Agent"]
    C1["Goal"] --> C2["Model decides"]
    C2 -->|"tool call"| C3["Tool"]
    C3 -->|"observation"| C2
    C2 -->|"done"| C4["Answer"]
  end
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Open-ended tasks`}),`: fixing a failing test, researching a question across many sources, or resolving a support ticket cannot be written as a fixed script because the number and order of steps depend on what you find.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool leverage`}),`: a model that can search, run code, query a database and call APIs can do far more than one that only writes text.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Product shape`}),`: coding assistants, deep-research features, support bots that take actions, and browser or computer-use agents are all agent loops underneath.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`System design interviews`}),`: AI system design rounds increasingly ask candidates to design an agent and defend its loop, tools, memory, guardrails and cost. See `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI System Design Interviews`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-agent-loop-observe-think-act`,children:`The agent loop: observe, think, act`}),`
`,t.jsx(n.p,{children:`Every agent, whatever framework it uses, runs some version of this loop:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observe`}),`: assemble the context: the goal, conversation so far, prior tool results, relevant memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Think`}),`: the model reasons about what to do next. Modern models may do this internally; older prompting styles ask for an explicit "Thought".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Act`}),`: the model emits either a `,t.jsx(n.strong,{children:`tool call`}),` (name plus JSON arguments) or a `,t.jsx(n.strong,{children:`final answer`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Execute`}),`: your application, not the model, runs the tool and captures the result or error.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feed back`}),`: the result is appended to the context as an observation, and the loop repeats.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The core agent loop with its exits
stateDiagram-v2
  [*] --> Observe
  Observe --> Think
  Think --> Act
  Act --> ExecuteTool: tool call
  ExecuteTool --> Observe: result appended
  Act --> Done: final answer
  Observe --> Stopped: budget exceeded
  ExecuteTool --> Stopped: fatal error
  Done --> [*]
  Stopped --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`The important design point: `,t.jsx(n.strong,{children:`the model only proposes actions`}),`. The host program decides whether to run them, with what permissions, and what to do when they fail. That boundary is where security, cost limits and human approval live.`]}),`
`,t.jsx(n.h3,{id:`react-reasoning-and-acting-interleaved`,children:`ReAct: reasoning and acting interleaved`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`ReAct`}),` (from the 2022 paper "ReAct: Synergizing Reasoning and Acting in Language Models") is the pattern that made the loop mainstream. The model alternates:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Thought: I need the current order status before I can answer.
Action: get_order(order_id="A-1042")
Observation: {"status": "shipped", "carrier": "UPS", "eta": "2 days"}
Thought: The order shipped. I can answer now.
Final Answer: Your order shipped with UPS and should arrive in about 2 days.
`})}),`
`,t.jsxs(n.p,{children:[`Reasoning helps the model choose good actions; actions ground the reasoning in real data instead of guesses. Today, providers expose `,t.jsx(n.strong,{children:`native tool calling`}),` (structured tool-call objects instead of parsing "Action:" text), but the ReAct loop is still what runs underneath. See `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling & MCP`}),`.`]}),`
`,t.jsx(n.h3,{id:`planning`,children:`Planning`}),`
`,t.jsx(n.p,{children:`Some tasks benefit from thinking ahead before acting:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Implicit planning`}),`: the model plans step by step inside the ReAct loop. Simple and adaptive, the default for most agents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Plan-and-execute`}),`: one call writes a plan (a list of steps), then an executor works through it, re-planning when a step fails or new information appears.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Task decomposition`}),`: break a big goal into sub-goals, sometimes handed to sub-agents. See `,t.jsx(n.a,{href:`#/agentic-ai/multi-agent-systems`,children:`Multi-Agent Systems`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Todo lists as state`}),`: many coding agents keep an explicit checklist in context and update it, which keeps long tasks on track.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Explicit plans help with `,t.jsx(n.strong,{children:`long horizons`}),` and give humans something to review, but rigid plans go stale quickly. Good agents treat the plan as a living document. Patterns are compared in `,t.jsx(n.a,{href:`#/agentic-ai/agent-workflow-patterns`,children:`Agent Workflow Patterns`}),`.`]}),`
`,t.jsx(n.h3,{id:`tools`,children:`Tools`}),`
`,t.jsxs(n.p,{children:[`Tools are how the agent touches the world. Each tool has a `,t.jsx(n.strong,{children:`name`}),`, a `,t.jsx(n.strong,{children:`description`}),` and an `,t.jsx(n.strong,{children:`input schema`}),`. Typical categories:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Category`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Risk level`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read / retrieve`}),t.jsx(n.td,{children:`Web search, vector search, read file, SQL SELECT`}),t.jsx(n.td,{children:`Low (but watch data leaks)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compute`}),t.jsx(n.td,{children:`Run Python in a sandbox, calculator, code interpreter`}),t.jsx(n.td,{children:`Medium (needs sandboxing)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write / act`}),t.jsx(n.td,{children:`Send email, create ticket, write file, git commit`}),t.jsx(n.td,{children:`High (side effects)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Irreversible`}),t.jsx(n.td,{children:`Make payment, delete data, deploy to production`}),t.jsx(n.td,{children:`Very high (needs human approval)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delegate`}),t.jsx(n.td,{children:`Call a sub-agent, hand off to a human`}),t.jsx(n.td,{children:`Depends on the delegate`})]})]})]}),`
`,t.jsx(n.p,{children:`Tool quality matters more than prompt cleverness. Clear names, precise descriptions, small focused tools and helpful error messages raise success rates directly.`}),`
`,t.jsx(n.h3,{id:`memory`,children:`Memory`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Working memory`}),`: the context window itself: goal, recent turns, tool results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short-term memory`}),`: the conversation or task transcript, often summarized or compacted when it grows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-term memory`}),`: facts, past episodes and learned procedures stored outside the model (vector store, database) and retrieved when relevant.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The model is stateless between calls. Everything it "remembers" is something your code put back into the prompt. Details in `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory & Context Engineering`}),`.`]}),`
`,t.jsx(n.h3,{id:`stopping-conditions`,children:`Stopping conditions`}),`
`,t.jsx(n.p,{children:`An agent loop must always have a way out that does not depend on the model behaving. Use several:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Natural stop`}),`: the model returns a final answer with no tool calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Step budget`}),`: maximum iterations (for example 10 to 50 depending on the task).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token or cost budget`}),`: stop when cumulative spend passes a limit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Wall-clock timeout`}),`: protects user-facing latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repetition detection`}),`: the same tool with the same arguments several times in a row means it is stuck.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explicit finish tool`}),`: a `,t.jsx(n.code,{children:`submit_answer`}),` or `,t.jsx(n.code,{children:`task_complete`}),` tool forces a structured ending.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Human interrupt`}),`: the user or an approval gate can stop it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`autonomy-levels`,children:`Autonomy levels`}),`
`,t.jsx(n.p,{children:`Autonomy is a dial, not a switch. A practical scale:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Level`}),t.jsx(n.th,{children:`Who decides`}),t.jsx(n.th,{children:`Who acts`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0. Assist`}),t.jsx(n.td,{children:`Human`}),t.jsx(n.td,{children:`Human`}),t.jsx(n.td,{children:`Model drafts a reply, human sends it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1. Suggest actions`}),t.jsx(n.td,{children:`Model proposes`}),t.jsx(n.td,{children:`Human approves each`}),t.jsx(n.td,{children:`Coding agent asks before every file edit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2. Act within guardrails`}),t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Model, risky actions gated`}),t.jsx(n.td,{children:`Agent edits files freely, asks before running shell commands`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3. Supervised autonomy`}),t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Model, human reviews outcome`}),t.jsx(n.td,{children:`Agent opens a pull request for review`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4. Full autonomy`}),t.jsx(n.td,{children:`Model`}),t.jsx(n.td,{children:`Model, no review`}),t.jsx(n.td,{children:`Background agent auto-resolves low-risk tickets`})]})]})]}),`
`,t.jsx(n.p,{children:`Most production systems sit at level 2 or 3. Move up the dial only when evals show the agent is reliable for that task and actions are reversible or cheap to fix.`}),`
`,t.jsx(n.h2,{id:`a-minimal-agent-loop-in-python`,children:`A minimal agent loop in Python`}),`
`,t.jsxs(n.p,{children:[`This is a complete, framework-free agent. The `,t.jsx(n.code,{children:`call_model`}),` function stands in for any provider SDK that supports tool calling.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import json

TOOLS = {
    "get_weather": {
        "description": "Get current weather for a city. Returns temperature in C and conditions.",
        "parameters": {
            "type": "object",
            "properties": {"city": {"type": "string", "description": "City name, e.g. Paris"}},
            "required": ["city"],
        },
    },
}

def get_weather(city: str) -> dict:
    # Real code would call a weather API here.
    return {"city": city, "temp_c": 18, "conditions": "cloudy"}

IMPLEMENTATIONS = {"get_weather": get_weather}

def run_agent(goal: str, max_steps: int = 8, max_tokens: int = 50_000) -> str:
    messages = [
        {"role": "system", "content": "You are a helpful assistant. Use tools when needed."},
        {"role": "user", "content": goal},
    ]
    tokens_used = 0
    seen_calls = set()

    for step in range(max_steps):
        response = call_model(messages=messages, tools=TOOLS)   # provider SDK call
        tokens_used += response.usage.total_tokens
        messages.append(response.message)                         # keep the assistant turn

        if not response.tool_calls:                               # natural stop
            return response.message.content

        for call in response.tool_calls:
            key = (call.name, json.dumps(call.arguments, sort_keys=True))
            if key in seen_calls:
                result = {"error": "Duplicate call. You already have this result; use it or try something else."}
            elif call.name not in IMPLEMENTATIONS:
                result = {"error": f"Unknown tool {call.name}."}
            else:
                seen_calls.add(key)
                try:
                    result = IMPLEMENTATIONS[call.name](**call.arguments)
                except Exception as exc:                          # errors become observations
                    result = {"error": str(exc)}
            messages.append({"role": "tool", "tool_call_id": call.id, "content": json.dumps(result)})

        if tokens_used > max_tokens:
            return "Stopped: token budget exceeded."

    return "Stopped: step limit reached without a final answer."
`})}),`
`,t.jsx(n.p,{children:`What to notice:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`The loop is about twenty lines. Frameworks add persistence, streaming, tracing and graph structure, not magic.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Errors are returned to the model`}),`, not raised, so it can recover (retry with different arguments, pick another tool).`]}),`
`,t.jsxs(n.li,{children:[`There are `,t.jsx(n.strong,{children:`three exits`}),` besides success: step limit, token budget, and the duplicate-call guard nudging the model forward.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`app`}),` executes tools. The model never has direct access to anything.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`walking-through-one-run`,children:`Walking through one run`}),`
`,t.jsx(l,{title:`One agent run: answer a question that needs two tools`,height:320,nodes:[{id:`user`,label:`User`,sub:`asks a question`,x:10,y:50,kind:`user`},{id:`host`,label:`Agent host`,sub:`loop + guards`,x:38,y:50,kind:`service`},{id:`llm`,label:`LLM`,sub:`tool calling`,x:70,y:15,kind:`external`},{id:`crm`,label:`Orders API`,sub:`read tool`,x:88,y:55,kind:`db`},{id:`kb`,label:`Policy search`,sub:`retrieval tool`,x:66,y:88,kind:`cache`}],steps:[{from:`user`,to:`host`,label:`Can I return order A-1042?`,detail:`The host builds the context: system prompt, tool schemas, and the user message.`},{from:`host`,to:`llm`,label:`messages + 2 tool schemas`,detail:`Step 1 of the loop. The model sees the goal and the available tools.`},{from:`llm`,to:`host`,label:`tool_call get_order(A-1042)`,detail:`The model decides it needs facts first. It returns a structured tool call, not an answer.`},{from:`host`,to:`crm`,label:`GET /orders/A-1042`,detail:`The host validates arguments, checks permissions for this user, and executes the call.`},{from:`crm`,to:`host`,label:`delivered 12 days ago`,tone:`ok`,detail:`The result is appended to the transcript as a tool message, the observation.`},{from:`host`,to:`llm`,label:`messages + observation`,detail:`Step 2. The model now knows the delivery date but not the return policy.`},{from:`llm`,to:`host`,label:`tool_call search_policy(returns)`,detail:`It chooses a second tool. The path was not hard-coded; the model picked it from what it learned.`},{from:`host`,to:`kb`,label:`search returns window`,detail:`Retrieval returns the relevant policy chunk: returns accepted within 30 days of delivery.`},{from:`host`,to:`user`,label:`Yes, 18 days left to return`,tone:`ok`,detail:`Step 3. With both facts in context the model returns a final answer with no tool calls, which ends the loop.`}]}),`
`,t.jsx(n.h2,{id:`cost-and-latency-of-loops`,children:`Cost and latency of loops`}),`
`,t.jsxs(n.p,{children:[`Loops multiply everything. Each iteration re-sends the growing transcript, so input tokens grow roughly `,t.jsx(n.strong,{children:`quadratically`}),` with the number of steps unless you cache or compact.`]}),`
`,t.jsx(o,{items:[{value:`3-10`,label:`Typical LLM calls for a simple tool-using task`},{value:`20-100+`,label:`Calls for a long coding or research task`},{value:`0.5-5 s`,label:`Rough latency per model call, depending on model and output length`},{value:`O(n^2)`,label:`Total input tokens over n steps when the full transcript is re-sent each time`},{value:`p^n`,label:`End-to-end success if each of n steps independently succeeds with probability p`}]}),`
`,t.jsx(n.p,{children:`The last number is the one interviewers like: at 95% per-step reliability, a 10-step task succeeds only about 60% of the time (0.95 to the 10th is roughly 0.60). Reliability per step is the main lever, followed by shortening the path.`}),`
`,t.jsx(n.p,{children:`Ways to control cost and latency:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching`}),`: providers cache a stable prefix (system prompt, tool schemas), which is re-sent every step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compaction`}),`: summarize old turns and drop raw tool outputs once used.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model routing`}),`: a small, fast model for easy steps, a strong model for planning. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parallel tool calls`}),`: one step that fires three independent lookups instead of three sequential steps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trim tool outputs`}),`: return the 20 relevant lines, not a 5,000-line log.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use a workflow`}),` where the path is known. Fixed code is cheaper than a model deciding.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`variants-of-agents`,children:`Variants of agents`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`What it does`}),t.jsx(n.th,{children:`Typical tools`}),t.jsx(n.th,{children:`Example product shape`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conversational tool agent`}),t.jsx(n.td,{children:`Answers and acts within a chat`}),t.jsx(n.td,{children:`APIs, retrieval`}),t.jsx(n.td,{children:`Support assistant that can issue refunds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coding agent`}),t.jsx(n.td,{children:`Reads, edits and tests code`}),t.jsx(n.td,{children:`File read/write, shell, search, tests`}),t.jsx(n.td,{children:`IDE or terminal coding assistants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Research agent`}),t.jsx(n.td,{children:`Gathers and synthesizes information`}),t.jsx(n.td,{children:`Web search, fetch, notes`}),t.jsx(n.td,{children:`Deep-research report features`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Computer / browser use`}),t.jsx(n.td,{children:`Operates a GUI through screenshots and clicks`}),t.jsx(n.td,{children:`Screenshot, click, type`}),t.jsx(n.td,{children:`Agents filling web forms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Background / ambient agent`}),t.jsx(n.td,{children:`Runs on triggers without a live user`}),t.jsx(n.td,{children:`Queues, APIs, notifications`}),t.jsx(n.td,{children:`Triage bot on new tickets or alerts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-agent system`}),t.jsx(n.td,{children:`Several agents with roles coordinate`}),t.jsx(n.td,{children:`Delegation, shared state`}),t.jsx(n.td,{children:`Orchestrator with specialist workers`})]})]})]}),`
`,t.jsx(n.h2,{id:`common-failure-modes`,children:`Common failure modes`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Looping`}),`: calls the same tool repeatedly, or bounces between two states. Fix with duplicate-call detection, step budgets, and error messages that say what to try next.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tool misuse`}),`: wrong tool, invented arguments, malformed JSON, or calling a write tool when a read was meant. Fix with better descriptions, strict schemas, validation, and fewer overlapping tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hallucinated tools or results`}),`: claims to have done something it did not. Fix by checking actual tool-call logs, not the model's narration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Goal drift`}),`: wanders off into tangents on long tasks, or forgets the original constraint after many steps. Fix with a todo list in context, restating the goal, and compaction that preserves the goal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Premature stopping`}),`: declares success without verifying. Fix with a verification step (run the tests, re-read the record).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context overflow`}),`: huge tool outputs crowd out the instructions. Fix with truncation, summarization and pagination in tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt injection`}),`: retrieved web pages or emails contain instructions the model follows. Fix with least-privilege tools and approval gates. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Error cascades`}),`: one wrong early observation poisons every later step.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Guards wrapped around the loop catch most failure modes
flowchart TB
  M["Model proposes action"] --> V{"Valid schema and known tool?"}
  V -->|no| E1["Return error as observation"]
  V -->|yes| P{"Allowed for this user and risk level?"}
  P -->|no| H["Ask human or refuse"]
  P -->|yes| D{"Duplicate or over budget?"}
  D -->|yes| S["Stop or nudge"]
  D -->|no| X["Execute in sandbox"]
  X --> O["Truncate and append result"]
  E1 --> M
  O --> M
`})}),`
`,t.jsx(n.h2,{id:`when-not-to-use-an-agent`,children:`When NOT to use an agent`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The steps are known`}),`: if you can draw the flowchart, write a workflow. It is cheaper, faster, testable and predictable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One call is enough`}),`: classification, extraction, summarization and single-shot Q&A with retrieval do not need a loop.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency budget is tight`}),`: an interactive autocomplete cannot wait for five model round trips.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Errors are expensive and irreversible`}),`: payments, medical decisions, production deletes. Keep a human in the loop or use deterministic code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`You cannot evaluate it`}),`: without an eval set you will not know whether changes help. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deterministic logic exists`}),`: do not ask a model to do arithmetic or apply a tax rule when a function can.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Handles open-ended tasks where the number and order of steps are unknown`,`Adapts to unexpected results by choosing a different tool or approach`,`One general loop can cover many task types with different tools`,`Grounds answers in real data through tool calls rather than model memory`,`Can verify its own work by running tests or re-reading results`],cons:[`Higher latency and cost: many model calls and growing context per task`,`Less predictable: the same input can take different paths`,`Compounding errors over long horizons`,`Harder to test and debug than fixed code paths`,`Larger security surface: tools give the model real power, and injected text can steer it`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start with the simplest thing`}),`: a single call, then a workflow, then an agent only if needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Invest in tools`}),`: clear names, precise descriptions with examples, small focused tools, actionable error messages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Put hard limits in code`}),`: step, token, time and cost budgets that the model cannot override.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gate risky actions`}),`: human approval for irreversible or high-impact tools, least privilege for everything else.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace everything`}),`: log every model call, tool call, argument, result and token count. See `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps & Observability`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Build an eval set early`}),` from real tasks and failure cases, and run it on every prompt or model change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Make tools idempotent`}),` where possible so retries are safe. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep context lean`}),`: summarize, truncate, and fetch on demand rather than stuffing everything up front.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Persist state`}),` for long tasks so a crash does not lose progress. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Building a multi-agent system when one agent with good tools would do.`}),`
`,t.jsx(n.li,{children:`Exposing dozens of overlapping tools; the model picks the wrong one.`}),`
`,t.jsx(n.li,{children:`Trusting the model's description of what it did instead of the tool logs.`}),`
`,t.jsx(n.li,{children:`No budget limits, leading to runaway loops and surprise bills.`}),`
`,t.jsx(n.li,{children:`Raising exceptions on tool errors, which kills the run, instead of returning them as observations.`}),`
`,t.jsx(n.li,{children:`Dumping raw HTML or full logs into context.`}),`
`,t.jsx(n.li,{children:`Measuring only final-answer quality and ignoring path quality (steps, cost, unsafe actions attempted).`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` (for example Claude Code, GitHub Copilot's agent mode, Cursor, OpenAI Codex): read the repository, edit files, run tests and iterate until tests pass, with configurable permission levels for shell commands and edits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deep research features`}),` in major chat assistants: plan searches, read many sources over minutes, and write a cited report.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer support agents`}),`: look up orders, check policy through retrieval, and take bounded actions like issuing refunds under a limit, escalating to humans otherwise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Computer-use and browser agents`}),`: models that act on screenshots by clicking and typing, offered by several major model providers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frameworks`}),`: LangGraph, the OpenAI Agents SDK, Google's Agent Development Kit, CrewAI, AutoGen and LlamaIndex all implement variations of the same loop with tools, memory and tracing.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native tool calling everywhere`}),`: structured tool calls are now standard across major providers, replacing text parsing of "Action:" lines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model Context Protocol (MCP)`}),`: an open protocol, introduced by Anthropic in late 2024 and widely adopted since, that standardizes how agents connect to tools and data sources. See `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling & MCP`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning models`}),`: models that think before answering reduce the need for explicit "Thought:" prompting and improve multi-step planning, at extra latency and token cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context engineering`}),` has become a named discipline: deciding exactly what goes into the window at each step matters more than prompt wording.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Longer-running agents`}),`: background agents that work for many minutes or hours, with checkpoints, durable execution and human review at the end.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent-to-agent protocols`}),`, such as Google's A2A, aim to standardize how agents from different vendors delegate to each other.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Workflow`,tagline:`Code decides the path`,points:[`Fixed sequence, branches written by you`,`Predictable cost and latency`,`Easy to test step by step`,`Best when the steps are known`]},{title:`Agent`,tagline:`Model decides the path`,points:[`Model picks next action at runtime`,`Variable cost and latency`,`Needs evals, budgets and tracing`,`Best for open-ended tasks`]},{title:`Chatbot`,tagline:`Model answers, no actions`,points:[`One call per turn, maybe with retrieval`,`Cheapest and fastest`,`Cannot change anything in the world`,`Best for Q&A and drafting`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`workflow`}),` is a recipe card: follow steps 1 to 6 in order. An `,t.jsx(n.strong,{children:`agent`}),` is a cook who is told "make dinner from what is in the fridge". The cook looks in the fridge (observe), decides what to make (think), chops and tastes (act), and adjusts based on how it tastes (feedback), stopping when dinner is ready or the guests arrive (stopping condition). The kitchen owner still decides which knives the cook may use and asks to be consulted before anything goes in the expensive oven (permissions and approval gates).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`What is the difference between an LLM call, a workflow and an agent?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM call`}),`: one prompt, one response, no actions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Workflow`}),`: multiple LLM calls and tools arranged along a path defined in code. The developer controls the flow; the model fills in steps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agent`}),`: the model controls the flow, deciding at each step which tool to call or whether to finish, based on observations so far.`]}),`
`]}),t.jsx(n.p,{children:`The trade-off is control versus flexibility. Workflows are cheaper, faster and testable; agents handle tasks whose steps cannot be known in advance. A strong answer says you start simple and only add autonomy when the task needs it.`})]}),`
`,t.jsxs(c,{q:`Walk me through the agent loop and where your code sits in it.`,children:[t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Build context: system prompt, tool schemas, conversation, relevant memory.`}),`
`,t.jsx(n.li,{children:`Call the model.`}),`
`,t.jsxs(n.li,{children:[`If the response has tool calls, the `,t.jsx(n.strong,{children:`host`}),` validates arguments against the schema, checks permissions and budgets, and executes the tools, often in a sandbox.`]}),`
`,t.jsx(n.li,{children:`Append results (or errors) as tool messages.`}),`
`,t.jsx(n.li,{children:`Repeat until the model returns a final answer or a stopping condition fires.`}),`
`]}),t.jsx(n.p,{children:`The model only proposes. The host owns execution, permissions, retries, timeouts, logging and limits. That separation is what makes an agent safe and debuggable.`})]}),`
`,t.jsx(c,{q:`What is ReAct and is it still relevant with native tool calling?`,children:t.jsx(n.p,{children:`ReAct interleaves reasoning ("Thought") with actions and observations, so the model plans its next action based on real results instead of guessing. Native tool calling replaced the text format: the model now emits structured tool-call objects and the API carries results back. The loop structure is identical, so ReAct is still the conceptual core. Reasoning models do much of the "Thought" part internally.`})}),`
`,t.jsxs(c,{q:`How do you stop an agent from looping forever?`,children:[t.jsx(n.p,{children:`Layer several guards in code, not in the prompt:`}),t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Maximum steps, tokens, cost and wall-clock time.`}),`
`,t.jsx(n.li,{children:`Duplicate-call detection: same tool and same arguments repeated means stuck; return a nudge or stop.`}),`
`,t.jsx(n.li,{children:`Progress checks: no new information in the last N steps.`}),`
`,t.jsx(n.li,{children:`An explicit finish tool so ending is a clear action.`}),`
`,t.jsx(n.li,{children:`Good error messages that tell the model what to try instead.`}),`
`]}),t.jsx(n.p,{children:`When a limit triggers, return a graceful partial result and log the trace for analysis.`})]}),`
`,t.jsxs(c,{q:`If each step is 95% reliable, how reliable is a 10-step agent and what do you do about it?`,children:[t.jsx(n.p,{children:`Assuming independent failures, 0.95 to the power 10 is about 0.60, so roughly 40% of runs fail somewhere. Levers:`}),t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Raise per-step reliability: better tools, clearer descriptions, strict schemas, stronger model for hard steps.`}),`
`,t.jsx(n.li,{children:`Shorten the path: combine tools, use parallel calls, replace predictable steps with code.`}),`
`,t.jsx(n.li,{children:`Add recovery: errors as observations, retries for transient failures, verification steps.`}),`
`,t.jsx(n.li,{children:`Add checkpoints and human review for long or risky tasks.`}),`
`]}),t.jsx(n.p,{children:`This compounding is also why simple workflows often beat agents in production.`})]}),`
`,t.jsx(c,{q:`When would you refuse to use an agent?`,children:t.jsx(n.p,{children:`When the steps are known (write a workflow), when one call suffices, when latency budgets are tight, when actions are irreversible and high stakes without human review, when deterministic logic exists, or when there is no way to evaluate quality. Agents should be justified by task open-endedness, not by trend.`})}),`
`,t.jsxs(c,{q:`How do you control cost and latency in an agent?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Prompt caching of the stable prefix (system prompt and tool schemas).`}),`
`,t.jsx(n.li,{children:`Compaction: summarize old turns, drop raw tool outputs after use.`}),`
`,t.jsx(n.li,{children:`Model routing: small model for routine steps, large model for planning or hard reasoning.`}),`
`,t.jsx(n.li,{children:`Parallel tool calls for independent lookups.`}),`
`,t.jsx(n.li,{children:`Tools that return concise, paginated results.`}),`
`,t.jsx(n.li,{children:`Budgets per task and per tenant, with alerts.`}),`
`,t.jsx(n.li,{children:`Replace predictable sub-paths with fixed code.`}),`
`]}),t.jsx(n.p,{children:`Measure cost per successful task, not cost per call.`})]}),`
`,t.jsx(c,{q:`How would you choose the autonomy level for an agent?`,children:t.jsx(n.p,{children:`Based on risk and reversibility of actions and measured reliability. Read-only tools can run freely. Writes that are reversible (draft emails, open a pull request) can run with outcome review. Irreversible or high-impact actions (payments, deletes, deploys) need per-action human approval. Start low, measure with evals and production traces, and raise autonomy per tool as confidence grows.`})}),`
`,t.jsx(c,{q:`What are the most common agent failure modes in production?`,children:t.jsx(n.p,{children:`Looping, tool misuse (wrong tool or arguments), claiming actions that never happened, goal drift on long tasks, stopping before verifying, context overflow from large tool outputs, prompt injection from retrieved content, and cascading errors from one bad observation. Each has a matching guard: budgets and duplicate detection, schemas and validation, trusting logs over narration, todo lists and compaction, verification steps, truncation, least privilege with approvals, and checkpoints.`})}),`
`,t.jsx(c,{q:`What does a framework like LangGraph give you over a hand-written loop?`,children:t.jsx(n.p,{children:`The loop itself is small. Frameworks add: explicit graph structure for complex flows, persistence and checkpoints so runs can pause and resume, human-in-the-loop interrupts, streaming of intermediate steps, built-in tracing integration, and multi-agent composition. The cost is abstraction and lock-in. For a simple agent a hand-written loop is often clearer; for long-running, stateful, multi-step systems a framework saves real work.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Agent = `,t.jsx(n.strong,{children:`model + tools + loop + memory + stopping conditions`}),`. The model proposes; your code executes, limits and logs. Use the simplest design that works, put budgets and permissions in code, treat tool design as the main quality lever, and remember that per-step errors compound over long loops.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};