import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Agent Memory & Context Engineering`,summary:`The context window as working memory, short-term compaction, long-term semantic, episodic and procedural memory, vector and graph stores, write and read policies, context engineering, state stores, tenant isolation and forgetting.`,level:`Intermediate`,tags:[`agent memory`,`context engineering`,`context window`,`summarization`,`compaction`,`vector memory`,`knowledge graph`,`privacy`],order:3};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A model is `,t.jsx(n.strong,{children:`stateless`}),`: everything an agent "remembers" is text your code puts back into the `,t.jsx(n.strong,{children:`context window`}),`, which acts as `,t.jsx(n.strong,{children:`working memory`}),`. `,t.jsx(n.strong,{children:`Short-term memory`}),` is the current conversation or task transcript, kept in budget by `,t.jsx(n.strong,{children:`trimming, summarizing and compacting`}),`. `,t.jsx(n.strong,{children:`Long-term memory`}),` lives outside the model in stores: `,t.jsx(n.strong,{children:`semantic`}),` (facts about the user or world), `,t.jsx(n.strong,{children:`episodic`}),` (what happened in past sessions), and `,t.jsx(n.strong,{children:`procedural`}),` (how to do things, learned rules). `,t.jsx(n.strong,{children:`Context engineering`}),` is the discipline of choosing, at every step, the smallest set of high-signal tokens that lets the model do the next thing well. Memory must also be `,t.jsx(n.strong,{children:`isolated per tenant`}),` and `,t.jsx(n.strong,{children:`forgettable`}),` on request.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context window`}),`: the maximum tokens a model can attend to in one call: system prompt, tool definitions, conversation, retrieved data and its own output.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Working memory`}),`: whatever is in the context window right now. It is the only thing the model "sees".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short-term memory`}),`: state scoped to one session or task, such as the message history, a scratchpad or a todo list.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-term memory`}),`: information persisted across sessions in external storage and selectively loaded back.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context engineering`}),`: designing what goes into the window, in what form and order, and what stays out, at every step of an agent.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Memory in agents is therefore not a model feature but a `,t.jsx(n.strong,{children:`data system`}),` you build around the model: a write path (what to store), a store, and a read path (what to retrieve and inject).`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Continuity`}),`: users expect the assistant to remember their name, preferences and the project from last week.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long tasks`}),`: a coding or research agent running for hundreds of steps will exceed any context window without compaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality`}),`: models tend to use information less reliably as context grows and as relevant facts get buried in the middle of long inputs, so more context is not automatically better.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and latency`}),`: input tokens are billed and slow down every step. In a loop, the same transcript is re-sent each iteration. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy and compliance`}),`: stored memories are personal data with retention, deletion and isolation obligations. See `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy & Compliance`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-context-window-as-working-memory`,children:`The context window as working memory`}),`
`,t.jsx(n.p,{children:`Think of the window as a fixed-size desk. Each call, your code lays out:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical layout of an agent context window, most stable content first
flowchart TB
  subgraph WIN["Context window for one model call"]
    direction TB
    S["System prompt: role, rules, output format"]
    T["Tool definitions"]
    LT["Retrieved long-term memory: user facts, past episodes"]
    K["Retrieved knowledge: RAG chunks"]
    SUM["Summary of older turns"]
    REC["Recent turns and tool results, verbatim"]
    TASK["Current goal, todo list, latest user message"]
  end
  S --> T --> LT --> K --> SUM --> REC --> TASK
