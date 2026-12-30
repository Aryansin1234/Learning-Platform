import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Vector Databases & Semantic Search`,summary:`Store embeddings and find the most similar ones fast: the retrieval engine behind semantic search, recommendations and RAG.`,level:`Intermediate`,tags:[`embeddings`,`ANN`,`HNSW`,`IVF`,`pgvector`,`Pinecone`,`Qdrant`,`Milvus`,`RAG`,`hybrid search`],order:15};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`embedding model`}),` turns text, images or products into vectors of a few hundred to a few thousand numbers, placed so that similar meanings end up close together. A `,t.jsx(n.strong,{children:`vector database`}),` stores those vectors and answers "which stored vectors are nearest to this one?" in milliseconds using `,t.jsx(n.strong,{children:`approximate nearest neighbour (ANN)`}),` indexes such as HNSW or IVF. Combined with metadata filters and keyword search, it is the retrieval step in `,t.jsx(n.strong,{children:`RAG`}),` (retrieval-augmented generation).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding`}),`: a fixed-length array of floats, for example 768 or 1536 dimensions, produced by a model such as OpenAI `,t.jsx(n.code,{children:`text-embedding-3-small`}),`, Cohere Embed or open models like BGE and E5. Texts with similar meaning get vectors that point in similar directions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector search (k-NN)`}),`: given a query vector, return the k stored vectors closest to it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector database`}),`: a system that stores vectors with IDs and metadata, builds ANN indexes, supports filtering and updates, and scales the search across nodes. It can be a dedicated product (Pinecone, Qdrant, Milvus, Weaviate) or a feature of an existing database (pgvector for PostgreSQL, OpenSearch and Elasticsearch k-NN, MongoDB Atlas Vector Search, Redis).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Ingest path and query path share the same embedding model
flowchart LR
  subgraph ING [Ingest]
    D["Documents"] --> C["Chunker"]
    C --> E1["Embedding model"]
    E1 --> V[("Vector DB<br/>vector + text + metadata")]
  end
  subgraph QRY [Query]
    Q["User query"] --> E2["Same embedding model"]
    E2 -->|"query vector"| V
    V -->|"top-k similar chunks"| R["Results"]
  end
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keyword search misses meaning.`}),` "How do I reset my password" and "forgot login credentials" share no words but mean the same thing. Embeddings match them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLMs need grounding.`}),` RAG retrieves relevant private documents and puts them in the prompt so the model answers from your data, with citations, instead of guessing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recommendations and deduplication`}),`: "items similar to this one", near-duplicate images, fraud pattern matching.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Brute force does not scale.`}),` Comparing a query against 100 million 1,536-dimension vectors means about 150 billion multiply-adds per query. ANN indexes look at a small fraction of them.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`similarity-metrics`,children:`Similarity metrics`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Formula idea`}),t.jsx(n.th,{children:`Range`}),t.jsx(n.th,{children:`When to use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cosine similarity`}),t.jsx(n.td,{children:`Angle between vectors, ignores length`}),t.jsx(n.td,{children:`-1 to 1 (higher is closer)`}),t.jsx(n.td,{children:`Text embeddings; the common default`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dot product (inner product)`}),t.jsx(n.td,{children:`Sum of element products, includes length`}),t.jsx(n.td,{children:`Unbounded (higher is closer)`}),t.jsx(n.td,{children:`Vectors already normalised (then equals cosine) or models trained for dot product`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Euclidean (L2)`}),t.jsx(n.td,{children:`Straight-line distance`}),t.jsx(n.td,{children:`0 and up (lower is closer)`}),t.jsx(n.td,{children:`Image and some vision embeddings, k-means based indexes`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Most text embedding models output `,t.jsx(n.strong,{children:`normalised`}),` vectors, so cosine, dot product and L2 give the same ranking. Always use the metric the model was trained for.`]}),`
`,t.jsx(n.h2,{id:`ann-indexes`,children:`ANN indexes`}),`
`,t.jsxs(n.p,{children:[`Exact search is accurate but linear in data size. ANN indexes trade a little `,t.jsx(n.strong,{children:`recall`}),` (the share of true nearest neighbours you actually return) for large speed-ups.`]}),`
`,t.jsx(n.h3,{id:`hnsw-hierarchical-navigable-small-world`,children:`HNSW (Hierarchical Navigable Small World)`}),`
`,t.jsx(n.p,{children:`A multi-layer graph. Upper layers have few nodes with long links; the bottom layer has every vector linked to its nearest neighbours. Search starts at the top, greedily walks toward the query, and drops down a layer each time it cannot get closer.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% HNSW search: greedy walk on sparse upper layers, refine on the dense bottom layer
flowchart TB
  subgraph L2 [Layer 2, few nodes]
    A2["entry point"] --> B2["closer node"]
  end
  subgraph L1 [Layer 1]
    B1["same node"] --> C1["closer"] --> D1["closer"]
  end
  subgraph L0 [Layer 0, all vectors]
    D0["same node"] --> E0["neighbour"] --> F0["best candidates, ef_search wide"]
  end
  B2 -->|"descend"| B1
  D1 -->|"descend"| D0
`})}),`
`,t.jsxs(n.p,{children:[`Parameters: `,t.jsx(n.code,{children:`M`}),` (links per node), `,t.jsx(n.code,{children:`ef_construction`}),` (build quality), `,t.jsx(n.code,{children:`ef_search`}),` (search breadth; higher means better recall, slower queries).`]}),`
`,t.jsx(n.h3,{id:`ivf-inverted-file-index`,children:`IVF (inverted file index)`}),`
`,t.jsxs(n.p,{children:[`Run k-means to split vectors into `,t.jsx(n.code,{children:`nlist`}),` clusters. At query time, find the `,t.jsx(n.code,{children:`nprobe`}),` closest centroids and only scan vectors in those clusters. Fast to build, lower memory than HNSW, but recall drops for queries near cluster borders unless `,t.jsx(n.code,{children:`nprobe`}),` is raised.`]}),`
`,t.jsx(n.h3,{id:`pq-product-quantization`,children:`PQ (product quantization)`}),`
`,t.jsxs(n.p,{children:[`A compression technique, usually combined with IVF (IVF-PQ). Each vector is split into sub-vectors, and each sub-vector is replaced by the ID of its nearest centroid in a small codebook. A 1,536-float vector (6 KB) can shrink to under 100 bytes. Distances are approximate, so systems often `,t.jsx(n.strong,{children:`re-score`}),` the top candidates with full vectors. Simpler options are `,t.jsx(n.strong,{children:`scalar quantization`}),` (float32 to int8) and `,t.jsx(n.strong,{children:`binary quantization`}),` (1 bit per dimension).`]}),`
`,t.jsx(n.h3,{id:`diskann`,children:`DiskANN`}),`
`,t.jsxs(n.p,{children:[`A graph index (Vamana) designed to live mostly on `,t.jsx(n.strong,{children:`SSD`}),`, with only compressed vectors in RAM. It serves billion-scale datasets on one machine with good recall, at the cost of SSD reads per query. Used in Azure services, Milvus and as StreamingDiskANN in pgvectorscale.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Index`}),t.jsx(n.th,{children:`Recall`}),t.jsx(n.th,{children:`Query speed`}),t.jsx(n.th,{children:`Memory`}),t.jsx(n.th,{children:`Build time`}),t.jsx(n.th,{children:`Updates`}),t.jsx(n.th,{children:`Good for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flat (brute force)`}),t.jsx(n.td,{children:`100 percent`}),t.jsx(n.td,{children:`Slow, linear`}),t.jsx(n.td,{children:`Full vectors`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Trivial`}),t.jsx(n.td,{children:`Under about 100k vectors, ground truth`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HNSW`}),t.jsx(n.td,{children:`Very high`}),t.jsx(n.td,{children:`Very fast`}),t.jsx(n.td,{children:`High (vectors + graph)`}),t.jsx(n.td,{children:`Slow`}),t.jsx(n.td,{children:`Good inserts, deletes are harder`}),t.jsx(n.td,{children:`Default for most workloads that fit in RAM`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IVF-Flat`}),t.jsx(n.td,{children:`High, depends on nprobe`}),t.jsx(n.td,{children:`Fast`}),t.jsx(n.td,{children:`Full vectors`}),t.jsx(n.td,{children:`Fast, needs training`}),t.jsx(n.td,{children:`Needs retraining if data drifts`}),t.jsx(n.td,{children:`Large datasets, batch loads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IVF-PQ`}),t.jsx(n.td,{children:`Medium, re-score helps`}),t.jsx(n.td,{children:`Very fast`}),t.jsx(n.td,{children:`Very low`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Same as IVF`}),t.jsx(n.td,{children:`Hundreds of millions to billions in RAM`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DiskANN`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Fast (SSD-bound)`}),t.jsx(n.td,{children:`Low RAM`}),t.jsx(n.td,{children:`Slow`}),t.jsx(n.td,{children:`Supported in newer versions`}),t.jsx(n.td,{children:`Billion-scale on SSD, cost-sensitive`})]})]})]}),`
`,t.jsx(n.h2,{id:`filtering-and-hybrid-search`,children:`Filtering and hybrid search`}),`
`,t.jsx(n.h3,{id:`metadata-filtering`,children:`Metadata filtering`}),`
`,t.jsxs(n.p,{children:[`Real queries say "similar chunks, but only for `,t.jsx(n.code,{children:`tenant_id = acme`}),` and `,t.jsx(n.code,{children:`lang = en`}),`". Three approaches:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-filtering`}),`: search top-k, then drop non-matching results. Simple, but if the filter is selective you may end up with zero results.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-filtering`}),`: filter first, then search only matching vectors. Accurate, but slow if it falls back to brute force.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filtered index traversal`}),`: the ANN search skips non-matching nodes while walking the graph (Qdrant, Weaviate, Milvus, and pgvector 0.8 iterative scans). This is what modern engines do.`]}),`
`]}),`
`,t.jsx(n.p,{children:`For strict multi-tenancy, use a separate collection, partition or namespace per tenant, so a filter bug cannot leak data.`}),`
`,t.jsx(n.h3,{id:`hybrid-search`,children:`Hybrid search`}),`
`,t.jsxs(n.p,{children:[`Embeddings are weak on exact terms: product codes, error IDs, names. `,t.jsx(n.strong,{children:`Hybrid search`}),` runs BM25 keyword search and vector search and merges the lists, usually with `,t.jsx(n.strong,{children:`Reciprocal Rank Fusion (RRF)`}),`: each document scores the sum of `,t.jsx(n.code,{children:`1 / (k + rank)`}),` across lists. A `,t.jsx(n.strong,{children:`reranker`}),` (cross-encoder such as Cohere Rerank or BGE reranker) then rescores the top 50-100 candidates by reading the query and each chunk together, which is more accurate than vector similarity alone.`]}),`
`,t.jsx(n.h3,{id:`pgvector-example`,children:`pgvector example`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
  id bigserial PRIMARY KEY,
  tenant_id text NOT NULL,
  content text NOT NULL,
  embedding vector(1536)
);

CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops)
  WITH (m = 16, ef_construction = 64);

