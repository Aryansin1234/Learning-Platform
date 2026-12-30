import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Search & Inverted Indexes`,summary:`How search engines find matching documents in milliseconds: analyzers, inverted indexes, BM25 ranking, shards and replicas, and hybrid keyword plus vector search.`,level:`Intermediate`,tags:[`inverted index`,`Elasticsearch`,`OpenSearch`,`Lucene`,`BM25`,`analyzer`,`CDC`,`fuzzy search`,`hybrid search`,`RRF`],order:11};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A search engine flips documents into an `,t.jsx(n.strong,{children:`inverted index`}),`: a map from each `,t.jsx(n.strong,{children:`term`}),` to the list of documents that contain it. Text is first run through an `,t.jsx(n.strong,{children:`analyzer`}),` (tokenise, lowercase, stem), queries are analysed the same way, and matches are ranked with `,t.jsx(n.strong,{children:`BM25`}),`. Elasticsearch and OpenSearch split an index into `,t.jsx(n.strong,{children:`shards`}),` with `,t.jsx(n.strong,{children:`replicas`}),`, send each query to every shard (`,t.jsx(n.strong,{children:`scatter-gather`}),`) and merge the best hits. Search is a `,t.jsx(n.strong,{children:`derived copy`}),` of your data, fed from the source database, usually through CDC.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`inverted index`}),` maps `,t.jsx(n.strong,{children:`terms to documents`}),`, the reverse of a normal record that maps a document to its words. For each term it stores a `,t.jsx(n.strong,{children:`postings list`}),`: the IDs of documents containing it, often with term frequency and positions (for phrase queries).`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`search engine`}),` (Elasticsearch, OpenSearch, Solr, all built on `,t.jsx(n.strong,{children:`Apache Lucene`}),`; also Meilisearch, Typesense, Vespa) builds and queries these indexes, ranks results by relevance, and adds features like filters, facets, highlighting, autocomplete and typo tolerance.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Three documents become one inverted index
flowchart LR
  D1["Doc 1: Red running shoes"] --> AN{{"Analyzer"}}
  D2["Doc 2: Blue running jacket"] --> AN
  D3["Doc 3: Red rain jacket"] --> AN
  AN --> T1["red: 1, 3"]
  AN --> T2["run: 1, 2"]
  AN --> T3["shoe: 1"]
  AN --> T4["blue: 2"]
  AN --> T5["jacket: 2, 3"]
  AN --> T6["rain: 3"]
`})}),`
`,t.jsxs(n.p,{children:[`A query for "red jacket" looks up `,t.jsx(n.code,{children:`red`}),` (1, 3) and `,t.jsx(n.code,{children:`jacket`}),` (2, 3). Doc 3 matches both terms, so it ranks first. No document text was scanned.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`WHERE description LIKE '%running shoe%'`}),` cannot use a normal B-tree index and scans every row. It also misses "Running Shoes" and "run shoe".`]}),`
`,t.jsxs(n.li,{children:[`Users expect `,t.jsx(n.strong,{children:`relevance ranking`}),`, `,t.jsx(n.strong,{children:`typo tolerance`}),`, `,t.jsx(n.strong,{children:`synonyms`}),`, `,t.jsx(n.strong,{children:`facets`}),` (counts by brand, price range) and `,t.jsx(n.strong,{children:`autocomplete`}),`, which relational databases do only partially.`]}),`
`,t.jsx(n.li,{children:`Search engines scale horizontally for large corpora and high query rates.`}),`
`]}),`
`,t.jsx(n.h2,{id:`analyzers-and-tokenization`,children:`Analyzers and tokenization`}),`
`,t.jsxs(n.p,{children:[`The same analyzer must run at `,t.jsx(n.strong,{children:`index time`}),` and `,t.jsx(n.strong,{children:`query time`}),`, otherwise terms will not line up.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% english analyzer pipeline
flowchart LR
  IN["Running Shoes, Men's"] --> CF["Character filters: strip HTML, map chars"]
  CF --> TK["Tokenizer: Running / Shoes / Men's"]
  TK --> LC["Lowercase: running / shoes / men's"]
  LC --> SW["Stop words, possessives: running / shoes / men"]
  SW --> ST["Stemmer: run / shoe / men"]
  ST --> OUT["Terms stored in index"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tokenizer`}),`: splits text (standard tokenizer uses Unicode word boundaries; others split on whitespace, n-grams or language rules, for example for Chinese or Japanese).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token filters`}),`: lowercase, stop words, `,t.jsx(n.strong,{children:`stemming`}),` (running → run), `,t.jsx(n.strong,{children:`synonyms`}),` (sneaker → shoe), ASCII folding (café → cafe).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge n-grams`}),` at index time power `,t.jsx(n.strong,{children:`autocomplete`}),`: "sho" matches "shoe" because prefixes are indexed.`]}),`
`,t.jsxs(n.li,{children:[`Fields that should match exactly (SKU, status, email) use a `,t.jsx(n.code,{children:`keyword`}),` type: no analysis, used for filters, sorting and aggregations.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`relevance-tf-idf-and-bm25`,children:`Relevance: TF-IDF and BM25`}),`
`,t.jsx(n.p,{children:`Ranking answers: which matching documents are most relevant?`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Term frequency (TF)`}),`: a term appearing more often in a document counts more, but with diminishing returns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inverse document frequency (IDF)`}),`: rare terms ("gore-tex") matter more than common ones ("shoe").`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Field length normalisation`}),`: a match in a short title beats the same match in a long description.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`BM25`}),` is the default in Lucene, Elasticsearch and OpenSearch. For each query term it computes:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`score(term, doc) = IDF(term) * tf * (k1 + 1) / (tf + k1 * (1 - b + b * docLen / avgDocLen))