`})}),`
`,t.jsxs(n.p,{children:[`Ordering matters for two reasons. `,t.jsx(n.strong,{children:`Stable content first`}),` lets provider `,t.jsx(n.strong,{children:`prompt caching`}),` reuse the prefix across steps. `,t.jsx(n.strong,{children:`Critical, current content near the end`}),` keeps it close to where the model generates. Tokens and limits are covered in `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`Tokens, Context & Sampling`}),`.`]}),`
`,t.jsx(n.h3,{id:`short-term-memory`,children:`Short-term memory`}),`
`,t.jsx(n.p,{children:`The raw transcript grows with every turn and tool result. Strategies to keep it in budget:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sliding window`}),t.jsx(n.td,{children:`Keep the last N turns`}),t.jsx(n.td,{children:`Chat with little long-range dependency`}),t.jsx(n.td,{children:`Forgets early constraints`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Token budget trim`}),t.jsx(n.td,{children:`Drop oldest messages beyond a token limit`}),t.jsx(n.td,{children:`Simple bots`}),t.jsx(n.td,{children:`Same as above, cuts mid-thought`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tool result clearing`}),t.jsx(n.td,{children:`Replace old tool outputs with a short stub once used`}),t.jsx(n.td,{children:`Agents with big tool outputs`}),t.jsx(n.td,{children:`Model may need to re-fetch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rolling summary`}),t.jsx(n.td,{children:`Periodically summarize older turns into one message`}),t.jsx(n.td,{children:`Long conversations`}),t.jsx(n.td,{children:`Summaries lose detail and can drift`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Compaction`}),t.jsx(n.td,{children:`When near the limit, summarize the whole transcript into a structured state and restart from it`}),t.jsx(n.td,{children:`Long-running agents`}),t.jsx(n.td,{children:`Bad compaction loses the goal or key decisions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scratchpad / notes file`}),t.jsx(n.td,{children:`Agent writes notes or a todo list to a file or state field and re-reads it`}),t.jsx(n.td,{children:`Multi-hour tasks`}),t.jsx(n.td,{children:`Agent must be prompted to maintain it`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A good compaction prompt asks for `,t.jsx(n.strong,{children:`structure`}),`, not prose:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Summarize this session for your future self. Keep:
1. The user's original goal and any constraints, verbatim.
2. Decisions made and why.
3. Files or records changed, with IDs.
4. Open questions and the next 3 steps.
Drop: raw tool outputs, dead ends that taught nothing, pleasantries.
`})}),`
`,t.jsx(n.h3,{id:`long-term-memory-types`,children:`Long-term memory types`}),`
`,t.jsx(n.p,{children:`Borrowing from cognitive science, long-term memory is usually split three ways:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`Holds`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Typical store`}),t.jsx(n.th,{children:`Read pattern`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic`}),t.jsx(n.td,{children:`Facts and preferences`}),t.jsx(n.td,{children:`"User prefers Python, works at Acme, timezone CET"`}),t.jsx(n.td,{children:`Key-value or profile document, vector store`}),t.jsx(n.td,{children:`Load profile every session, search facts by relevance`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Episodic`}),t.jsx(n.td,{children:`Past events and interactions`}),t.jsx(n.td,{children:`"On Monday we debugged the payments timeout; root cause was pool size"`}),t.jsx(n.td,{children:`Vector store of episode summaries with timestamps`}),t.jsx(n.td,{children:`Similarity plus recency search`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Procedural`}),t.jsx(n.td,{children:`How to do things, rules, learned instructions`}),t.jsx(n.td,{children:`"Always run the linter before committing in this repo"`}),t.jsx(n.td,{children:`Instruction files, system prompt fragments`}),t.jsx(n.td,{children:`Loaded into the system prompt`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Procedural memory is often the most valuable and the simplest: many coding agents read a project instructions file (for example an `,t.jsx(n.code,{children:`AGENTS.md`}),` or similar file) at startup, and some let the agent append learned rules to it.`]}),`
`,t.jsx(n.h3,{id:`vector-memory`,children:`Vector memory`}),`
`,t.jsxs(n.p,{children:[`Store memories as text plus an `,t.jsx(n.strong,{children:`embedding`}),`; retrieve by semantic similarity to the current query. See `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`Embeddings`}),` and `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector Databases`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from datetime import datetime, timezone
import math

def score(memory, query_vec, now, w_sim=0.6, w_recency=0.25, w_importance=0.15, half_life_days=30):
    sim = cosine(memory.vector, query_vec)
    age_days = (now - memory.created_at).total_seconds() / 86400
    recency = math.exp(-math.log(2) * age_days / half_life_days)
    return w_sim * sim + w_recency * recency + w_importance * memory.importance

def recall(store, user_id, query, k=5):
    q = embed(query)
    candidates = store.search(vector=q, filter={"user_id": user_id}, top_k=50)   # tenant filter is mandatory
    now = datetime.now(timezone.utc)
    ranked = sorted(candidates, key=lambda m: score(m, q, now), reverse=True)
    return ranked[:k]
`})}),`
`,t.jsxs(n.p,{children:[`The blend of `,t.jsx(n.strong,{children:`similarity, recency and importance`}),` comes from the Generative Agents paper (Park et al., 2023) and is widely copied. The weights are tuning knobs, not constants.`]}),`
`,t.jsx(n.p,{children:`Weaknesses: pure similarity cannot answer "what did we decide last", struggles with updates ("moved from London to Berlin" leaves both facts), and retrieves near-duplicates. Mitigations: timestamps, update-in-place for facts, deduplication on write, and hybrid search with keywords.`}),`
`,t.jsx(n.h3,{id:`knowledge-graph-memory`,children:`Knowledge graph memory`}),`
`,t.jsxs(n.p,{children:[`Store memories as `,t.jsx(n.strong,{children:`entities and relationships`}),` (user WORKS_AT Acme, Acme USES Postgres). Good for multi-hop questions and for keeping one canonical value per fact. Several memory libraries combine a vector store for recall with a graph for relations, and some add time validity to edges so outdated facts are marked rather than deleted. See `,t.jsx(n.a,{href:`#/data-storage/graph-databases`,children:`Graph Databases`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A small memory graph with time-stamped relationships
erDiagram
  USER ||--o{ FACT : has
  USER ||--o{ EPISODE : took_part_in
  EPISODE ||--o{ FACT : produced
  ENTITY ||--o{ FACT : about
  FACT {
    string id
    string subject
    string predicate
    string object
    datetime valid_from
    datetime valid_to
    float confidence
  }
  EPISODE {
    string id
    string summary
    datetime started_at
    vector embedding
  }
`})}),`
`,t.jsx(n.h3,{id:`memory-write-policies`,children:`Memory write policies`}),`
`,t.jsxs(n.p,{children:[`Deciding `,t.jsx(n.strong,{children:`what to remember`}),` is harder than storing it. Options:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write everything`}),`: store every turn. Cheap to implement, noisy to retrieve, privacy-heavy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extract on the hot path`}),`: the agent has a `,t.jsx(n.code,{children:`remember`}),` tool and decides in-conversation what to save. Immediate, but adds latency and depends on model judgment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extract in the background`}),`: after a session (or every N turns), a separate job reads the transcript, extracts candidate facts, deduplicates and reconciles them with existing memory (add, update, delete, ignore). Better quality, no user-facing latency, slight delay.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explicit only`}),`: store only when the user says "remember this". Most predictable and privacy-friendly.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Reconciliation is the key step: a new fact should `,t.jsx(n.strong,{children:`update`}),` a conflicting old one, not sit next to it.`]}),`
`,t.jsx(n.h3,{id:`memory-read-policies`,children:`Memory read policies`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always load`}),`: a small profile and procedural rules go into every system prompt.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieve per turn`}),`: search episodic and semantic memory using the latest message (or a rewritten query).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic recall`}),`: expose a `,t.jsx(n.code,{children:`search_memory`}),` tool so the model fetches memories when it decides it needs them. Saves tokens, but the model may not think to look.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Budgeted injection`}),`: cap retrieved memory at a fixed token budget and mark it clearly as background, not instructions.`]}),`
`]}),`
`,t.jsx(l,{title:`Memory in one session: read, act, then write in the background`,height:320,nodes:[{id:`user`,label:`User`,sub:`returns next day`,x:8,y:50,kind:`user`},{id:`agent`,label:`Agent host`,sub:`context builder`,x:34,y:50,kind:`service`},{id:`profile`,label:`Profile store`,sub:`semantic KV`,x:60,y:12,kind:`db`},{id:`vec`,label:`Episode index`,sub:`vector store`,x:62,y:88,kind:`cache`},{id:`llm`,label:`LLM`,sub:`model API`,x:90,y:50,kind:`external`},{id:`worker`,label:`Memory worker`,sub:`async extractor`,x:34,y:92,kind:`worker`}],steps:[{from:`user`,to:`agent`,label:`Continue the migration plan`,detail:`The new session has an empty transcript. The model knows nothing about yesterday.`},{from:`agent`,to:`profile`,label:`GET profile user=u42`,detail:`Always-load memory: name, preferences, project, coding rules. Small and stable, so it can sit in the cached prefix.`},{from:`agent`,to:`vec`,label:`search migration plan, user=u42`,detail:`Per-turn retrieval of past episodes, filtered by user ID before similarity ranking.`},{from:`vec`,to:`agent`,label:`2 episode summaries`,tone:`ok`,detail:`Yesterday the user chose a dual-write strategy and listed 3 tables still to migrate.`},{from:`agent`,to:`llm`,label:`system + profile + episodes + message`,detail:`The context builder assembles a budgeted window, marking memories as background data rather than instructions.`},{from:`llm`,to:`agent`,label:`Next: migrate orders table`,tone:`ok`,detail:`The model continues exactly where the user left off. Tool calls and results follow in the normal loop.`},{from:`agent`,to:`worker`,label:`session ended: transcript`,detail:`After the session, the transcript is queued for background extraction so the user sees no extra latency.`},{from:`worker`,to:`profile`,label:`UPDATE project.status`,detail:`Reconciliation: the fact that 2 tables remain replaces the old fact that 3 remain, rather than adding a conflicting copy.`},{from:`worker`,to:`vec`,label:`UPSERT episode summary`,detail:`A new episode summary with timestamp and embedding is stored for future recall.`}]}),`
`,t.jsx(n.h2,{id:`context-engineering`,children:`Context engineering`}),`
`,t.jsxs(n.p,{children:[`Prompt engineering asks "how do I phrase this?". Context engineering asks "`,t.jsx(n.strong,{children:`what should the model see at this step?`}),`". Principles:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smallest high-signal set`}),`: every token competes for attention. Remove what does not help the next decision.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Just-in-time retrieval`}),`: give the agent tools to fetch details (read file, search) instead of pre-loading everything. Keep lightweight references (file paths, IDs, URLs) in context and load content on demand.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured state over transcripts`}),`: a todo list, current plan and key decisions as a compact block beats 50 raw turns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clear tool outputs aggressively`}),`: once a tool result has been used, replace it with a one-line stub.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Isolate with sub-agents`}),`: a sub-agent can burn 100k tokens exploring and return a 1k-token summary, keeping the parent window clean. See `,t.jsx(n.a,{href:`#/agentic-ai/multi-agent-systems`,children:`Multi-Agent Systems`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate data from instructions`}),`: wrap retrieved content in clear delimiters and say it is untrusted. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable prefix`}),`: keep system prompt and tools byte-identical across steps to benefit from prompt caching; avoid timestamps at the top.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure`}),`: track tokens per step, cache hit rate and task success. Context changes are model changes; run evals.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Common context failure modes, often discussed in practitioner writing:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`What happens`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Context poisoning`}),t.jsx(n.td,{children:`A hallucination or wrong tool result gets into context and is reused as fact`}),t.jsx(n.td,{children:`Verify before storing, allow correction, compaction that drops refuted items`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Context distraction`}),t.jsx(n.td,{children:`Huge history makes the model repeat past actions instead of reasoning`}),t.jsx(n.td,{children:`Compaction, tool result clearing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Context confusion`}),t.jsx(n.td,{children:`Irrelevant tools or documents steer the model wrong`}),t.jsx(n.td,{children:`Fewer tools, better retrieval precision`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Context clash`}),t.jsx(n.td,{children:`Contradictory information from different steps`}),t.jsx(n.td,{children:`Reconcile, keep one canonical state block`})]})]})]}),`
`,t.jsx(o,{items:[{value:`100k-1M+`,label:`Context window sizes of current frontier models, in tokens`},{value:`~0.75`,label:`Rough English words per token`},{value:`5-20%`,label:`Reasonable share of the window to reserve for retrieved memory`},{value:`70-90%`,label:`Window fill level at which many agents trigger compaction`},{value:`Large`,label:`Discount providers give on cached input tokens compared to uncached`}]}),`
`,t.jsx(n.h2,{id:`state-stores`,children:`State stores`}),`
`,t.jsxs(n.p,{children:[`Agent state and memory are different things. `,t.jsx(n.strong,{children:`State`}),` is the exact position of a running task (step number, plan, pending tool calls, approvals); `,t.jsx(n.strong,{children:`memory`}),` is curated knowledge for future use.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Need`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Session transcript and agent state`}),t.jsx(n.td,{children:`Postgres, DynamoDB, Redis with persistence`}),t.jsxs(n.td,{children:[`Checkpoint after each step so runs can resume. See `,t.jsx(n.a,{href:`#/agentic-ai/durable-agents`,children:`Durable Agents`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot session cache`}),t.jsx(n.td,{children:`Redis`}),t.jsx(n.td,{children:`Fast reads of the current window, TTL for idle sessions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic and episodic memory`}),t.jsx(n.td,{children:`Vector database or Postgres with pgvector`}),t.jsx(n.td,{children:`Metadata filters on tenant and user are required`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Relationship memory`}),t.jsx(n.td,{children:`Graph database`}),t.jsx(n.td,{children:`Multi-hop and temporal facts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Procedural memory`}),t.jsx(n.td,{children:`Files in repo, config store`}),t.jsx(n.td,{children:`Versioned and reviewable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Large artifacts`}),t.jsx(n.td,{children:`Object storage`}),t.jsxs(n.td,{children:[`Store the file, keep a reference in context. See `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`Object Storage`})]})]})]})]}),`
`,t.jsxs(n.p,{children:[`Frameworks such as LangGraph separate these explicitly: a `,t.jsx(n.strong,{children:`checkpointer`}),` saves per-thread graph state, and a `,t.jsx(n.strong,{children:`store`}),` holds cross-thread long-term memory under namespaces.`]}),`
`,t.jsx(n.h2,{id:`multi-tenant-isolation`,children:`Multi-tenant isolation`}),`
`,t.jsx(n.p,{children:`A memory leak between users is a data breach, and with embeddings it can be subtle.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition by tenant and user`}),` at the storage layer: separate namespaces, collections or indexes per tenant, or row-level security in Postgres.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filter before ranking`}),`: apply `,t.jsx(n.code,{children:`tenant_id`}),` and `,t.jsx(n.code,{children:`user_id`}),` filters inside the vector query, never post-filter results from a shared top-k.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Derive IDs from auth`}),`, not from the model or the prompt. The model should never choose whose memory to read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared caches`}),` (semantic or prompt caches) must include tenant in the key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Background extractors`}),` must carry tenant context through queues.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test it`}),`: include cross-tenant retrieval attempts in evals and security tests.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`forgetting-and-privacy`,children:`Forgetting and privacy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Lifecycle of a stored memory
stateDiagram-v2
  [*] --> Candidate: extracted from session
  Candidate --> Stored: passes PII and quality checks
  Candidate --> Discarded: sensitive or low value
  Stored --> Updated: newer conflicting fact
  Updated --> Stored
  Stored --> Decayed: unused past retention window
  Stored --> Deleted: user request or account deletion
  Decayed --> Deleted
  Deleted --> [*]
  Discarded --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`User visibility`}),`: let users view, edit and delete what the assistant remembers. Major chat assistants offer memory settings for this reason.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Right to erasure`}),`: deletion must reach every copy: primary store, vector index, graph, caches, backups on their schedule, and derived summaries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not store secrets`}),`: redact credentials, payment data and sensitive categories before writing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention and decay`}),`: expire episodic memories after a window; demote unused ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Incognito modes`}),`: sessions that neither read nor write long-term memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consent and transparency`}),`: tell users when something was remembered.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fine-tuning is not memory`}),`: putting user data into model weights makes deletion practically impossible. Keep personal memory in deletable stores.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Continuity across sessions and personalization`,`Long tasks become possible beyond one context window`,`Smaller, curated context improves quality and cuts cost`,`Procedural memory lets agents improve on a project over time`,`External stores are inspectable, editable and deletable`],cons:[`Bad memories persist and repeat mistakes`,`Retrieval misses or surfaces stale facts`,`Summaries and compaction lose detail`,`Privacy, retention and deletion obligations`,`Cross-tenant leakage risk if isolation is sloppy`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use long-term memory`}),` for assistants with returning users, personal preferences, or ongoing projects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use compaction and scratchpads`}),` for any agent that can run more than a few dozen steps.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skip long-term memory`}),` for stateless, one-shot tasks (classify, extract), or where regulations make storage risky. A good RAG index over shared documents may be all you need. See `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefer explicit memory`}),` in regulated or sensitive domains.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Treat memory as a data product: schema, owner, retention, deletion path.`}),`
`,t.jsx(n.li,{children:`Keep an always-loaded profile small and structured.`}),`
`,t.jsx(n.li,{children:`Reconcile on write: update or delete conflicting facts.`}),`
`,t.jsx(n.li,{children:`Timestamp everything and use recency in ranking.`}),`
`,t.jsx(n.li,{children:`Budget the window by section and enforce it in code.`}),`
`,t.jsx(n.li,{children:`Label retrieved memory as data, not instructions.`}),`
`,t.jsx(n.li,{children:`Run extraction asynchronously to protect latency.`}),`
`,t.jsx(n.li,{children:`Log what was retrieved per step so you can debug wrong answers.`}),`
`,t.jsx(n.li,{children:`Evaluate memory: does recall surface the right fact, does the agent use it, does it avoid leaking.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Assuming a bigger context window removes the need for memory design.`}),`
`,t.jsx(n.li,{children:`Stuffing every past message into a vector store and calling it memory.`}),`
`,t.jsx(n.li,{children:`Post-filtering shared vector results by tenant.`}),`
`,t.jsx(n.li,{children:`Summaries that drop the user's original constraints.`}),`
`,t.jsx(n.li,{children:`Letting the model write procedural rules with no review, which can encode a mistake permanently.`}),`
`,t.jsx(n.li,{children:`Timestamps or random IDs at the top of the prompt, breaking prompt caching every call.`}),`
`,t.jsx(n.li,{children:`No way for users to see or delete memories.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chat assistants`}),` from major providers offer persistent memory of user preferences and past chats, with settings to view, delete or disable it, and temporary chat modes that skip memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coding agents`}),` read project instruction files at startup (procedural memory) and compact long sessions when the window fills.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LangGraph`}),` separates short-term thread state (checkpointers) from long-term memory (stores with namespaces), and its docs use the semantic, episodic and procedural split.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory libraries`}),` such as Mem0, Letta (from the MemGPT research project) and Zep provide extraction, storage and retrieval layers; MemGPT popularized treating the context window like an operating system's RAM with paging to external storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Generative Agents`}),` (Stanford and Google, 2023) showed memory streams with reflection and retrieval by relevance, recency and importance.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context engineering`}),` has become the common name for the practice, with emphasis on just-in-time retrieval and compaction rather than ever-larger prompts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Built-in memory and compaction tools`}),` from model providers and agent SDKs: server-side context editing, automatic clearing of old tool results, and memory tools backed by files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Very long context windows`}),` of hundreds of thousands to millions of tokens make some memory problems easier, but cost, latency and degraded attention over long inputs keep curation important.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Temporal knowledge graphs`}),` that track when facts became true or stopped being true are gaining use for agent memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory as a privacy surface`}),`: more attention on user controls, retention policies and memory-specific prompt injection, where malicious content plants false memories.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`RAG`,tagline:`Shared knowledge`,points:[`Retrieves from a document corpus`,`Same for all users, curated offline`,`Read-mostly`,`Answers what is true in the docs`]},{title:`Agent memory`,tagline:`Personal and experiential`,points:[`Retrieves what the agent learned`,`Per user or per tenant`,`Written continuously by the agent`,`Answers what happened and what this user wants`]},{title:`Fine-tuning`,tagline:`Baked into weights`,points:[`Changes model behaviour broadly`,`Slow and costly to update`,`Cannot delete a single fact`,`Not suitable for personal memory`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`The context window is a `,t.jsx(n.strong,{children:`desk`}),`; long-term memory is a `,t.jsx(n.strong,{children:`filing cabinet`}),`; the agent is a consultant who gets a fresh, empty desk at every meeting. Context engineering is the assistant who, before each meeting, pulls only the right folders from the cabinet, puts a one-page summary of last time on top, and clears away papers that are done. A sloppy assistant either brings nothing (the consultant forgets everything) or dumps the whole cabinet on the desk (the consultant cannot find anything). And a client's folder must never end up on another client's desk.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why does an agent need memory if the model has a huge context window?`,children:t.jsx(n.p,{children:`Bigger windows cost more per call and slow every step, and the full transcript is re-sent each loop iteration. Models also tend to use facts less reliably as inputs grow and relevant details get buried. Windows still end, and sessions end: nothing persists across sessions without external storage. So you still need compaction for long tasks, long-term stores for continuity, and curation for quality.`})}),`
`,t.jsxs(c,{q:`Explain semantic, episodic and procedural memory with an agent example.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic`}),`: facts. "The user's main repo uses Postgres 16 and pytest." Stored as profile fields or fact records.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Episodic`}),`: experiences. "Last Tuesday we fixed a flaky test by adding a retry to the fixture." Stored as timestamped episode summaries with embeddings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Procedural`}),`: how-to. "In this repo always run make lint before committing." Stored as instructions loaded into the system prompt.`]}),`
`]}),t.jsx(n.p,{children:`Each has different write and read policies: profiles always loaded, episodes retrieved by relevance and recency, procedures loaded at startup.`})]}),`
`,t.jsx(c,{q:`How would you design compaction for a long-running coding agent?`,children:t.jsx(n.p,{children:`Monitor token usage; at a threshold (say 80% of window), call the model with a structured compaction prompt that preserves the original goal and constraints verbatim, decisions with reasons, files changed, open problems and next steps, and drops raw tool output. Replace the transcript with system prompt plus this summary plus the last few turns. Also clear old tool results continuously, maintain a todo list or notes file the agent re-reads, and test compaction with evals that check the agent still completes tasks afterward.`})}),`
`,t.jsx(c,{q:`What is context engineering and how does it differ from prompt engineering?`,children:t.jsx(n.p,{children:`Prompt engineering focuses on wording instructions. Context engineering decides what information enters the window at every step of a dynamic system: which tools, which retrieved documents, which memories, how much history, in what order and format. Key techniques are just-in-time retrieval, compaction, tool-result clearing, structured state blocks, sub-agent isolation and stable prefixes for caching. It treats the window as a scarce, budgeted resource.`})}),`
`,t.jsx(c,{q:`How do you decide what an agent should write to long-term memory?`,children:t.jsx(n.p,{children:`Prefer a background extraction job that reads finished sessions, proposes candidate facts and episodes, filters out sensitive data and low-value chatter, and reconciles with existing memory (add, update, delete, ignore). Support explicit "remember this" from users. Use an in-conversation memory tool only where immediacy matters. Score importance, deduplicate, and timestamp everything.`})}),`
`,t.jsx(c,{q:`How do you prevent one tenant's memories leaking to another?`,children:t.jsx(n.p,{children:`Partition storage by tenant (namespaces, collections or row-level security), apply tenant and user filters inside the vector query rather than after it, derive IDs from authenticated context instead of letting the model choose, include tenant in all cache keys, propagate tenant through async pipelines, and add cross-tenant probes to security tests. Audit retrievals.`})}),`
`,t.jsx(c,{q:`A user says the assistant remembered something wrong and keeps repeating it. How do you fix the system?`,children:t.jsx(n.p,{children:`Short term: let the user view and delete or edit the memory, and make deletion propagate to the vector index, graph and caches. Systemically: add reconciliation so new facts override old ones, store confidence and source, use recency in ranking, mark facts with validity windows, verify before storing tool-derived facts, and add evals that check memory updates. Log which memories were retrieved per answer to debug.`})}),`
`,t.jsx(c,{q:`Vector store or knowledge graph for agent memory?`,children:t.jsx(n.p,{children:`A vector store is easy and good for fuzzy recall of episodes and notes. It struggles with updates, contradictions and multi-hop relations. A knowledge graph keeps one canonical value per relationship, supports temporal validity and multi-hop queries, but needs entity extraction and more engineering. Many systems use both: vector for recall, graph for structured facts, plus a simple profile document for always-loaded essentials.`})}),`
`,t.jsx(c,{q:`How do you handle a user's request to delete everything the assistant knows about them?`,children:t.jsx(n.p,{children:`Delete from all stores: profile, fact tables, vector index entries, graph nodes and edges, session transcripts, caches, and derived summaries that mention them; let backups expire on schedule. Make it a tracked workflow with confirmation and audit. Do not have personal data in fine-tuned weights, since that cannot be selectively deleted. Design the data model with a user ID on every record from day one so deletion is a query, not a search.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`The model forgets everything between calls; memory is a `,t.jsx(n.strong,{children:`system you build`}),`: a context window used as a budgeted working memory, compaction for long tasks, and long-term `,t.jsx(n.strong,{children:`semantic, episodic and procedural`}),` stores with deliberate `,t.jsx(n.strong,{children:`write and read policies`}),`. Put the smallest high-signal context in front of the model, isolate memory per tenant, and make every memory visible and deletable.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};