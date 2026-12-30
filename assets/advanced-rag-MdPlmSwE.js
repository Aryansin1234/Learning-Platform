import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Advanced RAG`,summary:`Techniques that push RAG past the basic pipeline: query rewriting and HyDE, hybrid search with reciprocal rank fusion, cross-encoder reranking, parent-child and contextual chunking, GraphRAG, agentic retrieval, evaluation metrics and caching.`,level:`Advanced`,tags:[`RAG`,`HyDE`,`hybrid search`,`BM25`,`reciprocal rank fusion`,`reranker`,`cross-encoder`,`GraphRAG`,`agentic RAG`,`RAG evaluation`],order:6};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Basic RAG fails in predictable ways: the query uses different words from the documents, exact terms are missed by embeddings, chunks lack context, and multi-hop questions need more than one search. Advanced RAG fixes each stage: `,t.jsx(n.strong,{children:`rewrite the query`}),` (multi-query, HyDE), `,t.jsx(n.strong,{children:`search two ways`}),` (vector plus BM25, merged with `,t.jsx(n.strong,{children:`reciprocal rank fusion`}),`), `,t.jsx(n.strong,{children:`rerank`}),` with a cross-encoder, `,t.jsx(n.strong,{children:`chunk smarter`}),` (parent-child, contextual), use a `,t.jsx(n.strong,{children:`graph`}),` for global questions, and let an `,t.jsx(n.strong,{children:`agent`}),` retrieve iteratively. Measure each stage with `,t.jsx(n.strong,{children:`context precision, context recall and faithfulness`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Advanced RAG`}),` is the set of techniques applied before, during and after retrieval to improve the relevance, completeness and faithfulness of a `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),` system. They are usually grouped as:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-retrieval`}),`: improving the query (rewriting, decomposition, HyDE, routing) and the index (better chunking, enriched metadata).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieval`}),`: hybrid search, fusion, metadata filtering, graph traversal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-retrieval`}),`: reranking, compression, deduplication, context ordering.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control flow`}),`: agentic and iterative retrieval, where the model decides when and what to search.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.p,{children:[`A naive pipeline (fixed chunks, top-5 vector search, stuff into prompt) often looks good in a demo and disappoints in production. Real users ask vague, multi-part and follow-up questions; corpora contain near-duplicate documents, versions and tables; and exact identifiers matter. Interviewers commonly push past "embed and search" to see whether you can `,t.jsx(n.strong,{children:`diagnose which stage fails`}),` and pick the right fix, rather than adding every technique at once.`]}),`
`,t.jsx(o,{items:[{value:`k = 60`,label:`Common constant in reciprocal rank fusion`},{value:`50-200`,label:`Candidates fused before reranking`},{value:`~10-100 ms`,label:`Cross-encoder rerank of tens of candidates on a GPU`},{value:`3-5`,label:`Rewritten queries in a typical multi-query setup`},{value:`2-5`,label:`Retrieval rounds an agent usually needs before answering`}]}),`
`,t.jsx(n.h2,{id:`pre-retrieval-fixing-the-query`,children:`Pre-retrieval: fixing the query`}),`
`,t.jsx(n.h3,{id:`query-rewriting`,children:`Query rewriting`}),`
`,t.jsxs(n.p,{children:[`Users write "and for Germany?" after a previous question. A cheap LLM call rewrites the latest turn into a `,t.jsx(n.strong,{children:`standalone query`}),` using chat history. Rewriting can also expand acronyms, fix typos, and strip chit-chat.`]}),`
`,t.jsx(n.h3,{id:`multi-query`,children:`Multi-query`}),`
`,t.jsxs(n.p,{children:[`Generate several paraphrases of the question, search with each, and merge results. This increases `,t.jsx(n.strong,{children:`recall`}),` when the user's wording differs from the documents.`]}),`
`,t.jsx(n.h3,{id:`query-decomposition`,children:`Query decomposition`}),`
`,t.jsx(n.p,{children:`Split a complex question into sub-questions. "Compare the parental leave policies in the US and UK offices" becomes two searches, one per country. Answers to sub-questions are combined at the end.`}),`
`,t.jsx(n.h3,{id:`step-back-prompting`,children:`Step-back prompting`}),`
`,t.jsx(n.p,{children:`Ask a more general question first ("What are the rules for parental leave?") to retrieve background, then the specific one.`}),`
`,t.jsx(n.h3,{id:`hyde-hypothetical-document-embeddings`,children:`HyDE (Hypothetical Document Embeddings)`}),`
`,t.jsxs(n.p,{children:[`Questions and answers look different: a question is short, an answer passage is long and declarative. `,t.jsx(n.strong,{children:`HyDE`}),` asks the LLM to write a `,t.jsx(n.strong,{children:`hypothetical answer`}),` (which may contain wrong facts), embeds that text, and searches with it. The fake answer lands closer in embedding space to real answer passages than the question does.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def hyde_search(question, k=50):
    fake = llm.complete(
        f"Write a short passage that would answer: {question}"
    )
    return vector_index.search(embed(fake), k=k)
`})}),`
`,t.jsx(n.p,{children:`HyDE helps when queries are short and documents are long, and hurts when the LLM's hypothetical answer is confidently wrong in a way that drifts to the wrong topic. It also adds an LLM call to the latency path.`}),`
`,t.jsx(n.h3,{id:`routing`,children:`Routing`}),`
`,t.jsx(n.p,{children:`Send the question to the right index or tool: product docs, HR policies, a SQL database, or a web search. A small classifier or LLM call picks the route, often with metadata filters (product, region, version).`}),`
`,t.jsx(n.h2,{id:`retrieval-hybrid-search-and-fusion`,children:`Retrieval: hybrid search and fusion`}),`
`,t.jsx(n.h3,{id:`why-hybrid`,children:`Why hybrid`}),`
`,t.jsxs(n.p,{children:[`Dense embeddings capture meaning ("reset password" matches "recover account access") but are weak on `,t.jsx(n.strong,{children:`exact tokens`}),`: error codes like `,t.jsx(n.code,{children:`E1027`}),`, SKUs, function names, rare surnames. Sparse keyword search such as `,t.jsx(n.strong,{children:`BM25`}),` is the opposite. Running both and merging results is consistently one of the most reliable improvements.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Signal`}),t.jsx(n.th,{children:`Strength`}),t.jsx(n.th,{children:`Weakness`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dense vector (bi-encoder)`}),t.jsx(n.td,{children:`Synonyms, paraphrases, cross-language`}),t.jsx(n.td,{children:`Exact IDs, rare terms, numbers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sparse BM25`}),t.jsx(n.td,{children:`Exact terms, rare words, no training`}),t.jsx(n.td,{children:`Synonyms, paraphrases`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Learned sparse (for example SPLADE)`}),t.jsx(n.td,{children:`Term expansion with exact matching`}),t.jsx(n.td,{children:`More complex to run`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata filters`}),t.jsx(n.td,{children:`Hard constraints (tenant, version, date)`}),t.jsx(n.td,{children:`Not a relevance signal`})]})]})]}),`
`,t.jsx(n.h3,{id:`reciprocal-rank-fusion-rrf`,children:`Reciprocal rank fusion (RRF)`}),`
`,t.jsxs(n.p,{children:[`Scores from BM25 and cosine similarity are on different scales, so adding them directly is unreliable. `,t.jsx(n.strong,{children:`RRF`}),` ignores raw scores and uses only `,t.jsx(n.strong,{children:`ranks`}),`:`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`RRF(d) = sum over result lists of 1 / (k + rank(d))`}),`, with `,t.jsx(n.code,{children:`k`}),` commonly set to 60.`]}),`
`,t.jsx(n.p,{children:`A document ranked high in either list gets a good fused score; one ranked well in both gets the best. RRF needs no tuning and no score normalisation, which is why many search engines and vector databases offer it built in.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from collections import defaultdict

def rrf(result_lists, k=60, top_n=50):
    scores = defaultdict(float)
    for results in result_lists:
        for rank, doc_id in enumerate(results, start=1):
            scores[doc_id] += 1.0 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)[:top_n]

dense = vector_index.search(embed(q), k=100)
sparse = bm25_index.search(q, k=100)
candidates = rrf([dense, sparse])
`})}),`
`,t.jsxs(n.p,{children:[`An alternative is `,t.jsx(n.strong,{children:`weighted score fusion`}),` after min-max normalisation, which can beat RRF when tuned on an eval set but is more fragile.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  Q["User query"] --> RW["Rewrite and multi-query"]
  RW --> D["Dense search"]
  RW --> S["BM25 search"]
  D --> F["RRF fusion"]
  S --> F
  F --> X["Cross-encoder rerank"]
  X --> C["Parent expansion and dedupe"]
  C --> L["LLM with citations"]
`})}),`
`,t.jsx(n.h2,{id:`post-retrieval-reranking`,children:`Post-retrieval: reranking`}),`
`,t.jsx(n.h3,{id:`bi-encoder-vs-cross-encoder`,children:`Bi-encoder vs cross-encoder`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bi-encoder`}),`: query and document are embedded `,t.jsx(n.strong,{children:`independently`}),`, then compared by dot product. Document vectors are precomputed, so search over millions is fast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-encoder`}),`: query and document are fed `,t.jsx(n.strong,{children:`together`}),` through a transformer that outputs one relevance score. It sees word-level interactions, so it is far more accurate, but it must run once per candidate at query time.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The standard pattern is a `,t.jsx(n.strong,{children:`cascade`}),`: cheap, high-recall retrieval for 50 to 200 candidates, then an expensive, high-precision reranker on those, then the top few go to the LLM. Options include hosted rerank APIs (for example Cohere Rerank), open models (for example BGE rerankers), and `,t.jsx(n.strong,{children:`LLM-as-reranker`}),`, where a model scores or orders candidates, which is accurate but slower and costlier.`]}),`
`,t.jsx(n.h3,{id:`other-post-retrieval-steps`,children:`Other post-retrieval steps`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deduplication`}),`: drop near-identical chunks (same paragraph in several versions of a doc).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Diversity`}),` (for example Maximal Marginal Relevance): avoid five chunks that all say the same thing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context compression`}),`: extract only the relevant sentences from each chunk with a small model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ordering`}),`: models tend to use information at the start and end of a long context better than the middle ("lost in the middle"), so put the strongest chunks first.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`smarter-chunking`,children:`Smarter chunking`}),`
`,t.jsx(n.h3,{id:`parent-child-small-to-big`,children:`Parent-child (small-to-big)`}),`
`,t.jsxs(n.p,{children:[`Index `,t.jsx(n.strong,{children:`small child chunks`}),` (sentences or short paragraphs) for precise matching, but return the `,t.jsx(n.strong,{children:`parent`}),` (the full section) to the LLM. Search precision of small chunks, context of large ones.`]}),`
`,t.jsx(n.h3,{id:`sentence-window-retrieval`,children:`Sentence-window retrieval`}),`
`,t.jsx(n.p,{children:`A variant: match a single sentence, then return it with N sentences before and after.`}),`
`,t.jsx(n.h3,{id:`contextual-chunking`,children:`Contextual chunking`}),`
`,t.jsxs(n.p,{children:[`Chunks often lose meaning when cut from their document: "Revenue grew 3 percent over the previous quarter" does not say which company or quarter. `,t.jsx(n.strong,{children:`Contextual retrieval`}),`, described publicly by Anthropic, uses an LLM at ingestion to write a short description situating each chunk in its document, prepends it, and indexes the result for both embedding and BM25. Prompt caching makes this affordable because the full document is reused for every chunk.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`CONTEXT_PROMPT = """<document>
{doc}
</document>
Here is a chunk from the document:
<chunk>
{chunk}
</chunk>
Write one or two sentences that situate this chunk within the document
to improve search retrieval. Answer with only the context."""

def contextualize(doc, chunk):
    ctx = llm.complete(CONTEXT_PROMPT.format(doc=doc, chunk=chunk))
    return f"{ctx}\\n\\n{chunk}"
`})}),`
`,t.jsx(n.h3,{id:`summary-and-question-indexing`,children:`Summary and question indexing`}),`
`,t.jsxs(n.p,{children:[`Index additional representations per document: an LLM summary, or `,t.jsx(n.strong,{children:`hypothetical questions`}),` the chunk answers. Queries match these, and you return the original chunk.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`Index unit`}),t.jsx(n.th,{children:`Returned to LLM`}),t.jsx(n.th,{children:`Fixes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fixed chunk`}),t.jsx(n.td,{children:`Chunk`}),t.jsx(n.td,{children:`Same chunk`}),t.jsx(n.td,{children:`Baseline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parent-child`}),t.jsx(n.td,{children:`Small child`}),t.jsx(n.td,{children:`Parent section`}),t.jsx(n.td,{children:`Precision plus context`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sentence window`}),t.jsx(n.td,{children:`Sentence`}),t.jsx(n.td,{children:`Sentence plus neighbours`}),t.jsx(n.td,{children:`Fine-grained matching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Contextual chunk`}),t.jsx(n.td,{children:`Context + chunk`}),t.jsx(n.td,{children:`Context + chunk`}),t.jsx(n.td,{children:`Chunks that lose meaning alone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Question indexing`}),t.jsx(n.td,{children:`Generated questions`}),t.jsx(n.td,{children:`Original chunk`}),t.jsx(n.td,{children:`Question vs passage mismatch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Summary indexing`}),t.jsx(n.td,{children:`Doc summary`}),t.jsx(n.td,{children:`Whole doc or sections`}),t.jsx(n.td,{children:`Document-level questions`})]})]})]}),`
`,t.jsx(n.h2,{id:`graphrag`,children:`GraphRAG`}),`
`,t.jsxs(n.p,{children:[`Vector search finds passages `,t.jsx(n.strong,{children:`similar to the query`}),`, which fails for two kinds of question:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-hop`}),`: "Which teams depend on services owned by the person who approved this change?" requires following relationships.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global or sensemaking`}),`: "What are the main themes across all customer complaints this year?" needs the whole corpus, not five similar chunks.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`GraphRAG`}),` builds a `,t.jsx(n.strong,{children:`knowledge graph`}),` from the corpus: an LLM extracts entities (people, systems, products) and relationships, and these are stored in a `,t.jsx(n.a,{href:`#/data-storage/graph-databases`,children:`graph database`}),` or in-memory graph. Microsoft Research's GraphRAG approach additionally clusters the graph into `,t.jsx(n.strong,{children:`communities`}),` and pre-generates summaries for each, so global questions can be answered by map-reducing over community summaries.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph Build["Indexing"]
    T["Documents"] --> EX["LLM extracts entities and relations"]
    EX --> KG[("Knowledge graph")]
    KG --> CM["Community detection"]
    CM --> SUM["Community summaries"]
  end
  subgraph Ask["Querying"]
    LQ["Local question"] --> ENT["Find entities"] --> NB["Traverse neighbours"] --> ANS1["Answer"]
    GQ["Global question"] --> MAP["Map over summaries"] --> RED["Reduce"] --> ANS2["Answer"]
  end
  KG --> ENT
  SUM --> MAP
`})}),`
`,t.jsxs(n.p,{children:[`Trade-offs: graph extraction is `,t.jsx(n.strong,{children:`expensive`}),` (many LLM calls over the whole corpus), extraction errors propagate, and keeping the graph fresh is harder than re-embedding a chunk. Use it when relationships or corpus-wide summaries are central, not as a default.`]}),`
`,t.jsx(n.h2,{id:`agentic-rag`,children:`Agentic RAG`}),`
`,t.jsxs(n.p,{children:[`In classic RAG, retrieval happens `,t.jsx(n.strong,{children:`once, always`}),`, before generation. In `,t.jsx(n.strong,{children:`agentic RAG`}),` the model is given retrieval as a `,t.jsx(n.strong,{children:`tool`}),` and decides whether to search, what to search, which source to use, and whether the results are sufficient. See `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI Agents`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`.`]}),`
`,t.jsx(n.p,{children:`Common patterns:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieval as a tool`}),`: `,t.jsx(n.code,{children:`search_docs(query, filters)`}),`, `,t.jsx(n.code,{children:`sql_query(...)`}),`, `,t.jsx(n.code,{children:`web_search(...)`}),`. The model plans and calls them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Iterative retrieval`}),`: search, read, notice a gap, search again with a refined query (useful for multi-hop questions).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-correcting RAG`}),`: grade retrieved chunks for relevance; if poor, rewrite the query or fall back to another source (ideas popularised as Corrective RAG and Self-RAG).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deep research`}),`: long-running agents that run many searches, read sources and write a report.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Plan
  Plan --> Search: needs info
  Plan --> Answer: knows enough
  Search --> Grade
  Grade --> Answer: sufficient
  Grade --> Rewrite: weak results
  Rewrite --> Search
  Grade --> Fallback: max rounds hit
  Fallback --> Answer
  Answer --> [*]
`})}),`
`,t.jsx(l,{title:`Agentic RAG on a multi-hop question`,height:360,nodes:[{id:`user`,label:`User`,sub:`analyst`,x:8,y:50,kind:`client`},{id:`agent`,label:`Agent loop`,sub:`LLM + tools`,x:34,y:50,kind:`service`},{id:`docs`,label:`Doc search`,sub:`hybrid + rerank`,x:66,y:15,kind:`db`},{id:`sql`,label:`SQL tool`,sub:`ownership table`,x:66,y:50,kind:`db`},{id:`grader`,label:`Grader`,sub:`small model`,x:66,y:85,kind:`worker`}],steps:[{from:`user`,to:`agent`,label:`Which on-call team owns the service in incident 4512?`,detail:`This needs two hops: find the service named in the incident, then find who owns it.`},{from:`agent`,to:`docs`,label:`search_docs("incident 4512 postmortem")`,detail:`The agent decides to search the postmortem index first. Hybrid search matches the exact incident number via BM25.`},{from:`docs`,to:`agent`,label:`5 chunks: payments-ledger timeout`,tone:`ok`,detail:`The top chunk names the affected service: payments-ledger.`},{from:`agent`,to:`grader`,label:`grade chunks`,detail:`A small model checks whether the retrieved chunks actually mention the service. They do, so no rewrite is needed.`},{from:`agent`,to:`sql`,label:`owner_of("payments-ledger")`,detail:`Ownership lives in a service catalogue table, so the agent uses a SQL tool rather than document search.`},{from:`sql`,to:`agent`,label:`team: ledger-core`,tone:`ok`,detail:`Structured data gives an exact answer that vector search would struggle with.`},{from:`agent`,to:`agent`,label:`check budget, compose`,detail:`The agent has enough evidence after two tool calls and stays within its limit of four rounds.`},{from:`agent`,to:`user`,label:`ledger-core [postmortem, catalogue]`,tone:`ok`,detail:`The answer cites both the postmortem and the catalogue row, and the trace records every tool call for evaluation.`}]}),`
`,t.jsxs(n.p,{children:[`Trade-offs: agentic RAG handles harder questions but is `,t.jsx(n.strong,{children:`slower, costlier and less predictable`}),`. Cap rounds and tokens, log every step, and evaluate the trajectory, not just the final answer (see `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent Evals`}),`). Many production systems use a `,t.jsx(n.strong,{children:`router`}),`: simple questions take the fast single-shot path, complex ones go to the agent.`]}),`
`,t.jsx(n.h2,{id:`long-context-vs-rag`,children:`Long context vs RAG`}),`
`,t.jsx(n.p,{children:`Large context windows raise a real question: why retrieve at all?`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Factor`}),t.jsx(n.th,{children:`Long context`}),t.jsx(n.th,{children:`RAG`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Corpus size`}),t.jsx(n.td,{children:`Must fit in the window`}),t.jsx(n.td,{children:`Effectively unlimited`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost per query`}),t.jsx(n.td,{children:`High (every token billed), lower with prompt caching`}),t.jsx(n.td,{children:`Low (only a few chunks)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Grows with input length`}),t.jsx(n.td,{children:`Retrieval adds tens to hundreds of ms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Freshness`}),t.jsx(n.td,{children:`Rebuild the prompt`}),t.jsx(n.td,{children:`Update the index`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Access control`}),t.jsx(n.td,{children:`Must pre-filter per user anyway`}),t.jsx(n.td,{children:`Natural via metadata filters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quality`}),t.jsx(n.td,{children:`Strong on whole-document reasoning, can degrade on very long inputs`}),t.jsx(n.td,{children:`Depends on retrieval recall`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Citations`}),t.jsx(n.td,{children:`Possible but less precise`}),t.jsx(n.td,{children:`Chunk-level by design`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A practical rule: if the relevant material is small, stable and reused (a contract, a codebase module, a manual), long context with prompt caching is simpler. If it is large, changing or permissioned, use RAG, possibly retrieving `,t.jsx(n.strong,{children:`whole documents`}),` instead of tiny chunks so the model gets more context. See `,t.jsx(n.a,{href:`#/ai-llm/tokens-context-sampling`,children:`Tokens, Context and Sampling`}),`.`]}),`
`,t.jsx(n.h2,{id:`evaluating-rag`,children:`Evaluating RAG`}),`
`,t.jsxs(n.p,{children:[`Evaluate `,t.jsx(n.strong,{children:`retrieval`}),` and `,t.jsx(n.strong,{children:`generation`}),` separately, otherwise you cannot tell which stage to fix. Full methodology is in `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`Evaluating LLM Applications`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Stage`}),t.jsx(n.th,{children:`Question it answers`}),t.jsx(n.th,{children:`Needs`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recall@k / hit rate`}),t.jsx(n.td,{children:`Retrieval`}),t.jsx(n.td,{children:`Is a relevant chunk in the top k?`}),t.jsx(n.td,{children:`Labelled relevant docs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MRR, nDCG`}),t.jsx(n.td,{children:`Retrieval`}),t.jsx(n.td,{children:`How high are relevant chunks ranked?`}),t.jsx(n.td,{children:`Labelled relevance`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Context precision`}),t.jsx(n.td,{children:`Retrieval`}),t.jsx(n.td,{children:`What fraction of retrieved chunks are relevant?`}),t.jsx(n.td,{children:`Judge or labels`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Context recall`}),t.jsx(n.td,{children:`Retrieval`}),t.jsx(n.td,{children:`Does the context contain everything needed for the reference answer?`}),t.jsx(n.td,{children:`Reference answer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Faithfulness (groundedness)`}),t.jsx(n.td,{children:`Generation`}),t.jsx(n.td,{children:`Is every claim supported by the context?`}),t.jsx(n.td,{children:`Context + answer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Answer relevance`}),t.jsx(n.td,{children:`Generation`}),t.jsx(n.td,{children:`Does the answer address the question?`}),t.jsx(n.td,{children:`Question + answer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Answer correctness`}),t.jsx(n.td,{children:`End to end`}),t.jsx(n.td,{children:`Does it match the reference answer?`}),t.jsx(n.td,{children:`Reference answer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Citation accuracy`}),t.jsx(n.td,{children:`Generation`}),t.jsx(n.td,{children:`Do citations point to supporting chunks?`}),t.jsx(n.td,{children:`Context + answer`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Libraries such as `,t.jsx(n.strong,{children:`Ragas`}),`, `,t.jsx(n.strong,{children:`TruLens`}),` and `,t.jsx(n.strong,{children:`DeepEval`}),` implement many of these using LLM-as-judge. Treat judge scores as approximate and calibrate them against human labels.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def recall_at_k(eval_set, retriever, k=10):
    hits = 0
    for item in eval_set:
        ids = [c.doc_id for c in retriever(item.question, k=k)]
        hits += any(d in ids for d in item.relevant_doc_ids)
    return hits / len(eval_set)
`})}),`
`,t.jsx(n.h2,{id:`caching`,children:`Caching`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding cache`}),`: cache query embeddings by normalised query text; also never re-embed unchanged chunks (content hash).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieval cache`}),`: cache candidate lists for popular queries with a short TTL; key must include `,t.jsx(n.strong,{children:`user or ACL scope`}),` and index version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic answer cache`}),`: return a stored answer for a query whose embedding is very close to a previous one. Risky: "refund policy for US" and "refund policy for UK" are close in embedding space but have different answers. Use high thresholds, scope by tenant and permissions, and only for FAQ-like traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching`}),`: providers cache repeated prompt prefixes (system prompt, stable documents), cutting cost and time to first token. Put stable content first and variable content last to maximise hits.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Invalidate`}),` caches on index version change and on ACL changes.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),` and `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost and Latency`}),`.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid search with RRF`}),` is available natively in Elasticsearch, OpenSearch, Azure AI Search, Weaviate, Qdrant and others.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anthropic`}),` published its contextual retrieval technique, combining contextual embeddings, contextual BM25 and reranking, and reported large reductions in retrieval failures on its benchmarks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microsoft Research`}),` released GraphRAG as an open-source project for building knowledge graphs and community summaries over a corpus.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deep research`}),` features from several AI assistants run many searches and readings iteratively before producing a cited report, a form of agentic RAG.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frameworks`}),` such as LlamaIndex, LangChain and Haystack provide parent-child retrieval, query rewriting, fusion and reranking as building blocks.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Hybrid search fixes exact-term misses cheaply`,`Reranking sharply improves precision of the final context`,`Contextual and parent-child chunking keep meaning intact`,`GraphRAG answers multi-hop and corpus-wide questions`,`Agentic retrieval handles complex, multi-step questions`,`Stage-level metrics make failures diagnosable`],cons:[`Each technique adds latency, cost and moving parts`,`Extra LLM calls (rewrite, HyDE, grading) can fail or drift`,`GraphRAG indexing is expensive and hard to keep fresh`,`Agentic loops are less predictable and harder to evaluate`,`Semantic caching can serve wrong answers if scoped badly`,`Gains are dataset-specific and must be proven by evals`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always worth trying`}),`: hybrid search with RRF, a reranker, title prefixes on chunks, query rewriting for chat.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`When chunks lose meaning`}),`: contextual or parent-child chunking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short queries, long documents`}),`: HyDE or question indexing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-hop or global questions`}),`: GraphRAG or agentic retrieval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not`}),` add techniques without an eval set showing they help on your data. A team that ships HyDE, multi-query, GraphRAG and an agent loop on day one usually cannot explain why answers changed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Build the `,t.jsx(n.strong,{children:`eval set first`}),`, with labelled relevant documents per question.`]}),`
`,t.jsxs(n.li,{children:[`Change `,t.jsx(n.strong,{children:`one stage at a time`}),` and measure recall, precision and faithfulness.`]}),`
`,t.jsxs(n.li,{children:[`Use the `,t.jsx(n.strong,{children:`cascade`}),`: wide cheap retrieval, narrow expensive reranking.`]}),`
`,t.jsxs(n.li,{children:[`Keep a `,t.jsx(n.strong,{children:`fast path`}),` for simple queries and route only hard ones to expensive techniques.`]}),`
`,t.jsx(n.li,{children:`Cap agent rounds, tool calls and tokens.`}),`
`,t.jsx(n.li,{children:`Version the index, chunker, embedding model, reranker and prompts together.`}),`
`,t.jsx(n.li,{children:`Scope every cache by tenant, permissions and index version.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Adding score values from BM25 and cosine similarity without normalisation.`}),`
`,t.jsx(n.li,{children:`Reranking only the top 5, which cannot recover chunks that retrieval ranked 20th.`}),`
`,t.jsx(n.li,{children:`Using HyDE for queries with exact IDs, where the hypothetical text drifts away from the ID.`}),`
`,t.jsx(n.li,{children:`Running GraphRAG on a fast-changing corpus without a plan for incremental graph updates.`}),`
`,t.jsx(n.li,{children:`Agent loops with no stop condition that burn tokens on unanswerable questions.`}),`
`,t.jsx(n.li,{children:`Measuring only end-to-end answer quality, hiding whether retrieval or generation regressed.`}),`
`,t.jsx(n.li,{children:`Semantic caches that ignore user permissions.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic and deep-research retrieval`}),` is becoming the default for complex questions, with single-shot RAG kept as the fast path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Late-interaction retrievers`}),` (the ColBERT family) and their multimodal variants that index page images directly are gaining use for visually rich documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Built-in hybrid search and reranking`}),` in vector databases and search engines reduce custom glue code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt caching`}),` has made ingestion-time LLM enrichment (contextual chunks, summaries) much cheaper.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP servers`}),` expose search and data sources as standard tools, so agents can retrieve across many systems. See `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Basic RAG`,tagline:`One search, then generate`,points:[`Dense top-k only`,`Fixed chunks`,`Fast and simple`,`Fails on exact terms and multi-hop`]},{title:`Advanced RAG`,tagline:`Better each stage`,points:[`Rewrite, hybrid, fuse, rerank`,`Context-aware chunks`,`Predictable pipeline`,`Moderate added latency`]},{title:`Agentic RAG`,tagline:`Model drives retrieval`,points:[`Retrieval is a tool`,`Iterative and multi-source`,`Handles complex questions`,`Slower, costlier, harder to test`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsx(n.p,{children:`Basic RAG is asking a librarian one question and taking the first five books handed over. Advanced RAG is a skilled researcher: they rephrase your question, check both the catalogue and the index of exact terms, skim the candidates and keep only the best, read the surrounding chapter rather than one paragraph, and, for hard questions, go back to the shelves several times until the picture is complete.`})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is reciprocal rank fusion and why use it for hybrid search?`,children:t.jsxs(n.p,{children:[`RRF merges ranked lists using only ranks: each document scores the sum of `,t.jsx(n.code,{children:`1 / (k + rank)`}),` across lists, with `,t.jsx(n.code,{children:`k`}),` commonly 60. BM25 and vector similarity scores are on incomparable scales, so adding them directly is unreliable. RRF needs no normalisation or tuning, rewards documents that appear high in any list, and rewards agreement across lists even more. Weighted score fusion can beat it when tuned, but RRF is a robust default.`]})}),`
`,t.jsx(c,{q:`Explain bi-encoders versus cross-encoders.`,children:t.jsx(n.p,{children:`A bi-encoder embeds query and document separately and compares vectors, so document vectors can be precomputed and searched with ANN over millions of items in milliseconds. A cross-encoder processes the query and document jointly and outputs a relevance score, capturing token-level interactions and giving much better accuracy, but it must run per candidate at query time. Use the bi-encoder for recall over the corpus and the cross-encoder to rerank tens to a couple hundred candidates.`})}),`
`,t.jsx(c,{q:`What is HyDE and when does it fail?`,children:t.jsx(n.p,{children:`HyDE has the LLM write a hypothetical answer to the question, embeds that answer, and searches with it, because answer-like text is closer in embedding space to real answer passages than a short question is. It fails when the hypothetical answer goes in the wrong direction, for queries dominated by exact identifiers, and when the extra LLM call breaks the latency budget. It should be validated on an eval set, often combined with the original query through fusion.`})}),`
`,t.jsx(c,{q:`How does parent-child chunking work and what problem does it solve?`,children:t.jsx(n.p,{children:`Documents are split into large parent sections and small child chunks. Only children are embedded and searched, which gives precise matches. When a child matches, the system returns its parent to the LLM, which gives enough context to answer. It solves the tension between small chunks (precise but context-poor) and large chunks (context-rich but diluted embeddings). Deduplicate when several children map to the same parent.`})}),`
`,t.jsx(c,{q:`When would you use GraphRAG instead of vector RAG?`,children:t.jsx(n.p,{children:`When questions depend on relationships across entities (multi-hop, such as ownership chains or dependencies) or need corpus-wide synthesis (themes across thousands of documents) that top-k similarity cannot provide. GraphRAG extracts entities and relationships into a graph and can pre-summarise communities. The costs are expensive LLM-based indexing, extraction errors, and harder incremental updates, so it is used selectively, often alongside vector search.`})}),`
`,t.jsx(c,{q:`What is agentic RAG and how do you keep it under control?`,children:t.jsx(n.p,{children:`The model gets retrieval tools and decides when, where and how often to search, refining queries until it has enough evidence. It handles multi-hop and multi-source questions well. Control it with a maximum number of rounds and tokens, a grader that checks result relevance, a fallback answer when limits are hit, least-privilege tools, full tracing, and trajectory-level evaluation. Route simple questions to a fast single-shot path to keep average latency and cost low.`})}),`
`,t.jsx(c,{q:`Long context windows are huge now. Is RAG still needed?`,children:t.jsx(n.p,{children:`Often yes. RAG scales to corpora far beyond any window, costs less per query, supports per-user access control naturally, gives precise citations, and updates by re-indexing. Long context is simpler and can reason across whole documents, especially with prompt caching for stable inputs, but very long prompts cost more, add latency and can lose details. Many systems combine them: retrieve whole relevant documents rather than tiny chunks, then let a long-context model reason over them.`})}),`
`,t.jsx(c,{q:`Which metrics would you use to evaluate a RAG system?`,children:t.jsx(n.p,{children:`For retrieval: recall@k or hit rate against labelled relevant documents, MRR or nDCG for ranking, and context precision and context recall. For generation: faithfulness (claims supported by context), answer relevance, answer correctness against a reference, and citation accuracy. Plus latency, cost and user feedback online. Separating retrieval from generation metrics tells you which stage regressed. LLM-judge metrics should be calibrated against human labels.`})}),`
`,t.jsx(c,{q:`How do you design caching for a RAG system safely?`,children:t.jsx(n.p,{children:`Cache query embeddings and unchanged chunk embeddings freely. Cache retrieval results and answers only with keys that include tenant, permission scope and index version, and with short TTLs. Use semantic answer caching only for FAQ-style traffic with strict similarity thresholds, because semantically close questions can need different answers. Use provider prompt caching by placing stable content first. Invalidate on re-index, model change and ACL change.`})}),`
`,t.jsx(c,{q:`Your RAG system answers well on short factual questions but poorly on comparison questions. What do you do?`,children:t.jsx(n.p,{children:`Comparison questions need evidence about several entities, and a single top-k search tends to return chunks about only one. Add query decomposition (one sub-query per entity), retrieve for each, and merge with fusion or keep a quota per sub-query. Ensure metadata filters do not exclude one side. Increase diversity in the final context. If questions get more complex, move them to an agentic path. Confirm with retrieval metrics on a set of comparison questions.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Advanced RAG is about `,t.jsx(n.strong,{children:`fixing the stage that fails`}),`: rewrite queries for recall, use `,t.jsx(n.strong,{children:`hybrid search with RRF`}),` for exact terms, `,t.jsx(n.strong,{children:`rerank with a cross-encoder`}),` for precision, chunk with `,t.jsx(n.strong,{children:`context`}),`, use `,t.jsx(n.strong,{children:`graphs or agents`}),` for multi-hop and global questions, and prove every change with `,t.jsx(n.strong,{children:`context precision, context recall and faithfulness`}),` on an eval set.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};