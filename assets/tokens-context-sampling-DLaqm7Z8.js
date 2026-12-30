import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Tokens, Context Windows & Sampling`,summary:`The practical mechanics of calling an LLM: how text becomes tokens, what tokens cost, how big the context really is, how temperature and top-p pick words, and where latency comes from.`,level:`Core`,tags:[`tokens`,`BPE`,`tokenizer`,`context window`,`temperature`,`top-p`,`streaming`,`TTFT`,`prompt caching`,`cost`],order:2};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`LLMs read and write `,t.jsx(n.strong,{children:`tokens`}),`, subword chunks produced by a tokenizer such as `,t.jsx(n.strong,{children:`BPE`}),`. Tokens are the unit of `,t.jsx(n.strong,{children:`cost`}),` (you pay per input and output token), `,t.jsx(n.strong,{children:`capacity`}),` (the `,t.jsx(n.strong,{children:`context window`}),` caps prompt plus output) and `,t.jsx(n.strong,{children:`latency`}),` (each output token is one forward pass). `,t.jsx(n.strong,{children:`Sampling`}),` settings such as `,t.jsx(n.strong,{children:`temperature`}),`, `,t.jsx(n.strong,{children:`top-p`}),` and `,t.jsx(n.strong,{children:`top-k`}),` decide how the next token is chosen from the model's probabilities. `,t.jsx(n.strong,{children:`Streaming`}),` hides latency by showing tokens as they arrive, and `,t.jsx(n.strong,{children:`prompt caching`}),` makes repeated prompt prefixes cheaper and faster.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token`}),`: the atomic unit an LLM processes, typically a common word, part of a word, a punctuation mark or a few bytes. "unbelievable" might become `,t.jsx(n.code,{children:`un`}),`, `,t.jsx(n.code,{children:`believ`}),`, `,t.jsx(n.code,{children:`able`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tokenizer`}),`: the deterministic program that converts text to token IDs and back. Each model family has its own.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vocabulary`}),`: the fixed set of tokens a model knows, usually tens of thousands to a few hundred thousand entries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context window`}),`: the maximum number of tokens the model can consider in one request, counting system prompt, conversation history, documents, tool definitions and the generated output.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sampling`}),`: the procedure that turns the model's probability distribution into one chosen token.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Your bill is measured in tokens.`}),` A design that sends 20,000 tokens of context per request costs very differently from one that sends 2,000.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Your latency is measured in tokens.`}),` Time to first token grows with input length; total time grows with output length.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Your capacity is measured in tokens.`}),` If history plus documents exceed the context window, the request fails or something must be dropped.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Your quality depends on sampling.`}),` The same prompt with temperature 0 and temperature 1.2 behaves like two different products.`]}),`
`,t.jsx(n.li,{children:`Interview designs for chat assistants and RAG systems commonly expect token budget estimates and a plan for context management.`}),`
`]}),`
`,t.jsx(o,{items:[{value:`~4 chars`,label:`Per token for typical English text (rule of thumb)`},{value:`~0.75 words`,label:`Per token in English, so 1,000 tokens is about 750 words`},{value:`Often more`,label:`Tokens for non-English text than for English with the same meaning; varies by language and tokenizer`},{value:`Output > input`,label:`Output tokens are usually priced several times higher than input tokens`},{value:`TTFT + n x TPOT`,label:`Total latency: time to first token plus output tokens times time per token`},{value:`Prefix only`,label:`Prompt caching matches the identical start of a prompt, not arbitrary pieces`}]}),`
`,t.jsx(n.h2,{id:`tokenization`,children:`Tokenization`}),`
`,t.jsx(n.h3,{id:`why-not-characters-or-words`,children:`Why not characters or words?`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Characters`}),`: tiny vocabulary, but sequences become very long, and attention cost grows with the square of length.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Words`}),`: short sequences, but the vocabulary explodes (every name, typo, URL and inflection), and unseen words cannot be represented.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Subwords`}),`: the compromise. Frequent words get a single token; rare words split into reusable pieces. Any string can be represented.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`byte-pair-encoding-bpe`,children:`Byte Pair Encoding (BPE)`}),`
`,t.jsx(n.p,{children:`BPE, used by GPT models and many others, builds a vocabulary by repeatedly merging the most frequent adjacent pair.`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Start with individual bytes (or characters) as the vocabulary.`}),`
`,t.jsx(n.li,{children:`Count every adjacent pair across the training corpus.`}),`
`,t.jsx(n.li,{children:`Merge the most frequent pair into a new token and record the merge rule.`}),`
`,t.jsx(n.li,{children:`Repeat until the vocabulary reaches the target size.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Tiny example with the corpus `,t.jsx(n.code,{children:`low low low lower lowest`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Step`}),t.jsx(n.th,{children:`Most frequent pair`}),t.jsx(n.th,{children:`New token`}),t.jsx(n.th,{children:`Corpus afterwards`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`(start)`}),t.jsx(n.td,{}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`l o w`}),`, `,t.jsx(n.code,{children:`l o w e r`}),`, `,t.jsx(n.code,{children:`l o w e s t`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`l`}),` + `,t.jsx(n.code,{children:`o`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`lo`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`lo w`}),`, `,t.jsx(n.code,{children:`lo w e r`}),`, `,t.jsx(n.code,{children:`lo w e s t`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`lo`}),` + `,t.jsx(n.code,{children:`w`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`low`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`low`}),`, `,t.jsx(n.code,{children:`low e r`}),`, `,t.jsx(n.code,{children:`low e s t`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`low`}),` + `,t.jsx(n.code,{children:`e`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`lowe`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`low`}),`, `,t.jsx(n.code,{children:`lowe r`}),`, `,t.jsx(n.code,{children:`lowe s t`})]})]})]})]}),`
`,t.jsxs(n.p,{children:[`At inference the tokenizer applies the learned merges in order to split new text. `,t.jsx(n.strong,{children:`Byte-level BPE`}),` starts from the 256 byte values, so any input, including emoji and binary-looking strings, can be encoded with no unknown token. Other schemes include `,t.jsx(n.strong,{children:`WordPiece`}),` (BERT) and `,t.jsx(n.strong,{children:`SentencePiece`}),` with BPE or unigram models (LLaMA, T5), which treat spaces as ordinary symbols.`]}),`
`,t.jsx(n.h3,{id:`tokenization-quirks-that-bite`,children:`Tokenization quirks that bite`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leading spaces matter`}),`: `,t.jsx(n.code,{children:`" Hello"`}),` and `,t.jsx(n.code,{children:`"Hello"`}),` are usually different tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Numbers split unpredictably`}),`: `,t.jsx(n.code,{children:`12345`}),` may be `,t.jsx(n.code,{children:`123`}),` + `,t.jsx(n.code,{children:`45`}),`, one reason arithmetic is unreliable without tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-English text`}),` often uses more tokens for the same meaning, so it costs more and fills context faster.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Code and JSON`}),` whitespace, indentation and long identifiers consume tokens. Minified JSON is cheaper than pretty-printed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Special tokens`}),` mark structure, such as end of text or the start of a chat role. They are inserted by the chat template, not typed by users, and APIs strip attempts to inject them as text.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Different models, different counts.`}),` The same text gives different token counts across providers, so always count with the target model's tokenizer.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`counting-tokens`,children:`Counting tokens`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import tiktoken

enc = tiktoken.get_encoding("cl100k_base")   # pick the encoding for your model
text = "Tokenization is surprisingly important for cost."
ids = enc.encode(text)

print(len(ids))                        # token count
print([enc.decode([i]) for i in ids])  # see the actual pieces
`})}),`
`,t.jsxs(n.p,{children:[`For providers without a public tokenizer, use their token counting endpoint or read the `,t.jsx(n.code,{children:`usage`}),` field returned with every response, which reports input and output tokens actually billed.`]}),`
`,t.jsx(n.h2,{id:`counting-cost`,children:`Counting cost`}),`
`,t.jsxs(n.p,{children:[`Most APIs charge separately for `,t.jsx(n.strong,{children:`input`}),` (prompt) tokens and `,t.jsx(n.strong,{children:`output`}),` (completion) tokens, quoted per million tokens. Cached input tokens are often discounted, and reasoning or thinking tokens are typically billed as output.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def request_cost(input_tokens, output_tokens, cached_tokens=0,
                 in_price=3.00, out_price=15.00, cached_price=0.30):
    """Prices are per million tokens. These numbers are placeholders, not a real price list."""
    uncached = input_tokens - cached_tokens
    return (uncached * in_price + cached_tokens * cached_price + output_tokens * out_price) / 1_000_000

# RAG chat turn: 6,000 prompt tokens (4,000 cacheable system + docs), 400 output tokens
print(round(request_cost(6_000, 400, cached_tokens=4_000), 5))
`})}),`
`,t.jsxs(n.p,{children:[`Back-of-the-envelope for a design interview: 1 million requests per day x 3,000 input tokens x 300 output tokens is 3 billion input and 300 million output tokens per day. Multiply by the per-million prices of your chosen model, then look for the big levers: shorter prompts, caching, smaller models and routing. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency`}),`.`]}),`
`,t.jsx(n.h2,{id:`context-windows`,children:`Context windows`}),`
`,t.jsxs(n.p,{children:[`The context window is a hard limit on `,t.jsx(n.strong,{children:`prompt tokens plus generated tokens`}),`. Everything the model knows about this request has to fit inside it.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% What competes for space inside one context window
flowchart LR
  subgraph CW ["Context window"]
    SYS["System prompt"] --> TOOLS["Tool definitions"]
    TOOLS --> DOCS["Retrieved documents"]
    DOCS --> HIST["Conversation history"]
    HIST --> USER["Latest user message"]
    USER --> OUT["Reserved for output"]
  end
`})}),`
`,t.jsx(n.p,{children:`Sizes vary widely: older and smaller models offer 4K to 32K tokens, many current models 128K to 200K, and some advertise a million or more. Bigger windows are useful, but they are not free.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost and latency`}),` scale with what you send. A 200K-token prompt is slow to prefill and expensive on every call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quality degrades with length.`}),` Models are often worse at using information buried in long inputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Output limits are separate.`}),` A model with a huge context may still cap output at a much smaller number of tokens.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`lost-in-the-middle`,children:`Lost in the middle`}),`
`,t.jsxs(n.p,{children:[`Research by Liu et al. (2023), "Lost in the Middle", found that models answer questions best when the relevant information sits near the `,t.jsx(n.strong,{children:`beginning or end`}),` of a long context, and worse when it is in the `,t.jsx(n.strong,{children:`middle`}),`, a U-shaped curve. Newer models have improved, and synthetic "needle in a haystack" tests are often near perfect, but harder tasks that need reasoning over many scattered facts still degrade with length.`]}),`
`,t.jsx(n.p,{children:`Practical consequences:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Put the `,t.jsx(n.strong,{children:`instructions`}),` and the `,t.jsx(n.strong,{children:`most relevant documents`}),` near the start or the end, and restate the key question after long documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retrieve less, but better`}),`: a few highly relevant chunks beat stuffing in everything. See `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),`.`]}),`
`,t.jsx(n.li,{children:`Test with your own long-context evals rather than trusting the advertised window size.`}),`
`]}),`
`,t.jsx(n.h3,{id:`managing-long-conversations`,children:`Managing long conversations`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Trade-off`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sliding window`}),t.jsx(n.td,{children:`Keep the last N turns`}),t.jsx(n.td,{children:`Simple; forgets early facts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Summarisation`}),t.jsx(n.td,{children:`Replace old turns with a running summary`}),t.jsx(n.td,{children:`Keeps gist; loses detail, costs an extra call`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Retrieval memory`}),t.jsx(n.td,{children:`Store turns as embeddings, fetch relevant ones`}),t.jsx(n.td,{children:`Scales to long histories; retrieval can miss`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Structured state`}),t.jsx(n.td,{children:`Extract facts (name, order ID) into a state object`}),t.jsx(n.td,{children:`Precise; needs schema design`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Truncate documents`}),t.jsx(n.td,{children:`Trim or chunk large tool outputs`}),t.jsx(n.td,{children:`Cheap; may drop the needed part`})]})]})]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/agentic-ai/agent-memory`,children:`Agent Memory`}),` for the agent version of this problem.`]}),`
`,t.jsx(n.h2,{id:`sampling`,children:`Sampling`}),`
`,t.jsxs(n.p,{children:[`At each step the model outputs `,t.jsx(n.strong,{children:`logits`}),`, one raw score per vocabulary token. Softmax converts them to probabilities. Sampling picks one.`]}),`
`,t.jsx(n.h3,{id:`temperature`,children:`Temperature`}),`
`,t.jsxs(n.p,{children:[`Temperature divides the logits before softmax: `,t.jsx(n.code,{children:`p_i = exp(z_i / T) / sum_j exp(z_j / T)`}),`.`]}),`
`,t.jsx(n.p,{children:`Worked example with three candidate tokens and logits 2.0, 1.0 and 0.1:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Temperature`}),t.jsx(n.th,{children:`Token A`}),t.jsx(n.th,{children:`Token B`}),t.jsx(n.th,{children:`Token C`}),t.jsx(n.th,{children:`Effect`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0.5`}),t.jsx(n.td,{children:`0.864`}),t.jsx(n.td,{children:`0.117`}),t.jsx(n.td,{children:`0.019`}),t.jsx(n.td,{children:`Sharper: the top choice dominates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1.0`}),t.jsx(n.td,{children:`0.659`}),t.jsx(n.td,{children:`0.242`}),t.jsx(n.td,{children:`0.099`}),t.jsx(n.td,{children:`The model's raw distribution`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2.0`}),t.jsx(n.td,{children:`0.502`}),t.jsx(n.td,{children:`0.304`}),t.jsx(n.td,{children:`0.194`}),t.jsx(n.td,{children:`Flatter: unlikely tokens get real chances`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`T = 0`}),` (or very near it) means `,t.jsx(n.strong,{children:`greedy decoding`}),`: always take the top token. Best for extraction, classification and code where you want consistency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`T around 0.7 to 1.0`}),` is a common default for chat and creative writing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High T`}),` increases diversity and also errors and incoherence.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`top-k-top-p-and-friends`,children:`Top-k, top-p and friends`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Top-k`}),`: keep only the k most likely tokens, renormalise, sample. Simple, but a fixed k is too many when the model is confident and too few when it is not.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Top-p (nucleus sampling)`}),`: keep the smallest set of tokens whose probabilities add up to at least p (for example 0.9), then sample. Adapts to the model's confidence.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Min-p`}),`: keep tokens whose probability is at least a fraction of the top token's probability. Popular in open-source inference engines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frequency and presence penalties`}),`: lower the score of tokens that already appeared, to reduce repetition.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Seed`}),`: some APIs accept a seed for best-effort reproducibility. Exact determinism is still not guaranteed, because batched GPU computation and floating-point ordering can differ between runs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logit bias`}),`: add or subtract from specific token scores, for example to ban a word.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A common guideline from providers is to tune `,t.jsx(n.strong,{children:`either`}),` temperature `,t.jsx(n.strong,{children:`or`}),` top-p, not both at once.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import numpy as np

def sample(logits, temperature=1.0, top_k=None, top_p=None, rng=np.random.default_rng()):
    if temperature == 0:
        return int(np.argmax(logits))                 # greedy
    z = np.asarray(logits, float) / temperature
    probs = np.exp(z - z.max())
    probs /= probs.sum()

    order = np.argsort(probs)[::-1]                   # most likely first
    keep = np.ones_like(probs, dtype=bool)
    if top_k is not None:
        keep[order[top_k:]] = False
    if top_p is not None:
        cum = np.cumsum(probs[order])
        cutoff = np.searchsorted(cum, top_p) + 1      # smallest set reaching top_p
        keep[order[cutoff:]] = False

    probs = np.where(keep, probs, 0)
    probs /= probs.sum()
    return int(rng.choice(len(probs), p=probs))

print(sample([2.0, 1.0, 0.1], temperature=0.7, top_p=0.9))
`})}),`
`,t.jsx(n.h3,{id:`which-settings-for-which-task`,children:`Which settings for which task`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Task`}),t.jsx(n.th,{children:`Temperature`}),t.jsx(n.th,{children:`Top-p`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extraction, classification, JSON`}),t.jsx(n.td,{children:`0 to 0.2`}),t.jsx(n.td,{children:`1.0`}),t.jsx(n.td,{children:`Pair with structured output`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Code generation`}),t.jsx(n.td,{children:`0 to 0.4`}),t.jsx(n.td,{children:`0.95`}),t.jsx(n.td,{children:`Higher for brainstorming alternatives`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RAG question answering`}),t.jsx(n.td,{children:`0 to 0.3`}),t.jsx(n.td,{children:`1.0`}),t.jsx(n.td,{children:`Reduce made-up content`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`General chat`}),t.jsx(n.td,{children:`0.6 to 0.9`}),t.jsx(n.td,{children:`0.9 to 1.0`}),t.jsx(n.td,{children:`Provider defaults are usually fine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Creative writing, ideation`}),t.jsx(n.td,{children:`0.9 to 1.2`}),t.jsx(n.td,{children:`0.95`}),t.jsx(n.td,{children:`Expect more variance and errors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Self-consistency voting`}),t.jsx(n.td,{children:`0.7 to 1.0`}),t.jsx(n.td,{children:`1.0`}),t.jsx(n.td,{children:`Diversity is the point`})]})]})]}),`
`,t.jsx(n.p,{children:`Reasoning models often fix or restrict sampling parameters; check the provider documentation.`}),`
`,t.jsx(n.h2,{id:`max-tokens-stop-sequences-and-finish-reasons`,children:`Max tokens, stop sequences and finish reasons`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Max tokens`}),` (often `,t.jsx(n.code,{children:`max_tokens`}),` or `,t.jsx(n.code,{children:`max_output_tokens`}),`) caps generated length. It protects cost and latency but cuts answers off mid-sentence, or mid-JSON, if set too low. For reasoning models the budget may need to cover thinking tokens too.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stop sequences`}),` end generation when a given string appears, for example `,t.jsx(n.code,{children:`"\\n\\nUser:"`}),` or a closing tag. The stop string itself is usually not returned.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Finish reason`}),` tells you why generation ended. Always check it.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Finish reasons your code should handle after each response
stateDiagram-v2
  [*] --> Generating
  Generating --> Stop: end token or stop sequence
  Generating --> Length: hit max tokens
  Generating --> ToolCall: model requested a tool
  Generating --> Filtered: safety filter
  Stop --> [*]
  Length --> Retry: raise limit or continue
  ToolCall --> Generating: send tool result
  Filtered --> [*]
  Retry --> Generating
`})}),`
`,t.jsxs(n.p,{children:[`A truncated response (`,t.jsx(n.code,{children:`length`}),`) that you then parse as JSON is a classic production bug. Treat it as a failure, not as a valid answer.`]}),`
`,t.jsx(n.h2,{id:`streaming`,children:`Streaming`}),`
`,t.jsxs(n.p,{children:[`Without streaming the user stares at a spinner until the last token is generated. With streaming the server sends tokens as they are produced, usually via `,t.jsx(n.strong,{children:`Server-Sent Events (SSE)`}),` over HTTP, so the first words appear within the time to first token.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Streaming a completion over server-sent events through your backend
sequenceDiagram
  participant B as Browser
  participant S as Your backend
  participant L as LLM API
  B->>S: POST /chat (message)
  S->>L: create completion, stream true
  L-->>S: event: delta "The"
  S-->>B: data: "The"
  L-->>S: event: delta " answer"
  S-->>B: data: " answer"
  L-->>S: event: done, usage, finish_reason
  S-->>B: data: [DONE]
  Note over S: Log usage, persist the full message
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// Read an SSE-style token stream from your own backend in the browser.
const res = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: "Explain BPE in two sentences" }),
});

