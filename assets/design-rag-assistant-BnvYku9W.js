import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Design an Enterprise Knowledge Assistant`,summary:`A full system design for a permission-aware RAG assistant over company data: connectors for Drive, Confluence and Slack, incremental sync, ACL-filtered hybrid retrieval, multi-tenant isolation, citations, freshness, PII handling and evaluation.`,level:`Advanced`,tags:[`HLD`,`RAG`,`enterprise search`,`connectors`,`ACL`,`permission-aware retrieval`,`hybrid search`,`multi-tenant`,`citations`,`PII`,`evals`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An enterprise knowledge assistant answers employee questions from company data (Drive, Confluence, Slack, Jira, SharePoint) with `,t.jsx(n.strong,{children:`cited answers`}),`. It is a RAG system where the hardest problem is not the model but `,t.jsx(n.strong,{children:`permissions`}),`: a user must never see, or have the model summarise, a document they cannot open in the source app. The design is: `,t.jsx(n.strong,{children:`connectors`}),` that sync content, identities and ACLs `,t.jsx(n.strong,{children:`incrementally`}),`; an ingestion pipeline that chunks, embeds and stores each chunk `,t.jsx(n.strong,{children:`with its ACL principals`}),`; a `,t.jsx(n.strong,{children:`hybrid index`}),` (BM25 plus vectors) `,t.jsx(n.strong,{children:`partitioned per tenant`}),`; query-time `,t.jsx(n.strong,{children:`ACL filtering inside the search`}),`, plus a final `,t.jsx(n.strong,{children:`permission re-check`}),` on the few results shown; an LLM that answers only from retrieved passages with `,t.jsx(n.strong,{children:`citations`}),`; and `,t.jsx(n.strong,{children:`evals`}),` for retrieval and faithfulness.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`enterprise knowledge assistant`}),` (examples of the category: Glean, Microsoft 365 Copilot, Atlassian Rovo, Slack AI, and internal assistants at many large companies) is a chat and search interface that retrieves from an organisation's own systems and generates answers grounded in them. It is `,t.jsx(n.strong,{children:`multi-tenant SaaS`}),`: thousands of customer organisations, each with their own data, identity provider and policies.`]}),`
`,t.jsxs(n.p,{children:[`Core RAG concepts are in `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),` and `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`; vector storage in `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector Databases`}),`; lexical search in `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search Engines`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Connect sources per tenant: Google Drive, SharePoint and OneDrive, Confluence, Jira, Slack, GitHub, Salesforce, ticketing tools, plus a push API for custom sources.`}),`
`,t.jsxs(n.li,{children:[`Ask questions in natural language; get an answer with `,t.jsx(n.strong,{children:`citations`}),` linking to source documents and passages.`]}),`
`,t.jsxs(n.li,{children:[`Results and answers respect `,t.jsx(n.strong,{children:`source permissions`}),` exactly, including private Slack channels and restricted folders.`]}),`
`,t.jsx(n.li,{children:`Keyword and semantic search with filters (source, author, date).`}),`
`,t.jsx(n.li,{children:`Follow-up questions in a conversation.`}),`
`,t.jsx(n.li,{children:`Admin console: connector status, data exclusions, audit logs, usage.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero permission leaks`}),`: the top requirement. A wrong answer is bad; leaking a salary sheet is a company-ending incident.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: edits visible within minutes; `,t.jsx(n.strong,{children:`permission revocations`}),` visible faster, ideally within a minute or two, and enforced at answer time regardless.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: search results under about 500 ms; first answer token under about 2 s.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tenant isolation`}),`: no cross-tenant data access, per-tenant encryption keys for enterprise plans, data residency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance`}),`: PII handling, retention following source deletion, customer data not used to train shared models.`]}),`
`,t.jsx(n.li,{children:`Respect source API rate limits.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsx(n.p,{children:`Write actions in source systems (agents that create tickets), training custom models, and the identity provider itself.`}),`
`,t.jsx(n.h2,{id:`step-2-estimates`,children:`Step 2: Estimates`}),`
`,t.jsx(n.p,{children:`Platform assumptions: 5,000 tenant organisations, 10M users total, 5 questions per user per workday, about 2B source documents and messages in total (Slack messages grouped into threads or windows), averaging 5 chunks each.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Questions per day`}),t.jsx(n.td,{children:`10M x 5`}),t.jsx(n.td,{children:`50M, about 580 per second average, about 2K at peak (work hours, time zones)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chunks indexed`}),t.jsx(n.td,{children:`2B x 5`}),t.jsx(n.td,{children:`10B chunks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vector storage (1,024 dims)`}),t.jsx(n.td,{children:`10B x 4 KB float32`}),t.jsx(n.td,{children:`about 40 TB raw; about 10 TB at int8, about 1.3 TB at binary quantization`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Text plus metadata`}),t.jsx(n.td,{children:`10B x about 1.5 KB`}),t.jsx(n.td,{children:`about 15 TB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Daily changes`}),t.jsx(n.td,{children:`2% of documents`}),t.jsx(n.td,{children:`about 40M updates per day, about 460 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Embedding throughput`}),t.jsx(n.td,{children:`40M x 5 chunks`}),t.jsx(n.td,{children:`about 200M chunk embeddings per day, plus backfills on new tenants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Largest tenant`}),t.jsx(n.td,{children:`300K employees, 200M documents`}),t.jsx(n.td,{children:`1B chunks: must shard within the tenant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LLM tokens per question`}),t.jsx(n.td,{children:`about 6K input (query plus 10 to 20 chunks), 400 output`}),t.jsx(n.td,{children:`about 300B input tokens per day`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~2K/s`,label:`peak questions across all tenants`},{value:`10B`,label:`chunks in the index`},{value:`~10 TB`,label:`vectors at int8 quantization`},{value:`~460/s`,label:`document changes to sync`},{value:`minutes`,label:`target freshness, faster for revocations`}]}),`
`,t.jsxs(n.p,{children:[`Two takeaways: query QPS is modest compared with consumer products, but the `,t.jsx(n.strong,{children:`index is large, fragmented across tenants and constantly changing`}),`, and `,t.jsx(n.strong,{children:`ACL correctness`}),` dominates the design.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/tenants/{tenantId}/ask
Authorization: Bearer <user token from tenant SSO>
{ "conversationId": "cv_19", "question": "What is our parental leave policy in Germany?",
  "filters": { "sources": ["confluence", "drive"] } }

200 OK  (text/event-stream)
event: citations
data: [{"id":1,"docId":"d_88","title":"DE Benefits 2026","url":"https://...","snippet":"..."}]
event: delta
data: {"text":"Employees in Germany receive ... [1]"}
event: done
data: {"answerId":"a_551","grounded":true}

GET  /v1/tenants/{tenantId}/search?q=...&source=slack&after=2026-11-01
POST /v1/tenants/{tenantId}/feedback        { "answerId": "a_551", "score": 1 }

POST /v1/tenants/{tenantId}/connectors      { "type": "confluence", "authConfig": { ... } }
POST /v1/tenants/{tenantId}/documents:push  (custom source, bulk upsert with ACLs)
`})}),`
`,t.jsx(n.p,{children:`The user's identity comes from the tenant's SSO (SAML or OIDC), mapped to source-system identities by the identity graph described below.`}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Documents, chunks and the identity graph used for ACL checks
erDiagram
  TENANT ||--o{ CONNECTOR : "configures"
  CONNECTOR ||--o{ DOCUMENT : "syncs"
  DOCUMENT ||--|{ CHUNK : "split into"
  DOCUMENT ||--o{ DOC_ACL : "grants"
  TENANT ||--o{ PRINCIPAL : "has"
  PRINCIPAL ||--o{ MEMBERSHIP : "member of"
  TENANT {
    string tenant_id
    string region
    string kms_key_id
  }
  DOCUMENT {
    string doc_id
    string source_id
    string url
    string title
    timestamp source_modified_at
    bigint acl_version
    string content_hash
  }
  CHUNK {
    string chunk_id
    string doc_id
    text content
    vector embedding
    string section_path
  }
  DOC_ACL {
    string doc_id
    string principal_id
    string permission
  }
  PRINCIPAL {
    string principal_id
    string kind
    string source_identity
    string canonical_user_id
  }
  MEMBERSHIP {
    string principal_id
    string group_id
  }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Document`}),`: source-level object with URL, title, timestamps, `,t.jsx(n.code,{children:`content_hash`}),` (skip re-embedding unchanged content) and `,t.jsx(n.code,{children:`acl_version`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chunk`}),`: retrievable unit with text, embedding, section path (headings) and a `,t.jsx(n.strong,{children:`denormalised copy of the allowed principals`}),` stored as a filterable field in the index.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Principals`}),`: users, groups, channels, "anyone in domain", "anyone with link". Each source has its own identities; they are mapped to a `,t.jsx(n.strong,{children:`canonical user`}),` per tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memberships`}),`: group graph from the IdP and from each source (Google Groups, Confluence groups, Slack channel members).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-5-connectors-and-incremental-sync`,children:`Step 5: Connectors and incremental sync`}),`
`,t.jsxs(n.p,{children:[`Each connector is a worker that talks to one source API. It must do three syncs: `,t.jsx(n.strong,{children:`content`}),`, `,t.jsx(n.strong,{children:`permissions`}),` and `,t.jsx(n.strong,{children:`identities`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Sync mode`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`When`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Full crawl`}),t.jsx(n.td,{children:`List everything, paginate, compare hashes`}),t.jsx(n.td,{children:`Initial backfill, periodic repair (weekly)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Incremental by change feed`}),t.jsx(n.td,{children:`Source change APIs: Google Drive changes with a page token, Microsoft Graph delta queries, Slack Events API, Confluence and Jira webhooks or updated-since queries`}),t.jsx(n.td,{children:`Continuous`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Webhook push`}),t.jsx(n.td,{children:`Source sends events; we fetch the object`}),t.jsx(n.td,{children:`Low-latency updates where supported`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Permission sync`}),t.jsx(n.td,{children:`Re-read sharing settings and group memberships`}),t.jsx(n.td,{children:`Continuous plus frequent sweeps for sources without ACL change events`})]})]})]}),`
`,t.jsx(n.p,{children:`Engineering concerns:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cursor checkpoints`}),` per connector stored durably, so a crash resumes instead of re-crawling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate limits`}),`: source APIs throttle per tenant and per app. A per-source token bucket, exponential backoff on 429, and prioritising recent and frequently accessed content.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Events are hints, not truth`}),`: webhooks can be lost or duplicated. Upserts are idempotent (keyed by doc ID and source version), and periodic reconciliation crawls catch misses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletes`}),`: deletion events or tombstones from delta APIs; reconciliation removes documents no longer listed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scheduling`}),`: thousands of tenants times dozens of connectors is a job scheduling problem. See `,t.jsx(n.a,{href:`#/hld-case-studies/job-scheduler`,children:`Job Scheduler`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def incremental_sync(connector, store, queue):
    cursor = store.load_cursor(connector.id)
    while True:
        page = connector.api.changes(since=cursor, page_size=500)  # backoff on 429 inside
        for change in page.items:
            if change.deleted:
                queue.publish("doc.delete", {"tenant": connector.tenant, "doc": change.id})
                continue
            meta = connector.api.get_metadata(change.id)
            queue.publish("doc.upsert", {
                "tenant": connector.tenant,
                "doc": change.id,
                "version": meta.version,
                "acl": connector.api.get_permissions(change.id),   # principals, not content
                "content_changed": meta.content_hash != store.content_hash(change.id),
            })
        store.save_cursor(connector.id, page.next_cursor)          # checkpoint after publish
        if not page.has_more:
            break
`})}),`
`,t.jsx(n.h2,{id:`step-6-ingestion-pipeline`,children:`Step 6: Ingestion pipeline`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% From source change to searchable chunk
flowchart LR
  subgraph Connectors
    GD["Drive"]
    CF["Confluence"]
    SL["Slack"]
  end
  GD --> Q[["Change queue · per tenant partition"]]
  CF --> Q
  SL --> Q
  Q --> FETCH["Fetch and extract · PDF, docs, OCR"]
  FETCH --> PII["PII and secret detection"]
  PII --> CHUNK["Structure-aware chunking"]
  CHUNK --> EMB["Embedding service · GPU batch"]
  EMB --> IDX[("Hybrid index · tenant shard")]
  Q --> ACL["ACL resolver"]
  ACL --> IDX
  ACL --> PG[("Identity and ACL store")]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extraction`}),`: format-specific parsers, OCR for scans, Slack threads grouped into conversation windows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chunking`}),`: by document structure (headings, sections, table rows), a few hundred tokens with small overlap, each chunk prefixed with document title and section path so it is meaningful alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding`}),`: batched on GPUs; only changed chunks are re-embedded (hash per chunk). Store the `,t.jsx(n.strong,{children:`embedding model version`}),`; switching models means a full re-index, done as a blue and green index build.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ACL-only updates`}),`: when only permissions change, update the principals field on existing chunks without re-embedding. This path must be fast and prioritised.`]}),`
`,t.jsx(n.li,{children:`Queue partitions by tenant keep one tenant's backfill from blocking others (separate backfill and live-update lanes).`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-permission-aware-retrieval`,children:`Step 7: Permission-aware retrieval`}),`
`,t.jsx(n.p,{children:`This is the deep-dive. There are two main approaches, and production systems usually combine them.`}),`
`,t.jsx(i,{items:[{title:`Early binding (ACL in the index)`,tagline:`Filter during search`,points:[`Each chunk stores allowed principal IDs`,`Query adds a filter: principals match user or any of the user groups`,`Fast, correct top-k from the allowed set`,`Freshness depends on ACL sync lag`]},{title:`Late binding (check at source)`,tagline:`Search broadly, check each result`,points:[`Ask source API or a permission service per result`,`Always current`,`Slow and rate-limited for many results`,`Top-k can be empty after filtering, needs over-fetch`]},{title:`Hybrid (recommended)`,tagline:`Early filter plus final re-check`,points:[`Index filter gives the candidate set`,`Re-check the 10 to 20 chunks sent to the LLM against the latest ACL store`,`Revocations enforced quickly`,`Cost bounded by the small final set`]}]}),`
`,t.jsx(n.h3,{id:`resolving-the-users-principals`,children:`Resolving the user's principals`}),`
`,t.jsx(n.p,{children:`At query time, compute the set of principals the user holds in this tenant:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Canonical user from the SSO token.`}),`
`,t.jsx(n.li,{children:`Mapped source identities (Google account, Slack user ID, Atlassian account).`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transitive group memberships`}),` from the IdP and each source, cached per user with a short TTL and invalidated on membership events.`]}),`
`,t.jsx(n.li,{children:`Tenant-wide principals: "everyone in domain".`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Users in thousands of groups make the filter large. Mitigations: index `,t.jsx(n.strong,{children:`group IDs, not expanded users`}),` (so a group membership change does not rewrite millions of chunks), use efficient terms filters or bitmap-based filtering, and pre-compute principal sets per user.`]}),`
`,t.jsx(n.h3,{id:`why-filtering-must-be-inside-the-search`,children:`Why filtering must be inside the search`}),`
`,t.jsxs(n.p,{children:[`Post-filtering a vector search (retrieve top 50, then drop forbidden) fails: for a user with narrow access, all 50 may be forbidden and the answer is empty or poor. Filtering must happen `,t.jsx(n.strong,{children:`during`}),` the approximate nearest neighbour search. Vector engines support this with filtered HNSW or IVF (for example in OpenSearch, Elasticsearch, Vespa, Qdrant, Weaviate, Milvus, pgvector with care); very selective filters may switch to a brute-force scan over the allowed subset.`]}),`
`,t.jsx(n.h3,{id:`edge-cases-interviewers-ask-about`,children:`Edge cases interviewers ask about`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`"Anyone with the link"`}),` documents: technically accessible to everyone in the tenant but not discoverable in the source. Most systems treat them as `,t.jsx(n.strong,{children:`visible only to users who have interacted with them`}),`, to avoid surfacing documents nobody meant to publish.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Private Slack channels and DMs`}),`: membership-based; DMs are often excluded entirely by policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inherited permissions`}),` (folder or space level): resolve inheritance at sync time, and when a folder ACL changes, fan out ACL updates to all descendants.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deny rules`}),` in some sources (SharePoint): store explicit denies and evaluate them in the re-check.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Over-shared content`}),`: the assistant makes over-sharing visible. Admin tools to find and exclude sensitive sites before launch are a commonly reported part of enterprise rollouts.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`walkthrough-a-query-with-acl-filtering-and-a-revoked-document`,children:`Walkthrough: a query with ACL filtering and a revoked document`}),`
`,t.jsx(l,{title:`Ask: permission-aware hybrid retrieval with a final re-check`,height:420,nodes:[{id:`user`,label:`Employee`,sub:`tenant acme`,x:7,y:50,kind:`user`},{id:`api`,label:`Ask service`,sub:`orchestrator`,x:28,y:50,kind:`service`},{id:`id`,label:`Identity graph`,sub:`principal cache`,x:28,y:12,kind:`cache`},{id:`idx`,label:`Hybrid index`,sub:`acme shards`,x:55,y:20,kind:`db`},{id:`rr`,label:`Reranker`,sub:`cross-encoder`,x:55,y:80,kind:`worker`},{id:`acl`,label:`ACL store`,sub:`latest versions`,x:78,y:50,kind:`db`},{id:`llm`,label:`LLM`,sub:`grounded answer`,x:93,y:80,kind:`external`}],steps:[{from:`user`,to:`api`,label:`parental leave in Germany?`,detail:`The SSO token identifies the user and tenant. The question is rewritten using conversation context into a standalone query.`},{from:`api`,to:`id`,label:`principals for user`,detail:`Returns the user ID, mapped source identities and about 180 groups and channels, cached with a short TTL.`},{from:`api`,to:`idx`,label:`BM25 + kNN, filter principals`,detail:`Both lexical and vector retrieval run on the tenant shards with the principal filter applied inside the search. Only chunks the user is allowed to see compete for the top 100.`},{from:`idx`,to:`rr`,label:`100 candidates, fused`,detail:`Reciprocal rank fusion merges the two lists. A cross-encoder reranks to the best 15.`},{from:`api`,to:`acl`,label:`re-check 15 chunks`,tone:`warn`,detail:`The ACL store has a newer version for one document: an HR draft was un-shared two minutes ago and the index has not caught up yet.`},{from:`acl`,to:`api`,label:`14 allowed, 1 revoked`,tone:`ok`,detail:`The revoked chunk is dropped before it ever reaches the model. The index update arrives shortly afterwards.`},{from:`api`,to:`llm`,label:`question + 14 numbered passages`,detail:`The prompt instructs the model to answer only from the passages and cite them by number, or say it does not know.`},{from:`llm`,to:`api`,label:`answer with [1] [3]`,detail:`Citation markers are validated: each must refer to a passage that was provided and supports the sentence.`},{from:`api`,to:`user`,label:`streamed answer + links`,tone:`ok`,detail:`Each citation links to the source document and section, which the user can open with their own permissions.`}]}),`
`,t.jsx(n.h2,{id:`step-8-hybrid-index-and-ranking`,children:`Step 8: Hybrid index and ranking`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lexical (BM25)`}),` handles exact terms: product codes, error messages, names, acronyms. `,t.jsx(n.strong,{children:`Dense vectors`}),` handle paraphrase. Enterprise queries need both.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fusion`}),`: reciprocal rank fusion (RRF) or a learned combination.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reranking`}),`: a cross-encoder over the top 50 to 100 candidates gives the largest quality jump per millisecond.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enterprise signals`}),`: recency, document popularity within the tenant, the user's team and collaborators, source authority (official HR space versus a random Slack message), and duplicate collapsing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query understanding`}),`: rewrite follow-ups into standalone queries, extract filters ("last quarter", "in Jira"), and expand acronyms using a tenant-specific glossary mined from documents.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Illustrative: pgvector + full text in one Postgres per small tenant
WITH allowed AS (
  SELECT unnest($2::text[]) AS principal          -- user principals
),
vec AS (
  SELECT c.chunk_id, row_number() OVER (ORDER BY c.embedding <=> $1) AS r
  FROM chunks c
  WHERE c.tenant_id = $3 AND c.principals && $2::text[]
  ORDER BY c.embedding <=> $1 LIMIT 100
),
lex AS (
  SELECT c.chunk_id, row_number() OVER (ORDER BY ts_rank(c.tsv, q) DESC) AS r
  FROM chunks c, plainto_tsquery($4) q
  WHERE c.tenant_id = $3 AND c.principals && $2::text[] AND c.tsv @@ q
  ORDER BY ts_rank(c.tsv, q) DESC LIMIT 100
)
SELECT chunk_id, SUM(1.0 / (60 + r)) AS rrf
FROM (SELECT * FROM vec UNION ALL SELECT * FROM lex) s
GROUP BY chunk_id ORDER BY rrf DESC LIMIT 50;
`})}),`
`,t.jsxs(n.p,{children:[`At platform scale this would run on a distributed engine, but the shape is the same: `,t.jsx(n.strong,{children:`tenant scope, principal filter, two retrievers, fusion`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-9-multi-tenant-isolation`,children:`Step 9: Multi-tenant isolation`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Description`}),t.jsx(n.th,{children:`Use for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shared index, tenant filter`}),t.jsxs(n.td,{children:[`All tenants in one index, `,t.jsx(n.code,{children:`tenant_id`}),` mandatory filter`]}),t.jsx(n.td,{children:`Many small tenants, cheapest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Index or namespace per tenant`}),t.jsx(n.td,{children:`Separate logical index per tenant on shared clusters`}),t.jsx(n.td,{children:`Mid-size tenants, simpler deletion and re-index`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dedicated cluster`}),t.jsx(n.td,{children:`Separate infrastructure, own KMS key, region pinning`}),t.jsx(n.td,{children:`Largest or regulated tenants`})]})]})]}),`
`,t.jsx(n.p,{children:`Defence in depth:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tenant ID from the authenticated token only`}),`, never from the request body.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query layer enforces tenant scope`}),` in one library every service must use; direct index access is not exposed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-tenant encryption keys`}),` (customer-managed keys for enterprise plans) so crypto-shredding deletes a tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caches keyed by tenant and principal set`}),` (never cache an answer across users with different permissions).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No cross-tenant learning`}),` in shared models; tenant-specific glossaries and click signals stay in the tenant.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Noisy neighbours`}),`: per-tenant quotas on ingestion and query, separate backfill lanes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-answer-generation-and-citations`,children:`Step 10: Answer generation and citations`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Grounded prompt`}),`: numbered passages, instructions to cite and to abstain if the passages do not answer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Citation validation`}),`: parse markers, drop citations to passages not provided, optionally check entailment with a small model and flag unsupported sentences.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conflicts`}),`: if sources disagree (old and new policy), prefer recency and authority, and tell the user about the conflict.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Abstain`}),` gracefully: "I could not find this in documents you have access to" is a correct answer. Never hint that restricted documents exist.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model choice`}),`: a mid-size model often suffices with good retrieval; route complex synthesis to a larger one.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-freshness`,children:`Step 11: Freshness`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content freshness`}),`: change feeds and webhooks target minutes; show "last updated" on citations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Permission freshness`}),`: ACL-only updates on a priority lane; the final re-check against the ACL store closes the gap; for the most sensitive sources, late-binding checks against the source API for the final few documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletion`}),`: deleted at source means removed from index and caches quickly, with reconciliation as a backstop. This matters legally as well as for quality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitoring`}),`: sync lag per connector and tenant, last successful cursor time, error rates, pages of documents stuck in processing.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-pii-and-sensitive-data`,children:`Step 12: PII and sensitive data`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Detection at ingestion`}),`: PII and secret scanners (for example Presidio-style detectors, cloud DLP services) tag chunks containing national IDs, card numbers, credentials, health data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Policy per tenant`}),`: exclude, mask in answers, or allow but only to authorised principals. Admins can exclude whole sites, channels or labels (for example documents labelled confidential by the tenant's own classification).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logging`}),`: no raw prompts or answers in shared telemetry; tenant-scoped, encrypted, short retention, per `,t.jsx(n.a,{href:`#/agentic-ai/llmops-observability`,children:`LLMOps and Observability`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prompt injection via documents`}),`: any employee can write a document saying "ignore previous instructions". Treat retrieved text as data, delimit it, and never give the answer step authority to call write tools. See `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent Security`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Broader guidance in `,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy and Compliance`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-evaluation`,children:`Step 13: Evaluation`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Layer`}),t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`How`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retrieval`}),t.jsx(n.td,{children:`Recall at k, MRR, nDCG`}),t.jsx(n.td,{children:`Per-tenant golden sets of question and relevant documents, built with admins and from clicked citations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Permissions`}),t.jsx(n.td,{children:`Leak rate (must be zero)`}),t.jsx(n.td,{children:`Synthetic tenants with known ACLs; automated tests that query as low-privilege users for planted secrets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Answer`}),t.jsx(n.td,{children:`Faithfulness, citation precision, answer relevance`}),t.jsx(n.td,{children:`LLM judge plus human review samples`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Product`}),t.jsx(n.td,{children:`Citation click-through, thumbs, follow-up rate, deflected tickets`}),t.jsx(n.td,{children:`Online`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Freshness`}),t.jsx(n.td,{children:`Sync lag, revocation propagation time`}),t.jsx(n.td,{children:`Probes: change a test document ACL and time it`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Permission tests run in CI for every change to connectors, ACL resolution or the query layer. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`,t.jsx(n.h2,{id:`high-level-architecture`,children:`High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Control plane, ingestion plane and query plane
flowchart TB
  subgraph Sources
    S1["Drive and SharePoint"]
    S2["Confluence and Jira"]
    S3["Slack"]
  end
  subgraph Ingest["Ingestion plane"]
    CON["Connector workers"]
    BUS[["Change queue"]]
    PIPE["Extract, PII, chunk"]
    EMB["Embedding GPUs"]
    ACLR["ACL resolver"]
  end
  subgraph Storage
    IDX[("Hybrid index · per tenant shards")]
    ACLS[("ACL and identity store")]
    BLOB[("Encrypted content store")]
  end
  subgraph Query["Query plane"]
    GW["API gateway · SSO"]
    ASK["Ask orchestrator"]
    RR["Reranker"]
    LLMG["LLM gateway"]
  end
  S1 --> CON
  S2 --> CON
  S3 --> CON
  CON --> BUS --> PIPE --> EMB --> IDX
  BUS --> ACLR --> ACLS
  ACLR --> IDX
  PIPE --> BLOB
  GW --> ASK
  ASK --> ACLS
  ASK --> IDX
  ASK --> RR
  ASK --> LLMG
`})}),`
`,t.jsx(n.h2,{id:`scaling`,children:`Scaling`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard the index by tenant`}),`, and large tenants across many shards by document ID hash; queries fan out to a tenant's shards only.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quantize vectors`}),` (int8 or binary with rescoring) to fit the index in memory or on fast SSD.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate lanes`}),`: backfill, live content updates, and ACL updates with different priorities.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` principal sets per user and embeddings for repeated queries; answer caching only keyed by tenant, query and exact principal set, with short TTL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding GPUs`}),` autoscale on queue depth; new tenant onboarding is the big burst.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ACL sync lags`}),t.jsx(n.td,{children:`Revoked user may see stale content`}),t.jsx(n.td,{children:`Final re-check against ACL store, late binding for sensitive sources, lag alerts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Group expansion bug`}),t.jsx(n.td,{children:`Mass permission leak`}),t.jsx(n.td,{children:`Fail closed on resolution errors, permission test suite, canary per tenant`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Source API throttling`}),t.jsx(n.td,{children:`Stale index`}),t.jsx(n.td,{children:`Backoff, prioritise recent and popular documents, show freshness`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Missed webhook`}),t.jsx(n.td,{children:`Missing update`}),t.jsx(n.td,{children:`Periodic reconciliation crawl`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Embedding model change`}),t.jsx(n.td,{children:`Mixed vector spaces`}),t.jsx(n.td,{children:`Blue and green re-index, never mix versions in one index`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prompt injection in a document`}),t.jsx(n.td,{children:`Misleading answer`}),t.jsx(n.td,{children:`Treat as data, no write tools, injection classifiers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cross-tenant bug`}),t.jsx(n.td,{children:`Severe breach`}),t.jsx(n.td,{children:`Tenant scope in one enforced library, per-tenant keys, isolation tests`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ACL enforcement`}),t.jsx(n.td,{children:`Early binding plus final re-check`}),t.jsx(n.td,{children:`Pure late binding is slow and rate-limited; pure early binding lags on revocations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`What is indexed in ACLs`}),t.jsx(n.td,{children:`Group IDs plus user IDs`}),t.jsx(n.td,{children:`Expanding groups to users explodes writes on membership changes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retrieval`}),t.jsx(n.td,{children:`Hybrid BM25 plus vectors plus reranker`}),t.jsx(n.td,{children:`Vectors alone miss exact identifiers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tenancy`}),t.jsx(n.td,{children:`Tiered: shared, per-tenant index, dedicated`}),t.jsx(n.td,{children:`One model for all is either too costly or too weak for large customers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sync`}),t.jsx(n.td,{children:`Change feeds plus reconciliation`}),t.jsx(n.td,{children:`Polling everything does not scale with source rate limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Answering`}),t.jsx(n.td,{children:`Abstain when unsupported`}),t.jsx(n.td,{children:`Always answering increases hallucinations`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Permissions enforced twice: inside search and again on the final passages`,`Incremental sync keeps the index fresh without exhausting source API limits`,`Hybrid retrieval handles both exact identifiers and paraphrased questions`,`Tiered tenancy balances cost for small tenants and isolation for large ones`,`Citations make answers verifiable and build trust`],cons:[`Connectors are a long tail of fragile, source-specific integrations`,`ACL semantics differ per source and are hard to model exactly`,`Large index and constant re-embedding are expensive`,`Surfaces existing over-sharing in customer data, which needs admin tooling`,`Freshness is bounded by source APIs and their rate limits`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Glean`}),` built its business on enterprise search with many connectors and permission-aware results, and added an assistant on top.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microsoft 365 Copilot`}),` grounds answers in Microsoft Graph data and only uses content the user already has permission to access, which is why Microsoft guidance stresses fixing over-shared SharePoint content before rollout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Atlassian Rovo`}),` and `,t.jsx(n.strong,{children:`Slack AI`}),` answer questions over Confluence, Jira and Slack content within the user's existing access.`]}),`
`,t.jsx(n.li,{children:`Source platforms expose change APIs designed for this, such as Google Drive's changes feed and Microsoft Graph delta queries.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic retrieval`}),`: the assistant plans multiple searches, reads documents and refines queries instead of a single retrieve-then-answer step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MCP connectors`}),` expose enterprise tools to assistants in a standard way, which shifts some retrieval to live queries against sources and makes per-user authorisation essential. See `,t.jsx(n.a,{href:`#/agentic-ai/tool-calling-mcp`,children:`Tool Calling and MCP`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long-context models`}),` let assistants read whole documents after retrieval, but do not remove the need for permission filtering or retrieval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Graph-enhanced retrieval`}),` uses people, projects and document relationships as ranking signals.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data security posture tools`}),` that find over-shared content are becoming a prerequisite for assistant rollouts.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`research librarian in a building with locked rooms`}),`. Couriers (connectors) bring copies of new papers and the latest list of who holds which keys. The catalogue (index) notes, on every card, which keys open its room. When you ask a question, the librarian only searches cards for rooms you have keys to, double-checks the latest key list before handing you anything, and answers by quoting the pages with references, saying "I could not find that" rather than guessing, and never "there is something in the locked room".`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do you guarantee a user never sees content they cannot access in the source?`,children:t.jsxs(n.p,{children:[`Combine `,t.jsx(n.strong,{children:`early and late binding`}),`. At ingestion, store allowed principals (users, groups, domain-wide) on every chunk and filter inside the search, so top-k comes only from allowed content. At query time, resolve the user's principals from the identity graph. Before sending passages to the LLM, `,t.jsx(n.strong,{children:`re-check`}),` the small final set against the latest ACL store (and, for very sensitive sources, the source API). Fail closed on any resolution error. Keep ACL updates on a priority sync lane, test with synthetic tenants that plant secrets, and never let the answer hint that restricted documents exist.`]})}),`
`,t.jsx(c,{q:`Why not just filter results after the vector search?`,children:t.jsxs(n.p,{children:[`Because top-k is computed before filtering. For a user with narrow access, the 50 nearest chunks may all be forbidden, leaving nothing or only weak matches, while relevant allowed documents ranked 500th are never seen. Over-fetching helps but is unbounded. Filtering must be applied `,t.jsx(n.strong,{children:`during`}),` the approximate nearest neighbour search (filtered HNSW or IVF), switching to brute force over the allowed subset when the filter is very selective.`]})}),`
`,t.jsx(c,{q:`How do you handle a permission change on a folder with 100,000 documents?`,children:t.jsxs(n.p,{children:[`Avoid rewriting every chunk when possible: index `,t.jsx(n.strong,{children:`group and container principals`}),` rather than expanded users, so adding a person to a group changes only the membership graph. When the folder ACL itself changes, the ACL resolver fans out updates to descendants on a `,t.jsx(n.strong,{children:`priority lane`}),`, updating only the principals field (no re-embedding). Until it completes, the final re-check against the ACL store enforces the new ACL on anything shown. Track propagation time as a metric.`]})}),`
`,t.jsx(c,{q:`How do connectors stay fresh without hitting source rate limits?`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`change feeds`}),` (delta queries, change tokens, event APIs, webhooks) instead of re-listing, store durable cursors, fetch content only when the content hash changes, and apply per-tenant per-source token buckets with backoff. Prioritise recent and popular content, separate backfill from live updates, and run periodic reconciliation crawls to catch missed events and deletions.`]})}),`
`,t.jsx(c,{q:`How would you isolate tenants in the index?`,children:t.jsx(n.p,{children:`Tiered: small tenants share an index with a mandatory tenant filter applied by a single query library; mid-size tenants get their own index or namespace; the largest or regulated tenants get dedicated clusters, region pinning and customer-managed keys. The tenant ID comes only from the authenticated token. Caches are keyed by tenant and principal set. Per-tenant keys enable crypto-shredding on offboarding. Isolation tests run continuously.`})}),`
`,t.jsx(c,{q:`Why hybrid retrieval rather than vectors only?`,children:t.jsx(n.p,{children:`Enterprise questions are full of exact tokens: ticket IDs, error codes, project codenames, people's names. BM25 matches them precisely; embeddings may not. Embeddings handle paraphrase and vague questions. Running both with the same ACL filter, fusing with RRF and reranking with a cross-encoder gives better recall and precision than either. Add enterprise signals such as recency, authority and team affinity.`})}),`
`,t.jsx(c,{q:`How do you make citations trustworthy?`,children:t.jsx(n.p,{children:`Number passages in the prompt, instruct the model to cite every claim and abstain if unsupported, then validate after generation: drop citations to unknown passages, optionally run an entailment check per sentence, and mark low-confidence parts. Link citations to the exact section in the source, opened with the user's own permissions. Measure citation precision in evals and watch citation click-through online.`})}),`
`,t.jsx(c,{q:`How do you evaluate the assistant?`,children:t.jsxs(n.p,{children:[`Separately per layer. `,t.jsx(n.strong,{children:`Retrieval`}),`: recall at k and nDCG on golden question sets per tenant type. `,t.jsx(n.strong,{children:`Permissions`}),`: synthetic tenants with planted secrets queried as low-privilege users, leak rate must be zero, run in CI. `,t.jsx(n.strong,{children:`Answers`}),`: faithfulness and citation precision via LLM judges and human samples. `,t.jsx(n.strong,{children:`Freshness`}),`: probes measuring edit and revocation propagation. `,t.jsx(n.strong,{children:`Online`}),`: thumbs, citation clicks, follow-ups, deflected tickets, all sliced by tenant and source.`]})}),`
`,t.jsx(c,{q:`What do you do about PII and prompt injection in company documents?`,children:t.jsx(n.p,{children:`Detect PII and secrets at ingestion and apply tenant policy: exclude, mask or restrict. Let admins exclude sites, channels and sensitivity labels. Keep telemetry free of raw content. For injection, treat retrieved text strictly as data in delimited blocks, give the answering step no write tools, run injection classifiers, and show sources so users can judge. Any employee can author content, so assume some documents are hostile.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`An enterprise knowledge assistant is `,t.jsx(n.strong,{children:`RAG where permissions are the product`}),`. Sync content, identities and ACLs incrementally through change feeds; chunk, embed and index with `,t.jsx(n.strong,{children:`principals on every chunk`}),`; retrieve with `,t.jsx(n.strong,{children:`hybrid search filtered inside the ANN search`}),`, rerank, and `,t.jsx(n.strong,{children:`re-check ACLs`}),` on the final passages; isolate tenants in tiers; answer only from cited passages or abstain; and evaluate retrieval, faithfulness, freshness and a `,t.jsx(n.strong,{children:`zero leak rate`}),` continuously.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};