-- <=> is cosine distance; smaller is closer
SET hnsw.ef_search = 100;
SELECT id, content, 1 - (embedding <=> $1) AS similarity
FROM chunks
WHERE tenant_id = 'acme'
ORDER BY embedding <=> $1
LIMIT 20;
`})}),`
`,t.jsx(n.h2,{id:`rag-pipeline-and-chunking`,children:`RAG pipeline and chunking`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Retrieval-augmented generation: correct order of steps at query time
sequenceDiagram
  autonumber
  participant U as User
  participant A as RAG service
  participant E as Embedding model
  participant V as Vector DB
  participant R as Reranker
  participant L as LLM
  U->>A: question
  A->>E: embed question
  E-->>A: query vector
  A->>V: ANN top 50 with tenant filter, plus BM25
  V-->>A: candidate chunks
  A->>R: rerank question against candidates
  R-->>A: top 5 chunks
  A->>L: prompt with instructions, chunks, question
  L-->>A: grounded answer with citations
  A-->>U: streamed answer
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Chunking`}),` decides what a "document" is for retrieval:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fixed-size with overlap`}),`: for example 500 tokens with 50 tokens overlap. Simple and robust.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structure-aware`}),`: split on headings, paragraphs, code blocks or table rows so chunks are coherent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic chunking`}),`: split where embedding similarity between sentences drops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Parent-child`}),`: embed small chunks for precise matching, but send the larger parent section to the LLM for context.`]}),`
`,t.jsxs(n.li,{children:[`Store `,t.jsx(n.strong,{children:`metadata`}),` with each chunk (source URL, section title, tenant, updated date, ACL) for filtering and citations.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Too small and chunks lose context; too large and the embedding becomes a blurry average and wastes prompt tokens.`}),`
`,t.jsx(n.h2,{id:`walkthrough-a-rag-query`,children:`Walkthrough: a RAG query`}),`
`,t.jsx(c,{title:`RAG: from user question to grounded answer`,height:360,nodes:[{id:`user`,label:`User`,sub:`support portal`,x:9,y:50,kind:`user`},{id:`app`,label:`RAG service`,sub:`Python API`,x:34,y:50,kind:`service`},{id:`embed`,label:`Embedding API`,sub:`text-embedding-3-small`,x:62,y:14,kind:`external`},{id:`vdb`,label:`Qdrant`,sub:`HNSW, cosine`,x:88,y:34,kind:`db`},{id:`rerank`,label:`Reranker`,sub:`cross-encoder`,x:88,y:76,kind:`worker`},{id:`llm`,label:`LLM`,sub:`chat completion`,x:60,y:86,kind:`external`}],steps:[{from:`user`,to:`app`,label:`How do I rotate API keys?`,detail:`The question arrives with the user session, which tells the service the tenant is acme and the user role.`},{from:`app`,to:`embed`,label:`POST /embeddings`,detail:`The question is embedded with the same model used at ingest time. Mixing models makes the vectors incomparable.`},{from:`embed`,to:`app`,label:`float[1536]`,tone:`ok`,detail:`A normalised 1536-dimension vector comes back in tens of milliseconds.`},{from:`app`,to:`vdb`,label:`search limit=50, tenant=acme`,detail:`Qdrant walks the HNSW graph while applying the tenant filter, and the service also runs a BM25 query for exact terms like API key.`},{from:`vdb`,to:`app`,label:`50 chunks + scores`,tone:`ok`,detail:`Candidates come back with their text and metadata. The two result lists are merged with reciprocal rank fusion.`},{from:`app`,to:`rerank`,label:`rerank(query, 50 chunks)`,detail:`A cross-encoder reads the question and each chunk together and scores relevance more accurately than vector distance.`},{from:`rerank`,to:`app`,label:`top 5 chunks`,tone:`ok`,detail:`Only the five best chunks are kept, to fit the context window and reduce cost and distraction.`},{from:`app`,to:`llm`,label:`system + 5 chunks + question`,detail:`The prompt tells the model to answer only from the provided sources and cite them by ID.`},{from:`llm`,to:`app`,label:`answer with [doc-12] citations`,tone:`ok`,detail:`The model returns a grounded answer. The service can check that every cited ID was in the context.`},{from:`app`,to:`user`,label:`streamed answer + source links`,tone:`ok`,detail:`Tokens stream to the browser, with links to the source documents so the user can verify.`}]}),`
`,t.jsx(n.h2,{id:`popular-vector-databases`,children:`Popular vector databases`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`System`}),t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`Index options`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`pgvector`}),t.jsx(n.td,{children:`PostgreSQL extension`}),t.jsx(n.td,{children:`HNSW, IVFFlat`}),t.jsx(n.td,{children:`Vectors next to relational data, SQL joins, transactions; good up to tens of millions of vectors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pinecone`}),t.jsx(n.td,{children:`Managed, serverless`}),t.jsx(n.td,{children:`Proprietary`}),t.jsx(n.td,{children:`No ops, namespaces for tenants, hybrid sparse-dense vectors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Qdrant`}),t.jsx(n.td,{children:`Open source (Rust), cloud`}),t.jsx(n.td,{children:`HNSW, quantization`}),t.jsx(n.td,{children:`Strong filtered search, payload indexes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Weaviate`}),t.jsx(n.td,{children:`Open source (Go), cloud`}),t.jsx(n.td,{children:`HNSW, flat, dynamic`}),t.jsx(n.td,{children:`Built-in vectorizer modules, hybrid BM25 + vector`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Milvus / Zilliz`}),t.jsx(n.td,{children:`Open source, distributed`}),t.jsx(n.td,{children:`HNSW, IVF, PQ, DiskANN, GPU`}),t.jsx(n.td,{children:`Billion-scale, separates storage and compute`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OpenSearch / Elasticsearch`}),t.jsx(n.td,{children:`Search engine with k-NN`}),t.jsx(n.td,{children:`HNSW (Lucene, Faiss), IVF`}),t.jsx(n.td,{children:`Mature full-text plus vectors in one query`})]})]})]}),`
`,t.jsx(i,{items:[{title:`Vector feature in your existing DB`,tagline:`pgvector, OpenSearch, MongoDB Atlas`,points:[`One system to run, back up and secure`,`Join vectors with business data and ACLs`,`Transactions keep vectors in sync with rows`,`May hit limits at hundreds of millions of vectors`]},{title:`Dedicated vector database`,tagline:`Pinecone, Qdrant, Milvus, Weaviate`,points:[`Built for ANN at large scale`,`Advanced quantization and filtered search`,`Another system to sync and operate`,`Needs a pipeline to keep it consistent with the source of truth`]}]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Finds results by meaning, across wording and even languages`,`Works for text, images, audio and user behaviour with the same machinery`,`Millisecond queries over millions to billions of vectors with ANN`,`Grounds LLM answers in private, up-to-date data`],cons:[`Approximate: results can miss true neighbours; recall must be measured`,`Weak on exact matches like IDs and codes without hybrid search`,`High memory cost for HNSW on large datasets unless quantized`,`Changing the embedding model means re-embedding everything`,`Hard to explain why a result ranked where it did`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start with pgvector or your existing search engine`}),`; move to a dedicated database when scale or features require it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure recall and relevance`}),` on a labelled evaluation set, not just latency. Tune `,t.jsx(n.code,{children:`ef_search`}),` or `,t.jsx(n.code,{children:`nprobe`}),` against it.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`hybrid search plus a reranker`}),` for production RAG.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version embeddings`}),`: store the model name with each vector, and re-embed into a new index before switching.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`quantization`}),` (int8 or binary with re-scoring) to cut memory 4-32 times.`]}),`
`,t.jsxs(n.li,{children:[`Enforce `,t.jsx(n.strong,{children:`access control at retrieval time`}),` with filters or per-tenant collections, never only in the prompt.`]}),`
`,t.jsxs(n.li,{children:[`Keep chunks `,t.jsx(n.strong,{children:`traceable`}),` to source documents and refresh them when documents change.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spotify`}),`: built Annoy, an early open-source ANN library, for music recommendations; later moved to Voyager, based on HNSW.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meta`}),`: built FAISS, the widely used library for IVF, PQ and GPU vector search.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`E-commerce search`}),`: hybrid keyword plus vector search so "running shoes for flat feet" finds relevant products without exact words.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customer support bots`}),`: RAG over help-centre articles and tickets, filtered by product and customer.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vectors became a feature, not just a product category`}),`: PostgreSQL (pgvector), OpenSearch, Elasticsearch, MongoDB Atlas, Redis, Oracle and SQL Server all ship vector search.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`pgvector 0.8`}),` (late 2024) added iterative index scans, fixing the classic problem of filtered HNSW queries returning too few rows. Timescale's `,t.jsx(n.strong,{children:`pgvectorscale`}),` adds a StreamingDiskANN index for PostgreSQL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quantization by default`}),`: binary and int8 quantization with re-scoring (for example Elasticsearch BBQ, Qdrant binary quantization) cut memory by large factors with small recall loss. Matryoshka embeddings let you truncate vectors to fewer dimensions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid search is standard`}),`: Milvus 2.5 (late 2024) added built-in BM25 full-text search, and most engines now offer BM25 plus vectors with RRF fusion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon S3 Vectors`}),` (preview July 2025) stores and queries vectors directly in S3 for low-cost, large, infrequently queried collections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Beyond plain RAG`}),`: agentic retrieval, where the LLM issues several searches as tool calls, and late-interaction models like ColBERT and ColPali for higher accuracy on text and document images.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Vector search`}),t.jsx(n.th,{children:`Keyword search (BM25)`}),t.jsx(n.th,{children:`Relational query`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Matches on`}),t.jsx(n.td,{children:`Meaning (embedding closeness)`}),t.jsx(n.td,{children:`Shared terms, weighted by rarity`}),t.jsx(n.td,{children:`Exact predicates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Index`}),t.jsx(n.td,{children:`HNSW, IVF, DiskANN`}),t.jsx(n.td,{children:`Inverted index`}),t.jsx(n.td,{children:`B-tree, hash`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Result`}),t.jsx(n.td,{children:`Ranked by similarity, approximate`}),t.jsx(n.td,{children:`Ranked by relevance score, exact terms`}),t.jsx(n.td,{children:`Exact set`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Weak at`}),t.jsx(n.td,{children:`Exact IDs, rare terms, explainability`}),t.jsx(n.td,{children:`Synonyms, paraphrases, other languages`}),t.jsx(n.td,{children:`Fuzzy or semantic matching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Examples`}),t.jsx(n.td,{children:`Qdrant, pgvector, Pinecone`}),t.jsx(n.td,{children:`Elasticsearch, OpenSearch, Lucene`}),t.jsx(n.td,{children:`PostgreSQL, MySQL`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of a huge `,t.jsx(n.strong,{children:`library where books are shelved by topic, not by title`}),`. Books about similar things sit physically near each other (embeddings). To find what you need, you do not read every shelf; you follow signposts from the big hall to the right wing, then the right aisle, then the right shelf (HNSW layers). A librarian then reads the 50 books you pulled and hands you the best 5 (reranker), and you write your report only from those books (RAG).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is an embedding and why does vector search find things keyword search misses?`,children:t.jsx(n.p,{children:`An embedding is a dense vector produced by a model trained so that inputs with similar meaning map to nearby points. Keyword search (BM25) matches shared terms, so it misses synonyms and paraphrases. Vector search compares meaning: "reset password" and "forgot login" land close together. The flip side is that embeddings are weak on exact strings like order IDs, which is why production systems use hybrid search.`})}),`
`,t.jsxs(s,{q:`Explain HNSW and its main tuning parameters.`,children:[t.jsx(n.p,{children:`HNSW builds a layered proximity graph. Every vector is in the bottom layer, linked to its nearest neighbours; each higher layer contains a random, exponentially smaller subset. A search starts at an entry point in the top layer, moves greedily toward the query, and descends layer by layer, finishing with a wider search in the bottom layer.`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`M`}),`: links per node. Higher gives better recall and more memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`ef_construction`}),`: candidate list size while building. Higher gives a better graph and slower builds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`ef_search`}),`: candidate list size while querying. The main recall versus latency knob.`]}),`
`]}),t.jsx(n.p,{children:`It gives excellent recall and speed but keeps full vectors and the graph in memory.`})]}),`
`,t.jsx(s,{q:`HNSW vs IVF-PQ: when would you choose each?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`HNSW`}),` when the dataset fits in RAM and you want the best recall and latency with frequent inserts. `,t.jsx(n.strong,{children:`IVF-PQ`}),` when you have hundreds of millions or billions of vectors and memory is the constraint: PQ compresses vectors by 10-60 times, and IVF limits the scan to a few clusters. Expect lower recall, so re-score top candidates with full vectors. `,t.jsx(n.strong,{children:`DiskANN`}),` is the third option when you want graph-quality recall at billion scale with data mostly on SSD.`]})}),`
`,t.jsx(s,{q:`How do you combine metadata filters with vector search without losing results?`,children:t.jsxs(n.p,{children:[`Post-filtering (search then filter) can return too few results when the filter is selective. Pre-filtering with brute force is exact but slow. Modern engines apply the filter `,t.jsx(n.strong,{children:`during`}),` index traversal, skipping non-matching nodes and widening the search until k results are found (Qdrant, Weaviate, Milvus, pgvector 0.8 iterative scans). For very selective filters, the planner may switch to exact search over the filtered subset. For tenant isolation, partition by tenant so the filter is structural.`]})}),`
`,t.jsx(s,{q:`Design a RAG system for a company's internal documents.`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingest`}),`: connectors pull documents, keep ACLs, split them into structure-aware chunks with overlap, embed them, and upsert into a vector store with metadata (source, section, ACL groups, updated time). Re-index on change events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Query`}),`: embed the question, run hybrid search (vector + BM25) with an ACL filter for the user's groups, fuse with RRF, rerank the top 50 to the top 5.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Generate`}),`: prompt the LLM to answer only from the provided chunks and cite them; stream the answer with source links.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate and operate`}),`: a labelled question set to measure retrieval recall and answer faithfulness, logging of retrieved chunks, caching of frequent queries, and a re-embedding plan for model upgrades.`]}),`
`]})}),`
`,t.jsx(s,{q:`Cosine similarity, dot product or Euclidean distance: which should you use?`,children:t.jsx(n.p,{children:`Use the metric the embedding model was trained with. For normalised vectors (unit length), all three rank results identically, and dot product is the cheapest to compute. Cosine ignores vector length, which suits text where length is not meaningful. Dot product rewards length, which some recommendation models use to encode popularity. L2 is common for image embeddings and clustering-based indexes.`})}),`
`,t.jsx(s,{q:`Why does chunk size matter in RAG and how do you choose it?`,children:t.jsx(n.p,{children:`Each chunk becomes one embedding. Too large and the vector averages many topics, so it matches nothing precisely, and it wastes prompt tokens. Too small and the chunk lacks context, so the LLM gets fragments. Start around 300-800 tokens with 10-20 percent overlap, split on document structure, and measure retrieval quality on real questions. Parent-child retrieval (match small chunks, send the parent section) gets the benefits of both.`})}),`
`,t.jsx(s,{q:`When should you use pgvector instead of a dedicated vector database?`,children:t.jsx(n.p,{children:`Use pgvector when you already run PostgreSQL, the dataset is up to tens of millions of vectors, and you want vectors in the same transaction as the rows they describe, with SQL filters, joins and existing backup and access control. Move to a dedicated system (Qdrant, Milvus, Pinecone) for hundreds of millions to billions of vectors, very high query rates, heavy filtered search at scale, or advanced quantization and multi-tenant features, accepting a second system to keep in sync.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Vector database = `,t.jsx(n.strong,{children:`store embeddings, find nearest neighbours fast, with filters`}),`. In interviews, cover the embedding step, the similarity metric, the ANN index trade-off (HNSW for RAM and recall, IVF-PQ or DiskANN for scale), filtered and hybrid search with reranking, and the full `,t.jsx(n.strong,{children:`RAG order`}),`: embed, retrieve, rerank, prompt, answer.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};