const reader = res.body!.getReader();
const decoder = new TextDecoder();
let buffer = "";
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  buffer += decoder.decode(value, { stream: true });
  const events = buffer.split("\\n\\n");
  buffer = events.pop() ?? "";            // keep the incomplete tail
  for (const evt of events) {
    const data = evt.replace(/^data: /, "");
    if (data === "[DONE]") continue;
    appendToUI(JSON.parse(data).delta);
  }
}
`})}),`
`,t.jsx(n.p,{children:`Streaming design notes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Proxies and load balancers`}),` must not buffer the response; disable buffering and set long idle timeouts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured output`}),` is harder to stream: either stream text and validate at the end, or use a partial JSON parser.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Moderation`}),` on streamed output must run incrementally or accept that some tokens reach the user before a check fails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cancellation`}),`: when the user closes the tab, abort the upstream request to stop paying for tokens nobody reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconnection`}),`: for long generations, store progress server-side so a dropped connection can resume, a theme in `,t.jsx(n.a,{href:`#/agentic-ai/design-chatgpt`,children:`Design ChatGPT`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`latency-anatomy`,children:`Latency anatomy`}),`
`,t.jsx(n.p,{children:`A single LLM call has distinct phases with different bottlenecks.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Phase`}),t.jsx(n.th,{children:`What happens`}),t.jsx(n.th,{children:`Scales with`}),t.jsx(n.th,{children:`Bottleneck`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network and queueing`}),t.jsx(n.td,{children:`Request travels, waits for a GPU slot`}),t.jsx(n.td,{children:`Load, region`}),t.jsx(n.td,{children:`Capacity, rate limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Prefill`}),t.jsx(n.td,{children:`All prompt tokens processed in parallel, KV cache built`}),t.jsx(n.td,{children:`Input tokens`}),t.jsx(n.td,{children:`GPU compute`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`First token`}),t.jsx(n.td,{children:`First sample emitted`}),t.jsx(n.td,{children:`Prefill time`}),t.jsx(n.td,{children:`Ends the TTFT period`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decode`}),t.jsx(n.td,{children:`One token per step, reading all weights and the KV cache`}),t.jsx(n.td,{children:`Output tokens`}),t.jsx(n.td,{children:`GPU memory bandwidth`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post-processing`}),t.jsx(n.td,{children:`Parsing, validation, guardrails`}),t.jsx(n.td,{children:`Your code`}),t.jsx(n.td,{children:`CPU, extra calls`})]})]})]}),`
`,t.jsx(n.p,{children:`Key metrics:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTFT (time to first token)`}),`: queueing plus prefill. Dominates perceived latency in chat. Long prompts raise it; prompt caching lowers it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TPOT (time per output token)`}),` or `,t.jsx(n.strong,{children:`ITL (inter-token latency)`}),`: the gap between streamed tokens. Its inverse is `,t.jsx(n.strong,{children:`tokens per second`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`End-to-end latency`}),`: roughly TTFT + output tokens x TPOT. A 500-token answer at 50 tokens per second takes about 10 seconds after the first token, which is why concise outputs are the biggest single latency win.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: total tokens per second across all users on a server. Batching raises throughput but can raise per-user latency; see `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM Inference & Serving`}),`.`]}),`
`]}),`
`,t.jsx(l,{title:`Anatomy of one streamed LLM request`,height:300,nodes:[{id:`user`,label:`User`,sub:`chat UI`,x:8,y:50,kind:`user`},{id:`api`,label:`Backend`,sub:`your service`,x:30,y:50,kind:`service`},{id:`gw`,label:`LLM API`,sub:`gateway + queue`,x:54,y:20,kind:`lb`},{id:`cache`,label:`Prefix cache`,sub:`KV blocks`,x:54,y:82,kind:`cache`},{id:`gpu`,label:`GPU worker`,sub:`model replica`,x:85,y:50,kind:`worker`}],steps:[{from:`user`,to:`api`,label:`send message`,detail:`The clock starts. Everything until the first visible word counts toward perceived latency.`},{from:`api`,to:`gw`,label:`system + history + docs, stream`,detail:`The backend assembles the prompt: stable system prompt first, then retrieved documents, history and the new message. Here it totals 8,000 tokens.`},{from:`gw`,to:`gpu`,label:`queued, then scheduled`,tone:`warn`,detail:`Under load, requests wait for a slot in a batch. Rate limits and capacity show up here as extra TTFT.`},{from:`gpu`,to:`cache`,label:`lookup prefix hash`,detail:`The server checks whether the first part of the prompt was processed recently.`},{from:`cache`,to:`gpu`,label:`hit: 6,000 tokens reused`,tone:`ok`,detail:`Cached KV blocks for the shared prefix are reused, so only the remaining 2,000 tokens need prefill. TTFT and cost both drop.`},{from:`gpu`,to:`gpu`,label:`prefill 2,000 tokens`,detail:`Remaining prompt tokens are processed in one parallel pass. This is compute-bound and is the main part of TTFT for long prompts.`},{from:`gpu`,to:`api`,label:`first token (TTFT)`,tone:`ok`,detail:`The first sampled token streams back. The user sees the answer begin.`},{from:`gpu`,to:`api`,label:`decode 300 tokens`,detail:`Each further token is a separate step, bounded by memory bandwidth. At 60 tokens per second, 300 tokens take about 5 seconds.`},{from:`api`,to:`user`,label:`stream deltas, then usage`,detail:`The backend relays deltas over SSE, then logs usage (input, cached, output tokens) and the finish reason.`}]}),`
`,t.jsx(n.h2,{id:`prompt-caching`,children:`Prompt caching`}),`
`,t.jsxs(n.p,{children:[`Many requests share the same beginning: a long system prompt, tool definitions, a policy document, a codebase summary. `,t.jsx(n.strong,{children:`Prompt caching`}),` stores the computed KV cache for that prefix so later requests skip recomputing it.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix match only.`}),` The cache key is the exact sequence of tokens from the start. Change one character early in the prompt and everything after it misses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Order your prompt from most stable to most variable`}),`: system prompt, tools, static documents, then conversation history, then the new user message. Never put a timestamp or request ID at the top.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Provider behaviour differs.`}),` Some providers cache automatically above a minimum prompt length; others require you to mark cache breakpoints explicitly. Cached tokens are typically billed at a steep discount, and entries expire after minutes of inactivity unless refreshed. Check current documentation for exact rules and prices.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-hosted engines`}),` such as vLLM (automatic prefix caching) and SGLang (RadixAttention) implement the same idea across requests on one server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Not the same as response caching.`}),` Prompt caching still runs the model and generates a fresh answer. Caching whole responses, exact or semantic, skips the model entirely; see `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{prosTitle:`What token-level control gives you`,pros:[`Predictable cost model: tokens in, tokens out`,`Sampling knobs trade creativity against consistency per task`,`Streaming makes multi-second generations feel responsive`,`Prompt caching cuts cost and TTFT for repeated prefixes`,`Stop sequences and max tokens bound runaway outputs`],consTitle:`What it costs you`,cons:[`Token counts differ per model, so estimates must be per tokenizer`,`Long contexts are expensive and often less accurate in the middle`,`Sampling makes outputs non-deterministic, complicating tests`,`Streaming complicates validation, moderation and proxies`,`Cache hits depend on careful prompt ordering and can silently break`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use large contexts`}),` when the task genuinely needs a whole document (contract review, codebase questions) and the cost is acceptable. `,t.jsx(n.strong,{children:`Prefer retrieval`}),` when only a small slice is relevant per question.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use temperature 0`}),` for anything parsed by code. `,t.jsx(n.strong,{children:`Avoid`}),` it for brainstorming or for generating diverse samples to vote on.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stream`}),` any user-facing generation longer than a sentence. `,t.jsx(n.strong,{children:`Do not stream`}),` background batch jobs; use batch APIs instead, which are often cheaper.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use prompt caching`}),` whenever a large prefix repeats within minutes. It does little for one-off prompts.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log usage per request`}),`: input, cached, output and reasoning tokens, plus TTFT and total latency. You cannot optimise what you do not measure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Set max tokens deliberately`}),` per endpoint and handle the `,t.jsx(n.code,{children:`length`}),` finish reason.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Count tokens before sending`}),` and trim history or documents to a budget that leaves room for output.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ask for concise output`}),` in the prompt; output tokens are both the slowest and the most expensive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep prompts cache-friendly`}),`: stable prefix, variable suffix, no dynamic content at the top.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pin sampling settings`}),` in versioned config with the prompt, not scattered in code.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cancel upstream calls`}),` when the client disconnects.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Estimating tokens as words, then blowing the context window with non-English or code-heavy input.`}),`
`,t.jsx(n.li,{children:`Forgetting that tool definitions and JSON schemas consume input tokens on every call.`}),`
`,t.jsxs(n.li,{children:[`Parsing a truncated response because `,t.jsx(n.code,{children:`finish_reason`}),` was ignored.`]}),`
`,t.jsx(n.li,{children:`Putting the current date or user ID at the top of the system prompt and destroying prompt cache hits.`}),`
`,t.jsx(n.li,{children:`Assuming temperature 0 and a seed produce byte-identical outputs forever.`}),`
`,t.jsx(n.li,{children:`Nginx or a CDN buffering SSE responses, so users see the whole answer arrive at once.`}),`
`,t.jsx(n.li,{children:`Stuffing 100 retrieved chunks into context and getting worse answers than with 5.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAI tiktoken`}),` is an open-source BPE tokenizer library used to count tokens for OpenAI models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hugging Face tokenizers`}),` provides fast BPE, WordPiece and unigram implementations used across open models.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anthropic, OpenAI and Google Gemini`}),` all offer prompt caching in their APIs, with discounted pricing for cached input tokens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`vLLM and SGLang`}),` implement automatic prefix caching for self-hosted models, reusing KV cache blocks across requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chat products`}),` universally stream responses over SSE or WebSockets so the answer starts within about a second.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Million-token contexts`}),` are offered by some providers, shifting the question from "does it fit" to "is it worth the cost and does quality hold up".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reasoning token budgets`}),`: reasoning models bill hidden thinking tokens as output and expose controls for effort or budget, a new dimension in cost estimates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cheaper cached input`}),`: prompt caching discounts have made long, stable system prompts and tool catalogs economical.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context engineering`}),` has become a recognised discipline: deciding exactly what goes into the window for each step of an agent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Speculative decoding`}),` and similar techniques, now common in serving stacks, raise tokens per second without changing outputs.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Prompt caching`,tagline:`Reuse computation for a shared prefix`,points:[`Model still runs and generates fresh output`,`Exact prefix match on tokens`,`Cuts TTFT and input cost`,`Provider or inference-engine feature`]},{title:`Response caching`,tagline:`Reuse a whole previous answer`,points:[`Model is skipped entirely`,`Exact key or semantic similarity match`,`Cuts all cost and latency on hit`,`Risk of stale or wrong answers for similar but different questions`]},{title:`KV cache`,tagline:`Reuse within one generation`,points:[`Stores keys and values of earlier tokens`,`Lives for the duration of a request`,`Makes each decode step cheap`,`Main consumer of GPU memory in serving`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of the model as a `,t.jsx(n.strong,{children:`typist paid by the keystroke`}),` working at a `,t.jsx(n.strong,{children:`desk of fixed size`}),`. Tokens are keystrokes: reading your brief (input) is cheap and fast because the typist skims it all at once, but every word typed back (output) takes its own moment. The desk is the context window: pile on too many papers and the ones in the middle get overlooked. Temperature is how adventurous the typist is with word choice. Prompt caching is leaving the standard instruction binder open on the desk so it does not need to be reread for every job.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is a token and why do LLMs use subword tokenization?`,children:t.jsx(n.p,{children:`A token is the unit the model reads and writes, typically a frequent word, a word fragment or a few bytes. Subword schemes such as BPE balance two extremes: characters give a tiny vocabulary but very long sequences (expensive attention), while whole words give an enormous vocabulary and cannot handle unseen words. BPE starts from bytes and repeatedly merges the most frequent adjacent pair, so common words become single tokens and rare words decompose into known pieces. Byte-level BPE can encode any input with no unknown token. Rule of thumb for English: about 4 characters or 0.75 words per token.`})}),`
`,t.jsx(c,{q:`How would you estimate the monthly cost of an LLM feature?`,children:t.jsxs(n.p,{children:[`Estimate per request: input tokens (system prompt, tools, retrieved documents, history, user message) and output tokens (including reasoning tokens if applicable). Multiply by requests per month and by per-million prices for input, cached input and output. Example: 30 million requests per month, 4,000 input tokens of which 3,000 are cacheable, and 300 output tokens. Then identify levers: prompt caching for the stable prefix, shorter outputs, trimming history, routing easy requests to a smaller model, batch APIs for offline work, and response caching for repeated questions. Validate with real `,t.jsx(n.code,{children:`usage`}),` logs after launch.`]})}),`
`,t.jsxs(c,{q:`Explain temperature, top-k and top-p.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Temperature`}),` divides logits before softmax. Below 1 it sharpens the distribution (more deterministic), above 1 it flattens it (more diverse). At 0 it becomes greedy argmax.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Top-k`}),` keeps only the k most likely tokens and renormalises.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Top-p`}),` (nucleus) keeps the smallest set of tokens whose cumulative probability reaches p, so the candidate set shrinks when the model is confident and grows when it is unsure.`]}),`
`]}),t.jsx(n.p,{children:`Use low temperature for extraction, classification and code; moderate for chat; higher for creative work and self-consistency sampling. Usually tune one of temperature or top-p, not both.`})]}),`
`,t.jsx(c,{q:`Why is temperature 0 not fully deterministic?`,children:t.jsx(n.p,{children:`Greedy decoding picks the argmax, but the logits themselves can differ slightly between runs. GPU kernels use floating-point arithmetic where the order of additions changes results in the last bits, and that order can depend on batch size and which other requests share the batch. When two tokens are nearly tied, a tiny difference flips the choice, and the rest of the output diverges. Providers may also update model versions or infrastructure. Seeds give best-effort reproducibility only. Tests should therefore assert on properties (schema valid, contains the right entity) rather than exact strings.`})}),`
`,t.jsx(c,{q:`What is the lost-in-the-middle effect and how do you design around it?`,children:t.jsx(n.p,{children:`Studies (Liu et al., 2023) found that models use information at the start and end of a long context better than information in the middle, producing a U-shaped accuracy curve. Design responses: retrieve and include fewer, more relevant chunks; rerank so the best evidence is placed first or last; restate the question and key instructions after long documents; split very long tasks into map-reduce steps over chunks; and build long-context evals on your own data rather than trusting advertised window size or needle-in-a-haystack scores.`})}),`
`,t.jsxs(c,{q:`Break down the latency of an LLM call. Which part would you optimise first?`,children:[t.jsxs(n.p,{children:[`Network and queueing, then `,t.jsx(n.strong,{children:`prefill`}),` (process all input tokens in parallel, compute-bound), giving `,t.jsx(n.strong,{children:`time to first token`}),`; then `,t.jsx(n.strong,{children:`decode`}),`, one token per step, bound by memory bandwidth, measured as time per output token; then post-processing. End-to-end is roughly TTFT + output tokens x TPOT.`]}),t.jsx(n.p,{children:`For chat UX, stream so perceived latency is TTFT, and shrink TTFT with prompt caching and shorter prompts. For total latency, reduce output length first, because output tokens are sequential; then use a smaller or faster model, speculative decoding, or parallelise independent calls. Reasoning models add thinking tokens before the first visible token, so budget them explicitly.`})]}),`
`,t.jsxs(c,{q:`How does streaming work and what complications does it add?`,children:[t.jsxs(n.p,{children:[`The API returns tokens incrementally, usually over Server-Sent Events: a long-lived HTTP response with `,t.jsx(n.code,{children:`data:`}),` lines containing deltas, ending with a final event carrying usage and the finish reason. Your backend relays these to the client.`]}),t.jsx(n.p,{children:`Complications: proxies must not buffer and need long timeouts; JSON outputs cannot be validated until complete (use partial parsers or validate at the end); moderation and guardrails must run incrementally; error handling mid-stream is awkward because HTTP 200 has already been sent; cancellation must propagate upstream to stop billing; and you need to persist the assembled message and usage when the stream ends.`})]}),`
`,t.jsx(c,{q:`What is prompt caching and how do you maximise cache hits?`,children:t.jsx(n.p,{children:`Prompt caching stores the KV cache computed for a prompt prefix, so a later request starting with exactly the same tokens skips that prefill. It lowers TTFT and is billed at a discount. It is prefix-based, so maximise hits by putting stable content first (system prompt, tool definitions, static documents), variable content last (history, user message), keeping that prefix byte-identical (no timestamps, IDs or reordered tools), and sending requests close enough together that the entry has not expired. Monitor cached token counts in the usage data; a sudden drop usually means someone changed the start of the prompt.`})}),`
`,t.jsx(c,{q:`What happens when the conversation exceeds the context window?`,children:t.jsx(n.p,{children:`The API rejects the request or the oldest content must be dropped, so the application must manage it. Options: keep a sliding window of recent turns; summarise older turns into a running summary; store history in a vector index and retrieve relevant turns; extract durable facts into structured state; and truncate or summarise large tool outputs. Always reserve room for the output and count tokens with the target model's tokenizer before sending. For agents, compaction steps that rewrite the context are a common pattern.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Tokens are the `,t.jsx(n.strong,{children:`unit of cost, capacity and latency`}),`. Count them with the right tokenizer, keep prompts `,t.jsx(n.strong,{children:`cache-friendly`}),` and outputs `,t.jsx(n.strong,{children:`short`}),`, pick `,t.jsx(n.strong,{children:`sampling settings per task`}),` (low temperature for anything parsed by code), always check the `,t.jsx(n.strong,{children:`finish reason`}),`, `,t.jsx(n.strong,{children:`stream`}),` user-facing responses, and remember that a bigger context window is not a substitute for putting the right information in it.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};