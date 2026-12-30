import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Embeddings & Semantic Search`,summary:`Turn text into vectors that capture meaning, compare them with cosine similarity, search millions of them with ANN indexes, and combine them with keyword search and reranking.`,level:`Core`,tags:[`embeddings`,`semantic search`,`cosine similarity`,`Matryoshka`,`HNSW`,`IVF`,`PQ`,`BM25`,`hybrid search`,`reranking`],order:3};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`embedding`}),` is a list of numbers (a vector) that represents the meaning of a piece of text, an image or an item. A trained `,t.jsx(n.strong,{children:`embedding model`}),` places similar meanings close together, so "reset my password" and "forgot login credentials" land near each other even though they share no words. `,t.jsx(n.strong,{children:`Semantic search`}),` embeds the query and finds the nearest stored vectors using `,t.jsx(n.strong,{children:`cosine similarity`}),` and an `,t.jsx(n.strong,{children:`approximate nearest neighbour`}),` index such as HNSW. Production search usually combines this with `,t.jsx(n.strong,{children:`BM25`}),` keyword search (`,t.jsx(n.strong,{children:`hybrid search`}),`) and a `,t.jsx(n.strong,{children:`reranker`}),`, and the same vectors power clustering, deduplication, classification and recommendations.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding`}),`: a fixed-length vector of floats, for example 384, 768, 1,024 or 1,536 numbers, produced by a model from an input.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding space`}),`: the geometric space those vectors live in. Directions and distances in it carry meaning learned from data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding model`}),`: a neural network (usually a transformer encoder) trained so that related inputs get nearby vectors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic search`}),`: retrieval by meaning: embed the query, return items whose vectors are closest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`k-nearest neighbours (k-NN)`}),`: the k stored vectors closest to a query vector. `,t.jsx(n.strong,{children:`ANN`}),` finds them approximately but much faster.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keyword search misses synonyms and paraphrases.`}),` Embeddings match on meaning across wording and even across languages with multilingual models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RAG depends on it.`}),` The quality of a retrieval-augmented system is capped by retrieval quality. See `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One representation, many uses`}),`: search, recommendations, clustering, deduplication, anomaly detection, classification and semantic caching all reuse the same vectors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cheap compared with LLM calls.`}),` Embedding a query costs a tiny fraction of a generation call, and comparing vectors is plain arithmetic.`]}),`
`,t.jsx(n.li,{children:`Interviewers commonly probe metric choice, ANN trade-offs, chunking and why hybrid search beats pure vector search.`}),`
`]}),`
`,t.jsx(o,{items:[{value:`384-3,072`,label:`Typical embedding dimensions for popular text models`},{value:`~6.1 GB`,label:`1M vectors x 1,536 dims x 4 bytes (float32), before index overhead`},{value:`4x / 32x`,label:`Memory saved by int8 / binary quantization versus float32`},{value:`95-99%`,label:`Typical target recall at k for a tuned ANN index`},{value:`k = 60`,label:`Common constant in reciprocal rank fusion for hybrid search`},{value:`50-200`,label:`Typical number of candidates passed to a reranker`}]}),`
`,t.jsx(n.h2,{id:`what-vectors-mean`,children:`What vectors mean`}),`
`,t.jsxs(n.p,{children:[`Imagine describing animals with two numbers: size and how domesticated they are. A cat is (0.2, 0.9), a tiger (0.7, 0.1), a dog (0.4, 0.95). Cat and dog are close; cat and tiger are further apart. Embeddings do the same with hundreds of dimensions that are `,t.jsx(n.strong,{children:`learned`}),`, not hand-designed, and usually not individually interpretable.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Closeness means relatedness`}),` in whatever sense the model was trained for: topical similarity, paraphrase, question to answer, or user to item.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Directions can carry relations.`}),` The classic word2vec finding (2013) was that `,t.jsx(n.code,{children:`king - man + woman`}),` lands near `,t.jsx(n.code,{children:`queen`}),`. Modern sentence embeddings are less cleanly linear, but the intuition holds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meaning depends on the model.`}),` Vectors from two different models live in different spaces and must never be compared with each other.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`how-embedding-models-are-trained`,children:`How embedding models are trained`}),`
`,t.jsxs(n.p,{children:[`Most modern text embedding models are `,t.jsx(n.strong,{children:`bi-encoders`}),` trained with `,t.jsx(n.strong,{children:`contrastive learning`}),`: pull matching pairs together, push non-matching pairs apart.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Contrastive training: matched pairs pulled together, others in the batch pushed apart
flowchart LR
  Q["Query: reset password"] --> ENC1["Encoder"]
  P["Doc: how to change your login"] --> ENC2["Same encoder"]
  N["Doc: shipping rates"] --> ENC3["Same encoder"]
  ENC1 --> VQ["query vector"]
  ENC2 --> VP["positive vector"]
  ENC3 --> VN["negative vector"]
  VQ --> LOSS{"Contrastive loss"}
  VP -->|"pull closer"| LOSS
  VN -->|"push apart"| LOSS
`})}),`
`,t.jsxs(n.p,{children:[`Training pairs come from question-answer sites, title-body pairs, search click logs, parallel translations and synthetic data generated by LLMs. `,t.jsx(n.strong,{children:`Hard negatives`}),`, documents that look relevant but are not, teach the finest distinctions. The text vector is typically the mean of the encoder's token outputs (mean pooling) or the output at a special token, then normalised to length 1.`]}),`
`,t.jsx(n.h2,{id:`similarity-metrics`,children:`Similarity metrics`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Metric`}),t.jsx(n.th,{children:`Computation`}),t.jsx(n.th,{children:`Range`}),t.jsx(n.th,{children:`Higher or lower is closer`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cosine similarity`}),t.jsx(n.td,{children:`dot(a, b) / (norm(a) x norm(b))`}),t.jsx(n.td,{children:`-1 to 1`}),t.jsx(n.td,{children:`Higher`}),t.jsx(n.td,{children:`Ignores length; common default for text`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dot product`}),t.jsx(n.td,{children:`sum of a_i x b_i`}),t.jsx(n.td,{children:`Unbounded`}),t.jsx(n.td,{children:`Higher`}),t.jsx(n.td,{children:`Equals cosine for unit vectors; length can encode popularity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Euclidean (L2)`}),t.jsx(n.td,{children:`sqrt of sum of (a_i - b_i) squared`}),t.jsx(n.td,{children:`0 and up`}),t.jsx(n.td,{children:`Lower`}),t.jsx(n.td,{children:`Common in vision and k-means based indexes`})]})]})]}),`
`,t.jsx(n.h3,{id:`worked-example`,children:`Worked example`}),`
`,t.jsx(n.p,{children:`a = [1, 2, 2], b = [2, 1, 2], c = [-1, 0, 1].`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`norm(a) = sqrt(1 + 4 + 4) = 3, norm(b) = 3, norm(c) = sqrt(2) ≈ 1.414.`}),`
`,t.jsxs(n.li,{children:[`dot(a, b) = 2 + 2 + 4 = 8, so cosine(a, b) = 8 / 9 ≈ `,t.jsx(n.strong,{children:`0.889`}),` (very similar).`]}),`
`,t.jsxs(n.li,{children:[`dot(a, c) = -1 + 0 + 2 = 1, so cosine(a, c) = 1 / (3 x 1.414) ≈ `,t.jsx(n.strong,{children:`0.236`}),` (weakly related).`]}),`
`,t.jsx(n.li,{children:`L2(a, b) = sqrt(1 + 1 + 0) ≈ 1.414.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`For `,t.jsx(n.strong,{children:`unit-length`}),` vectors, squared L2 distance equals 2 - 2 x cosine. Normalise a and b and the squared distance is 2 - 2 x 0.889 ≈ 0.222. So for normalised embeddings, `,t.jsx(n.strong,{children:`cosine, dot product and L2 give identical rankings`}),`, and dot product is the cheapest to compute. Always use the metric the model was trained with.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import numpy as np

def normalize(v):
    return v / np.linalg.norm(v, axis=-1, keepdims=True)

a, b, c = map(np.array, ([1, 2, 2], [2, 1, 2], [-1, 0, 1]))
print(round(normalize(a) @ normalize(b), 3))   # 0.889
print(round(normalize(a) @ normalize(c), 3))   # 0.236

# Brute-force top-k over a matrix of normalised document vectors
def top_k(query_vec, doc_matrix, k=5):
    scores = doc_matrix @ normalize(query_vec)
    idx = np.argpartition(-scores, k)[:k]
    return idx[np.argsort(-scores[idx])], scores
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Absolute scores are not calibrated.`}),` One model may give unrelated texts a cosine of 0.7, another 0.1. Thresholds such as "duplicate if above 0.92" must be tuned per model on labelled data.`]}),`
`,t.jsx(n.h2,{id:`embedding-models`,children:`Embedding models`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Family (examples)`}),t.jsx(n.th,{children:`Hosting`}),t.jsx(n.th,{children:`Typical dimensions`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`OpenAI `,t.jsx(n.code,{children:`text-embedding-3-small`}),` / `,t.jsx(n.code,{children:`-large`})]}),t.jsx(n.td,{children:`API`}),t.jsx(n.td,{children:`1,536 / 3,072`}),t.jsxs(n.td,{children:[`Support shortening via a `,t.jsx(n.code,{children:`dimensions`}),` parameter`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cohere Embed, Google Gemini and Vertex embeddings, Voyage AI`}),t.jsx(n.td,{children:`API`}),t.jsx(n.td,{children:`Varies by model`}),t.jsx(n.td,{children:`Multilingual options, some with input type hints`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`Sentence-Transformers models such as `,t.jsx(n.code,{children:`all-MiniLM-L6-v2`})]}),t.jsx(n.td,{children:`Self-hosted`}),t.jsx(n.td,{children:`384`}),t.jsx(n.td,{children:`Small and fast, good baseline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`BGE, E5, GTE, Nomic, Jina families`}),t.jsx(n.td,{children:`Self-hosted or API`}),t.jsx(n.td,{children:`384 to 1,024 and up`}),t.jsx(n.td,{children:`Strong open models; check licences`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CLIP-style models`}),t.jsx(n.td,{children:`Self-hosted or API`}),t.jsx(n.td,{children:`Varies`}),t.jsx(n.td,{children:`Text and images in one shared space`})]})]})]}),`
`,t.jsx(n.p,{children:`How to choose:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Benchmark on your own data.`}),` Public leaderboards such as `,t.jsx(n.strong,{children:`MTEB`}),` are a good shortlist, but domain (legal, medical, code, your product names) changes rankings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asymmetric search`}),` (short query, long passage) benefits from models trained for it. Some require prefixes, for example E5 expects `,t.jsx(n.code,{children:`query: `}),` and `,t.jsx(n.code,{children:`passage: `}),`, and some APIs take an input type such as query or document. Getting this wrong quietly lowers quality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Language coverage`}),`: use a multilingual model if queries and documents can differ in language.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Max input length`}),`: many models truncate at 512 tokens; longer text is silently cut.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost of switching`}),`: changing models means re-embedding the entire corpus, because old and new vectors are incompatible.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")
docs = ["How to reset your password", "Shipping rates for Europe", "Change your login email"]
doc_vecs = model.encode(docs, normalize_embeddings=True)          # shape (3, 384)
q = model.encode("I forgot my login credentials", normalize_embeddings=True)

scores = doc_vecs @ q
for doc, s in sorted(zip(docs, scores), key=lambda x: -x[1]):
    print(f"{s:.3f}  {doc}")
`})}),`
`,t.jsx(n.h2,{id:`dimensions-matryoshka-truncation-and-quantization`,children:`Dimensions, Matryoshka truncation and quantization`}),`
`,t.jsx(n.p,{children:`More dimensions can capture more nuance but cost more memory, bandwidth and compute per comparison.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Matryoshka Representation Learning`}),` (Kusupati et al., 2022) trains the model so that the `,t.jsx(n.strong,{children:`first`}),` dimensions carry the most important information, like nested dolls. You can truncate a 3,072-dimension vector to 1,024 or 256 dimensions, `,t.jsx(n.strong,{children:`renormalise`}),`, and keep most of the retrieval quality. OpenAI's `,t.jsx(n.code,{children:`text-embedding-3`}),` models and several open models such as Nomic Embed support this.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def truncate(vec, dims):
    v = vec[:dims]
    return v / np.linalg.norm(v)    # renormalise after cutting

small = truncate(full_vector, 256)   # 12x less memory than 3,072 dims
`})}),`
`,t.jsxs(n.p,{children:[`A common pattern is `,t.jsx(n.strong,{children:`two-stage retrieval`}),`: search with short truncated vectors to get candidates fast, then rescore candidates with full vectors.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Quantization`}),` shrinks each number instead of the count:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Representation`}),t.jsx(n.th,{children:`Bytes for 1,536 dims`}),t.jsx(n.th,{children:`Relative memory`}),t.jsx(n.th,{children:`Quality impact`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`float32`}),t.jsx(n.td,{children:`6,144`}),t.jsx(n.td,{children:`1x`}),t.jsx(n.td,{children:`Baseline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`float16`}),t.jsx(n.td,{children:`3,072`}),t.jsx(n.td,{children:`0.5x`}),t.jsx(n.td,{children:`Negligible`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`int8 (scalar quantization)`}),t.jsx(n.td,{children:`1,536`}),t.jsx(n.td,{children:`0.25x`}),t.jsx(n.td,{children:`Small`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Binary (1 bit per dim)`}),t.jsx(n.td,{children:`192`}),t.jsx(n.td,{children:`1/32x`}),t.jsx(n.td,{children:`Noticeable; rescore top results with full vectors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PQ, 96 sub-vectors x 1 byte`}),t.jsx(n.td,{children:`96`}),t.jsx(n.td,{children:`1/64x`}),t.jsx(n.td,{children:`Moderate; tunable`})]})]})]}),`
`,t.jsx(n.h2,{id:`chunk-embeddings`,children:`Chunk embeddings`}),`
`,t.jsxs(n.p,{children:[`Embedding a 50-page document as one vector blurs every topic in it into one point. For search and RAG you split documents into `,t.jsx(n.strong,{children:`chunks`}),` and embed each.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chunk size`}),`: roughly 200 to 800 tokens is a common starting range. Smaller chunks are precise but lose context; larger ones carry context but dilute the signal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Overlap`}),`: 10 to 20 percent overlap avoids splitting an answer across a boundary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structure-aware splitting`}),`: split on headings, paragraphs, functions in code or table rows rather than fixed character counts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add context`}),`: prefix each chunk with the document title and section heading before embedding, so a chunk saying "it expires after 30 days" is still findable as being about API keys.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store metadata`}),` with each vector: source document ID, section, URL, timestamp, access control labels. Filters and citations depend on it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Re-embed on change`}),`: hash chunk text and re-embed only chunks that changed.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Deeper techniques such as parent-child chunks, late chunking and contextual retrieval are in `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`.`]}),`
`,t.jsx(l,{title:`Indexing documents and answering a semantic query`,height:320,nodes:[{id:`src`,label:`Docs source`,sub:`wiki, PDFs`,x:8,y:22,kind:`external`},{id:`chunk`,label:`Chunker`,sub:`split + metadata`,x:32,y:22,kind:`worker`},{id:`emb`,label:`Embedding model`,sub:`bi-encoder`,x:58,y:50,kind:`service`},{id:`vdb`,label:`Vector index`,sub:`HNSW + filters`,x:88,y:22,kind:`db`},{id:`user`,label:`User`,sub:`search box`,x:8,y:80,kind:`user`},{id:`api`,label:`Search API`,sub:`query service`,x:32,y:80,kind:`service`},{id:`rr`,label:`Reranker`,sub:`cross-encoder`,x:88,y:80,kind:`worker`}],steps:[{from:`src`,to:`chunk`,label:`new doc: API key policy`,detail:`An ingestion job picks up a new or changed document.`},{from:`chunk`,to:`emb`,label:`14 chunks with title prefix`,detail:`The document is split by headings into chunks of a few hundred tokens with small overlap. Each chunk is prefixed with the document and section title.`},{from:`emb`,to:`vdb`,label:`upsert vector + text + metadata`,tone:`ok`,detail:`Each chunk becomes a normalised vector stored with its text, source ID, section and access labels. The HNSW graph links it to its nearest neighbours.`},{from:`user`,to:`api`,label:`when do api keys expire?`,detail:`A user searches in natural language. No document contains this exact phrase.`},{from:`api`,to:`emb`,label:`embed query (query mode)`,detail:`The query is embedded with the same model, using the query prefix or input type the model expects.`},{from:`api`,to:`vdb`,label:`top 50, filter team = payments`,detail:`The ANN index walks the graph to the nearest vectors, applying the metadata filter so users only see documents they may access.`},{from:`vdb`,to:`api`,label:`50 candidates with scores`,detail:`Candidates arrive in milliseconds. The relevant chunk says keys expire after 90 days of inactivity, though it never uses the word when.`},{from:`api`,to:`rr`,label:`score query + each candidate`,detail:`A cross-encoder reads the query and each candidate together, giving more accurate relevance scores than vector similarity alone.`},{from:`rr`,to:`api`,label:`top 5 reordered`,tone:`ok`,detail:`The best chunks are returned to the user, or passed to an LLM as context in a RAG system.`}]}),`
`,t.jsx(n.h2,{id:`approximate-nearest-neighbour-search`,children:`Approximate nearest neighbour search`}),`
`,t.jsxs(n.p,{children:[`Brute force compares the query with every vector: N x d multiply-adds. That is fine for tens of thousands of vectors, and too slow for hundreds of millions. `,t.jsx(n.strong,{children:`ANN indexes`}),` look at a small fraction of vectors and accept that occasionally a true neighbour is missed. The quality measure is `,t.jsx(n.strong,{children:`recall at k`}),`: of the true top k, how many did the index return? The full treatment, including filtering and sharding, is in `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector Databases`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HNSW (Hierarchical Navigable Small World)`}),`: a multi-layer proximity graph. Search starts at a sparse top layer, greedily moves toward the query, and descends to denser layers. Excellent recall and latency, supports incremental inserts, but memory-hungry since it stores full vectors plus graph links. Knobs: `,t.jsx(n.code,{children:`M`}),` (links per node), `,t.jsx(n.code,{children:`efConstruction`}),` (build quality), `,t.jsx(n.code,{children:`efSearch`}),` (search breadth: higher means better recall and slower).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IVF (inverted file)`}),`: cluster vectors with k-means into `,t.jsx(n.code,{children:`nlist`}),` buckets. At query time, scan only the `,t.jsx(n.code,{children:`nprobe`}),` closest buckets. Cheaper to build and smaller than HNSW; recall depends on `,t.jsx(n.code,{children:`nprobe`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PQ (product quantization)`}),`: split each vector into sub-vectors and replace each with the ID of its nearest centroid from a small codebook. A 1,536-dimension float vector (6 KB) can become 96 bytes. Distances are approximated with lookup tables. Usually combined with IVF as `,t.jsx(n.strong,{children:`IVF-PQ`}),` for billion-scale search in memory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DiskANN-style indexes`}),` keep a graph on SSD with compressed vectors in RAM, for very large collections at lower memory cost.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Index`}),t.jsx(n.th,{children:`Memory`}),t.jsx(n.th,{children:`Build cost`}),t.jsx(n.th,{children:`Query speed`}),t.jsx(n.th,{children:`Recall`}),t.jsx(n.th,{children:`Updates`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flat (brute force)`}),t.jsx(n.td,{children:`Full vectors`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Slow at scale`}),t.jsx(n.td,{children:`100%`}),t.jsx(n.td,{children:`Trivial`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`HNSW`}),t.jsx(n.td,{children:`Full vectors plus graph`}),t.jsx(n.td,{children:`Medium-high`}),t.jsx(n.td,{children:`Very fast`}),t.jsx(n.td,{children:`Very high`}),t.jsx(n.td,{children:`Good`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IVF-Flat`}),t.jsx(n.td,{children:`Full vectors`}),t.jsx(n.td,{children:`Medium (k-means)`}),t.jsx(n.td,{children:`Fast`}),t.jsx(n.td,{children:`High, tunable`}),t.jsx(n.td,{children:`OK; retrain if data drifts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IVF-PQ`}),t.jsx(n.td,{children:`Very small`}),t.jsx(n.td,{children:`Medium-high`}),t.jsx(n.td,{children:`Fast`}),t.jsx(n.td,{children:`Medium-high`}),t.jsx(n.td,{children:`OK`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DiskANN`}),t.jsx(n.td,{children:`Small in RAM, large on SSD`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Fast`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Varies by implementation`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import faiss
import numpy as np

d = 384
xb = np.random.rand(100_000, d).astype("float32")
faiss.normalize_L2(xb)                    # inner product on unit vectors = cosine

index = faiss.IndexHNSWFlat(d, 32, faiss.METRIC_INNER_PRODUCT)   # M = 32
index.hnsw.efConstruction = 200
index.add(xb)

index.hnsw.efSearch = 64                  # raise for recall, lower for speed
xq = xb[:5].copy()
scores, ids = index.search(xq, 10)
`})}),`
`,t.jsx(n.h2,{id:`hybrid-search-with-bm25`,children:`Hybrid search with BM25`}),`
`,t.jsxs(n.p,{children:[`Embeddings are weak exactly where keyword search is strong: `,t.jsx(n.strong,{children:`exact identifiers, rare terms, codes and names`}),`. A query for `,t.jsx(n.code,{children:`ERR_CONN_4012`}),` or a product SKU needs a literal match, and a general embedding model may map it near unrelated error codes.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`BM25`}),` is the classic lexical ranking function behind search engines such as Elasticsearch, OpenSearch and Lucene. It scores a document higher when it contains the query terms often (with diminishing returns), when those terms are rare across the corpus (inverse document frequency), and it normalises for document length. See `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search Engines`}),`.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Hybrid search`}),` runs both retrievers and fuses the results. Since BM25 scores and cosine similarities are on incompatible scales, the most common fusion is `,t.jsx(n.strong,{children:`reciprocal rank fusion (RRF)`}),`, which uses only ranks: each document scores the sum over retrievers of 1 / (k + rank), with k typically 60.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Hybrid retrieval: lexical and semantic in parallel, fused by rank, then reranked
flowchart LR
  Q["User query"] --> BM["BM25 index"]
  Q --> EMB["Embed query"]
  EMB --> ANN["Vector ANN index"]
  BM -->|"top 50 by BM25"| F["Reciprocal rank fusion"]
  ANN -->|"top 50 by cosine"| F
  F -->|"top 50 fused"| RR["Cross-encoder reranker"]
  RR -->|"top 5"| OUT["Results or LLM context"]
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def reciprocal_rank_fusion(result_lists, k=60):
    """result_lists: list of ranked lists of doc IDs, best first."""
    scores = {}
    for results in result_lists:
        for rank, doc_id in enumerate(results, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)

fused = reciprocal_rank_fusion([bm25_ids, vector_ids])
`})}),`
`,t.jsxs(n.p,{children:[`Alternatives: a weighted sum of min-max normalised scores (needs tuning per query type), or `,t.jsx(n.strong,{children:`learned sparse`}),` models such as SPLADE that produce keyword-like vectors with learned term expansion. Many vector databases and search engines now offer hybrid queries natively.`]}),`
`,t.jsx(n.h2,{id:`reranking`,children:`Reranking`}),`
`,t.jsxs(n.p,{children:[`Bi-encoders embed query and document `,t.jsx(n.strong,{children:`separately`}),`, which is what makes pre-computation and ANN possible, but they never see the two texts together. A `,t.jsx(n.strong,{children:`cross-encoder reranker`}),` reads the query and one candidate as a single input and outputs a relevance score. It is much more accurate and much slower, so it is applied only to the top candidates.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two-stage retrieval: cheap recall first, expensive precision second
sequenceDiagram
  participant A as Search API
  participant R as Retrievers
  participant X as Reranker
  A->>R: hybrid query, top 100
  R-->>A: 100 candidates in about 20 ms
  A->>X: query plus 100 candidate texts
  Note over X: Cross-encoder scores each pair
  X-->>A: relevance scores
  A->>A: keep top 5, apply score threshold
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Options`}),`: hosted rerank APIs (for example Cohere Rerank, Voyage), open cross-encoders (for example BGE rerankers, `,t.jsx(n.code,{children:`ms-marco`}),` cross-encoders from Sentence-Transformers), or an LLM prompted to score or rank candidates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency budget`}),`: reranking 50 to 200 short candidates is typically tens to a couple of hundred milliseconds on a GPU or via API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bonus`}),`: rerank scores are better calibrated than cosine scores, so a threshold can drop irrelevant results entirely, which helps a RAG system say "I could not find that".`]}),`
`]}),`
`,t.jsx(n.h2,{id:`beyond-search-clustering-dedup-and-classification`,children:`Beyond search: clustering, dedup and classification`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Use`}),t.jsx(n.th,{children:`How embeddings help`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clustering`}),t.jsx(n.td,{children:`k-means or HDBSCAN on vectors groups similar items`}),t.jsx(n.td,{children:`Group support tickets into themes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deduplication`}),t.jsx(n.td,{children:`Pairs above a tuned similarity threshold are near-duplicates`}),t.jsx(n.td,{children:`Remove repeated web pages before training`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Classification`}),t.jsx(n.td,{children:`Train logistic regression on embeddings, or nearest labelled centroid`}),t.jsx(n.td,{children:`Route tickets to teams with a few hundred labels`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zero-shot labels`}),t.jsx(n.td,{children:`Embed label descriptions, pick the closest to the item`}),t.jsx(n.td,{children:`Tag articles by topic without training`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recommendations`}),t.jsx(n.td,{children:`Nearest items to a user or item vector`}),t.jsx(n.td,{children:`"More like this" for products or articles`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Anomaly detection`}),t.jsx(n.td,{children:`Points far from every cluster are unusual`}),t.jsx(n.td,{children:`Flag odd log lines or transactions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Semantic cache`}),t.jsx(n.td,{children:`Reuse an LLM answer for a near-identical prior query`}),t.jsx(n.td,{children:`Cut LLM cost on FAQ traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Few-shot selection`}),t.jsx(n.td,{children:`Retrieve the most similar labelled examples into a prompt`}),t.jsxs(n.td,{children:[`Dynamic few-shot in `,t.jsx(n.a,{href:`#/ai-llm/prompt-engineering`,children:`Prompt Engineering`})]})]})]})]}),`
`,t.jsx(n.p,{children:`For large-scale deduplication, exact pairwise comparison is quadratic, so systems use ANN or locality-sensitive hashing (for example MinHash for lexical near-duplicates) to find candidate pairs first.`}),`
`,t.jsx(n.h2,{id:`index-lifecycle`,children:`Index lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Embedding model upgrades require a full re-embed and a cutover
stateDiagram-v2
  [*] --> Live
  Live --> Live: incremental upserts and deletes
  Live --> Reembedding: new embedding model chosen
  Reembedding --> ShadowIndex: backfill all chunks
  ShadowIndex --> Evaluating: offline recall and A/B
  Evaluating --> Cutover: better on evals
  Evaluating --> Live: worse, discard
  Cutover --> Live: alias points to new index
`})}),`
`,t.jsx(n.p,{children:`Treat the embedding model as part of the index schema: store the model name and version with every vector, and switch indexes behind an alias.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Matches meaning, synonyms, paraphrases and even other languages`,`One vector serves search, clustering, dedup, classification and recommendations`,`Cheap to compute compared with LLM calls; similarity is simple arithmetic`,`ANN indexes give millisecond search over millions to billions of items`,`Works across modalities with multimodal models`],cons:[`Weak on exact identifiers, numbers, rare jargon and negation`,`Scores are not calibrated; thresholds must be tuned per model`,`Changing the model forces re-embedding the whole corpus`,`Memory-heavy at scale without quantization`,`Opaque: hard to explain why two items are considered similar`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Use embeddings`}),` when users phrase queries in natural language, content is unstructured, vocabulary mismatch is common, or you need similarity for recommendations, clustering or RAG.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Do not rely on them alone`}),` when queries are mostly exact lookups (order IDs, SKUs, error codes), when results must be explainable term by term, or when strict boolean logic matters (must include X, must exclude Y). Use keyword search or structured queries, or go hybrid.`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluate retrieval directly`}),`: build a set of real queries with known relevant documents and track recall at k and MRR or nDCG for every change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start hybrid`}),`: BM25 plus vectors plus a reranker is a strong, robust default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use the same model and preprocessing`}),` for documents and queries, including query or document prefixes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Normalise vectors`}),` and use dot product for speed when the model expects cosine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store model version`}),` with vectors and plan re-embedding as a routine migration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Enrich chunks`}),` with titles and headings; keep metadata for filtering, permissions and citations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quantize or truncate`}),` with Matryoshka models to control memory, and rescore the top results at full precision.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Mixing vectors from two models, or from the same model with and without required prefixes.`}),`
`,t.jsx(n.li,{children:`Embedding documents longer than the model's input limit and silently losing the end.`}),`
`,t.jsx(n.li,{children:`Using a fixed similarity threshold copied from a blog post for a different model.`}),`
`,t.jsx(n.li,{children:`Expecting embeddings to handle negation: "hotels without a pool" and "hotels with a pool" are usually very close.`}),`
`,t.jsx(n.li,{children:`Ignoring access control: retrieval returns a chunk the user is not allowed to see.`}),`
`,t.jsx(n.li,{children:`Tuning only the LLM prompt when the real problem is that retrieval never returned the right chunk.`}),`
`,t.jsx(n.li,{children:`Forgetting deletes: removed documents still answer queries from a stale index.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spotify`}),` open-sourced `,t.jsx(n.strong,{children:`Annoy`}),`, a tree-based ANN library built for music recommendations from embedding vectors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Meta`}),` open-sourced `,t.jsx(n.strong,{children:`FAISS`}),`, a widely used library for vector similarity search and clustering on CPU and GPU, implementing IVF, PQ and HNSW.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google`}),` published `,t.jsx(n.strong,{children:`ScaNN`}),`, an ANN library using anisotropic vector quantization, and offers vector search in Vertex AI.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microsoft Research`}),` published `,t.jsx(n.strong,{children:`DiskANN`}),`, a graph index designed to serve large collections from SSD.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Elasticsearch, OpenSearch, PostgreSQL with pgvector`}),`, and dedicated vector databases such as Pinecone, Qdrant, Milvus and Weaviate all support vector search, most with hybrid keyword plus vector queries.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Matryoshka and quantization-aware embeddings`}),` make flexible dimension counts and binary vectors practical, cutting memory dramatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multimodal embeddings`}),` put text, images and sometimes audio or video into one space, enabling search over screenshots, diagrams and photos with text queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Late-interaction models`}),` such as ColBERT keep one vector per token and match them at query time, improving precision; ColPali-style approaches apply this to page images of documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native hybrid search`}),` in vector databases and search engines, with built-in RRF and sparse vector support.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LLM-based embedding models`}),`, built by adapting decoder LLMs into encoders, rank highly on public benchmarks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Contextual chunk embeddings`}),`, where each chunk is embedded with a short LLM-written description of its place in the document, to fix chunks that lose meaning out of context.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Dense vector search`,tagline:`Match by meaning`,points:[`Embedding model plus ANN index`,`Handles synonyms and paraphrase`,`Weak on exact IDs and rare terms`,`Scores not calibrated`]},{title:`BM25 keyword search`,tagline:`Match by terms`,points:[`Inverted index of tokens`,`Exact, explainable, no model needed`,`Misses vocabulary mismatch`,`Mature tooling: Lucene, Elasticsearch`]},{title:`Cross-encoder reranking`,tagline:`Judge pairs precisely`,points:[`Reads query and document together`,`Most accurate relevance`,`Too slow for whole-corpus search`,`Applied to top 50 to 200 candidates`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Embeddings are like `,t.jsx(n.strong,{children:`placing every book in a giant library by what it is about`}),`, not alphabetically. Cookbooks cluster in one corner, Italian cookbooks in a smaller patch inside it, and a book about pasta history sits nearby. To find something, you walk to the spot where your question would be shelved and look at the closest books (nearest neighbours). An ANN index is a set of signposts that gets you to the right aisle without walking past every shelf. BM25 is the old card catalogue that finds the exact title. A reranker is the librarian who reads your question and the ten books you grabbed and tells you which one actually answers it.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is an embedding and how is an embedding model trained?`,children:t.jsx(n.p,{children:`An embedding is a fixed-length vector representing an input such that semantically similar inputs have nearby vectors. Modern text embedding models are usually transformer encoders trained contrastively: for a batch of (query, relevant passage) pairs, the loss pulls each query toward its passage and pushes it away from other passages in the batch and from mined hard negatives. The output vector is typically a pooled representation of the token outputs, normalised to unit length. Training data comes from QA pairs, titles and bodies, click logs and synthetic LLM-generated pairs.`})}),`
`,t.jsx(c,{q:`Cosine similarity vs dot product vs Euclidean distance: which would you use?`,children:t.jsx(n.p,{children:`Cosine measures the angle and ignores length; dot product includes length; L2 is straight-line distance. For unit-normalised vectors they produce identical rankings, since squared L2 equals 2 minus 2 times cosine, so you use dot product as the cheapest. Use the metric the model was trained for: most text embedding models assume cosine. Dot product without normalisation matters when vector length encodes something useful, such as popularity in some recommendation models. L2 is common for vision models and k-means based indexes.`})}),`
`,t.jsxs(c,{q:`How does HNSW work and what are its trade-offs versus IVF-PQ?`,children:[t.jsxs(n.p,{children:[`HNSW builds a multi-layer graph: every vector is on the bottom layer, linked to its nearest neighbours, and a random subset is promoted to sparser upper layers. Search enters at the top, greedily moves to neighbours closer to the query, and descends, finishing with a wider beam search (`,t.jsx(n.code,{children:`efSearch`}),`) on the bottom layer. It gives excellent recall and low latency and supports incremental inserts, but needs full vectors plus graph links in memory.`]}),t.jsxs(n.p,{children:[`IVF-PQ clusters vectors into lists and compresses them with product quantization, so memory per vector can drop by an order of magnitude or more, enabling billions of vectors on fewer machines. Recall is lower and depends on `,t.jsx(n.code,{children:`nprobe`}),` and code size, and the clusters may need retraining as data drifts. Pick HNSW for up to hundreds of millions with a generous memory budget, IVF-PQ or DiskANN-style indexes for very large or cost-constrained deployments.`]})]}),`
`,t.jsx(c,{q:`Why use hybrid search instead of pure vector search?`,children:t.jsx(n.p,{children:`Dense embeddings capture meaning but are unreliable on exact tokens: product codes, error strings, names, rare jargon and numbers. BM25 is excellent at those and misses paraphrases. Running both and fusing them, usually with reciprocal rank fusion because their scores are on different scales, consistently beats either alone on mixed workloads. A reranker on the fused candidates then fixes ordering. Hybrid is also more robust when the embedding model is weak on your domain vocabulary.`})}),`
`,t.jsx(c,{q:`What is a cross-encoder reranker and why not use it for the whole search?`,children:t.jsx(n.p,{children:`A cross-encoder takes the query and a candidate document together as one input and outputs a relevance score. Because attention spans both texts, it captures fine-grained interactions a bi-encoder cannot, and its scores are better for thresholding. But it must run once per (query, document) pair at query time; nothing can be precomputed. Over a million documents that is a million forward passes per query. So you retrieve 50 to 200 candidates cheaply with BM25 and ANN, then rerank only those.`})}),`
`,t.jsx(c,{q:`What are Matryoshka embeddings and why do they matter?`,children:t.jsx(n.p,{children:`Matryoshka Representation Learning trains a model so that prefixes of the vector are themselves good embeddings: the loss is applied at several truncated lengths. You can cut a 3,072-dimension vector to 512 or 256 dimensions, renormalise, and keep most of the quality. This lets you trade quality for memory and speed without retraining, and enables two-stage search: fast candidate retrieval with short vectors, then rescoring with full vectors. Combined with int8 or binary quantization, storage can shrink by large factors.`})}),`
`,t.jsx(c,{q:`How would you choose chunk size for embedding documents?`,children:t.jsx(n.p,{children:`Balance precision and context. Small chunks (100 to 200 tokens) match specific facts precisely but lose surrounding context and produce more vectors. Large chunks (1,000 tokens and up) keep context but dilute the embedding, so specific queries match poorly, and they consume more LLM context when retrieved. Start around 300 to 600 tokens with 10 to 20 percent overlap, split on document structure (headings, paragraphs, code functions), and prefix chunks with title and section. Then decide empirically with a retrieval eval set measuring recall at k. Techniques like parent-child retrieval let you search small chunks but return their larger parent.`})}),`
`,t.jsx(c,{q:`You switch to a better embedding model. What has to happen?`,children:t.jsx(n.p,{children:`Vectors from different models are not comparable, so the whole corpus must be re-embedded. Plan it as a migration: build a new index in parallel by backfilling all chunks with the new model (rate limits and cost matter at scale), dual-write new and updated documents to both indexes, evaluate offline on a labelled query set and optionally A/B online, then switch an alias to the new index and keep the old one for rollback. Queries must use the new model from the cutover moment. Store model name and version with every vector so mixed states are detectable.`})}),`
`,t.jsx(c,{q:`Besides search, how can embeddings be used in a production system?`,children:t.jsx(n.p,{children:`Clustering tickets or feedback into themes; near-duplicate detection for content moderation and training data hygiene; lightweight classification by training a linear model on embeddings with a few hundred labels; zero-shot tagging by comparing against label descriptions; recommendations via nearest items; anomaly detection by distance from clusters; semantic caching of LLM responses; and selecting the most relevant few-shot examples for a prompt. Each needs thresholds tuned on labelled data, because similarity scores are not calibrated probabilities.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Embeddings turn meaning into `,t.jsx(n.strong,{children:`geometry`}),`: similar things are close. Use the `,t.jsx(n.strong,{children:`same model`}),` for documents and queries, compare `,t.jsx(n.strong,{children:`normalised`}),` vectors with dot product, search at scale with `,t.jsx(n.strong,{children:`ANN`}),` (HNSW, IVF-PQ), and combine with `,t.jsx(n.strong,{children:`BM25`}),` and a `,t.jsx(n.strong,{children:`reranker`}),` for production quality. Measure `,t.jsx(n.strong,{children:`recall at k`}),` on real queries, store the `,t.jsx(n.strong,{children:`model version`}),` with every vector, and remember that embeddings are weak on exact IDs and negation.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};