k1 = 1.2   controls how fast term frequency saturates
b  = 0.75  controls how much document length is normalised
`})}),`
`,t.jsxs(n.p,{children:[`The document score is the sum over query terms. On top of BM25 you add `,t.jsx(n.strong,{children:`business signals`}),`: field boosts (title over description), recency, popularity or a learned re-ranking model.`]}),`
`,t.jsx(n.h2,{id:`elasticsearch-and-opensearch-architecture`,children:`Elasticsearch and OpenSearch architecture`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`index`}),` is split into `,t.jsx(n.strong,{children:`primary shards`}),`; each shard is a complete Lucene index. Each primary has `,t.jsx(n.strong,{children:`replica shards`}),` on other nodes for availability and extra read capacity.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% 3 primaries, 1 replica each, spread across 3 data nodes
flowchart TB
  subgraph N1 ["data node 1"]
    P0["P0"]
    R2["R2"]
  end
  subgraph N2 ["data node 2"]
    P1["P1"]
    R0["R0"]
  end
  subgraph N3 ["data node 3"]
    P2["P2"]
    R1["R1"]
  end
  P0 -.->|replicates| R0
  P1 -.->|replicates| R1
  P2 -.->|replicates| R2
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),`: a document goes to shard `,t.jsx(n.code,{children:`hash(_routing) % number_of_primary_shards`}),`, where `,t.jsx(n.code,{children:`_routing`}),` defaults to the document `,t.jsx(n.code,{children:`_id`}),`. That is why the primary shard count is fixed at creation; changing it needs the split or shrink APIs, or a reindex.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Segments`}),`: each shard is a set of immutable Lucene segments. New documents land in an in-memory buffer and the `,t.jsx(n.strong,{children:`translog`}),` (for durability).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Refresh`}),` (default every 1 second, for indices that are being searched) writes the buffer into a new searchable segment. That is why search is `,t.jsx(n.strong,{children:`near real-time`}),`: a document becomes visible after the next refresh, not instantly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flush`}),` performs a Lucene commit to disk and trims the translog. `,t.jsx(n.strong,{children:`Merges`}),` combine small segments in the background and purge deleted documents.`]}),`
`,t.jsx(n.li,{children:`Updates are delete plus re-insert internally, since segments are immutable.`}),`
`]}),`
`,t.jsx(n.h3,{id:`indexing-a-document`,children:`Indexing a document`}),`
`,t.jsx(s,{title:`Indexing one product document in Elasticsearch`,height:340,nodes:[{id:`app`,label:`Indexer`,sub:`Kafka consumer`,x:9,y:50,kind:`worker`},{id:`coord`,label:`Coordinating node`,sub:`es-node-1`,x:36,y:50,kind:`lb`},{id:`p0`,label:`Primary shard 0`,sub:`es-node-2`,x:72,y:18,kind:`db`},{id:`r0`,label:`Replica shard 0`,sub:`es-node-3`,x:72,y:82,kind:`db`}],steps:[{from:`app`,to:`coord`,label:`PUT /products/_doc/42`,detail:`The body holds title Red Running Shoes, brand, price and stock. Any node can receive the request and act as coordinator.`},{from:`coord`,to:`coord`,label:`shard = hash(42) % 3 → shard 0`,detail:`The routing value defaults to the _id. The cluster state says primary shard 0 lives on es-node-2.`},{from:`coord`,to:`p0`,label:`index op for _id 42`,detail:`The coordinator forwards the operation to the primary copy, which always handles writes first.`},{from:`p0`,to:`p0`,label:`analyze: red, run, shoe`,detail:`The english analyzer turns the title into terms. The document goes into the in-memory indexing buffer and is appended to the translog.`},{from:`p0`,to:`r0`,label:`replicate op (seq_no 1207)`,detail:`The primary sends the same operation, with its sequence number, to every in-sync replica.`},{from:`r0`,to:`p0`,label:`ack`,tone:`ok`,detail:`The replica has applied it to its own buffer and translog.`},{from:`p0`,to:`coord`,label:`ack`,tone:`ok`,detail:`All in-sync copies have the write, so the primary reports success.`},{from:`coord`,to:`app`,label:`201 Created, result: created`,tone:`ok`,detail:`The write is durable (translog) but not yet searchable.`},{from:`p0`,to:`p0`,label:`refresh (1 s) → new segment`,tone:`warn`,detail:`At the next refresh the buffer becomes a new Lucene segment and the document shows up in searches. Use ?refresh=wait_for only when a caller must read its own write.`}]}),`
`,t.jsx(n.h3,{id:`querying-scatter-gather`,children:`Querying: scatter-gather`}),`
`,t.jsxs(n.p,{children:[`Search runs in two phases, `,t.jsx(n.strong,{children:`query then fetch`}),`:`]}),`
`,t.jsx(s,{title:`Search fan-out across 3 shards with merge`,height:360,nodes:[{id:`client`,label:`Search API`,sub:`shop backend`,x:9,y:50,kind:`service`},{id:`coord`,label:`Coordinating node`,sub:`es-node-1`,x:38,y:50,kind:`lb`},{id:`s0`,label:`Shard 0`,sub:`replica R0`,x:82,y:16,kind:`db`},{id:`s1`,label:`Shard 1`,sub:`primary P1`,x:82,y:50,kind:`db`},{id:`s2`,label:`Shard 2`,sub:`replica R2`,x:82,y:84,kind:`db`}],steps:[{from:`client`,to:`coord`,label:`GET /products/_search match running shoe`,detail:`The query asks for the top 10 hits for running shoe, filtered to in-stock items.`},{from:`coord`,to:`s0`,label:`query phase: top 10, size 10`,detail:`The coordinator sends the query to one copy of every shard in parallel (shown for shard 0). Copies are chosen by adaptive replica selection, so replicas share the load.`},{from:`s1`,to:`coord`,label:`top 10: doc ids + BM25 scores`,detail:`Each shard analyses the query to run and shoe, walks the postings lists, scores matches and returns only IDs and scores, not documents.`},{from:`s2`,to:`coord`,label:`top 10 (slowest shard)`,tone:`warn`,detail:`The coordinator waits for every shard. The slowest one sets the latency, which is why oversharding hurts.`},{from:`coord`,to:`coord`,label:`merge 30 hits → global top 10`,detail:`A priority queue merges the per-shard lists by score. Deep pagination (page 500) is expensive because every shard must return from + size hits.`},{from:`coord`,to:`s1`,label:`fetch phase: _source for 4 ids`,detail:`Now the coordinator asks only the shards that own winning documents for their stored fields and highlights.`},{from:`s1`,to:`coord`,label:`documents + highlights`,tone:`ok`,detail:`Shards 0 and 2 answer their own fetch requests the same way.`},{from:`coord`,to:`client`,label:`200 hits.total, hits[10]`,tone:`ok`,detail:`A typical query on a well-sized cluster finishes in tens of milliseconds.`}]}),`
`,t.jsx(n.h2,{id:`the-indexing-pipeline-keep-search-in-sync`,children:`The indexing pipeline: keep search in sync`}),`
`,t.jsxs(n.p,{children:[`Search is a `,t.jsx(n.strong,{children:`secondary store`}),`. The database stays the source of truth, and the index is rebuilt from it if anything goes wrong.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% CDC keeps the index fresh without dual writes
flowchart LR
  APP["App"] -->|"INSERT / UPDATE"| PG[("PostgreSQL")]
  PG -->|"WAL via logical decoding"| DBZ["Debezium"]
  DBZ --> K[["Kafka: products topic"]]
  K --> IDX["Indexer: enrich, bulk"]
  IDX -->|"_bulk API, external version"| ES[("Elasticsearch")]
  APP -->|"search queries"| ES
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Avoid dual writes`}),` (app writes DB, then writes ES): one can fail and the two drift apart. CDC or a transactional outbox keeps them aligned.`]}),`
`,t.jsxs(n.li,{children:[`Use the `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`_bulk`}),` API`]}),` with batches of hundreds or thousands of documents.`]}),`
`,t.jsxs(n.li,{children:[`Pass the database row version as an `,t.jsx(n.strong,{children:`external version`}),` so out-of-order events cannot overwrite newer data.`]}),`
`,t.jsxs(n.li,{children:[`For mapping changes, `,t.jsx(n.strong,{children:`reindex into a new index`}),` and switch an `,t.jsx(n.strong,{children:`alias`}),` atomically (`,t.jsx(n.code,{children:`products`}),` → `,t.jsx(n.code,{children:`products_v2`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`typo-tolerance-and-autocomplete`,children:`Typo tolerance and autocomplete`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fuzzy queries`}),` match terms within an edit distance (Damerau-Levenshtein). `,t.jsx(n.code,{children:`fuzziness: AUTO`}),` allows 0 edits for terms of 1-2 characters, 1 edit for 3-5 and 2 edits beyond that, so "runnign" finds "running".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autocomplete`}),`: edge n-gram fields, the completion suggester (fast prefix lookups held in memory), or `,t.jsx(n.code,{children:`search_as_you_type`}),` fields.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Synonyms and spelling suggestions`}),` (`,t.jsx(n.code,{children:`term`}),` and `,t.jsx(n.code,{children:`phrase`}),` suggesters) cover vocabulary mismatches.`]}),`
`,t.jsx(n.li,{children:`Meilisearch and Typesense make typo tolerance the default and are popular for small to medium product search.`}),`
`]}),`
`,t.jsx(n.h2,{id:`hybrid-search-keyword-plus-vector`,children:`Hybrid search: keyword plus vector`}),`
`,t.jsxs(n.p,{children:[`Keyword search is precise for exact words, SKUs and names; `,t.jsx(n.strong,{children:`vector (semantic) search`}),` finds meaning ("shoes for a marathon" matches "long-distance running trainers"). Hybrid search runs both and fuses the results.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Run BM25 and kNN in parallel, fuse with reciprocal rank fusion
flowchart LR
  Q["running shoes for marathon"] --> BM["BM25 on inverted index"]
  Q --> EMB["Embedding model"] --> KNN["kNN on HNSW vector index"]
  BM --> RRF{{"Reciprocal rank fusion"}}
  KNN --> RRF
  RRF --> RER["Optional cross-encoder re-rank"]
  RER --> TOP(["Top 10"])
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Reciprocal rank fusion (RRF)`}),` scores each document as the sum of `,t.jsx(n.code,{children:`1 / (k + rank)`}),` over the result lists (k is often 60). It needs no score calibration, which is why it became the standard way to merge BM25 and vector results. Elasticsearch, OpenSearch, Vespa and Postgres-based setups all support this pattern.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Millisecond full-text queries over billions of documents`,`Relevance ranking, typo tolerance, synonyms, facets and highlighting`,`Scales horizontally with shards and replicas`,`Hybrid keyword and vector retrieval for semantic search and RAG`],cons:[`Not a primary database: no multi-document transactions, eventual visibility after refresh`,`Another system to sync, monitor and secure, with its own failure modes`,`Memory and disk hungry; poor shard sizing causes slow queries and cluster instability`,`Mapping changes often need a full reindex`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep the `,t.jsx(n.strong,{children:`database as the source of truth`}),` and feed search through CDC or an outbox.`]}),`
`,t.jsx(n.li,{children:`Size shards sensibly (tens of GB each is a common guideline) and avoid thousands of tiny shards.`}),`
`,t.jsxs(n.li,{children:[`Separate `,t.jsx(n.code,{children:`text`}),` fields (analysed, for matching) from `,t.jsx(n.code,{children:`keyword`}),` fields (exact, for filters, sorting and aggregations).`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`filters`}),` (no scoring, cached) for exact conditions, and `,t.jsx(n.strong,{children:`queries`}),` only for relevance.`]}),`
`,t.jsxs(n.li,{children:[`Version index mappings and reindex behind `,t.jsx(n.strong,{children:`aliases`}),` for zero-downtime changes.`]}),`
`,t.jsxs(n.li,{children:[`Avoid deep pagination with `,t.jsx(n.code,{children:`from`}),`; use `,t.jsx(n.code,{children:`search_after`}),` with a point-in-time.`]}),`
`,t.jsxs(n.li,{children:[`Raise `,t.jsx(n.code,{children:`refresh_interval`}),` (or disable it) during big bulk loads, then restore it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Wikipedia`}),` uses Elasticsearch (through its CirrusSearch extension) for on-site search.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub`}),` built its own code search engine, Blackbird, after years of running code search on Elasticsearch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber, Netflix and many e-commerce sites`}),` run Elasticsearch or OpenSearch for product, log and operational search.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log analytics`}),` (ELK and OpenSearch stacks) is one of the largest uses of inverted indexes.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Elasticsearch is open source again`}),`: in August 2024 Elastic added the OSI-approved AGPL as a licence option alongside SSPL and the Elastic License.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenSearch moved to the OpenSearch Software Foundation`}),` under the Linux Foundation in September 2024, and OpenSearch 3.0 (2025) moved to Lucene 10.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lucene 10`}),` (2024) brought faster query execution and better use of modern hardware, which flows into both Elasticsearch 9 and OpenSearch 3.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector and hybrid search went mainstream`}),`: built-in RRF, quantised vector indexes (Elastic's BBQ binary quantization, OpenSearch disk-based vector search), and semantic field types that embed text automatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BM25 inside Postgres`}),`: extensions such as ParadeDB's `,t.jsx(n.code,{children:`pg_search`}),` bring Lucene-style full-text ranking into PostgreSQL, so smaller teams can skip a separate cluster.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Search engine`}),t.jsx(n.th,{children:`B-tree index in SQL`}),t.jsx(n.th,{children:`Vector database`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Finds`}),t.jsx(n.td,{children:`Documents containing analysed terms, ranked`}),t.jsx(n.td,{children:`Rows with exact or range key matches`}),t.jsx(n.td,{children:`Nearest neighbours by embedding similarity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Structure`}),t.jsx(n.td,{children:`Inverted index (postings lists)`}),t.jsx(n.td,{children:`Sorted tree of keys`}),t.jsx(n.td,{children:`ANN graph or clusters (HNSW, IVF)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Good for`}),t.jsx(n.td,{children:`Full text, facets, typos, logs`}),t.jsx(n.td,{children:`Lookups, joins, ranges`}),t.jsx(n.td,{children:`Semantic search, recommendations, RAG`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Freshness`}),t.jsx(n.td,{children:`Near real-time (refresh)`}),t.jsx(n.td,{children:`Immediate, transactional`}),t.jsx(n.td,{children:`Usually near real-time`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An inverted index is the `,t.jsx(n.strong,{children:`index at the back of a textbook`}),`. Instead of reading every page to find "photosynthesis", you look up the word and get page numbers straight away. The analyzer is the editor who decides that "Photosynthesis" and "photosynthetic" share one entry. Shards are the volumes of an encyclopedia, each with its own back-of-book index: to answer a question you check every volume and combine what you find.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`What is an inverted index and why is it fast?`,children:t.jsx(n.p,{children:`A map from each term to a sorted postings list of document IDs (often with frequencies and positions). A query looks up a handful of terms and intersects or unions their lists, instead of scanning every document. Postings are compressed and sorted, so intersections use skip lists and run very fast. The cost is moved to index time: analysing text and building or merging segments.`})}),`
`,t.jsx(o,{q:`How does Elasticsearch execute a search across shards?`,children:t.jsxs(n.p,{children:[`The receiving node becomes the `,t.jsx(n.strong,{children:`coordinator`}),`. In the `,t.jsx(n.strong,{children:`query phase`}),` it sends the query to one copy of every shard; each shard scores locally and returns the top N IDs and scores. The coordinator merges them into a global top N. In the `,t.jsx(n.strong,{children:`fetch phase`}),` it asks only the owning shards for those documents, then returns them. Latency follows the slowest shard, and deep pagination is expensive because every shard returns from + size results.`]})}),`
`,t.jsx(o,{q:`Why is Elasticsearch called near real-time, and how do you read your own write?`,children:t.jsxs(n.p,{children:[`Indexed documents sit in an in-memory buffer (and the translog) until a `,t.jsx(n.strong,{children:`refresh`}),`, every 1 second by default, turns them into a searchable segment. So a document is durable almost immediately but searchable only after the refresh. To read your own write, use `,t.jsx(n.code,{children:`?refresh=wait_for`}),` on that request, read by ID (GET by ID is real-time), or show the user the value from the primary database. Avoid forcing refresh on every write; it creates many tiny segments.`]})}),`
`,t.jsx(o,{q:`How do you keep a search index in sync with your primary database?`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`change data capture`}),`: Debezium reads the database log and publishes changes to Kafka; an indexer enriches them and writes to Elasticsearch with the `,t.jsx(n.code,{children:`_bulk`}),` API, using the row version as an external version so stale events cannot overwrite newer ones. Alternatively, use a transactional outbox. Avoid dual writes. Keep a full `,t.jsx(n.strong,{children:`reindex`}),` job (into a new index, then swap the alias) for mapping changes and recovery.`]})}),`
`,t.jsx(o,{q:`What is BM25 and how is it different from plain TF-IDF?`,children:t.jsxs(n.p,{children:[`Both reward terms that appear often in a document and rarely across the corpus. BM25 adds `,t.jsx(n.strong,{children:`term-frequency saturation`}),` (parameter k1, so the tenth occurrence adds little) and tunable `,t.jsx(n.strong,{children:`length normalisation`}),` (parameter b, so long documents do not win just by being long). It is the default ranking function in Lucene-based engines; business signals and re-rankers are layered on top.`]})}),`
`,t.jsx(o,{q:`How would you implement typo-tolerant autocomplete for a product search box?`,children:t.jsxs(n.p,{children:[`Index product names into an `,t.jsx(n.strong,{children:`edge n-gram`}),` or `,t.jsx(n.code,{children:`search_as_you_type`}),` field (or use the completion suggester for pure prefix lookups). Query with a prefix match plus `,t.jsx(n.code,{children:`fuzziness: AUTO`}),` for typos, boost by popularity, and limit to a few results. Debounce requests on the client, cache popular prefixes, and keep the autocomplete index small and separate from the full product index if needed.`]})}),`
`,t.jsx(o,{q:`What is hybrid search and how do you combine keyword and vector results?`,children:t.jsxs(n.p,{children:[`Run a `,t.jsx(n.strong,{children:`BM25`}),` query on the inverted index and a `,t.jsx(n.strong,{children:`kNN`}),` query on a vector index of embeddings, then fuse the two ranked lists. `,t.jsx(n.strong,{children:`Reciprocal rank fusion`}),` sums `,t.jsx(n.code,{children:`1 / (k + rank)`}),` per document across lists, which avoids comparing incompatible score scales. Optionally re-rank the fused top results with a cross-encoder. Hybrid wins because keywords catch exact names and codes while vectors catch meaning and paraphrases.`]})}),`
`,t.jsx(o,{q:`How many shards should an index have?`,children:t.jsx(n.p,{children:`Enough that each shard stays a manageable size (a common guideline is roughly 10 to 50 GB) and enough primaries to spread write load, but not so many that each query fans out to hundreds of tiny shards. Every shard costs memory and adds to scatter-gather latency. Add replicas, not primaries, to scale reads. For time-based data such as logs, use rollover indices (data streams with ILM) so each index stays right-sized.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Search = `,t.jsx(n.strong,{children:`analyse text → inverted index → rank with BM25 → scatter-gather across shards`}),`. Treat the search cluster as a derived, near real-time copy fed by CDC, not as the source of truth. In interviews, mention analyzers, refresh latency, shard sizing, query-then-fetch, and hybrid keyword plus vector retrieval with RRF.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};